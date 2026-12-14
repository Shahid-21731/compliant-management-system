const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");
const { submitFeedback, getMyFeedback } = require("../controllers/feedbackController");

router.post("/", auth, authorize("USER"), submitFeedback);
router.get("/my", auth, authorize("USER"), getMyFeedback);

module.exports = router;
