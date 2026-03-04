import {
  ADD_NOTE_FAILURE,
  ADD_NOTE_REQUEST,
  ADD_NOTE_SUCCESS,
  CLEAR_EDIT_DATA,
  DELETE_NOTE_FAILURE,
  DELETE_NOTE_REQUEST,
  DELETE_NOTE_SUCCESS,
  EDITDATA,
  FETCH_NOTES_FAILURE,
  FETCH_NOTES_REQUEST,
  FETCH_NOTES_SUCCESS,
  UPDATE_NOTE_FAILURE,
  UPDATE_NOTE_REQUEST,
  UPDATE_NOTE_SUCCESS,
} from "./notesConstants";

export const storeEditdata = (data) => ({
  type: EDITDATA,
  payload: data,
});

export const clearEditData = () => ({
  type: CLEAR_EDIT_DATA,
});

export const fetchNotes = (data) => ({
  type: FETCH_NOTES_REQUEST,
  payload: data,
});

export const fetchNotesSuccess = (data) => ({
  type: FETCH_NOTES_SUCCESS,
  payload: data,
});
export const fetchNotesFailure = (data) => ({
  type: FETCH_NOTES_FAILURE,
  payload: data,
});

// ================= ADD =================
export const addNoteRequest = (data) => ({
  type: ADD_NOTE_REQUEST,
  payload: data,
});

export const addNoteSuccess = (data) => ({
  type: ADD_NOTE_SUCCESS,
  payload: data,
});

export const addNoteFailure = (error) => ({
  type: ADD_NOTE_FAILURE,
  payload: error,
});
// ================= DELETE =================
export const deleteNoteRequest = (id) => ({
  type: DELETE_NOTE_REQUEST,
  payload: id,
});

export const deleteNoteSuccess = (id) => ({
  type: DELETE_NOTE_SUCCESS,
  payload: id,
});

export const deleteNoteFailure = (error) => ({
  type: DELETE_NOTE_FAILURE,
  payload: error,
});

// ================= UPDATE =================
export const updateNoteRequest = (id, data) => ({
  type: UPDATE_NOTE_REQUEST,
  payload: { id, data },
});

export const updateNoteSuccess = (data) => ({
  type: UPDATE_NOTE_SUCCESS,
  payload: data,
});

export const updateNoteFailure = (error) => ({
  type: UPDATE_NOTE_FAILURE,
  payload: error,
});
