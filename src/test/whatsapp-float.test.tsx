import { act, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { WhatsAppFloat } from "@/components/fz/WhatsAppFloat";
import { WHATSAPP, whatsappUrl } from "@/lib/fz-data";

describe("Botão flutuante de WhatsApp", () => {
  it("cede espaço aos CTAs no celular e reaparece quando eles ficam livres", () => {
    const width = window.innerWidth;
    Object.defineProperty(window, "innerWidth", { configurable: true, value: 390 });
    let actionsTop = 900;
    const rect = vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function (this: Element) {
      const top = this.hasAttribute("data-hero-actions") ? actionsTop : 764;
      return { top, bottom: top + 108, left: 20, right: 370, width: 350, height: 108, x: 20, y: top, toJSON: () => ({}) };
    });
    const { unmount } = render(<><div data-hero-actions /><WhatsAppFloat /></>);
    const link = screen.getByRole("link", { name: /whatsapp/i });
    expect(link.style.visibility).toBe("visible");
    actionsTop = 730;
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(link.style.visibility).toBe("hidden");
    actionsTop = 400;
    act(() => window.dispatchEvent(new Event("scroll")));
    expect(link.style.visibility).toBe("visible");
    unmount();
    rect.mockRestore();
    Object.defineProperty(window, "innerWidth", { configurable: true, value: width });
  });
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
