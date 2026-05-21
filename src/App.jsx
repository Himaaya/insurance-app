import { useState, useEffect } from "react";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const [policies, setPolicies] = useState(() => {
    const stored = localStorage.getItem("policies");
    return stored ? JSON.parse(stored) : [];
  });

  const [form, setForm] = useState({
    name: "",
    policy: "",
    premium: "",
  });

  const [editIndex, setEditIndex] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("none");
  const [toast, setToast] = useState("");

  
  useEffect(() => {
    localStorage.setItem("policies", JSON.stringify(policies));
  }, [policies]);

  
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.policy || !form.premium) {
      setError("All fields required!");
      return;
    }

    if (isNaN(form.premium)) {
      setError("Premium must be numeric!");
      return;
    }

    let updated = [...policies];

    const newPolicy = {
      ...form,
      premium: Number(form.premium),
      id: editIndex !== null ? policies[editIndex].id : Date.now(),
    };

    if (editIndex !== null) {
      updated[editIndex] = newPolicy;
    } else {
      updated.push(newPolicy);
    }

    setPolicies(updated);
    setShowModal(false);
    setEditIndex(null);
    setForm({ name: "", policy: "", premium: "" });
    setError("");

    
    setToast("✅ Policy saved!");
    setTimeout(() => setToast(""), 2000);
  };

  const handleDelete = (index) => {
    if (window.confirm("Delete this policy?")) {
      const updated = policies.filter((_, i) => i !== index);
      setPolicies(updated);

      setToast("🗑️ Deleted!");
      setTimeout(() => setToast(""), 2000);
    }
  };

  const handleEdit = (index) => {
    setForm(policies[index]);
    setEditIndex(index);
    setShowModal(true);
  };

  
  const filteredPolicies = policies
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sort === "high") return b.premium - a.premium;
      if (sort === "low") return a.premium - b.premium;
      return 0;
    });

  const totalRevenue = policies.reduce(
    (sum, p) => sum + p.premium,
    0
  );

  return (
    <div className="container">
      {}
      <div className="header">
        <h1>💼 Insurance Dashboard</h1>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      {}
      <div className="stats">
        <div>Total Policies: {policies.length}</div>
        <div>Total Revenue: ₹{totalRevenue}</div>
      </div>

      {}
      <div className="controls">
        <input
          placeholder="Search..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="none">Sort</option>
          <option value="high">High Premium</option>
          <option value="low">Low Premium</option>
        </select>

        <button onClick={() => setShowModal(true)}>+ Add</button>
      </div>

      {}
      <div className="card-container">
        {filteredPolicies.length === 0 ? (
          <p className="empty">No policies found</p>
        ) : (
          filteredPolicies.map((p, index) => (
            <div className="card" key={p.id}>
              <img
                src="https://cdn-icons-png.flaticon.com/512/2920/2920349.png"
                className="icon"
              />
              <h2>{p.name}</h2>
              <p>{p.policy}</p>
              <h3>₹{p.premium}</h3>

              <div className="card-btns">
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      {}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <h2>{editIndex !== null ? "Edit" : "Add"} Policy</h2>

            {error && <p className="error">{error}</p>}

            <input
              name="name"
              placeholder="Name"
              value={form.name}
              onChange={handleChange}
            />
            <input
              name="policy"
              placeholder="Policy Number"
              value={form.policy}
              onChange={handleChange}
            />
            <input
              name="premium"
              placeholder="Premium"
              value={form.premium}
              onChange={handleChange}
            />

            <button onClick={handleSubmit}>Save</button>
            <button onClick={() => setShowModal(false)}>Cancel</button>
          </div>
        </div>
      )}

      {}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}