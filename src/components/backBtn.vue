<script setup>
const emit=defineEmits([
  "back"
])

</script>

<template>
  <button id="back" @click="emit('back')">back</button>
</template>

<style>
#back{
  padding: 5px;
  height: fit-content;
  width: fit-content;
  color: black;
  background-color: chartreuse;
  font: bolder;
  font-family: 'Times New Roman', Times, serif;
  border-radius: 5px;
}

</style>

