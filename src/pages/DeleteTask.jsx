import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { taskService } from "../services/taskService";
import { ArrowLeft, Trash2, AlertTriangle, Inbox } from "lucide-react";

export default function DeleteTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedTask = taskService.getTask(id);
    if (loadedTask) {
      setTask(loadedTask);
    }
    setLoading(false);
  }, [id]);

  const handleDelete = () => {
    taskService.deleteTask(id);
    navigate("/");
  };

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
          <p>The task you are trying to delete does not exist, or has already been removed.</p>
          <Link to="/" className="btn btn-primary" id="delete-not-found-back-btn">
            <ArrowLeft size={16} />
            <span>Return to Dashboard</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fade-in" style={{ maxWidth: "600px", margin: "2rem auto" }}>
      {/* Back Link */}
      <Link to="/" className="nav-link" style={{ display: "inline-flex", width: "fit-content", marginBottom: "1.5rem" }} id="back-to-dashboard-delete-btn">
        <ArrowLeft size={16} />
        <span>Cancel and Go Back</span>
      </Link>

      {/* Confirmation Panel */}
      <div className="glass-panel delete-confirm-box animate-slide-up">
        <div className="delete-warning-icon">
          <AlertTriangle size={32} />
        </div>

        <h2 style={{ fontSize: "1.5rem", fontWeight: 700, marginBottom: "0.5rem" }}>Delete Task?</h2>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
          Are you sure you want to delete this task? This action is permanent and cannot be undone.
        </p>

        {/* Task Preview Card */}
        <div className="delete-task-preview">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.5rem" }}>
            <span style={{ fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: "var(--text-muted)" }}>
              Task Details
            </span>
            <span 
              className={`badge ${
                task.priority === "High" 
                  ? "badge-priority-high" 
                  : task.priority === "Medium"
                  ? "badge-priority-medium"
                  : "badge-priority-low"
              }`}
            >
              {task.priority} Priority
            </span>
          </div>
          <h4>{task.title}</h4>
          <p>{task.description || "No description provided."}</p>
          <div style={{ marginTop: "1rem", display: "flex", justifyContent: "space-between", fontSize: "0.85rem", color: "var(--text-muted)" }}>
            <span>Due Date: <strong style={{ color: "var(--text-primary)" }}>{task.dueDate}</strong></span>
            <span>Status: <strong style={{ color: "var(--text-primary)" }}>{task.status}</strong></span>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" }}>
          <Link to="/" className="btn btn-secondary" style={{ flex: 1 }} id="cancel-delete-btn">
            No, Keep Task
          </Link>
          <button 
            onClick={handleDelete} 
            className="btn btn-danger" 
            style={{ flex: 1 }}
            id="confirm-delete-btn"
          >
            <Trash2 size={18} />
            <span>Yes, Delete Task</span>
          </button>
        </div>
      </div>
    </div>
  );
}
