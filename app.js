let Food = [
    //  LUNCH
    {
        name: "Chicken Biryani",
        category: "Lunch",
        price: 450,
        description: "Delicious spicy chicken biryani.",
        image: "img/biryani.jfif"
    },
    {
        name: "Chicken Karahi",
        category: "Lunch",
        price: 650,
        description: "Traditional chicken karahi with fresh spices.",
      image: "img/karahi.jfif"
    },
    {
        name: "Beef Pulao",
        category: "Lunch",
        price: 500,
        description: "Soft beef served with aromatic pulao.",
       image: "img/beef pulao.jfif"
    },
    {
        name: "Chicken Handi",
        category: "Lunch",
        price: 700,
        description: "Creamy chicken handi cooked to perfection.",
        image: "img/chicken handi.jfif"

    },
    {
        name: "Seekh Kabab",
        category: "Lunch",
        price: 400,
        description: "Juicy seekh kababs served with naan.",
       image: "img/sekh kabab.avif"
    },
    {
        name: "Chicken Qorma",
        category: "Lunch",
        price: 600,
        description: "Rich and flavorful chicken qorma.",
     image: "img/kourma.jfif"
    },

    // BREAKFAST 
// BREAKFAST
{
    name: "Halwa Puri",
    category: "Breakfast",
    price: 300,
    description: "Fresh halwa puri with chana.",
    image: "img/halwa puri.jfif"
},
{
    name: "Omelette",
    category: "Breakfast",
    price: 180,
    description: "Fluffy egg omelette with herbs.",
    image: "img/omlete.jfif"
},
{
    name: "Paratha",
    category: "Breakfast",
    price: 120,
    description: "Crispy desi paratha with butter.",
    image: "img/paratha.jfif"
},
{
    name: "Chana",
    category: "Breakfast",
    price: 200,
    description: "Spicy chana served hot.",
    image: "img/chnna.jfif"
},
{
    name: "French Toast",
    category: "Breakfast",
    price: 250,
    description: "Golden brown French toast.",
    image: "img/French Toast.jfif"
},
{
    name: "Pancakes",
    category: "Breakfast",
    price: 350,
    description: "Soft pancakes with honey.",
    image: "img/Pancakes.jfif"
},

// BEVERAGES
{
    name: "Cold Drink",
    category: "Beverages",
    price: 120,
    description: "Refreshing soft drink.",
    image: "img/Cold Drink.jfif"
},
{
    name: "Mango Shake",
    category: "Beverages",
    price: 250,
    description: "Fresh mango milkshake.",
    image: "img/Mango Shake.jfif"
},
{
    name: "Fresh Lime",
    category: "Beverages",
    price: 180,
    description: "Refreshing fresh lime juice.",
    image: "img/Fresh Lime.jfif"
},
{
    name: "Coffee",
    category: "Beverages",
    price: 220,
    description: "Hot premium coffee.",
    image: "img/Coffee.jfif"
},
{
    name: "Tea",
    category: "Beverages",
    price: 100,
    description: "Traditional Pakistani chai.",
    image: "img/Tea.jfif"
},
{
    name: "Orange Juice",
    category: "Beverages",
    price: 200,
    description: "Freshly squeezed orange juice.",
    image: "img/Orange Juice.jfif"
},

// DESSERT
{
    name: "Gulab Jamun",
    category: "Dessert",
    price: 180,
    description: "Soft and sweet gulab jamun.",
    image: "img/Gulab Jamun.jfif"
},
{
    name: "Kheer",
    category: "Dessert",
    price: 200,
    description: "Creamy rice pudding.",
    image: "img/Kheer.jfif"
},
{
    name: "Ice Cream",
    category: "Dessert",
    price: 250,
    description: "Vanilla ice cream scoop.",
    image: "img/Ice Cream.jfif"
},
{
    name: "Chocolate Cake",
    category: "Dessert",
    price: 350,
    description: "Rich chocolate cake slice.",
    image: "img/Chocolate Cake.jfif"
},
{
    name: "Brownie",
    category: "Dessert",
    price: 280,
    description: "Chocolate brownie served warm.",
    image: "img/brownie.jfif"
},
{
    name: "Fruit Custard",
    category: "Dessert",
    price: 220,
    description: "Fresh fruit custard.",
    image: "img/Fruit Custard.jfif"
},
];


let all = document.getElementById("all-btn");
let lunch = document.getElementById("lunch-btn");
let breaksfast = document.getElementById("breakfast-btn");
let beverages = document.getElementById("beverages-btn");
let desert = document.getElementById("desert-btn");
let cardParent = document.getElementById("card-parent");
let input = document.getElementById("input");
let searchBtn = document.getElementById("searchBtn");

function displayCards(data) {

    cardParent.innerHTML = "";

    data.forEach(function (item) {

        cardParent.innerHTML += `

        <div class="w-[300px] bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden">

            <div class="h-[200px] w-full bg-gray-100">
                <img src="${item.image}"
                class="h-full w-full object-cover hover:scale-105 transition duration-300">
            </div>

            <div class="p-4">
                <h3 class="font-bold text-xl text-gray-800">${item.name}</h3>

                <p class="text-sm text-gray-500 mt-1">
                    ${item.description}
                </p>

                <div class="flex items-center justify-between mt-4">
                    <button class="bg-yellow-400 hover:bg-yellow-500 text-black font-bold py-2 px-5 rounded-full transition">
                        Rs ${item.price}
                    </button>

                    <button class="text-sm font-semibold text-gray-600 hover:text-black">
                        Add +
                    </button>
                </div>
            </div>

        </div>

        `;

    });

}
displayCards(Food);
all.addEventListener("click", function () {
    displayCards(Food);
});

lunch.addEventListener("click", function () {

    let filteritem = Food.filter(function (item) {
        return item.category == "Lunch";
    });

    displayCards(filteritem);

});

breaksfast.addEventListener("click", function () {

    let filteritem = Food.filter(function (item) {
        return item.category == "Breakfast";
    });

    displayCards(filteritem);

});

beverages.addEventListener("click", function () {

    let filteritem = Food.filter(function (item) {
        return item.category == "Beverages";
    });

    displayCards(filteritem);

});

desert.addEventListener("click", function () {

    let filteritem = Food.filter(function (item) {
        return item.category == "Dessert";
    });

    displayCards(filteritem);

});
searchBtn.addEventListener("click", function () {

    let searchValue = input.value.trim();

    if (searchValue === "") {
        alert("Please Search");
        return;
    }

    let filteritem = Food.filter(function (item) {
        return item.name.toLowerCase().includes(searchValue.toLowerCase());
    });

    displayCards(filteritem);

});