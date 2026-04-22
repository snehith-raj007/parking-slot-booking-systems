# Smart Parking Backend

## Run

1. Copy `.env.example` to `.env`
2. Install dependencies with `npm install`
3. Start development server with `npm run dev`

## Main API Routes

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/locations`
- `GET /api/locations/:id`
- `POST /api/locations`
- `GET /api/slots/:locationId`
- `POST /api/bookings`
- `GET /api/bookings/my`
- `PUT /api/bookings/:id/cancel`
- `GET /api/admin/dashboard`

## Notes

- The app assigns the first free slot for the chosen date and time.
- `GET /api/slots/:locationId?bookingDate=YYYY-MM-DD&startTime=10:00&endTime=12:00`
  returns slots with `isAvailableForSelectedTime`.
- The admin role can be created by registering with `"role": "admin"` during development.
