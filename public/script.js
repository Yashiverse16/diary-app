const form = document.getElementById("registerForm");

if (form) {
    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const response = await fetch("/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                password
            })
        });

        const data = await response.json();

        alert(data.message);

        console.log(data);
    });
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const response = await fetch("/login", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                email,
                password
            })

        });

        const data = await response.json();

        alert(data.message);

        if (data.success) {
            window.location.href = "diary.html";
        }

    });

}
// ================= DIARY =================

const saveBtn = document.getElementById("saveBtn");
const entriesDiv = document.getElementById("entries");

if (saveBtn) {

    loadEntries();

    saveBtn.addEventListener("click", async () => {

        const entry = document.getElementById("entry").value;

        if (entry.trim() === "") {
            alert("Please write something!");
            return;
        }

        await fetch("/diary", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ entry })
        });

        document.getElementById("entry").value = "";

        loadEntries();

    });

}

async function loadEntries() {

    if (!entriesDiv) return;

    const response = await fetch("/diary");

    const data = await response.json();

    entriesDiv.innerHTML = "";

    data.forEach(item => {

        entriesDiv.innerHTML += `
    <div style="border:1px solid black;padding:10px;margin:10px;">
        <p>${item.entry}</p>

        <button onclick="editEntry(${item.id}, \`${item.entry}\`)">
            Edit
        </button>

        

<button onclick="deleteEntry(${item.id})">
    Delete
</button>
        
    </div>
`;

    });

}

async function deleteEntry(id) {

    await fetch("/diary/" + id, {
        method: "DELETE"
    });

    loadEntries();

}
async function editEntry(id, oldEntry) {

    const newEntry = prompt("Edit your diary entry:", oldEntry);

    if (newEntry === null || newEntry.trim() === "") {
        return;
    }

    await fetch("/diary/" + id, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            entry: newEntry
        })
    });

    loadEntries();

}
    

function logout() {

    window.location.href = "login.html";

}