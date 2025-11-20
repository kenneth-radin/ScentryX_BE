const express = require('express');
const router = express.Router();
const gasController = require('../controllers/gas-controller');

router.post('/', gasController.createGasReading);
router.get('/', gasController.getAllGasReadings);
router.get('/:deviceId', gasController.getGasReadingsByDevice);
router.put('/:id', gasController.updateGasReading);
router.delete('/:id', gasController.deleteGasReading);

module.exports = router;
