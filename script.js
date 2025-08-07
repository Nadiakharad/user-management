let users = loadUsers();

const outputBox = document.getElementById("outputBox");
const table = document.getElementById("userTable");
const tableBody = table.querySelector("tbody");

function showKeys() {
  hideAllDisplays();
  outputBox.style.display = "block";
  const keys = Object.keys(users);
  outputBox.textContent = "👤 اسامی کاربران:\n" + keys.join("\n");
}

function showValues() {
  hideAllDisplays();
  outputBox.style.display = "block";
  const values = Object.values(users);
  outputBox.textContent =
    "📋 مشخصات کاربران:\n" +
    values.map((val) => `سن: ${val.age}, شهر: ${val.city}`).join("\n");
}

function renderTable() {
  hideAllDisplays();
  table.style.display = "table";
  tableBody.innerHTML = "";

  const entries = Object.entries(users);
  for (let [name, info] of entries) {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${name}</td>
      <td>${info.age}</td>
      <td>${info.city}</td>
      <td><button class="delete-btn" onclick="deleteUser('${name}')">حذف</button></td>
    `;
    tableBody.appendChild(row);
  }
}

function addUser() {
  const name = document.getElementById("name").value.trim();
  const age = +document.getElementById("age").value.trim();
  const city = document.getElementById("city").value.trim();

  if (!name || !age || !city) {
    alert("لطفاً همه فیلدها را پر کنید.");
    return;
  }

  if (users[name]) {
    alert("این نام کاربر قبلاً وجود دارد!");
    return;
  }

  users[name] = { age, city };
  saveUsers();
  renderTable();

  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("city").value = "";
}

function deleteUser(name) {
  if (confirm(`آیا از حذف ${name} مطمئن هستید؟`)) {
    delete users[name];
    saveUsers();
    renderTable();
  }
}

function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

function loadUsers() {
  const saved = localStorage.getItem("users");
  if (saved) {
    return JSON.parse(saved);
  } else {
    return {
      ali: { age: 25, city: "Tehran" },
      sara: { age: 30, city: "Shiraz" },
      reza: { age: 22, city: "Tabriz" },
    };
  }
}

function hideAllDisplays() {
  outputBox.style.display = "none";
  table.style.display = "none";
}

// نمایش جدول به صورت پیش‌فرض هنگام بارگذاری صفحه
window.onload = () => {
  renderTable();
};
