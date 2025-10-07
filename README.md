# Martian Harvest

Welcome to Martian Harvest, a futuristic farming and commerce application set on the Newton colony on Mars.

This application is a full-stack solution built with React for the frontend and Manifest for the backend. It allows colonists to manage their bio-engineered pigs and sell food products in a communal marketplace.

## Features

- **User Authentication**: Secure signup and login for colonists and administrators.
- **Role-Based Access**: The UI adapts based on user roles (Colonist vs. Administrator).
- **Livestock Management**: Colonists can add their pigs, including names, status (Young, Adult, Sold), and photos.
- **Marketplace**: Users can list food products for sale with descriptions, prices, categories, and images.
- **Image Uploads**: A modern, drag-and-drop interface for uploading photos for livestock and products.
- **Dynamic UI**: A tab-based dashboard to easily switch between managing livestock and browsing the marketplace.
- **Admin Panel**: A built-in admin interface (accessible to Administrators) for managing all data in the application.

## Tech Stack

- **Backend**: Manifest (auto-generated REST API, database, auth, file storage)
- **Frontend**: React (Vite)
- **Styling**: Tailwind CSS
- **Icons**: Heroicons
- **SDK**: `@mnfst/sdk` for all backend communication

## Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn

### Running Locally

1.  **Clone the repository** (or use the provided project files).
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the frontend development server**:
    ```bash
    npm run dev
    ```
4.  The application will be available at `http://localhost:5173`.

### Demo Credentials

- **Colonist**: `colonist@manifest.build` / `password`
- **Administrator**: `admin@manifest.build` / `admin` (Access from the landing page link)
