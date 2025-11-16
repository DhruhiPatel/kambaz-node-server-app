export default function PathParameters(app) {
  const add = (req, res) => {
    const { a, b } = req.params;
    const sum = parseInt(a) + parseInt(b);
    res.send(sum.toString());
  };

  const subtract = (req, res) => {
    const { a, b } = req.params;
    const result = parseInt(a) - parseInt(b);
    res.send(result.toString());
  };

  const multiply = (req, res) => {
    const { a, b } = req.params;
    const result = parseInt(a) * parseInt(b);
    res.send(result.toString());
  };

  const divide = (req, res) => {
    const { a, b } = req.params;
    const denominator = parseInt(b);

    if (denominator === 0) {
      return res.status(400).send("Error: Division by zero is not allowed");
    }

    const result = parseInt(a) / denominator;
    res.send(result.toString());
  };

  app.get("/lab5/add/:a/:b", add);
  app.get("/lab5/subtract/:a/:b", subtract);
  app.get("/lab5/multiply/:a/:b", multiply);
  app.get("/lab5/divide/:a/:b", divide);
}
