import React from "react";

export default function Header({ text }) {
  return (
    <>
      <h1 className="text-gray-50 text-xl font-bold">{text}</h1>
    </>
  );
}
