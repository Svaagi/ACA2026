const MINIMUM_HISTORY_LENGTH = 1;

const BackButton = () => {
  const hasHistory = window.history.length > MINIMUM_HISTORY_LENGTH;

  const handleClick = () => {
    window.history.back();
  };

  return (
    <button
      type="button"
      className="back-button"
      onClick={handleClick}
      disabled={!hasHistory}
    >
      ← Back
    </button>
  );
};

export default BackButton;
