const recipes = [

{
id:1,
name:"Chicken Biryani",
category:"Indian",
time:"1 hr 15 mins",
servings:"4",
rating:"⭐ 4.9",
image:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800",
keywords:["biryani","biriyani","chicken","rice","hyderabadi"],
ingredients:["2 cups basmati rice, soaked 30 minutes","500 g chicken pieces","1 cup thick curd","2 onions, sliced","2 tomatoes, chopped","1 tbsp ginger-garlic paste","2 tbsp biryani masala","1/2 cup mint and coriander","A pinch of saffron in 3 tbsp warm milk","4 tbsp ghee or oil","Salt to taste"],
instructions:[
"Soak washed basmati rice for 30 minutes. Marinate chicken with curd, ginger-garlic paste, biryani masala, salt, mint, and coriander for 30 minutes.",
"Fry sliced onions in ghee until golden. Keep half aside. Add tomatoes to the pan and cook until soft.",
"Add marinated chicken and cook 12–15 minutes until almost done and the gravy thickens.",
"Boil rice in salted water until 70% cooked, then drain.",
"Layer chicken and rice in a heavy pot. Top with fried onions and saffron milk.",
"Cover tightly and cook on dum (lowest flame) for 20 minutes.",
"Rest 5 minutes, fluff gently, and serve hot with raita."
]
},

{
id:2,
name:"Butter Chicken",
category:"Indian",
time:"50 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
keywords:["butter chicken","chicken","murgh makhani","gravy","curry"],
ingredients:["500 g boneless chicken cubes","1/2 cup curd","1 tbsp ginger-garlic paste","1 cup tomato puree","3 tbsp butter","1/2 cup cream","1 tsp red chilli powder","1 tsp garam masala","1 tsp kasuri methi","Salt to taste"],
instructions:[
"Marinate chicken with curd, ginger-garlic paste, chilli powder, and salt for 20 minutes.",
"Cook the chicken in a pan until it is browned and fully cooked. Keep aside.",
"Melt 2 tbsp butter, add tomato puree, and cook 8–10 minutes until thick.",
"Add garam masala, salt, sugar, and crushed kasuri methi.",
"Mix in the cooked chicken and simmer 5 minutes.",
"Stir in cream and remaining butter on low heat for 2 minutes.",
"Serve hot with naan or jeera rice."
]
},

{
id:3,
name:"Masala Dosa",
category:"Indian",
time:"40 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800",
keywords:["dosa","masala dosa","south indian","potato","breakfast"],
ingredients:["2 cups dosa batter","4 boiled potatoes, mashed","1 onion, sliced","1 tsp mustard seeds","8 curry leaves","2 green chillies","1/2 tsp turmeric","Oil for roasting","Salt to taste","Chutney and sambar to serve"],
instructions:[
"Heat oil, splutter mustard seeds, then add curry leaves, chillies, and onion.",
"Add turmeric, salt, and mashed potatoes. Cook 3–4 minutes to make the filling.",
"Heat a tawa until a drop of water sizzles.",
"Spread a ladle of batter into a thin circle and drizzle oil around the edges.",
"Cook until the underside turns golden and crisp.",
"Place potato masala in the centre and fold the dosa.",
"Serve immediately with coconut chutney and sambar."
]
},

{
id:4,
name:"Paneer Butter Masala",
category:"Indian",
time:"40 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=800",
keywords:["paneer","butter masala","cottage cheese","veg curry"],
ingredients:["250 g paneer cubes","4 tomatoes","1 onion","10 cashews","3 tbsp butter","1/4 cup cream","1 tbsp ginger-garlic paste","1 tsp chilli powder","1 tsp garam masala","Salt to taste"],
instructions:[
"Saute onion in 1 tbsp butter, add ginger-garlic paste, tomatoes, cashews, chilli powder, and salt.",
"Cook until tomatoes are soft, then blend to a smooth puree.",
"Melt 2 tbsp butter, pour the puree, and cook 6–8 minutes until oil separates.",
"Add garam masala, sugar, and crushed kasuri methi.",
"Add paneer cubes and simmer 5 minutes.",
"Stir in cream and cook 1 more minute.",
"Serve with roti, naan, or jeera rice."
]
},

{
id:5,
name:"Margherita Pizza",
category:"Italian",
time:"30 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800",
keywords:["pizza","margherita","cheese","italian","tomato"],
ingredients:["1 pizza base","1/2 cup pizza sauce","150 g mozzarella","1 tomato, sliced","Fresh basil","1 tbsp olive oil","1/2 tsp oregano","Chilli flakes","Salt to taste"],
instructions:[
"Preheat oven to 220°C for 10 minutes.",
"Place the pizza base on a tray and brush with olive oil.",
"Spread pizza sauce evenly, leaving a small border.",
"Add mozzarella, tomato slices, oregano, chilli flakes, and salt.",
"Bake 12–15 minutes until cheese melts and the crust is golden.",
"Top with fresh basil and a drizzle of olive oil.",
"Slice and serve hot."
]
},

{
id:6,
name:"White Sauce Pasta",
category:"Italian",
time:"25 mins",
servings:"2",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
keywords:["pasta","white sauce","alfredo","penne","italian","cheese"],
ingredients:["200 g pasta","2 tbsp butter","2 tbsp maida","1.5 cups milk","1/2 cup grated cheese","1/2 tsp pepper","1/2 tsp chilli flakes","Mixed herbs","Salt to taste"],
instructions:[
"Boil pasta in salted water until al dente, drain, and save 1/4 cup pasta water.",
"Melt butter on low heat and stir in flour for 1 minute.",
"Slowly whisk in milk until the sauce is smooth and thick.",
"Add cheese, salt, pepper, chilli flakes, and herbs.",
"Toss in the pasta and loosen with pasta water if needed.",
"Cook 1 more minute so the sauce coats every piece.",
"Serve hot with extra cheese on top."
]
},

{
id:7,
name:"Classic Burger",
category:"Fast Food",
time:"25 mins",
servings:"2",
rating:"⭐ 4.4",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
keywords:["burger","hamburger","patty","fast food","cheese"],
ingredients:["2 burger buns","2 chicken or veg patties","2 cheese slices","Lettuce","Tomato slices","Onion rings","2 tbsp mayonnaise","1 tbsp ketchup","1 tbsp butter"],
instructions:[
"Slice buns and toast the cut sides in butter until golden.",
"Cook patties 3–4 minutes per side until browned and cooked through.",
"Place cheese on each patty in the last minute so it melts.",
"Mix mayonnaise and ketchup to make burger sauce.",
"Spread sauce on the bottom bun, then add lettuce and the patty.",
"Add tomato, onion, more sauce, and the top bun.",
"Press gently and serve with fries."
]
},

{
id:8,
name:"French Fries",
category:"Fast Food",
time:"25 mins",
servings:"3",
rating:"⭐ 4.3",
image:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800",
keywords:["fries","french fries","potato","chips","fast food"],
ingredients:["4 large potatoes","Oil for deep frying","1 tsp salt","1/2 tsp chilli powder","Cold water for soaking"],
instructions:[
"Peel potatoes and cut into even 1 cm sticks.",
"Soak in cold water 15 minutes, then drain and pat completely dry.",
"Heat oil to medium (160°C) and fry in batches 4–5 minutes until pale and cooked.",
"Remove and rest 5 minutes.",
"Increase oil heat to high (190°C) and fry again 2–3 minutes until golden.",
"Drain on paper towels and sprinkle salt and chilli powder.",
"Serve immediately with ketchup."
]
},

{
id:9,
name:"Vegetable Hakka Noodles",
category:"Chinese",
time:"25 mins",
servings:"2",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=800",
keywords:["noodles","hakka","chow mein","chinese","veg noodles"],
ingredients:["200 g hakka noodles","1 cup cabbage","1 carrot","1 capsicum","1 onion","3 garlic cloves","2 tbsp soy sauce","1 tbsp chilli sauce","1 tsp vinegar","2 tbsp oil","Salt and pepper"],
instructions:[
"Boil noodles until just done, rinse in cold water, and toss with a little oil.",
"Heat oil in a wok and stir-fry garlic and onion for 30 seconds.",
"Add carrot, cabbage, and capsicum. Stir-fry 2–3 minutes on high heat.",
"Add noodles, soy sauce, chilli sauce, vinegar, pepper, and salt.",
"Toss quickly for 2 minutes so sauces coat the noodles.",
"Taste and adjust seasoning.",
"Garnish with spring onion and serve hot."
]
},

{
id:10,
name:"Veg Fried Rice",
category:"Chinese",
time:"25 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=800",
keywords:["fried rice","rice","chinese","veg rice"],
ingredients:["3 cups cooked cooled rice","1/2 cup carrot","1/2 cup beans","1/2 cup capsicum","3 garlic cloves","2 tbsp soy sauce","1 tbsp chilli sauce","1 tsp vinegar","2 tbsp oil","Salt and pepper"],
instructions:[
"Use completely cooled rice so grains stay separate.",
"Heat oil in a wok and fry garlic with spring onion whites for 20 seconds.",
"Add carrot and beans, cook 2 minutes, then add capsicum.",
"Add rice and break any clumps with a spatula.",
"Pour soy sauce, chilli sauce, vinegar, pepper, and salt. Toss 3–4 minutes.",
"Taste and adjust seasoning.",
"Garnish with spring onion greens and serve hot."
]
},

{
id:11,
name:"Chocolate Cake",
category:"Dessert",
time:"1 hr",
servings:"8",
rating:"⭐ 4.9",
image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
keywords:["cake","chocolate","dessert","baking"],
ingredients:["1.5 cups maida","1/3 cup cocoa","1 cup sugar","1 tsp baking powder","1/2 tsp baking soda","2 eggs","1/2 cup oil","1 cup milk","1 tsp vanilla","Chocolate frosting"],
instructions:[
"Preheat oven to 180°C. Grease and line an 8-inch cake tin.",
"Sieve flour, cocoa, baking powder, baking soda, and salt. Mix in sugar.",
"Whisk eggs, oil, milk, and vanilla in another bowl.",
"Combine wet and dry mixes gently until no dry flour remains.",
"Pour into the tin and bake 35–40 minutes until a toothpick comes out clean.",
"Cool 10 minutes in the tin, then cool fully on a rack.",
"Spread frosting, slice, and serve."
]
},

{
id:12,
name:"Vanilla Ice Cream",
category:"Dessert",
time:"6 hrs",
servings:"6",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=800",
keywords:["ice cream","icecream","vanilla","dessert","frozen"],
ingredients:["2 cups full-fat milk","1 cup cream","3/4 cup sugar","1 tbsp cornflour","1 tsp vanilla","Pinch of salt"],
instructions:[
"Heat milk and sugar until the sugar dissolves.",
"Add cornflour mixed with a little milk and cook until slightly thick.",
"Cool completely, then mix in cream, vanilla, and salt.",
"Freeze 2 hours, then beat until smooth to break ice crystals.",
"Freeze 2 more hours and beat once again.",
"Freeze until fully set, about 4 more hours.",
"Scoop and serve. Soften 5 minutes if too hard."
]
},

{
id:13,
name:"Mango Shake",
category:"Drink",
time:"10 mins",
servings:"2",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1623065422902-30a2d299bbe4?w=800",
keywords:["mango","shake","milkshake","drink","smoothie"],
ingredients:["2 ripe mangoes","1.5 cups chilled milk","2 tbsp sugar","4 ice cubes","1 scoop ice cream optional","Chopped nuts"],
instructions:[
"Peel mangoes and chop the flesh, discarding the seed.",
"Add mango, milk, sugar, and ice to a blender.",
"Blend until smooth and frothy.",
"Add ice cream and blend again for a thicker shake.",
"Taste and add more sugar if needed.",
"Pour into tall glasses.",
"Garnish with nuts and serve immediately."
]
},

{
id:14,
name:"Fresh Lemon Juice",
category:"Drink",
time:"10 mins",
servings:"2",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800",
keywords:["lemon","lemonade","nimbu pani","juice","drink"],
ingredients:["3 lemons","3 cups chilled water","4 tbsp sugar","Pinch of salt","1/2 tsp roasted cumin","Ice cubes","Mint leaves"],
instructions:[
"Roll and squeeze the lemons to get about 6 tbsp juice. Remove seeds.",
"Mix lemon juice, sugar, and salt in a jug until sugar dissolves.",
"Add chilled water and roasted cumin powder.",
"Stir well and taste for sweetness and sourness.",
"Fill glasses with ice cubes.",
"Pour the juice over ice.",
"Garnish with mint and serve cold."
]
},

{
id:15,
name:"Cold Coffee",
category:"Drink",
time:"10 mins",
servings:"2",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
keywords:["coffee","cold coffee","cafe","drink","iced coffee"],
ingredients:["2 tsp instant coffee","3 tbsp sugar","2 tbsp warm water","2 cups chilled milk","8 ice cubes","1 scoop ice cream optional"],
instructions:[
"Mix coffee, sugar, and warm water until frothy.",
"Add coffee mix, chilled milk, and ice to a blender.",
"Blend 30–40 seconds until creamy.",
"Add ice cream and blend once more for a thick cafe-style drink.",
"Pour into glasses.",
"Dust with cocoa or coffee powder.",
"Serve immediately while cold."
]
},

{
id:16,
name:"Palak Paneer",
category:"Indian",
time:"40 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800",
keywords:["palak paneer","spinach","paneer","saag"],
ingredients:["250 g paneer","4 cups spinach","1 onion","2 tomatoes","1 tbsp ginger-garlic paste","2 green chillies","1/2 tsp cumin","1/2 tsp garam masala","2 tbsp cream","Salt"],
instructions:[
"Blanch spinach 2 minutes, cool in cold water, and blend with green chillies.",
"Heat oil, add cumin and onion, and cook until golden.",
"Add ginger-garlic paste and tomatoes. Cook until soft.",
"Add spinach puree and salt. Cook 6–7 minutes.",
"Add paneer cubes and garam masala. Simmer 4 minutes.",
"Finish with cream or butter.",
"Serve hot with roti or jeera rice."
]
},

{
id:17,
name:"Dal Tadka",
category:"Indian",
time:"35 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800",
keywords:["dal","tadka","lentil","toor dal","indian"],
ingredients:["1 cup toor dal","1 onion","1 tomato","1 tsp turmeric","1 tsp chilli powder","1 tsp cumin","4 garlic cloves","2 tbsp ghee","Curry leaves","Salt"],
instructions:[
"Pressure cook dal with turmeric, salt, and 3 cups water for 3–4 whistles. Mash lightly.",
"Saute onion in 1 tbsp ghee until golden, then cook tomato with chilli powder.",
"Mix this into the dal and simmer 5 minutes.",
"Heat remaining ghee for tadka with cumin, garlic, curry leaves, and dry red chilli.",
"Fry until garlic turns golden.",
"Pour hot tadka over the dal and cover 1 minute.",
"Garnish with coriander and serve with rice."
]
},

{
id:18,
name:"Chole",
category:"Indian",
time:"50 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
keywords:["chole","chana","chickpea","chana masala","punjabi"],
ingredients:["2 cups chickpeas, soaked overnight","2 onions","2 tomatoes","1 tbsp ginger-garlic paste","2 tsp chole masala","1 tsp cumin powder","1 tsp chilli powder","2 tbsp oil","Salt"],
instructions:[
"Pressure cook soaked chickpeas with salt until soft.",
"Brown onions in oil, then add ginger-garlic paste.",
"Add tomato puree and all spices. Cook until oil separates.",
"Add boiled chickpeas with some cooking water.",
"Mash a few chickpeas to thicken the gravy.",
"Simmer 15 minutes on low heat.",
"Garnish with onion rings and serve with bhature or rice."
]
},

{
id:19,
name:"Veg Manchurian",
category:"Chinese",
time:"40 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800",
keywords:["manchurian","indo chinese","cabbage","starter"],
ingredients:["1 cup grated cabbage","1/2 cup grated carrot","3 tbsp cornflour","2 tbsp maida","2 tbsp soy sauce","1 tbsp chilli sauce","1 tbsp ketchup","1 tsp vinegar","Garlic and ginger","Oil for frying"],
instructions:[
"Squeeze water from cabbage and carrot. Mix with flours, salt, and pepper. Shape into balls.",
"Deep-fry balls on medium heat until golden and crisp.",
"Saute chopped ginger and garlic in a wok.",
"Add soy sauce, chilli sauce, ketchup, and vinegar.",
"Pour cornflour mixed with water and cook until the sauce turns glossy.",
"Toss fried balls in the sauce so they are fully coated.",
"Garnish with spring onion and serve at once."
]
},

{
id:20,
name:"Chilli Chicken",
category:"Chinese",
time:"40 mins",
servings:"3",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800",
keywords:["chilli chicken","chicken","indo chinese","starter"],
ingredients:["400 g boneless chicken","2 tbsp soy sauce","1 tbsp chilli sauce","3 tbsp cornflour","1 egg white","1 capsicum","1 onion","4 green chillies","1 tbsp vinegar","Oil for frying"],
instructions:[
"Marinate chicken with soy sauce, egg white, 2 tbsp cornflour, salt, and pepper for 15 minutes.",
"Fry chicken until golden and cooked. Drain.",
"Stir-fry onion, capsicum, and green chillies on high heat for 2 minutes.",
"Add remaining soy sauce, chilli sauce, vinegar, and sugar with a splash of water.",
"Thicken with 1 tbsp cornflour mixed in water.",
"Toss fried chicken in the sauce for 2 minutes.",
"Serve hot as a starter or with fried rice."
]
},

{
id:21,
name:"Spring Rolls",
category:"Chinese",
time:"35 mins",
servings:"4",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1541014741259-de529411b96a?w=800",
keywords:["spring roll","rolls","chinese starter","veg rolls"],
ingredients:["10 spring roll sheets","1 cup cabbage","1/2 cup carrot","1/2 cup beans","1/2 cup capsicum","1 tbsp soy sauce","1 tsp vinegar","Cornflour paste","Oil for frying","Salt and pepper"],
instructions:[
"Stir-fry garlic and vegetables on high heat for 3 minutes. Add soy sauce, vinegar, salt, and pepper. Cool.",
"Place filling near one corner of a sheet.",
"Fold the corner over filling, tuck in both sides, and roll tightly.",
"Seal the edge with cornflour paste.",
"Repeat for all rolls.",
"Deep-fry on medium heat until golden and crisp.",
"Drain and serve hot with chilli sauce."
]
},

{
id:22,
name:"Red Sauce Pasta",
category:"Italian",
time:"25 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800",
keywords:["pasta","red sauce","arrabiata","tomato pasta","spaghetti"],
ingredients:["200 g pasta","2 cups tomato puree","1 onion","4 garlic cloves","1 tsp chilli flakes","1 tsp mixed herbs","2 tbsp olive oil","Salt","Cheese to serve"],
instructions:[
"Boil pasta in salted water until al dente and drain.",
"Heat olive oil and saute garlic and onion until soft.",
"Add tomato puree, chilli flakes, herbs, and salt.",
"Cook 8–10 minutes until the sauce thickens.",
"Toss pasta in the sauce for 2 minutes.",
"Adjust salt and chilli to taste.",
"Serve hot with grated cheese."
]
},

{
id:23,
name:"Vegetable Lasagna",
category:"Italian",
time:"1 hr 10 mins",
servings:"6",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=800",
keywords:["lasagna","lasagne","italian","baked pasta"],
ingredients:["9 lasagna sheets","2 cups mixed vegetables","2 cups pasta sauce","1.5 cups white sauce","1.5 cups mozzarella","1 onion","2 garlic cloves","2 tbsp olive oil","Herbs","Salt"],
instructions:[
"Preheat oven to 180°C. Boil lasagna sheets until flexible.",
"Saute onion, garlic, and vegetables with herbs and salt for 5 minutes.",
"Spread tomato sauce in a baking dish and add a layer of sheets.",
"Layer vegetables, white sauce, tomato sauce, and cheese. Repeat twice.",
"Cover with foil and bake 30 minutes.",
"Uncover and bake 10 more minutes until golden.",
"Rest 10 minutes, cut, and serve."
]
},

{
id:24,
name:"Garlic Bread",
category:"Italian",
time:"15 mins",
servings:"4",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
keywords:["garlic bread","bread","garlic","italian side"],
ingredients:["1 baguette or 4 bread slices","4 tbsp butter","4 garlic cloves","1 tbsp parsley","1/4 cup cheese optional","Salt","Chilli flakes"],
instructions:[
"Preheat oven to 180°C.",
"Mix butter, minced garlic, parsley, salt, and chilli flakes.",
"Slice the bread and spread garlic butter on each piece.",
"Sprinkle cheese if using.",
"Bake 8–10 minutes until edges are crisp.",
"Check that the garlic smells cooked, not burnt.",
"Serve hot with pasta or soup."
]
},

{
id:25,
name:"Club Sandwich",
category:"Fast Food",
time:"20 mins",
servings:"2",
rating:"⭐ 4.4",
image:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800",
keywords:["sandwich","club sandwich","bread","fast food"],
ingredients:["6 bread slices","2 tbsp butter","3 tbsp mayonnaise","Lettuce","Tomato","Cucumber","4 cheese slices","Boiled potato or chicken","Salt and pepper"],
instructions:[
"Toast bread until light golden and butter one side of each slice.",
"Spread mayonnaise on the other side.",
"On the first slice layer lettuce, tomato, salt, and pepper.",
"Add the second slice, then cheese, cucumber, and potato or chicken.",
"Close with the third slice, buttered side out, and press.",
"Cut into triangles.",
"Serve with ketchup or fries."
]
},

{
id:26,
name:"Chicken Wrap",
category:"Fast Food",
time:"25 mins",
servings:"2",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=800",
keywords:["wrap","roll","kathi roll","chicken wrap","frankie"],
ingredients:["2 tortillas or rotis","200 g shredded cooked chicken","Lettuce","Onion and capsicum","2 tbsp mayonnaise","1 tbsp chilli sauce","Cheese slices","Oil","Salt"],
instructions:[
"Saute onion and capsicum, then mix in chicken, salt, and spices.",
"Warm tortillas so they fold without cracking.",
"Spread mayonnaise and chilli sauce in the centre.",
"Add lettuce, chicken mix, and cheese.",
"Fold the sides and roll tightly from the bottom.",
"Toast 1 minute per side if you want it crisp.",
"Slice in half and serve."
]
},

{
id:27,
name:"Gulab Jamun",
category:"Dessert",
time:"45 mins",
servings:"6",
rating:"⭐ 4.9",
image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800",
keywords:["gulab jamun","sweet","indian dessert","jamun"],
ingredients:["1 cup milk powder","1/4 cup maida","1/4 tsp baking soda","2 tbsp ghee","Milk to knead","Oil for frying","1.5 cups sugar","1.5 cups water","Cardamom and rose water"],
instructions:[
"Boil sugar, water, and cardamom 8 minutes to make warm syrup. Add rose water.",
"Mix milk powder, maida, soda, and ghee. Add milk to make a soft dough. Rest 5 minutes.",
"Roll smooth crack-free balls.",
"Fry on low-medium heat, turning often, until deep golden.",
"Drain and put the balls straight into warm syrup.",
"Soak at least 30 minutes.",
"Serve warm or chilled with extra syrup."
]
},

{
id:28,
name:"Chocolate Brownies",
category:"Dessert",
time:"45 mins",
servings:"9",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
keywords:["brownie","brownies","chocolate","dessert","baking"],
ingredients:["1/2 cup butter","1 cup sugar","2 eggs","1/3 cup cocoa","1/2 cup maida","1/4 tsp salt","1 tsp vanilla","1/4 cup chocolate chips"],
instructions:[
"Preheat oven to 175°C and line an 8-inch square tin.",
"Melt butter and mix with sugar, then beat in eggs and vanilla.",
"Fold in cocoa, flour, and salt until just combined.",
"Stir in chocolate chips and spread in the tin.",
"Bake 22–25 minutes until the centre is set but fudgy.",
"Cool completely in the tin.",
"Cut into squares and serve."
]
},

{
id:29,
name:"Masala Chai",
category:"Drink",
time:"12 mins",
servings:"2",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=800",
keywords:["chai","tea","masala chai","indian tea","drink"],
ingredients:["1.5 cups water","1 cup milk","2 tsp tea leaves","2 tsp sugar","2 cardamoms","1/2 inch ginger","2 cloves","Cinnamon stick"],
instructions:[
"Boil water with crushed ginger, cardamom, cloves, and cinnamon.",
"Add tea leaves and boil 2 minutes.",
"Pour in milk and sugar.",
"Simmer 3–4 minutes until the chai rises and turns milky brown.",
"Turn off the heat.",
"Strain into cups.",
"Serve hot."
]
},

{
id:30,
name:"Strawberry Smoothie",
category:"Drink",
time:"8 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800",
keywords:["smoothie","strawberry","drink","milkshake"],
ingredients:["1.5 cups strawberries","1 banana","1 cup milk or yogurt","1 tbsp honey","4 ice cubes"],
instructions:[
"Wash and hull strawberries. Peel and chop the banana.",
"Add fruit, milk or yogurt, honey, and ice to a blender.",
"Blend until completely smooth.",
"Add a splash of milk if it is too thick.",
"Taste and add more honey if needed.",
"Pour into glasses.",
"Garnish with strawberry slices and serve."
]
},

{
id:31,
name:"Idli Sambar",
category:"Indian",
time:"30 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=800",
keywords:["idli","sambar","south indian","breakfast","idly"],
ingredients:["2 cups idli batter","1 cup toor dal","1 cup mixed vegetables","2 tbsp sambar powder","1 tsp mustard seeds","Curry leaves","Tamarind","Salt","Oil"],
instructions:[
"Grease idli moulds, pour batter, and steam 12–15 minutes until a toothpick comes out clean.",
"Pressure cook dal and vegetables with turmeric until soft.",
"Add tamarind water, sambar powder, and salt. Simmer 8 minutes.",
"Heat oil, splutter mustard seeds and curry leaves, and pour over sambar.",
"Unmould the idlis.",
"Serve idlis with hot sambar.",
"Add coconut chutney on the side."
]
},

{
id:32,
name:"Poha",
category:"Indian",
time:"20 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800",
keywords:["poha","powa","breakfast","flattened rice","kanda poha"],
ingredients:["2 cups thick poha","1 onion","1 potato","1 tsp mustard seeds","8 curry leaves","2 green chillies","1/2 tsp turmeric","Lemon","Peanuts","Salt"],
instructions:[
"Rinse poha, drain, and rest 5 minutes so it softens but does not turn mushy.",
"Heat oil, splutter mustard seeds, curry leaves, and peanuts.",
"Add onion, chilli, and potato. Cook until potato is soft.",
"Add turmeric and salt, then mix in the poha.",
"Cover and steam 2 minutes.",
"Squeeze lemon and mix.",
"Garnish with coriander and sev. Serve hot."
]
},

{
id:33,
name:"Samosa",
category:"Indian",
time:"50 mins",
servings:"6",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800",
keywords:["samosa","snack","potato","indian snack"],
ingredients:["2 cups maida","3 boiled potatoes","1/2 cup peas","1 tsp cumin","1 tsp garam masala","1 tsp chilli powder","Oil for frying","Salt","Ajwain"],
instructions:[
"Mix maida, ajwain, salt, and 3 tbsp oil. Add water to make a stiff dough. Rest 20 minutes.",
"Mash potatoes with peas, cumin, garam masala, chilli, and salt for the filling.",
"Roll dough into ovals, cut in half, and form cones.",
"Fill each cone, seal the edge with water, and pinch closed.",
"Heat oil on medium and fry until golden and crisp.",
"Drain on paper towels.",
"Serve hot with mint and tamarind chutney."
]
},

{
id:34,
name:"Pav Bhaji",
category:"Indian",
time:"40 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=800",
keywords:["pav bhaji","bhaji","mumbai","pav","street food"],
ingredients:["4 potatoes","1 cup mixed vegetables","2 onions","2 tomatoes","2 tbsp pav bhaji masala","2 tbsp butter","Pav buns","Lemon","Salt"],
instructions:[
"Boil potatoes and mixed vegetables until very soft, then mash.",
"Heat butter, saute onion, then cook tomatoes with pav bhaji masala, chilli, and salt.",
"Add mashed vegetables and a little water. Mash and cook 10 minutes.",
"Finish with more butter and lemon juice.",
"Slit pav, butter, and toast on a tawa.",
"Serve bhaji topped with onion and lemon.",
"Eat with the toasted pav."
]
},

{
id:35,
name:"Aloo Paratha",
category:"Indian",
time:"35 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
keywords:["paratha","aloo paratha","roti","breakfast","indian bread"],
ingredients:["2 cups wheat flour","3 boiled potatoes","1 tsp chilli powder","1 tsp cumin","Coriander","Green chilli","Ghee or oil","Salt"],
instructions:[
"Knead wheat flour with water and a pinch of salt into a soft dough. Rest 15 minutes.",
"Mash potatoes with chilli powder, cumin, coriander, green chilli, and salt.",
"Roll a dough ball, stuff with potato mix, and seal.",
"Roll gently into a round paratha.",
"Cook on a hot tawa until brown spots appear on both sides.",
"Apply ghee and cook 30 more seconds per side.",
"Serve hot with curd, pickle, or butter."
]
},

{
id:36,
name:"Chicken Curry",
category:"Indian",
time:"45 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
keywords:["chicken curry","curry","murgh","gravy"],
ingredients:["500 g chicken","2 onions","2 tomatoes","1 tbsp ginger-garlic paste","1 tsp turmeric","1 tsp chilli powder","1 tsp garam masala","2 tbsp oil","Coriander","Salt"],
instructions:[
"Heat oil and fry onions until deep golden.",
"Add ginger-garlic paste, then tomatoes and all dry spices. Cook until oil separates.",
"Add chicken pieces and salt. Mix well.",
"Cook 5 minutes on high so the masala coats the chicken.",
"Add 1 cup water, cover, and simmer 20 minutes until chicken is tender.",
"Add garam masala and chopped coriander.",
"Serve with rice or roti."
]
},

{
id:37,
name:"Rajma Masala",
category:"Indian",
time:"50 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800",
keywords:["rajma","kidney beans","rajma chawal","punjabi"],
ingredients:["1.5 cups kidney beans, soaked overnight","2 onions","2 tomatoes","1 tbsp ginger-garlic paste","1 tsp chilli powder","1 tsp garam masala","2 tbsp oil","Salt"],
instructions:[
"Pressure cook soaked rajma with salt until very soft.",
"Brown onions, add ginger-garlic paste, then tomato puree and spices.",
"Cook the masala until oil separates.",
"Add boiled rajma with some cooking liquid.",
"Mash a few beans to thicken.",
"Simmer 15 minutes.",
"Serve hot with steamed rice as rajma chawal."
]
},

{
id:38,
name:"Tandoori Chicken",
category:"Indian",
time:"50 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800",
keywords:["tandoori","tandoori chicken","grilled chicken","starter"],
ingredients:["4 chicken legs","1/2 cup thick curd","1 tbsp ginger-garlic paste","1 tbsp tandoori masala","1 tsp chilli powder","1 tbsp lemon juice","1 tbsp oil","Salt"],
instructions:[
"Make cuts on the chicken so the marinade goes in.",
"Mix curd, ginger-garlic paste, tandoori masala, chilli, lemon, oil, and salt.",
"Coat chicken well and marinate at least 30 minutes.",
"Preheat oven or grill to 220°C.",
"Bake or grill 20 minutes, turn, and cook 10–15 more minutes until charred at edges.",
"Brush with a little butter or oil.",
"Serve with onion rings, lemon, and mint chutney."
]
},

{
id:39,
name:"Veg Biryani",
category:"Indian",
time:"55 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=800",
keywords:["veg biryani","biryani","vegetable biryani","rice"],
ingredients:["2 cups basmati rice","2 cups mixed vegetables","1 cup curd","2 onions","2 tbsp biryani masala","Mint and coriander","Saffron milk","Ghee","Salt"],
instructions:[
"Soak rice 30 minutes. Fry onions until golden and keep aside.",
"Cook vegetables with curd, biryani masala, and salt until almost done.",
"Boil rice until 70% cooked and drain.",
"Layer vegetables and rice with fried onions, mint, and saffron milk.",
"Cover and cook on dum 15 minutes.",
"Rest 5 minutes and fluff.",
"Serve with raita."
]
},

{
id:40,
name:"Veg Momos",
category:"Chinese",
time:"40 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800",
keywords:["momo","momos","dumpling","dimsum","tibetan"],
ingredients:["2 cups maida","1 cup cabbage","1/2 cup carrot","1 onion","1 tbsp soy sauce","1 tsp ginger-garlic","Salt and pepper","Oil"],
instructions:[
"Knead maida with water into a firm dough. Rest 20 minutes.",
"Mix finely chopped vegetables with soy sauce, ginger-garlic, salt, and pepper.",
"Roll small dough circles and place filling in the centre.",
"Pleat and seal into momo shapes.",
"Steam 12–15 minutes until the wrapper looks shiny and cooked.",
"Make a quick dipping sauce with chilli, soy, and vinegar.",
"Serve hot momos with the sauce."
]
},

{
id:41,
name:"Hot and Sour Soup",
category:"Chinese",
time:"25 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800",
keywords:["soup","hot and sour","chinese soup"],
ingredients:["4 cups vegetable stock","1/2 cup mixed vegetables","1 tbsp soy sauce","1 tbsp vinegar","1 tsp chilli sauce","2 tbsp cornflour","Pepper","Salt","Spring onion"],
instructions:[
"Bring stock to a boil and add finely chopped vegetables.",
"Cook 4–5 minutes until vegetables are just tender.",
"Add soy sauce, chilli sauce, vinegar, salt, and pepper.",
"Stir in cornflour mixed with water to thicken.",
"Simmer 2 minutes until the soup looks glossy.",
"Taste and add more vinegar or chilli if needed.",
"Serve hot garnished with spring onion."
]
},

{
id:42,
name:"Chilli Paneer",
category:"Chinese",
time:"35 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=800",
keywords:["chilli paneer","paneer","indo chinese"],
ingredients:["250 g paneer","3 tbsp cornflour","1 capsicum","1 onion","3 tbsp soy sauce","1 tbsp chilli sauce","1 tbsp ketchup","Garlic","Oil"],
instructions:[
"Coat paneer cubes with cornflour, salt, and pepper. Fry until light golden.",
"Stir-fry garlic, onion, and capsicum on high heat.",
"Add soy sauce, chilli sauce, ketchup, and a little water.",
"Thicken with 1 tsp cornflour mixed in water.",
"Toss fried paneer in the sauce.",
"Cook 1 minute so paneer is coated.",
"Garnish with spring onion and serve."
]
},

{
id:43,
name:"Pancakes",
category:"Dessert",
time:"20 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800",
keywords:["pancake","pancakes","breakfast","dessert"],
ingredients:["1 cup maida","1 tbsp sugar","1 tsp baking powder","1 egg","3/4 cup milk","2 tbsp butter","Pinch of salt","Honey or maple syrup"],
instructions:[
"Mix flour, sugar, baking powder, and salt.",
"Whisk egg, milk, and melted butter, then combine with dry ingredients. Do not overmix.",
"Heat a pan and grease lightly.",
"Pour a ladle of batter and cook until bubbles appear on top.",
"Flip and cook the other side until golden.",
"Repeat with remaining batter.",
"Stack and serve with honey, syrup, or fruit."
]
},

{
id:44,
name:"Masala Omelette",
category:"Fast Food",
time:"10 mins",
servings:"1",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800",
keywords:["omelette","omelet","egg","breakfast","anda"],
ingredients:["2 eggs","1 onion, chopped","1 tomato, chopped","1 green chilli","Coriander","1/4 tsp chilli powder","Salt","1 tbsp oil"],
instructions:[
"Beat eggs with salt and chilli powder until frothy.",
"Mix in onion, tomato, chilli, and coriander.",
"Heat oil in a pan on medium heat.",
"Pour the egg mix and spread evenly.",
"Cook until the base is set, then flip.",
"Cook 1 more minute.",
"Serve hot with toast or pav."
]
},

{
id:45,
name:"Grilled Sandwich",
category:"Fast Food",
time:"15 mins",
servings:"2",
rating:"⭐ 4.4",
image:"https://images.unsplash.com/photo-1528736235302-52922df5c122?w=800",
keywords:["grilled sandwich","sandwich","cheese sandwich","toast"],
ingredients:["4 bread slices","2 cheese slices","1 potato, boiled and mashed","1 onion","1 tomato","Butter","Chaat masala","Salt"],
instructions:[
"Butter the outer sides of the bread.",
"Spread mashed potato mixed with onion, salt, and chaat masala on one slice.",
"Add tomato and cheese. Cover with the second slice.",
"Heat a grill pan or sandwich maker.",
"Cook until both sides are golden and cheese melts.",
"Cut into triangles.",
"Serve with ketchup or green chutney."
]
},

{
id:46,
name:"Maggi Noodles",
category:"Fast Food",
time:"10 mins",
servings:"1",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800",
keywords:["maggi","instant noodles","noodles","snack"],
ingredients:["1 pack Maggi noodles","1.5 cups water","Maggi tastemaker","1/4 cup vegetables optional","1/4 tsp chilli powder optional"],
instructions:[
"Boil 1.5 cups water in a pan.",
"Add the noodle cake and break it lightly.",
"Add tastemaker and optional vegetables.",
"Cook 2 minutes, stirring so the masala coats the noodles.",
"Cook 1 more minute until the water is mostly absorbed.",
"Turn off heat when noodles are soft but not mushy.",
"Serve hot in a bowl."
]
},

{
id:47,
name:"Chocolate Chip Cookies",
category:"Dessert",
time:"30 mins",
servings:"12",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=800",
keywords:["cookies","biscuit","chocolate chip","dessert"],
ingredients:["1.5 cups maida","1/2 cup butter","1/2 cup sugar","1 egg","1 tsp vanilla","1/2 tsp baking soda","1/2 cup chocolate chips","Pinch of salt"],
instructions:[
"Preheat oven to 180°C and line a baking tray.",
"Beat butter and sugar until creamy, then mix in egg and vanilla.",
"Add flour, baking soda, and salt. Fold in chocolate chips.",
"Scoop small balls onto the tray, leaving space between them.",
"Bake 10–12 minutes until edges are golden.",
"Cool on the tray 5 minutes, then move to a rack.",
"Serve when crisp on the edges and chewy inside."
]
},

{
id:48,
name:"Hot Chocolate",
category:"Drink",
time:"10 mins",
servings:"2",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=800",
keywords:["hot chocolate","cocoa","hot cocoa","drink"],
ingredients:["2 cups milk","2 tbsp cocoa powder","2 tbsp sugar","2 tbsp chocolate chips","Whipped cream optional"],
instructions:[
"Warm milk in a saucepan on low heat. Do not boil hard.",
"Mix cocoa and sugar with 2 tbsp warm milk into a smooth paste.",
"Stir the paste into the remaining milk.",
"Add chocolate chips and stir until melted.",
"Heat 1 more minute until steaming and slightly thick.",
"Pour into mugs.",
"Top with whipped cream and serve hot."
]
},

{
id:49,
name:"Banana Shake",
category:"Drink",
time:"8 mins",
servings:"2",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=800",
keywords:["banana","shake","milkshake","banana smoothie"],
ingredients:["2 ripe bananas","1.5 cups chilled milk","2 tbsp sugar or honey","4 ice cubes","Pinch of cardamom"],
instructions:[
"Peel bananas and break into pieces.",
"Add banana, milk, sugar, ice, and cardamom to a blender.",
"Blend until smooth and frothy.",
"Taste and add more sugar if needed.",
"Pour into glasses.",
"Sprinkle a little cardamom or nuts.",
"Serve immediately."
]
},

{
id:50,
name:"Sweet Lassi",
category:"Drink",
time:"8 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800",
keywords:["lassi","sweet lassi","yogurt drink","chaas","buttermilk"],
ingredients:["2 cups thick curd","1/2 cup chilled water or milk","4 tbsp sugar","1/4 tsp cardamom","Ice cubes","Saffron optional"],
instructions:[
"Add curd, sugar, and cardamom to a blender.",
"Pour in chilled water or milk.",
"Blend 20 seconds until frothy.",
"Add ice and blend once more.",
"Taste and adjust sugar.",
"Pour into tall glasses.",
"Garnish with saffron or pistachios and serve cold."
]
},

{
id:51,
name:"Dhokla",
category:"Indian",
time:"35 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1596797038530-2c107229654b?w=800",
keywords:["dhokla","khaman","gujarati","snack"],
ingredients:["1 cup gram flour (besan)","1 tsp eno","1 tsp sugar","1 tsp lemon juice","1 tsp mustard seeds","Green chilli","Curry leaves","Salt"],
instructions:[
"Mix besan, sugar, salt, lemon, and water into a smooth batter.",
"Stir in eno just before steaming so the batter turns frothy.",
"Pour into a greased tray and steam 15 minutes until a toothpick comes out clean.",
"Cool slightly and cut into squares.",
"Heat oil, splutter mustard seeds, chilli, and curry leaves.",
"Pour the tadka over dhokla. Add a little water and sugar if you want it moist.",
"Garnish with coriander and serve with green chutney."
]
},

{
id:52,
name:"Tomato Soup",
category:"Italian",
time:"25 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800",
keywords:["soup","tomato soup","starter"],
ingredients:["5 ripe tomatoes","1 onion","3 garlic cloves","1 tbsp butter","1 tsp sugar","Pepper","Salt","Cream to serve"],
instructions:[
"Saute onion and garlic in butter until soft.",
"Add chopped tomatoes, salt, and 1 cup water. Cook 10 minutes.",
"Cool slightly and blend until smooth. Strain if you want it silky.",
"Return to the pan, add sugar and pepper, and simmer 5 minutes.",
"Adjust thickness with a little water.",
"Pour into bowls.",
"Swirl cream on top and serve with bread."
]
},

{
id:53,
name:"Nachos",
category:"Fast Food",
time:"20 mins",
servings:"3",
rating:"⭐ 4.4",
image:"https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?w=800",
keywords:["nachos","chips","cheese nachos","mexican"],
ingredients:["2 cups tortilla chips","1 cup grated cheese","1/2 cup salsa or tomato salsa","Jalapenos","Onion","Coriander","Sour cream optional"],
instructions:[
"Preheat oven to 180°C.",
"Spread tortilla chips on a baking tray.",
"Sprinkle cheese, onion, and jalapenos over the chips.",
"Bake 8–10 minutes until cheese melts.",
"Spoon salsa over the hot nachos.",
"Add sour cream and coriander.",
"Serve immediately while the chips are crisp."
]
},

{
id:54,
name:"Jalebi",
category:"Dessert",
time:"40 mins",
servings:"6",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1617692855027-33b14f061079?w=800",
keywords:["jalebi","sweet","indian dessert"],
ingredients:["1 cup maida","2 tbsp cornflour","1/2 tsp baking soda","Yogurt","Oil for frying","1.5 cups sugar","1 cup water","Saffron and cardamom"],
instructions:[
"Mix maida, cornflour, soda, and yogurt into a thick flowing batter. Rest 15 minutes.",
"Boil sugar and water with saffron and cardamom to a one-string syrup. Keep warm.",
"Pour batter into a squeeze bottle or cloth cone.",
"Pipe spirals into medium-hot oil and fry until crisp and golden.",
"Drain and dip immediately in warm syrup for 30 seconds.",
"Lift out so they stay crisp.",
"Serve warm."
]
},

{
id:55,
name:"Orange Juice",
category:"Drink",
time:"8 mins",
servings:"2",
rating:"⭐ 4.4",
image:"https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=800",
keywords:["orange","juice","fresh juice","drink"],
ingredients:["6 oranges","1 tsp sugar optional","Ice cubes","Mint optional"],
instructions:[
"Wash oranges and cut them in half.",
"Squeeze the juice using a juicer or by hand. Remove seeds.",
"Stir in a little sugar only if the oranges are sour.",
"Add ice cubes to glasses.",
"Pour the fresh juice over ice.",
"Garnish with mint if you like.",
"Serve immediately for the best flavour."
]
},

{
id:56,
name:"Vada Pav",
category:"Fast Food",
time:"35 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800",
keywords:["vada pav","mumbai","street food","potato","pav"],
ingredients:["4 pav buns","3 boiled potatoes","1 cup gram flour","1 tsp mustard seeds","8 curry leaves","Green chutney","Dry garlic chutney","Oil for frying","Salt"],
instructions:[
"Mash potatoes with mustard tadka, curry leaves, chilli, turmeric, and salt.",
"Shape into round vadas.",
"Make a thick gram flour batter with water, pinch of soda, and salt.",
"Dip each vada and deep-fry until golden.",
"Slit pav and spread green chutney and dry garlic chutney.",
"Place the hot vada inside.",
"Serve immediately with fried green chilli."
]
},

{
id:57,
name:"Upma",
category:"Indian",
time:"20 mins",
servings:"2",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1505253758473-96b7015fcd40?w=800",
keywords:["upma","rava","sooji","breakfast","south indian"],
ingredients:["1 cup rava (sooji)","2.5 cups water","1 onion","1 tsp mustard seeds","1 tsp urad dal","Curry leaves","2 green chillies","2 tbsp oil","Salt"],
instructions:[
"Dry roast rava on low heat until it smells nutty. Keep aside.",
"Heat oil, splutter mustard seeds, urad dal, curry leaves, and chilli.",
"Add onion and cook until soft.",
"Pour 2.5 cups water, add salt, and bring to a boil.",
"Lower the heat and slowly add roasted rava while stirring.",
"Cover and cook 3 minutes until fluffy.",
"Fluff with a fork and serve hot with coconut chutney."
]
},

{
id:58,
name:"Medu Vada",
category:"Indian",
time:"40 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800",
keywords:["medu vada","vada","south indian","urad dal","breakfast"],
ingredients:["1 cup urad dal, soaked 4 hours","1 onion, chopped","2 green chillies","Curry leaves","1 tsp pepper","Oil for frying","Salt","Coconut chutney"],
instructions:[
"Drain soaked urad dal and grind to a thick fluffy batter with very little water.",
"Mix in onion, chilli, curry leaves, pepper, and salt.",
"Wet your hands, shape a ball, and make a hole in the centre.",
"Heat oil on medium.",
"Slide in vadas and fry until golden and crisp.",
"Drain on paper towels.",
"Serve hot with coconut chutney and sambar."
]
},

{
id:59,
name:"Bhindi Masala",
category:"Indian",
time:"30 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800",
keywords:["bhindi","okra","lady finger","sabzi"],
ingredients:["400 g bhindi (okra)","1 onion","1 tomato","1/2 tsp turmeric","1 tsp chilli powder","1 tsp coriander powder","2 tbsp oil","Salt"],
instructions:[
"Wash bhindi, dry completely, and cut into pieces.",
"Heat oil and saute bhindi on medium heat until it is no longer sticky.",
"Add sliced onion and cook until soft.",
"Add tomato and all spices with salt.",
"Cook 5–7 minutes until tomatoes melt into a masala.",
"Do not cover too long or bhindi turns slimy.",
"Serve hot with roti."
]
},

{
id:60,
name:"Malai Kofta",
category:"Indian",
time:"50 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
keywords:["malai kofta","kofta","paneer","curry","veg"],
ingredients:["200 g paneer","2 boiled potatoes","10 cashews","2 tomatoes","2 tbsp cream","2 tbsp maida","Garam masala","Oil for frying","Salt"],
instructions:[
"Mash paneer and potato with maida, salt, and chopped cashews. Shape into koftas.",
"Fry koftas on medium heat until golden. Keep aside.",
"Blend onion, tomato, and cashews into a puree and cook in butter until thick.",
"Add chilli powder, garam masala, salt, and a little water.",
"Simmer 5 minutes, then stir in cream.",
"Add koftas just before serving so they stay whole.",
"Serve with naan or jeera rice."
]
},

{
id:61,
name:"Egg Curry",
category:"Indian",
time:"30 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800",
keywords:["egg curry","anda","boiled eggs","curry"],
ingredients:["6 boiled eggs","2 onions","2 tomatoes","1 tbsp ginger-garlic paste","1 tsp chilli powder","1/2 tsp turmeric","1 tsp garam masala","2 tbsp oil","Salt"],
instructions:[
"Peel boiled eggs and make light slits so the masala goes in.",
"Fry onions until golden, add ginger-garlic paste, then tomatoes and spices.",
"Cook until oil separates.",
"Add 1 cup water and salt. Simmer 5 minutes.",
"Slide in the eggs and cook 6–8 minutes.",
"Sprinkle garam masala and coriander.",
"Serve with rice or roti."
]
},

{
id:62,
name:"Fish Fry",
category:"Indian",
time:"30 mins",
servings:"3",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800",
keywords:["fish fry","fish","seafood","starter"],
ingredients:["500 g fish slices","1 tbsp chilli powder","1/2 tsp turmeric","1 tbsp ginger-garlic paste","1 tbsp lemon juice","2 tbsp rice flour","Oil for frying","Salt"],
instructions:[
"Pat the fish dry.",
"Mix chilli, turmeric, ginger-garlic paste, lemon, salt, and rice flour into a thick marinade.",
"Coat fish well and rest 15 minutes.",
"Heat oil in a pan on medium.",
"Fry fish 3–4 minutes per side until crisp and cooked through.",
"Drain extra oil.",
"Serve hot with onion and lemon wedges."
]
},

{
id:63,
name:"Jeera Rice",
category:"Indian",
time:"25 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1516684669134-de6f7c473a2a?w=800",
keywords:["jeera rice","cumin rice","rice","side dish"],
ingredients:["1.5 cups basmati rice","1 tbsp cumin seeds","2 tbsp ghee","2 cups water","Bay leaf","Salt","Coriander"],
instructions:[
"Wash and soak rice 20 minutes, then drain.",
"Heat ghee, add cumin and bay leaf, and fry until cumin crackles.",
"Add rice and saute 1 minute so grains are coated.",
"Pour water and salt. Bring to a boil.",
"Cover and cook on low 12 minutes.",
"Rest 5 minutes, then fluff with a fork.",
"Garnish with coriander and serve with dal or curry."
]
},

{
id:64,
name:"Butter Naan",
category:"Indian",
time:"40 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800",
keywords:["naan","butter naan","indian bread","roti"],
ingredients:["2 cups maida","1/2 cup curd","1 tsp sugar","1/2 tsp baking soda","2 tbsp butter","Warm milk as needed","Salt","Kalonji optional"],
instructions:[
"Mix maida, curd, sugar, soda, salt, and milk into a soft dough. Rest 30 minutes.",
"Divide into balls and roll into oval naans. Sprinkle kalonji if using.",
"Heat a tawa on high.",
"Place naan, cook until bubbles appear, then flip onto the flame or cook the other side until brown spots form.",
"Brush generously with butter.",
"Repeat for remaining dough.",
"Serve hot with butter chicken or dal."
]
},

{
id:65,
name:"Rasmalai",
category:"Dessert",
time:"1 hr",
servings:"6",
rating:"⭐ 4.9",
image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
keywords:["rasmalai","ras malai","sweet","bengali dessert","paneer"],
ingredients:["1 litre milk for chenna","1 litre milk for rabri","1 cup sugar","Saffron","Cardamom","Pistachios","Lemon juice"],
instructions:[
"Boil 1 litre milk, add lemon juice, and curdle. Drain in a cloth and rinse. Knead into chenna.",
"Shape small discs.",
"Boil sugar and water, cook discs 10 minutes until they puff. Cool.",
"Boil the second litre of milk until it thickens to rabri. Add sugar, saffron, and cardamom.",
"Squeeze extra syrup from the discs and add them to the rabri.",
"Chill at least 2 hours.",
"Garnish with pistachios and serve cold."
]
},

{
id:66,
name:"Rice Kheer",
category:"Dessert",
time:"45 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800",
keywords:["kheer","payasam","rice pudding","sweet"],
ingredients:["1/4 cup basmati rice","1 litre milk","1/2 cup sugar","8 almonds","4 cardamoms","Saffron","Raisins"],
instructions:[
"Wash rice and soak 20 minutes.",
"Boil milk, add rice, and cook on low, stirring often, until rice is soft and milk thickens.",
"Add sugar and crushed cardamom.",
"Cook 8 more minutes.",
"Add saffron, almonds, and raisins.",
"Cool slightly.",
"Serve warm or chilled."
]
},

{
id:67,
name:"Rasgulla",
category:"Dessert",
time:"50 mins",
servings:"6",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800",
keywords:["rasgulla","rosogolla","bengali sweet","chenna"],
ingredients:["1 litre full-fat milk","2 tbsp lemon juice","1.5 cups sugar","4 cups water","2 cardamoms"],
instructions:[
"Boil milk, add lemon juice to curdle, drain, and rinse the chenna in cold water.",
"Knead 8 minutes until smooth. Roll into crack-free balls.",
"Boil sugar and water with cardamom in a wide pot.",
"Slide in the balls, cover, and cook 12–15 minutes until they double.",
"Turn off heat and cool in the syrup.",
"Chill before serving.",
"Serve the spongy rasgullas with plenty of syrup."
]
},

{
id:68,
name:"Schezwan Fried Rice",
category:"Chinese",
time:"25 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800",
keywords:["schezwan","szechuan","fried rice","spicy rice"],
ingredients:["3 cups cooked rice","2 tbsp schezwan sauce","1/2 cup mixed vegetables","3 garlic cloves","1 tbsp soy sauce","2 tbsp oil","Spring onion","Salt"],
instructions:[
"Use cooled leftover rice.",
"Heat oil and fry garlic, then add vegetables. Stir-fry 2 minutes.",
"Add schezwan sauce and soy sauce.",
"Add rice and toss on high heat 3–4 minutes.",
"Taste and add salt if needed.",
"Garnish with spring onion.",
"Serve hot with manchurian."
]
},

{
id:69,
name:"Sweet Corn Soup",
category:"Chinese",
time:"20 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
keywords:["sweet corn soup","soup","corn","starter"],
ingredients:["1.5 cups sweet corn","3 cups water or stock","2 tbsp cornflour","1 tsp pepper","Salt","Spring onion"],
instructions:[
"Crush half the corn and keep the rest whole.",
"Boil stock with crushed corn 5 minutes.",
"Add whole corn, salt, and pepper.",
"Mix cornflour with water and stir it in.",
"Simmer until the soup turns slightly thick and glossy.",
"Taste and adjust seasoning.",
"Serve hot with spring onion on top."
]
},

{
id:70,
name:"Honey Chilli Potato",
category:"Chinese",
time:"35 mins",
servings:"3",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1518013431117-eb1465fa5752?w=800",
keywords:["honey chilli potato","potato","indo chinese","starter"],
ingredients:["3 potatoes","3 tbsp cornflour","2 tbsp honey","1 tbsp chilli sauce","1 tbsp soy sauce","1 capsicum","Garlic","Oil for frying"],
instructions:[
"Cut potatoes into thick fries, coat with cornflour and salt, and deep-fry until crisp.",
"Stir-fry garlic and capsicum on high heat.",
"Add soy sauce, chilli sauce, and honey.",
"Toss until the sauce turns sticky.",
"Add fried potatoes and mix quickly.",
"Cook 1 minute so they stay crisp.",
"Serve immediately as a starter."
]
},

{
id:71,
name:"Mushroom Risotto",
category:"Italian",
time:"40 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800",
keywords:["risotto","mushroom","italian rice","arborio"],
ingredients:["1 cup arborio or short-grain rice","200 g mushrooms","1 onion","3 cups vegetable stock","2 tbsp butter","1/4 cup cheese","Pepper","Salt"],
instructions:[
"Saute onion in butter, then add sliced mushrooms until they brown.",
"Add rice and stir 1 minute.",
"Pour a ladle of warm stock and stir until absorbed.",
"Keep adding stock ladle by ladle, stirring, for about 18 minutes.",
"When rice is creamy and just tender, add cheese, salt, and pepper.",
"Rest 2 minutes off the heat.",
"Serve immediately."
]
},

{
id:72,
name:"Tiramisu",
category:"Dessert",
time:"4 hrs",
servings:"6",
rating:"⭐ 4.9",
image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800",
keywords:["tiramisu","italian dessert","coffee dessert","mascarpone"],
ingredients:["200 g cream cheese or mascarpone","1 cup whipped cream","1/3 cup sugar","20 ladyfinger biscuits","1 cup strong coffee","Cocoa powder","Vanilla"],
instructions:[
"Beat cream cheese, sugar, and vanilla until smooth. Fold in whipped cream.",
"Dip ladyfingers quickly in cooled coffee. Do not soak them long.",
"Layer biscuits in a dish, then spread half the cream.",
"Repeat with another biscuit layer and remaining cream.",
"Dust generously with cocoa powder.",
"Chill at least 4 hours.",
"Slice and serve cold."
]
},

{
id:73,
name:"Bruschetta",
category:"Italian",
time:"15 mins",
servings:"4",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=800",
keywords:["bruschetta","garlic bread","tomato","italian starter"],
ingredients:["1 baguette","3 tomatoes, chopped","2 garlic cloves","Basil","2 tbsp olive oil","Salt","Pepper"],
instructions:[
"Slice baguette and toast until crisp.",
"Rub each slice with a cut garlic clove.",
"Mix chopped tomato, remaining garlic, basil, olive oil, salt, and pepper.",
"Spoon the tomato mix onto the toast just before serving.",
"Drizzle a little extra olive oil.",
"Taste and add more salt if needed.",
"Serve immediately so the bread stays crisp."
]
},

{
id:74,
name:"Hot Dog",
category:"Fast Food",
time:"15 mins",
servings:"2",
rating:"⭐ 4.3",
image:"https://images.unsplash.com/photo-1619740455993-9e612b1af08a?w=800",
keywords:["hot dog","sausage","fast food","bun"],
ingredients:["2 hot dog buns","2 sausages","Ketchup","Mustard","Onion","Pickles optional"],
instructions:[
"Boil or pan-fry sausages until cooked and browned.",
"Warm the buns slightly.",
"Place a sausage in each bun.",
"Add ketchup and mustard.",
"Top with chopped onion and pickles.",
"Press the bun gently.",
"Serve hot."
]
},

{
id:75,
name:"Chicken Nuggets",
category:"Fast Food",
time:"30 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1562967914-608f82629710?w=800",
keywords:["nuggets","chicken nuggets","fast food","starter"],
ingredients:["300 g minced chicken","1/2 cup bread crumbs","1 egg","2 tbsp maida","1 tsp chilli flakes","Oil for frying","Salt","Pepper"],
instructions:[
"Mix minced chicken with egg, half the crumbs, chilli flakes, salt, and pepper.",
"Shape into small nuggets.",
"Coat with maida, then remaining crumbs.",
"Heat oil on medium.",
"Fry until golden and cooked inside, about 4 minutes.",
"Drain on paper towels.",
"Serve with ketchup or mayo."
]
},

{
id:76,
name:"Caesar Salad",
category:"Italian",
time:"15 mins",
servings:"2",
rating:"⭐ 4.4",
image:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
keywords:["salad","caesar salad","lettuce","healthy"],
ingredients:["1 lettuce head","1/2 cup croutons","1/4 cup parmesan","3 tbsp mayonnaise","1 tsp mustard","1 tsp lemon juice","Pepper","Salt"],
instructions:[
"Wash and dry lettuce. Tear into pieces.",
"Mix mayonnaise, mustard, lemon, salt, and pepper for the dressing.",
"Toss lettuce with the dressing.",
"Add croutons.",
"Sprinkle parmesan.",
"Toss once more gently.",
"Serve immediately."
]
},

{
id:77,
name:"Fruit Custard",
category:"Dessert",
time:"25 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800",
keywords:["fruit custard","custard","fruit salad","dessert"],
ingredients:["2 cups milk","3 tbsp custard powder","4 tbsp sugar","2 cups mixed fruits","Vanilla optional"],
instructions:[
"Mix custard powder with 4 tbsp cold milk.",
"Boil remaining milk with sugar.",
"Stir in the custard mix and cook until thick. Cool completely.",
"Chop apple, banana, grapes, and pomegranate.",
"Mix fruits into the cold custard.",
"Chill 30 minutes.",
"Serve cold."
]
},

{
id:78,
name:"Cheesecake",
category:"Dessert",
time:"5 hrs",
servings:"8",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800",
keywords:["cheesecake","cheese cake","dessert","baking"],
ingredients:["200 g crushed biscuits","80 g melted butter","400 g cream cheese","1/2 cup sugar","1 cup cream","1 tsp vanilla","1 tbsp lemon juice"],
instructions:[
"Mix crushed biscuits and butter. Press into a tin to make the base. Chill 20 minutes.",
"Beat cream cheese, sugar, vanilla, and lemon until smooth.",
"Fold in whipped cream.",
"Spread over the biscuit base.",
"Chill at least 4 hours until set.",
"Add berry topping if you like.",
"Slice and serve cold."
]
},

{
id:79,
name:"Chocolate Pudding",
category:"Dessert",
time:"20 mins",
servings:"4",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1541783245831-57d6fb0926d3?w=800",
keywords:["pudding","chocolate pudding","dessert"],
ingredients:["2 cups milk","3 tbsp cocoa","4 tbsp sugar","3 tbsp cornflour","1 tsp vanilla","Pinch of salt"],
instructions:[
"Mix cocoa, sugar, cornflour, and salt with a little cold milk.",
"Heat remaining milk until hot.",
"Whisk in the cocoa mix.",
"Cook on low, stirring, until thick and glossy.",
"Add vanilla and pour into cups.",
"Chill until set.",
"Serve cold, with cream if you like."
]
},

{
id:80,
name:"Iced Lemon Tea",
category:"Drink",
time:"15 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800",
keywords:["iced tea","lemon tea","tea","drink"],
ingredients:["3 tsp tea leaves","3 cups water","3 tbsp sugar","2 lemons","Ice cubes","Mint"],
instructions:[
"Boil water, add tea leaves, and brew 3 minutes. Strain and cool.",
"Stir in sugar while the tea is still warm.",
"Add lemon juice.",
"Fill glasses with ice.",
"Pour the tea over ice.",
"Garnish with lemon slices and mint.",
"Serve chilled."
]
},

{
id:81,
name:"Fresh Lime Soda",
category:"Drink",
time:"8 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=800",
keywords:["lime soda","nimbu soda","soda","drink"],
ingredients:["2 limes","2 tbsp sugar","Pinch of salt","2 cups soda water","Ice","Mint"],
instructions:[
"Squeeze lime juice into a jug.",
"Add sugar and salt. Stir until dissolved.",
"Fill glasses with ice.",
"Pour the lime mix into each glass.",
"Top with chilled soda water.",
"Stir once gently.",
"Garnish with mint and serve at once."
]
},

{
id:82,
name:"Virgin Mojito",
category:"Drink",
time:"10 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=800",
keywords:["mojito","virgin mojito","mint drink","mocktail"],
ingredients:["1 lemon","12 mint leaves","2 tbsp sugar","2 cups soda water","Ice cubes"],
instructions:[
"Add mint, sugar, and lemon chunks to a glass.",
"Muddle gently to release mint flavour. Do not shred the leaves.",
"Fill the glass with ice.",
"Squeeze remaining lemon juice in.",
"Top with soda water.",
"Stir once.",
"Garnish with mint and serve immediately."
]
},

{
id:83,
name:"Watermelon Juice",
category:"Drink",
time:"8 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1553530666-ba11a7da3888?w=800",
keywords:["watermelon","juice","fruit juice","drink"],
ingredients:["4 cups watermelon cubes","1 tsp lemon juice","1 tsp sugar optional","Ice","Mint"],
instructions:[
"Remove seeds from watermelon cubes.",
"Blend until smooth.",
"Strain if you want it thinner.",
"Add lemon juice and a little sugar only if needed.",
"Pour over ice.",
"Garnish with mint.",
"Serve immediately."
]
},

{
id:84,
name:"Moong Dal Khichdi",
category:"Indian",
time:"30 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800",
keywords:["khichdi","khichri","moong dal","comfort food"],
ingredients:["1/2 cup rice","1/2 cup moong dal","1/2 tsp turmeric","1 tsp cumin","1 tbsp ghee","Ginger","Salt"],
instructions:[
"Wash rice and dal together.",
"Heat ghee, add cumin and ginger.",
"Add rice, dal, turmeric, salt, and 3.5 cups water.",
"Pressure cook 3 whistles or simmer until soft and porridge-like.",
"Adjust water for the thickness you like.",
"Add a spoon of ghee on top.",
"Serve hot with pickle and papad."
]
},

{
id:85,
name:"Kadhi Pakora",
category:"Indian",
time:"45 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800",
keywords:["kadhi","kadhi pakora","punjabi kadhi","curd"],
ingredients:["1 cup sour curd","4 tbsp gram flour","1 onion for pakora","1 tsp turmeric","1 tsp chilli powder","Cumin","Oil","Salt"],
instructions:[
"Whisk curd, 3 tbsp gram flour, turmeric, and 3 cups water until smooth.",
"Make pakora batter with remaining gram flour, onion, salt, and chilli. Fry small pakoras.",
"Cook the kadhi on medium, stirring, until it thickens and the raw smell goes, about 15 minutes.",
"Add salt and chilli powder.",
"Drop in the pakoras and simmer 5 minutes.",
"Give a cumin-chilli tadka in ghee and pour on top.",
"Serve with steamed rice."
]
},

{
id:86,
name:"Baingan Bharta",
category:"Indian",
time:"40 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=800",
keywords:["baingan bharta","eggplant","brinjal","sabzi"],
ingredients:["2 large baingan","1 onion","2 tomatoes","1 tbsp ginger-garlic paste","1 tsp chilli powder","2 tbsp oil","Coriander","Salt"],
instructions:[
"Roast baingan on flame or in oven until the skin chars and the inside is soft. Cool, peel, and mash.",
"Heat oil, saute onion until golden, then add ginger-garlic paste.",
"Add tomatoes, chilli, and salt. Cook until mushy.",
"Mix in mashed baingan.",
"Cook 8–10 minutes, stirring, so it dries a little and picks up flavour.",
"Garnish with coriander.",
"Serve with roti."
]
},

{
id:87,
name:"Matar Paneer",
category:"Indian",
time:"35 mins",
servings:"4",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800",
keywords:["matar paneer","mutter paneer","peas","paneer"],
ingredients:["250 g paneer","1 cup green peas","2 onions","2 tomatoes","1 tbsp ginger-garlic paste","1 tsp garam masala","2 tbsp oil","Salt"],
instructions:[
"Make a puree of onion and tomato.",
"Heat oil, cook the puree with ginger-garlic paste and spices until oil separates.",
"Add peas and 1 cup water. Cook 8 minutes.",
"Add paneer cubes and salt.",
"Simmer 5 minutes.",
"Sprinkle garam masala.",
"Serve with roti or jeera rice."
]
},

{
id:88,
name:"Chicken 65",
category:"Indian",
time:"35 mins",
servings:"3",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=800",
keywords:["chicken 65","starter","fried chicken","andhra"],
ingredients:["400 g boneless chicken","2 tbsp curd","1 tbsp chilli powder","1 tbsp ginger-garlic paste","3 tbsp cornflour","Curry leaves","Oil for frying","Salt"],
instructions:[
"Marinate chicken with curd, chilli, ginger-garlic, salt, and cornflour for 20 minutes.",
"Deep-fry until crisp and cooked.",
"In a pan, heat 1 tbsp oil, fry curry leaves, garlic, and green chilli.",
"Add a spoon of chilli sauce or red chilli paste.",
"Toss fried chicken in this tempering.",
"Cook 1 minute.",
"Serve hot as a starter."
]
},

{
id:89,
name:"Dahi Puri",
category:"Indian",
time:"20 mins",
servings:"3",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=800",
keywords:["dahi puri","chaat","pani puri","street food"],
ingredients:["20 puris","1 cup boiled potato","1 cup beaten curd","Green chutney","Tamarind chutney","Sev","Chaat masala","Salt"],
instructions:[
"Beat curd with a little salt and sugar until smooth.",
"Crack the top of each puri.",
"Fill with mashed potato and a pinch of chaat masala.",
"Spoon curd over the filling.",
"Add green and tamarind chutneys.",
"Top with sev and coriander.",
"Serve immediately before the puris soften."
]
},

{
id:90,
name:"Bhel Puri",
category:"Indian",
time:"15 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=800",
keywords:["bhel puri","bhel","chaat","mumbai","puffed rice"],
ingredients:["3 cups puffed rice","1 onion","1 tomato","1 boiled potato","Green chutney","Tamarind chutney","Sev","Lemon","Salt"],
instructions:[
"Keep puffed rice crisp and ready.",
"Chop onion, tomato, and potato.",
"Just before serving, mix puffed rice with vegetables.",
"Add both chutneys, salt, and lemon.",
"Toss quickly so everything is coated.",
"Top with sev.",
"Serve at once."
]
},

{
id:91,
name:"Uttapam",
category:"Indian",
time:"25 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=800",
keywords:["uttapam","oothappam","dosa","south indian"],
ingredients:["2 cups dosa batter","1 onion","1 tomato","1 green chilli","Coriander","Oil","Salt"],
instructions:[
"Heat a tawa and pour a thick circle of batter. Do not spread it thin like dosa.",
"Sprinkle onion, tomato, chilli, and coriander on top.",
"Drizzle oil around the edges.",
"Cook until the base is golden.",
"Flip and cook 1 more minute.",
"Remove from the tawa.",
"Serve with coconut chutney and sambar."
]
},

{
id:92,
name:"Filter Coffee",
category:"Drink",
time:"10 mins",
servings:"2",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
keywords:["filter coffee","south indian coffee","kaapi","coffee"],
ingredients:["2 tbsp filter coffee powder","1 cup hot water","1 cup boiled milk","Sugar to taste"],
instructions:[
"Place coffee powder in a filter and pour hot water over it.",
"Let the decoction drip for 5–8 minutes.",
"Boil milk.",
"Mix 2–3 tbsp decoction with milk.",
"Add sugar and stir well.",
"Pour back and forth between two tumblers to froth.",
"Serve hot in a steel tumbler."
]
},

{
id:93,
name:"Falooda",
category:"Dessert",
time:"20 mins",
servings:"2",
rating:"⭐ 4.7",
image:"https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=800",
keywords:["falooda","faluda","rose drink","dessert drink"],
ingredients:["2 tbsp soaked sabja seeds","1/2 cup falooda sev","2 tbsp rose syrup","1.5 cups chilled milk","2 scoops ice cream","Nuts"],
instructions:[
"Soak sabja seeds 10 minutes until they swell.",
"Boil falooda sev, rinse in cold water, and drain.",
"In a tall glass, add rose syrup and sabja.",
"Add falooda sev.",
"Pour chilled milk.",
"Top with ice cream and nuts.",
"Serve immediately with a long spoon."
]
},

{
id:94,
name:"Gajar Halwa",
category:"Dessert",
time:"50 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=800",
keywords:["gajar halwa","carrot halwa","gajrela","sweet"],
ingredients:["4 cups grated carrot","2 cups milk","1/2 cup sugar","3 tbsp ghee","8 cashews","Cardamom","Raisins"],
instructions:[
"Cook grated carrot in ghee 5 minutes.",
"Add milk and simmer, stirring, until the milk is absorbed.",
"Add sugar and cardamom. Cook until thick and glossy.",
"Fry cashews and raisins in a little ghee.",
"Mix them into the halwa.",
"Cook 2 more minutes.",
"Serve warm."
]
},

{
id:95,
name:"Mac and Cheese",
category:"Italian",
time:"25 mins",
servings:"3",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1543339494-b4cd4f7ba686?w=800",
keywords:["mac and cheese","macaroni","pasta","cheese"],
ingredients:["200 g macaroni","2 tbsp butter","2 tbsp maida","1.5 cups milk","1 cup grated cheese","Pepper","Salt"],
instructions:[
"Boil macaroni in salted water until just tender. Drain.",
"Melt butter, add flour, and cook 1 minute.",
"Whisk in milk until the sauce is smooth and thick.",
"Add most of the cheese, salt, and pepper.",
"Mix in the macaroni.",
"Top with remaining cheese and melt for 1 minute.",
"Serve hot."
]
},

{
id:96,
name:"Veg Tacos",
category:"Fast Food",
time:"25 mins",
servings:"3",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800",
keywords:["taco","tacos","mexican","wrap"],
ingredients:["6 taco shells","1 cup cooked beans or paneer","1 cup lettuce","1 tomato","1 onion","Cheese","Salsa","Salt"],
instructions:[
"Warm taco shells in the oven 3 minutes so they stay crisp.",
"Season beans or paneer with salt, chilli, and cumin.",
"Fill each shell with the filling.",
"Add lettuce, tomato, and onion.",
"Sprinkle cheese.",
"Spoon salsa on top.",
"Serve immediately."
]
},

{
id:97,
name:"Hummus with Pita",
category:"Italian",
time:"15 mins",
servings:"4",
rating:"⭐ 4.5",
image:"https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=800",
keywords:["hummus","pita","chickpea dip","healthy"],
ingredients:["1.5 cups boiled chickpeas","3 tbsp tahini or 8 cashews","2 tbsp lemon juice","2 garlic cloves","3 tbsp olive oil","Pita bread","Salt"],
instructions:[
"Blend chickpeas, garlic, lemon, tahini, salt, and olive oil until creamy.",
"Add a splash of water if it is too thick.",
"Taste and add more lemon or salt.",
"Spoon into a bowl and swirl olive oil on top.",
"Warm pita bread.",
"Cut pita into triangles.",
"Serve hummus with pita for dipping."
]
},

{
id:98,
name:"French Toast",
category:"Dessert",
time:"15 mins",
servings:"2",
rating:"⭐ 4.6",
image:"https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=800",
keywords:["french toast","toast","breakfast","bread","egg"],
ingredients:["4 bread slices","2 eggs","1/2 cup milk","2 tbsp sugar","1/2 tsp vanilla","Butter","Honey or syrup"],
instructions:[
"Whisk eggs, milk, sugar, and vanilla.",
"Dip each bread slice so both sides soak, but do not make it soggy.",
"Heat butter in a pan on medium.",
"Cook each slice 2 minutes per side until golden.",
"Repeat with remaining bread.",
"Drizzle honey or syrup.",
"Serve warm, with fruit if you like."
]
},

{
id:99,
name:"Shahi Tukda",
category:"Dessert",
time:"30 mins",
servings:"4",
rating:"⭐ 4.8",
image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800",
keywords:["shahi tukda","shahi tukra","bread pudding","indian dessert"],
ingredients:["6 bread slices","1 cup sugar","1 cup water","2 cups milk","Saffron","Ghee for frying","Nuts"],
instructions:[
"Cut bread into triangles and fry in ghee until golden.",
"Boil sugar and water 5 minutes to make syrup. Dip fried bread quickly and keep aside.",
"Boil milk until it reduces to a thick rabri. Add saffron and a little sugar.",
"Arrange bread on a plate.",
"Pour rabri over the bread.",
"Garnish with fried nuts.",
"Serve warm or chilled."
]
},

{
id:100,
name:"Pani Puri",
category:"Indian",
time:"25 mins",
servings:"4",
rating:"⭐ 4.9",
image:"https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800",
keywords:["pani puri","golgappa","puchka","chaat","street food"],
ingredients:["30 puris","1 cup boiled potato and chickpeas","1 cup mint-coriander leaves","2 tbsp tamarind","2 green chillies","Black salt","Chaat masala","Cold water"],
instructions:[
"Blend mint, coriander, chilli, tamarind, black salt, and chaat masala with water. Strain this pani and chill.",
"Mash potato with chickpeas, salt, and chaat masala for the filling.",
"Crack a small hole on top of each puri.",
"Fill with a little potato mix.",
"Dip or spoon in the chilled spicy pani.",
"Eat immediately in one bite.",
"Serve extra pani on the side."
]
}

];

