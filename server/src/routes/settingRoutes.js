import express from 'express';
import Setting from '../models/Setting.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const settings = await Setting.findOne();
    res.json(settings || {
      instagramUrl: '',
      facebookUrl: '',
      twitterUrl: '',
      linkedinUrl: '',
      websiteUrl: ''
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load settings', error: error.message });
  }
});

router.put('/', async (req, res) => {
  try {
    const { instagramUrl, facebookUrl, twitterUrl, linkedinUrl, websiteUrl } = req.body;
    let settings = await Setting.findOne();

    if (!settings) {
      settings = new Setting({ instagramUrl, facebookUrl, twitterUrl, linkedinUrl, websiteUrl });
    } else {
      settings.instagramUrl = instagramUrl || '';
      settings.facebookUrl = facebookUrl || '';
      settings.twitterUrl = twitterUrl || '';
      settings.linkedinUrl = linkedinUrl || '';
      settings.websiteUrl = websiteUrl || '';
    }

    const savedSettings = await settings.save();

    res.json({
      message: 'Settings saved successfully',
      settings: savedSettings
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to save settings', error: error.message });
  }
});

export default router;
