const mongoose = require("mongoose");
const profileSchema = mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
     
    },
    specialization:{
        type: String,
    } 
   ,
    workType:{
        type: String,
    } 
   ,
    descrption: {
      type: String,
      
    },
  },
  { timestamps: true }
,
);

const profileModel = mongoose.model("profile", profileSchema);
module.exports = profileModel;