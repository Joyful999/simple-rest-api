const apiUrl = "http://localhost:3000/api/users";


// Fetch all users
async function loadUsers() {
    const res = await fetch(apiUrl);
    const data = await res.json();

    const usersDiv = document.getElementById("users");
    usersDiv.innerHTML = "";

    data.forEach(user => {
        usersDiv.innerHTML += `
            <div class="user-card">
                <p><strong>Name:</strong> ${user.name}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <button onclick="deleteUser('${user.id}')">Delete</button>
            </div>
        `;
    });
}

loadUsers();

// Add new user
async function addUser() {
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email })
    });

    loadUsers(); // refresh
}

// Delete user
async function deleteUser(id) {
    await fetch(`${apiUrl}/${id}`, {
        method: "DELETE"
    });

    loadUsers(); // refresh
}
