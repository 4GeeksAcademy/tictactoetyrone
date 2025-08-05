import React from "react";

const ResetButton = ({ onReset }) => (
  <button className="reset" onClick={onReset}>
    Start Over
  </button>
);

export default ResetButton;
