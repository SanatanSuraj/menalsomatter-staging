import Stripe from 'stripe';

export const config = {
  api: {
    bodyParser: false,
  },
};

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-04-10',
});

// In-memory storage for demo purposes (in production, use a real database)
let userCredits = new Map();
let transactions = [];

export default async function handler(req, res) {
  const rawBody = await new Promise((resolve) => {
    let data = '';
    req.on('data', (chunk) => (data += chunk));
    req.on('end', () => resolve(data));
  });

  const signature = req.headers['stripe-signature'];
  if (!signature) {
    return res.status(400).send('Missing Stripe signature');
  }

  let event;

  try {
    event = stripe.webhooks.constructEvent(
      rawBody,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Log Stripe event ID for audit
  console.log(`Processing Stripe event: ${event.id} of type: ${event.type}`);

  try {
    if (event.type === 'payment_intent.succeeded') {
      const paymentIntent = event.data.object;
      
      // Extract customer information
      const customerEmail = paymentIntent.receipt_email || 'anonymous@example.com';
      const amount = paymentIntent.amount / 100; // Convert from cents to dollars
      
      // Add credits to user's account (1 credit per $10 donated)
      const creditsToAdd = Math.floor(amount / 10);
      const currentCredits = userCredits.get(customerEmail) || 0;
      const newCredits = currentCredits + creditsToAdd;
      userCredits.set(customerEmail, newCredits);
      
      // Store transaction in DB (in-memory for demo)
      const transaction = {
        id: paymentIntent.id,
        customerEmail,
        amount,
        creditsAdded: creditsToAdd,
        timestamp: new Date().toISOString(),
        stripeEventId: event.id,
        status: 'completed'
      };
      transactions.push(transaction);
      
      console.log(`Payment successful for ${customerEmail}: $${amount}, Credits added: ${creditsToAdd}, Total credits: ${newCredits}`);
      console.log(`Transaction stored: ${JSON.stringify(transaction)}`);
      
    } else if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      console.log(`Checkout session completed for customer: ${session.customer}`);
      
      // Store session completion for audit
      const sessionRecord = {
        id: session.id,
        customerId: session.customer,
        amount: session.amount_total / 100,
        timestamp: new Date().toISOString(),
        stripeEventId: event.id,
        status: 'completed'
      };
      transactions.push(sessionRecord);
      
    } else {
      console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ 
      received: true, 
      eventId: event.id,
      eventType: event.type,
      processed: true
    });
    
  } catch (error) {
    console.error('Error processing webhook:', error);
    res.status(500).json({ 
      error: 'Webhook processing failed',
      eventId: event.id,
      details: error.message
    });
  }
}
