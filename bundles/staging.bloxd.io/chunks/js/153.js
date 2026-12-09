export const id = 153;
export const ids = [152, 153, 760];
export const modules = {
  8922: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(1504);

    function Rt(tt) {
      let {
        href: pt,
        children: ht
      } = tt;
      return (0, Lt.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: pt,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [ht, " ", (0, Lt.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8918: (tt, pt, ht) => {
    ht.d(pt, {
      WorldCodeAiChatGptNotice: () => Ot,
      WorldCodeAiDeepSeekNotice: () => Tt,
      WorldCodeAiMistralNotice: () => mt,
      b: () => bt,
      d: () => kt,
      f: () => et,
      j: () => Gt,
      n: () => Ut
    });
    var Lt = ht(1418),
      Rt = ht(8922),
      At = ht(1504);
    const bt = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Ut = "https://openai.com/policies/terms-of-use/",
      Gt = "https://openai.com/policies/privacy-policy/",
      et = "https://openai.com/enterprise-privacy/",
      kt = "https://legal.mistral.ai/terms/privacy-policy";

    function mt() {
      const {
        t: tt
      } = (0, Lt.A)();
      return (0, At.jsxs)(At.Fragment, {
        children: [tt("aiHelperSafetyCheck:notice"), " ", (0, At.jsx)(Rt.d, {
          href: et,
          children: tt("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, At.jsx)(Rt.d, {
          href: kt,
          children: tt("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Tt() {
      const {
        t: tt
      } = (0, Lt.A)();
      return (0, At.jsxs)(At.Fragment, {
        children: [tt("superBotXd:deepSeekNotice"), " ", (0, At.jsx)(Rt.d, {
          href: bt,
          children: tt("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Ot() {
      const {
        t: tt
      } = (0, Lt.A)();
      return (0, At.jsxs)(At.Fragment, {
        children: [tt("aiHelperChatGpt:notice"), " ", (0, At.jsx)(Rt.d, {
          href: Ut,
          children: tt("aiHelperChatGpt:terms")
        }), " ", (0, At.jsx)(Rt.d, {
          href: Gt,
          children: tt("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);