const express = require('express');
const CityController = require('../../controllers/city-controller');

const router = express.Router();

router.post('/', CityController.create);
router.post('/bulk', CityController.Bulkcreate);
router.delete('/:id', CityController.destroy);
router.get('/:id', CityController.get);
router.get('/', CityController.getAll);
router.get('/:id/airports', CityController.getAirports);
router.patch('/:id', CityController.update);

module.exports = router;