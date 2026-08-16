import Header from "./ui/Header";
import CartOverview from "./features/cart/CartOverview";
import { Outlet, useNavigation } from "react-router-dom";
import Loader from "./Loader";

function AppLayout() {
  const navigation = useNavigation();
  const isLoading = navigation.state === "loading";
  return (
    <>
      {isLoading && <Loader />}
      <div>
        <Header />
      </div>
      <main>
        <Outlet />
      </main>
      <CartOverview />
    </>
  );
}

export default AppLayout;
