import React, { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useParams } from "react-router";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import { useAuth } from "../hooks/UseAuth";
import { toast } from "react-toastify";

const StripeCheckoutForm = () => {
  const { id } = useParams();
  const [donationDetail, setDonationDetail] = useState();
  const [loader, setLoader] = useState(true);
  const axiosSecure = UseAxiosSecure();
  const { user } = useAuth();
  const stripe = useStripe();
  const elements = useElements();

  const [amount, setAmount] = useState("");
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    axiosSecure.get(`/donation_details/${id}`)
      .then((result) => {
        setDonationDetail(result.data);
      })
      .catch((err) => console.log(err.message))
      .finally(() => setLoader(false));
  }, [id]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setProcessing(true);

    if (!stripe || !elements) return;

    const card = elements.getElement(CardElement);

    if (!amount || isNaN(amount) || Number(amount) <= 0) {
      setError("Please enter a valid amount.");
      setProcessing(false);
      return;
    }

    try {
      // Step 1: Create Payment Method
      const { error: stripeError, paymentMethod } = await stripe.createPaymentMethod({
        type: "card",
        card: card,
        billing_details: {
          name: user?.displayName || "Anonymous",
          email: user?.email || "no-email@example.com"
        },
      });

      if (stripeError) {
        setError(stripeError.message);
        setProcessing(false);
        return;
      }

      // Step 2: Create Payment Intent from backend
      const response = await axiosSecure.post('/create-payment-intent', {
        donerName: user?.displayName,
        amount: Number(amount) * 100, // Convert to cents
        donationId: id,
        email: user?.email
      });

      const clientSecret = response?.data?.clientSecret;

      if (!clientSecret) {
        setError("Something went wrong while creating payment intent.");
        setProcessing(false);
        return;
      }

      // Step 3: Confirm Payment
      const confirmResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id,
      });
      const paymentData = {
          donationId: id,
          email: user?.email,
          amount,
          transactionsId: confirmResult.paymentIntent.id,
          payment_method: confirmResult.paymentIntent.payment_method_types?.[0],
        };

      if (confirmResult.error) {
        setError(confirmResult.error.message);
        setProcessing(false);
      } else if (confirmResult.paymentIntent.status === "succeeded") {
        setSuccess(`Payment of $${amount} successful!`);
        setAmount("");
        elements.getElement(CardElement).clear();
        setProcessing(false);

         const storeRes = await axiosSecure.post("/store_payment", paymentData);
          if (storeRes.data.paymentId) {
          toast.success(storeRes.data.message);
        } else {
          toast.warn("Payment succeeded, but saving failed.");
        }
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
      setProcessing(false);
    }
  };

  const cardStyle = {
    style: {
      base: {
        fontSize: '16px',
        color: '#32325d',
        '::placeholder': {
          color: '#aab7c4',
        },
      },
      invalid: {
        color: '#fa755a',
        iconColor: '#fa755a',
      },
    },
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-md rounded-lg p-6 mt-8">
      <h2 className="text-xl font-semibold text-center text-gray-800 mb-4">Complete Your Donation</h2>

      {donationDetail && (
        <p className="text-center text-gray-600 mb-6">Support for: <strong>{donationDetail.petName}</strong></p>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Donation Amount ($)</label>
          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
            required
            className="w-full px-4 py-2 border rounded-md focus:ring focus:ring-green-400"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Card Information</label>
          <div className="border border-gray-300 p-3 rounded-md">
            <CardElement options={cardStyle} />
          </div>
        </div>

        <button
          type="submit"
          disabled={!stripe || processing}
          className={`w-full py-3 px-4 text-white rounded-md ${processing ? 'bg-green-400' : 'bg-green-600 hover:bg-green-700'}`}
        >
          {processing ? 'Processing...' : `Pay $${amount || '0'}`}
        </button>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {success && <p className="text-green-600 text-sm font-medium">{success}</p>}
      </form>
    </div>
  );
};

export default StripeCheckoutForm;
