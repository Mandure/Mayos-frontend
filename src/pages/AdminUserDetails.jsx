import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function AdminUserDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = useState(null);

  const BACKEND_URL = "http://localhost:5000";

  useEffect(() => {
    axios
      .get(`${BACKEND_URL}/api/auth/user/${id}`, { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!user) return <p>Loading...</p>;

  return (
    <div className="admin-user-page">

      <button onClick={() => navigate(-1)} className="back-btn">
        ← Back
      </button>

      <div className="admin-user-card">
        <h2>{user.name}</h2>
        <p><b>Email:</b> {user.email}</p>
        <p><b>Role:</b> {user.role}</p>
        <p><b>ID:</b> {user._id}</p>
      </div>

    </div>
  );
}
