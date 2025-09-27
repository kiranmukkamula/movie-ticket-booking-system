import userModel from "../models/userModel.js";

export const getuserdata = async (req, res) => {
  try {
    const userId = req.userId; // comes from middleware, NOT req.body
    if (!userId) {
      return res.json({ success: false, message: "User ID not found" });
    }

    const user = await userModel.findById(userId).lean(); // convert to plain object

    if (!user) {
      return res.json({ success: false, message: "User does not exist" });
    }

    res.json({
      success: true,
      userData: {              // 👈 make sure this key is exactly userData
        name: user.name,
        isAccountVerified: user.isAccountVerified,
      },
    });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};
