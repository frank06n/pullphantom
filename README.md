# Corider Chat Screen Assignment

This repository contains the source code for a React Native chat screen application, developed as part of an assignment. The app is a single-page, cross-platform (Android & iOS) application built with Expo, showcasing a typical chat interface with dynamic data loading and infinite scroll.

## ✨ Features

  * **Dynamic Chat Loading:** Fetches initial chat messages from a live API endpoint.
  * **Infinite Scroll Pagination:** Seamlessly loads older messages as the user scrolls to the top of the chat history, providing a smooth user experience.
  * **Send Message UI:** A fully functional UI for composing and sending new messages, which are instantly appended to the chat view.
  * **Pixel-Perfect UI:** The user interface is meticulously crafted to match the design specifications provided in the assignment.
  * **Component-Based Architecture:** The application is logically structured into reusable components (`Header`, `ChatMessage`, `DateSeparatorItem`, `MessageBox`) for better maintainability and scalability.
  * **Cross-Platform:** Built with React Native and Expo to ensure consistent functionality and appearance on both Android and iOS devices.

-----

## 🎥 Screencast

Here is a screencast of the application running on an Android/iOS device, demonstrating its features and functionality.

**[Link to Screencast](https://www.youtube.com/watch?v=rFCTa76kXyc)**

-----

## 🛠️ Tech Stack & Libraries

  * **Framework:** React Native with Expo
  * **Language:** TypeScript
  * **Icons:** `lucide-react-native`
  * **State Management:** React Hooks (`useState`, `useEffect`, `useRef`)
  * **API Calls:** `fetch` API

-----

## 🚀 Getting Started

Follow these instructions to get a local copy of the project up and running on your machine.

### Prerequisites

Make sure you have the following installed:

  * Node.js (LTS version recommended)
  * Yarn or npm
  * Expo Go app on your Android or iOS device for testing.

### Installation & Setup

1.  **Clone the repository:**

    ```sh
    git clone https://github.com/frank06n/pullphantom.git
    ```

2.  **Navigate to the project directory:**

    ```sh
    cd pullphantom
    ```

3.  **Install dependencies:**

    ```sh
    npm install
    ```

4.  **Run the application:**

    ```sh
    npx expo start
    ```

    This will start the Metro Bundler and display a QR code in your terminal.

5.  **View the app:**

      * Open the **Expo Go** app on your physical device.
      * Scan the QR code from the terminal to open the application.

-----

## 📝 Implementation Details

### Infinite Scroll

The infinite scroll feature is implemented using the `onScroll` prop of the `ScrollView` component.

  * The chat messages are displayed in reverse order by setting `flexDirection: 'column-reverse'` on the `ScrollView`. This ensures the view starts at the most recent message.
  * When the user scrolls to the top (`contentOffset.y <= 0`), a `loading` state is activated to prevent multiple API calls.
  * The `page` number is incremented, and a new API call is made using the `fetchChatPage` function to retrieve older messages.
  * The newly fetched messages are prepended to the existing message array (or appended, since the list is reversed).

### Sending Messages

The `MessageBox` component handles the UI for sending a new message.

  * When a user types and presses the send button, the `sendMessage` function is called.
  * This function creates a new message object with a unique ID and adds it to the beginning of the `messages` state array.
  * The `ScrollView` is then programmatically scrolled to the end to reveal the newly sent message. This part of the functionality is UI-only, as per the assignment requirements.
