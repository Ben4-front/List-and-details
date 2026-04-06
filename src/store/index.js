import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import listReducer from './listSlice';
import detailsReducer from './detailsSlice';
import rootSaga from './sagas';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    serviceList: listReducer,
    serviceDetails: detailsReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(sagaMiddleware),
});

sagaMiddleware.run(rootSaga);