export default function ErrorView({ message, onRetry }) {
  return (
    <div className="error-container">
      <div className="error-message">{message || 'Произошла ошибка!'}</div>
      <button className="retry-btn" onClick={onRetry}>Повторить запрос</button>
    </div>
  );
}