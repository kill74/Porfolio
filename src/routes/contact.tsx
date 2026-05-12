import { PixelButton } from "@/components/chrome/PixelButton";
import { Window } from "@/components/chrome/Window";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contacto — PIXEL//DEV" },
      {
        name: "description",
        content: "Assina o livro de visitas, manda email, ou encontra as redes sociais.",
      },
      { property: "og:title", content: "Contacto — PIXEL//DEV" },
      {
        property: "og:description",
        content: "Entra em contacto — livro de visitas, emails e sociais.",
      },
    ],
  }),
  component: ContactPage,
});

const SOCIALS = [
  { label: "GITHUB", color: "bg-ink text-paper", href: "https://github.com/kill74" },
  {
    label: "LINKEDIN",
    color: "bg-retro-cyan text-ink",
    href: "https://www.linkedin.com/in/guilherme-sales-35a580299/",
  },
  {
    label: "MANDAR EMAIL",
    color: "bg-retro-yellow text-ink",
    href: "mailto:guilhermesales4563@gmail.com",
  },
];

function ContactPage() {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Mensagem (Portfólio) de ${name || "anon"}`);
    const body = encodeURIComponent(msg);
    setSent(true);
    setTimeout(
      () =>
        (window.location.href = `mailto:guilhermesales4563@gmail.com?subject=${subject}&body=${body}`),
      100,
    );
  };

  return (
    <div className="space-y-6">
      <h1 className="font-pixel text-2xl sm:text-3xl">► CONTACTOS.SYS</h1>

      <div className="grid md:grid-cols-2 gap-6">
        <Window title="livro_de_visitas.htm" tone="magenta">
          <form onSubmit={submit} className="space-y-3">
            <label className="block font-pixel text-[10px]">
              O TEU NOME
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full pixel-border bg-paper px-3 py-2 font-mono-retro text-lg outline-none focus:bg-retro-yellow"
                placeholder="utilizador_fixe"
              />
            </label>
            <label className="block font-pixel text-[10px]">
              MENSAGEM
              <textarea
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                rows={5}
                className="mt-1 w-full pixel-border bg-paper px-3 py-2 font-mono-retro text-lg outline-none focus:bg-retro-cyan/40"
                placeholder="diz olá, propostas de trabalho, etc..."
              />
            </label>
            <PixelButton type="submit" tone="lime">
              ► ASSINAR LIVRO DE VISITAS
            </PixelButton>
            {sent && (
              <p className="font-pixel text-[10px] text-retro-magenta">
                ENVIADO! ☆ obrigado pela visita.
              </p>
            )}
          </form>
        </Window>

        <Window title="links.url" tone="cyan">
          <p className="font-mono-retro text-lg mb-3">Ou podes encontrar-me aqui:</p>
          <div className="grid grid-cols-2 gap-3">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`pixel-border pixel-shadow-sm font-pixel text-[10px] py-3 px-2 text-center hover:-translate-y-[2px] transition-transform ${s.color}`}
              >
                {s.label}
              </a>
            ))}
          </div>
          <div className="mt-6 font-pixel text-[8px] opacity-70">
            ★ melhor tempo de resposta: dias úteis, 9h às 18h ★
          </div>
        </Window>
      </div>
    </div>
  );
}
