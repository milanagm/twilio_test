#!/usr/bin/env node

/**
 * Simple Webhook API for Twilio Studio
 * Call this from your Studio Flow to personalize responses
 */

const express = require('express');
const app = express();

// Simulated customer database
const customers = {
    '+491781833787': {
        name: 'Milan',
        tier: 'premium',
        status: 'active',
        balance: '$5,000'
    },
    '+12058096071': {
        name: 'Support Agent',
        tier: 'vip',
        status: 'active',
        balance: '$0'
    },
    '+4917818337877': {
        name: 'Test User',
        tier: 'standard',
        status: 'pending',
        balance: '$100'
    }
};

/**
 * GET /greeting/:phone
 * Returns personalized greeting based on phone number
 */
app.get('/greeting/:phone', (req, res) => {
    const phone = req.params.phone;
    const customer = customers[phone] || {
        name: 'Valued Customer',
        tier: 'standard',
        status: 'active'
    };

    res.json({
        success: true,
        greeting: `Hello ${customer.name}! Welcome to our service. Your account status is ${customer.status}.`,
        name: customer.name,
        tier: customer.tier,
        message: `Thank you for calling. We found your account.`
    });
});

/**
 * GET /customer-info/:phone
 * Returns detailed customer information
 */
app.get('/customer-info/:phone', (req, res) => {
    const phone = req.params.phone;
    const customer = customers[phone] || {
        name: 'New Customer',
        tier: 'standard',
        status: 'new',
        balance: 'N/A'
    };

    const greeting = customer.tier === 'premium'
        ? `Welcome back, VIP member ${customer.name}!`
        : customer.tier === 'standard'
        ? `Hello ${customer.name}, thanks for calling!`
        : `Premium member ${customer.name}, thank you for your continued support!`;

    res.json({
        name: customer.name,
        tier: customer.tier,
        status: customer.status,
        balance: customer.balance,
        greeting: greeting,
        routeTo: customer.tier === 'premium' ? 'vip-support' : 'general-support'
    });
});

/**
 * GET /dynamic-message/:phone/:type
 * Returns dynamic message based on type
 */
app.get('/dynamic-message/:phone/:type', (req, res) => {
    const phone = req.params.phone;
    const type = req.params.type;
    const customer = customers[phone] || { name: 'Guest' };

    const messages = {
        support: `Thank you ${customer.name}, an agent will assist you shortly.`,
        billing: `Let's review your account, ${customer.name}. Your current balance is ${customers[phone]?.balance || 'unknown'}.`,
        sales: `Hi ${customer.name}! Our sales team is ready to help with your inquiry.`,
        feedback: `We'd love to hear from you, ${customer.name}! Please share your feedback.`,
        default: `How can we help you today, ${customer.name}?`
    };

    res.json({
        message: messages[type] || messages.default,
        type: type,
        timestamp: new Date().toISOString()
    });
});

/**
 * GET /vip-check/:phone
 * Determines routing based on customer tier
 */
app.get('/vip-check/:phone', (req, res) => {
    const phone = req.params.phone;
    const customer = customers[phone];
    const isVIP = customer && customer.tier === 'premium';
    const isKnownCustomer = !!customer;

    res.json({
        isVIP: isVIP,
        isKnownCustomer: isKnownCustomer,
        routingPath: isVIP ? 'vip-priority' : isKnownCustomer ? 'returning-customer' : 'new-customer',
        greeting: isVIP
            ? `VIP Welcome! We have prioritized your call.`
            : isKnownCustomer
            ? `Welcome back!`
            : `Welcome to our service!`
    });
});

/**
 * GET /health
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Error handler
 */
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(500).json({
        success: false,
        error: err.message
    });
});

/**
 * Start server
 */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`\n🚀 Twilio Webhook API Server Running`);
    console.log(`📍 Port: ${PORT}`);
    console.log(`\n📋 Available Endpoints:\n`);
    console.log(`   GET /greeting/:phone`);
    console.log(`       Example: /greeting/+491781833787`);
    console.log(`       Returns: Personalized greeting\n`);
    console.log(`   GET /customer-info/:phone`);
    console.log(`       Example: /customer-info/+491781833787`);
    console.log(`       Returns: Full customer data + routing\n`);
    console.log(`   GET /dynamic-message/:phone/:type`);
    console.log(`       Example: /dynamic-message/+491781833787/support`);
    console.log(`       Types: support, billing, sales, feedback\n`);
    console.log(`   GET /vip-check/:phone`);
    console.log(`       Example: /vip-check/+491781833787`);
    console.log(`       Returns: VIP status and routing\n`);
    console.log(`   GET /health`);
    console.log(`       Health check endpoint\n`);
    console.log(`💡 In your Studio Flow, use URLs like:`);
    console.log(`   http://localhost:3000/greeting/{{contact.identity}}`);
    console.log(`   https://your-api.com/customer-info/{{contact.identity}}\n`);
});

module.exports = app;
