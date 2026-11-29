import { get } from "@/api/ApiClient";
import { FAQ } from "./types";
import FAQClient from "./FAQClientLazy";

const FAQSection = async () => {
  const response = await get<FAQ[]>("api/v1/content/faqs").catch(() => []);
  if (!response || response.length === 0) {
    return null;
  }
  return <FAQClient faqs={response} />;
};

export default FAQSection;
