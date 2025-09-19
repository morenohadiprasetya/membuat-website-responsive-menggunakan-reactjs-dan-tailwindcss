import { useState } from "react";

const Navbar = () => {
  const [show, setShow] = useState(false);

     const handleclick = ()  => {
       
     };

    return (
        <div className="navbar fixed w-full transition-all py-4">
            <div className="container mx-auto px-4 ">
                <div className="navbar-box flex items-center justify-between">
                    <div className="logo"></div>
                    <h1 className="text-2xl font-bold">Ngoding</h1>
                    <ul className="flex lg:gap-12 md:static md:flex-row md:shadow-none md:bg-transparent md:w-auto md:h-full m:translate-y-0 md:text-black md:p-0 md:n-0 md:transition-none gap-8 fixed left-0 top-1/2 -translate-y-1/2 flex-col px-8 py-6 roundedshadow-lg 
                    shadow-slate-300 bg-sky-400 font-bold text-white transition-all ">
                        <li>
                            <a href="#" className="font-medium opacity-75">Beranda</a>
                        </li>
                        <li>
                            <a href="#" className="font-medium opacity-75">Tentang Kami</a>
                        </li>
                        <li>
                            <a href="#" className="font-medium opacity-75">Layanan</a>
                        </li>
                        <li>
                            <a href="#" className="font-medium opacity-75">Proyek</a>
                        </li>
                    </ul>
                    <div className="social flex items-center gap-2 "></div>
                    <a href="#" className="bg-sky-400 px-5 py-2 rounded-full text-white font-bold hover:bg-sky-500 transition-all">Social Media</a>
                    <i className="ri-menu-3-line text-3xl md:hidden block"onClick={handleclick}></i>
                </div>
            </div>
        </div>
    )
};

export default Navbar;