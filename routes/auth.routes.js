// // const express = require("express");
// // const { signup, login, updateProfilePicture } = require("../controllers/auth.controllers");
// // const verifyToken =require('../utlis/verifyToken')
// // const upload = require("../utlis/upload");
// // const router = express.Router();

// // router.post("/signup", upload.single("profilePicture"), signup);
// // router.post("/login", login);
// // router.post("/update-profile-picture", verifyToken, upload.single("profilePicture"), updateProfilePicture);

// // module.exports = router;

// const express = require("express");
// const {
//   signup,
//   login,
//   updateProfilePicture,
// } = require("../controllers/auth.controllers");
// const verifyToken = require("../utlis/verifyToken");
// const upload = require("../utlis/upload");
// const router = express.Router();

// /**
//  * @swagger
//  * tags:
//  *   name: Auth
//  *   description: Authentication APIs
//  */

// /**
//  * @swagger
//  * /api/auth/signup:
//  *   post:
//  *     summary: User signup
//  *     tags: [Auth]
//  *     consumes:
//  *       - multipart/form-data
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         multipart/form-data:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - username
//  *               - email
//  *               - password
//  *             properties:
//  *               username:
//  *                 type: string
//  *               email:
//  *                 type: string
//  *               password:
//  *                 type: string
//  *               profilePicture:
//  *                 type: string
//  *                 format: binary
//  *     responses:
//  *       201:
//  *         description: User registered successfully
//  *       400:
//  *         description: Bad request
//  */
// router.post("/signup", upload.single("profilePicture"), signup);

// /**
//  * @swagger
//  * /api/auth/login:
//  *   post:
//  *     summary: User login
//  *     tags: [Auth]
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         application/json:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - email
//  *               - password
//  *             properties:
//  *               email:
//  *                 type: string
//  *               password:
//  *                 type: string
//  *     responses:
//  *       200:
//  *         description: Login successful
//  *       400:
//  *         description: Bad request
//  *       401:
//  *         description: Unauthorized
//  */
// router.post("/login", login);

// /**
//  * @swagger
//  * /api/auth/update-profile-picture:
//  *   post:
//  *     summary: Update profile picture
//  *     tags: [Auth]
//  *     security:
//  *       - bearerAuth: []
//  *     consumes:
//  *       - multipart/form-data
//  *     requestBody:
//  *       required: true
//  *       content:
//  *         multipart/form-data:
//  *           schema:
//  *             type: object
//  *             required:
//  *               - profilePicture
//  *             properties:
//  *               profilePicture:
//  *                 type: string
//  *                 format: binary
//  *     responses:
//  *       200:
//  *         description: Profile picture updated
//  *       400:
//  *         description: No file uploaded
//  *       401:
//  *         description: Unauthorized
//  */
// router.post(
//   "/update-profile-picture",
//   verifyToken,
//   upload.single("profilePicture"),
//   updateProfilePicture
// );

// module.exports = router;


const express = require("express");
const { signup, login } = require("../controllers/auth.controllers");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication APIs
 */

/**
 * @swagger
 * /api/auth/signup:
 *   post:
 *     summary: User signup
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - email
 *               - password
 *               - confirmPassword
 *             properties:
 *               username:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *               confirmPassword:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Bad request
 */
router.post("/signup", signup);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: User login
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Bad request
 *       401:
 *         description: Unauthorized
 */
router.post("/login", login);

module.exports = router;
