function getItems() {
    return JSON.parse(localStorage.getItem("items")) || [];
}

function saveItems(items) {
    localStorage.setItem("items", JSON.stringify(items));
}

function deleteItem(index) {
    const items = getItems();
    items.splice(index, 1);
    saveItems(items);
    renderItems();
}

function renderItems() {
    const itemsContainer = document.getElementById("items");
    const items = getItems();

    itemsContainer.innerHTML = "";

    items.forEach(function (item, index) {
        const itemDiv = document.createElement("div");
        itemDiv.className = "item";

        itemDiv.innerHTML = `
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <p><b>Цена:</b> ${item.price} ₽</p>
            <button onclick="deleteItem(${index})">Удалить</button>
        `;

        itemsContainer.appendChild(itemDiv);
    });
}

document.getElementById("addBtn").addEventListener("click", function () {
    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;
    const price = document.getElementById("price").value;

    if (title === "" || description === "" || price === "") {
        alert("Заполните все поля!");
        return;
    }

    const items = getItems();

    const newItem = {
        title: title,
        description: description,
        price: price
    };

    items.push(newItem);
    saveItems(items);
    renderItems();

    document.getElementById("title").value = "";
    document.getElementById("description").value = "";
    document.getElementById("price").value = "";
});

renderItems();