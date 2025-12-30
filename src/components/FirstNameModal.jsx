import { useState } from "react";
import "../styles/FirstNameModal.css";

export default function FirstNameModal({ initialName, onSubmit }) {
  const [name, setName] = useState(initialName || "");

  return (
    <div className="modal-backdrop">
      <div className="modal-box">
        <h2>Welcome 👋</h2>
        <p>Please confirm your first name</p>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="First name"
        />

        <button onClick={() => onSubmit(name)}>Continue</button>
      </div>
    </div>
  );
}
