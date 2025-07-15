import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import StripeCheckoutForm from '../components/StripeCheckoutForm';

const Payment = () => {
    const stripePromise = loadStripe('pk_test_51RggLvCznRo03k4hoO7oBPA4corLAtWHbi3GUAWhAo93WobhaR9Iw32epBoagd1FnFgt8vRUKyTEpRpGIFq5fzib00WEvpvr8X ');
    return (
        <div>
            <Elements stripe={stripePromise}>
              <StripeCheckoutForm></StripeCheckoutForm>
            </Elements>
        </div>
    );
};

export default Payment;