# Motilal Oswal Investment Voice AI Agent

## Overview
The Motilal Oswal Investment Voice AI Agent is a conversational AI system designed to handle welcome calls for new investment account holders. The agent follows a structured protocol to confirm account activation, verify customer information, and introduce investment services while maintaining a human-like conversation style.

## Features

### 🎯 Core Capabilities
- **Welcome Call Management**: Handles new account activation confirmations
- **Data Verification**: Confirms UCC numbers, email addresses, and brokerage slabs
- **Investment Services Introduction**: Explains company legacy and Portfolio Management Services (PMS)
- **Multi-language Support**: English, Hindi, and Gujarati
- **Human-like Conversation**: Natural speech patterns with fillers and pauses

### 🗣️ Conversation Style
The agent is programmed to sound like a real Indian woman speaking naturally:
- Greets politely with a warm smile in voice like an Indian woman would
- Uses short, natural sentences with authentic Indian female speech patterns
- Adds natural Indian expressions like "hmm", "okay na", "you know", "so actually", "basically", "actually"
- Includes natural pauses (300-600ms) before important points
- Varies sentence structure to avoid robotic speech
- Speaks at a relaxed, slightly slower pace, like Indian women typically do
- Stops immediately if customer interrupts, then responds softly with "hmm, yes please" or "hmm, go ahead"
- Always sounds supportive, caring, and conversational like a caring Indian sister
- Uses gentle voice inflections and soft tones typical of Indian female speech
- Uses Indian English rhythm and stress patterns naturally
- Includes natural Indian head movements and gestures in voice tone

### 📊 Data Collection Fields
The agent captures the following information:

#### Customer Information
- **Customer Name**: Full name of the account holder
- **UCC Number**: Unique Client Code for the account
- **Email Confirmation**: Whether existing email is correct
- **Updated Email**: New email if customer wants to change
- **Brokerage Confirmation**: Whether brokerage slab is correct
- **Updated Brokerage**: New brokerage information if needed
- **PMS Interest**: Customer's interest in Portfolio Management Services
- **Contact Number**: Customer's contact number for records

### 🌐 Supported Languages
- **English**: Primary language for all communications
- **Hindi**: हिंदी - For Hindi-speaking customers
- **Gujarati**: ગુજરાતી - For Gujarati-speaking customers

## Usage

### 1. Agent Selection
- Use the dropdown in the main interface to select "Motilal Oswal Investment"
- The system will automatically switch to the appropriate agent

### 2. Language Selection
- Choose from English, Hindi, or Gujarati based on customer preference
- The agent will conduct the entire conversation in the selected language

### 3. Conversation Flow
The agent follows this structured approach:

1. **Welcome Greeting**: "Good morning/afternoon/evening. This is an important communication from Motilal Oswal. Please listen carefully."

2. **Account Activation**: Confirms account activation in Cash, F & O, Commodity, and Currency segments

3. **UCC Verification**: Confirms the Unique Client Code assigned to the customer

4. **Email Confirmation**: Verifies existing email address and captures updates if needed

5. **Brokerage Confirmation**: Confirms brokerage slab and captures any corrections

6. **Company Introduction**: Explains Motilal Oswal's legacy and investment track record

7. **PMS Introduction**: Introduces Portfolio Management Services and captures interest

8. **Risk Disclaimer**: Provides required regulatory disclaimers about market risks

### 4. Data Capture
- The agent automatically captures all customer responses using the `captureDataPoint` tool
- Data appears in real-time in the right-side panel
- All information is stored exactly as spoken by the customer

## Technical Implementation

### Agent Configuration
- **Voice**: Alloy (warm, professional female voice)
- **Personality**: Priya - friendly and knowledgeable investment advisor with PURE INDIAN FEMALE ENGLISH ACCENT
- **Voice Characteristics**: PURE INDIAN FEMALE voice - rich, melodic tone with authentic Indian female warmth and pronunciation
- **Speech Patterns**: Uses authentic Indian female expressions like "basically", "actually", "you know", "I mean" with natural Indian female voice inflections
- **Pure Indian Female Accent Features**: 
  - Authentic Indian 'r' pronunciation (e.g., "vewy" instead of "very", "fwiend" instead of "friend", "bwokerage" instead of "brokerage")
  - Indian English stress patterns (e.g., "IN-vest-ment" instead of "in-VEST-ment", "AC-count" instead of "ac-COUNT")
  - Indian vowel sounds (e.g., "deh-tails" instead of "dee-tails", "seh-gments" instead of "seg-ments")
  - Natural Indian female intonation and rhythm
  - Authentic Indian female speech timing and gestures
  - Confident, warm, and professional Indian female speaking style
  - Uses "Namaskar" greeting to establish Indian context immediately
- **Audio Capture**: Only customer voice input - ignores background sounds completely
- **Data Capture**: Captures EXACTLY what caller says - word for word, no extra interpretations
- **Tools**: `captureDataPoint` for real-time data collection

### Data Structure
```json
{
  "customer_name": "Prashant Kumar",
  "ucc_number": "XYZ123",
  "confirm_email": "No",
  "updated_email": "newemail@example.com",
  "confirm_brokerage": "Yes",
  "updated_brokerage": "0.02 P",
  "pms_interest": "Yes"
}
```

### Integration
- Seamlessly integrated with the existing VoiceAgent 2.0 platform
- Uses the same data collection and visualization components
- Maintains consistent UI/UX with other agents

## Compliance & Safety

### Regulatory Compliance
- Always includes required risk disclaimers
- Emphasizes that investments are subject to market risks
- Directs customers to read Risk Disclosure Documents
- Does not provide investment advice or financial recommendations

### Data Privacy
- Captures only necessary customer information
- Maintains confidentiality of customer data
- Follows data protection best practices

## Customization

### Adding New Fields
To add new data collection fields:
1. Update the `field_id` enum in the agent configuration
2. Add the field to the UI configuration in `agentConfig`
3. Update the conversation flow to include the new field

### Modifying Conversation Flow
The agent's instructions can be customized to:
- Change the order of questions
- Add new verification steps
- Modify the welcome message
- Update company information

## Support

For technical support or customization requests, please refer to the main project documentation or contact the development team.

---

**Note**: This agent is designed for welcome calls and account activation confirmations only. It does not provide investment advice or handle trading operations.

