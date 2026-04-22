import { useEffect, useState } from "react";
import api from "../services/api";

function AdminOwnerApprovalsPage() {
  const [requests, setRequests] = useState([]);
  const [error, setError] = useState("");
  const [noteMap, setNoteMap] = useState({});

  const loadRequests = async () => {
    try {
      const { data } = await api.get("/admin/owner-requests");
      setRequests(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load owner approval requests");
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const handleReview = async (id, approvalStatus) => {
    setError("");

    try {
      await api.put(`/admin/owner-requests/${id}`, {
        approvalStatus,
        approvalNote: noteMap[id] || ""
      });
      loadRequests();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update approval status");
    }
  };

  return (
    <div className="page-stack">
      <section className="section-shell section-shell--hero">
        <div className="section-heading">
          <div>
            <p className="section-kicker">Approval Queue</p>
            <h1 className="page-title">Review owner-submitted parking decks before they go live.</h1>
          </div>
          <p className="helper-text">
            Admin decides which parking operators become visible to drivers in the public app.
          </p>
        </div>
      </section>

      <section className="section-shell">
        {error && <p className="message message--error">{error}</p>}
        {!requests.length && (
          <div className="empty-panel">
            <h3>No owner approval requests are waiting.</h3>
            <p>New owner submissions will appear here for review.</p>
          </div>
        )}

        <div className="approval-grid">
          {requests.map((request) => (
            <article className="request-card" key={request._id}>
              <div className="stack-card__top">
                <div>
                  <p className="section-kicker">Parking Deck Request</p>
                  <h3>{request.name}</h3>
                </div>
                <span className="status-badge status-badge--pending">Pending</span>
              </div>

              <div className="request-card__meta">
                <p>{request.address}</p>
                <p>{request.city}</p>
                <p>
                  Owner: {request.owner?.name} ({request.owner?.email})
                </p>
                <p>
                  Capacity: {request.availableSlots} / {request.totalSlots} slots free
                </p>
              </div>

              <textarea
                className="note-box"
                rows="4"
                placeholder="Add an internal approval or rejection note"
                value={noteMap[request._id] || ""}
                onChange={(event) =>
                  setNoteMap((current) => ({ ...current, [request._id]: event.target.value }))
                }
              />

              <div className="hero-actions">
                <button className="button" onClick={() => handleReview(request._id, "approved")}>
                  Approve Deck
                </button>
                <button
                  className="button button--ghost"
                  onClick={() => handleReview(request._id, "rejected")}
                >
                  Reject Request
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default AdminOwnerApprovalsPage;
