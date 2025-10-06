
const form = document.getElementById('employeeForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const listContainer = document.getElementById('employeeList');

let employees = [];

function addEmployee(name, phone) {
  if (!name || !phone) {
    return;
  }

  const newEmployee = {
    name: name.trim(),
    phone: phone.trim()
  };

  employees.push(newEmployee);
  renderEmployees();
}

function updateEmployee(index, name, phone) {
  employees[index] = { name, phone };
  renderEmployees();
}

function deleteEmployee(index) {
  employees.splice(index, 1);
  renderEmployees();
}

function renderEmployees() {
  listContainer.innerHTML = '';

  employees.forEach((employee, index) => {
    const li = document.createElement('li');
    li.dataset.index = index;

    li.innerHTML = `
      <span>${employee.name} - ${employee.phone}</span>
      <div class="actions">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
      </div>
    `;

    listContainer.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const phone = phoneInput.value.trim();

  if (!name || !phone) return;

  addEmployee(name, phone);
  form.reset();
});

listContainer.addEventListener('click', (e) => {
  const index = e.target.closest('li')?.dataset.index;
  if (index === undefined) return;

  if (e.target.classList.contains('edit-btn')) {
    const employee = employees[index];
    nameInput.value = employee.name;
    phoneInput.value = employee.phone;
    deleteEmployee(index);
  }

  if (e.target.classList.contains('delete-btn')) {
    deleteEmployee(index);
  }
});

