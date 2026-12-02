# QuickBite

## Overview

QuickBite is a food delivery service that serves all kinds of cuisines and food from anywhere in the world.

## Live Application

- **Frontend:** [Deployed frontend](https://project-3-frontend-ur1x.netlify.app/)
- **Backend API:** [Deployed Backend](https://project-3-backend-jcf0.onrender.com)
- **Backend Repository:** [Backend Github Repository](https://github.com/fares-alkhayat/project-3-backend)

## Screenshots

### Home Page


### Feature Page

### Other pages



## Technologies Used

- React v19.2.8
- Vite v8.4.0
- Nodemon v3.1.14
- React Router
- Axios
- CSS3 or CSS Modules

## Features

- User registration and login
- Protected routes
- Admin and restaurant roles

## Project Structure

```text
src/
├── assets/
├── components/
├── context/
├── pages/
├── services/
├── styles/
├── App.jsx
├── App.css
└── main.jsx
├── main.css
```

## Getting Started

### Prerequisites

Install the following before running the project:

- node.js

The backend API has to be working. LINK TO THE BACKEND API

## Installation

### 1. Clone the repository

```bash
git clone FRONTEND_REPOSITORY_URL
cd FRONTEND_REPOSITORY_NAME
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the environment file

Create a `.env` file in the root directory:

```env
VITE_BACK_END_SERVER_URL=http://localhost:3000
```

### 4. Start the development server

```bash
npm run dev
```

Go to:

```text
http://localhost:5173
```


## Application Routes

| Route                       | Page              | Access         |
| --------------------------- | ----------------- | -------------- |
| `/`                         | Home page         | Public         |
| `/sign-up`                 | Registration page | Public         |
| `/sign-in`                    | Login page        | Public         |
| `/restaurants`                 | Restaurant list      | Public         |
| `/restaurants/:restaurantID`      | Restaurant details, menu, reviews   | Public         |
| `/restaurants/create`             | Create restaurant    | Authenticated  |
| `/restaurants/:restaurantID/edit` | Edit restaurant      | Owner |
| `/restaurants/:restaurantID/create-item` | Create menu item      | Owner |
| `/restaurants/:restaurantID/edit-item` | Edit menu item      | Owner |

| `*`                            | Not-found page    | Public         |


## User Stories

1. a. The user should create a user account if he/she is a user.

b. The restaurant should create a restaurant account if a person or a company runs a restaurant.

2. The user/restaurant should log in to their respective accounts.

3. A user can be able to view restaurants, menus and make reviews to the restaurants.

4. A user can add food to the cart and order them without problem.

5. A restaurant can be able to create restaurant folders and make food and details publicly available (if approved by the admin).

## Future Enhancements

...

## Team Members

| Name         | GitHub           |
| ------------ | ---------------- |
| Fares Alkhayat | fares-alkhayat |
| Husain Mandeel | husain-ahmed-123 |
| Redha Mohammed | redha-moh3 |


## Credits

© 2026 Fares Alkhayat, Husain Mandeel and Redha Mohammed. All rights reserved.
