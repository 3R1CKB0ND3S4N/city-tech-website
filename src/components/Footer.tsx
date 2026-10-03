import Link from "next/link";
import { Brand } from "./Brand";
import { contact, expertise } from "@/lib/content";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Brand />
          <span className="eyebrow">Part of City Hub</span>
        </div>
        <nav aria-label="Navegação do rodapé">
          {[
            ["servicos", "Serviços"],
            ["city-tech", "City Tech"],
            ["city-hub", "City Hub"],
            ["contato", "Contato"],
          ].map(([id, t]) => (
            <Link key={id} href={"/#" + id}>
              {t}
            </Link>
          ))}
        </nav>
        <nav aria-label="Competências">
          {expertise.map((e) => (
            <Link key={e.id} href={e.href}>
              {e.name}
            </Link>
          ))}
        </nav>
        <div className="footer-contact">
          <Link href={"mailto:" + contact.email}>{contact.email}</Link>
          <Link
            href={contact.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            {contact.phone} ↗
          </Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} City Tech</span>
        <span>Ideias merecem existir.</span>
        <Link href="/#inicio">Voltar ao topo ↑</Link>
      </div>
    </footer>
  );
}