const recipeContainer = document.getElementById("recipeContainer");
let currentRecipe=null;

let viewingFavorites = false;
let currentRecipeList = recipes;

function getFavorites(){
try{
return JSON.parse(localStorage.getItem("recipeFavorites")||"[]");
}catch(e){
return [];
}
}

function saveFavorites(ids){
localStorage.setItem("recipeFavorites",JSON.stringify(ids));
updateFavCount();
}

function updateFavCount(){
const el=document.getElementById("favCount");
if(el){
el.textContent=getFavorites().length;
}
}

function isFavorite(id){
return getFavorites().includes(id);
}

function displayRecipes(recipeList){

currentRecipeList=recipeList;

recipeContainer.innerHTML="";

if(recipeList.length===0){

recipeContainer.innerHTML=`
<div class="col-12 text-center py-5">
<h4 class="text-white">${viewingFavorites ? "No favorites yet" : "No exact match found"}</h4>
<p class="text-white-50">${viewingFavorites
? "Click ❤ Favorite on a recipe to save it here."
: "Try words like chicken, pasta, dosa, pizza, cake, mango, soup, or sandwich."}</p>
</div>
`;

return;

}

recipeList.forEach(recipe=>{

const saved=isFavorite(recipe.id);

recipeContainer.innerHTML+=`

<div class="col-lg-4 col-md-6 mb-4">

<div class="recipe-card">

<img src="${recipe.image}" alt="${recipe.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800';">

<div class="recipe-content">

<h4>${recipe.name}</h4>

<p><b>Category:</b> ${recipe.category}</p>

<p><b>Recipe Name:</b> ${recipe.name}</p>

<p><b>Cooking Time:</b> ${recipe.time}</p>

<p><b>Servings:</b> ${recipe.servings}</p>

<p class="rating">${recipe.rating}</p>

<div class="d-grid gap-2">

<button
class="btn btn-success"
onclick="viewRecipe(${recipe.id})">
View Recipe
</button>

<button
class="btn btn-outline-primary"
onclick="shareRecipe(event, ${recipe.id})">
🔗 Share
</button>

<button
class="${saved ? "btn btn-danger" : "btn btn-outline-danger"}"
onclick="addFavorite(${recipe.id})">
${saved ? "♥ Saved" : "❤ Favorite"}
</button>

</div>

</div>

</div>

</div>

`;

});

}

