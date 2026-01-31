import { createSlice } from "@reduxjs/toolkit";

function findItem(state, action){
  return state.findIndex((elem)=>{
    return elem.id === action.payload.id
  })
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addItem: (state, action)=>{
      const existItem = findItem(state, action)
      if(existItem >=0 ){
        state[existItem].foodQuantity += 1
      } else{
        state.push(action.payload)
      }
    },
    removeItem: (state, action)=>{
      const existItem = findItem(state, action)
      state.splice(existItem, 1)
    },
    increaseItem: (state, action)=>{
      const existItem = findItem(state, action)
      state[existItem].foodQuantity += 1
    },
    decreaseItem: (state, action)=>{
      const existItem = findItem(state, action)
      if(state[existItem].foodQuantity > 1){
        state[existItem].foodQuantity -= 1
      } else{
        state.splice(existItem, 1)
      }
    },
  }
})

export const {addItem, removeItem, increaseItem, decreaseItem} = cartSlice.actions
export default cartSlice.reducer