import MoviesModel from '../models/movies.models.js';

class MoviesController {
    async register(req, res) {
        try {
            const { title, year, director, gender } = req.body;

            if (!title || !year || !director || !gender) {
                return res.status(400).json({ error: 'Required fields are missing' });
            }

            const { insertId } = await MoviesModel.create({
                title,
                year,
                director,
                gender,
            });

            return res.status(201).json({
                message: 'Movie Created Successfully',
                data: {
                    id: insertId,
                    title,
                    year,
                    director,
                    gender,
                }
            });
        } catch (error) {
            console.log('Error in MoviesController.register:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async show(req, res) {
        try {
            const existingMovies = await MoviesModel.show();
            if (existingMovies.length === 0) {
                return res.status(400).json({ error: 'No movies found' })
            }

            return res.status(200).json({
                message: 'Movies obtained Successfully',
                data: existingMovies
            })
        } catch (error) {
            console.log('Error in MoviesController.show:', error);
            return res.status(500).json({ error: 'Internal Server Error' });
        }
    }

    async update(req, res) {
        try {
            const { title, year, director, gender } = req.body;
            const id = req.params.id;

            // Validaciones básicas
            if (!title || !year || !director || !gender || !id || isNaN(id)) {
                return res.status(400).json({ error: "Required fields are missing" });
            }

            const existingMovie = await MoviesModel.findById(id);
            if (!existingMovie) {
                return res.status(409).json({ error: "Movie not found" });
            }

            const existingMovieTitle = await MoviesModel.findByTitle(title);
            if (existingMovieTitle && existingMovieTitle.id !== parseInt(id)) {
                return res.status(400).json({ error: "There is already a movie with that title" });
            }

            // Comprobación de cambios
            if (
                existingMovie.title === title &&
                existingMovie.year === year &&
                existingMovie.director === director &&
                existingMovie.gender === gender
            ) {
                return res.status(200).json({
                    message: "No changes detected",
                    data: existingMovie,
                });
            }

            const updatedMovie = await MoviesModel.update(id, { title, year, director, gender });

            return res.status(200).json({
                message: "Movie updated successfully",
                data: updatedMovie,
            });
        } catch (error) {
            console.log("Error in MoviesController.update:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }

    async delete(req, res) {
        try {
            const id = req.params.id;

            if (!id || isNaN(id)) {
                return res
                    .status(400)
                    .json({ error: "The ID parameter is required and must be a number" });
            }

            const existingMovie = await MoviesModel.findById(id);
            if (!existingMovie) {
                return res.status(409).json({ error: "Movie not found" });
            }

            const deletedMovie = await MoviesModel.delete(id);

            return res.status(200).json(deletedMovie);
        } catch (error) {
            console.log("Error in MoviesController.delete:", error);
            return res.status(500).json({ error: "Internal Server Error" });
        }
    }
}

export default new MoviesController();