displayRecipes(recipes);
updateFavCount();

function searchWords(text){

return String(text)
.toLowerCase()
.split(/[^a-z0-9]+/)
.filter(word=>word.length>0);

}

function recipeMatchesTerm(recipe,term){

const name=recipe.name.toLowerCase();
const nameWords=searchWords(recipe.name);
const categoryWords=searchWords(recipe.category);
const keywordWords=searchWords((recipe.keywords||[]).join(" "));

if(name.startsWith(term) || nameWords.some(word=>word.startsWith(term))){
return 100;
}

if(keywordWords.some(word=>word.startsWith(term)) || categoryWords.some(word=>word.startsWith(term))){
return 70;
}

if(name.includes(term)){
return 40;
}

if(keywordWords.some(word=>word.includes(term))){
return 25;
}

const skip=new Set(["cup","cups","g","kg","ml","tsp","tbsp","pinch","salt","oil","water","to","and","or","for","optional","large","medium","small","cut","sliced","chopped","fresh","hot","warm","cold"]);

const ingredientWords=searchWords(recipe.ingredients.join(" "))
.filter(word=>word.length>=3 && !skip.has(word) && !/^\d+$/.test(word));

if(ingredientWords.some(word=>word.startsWith(term))){
return 15;
}

return 0;

}

