const router=require("express").Router();
const auth = require("../middleware/authmiddleware");
const authorize=require("../middleware/roleMiddleware");
const{
    createComplaint,
    getMyComplaints,
    getAllComplaints,
    updateStatus,
}=require("../controllers/complaintController");

router.use(auth);
router.post("/",authorize("USER"),createComplaint);
router.get("/my",authorize("USER"),getMyComplaints);
router.get("/",authorize("SUPPORT"),getAllComplaints);
router.patch("/:id/status", authorize("SUPPORT"),updateStatus);

module.exports=router;
