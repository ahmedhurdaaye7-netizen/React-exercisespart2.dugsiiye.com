import { useReducer, useState } from "react"
import './App.css';

const initialState = []
const reducer = (state, action) => {
    switch (action.type) {

        case 'add':
            return [...state, action.payload]
        case 'toggle':
            return state.map((todo) => todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo)
        case 'delete':
            return state.filter((todo) => todo.id !== action.payload)
        default:
            return state

    }

}

function TodoApp() {
    const [state, dispatch] = useReducer(reducer, initialState)
    const [text, setText] = useState('')

    const handleAdd = () => {

        if (text.trim()) {


            const newTodo = {
                id: Date.now(),
                text,
                completed: false
            }

            dispatch({ type: 'add', payload: newTodo })
            setText('')


        }

    }

    return (
        <div className="container">
            <div className="box-section">
                <h2 className="title">todoApp</h2>
                <input type="text" placeholder="Add Anew To-Do" onChange={(e) => setText(e.target.value)}
                    value={text}
                />
                <button className="add-btn" onClick={handleAdd}>add</button>
                
                    {
                        state?.map((todo) => (
                    
                                <div key={todo.id} className="div-btn">
                                    <button
                                        className="completed-btn"

                                        style={{
                                            textDecoration: todo.completed ? 'line-through' : 'none',
                                            color: todo.completed ? 'red' : 'black'
                                        }}

                                        onClick={() => dispatch({ type: 'toggle', payload: todo.id })}


                                    >

                                        {todo.text}

                                    </button>
                                    <button onClick={() => dispatch({ type: 'delete', payload: todo.id })}>delete</button>

                                </div>


                            
                        ))}

                



            </div>



        </div>
    )



}
export default TodoApp;