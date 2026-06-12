# 🚗 Smart Car Advisor

A full-stack MERN application that helps users make better car-buying decisions through intelligent recommendations, advanced filtering, and side-by-side car comparisons.

## 🌟 Project Overview

Choosing the right car can be difficult because there are hundreds of options available with different prices, specifications, mileage, and safety ratings.

Smart Car Advisor solves this problem by allowing users to filter cars based on their preferences, compare multiple vehicles, and receive personalized recommendations using a weighted scoring algorithm.

The goal is to transform the user journey from:

> "I don't know what to buy"
> to
> "I am confident about my top car choices."

---

## ✨ Features

### 🔍 Smart Car Filtering

Users can filter cars based on:

- 💰 Budget
- ⛽ Fuel Type (Petrol, Diesel, Electric)
- 🚘 Mileage
- ⭐ Safety Rating

---

### 🧠 Intelligent Recommendation Engine

The recommendation system calculates a score for each car based on:

| Factor                | Weight |
| --------------------- | ------ |
| Safety Rating         | 30%    |
| Mileage               | 25%    |
| Price Fit             | 25%    |
| User Preference Match | 20%    |

The system returns the top 5 cars that best match the user's requirements.

---

### ⚖️ Car Comparison

Users can select up to 3 cars and compare them side-by-side based on:

- Price
- Mileage
- Safety Rating
- Engine
- Fuel Type

---

## 🛠️ Tech Stack

### Frontend

- React.js
- Tailwind CSS
- JavaScript
- Fetch API

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

---

## 📂 Project Structure

```
Smart-Car-Advisor
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── api/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── data/
│   │   ├── middleware/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd Smart-Car-Advisor
```

---

### 2. Backend Setup

Move into the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Start the backend server:

```bash
npm run dev
```

---

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

---

## 🌐 API Endpoints

### Get all cars

```
GET /api/cars
```

### Filter cars

```
POST /api/filter
```

Example request body:

```json
{
  "budget": 1000000,
  "fuelType": "Petrol",
  "minMileage": 18
}
```

---

### Get recommendations

```
POST /api/recommend
```

Example request body:

```json
{
  "budget": 1500000,
  "fuelType": "Diesel",
  "minMileage": 16
}
```

---

### Compare cars

```
POST /api/compare
```

Example request body:

```json
{
  "ids": ["carId1", "carId2", "carId3"]
}
```

---

## 📱 Responsive Design

The application is fully responsive and optimized for:

- 📱 Mobile devices
- 📲 Tablets
- 💻 Laptops
- 🖥️ Desktop screens

---

## 🔮 Future Improvements

Potential upgrades for the platform:

- AI chatbot for car recommendations
- Machine learning-based recommendation system
- User accounts and saved favorites
- Advanced filtering options
- Car images and detailed specifications
- Sorting and analytics dashboards

---

## 👨‍💻 Author

Developed by **Madhur Chaturvedi**

B.Tech CSE (Artificial Intelligence) | Full Stack Developer

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
