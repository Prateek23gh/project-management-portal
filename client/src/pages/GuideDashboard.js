import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../api/api";

function GuideDashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await API.get("/project/all");
      setProjects(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const download = (path) => {
    window.open(`http://localhost:5000/${path}`);
  };

  return (
    <>
      <Navbar />
      <h2>Guide Dashboard</h2>

      {projects.map((p) => (
        <div key={p._id}>
          <h3>{p.title}</h3>
          <button onClick={() => download(p.file_path)}>
            Download
          </button>
        </div>
      ))}
    </>
  );
}

export default GuideDashboard;