function searchRecipe(){

viewingFavorites=false;

let search=document
.getElementById("searchBox")
.value
.toLowerCase()
.trim();

if(!search){

displayRecipes(recipes);

return;

}

let terms=search.split(/\s+/).filter(word=>word.length>0);

let scored=recipes.map(recipe=>{

let score=0;

let allMatch=terms.every(term=>{

let termScore=recipeMatchesTerm(recipe,term);

if(termScore>0){

score+=termScore;

return true;

}

return false;

});

return {recipe,score:allMatch?score:0};

})
.filter(item=>item.score>0)
.sort((a,b)=>b.score-a.score)
.map(item=>item.recipe);

displayRecipes(scored);

}



function filterRecipe(category){

viewingFavorites=false;

if(category==="All"){

displayRecipes(recipes);

return;

}

let filtered=recipes.filter(recipe=>recipe.category===category);

displayRecipes(filtered);

}



function viewRecipe(id){

currentRecipe=recipes.find(r=>r.id===id);

document.getElementById("recipeTitle").innerHTML=currentRecipe.name;

document.getElementById("recipeImage").src=currentRecipe.image;
document.getElementById("recipeImage").alt=currentRecipe.name;
document.getElementById("recipeImage").onerror=function(){
this.onerror=null;
this.src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800";
};

document.getElementById("recipeMeta").innerHTML=`
<span><b>Category:</b> ${currentRecipe.category}</span>
<span><b>Time:</b> ${currentRecipe.time}</span>
<span><b>Serves:</b> ${currentRecipe.servings}</span>
<span class="rating">${currentRecipe.rating}</span>
`;

let list="";

currentRecipe.ingredients.forEach(item=>{

list+=`<li>${item}</li>`;

});

document.getElementById("ingredients").innerHTML=list;

let steps="";

currentRecipe.instructions.forEach(step=>{

steps+=`<li>${step}</li>`;

});

document.getElementById("instructions").innerHTML=steps;

resetRecipeChat();

new bootstrap.Modal(

document.getElementById("recipeModal")

).show();

}

