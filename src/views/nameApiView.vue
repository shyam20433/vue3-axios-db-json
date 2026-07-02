<script setup>
import apicall from '@/services/axiosApi'
import router from '@/router'
import backBtn from '@/components/backBtn.vue'
import toFormBtn from '@/components/toFormBtn.vue'
import { watch } from 'vue'

import { ref } from 'vue'
const persons = ref([])
const person = ref({})
const id = ref()
const firstname = ref('')
const middlename = ref('')
const lastname = ref('')
const phone = ref('')
const email = ref('')
const history=ref([])
const delperson=ref({})
const delhistory=ref([])

function back() {
  router.push('/')
}
function toform() {
  router.push('/form')
}

async function getNames() {
  persons.value = await apicall.getNames()
}

async function getName() {
  person.value = await apicall.getName(id.value)
}

async function deleteName() {
  delperson.value=await apicall.getName(id.value)
  await apicall.deleteName(id.value)
  alert(`person deleted`)
  await getNames()
}

async function addName() {
  const person = {
    firstname: firstname.value,
    middlename: middlename.value,
    lastname: lastname.value,
    phone: phone.value,
    email: email.value,
  }
  await apicall.addName(person)
  alert(`person added !!`)
  await getNames()
}

async function updateName() {
  const person = {
    firstname: firstname.value,
    middlename: middlename.value,
    lastname: lastname.value,
    phone: phone.value,
    email: email.value,
  }
  await apicall.updateName(id.value, person)
  alert(`person updated !!`)
  await getNames()
}



watch(()=>person.value,(newvalue,oldvalue)=>{
  console.log(oldvalue);
  if(newvalue){
    history.value.push({...newvalue,
      searched_at_time: new Date().toLocaleTimeString(),
      searched_at_date:new Date().toLocaleDateString()
  })
  }

})

watch(()=>delperson.value,(newvalue,oldvalue)=>{
  console.log(oldvalue)
  if (newvalue){
    delhistory.value.push({
      ...newvalue,
      deleted_at_time: new Date().toLocaleTimeString(),
      deleted_at_date:new Date().toLocaleDateString()
    })
  }
})

import { onMounted,onBeforeMount,onUpdated } from "vue"

onMounted(() => {
    getNames()
})

onBeforeMount(() => {
    console.log("Irupa thambi load aitu irukula theriyatha !!!")
})


onUpdated(() => {
  console.log("Component Updated")
})
</script>
<template>
  <!-- Added this single professional layout grid container wrapper -->
  <div class="pro-dashboard-layout">

    <div id="navBtn">
      <backBtn @click="back" />
      <toFormBtn @form="toform" />
    </div>

    <table>
      <tr>
        <th>
          <label for="">id</label>
        </th>
        <th><input type="text" v-model="id" /></th>
      </tr>
      <tr>
        <th>
          <label for="">firstname</label>
        </th>
        <th><input type="text" v-model="firstname" /></th>
      </tr>

      <tr>
        <th>
          <label for="">middlename</label>
        </th>
        <th>
          <input type="text" v-model="middlename" />
        </th>
      </tr>
      <tr>
        <th><label for="">lastname</label></th>
        <th><input type="text" v-model="lastname" /></th>
      </tr>

      <tr>
        <th>
          <label for="">phone</label>
        </th>
        <th>
          <input type="text" v-model="phone" />
        </th>
      </tr>
      <tr>
        <th><label for="">email</label></th>
        <th><input type="text" v-model="email" /></th>
      </tr>
    </table>

    <div id="Btn">
      <button @click="getNames">fetch</button>
      <button @click="addName">add</button>
      <button @click="getName">get name by id</button>
      <button @click="deleteName">delete</button>
      <button @click="updateName">update</button>
    </div>

    <br />
    <hr />
    <div>
      <hr />
      <hr />

      <h3>Name: {{ person.firstname }}{{ person.middlename }} {{ person.lastname }}</h3>

      <h3>Phone : {{ person.phone }}</h3>
      <h3>Email : {{ person.email }}</h3>
      <hr />
      <hr />
    </div>

    <div id="persons">
      <h1>History </h1>
      <div v-for="person in persons" :key="person.id">
        <h3>Id : {{ person.id }}</h3>
        <h3>Firstname : {{ person.firstname }}</h3>
        <h3>Middlename : {{ person.middlename }}</h3>
        <h3>Lastname : {{ person.lastname }}</h3>
        <h3>Phone : {{ person.phone }}</h3>
        <h3>Email : {{ person.email }}</h3>

        <hr />
      </div>
    </div>


  </div>
  <div id="history">
    <h1>Search History</h1>
    <div v-for="(person,index) in history" :key="index">
      <h3>Id : {{ person.id }}</h3>
        <h3>Firstname : {{ person.firstname }}</h3>
        <h3>Middlename : {{ person.middlename }}</h3>
        <h3>Lastname : {{ person.lastname }}</h3>
        <h3>Phone : {{ person.phone }}</h3>
        <h3>Email : {{ person.email }}</h3>
        <h3>searched at:{{ person.searched_at_time }}  {{ person.searched_at_date }}</h3>
    </div>
  </div>
  <div id="history">
    <h1>Delete History</h1>
    <div v-for="(delperson,index) in delhistory" :key="index">
      <h3>Id : {{ delperson.id }}</h3>
        <h3>Firstname : {{ delperson.firstname }}</h3>
        <h3>Middlename : {{ delperson.middlename }}</h3>
        <h3>Lastname : {{ delperson.lastname }}</h3>
        <h3>Phone : {{ delperson.phone }}</h3>
        <h3>Email : {{ delperson.email }}</h3>
        <h3>deleted at:{{ delperson.deleted_at_time }}  {{ delperson.deleted_at_date }}</h3>
    </div>
  </div>
