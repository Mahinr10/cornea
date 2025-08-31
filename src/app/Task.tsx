
import { Rating } from "primereact/rating";


export enum TaskPriority {
  HIGH = "HIGH",
  MEDIUM = "MEDIUM",
  LOW = "LOW"
}

type TaskData = {
  id: string;  
  name: string;
  description: string;
  completed: boolean;
  scheduledDate?: string;
  priority: TaskPriority;
};

interface TaskProps {
  data: TaskData;
  onToggle: () => void;
  boxWidth?: number;
}

const Task: React.FC<TaskProps> = ({ data, onToggle, boxWidth }) => {
  // Map priority to number of stars
  let stars = 1;
  if (data.priority === TaskPriority.HIGH) stars = 3;
  else if (data.priority === TaskPriority.MEDIUM) stars = 2;

  return (
    <div
      style={{
        width: boxWidth || 350,
        minHeight: 140,
        background: data.completed ? "#22c55e" : "#2563eb",
        color: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
        padding: 24,
        position: "relative",
        transition: "background 0.2s",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
      }}
    >
      <div style={{ fontSize: 20, fontWeight: 600, marginBottom: 8 }}>{data.name}</div>
      <div style={{ fontSize: 16, opacity: 0.9, marginBottom: 32 }}>{data.description}</div>
      {/* Star rating for priority */}
      <div style={{ position: "absolute", left: 16, bottom: 16 }}>
        <Rating value={stars} readOnly cancel={false} stars={3} />
      </div>
      <button
        onClick={onToggle}
        style={{
          position: "absolute",
          bottom: 16,
          right: 16,
          background: "#fff",
          color: data.completed ? "#22c55e" : "#2563eb",
          border: "none",
          borderRadius: 8,
          padding: "8px 16px",
          fontWeight: 500,
          cursor: "pointer",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
          transition: "color 0.2s, background 0.2s",
        }}
      >
        Complete
      </button>
    </div>
  );
};

export type { TaskData };
export default Task;
