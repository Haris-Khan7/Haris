import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-8 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()}{" "}
          <span className="gradient-text font-semibold">Haris Rahman</span>. All rights reserved.
        </p>
        <div className="flex gap-4">
          {[
            { icon: Github, href: "https://github.com/Haris-Khan7" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/haris-rahman7/" },
            { icon: Mail, href: "mailto:harisk00987@gmail.com" },
          ].map(({ icon: Icon, href }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon size={18} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
