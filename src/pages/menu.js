const menuItemsArr = [
    {
        item: "Original",
        desc: "Pure, classic, and timeless — the boba the way it was always meant to be."
    },
    {
        item: "Chocolate",
        desc: "Rich, velvety, and indulgent — a chocolate lover's dream in every sip."
    },
    {
        item: "Caramel",
        desc: "Smooth, buttery, and golden-sweet with a warmth that hits just right."
    },
    {
        item: "Mathca",
        desc: "Earthy, vibrant, and perfectly balanced — a classic for the tea purists."
    },
    {
        item: "Ube",
        desc: "Creamy, subtly sweet, and beautifully purple — a flavor as unique as it is delicious."
    },
    {
        item: "Mango",
        desc: "Bright, tropical, and sun-ripened sweet — one sip and you're somewhere warmer."
    }
]

function appendMenu() {
    const menuItems = document.createElement("div");
    menuItems.id = "menu-items";

    for (const drink of menuItemsArr) {
        const menuItem = document.createElement("div");
        const menuItemH2 = document.createElement("h2");
        const menuItemP = document.createElement("p");

        menuItem.classList.add("menu-item");
        menuItemH2.innerText = drink.item;
        menuItemP.innerText = drink.desc;

        menuItem.append(menuItemH2);
        menuItem.append(menuItemP);

        menuItems.append(menuItem);
    }

    content.append(menuItems);
}

export default appendMenu;