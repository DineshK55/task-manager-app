import React, { useState, useMemo, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Edit2,
  Trash2,
  Inbox,
  CheckCircle2,
  Clock,
  Play,
  AlertCircle,
  AlertTriangle,
  ArrowDownCircle,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

export default function TaskTable({ tasks }) {
  // State for search, filter, sort, and pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  
  const [sortField, setSortField] = useState("dueDate");
  const [sortDirection, setSortDirection] = useState("asc"); // 'asc' | 'desc'
  
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Reset page when search or filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter, priorityFilter, itemsPerPage]);

  // Priority weights for intelligent sorting
  const priorityWeights = {
    "High": 3,
    "Medium": 2,
    "Low": 1
  };

  // Status weights for intelligent sorting
  const statusWeights = {
    "Completed": 3,
    "In Progress": 2,
    "Pending": 1
  };

  // Filter, search, and sort tasks
  const processedTasks = useMemo(() => {
    let result = [...tasks];

    // 1. Search Query filter (matches title and description)
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(query) ||
          (t.description && t.description.toLowerCase().includes(query))
      );
    }

    // 2. Status filter
    if (statusFilter !== "All") {
      result = result.filter((t) => t.status === statusFilter);
    }

    // 3. Priority filter
    if (priorityFilter !== "All") {
      result = result.filter((t) => t.priority === priorityFilter);
    }

    // 4. Sort fields
    if (sortField) {
      result.sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];

        // Custom weights for sorting priority
        if (sortField === "priority") {
          valA = priorityWeights[a.priority] || 0;
          valB = priorityWeights[b.priority] || 0;
        }
        
        // Custom weights for sorting status
        if (sortField === "status") {
          valA = statusWeights[a.status] || 0;
          valB = statusWeights[b.status] || 0;
        }

        // Handle string comparison (case-insensitive)
        if (typeof valA === "string" && typeof valB === "string") {
          return sortDirection === "asc"
            ? valA.localeCompare(valB)
            : valB.localeCompare(valA);
        }

        // Handle numeric/date comparison
        if (valA < valB) return sortDirection === "asc" ? -1 : 1;
        if (valA > valB) return sortDirection === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [tasks, searchQuery, statusFilter, priorityFilter, sortField, sortDirection]);

  // Pagination calculations
  const totalItems = processedTasks.length;
  const totalPages = Math.ceil(totalItems / itemsPerPage) || 1;
  
  // Safe bounds check for page count
  const activePage = Math.min(currentPage, totalPages);
  
  const startIndex = (activePage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const paginatedTasks = processedTasks.slice(startIndex, endIndex);

  // Toggle sort field
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Helper icons for statuses
  const getStatusBadge = (status) => {
    switch (status) {
      case "Completed":
        return (
          <span className="badge badge-status-completed">
            <CheckCircle2 size={13} />
            Completed
          </span>
        );
      case "In Progress":
        return (
          <span className="badge badge-status-inprogress">
            <Play size={13} />
            In Progress
          </span>
        );
      case "Pending":
      default:
        return (
          <span className="badge badge-status-pending">
            <Clock size={13} />
            Pending
          </span>
        );
    }
  };

  // Helper icons for priority
  const getPriorityBadge = (priority) => {
    switch (priority) {
      case "High":
        return (
          <span className="badge badge-priority-high">
            <AlertCircle size={13} />
            High
          </span>
        );
      case "Medium":
        return (
          <span className="badge badge-priority-medium">
            <AlertTriangle size={13} />
            Medium
          </span>
        );
      case "Low":
      default:
        return (
          <span className="badge badge-priority-low">
            <ArrowDownCircle size={13} />
            Low
          </span>
        );
    }
  };

  // Render sorting arrows
  const renderSortIndicator = (field) => {
    if (sortField !== field) {
      return <ArrowUpDown size={14} className="sort-icon-muted" style={{ opacity: 0.4 }} />;
    }
    return sortDirection === "asc" ? (
      <ArrowUp size={14} className="sort-icon-active" />
    ) : (
      <ArrowDown size={14} className="sort-icon-active" />
    );
  };

  return (
    <div className="w-full">
      {/* Filters Panel */}
      <div className="table-controls animate-fade-in">
        <div className="search-wrapper">
          <Search size={18} />
          <input
            id="task-search-input"
            type="text"
            className="search-input"
            placeholder="Search task title or description..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <select
            id="status-filter-select"
            className="select-input"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by Status"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <select
            id="priority-filter-select"
            className="select-input"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            aria-label="Filter by Priority"
          >
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>

          <select
            id="items-per-page-select"
            className="select-input"
            value={itemsPerPage}
            onChange={(e) => setItemsPerPage(Number(e.target.value))}
            aria-label="Items per page"
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
          </select>
        </div>
      </div>

      {/* Table Section */}
      <div className="table-wrapper animate-slide-up">
        {paginatedTasks.length > 0 ? (
          <table className="task-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => handleSort("title")}>
                  <div className="th-content">
                    Title {renderSortIndicator("title")}
                  </div>
                </th>
                <th className="sortable" onClick={() => handleSort("status")}>
                  <div className="th-content">
                    Status {renderSortIndicator("status")}
                  </div>
                </th>
                <th className="sortable" onClick={() => handleSort("priority")}>
                  <div className="th-content">
                    Priority {renderSortIndicator("priority")}
                  </div>
                </th>
                <th className="sortable" onClick={() => handleSort("dueDate")}>
                  <div className="th-content">
                    Due Date {renderSortIndicator("dueDate")}
                  </div>
                </th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginatedTasks.map((task) => (
                <tr key={task.id}>
                  <td>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ fontWeight: 600, fontSize: "1rem" }}>{task.title}</span>
                      <span 
                        style={{ 
                          fontSize: "0.85rem", 
                          color: "var(--text-secondary)", 
                          marginTop: "0.25rem",
                          display: "-webkit-box",
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden"
                        }}
                      >
                        {task.description || "No description provided."}
                      </span>
                    </div>
                  </td>
                  <td>{getStatusBadge(task.status)}</td>
                  <td>{getPriorityBadge(task.priority)}</td>
                  <td>
                    <span style={{ fontSize: "0.9rem", color: "var(--text-secondary)", fontWeight: 500 }}>
                      {task.dueDate}
                    </span>
                  </td>
                  <td>
                    <div className="action-links">
                      <Link 
                        to={`/edit/${task.id}`} 
                        className="btn-icon edit-btn" 
                        title="Edit Task"
                        aria-label={`Edit task ${task.title}`}
                      >
                        <Edit2 size={15} />
                      </Link>
                      <Link 
                        to={`/delete/${task.id}`} 
                        className="btn-icon delete-btn" 
                        title="Delete Task"
                        aria-label={`Delete task ${task.title}`}
                      >
                        <Trash2 size={15} />
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <Inbox size={48} />
            <h3>No Tasks Found</h3>
            <p>We couldn't find any tasks matching your filters. Try clearing your search query or selecting other filters.</p>
            {(searchQuery || statusFilter !== "All" || priorityFilter !== "All") && (
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("All");
                  setPriorityFilter("All");
                }} 
                className="btn btn-secondary"
                id="reset-filters-btn"
              >
                Reset Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalItems > 0 && (
        <div className="pagination-container animate-fade-in">
          <div className="pagination-info">
            Showing <span>{startIndex + 1}</span> to <span>{endIndex}</span> of <span>{totalItems}</span> tasks
          </div>

          <div className="pagination-controls-group">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={activePage === 1}
              className="btn-page"
              aria-label="Previous Page"
              id="prev-page-btn"
            >
              <ChevronLeft size={16} />
            </button>
            
            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`btn-page ${activePage === pageNum ? "active" : ""}`}
                aria-label={`Go to page ${pageNum}`}
              >
                {pageNum}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={activePage === totalPages}
              className="btn-page"
              aria-label="Next Page"
              id="next-page-btn"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
