const express = require("express");
const todotrackerController = require("../controllers/todotrackerController");
const apiRouter = express.Router();

apiRouter.get("/", todotrackerController.handleGreeting);

apiRouter.get("/todotrackers", todotrackerController.handleGetTodotrackers);

module.exports = apiRouter;