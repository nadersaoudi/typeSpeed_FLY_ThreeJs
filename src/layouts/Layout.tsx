import { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

type LayoutProp = {
  children?: ReactNode;
};

const Layout = ({ children }: LayoutProp) => {
  return (
    <>
      <Header />
      <div className=" m-auto pt-14 h-screen">{children}</div>
      <div className="border-t">
        <Footer />
      </div>
    </>
  );
};

export default Layout;
