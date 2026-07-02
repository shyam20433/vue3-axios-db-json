import axios from "axios";

const api=axios.create({
  baseURL:"http://localhost:8080"
}
)
const apicall={
  async getNames(){
  const names=await api.get("/names")
  return names.data
},

async getName(id){
  const names=await api.get(`/names/${id}`)
  return names.data
},
async deleteName(id){
  const names=await api.delete(`/names/${id}`)
  return names.data
},

async addName(data){
  const names=await api.post("/names",data)
  return names.data
},

async updateName(id,data){
  const names=await api.put(`/names/${id}`,data)
  return names.data
}
}

export default apicall;
