export const id = 191;
export const ids = [190, 191, 725];
export const modules = {
  10327: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU
    });
    var nU = eU(1435);

    function FU(UU) {
      let {
        href: jU,
        children: eU
      } = UU;
      return (0, nU.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: jU,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [eU, " ", (0, nU.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10322: (UU, jU, eU) => {
    eU.d(jU, {
      WorldCodeAiChatGptNotice: () => lU,
      WorldCodeAiDeepSeekNotice: () => AU,
      WorldCodeAiMistralNotice: () => uU,
      e: () => pU,
      g: () => qU,
      h: () => wU,
      i: () => TU,
      m: () => KU
    });
    var nU = eU(1527),
      FU = eU(10327),
      OU = eU(1435);
    const pU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      KU = "https://openai.com/policies/terms-of-use/",
      TU = "https://openai.com/policies/privacy-policy/",
      wU = "https://openai.com/enterprise-privacy/",
      qU = "https://legal.mistral.ai/terms/privacy-policy";

    function uU() {
      const {
        t: UU
      } = (0, nU.P)();
      return (0, OU.jsxs)(OU.Fragment, {
        children: [UU("aiHelperSafetyCheck:notice"), " ", (0, OU.jsx)(FU.c, {
          href: wU,
          children: UU("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, OU.jsx)(FU.c, {
          href: qU,
          children: UU("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function AU() {
      const {
        t: UU
      } = (0, nU.P)();
      return (0, OU.jsxs)(OU.Fragment, {
        children: [UU("superBotXd:deepSeekNotice"), " ", (0, OU.jsx)(FU.c, {
          href: pU,
          children: UU("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function lU() {
      const {
        t: UU
      } = (0, nU.P)();
      return (0, OU.jsxs)(OU.Fragment, {
        children: [UU("aiHelperChatGpt:notice"), " ", (0, OU.jsx)(FU.c, {
          href: KU,
          children: UU("aiHelperChatGpt:terms")
        }), " ", (0, OU.jsx)(FU.c, {
          href: TU,
          children: UU("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);