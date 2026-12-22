import type { FooterProps } from "../utils/constants";
import { GitHubIcon } from "./Icons";

const link = "cursor-pointer font-medium text-fg-muted transition-colors duration-150 hover:text-fg";

// Lined up with the header's 78rem grid: About on the left, the credit on the right (centred when About is omitted).
const Footer = ({ onAbout }: FooterProps) => {
  return (
    <footer className="border-t border-line text-[0.8125rem] leading-5 text-fg-muted">
      <div className={`mx-auto flex max-w-[78rem] items-center gap-4 px-3 py-2.5 sm:px-4 md:px-8 ${onAbout ? "justify-between" : "justify-center"}`}>
        {onAbout && (
          <button type="button" onClick={onAbout} className={link}>
            About
          </button>
        )}
        <span className="flex items-center gap-2">
          Built by
          <a href="https://github.com/shounaklohokare" target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1.5 font-mono ${link}`}>
            <GitHubIcon className="size-3.5 shrink-0" />
            shounaklohokare
          </a>
        </span>
      </div>
    </footer>
  );
};

export default Footer;