function resetRecipeChat(){

const box=document.getElementById("chatMessages");
box.innerHTML="";
addChatMessage("bot","Hi! I can help with doubts about "+currentRecipe.name+". Ask about ingredients, cooking time, servings, steps, or substitutions.");
document.getElementById("chatInput").value="";

}

function addChatMessage(role,text){

const box=document.getElementById("chatMessages");
const bubble=document.createElement("div");
bubble.className="chat-bubble "+role;
bubble.textContent=text;
box.appendChild(bubble);
box.scrollTop=box.scrollHeight;

}

function sendChat(){

const input=document.getElementById("chatInput");
const question=input.value.trim();

if(!question || !currentRecipe){
return;
}

addChatMessage("user",question);
input.value="";
addChatMessage("bot",answerRecipeDoubt(question,currentRecipe));

}

function answerRecipeDoubt(question,recipe){

const q=question.toLowerCase();
const ingredientText=recipe.ingredients.join(", ");
const allText=(ingredientText+" "+recipe.instructions.join(" ")).toLowerCase();

if(/\b(hi|hello|hey|namaste)\b/.test(q)){
return "Hello! Ask me anything about "+recipe.name+", like ingredients, time, or how to cook it.";
}

if(q.includes("serving") || q.includes("serve") || q.includes("people") || q.includes("portion")){
return recipe.name+" serves about "+recipe.servings+" people. You can increase or decrease the ingredient quantities in the same ratio.";
}

if(q.includes("time") || q.includes("long") || q.includes("minute") || q.includes("duration") || q.includes("how much time")){
return "This recipe takes about "+recipe.time+" from start to finish.";
}

if(q.includes("ingredient") || q.includes("what do i need") || q.includes("required") || q.includes("items")){
return "For "+recipe.name+" you need: "+ingredientText+".";
}

if(q.includes("step") || q.includes("process") || q.includes("how to") || q.includes("cook") || q.includes("make") || q.includes("prepare") || q.includes("instruction")){
const numbered=recipe.instructions.map((step,i)=>(i+1)+". "+step).join(" ");
return "Follow these 7 steps for "+recipe.name+": "+numbered;
}

if(/\b(1st|first|step 1|step one)\b/.test(q)){
return "Step 1: "+recipe.instructions[0];
}

if(/\b(2nd|second|step 2)\b/.test(q)){
return "Step 2: "+recipe.instructions[1];
}

if(/\b(last|final|finish|end)\b/.test(q)){
return "The last step is: "+recipe.instructions[recipe.instructions.length-1];
}

if(q.includes("veg") || q.includes("vegetarian") || q.includes("non veg") || q.includes("chicken") || q.includes("egg") || q.includes("fish")){
const nonVeg=["chicken","egg","fish","mutton","prawn","sausage","meat"];
const found=nonVeg.filter(item=>allText.includes(item));
if(found.length){
return recipe.name+" is non-vegetarian. It uses: "+found.join(", ")+".";
}
return recipe.name+" is vegetarian based on the listed ingredients.";
}

if(q.includes("spicy") || q.includes("spice") || q.includes("chilli") || q.includes("hot")){
if(allText.includes("chilli") || allText.includes("pepper") || allText.includes("masala")){
return "This recipe has spices like chilli or masala. Reduce chilli powder or skip green chillies if you want it milder.";
}
return "This recipe is not very spicy. You can add chilli flakes if you like more heat.";
}

if(q.includes("substitut") || q.includes("replace") || q.includes("instead") || q.includes("don't have") || q.includes("dont have") || q.includes("alternative")){
return "Common swaps: butter with ghee or oil, cream with milk plus 1 tsp butter, paneer with tofu, chicken with mixed vegetables, and sugar with honey. Keep the rest of the steps the same.";
}

if(q.includes("tip") || q.includes("advice") || q.includes("doubt") || q.includes("help") || q.includes("mistake")){
return "Read all 7 steps first, keep ingredients ready, and cook on medium heat unless a step says high or low. If something looks dry, add a splash of water. If it is too watery, simmer a few more minutes.";
}

if(q.includes("side") || q.includes("with what") || q.includes("serve with") || q.includes("accompany")){
if(recipe.category==="Drink" || recipe.category==="Dessert"){
return recipe.name+" is best enjoyed on its own, or after a meal.";
}
return "Serve "+recipe.name+" hot. It goes well with rice, roti, raita, salad, or a simple drink.";
}

if(q.includes("category") || q.includes("type") || q.includes("kind")){
return recipe.name+" is listed under "+recipe.category+".";
}

return "I can help with "+recipe.name+". Try asking: What ingredients do I need? How long does it take? How many servings? How do I cook it? Can I make it less spicy?";

}

