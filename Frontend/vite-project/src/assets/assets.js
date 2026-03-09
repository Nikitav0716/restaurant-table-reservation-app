import food1 from './rice1.png'
import food2 from './pizza3.png'
import food3 from './noodles1.png'
import food4 from './drink1.jpg'
import food5 from './serv1.jpg'
import food6 from './pasta2.png'
import food7 from './pizza2.png'
import food8 from './noodles2.png'
import food9 from './rice3.png'
import food10 from './pizza3.png'
import food11 from './drink2.png'
import food12 from './pasta2.png'
import food13 from './serv2.jpg'
import food14 from './pizza2.png'


import stripe_logo from './stripe_logo.png'

export const categoryItem = [
    {
        category_title:"All"
    },
    {
        category_title: "Breakfast",
    },
    {
        category_title: "Lunch",
    },
    {
        category_title: "Dinner",
    },
    {
        category_title: "Drinks",
    },
    {
        category_title: "Dessert",
    },
    {
        category_title: "Snacks",
    },
  ]

export const assets = {
    stripe_logo,
}

// Static fallback products with correct field names for frontend
export const product = [
    {
        _id: "a",
        name: "Special Fried Rice With Chicken",
        description: "A delicious combination of fried rice with tender chicken pieces, vegetables, and special sauces. Perfect for lunch or dinner.",
        price: 100,
        imageUrl: food1,
        categoryItem: "Lunch",
        date: 1716634345448,
    },
    {
        _id: "ab",
        name: "Freshly Baked Pepperoni Pizza",
        description: "Classic pepperoni pizza with fresh mozzarella, tomato sauce, and crispy pepperoni. Made with love!",
        price: 200,
        imageUrl: food2,
        categoryItem: "Dinner",
        date: 1716621345448,
    },
    {
        _id: "ac",
        name: "Delicious Stir Fry Veggie Noodles",
        description: "Fresh vegetables stir-fried with soft noodles in our special sauce. A vegetarian delight!",
        price: 220,
        imageUrl: food3,
        categoryItem: "Lunch",
        date: 1716234545448,
    },
    {
        _id: "ad",
        name: "Cup of Tequilla Sunrise Cocktail",
        description: "Refreshing cocktail with orange juice, grenadine, and tequila. Perfect for parties!",
        price: 110,
        imageUrl: food4,
        categoryItem: "Drinks",
        date: 1716621345448,
    },
    {
        _id: "ae",
        name: "Grilled Spicy Boneless Chicken",
        description: "Tender chicken grilled to perfection with our special spicy marinade. Served with sides.",
        price: 130,
        imageUrl: food5,
        categoryItem: "Dinner",
        date: 1716622345448,
    },
    {
        _id: "af",
        name: "Spaghetti With Shrimps and Tomato Sauce",
        description: "Fresh pasta topped with juicy shrimps in rich tomato sauce. Italian authentic taste!",
        price: 140,
        imageUrl: food6,
        categoryItem: "Dinner",
        date: 1716623423448,
    },
    {
        _id: "ag",
        name: "Veggie Pizza With Cheese and Mushroom",
        description: "Loaded with fresh vegetables, mushrooms, and extra cheese. A veggie lover's dream!",
        price: 190,
        imageUrl: food7,
        categoryItem: "Dinner",
        date: 1716621542448,
    },
    {
        _id: "ah",
        name: "Noodles With Mushroom Pepper and Peas",
        description: "Stir-fried noodles with fresh mushrooms, pepper, and green peas in savory sauce.",
        price: 140,
        imageUrl: food8,
        categoryItem: "Lunch",
        date: 1716622345448,
    },
    {
        _id: "ai",
        name: "Rich Stir Native Fried Rice",
        description: "Traditional fried rice with native spices, eggs, and vegetables. Authentic flavor!",
        price: 100,
        imageUrl: food9,
        categoryItem: "Lunch",
        date: 1716621235448,
    },
    {
        _id: "aj",
        name: "Newly Baked Peppered Pizza",
        description: "Freshly baked pizza topped with pepper, jalapeños, and spicy sauce. For heat lovers!",
        price: 110,
        imageUrl: food10,
        categoryItem: "Dinner",
        date: 1716622235448,
    },
    {
        _id: "ak",
        name: "Mojito Cocktail With Lemon Ice Cubes",
        description: "Classic mojito with fresh mint, lime, and lemon ice cubes. Extremely refreshing!",
        price: 120,
        imageUrl: food11,
        categoryItem: "Drinks",
        date: 1716623345448,
    },
    {
        _id: "al",
        name: "Stir Fried Delicious Pasta With Olive",
        description: "Pasta stir-fried with olives, capers, and Mediterranean herbs. A unique flavor!",
        price: 150,
        imageUrl: food12,
        categoryItem: "Dinner",
        date: 1716624445448,
    },
    {
        _id: "am",
        name: "Crunchy Chicken Chips With Sauce",
        description: "Crispy chicken chips served with special dipping sauce. Perfect snack!",
        price: 130,
        imageUrl: food13,
        categoryItem: "Snacks",
        date: 1716625545448,
    },
    {
        _id: "an",
        name: "Classic Breakfast Platter",
        description: "Complete breakfast with eggs, bacon, toast, and fresh juice. Start your day right!",
        price: 160,
        imageUrl: food14,
        categoryItem: "Breakfast",
        date: 1716626645448,
    },
    {
        _id: "ao",
        name: "Fluffy Pancakes",
        description: "Fluffy pancakes with maple syrup, butter, and fresh berries. Sweet breakfast treat!",
        price: 90,
        imageUrl: food1,
        categoryItem: "Breakfast",
        date: 1716627745448,
    },
    {
        _id: "ap",
        name: "Chocolate Lava Cake",
        description: "Decadent chocolate cake with molten center. A dessert lover's paradise!",
        price: 80,
        imageUrl: food2,
        categoryItem: "Dessert",
        date: 1716628845448,
    },
]
