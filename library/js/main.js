var meals = [
  {
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables.",
    image: "./images/chickenstrifry.jpg",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head",
      "2 carrots, julienned",
      "3 tbsp soy sauce",
      "2 tbsp oyster sauce",
      "1 tbsp sesame oil",
      "2 garlic cloves, minced",
      "Fresh ginger",
    ],
    prep: "15 min",
    cook: "15 min",
    servings: "4 people",
    difficulty: "Easy",
    category: "Asian",
    steps: [
      "Heat sesame oil in a pan.",
      "Add garlic and ginger, sauté for 1 min.",
      "Add chicken and cook until golden.",
      "Add vegetables and stir-fry for 5 min.",
      "Add soy sauce and oyster sauce.",
      "Serve hot with rice or noodles.",
    ],
    tips: [
      "Use fresh vegetables for better taste.",
      "Do not overcook the chicken to keep it juicy.",
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "30g",
      carbs: "20g",
      fat: "15g",
      fiber: "5g",
      sodium: "800mg",
    },
  },
  {
    name: "Pasta Alfredo",
    description: "Creamy Italian pasta with parmesan cheese.",
    image: "./images/Pasta-Alfredo.jpg ",
    ingredients: [
      "200g pasta",
      "1 cup cream",
      "1/2 cup parmesan",
      "2 garlic cloves",
      "Butter",
      "Black pepper",
    ],
    prep: "10 min",
    cook: "12 min",
    servings: "2 people",
    difficulty: "Medium",
    category: "Italian",
    steps: [
      "Cook pasta until al dente.",
      "Melt butter in a pan and sauté garlic.",
      "Add cream and simmer for 2 min.",
      "Stir in parmesan until melted.",
      "Combine pasta with sauce and serve.",
    ],
    tips: [
      "Use freshly grated parmesan for best flavor.",
      "Reserve some pasta water to adjust sauce consistency.",
    ],
    nutrition: {
      calories: "450 kcal",
      protein: "15g",
      carbs: "50g",
      fat: "20g",
      fiber: "3g",
      sodium: "500mg",
    },
  },
  {
    name: "Beef Burger",
    description: "Juicy grilled burger with melted cheese.",
    image: "./images/Beef-Burger.jpg",
    ingredients: [
      "200g beef patty",
      "Cheese slice",
      "Lettuce",
      "Tomato",
      "Onion",
      "Burger bun",
    ],
    prep: "9 min",
    cook: "10 min",
    servings: "1 person",
    difficulty: "Easy",
    category: "Fast Food",
    steps: [
      "Grill the beef patty until cooked.",
      "Toast the burger bun lightly.",
      "Assemble burger with lettuce, tomato, onion, patty, and cheese.",
      "Serve with ketchup or sauces.",
    ],
    tips: [
      "Do not press the patty while grilling to keep it juicy.",
      "Use fresh vegetables for crunch.",
    ],
    nutrition: {
      calories: "550 kcal",
      protein: "35g",
      carbs: "40g",
      fat: "30g",
      fiber: "4g",
      sodium: "900mg",
    },
  },
  {
    name: "Grilled Salmon",
    description: "Tender grilled salmon with lemon and herbs.",
    image:"./images/Grilled-Salmon.jpg",
    ingredients: [
      "2 salmon fillets",
      "1 lemon, sliced",
      "1 tbsp olive oil",
      "2 garlic cloves, minced",
      "Salt and pepper",
      "Fresh dill",
    ],
    prep: "10 min",
    cook: "12 min",
    servings: "2 people",
    difficulty: "Medium",
    category: "Seafood",
    steps: [
      "Preheat grill to medium-high heat.",
      "Brush salmon with olive oil, garlic, salt, and pepper.",
      "Place lemon slices on top of salmon.",
      "Grill for 6 minutes on each side.",
      "Garnish with fresh dill and serve.",
    ],
    tips: [
      "Do not overcook the salmon to keep it moist.",
      "Serve with a side of steamed vegetables.",
    ],
    nutrition: {
      calories: "400 kcal",
      protein: "35g",
      carbs: "0g",
      fat: "28g",
      fiber: "0g",
      sodium: "600mg",
    },
  },
  {
    name: "Vegetable Stir-Fry",
    description: "Quick and colorful stir-fried vegetables.",
    image:"./images/Vegetable-Stir-Fry.jpg",
    ingredients: [
      "1 broccoli head",
      "1 red bell pepper",
      "1 yellow bell pepper",
      "2 carrots",
      "2 tbsp soy sauce",
      "1 tbsp sesame oil",
      "1 garlic clove",
      "1 tsp ginger, minced",
    ],
    prep: "10 min",
    cook: "10 min",
    servings: "3 people",
    difficulty: "Easy",
    category: "Asian",
    steps: [
      "Heat sesame oil in a wok.",
      "Add garlic and ginger, sauté briefly.",
      "Add all vegetables and stir-fry for 5-7 minutes.",
      "Add soy sauce and toss everything.",
      "Serve hot.",
    ],
    tips: [
      "Use fresh vegetables for crispiness.",
      "Serve with rice or noodles.",
    ],
    nutrition: {
      calories: "220 kcal",
      protein: "6g",
      carbs: "25g",
      fat: "10g",
      fiber: "6g",
      sodium: "500mg",
    },
  },
  {
    name: "Chicken Caesar Salad",
    description: "Classic Caesar salad with grilled chicken.",
    image:  src="./images/Chicken-Caesar-Salad.jpg",
    ingredients: [
      "2 chicken breasts",
      "1 romaine lettuce",
      "1/4 cup parmesan cheese",
      "Croutons",
      "Caesar dressing",
      "Salt and pepper",
    ],
    prep: "15 min",
    cook: "10 min",
    servings: "2 people",
    difficulty: "Easy",
    category: "Salads",
    steps: [
      "Season chicken with salt and pepper and grill.",
      "Chop romaine lettuce and place in a bowl.",
      "Slice grilled chicken and add to lettuce.",
      "Add croutons, parmesan, and dressing.",
      "Toss salad and serve.",
    ],
    tips: [
      "Use fresh romaine for crisp texture.",
      "Grill chicken just until cooked to avoid dryness.",
    ],
    nutrition: {
      calories: "350 kcal",
      protein: "28g",
      carbs: "10g",
      fat: "22g",
      fiber: "3g",
      sodium: "650mg",
    },
  },
];

