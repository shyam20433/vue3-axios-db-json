<script setup>

const emit=defineEmits(['form'])
</script>

<template>
  <button id="form" @click="emit('form')">form</button>
</template>

<style>
#form{
  padding: 5px;
  height: fit-content;
  width: fit-content;
  color: black;
  background-color: rgb(255, 47, 0);
  font: bolder;
  font-family: 'Times New Roman', Times, serif;
  border-radius: 5px;
}
</style>
