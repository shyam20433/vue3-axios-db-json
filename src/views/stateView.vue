<script setup>
import { useCounterStore } from '@/stores/counter';
import { watch } from 'vue';
const counter=useCounterStore()


watch(()=>counter.count,(newvalue,oldvalue)=>{
  console.log("before",oldvalue);
  console.log("after",newvalue);
})
</script>

<template>
  <h1>counter :{{ counter.count}}</h1>
  <h1>Natural Sum :{{ counter.naturalSum}}</h1>
  <h1>double Sum :{{ counter.doubleCount}}</h1>

  <button @click="counter.increment">increment</button>
  <button @click="counter.reset">reset</button>
  <button @click="counter.decrement">decrement</button>
</template>
