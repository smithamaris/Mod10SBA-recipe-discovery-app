import { useContext, useEffect, useState } from "react";
import { FavoriteContext } from "../context/FavoriteContext";
import { Link } from "react-router-dom";

function FavoritesPage() {
  const { favorites } = useContext(FavoriteContext);
  const [favoriteRecipes, setFavoriteRecipes] = useState([]);

  useEffect(() => {
    async function loadFavorites() {
      const results = [];

      for (let id of favorites) {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const json = await res.json();
        results.push(json.meals[0]);
      }

      setFavoriteRecipes(results);
    }

    loadFavorites();
  }, [favorites]);

  if (favorites.length === 0)
    return <h2>No favorites yet. Go browse recipes!</h2>;

  return (
    <main>
      <h2>Your Favorites</h2>
      {favoriteRecipes.map((meal) => (
        <Link key={meal.idMeal} to={`/recipe/${meal.idMeal}`}>
          <h3>{meal.strMeal}</h3>
          <img src={meal.strMealThumb} width={200} />
        </Link>
      ))}
    </main>
  );
}

export default FavoritesPage;