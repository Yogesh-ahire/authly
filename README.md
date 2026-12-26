
<div align="center">

# 🔐 AUTHLY
### Full Stack Authentication & Authorization System

<p>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black"/>
  <img src="https://img.shields.io/badge/TypeScript-Frontend-3178C6?style=for-the-badge&logo=typescript&logoColor=white"/>
  <img src="https://img.shields.io/badge/Spring_Boot-Backend-6DB33F?style=for-the-badge&logo=springboot&logoColor=white"/>
  <img src="https://img.shields.io/badge/Spring_Security-Authorization-6DB33F?style=for-the-badge&logo=springsecurity&logoColor=white"/>
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white"/>
  <img src="https://img.shields.io/badge/JWT-Authentication-black?style=for-the-badge&logo=jsonwebtokens&logoColor=white"/>
</p>

**Authly** is a full-stack authentication and authorization application built with React and Spring Boot. It brings together traditional email/password authentication, Google and GitHub OAuth2 login, JWT-based security, refresh-token management, and role-based access control in a single application.

Designed with a modern user interface and a dedicated Spring Boot backend, Authly explores how authentication, identity management, and API security work together in a real-world application.

</div>

---

## ✨ Key Features

### 🔐 Authentication & Identity Management

- **Email & Password Authentication:** User registration and login with server-side credential verification.
- **Secure Password Storage:** Passwords are hashed using BCrypt rather than stored as plain text.
- **Google OAuth2 Login:** Authenticate using an existing Google account.
- **GitHub OAuth2 Login:** Authenticate using a GitHub account.
- **JWT Authentication:** Stateless authentication using signed access tokens.
- **Refresh Token Management:** Refresh tokens are maintained through HTTP-only cookies.
- **Token Rotation:** Refresh tokens are revoked and replaced during token renewal.
- **Logout:** Revoke the refresh token and clear the authentication cookie.

### 🛡️ Role-Based Authorization

- Implements role-based access control using Spring Security.
- Supports `ROLE_GUEST` and `ROLE_ADMIN` authorities.
- Automatically assigns the default guest role to newly registered users, including OAuth2 users.
- Configurable authorization rules for public, guest, and admin endpoints.
- Separates authentication from authorization to control access to protected resources.

### 👤 User Dashboard & Profile

- Authenticated user dashboard.
- User profile and account information.
- Account overview interface.
- Profile management interface.
- Responsive dashboard layout.
- Dark and light theme-compatible design.

### 🎨 Modern Frontend Experience

- Responsive and modern application interface.
- Dedicated Home, Login, Signup, Services, and About pages.
- Protected dashboard routes.
- Centralized authentication state using Zustand.
- Axios-based API integration.
- Automatic token refresh handling through Axios interceptors.
- OAuth2 success and failure handling pages.
- Interactive UI animations and toast notifications.

---

## 🖥️ Application Preview

### Home Page
<p align="center">
  <img src="authapp-frontend/public/home.png" width="850" alt="Authly Homepage"/>
</p>

### Authentication
<p align="center">
  <img src="authapp-frontend/public/signup.png" width="850" alt="Authly Login Page"/>
</p>

### User Dashboard
<p align="center">
  <img src="authapp-frontend/public/dashboard.png" width="850" alt="Authly Dashboard"/>
</p>

### User Profile
<p align="center">
  <img src="authapp-frontend/public/profile.png" width="850" alt="Authly Profile"/>
</p>


---

## 🏗️ System Architecture

Authly follows a **client-server architecture** in which the React frontend communicates with a Spring Boot backend through REST APIs.

The backend is responsible for authentication, authorization, token generation, OAuth2 integration, and persistent user management.

### Architecture Overview

```text
                 AUTHLY APPLICATION
                         |
             +-----------+-----------+
             |                       |
       REACT FRONTEND           SPRING BOOT BACKEND
             |                       |
       React + Vite              Spring Security
       TypeScript                     |
       React Router              Authentication
       Zustand                        |
       Axios                    Authorization
             |                       |
             |                  +----+-----+
             |                  |          |
             |               JWT Auth    OAuth2
             |                  |          |
             |                  |      Google/GitHub
             |                  |
             |              Token Services
             |                  |
             |           +------+------+
             |           |             |
             |       Access Token  Refresh Token
             |                         |
             |                    HTTP Cookie
             |                         |
             +---------- REST API -----+
                         |
                   Spring Data JPA
                         |
                      Hibernate
                         |
                       MySQL
```

### Core Backend Components

| Component | Responsibility |
|---|---|
| Controllers | Handle incoming REST API requests |
| Services | Implement application and authentication logic |
| Repositories | Perform database operations |
| Entities | Represent persistent application data |
| DTOs / Payloads | Transfer structured data between layers |
| Security Config | Configure authentication and authorization |
| JWT Service | Generate and validate JWT tokens |
| JWT Authentication Filter | Authenticate requests using access tokens |
| OAuth2 Success Handler | Process successful social authentication |
| Cookie Service | Manage refresh-token cookies |

