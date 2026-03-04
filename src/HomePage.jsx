// import React, { useEffect, useState } from "react";
// import "./HomePage.scss";
// import { useNavigate } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { deleteNoteRequest, storeEditdata } from "./redux/notesAction";
// import { fetchNotes } from "./redux/notesAction";

// const HomePage = () => {
//   const navigate = useNavigate();
//   const dispatch=useDispatch();
//   const notes=useSelector((state)=>state.NotesData)
//   const handleDelete = async (id) => {
//     const isConfirmed = window.confirm(
//       "Are you sure you want to delete this note?",
//     );
//     if (!isConfirmed) return;
//     dispatch(deleteNoteRequest(id))
//   };
  

// const handleEdit=(data)=>{
// dispatch(storeEditdata(data))
// navigate(`/${data?.project_name}/notes/edit/${data?.id}`)

// }

//   useEffect(() => {
//     dispatch(fetchNotes())
//   }, []);

//   return (
//     <div className="notes-home">
//       <h1 className="notes-home-title">NOTES APPLICATION</h1>

//       <div className="notes-home-actions">
//         <h3>Create New Notes</h3>
//         <button
//           className="notes-home-button notes-home-button-customer"
//           onClick={() => navigate("/Customer App")}
//         >
//           Customer App
//         </button>

//         <button
//           className="notes-home-button notes-home-button-merchant"
//           onClick={() => navigate("/Merchant Portal")}
//         >
//           Merchant Portal
//         </button>
//       </div>

//       <div>
//         <table>
//           <thead>
//             <th>App Name</th>
//             <th>Notes Type</th>
//             <th>Title</th>
//             <th>Notes</th>
//             <th>Actions</th>
//           </thead>
//           <tbody>
//             {notes?.map((data) => (
//               <tr key={data.id}>
//                 <td>{data?.project_name}</td>
//                 <td>{data?.notes_type}</td>
//                  <td>{data?.title}</td>
//                 <td>{data?.notes}</td>
//                 <td>
//                   <div>
//                     <span onClick={()=>handleEdit(data)}>Edit </span>
//                     <span onClick={()=>handleDelete(data?.id)}>Delete</span>
//                     <span>Duplicate</span>
//                   </div>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default HomePage;
import React, { useEffect } from "react";
import "./HomePage.scss";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { deleteNoteRequest, storeEditdata, fetchNotes } from "./redux/notesAction";

const HomePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const notes = useSelector((state) => state.NotesData);

  const handleDelete = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this note?"
    );
    if (!isConfirmed) return;
    dispatch(deleteNoteRequest(id));
  };

  const handleEdit = (data) => {
    dispatch(storeEditdata(data));
    navigate(`/${data?.project_name}/notes/edit/${data?.id}`);
  };

  useEffect(() => {
    dispatch(fetchNotes());
  }, [dispatch]);

  return (
    <div className="notes-home">
      <header className="notes-home-header">
        <h1 className="notes-home-title">Notes Application</h1>
      </header>

      <section className="notes-home-actions">
        <div className="actions-content">
          <h3>Create New Note</h3>
          <p>Select a portal to add a new entry.</p>
        </div>
        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={() => navigate("/Customer App")}
          >
            Customer App
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => navigate("/Merchant Portal")}
          >
            Merchant Portal
          </button>
        </div>
      </section>

      <section className="table-container">
        <table className="notes-table">
          <thead>
            <tr>
              <th>App Name</th>
              <th>Notes Type</th>
              <th>Title</th>
              <th>Notes</th>
              <th className="actions-column">Actions</th>
            </tr>
          </thead>
          <tbody>
            {notes?.map((data) => (
              <tr key={data.id}>
                <td className="font-medium">{data?.project_name}</td>
                <td>
                  <span className="badge">{data?.notes_type}</span>
                </td>
                <td>{data?.title}</td>
                <td className="notes-text">{data?.notes}</td>
                <td>
                  <div className="action-buttons">
                    <button className="action-btn edit" onClick={() => handleEdit(data)}>
                      Edit
                    </button>
                    <button className="action-btn duplicate">
                      Duplicate
                    </button>
                    <button className="action-btn delete" onClick={() => handleDelete(data?.id)}>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {/* Empty state fallback */}
            {(!notes || notes.length === 0) && (
              <tr>
                <td colSpan="5" className="empty-state">
                  No notes available. Create one to get started!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default HomePage;