import React from "react";
import { Link, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";

const Layout = () => {
  const { t, i18n } = useTranslation();

  function TranslateClick(lang) {
    i18n.changeLanguage(lang);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start bg-gray-50 text-gray-800">
      <nav className="w-full flex justify-center gap-8 py-6 bg-white shadow-md">
        <Link
          to="/Home"
          className="text-lg font-medium hover:text-blue-600 transition-colors"
        >
          {t("Header.home")}
        </Link>
        <Link
          to="/About"
          className="text-lg font-medium hover:text-blue-600 transition-colors"
        >
          {t("Header.about")}
        </Link>
      </nav>

      <div className="flex gap-4 mt-6">
        <button
          onClick={() => TranslateClick("ru")}
          className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition"
        >
          🇷🇺 
        </button>
        <button
          onClick={() => TranslateClick("tj")}
          className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition"
        >
          🇹🇯 
        </button>
        <button
          onClick={() => TranslateClick("en")}
          className="border border-gray-300 px-4 py-2 rounded-md hover:bg-gray-100 transition"
        >
          en 
        </button>
      </div>

      <main className="w-full max-w-4xl mt-10 px-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
