import CreateUser from "./../features/user/CreateUser";
function Home() {
  return (
    <div className="text-center m-4">
      <h1 className="font-bold text-2xl">
        The best pizza.
        <br />
        <span className="text-amber-400">
          Straight out of the oven, straight to you.
        </span>
      </h1>
      <CreateUser />
    </div>
  );
}

export default Home;
