import { useEffect, useState } from "react";
import { useMovieService } from "./movieService"; // 👈 tu servicio
import styles from "./movies.module.css"; // 👈 tu css de movies

export interface Movie {
    id: number;
    title: string;
    year: number;
    director: string;
    gender: string;
    image?: string;
}

const Movies = () => {
  const [moviesData, setMoviesData] = useState<Movie[] | undefined>([]);
  const { loading, handleGetMovies } = useMovieService();

  useEffect(() => {
      const fetchMovies = async () => {
        const data = await handleGetMovies();
      setMoviesData(data.data);
    };
    fetchMovies();
  }, []);

  if (loading) return <div style={{ marginTop: "125px" }}>Cargando películas...</div>;

  if (!moviesData || moviesData.length === 0) return <h2>No hay películas registradas</h2>;
  return (
    <main className={styles.cardMoviesContainer}>
      {moviesData.map((movie) => (
        <section className={styles.card} key={movie.id}>
          <aside className={styles.cardImageContainer}>
            <img
              src={movie.image || "/default-movie.jpg"}
              alt={movie.title}
              className={styles.cardImage}
            />
          </aside>
          <aside className={styles.cardContent}>
            <h3 className={styles.movieTitle}>{movie.title}</h3>
            <div className={styles.movieInfo}>
              <p><strong>Género:</strong> {movie.gender}</p>
              <p><strong>Director:</strong> {movie.director}</p>
              <p><strong>Año:</strong> {movie.year}</p>
            </div>
          </aside>
        </section>
      ))}
    </main>
  );
};

export default Movies;
