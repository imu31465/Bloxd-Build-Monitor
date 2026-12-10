export const id = 160;
export const ids = [159, 160, 681];
export const modules = {
  8660: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(1474);

    function ef(ff) {
      let {
        href: tf,
        children: If
      } = ff;
      return (0, bf.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: tf,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [If, " ", (0, bf.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8651: (ff, tf, If) => {
    If.d(tf, {
      WorldCodeAiChatGptNotice: () => uf,
      WorldCodeAiDeepSeekNotice: () => zf,
      WorldCodeAiMistralNotice: () => Df,
      b: () => nf,
      f: () => sf,
      j: () => df,
      m: () => af,
      o: () => Ef
    });
    var bf = If(1379),
      ef = If(8660),
      Lf = If(1474);
    const nf = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Ef = "https://openai.com/policies/terms-of-use/",
      af = "https://openai.com/policies/privacy-policy/",
      df = "https://openai.com/enterprise-privacy/",
      sf = "https://legal.mistral.ai/terms/privacy-policy";

    function Df() {
      const {
        t: ff
      } = (0, bf.B)();
      return (0, Lf.jsxs)(Lf.Fragment, {
        children: [ff("aiHelperSafetyCheck:notice"), " ", (0, Lf.jsx)(ef.d, {
          href: df,
          children: ff("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Lf.jsx)(ef.d, {
          href: sf,
          children: ff("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function zf() {
      const {
        t: ff
      } = (0, bf.B)();
      return (0, Lf.jsxs)(Lf.Fragment, {
        children: [ff("superBotXd:deepSeekNotice"), " ", (0, Lf.jsx)(ef.d, {
          href: nf,
          children: ff("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function uf() {
      const {
        t: ff
      } = (0, bf.B)();
      return (0, Lf.jsxs)(Lf.Fragment, {
        children: [ff("aiHelperChatGpt:notice"), " ", (0, Lf.jsx)(ef.d, {
          href: Ef,
          children: ff("aiHelperChatGpt:terms")
        }), " ", (0, Lf.jsx)(ef.d, {
          href: af,
          children: ff("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);