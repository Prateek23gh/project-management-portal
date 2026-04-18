import { useState } from "react";
import API from "../api/api";

function FileUpload() {
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  const upload = async () => {
    const formData = new FormData();
    formData.append("title", title);
    formData.append("file", file);

    await API.post("/project/upload", formData);
    alert("Uploaded!");
  };

  return (
    <div className="card">
      <h3>Upload Project</h3>

      <input
        placeholder="Project Title"
        onChange={(e) => setTitle(e.target.value)}
      /><br />

      <input
        type="file"
        onChange={(e) => setFile(e.target.files[0])}
      /><br />

      <button onClick={upload}>Upload</button>
    </div>
  );
}

export default FileUpload;