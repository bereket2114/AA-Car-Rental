//import orderDb from '../model/orderModel.js'
//import cloudinary from '../middleware/cloudinary.js'
//import sharp  from 'sharp'
//import streamifier  from 'streamifier'
import mongoose from 'mongoose'
import car from '../model/carModel.js'
import Chapa from '../model/chapaModel.js'

export default {

//get individual user order history for the user
    async getUserHistory(req,res){
        try{

            let role = null;
            if(req.user){
                   role = req.user.role;     
            }
            const data = await Chapa.find({userId: req.user._id}).populate('carId').sort({createdAt: "desc"}).lean();
            const count = await Chapa.countDocuments({userId: req.user._id});

            if(!data || data.length === 0) {
                const user = req.user;
                return res.render("Mybooking.ejs", { History: [], count: 0, role: role, user});
            }

            const user = req.user;
            res.render("Mybooking.ejs", {History: data, count: count, role: role, user});

        } catch(err){
            console.log(err)
            return res.status(500).send("Failed to retrieve user history.");
        }
    },

//get all users order messages for admin that their order is pending.
    async getOrderMessage (req,res){
        try{
        //const targetOrder = req.params.id
            const order = await Chapa.find({ status: "pending" }).populate('carId').sort({createdAt: "desc"}).lean();
            const user = req.user;
            return res.render('order', {orders: order, role:"admin", user})  // orders.carId.Model
            
        } catch(err){
            console.log(err)
            return res.status(500).send("Failed to retrieve order messages.")
        }
    },

// get users order receipt history for admin
    async getOrderHistory (req,res){
        try{
            let role = null;
            if(req.user){
                   role = req.user.role;
               
            }
         
            const history = await Chapa.find( { $or:[ {status: "success"} , {status: "failed"} ] }).populate('carId').sort({createdAt: "desc"}).lean();
            const count = await Chapa.countDocuments( { $or:[ {status: "success"} , {status: "failed"} ] } )
             const user = req.user;
            return res.render('orderHistory', {History: history, count, role: role, user})  // orders.carId.Model
            
        } catch(err){
            console.log(err)
        }
    }, 

 /*   async makeOrder (req,res) {
       try{
            
            if (!req.file) {
                return res.status(400).send('No file uploaded.');
            }
            
            // 1. Compress the image buffer
            const resizedBuffer = await sharp(req.file.buffer)
                .resize({ width: 1920, height: 1080, fit: 'inside', withoutEnlargement: true })
                .jpeg({ quality: 80 }) 
                .toBuffer();
            
            // 2. Upload the compressed buffer directly to Cloudinary
            const result =  await  new Promise((resolve, reject) => {
                let stream =  cloudinary.uploader.upload_stream(
                    { folder: 'car_images' },
                    (error, result) => {
                        // FIX: Added 'return' keywords back to guarantee Promise completion
                        if (result)  resolve(result);
                        else  reject(error);
                    }
                );
                streamifier.createReadStream(resizedBuffer).pipe(stream);

            });
            console.log("data in makorder:", req.body);
           const data =  await orderDb.create({
                fullname: req.body.name,
                phone: req.body.phone,
                receipt: result.secure_url,
                cloudinaryId: result.public_id,
                pickUp: req.body.pickUp,
                dropOff: req.body.dropOff,
                carId: new mongoose.Types.ObjectId(req.body.carId),
                
                
            });
            console.log("the created order is:", data);
           
            res.redirect("/orders");

        }
        catch(error){
            console.log("Error caught in orderCar catch block:");
            return res.status(500).json({
                success: false,
                message: "Failed to create car entry.",
                error: error.message
            });
        
        }
    },     */

// accept users order request for admin and lock the car for other users.
    async acceptOrder(req, res) {
        try {
            const orderId = req.params.id;
            const order = await Chapa.findById(orderId);
        
            if (!order) {
              return res.status(404).send("Order not found.");
            }
        
            if (order.status !== "pending") {
              return res.status(400).send("This order has already been processed.");
            }
        
            // Block if ANY order for this car is already approved OR the car is already locked
            const [existingApprovedOrder, lockedCar] = await Promise.all([
              Chapa.exists({ carId: order.carId, status: "success" }),
              car.exists({ _id: order.carId, status: "pending" }),
            ]);
        
            if (existingApprovedOrder || lockedCar) {
              return res
                .status(400)
                .send("Car is already booked. Cannot accept this order.");
            }
        
            // Approve the order and lock the car (status: "pending" = booked in carSchema)
            await Chapa.findByIdAndUpdate(orderId, {
              $set: { status: "success" },
            });
        
            await car.findByIdAndUpdate(order.carId, {
              $set: {
                status: "pending",
                orderId: order._id,
              },
            });
        
            return res.redirect("/orders");
        } catch (err) {
            console.error("Accept order error:", err);
            return res.status(500).send("Failed to accept order.");
        }
    },

// decline users order request for admin and unlock the car for other users if no other order id approved for this car.
    async declineOrder(req, res) {
      try {
        const orderId = req.params.id;
        const order = await Chapa.findById(orderId);
    
        if (!order) {
          return res.status(404).send("Order not found.");
        }
    
        // 1. Mark this specific order as declined
        await Chapa.findByIdAndUpdate(orderId, {
          $set: { status: "failed" },
        });
    
        // 2. Keep the car locked if another order for this same car is still approved
        const stillBooked = await Chapa.exists({
          carId: order.carId,
          status: "success",
        });
    
        if (!stillBooked) {
          await car.findByIdAndUpdate(order.carId, {
            $set: {
              status: "success", // default available status in carSchema
              orderId: null,
            },
          });
        }
    
        return res.redirect("/orders");
      } catch (err) {
        console.error("Decline order error:", err);
        return res.status(500).send("Failed to decline order.");
      }
    },

// delete users order request for admin and unlock the car for other users if no other order id approved for this car.
    async deleteOrders(req,res) {
        try{
            const itemId = req.params.id
            const deletedOrder = await Chapa.findByIdAndDelete( itemId )

            if (deletedOrder && deletedOrder.status === "success") {
              await car.findByIdAndUpdate(deletedOrder.carId, {
                $set: { status: "success" },
              });
            }

        //I am handling the messing record or assets(posted item)
            if( !deletedOrder){
                console.log('No post found with that ID')
                return res.status(404).json({ message: 'Order not found'})
            }
            console.log('Successfully deleted post from database:', deletedOrder )

        // Delete cloudinary assets individually
            if( deletedOrder?.cloudinaryId ) {
                await cloudinary.uploader.destroy( deletedOrder.cloudinaryId )
            }
            
            return res.redirect('/orders/history')

        } catch(err){
            console.error(err)
            return res.status(500).json({
                success: false,
                message: "Failed to delete order",
                error: err.message
            });
        }
    }
}