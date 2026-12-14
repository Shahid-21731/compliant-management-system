const Complaint = require("../models/Complaint");
const Feedback = require("../models/Feedback");

exports.submitFeedback = async (req, res) => {
  try {
    const { complaintId, rating, comment } = req.body;

    const complaint = await Complaint.findById(complaintId);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    if (String(complaint.user) !== String(req.user.id))
      return res.status(403).json({ message: "Not your complaint" });

    if (complaint.status !== "CLOSED")
      return res
        .status(400)
        .json({ message: "Feedback allowed only after complaint is CLOSED" });

    const already = await Feedback.findOne({ complaint: complaintId });
    if (already) return res.status(409).json({ message: "Feedback already submitted" });

    const feedback = await Feedback.create({
      complaint: complaintId,
      user: req.user.id,
      rating,
      comment,
    });
    res.status(201).json(feedback);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyFeedback = async (req, res) => {
  try {
    const items = await Feedback.find({ user: req.user.id });
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};