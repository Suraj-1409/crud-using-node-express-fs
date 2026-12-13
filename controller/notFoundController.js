const notFoundPage = (req, res) => {
      res.render("notFound", {
        title: "Not Found"
    });
};

module.exports = { notFoundPage };