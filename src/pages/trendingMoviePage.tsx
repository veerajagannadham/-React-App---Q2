;
import { getTrendingMovies } from "../api/tmdb-api";
import PageTemplate from "../components/templateMovieListPage";
import { useQuery } from "react-query";
import Spinner from "../components/spinner";

const TrendingMoviesPage = () => {
  const { data, error, isLoading, isError } = useQuery(
    "trending",
    getTrendingMovies
  );

  if (isLoading) return <Spinner />;
  if (isError) {
    return (
      <h1>
        {error instanceof Error ? error.message : "An unknown error occurred"}
      </h1>
    );
  }

  const movies = data?.results || [];

  return (
    <PageTemplate
      title="Trending Movies"
      movies={movies}
      action={() => null} // Dummy action that does nothing
    />
  );
};

export default TrendingMoviesPage;