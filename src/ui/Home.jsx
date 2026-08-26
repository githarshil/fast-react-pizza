import { useSelector } from "react-redux";
import CreateUser from "./../features/user/CreateUser";
import Button from "./button";
function Home() {
  const username = useSelector((store) => store.user.username);
  return (
    <div className="text-center m-4">
      <h1 className="font-bold text-2xl">
        The best pizza.
        <br />
        <span className="text-amber-400">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      {username === "" ? (
        <CreateUser />
      ) : (
        <Button to="/menu">Start Ordering</Button>
      )}
    </div>
  );
}

export default Home;
