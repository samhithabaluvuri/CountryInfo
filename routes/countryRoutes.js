const express = require("express");
const multer = require("multer");

const router = express.Router();

const authMiddleware =
require("../middleware/authMiddleware");

const {
    addCountry,
    getCountries,
    getCountry,
    updateCountry,
    deleteCountry
} = require("../controllers/countryController");

const storage = multer.diskStorage({});

const upload = multer({
    storage
});

router.post(
    "/add",
    authMiddleware,
    upload.single("flagImage"),
    addCountry
);

router.get("/", getCountries);

router.get("/:id", getCountry);

router.put(
    "/:id",
    authMiddleware,
    updateCountry
);

router.delete(
    "/:id",
    authMiddleware,
    deleteCountry
);

module.exports = router;