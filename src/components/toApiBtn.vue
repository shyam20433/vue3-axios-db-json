<script setup>

const emit=defineEmits(['api'])
</script>

<template>
  <button id="api" @click="emit('api')">Api</button>
</template>

<style>
#api{
  padding: 5px;
  height: fit-content;
  width: fit-content;
  color: black;
  background-color: rgb(0, 255, 242);
  font: bolder;
  font-family: 'Times New Roman', Times, serif;
  border-radius: 5px;
}

</style>
