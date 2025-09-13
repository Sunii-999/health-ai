# FitAI: Your AI-Powered Workout Companion 🏋️‍♀️

## Project Overview

**FitAI** is a cutting-edge health and fitness application designed to empower users to achieve their fitness goals through intelligent, AI-driven workout planning. The application provides a personalized and adaptive experience, allowing users to train smarter, not harder.

---

## Key Features

- **Personalized AI Workout Planner**: An AI-based system generates a customized workout schedule based on user inputs such as goals, training preferences, and frequency.
- **TDEE & Caloric Goal Calculator**: The application calculates the user's Total Daily Energy Expenditure (TDEE) and recommends a daily caloric intake based on their height, weight, and whether they choose to **cut** (caloric deficit), **bulk** (caloric surplus), or **maintain**.
- **Adaptive Goal Management**: Users can easily switch between **cutting**, **bulking**, and **maintenance** phases at any time, with the TDEE and workout plan automatically adjusting to their new goals. The system also recalculates TDEE when a user updates their height or weight.
- **Workout Type Selection**: Users can specify their preferred training types, including **strength training**, **cardio**, or a combination of both.
- **Workout Frequency Customization**: Users can select how many days per week they wish to work out, and the AI will generate a schedule that fits their lifestyle.
- **Workout Logging**: A simple, intuitive interface allows users to log their completed workouts, track their progress, and monitor their performance.
- **Optional Weight Tracking**: Users can input their current weight with each workout session, enabling the application to automatically recalculate TDEE and provide more accurate insights over time.

---

## Technical Stack

- **Frontend**: **Next.js** for server-side rendering and a powerful, modern React framework.
- **Styling**: **Tailwind CSS** for rapid and utility-first styling.
- **Backend/Database**: **Supabase** for a scalable, all-in-one backend solution with PostgreSQL, authentication, and a real-time database.
- **AI Integration**: To be determined, but likely a third-party API (e.g., OpenAI's GPT) for AI workout generation.
- **State Management**: To be determined, but will be lightweight for optimal performance.
- **Form Management**: **React Hook Form** for efficient and simple form handling.
- **UI/Animations**: **Framer Motion** for sleek, modern animations.

---

## Future Implementations

- **AI-Powered Recipe Generation**: A feature that suggests personalized recipes and meal plans based on the user's TDEE and dietary goals.
- **Progress Visualization**: Interactive charts and graphs to visualize workout progress, weight changes, and strength gains over time.
- **Community Features**: A social component to share workouts, progress, and motivate other users.
- **Workout Video Tutorials**: Integration of video tutorials for exercises within the app.