
import pool from "../config/db.js";

// GET: Mengambil semua todo
export const getTodos = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM todos ORDER BY id ASC"
        );

        res.status(200).json({
            message: "Berhasil mengambil data tugas",
            data: result.rows
        });
    } catch (error) {
        console.error("GET ERROR:", error.message);

        res.status(500).json({
            message: "Gagal mengambil data tugas"
        });
    }
};

// POST: Menambahkan todo
export const createTodo = async (req, res) => {
    try {
        const {
            title,
            deskripsi,
            status,
            prioritas,
            deadline
        } = req.body;

        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                message: "Judul tugas wajib diisi"
            });
        }

        if (!status || !prioritas || !deadline) {
            return res.status(400).json({
                message: "Status, prioritas, dan deadline wajib diisi"
            });
        }

        const result = await pool.query(
            `INSERT INTO todos
            (title, deskripsi, status, prioritas, deadline)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING *`,
            [
                title.trim(),
                deskripsi || "",
                status,
                prioritas,
                deadline
            ]
        );

        res.status(201).json({
            message: "Tugas berhasil ditambahkan",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("POST ERROR:", error.message);

        res.status(500).json({
            message: "Gagal menambahkan tugas"
        });
    }
};

// PUT: Memperbarui todo
export const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            title,
            deskripsi,
            status,
            prioritas,
            deadline
        } = req.body;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "ID tugas tidak valid"
            });
        }

        if (
            title === undefined &&
            deskripsi === undefined &&
            status === undefined &&
            prioritas === undefined &&
            deadline === undefined
        ) {
            return res.status(400).json({
                message: "Tidak ada data yang diperbarui"
            });
        }

        if (title !== undefined &&
            (typeof title !== "string" || !title.trim())) {
            return res.status(400).json({
                message: "Judul tugas tidak valid"
            });
        }

        const result = await pool.query(
            `UPDATE todos
             SET title = COALESCE($1, title),
                 deskripsi = COALESCE($2, deskripsi),
                 status = COALESCE($3, status),
                 prioritas = COALESCE($4, prioritas),
                 deadline = COALESCE($5, deadline)
             WHERE id = $6
             RETURNING *`,
            [
                title !== undefined ? title.trim() : null,
                deskripsi ?? null,
                status ?? null,
                prioritas ?? null,
                deadline || null,
                Number(id)
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Tugas tidak ditemukan"
            });
        }

        res.status(200).json({
            message: "Tugas berhasil diperbarui",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("PUT ERROR:", error.message);

        res.status(500).json({
            message: "Gagal memperbarui tugas"
        });
    }
};

// DELETE: Menghapus todo
export const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;

        if (!Number.isInteger(Number(id)) || Number(id) <= 0) {
            return res.status(400).json({
                message: "ID tugas tidak valid"
            });
        }

        const result = await pool.query(
            "DELETE FROM todos WHERE id = $1 RETURNING *",
            [Number(id)]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Tugas tidak ditemukan"
            });
        }

        res.status(200).json({
            message: "Tugas berhasil dihapus",
            data: result.rows[0]
        });

    } catch (error) {
        console.error("DELETE ERROR:", error.message);

        res.status(500).json({
            message: "Gagal menghapus tugas"
        });
    }
};
