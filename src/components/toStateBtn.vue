<script setup>

const emit=defineEmits(['state'])
</script>

<template>
  <button id="state" @click="emit('state')">State</button>
</template>

<style>
#state{
  padding: 5px;
  height: fit-content;
  width: fit-content;
  color: black;
  background-color: rgb(255, 0, 225);
  font: bolder;
  font-family: 'Times New Roman', Times, serif;
  border-radius: 5px;
}

</style>
