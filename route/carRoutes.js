import carController from "../controller/carController.js";
import orderController from "../controller/orderController.js"
import express from "express";
import multer from "../middleware/multer.js";
import { isLoggedIn ,  isAdmin} from "../middleware/authentication.js";
import paymentController from '../controller/paymentController.js'
const router = express.Router();

router.get("/", carController.getHomePage);
router.get("/moreDetail/:id", isLoggedIn,  carController.moreDetail);
router.get("/addCar", isAdmin , carController.carAddForm);
router.delete("/addCar/delete/:id", isAdmin , carController.deletePost);


router.post("/addCar", isAdmin, multer.single('file') ,carController.addCar);
router.post("/search", carController.search);

//Order routes
router.get("/orders/history", isAdmin , orderController.getOrderHistory);
router.get("/orders", isAdmin , orderController.getOrderMessage);
router.put("/order/:id", isAdmin, orderController.acceptOrder);
router.put("/decline/:id", isAdmin, orderController.declineOrder);
//router.post("/orderCar",multer.single('receipt'), orderController.makeOrder);
router.delete("/orders/delete/:id", isAdmin, orderController.deleteOrders);
router.get("/user/order/history", isLoggedIn, orderController.getUserHistory)
//Chapa Routes

router.get("/", isLoggedIn, paymentController.getOrderButton)
router.get("/api/payment-success", isLoggedIn, paymentController.getSuccessfulMessage)
router.get("/api/verify-payment/:id", isLoggedIn, paymentController.verifyTransaction)

router.post("/api/pay", isLoggedIn, paymentController.makePayment)


export default router; 