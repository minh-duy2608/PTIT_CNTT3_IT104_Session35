import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../components/Bai1/counterSlice";
import listNumberSlice from "../components/Bai2/listNumberSlice";
import changeThemeSlice from "../components/Bai3/changThemeSlice";
import changeModeSlice from "../components/Bai4/changeModeSlice";
import changeMenuSlice from "../components/Bai5/changeMenu";
import changeLangSlice from "../components/Bai6/languageSlice";
import favoriteUser from "../components/Bai6/languageSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    listNUmber: listNumberSlice,
    changeTheme: changeThemeSlice,
    changeMode: changeModeSlice,
    changeMenu: changeMenuSlice,
    changeLang: changeLangSlice,
    favorite: favoriteUser,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispath = typeof store.dispatch;
