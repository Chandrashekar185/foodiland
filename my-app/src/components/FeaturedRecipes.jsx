import "./FeaturedRecipes.css";

const FeaturedRecipes = () => {
    const recipes = [
        {
            id: 1,
            title: "Classic Spaghetti Carbonara",
            description: "A creamy Italian pasta dish with eggs, cheese, and pancetta.",
            image: "https://via.placeholder.com/300x200?text=Spaghetti"
        },
        {
            id: 2,
            title: "Grilled Salmon with Herbs",
            description: "Fresh salmon fillet grilled with lemon and herbs.",
            image: "https://via.placeholder.com/300x200?text=Salmon"
        },
        {
            id: 3,
            title: "Chocolate Lava Cake",
            description: "Decadent chocolate cake with a molten center.",
            image: "https://via.placeholder.com/300x200?text=Cake"
        },
        {
            id: 4,
            title: "Fresh Garden Salad",
            description: "Crisp vegetables tossed in a light vinaigrette.",
            image: "https://via.placeholder.com/300x200?text=Salad"
        }
    ];

    return (
        <section className="featured-recipes" id="recipes">
            <div className="recipes-container">
                <h2>Featured Recipes</h2>
                <div className="recipes-grid">
                    {recipes.map(recipe => (
                        <div key={recipe.id} className="recipe-card">
                            <img src={recipe.image} alt={recipe.title} />
                            <h3>{recipe.title}</h3>
                            <p>{recipe.description}</p>
                            <a href="#" className="recipe-link">View Recipe</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedRecipes;
