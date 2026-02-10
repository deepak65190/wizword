const profileModel = require("../models/profile.model");

const getProfile = async (req, res) => {
  try {
    // const user = await userModel.findById(req.userId);
    const { userId } = req.body;
    const profile = await profileModel.find({ userId: userId });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }
    res.status(200).json({ message: "Profile found", profile });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

const postProfile = async (req, res) => {
  try {
    const profileExists = await profileModel.find({ userId: req.body.userId });
    if (profileExists.length > 0) {
      return res.status(409).json({ message: "Profile already exists" });
    }

    const profile = await profileModel(req.body);
    await profile.save();
    res.status(201).json({ message: "Profile created", profile });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const id = req.params.id;
    const { userId } = req.body;

    const profile = await profileModel.findById(id);

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    if (String(userId) === String(profile.userId)) {
      await profileModel.findByIdAndUpdate(id, req.body, { new: true });
      return res.status(200).json({ message: "Profile updated" });
    } else {
      return res.status(401).json({ message: "Unauthorized" });
    }
  } catch (error) {
    res.status(500).json({ message: "Something went wrong", error: error.message });
  }
};


module.exports = { getProfile, postProfile, updateProfile };
