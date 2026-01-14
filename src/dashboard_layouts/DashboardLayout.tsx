import React from "react";

type Props = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: Props) => {
  return (
    <div className="min-h-screen min-w-screen flex flex-row">
      <div className="hidden lg:block w-44 border border-l">Sidebar</div>

      <div>{children}</div>
    </div>
  );
};

export default DashboardLayout;
