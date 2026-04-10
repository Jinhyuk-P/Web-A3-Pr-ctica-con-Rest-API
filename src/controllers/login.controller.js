const login = (req, res) => {
    const { email, password } = req.body;
    res.json({ message: 'Login successful', email });
  };
  
  const logout = (req, res) => {
    res.json({ message: 'Logout successful' });
  };
  
  module.exports = {
    login,
    logout
  };