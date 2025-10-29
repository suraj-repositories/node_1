import 'dotenv/config';
import Stripe from 'stripe';
import process from 'node:process';

const stripe = new Stripe(process.env.STRIPE_KEY);

const PaymentController = {
    // Create embedded checkout session
    async create_payment(req, res, next) {
        try {
            const YOUR_DOMAIN = "http://localhost:3000";
            const { amount = 40, currency = 'usd', product_name = 'Sample Product' } = req.body;

            // Create Checkout Session
            const session = await stripe.checkout.sessions.create({
                ui_mode: 'embedded',
                payment_method_types: ['card'],
                line_items: [
                    {
                        price_data: {
                            currency,
                            product_data: {
                                name: product_name,
                            },
                            unit_amount: amount * 100, // convert to cents
                        },
                        quantity: 1,
                    },
                ],
                mode: 'payment',
                return_url: `${YOUR_DOMAIN}/api/v1/payment/success?session_id={CHECKOUT_SESSION_ID}`,
            });

            // Respond with client secret for embedding on frontend
            res.status(200).send({ clientSecret: session.client_secret });
        } catch (error) {
            console.error('Stripe Error:', error);
            res.status(500).json({ error: error.message });
        }
    },

    // Success endpoint — called after Stripe redirect
    async success(req, res, next) {
        try {
            const sessionId = req.query.session_id;
            if (!sessionId) {
                return res.status(400).json({ error: 'Missing session_id' });
            }

            const session = await stripe.checkout.sessions.retrieve(sessionId);
            console.log('Payment success:', session);

            return res.status(200).send('Payment successful!');
        } catch (error) {
            console.error('Success route error:', error);
            res.status(500).json({ error: error.message });
        }
    },

    // Check session payment status
    async session_status(req, res, next) {
        try {
            const sessionId = req.query.session_id;
            if (!sessionId) {
                return res.status(400).json({ error: 'Missing session_id' });
            }

            const session = await stripe.checkout.sessions.retrieve(sessionId);

            res.status(200).send({
                status: session.status,
                customer_email: session.customer_details?.email || null,
            });
        } catch (error) {
            console.error('Session status error:', error);
            res.status(500).json({ error: error.message });
        }
    },

    async cancel(req, res, next) {
        console.log('Payment cancelled:', req.body);
        return res.status(200).send('Payment cancelled.');
    },
};

export default PaymentController;
