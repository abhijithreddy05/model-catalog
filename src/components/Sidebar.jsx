export default function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sb-logo">
        <div className="sb-lm">t<span className="gd"></span></div>
        <span className="sb-lt">niha</span>
      </div>
      <div className="sb-item"><span className="ic">📊</span><span>Dashboard</span></div>
      <div className="sb-item"><span className="ic">📁</span><span>Workspaces</span></div>
      <div className="sb-item"><span className="ic">🤖</span><span>Agents</span></div>
      <div className="sb-item"><span className="ic">📜</span><span>Rules</span></div>
      <div className="sb-item on"><span className="ic">🧠</span><span>Models</span></div>
      <div className="sb-item"><span className="ic">⚡</span><span>Tokens</span></div>
      <div className="sb-item"><span className="ic">💚</span><span>Health</span></div>
      <div className="sb-sep">Settings</div>
      <div className="sb-item"><span className="ic">⚙</span><span>Settings</span></div>
    </div>
  );
}