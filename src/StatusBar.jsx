export const StatusBar = ({ editor }) => {
  if (!editor?.storage.characterCount) {
    return (
      <div className="status-bar">
        <p>文字数をカウントしています...</p>
      </div>
    );
  }

  return (
    <div className="status-bar">
      <div className="status-bar__item">
        {editor.storage.characterCount.words()} words
      </div>
      <div className="status-bar__item">
        {editor.storage.characterCount.characters()} characters
      </div>
    </div>
  );
};
