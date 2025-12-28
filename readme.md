# Person Management System (Node.js & MongoDB)

A simple CRUD (Create, Read, Update, Delete) web application built with Express.js, MongoDB, and EJS. This application allows you to manage a list of people through a web interface.

## 🚀 Features

- **View All:** See a formatted table of all entries.
- **Create:** A dedicated form to add new people.
- **Update:** Edit existing details via a pre-filled form.
- **Delete:** Remove entries from the database.

## 🛠️ Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** MongoDB (via Mongoose)
- **View Engine:** EJS (Embedded JavaScript)

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) installed
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally

## 🔧 Installation & Setup

1. **Clone the repository:**

   ```bash
   git clone https://github.com/Sanuthb/TheRightDoctorBackend.git
   cd TheRightDoctorBackend

   ```

2. **Install dependencies:**

   ```bash
   npm i

   ```

3. **Run Command**
   ```bash
   npm run dev
   ```

<table>
    <tr>
        <th>Method</th>
        <th>Endpoint</th>
        <th>Description</th>
    </tr>
    <tr>
        <td>GET</td>
        <td>/api/v1/person</td>
        <td>View all person</td>
    </tr>
       <tr>
        <td>POST</td>
        <td>/api/v1/person</td>
        <td>Create new person</td>
    </tr>
       <tr>
        <td>PUT</td>
        <td>/api/v1/person/:id</td>
        <td>Update a person</td>
    </tr>
       <tr>
        <td>DELETE</td>
        <td>/api/v1/person/:id</td>
        <td>Delete a person</td>
    </tr>
</table>
