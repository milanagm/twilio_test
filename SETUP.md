# Setup Instructions

## Prerequisites
- Node.js installed
- Your Twilio Account SID and Auth Token
- Twilio CLI (optional, for advanced features)

## Step 1: Install Dependencies

```bash
npm init -y
npm install twilio dotenv
```

## Step 2: Configure Environment Variables

Copy the example file and add your auth token:

```bash
cp .env.example .env
# Edit .env and add your TWILIO_AUTH_TOKEN
```

## Step 3: Run Your First Call

```bash
# Basic call (no customization)
node twilio_call.js

# Call with custom message
node twilio_call.js custom greeting
```

## Understanding the Response

When you run the script, you'll see:
- **Execution SID**: Unique identifier for this call execution
- **Status**: Current status (typically "queued" initially)
- **Date Created**: When the execution was created
- **Full Response**: Complete JSON object with all execution details

## Customization Approaches

### Approach 1: Parameters (Simple)
Pass custom data in the script:
```javascript
parameters: JSON.stringify({
    customMessage: 'Your message here',
    userId: 'user_123'
})
```
Then reference in Studio: `{{trigger.parameters.customMessage}}`

### Approach 2: Webhooks (Powerful)
Call your backend API from Studio to:
- Fetch customer data
- Generate dynamic messages
- Check customer status
- Route to different departments

### Approach 3: Flow Logic (Visual)
Edit your Studio Flow to:
- Add conditional splits based on phone number/time
- Route to different Say widgets
- Collect user input with Gather widget

## Next Steps

1. **Customize Your Flow**: Edit the flow in Twilio Studio console
2. **Add Say Widget**: Use text-to-speech or audio files
3. **Add Webhooks**: Call your backend for dynamic responses
4. **Test with Parameters**: Pass different custom parameters
5. **Add Gather Widget**: Collect user input (digit presses)
6. **Monitor Execution**: Check logs in Twilio console

## Troubleshooting

### Error: "TWILIO_AUTH_TOKEN environment variable not set"
```bash
export TWILIO_AUTH_TOKEN='your_token_here'
node twilio_call.js
```

### Error: 401 Unauthorized
- Check your Auth Token is correct
- Regenerate token in Twilio console if needed

### Error: 404 Not Found
- Verify Flow SID is correct
- Check account SID matches

### Call not received
- Check phone number format (must include country code)
- Verify phone is on trial account whitelist
- Check Studio Flow configuration

## Resources

- Twilio Studio Docs: https://www.twilio.com/docs/studio
- Twilio Node.js SDK: https://www.twilio.com/docs/libraries/node
- Studio Variables Reference: https://www.twilio.com/docs/studio/user-guide/variables
- Webhook Documentation: https://www.twilio.com/docs/studio/user-guide/webhooks
