import logo from "../assets/imgs/notebook.png";
import { useTheme } from "../components/theme-provider";
import { Button } from "../components/ui/button";

const Header = () => {
  const { theme } = useTheme();
  return (
    <header
      className={`${
        theme === "light" ? "bg-white" : "bg-[#0a0d11]"
      } inset-x-0 top-0 border-b z-30 w-full h-16 transition-all flex items-center duration-300 sticky`}
    >
      <div className="flex justify-between items-center w-full h-full container">
        <img src={logo} alt="logo" className="w-8 h-8" />
        <Button color="primary" className="rounded-full h-8 bg-opacity-10">
          Login
        </Button>
      </div>
    </header>
  );
};

export default Header;
