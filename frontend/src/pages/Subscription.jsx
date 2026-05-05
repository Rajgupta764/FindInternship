import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Subscription.css';

const Subscription = () => {
  const [loading, setLoading] = useState(false);
  const { user, logout } = useAuth();

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);
    
    const isScriptLoaded = await loadRazorpayScript();
    if (!isScriptLoaded) {
      alert('Failed to load payment gateway');
      setLoading(false);
      return;
    }

    try {
      const response = await axios.post('https://findinternship-eq1.onrender.com/api/payments/create-order');
      const order = response.data;

      if (!process.env.REACT_APP_RAZORPAY_KEY_ID) {
        alert('Payment configuration is missing. Please contact support.');
        setLoading(false);
        return;
      }

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: 'Internship Portal',
        description: '1 Month Subscription',
        order_id: order.id,
        handler: async (response) => {
          const verifyResponse = await axios.post('https://findinternship-eq1.onrender.com/api/payments/verify', {
            order_id: response.razorpay_order_id,
            payment_id: response.razorpay_payment_id,
            signature: response.razorpay_signature,
          });
          
          if (verifyResponse.data.success) {
            alert('Payment successful! You can now apply for internships.');
            window.location.href = '/';
          } else {
            alert('Payment verification failed');
          }
        },
        prefill: {
          email: user?.email,
        },
        theme: {
          color: '#007bff',
        },
      };
      
      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Error creating payment order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="subscription">
      <h1>Get Premium Access</h1>
      <div className="pricing-card">
        <div className="price">₹20</div>
        <div className="period">/ month</div>
        <ul className="features">
          <li>✓ Apply to unlimited internships</li>
          <li>✓ Access to all opportunities</li>
          <li>✓ Early access to new listings</li>
          <li>✓ Priority support</li>
        </ul>
        <button onClick={handlePayment} disabled={loading} className="subscribe-btn">
          {loading ? 'Processing...' : 'Subscribe Now'}
        </button>
        {user?.subscription?.isActive && (
          <div className="active-subscription">
            Your subscription is active until {new Date(user.subscription.expiresAt).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
};

export default Subscription;