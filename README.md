# Bookings and Contact API

An API for a coaching website, covering contact messages, call bookings and online payment.

## Features

- Contact form with email notification
- Create a booking and read the slots that are already taken
- Stripe checkout session for payments

## Tech stack

Node.js, Express, MongoDB, Mongoose, Stripe, Nodemailer, ImageKit

## Run it

Create a `.env` file with your own values for `PORT`, `MONGO_URL`, `EMAIL_USER`, `EMAIL_PASS`, `STRIPE_SECRET_KEY`, `IMAGEKIT_PUBLIC_KEY`, `IMAGEKIT_PRIVATE_KEY`, then:

```bash
npm install
node src/app.js
```

## Routes

All routes start with `/api/v1/form`.

| Method | Route |
|---|---|
| POST | `/contact-us` |
| POST | `/bookings` |
| GET | `/bookings` |
| POST | `/create-checkout-session` |

## About

I built this while working at Falverra.
