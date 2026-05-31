const recipeDao = require("./dao/recipeDao");
const ingredientDao = require("./dao/ingredientDao");

const recipes = [
  {
    name: "Hovadzi gulas",
    description: "Tradicny hovadzi gulas s ciboulou a paprikou.",
    instructions:
      "1. Opraz cibulu.\n2. Pridaj maso a opraz dozlata.\n3. Zalej vodou a dus 2 hodiny.\n4. Dochut paprikou a soly.",
    prep_time_minutes: 20,
    cook_time_minutes: 120,
    servings: 4,
    difficulty: "Medium",
    category: "Hlavne jedlo",
    cuisine: "Slovenska",
    image_url:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
    tags: ["Hovadzie maso", "Cibula", "Cervena paprika", "Cesnak"],
  },
  {
    name: "Paradajkova polievka",
    description: "Kremova paradajkova polievka s bazalkou.",
    instructions:
      "1. Opraz cesnak.\n2. Pridaj paradajky a var 15 minut.\n3. Rozmixuj a dochut bazalkou.",
    prep_time_minutes: 10,
    cook_time_minutes: 25,
    servings: 4,
    difficulty: "Easy",
    category: "Polievka",
    cuisine: "Talianska",
    image_url:
      "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600",
    tags: ["Paradajky", "Cesnak", "Bazalka"],
  },
  {
    name: "Cokoladovy fondant",
    description: "Tekute cokoladove jadro v jemnom ceste.",
    instructions:
      "1. Rozpust cokoladu s maslom.\n2. Zamiesaj vajcia a cukor.\n3. Pec 10 minut pri 200 C.",
    prep_time_minutes: 15,
    cook_time_minutes: 10,
    servings: 2,
    difficulty: "Hard",
    category: "Dezert",
    cuisine: "Francuzska",
    image_url:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
    tags: ["Cokolada", "Maslo", "Vajcia", "Cukor"],
  },
  {
    name: "Caesar salat",
    description: "Klasicky predjedlovy salat s kuracim masom.",
    instructions:
      "1. Nakrajaj salat.\n2. Pridaj opecene kuracie maso a krutony.\n3. Prelej caesar dresingom.",
    prep_time_minutes: 20,
    cook_time_minutes: 15,
    servings: 2,
    difficulty: "Easy",
    category: "Predjedlo",
    cuisine: "Americka",
    image_url:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600",
    tags: ["Salat", "Kuracie maso", "Parmezan", "Krutony"],
  },
  {
    name: "Domaca limonada",
    description: "Osviezujuca citronova limonada s matou.",
    instructions:
      "1. Vytlac citrony.\n2. Pridaj vodu, cukor a matu.\n3. Premiesaj a podavaj s ladom.",
    prep_time_minutes: 10,
    cook_time_minutes: 0,
    servings: 6,
    difficulty: "Easy",
    category: "Napoj",
    cuisine: "Medzinarodna",
    image_url:
      "https://images.unsplash.com/photo-1523371054106-bbf80586c33c?w=600",
    tags: ["Citron", "Cukor", "Mata"],
  },
  {
    name: "Kuracie kari",
    description: "Pikantne kuracie kari s kokosovym mliekom.",
    instructions:
      "1. Opraz cibulu a cesnak.\n2. Pridaj kuracie maso a kari korenie.\n3. Zalej kokosovym mliekom a dus 25 minut.",
    prep_time_minutes: 20,
    cook_time_minutes: 30,
    servings: 4,
    difficulty: "Medium",
    category: "Hlavne jedlo",
    cuisine: "Indicka",
    image_url:
      "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600",
    tags: ["Kuracie maso", "Kokosove mlieko", "Kari", "Cibula"],
  },
  {
    name: "Cesnakova polievka",
    description: "Vyhrievajuca cesnakova polievka so syrom.",
    instructions:
      "1. Opraz cesnak.\n2. Zalej vyvarom a var 15 minut.\n3. Posyp syrom a podavaj s chlebom.",
    prep_time_minutes: 10,
    cook_time_minutes: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Polievka",
    cuisine: "Slovenska",
    image_url:
      "https://images.unsplash.com/photo-1604152135912-04a022e23696?w=600",
    tags: ["Cesnak", "Vyvar", "Syr", "Chlieb"],
  },
  {
    name: "Tiramisu",
    description: "Taliansky dezert s mascarpone a kavou.",
    instructions:
      "1. Namoc piskoty v kave.\n2. Vrstvi s mascarpone kremom.\n3. Posyp kakaom a chlad 4 hodiny.",
    prep_time_minutes: 30,
    cook_time_minutes: 0,
    servings: 6,
    difficulty: "Medium",
    category: "Dezert",
    cuisine: "Talianska",
    image_url:
      "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
    tags: ["Mascarpone", "Piskoty", "Kava", "Kakao"],
  },
  {
    name: "Bruschetta",
    description: "Opeceny chlieb s paradajkami a bazalkou.",
    instructions:
      "1. Opec chlieb.\n2. Potri cesnakom.\n3. Pridaj paradajky, bazalku a olivovy olej.",
    prep_time_minutes: 15,
    cook_time_minutes: 5,
    servings: 4,
    difficulty: "Easy",
    category: "Predjedlo",
    cuisine: "Talianska",
    image_url:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600",
    tags: ["Chlieb", "Paradajky", "Bazalka", "Cesnak"],
  },
  {
    name: "Hovadzi steak",
    description: "Stavnaty steak s peprovou omackou.",
    instructions:
      "1. Vyber maso na izbovu teplotu.\n2. Opec na panvici 3 minuty z kazdej strany.\n3. Nechaj odpocinut a podavaj s omackou.",
    prep_time_minutes: 10,
    cook_time_minutes: 15,
    servings: 2,
    difficulty: "Hard",
    category: "Hlavne jedlo",
    cuisine: "Americka",
    image_url:
      "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600",
    tags: ["Hovadzie maso", "Cierne korenie", "Maslo", "Smotana"],
  },
  {
    name: "Horuca cokolada",
    description: "Husta horuca cokolada na zimne vecery.",
    instructions:
      "1. Zohrej mlieko.\n2. Rozpust v nom cokoladu.\n3. Premiesaj a podavaj horuce.",
    prep_time_minutes: 5,
    cook_time_minutes: 10,
    servings: 2,
    difficulty: "Easy",
    category: "Napoj",
    cuisine: "Medzinarodna",
    image_url:
      "https://images.unsplash.com/photo-1542990253-a781e04c0082?w=600",
    tags: ["Cokolada", "Mlieko", "Cukor"],
  },
  {
    name: "Slepacia polievka",
    description: "Domaca slepacia polievka so zeleninou a rezancami.",
    instructions:
      "1. Var slepacie maso s mrkvou a petrzlenom.\n2. Pridaj rezance.\n3. Dochut soly.",
    prep_time_minutes: 20,
    cook_time_minutes: 90,
    servings: 6,
    difficulty: "Medium",
    category: "Polievka",
    cuisine: "Slovenska",
    image_url:
      "https://images.unsplash.com/photo-1591386767153-987783380885?w=600",
    tags: ["Slepacie maso", "Mrkva", "Petrzlen", "Rezance"],
  },
];

