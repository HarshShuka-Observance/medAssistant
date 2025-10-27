import React from "react";

export default function HealowEmbed() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-4">
      <h1 className="text-2xl font-semibold mb-4 text-gray-800">
        Healow Appointment Demo
      </h1>
       <a href="https://healow.com/apps/jsp/webview/pp/getwidget.jsp?practiceID=2876048" target="_blank" rel="noopener noreferrer">
  Open Healow Portal
</a>
      <iframe
        src="https://healow.com/apps/jsp/webview/pp/getwidget.jsp?practiceID=2876048"
        title="Healow Appointment Demo"
        width="100%"
        height="800"
        style={{
          border: "none",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          // maxWidth: "900px",
        }}
        allowFullScreen
      />
      <p className="mt-4 text-gray-500 text-sm text-center">
        (This is a demo embed using a placeholder practice ID — no real patient data.)
      </p>
    </div>
  );
}
