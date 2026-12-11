export const id = 165;
export const ids = [164, 165, 686];
export const modules = {
  8950: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    var Kx = Hx(1482);

    function rx(xx) {
      let {
        href: Ex,
        children: Hx
      } = xx;
      return (0, Kx.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Ex,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Hx, " ", (0, Kx.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8948: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      WorldCodeAiChatGptNotice: () => Px,
      WorldCodeAiDeepSeekNotice: () => hx,
      WorldCodeAiMistralNotice: () => px,
      d: () => Bx,
      h: () => Tx,
      k: () => cx,
      m: () => fx,
      o: () => ox
    });
    var Kx = Hx(1391),
      rx = Hx(8950),
      vx = Hx(1482);
    const Bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      ox = "https://openai.com/policies/terms-of-use/",
      fx = "https://openai.com/policies/privacy-policy/",
      cx = "https://openai.com/enterprise-privacy/",
      Tx = "https://legal.mistral.ai/terms/privacy-policy";

    function px() {
      const {
        t: xx
      } = (0, Kx.J)();
      return (0, vx.jsxs)(vx.Fragment, {
        children: [xx("aiHelperSafetyCheck:notice"), " ", (0, vx.jsx)(rx.d, {
          href: cx,
          children: xx("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, vx.jsx)(rx.d, {
          href: Tx,
          children: xx("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function hx() {
      const {
        t: xx
      } = (0, Kx.J)();
      return (0, vx.jsxs)(vx.Fragment, {
        children: [xx("superBotXd:deepSeekNotice"), " ", (0, vx.jsx)(rx.d, {
          href: Bx,
          children: xx("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Px() {
      const {
        t: xx
      } = (0, Kx.J)();
      return (0, vx.jsxs)(vx.Fragment, {
        children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
          href: ox,
          children: xx("aiHelperChatGpt:terms")
        }), " ", (0, vx.jsx)(rx.d, {
          href: fx,
          children: xx("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);