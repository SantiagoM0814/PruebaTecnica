import { connect } from "../config/db/connectMySql.js";

class MoviesModel {
    static async create({ title, year, director, gender }) {
        try {
            const sqlQuery = "INSERT INTO movies (title, year, director, gender) VALUES (?,?,?,?);";
            const [result] = await connect.query(sqlQuery, [title, year, director, gender]);

            return { insertId: result.insertId };
        } catch (error) {
            console.error('Error in MoviesModal.create: ', error);
            throw error;
        }
    }

    static async show() {
        try {
            const sqlQuery = "SELECT * FROM movies ORDER BY id";
            const [movies] = await connect.query(sqlQuery);

            // Iterar sobre cada película y agregar la imagen desde una API pública
            const moviesWithImages = await Promise.all(
                movies.map(async (movie) => {
                    // Aquí usamos una API pública de ejemplo para obtener imágenes por título
                    const apiUrl = `https://www.omdbapi.com/?t=${encodeURIComponent(movie.title)}&apikey=73e88f7a`;

                    let imageUrl = null;
                    try {
                        const response = await fetch(apiUrl);
                        const data = await response.json();
                        if (data.Poster && data.Poster !== "N/A") {
                            imageUrl = data.Poster;
                        }
                    } catch (error) {
                        console.error(`Error obteniendo imagen para ${movie.title}:`, error);
                    }

                    return {
                        ...movie,
                        image: imageUrl
                    };
                })
            );

            return moviesWithImages;

        } catch (error) {
            console.error("Error al obtener las películas:", error);
            throw error;
        }
    }

    static async update(id, { title, year, director, gender }) {
        try {
            const sqlQuery = "UPDATE movies SET title = ?, year = ?, director = ?, gender = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?";
            const [result] = await connect.query(sqlQuery, [title, year, director, gender, id]);

            if (result.affectedRows === 0) return null;

            return await this.findById(id);
        } catch (error) {
            console.log('Error in MoviesModel.update:', error);
            throw error;
        }
    }

    static async delete(id) {
        try {
            const sqlQuery = "DELETE FROM movies WHERE id = ?";
            const [result] = await connect.query(sqlQuery, [id]);

            if (result.affectedRows === 0) return null;

            return { message: 'Movie deleted successfully', deletedId: id };
        } catch (error) {
            console.log('Error in MoviesModel.delete:', error);
            throw error;
        }
    }
}

export default MoviesModel;