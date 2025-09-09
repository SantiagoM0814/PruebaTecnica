import { useState } from "react";
import axiosInstance from "../context/axiosInstance";
import { toast } from "react-toastify";
import { handleError } from "../helper/utils";
import Swal from "sweetalert2";

// Define los tipos de datos de películas
export interface Movie {
    id: number;
    title: string;
    year: number;
    director: string;
    gender: string;
    image?: string;
}

export const useMovieService = () => {
    const [loading, setLoading] = useState<boolean>(false);

    const apiMovies = {
        getMovies: async (): Promise<Movie[]> => {
            const { data } = await axiosInstance.get<Movie[]>("/movies");
            return data;
        },
        updateMovie: async (movie: Movie) => {
            const dataUpdate = { data: movie };
            await axiosInstance.put(`/movies/update/${movie.id}`, dataUpdate);
        },
        deleteMovie: async (movie: Movie) => {
            await axiosInstance.delete(`/movies/delete/${movie.id}`);
        },
    };

    const handleGetMovies = async () => {
        setLoading(true);
        toast.info("Cargando películas... 🎬⌛", { autoClose: 1000 });

        try {
            const movies: Movie[] = await apiMovies.getMovies();
            toast.success("¡Películas cargadas con éxito! 🎉", { autoClose: 1500 });
            return movies;
        } catch (error) {
            handleError(error, "Error al consultar las películas");
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateMovie = async (movie: Movie) => {
        setLoading(true);
        toast.info("Actualizando película... ⌛", { autoClose: 1000 });

        try {
            await apiMovies.updateMovie(movie);
            toast.success("¡Película actualizada con éxito! 🎉", { autoClose: 1500 });
        } catch (error) {
            handleError(error, "Error al actualizar la película");
        } finally {
            setLoading(false);
        }
    };

    const handleDeleteMovie = async (movie: Movie) => {
        setLoading(true);
        toast.info("Eliminando película... ⌛", { autoClose: 1000 });

        try {
            await apiMovies.deleteMovie(movie);
            toast.success("¡Película eliminada con éxito! 🎉", { autoClose: 1500 });
            return movie.id;
        } catch (error) {
            handleError(error, "Error al eliminar la película");
        } finally {
            setLoading(false);
        }
    };

    const confirmUpdate = async (movie: Movie): Promise<boolean> => {
        const result = await Swal.fire({
            title: "¿Estás seguro?",
            text: `¿Deseas actualizar la película: ${movie.title}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: `Actualizar película`,
            cancelButtonText: "Cancelar",
        });
        if (result.isConfirmed) {
            await handleUpdateMovie(movie);
            return true;
        }
        return false;
    };

    const confirmDelete = async (movie: Movie): Promise<number | undefined> => {
        const result = await Swal.fire({
            title: "¿Estás seguro?",
            text: `¿Deseas eliminar la película: ${movie.title}?`,
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: `Sí, eliminar película`,
            cancelButtonText: "Cancelar",
        });
        if (result.isConfirmed) return handleDeleteMovie(movie);
    };

    return {
        loading,
        handleGetMovies,
        confirmUpdate,
        confirmDelete,
    };
};
