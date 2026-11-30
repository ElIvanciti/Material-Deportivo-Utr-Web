import LoadingState from "./LoadingState.jsx";

export default function PageFeedback({ loading, error, emptyMessage }) {
  if (loading) return <LoadingState />;
  if (error) return <p className="notice notice-error" role="alert">{error}</p>;
  if (emptyMessage) return <p className="notice">{emptyMessage}</p>;
  return null;
}
