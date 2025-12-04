import { useState } from 'react';
import { Project } from './Project';

function ProjectForm({
  project: initialProject,
  onSave,
  onCancel,
}) {
  const [project, setProject] = useState(initialProject);
  // Add errors state
  const [errors, setErrors] = useState({
    name: '',
    description: '',
    budget: '',
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!isValid()) return;  // Don't save if form is invalid
    onSave(project);
  };

  const handleChange = (event) => {
    const { type, name, value, checked } = event.target;
    let updatedValue = type === 'checkbox' ? checked : value;

    if (type === 'number') {
      updatedValue = Number(updatedValue);
    }

    const change = {
      [name]: updatedValue,
    };

    setProject((p) => {
      const updatedProject = new Project({ ...p, ...change });
      // Validate after each change
      setErrors(() => validate(updatedProject));
      return updatedProject;
    });
  };

  // Add validate function
  function validate(project) {
    let errors = { name: '', description: '', budget: '' };
    if (project.name.length === 0) {
      errors.name = 'Name is required';
    }
    if (project.name.length > 0 && project.name.length < 3) {
      errors.name = 'Name needs to be at least 3 characters.';
    }
    if (project.description.length === 0) {
      errors.description = 'Description is required.';
    }
    if (project.budget === 0) {
      errors.budget = 'Budget must be more than $0.';
    }
    return errors;
  }

  // Add isValid function
  function isValid() {
    return (
      errors.name.length === 0 &&
      errors.description.length === 0 &&
      errors.budget.length === 0
    );
  }

  return (
    <form className="input-group vertical" onSubmit={handleSubmit}>
      <label htmlFor="project-name">Project Name</label>
      <input
        type="text"
        id="project-name"
        name="name"
        placeholder="enter name"
        value={project.name}
        onChange={handleChange}
        autoComplete="on"
      />
      {/* Add error display for name */}
      {errors.name.length > 0 && (
        <div className="card error">
          <p>{errors.name}</p>
        </div>
      )}

      <label htmlFor="project-description">Project Description</label>
      <textarea
        id="project-description"
        name="description"
        placeholder="enter description"
        value={project.description}
        onChange={handleChange}
        autoComplete="on"
      />
      {/* Add error display for description */}
      {errors.description.length > 0 && (
        <div className="card error">
          <p>{errors.description}</p>
        </div>
      )}

      <label htmlFor="project-budget">Project Budget</label>
      <input
        type="number"
        id="project-budget"
        name="budget"
        placeholder="enter budget"
        value={project.budget}
        onChange={handleChange}
        autoComplete="on"
      />
      {/* Add error display for budget */}
      {errors.budget.length > 0 && (
        <div className="card error">
          <p>{errors.budget}</p>
        </div>
      )}

      <label htmlFor="project-active">Active?</label>
      <input
        type="checkbox"
        id="project-active"
        name="isActive"
        checked={project.isActive}
        onChange={handleChange}
      />
      
      <div className="input-group">
        <button type="submit" className="primary bordered medium">Save</button>
        <span />
        <button type="button" className="bordered medium" onClick={onCancel}>
          cancel
        </button>
      </div>
    </form>
  );
}

export default ProjectForm;