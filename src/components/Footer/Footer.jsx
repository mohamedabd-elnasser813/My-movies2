import React from "react";

export default function Footer() {
  return (
    <>
      <footer className="bg-gray-700 border border-amber-50 text-gray-300 py-8 ">
        <div className="container mx-auto px-6">
          <div className=" mt-2 pt-4 text-center text-sm">
            <p>
              All rights reserved &copy; {new Date().getFullYear()} mohamed abd elnasser
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