---

## 🔄 Authentication & Security Flow

### 1. Email and Password Authentication

The local authentication process follows this sequence:

1. The user submits registration details from the frontend.
2. The backend validates the incoming request.
3. The password is encoded using BCrypt.
4. A new user is persisted in the database with the default `ROLE_GUEST` authority.
5. During login, Spring Security authenticates the supplied credentials.
6. The backend generates a signed JWT access token.
7. A refresh token is generated and attached to an HTTP-only cookie.
8. The frontend stores the authentication state and uses the access token for protected API requests.

### 2. OAuth2 Authentication — Google & GitHub

Authly integrates OAuth2 authentication through Spring Security.

1. The user selects Google or GitHub login.
2. The browser redirects to the selected provider's authorization page.
3. The provider authenticates the user.
4. The provider redirects the browser to the backend OAuth2 callback.
5. `OAuth2SuccessHandler` processes the authentication response.
6. The backend identifies an existing user or creates a new account.
7. New OAuth2 users receive the default `ROLE_GUEST` authority.
8. Access and refresh tokens are generated.
9. The refresh token is attached to an HTTP-only cookie.
10. The browser is redirected to the frontend authentication success route.

### 3. JWT Authentication

Protected API requests are authenticated through the JWT authentication filter.

- The frontend sends the access token in the Authorization header.
- The backend validates the token signature and its claims.
- The authenticated user is loaded and the security context is established.
- Spring Security evaluates the user's granted authorities against the endpoint's authorization rules.

### 4. Access Token Refresh

When an access token expires, the frontend attempts to obtain a new one using the refresh token.

1. An API request receives an unauthorized response.
2. The Axios interceptor initiates the refresh process.
3. The refresh token is submitted using the configured HTTP cookie.
4. The backend validates the refresh token and its corresponding database record.
5. The previous refresh-token record is revoked.
6. A new refresh token and access token are generated.
7. The new refresh token is attached to the response cookie.
8. The frontend updates its authentication state and retries the original request.

### 5. Logout

- The frontend sends a logout request.
- The backend revokes the associated refresh-token record.
- The refresh-token cookie is cleared.
- The frontend clears its authentication state.

---

## 🛡️ Role-Based Access Control (RBAC)

Authly uses Spring Security authorities to protect application endpoints.

Two roles are currently defined:

| Authority | Description |
|---|---|
| `ROLE_GUEST` | Standard authenticated user with access to configured guest endpoints |
| `ROLE_ADMIN` | Administrative user with access to configured administrative endpoints |

### Authorization Strategy

| Endpoint Category | Access |
|---|---|
| Public authentication endpoints | Unauthenticated users |
| Configured guest GET endpoints | Guest role |
| Configured administrative endpoints | Admin role |
| Other protected endpoints | Authenticated users, subject to their authorization rules |

Authorization is configured centrally through:

- `SecurityConfig.java`
- `AppConstants.java`

The configured URL patterns and matcher order determine which authority is required for each request.

---

## 💻 Technology Stack

### Frontend

| Technology | Usage |
|---|---|
| React 19 | Component-based UI development |
| TypeScript | Static typing |
| Vite | Frontend development and build tooling |
| Tailwind CSS 4 | Utility-first styling |
| shadcn/ui | Reusable UI components |
| React Router DOM | Client-side routing |
| Axios | REST API communication |
| Zustand | Global authentication state |
| Framer Motion | UI animations |
| Lucide React | Icon library |
| React Hot Toast | User notifications |

### Backend

| Technology | Usage |
|---|---|
| Java 25 | Backend programming language |
| Spring Boot 4.2.0-M2 | Backend application framework |
| Spring Security | Authentication and authorization |
| Spring Data JPA | Data access layer |
| Hibernate | Object-relational mapping |
| MySQL | Relational database |
| Spring OAuth2 Client | Google and GitHub OAuth2 |
| JJWT | JWT generation and validation |
| BCrypt | Password encoding |
| ModelMapper | Entity and DTO mapping |
| Lombok | Boilerplate code reduction |
| HikariCP | Database connection pooling |
| Springdoc OpenAPI | API documentation |

---

## 📁 Project Structure

