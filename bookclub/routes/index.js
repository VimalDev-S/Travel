var express = require('express');
var router = express.Router();

/* GET home page. */

let bookData = {};

router.get('/', function(req, res, next) {
  res.render('home', { layout: 'layout' });
});

router.get("/add", (req, res) => {
  res.render("addBook", { layout: "layout" });
});

// Handle form
router.post("/add", (req, res) => {
  const { title, pages } = req.body;
  bookData = { title, pages };
  res.redirect("/thankyou");
});

// Thank You Page
router.get("/thankyou", (req, res) => {
  res.render("thankYou", { layout: "layout", book: bookData });
});

// Title Page
router.get("/title", (req, res) => {
  res.render("title", { layout: "layout", title: bookData.title });
});

// Pages Page
router.get("/pages", (req, res) => {
  res.render("pages", { layout: "layout", pages: bookData.pages });
});


module.exports = router;
