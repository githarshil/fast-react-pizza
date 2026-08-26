import { Link } from "react-router-dom";

function Button({ children, to, ...props }) {
  const className =
    "rounded-full bg-amber-400 p-2 tracking-wide transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:scale-105 hover:bg-amber-500 active:scale-95 active:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:ring-offset-2";

  if (to) {
    return (
      <Link className={className} to={to} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button className={className} {...props}>
      {children}
    </button>
  );
}

export default Button;
