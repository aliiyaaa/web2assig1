const express = require('express');
const path = require('path');

const app = express();
const bmiRoutes = require('./bmi');

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', bmiRoutes);

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
