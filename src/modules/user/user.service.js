import { User } from "../../DB/model/user.model.js";

// Get all users
export const getUsersService = async (req, res) => {
  const users = await User.find();
  res.json({ message: "Done", users });
};

// Get user by ID
export const getUserService = async (req, res) => {
  const user = await User.findById(req.params.id);
  res.json({ user });
};

// Update user
export const updateUserService = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  res.json({ message: "Updated", user });
};

// Delete user
export const deleteUserService = async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};