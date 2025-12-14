const express = require('express');
const usercontroller = require('./../controllers/usercontroller');
const userRouter = express.Router();

userRouter
  .route('/')
  .get(usercontroller.getAllUser)
  .post(usercontroller.createUser);

userRouter
  .route('/:id')
  .get(usercontroller.getUser)
  .patch(usercontroller.updateUser)
  .delete(usercontroller.deleteUser);

module.exports = userRouter;
