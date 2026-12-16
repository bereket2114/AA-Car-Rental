# RoadReady — Car Rental Platform (AA Car Rental)

Full-stack monthly car rental platform with fleet filtering, Chapa online payments, automated vehicle availability tracking, and an admin booking console that prevents double-bookings.

**[Live Demo](https://car-rental-three-iota.vercel.app)** · **[Report Bug](https://github.com/roba23/aa-car-rental/issues)**

![RoadReady Car Rental Platform Cover](./public/assets/cover.jpeg)

---

## Overview

RoadReady streamlines monthly vehicle rentals end-to-end. Customers browse available sedans, SUVs, hatchbacks, and pickups, filter by vehicle type and monthly rate, submit reservation details, and complete payment through Chapa. Administrators manage the fleet and review incoming reservations from a dedicated console with payment receipt verification, approval/decline controls, and automatic double-booking prevention.

---

## Key Features

### Customer Experience
* **Fleet Browsing & Filtering:** Filter vehicles by body style (`SUV`, `Sedan`, `Hatchback`, `Pickup`) and monthly price brackets with real-time availability badges (`Available` / `Booked`).
* **Vehicle Detail & Booking Checkout:** Inspect full vehicle specifications (model, seating capacity, fuel type, transmission, mileage, and monthly rate) and submit trip dates directly on the listing page.
* **Chapa Payment Integration:** Secure online checkout supporting card and Ethiopian mobile money flows (Telebirr & M-Pesa in sandbox mode).
* **Booking Tracking:** Authenticated customers can view their active reservations and booking history under **My Bookings**.

### Admin Console & Booking Controls
* **Reservation Review & Receipt Verification:** Inspect renter contact details, rental dates, and attached Chapa payment receipts before taking action.
* **Duplicate Booking Prevention:** Once an admin approves a booking for a vehicle, approval actions on all other pending requests for that same vehicle are automatically locked (`Already Booked`), preventing double-bookings while allowing admins to decline remaining requests.
* **Automated Vehicle Availability Sync:** Approving a booking marks the vehicle as unavailable across the storefront; clearing a completed rental after return automatically restores the vehicle to available status.
* **Fleet Management:** Add and publish new rental vehicles with cloud-hosted imagery via Multer and Cloudinary.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Node.js, Express.js (MVC Architecture) |
| **Frontend / Views** | EJS Templates, Vanilla JavaScript, Custom CSS |
| **Authentication** | Passport.js, Sessions & Cookies, Custom Route-Protection Middleware |
| **Media Uploads** | Multer, Cloudinary |
| **Payments** | Chapa Payment Gateway (Sandbox) |
| **Deployment & CI** | Vercel, GitHub Actions |

---

## Project Structure

```text
aa-car-rental/
├── config/           # App configuration & Passport authentication strategy
├── controller/       # Business logic (cars, orders, payments, users)
├── middleware/       # Auth guards, Chapa headers, Multer & Cloudinary setup
├── model/            # Data schemas (car, order, user, Chapa transaction)
├── public/           # Static assets, CSS stylesheets, client scripts & media
├── route/            # Express route definitions
├── views/            # Server-rendered EJS pages and reusable partials
├── index.js          # Application entry point
└── vercel.json       # Vercel deployment configuration
```

---

## Chapa Sandbox Payment Testing

> **Important:** The credentials below are strictly for Chapa's sandbox/test environment. Never use test credentials in production, and never commit live API keys or customer payment data to GitHub.

### Test with a Credit Card

| Field | Test Value |
| :--- | :--- |
| **Card Number** | `4200 0000 0000 0000` |
| **CVV** | `123` |
| **Expiry Date** | `12/34` |

### Test with a Phone Payment

| Provider | Test Phone Numbers |
| :--- | :--- |
| **Telebirr** | `0900123456`, `0900112233` |
| **M-Pesa** | `0700123456`, `0700112233` |

---

## Local Development Setup

### Prerequisites
* Node.js (v18+ recommended) and npm
* MongoDB connection URI
* Cloudinary account credentials
* Chapa sandbox API key

### Installation

1. **Clone the repository**
   ```bash
   git clone [https://github.com/roba23/aa-car-rental.git](https://github.com/roba23/aa-car-rental.git)
   cd aa-car-rental
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the project root (verify exact variable names against `config/config.js` and `middleware/`):
   ```env
   PORT=3000
   MONGO_URI=your_mongodb_connection_string
   SESSION_SECRET=your_session_secret

   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret

   CHAPA_AUTH_KEY=your_chapa_sandbox_secret_key
   ```

4. **Start the server**
   ```bash
   npm start
   ```
   Open `http://localhost:3000` in your browser.

---

## Collaboration

RoadReady (AA Car Rental) was developed collaboratively by **Bereket Woldemariyam** ([@bereket2114](https://github.com/bereket2114)) and **Robel Gebremariam** ([@roba23](https://github.com/roba23)) through paired programming and live screen-sharing sessions.

### Shared Contributions
* Co-developed backend order workflows.
* Integrated the Chapa sandbox payment flow.
* Implemented admin order review, approval, and rejection workflows.
* Built and tested booking features together.

### Bereket Woldemariyam's Contributions ([@bereket2114](https://github.com/bereket2114))
* **Admin Booking Management:** Implemented the admin-side booking management workflow, including reviewing rental requests, viewing payment receipts, and approving or declining bookings.
* **Duplicate Booking Prevention:** Implemented booking validation logic to prevent multiple users from securing the same vehicle. Once a booking is approved, approval actions for other pending requests for that vehicle are automatically disabled, allowing the admin to decline the remaining requests.
* **Vehicle Availability Management:** Implemented vehicle availability updates based on booking status. Approved bookings mark vehicles as unavailable, while removing completed rental records after the vehicle is returned restores their availability.
* **Booking Workflow and Backend Logic:** Improved the booking status management workflow (pending, approved, declined, and completed bookings) and contributed to backend order processing, testing, and feature improvements.
* **AI-Assisted UI/UX Refinement:** Guided an AI-assisted design review and refinement pass across layouts, components, buttons, and styling to replace generic template patterns with a cohesive, polished interface.
* **Testing and Bug Fixes:** Tested application features and workflows, identified and resolved bugs, and refined existing functionality to improve application reliability and user experience.
* **Deployment and Environment Configuration:** Set up and deployed the application on Vercel by importing the GitHub repository, configuring environment variables and deployment settings, and maintaining automatic deployments through GitHub integration.

### Robel Gebremariam's Contributions ([@roba23](https://github.com/roba23))
* **User Authentication:** Implemented user registration (sign-up) and login functionality.
* **Session & Cookie Management:** Built authentication routes to verify active user login states using cookies and sessions.
* **Route Protection:** Created custom middleware to protect private routes and restrict unauthorized access.
* **Car Management:** Developed functionality to add and list new cars on the platform.
* **Search & Filtering:** Implemented search and filter features to help users easily browse and find specific cars.

---

## License

This project is licensed under the terms specified in the [LICENSE](./LICENSE) file.