```text
authapp/
│
├── authapp-backend/
│   │
│   ├── src/main/
│   │   ├── java/com/authapp/authapp_backend/
│   │   │   │
│   │   │   ├── auth/
│   │   │   │   ├── config/
│   │   │   │   ├── controllers/
│   │   │   │   ├── entities/
│   │   │   │   ├── helper/
│   │   │   │   ├── payload/
│   │   │   │   ├── repositories/
│   │   │   │   └── services/
│   │   │   │       ├── impl/
│   │   │   │       └── security/
│   │   │   │
│   │   │   ├── config/
│   │   │   ├── dtos/
│   │   │   └── exceptions/
│   │   │
│   │   └── resources/
│   │       ├── application.yaml
│   │       ├── application-dev.yaml
│   │       ├── application-qa.yaml
│   │       └── application-prod.yaml
│   │
│   ├── pom.xml
│   └── mvnw
│
├── authapp-frontend/
│   │
│   ├── public/
│   ├── src/
│   │   ├── auth/
│   │   ├── components/
│   │   ├── config/
│   │   ├── lib/
│   │   ├── models/
│   │   ├── pages/
│   │   │   └── users/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   └── vite.config.ts
│
└── README.md
```

---

## 🔗 API Reference

**Backend Base URL**

```text
http://localhost:8083/api/v1
```

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/auth/register` | Register a new user |
| POST | `/auth/login` | Authenticate using email and password |
| POST | `/auth/refresh` | Refresh authentication tokens |
| POST | `/auth/logout` | Revoke refresh token and logout |

### User Management APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/users` | Create a user |
| GET | `/users` | Retrieve all users |
| GET | `/users/email/{email}` | Retrieve user by email |
| GET | `/users/{userId}` | Retrieve user by ID |
| PUT | `/users/{userId}` | Update user information |
| DELETE | `/users/{userId}` | Delete a user |

Access to user endpoints is controlled through the configured RBAC rules.

### OAuth2 Authorization URLs

| Provider | Endpoint |
|---|---|
| Google | `/oauth2/authorization/google` |
| GitHub | `/oauth2/authorization/github` |

---

## 🚀 Local Development Setup

### Prerequisites

Make sure the following tools are installed:

- Java 25
- Maven
- Node.js and npm
- MySQL Server
- Git
- IntelliJ IDEA or another Java IDE

Google and GitHub OAuth2 credentials are required to test social login.

### 1. Clone the Repository

```bash
git clone https://github.com/Yogesh-ahire/authapp.git
cd authapp
```

### 2. Database Setup

Start your local MySQL server and create the database:

```sql
CREATE DATABASE authApp;
```

Configure the database connection in the appropriate backend application profile.

### 3. Backend Environment Configuration

The backend requires database credentials, JWT configuration, and OAuth2 credentials.

Configure the following environment variables in your local development environment:

```env
DB_URL=jdbc:mysql://localhost:3306/authApp
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password

JWT_SECRET=your_jwt_secret
JWT_ISSUER=api.substring.com

GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
```

Additional JWT and cookie configuration is available in the backend application YAML files.

For IntelliJ IDEA, these variables can be configured through the Run Configuration environment variables.

**OAuth2 callback URLs:**

```text
http://localhost:8083/login/oauth2/code/google
http://localhost:8083/login/oauth2/code/github
```

### 4. Run the Backend

Navigate to the backend directory:

```bash
cd authapp-backend
```

Run using Maven Wrapper on Windows:

```powershell
.\mvnw.cmd spring-boot:run
```

Or use Maven:

```bash
mvn spring-boot:run
```

Backend starts at:

```text
http://localhost:8083
```

### 5. Frontend Setup

Open another terminal:

```bash
cd authapp-frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory:

```env
VITE_API_BASE_URL=http://localhost:8083/api/v1
```

Start the development server:

```bash
npm run dev
```

Frontend starts at:

```text
http://localhost:5173
```

---

## 🧪 Development Commands

### Frontend

| Command | Description |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build frontend for production |
| `npm run lint` | Run ESLint |
| `npm run preview` | Preview the production build |

### Backend

| Command | Description |
|---|---|
| `mvn spring-boot:run` | Run Spring Boot application |
| `mvn clean` | Clean build output |
| `mvn test` | Run backend tests |
| `mvn clean package` | Package backend application |

---

## 📖 API Documentation

Authly uses Springdoc OpenAPI for API documentation.

Once the backend is running, open:

**Swagger UI**

```text
http://localhost:8083/swagger-ui/index.html
```

**OpenAPI Specification**

```text
http://localhost:8083/v3/api-docs
```

---

## 🔮 Future Improvements

The following are potential improvements beyond the current implementation:

- Email verification and account activation.
- Forgot password and password reset workflows.
- More granular permission-based authorization.
- Active session management and device tracking.
- Login activity and security audit logs.
- Rate limiting and brute-force protection.
- Automated backend and frontend testing.
- Improved token lifecycle and security monitoring.

---

## 👨‍💻 Author



### Yogesh Ahire


<a href="https://github.com/Yogesh-ahire">
  <img src="https://img.shields.io/badge/GitHub-Yogesh--ahire-181717?style=for-the-badge&logo=github"/>
</a>
<a href="https://linkedin.com/in/yogesh23-ahire">
  <img src="https://img.shields.io/badge/LinkedIn-Yogesh_Ahire-0A66C2?style=for-the-badge&logo=linkedin"/>
</a>
