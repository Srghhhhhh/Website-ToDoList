
import { useState, useEffect } from 'react'
import TodoForm from './components/TodoForm'
import LihatDetail from './components/LihatDetail'
import {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo
} from './api'
import './App.css'

function App() {
    const [todos, setTodos] = useState([])
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [editingTodo, setEditingTodo] = useState(null)
    const [detailId, setDetailId] = useState(null)
    const [loading, setLoading] = useState(true)

    // GET
    useEffect(() => {
        async function fetchTodos() {
            try {
                const data = await getTodos()

                setTodos(
                    data.map(todo => ({
                        ...todo,
                        id: Number(todo.id)
                    }))
                )
            } catch (error) {
                alert(error.message)
            } finally {
                setLoading(false)
            }
        }

        fetchTodos()
    }, [])

    // POST
    async function handleAdd(todo) {
        const data = await createTodo(todo)

        const newTodo = {
            ...data,
            id: Number(data.id)
        }

        setTodos(prev => [...prev, newTodo])
        setIsModalOpen(false)
    }

    // DELETE
    async function handleDelete(id) {
        try {
            await deleteTodo(id)

            setTodos(prev =>
                prev.filter(todo => Number(todo.id) !== Number(id))
            )

            if (detailId === id) {
                setDetailId(null)
            }
        } catch (error) {
            alert(error.message)
        }
    }

    // Detail
    function handleSee(id) {
        setDetailId(prev => prev === id ? null : id)
    }

    // Buka modal edit
    function handleUpdate(todo) {
        setEditingTodo(todo)
        setDetailId(null)
        setIsModalOpen(true)
    }

    // PUT
    async function handleSaveUpdate(todoBaru) {
        const data = await updateTodo(todoBaru.id, {
            title: todoBaru.title,
            deskripsi: todoBaru.deskripsi,
            status: todoBaru.status,
            prioritas: todoBaru.prioritas,
            deadline: todoBaru.deadline
        })

        const updatedTodo = {
            ...data,
            id: Number(data.id)
        }

        setTodos(prev =>
            prev.map(todo =>
                Number(todo.id) === updatedTodo.id
                    ? updatedTodo
                    : todo
            )
        )

        setEditingTodo(null)
        setIsModalOpen(false)
    }

    return (
        <>
            <h1>Todo List</h1>

            <div className="tombol-tambah-todo">
                <button onClick={() => {
                    setEditingTodo(null)
                    setIsModalOpen(true)
                }}>
                    Tambah Todo
                </button>
            </div>

            <div className="judulkolom">
                <h2>Title</h2>
                <h2>Status</h2>
                <h2>Prioritas</h2>
                <h2>Deadline</h2>
                <h2>Aksi</h2>
            </div>

            <div className="daftartodo">
                {loading ? (
                    <p>Memuat data tugas...</p>
                ) : todos.length === 0 ? (
                    <p>Belum ada tugas.</p>
                ) : (
                    todos.map(todo => (
                        <div key={todo.id}>
                            <div className="list">
                                <p>{todo.title}</p>
                                <p>{todo.status}</p>
                                <p>{todo.prioritas}</p>
                                <p>{todo.deadline || '-'}</p>

                                <div className="tombol-aksi">
                                    <button onClick={() => {
                                        const yakin = window.confirm(
                                            "Apakah kamu yakin ingin menghapus list ini?"
                                        )

                                        if (yakin) {
                                            handleDelete(todo.id)
                                        }
                                    }}>
                                        Hapus
                                    </button>

                                    <button onClick={() => handleSee(todo.id)}>
                                        {detailId === todo.id
                                            ? 'Tutup'
                                            : 'Lihat Detail'}
                                    </button>
                                </div>
                            </div>

                            {detailId === todo.id && (
                                <LihatDetail
                                    todo={todo}
                                    onClose={() => setDetailId(null)}
                                    onUpdate={() => handleUpdate(todo)}
                                />
                            )}
                        </div>
                    ))
                )}
            </div>

            {isModalOpen && (
                <TodoForm
                    onAdd={handleAdd}
                    onUpdate={handleSaveUpdate}
                    initialData={editingTodo}
                    onClose={() => {
                        setIsModalOpen(false)
                        setEditingTodo(null)
                    }}
                />
            )}
        </>
    )
}

export default App
