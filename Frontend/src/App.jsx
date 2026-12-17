
import React, { useEffect, useState } from 'react'
import axios from 'axios'
const App = () => {

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [todos, setTodos] = useState([])
  const [editId, setEditId] = useState(null)


  async function fetchTodos() {
    try {
      axios.get('/todo/gettodo')
        .then((res) => setTodos(res.data.todos))
    } catch (error) {
      console.log(error)
    }
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    await axios.post('/todo/createtodo', { title, description })
    fetchTodos()
    setTitle('')
    setDescription('')
  }

  async function handleDelete(id) {
    try {
      await axios.delete(`/todo/deletetodo/${id}`)
      fetchTodos()
    } catch (error) {
      console.log(error)
    }
  }

  async function handleEdit(todos) {
    try {
      setEditId(todos._id)
      setTitle(todos.title)
      setDescription(todos.description)
    } catch (error) {
      console.log(error);
    }
  }

  async function handleUpdate(e) {
    e.preventDefault()

    try {
      await axios.patch(`/todo/updatetodo/${editId}`, {
        title,
        description
      })

      fetchTodos()
      setTitle('')
      setDescription('')
      setEditId(null)

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <section className='flex flex-col md:flex-row justify-between md:h-screen'>

      <div className='bg-amber-400 md:w-[35%] md:p-15 p-8 flex flex-col justify-center'>
        <form className='bg-amber-800 h-full justify-center flex flex-col rounded-lg md:p-8 p-5 gap-8' onSubmit={editId ? handleUpdate : handleSubmit}>

          <h1 className='text-4xl font-bold text-white'>Todo Application</h1>

          <div className='flex flex-col gap-7'>
            <input required className='bg-white px-7 py-4 text-lg outline-none rounded-full' value={title} onInput={(e) => setTitle(e.target.value)}
              type="text" placeholder='Enter your title' />

            <input required className='bg-white px-7 py-4 text-lg outline-none rounded-full' value={description} onInput={(e) => setDescription(e.target.value)}
              type="text" placeholder='Enter your description' />

            <label className="flex items-center gap-2 w-fit select-none">
              <input required
                type="checkbox"
                className="w-5 h-5 accent-blue-600 rounded border-gray-300 cursor-pointer" />
              <span className="text-white text-lg">Task complete</span>
            </label>

            <button className='bg-[#16A34A] px-7 py-4 text-lg outline-none rounded-full text-white font-medium cursor-pointer active:scale-95' type='submit'>{editId ? 'Update Todo' : 'Submit'}</button>

          </div>
        </form>
      </div>

      <div className='bg-amber-800 md:w-[65%] scrollbar-none overflow-auto scroll'>
        {todos.map((t) => (
          <div className='bg-amber-400 mx-7 my-5 px-5 py-3 flex flex-col lg:flex-row md:items-center items-start justify-between mt-6 rounded-lg' key={t._id}>
            <div className='flex flex-col gap-2'>
              <h1 className='text-2xl font-bold capitalize text-amber-800'>{t.title}</h1>
              <p className='text-gray-700'>{t.description}</p>
            </div>

            <div className='flex gap-5'>
              <button className='bg-green-600 px-6 py-2 rounded-full text-white cursor-pointer mt-3 md:mt-0 ' onClick={() => handleEdit(t)}>Edit
              </button>

              <button className='bg-[#DC2626] px-4 py-2 rounded-full text-white cursor-pointer mt-3 md:mt-0' onClick={() => handleDelete(t._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default App