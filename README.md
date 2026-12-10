# 🏡 WanderLust

A full-stack **travel stay listing platform** (inspired by vacation rental sites) where users can browse, create and review places to stay, each shown on an interactive map.

Built with **Node.js, Express, MongoDB and EJS** using an MVC structure.

## Features

- 🔐 **Authentication**: sign up, log in and log out with Passport.js (local strategy); sessions are stored in MongoDB
- 🏠 **Listings CRUD**: create, view, edit and delete listings with a title, description, price, location and country
- 🖼️ **Image uploads** to Cloudinary through Multer
- 🗺️ **Maps**: listing locations are geocoded with OpenStreetMap Nominatim and shown on a Leaflet map
- ⭐ **Reviews**: logged-in users can leave a 1–5 star rating and a comment and delete their own reviews
- 🛡️ **Authorisation**: only a listing's owner can edit or delete it, and only a review's author can delete it
- ✅ **Server-side validation** with Joi, plus central error handling
- 💬 Flash messages for user feedback

## Tech Stack

| Layer | Technologies |
|---|---|
| Backend | Node.js 22, Express 4 |
| Database | MongoDB Atlas, Mongoose |
| Views | EJS, ejs-mate layouts |
| Auth | Passport, passport-local-mongoose, express-session, connect-mongo |
| Uploads | Multer, Cloudinary |
| Maps | Leaflet, OpenStreetMap, Nominatim geocoding |
| Validation | Joi |

## Project Structure

```
├── app.js              # App entry point: middleware, sessions, routes
├── cloudConfig.js      # Cloudinary and Multer storage setup
├── middleware.js       # isLoggedIn, isOwner, validation middleware
├── schema.js           # Joi validation schemas
├── Models/             # Mongoose models: listing, review, user
├── controllers/        # Route handlers: listing, reviews, user
├── router/             # Express routers
├── views/              # EJS templates: listings, users, layouts, includes
├── utils/              # ExpressError, wrapAsync
├── init/               # Seed data and database initialisation
└── updateGeometry.js   # Script to geocode existing listings
```

## Routes

| Method | Route | Description |
|---|---|---|
| GET | `/listings` | All listings |
| GET | `/listings/new` | New listing form (login required) |
| POST | `/listings` | Create a listing |
| GET | `/listings/:id` | Listing details with map and reviews |
| GET | `/listings/:id/edit` | Edit form (owner only) |
| PUT / DELETE | `/listings/:id` | Update or delete a listing (owner only) |
| POST | `/listings/:id/reviews` | Add a review |
| DELETE | `/listings/:id/reviews/:reviewId` | Delete a review (author only) |
| GET / POST | `/signup`, `/login` | Authentication |
| GET | `/logout` | Log out |

## Run It Locally

1. **Clone and install:**
   ```bash
   git clone https://github.com/Ishitbarman/WanderLust.git
   cd WanderLust
   npm install
   ```
2. **Create a `.env` file:**
   ```env
   ATLASDB_URL=your_mongodb_connection_string
   SECRET=any_long_random_string
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```
3. **(Optional) seed sample data.** The seed script connects to a local MongoDB at `mongodb://localhost:27017/wanderlust`:
   ```bash
   node init/index.js
   ```
4. **Start the server:**
   ```bash
   node app.js        # or: npx nodemon app.js
   ```
5. Open http://localhost:8080/listings

> `.env` is listed in `.gitignore`. Never commit your credentials.
