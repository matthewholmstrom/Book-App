import React from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Messaging from "../components/Messaging";

export default function InboxPage() {
  return (
    <div className="dashboard-page">
      <Header />
      <div className="dashboard-container">
        <Sidebar />
        <main className="dashboard-content">
          <Messaging />
        </main>
      </div>
    </div>
  );
}