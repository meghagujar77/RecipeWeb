import foodRecipeImg from '../assets/foodRecipe.png';
import butterChickenImg from '../assets/recipe-butter-chicken.jpg';
import pastaImg from '../assets/recipe-pasta.jpg';
import tacosImg from '../assets/recipe-tacos.jpg';
import ramenImg from '../assets/recipe-ramen.jpg';
import pancakesImg from '../assets/recipe-pancakes.jpg';
import authLoginImg from '../assets/auth-login.jpg';

export const PRESET_IMAGES = [
  { label: 'Spiced Vegetable Biryani', url: foodRecipeImg },
  { label: 'Butter Chicken & Naan', url: butterChickenImg },
  { label: 'Creamy Garlic Pasta', url: pastaImg },
  { label: 'Grilled Veggie Tacos', url: tacosImg },
  { label: 'Homemade Miso Ramen', url: ramenImg },
  { label: 'Blueberry Pancakes', url: pancakesImg },
  { label: 'Rustic Tomato Basil Pasta', url: authLoginImg },
];

export const SAMPLE_RECIPES = [
  {
    _id: 'sample-biryani-01',
    title: 'Royal Vegetable Saffron Biryani',
    Ingredients: [
      '2 cups aged basmati rice, rinsed and soaked',
      '1 cup mixed carrots, French beans, and green peas',
      '1 large onion, thinly sliced and caramelized',
      '2 tbsp ghee or unsalted butter',
      '1/4 cup warm milk infused with saffron strands',
      '1 star anise, 2 cloves, 2 green cardamom pods',
      '1/2 cup fresh mint leaves and roasted cashews',
      'Salt and mild garam masala to taste',
    ],
    Instructions:
      'Step 1: Bring a large pot of salted water to a boil with the star anise, cloves, and cardamom. Parboil the soaked basmati rice until 70% cooked, then drain gently.\n\nStep 2: In a heavy-bottomed pot, warm the ghee and sauté the diced carrots, beans, and green peas for 4 minutes with a pinch of garam masala and salt.\n\nStep 3: Layer half the parboiled rice over the vegetables. Scatter caramelized onions, mint leaves, and half of the saffron milk.\n\nStep 4: Add the remaining rice, drizzle the rest of the saffron milk on top, and garnish with roasted cashews.\n\nStep 5: Cover tightly and cook on very low heat (dum) for 15 minutes. Fluff gently with a fork and serve hot with cool raita.',
    Time: '45 min',
    Coverimg: foodRecipeImg,
    category: 'Comfort Food',
    author: 'Chef Megha',
    createdAt: '2026-12-10T09:00:00.000Z',
  },
  {
    _id: 'sample-butter-chicken-02',
    title: 'Creamy Copper-Bowl Butter Chicken',
    Ingredients: [
      '600g boneless chicken thighs, cut into bite-size pieces',
      '1/2 cup plain Greek yogurt',
      '2 tbsp butter and 1 tbsp olive oil',
      '1 large onion, finely chopped',
      '4 cloves garlic & 1 inch grated ginger',
      '1 1/2 cups crushed tomatoes or tomato puree',
      '1/2 cup heavy cream',
      '1 tsp Kashmiri red chili, 1 tsp garam masala, 1/2 tsp turmeric',
      'Fresh cilantro and warm garlic naan for serving',
    ],
    Instructions:
      'Step 1: Toss the chicken with yogurt, turmeric, half the chili powder, and salt. Marinate for at least 20 minutes.\n\nStep 2: Sear the marinated chicken in a hot skillet with a drizzle of oil until lightly charred on the edges. Set aside.\n\nStep 3: Melt butter in the same pan and sauté onions until golden. Add garlic, ginger, remaining chili powder, and garam masala until fragrant.\n\nStep 4: Pour in crushed tomatoes and simmer for 12 minutes, then blend until silky smooth and return to the pan.\n\nStep 5: Fold in the chicken and heavy cream. Simmer gently for 6 minutes until thickened. Top with cilantro and serve with charred garlic naan.',
    Time: '40 min',
    Coverimg: butterChickenImg,
    category: 'Comfort Food',
    author: 'Chef Aarav',
    createdAt: '2026-12-12T12:30:00.000Z',
  },
  {
    _id: 'sample-pasta-03',
    title: 'Roasted Garlic Mushroom Fettuccine',
    Ingredients: [
      '300g fettuccine pasta',
      '250g cremini mushrooms, thickly sliced',
      '5 cloves garlic, finely minced',
      '2 tbsp unsalted butter',
      '1 cup heavy cream or half-and-half',
      '3/4 cup freshly grated Parmesan cheese',
      '1/3 cup reserved pasta cooking water',
      'Fresh parsley, sea salt, and cracked black pepper',
    ],
    Instructions:
      'Step 1: Cook fettuccine in generously salted boiling water until al dente. Reserve 1/3 cup of starchy pasta water before draining.\n\nStep 2: Melt butter in a wide skillet over medium-high heat. Brown the sliced mushrooms in a single layer for 5 minutes without crowding.\n\nStep 3: Lower the heat to medium, stir in minced garlic, and cook for 1 minute until aromatic.\n\nStep 4: Pour in the cream and simmer gently for 3 minutes. Gradually whisk in Parmesan until velvety.\n\nStep 5: Toss the warm fettuccine with the sauce, adding pasta water as needed for a glossy coating. Finish with black pepper and chopped parsley.',
    Time: '25 min',
    Coverimg: pastaImg,
    category: 'Dinner',
    author: 'Chef Elena',
    createdAt: '2026-12-14T18:15:00.000Z',
  },
  {
    _id: 'sample-tacos-04',
    title: 'Grilled Veggie & Avocado Street Tacos',
    Ingredients: [
      '8 small warm corn or flour tortillas',
      '1 bell pepper & 1 zucchini, sliced into strips',
      '1 cup black beans, rinsed and drained',
      '2 ripe avocados, sliced',
      '1/2 cup quick-pickled red onions',
      '1 tsp smoked paprika and 1 tsp ground cumin',
      'Fresh cilantro leaves and lime wedges',
      '2 tbsp olive oil and flaky sea salt',
    ],
    Instructions:
      'Step 1: Toss the bell pepper and zucchini slices with olive oil, smoked paprika, cumin, and sea salt.\n\nStep 2: Grill or pan-sear the vegetables over high heat for 4–5 minutes until tender with charred edges.\n\nStep 3: Warm the tortillas briefly on a dry skillet until soft and pliable.\n\nStep 4: Fill each tortilla with spiced black beans, charred vegetables, creamy avocado slices, and pickled red onions.\n\nStep 5: Finish with fresh cilantro and a generous squeeze of lime right before serving.',
    Time: '20 min',
    Coverimg: tacosImg,
    category: 'Healthy',
    author: 'Chef Mateo',
    createdAt: '2026-12-15T16:40:00.000Z',
  },
  {
    _id: 'sample-ramen-05',
    title: 'Cozy Amber Miso Mushroom Ramen',
    Ingredients: [
      '2 packs fresh ramen noodles',
      '4 cups rich vegetable or chicken broth',
      '2 tbsp white or red miso paste',
      '2 soft-boiled eggs, peeled and halved',
      '150g shiitake mushrooms, sliced',
      '2 scallions, thinly sliced',
      '1 tbsp toasted sesame oil & 1 tbsp soy sauce',
      'Toasted nori sheets for garnish',
    ],
    Instructions:
      'Step 1: Simmer eggs for exactly 6 minutes 30 seconds, then plunge straight into an ice bath before peeling for jammy yolks.\n\nStep 2: Sauté sliced shiitake mushrooms in sesame oil until deeply golden, then set aside.\n\nStep 3: Bring the broth to a gentle simmer with soy sauce. Turn off the heat and whisk the miso paste smoothly into the broth (do not boil after adding miso).\n\nStep 4: Cook ramen noodles separately according to package directions and divide between deep stoneware bowls.\n\nStep 5: Ladle hot broth over the noodles, then top with mushrooms, egg halves, scallions, and a crisp sheet of nori.',
    Time: '30 min',
    Coverimg: ramenImg,
    category: 'Popular',
    author: 'Chef Kenji',
    createdAt: '2026-12-16T20:00:00.000Z',
  },
  {
    _id: 'sample-tomato-pasta-06',
    title: 'Tuscan Creamy Tomato Basil Pasta',
    Ingredients: [
      '350g penne or rigatoni pasta',
      '1 1/2 cups crushed San Marzano tomatoes',
      '1/2 cup heavy cream',
      '4 cloves garlic, thinly sliced',
      '2 tbsp extra-virgin olive oil',
      '1/2 cup fresh sweet basil leaves',
      '1/2 cup grated Parmigiano-Reggiano',
      'Crusty toasted garlic bread for serving',
    ],
    Instructions:
      'Step 1: Cook pasta in well-salted boiling water until al dente, reserving 1/2 cup of pasta water.\n\nStep 2: Warm olive oil over medium heat and gently toast sliced garlic for 90 seconds until pale golden.\n\nStep 3: Add crushed tomatoes and simmer for 10 minutes until lightly thickened and sweet.\n\nStep 4: Stir in heavy cream, half the torn basil, and grated Parmesan until silky.\n\nStep 5: Toss in the pasta with splashes of cooking water, garnish with extra basil, and serve alongside warm garlic bread.',
    Time: '22 min',
    Coverimg: authLoginImg,
    category: 'Dinner',
    author: 'Chef Giulia',
    createdAt: '2026-12-18T17:45:00.000Z',
  },
  {
    _id: 'sample-pancakes-07',
    title: 'Fluffy Blueberry Buttermilk Pancakes',
    Ingredients: [
      '1 1/2 cups all-purpose flour',
      '2 tbsp granulated sugar',
      '2 tsp baking powder & 1/2 tsp baking soda',
      '1 1/4 cups buttermilk',
      '1 large egg and 3 tbsp melted butter',
      '1 cup fresh juicy blueberries',
      '1 tsp pure vanilla extract',
      'Warm maple syrup and extra butter to serve',
    ],
    Instructions:
      'Step 1: Whisk flour, sugar, baking powder, baking soda, and a pinch of salt together in a large mixing bowl.\n\nStep 2: In a separate bowl, whisk buttermilk, egg, melted butter, and vanilla extract.\n\nStep 3: Pour wet ingredients into dry and stir gently until just combined — a few small lumps keep pancakes fluffy.\n\nStep 4: Lightly butter a griddle over medium heat. Pour 1/4-cup scoops of batter and scatter blueberries over each pancake.\n\nStep 5: Cook until golden bubbles appear around the edges, flip, and cook 1–2 minutes more. Stack high with butter and warm maple syrup.',
    Time: '20 min',
    Coverimg: pancakesImg,
    category: 'Breakfast',
    author: 'Chef Nora',
    createdAt: '2026-12-20T08:10:00.000Z',
  },
];

export const CATEGORIES = [
  { name: 'All', description: 'Every dish in our kitchen' },
  { name: 'Breakfast', description: 'Warm morning favorites' },
  { name: 'Dinner', description: 'Weeknight crowd pleasers' },
  { name: 'Comfort Food', description: 'Soul-warming classics' },
  { name: 'Healthy', description: 'Bright & vibrant bowls' },
  { name: 'Popular', description: 'Community favorites' },
];
