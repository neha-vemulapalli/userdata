import React, { useEffect, useState } from "react";

//form for adding/editing a user
//parameters with data for editing, function for cancel button, function for submission,boolean flag to disable inputs/buttons when submission in progress 
export default function UserForm({ initialData = null, onCancel, onSubmit, submitting = false }) {
  //hold and update as the user types
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  //error state for validation messages
  const [error, setError] = useState(null);

  //populate fields if editing a user
  useEffect(() => {
    if (initialData) {
      //if editing, populate with their data
      setName(initialData.name || "");
      setEmail(initialData.email || "");
      setPhone(initialData.phone || "");
    } else {
      //if there is no initial data, clear the fields
      setName(""); 
      setEmail(""); 
      setPhone("");
    }
    //clear any previous errors when data changes
    setError(null);
    //ensures that this runs only when initialData changes
  }, [initialData]);

  //handles form submission
  const handleSubmit = (e) => {
    //prevents auto page reload
    e.preventDefault();
    setError(null);

    //ensures name and email are not empty/whitespace
    if (!name.trim() || !email.trim()) {
      setError("Name and email are required.");
      return;
    }

    //ensures there are no leading/trailing spaces in inputs when after its validated
    onSubmit({ 
      name: name.trim(), 
      email: email.trim(),
       phone: phone.trim() 
      });
  };

  return (
    <form onSubmit={handleSubmit} aria-label="user-form">
      <div className="form-row">
        <label className="muted">Name</label>
        <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Full name" />
      </div>

      <div className="form-row">
        <label className="muted">Email</label>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com" />
      </div>

      <div className="form-row">
        <label className="muted">Phone</label>
        <input className="input" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="(555) 555-5555" />
      </div>

      {error && <div className="error">{error}</div>}

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={submitting}>Cancel</button>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {/* If editing, show "Save Changes", if adding a user, show "add user"*/}
          {initialData ? (submitting ? "Saving..." : "Save changes") : (submitting ? "Adding..." : "Add user")}
        </button>
      </div>
    </form>
  );
}