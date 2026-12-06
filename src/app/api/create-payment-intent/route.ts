import { NextResponse, NextRequest } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2025-05-28.basil',
});

export async function POST(req: NextRequest) {
  try {
    const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

    // Se Stripe non è configurato, restituisce un errore controllato
    if (!stripeSecretKey) {
      return NextResponse.json(
        {
          error: 'Il sistema di pagamento non è attualmente disponibile.',
        },
        { status: 503 }
      );
    }

    // Inizializza Stripe soltanto quando viene effettuata una richiesta
    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2025-05-28.basil',
    });

    const data = await req.json();
    const { amount, items } = data;

    if (!amount || amount <= 0) {
      return NextResponse.json(
        { error: 'Invalid amount' },
        { status: 400 }
      );
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100),
      currency: 'eur',
      automatic_payment_methods: { enabled: true },
      metadata: {
        items: JSON.stringify(items || []),
      },
    });

    return NextResponse.json(
      { clientSecret: paymentIntent.client_secret },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error('Stripe payment error:', error);

    return NextResponse.json(
      { error: 'Impossibile elaborare il pagamento.' },
      { status: 500 }
    );
  }
}