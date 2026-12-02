import { useContext } from "react";
import { NoticesContext } from "../context/NoticesContext";

export function useNotices() {
  const context = useContext(NoticesContext);
  if (context === null) {
    throw new Error(
      'useNotices debe usarse dentro de <NoticesProvider>'
    );
  }
  return context;
}