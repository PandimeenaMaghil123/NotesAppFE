import { call, put } from "redux-saga/effects";
import axios from "axios";
import {
  ADD_NOTE_FAILURE,
  ADD_NOTE_SUCCESS,
  DELETE_NOTE_FAILURE,
  DELETE_NOTE_SUCCESS,
  FETCH_NOTES_FAILURE,
  FETCH_NOTES_REQUEST,
  FETCH_NOTES_SUCCESS,
  UPDATE_NOTE_FAILURE,
  UPDATE_NOTE_SUCCESS,
} from "./notesConstants";

export function* fetchNotes() {
  try {
    const response = yield call(axios.get, "http://localhost:4000/notes");
    yield put({ type: FETCH_NOTES_SUCCESS, payload: response.data });
  } catch (error) {
    yield put({ type: FETCH_NOTES_FAILURE, payload: "failed" });
  }
}

export function* addNote(action) {
  try {
    const response = yield call(
      axios.post,
      "http://localhost:4000/create-notes",
      action.payload,
    );

    yield put({
      type: ADD_NOTE_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: ADD_NOTE_FAILURE,
      payload: "failed",
    });
  }
}

export function* deleteNote(action) {
  try {
    yield call(axios.delete, `http://localhost:4000/notes/${action.payload}`);

    yield put({
      type: DELETE_NOTE_SUCCESS,
      payload: action.payload,
    });
    yield put({
      type: FETCH_NOTES_REQUEST,
      payload: action.payload,
    });
  } catch (error) {
    yield put({
      type: DELETE_NOTE_FAILURE,
      payload: "failed",
    });
  }
}
export function* updateNote(action) {
  try {
    const response = yield call(
      axios.put,
      `http://localhost:4000/update-notes/${action.payload.id}`,
      action.payload?.data,
    );

    yield put({
      type: UPDATE_NOTE_SUCCESS,
      payload: response.data,
    });
  } catch (error) {
    yield put({
      type: UPDATE_NOTE_FAILURE,
      payload: "failed",
    });
  }
}
