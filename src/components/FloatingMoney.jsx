import "../css/floatingMoney.css";

function FloatingMoney() {
  return (
    <div className="floating-money" aria-hidden="true">
      {/* Original Money Storm Layer (Behind Characters) */}
      <div className="money-storm">
        <img
          src="/assets/money-storm.png"
          alt=""
          className="money-storm-image"
        />
      </div>

      {/* Transparent-Background Characters Layer (In Front of Money) */}
      <div className="heist-crew-backdrop">
        <img
          src="/assets/heist-crew.png"
          alt=""
          className="heist-crew-image"
        />
      </div>
    </div>
  );
}

export default FloatingMoney;
