# MilletMitra: A Comprehensive Digital Platform for the Millet Ecosystem

MilletMitra is a modern, full-stack web application designed to connect millet farmers, processors, and consumers. Built with a powerful stack including Next.js, Firebase, and Google's Gemini AI, it provides a seamless, feature-rich experience for all users in the millet supply chain.

## Core Features & Functionality

The application is divided into several key modules, each catering to the specific needs of its users.

### 1. User Onboarding & Authentication
- **Multi-Step Sign-Up**: A guided onboarding process (`/?step=1` to `4`) that allows users to select their language and role (Farmer, Consumer, Processor, etc.).
- **Flexible Authentication**: Users can sign up and log in using:
    - Email and Password
    - Google Account (OAuth)
    - Phone Number (OTP Verification)
- **Role-Based Access Control (RBAC)**: Once logged in, users are directed to a dashboard or homepage tailored to their specific role (e.g., a farmer sees a "Farmer Hub," while an admin sees a full-featured dashboard).

### 2. E-Commerce & Product Discovery
- **Product Listings (`/products`)**: A comprehensive page showcasing all available millet products, grouped by category (e.g., 'Pearl Millet', 'Sorghum').
- **Dynamic Search & Filtering**: Users can search for products and filter them by category.
- **Detailed Product Pages (`/products/[id]`)**: Each product has a detail page showing different varieties, prices, sellers, and ratings.
- **Shopping Cart & Checkout**: A complete e-commerce experience powered by React Context (`CartProvider`, `ShippingProvider`, `PaymentProvider`), allowing users to:
    - Add items to the cart.
    - Adjust quantities.
    - Select a shipping address.
    - Choose a payment method.
    - Receive an order confirmation.

### 3. AI-Powered Services (`/ai-suggestions`)
This page serves as a hub for intelligent features powered by Google's Gemini models through Genkit.
- **Market Price Prediction**: A chart that visualizes historical and predicted future market prices for different millet types.
- **Crop Diagnosis**: Users can upload a photo of a millet plant, and the AI will analyze it to diagnose diseases, estimate severity, and recommend treatment actions.
- **Personalized Recommendations**: A carousel that displays AI-generated recommendations for products or content based on a user's (simulated) profile and interests.

### 4. Dynamic Content & Information Hubs
- **Government Schemes (`/schemes`)**: A dynamically generated list of government schemes relevant to agriculture. Users can filter by tags (e.g., 'For Farmers', 'Central') and view detailed, AI-generated articles about each scheme in a dialog.
- **AI Language Translator (`/translator`)**: A utility page that allows users to translate text between multiple languages, powered by a dedicated Gemini AI flow.
- **System-Wide Translation**: The entire application's static text (titles, descriptions, button labels) can be translated in real-time based on the user's language selection, providing a fully multilingual experience.

### 5. Role-Specific Dashboards
- **Admin Dashboard (`/dashboard`)**: A private, feature-rich dashboard for administrators, providing:
    - An overview of total sales, new orders, and user growth.
    - Charts for sales trends and product category distribution.
    - Tables to manage all products, orders, and users on the platform.
- **Farmer, FPO, Processor, and Consumer Hubs**: Simplified, role-specific homepages that provide quick actions and relevant information (e.g., a farmer can quickly add a product or view their sales).

## Technical Architecture

The application is built on a modern, scalable, and secure technology stack.

- **Frontend Framework**: **Next.js 15** with the App Router, enabling a mix of Server Components and Client Components for optimal performance.
- **UI Components**: **ShadCN/UI** and **Tailwind CSS** provide a consistent, aesthetically pleasing, and responsive design system.
- **State Management**: **React Context** is used for managing global state, such as the current user, shopping cart, and selected language.
- **Backend-as-a-Service (BaaS)**: **Firebase** is used for:
    - **Authentication**: Securely manages user identity.
    - **Firestore**: A NoSQL database for storing all application data like user profiles, products, and orders. Security rules ensure data is only accessed by authorized users.
- **AI Integration**: **Genkit** serves as the framework to connect to and manage interactions with **Google's Gemini models**.
    - **AI Flows**: Located in `src/ai/flows/`, these are server-side functions that encapsulate all AI logic, from translation to crop diagnosis. This keeps the frontend clean and the AI prompts secure.
- **Project Structure**:
    - `src/app/`: Contains all pages and layouts, following the Next.js App Router convention.
    - `src/components/`: Reusable React components, including UI elements and layout components like `Header` and `Footer`.
    - `src/ai/`: All Genkit and AI-related code, including flow definitions.
    - `src/context/`: Global state providers for cart, language, and checkout.
    - `src/firebase/`: Configuration and hooks for interacting with Firebase services.
    - `src/lib/`: Utility functions, static data, and type definitions.

This architecture ensures a clean separation of concerns, making the application maintainable, scalable, and easy to extend with new features.
