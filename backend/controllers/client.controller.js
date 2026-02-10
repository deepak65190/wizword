const clientModel = require("../models/client.model");
const profileModel = require("../models/profile.model");
const getClient = async (req, res) => {
  try {
    
    const client = await clientModel.find({userId: req.body.userId});
    if (!client) {
      return res.status(404).json({ message: "Client not found" });
    }
    res.status(200).json({ message: "Client found", client });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};
 const getSingleClient = async (req, res) => {
  try {
    const { id } = req.params;
    const userID = req.body.userId;
    const client = await clientModel.findById(id);
    const profile= await profileModel.findOne({userId: userID});
    if (!client || !profile) {
      return res.status(404).json({ message: "Client or profile not found" });
    }
    console.log(client);
    console.log(profile);
    res.status(200).json({ message: "Client found", summary: [client, profile] });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
};
const postClient = async (req, res) => {
  try {
    
    
    const client = await clientModel(req.body);
    await client.save();
    res.status(201).json({ message: "Client created", client });


  } catch (error) {
    res
      .status(500)
      .json({ message: "Something went wrong", error: error.message });
  }
}



module.exports = { getClient ,getSingleClient  , postClient };