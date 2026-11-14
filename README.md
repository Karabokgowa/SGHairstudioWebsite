# SGHairstudio Website 💈

## Overview

SGHairstudio is a modern barbershop and hairstyling website designed to provide customers and barbers with a convenient online platform. The system offers user authentication, customer management interfaces and dedicated dashboards for customers and barbers.

## Features

- **Home Page:** Introduces SGHairstudio and showcases the business.
- **About Us Page:** Provides information about the salon.
- **Sign Up Page:** Allows new users to register and create accounts.
- **Login Page:** Allows registered users to securely access their accounts.
- **Google Authentication:** Supports Google sign-in using Firebase Authentication.
- **Customer Dashboard:** Provides customers with a dedicated dashboard.
- **Barber Dashboard:** Provides barbers with a dedicated dashboard to manage their activities.
- **Responsive Design:** Provides a user-friendly interface with organised layouts and styling.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Firebase Authentication
- Font Awesome
- Git and GitHub

## Project Structure

```text
BarbershopWeb/
│
├── index.html
├── about.html
├── login.html
├── signup.html
├── customerdashboard.html
├── barberdashboard.html
│
├── style.css
├── signupstyle.css
├── customerdashboard.css
├── barberdashboard.css
│
├── main.js
│
├── images/
├── fonts/
│
└── README.md
```

*Note: File names and folders should be adjusted to match your actual project structure.*

## Getting Started

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd BarbershopWeb
```

Open the folder in Visual Studio Code.

### 3. Run the Website

- Install the Live Server extension in VS Code.
- Open `index.html`.
- Right-click and select **Open with Live Server**.

## Firebase Configuration

Firebase Authentication is integrated to support user authentication and Google sign-in.

To configure Firebase:

1. Create a project in the Firebase Console.
2. Register a web application.
3. Obtain your Firebase configuration.
4. Add the configuration to your JavaScript file.
5. Enable the required authentication providers.
6. Configure authorised domains.

Firebase Console: https://console.firebase.google.com/

## Version Control

Git and GitHub are used to manage project development and version control.

To push changes:

```bash
git add .
git commit -m "Update website features"
git push origin main
```

## Future Improvements

- Online appointment booking.
- Service listings and pricing.
- Appointment scheduling and management.
- Improved customer and barber dashboard functionality.
- Customer profile management.
- Enhanced mobile responsiveness.

## Author

**Karabo Onkemetse Kgowa**

GitHub: https://github.com/Karabokgowa

---

Developed as a web development project for SGHairstudio.
