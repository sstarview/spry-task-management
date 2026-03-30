const SummaryCard = (props) => {
  return (
    <section className="summary-cards">
      <div className="card">
        <div>Total</div>
        <div>{5}</div>
      </div>
      <div className="card">
        <div>Pending</div>
        <div>{2}</div>
      </div>
      <div className="card">
        <div>In Progress</div>
        <div>{1}</div>
      </div>
      <div className="card">
        <div>Completed</div>
        <div>{2}</div>
      </div>
    </section>
  );
};

export default SummaryCard;
