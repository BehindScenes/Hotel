let arr = JSON.parse(localStorage.getItem('offers')) || [];

function addOffer() {
    const typeRooms = document.getElementById('typeRoom').value;
    const persons = document.getElementById('persons').value;
    const accessTo = document.getElementById('accessTo').value;
    const price = document.getElementById('price').value;

    if (!typeRooms && !persons && !accessTo && !price)
        return;
    
    arr.push({typeRooms, persons, accessTo, price});
    localStorage.setItem('offers', JSON.stringify(arr));

    renderOffers()

    setTimeout(() => {
        document.getElementById('typeRoom').value = '';
        document.getElementById('persons').value = '';
        document.getElementById('accessTo').value = '';
        document.getElementById('price').value = '';
    }, 300);
}

function renderOffers() {
    const table = document.getElementById('tableBody');
    table.innerHTML = '';

    let offers = JSON.parse(localStorage.getItem('offers')) || [];

    offers.forEach((offer, index) => {
        table.innerHTML += `
            <tr>
                <th scope="row" class="text-secondary text-start">${offer.typeRooms}</th>
                <td class="text-secondary text-start">${offer.persons}</td>
                <td class="text-secondary text-start">${offer.accessTo}</td>
                <td class="text-success text-start">${offer.price}</td>
                <td><button class="btn btn-outline-danger w-100 mt-3" onclick="deleteOffer(${index})"><i class="bi bi-trash"></i></button></td>
            </tr>
        `;
    });
}

function deleteOffer(index){
    arr.splice(index, 1);
    localStorage.setItem('offers', JSON.stringify(arr));

    renderOffers();
}

function refresh() {
    renderOffers();
}

window.onload = renderOffers;