<script setup>
const data = defineProps({
  names: Array,
})

const emit = defineEmits(['editname', 'deletename'])
</script>

<template>
  <div v-for="(name, index) in data.names" :key="index">
    <table>
      <tbody>
        <tr>
          <th>
            <label for="">Username :</label>
          </th>
          <th>{{ name.firstname }} {{ name.middlename }} {{ name.lastname }}</th>
        </tr>

        <tr>
          <th>
            <label for="">phone :</label>
          </th>
          <th>{{ name.phone }}</th>
        </tr>

        <tr>
          <th>
            <label for="">Email :</label>
          </th>
          <th>{{ name.email }}</th>
        </tr>
        <tr>

          <th><button type="button" @click="emit('editname', index)">edit</button></th>
          <th><button type="button"  @click="emit('deletename', index)">delete</button></th>

        </tr>
      </tbody>
    </table>

    <h1></h1>
    <h1></h1>
  </div>
</template>
