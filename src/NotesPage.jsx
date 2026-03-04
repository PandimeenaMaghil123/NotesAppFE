// import React, { useEffect, useState } from "react";
// import "./NotesPage.scss";
// import { useLocation, useParams } from "react-router-dom";
// import { useDispatch, useSelector } from "react-redux";
// import { addNoteRequest, updateNoteRequest } from "./redux/notesAction";

// const ItemsList = [
//   {
//     name: "Prod",
//   },
//   {
//     name: "QA",
//   },
//   {
//     name: "Invalid Tickets",
//   },
//   {
//     name: "My Tickets",
//   },
//   {
//     name: "Mock response",
//   },
// ];
// const NotesPage = () => {
//   const { projectName, id } = useParams();
//   const dispatch = useDispatch();
//   const location = useLocation();
//   const isEdit = location?.pathname?.includes("edit");
//   const [notesType, setNotesType] = useState(ItemsList[0]?.name);
//   const [notesData, setNotesData] = useState({});
//   const editData = useSelector((state) => state?.editData);

//   console.log({ projectName, editData });

//   useEffect(() => {
//     if (id && isEdit) {
//       const title = editData?.title;
//       const notes = editData?.notes;

//       setNotesData((prev) => ({
//         ...prev,
//         title: title,
//         notesFullData: notes,
//       }));
//     }
//   }, [isEdit, id]);

//   const handleCretaeNotes = async () => {
//     const payload = {
//       project_name: projectName,
//       notes_type: notesType,
//       title: notesData?.title,
//       notes: notesData?.notesFullData,
//     };

//     dispatch(addNoteRequest(payload));
//   };
//   const handleUpdate = async (id) => {
//     const payload = {
//       project_name: projectName,
//       notes_type: notesType,
//       title: notesData?.title,
//       notes: notesData?.notesFullData,
//     };
//     dispatch(updateNoteRequest(id, payload));
//   };

//   const hanldeTitleChange = (e) => {
//     const value = e.target.value;
//     setNotesData((prev) => ({
//       ...prev,
//       title: value,
//     }));
//   };
//   const hanldeNotesDataChange = (e) => {
//     const value = e.target.value;

//     setNotesData((prev) => ({
//       ...prev,
//       notesFullData: value,
//     }));
//   };

//   const handleCancel = () => {
//     setNotesData({
//       title: "",
//       notesFullData: "",
//     });
//   };

//   return (
//     <div className="notes-page">
//       <div className="notes-page-itle">{projectName}</div>

//       <div className="notes-page-list">
//         {ItemsList?.map((item) => (
//           <div className="notes-page-list-item" key={item.id}>
//             <button
//               className="notes-page-list-button"
//               onClick={() => setNotesType(item.name)}
//               style={{
//                 color: item.name === notesType ? "white" : "black",
//                 backgroundColor: item.name === notesType ? "blue" : "white",
//               }}
//             >
//               {projectName} - {item.name}
//             </button>
//           </div>
//         ))}
//       </div>

//       <div className="notes-page-editor">
//         <input
//           type="text"
//           name="heading"
//           value={notesData.title}
//           placeholder="Enter Title"
//           onChange={hanldeTitleChange}
//           className="notes-page-input"
//         />

//         <div className="notes-page-textarea-wrapper">
//           <textarea
//             placeholder="Enter content"
//             className="notes-page-textarea"
//             value={notesData.notesFullData}
//             onChange={hanldeNotesDataChange}
//           />
//         </div>
//         <div className="Action-btn">
//           <button className="cancel-btn" onClick={handleCancel}>
//             CANCEL
//           </button>
//           <button
//             className="save-btn"
//             onClick={isEdit ? () => handleUpdate(id) : handleCretaeNotes}
//           >
//             SAVE
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NotesPage;

import React, { useEffect, useState } from "react";
import "./NotesPage.scss";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addNoteRequest, updateNoteRequest } from "./redux/notesAction";

const ItemsList = [
  { name: "Prod" },
  { name: "QA" },
  { name: "Invalid Tickets" },
  { name: "My Tickets" },
  { name: "Mock response" },
];

const NotesPage = () => {
  const { projectName, id } = useParams();
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  
  const isEdit = location?.pathname?.includes("edit");
  const editData = useSelector((state) => state?.editData);

  const [notesType, setNotesType] = useState(ItemsList[0]?.name);
  // Initialize with empty strings to avoid uncontrolled input warnings
  const [notesData, setNotesData] = useState({
    title: "",
    notesFullData: "",
  });

  useEffect(() => {
    if (id && isEdit && editData) {
      setNotesType(editData.notes_type || ItemsList[0].name);
      setNotesData({
        title: editData.title || "",
        notesFullData: editData.notes || "",
      });
    }
  }, [isEdit, id, editData]);

  const handleCreateNotes = async () => {
    const payload = {
      project_name: projectName,
      notes_type: notesType,
      title: notesData.title,
      notes: notesData.notesFullData,
    };
    dispatch(addNoteRequest(payload));
    navigate("/"); // Redirect back after saving
  };

  const handleUpdate = async () => {
    const payload = {
      project_name: projectName,
      notes_type: notesType,
      title: notesData.title,
      notes: notesData.notesFullData,
    };
    dispatch(updateNoteRequest(id, payload));
    navigate("/"); // Redirect back after saving
  };

  const handleTitleChange = (e) => {
    setNotesData((prev) => ({
      ...prev,
      title: e.target.value,
    }));
  };

  const handleNotesDataChange = (e) => {
    setNotesData((prev) => ({
      ...prev,
      notesFullData: e.target.value,
    }));
  };

  const handleCancel = () => {
    setNotesData({ title: "", notesFullData: "" });
    navigate("/"); // Usually, cancel should take you back
  };

  return (
    <div className="notes-page">
      <header className="notes-page-header">
        <div className="header-left">
          <button className="back-btn" onClick={() => navigate("/")}>
             ← Back
          </button>
          <h1 className="notes-page-title">{projectName}</h1>
        </div>
        <span className="mode-badge">{isEdit ? "Edit Mode" : "Create Mode"}</span>
      </header>

      <div className="notes-page-categories">
        {ItemsList?.map((item) => (
          <button
            key={item.name}
            className={`category-btn ${item.name === notesType ? "active" : ""}`}
            onClick={() => setNotesType(item.name)}
          >
            {projectName} - {item.name}
          </button>
        ))}
      </div>

      <div className="notes-page-editor">
        <div className="input-group">
          <label htmlFor="note-title">Title</label>
          <input
            id="note-title"
            type="text"
            value={notesData.title}
            placeholder="e.g., Login Bug #56"
            onChange={handleTitleChange}
            className="notes-page-input"
          />
        </div>

        <div className="input-group">
          <label htmlFor="note-content">Content</label>
          <textarea
            id="note-content"
            placeholder="Enter the details of your note here..."
            className="notes-page-textarea"
            value={notesData.notesFullData}
            onChange={handleNotesDataChange}
          />
        </div>

        <div className="action-footer">
          <button className="btn btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
          <button
            className="btn btn-save"
            onClick={isEdit ? handleUpdate : handleCreateNotes}
          >
            {isEdit ? "Update Note" : "Save Note"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotesPage;