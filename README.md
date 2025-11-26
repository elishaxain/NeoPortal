# NeoPortal

**NeoPortal** is a modern, responsive **CRUD user management portal** built with **HTML, CSS, and JavaScript**. It provides an intuitive dashboard for managing users efficiently with a sleek, glassy UI design.

---

## Features

- **CRUD Operations:** Create, Read, Update, Delete users.  
- **User Registration & Login:** Secure login and registration system.  
- **Validations:**  
  - Email must be valid.  
  - Password must be at least 8 characters, include **1 uppercase** and **1 special character**.  
  - Age restricted between **12 and 60**.  
- **User Dashboard:**  
  - Display users as cards with details.  
  - Edit or delete users with **password verification**.  
  - Pop-up modals for adding, editing, deleting, and viewing user details.  
- **Modern Design:** Glassy, delicate UI fully responsive for desktop and mobile.

---

## Usage

1. Register a new user with proper email, password, and age.  
2. Login using your registered credentials.  
3. Access the dashboard to:  
   - Add users  
   - View user details  
   - Edit users (requires entering the current password)  
   - Delete users  
4. All actions update the browser `localStorage`.

> **Note:** NeoPortal uses `localStorage`. User data is saved per browser session. Clearing storage will remove all users.

---

## Technologies Used

- **HTML5** – Structure and content  
- **CSS3** – Styling and responsive design  
- **JavaScript (ES6+)** – Logic, validation, and DOM manipulation  

---

## Author

**Elisha Xain**  
- GitHub: [https://github.com/elishaxain](https://github.com/elishaxain)  

---

## License

This project is **open-source** under the MIT License.  
Feel free to use, modify, or learn from it.

---

## Acknowledgements

- Inspired by modern glassy UI designs  
- LocalStorage-based CRUD functionality  
- Personal portfolio project to demonstrate **frontend skills** and **JavaScript logic**
