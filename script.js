let medicines = [];

function addMedicine() {
    let name = document.getElementById("name").value;
    let time = document.getElementById("time").value;
    let quantity = document.getElementById("quantity").value;
    let unit = document.getElementById("unit").value;

    if(name === "" || time === "" || quantity === "") {
        alert("Please fill all fields!");
        return;
    }

    medicines.push({name, time, dose: quantity + " " + unit, status: "Pending"});
    saveMedicines();
    displayMedicines();

    document.getElementById("name").value = "";
    document.getElementById("time").value = "";
    document.getElementById("quantity").value = "";
    document.getElementById("unit").value = "mg";
}

function saveMedicines() {
    localStorage.setItem("medicines", JSON.stringify(medicines));
}
function displayMedicines() {
    const list = document.getElementById("list");
    list.innerHTML = "";

    const now = new Date();
    const currentTime = now.toTimeString().slice(0, 5);

    medicines.forEach((med, index) => {
        let statusClass = med.status.toLowerCase(); // pending/taken/missed
        let overdueClass = "";

        // ⏰ Check overdue
        if (med.status === "Pending" && med.time < currentTime) {
            overdueClass = "overdue";
        }

        list.innerHTML += `
        <li class="${statusClass} ${overdueClass}">
            
            <div class="card-top">
                <span class="med-name">💊 ${med.name}</span>
                <span class="status ${statusClass}">${med.status}</span>
            </div>

            <div class="card-middle">
                ⏰ ${med.time} • 💊 ${med.dose}
            </div>

            ${
                med.status === "Pending"
                ? `
                <div class="card-actions">
                    <button onclick="markTaken(${index})">✅ Taken</button>
                    <button onclick="markMissed(${index})">❌ Missed</button>
                    <button onclick="deleteMedicine(${index})">🗑 Delete</button>
                </div>
                `
                : `
                <div style="margin-top:8px; font-size:12px; color:gray;">
                    ✔ Action completed
                </div>
                `
            }

        </li>
        `;
    });

    updateStats(); // update stats after rendering
}
function markTaken(index) {
    medicines[index].status = "Taken";
    displayMedicines();
}

function markMissed(index) {
    medicines[index].status = "Missed";
    displayMedicines();
}

function updateStats() {
    let total = medicines.length;
    let taken = medicines.filter(m => m.status === "Taken").length;
    let missed = medicines.filter(m => m.status === "Missed").length;

    document.getElementById("stats").innerText =
        `📊 Total: ${total} | ✅ Taken: ${taken} | ❌ Missed: ${missed}`;
}

function moveNext(event, nextId) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById(nextId).focus();
    }
}

// Load medicines from LocalStorage on page load
window.onload = function() {
    const savedMedicines = localStorage.getItem("medicines");
    if(savedMedicines) {
        medicines = JSON.parse(savedMedicines);
        displayMedicines();
    }

    Notification.requestPermission().then(permission => {
        console.log("Permission:", permission);
    });

    setInterval(checkReminders, 60000); 
};

function checkReminders() {
    const now = new Date();
    const currentTime = now.toTimeString().slice(0,5);

    medicines.forEach((med, index) => {
        if(med.status === "Pending" && med.time === currentTime) {

            let message = `Time to take ${med.name}, ${med.dose}`;

            // 🔔 Notification
            if (Notification.permission === "granted") {
                new Notification("💊 Medicine Reminder", {
                    body: message
                });
            }

            // 🔊 Voice Alert
            speakReminder(message);
        }
    });
}
function clearAll() {
    if(confirm("Are you sure you want to delete all medicines?")) {
        medicines = [];
        saveMedicines();
        displayMedicines();
    }
}

function deleteMedicine(index) {
    medicines.splice(index, 1);
    saveMedicines();
    displayMedicines();
} 
function speakReminder(text) {
    const speech = new SpeechSynthesisUtterance();
    speech.text = text;
    speech.lang = "en-US"; // you can change to "hi-IN" for Hindi
    speech.rate = 1;
    speech.pitch = 1;

    window.speechSynthesis.speak(speech);
}
speech.lang = "hi-IN";
let interval = setInterval(() => {
    if(med.status === "Pending"){
        speakReminder(message);
    } else {
        clearInterval(interval);
    }
}, 30000); // repeat every 30 sec
let audio = new Audio("alarm.mp3");
audio.play();
speakReminder(message);
function setDate() {
    const today = new Date();
    document.getElementById("todayDate").innerText =
        today.toDateString();
}
setDate();
function searchMedicine() {
    let input = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("#list li");

    items.forEach(li => {
        let text = li.innerText.toLowerCase();
        li.style.display = text.includes(input) ? "" : "none";
    });
}
function filterMedicines(status) {
    const items = document.querySelectorAll("#list li");

    items.forEach((li, index) => {
        if (status === "All" || medicines[index].status === status) {
            li.style.display = "";
        } else {
            li.style.display = "none";
        }
    });
}
function toggleDarkMode() {
    document.body.classList.toggle("dark");
} 
let percent = total ? (taken / total) * 100 : 0;
document.getElementById("progress").style.width = percent + "%";
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();
function signup() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    auth.createUserWithEmailAndPassword(email, password)
        .then(() => alert("Signup successful"))
        .catch(err => alert(err.message));
}

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    auth.signInWithEmailAndPassword(email, password)
        .then(() => alert("Login successful"))
        .catch(err => alert(err.message));
}
auth.onAuthStateChanged(user => {
    if (user) {
        document.getElementById("authBox").style.display = "none";
        document.querySelector(".container").style.display = "block";
    } else {
        document.getElementById("authBox").style.display = "flex";
        document.querySelector(".container").style.display = "none";
    }
});
function logout() {
    auth.signOut();
}