import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { taskService } from "../services/taskService";
import TaskTable from "../components/TaskTable";
import { CheckSquare, Clock, Play, AlertCircle, Plus } from "lucide-react";

export default function Home() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    // Load tasks on mount
    const loadedTasks = taskService.getTasks();
    setTasks(loadedTasks);
  }, []);

  // Compute stats
  const stats = React.useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === "Completed").length;
    const inProgress = tasks.filter((t) => t.status === "In Progress").length;
    const highPriority = tasks.filter((t) => t.priority === "High").length;
    
    return { total, completed, inProgress, highPriority };
  }, [tasks]);

  return (
    <div className="animate-fade-in">
      {/* Header and Welcome */}
      <div 
        style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "2rem",
          flexWrap: "wrap",
          gap: "1rem"
        }}
      >
        <div>
          <h1 style={{ fontSize: "2.25rem", fontWeight: 800, letterSpacing: "-0.5px" }}>Task Workspace</h1>
          <p style={{ color: "var(--text-secondary)", marginTop: "0.25rem" }}>
            Monitor, organize, and prioritize your team's workflow in real-time.
          </p>
        </div>
        <Link to="/create" className="btn btn-primary" id="create-task-dashboard-btn">
          <Plus size={18} />
          <span>New Task</span>
        </Link>
      </div>

      {/* Summary Grid */}
      <div className="summary-grid animate-slide-up">
        {/* Total Tasks */}
        <div className="summary-card glass-panel" style={{ borderLeft: "4px solid var(--info)" }}>
          <div className="summary-info">
            <h3>Total Tasks</h3>
            <p>{stats.total}</p>
          </div>
          <div className="summary-icon" style={{ background: "var(--info-bg)", color: "var(--info)" }}>
            <CheckSquare size={24} />
          </div>
        </div>

        {/* In Progress Tasks */}
        <div className="summary-card glass-panel" style={{ borderLeft: "4px solid var(--primary)" }}>
          <div className="summary-info">
            <h3>In Progress</h3>
            <p>{stats.inProgress}</p>
          </div>
          <div className="summary-icon" style={{ background: "rgba(110, 68, 255, 0.15)", color: "var(--primary)" }}>
            <Play size={24} />
          </div>
        </div>

        {/* Completed Tasks */}
        <div className="summary-card glass-panel" style={{ borderLeft: "4px solid var(--success)" }}>
          <div className="summary-info">
            <h3>Completed</h3>
            <p>{stats.completed}</p>
          </div>
          <div className="summary-icon" style={{ background: "var(--success-bg)", color: "var(--success)" }}>
            <CheckSquare size={24} style={{ color: "var(--success)" }} />
          </div>
        </div>

        {/* High Priority Tasks */}
        <div className="summary-card glass-panel" style={{ borderLeft: "4px solid var(--danger)" }}>
          <div className="summary-info">
            <h3>High Priority</h3>
            <p>{stats.highPriority}</p>
          </div>
          <div className="summary-icon" style={{ background: "var(--danger-bg)", color: "var(--danger)" }}>
            <AlertCircle size={24} />
          </div>
        </div>
      </div>

      {/* Main Table Panel */}
      <div className="glass-panel animate-slide-up" style={{ padding: "1.5rem" }}>
        <div 
          style={{ 
            marginBottom: "1.5rem", 
            display: "flex", 
            alignItems: "center", 
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "0.5rem"
          }}
        >
          <h2 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Active Tasks Directory</h2>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 500 }}>
            {tasks.length} {tasks.length === 1 ? "task" : "tasks"} total
          </span>
        </div>
        
        <TaskTable tasks={tasks} />
      </div>
    </div>
  );
}
