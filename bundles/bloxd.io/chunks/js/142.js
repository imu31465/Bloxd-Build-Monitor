export const id = 142;
export const ids = [142];
export const modules = {
  7845: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      WorldCodeAiChatGptNotice: () => Dx,
      WorldCodeAiDeepSeekNotice: () => Sx,
      d: () => cx,
      f: () => tx,
      j: () => Jx
    });
    var rx = Ox(1360),
      Kx = Ox(7853),
      hx = Ox(1484);
    const cx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Jx = "https://openai.com/policies/terms-of-use/",
      tx = "https://openai.com/policies/privacy-policy/";

    function Sx() {
      const {
        t: xx
      } = (0, rx.D)();
      return (0, hx.jsxs)(hx.Fragment, {
        children: [xx("superBotXd:deepSeekNotice"), " ", (0, hx.jsx)(Kx.d, {
          href: cx,
          children: xx("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Dx() {
      const {
        t: xx
      } = (0, rx.D)();
      return (0, hx.jsxs)(hx.Fragment, {
        children: [xx("aiHelperChatGpt:notice"), " ", (0, hx.jsx)(Kx.d, {
          href: Jx,
          children: xx("aiHelperChatGpt:terms")
        }), " ", (0, hx.jsx)(Kx.d, {
          href: tx,
          children: xx("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);