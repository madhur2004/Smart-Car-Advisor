export default function ErrorState({ message, onRetry }) {
  return (
    <div className="error-state">
      <p>⚠️ {message || "Something went wrong. Please try again."}</p>
      {onRetry && (
        <button className="btn-secondary" onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
