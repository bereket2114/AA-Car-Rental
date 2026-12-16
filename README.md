# Car Rental Application

A car rental web application where customers can browse available vehicles, filter by type and price, review vehicle details, place rental orders, and pay through Chapa. Administrators can review booking requests and approve or decline them from the dashboard.

## Features

- Browse a responsive fleet of rental cars
- Filter cars by category and price
- View vehicle specifications and availability
- Place a rental booking request
- Pay with Chapa
- Track booking history
- Admin dashboard for managing vehicle listings and orders

## Chapa sandbox payment testing

> **Important:** The credentials below are for Chapa's sandbox/test environment only. Never use them in production, and never commit live payment credentials, secret keys, or customer card data to GitHub.

### Test with a credit card

| Field | Test value |
| --- | --- |
| Card number | `4200 0000 0000 0000` |
| CVV | `123` |
| Expiry date | `12/34` |

### Test with a phone payment
Telebirr
Phone: 0900123456
Phone: 0900112233

Mpesa
Phone: 0700123456
Phone: 0700112233

## Collaboration

AA Car Rental was developed collaboratively by Bereket Woldemariyam (@bereket2114) and Robel (@roba23) through paired programming and live screen-sharing sessions.

### Shared contributions

- Co-developed backend order workflows
- Integrated the Chapa sandbox payment flow
- Implemented admin order review, approval, and rejection workflows
- Built and tested booking features together

### Bereket Woldemariyam's contributions

- Admin Booking Management: Implemented the admin-side booking management workflow, including reviewing rental requests, viewing payment receipts, and approving or declining bookings.

- Duplicate Booking Prevention: Implemented booking validation logic to prevent multiple users from securing the same vehicle. Once a booking is approved, approval actions for other pending requests for that vehicle are automatically disabled, allowing the admin to decline the remaining requests.

- Vehicle Availability Management: Implemented vehicle availability updates based on booking status. Approved bookings mark vehicles as unavailable, while removing completed rental records after the vehicle is returned restores their availability.

- Booking Workflow and Backend Logic: Improved the booking status management workflow, including pending, approved, declined, and completed bookings, and contributed to backend order processing, testing, and feature improvements.

- AI-Assisted UI/UX Refinement: Improved the application's user interface and overall user experience using an AI coding assistant and the Unslop design skill. Guided the AI agent in reviewing and refining existing layouts, components, buttons, and styling to replace generic AI-generated design patterns with a more polished and consistent interface.

- Testing and Bug Fixes: Tested application features and workflows, identified and resolved bugs, and refined existing functionality to improve application reliability and ensure a smoother user experience.

- Deployment and Environment Configuration: Set up and deployed the application using my Vercel account by importing the GitHub repository, configuring environment variables and deployment settings, and maintaining automatic deployments through GitHub integration.

## Robel Gebremariam's Contributions

- **User Authentication:** Implemented user registration (sign-up) and login functionality.
- **Session & Cookie Management:** Built authentication routes to verify active user login states using cookies and sessions.
- **Route Protection:** Created custom middleware to protect private routes and restrict unauthorized access.
- **Car Management:** Developed functionality to add and list new cars on the platform.
- **Search & Filtering:** Implemented search and filter features to help users easily browse and find specific cars.

