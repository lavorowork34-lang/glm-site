"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, X, Minus, Plus, Trash2, CreditCard, Loader2, Check, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useCartStore, type CartItem } from "@/lib/store/cart-store";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, PaymentElement, useStripe, useElements } from "@stripe/react-stripe-js";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

function CheckoutForm({ 
  onSuccess, 
  onCancel 
}: { 
  onSuccess: () => void;
  onCancel: () => void;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!stripe || !elements || !isReady) {
      return;
    }

    setIsProcessing(true);
    setErrorMessage(null);

    const { error } = await stripe.confirmPayment({
      elements,
      redirect: "if_required",
    });

    if (error) {
      setErrorMessage(error.message || "Errore durante il pagamento");
      setIsProcessing(false);
    } else {
      onSuccess();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="min-h-[300px] max-h-[400px] overflow-y-auto pr-2">
        <PaymentElement 
          onReady={() => setIsReady(true)}
          options={{
            layout: "tabs",
          }}
        />
      </div>
      
      {errorMessage && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-600 dark:text-red-400 text-sm">
          {errorMessage}
        </div>
      )}
      
      <div className="flex gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1"
          disabled={isProcessing}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Indietro
        </Button>
        <Button
          type="submit"
          disabled={!stripe || !elements || isProcessing || !isReady}
          className="flex-1 bg-gradient-to-r from-sky-500 to-blue-700 text-white"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Elaborazione...
            </>
          ) : !isReady ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Caricamento...
            </>
          ) : (
            <>
              <CreditCard className="w-4 h-4 mr-2" />
              Paga Ora
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function CartItemRow({ item }: { item: CartItem }) {
  const { updateQuantity, removeItem } = useCartStore();
  
  const colorClass = item.type === 'corso' 
    ? 'border-sky-500/20 bg-sky-500/5' 
    : 'border-purple-500/20 bg-purple-500/5';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`p-4 rounded-xl border ${colorClass}`}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-sm truncate">{item.name}</h4>
          <p className="text-xs text-gray-500 uppercase tracking-wider">
            {item.type === 'corso' ? 'Corso' : 'Gadget'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => updateQuantity(item.id, item.type, item.quantity - 1)}
          >
            <Minus className="w-3 h-3" />
          </Button>
          <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7"
            onClick={() => updateQuantity(item.id, item.type, item.quantity + 1)}
          >
            <Plus className="w-3 h-3" />
          </Button>
        </div>
        <div className="text-right">
          <p className="font-bold text-sm">€{(item.price * item.quantity).toFixed(2)}</p>
        </div>
        <Button
          variant="ghost"
          size="icon"
          className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-500/10"
          onClick={() => removeItem(item.id, item.type)}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
    </motion.div>
  );
}

export function FloatingCart() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [isLoadingIntent, setIsLoadingIntent] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  const { items, getTotalItems, getTotalPrice, clearCart } = useCartStore();
  
  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleCheckout = async () => {
    if (totalPrice <= 0) return;
    
    setIsLoadingIntent(true);
    
    try {
      const response = await fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: totalPrice,
          items: items.map(i => ({ id: i.id, name: i.name, type: i.type, quantity: i.quantity })),
        }),
      });
      
      const data = await response.json();
      
      if (data.clientSecret) {
        setClientSecret(data.clientSecret);
        setShowCheckout(true);
      } else {
        console.error('Payment intent error:', data.error);
      }
    } catch (error) {
      console.error('Checkout error:', error);
    } finally {
      setIsLoadingIntent(false);
    }
  };

  const handlePaymentSuccess = () => {
    setPaymentSuccess(true);
    clearCart();
    setTimeout(() => {
      setPaymentSuccess(false);
      setShowCheckout(false);
      setClientSecret(null);
      setIsOpen(false);
    }, 3000);
  };

  const handleCancelCheckout = () => {
    setShowCheckout(false);
    setClientSecret(null);
  };

  if (!mounted) return null;

  return (
    <>
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-sky-500 to-blue-700 text-white rounded-full shadow-2xl shadow-sky-500/30"
      >
        <ShoppingCart className="w-6 h-6" />
        <AnimatePresence>
          {totalItems > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0 }}
              className="absolute -top-2 -right-2 w-6 h-6 bg-purple-500 rounded-full text-xs font-bold flex items-center justify-center"
            >
              {totalItems}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !showCheckout && setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            />
            
            <motion.div
              initial={{ opacity: 0, x: 300 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 300 }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white dark:bg-gray-900 shadow-2xl z-50 flex flex-col"
            >
              <div className="p-6 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <h2 className="text-2xl font-bold bg-gradient-to-r from-sky-500 to-blue-700 bg-clip-text text-transparent">
                  {showCheckout ? (paymentSuccess ? 'Pagamento Completato' : 'Checkout') : 'Carrello'}
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  disabled={showCheckout && !paymentSuccess}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {paymentSuccess ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="flex flex-col items-center justify-center h-full text-center"
                  >
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mb-6">
                      <Check className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-green-600 mb-2">
                      Pagamento Riuscito!
                    </h3>
                    <p className="text-gray-500">
                      Grazie per il tuo acquisto.
                    </p>
                  </motion.div>
                ) : showCheckout && clientSecret ? (
                  <Elements
                    stripe={stripePromise}
                    options={{
                      clientSecret,
                      appearance: {
                        theme: 'stripe',
                        variables: {
                          colorPrimary: '#0ea5e9',
                          borderRadius: '12px',
                        },
                      },
                    }}
                  >
                    <div className="mb-6 p-4 bg-gray-100 dark:bg-gray-800 rounded-xl">
                      <p className="text-sm text-gray-500 mb-1">Totale da pagare</p>
                      <p className="text-3xl font-bold">€{totalPrice.toFixed(2)}</p>
                    </div>
                    <CheckoutForm 
                      onSuccess={handlePaymentSuccess}
                      onCancel={handleCancelCheckout}
                    />
                  </Elements>
                ) : items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <ShoppingCart className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
                    <p className="text-gray-500 dark:text-gray-400">
                      Il tuo carrello è vuoto
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                      {items.map((item) => (
                        <CartItemRow key={`${item.type}-${item.id}`} item={item} />
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {!showCheckout && items.length > 0 && (
                <div className="p-6 border-t border-gray-200 dark:border-gray-800 space-y-4">
                  <div className="flex items-center justify-between text-lg">
                    <span className="font-medium">Totale</span>
                    <span className="font-bold text-2xl">€{totalPrice.toFixed(2)}</span>
                  </div>
                  <Button
                    onClick={handleCheckout}
                    disabled={isLoadingIntent}
                    className="w-full h-14 text-lg bg-gradient-to-r from-sky-500 to-blue-700 text-white shadow-lg"
                  >
                    {isLoadingIntent ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Preparazione...
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5 mr-2" />
                        Procedi al Checkout
                      </>
                    )}
                  </Button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
