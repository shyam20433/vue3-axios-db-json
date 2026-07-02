<script setup>
import { ref } from 'vue'
import router from '@/router'
import formComponent from '@/components/formComponent.vue'
import backBtn from '@/components/backBtn.vue'
import toApiBtn from '@/components/toApiBtn.vue'

const firstname = ref('')
const middlename = ref('')
const lastname = ref('')
const phone = ref('')
const email = ref('')
const editIndex = ref(-1)

const names = ref([])

function clear(){
  names.value=[]
}

function addname() {
  const person = {
    firstname: firstname.value,
    middlename: middlename.value,
    lastname: lastname.value,
    phone: phone.value,
    email: email.value,
  }


  if (editIndex.value === -1) {
    names.value.push(person)
  } else {
    //names.value[editIndex.value] = person
    names.value.splice(editIndex,1,person)

    editIndex.value = -1
  }
  firstname.value = ''
  middlename.value = ''
  lastname.value = ''
  phone.value = ''
  email.value = ''
}

function deletename(index) {
  names.value.splice(index, 1)
}

function back(){
  router.push('/')
}
function toapi(){
  router.push('/api')
}


function editname(index) {
  editIndex.value = index
  firstname.value = names.value[index].firstname
  middlename.value = names.value[index].middlename
  lastname.value = names.value[index].lastname
  phone.value = names.value[index].phone
  email.value = names.value[index].email
}
</script>
<template>
  <!-- Added this single dashboard layout container wrapper -->
  <div class="pro-dashboard-layout">

    <div id="btn">
      <backBtn  @back="back" />
      <toApiBtn @api="toapi" />
    </div>

    <form @submit.prevent="addname">
      <table>
        <tbody>
          <tr>
            <th>
              <label>Firstname</label>
            </th>
            <th>
              <input type="text" v-model="firstname" />
            </th>
          </tr>
          <tr>
            <th>
              <label>Middlename</label>
            </th>
            <th>
              <input type="text" v-model="middlename" />
            </th>
          </tr>
          <tr>
            <th>
              <label>Lastname</label>
            </th>
            <th><input type="text" v-model="lastname" /></th>
          </tr>
          <tr>
            <th>
              <label>Phone number</label>
            </th>
            <th><input type="tel" v-model="phone" required pattern="[0-9]{10}" /></th>
          </tr>
          <tr>
            <th>
              <label>Email</label>
            </th>
            <th><input type="email" v-model="email" /></th>
          </tr>
          <tr>
            <th></th>
            <th>
              <div class="form-actions">
                <button type="submit" class="btn-submit">Submit</button>
                <!-- Placed clear button adjacent to submit for aesthetic alignment -->
                <button type="button" class="btn-clear" @click="clear">Clear All</button>
              </div>
            </th>
          </tr>
        </tbody>
      </table>
    </form>

    <formComponent :names="names" @editname="editname" @deletename="deletename" />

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
#btn {
  display: flex;
  gap: 12px;
  margin-bottom: 32px;
}

/* --- Table Restructuring (Left-aligned & Spaced) --- */
table {
  width: 100%;
  max-width: 600px;
  border-collapse: separate;
  border-spacing: 0 14px; /* Adds uniform spacing between your fields */
  margin-bottom: 24px;
}

/* Left Column Labels Column */
table tbody tr th:first-child {
  width: 140px;
  text-align: left;
  font-weight: 600;
  font-size: 14px;
  color: #64748b;
  vertical-align: middle;
}

/* Right Column Input Field Wrapper Column */
table tbody tr th:last-child {
  text-align: left;
}

/* --- Premium Dynamic Input Styling (Text, Email, Tel) --- */
input[type="text"],
input[type="email"],
input[type="tel"] {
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

input[type="text"]:focus,
input[type="email"]:focus,
input[type="tel"]:focus {
  outline: none;
  border-color: #6366f1;
  background-color: #ffffff;
  box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.12);
}

/* --- Form Submit / Clear Action Rows --- */
.form-actions {
  display: flex;
  gap: 12px;
  max-width: 450px;
  margin-top: 8px;
}

.btn-submit,
.btn-clear {
  padding: 12px 24px;
  font-size: 14px;
  font-weight: 600;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.15s ease-in-out;
  box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
}

/* Submit Action styling */
.btn-submit {
  background-color: #4f46e5;
  color: white;
  border: none;
  flex: 2;
}

.btn-submit:hover {
  background-color: #4338ca;
  box-shadow: 0 4px 6px -1px rgba(79, 70, 229, 0.2);
}

/* Clear Action styling */
.btn-clear {
  background-color: #ffffff;
  color: #64748b;
  border: 1px solid #cbd5e1;
  flex: 1;
}

.btn-clear:hover {
  background-color: #f1f5f9;
  color: #0f172a;
  border-color: #94a3b8;
}

button:active {
  transform: scale(0.98);
}

/* --- Validation Hints Styles --- */
input:invalid:not(:placeholder-shown) {
  border-color: #ef4444;
  background-color: #fef2f2;
}
</style>

