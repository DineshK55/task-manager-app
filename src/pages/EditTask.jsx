import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useForm } from "../hooks/useForm";
import { taskService } from "../services/taskService";
import { ArrowLeft, Check, AlertTriangle, Inbox } from "lucide-react";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  // Initial values placeholder
  const initialValues = {
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    dueDate: ""
  };

  // Validation function
  const validate = (values) => {
    const errors = {};
    const todayStr = new Date().toISOString().split("T")[0];

    if (!values.title || values.title.trim() === "") {
      errors.title = "Task title is required.";
    } else if (values.title.length < 3) {
      errors.title = "Title must be at least 3 characters.";
    }

    if (values.description && values.description.length > 500) {
      errors.description = "Description cannot exceed 500 characters.";
    }

    if (!values.dueDate) {
      errors.dueDate = "Due date is required.";
    } else if (task && values.dueDate < todayStr && values.dueDate !== task.dueDate) {
      // Allow saving past due dates if they were already there, but block setting a new date in the past
      errors.dueDate = "Due date cannot be in the past.";
    }

    if (!values.status) {
      errors.status = "Status is required.";
    }

    if (!values.priority) {
      errors.priority = "Priority is required.";
    }

    return errors;
  };

  // Submit callback
  const onSubmit = (values) => {
    taskService.updateTask(id, values);
    navigate("/");
  };

  // Initialize custom hook
  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setValues
  } = useForm(initialValues, validate, onSubmit);

  // Load task
  useEffect(() => {
    const loadedTask = taskService.getTask(id);
    if (loadedTask) {
      setTask(loadedTask);
      setValues({
        title: loadedTask.title,
        description: loadedTask.description || "",
        status: loadedTask.status,
        priority: loadedTask.priority,
        dueDate: loadedTask.dueDate
      });
    }
    setLoading(false);
  }, [id, setValues]);

  if (loading) {
    return (
      <div style={{ textAlign: "center", padding: "4rem" }}>
        <p style={{ color: "var(--text-secondary)" }}>Loading task details...</p>
      </div>
    );
  }

  if (!task) {
    return (
      <div className="animate-fade-in" style={{ maxWidth: "600px", margin: "4rem auto" }}>
        <div className="glass-panel empty-state">
          <Inbox size={48} />
          <h3>Task Not Found</h3>
          <p>We could not find the task you are trying to edit. It may have been deleted or the ID is invalid.</p>
          <Link to="/" className="btn btn-primary" id="not-found-back-btn">
            <ArrowLeft size={16} />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: "800px", margin: "0 auto" }}>
      {/* Back link */}
      <Link to="/" className="nav-link" style={{ display: "inline-flex", width: "fit-content", marginBottom: "1.5rem" }} id="back-to-dashboard-edit-btn">
        <ArrowLeft size={16} />
        <span>Back to Dashboard</span>
      </Link>

      {/* Form Card */}
      <div className="glass-panel animate-slide-up">
        <div className="form-header">
          <h2>Edit Task</h2>
          <p>Update the fields below to modify this task's specifications.</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            {/* Title */}
            <div className="form-field form-span-full">
              <label htmlFor="title" className="form-label">Task Title *</label>
              <input
                id="title"
                name="title"
                type="text"
                className={`text-input ${touched.title && errors.title ? "form-field-error" : ""}`}
                placeholder="e.g. Design authentication workflow"
                value={values.title}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              {touched.title && errors.title && (
                <div className="error-msg" id="edit-title-error">
                  <AlertTriangle size={14} />
                  <span>{errors.title}</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="form-field form-span-full">
              <label htmlFor="description" className="form-label">Description</label>
              <textarea
                id="description"
                name="description"
                className={`textarea-input ${touched.description && errors.description ? "form-field-error" : ""}`}
                placeholder="Provide details about the steps, scope, or context for this task..."
                value={values.description}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              {touched.description && errors.description && (
                <div className="error-msg" id="edit-description-error">
                  <AlertTriangle size={14} />
                  <span>{errors.description}</span>
                </div>
              )}
            </div>

            {/* Status */}
            <div className="form-field">
              <label htmlFor="status" className="form-label">Status *</label>
              <select
                id="status"
                name="status"
                className={`select-input ${touched.status && errors.status ? "form-field-error" : ""}`}
                value={values.status}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
              {touched.status && errors.status && (
                <div className="error-msg" id="edit-status-error">
                  <AlertTriangle size={14} />
                  <span>{errors.status}</span>
                </div>
              )}
            </div>

            {/* Priority */}
            <div className="form-field">
              <label htmlFor="priority" className="form-label">Priority *</label>
              <select
                id="priority"
                name="priority"
                className={`select-input ${touched.priority && errors.priority ? "form-field-error" : ""}`}
                value={values.priority}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
              {touched.priority && errors.priority && (
                <div className="error-msg" id="edit-priority-error">
                  <AlertTriangle size={14} />
                  <span>{errors.priority}</span>
                </div>
              )}
            </div>

            {/* Due Date */}
            <div className="form-field">
              <label htmlFor="dueDate" className="form-label">Due Date *</label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                className={`text-input ${touched.dueDate && errors.dueDate ? "form-field-error" : ""}`}
                value={values.dueDate}
                onChange={handleChange}
                onBlur={handleBlur}
                required
              />
              {touched.dueDate && errors.dueDate && (
                <div className="error-msg" id="edit-duedate-error">
                  <AlertTriangle size={14} />
                  <span>{errors.dueDate}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <Link to="/" className="btn btn-secondary" id="cancel-edit-btn">Cancel</Link>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
              id="submit-edit-btn"
            >
              <Check size={18} />
              <span>Save Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
