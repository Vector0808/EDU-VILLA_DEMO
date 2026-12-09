import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Heart,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [categoriesDropdownOpen, setCategoriesDropdownOpen] = useState(false);

  return (
    <header className="w-full bg-[#f5ece0] border-b border-[#dad2c5]/80 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-18 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: Brand Logo & Divider */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link to="/" className="flex items-center gap-2.5 group">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-7 h-7 sm:w-8 sm:h-8 text-[#1e1c19] stroke-current transition-transform duration-200 group-hover:scale-105"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 34C14 34 13 22 28 12C28 12 36 22 33 32C31 41 19 41 14 34Z" />
              <path d="M14 34C20 28 26 21 28 12" />
            </svg>
            <span className="font-serif tracking-wider text-xl sm:text-2xl font-medium text-[#1e1c19]">
              GRT Store
            </span>
          </Link>

          {/* Vertical Divider */}
          <span className="hidden sm:inline-block h-6 w-px bg-[#dad2c5] ml-1 sm:ml-2" />
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {/* Active Home Pill */}
          <Link
            to="/"
            className="px-4 py-1.5 rounded-full bg-[#bcbaaf] hover:bg-[#b0b1a4] text-[#1e1c19] font-medium text-sm transition-colors shadow-2xs"
          >
            Home
          </Link>

          {/* Shop with Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-[#2c2824] hover:text-[#5d7275] transition-colors cursor-pointer py-2"
            >
              Shop
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  shopDropdownOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>

            {shopDropdownOpen && (
              <div className="absolute top-full left-0 w-44 bg-[#faf6f0] border border-[#dad2c5] rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <Link
                  to="/shop"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  All Products
                </Link>
                <Link
                  to="/shop?category=rings"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Rings
                </Link>
                <Link
                  to="/shop?category=earrings"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Earrings
                </Link>
                <Link
                  to="/shop?category=necklaces"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Necklaces
                </Link>
              </div>
            )}
          </div>

          {/* Categories with Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setCategoriesDropdownOpen(true)}
            onMouseLeave={() => setCategoriesDropdownOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm font-medium text-[#2c2824] hover:text-[#5d7275] transition-colors cursor-pointer py-2"
            >
              Categories
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  categoriesDropdownOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
            </button>

            {categoriesDropdownOpen && (
              <div className="absolute top-full left-0 w-44 bg-[#faf6f0] border border-[#dad2c5] rounded-xl shadow-lg py-2 z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                <Link
                  to="/categories/gold"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Gold
                </Link>
                <Link
                  to="/categories/diamond"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Diamond
                </Link>
                <Link
                  to="/categories/silver"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Silver
                </Link>
                <Link
                  to="/categories/pearls"
                  className="block px-4 py-2 text-sm text-[#2c2824] hover:bg-[#efe5d7] hover:text-[#5d7275] transition-colors"
                >
                  Pearls
                </Link>
              </div>
            )}
          </div>

          {/* Deals */}
          <Link
            to="/deals"
            className="text-sm font-medium text-[#2c2824] hover:text-[#5d7275] transition-colors"
          >
            Deals
          </Link>

          {/* About */}
          <Link
            to="/about"
            className="text-sm font-medium text-[#2c2824] hover:text-[#5d7275] transition-colors"
          >
            About
          </Link>
        </nav>

        {/* Right: Search & Action Icons */}
        <div className="flex items-center gap-3 sm:gap-4 lg:gap-5">
          {/* Search Box */}
          <div className="relative hidden md:flex items-center w-48 lg:w-60 xl:w-72">
            <Search
              className="absolute left-3.5 w-4 h-4 text-[#7a736a] pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full h-10 pl-10 pr-4 bg-transparent border border-[#dad2c5] rounded-xl text-sm text-[#2c2824] placeholder:text-[#7a736a] outline-none transition-all duration-200 focus:border-[#5d7275] focus:ring-1 focus:ring-[#5d7275] hover:border-[#c9bfb1]"
            />
          </div>

          {/* Wishlist Icon */}
          <Link
            to="/wishlist"
            className="p-1.5 text-[#2c2824] hover:text-[#5d7275] transition-colors cursor-pointer"
            aria-label="Wishlist"
          >
            <Heart className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={1.5} />
          </Link>

          {/* Cart Icon with Notification Badge */}
          <Link
            to="/cart"
            className="relative p-1.5 text-[#2c2824] hover:text-[#5d7275] transition-colors cursor-pointer"
            aria-label="Shopping Cart"
          >
            <ShoppingCart className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={1.5} />
            <span className="absolute top-0 right-0 translate-x-1 -translate-y-1 min-w-4.5 h-4.5 px-1 bg-[#5d7275] text-white text-[10px] font-semibold rounded-full flex items-center justify-center shadow-xs">
              3
            </span>
          </Link>

          {/* User Profile / Login */}
          <Link
            to="/login"
            className="p-1.5 text-[#2c2824] hover:text-[#5d7275] transition-colors cursor-pointer"
            aria-label="User Account"
          >
            <User className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={1.5} />
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-1.5 text-[#2c2824] hover:text-[#5d7275] transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" strokeWidth={1.75} />
            ) : (
              <Menu className="w-6 h-6" strokeWidth={1.75} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#dad2c5] bg-[#f5ece0] px-6 py-5 space-y-4 animate-in slide-in-from-top-2 duration-200">
          {/* Mobile Search */}
          <div className="relative flex items-center w-full">
            <Search
              className="absolute left-3.5 w-4 h-4 text-[#7a736a] pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full h-10 pl-10 pr-4 bg-transparent border border-[#dad2c5] rounded-xl text-sm text-[#2c2824] placeholder:text-[#7a736a] outline-none focus:border-[#5d7275] focus:ring-1 focus:ring-[#5d7275]"
            />
          </div>

          {/* Mobile Navigation Links */}
          <div className="flex flex-col space-y-3 pt-2">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-block px-4 py-2 w-fit rounded-full bg-[#bcbaaf] text-[#1e1c19] font-medium text-sm"
            >
              Home
            </Link>
            <Link
              to="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1 text-sm font-medium text-[#2c2824] hover:text-[#5d7275]"
            >
              Shop
            </Link>
            <Link
              to="/categories"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1 text-sm font-medium text-[#2c2824] hover:text-[#5d7275]"
            >
              Categories
            </Link>
            <Link
              to="/deals"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1 text-sm font-medium text-[#2c2824] hover:text-[#5d7275]"
            >
              Deals
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="px-2 py-1 text-sm font-medium text-[#2c2824] hover:text-[#5d7275]"
            >
              About
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