var oldIndex = -1;
function getRandomIndex() {
  let i;
  do {
    i = Math.floor(Math.random() * meals.length);
  } while (i === oldIndex);
  oldIndex = i;
  return i;
}

function showRandomMeal() {
  var meal = meals[getRandomIndex()];

  document.getElementById("mealImg").src = meal.image;
  document.getElementById("mealTitle").innerHTML = meal.name;
  document.getElementById("mealDesc").innerHTML = meal.description;

  document.getElementById("prepTime").innerHTML = meal.prep;
  document.getElementById("cookTime").innerHTML = meal.cook;
  document.getElementById("servings").innerHTML = meal.servings;

  document.getElementById("difficultyTag").innerHTML = meal.difficulty;
  document.getElementById("categoryTag").innerHTML = meal.category;
  let ingList = "";
  for (let i = 0; i < meal.ingredients.length; i++) {
    ingList += `
    <li class="mb-2 d-flex align-items-center">
      <i class="fa-solid fa-${
        i + 1
      } text-white d-flex justify-content-center align-items-center me-2 rounded-1 bg-warning"
         style="width:25px; height:25px; color:white; font-size:14px;">
         
      </i>
      ${meal.ingredients[i]}
    </li>`;
  }
  document.getElementById("ingredientsList").innerHTML = ingList;

  document.getElementById("calories").innerHTML = meal.nutrition.calories;
  document.getElementById("protein").innerHTML = meal.nutrition.protein;
  document.getElementById("carbs").innerHTML = meal.nutrition.carbs;
  document.getElementById("fat").innerHTML = meal.nutrition.fat;
  document.getElementById("fiber").innerHTML = meal.nutrition.fiber;
  document.getElementById("sodium").innerHTML = meal.nutrition.sodium;
  let instList = "";
  for (let i = 0; i < meal.steps.length; i++) {
    instList += `
    <li class="mb-2 d-flex align-items-center">
      <i class="fa-solid fa-${
        i + 1
      } text-white d-flex justify-content-center align-items-center me-2 bg-warning rounded-2"
         style="width:30px; height:30px; color:white; font-size:16px;">
        
      </i>
      ${meal.steps[i]}
    </li>`;
  }
  document.getElementById("instructionsList").innerHTML = instList;

  let htmlMarkup = "";
  for (let i = 0; i < meal.tips.length; i++) {
    htmlMarkup += `<div class="mb-3 tip-box d-flex align-items-center gap-3">
      <div class="icon-check"><i class="fa-solid fa-check"></i></div>
      <div class="fw-semibold">${meal.tips[i]}</div>
    </div>`;
  }
  document.getElementById("tips").innerHTML = htmlMarkup;
}

showRandomMeal();
