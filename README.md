
# Blogging Application

A dynamic blogging application built using **Node.js, Express.js, EJS, JavaScript, MongoDB, and JWT authentication**. It allows users to create accounts, publish blog posts, upload cover images, read blogs, and interact through comments.

## Features

- **User Authentication:** User registration and login using JSON Web Tokens (JWT).
- **Blog Publishing:** Create and publish blog posts.
- **Blog Feed:** Browse and view published blogs on the home page.
- **Blog Details:** View individual blog posts.
- **Comment System:** Create and fetch comments on blog posts.
- **Cover Image Uploads:** Upload cover images for blog posts.
- **Protected Routes:** Authentication middleware validates JWTs for requests that require authentication.
- **Server-Side Rendering:** Dynamic pages rendered using EJS templates.

## Tech Stack

| Technology | Purpose |
|---|---|
| JavaScript | Application logic |
| Node.js | JavaScript runtime |
| Express.js | Backend framework and HTTP routing |
| EJS | Server-side rendering and views |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| JSON Web Tokens (JWT) | User authentication |

## Application Architecture

The application follows a modular architecture, separating blog publishing, user accounts, authentication, and presentation views.

![Blogging Application Architecture](docs/architecture.webp)

### 1. Core Server

**`app.js`**

The main Express server acts as the entry point of the application. It receives HTTP requests and connects the different application modules.

It also connects to the MongoDB database through Mongoose.

### 2. Blog Publishing

**`blog.js` — Blog and Comment Routes**

Handles blog-related requests, including:
- Creating and fetching blog posts.
- Creating and fetching comments.
- Handling blog-related operations.

**`blogs.js` — Blog Model**

Defines the blog data model and maintains a reference to the author associated with a blog.

**`comments.js` — Comment Model**

Defines the comment data model used to manage blog comments.

**Cover Image Uploads**

Handles cover image uploads associated with blog posts.

### 3. User Accounts and Authentication

**`user.js` — User Routes**

Handles user-related requests, including:
- Creating user accounts.
- Verifying login credentials.

**`user.js` — User Model**

Defines the user data model and manages user-related database operations.

**`authentication.js` — Authentication Middleware**

Validates JWT tokens to authenticate requests that require authorization.

**`authentication.js` — JWT Token Service**

Generates JWT tokens during successful authentication and supports token validation.

### 4. Presentation Layer

The application uses EJS templates to render dynamic pages.

| View | Description |
|---|---|
| `home.ejs` | Displays the home blog feed. |
| `blog.ejs` | Displays an individual blog post. |
| `addBlog.ejs` | Displays the form for creating a blog. |
| `login.ejs` | Displays the login page. |
| `signin.ejs` | Displays the user registration page. |

## Authentication Flow

The application uses JSON Web Tokens (JWT) for user authentication.

1. A user submits their login credentials.
2. The user routes verify the credentials using the user model.
3. After successful authentication, the JWT token service generates a token.
4. The authentication middleware validates tokens when protected routes are accessed.
5. Authenticated requests can proceed to the relevant application functionality.

## Database

The application uses **MongoDB** as its database, with **Mongoose** providing the connection and object modeling layer.

The main data models include:

- **User:** Stores user account information.
- **Blog:** Stores blog posts and references their authors.
- **Comment:** Stores comments associated with blog content.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/)

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate to the project directory:

   ```bash
   cd <project-directory>
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Configure the environment variables required by the application. These may include:

   ```env
   PORT=3000
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   ```

   Make sure the variable names match those used in your application.

5. Start the application using the start script configured in `package.json`:

   ```bash
   npm start
   ```

6. Open the application in your browser at the configured local address (for example, `http://localhost:3000`).

## Security

- Keep JWT secrets and database credentials in environment variables.
- Never commit your `.env` file or other sensitive credentials to Git.
- Validate authentication tokens before allowing access to protected routes.

## Future Improvements

Potential enhancements for the application include:

- Blog editing and deletion.
- User profile management.
- Blog categories and tags.
- Search and filtering functionality.
- Pagination for the blog feed.
- Like and bookmark functionality.

## License

This project is open source. Add your preferred license before distributing or publishing the repository.
