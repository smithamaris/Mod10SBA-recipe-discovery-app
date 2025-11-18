import { createContext, useState } from "react";


export const FavoriteContext = createContext();

export function FavoritesProvider({ children }) {
    const [favorites, setFavorites] = useState([])

    //add a favorite
    function addFavorite(id) {
        setFavorites((prev) => [...prev, id]);
    }

    //---------------------------------------------

    function removeFavorite(id) {
    setFavorites((prev) => prev.filter((fav) => fav !== id));
  }

  function isFavorite(id) {
    return favorites.includes(id);
  }

    //remove a favorite
    // function removeFavorite(){
    // }
    // //is it a favorite
    // function isFavorite(){
    // }
    return(
        <FavoriteContext.Provider value={{favorites, addFavorite, removeFavorite, isFavorite}}>
            {children}
        </FavoriteContext.Provider>
    )
};