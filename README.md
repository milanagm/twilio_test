# Twilio Studio Voice Call Test

This project helps you test and customize Twilio Studio voice calls with personalized responses.

## 📁 Project Structure

```
.
├── twilio_call.js              # Main script to trigger calls
├── webhook_api.js              # Optional backend for personalization
├── package.json                # Dependencies
├── .env.example                # Environment variables template
├── SETUP.md                    # Setup instructions
├── TWILIO_CUSTOMIZATION_GUIDE.md    # How customization works
├── PERSONALIZATION_GUIDE.md    # 5 methods to personalize responses
└── README.md                   # This file
```

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Environment Variables
```bash
cp .env.example .env
# Edit .env and add your TWILIO_AUTH_TOKEN
export TWILIO_AUTH_TOKEN='your_auth_token_here'
```

### 3. Run a Test Call
```bash
node twilio_call.js
```

You should see output like:
```
🚀 Twilio Studio Flow Trigger

Account SID: <your_account_sid>
Flow SID: <your_flow_sid>
To Number: <your_to_number>
From Number: <your_from_number>
-----------------------------------

📞 Example 1: Basic Call

✅ Call Triggered Successfully!

📋 Execution Details:
   - Execution SID: FNxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   - Status: queued
   - Date Created: 2025-12-11T10:30:00.000Z
```

## 📞 Available Commands

```bash
# Basic call with default flow
npm run call:basic
# or
node twilio_call.js

# Call with custom greeting message
npm run call:greeting
# or
node twilio_call.js custom greeting

# Call with support message
npm run call:support
node twilio_call.js custom support

# Call with billing message
npm run call:billing
node twilio_call.js custom billing
```

## 🎯 Understanding Your Setup

### Your Twilio Configuration
- **Account SID**: Add to `.env` file
- **Flow SID**: Add to `.env` file
- **Test Phone (To)**: Add to `.env` file
- **Caller ID (From)**: Add to `.env` file

### How It Works

1. **Script** → Sends execution request to Twilio
2. **Twilio** → Triggers your Studio Flow
3. **Studio Flow** → Controls what the caller hears
4. **Response** → You see execution details in terminal

## 🎨 Personalizing Responses

### Method 1: Use Different Messages (Simplest)
```bash
node twilio_call.js custom support    # Support greeting
node twilio_call.js custom billing    # Billing greeting
```

### Method 2: Pass Custom Parameters
Edit `twilio_call.js` and modify the parameters object:
```javascript
parameters: JSON.stringify({
    customMessage: 'Your custom greeting here',
    userId: 'user_123'
})
```

Then reference in Studio: `{{trigger.parameters.customMessage}}`

### Method 3: Use Webhooks (Most Powerful)
Run the webhook API:
```bash
npm install express  # Install Express first
node webhook_api.js
```

Then in your Studio Flow:
1. Add Webhook widget
2. URL: `http://localhost:3000/greeting/{{contact.identity}}`
3. Add Say widget with text: `{{widgets.Webhook.parsed.greeting}}`

**See PERSONALIZATION_GUIDE.md for all 5 methods with examples!**

## 📊 Monitoring Calls

### In Terminal
Run the script and watch for:
- ✅ Success: Execution SID returned
- ❌ Error: Status code and error message

### In Twilio Console
1. Go to https://console.twilio.com/studio
2. Click on your flow
3. View "Executions" tab
4. Click on execution to see logs and webhook calls

## 🔧 Advanced Usage

### Custom Webhook Endpoints

The `webhook_api.js` provides several endpoints:

```bash
# Start the webhook server
node webhook_api.js

# Test endpoints (in another terminal)
curl http://localhost:3000/greeting/<your_phone_number>
curl http://localhost:3000/customer-info/<your_phone_number>
curl http://localhost:3000/dynamic-message/<your_phone_number>/support
curl http://localhost:3000/vip-check/<your_phone_number>
```

### Adding Your Own Endpoints

Edit `webhook_api.js` and add:
```javascript
app.get('/your-endpoint/:phone', (req, res) => {
    const phone = req.params.phone;
    // Your logic here
    res.json({
        yourField: 'your value'
    });
});
```

Then use in Studio:
- Webhook URL: `http://localhost:3000/your-endpoint/{{contact.identity}}`
- Access in Say widget: `{{widgets.Webhook.parsed.yourField}}`

## 📖 Documentation

- **SETUP.md** - Detailed setup instructions and troubleshooting
- **TWILIO_CUSTOMIZATION_GUIDE.md** - How Twilio customization works
- **PERSONALIZATION_GUIDE.md** - 5 methods to personalize responses with code examples

## 🐛 Troubleshooting

### "TWILIO_AUTH_TOKEN environment variable not set"
```bash
export TWILIO_AUTH_TOKEN='your_token_here'
node twilio_call.js
```

### "401 Unauthorized"
- Check your Auth Token is correct
- Get new token from: https://console.twilio.com/account/keys-credentials

### "404 Not Found"
- Verify Flow SID is correct in `.env`
- Check account SID is correct in `.env`

### No incoming call
- Verify phone number is on trial account whitelist
- Check Studio Flow has Say/Play widget configured
- Review execution logs in Twilio console

## 📚 Key Concepts

**Execution**: A single run/instance of your Studio Flow
**Flow**: Your visual IVR workflow configured in Twilio Studio
**Webhook**: Your backend API called during the flow for dynamic data
**Parameters**: Custom data passed from your script to the flow
**Say Widget**: Makes Twilio speak text or play audio
**Gather Widget**: Collects user input (digit presses/speech)

## 🎓 Learning Path

1. **Day 1**: Run basic calls, understand Flow SID and Execution SID
2. **Day 2**: Try custom parameters (greeting, support, billing)
3. **Day 3**: Edit Studio Flow to add Say widgets and messages
4. **Day 4**: Create webhook API and test endpoints
5. **Day 5**: Connect webhook to Studio Flow and personalize responses

## 🚀 Next Steps

1. **Edit Your Studio Flow**: https://console.twilio.com/studio
   - Add Say widget with your greeting
   - Add Gather widget to collect input
   - Add Split widget for conditional logic

2. **Create Backend API**:
   - Use webhook_api.js as template
   - Add your database queries
   - Fetch real customer data

3. **Integrate Webhooks**:
   - Add Webhook widget in Studio
   - Point to your backend API
   - Reference response in Say widgets

4. **Test & Monitor**:
   - Run different call scenarios
   - Check logs in Twilio console
   - Refine based on execution data

## 📞 Twilio Resources

- [Twilio Studio](https://www.twilio.com/docs/studio)
- [Studio Variables](https://www.twilio.com/docs/studio/user-guide/variables)
- [Webhooks](https://www.twilio.com/docs/studio/user-guide/webhooks)
- [Node.js SDK](https://www.twilio.com/docs/libraries/node)
- [API Reference](https://www.twilio.com/docs/voice/api)

## 💡 Tips

- **Test first with parameters** before building complex webhooks
- **Use Twilio console logs** to debug flow issues
- **Start simple** with basic Say widgets, then add complexity
- **Monitor API performance** if using webhooks (they add latency)
- **Use try/catch** in webhooks for error handling

---

**Made for Twilio Testing** | Last Updated: December 2025
