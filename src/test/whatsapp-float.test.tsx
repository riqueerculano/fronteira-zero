import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { WhatsAppFloat } from "@/components/fz/WhatsAppFloat";
import { WHATSAPP, whatsappUrl } from "@/lib/fz-data";

describe("Botão flutuante de WhatsApp", () => {
  it("monta a URL com o número configurado e a mensagem pré-preenchida", () => {
    const digits = WHATSAPP.number.replace(/\D/g, "");
    expect(whatsappUrl()).toBe(`https://wa.me/${digits}?text=${encodeURIComponent(WHATSAPP.message)}`);
  });

  it("abre o WhatsApp em nova aba sem expor a janela de origem", () => {
    render(<WhatsAppFloat />);
    const link = screen.getByRole("link", { name: /whatsapp/i });
    expect(link).toHaveAttribute("href", whatsappUrl());
    expect(link).toHaveAttribute("target", "_blank");
    expect(link.getAttribute("rel")).toContain("noopener");
  });
});
