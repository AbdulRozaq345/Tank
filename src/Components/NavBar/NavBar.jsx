const NavBar = () => {
  return (
    <nav className="bg-orange-50 shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* <!-- Logo --> */}
          <div className="flex items-center">
            <i className="fas fa-book-open text-2xl text-amber-900 mr-2"></i>
            <a
              href="#"
              className="text-2xl font-bold text-amber-900"
              onclick="goToPage('home')"
            >
              Juggernauts
            </a>
          </div>

          {/* <!-- Menu Items --> */}
          <div className="hidden md:flex space-x-8">
            <a
              href="#"
              className="nav-link text-gray-700 hover:text-amber-800 px-3 py-2"
              onclick="goToPage('home')"
            >
              Home
            </a>
            <a
              href="#"
              className="nav-link text-gray-700 hover:text-amber-800 px-3 py-2"
              onclick="goToPage('tanks')"
            >
              Tanks
            </a>
            <a
              href="#"
              className="nav-link text-gray-700 hover:text-amber-800 px-3 py-2"
              onclick="goToPage('history')"
            >
              History
            </a>
            <a
              href="#"
              className="nav-link text-gray-700 hover:text-amber-800 px-3 py-2"
              onclick="goToPage('gallery')"
            >
              Gallery
            </a>
          </div>

          {/* <!-- Mobile Menu Button --> */}
          <button className="md:hidden" id="mobile-menu-btn">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* <!-- Mobile Menu --> */}
        <div
          id="mobile-menu"
          className="md:hidden hidden bg-orange-50 p-4 mt-2 rounded shadow-lg"
        >
          <a
            href="#"
            className="block py-2 text-gray-700 hover:text-amber-800"
            onclick="goToPage('home'); hideMobileMenu()"
          >
            Home
          </a>
          <a
            href="#"
            className="block py-2 text-gray-700 hover:text-amber-800"
            onclick="goToPage('tanks'); hideMobileMenu()"
          >
            Tanks
          </a>
          <a
            href="#"
            className="block py-2 text-gray-700 hover:text-amber-800"
            onclick="goToPage('history'); hideMobileMenu()"
          >
            History
          </a>
          <a
            href="#"
            className="block py-2 text-gray-700 hover:text-amber-800"
            onclick="goToPage('gallery'); hideMobileMenu()"
          >
            Gallery
          </a>
        </div>
      </div>
    </nav>
  );
};
export default NavBar;
