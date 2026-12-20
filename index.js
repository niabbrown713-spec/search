const express = require('express');
const Unblocker = require('unblocker');
const app = express();
const unblocker = new Unblocker({ prefix: '/proxy/' });
app.use(unblocker);
app.get('/', (req, res) => {
  res.send('Node Unblocker is running');
});
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Node Unblocker Server running on http://localhost:${PORT}`);
}).on('upgrade', unblocker.onUpgrade);