</template>




<style scoped>
/* --- Dashboard Canvas Layout --- */
.pro-dashboard-layout {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  background-color: #f8fafc;
  min-height: 100vh;
  padding: 40px 24px;
  max-width: 900px;
  margin: 0 auto;
  color: #1e293b;
}

/* --- Top Navigation Controls --- */
#navBtn {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

/* --- Table Restructuring (Left-aligned & Spaced) --- */
table {
  width: 100%;
  max-width: 600px;
  border-collapse: separate;
  border-spacing: 0 12px; /* Adds beautiful clean vertical air between rows */
  margin-bottom: 20px;
}

/* Left Column Labels Column */
table tr th:first-child {
  width: 140px;
  text-align: left;
  font-weight: 600;
  font-size: 14px;
  color: #64748b;
  text-transform: capitalize;
  vertical-align: middle;
}

/* Right Column Input Field Wrapper Column */
table tr th:last-child {
  text-align: left;
}

/* --- Premium Dynamic Input Styling --- */
input[type="text"] {
  width: 100%;
  max-width: 450px;
  padding: 12px 16px;
  font-size: 14px;
  color: #0f172a;
  background-color: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-sizing: border-box;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
}

input[type="text"]:focus {
  outline: none;
  border-color: #6366f1;
  background-color: #ffffff;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.12);
}

/* --- Clean Dashboard Grid Actions Row --- */
#Btn {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  margin-bottom: 40px;
  max-width: 600px;
}

#Btn button {
  flex: 1 1 auto;
  padding: 11px 20px;
  font-size: 13.5px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  text-transform: capitalize;
  border: 1px solid #e2e8f0;
  transition: all 0.15s ease-in-out;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

/* Individualized contextual colors assigned by structural index matching */
#Btn button:nth-child(1) { background-color: #4f46e5; color: white; border: none; } /* Fetch */
#Btn button:nth-child(2) { background-color: #10b981; color: white; border: none; } /* Add */
#Btn button:nth-child(3) { background-color: #ffffff; color: #475569; }             /* Get by ID */
#Btn button:nth-child(4) { background-color: #fff1f2; color: #e11d48; border-color: #ffe4e6; } /* Delete */
#Btn button:nth-child(5) { background-color: #f59e0b; color: white; border: none; } /* Update */

#Btn button:hover {
  filter: brightness(0.94);
  transform: translateY(-1px);
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.08);
}

#Btn button:active {
  transform: translateY(0px);
}

/* --- Isolated Profile View Clean Up --- */
div > h3 {
  margin: 8px 0;
  font-size: 15px;
  font-weight: 500;
  color: #334155;
}

div > h3:first-of-type {
  font-size: 18px;
  font-weight: 700;
  color: #4f46e5;
  margin-bottom: 12px;
}

/* Strip messy default table separators */
hr {
  border: 0;
  height: 1px;
  background-color: #e2e8f0;
  margin: 32px 0;
}

/* --- Enterprise Card Grid System --- */
#persons {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 24px;
}

/* Targets each auto-rendered component card loop container */
#persons > div {
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.02), 0 2px 4px -1px rgba(0, 0, 0, 0.02);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

#persons > div:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.05);
}

/* Elements inside data list grid cards */
#persons h3 {
  font-size: 13.5px;
  font-weight: 400;
  color: #475569;
  margin: 6px 0;
  border-bottom: 1px dashed #f1f5f9;
  padding-bottom: 6px;
}

/* Specific identity badge transformation for the record ID row */
#persons h3:first-child {
  font-size: 11px;
  font-weight: 700;
  color: #4f46e5;
  background-color: #e0e7ff;
  display: inline-block;
  padding: 4px 10px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border: none;
  margin-bottom: 12px;
}

/* Hide looping hr line marks out of card structures safely */
#persons hr {
  display: none;
}
</style>
