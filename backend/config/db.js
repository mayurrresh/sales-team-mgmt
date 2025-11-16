const express = require('express');
const app = express();
const port = 3000;

const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://mayureshkahar777_db_user:pfS3cLDNnMYz39vI@cluster1.gkywbxk.mongodb.net/', {useNewUrlParser: true, useUnifiedTopology: true });

const db = mongoose.connection;
db.on('error', console.error.bind(console, "Mongodb connection error"));
db.once('open', () => {
    console.log("Connected to MongoDB");
});

//sample api testing
app.get('/items', (req, res) => {
    res.json ({ message: 'Get all items'});
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})
