import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useCounterStore = defineStore('counter',{
state:()=>({
  count:0,
  zero:0
}),
getters:{
  doubleCount(state){
    return state.count*2
  },
  naturalSum(state){
    if (state.count>0){
      return state.count*(state.count+1)/2
    }
    else{
      return state.zero
    }
  }
},
actions:{
  increment(){
    this.count++
  },
  decrement(){
    this.count--
  },
  reset(){
    this.count=0
  }

}

})
