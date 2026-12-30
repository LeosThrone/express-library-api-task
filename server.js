//Task 1
const bookRoutes = require('./routes/bookRoutes');
const express = require('express');
const logger = require('./middleware/logger');

const app = express();

app.use(logger);
app.use(express.json());
app.use(express.static('public'));
app.use('/books', bookRoutes);

app.get('/',(req,res)=>{
    res.send('Welcome to the Book Server!');
});

app.listen(3000, ()=>{
    console.log(`Server is running on port 3000!`);
})