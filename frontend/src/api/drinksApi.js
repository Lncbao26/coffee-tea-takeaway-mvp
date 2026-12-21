import axiosClient from './axiosClient'

export async function getDrinks() {
  const { data } = await axiosClient.get('/api/drinks')
  return data
}

export async function createDrink(drink) {
  const { data } = await axiosClient.post('/api/drinks', drink)
  return data
}

export async function updateDrink(id, drink) {
  const { data } = await axiosClient.put(`/api/drinks/${id}`, drink)
  return data
}

export async function deleteDrink(id) {
  const { data } = await axiosClient.delete(`/api/drinks/${id}`)
  return data
}