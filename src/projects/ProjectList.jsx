import { useState } from 'react';
import { Project } from './Project';
import ProjectCard from './ProjectCard';
import ProjectForm from './ProjectForm';

function ProjectList({ projects, onSave }) {
  const [projectBeingEdited, setProjectBeingEdited] = useState(null);

  const handleEdit = (project) => {
    setProjectBeingEdited(project);
  };

  const cancelEditing = () => {
    setProjectBeingEdited(null);
  };

  if (!projects) {
    return <div>Error: No projects data received</div>;
  }
  
  if (projects.length === 0) {
    return <div>No projects available</div>;
  }

  const items = projects.map(project => (
    <div key={project.id} className="cols-sm">
      {projectBeingEdited && projectBeingEdited.id === project.id ? (
        <ProjectForm
          project={project}  // Pass the project to the form
          onSave={onSave}
          onCancel={cancelEditing}
        />
      ) : (
        <ProjectCard project={project} onEdit={handleEdit} />
      )}
    </div>
  ));
  
  return <div className="row">{items}</div>;
}

export default ProjectList;