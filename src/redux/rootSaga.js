import { takeLatest } from "redux-saga/effects";
import {
  ADD_NOTE_REQUEST,
  DELETE_NOTE_REQUEST,
  FETCH_NOTES_REQUEST,
  UPDATE_NOTE_REQUEST,
} from "./notesConstants";

import { fetchNotes, addNote, deleteNote, updateNote } from "./saga";

export default function* rootSaga() {
  yield takeLatest(FETCH_NOTES_REQUEST, fetchNotes);
  yield takeLatest(ADD_NOTE_REQUEST, addNote);
  yield takeLatest(DELETE_NOTE_REQUEST, deleteNote);
  yield takeLatest(UPDATE_NOTE_REQUEST, updateNote);
}