document.getElementById("chatInput").addEventListener("keydown",function(event){

if(event.key==="Enter"){
event.preventDefault();
sendChat();
}

});

document
.getElementById("searchBox")
.addEventListener("keyup",searchRecipe);


function getRecipeShareText(recipe){

const link=window.location.origin+window.location.pathname+"#recipe-"+recipe.id;

const ingredientText=recipe.ingredients.map(item=>"• "+item).join("\n");

const stepText=recipe.instructions.map((step,index)=>(index+1)+". "+step).join("\n");

return recipe.name+"\n"+
"Category: "+recipe.category+"\n"+
"Time: "+recipe.time+"\n"+
"Serves: "+recipe.servings+"\n\n"+
"Ingredients:\n"+ingredientText+"\n\n"+
"Cooking Process:\n"+stepText+"\n\n"+
"Open this recipe: "+link;

}

function shareRecipe(event,id){

if(event){
event.preventDefault();
event.stopPropagation();
}

const recipe=recipes.find(r=>r.id===Number(id));

if(!recipe){
return;
}

const shareText=getRecipeShareText(recipe);
const shareUrl=window.location.origin+window.location.pathname+"#recipe-"+recipe.id;

if(navigator.share){

navigator.share({
title:recipe.name+" | Recipe Finder",
text:shareText,
url:shareUrl
}).catch(function(){});

return;

}

if(navigator.clipboard && navigator.clipboard.writeText){

navigator.clipboard.writeText(shareText).then(function(){
alert("Recipe copied. Paste it in WhatsApp, Instagram, or any chat to share.");
}).catch(function(){
window.open("https://wa.me/?text="+encodeURIComponent(shareText),"_blank");
});

return;

}

window.open("https://wa.me/?text="+encodeURIComponent(shareText),"_blank");

}


