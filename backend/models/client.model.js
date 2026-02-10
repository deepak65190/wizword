const mongoose = require("mongoose");
const clientSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
    
    clientName: {
      type: String,
      trim: true,
    },
    projectSummary: {
      type: String,
      trim: true,
    },
    Objectives: {
      type: String,
      trim: true,
    },
  },
  { timestamps: true }
,
);
const clientModel = mongoose.model("client", clientSchema);
module.exports = clientModel;