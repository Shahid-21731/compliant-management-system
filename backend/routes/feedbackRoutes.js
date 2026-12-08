const router = require("express").Router();
const auth = require("../middleware/authmiddleware");
const authorize = require("../middleware/roleMiddleware");
const { submitFeedback } = require("../controllers/feedbackController");

router.post("/", auth, authorize("USER"), submitFeedback);

module.exports = router;