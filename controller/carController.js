import car from "../model/carModel.js";
import bodyParser from "body-parser";
import express from "express";
import cloudinary from "../middleware/cloudinary.js";
import streamifier from "streamifier";
import sharp from "sharp";
import mongoose from "mongoose";
import order from "../model/orderModel.js";
const app = express();

app.use(express.static("public"));
app.use(bodyParser.urlencoded({ extended: true }));

export default {
  async getHomePage(req, res) {
    try {
      let data;
      let role = null;
      const user = req.user;
      if (user) {
        role = req.user.role;
      }

      let { filter, price } = req.query;

//Query for car rent price
      if (price) {
        const [minPrice, maxPrice] = price.split("-");

        data = await car
          .find({
            priceMonthly: { $gte: Number(minPrice), $lte: Number(maxPrice) },
          })
          .populate("userId", "role")
          .sort({ createdAt: "desc" })
          .lean();
        return res.render("homePage.ejs", {
          data: data,
          role: role,
          selectedFilter: "",
          user,
        });
      }

// Query for type of car
      if (typeof filter === "string") {
        console.log("filter is:", filter);
        data = await car
          .find({ type: filter })
          .populate(["orderId", { path: "userId", select: "role" }])
          .sort({ createdAt: "desc" })
          .lean();
        return res.render("homePage.ejs", {
          data: data,
          selectedFilter: filter,
          role: role,
          user,
        });
      }

//Query for All
      data = await car
        .find({})
        .populate("userId")
        .sort({ createdAt: "desc" })
        .lean();
      return res.render("homePage.ejs", {
        data: data,
        selectedFilter: "",
        user,
        role: role,
      });

    } catch (error) {
      console.log("Error caught in getHomepage catch block:", error);
      return res.status(500).json({
        success: false,
        message: "failed to render the file.",
        error: error.message,
      });
    }
  },

  async moreDetail(req, res) {
    try {
      let role = null;
      if (req.user) {
        role = req.user.role;
      }

      const id = req.params.id;
      console.log("id:", id);

      const data = await car
        .findById({ _id: id })
        .populate(["orderId", "userId"])
        .lean();

      const user = req.user;
      res.render("carDetail.ejs", { data: data, role: role, user: user });
      
    } catch (error) {
      console.error("getCar:", error);
    }
  },

  async carAddForm(req, res) {
    try {

      return res.render("addCar.ejs", { role: "admin", user: req.user });

    } catch (err) {
      console.error(err);
      return res.status(404).json({
        success: false,
        message: "Page Not_Found",
        error: err.message,
      });
    }
  },

  async addCar(req, res) {
    try {
      if (!req.file) {
        return res.status(400).send("No file uploaded.");
      }

      // 1. Compress the image buffer
      const resizedBuffer = await sharp(req.file.buffer)
        .resize({
          width: 1920,
          height: 1080,
          fit: "inside",
          withoutEnlargement: true,
        })
        .jpeg({ quality: 80 })
        .toBuffer();

      // 2. Upload the compressed buffer directly to Cloudinary
      const result = await new Promise((resolve, reject) => {
        let stream = cloudinary.uploader.upload_stream(
          { folder: "car_images" },
          (error, result) => {
            // FIX: Added 'return' keywords back to guarantee Promise completion
            if (result) resolve(result);
            else reject(error);
          },
        );
        streamifier.createReadStream(resizedBuffer).pipe(stream);
      });

      const {name, type, description, model, fuelType, capacity, shifting, priceMonthly, mileage, featuresArray} = req.body;

      // 3. Database operation will now run successfully
      const m = await car.create({
        name: name,
        type: type,
        description: description,
        model: model,
        fuelType: fuelType,
        capacity: capacity,
        shifting: shifting,
        priceMonthly: priceMonthly,
        mileage: mileage,
        features: featuresArray,
        imgUrl: result.secure_url,
        cloudinaryId: result.public_id,
        userId: req.user._id
      });

      console.log("Database write successful:", m);
      return res.redirect("/");

    } catch (error) {
      console.log("Error caught in addCar catch block:");
      return res.status(500).json({
        success: false,
        message: "Failed to create car entry.",
        error: error.message,
      });
    }
  },

  async search(req, res) {
    try{

        let { search } = req.body;

        let data = await car.find({
          name: { $regex: search, $options: "i" },
        }).lean();

        if(!data){
          return res.status(404).send("Data not found")
        }

        res.render("homePage.ejs", { data: data, selectedFilter: "" });

    } catch(err){
      console.log(err);
      return res.status(500).send("An error occurred while searching for cars.");
    }


  },

  async deletePost(req, res) {
    try {
      const itemId = req.params.id;

      const deletedPost = await car.findByIdAndDelete(itemId);

      //I am handling the messing record or assets(posted item)
      if (!deletedPost) {
        console.log("No post found with that ID");
        return res.status(404).json({ message: "Car not found" });
      }
      console.log("Successfully deleted post from database:", deletedPost);

      // Delete cloudinary assets individually
      if (deletedPost?.cloudinaryId) {
        await cloudinary.uploader.destroy(deletedPost.cloudinaryId);
      }

      return res.redirect("/");
      
    } catch (err) {
      console.error(err);
      return res.status(500).json({
        success: false,
        message: "Failed to delete order",
        error: err.message,
      });
    }
  },
};
