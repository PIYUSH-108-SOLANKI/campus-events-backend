const testAPI = (req, res) => {
  res.json({
    success: true,
    message: "CampusEvents Backend is running"
  });
};

module.exports = { testAPI };
