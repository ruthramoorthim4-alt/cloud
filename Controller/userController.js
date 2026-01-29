const User = require("../Model/userModel");

// GET all users
exports.getUsers = (req, res) => {
  User.getAllUsers((err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// POST new user
exports.addUser = (req, res) => {
  const userData = {
    name: req.body.name,
    email: req.body.email
  };

  User.createUser(userData, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "User added successfully" });
  });
};
