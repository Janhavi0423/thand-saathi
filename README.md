# 🧥 Thand Saathi: Your Winter Companion

**Live website:** https://thand-saathi.amplify.app
**Team:** NeuraNova (solo) · WeMakeDevs × AWS Winter Hacks 2026

## The problem
Every winter morning, people in India wonder: *"What should I wear today? How do I take care of my skin and health in this cold?"* Morning and night temperatures can be very different, and weather apps only show numbers, not what to actually do.

## What it does
Type your city, and **Thandu**, a friendly winter guide, helps you with:

- 🌡️ **Live weather:** now, 7 AM and 9 PM temperature, humidity and wind, with an alert when it is very cold
- 👕 **Outfit Planner:** choose where you are going (college, walk, bike, party) and when, and get clothing advice based on the real temperature at that time
- 🧴 **Skin Care:** pick your skin type and winter problems, and get a morning and evening routine that also changes with today's humidity
- 🎉 **Festival Planner:** Christmas, New Year or Makar Sankranti, at home or outside, with ideas and a budget split
- 💾 **Recent cities:** remembers your last searched cities (saved only in your own browser)

The website is in **Hinglish**, made for everyday Indian users.

## How AWS is used
- **AWS Amplify Hosting** is connected to this GitHub repository. Every push builds and deploys the site automatically to https://thand-saathi.amplify.app (region: Asia Pacific, Mumbai).
- The build settings are in `amplify.yml`.

## Future scope
- 🚶 **Animated Thandu story:** Thandu walks onto the screen and opens his bag. He first pulls out the weather card where you type your city. After the weather loads, he pulls out the Outfit, Skin and Festival cards together and spreads them out like a hand of playing cards, so you can pick the one you want.
- 🗺️ **Full festival itinerary:** a detailed plan with real local prices for items like cakes, decorations and travel
- 🗣️ **Language toggle:** switch between Hinglish, Hindi and English
- ☁️ **Save across devices:** use AWS Lambda and DynamoDB so users can save their skin routine and favourite cities and see them on any device
- 🌫️ **Fog and air quality alerts:** warnings for heavy fog and poor air quality, which are common in Indian winters
- 🔔 **Morning reminders:** a daily "what to wear today" notification before you leave home
- 🤖 **AI chat with Thandu:** use Amazon Bedrock so users can ask Thandu any winter question, like "Is it safe to go for a morning walk today?", and get a friendly answer
- 🧠 **AI weather insights:** use AI to turn the raw weather data into smart, personal advice and short summaries for the whole day

## Tech
HTML, CSS and JavaScript (no framework). Weather data from the free Open-Meteo Geocoding and Forecast APIs.

## Credits
- Weather data: [Open-Meteo](https://open-meteo.com)
- AI coding tool used: **Claude** (Anthropic), for guidance and help with code

## Note
Health and skin tips are general advice only, not medical advice.