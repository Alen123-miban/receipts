
const recipes = [
{
name:"Պանրով ձվածեղ",
ingredients:["ձու","պանիր","կաթ"],
time:"15 րոպե",
emoji:"🍳",
steps:"Հարել ձուն ու կաթը, ավելացնել պանիրը և պատրաստել թավայի մեջ։"
},
{
name:"Լոլիկով մակարոն",
ingredients:["մակարոն","լոլիկ","սխտոր"],
time:"20 րոպե",
emoji:"🍝",
steps:"Եփել մակարոնը։ Լոլիկն ու սխտորը թեթև տապակել և խառնել։"
},
{
name:"Կարտոֆիլով տապակա",
ingredients:["կարտոֆիլ","սոխ","կարագ"],
time:"25 րոպե",
emoji:"🥔",
steps:"Կտրատել կարտոֆիլն ու սոխը և տապակել մինչև պատրաստ լինի։"
},
{
name:"Հավով բրինձ",
ingredients:["հավ","բրինձ","գազար"],
time:"35 րոպե",
emoji:"🍚",
steps:"Հավն ու գազարը պատրաստել, ավելացնել բրինձն ու ջուրը։"
},
{
name:"Հունական աղցան",
ingredients:["վարունգ","լոլիկ","պանիր"],
time:"10 րոպե",
emoji:"🥗",
steps:"Կտրատել բանջարեղենը, ավելացնել պանիրն ու ձիթայուղը։"
},
{
name:"Բանանով բլիթներ",
ingredients:["բանան","ձու","ալյուր"],
time:"20 րոպե",
emoji:"🥞",
steps:"Բանանը տրորել, խառնել ձվի ու ալյուրի հետ և պատրաստել բլիթներ։"
},
{
name:"Բանջարեղենային ապուր",
ingredients:["կարտոֆիլ","գազար","սոխ"],
time:"30 րոպե",
emoji:"🍲",
steps:"Բանջարեղենը կտրատել և եփել մինչև փափկի։"
},
{
name:"Պանրով տոստ",
ingredients:["հաց","պանիր","լոլիկ"],
time:"10 րոպե",
emoji:"🥪",
steps:"Հացի վրա դնել պանիրն ու լոլիկը և տաքացնել։"
},
{
name:"Թունայով աղցան",
ingredients:["թունա","վարունգ","ձու"],
time:"15 րոպե",
emoji:"🥗",
steps:"Բաղադրիչները կտրատել և խառնել միասին։"
},
{
name:"Սնկով օմլետ",
ingredients:["ձու","սունկ","պանիր"],
time:"15 րոպե",
emoji:"🍄",
steps:"Սունկը տապակել, ավելացնել ձուն ու պանիրը։"
}
];

// Մնացած 40 բաղադրատոմսերը կարող ես ավելացնել
// նույն կառուցվածքով։

const recipeList = document.getElementById("recipeList");
const count = document.getElementById("count");

function displayRecipes(list) {
    recipeList.innerHTML = "";

    count.innerText =
    list.length + " բաղադրատոմս է գտնվել";

    if (list.length === 0) {
        recipeList.innerHTML =
        "<p>Համապատասխան բաղադրատոմս չգտնվեց։</p>";
        return;
    }

    list.forEach((recipe, index) => {

        const card = document.createElement("div");
        card.className = "recipe-card";

        card.innerHTML = `
            <div class="recipe-image">
                ${recipe.emoji}
            </div>

            <div class="recipe-info">
                <h3>${recipe.name}</h3>

                <p>⏱ ${recipe.time}</p>

                <p>
                    ${recipe.ingredients.join(" • ")}
                </p>

                <button onclick="showRecipe(${recipes.indexOf(recipe)})">
                    Տեսնել բաղադրատոմսը
                </button>
            </div>
        `;

        recipeList.appendChild(card);
    });
}

function findRecipes() {

    const userIngredients =
    document.getElementById("ingredients")
    .value.toLowerCase()
    .split(/[,;\n]+/)
    .map(item => item.trim())
    .filter(Boolean);

    if (userIngredients.length === 0) {
        alert("Խնդրում ենք գրել մթերքները։");
        return;
    }

    const matched = recipes.filter(recipe =>
        recipe.ingredients.some(ingredient =>
            userIngredients.some(item =>
                ingredient.includes(item) ||
                item.includes(ingredient)
            )
        )
    );

    displayRecipes(matched);
}

function showAllRecipes() {
    document.getElementById("ingredients").value = "";
    document.getElementById("search").value = "";
    displayRecipes(recipes);
}

function searchRecipes() {

    const value =
    document.getElementById("search")
    .value.toLowerCase();

    const filtered = recipes.filter(recipe =>
        recipe.name.toLowerCase().includes(value) ||
        recipe.ingredients.some(item =>
            item.toLowerCase().includes(value)
        )
    );

    displayRecipes(filtered);
}

function showRecipe(index) {

    const recipe = recipes[index];

    document.getElementById("recipeDetails").innerHTML = `
        <h2>${recipe.emoji} ${recipe.name}</h2>

        <p>⏱ Պատրաստման ժամանակը՝ ${recipe.time}</p>

        <h3>Անհրաժեշտ մթերքներ</h3>

        <ul>
            ${recipe.ingredients.map(item =>
                `<li>${item}</li>`
            ).join("")}
        </ul>

        <h3>Պատրաստման եղանակը</h3>

        <p>${recipe.steps}</p>
    `;

    document.getElementById("modal").style.display = "flex";
}

function closeModal() {
    document.getElementById("modal").style.display = "none";
}

displayRecipes(recipes);
