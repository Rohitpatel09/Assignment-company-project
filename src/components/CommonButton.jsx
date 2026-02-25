function CommonButton({ text, type = "button" }) {
  return (
    <button className="common-btn" type={type}>
      {text}
    </button>
  );
}

export default CommonButton;