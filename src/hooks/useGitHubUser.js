import { useEffect, useState } from "react";

function useGitHubUser(username) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!username) return;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://api.github.com/users/${username}`
        );

        if (response.status === 404) {
          throw new Error("User not found");
        }

        if (response.status === 403) {
          throw new Error(
            "GitHub API rate limit exceeded. Please try again later."
          );
        }

        const data = await response.json();

        setUser(data);
      } catch (err) {
        setUser(null);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [username]);

  return {
    user,
    loading,
    error,
  };
}

export default useGitHubUser;