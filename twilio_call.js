#!/usr/bin/env node

/**
 * Twilio Studio Flow Execution Script
 * Triggers a call through your configured Studio Flow
 */

require('dotenv').config();

const accountSid = process.env.TWILIO_ACCOUNT_SID || 'your_account_sid_here';
const authToken = process.env.TWILIO_AUTH_TOKEN;

if (!authToken) {
    console.error('❌ Error: TWILIO_AUTH_TOKEN environment variable not set');
    console.error('Set it with: export TWILIO_AUTH_TOKEN="your_token_here"');
    process.exit(1);
}

const client = require('twilio')(accountSid, authToken);
const FLOW_SID = process.env.TWILIO_FLOW_SID || 'your_flow_sid_here';

/**
 * Example 1: Basic call without customization
 */
function basicCall() {
    console.log('\n📞 Example 1: Basic Call\n');
    
    return client.studio.v2.flows(FLOW_SID)
        .executions
        .create({
            to: '+491781833787',
            from: '+12058096071',
        });
}

/**
 * Example 2: Call with custom parameters
 */
function customParametersCall(messageType = 'greeting') {
    console.log('\n📞 Example 2: Call with Custom Parameters\n');
    
    const messages = {
        greeting: 'Hello! This is a test call from your Twilio application.',
        support: 'Thank you for contacting support. Please wait for the next available agent.',
        billing: 'Thank you for calling billing. Your account is in good standing.',
    };

    return client.studio.v2.flows(FLOW_SID)
        .executions
        .create({
            to: '+491781833787',
            from: '+12058096071',
            parameters: JSON.stringify({
                customMessage: messages[messageType] || messages.greeting,
                messageType: messageType,
                timestamp: new Date().toISOString(),
            })
        });
}

/**
 * Main execution
 */
async function main() {
    try {
        console.log('🚀 Twilio Studio Flow Trigger\n');
        console.log('Account SID:', accountSid);
        console.log('Flow SID:', FLOW_SID);
        console.log('To Number: +491781833787');
        console.log('From Number: +12058096071');
        console.log('-----------------------------------\n');

        // Choose which example to run
        const example = process.argv[2] || 'basic';
        
        let execution;
        if (example === 'custom') {
            const messageType = process.argv[3] || 'greeting';
            execution = await customParametersCall(messageType);
        } else {
            execution = await basicCall();
        }

        console.log('✅ Call Triggered Successfully!\n');
        console.log('📋 Execution Details:');
        console.log('   - Execution SID:', execution.sid);
        console.log('   - Status:', execution.status);
        console.log('   - Date Created:', execution.dateCreated);
        console.log('   - Parent Task:', execution.parentTaskSid || 'N/A');
        console.log('\n📊 Full Response:');
        console.log(JSON.stringify(execution, null, 2));
        
        console.log('\n💡 Next Steps:');
        console.log('   1. Check your phone for the incoming call');
        console.log('   2. View execution logs: https://console.twilio.com/studio');
        console.log('   3. Edit your flow to customize the response\n');

    } catch (error) {
        console.error('❌ Error triggering call:\n');
        console.error('Status:', error.status);
        console.error('Message:', error.message);
        console.error('Code:', error.code);
        
        if (error.status === 401) {
            console.error('\n💡 Tip: Check your TWILIO_AUTH_TOKEN is correct');
        } else if (error.status === 404) {
            console.error('\n💡 Tip: Check your FLOW_SID is correct');
        }
        
        process.exit(1);
    }
}

// Run the script
main();

/**
 * Usage Examples:
 * 
 * Basic call:
 * $ node twilio_call.js
 * 
 * Call with custom greeting:
 * $ node twilio_call.js custom greeting
 * 
 * Call with support message:
 * $ node twilio_call.js custom support
 * 
 * Call with billing message:
 * $ node twilio_call.js custom billing
 */
