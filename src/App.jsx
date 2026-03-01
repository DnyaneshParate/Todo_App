import Navbar from './Components/Navbar'
import './App.css'
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';
import { FaRegEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

uuidv4(); 

function App() {

    const [todo , setTodo] = useState("");
    const [showFinished,setShowFinished] = useState(false);

    // ✅ Lazy load from LocalStorage (fix for refresh clearing)
    const [todos , setTodos] = useState(() => {
        const stored = localStorage.getItem("todos");
        return stored ? JSON.parse(stored) : [];
    });

    // ✅ Auto save whenever todos change
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const handleEdit = (id) =>{
        let index = todos.findIndex(item=>{
            return item.id === id;
        })
        let newTodos = [...todos];
        let text = newTodos[index].todo;
        console.log(text)
        setTodo(text);
        handleDelete(id);
    }

    const handleDelete = (id) =>{
        let newTodos = todos.filter( item=>{
            return item.id!== id;
        })
        setTodos(newTodos);
    }

    const handleAddTodo = () =>{
        if(todo.length === 0)
        {
            return;
        }
        setTodos([...todos, {id: uuidv4(), todo , isCompleted : false}]);
        setTodo("");
        console.log(todos);
    }

    const handleCheckbox = (e) =>{
        let id = e.target.name;
        let index = todos.findIndex(item =>{
            return item.id === id;
        })
        let newTodos = [...todos];
        newTodos[index].isCompleted = !newTodos[index].isCompleted;
        setTodos(newTodos);
    }   

    const toggleFinish = (e) =>{
        setShowFinished(!showFinished);
    }

  return (
    <>
        <Navbar/>
        <div className="container md:w-[65vw] text-white mx-auto bg-slate-500 text-center m-7 rounded-lg p-5 min-h-[80vh]">
            <div className="addTodo my-6 flex justify-between">
                <h3 className='text-xl font-bold'>Add Todo</h3>
                <div>
                    <input
                        type="text"
                        placeholder='enter todo here...'
                        value={todo}
                        onChange={(e)=> setTodo(e.target.value)}
                        className='bg-white outline-none w-[130px] md:w-[20vw] text-black p-1 pl-2 rounded-bl-sm rounded-tl-sm'
                    />
                    <button
                        onClick={handleAddTodo}
                        className='bg-slate-800 font-bold p-1 rounded-br-sm rounded-tr-sm cursor-pointer outline-none'
                    >
                        Save
                    </button>
                </div>
            </div>

            <div className='border-gray-200 border-1'></div>

            {(todos.length === 0)?<></>:<div className=" showCompleted gap-2.5 flex m-2 items-center">
                <input onChange={toggleFinish} checked={showFinished} type="checkbox" />
                Show Completed task
            </div>}

            <h2 className='font-bold text-2xl my-2'>
                {(todos.length === 0)?<>Currently there are no todos..</>:<>Your Todos</>}
            </h2>

            <div className="todoBlock">
                {todos.map(e =>{
                    return (showFinished || !e.isCompleted) && 
                        <div
                            key={e.id}
                            className="todo rounded-lg flex bg-white text-black py-3 mb-4 px-4 justify-between items-center"
                        >
                            <div className='flex gap-2.5 items-center'>
                                <input
                                    name={e.id}
                                    onChange={handleCheckbox}
                                    type="checkbox"
                                    checked={e.isCompleted}
                                />
                                <div className={`text-lg md:text-xl font-semibold ${e.isCompleted?"line-through":""}`}>
                                    {e.todo}
                                </div>
                            </div> 

                            <div className="btns flex gap-2">
                                <button
                                    onClick={()=>{handleEdit(e.id)}}
                                    className='bg-gray-800 text-white cursor-pointer p-2 md:p-3 font-semibold rounded-sm'
                                >
                                    <FaRegEdit />
                                </button>

                                <button
                                    onClick={()=> {handleDelete(e.id)}}
                                    className='bg-gray-800 text-white cursor-pointer p-2 md:p-3 font-semibold rounded-sm'
                                >
                                    <MdDelete />

                                </button>
                            </div>
                        </div>
                })}
            </div>
        </div>
    </>
  )
}

export default App