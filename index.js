// Import the required packages
const express = require('express');
const axios = require('axios');

// Create the Express app and set the port
const app = express();
const port = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.use(express.static('public')); // For serving static files like CSS

// Define the root route to fetch a random cocktail
app.get('/', async (req, res) => {
  try {
    const response = await axios.get('https://www.thecocktaildb.com/api/json/v1/1/random.php');
    const drink = response.data.drinks[0];

    // Log the received data for debugging
    console.log(drink);

    // Pass the data to the EJS template
    res.render('index', { drink });

  } catch (error) {
    // Basic error handling
    console.error('Error fetching data from API:', error.message);
    res.render('index', { error: 'Failed to retrieve cocktail. Please try again later.' });
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});