function Button({ children }) {
  return (
    <button className="bg-amber-400 hover:bg-amber-300 rounded-full p-2 tracking-wide focus:outline-none focus:ring focus:ring-offset-2 ">
      {children}
    </button>
  );
}

export default Button;
