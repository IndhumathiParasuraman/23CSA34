function App() {
  const notifications = [
    {
      id: 1,
      type: "Placement",
      message: "Google Placement Drive",
      timestamp: "2026-06-30 10:00 AM",
    },
    {
      id: 2,
      type: "Placement",
      message: "Amazon Hiring",
      timestamp: "2026-06-29 09:00 AM",
    },
    {
      id: 3,
      type: "Result",
      message: "Mid-Sem Results Published",
      timestamp: "2026-06-28 03:00 PM",
    },
    {
      id: 4,
      type: "Event",
      message: "Hackathon Registration Open",
      timestamp: "2026-06-27 11:00 AM",
    },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Top 10 Priority Notifications</h1>

      {notifications.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "5px",
          }}
        >
          <h3>{item.type}</h3>
          <p>{item.message}</p>
          <p>{item.timestamp}</p>
        </div>
      ))}
    </div>
  );
}

export default App;