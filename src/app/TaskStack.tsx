import React, { useState, useEffect } from "react";
import Task, { TaskData } from "./Task";

import NewTask from "./NewTask";
import Header from "./Header";


const TaskStack: React.FC = () => {
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch("https://localhost:8443/api/v1/task");
        if (!res.ok) throw new Error("Failed to fetch tasks");
        const data = await res.json();
        // Map API response to TaskData
        const mapped: TaskData[] = (Array.isArray(data) ? data : data?.content || []).map((item: TaskData) => ({
          id: item.id,
          name: item.name,
          description: item.description,
          completed: item.completed,
          priority: item.priority,
          scheduledDate: item.scheduledDate
        }));
        setTasks(mapped);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const toggleComplete = (idx: number) => {
    setTasks((prev) =>
      prev.map((task, i) =>
        i === idx ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const [page, setPage] = useState(1);
  const tasksPerPage = 5;
  const totalPages = Math.ceil(tasks.length / tasksPerPage);
  const startIdx = (page - 1) * tasksPerPage;
  const endIdx = startIdx + tasksPerPage;
  const pagedTasks = tasks.slice(startIdx, endIdx);

  const handlePrev = () => setPage((p) => Math.max(1, p - 1));
  const handleNext = () => setPage((p) => Math.min(totalPages, p + 1));

  const boxWidth = 350 + 70;

  if (loading) return <div>Loading...</div>;
  if (error) return <div style={{ color: 'red' }}>Error: {error}</div>;

  const handleAddTask = (task: { title: string; description: string; priority: TaskData["priority"]; scheduledDate: Date | null }) => {
    setTasks(prev => [
      {
        id: Math.random().toString(36).slice(2),
        name: task.title,
        description: task.description,
        completed: false,
        priority: task.priority,
        scheduledDate: task.scheduledDate ? task.scheduledDate.toISOString() : undefined
      },
      ...prev
    ]);
  };

  return (
    <>
      <Header />
  <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", justifyContent: "center", width: "60%", gap: 100 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24, alignItems: "center", padding: 32 }}>
          {pagedTasks.map((task, idx) => (
            <Task key={startIdx + idx} data={task} onToggle={() => toggleComplete(startIdx + idx)} boxWidth={boxWidth} />
          ))}
          <div style={{ marginTop: 24, display: 'flex', gap: 16, alignItems: 'center' }}>
            <button onClick={handlePrev} disabled={page === 1} style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #ccc', background: page === 1 ? '#eee' : '#fff', cursor: page === 1 ? 'not-allowed' : 'pointer' }}>Prev</button>
            <span>Page {page} of {totalPages}</span>
            <button onClick={handleNext} disabled={page === totalPages} style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #ccc', background: page === totalPages ? '#eee' : '#fff', cursor: page === totalPages ? 'not-allowed' : 'pointer' }}>Next</button>
          </div>
        </div>
        <NewTask onAdd={handleAddTask} />
      </div>
    </>
  );
};

export default TaskStack;
