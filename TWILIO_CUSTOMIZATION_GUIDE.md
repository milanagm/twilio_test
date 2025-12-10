# Twilio Studio Flow - Customization Guide

## Overview
Twilio Studio is a visual flow builder that allows you to create IVR (Interactive Voice Response) systems. The script triggers an **execution** of a pre-built flow.

## How Customization Works

### 1. **Flow-Level Customization (PRIMARY METHOD)**
The flow definition you created in Twilio Studio console contains all the logic for what happens when someone receives a call. This includes:

- **IVR Menu Options**: What voice prompts play
- **Conditional Logic**: Different paths based on user input (digit presses, speech recognition)
- **Say/Play Actions**: Text-to-speech messages or pre-recorded audio
- **Gather Actions**: Collect user input
- **Webhooks**: Call external APIs to dynamically generate responses

### 2. **Execution-Level Customization (via Parameters)**
You can pass custom data to the flow execution using `Context` variables:

```javascript
client.studio.v2.flows('YOUR_FLOW_SID')
    .executions
    .create({
        to: '+491781833787',
        from: '+12058096071',
        parameters: JSON.stringify({
            customMessage: 'Hello, this is a custom message',
            userId: '12345',
            callType: 'billing_inquiry'
        })
    })
```

These variables are accessible in your Studio Flow as `trigger.parameters.customMessage`, etc.

### 3. **Real-Time Customization (via Studio Features)**

#### A. **Say/Play Widget** (for voice responses)
- Text-to-Speech: Convert any text to speech
- Pre-recorded Audio: Play MP3 files from a URL
- Can reference variables: `{{trigger.parameters.message}}`

#### B. **Gather Widget** (for user input collection)
- Collect keypad input
- Capture speech input
- Route to different paths based on response

#### C. **Webhooks Widget** (for dynamic content)
- Call your backend API during the flow execution
- Fetch customer data, generate personalized messages
- Update the flow based on API response

**Example Webhook Flow:**
```
1. User calls → Studio Flow executes
2. Webhook Widget → Calls your API: GET /user/+491781833787
3. Your API returns: { name: 'John', message: 'Welcome John' }
4. Say Widget → Plays: "Welcome John"
```

#### D. **Split Widget** (for conditional routing)
- Route calls based on time of day, customer tier, phone number, etc.

### 4. **Most Common Customization Patterns**

#### Pattern A: Customer-Specific Greeting
```javascript
// In your backend API
app.get('/call-context/:phone', (req, res) => {
    const phone = req.params.phone;
    const customer = getCustomer(phone);
    res.json({
        name: customer.name,
        greeting: `Hello ${customer.name}, thank you for calling`,
        accountType: customer.tier
    });
});
```

In Studio:
1. Webhook Widget → Call your API with {{contact.identity}}
2. Say Widget → Play {{widgets.FetchCustomer.parsed.greeting}}

#### Pattern B: Dynamic Message Based on Call Type
```javascript
const client = require('twilio')(accountSid, authToken);

const callTypes = {
    'support': 'Support team greeting',
    'sales': 'Sales team greeting',
    'billing': 'Billing team greeting'
};

client.studio.v2.flows('YOUR_FLOW_SID')
    .executions
    .create({
        to: '+491781833787',
        from: '+12058096071',
        parameters: JSON.stringify({
            callType: 'support',
            customGreeting: callTypes['support']
        })
    });
```

#### Pattern C: Webhook for Complex Logic
In Studio Flow:
1. Trigger event
2. Webhook Widget → Send request to your server
3. Server processes and returns custom data
4. Say/Play Widget uses the response

## Implementation Steps

### Step 1: Update Your Script
Use the code in `twilio_call.js` with optional parameters:

```javascript
.create({
    to: '+491781833787',
    from: '+12058096071',
    parameters: JSON.stringify({
        customMessage: 'Your custom message here',
        userId: 'test_user_123'
    })
})
```

### Step 2: Edit Your Studio Flow
1. Go to https://console.twilio.com/studio
2. Click on your flow
3. Add/modify widgets:
   - **Say Widget**: For voice messages
   - **Webhook Widget**: For dynamic data
   - **Gather Widget**: For user input
   - **Split Widget**: For conditional logic

### Step 3: Reference Variables in Widgets
- `{{trigger.parameters.customMessage}}` - Your custom parameters
- `{{contact.identity}}` - Phone number being called
- `{{widgets.WIDGET_NAME.parsed.fieldName}}` - Webhook responses

## Testing

Run your script:
```bash
export TWILIO_AUTH_TOKEN='your_auth_token'
node twilio_call.js
```

Check the response to confirm execution SID, then:
1. Check your phone for the call
2. Verify Execution Logs in Twilio console for webhook responses

## Advanced: Personalization Example

**Complete Flow Setup:**
1. User calls → Execution created with phone number
2. Webhook Widget makes API call to your server with phone number
3. Your server queries database for customer info
4. Returns personalized greeting
5. Say Widget plays the greeting
6. Gather Widget collects user selection
7. Split Widget routes based on selection

This allows you to create fully personalized experiences per caller!
