import React, { useState } from "react";
import { Rating } from "primereact/rating";
import { Calendar } from "primereact/calendar";
import { TaskPriority } from "./Task";

interface NewTaskProps {
  onAdd: (task: {
    title: string;
    description: string;
    priority: TaskPriority;
    scheduledDate: Date | null;
  }) => void;
}

const NewTask: React.FC<NewTaskProps> = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<TaskPriority>(TaskPriority.LOW);
  const [priorityStars, setPriorityStars] = useState(1);
  const [scheduledDate, setScheduledDate] = useState<Date | null>(new Date());

  // Map stars to priority
  const handlePriorityChange = (val: number) => {
    setPriorityStars(val);
    if (val === 3) setPriority(TaskPriority.HIGH);
    else if (val === 2) setPriority(TaskPriority.MEDIUM);
    else setPriority(TaskPriority.LOW);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const taskData = {
      name: title,
      description,
      completed: false,
      priority,
      scheduledDate: scheduledDate ? scheduledDate.toISOString() : undefined
    };
    try {
      const response = await fetch("https://localhost:8443/api/v1/task", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData)
      });
      console.log("Task added:", response);
    } catch (err) {
      // Optionally handle error
    }
    onAdd({ title, description, priority, scheduledDate });
    setTitle("");
    setDescription("");
    setPriority(TaskPriority.LOW);
    setPriorityStars(1);
    setScheduledDate(new Date());
  };

  return (
    <form onSubmit={handleSubmit} style={{
      background: "#f8fafc",
      borderRadius: 16,
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      padding: 32,
      minWidth: 350,
      maxWidth: 400,
      display: "flex",
      flexDirection: "column",
      gap: 18,
      marginLeft: 48
    }}>
      <label style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>Task Name</label>
      <input
        type="text"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 16 }}
        placeholder="Enter task name"
        required
      />
      <label style={{ fontWeight: 600, fontSize: 16, marginTop: 8, marginBottom: 4 }}>Description</label>
      <textarea
        value={description}
        onChange={e => setDescription(e.target.value)}
        style={{ padding: 10, borderRadius: 8, border: '1px solid #cbd5e1', fontSize: 16, minHeight: 80, resize: 'vertical' }}
        placeholder="Enter description"
      />
      <div style={{ display: 'flex', gap: 24, marginTop: 8 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <label style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>Priority</label>
          <Rating value={priorityStars} onChange={e => handlePriorityChange(e.value ?? 1)} stars={3} cancel={false} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <label style={{ fontWeight: 600, fontSize: 16, marginBottom: 4 }}>Scheduled Date</label>
          <Calendar
            value={scheduledDate}
            onChange={e => setScheduledDate(e.value as Date)}
            showIcon
            dateFormat="yy-mm-dd"
            style={{ width: '100%', background: '#FFFDD0', border: '1.5px solid mintcream', borderRadius: 8 }}
            inputStyle={{ background: '#FFFDD0', border: '1.5px solid mintcream', borderRadius: 8 }}
          />
        </div>
      </div>
      <button type="submit" style={{ marginTop: 18, background: '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 0', fontWeight: 600, fontSize: 18, cursor: 'pointer' }}>
        Add Task
      </button>
    </form>
  );
};

export default NewTask;
