exports.sayHello = (req, res) => {
  res.json({ message: 'Hello Vue!' });
};

exports.getMessage = (req, res) => {
  res.json({ message: '來自後端的問候' });
};

