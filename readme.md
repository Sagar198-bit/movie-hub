Movie Hub

A full-stack movie website built with the MERN stack. Admins add and manage movies from a separate admin panel, and users browse movies, watch trailers and save favorites to a wishlist.

Features

User website

Browse and search movies
Movie details with poster and trailer
Register, login and logout
Wishlist

Admin panel

Secure admin login
Add, edit and delete movies
Poster upload with Cloudinary
Tech Stack
Frontend: React (Vite), React Router, Axios
Backend: Node.js, Express
Database: MongoDB with Mongoose
Auth: JWT stored in an HttpOnly cookie
Image storage: Cloudinary, Multer
Project Structure
movie-project/
├── server/   # Express API        (port 5000)
├── client/   # User website       (port 5173)
└── admin/    # Admin panel        (port 5174)
Getting Started
Prerequisites
Node.js 18 or newer
MongoDB (local or MongoDB Atlas)
A Cloudinary account
1. Clone the repository
bash
git clone https://github.com/your-username/movie-hub.git
cd movie-hub
2. Install dependencies
bash
cd server && npm install
cd ../client && npm install
cd ../admin && npm install
3. Environment variables

server/.env

PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/moviesite
JWT_SECRET=your_secret_key
NODE_ENV=development

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

client/.env and admin/.env

VITE_API_URL=http://localhost:5000/api
4. Run the project

Open three terminals:

bash
# Terminal 1: API
cd server && npm run dev

# Terminal 2: User website
cd client && npm run dev

# Terminal 3: Admin panel
cd admin && npm run dev
App	URL
API	http://localhost:5000
User website	http://localhost:5173
Admin panel	http://localhost:5174
5. Create an admin user

Register a user, then change that user's role to admin in MongoDB (for example with MongoDB Compass).

API Endpoints
Method	Endpoint	Access	Description
POST	/api/auth/register	Public	Register a user
POST	/api/auth/login	Public	Login
POST	/api/auth/logout	Public	Logout
GET	/api/auth/me	User	Current user
GET	/api/movies	Public	List movies
GET	/api/movies/:id	Public	Movie details
POST	/api/movies	Admin	Add a movie
PUT	/api/movies/:id	Admin	Update a movie
DELETE	/api/movies/:id	Admin	Delete a movie
GET	/api/wishlist	User	Get wishlist
POST	/api/wishlist/:movieId	User	Add to wishlist
DELETE	/api/wishlist/:movieId	User	Remove from wishlist
Movie Schema
js
{
  title: String,        // required
  description: String,
  genre: [String],
  releaseYear: Number,
  posterUrl: String,
  trailerUrl: String
}
Future Improvements
Reviews and ratings
Pagination and genre filters
Featured movies banner
Deployment (Vercel, Render, MongoDB Atlas)