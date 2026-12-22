
const API_URL = import.meta.env.VITE_API_URL

// GET
export const getTodos = async () => {
    const response = await fetch(`${API_URL}/todos`)
    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.message)
    }

    return result.data
}

// POST
export const createTodo = async (todo) => {
    const response = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
    })

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.message)
    }

    return result.data
}

// PUT
export const updateTodo = async (id, todo) => {
    const response = await fetch(`${API_URL}/todos/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(todo)
    })

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.message)
    }

    return result.data
}

// DELETE
export const deleteTodo = async (id) => {
    const response = await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE"
    })

    const result = await response.json()

    if (!response.ok) {
        throw new Error(result.message)
    }

    return result.data
}
