import React from "react";
import "./Button.css";

const ButtonStyles: Record<string, React.CSSProperties> = {
  default: {
    borderRadius: "3px",
    padding: "20px",
    width: "20em",
    margin: "10px",
    color: "white",
    fontSize: "19px",
    cursor: "pointer",
    border: "2px solid #fecd43",
    background: "#fecd43",
  },
};
type ButtonProps = {
  onClick: () => void;
  style?: React.CSSProperties;
  label?: string;
};

const Button = (props: ButtonProps) => (
  <button onClick={props.onClick} style={props.style}>
    {props.label && <span>{props.label}</span>}
  </button>
);

export default Button;
