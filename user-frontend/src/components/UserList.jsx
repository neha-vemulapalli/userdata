import React from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

//display a list of users in table format with edit and delete options
export default function UserList({ users = [], onEdit, onDelete }) {

  //if there are no users, display a message saying to add one
  if (!users || users.length === 0) 
    return <p className="muted">No users yet. Add one to get started.</p>;

  return (
    <div className="table-wrap" role="table">
      <table className="users-table" aria-label="Users table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th style={{textAlign:"right"}}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {/* goes through each user and creates a row */}
          {users.map(u => (
            //each row has a unique key based on ID
            <tr key={u.id}>
              <td>
                <div style={{fontWeight:600}}>{u.name}</div>
              </td>
              <td>
                <div>{u.email}</div>
              </td>
              <td>
                {/* displays user's phone number if present, or shows muted dash */}
                <div>{u.phone || <span className="muted">—</span>}</div>
                </td>
              <td className="actions">
                <button className="btn btn-ghost" onClick={() => onEdit(u)} title="Edit">
                  <FiEdit />&nbsp;Edit
                </button>
                <button className="btn btn-danger" onClick={() => {
                  if (confirm("Delete this user? This cannot be undone.")) onDelete(u.id);
                }} title="Delete">
                  <FiTrash2 />&nbsp;Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}