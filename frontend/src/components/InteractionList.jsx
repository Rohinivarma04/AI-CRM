import { useEffect, useState } from "react";
import API from "../api/api";

function InteractionList() {
  const [interactions, setInteractions] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [doctorName, setDoctorName] = useState("");
  const [hospital, setHospital] = useState("");
  const [date, setDate] = useState("");
  const [interactionType, setInteractionType] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [followupDate, setFollowupDate] = useState("");

  const loadInteractions = async () => {
    const response = await API.get("/interactions");
    setInteractions(response.data);
  };

  useEffect(() => {
    loadInteractions();
  }, []);

  const startEdit = (item) => {
    setEditingId(item.id);
    setDoctorName(item.doctor_name);
    setHospital(item.hospital);
    setDate(item.date);
    setInteractionType(item.interaction_type);
    setDiscussion(item.discussion);
    setFollowupDate(item.followup_date);
  };

  const updateInteraction = async () => {
    await API.put(`/interactions/${editingId}`, {
      doctor_name: doctorName,
      hospital: hospital,
      date: date,
      interaction_type: interactionType,
      discussion: discussion,
      followup_date: followupDate,
    });

    alert("Interaction Updated Successfully!");

    setEditingId(null);

    loadInteractions();
  };

  return (
    <div
      style={{
        width: "700px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid lightgray",
        borderRadius: "10px",
      }}
    >
      <h2>Saved Interactions</h2>

      {editingId && (
        <>
          <h3>Edit Interaction</h3>

          <input
            type="text"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
            placeholder="Doctor Name"
          />
          <br /><br />

          <input
            type="text"
            value={hospital}
            onChange={(e) => setHospital(e.target.value)}
            placeholder="Hospital"
          />
          <br /><br />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <br /><br />

          <input
            type="text"
            value={interactionType}
            onChange={(e) => setInteractionType(e.target.value)}
            placeholder="Interaction Type"
          />
          <br /><br />

          <textarea
            rows="4"
            cols="40"
            value={discussion}
            onChange={(e) => setDiscussion(e.target.value)}
          />
          <br /><br />

          <input
            type="date"
            value={followupDate}
            onChange={(e) => setFollowupDate(e.target.value)}
          />
          <br /><br />

          <button onClick={updateInteraction}>
            Update Interaction
          </button>

          <hr />
        </>
      )}

      {interactions.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{item.doctor_name}</h3>

          <p><b>Hospital:</b> {item.hospital}</p>

          <p><b>Date:</b> {item.date}</p>

          <p><b>Type:</b> {item.interaction_type}</p>

          <p><b>Discussion:</b> {item.discussion}</p>

          <p><b>Follow Up:</b> {item.followup_date}</p>

          <button onClick={() => startEdit(item)}>
            Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default InteractionList;