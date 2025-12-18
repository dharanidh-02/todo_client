import React, { useState, useEffect } from 'react';
import { MdEdit, MdDelete, MdCheck, MdClose } from 'react-icons/md';
import axios from 'axios';

const SimpleTodo = () => {
  const [todos, setTodos] = useState([]);
  const [inputText, setInputText] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  const API_URL = 'https://todo-server-ec2-7pcd.onrender.com/csbs';

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get(`${API_URL}/gettodo`);
      setTodos(response.data);
    } catch (error) {
      console.error('Error fetching todos:', error);
    }
  };

  const addTodo = async () => {
    if (inputText.trim() !== '') {
      try {
        await axios.post(`${API_URL}/addtodo`, { todo: inputText });
        setInputText('');
        fetchTodos();
      } catch (error) {
        console.error('Error adding todo:', error);
      }
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API_URL}/deletetodo/${id}`);
      fetchTodos();
    } catch (error) {
      console.error('Error deleting todo:', error);
    }
  };

  const startEdit = (id, text) => {
    setEditingId(id);
    setEditText(text);
  };

  const saveEdit = async (id) => {
    if (editText.trim() !== '') {
      try {
        await axios.put(`${API_URL}/updatetodo/${id}`, { todo: editText });
        setEditingId(null);
        setEditText('');
        fetchTodos();
      } catch (error) {
        console.error('Error updating todo:', error);
      }
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  return (
    <div style={{ 
      backgroundColor: 'white', 
      minHeight: '100vh', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '600px', margin: '0 auto' }}>
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
          Simple Todo App
        </h1>
        
        <div style={{ 
          display: 'flex', 
          gap: '10px', 
          marginBottom: '30px' 
        }}>
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            placeholder="Enter your task..."
            style={{
              flex: 1,
              padding: '12px',
              fontSize: '16px',
              border: '2px solid #ddd',
              borderRadius: '5px',
              outline: 'none'
            }}
          />
          <button
            onClick={addTodo}
            style={{
              padding: '12px 20px',
              fontSize: '16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Add Todo
          </button>
        </div>

        <div>
          {todos.map(todo => (
            <div
              key={todo._id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '15px',
                marginBottom: '10px',
                backgroundColor: '#f8f9fa',
                border: '1px solid #e9ecef',
                borderRadius: '5px'
              }}
            >
              {editingId === todo._id ? (
                <div style={{ display: 'flex', flex: 1, gap: '10px', alignItems: 'center' }}>
                  <input
                    type="text"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && saveEdit(todo._id)}
                    style={{
                      flex: 1,
                      padding: '8px',
                      fontSize: '16px',
                      border: '2px solid #007bff',
                      borderRadius: '3px',
                      outline: 'none'
                    }}
                  />
                  <MdCheck 
                    onClick={() => saveEdit(todo._id)}
                    style={{
                      fontSize: '20px',
                      cursor: 'pointer',
                      color: '#28a745'
                    }}
                  />
                  <MdClose 
                    onClick={cancelEdit}
                    style={{
                      fontSize: '20px',
                      cursor: 'pointer',
                      color: '#6c757d'
                    }}
                  />
                </div>
              ) : (
                <>
                  <span style={{ fontSize: '16px', color: '#333', flex: 1 }}>
                    {todo.todo}
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <MdEdit 
                      onClick={() => startEdit(todo._id, todo.todo)}
                      style={{
                        fontSize: '20px',
                        cursor: 'pointer',
                        color: '#ffc107',
                        marginRight: '10px'
                      }}
                    />
                    <MdDelete 
                      onClick={() => deleteTodo(todo._id)}
                      style={{
                        fontSize: '20px',
                        cursor: 'pointer',
                        color: '#dc3545'
                      }}
                    />
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        {todos.length === 0 && (
          <p style={{ 
            textAlign: 'center', 
            color: '#666', 
            fontSize: '18px',
            marginTop: '50px'
          }}>
            No tasks yet. Add one above!
          </p>
        )}
      </div>
    </div>
  );
};

export default SimpleTodo;