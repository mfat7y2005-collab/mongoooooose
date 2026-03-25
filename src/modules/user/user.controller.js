

import * as userService from "./user.service.js";

export const getUsers = (req, res) => {
  userService.getUsersService(req, res);
};

export const getUser = (req, res) => {
  userService.getUserService(req, res);
};

export const updateUser = (req, res) => {
  userService.updateUserService(req, res);
};

export const deleteUser = (req, res) => {
  userService.deleteUserService(req, res);
};




