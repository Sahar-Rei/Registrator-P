const formOne = document.querySelector("#formOne"),
    firstName = document.querySelector("#exampleInputFirst"),
    age = document.querySelector("#exampleInputAge"),
    country = document.querySelector("#exampleInputCountry"),
    tbody = document.querySelector("#tbody");

const formatNum = (num) => String(num).padStart(0, '0');

function updateIndices() {
    const rows = tbody.querySelectorAll('tr');
    rows.forEach((tr, index) => {
        
        const idCell = tr.querySelector('.row-id');
        if (idCell) {
            idCell.textContent = formatNum(index + 1);
        }
    });
}


formOne.addEventListener('submit', (event) => {
    event.preventDefault();

    if (firstName.value !== '' && age.value !== '' && country.value !== '') {
        let tr = document.createElement('tr');
        
        tr.innerHTML = `
            <th scope="row" class="row-id">0</th>
            <td>${firstName.value}</td>
            <td>${age.value}</td>
            <td>${country.value}</td>
            <td><button class="delete-btn">Delete</button></td>
        `;
        
        tbody.appendChild(tr);

        firstName.value = '';
        age.value = '';
        country.value = '';

        updateIndices();
    } else {
        alert("Вы ничего не заполнили!");
    }
});

tbody.addEventListener("click", (e) => {
    if (e.target.classList.contains('delete-btn')) {
        e.target.closest('tr').remove();
        updateIndices();
    }
});