function addFavorite(id){

let favs=getFavorites();

if(favs.includes(id)){
favs=favs.filter(item=>item!==id);
}else{
favs.push(id);
}

saveFavorites(favs);

if(viewingFavorites){
showFavorites();
}else{
displayRecipes(currentRecipeList);
}

}

function showFavorites(){

viewingFavorites=true;

document.getElementById("searchBox").value="";

const favs=getFavorites();
const list=recipes.filter(recipe=>favs.includes(recipe.id));

displayRecipes(list);

}


const topButton=document.createElement("button");

topButton.innerHTML="⬆";

topButton.className="btn btn-success";

topButton.style.position="fixed";
topButton.style.bottom="20px";
topButton.style.right="20px";

topButton.onclick=function(){

window.scrollTo({

top:0,

behavior:"smooth"

});

};

document.body.appendChild(topButton);

const foodQuotes = [
{
text:"“People who love to eat are always the best people.”",
author:"— Julia Child"
},
{
text:"“First we eat, then we do everything else.”",
author:"— M.F.K. Fisher"
},
{
text:"“Cooking is love made visible.”",
author:"— Anonymous"
},
{
text:"“Good food is the foundation of genuine happiness.”",
author:"— Auguste Escoffier"
},
{
text:"“One cannot think well, love well, sleep well, if one has not dined well.”",
author:"— Virginia Woolf"
}
];

let quoteIndex = 0;
const quoteBox = document.querySelector(".quote-line");
const quoteText = document.getElementById("quoteText");
const quoteAuthor = document.getElementById("quoteAuthor");

function showNextQuote(){
quoteBox.classList.add("fade");
quoteBox.classList.remove("show");

setTimeout(function(){
quoteIndex = (quoteIndex + 1) % foodQuotes.length;
quoteText.textContent = foodQuotes[quoteIndex].text;
quoteAuthor.textContent = foodQuotes[quoteIndex].author;
quoteBox.classList.remove("fade");
quoteBox.classList.add("show");
},400);
}

setInterval(showNextQuote, 3500);

window.addEventListener("load",function(){

const match=window.location.hash.match(/^#recipe-(\d+)$/);

if(!match){
return;
}

const sharedId=Number(match[1]);

if(recipes.some(recipe=>recipe.id===sharedId)){
viewRecipe(sharedId);
}

});
