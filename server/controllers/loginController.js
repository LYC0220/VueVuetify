const Login = require('../models/loginModel');
const jwt = require('jsonwebtoken')

exports.login = async (req, res) => {
  const { userid, password } = req.body
  const user = await Login.findByUsername(userid)

  if (!user || user.password !== password) {
    return res.status(401).json({ message: '帳號或密碼錯誤' })
  }

  const token = jwt.sign({ userid }, 'my_secret_key', { expiresIn: '1h' })
  res.json({ token })
}