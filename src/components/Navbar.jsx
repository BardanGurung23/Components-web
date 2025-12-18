import React from "react";

const Navbar = () => {
  return (
    <section className="w-full absolute">
      <nav className="min-width m-auto flex justify-between text-white py-[12px] px-[45px] mt-8 rounded-full glass">
        <div>
          <h1 className="text-[40px] font-bold">FanG</h1>
        </div>
        <div className="flex-i-center nav-style">
          <ul className="flex gap-8 list-none cursor-pointer">
            <li>Home</li>
            <li>Products</li>
            <li>About</li>
            <li>Blog</li>
          </ul>
        </div>
        <div className="flex-i-center">
          <div className="flex gap-4 btn">
            <button>Signup</button>
            <button>Login</button>
          </div>
        </div>
      </nav>
    </section>
  );
};

export default Navbar;
