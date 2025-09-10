const express = require("express");
const {
  getAllBooks,
  getSingleBookByID,
  addNewBook,
  updateBook,
  deleteBook,
} = require("../controllers/book-controller");

// creating the express router
const router = express.Router();

router.get("/get", getAllBooks);
router.get("/get/:id", getSingleBookByID);
router.post("/add", addNewBook);
router.put("/update/:id", updateBook);
router.delete("/delete/:id", deleteBook);

module.exports = router;
