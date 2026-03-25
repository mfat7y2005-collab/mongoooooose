import { User } from "../../DB/model/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async (req, res) => {
  const { name, email, password } = req.body;

  const hash = bcrypt.hashSync(password, 8);

  const user = await User.create({ name, email, password: hash });

  res.json({ message: "User created", user });
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ message: "User not found" });

  const match = bcrypt.compareSync(password, user.password);
  if (!match) return res.json({ message: "Wrong password" });

  const token = jwt.sign({ id: user._id }, "secret");

  res.json({ message: "Login success", token });
};