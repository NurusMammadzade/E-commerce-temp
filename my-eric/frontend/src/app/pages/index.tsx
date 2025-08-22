import HeroSection from "../components/HeroSection";
import { useEffect, useState } from "react";

export default function Home() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/items")
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error("API error:", err));
  }, []);

  return (
    <div>
      <h1>Backend-dən gələn datalar:</h1>
      <ul>
        {items.map((item, idx) => (
          <li key={idx}>{item.name}</li>
        ))}
      </ul>
    </div>
  );
}
