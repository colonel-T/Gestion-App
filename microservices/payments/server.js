require('dotenv').config();
const express = require('express');
const cors = require('cors');
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Create a payment intent
app.post('/api/payments/initiate', async (req, res) => {
  const { amount } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Stripe expects cents
      currency: 'usd',
      payment_method_types: ['card'],
    });

    res.json({ clientSecret: paymentIntent.client_secret, status: 'success' });
  } catch (err) {
    console.error(err);
    res.json({ status: 'failed', error: err.message });
  }
});

const PORT = 5001;
app.listen(PORT, () => console.log(`Payments microservice running on port ${PORT}`));