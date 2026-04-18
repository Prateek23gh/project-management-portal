function ProjectCard({ project, onDownload }) {
  return (
    <div className="card">
      <h3>{project.title}</h3>
      <button onClick={() => onDownload(project.file_path)}>
        Download
      </button>
    </div>
  );
}

export default ProjectCard;