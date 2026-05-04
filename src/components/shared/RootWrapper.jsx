'use client';
import { useContext } from "react";
import { AuthContext } from "@/context/AuthContext";
import GlobalLoader from "../../app/loading";

export default function RootWrapper({ children }) {
  const { loading } = useContext(AuthContext);

  return (
    <>
      {loading && <GlobalLoader />}
      {/* If loading is true, we keep the content hidden to prevent layout shifts */}
      <div className={loading ? "hidden" : "contents"}>
        {children}
      </div>
    </>
  );
}