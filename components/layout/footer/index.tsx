import CustomElement from "@/components/custom-element";
import FooterTop from "./footer-top";
import FooterSection from "./footer-section";
import FooterCopyright from "./footer-copyright";

export default function Footer() {
  return (
    <CustomElement as="footer" className="footer">
      <CustomElement className="container">
        <FooterTop />
        <FooterSection />
        <FooterCopyright />
      </CustomElement>
    </CustomElement>
  );
}
