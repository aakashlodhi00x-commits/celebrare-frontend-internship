// LocalStorage se purana data uthane ke liye initialization
export const initialState =
  JSON.parse(localStorage.getItem("celebrare_favs")) || [];

export const favoritesReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE_FAVORITE":
      const isExist = state.find((item) => item.id === action.payload.id);
      let updatedState;

      if (isExist) {
        // Agar pehle se favorite hai toh list se hata do
        updatedState = state.filter((item) => item.id !== action.payload.id);
      } else {
        // Agar nahi hai toh list mein add kar do
        updatedState = [...state, action.payload];
      }

      // LocalStorage mein save karna zaroori hai taaki refresh par na jaye
      localStorage.setItem("celebrare_favs", JSON.stringify(updatedState));
      return updatedState;

    default:
      return state;
  }
};
