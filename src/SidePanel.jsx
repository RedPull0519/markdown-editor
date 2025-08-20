import { useFileOperations } from './hooks/useFileOperations';

export const SidePanel = ({ editor }) => {
  if (!editor) {
    return (
      <aside className="side-panel">
        <h2>ファイル操作</h2>
        <p>エディタを読み込み中です...</p>
      </aside>
    );
  }

  const {
    fileInputRef,
    handleNewDocument,
    handleSave,
    handleLoadClick,
    handleFileChange,
  } = useFileOperations(editor);

  return (
    <aside className="side-panel">
      <h2>ファイル操作</h2>
      <div className="file-operations">
        <button onClick={handleNewDocument} title="新規作成">
          <i className="fas fa-file"></i> 新規作成
        </button>
        <button onClick={handleSave} title="保存">
          <i className="fas fa-save"></i> 保存
        </button>
        <button onClick={handleLoadClick} title="読み込み">
          <i className="fas fa-folder-open"></i> 読み込み
        </button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: 'none' }}
          accept=".md,.txt"
        />
      </div>
      <hr />
      <h2>ファイルリスト</h2>
      <p>（ここにファイル一覧が表示されます）</p>
    </aside>
  );
};