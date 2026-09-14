import { useState, useEffect } from 'react'
import Navbar from './components/navbar'
import { v4 as uuidv4 } from 'uuid';


function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [show, setshow] = useState(true)

  useEffect(() => {
    const todostring = localStorage.getItem("todos")
    if (todostring) {
      const parsed = JSON.parse(todostring)
      if (Array.isArray(parsed)) {
        setTodos(parsed)
      }
    }
  }, [])

  const savetols = (param) => {
    localStorage.setItem("todos", JSON.stringify(param))
  }

  const togglefinished = (e) => { 
    setshow(!show)
   }

  const handleedit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo)
    let newtodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newtodos)
    savetols(newtodos)
  }

  const handledelete = (e, id) => {

    // console.log(`this id is ${id}`)
    let newtodos = todos.filter(item => {
      return item.id !== id
    })
    setTodos(newtodos);
    savetols(newtodos);
  }

  const handleadd = () => {
    const newTodos = [...todos, { id: uuidv4(), todo, iscompleted: false }]
    setTodos(newTodos)
    setTodo("")
    savetols(newTodos)
  }

  const handlechange = (e) => {
    setTodo(e.target.value)
    // savetols()
  }
  const handlecheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item => {
      return item.id === id
    })
    let newtodos = [...todos]
    newtodos[index].iscompleted = !newtodos[index].iscompleted;
    setTodos(newtodos);
    savetols(newtodos);
  }

  return (
    <>
      <Navbar />
      <div className="md:cont m-5 bg-red-200 rounded-xl p-5 md:w-1/2 mx-auto ">
      <div className="font-bold text-center text-xl mb-1.5">iTask-Manage your todos at one place</div>
        <div className="addtodo">
          <h2 className=" font-bold">
            Add a ToDo </h2>
          <input onChange={handlechange} value={todo} type="text" className="text w-2/3 bg-white rounded-xl" />
          
          <button onClick={handleadd} disabled={todo.length<1} className='cursor-pointer disabled:bg-red-400 bg-red-400 hover:bg-red-500 m-2 px-2 rounded-xl font-bold'>Add</button>
        </div>

        <div>
        <input className='mr-2' onChange={togglefinished} type="checkbox" checked={show} />Show finished
          <h2 className='font-bold mt-5'>Your ToDOs</h2>
        </div>

        <div className="todos">
          {todos.length === 0 && <div className='m-5'>no ToDos to display</div>}
          {todos.map(item => {

            return (show || !item.iscompleted) && <div key={item.id} className="todo flex items-center w-full justify-between">
              <div className='flex gap-5'>
                <input
                  onChange={handlecheckbox}
                  type="checkbox"
                  checked={item.iscompleted}
                  name={item.id}
                />
                <div className={item.iscompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="btn flex h-full ">
                <button onClick={(e) => { handleedit(e, item.id) }} className='cursor-pointer bg-red-400 hover:bg-red-500 m-2 px-2 rounded-xl font-bold'>Edit</button>
                <button onClick={(e) => { handledelete(e, item.id) }} className='cursor-pointer bg-red-400 hover:bg-red-500 m-2 px-2 rounded-xl font-bold'>Delete</button>
              </div>
            </div>
          })}
        </div>

      </div>
    </>
  )
}

export default App
