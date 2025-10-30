import React, { useEffect, useState } from "react";
import { graphqlRequest } from "./graphql/client";
import { GET_USERS, CREATE_USER, UPDATE_USER, DELETE_USER } from "./graphql/queries";

import Modal from "./components/Modal";
import UserForm from "./components/UserForm";
import UserList from "./components/UserList";

import { FiPlus } from "react-icons/fi";
import './index.css'; // make sure CSS is imported somewhere (or in main.jsx)

export default function App() {
  //stores list of all users
  const [users, setUsers] = useState([]);

  //stores the user that is being edited
  const [editing, setEditing] = useState(null);

  //controls the popup
  const [showModal, setShowModal] = useState(false);

  //loading and submitting state
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  //fetch users from GraphQl API
  const fetchUsers = async () => {
    //show loading when fetching
    setLoading(true);
    try {
      //send request using GET_USERS query
      const data = await graphqlRequest(GET_USERS);
      //updates state with recieved list
      setUsers(data.users || []);
    } catch (err) {
      //log error and tell user if the request fails 
      console.error(err);
      alert("Failed to fetch users.");
    } finally { 
      //stop showing loading state
      setLoading(false); 
    }
  };

  //intial user fetch from API
  useEffect(() => { 
    fetchUsers(); 
  }, []);

  //open modal for adding new user
  const openAdd = () => { 
    setEditing(null); setShowModal(true); 
  };

  //open modal for editing user
  const openEdit = (user) => { 
    setEditing(user); setShowModal(true); 
  };

  //Create: send mutation to create a new user
  const createUser = async (input) => {
    //disable form buttons during submission 
    setSubmitting(true);
    try {
      //send mutation with user input
      const data = await graphqlRequest(CREATE_USER, { input });
      //add user to top of the list
      setUsers(prev => [data.createUser, ...prev]);
      //close modal after user is created
      setShowModal(false);
    } catch (err) {
      console.error(err); alert("Failed to create user.");
      //enable the form buttons again
    } finally { 
      setSubmitting(false); 
    }
  };

  //Update: send mutation to update user
  const updateUser = async (id, input) => {
    setSubmitting(true);
    try {
      //send mutation with ID and updated data
      const data = await graphqlRequest(UPDATE_USER, { id, input });
      //replace old data with updated data
      setUsers(prev => 
        prev.map(u => (
          String(u.id) === String(data.updateUser.id) ? data.updateUser : u)
        )
      );
      setShowModal(false);
    } catch (err) {
      console.error(err); alert("Failed to update user.");
    } finally { setSubmitting(false); }
  };

  //Delete: send mutation to delete user
  const deleteUser = async (id) => {
    try {
      //perform delete mutation with ID on the server
      await graphqlRequest(DELETE_USER, { id });
      //remove user from local state
      setUsers(prev => prev.filter(u => String(u.id) !== String(id)));
    } catch (err) {
      console.error(err); alert("Failed to delete user.");
    }
  };

  return (
    <div className="app">
      <div className="app-header">
        <div>
          <h1>Users</h1>
        </div>

        <div className="controls">
          <button className="btn btn-primary" onClick={openAdd}><FiPlus />&nbsp;Add user</button>
        </div>
      </div>

      {loading ? <div className="muted">Loading users…</div> : (
        <UserList users={users} onEdit={openEdit} onDelete={deleteUser} />
      )}

      {showModal && (
        <Modal title={editing ? "Edit user" : "Add user"} onClose={() => setShowModal(false)}>
          <UserForm
            initialData={editing}
            onCancel={() => setShowModal(false)}
            onSubmit={(input) => {
              if (editing) return updateUser(editing.id, input);
              return createUser(input);
            }}
            submitting={submitting}
          />
        </Modal>
      )}
    </div>
  );
}