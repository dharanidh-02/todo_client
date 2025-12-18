import React, { useState } from 'react'

const TodoList = () => {
    const [todo, setTodo] = useState('');
    const [todos, setTodos] = useState([]);

    const addTodo = () => {
        if (todo.trim()) {
            setTodos([...todos, todo]);
            setTodo('');
        }
    }

    return (
        <div style={{ 
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white'
        }}>
            {/* Header */}
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '20px',
                borderBottom: '1px solid rgba(255,255,255,0.2)'
            }}>
                <h2>Todo App</h2>
                <button style={{
                    padding: '8px 16px',
                    backgroundColor: 'rgba(255,255,255,0.2)',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '6px',
                    cursor: 'pointer'
                }}>
                    Sign In
                </button>
            </div>
            
            {/* Main Content */}
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '40px 20px'
            }}>
                <h1>Todo List</h1>
            
            <div style={{ marginBottom: '20px' }}>
                <input 
                    type="text" 
                    placeholder="Enter todo" 
                    value={todo}
                    onChange={(e) => setTodo(e.target.value)}
                    style={{ padding: '10px', margin: '10px', width: '300px' }} 
                />
                <button 
                    onClick={addTodo}
                    style={{ padding: '10px 20px', backgroundColor: '#1976d2', color: 'white', border: 'none', borderRadius: '4px' }}
                >
                    Add Todo
                </button>
            </div>

            <div style={{ width: '100%', maxWidth: '500px' }}>
                <h3>Your Todos:</h3>
                {todos.length > 0 ? (
                    todos.map((item, index) => (
                        <div key={index} style={{ 
                            backgroundColor: 'rgba(255,255,255,0.1)', 
                            padding: '10px', 
                            margin: '5px 0', 
                            borderRadius: '4px' 
                        }}>
                            {item}
                        </div>
                    ))
                ) : (
                    <p>No todos yet. Add one above!</p>
                )}
            </div>
            </div>
        </div>
    )
}

export default TodoList