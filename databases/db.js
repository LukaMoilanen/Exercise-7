var data = [
    {
      "id": 1,
      "forename": "Roy",
      "surname": "Fielding"
    },
    {
      "id": 2,
      "forename": "Tim",
      "surname": "Berners-Lee"
    }
  ]

export const getAllData = () => data

export const getDataById = (id) => data.find(item => item.id === id)

export const createData = (item) => {
  const newId = data.length > 0 ? Math.max(...data.map(i => i.id)) + 1 : 1
  const newItem = { id: newId, ...item }
  data.push(newItem)
}

export const updateData = (id, newItem) => {
  const index = data.findIndex(i => i.id === id)
  if (index === -1) throw new Error('Item not found')
  data[index] = { id, ...newItem }
}

export const deleteData = (id) => {
  const index = data.findIndex(i => i.id === id)
  if (index === -1) throw new Error('Item not found')
  data.splice(index, 1)
}

export const searchData = (term) => {
  if (!term) return data
  return data.filter(i =>
    i.forename &&
    i.forename.toLowerCase().includes(term.toLowerCase())
  )
}