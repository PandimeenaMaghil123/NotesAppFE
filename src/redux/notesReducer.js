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

const initialvalues = {
  editData: [],
  fetchNotesLoading: false,
  fetchNotesSuccess: false,
  fetchNotesfailure: false,
  NotesData: [],
  addLoading: false,
  addSuccess: false,
  addFailure: false,

  deleteLoading: false,
  deleteSuccess: false,
  deleteFailure: false,

  updateLoading: false,
  updateSuccess: false,
  updateFailure: false,
};
export const notesReducer = (state = initialvalues, action) => {
  switch (action.type) {
    case EDITDATA:
      return { ...state, editData: action.payload };
    case CLEAR_EDIT_DATA:
      return { ...state, editData: [] };
    // ================= FETCH =================
    case FETCH_NOTES_REQUEST:
      return {
        ...state,
        fetchLoading: true,
        fetchSuccess: false,
        fetchFailure: false,
      };

    case FETCH_NOTES_SUCCESS:
      return {
        ...state,
        fetchLoading: false,
        fetchSuccess: true,
        NotesData: action.payload,
      };

    case FETCH_NOTES_FAILURE:
      return {
        ...state,
        fetchLoading: false,
        fetchFailure: true,
      };
    // ================= ADD =================
    case ADD_NOTE_REQUEST:
      return {
        ...state,
        addLoading: true,
        addSuccess: false,
        addFailure: false,
      };

    case ADD_NOTE_SUCCESS:
      return {
        ...state,
        addLoading: false,
        addSuccess: true,
      };

    case ADD_NOTE_FAILURE:
      return {
        ...state,
        addLoading: false,
        addFailure: true,
      };

    // ================= DELETE =================
    case DELETE_NOTE_REQUEST:
      return {
        ...state,
        deleteLoading: true,
        deleteSuccess: false,
        deleteFailure: false,
      };

    case DELETE_NOTE_SUCCESS:
      return {
        ...state,
        deleteLoading: false,
        deleteSuccess: true,
      };

    case DELETE_NOTE_FAILURE:
      return {
        ...state,
        deleteLoading: false,
        deleteFailure: true,
      };
    // ================= UPDATE =================
    case UPDATE_NOTE_REQUEST:
      return {
        ...state,
        updateLoading: true,
        updateSuccess: false,
        updateFailure: false,
      };

    case UPDATE_NOTE_SUCCESS:
      return {
        ...state,
        updateLoading: false,
        updateSuccess: true,
      };

    case UPDATE_NOTE_FAILURE:
      return {
        ...state,
        updateLoading: false,
        updateFailure: true,
      };

    default:
      return state;
  }
};
