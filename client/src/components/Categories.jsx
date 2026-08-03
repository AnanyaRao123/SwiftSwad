function Categories() {
  const categories = [
    "🍕 Pizza",
    "🍔 Burger",
    "🍟 Snacks",
    "🥤 Drinks",
    "🍝 Pasta",
    "🍰 Desserts"
  ];

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "15px",
        flexWrap: "wrap",
        padding: "30px"
      }}
    >
      {categories.map((category) => (
        <button
          key={category}
          style={{
            padding: "10px 18px",
            borderRadius: "20px",
            border: "none",
            background: "#ff5722",
            color: "white",
            cursor: "pointer"
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Categories;