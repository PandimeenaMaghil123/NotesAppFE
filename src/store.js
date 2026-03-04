import { createStore, applyMiddleware } from "redux";
import createSagaMiddleware from "redux-saga";
import { notesReducer } from "./redux/notesReducer";
import rootSaga from "./redux/rootSaga";

const sagaMiddleware = createSagaMiddleware();

const store = createStore(
  notesReducer,
  applyMiddleware(sagaMiddleware)
);

sagaMiddleware.run(rootSaga);

export default store;


// import { createStore } from "redux";
// import { notesReducer } from "./redux/notesReducer";

// const store = createStore(notesReducer);

// export default store;