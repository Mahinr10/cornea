import React from "react";

const Header: React.FC = () => {
  return (
    <header style={{
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "20px 40px",
      background: "#1e293b",
      color: "#fff",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.08)",
      marginBottom: 32,
    }}>
      <div style={{ fontWeight: 700, fontSize: 28, letterSpacing: 1 }}>Team Rocket</div>
      <nav style={{ display: "flex", gap: 32 }}>
        <div style={{
          fontWeight: 600,
          fontSize: 18,
          borderBottom: "3px solid #2563eb",
          color: "#2563eb",
          paddingBottom: 4,
          cursor: "pointer"
        }}>Home</div>
        <div style={{
          fontWeight: 600,
          fontSize: 18,
          color: "#fff",
          opacity: 0.8,
          paddingBottom: 4,
          cursor: "pointer"
        }}>Profile</div>
      </nav>
    </header>
  );
};

export default Header;
