import { useEffect } from "react";

export const useDocumentTitle = (title) => {
  useEffect(() => {
    document.title = title ? `${title} | MyStore` : "MyStore - Your Online Shopping Destination";
  }, [title]);
};
