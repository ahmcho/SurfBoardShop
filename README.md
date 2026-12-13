# Surf Shop

A surf board marketplace where people list boards for sale or rent, browse listings on a map, and review them.

**Demo:** https://yelpcamp.481314.xyz

## Features

- Create, edit and delete surf board posts with a location, price and description
- Listings are geocoded (OpenStreetMap Nominatim) and shown on a map (Leaflet + OpenStreetMap)
- Search and filter by text, price, rating and distance from a location
- Reviews with star ratings
- User accounts with password reset by email

Image uploads are temporarily disabled.

## Tech

- [Node.js](https://nodejs.org/) and [Express](https://expressjs.com/) 4
- [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- [Passport](https://www.passportjs.org/) for authentication
- [EJS](https://ejs.co/) views with Bootstrap 4 and the wrapkit theme
- [Leaflet](https://leafletjs.com/) with [OpenStreetMap](https://www.openstreetmap.org/) tiles
- [nodemailer](https://nodemailer.com/) with Yandex SMTP for email

## Running locally

Requires Node 16 and a MongoDB instance.

```sh
npm ci
DB_URL=mongodb://localhost:27017/surfshop \
SMTP_HOST=smtp.yandex.com SMTP_PORT=465 \
SMTP_USER=you@example.com SMTP_PASS=your-app-password \
npm start
```

The app listens on port 3000.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DB_URL` | MongoDB connection string |
| `SMTP_HOST` | SMTP server (default `smtp.yandex.com`) |
| `SMTP_PORT` | SMTP port (default `465`, SSL) |
| `SMTP_USER` | Account used to send mail; also the sender address |
| `SMTP_PASS` | Password or app password for `SMTP_USER` |

Keep these out of version control.
