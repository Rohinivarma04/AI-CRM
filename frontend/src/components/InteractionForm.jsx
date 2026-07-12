import { useState } from "react";
import API from "../api/api";

function InteractionForm() {
  const [doctorName, setDoctorName] = useState("");
  const [hospital, setHospital] = useState("");
  const [date, setDate] = useState("");
  const [interactionType, setInteractionType] = useState("");
  const [discussion, setDiscussion] = useState("");
  const [followupDate, setFollowupDate] = useState("");

  const handleSave = async () => {
    try {
      const response = await API.post("/save", {
        doctor_name: doctorName,
        hospital: hospital,
        date: date,
        interaction_type: interactionType,
        discussion: discussion,
        followup_date: followupDate,
      });

      alert(response.data.message);

      // Clear form
      setDoctorName("");
      setHospital("");
      setDate("");
      setInteractionType("");
      setDiscussion("");
      setFollowupDate("");

    } catch (error) {
      console.log(error);
      alert("Error saving interaction!");
    }
  };

  return (
    <div
      style={{
        width: "450px",
        margin: "30px auto",
        padding: "20px",
        border: "1px solid lightgray",
        borderRadius: "10px",
      }}
    >
      <h2>Log Interaction</h2>

      <input
        type="text"
        placeholder="Doctor Name"
        value={doctorName}
        onChange={(e) => setDoctorName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Hospital Name"
        value={hospital}
        onChange={(e) => setHospital(e.target.value)}
      />

      <br /><br />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />

      <br /><br />

      <select
        value={interactionType}
        onChange={(e) => setInteractionType(e.target.value)}
      >
        <option value="">Interaction Type</option>
        <option>Visit</option>
        <option>Call</option>
        <option>Email</option>
      </select>

      <br /><br />

      <textarea
        rows="5"
        cols="40"
        placeholder="Discussion"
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

      <button onClick={handleSave}>
        Save Interaction
      </button>
    </div>
  );
}

export default InteractionForm;