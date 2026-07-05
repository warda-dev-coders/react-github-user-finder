import { useState } from "react";
import useGitHubUser from "../hooks/useGitHubUser";
import GitHubCard from "./GitHubCard";

function SearchBar() {
  const [username, setUsername] = useState("");
  const [searchUser, setSearchUser] = useState("");

  const { user, loading, error } = useGitHubUser(searchUser);

  const handleSearch = () => {
    if (!username.trim()) return;

    setSearchUser(username.trim());
  };

  return (
    <div className="container">
      <h1>GitHub User Finder</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Enter GitHub username..."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <button onClick={handleSearch}>Search</button>
      </div>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {user && <GitHubCard user={user} />}
    </div>
  );
}

export default SearchBar;