export const id = 147;
export const ids = [146, 147, 746];
export const modules = {
  8357: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF
    });
    var KF = IF(1490);

    function sF(FF) {
      let {
        href: cF,
        children: IF
      } = FF;
      return (0, KF.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: cF,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [IF, " ", (0, KF.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8354: (FF, cF, IF) => {
    IF.d(cF, {
      WorldCodeAiChatGptNotice: () => QF,
      WorldCodeAiDeepSeekNotice: () => kF,
      WorldCodeAiMistralNotice: () => GF,
      d: () => uF,
      f: () => rF,
      j: () => oF,
      n: () => bF,
      q: () => iF
    });
    var KF = IF(1393),
      sF = IF(8357),
      AF = IF(1490);
    const uF = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      iF = "https://openai.com/policies/terms-of-use/",
      bF = "https://openai.com/policies/privacy-policy/",
      oF = "https://openai.com/enterprise-privacy/",
      rF = "https://legal.mistral.ai/terms/privacy-policy";

    function GF() {
      const {
        t: FF
      } = (0, KF.F)();
      return (0, AF.jsxs)(AF.Fragment, {
        children: [FF("aiHelperSafetyCheck:notice"), " ", (0, AF.jsx)(sF.c, {
          href: oF,
          children: FF("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, AF.jsx)(sF.c, {
          href: rF,
          children: FF("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function kF() {
      const {
        t: FF
      } = (0, KF.F)();
      return (0, AF.jsxs)(AF.Fragment, {
        children: [FF("superBotXd:deepSeekNotice"), " ", (0, AF.jsx)(sF.c, {
          href: uF,
          children: FF("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function QF() {
      const {
        t: FF
      } = (0, KF.F)();
      return (0, AF.jsxs)(AF.Fragment, {
        children: [FF("aiHelperChatGpt:notice"), " ", (0, AF.jsx)(sF.c, {
          href: iF,
          children: FF("aiHelperChatGpt:terms")
        }), " ", (0, AF.jsx)(sF.c, {
          href: bF,
          children: FF("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);