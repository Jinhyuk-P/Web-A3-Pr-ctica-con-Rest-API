const getUsers = (req, res) => {
    res.json({ users: [] });
  };
  
  const getUserById = (req, res) => {
    res.json({ id: req.params.id });
  };
  
  const createUser = (req, res) => {
    res.status(201).json({ created: req.body });
  };
  
  const updateUser = (req, res) => {
    res.json({ updated: req.params.id });
  };
  
  const deleteUser = (req, res) => {
    res.json({ deleted: req.params.id });
  };
  
  module.exports = {
    getUsers,
    getUserById,
    createUser,
    updateUser,
    deleteUser
  };