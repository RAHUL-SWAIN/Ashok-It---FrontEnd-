const Input = ({ type, label, value, onChange, name }) => {
 
 
  return (
    <div>
      <label>{label}</label>
      <input 
        type={type} 
        value={value} 
        onChange={onChange} 
        className="form-control"
        name={name}
      />
    </div>
  );
};

export default Input;
