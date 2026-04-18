import Navbar from "../components/Navbar";
import { useState } from "react";
import API from "../api/api";

function StudentDashboard() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    try {
      await API.post("/project/upload", formData);
      alert("Uploaded successfully");
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <>
      <Navbar />
      <h2>Student Dashboard</h2>

      <input
        placeholder="Project title"
        onChange={(e) => setTitle(e.target.value)}
      /><br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      /><br />

      <button onClick={upload}>Upload</button>
    </>
  );
}

export default StudentDashboard;