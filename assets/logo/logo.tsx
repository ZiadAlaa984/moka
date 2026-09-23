import DATA from "@/data";
import type { SVGAttributes } from "react";

const Logo = (props: SVGAttributes<SVGElement>) => {
  return (
    <div className="flex items-center gap-2.5">
<h2 className="text-2xl font-semibold  tracking-wide ">
  {DATA.logoName}
</h2>
    </div>
  );
};

export default Logo;
