# CineBook — Movie Ticket Booking Application

A beginner-friendly React movie ticket booking demo with movie search, showtime selection, interactive seat selection, demo checkout, booking confirmation, and booking history.

## Requirements
- Node.js 18 or later
- npm

## Run the project
1. Extract the ZIP file.
2. Open the extracted `movie-ticket-booking` folder in VS Code.
3. Open the terminal in that folder.
4. Run:

   ```bash
   npm install
   npm start
   ```

5. Open `http://localhost:3000`.

## Features
- Movie cards and movie search
- Language filter
- Movie details and showtimes
- Theatre and date selection
- Interactive seat selection (maximum 8 seats per booking)
- Automatic ticket price calculation (₹180 per seat)
- Demo payment and booking confirmation
- Downloadable text ticket
- My Bookings and cancellation
- Demo sign-in
- LocalStorage persistence
- Responsive dark cinematic design

## Notes
- This is a frontend demonstration. It does not process real payments.
- Sign-in is a demo and does not provide secure authentication.
- Movie and theatre data are sample data in `src/data/movies.js`.
- Poster images are loaded from TMDB image URLs; an internet connection is needed for them. If an image is unavailable, a placeholder is shown.
- Seat availability is sample data in `src/components/SeatSelection.jsx`. It is not synchronized across users or devices.

## Main technologies
React, JavaScript, React Router, CSS, browser LocalStorage, Lucide React icons.
