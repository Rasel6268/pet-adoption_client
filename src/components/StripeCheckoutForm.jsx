import React, { useEffect, useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import UseAxiosSecure from "../hooks/UseAxiosSecure";
import { useAuth } from "../hooks/UseAuth";
import { toast } from "react-toastify";

const StripeCheckoutForm = ({ id, onClose }) => {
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
    axiosSecure
      .get(`/donation_details/${id}`)
      .then((result) => setDonationDetail(result.data))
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
      const { error: stripeError, paymentMethod } =
        await stripe.createPaymentMethod({
          type: "card",
          card,
          billing_details: {
            name: user?.displayName || "Anonymous",
            email: user?.email || "no-email@example.com",
          },
        });

      if (stripeError) {
        setError(stripeError.message);
        setProcessing(false);
        return;
      }

      const response = await axiosSecure.post("/create-payment-intent", {
        donerName: user?.displayName,
        amount: Number(amount) * 100,
        donationId: id,
        email: user?.email,
      });

      const clientSecret = response?.data?.clientSecret;

      if (!clientSecret) {
        setError("Failed to create payment intent.");
        setProcessing(false);
        return;
      }

      const confirmResult = await stripe.confirmCardPayment(clientSecret, {
        payment_method: paymentMethod.id,
      });

      const paymentData = {
        donationId: id,
        donerName: user?.displayName,
        pet: donationDetail.petName,
        email: user?.email,
        amount,
        transactionsId: confirmResult.paymentIntent.id,
        payment_method: confirmResult.paymentIntent.payment_method_types?.[0],
        status: 'succeeded'
      };
      console.log(paymentData)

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
          if (onClose) onClose();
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
        fontSize: "16px",
        color: "#32325d",
        "::placeholder": {
          color: "#aab7c4",
        },
      },
      invalid: {
        color: "#fa755a",
        iconColor: "#fa755a",
      },
    },
  };

  return (
    <div className="bg-white p-4 rounded-md">
      <h2 className="text-lg font-semibold mb-3 text-gray-800 text-center">
        Support {donationDetail?.petName}
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="number"
          placeholder="Enter amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          min="1"
          required
          className="w-full px-4 py-2 border rounded-md focus:ring focus:ring-green-400"
        />

        <div className="border border-gray-300 p-3 rounded-md">
          <CardElement options={cardStyle} />
        </div>

        <button
          type="submit"
          disabled={!stripe || processing}
          className={`w-full py-2 px-4 cursor-pointer text-white rounded-md ${
            processing ? "bg-green-400" : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {processing ? "Processing..." : `Pay $${amount || "0"}`}
        </button>

        {error && <p className="text-red-500 text-sm">{error}</p>}
        {success && (
          <p className="text-green-600 text-sm font-medium">{success}</p>
        )}
      </form>
    </div>
  );
};

export default StripeCheckoutForm;
