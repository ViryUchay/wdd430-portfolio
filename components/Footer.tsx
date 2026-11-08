import { connection } from "next/server";
import { Suspense } from "react";

async function CopyrightYear() {
  await connection();
  return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-4 mt-12">
      <div className="container mx-auto text-center">
        <p>
          Copyright &copy; <Suspense fallback="2026"><CopyrightYear /></Suspense>{" "}
          | Vivian Eze | All rights reserved
        </p>
      </div>
    </footer>
  );
}