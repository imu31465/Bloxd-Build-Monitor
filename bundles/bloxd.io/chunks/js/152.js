export const id = 152;
export const ids = [151, 152, 754];
export const modules = {
  8622: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    var Zx = gx(1526);

    function Px(xx) {
      let {
        href: px,
        children: gx
      } = xx;
      return (0, Zx.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: px,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [gx, " ", (0, Zx.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8613: (xx, px, gx) => {
    gx.d(px, {
      WorldCodeAiChatGptNotice: () => wx,
      WorldCodeAiDeepSeekNotice: () => ax,
      WorldCodeAiMistralNotice: () => sx,
      d: () => bx,
      f: () => kx,
      h: () => zx,
      l: () => fx,
      n: () => Fx
    });
    var Zx = gx(1429),
      Px = gx(8622),
      Ux = gx(1526);
    const bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Fx = "https://openai.com/policies/terms-of-use/",
      fx = "https://openai.com/policies/privacy-policy/",
      zx = "https://openai.com/enterprise-privacy/",
      kx = "https://legal.mistral.ai/terms/privacy-policy";

    function sx() {
      const {
        t: xx
      } = (0, Zx.D)();
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [xx("aiHelperSafetyCheck:notice"), " ", (0, Ux.jsx)(Px.d, {
          href: zx,
          children: xx("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Ux.jsx)(Px.d, {
          href: kx,
          children: xx("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function ax() {
      const {
        t: xx
      } = (0, Zx.D)();
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [xx("superBotXd:deepSeekNotice"), " ", (0, Ux.jsx)(Px.d, {
          href: bx,
          children: xx("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function wx() {
      const {
        t: xx
      } = (0, Zx.D)();
      return (0, Ux.jsxs)(Ux.Fragment, {
        children: [xx("aiHelperChatGpt:notice"), " ", (0, Ux.jsx)(Px.d, {
          href: Fx,
          children: xx("aiHelperChatGpt:terms")
        }), " ", (0, Ux.jsx)(Px.d, {
          href: fx,
          children: xx("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);