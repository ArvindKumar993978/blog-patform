const express = require("express");
// mergeParams lets this router read :postId from the parent route
const router = express.Router({ mergeParams: true });
const {
  getComments,
  addComment,
  deleteComment,
} = require("../controllers/commentController");
const { protect } = require("../middleware/auth");

router.get("/", getComments);
router.post("/", protect, addComment);
router.delete("/:commentId", protect, deleteComment);

module.exports = router;
