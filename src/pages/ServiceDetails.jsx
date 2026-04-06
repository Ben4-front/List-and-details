import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDetailsRequest, clearDetails } from '../store/detailsSlice';
import Spinner from '../components/Spinner';
import ErrorView from '../components/ErrorView';

export default function ServiceDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { item, loading, error } = useSelector((state) => state.serviceDetails);

  useEffect(() => {
    dispatch(fetchDetailsRequest(id));
    
    return () => {
      dispatch(clearDetails());
    };
  }, [dispatch, id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorView message={error} onRetry={() => dispatch(fetchDetailsRequest(id))} />;
  if (!item) return null;

  return (
    <div className="service-details">
      <h2>Детали услуги</h2>
      <div className="details-card">
        <h3>{item.name}</h3>
        <p className="price">Цена: {item.price} руб.</p>
        <p className="content">{item.content}</p>
      </div>
      <Link to="/" className="back-link">← Назад к списку</Link>
    </div>
  );
}