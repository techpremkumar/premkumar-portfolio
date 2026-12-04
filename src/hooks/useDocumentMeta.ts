import { useEffect } from "react";

interface MetaOptions {
  title: string;
  description?: string;
}

const setMeta = (name: string, content: string, property = false) => {
  const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
  let element = document.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(property ? "property" : "name", name);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

export const useDocumentMeta = ({ title, description }: MetaOptions) => {
  useEffect(() => {
    document.title = title;
    setMeta("og:title", title, true);
    if (description) {
      setMeta("description", description);
      setMeta("og:description", description, true);
      setMeta("twitter:description", description);
    }
  }, [title, description]);
};
