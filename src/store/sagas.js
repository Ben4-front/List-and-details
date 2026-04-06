import { takeLatest, call, put } from 'redux-saga/effects';
import { fetchListRequest, fetchListSuccess, fetchListFailure } from './listSlice';
import { fetchDetailsRequest, fetchDetailsSuccess, fetchDetailsFailure } from './detailsSlice';

const fetchServicesApi = async () => {
  const response = await fetch('http://localhost:7070/api/services');
  if (!response.ok) throw new Error('Произошла ошибка при загрузке списка услуг');
  return await response.json();
};

const fetchServiceDetailsApi = async (id) => {
  const response = await fetch(`http://localhost:7070/api/services/${id}`);
  if (!response.ok) throw new Error('Произошла ошибка при загрузке деталей услуги');
  return await response.json();
};

function* handleFetchList() {
  try {
    const data = yield call(fetchServicesApi);
    yield put(fetchListSuccess(data));
  } catch (error) {
    yield put(fetchListFailure(error.message));
  }
}

function* handleFetchDetails(action) {
  try {
    const data = yield call(fetchServiceDetailsApi, action.payload);
    yield put(fetchDetailsSuccess(data));
  } catch (error) {
    yield put(fetchDetailsFailure(error.message));
  }
}

export default function* rootSaga() {
  yield takeLatest(fetchListRequest.type, handleFetchList);
  yield takeLatest(fetchDetailsRequest.type, handleFetchDetails);
}