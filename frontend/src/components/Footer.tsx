import type { FooterProps } from "../utils/constants";

const Footer = ({ onAbout }: FooterProps) => {
  return (
    <footer className="border-t border-line py-2.5 text-center text-[0.8125rem] leading-5 text-fg-subtle">
      {onAbout && (
        <>
          <button type="button" onClick={onAbout} className="cursor-pointer font-semibold text-fg-muted underline-offset-4 hover:text-fg hover:underline">
            About
          </button>
          <span aria-hidden="true"> · </span>
        </>
      )}
      Developed by{" "}
      <a href="https://github.com/shounaklohokare" target="_blank" rel="noopener noreferrer" className="font-semibold text-fg-muted underline-offset-4 hover:text-fg hover:underline">
        shounaklohokare
      </a>
    </footer>
  );
};

export default Footer;
