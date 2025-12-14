const express = require('express');
const tourController = require('./../controllers/tourcontrollers');
const Router = express.Router();

// Router.param('id', tourController.checkID);

Router.route('/tour-stats').get(tourController.getTourStats);

Router.route('/monthly-plan/:year').get(tourController.getmonthlyPlan);

Router.route('/top-5-cheap').get(
  tourController.aliasTopTours,
  tourController.getAllTours,
);

Router.route('/')
  .get(tourController.getAllTours)
  .post(tourController.CreateTour);

Router.route('/:id')
  .get(tourController.getTour)
  .patch(tourController.updateTour)
  .delete(tourController.deleteTour);

module.exports = Router;
