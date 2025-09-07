import React from 'react'
import { PayPalScriptProvider, PayPalButtons, FUNDING } from "@paypal/react-paypal-js"

interface PayPalButtonProps {
    amount: string;
    onSuccess: (details: any) => void
}

const PayPalButton = ({ amount, onSuccess }: PayPalButtonProps) => {
  return (
    <PayPalScriptProvider 
      options={{
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID!,
        currency: "USD",
        intent: "capture"
      }}
    >
      <PayPalButtons
        fundingSource={FUNDING.PAYPAL}
        createOrder={(data, actions) => { // Добавлен параметр data
          return actions.order.create({
            purchase_units: [{
              amount: {
                value: amount,
                currency_code: "USD" 
              }
            }]
          })
        }} 
        onApprove={(data, actions) => { // Добавлен параметр data
          return actions.order!.capture().then((details) => {
            onSuccess(details)
          })
        }}
        style={{
          layout: "vertical",
          color: "blue",
          shape: "rect",
          label: "paypal"
        }}
      />
    </PayPalScriptProvider>
  )
}

export default PayPalButton