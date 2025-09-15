import { configureStore } from "@reduxjs/toolkit";
import jokeSlice from "./jokeSlicer";
const store = configureStore({
    reducer  :{
       joke:jokeSlice.reducer   
    }
})


export default store