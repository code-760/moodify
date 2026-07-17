require('dotenv').config()
const app = require('./src/app');
const concteDb = require('./src/config/concatDB');

concteDb()

app.listen(3000, () => {
  console.log(`Server started on port`);
});
