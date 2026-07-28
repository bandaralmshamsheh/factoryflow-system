function MainLayout({ children }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f172a",
        color: "white",
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      {children}
    </div>
  );
}

export default MainLayout;
