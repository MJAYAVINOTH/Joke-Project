
import { useState } from "react"
import { useSelector,useDispatch } from "react-redux"
import { fetchJoke } from "./jokeSlicer"

function App(){

const categories = ["animal","career", "celebrity", "dev", "explicit", "fashion", "food", "history", "money", "movie", "music", "political", "religion","science", "sport", "travel"]
const [error,setError]=useState("")
const [category,setCategory]= useState()
const joke = useSelector(function(state){
  return state.joke.joke
})

const dispatch = useDispatch()

function handleChangeCategery(e){
  setCategory(e.target.value)
}


function handleClick(){
if(categories.includes(category)){
  setError("")
  dispatch(fetchJoke(category))
} else{
  setError(`only these categories are allowed : ${categories.join(",")}`)
}

  }

   

  return(
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-slate-600 via-amber-400 to-green-400">
    <div className="flex flex-col items-center gap-4">
      <input onChange={handleChangeCategery}  className="px-4 py-2 rounded-lg border focus:outline-none" type="text" />
      <button onClick={handleClick} className="bg-white text-blue-600 px-6 py-2 rounded-lg shadow-md hover:bg-gray-200 transition">JetJoke</button>
     
     {/*show error or joke */}
     {error? (
      <h1 className="text-red-600 text-lg font-bold ">{error}</h1>
     ) :  <h1 className="text-xl font-bold text-black">joke : {joke}</h1>

     }
    </div>
    </div>



  )
}
export default App