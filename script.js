// Data array to store user data
let userData = [];

// Function to display user data
function displayData() {
  const dataContainer = document.getElementById('data-container');
  dataContainer.innerHTML = '';

  // Create table to display user data
  const table = document.createElement('table');
  const thead = document.createElement('thead');
  const tbody = document.createElement('tbody');

  // Create table headers
  const headers = ['Name', 'Email', 'Actions'];
  headers.forEach((header) => {
    const th = document.createElement('th');
    th.textContent = header;
    thead.appendChild(th);
  });

  // Create table rows for each user data
  userData.forEach((user, index) => {
    const row = document.createElement('tr');
    const nameCell = document.createElement('td');
    const emailCell = document.createElement('td');
    const actionsCell = document.createElement('td');

    nameCell.textContent = user.name;
    emailCell.textContent = user.email;

    // Create edit and delete buttons
    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.onclick = () => editUser(index);

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.onclick = () => deleteUser(index);

    actionsCell.appendChild(editBtn);
    actionsCell.appendChild(deleteBtn);

    row.appendChild(nameCell);
    row.appendChild(emailCell);
    row.appendChild(actionsCell);
    tbody.appendChild(row);
  });

  table.appendChild(thead);
  table.appendChild(tbody);
  dataContainer.appendChild(table);
}

// Function to add new user data
function addUser(event) {
    event.preventDefault();
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const user = {
      name: nameInput.value,
      email: emailInput.value,
    };
    userData.push(user);
    displayData();
    // Clear form fields
    nameInput.value = '';
    emailInput.value = '';
  }
  
  // Function to edit user data
  function editUser(index) {
    const user = userData[index];
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    nameInput.value = user.name;
    emailInput.value = user.email;
  
    // Update user data when form is submitted
    document.getElementById('submit-btn').onclick = (event) => {
      event.preventDefault();
      user.name = nameInput.value;
      user.email = emailInput.value;
      displayData();
    };
  }
  
  // Function to delete user data
  function deleteUser(index) {
    userData.splice(index, 1);
    displayData();
  }
  
  // Add event listener to form submit button
  document.getElementById('submit-btn').onclick = addUser;
  
  // Display initial user data
  displayData();