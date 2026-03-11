# Zara AI Assistant

## Current State
New project, nothing built yet.

## Requested Changes (Diff)

### Add
- A personal AI assistant named "Zara" with a friendly chat interface
- User is always addressed as "Boss"
- Automatic greeting based on time of day:
  - Morning (5am–11:59am): "Good Morning, Boss! 🌅"
  - Evening (5pm–8:59pm): "Good Evening, Boss! 🌇"
  - Other times: "Hello, Boss! 👋"
- Chat interface where user can type questions and get responses
- Pre-programmed smart responses for common question categories:
  - Greetings (hi, hello, how are you)
  - Time/date questions
  - Weather (explain limitation)
  - Jokes
  - Motivation/quotes
  - General knowledge FAQs
  - Compliments/personal questions
  - Unknown fallback
- Message history displayed in chat bubbles
- Zara avatar with animated pulse indicator ("online")
- Input box with send button

### Modify
- N/A

### Remove
- N/A

## Implementation Plan
1. Backend: Store chat history and custom Q&A pairs in Motoko
2. Frontend: Build Zara chat UI with greeting logic, message bubbles, response engine
3. Time-based greeting shown on app load
4. Pattern matching response system in frontend for common queries
