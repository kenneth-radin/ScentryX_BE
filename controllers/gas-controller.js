const GasReading = require('../models/gas-reading');

// CREATE
exports.createGasReading = async (req, res) => {
  try {
    const { deviceId, gasValue, status, timestamp } = req.body;
    if (!deviceId || gasValue === undefined || !status) {
      return res.status(400).json({ error: 'deviceId, gasValue, and status required' });
    }

    const reading = new GasReading({ deviceId, gasValue, status, timestamp });
    await reading.save();
    res.status(201).json(reading);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ all
exports.getAllGasReadings = async (req, res) => {
  try {
    const readings = await GasReading.find().sort({ timestamp: -1 }).limit(100);
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ by device
exports.getGasReadingsByDevice = async (req, res) => {
  try {
    const readings = await GasReading.find({ deviceId: req.params.deviceId }).sort({ timestamp: -1 });
    res.json(readings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE
exports.updateGasReading = async (req, res) => {
  try {
    const reading = await GasReading.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!reading) return res.status(404).json({ error: 'Gas reading not found' });
    res.json(reading);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE
exports.deleteGasReading = async (req, res) => {
  try {
    const reading = await GasReading.findByIdAndDelete(req.params.id);
    if (!reading) return res.status(404).json({ error: 'Gas reading not found' });
    res.json({ message: 'Reading deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
