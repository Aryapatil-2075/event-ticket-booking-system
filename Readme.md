# Event Ticket Booking System

A full-stack event ticket booking app. Users can browse and book events, view and cancel their own bookings, and admins can manage events and seats.

## Tech Stack

- **Backend:** Node.js, Express, TypeScript, MongoDB with Mongoose, JWT authentication, bcrypt, Jest and Supertest
- **Frontend:** React, TypeScript, Vite, Tailwind CSS, React Router, Vitest and Testing Library
- **Database:** MongoDB with `$jsonSchema` validators and indexes (see `scripts/mongo/`)

## Project Structure

```
event-Project/
├── backend/          Express + TypeScript API
├── frontend/         React + Vite SPA
├── scripts/mongo/    Schema creation and seed scripts
├── prompts/          AI chat exports used during development
├── database/         Database notes
├── docs/             Test report
└── images/           Screenshots used in this README
```

## Setup

### Prerequisites
- Node.js 20+
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Database
```bash
mongosh < scripts/mongo/01-schema.js
mongosh ticket_booking < scripts/mongo/02-seed.js
```
Seed data includes 3 users, 5 events and 4 bookings. Replace the placeholder password hashes in the seed script with bcrypt hashes before use.

### 2. Backend
```bash
cd backend
npm install
cp .env.example .env        # set MONGODB_URI and JWT_SECRET
npm run dev                 # runs on http://localhost:4000
npm test                    # Jest + Supertest, uses ticket_booking_test
```

### 3. Frontend
```bash
cd frontend
npm install
npm run dev                 # runs on http://localhost:5173
npm test                    # Vitest
```
The Vite dev server proxies `/api` to `http://localhost:4000`.

## API Endpoints

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create a user account |
| POST | `/api/auth/login` | Public | Log in and receive a JWT |
| GET | `/api/events` | Public | List upcoming events |
| GET | `/api/events/search` | Public | Search by name, category and price range |
| POST | `/api/events` | Admin | Create an event |
| PUT | `/api/events/:id` | Admin | Update an event |
| DELETE | `/api/events/:id` | Admin | Delete an event |
| POST | `/api/events/:id/add-seats` | Admin | Add seats to an event |
| POST | `/api/events/:id/book` | User | Book tickets |
| GET | `/api/bookings/me` | User | List my bookings |
| POST | `/api/bookings/:id/cancel` | Owner | Cancel my booking |

Business rules: seats are updated atomically, a user cannot book more seats than are available, events that have already started cannot be booked or cancelled, and a booking can only be cancelled once.

## Screenshots

### Registration and browsing
<table>
  <tr>
    <td width="50%"><img src="images/1.png" width="100%" alt="Register page"><br><sub>Registration page</sub></td>
    <td width="50%"><img src="images/2.png" width="100%" alt="Upcoming events list"><br><sub>Upcoming events list</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="images/3.png" width="100%" alt="Search filtered results"><br><sub>Search with category and price filters</sub></td>
    <td width="50%"><img src="images/4.png" width="100%" alt="Booking confirmation"><br><sub>Booking confirmation message</sub></td>
  </tr>
</table>

### User bookings
<table>
  <tr>
    <td width="50%"><img src="images/5.png" width="100%" alt="My bookings - confirmed"><br><sub>My bookings: confirmed booking</sub></td>
    <td width="50%"><img src="images/6.png" width="100%" alt="My bookings - cancelled"><br><sub>My bookings: after cancellation</sub></td>
  </tr>
</table>

### Admin
<table>
  <tr>
    <td width="50%"><img src="images/7.png" width="100%" alt="Admin login"><br><sub>Admin login</sub></td>
    <td width="50%"><img src="images/8.png" width="100%" alt="Manage events"><br><sub>Admin: manage events</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="images/9.png" width="100%" alt="Edit event form"><br><sub>Admin: edit event form</sub></td>
    <td width="50%"><img src="images/10.png" width="100%" alt="Event saved"><br><sub>Admin: event saved</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="images/11.png" width="100%" alt="Add seats"><br><sub>Admin: adding seats</sub></td>
    <td width="50%"><img src="images/12.png" width="100%" alt="Seats added"><br><sub>Admin: seats added</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="images/13.png" width="100%" alt="Event deleted"><br><sub>Admin: event deleted</sub></td>
    <td width="50%"><img src="images/14.png" width="100%" alt="Bookings after admin changes"><br><sub>Bookings page after admin changes</sub></td>
  </tr>
</table>


## Development Approach (Red-Green-Refactor)

Each feature was developed as a failing test first (red commit), followed by the implementation that makes it pass (green commit), and then cleanup (refactor commit). Commit history shows this sequence. AI co-author trailers appear on commits where AI helped.

## My AI Usage

**Tools I used:** Claude and ChatGPT.

**How I used them:**

I used Claude at the start of the project to understand the overall application flow. I asked it how users, events and bookings connect, what each API should do, and how login fits in with the protected routes. I used those answers to plan the project, and then I wrote the code and the database setup myself.

I used ChatGPT to help me write test cases. I described the behaviour I wanted to check, such as booking when sold out, cancelling a booking twice, or accessing an admin route without a token, and I reviewed each test before adding it to the project. I changed the expected results where they didn't match the rules in the brief.

**What I did myself:** I wrote the schema, the business rules, the middleware and the React components. I ran the tests and read the failures before changing anything.

**Reflection:** Using Claude at the start helped me see the whole flow before I wrote any code, which saved time later. ChatGPT made it quicker to think of edge cases I might have missed. The main thing I learned is that AI answers need checking. Some of the suggestions didn't match my setup, so I had to test each one before I trusted it.

