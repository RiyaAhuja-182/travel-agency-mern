const express = require('express');
const router = express.Router();
const {
  getDestinations,
  getDestination,
  createDestination,
  updateDestination,
  deleteDestination,
  addReview
} = require('../controllers/destinationController');

router.route('/')
  .get(getDestinations)
  .post(createDestination);

router.route('/:id')
  .get(getDestination)
  .put(updateDestination)
  .delete(deleteDestination);

router.route('/:id/reviews')
  .post(addReview);

module.exports = router;
