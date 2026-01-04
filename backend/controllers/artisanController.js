
// controllers/artisanController.js
const Artisan = require('../models/Artisan');
const Product = require('../models/Product');

const getArtisans = async (req, res) => {
  try {
    const { verified, craftType, state } = req.query;
    let query = {};

    if (verified) query.verified = verified === 'true';
    if (craftType) query.craftType = craftType;
    if (state) query['location.state'] = state;

    const artisans = await Artisan.find(query)
      .populate('userId', 'fullName email')
      .sort('-rating');

    res.json({ success: true, data: artisans });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getArtisan = async (req, res) => {
  try {
    const artisan = await Artisan.findById(req.params.id)
      .populate('userId', 'fullName email phone');

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan not found' });
    }

    res.json({ success: true, data: artisan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const updateArtisanProfile = async (req, res) => {
  try {
    const artisan = await Artisan.findOne({ userId: req.user._id });

    if (!artisan) {
      return res.status(404).json({ success: false, message: 'Artisan profile not found' });
    }

    Object.assign(artisan, req.body);
    await artisan.save();

    res.json({ success: true, data: artisan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

const getArtisanProducts = async (req, res) => {
  try {
    const products = await Product.find({ artisanId: req.params.id, isActive: true })
      .populate('categoryId', 'name');

    res.json({ success: true, data: products });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = { getArtisans, getArtisan, updateArtisanProfile, getArtisanProducts };