const ingredients = [
  {
    name: "Hovadzie maso",
    category: "Maso",
    unit_default: "g",
    description: "Kvalitne hovadzie maso vhodne na dusenie a gulas.",
    allergen: null,
    is_vegan: false,
    substitute: "Bravcove maso",
    image_url:
      "https://images.unsplash.com/photo-1603048719539-9ecb4aa395e3?w=600",
  },
  {
    name: "Cibula",
    category: "Zelenina",
    unit_default: "ks",
    description: "Zlta cibula, zaklad mnohych jedal.",
    allergen: null,
    is_vegan: true,
    substitute: "Salotka",
    image_url:
      "https://images.unsplash.com/photo-1518977956812-cd3dbadaaf31?w=600",
  },
  {
    name: "Cesnak",
    category: "Zelenina",
    unit_default: "strucik",
    description: "Aromaticky cesnak na dochutenie.",
    allergen: null,
    is_vegan: true,
    substitute: "Cesnakovy prasok",
    image_url:
      "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=600",
  },
  {
    name: "Mlieko",
    category: "Mliecne",
    unit_default: "ml",
    description: "Plnotucne kravske mlieko.",
    allergen: "Mlieko",
    is_vegan: false,
    substitute: "Ovsene mlieko",
    image_url:
      "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600",
  },
  {
    name: "Vajcia",
    category: "Ostatne",
    unit_default: "ks",
    description: "Cerstve slepacie vajcia.",
    allergen: "Vajcia",
    is_vegan: false,
    substitute: "Lanove semienka s vodou",
    image_url:
      "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=600",
  },
  {
    name: "Paradajky",
    category: "Zelenina",
    unit_default: "ks",
    description: "Zrele cervene paradajky.",
    allergen: null,
    is_vegan: true,
    substitute: "Paradajkovy pretlak",
    image_url:
      "https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=600",
  },
  {
    name: "Cokolada",
    category: "Ostatne",
    unit_default: "g",
    description: "Horka cokolada s vysokym obsahom kakaa.",
    allergen: "Soja",
    is_vegan: true,
    substitute: "Karob",
    image_url:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=600",
  },
  {
    name: "Citron",
    category: "Ovocie",
    unit_default: "ks",
    description: "Stavnate citrony plne vitaminu C.",
    allergen: null,
    is_vegan: true,
    substitute: "Limetka",
    image_url:
      "https://images.unsplash.com/photo-1590502593747-42a996133562?w=600",
  },
  {
    name: "Maslo",
    category: "Mliecne",
    unit_default: "g",
    description: "Cerstve smotanove maslo.",
    allergen: "Mlieko",
    is_vegan: false,
    substitute: "Rastlinny margarin",
    image_url:
      "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=600",
  },
  {
    name: "Cervene vino",
    category: "Alkohol",
    unit_default: "ml",
    description: "Suche cervene vino na varenie.",
    allergen: "Siricitany",
    is_vegan: true,
    substitute: "Hroznova stava",
    image_url:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600",
  },
  {
    name: "Cierne korenie",
    category: "Korenie",
    unit_default: "g",
    description: "Mlete cierne korenie.",
    allergen: null,
    is_vegan: true,
    substitute: "Biele korenie",
    image_url:
      "https://images.unsplash.com/photo-1599909533730-f9ba0e3c8f3a?w=600",
  },
  {
    name: "Kuracie maso",
    category: "Maso",
    unit_default: "g",
    description: "Kuracie prsia bez kosti.",
    allergen: null,
    is_vegan: false,
    substitute: "Morcacie maso",
    image_url:
      "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600",
  },
];

const seedDatabase = () => {
  recipes.forEach((recipe) => recipeDao.create(recipe));
  ingredients.forEach((ingredient) => ingredientDao.create(ingredient));
  console.log(
    `Seeded ${recipes.length} recipes and ${ingredients.length} ingredients.`
  );
};

module.exports = seedDatabase;
