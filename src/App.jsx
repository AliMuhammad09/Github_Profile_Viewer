import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [githubUserName, setGithubUserName] = useState("");
  const [userObj, setUserObj] = useState({});
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const searchUser = async () => {
    if (!githubUserName) {
      setErrorMsg("Please enter a valid username!");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setUserObj({});

    try {
      const response = await axios.get(
        `https://api.github.com/users/${githubUserName}`
      );
      setUserObj(response.data);
    } catch (error) {
      setErrorMsg("User not found or an error occurred!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>GitHub Profile Viewer</h1>
      <input
        type="text"
        placeholder="Enter Github Username"
        onChange={(e) => setGithubUserName(e.target.value)}
      />
      <br />
      <button onClick={searchUser}>Get</button>

      {errorMsg && <div className="error-box">{errorMsg}</div>}
      {loading && <div className="loader"></div>}

      {!loading && userObj.avatar_url && (
        <div className="profile">
          <img src={userObj.avatar_url} width={120} height={120} alt="Avatar" />
          <h2>{userObj.name || "No Name Available"}</h2>
          <p>{userObj.bio || "No bio available."}</p>
        </div>
      )}
    </div>
  );
}

export default App;

