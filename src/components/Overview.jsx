export default function Overview() {
  return (
    <>
      <div className="ov">
        <div className="ov-c"><div className="ov-n">29</div><div className="ov-l">Active models</div></div>
        <div className="ov-c"><div className="ov-n">73%</div><div className="ov-l">Fast tier</div></div>
        <div className="ov-c"><div className="ov-n">22%</div><div className="ov-l">Standard</div></div>
        <div className="ov-c"><div className="ov-n">5%</div><div className="ov-l">Powerful</div></div>
        <div className="ov-c"><div className="ov-n">12</div><div className="ov-l">Active rules</div></div>
        <div className="ov-c"><div className="ov-n">94%</div><div className="ov-l">Optimal match</div></div>
      </div>
      <div className="ov-sum">4,847 routing decisions · 94% optimal match · 6% escalated mid-task</div>
    </>
  );
}