export const id = 143;
export const ids = [142, 143, 727];
export const modules = {
  7856: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(1429);

    function oF(FF) {
      let {
        href: jF,
        children: pF
      } = FF;
      return (0, HF.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: jF,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [pF, " ", (0, HF.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  7850: (FF, jF, pF) => {
    pF.d(jF, {
      WorldCodeAiChatGptNotice: () => iF,
      WorldCodeAiDeepSeekNotice: () => gF,
      WorldCodeAiMistralNotice: () => qF,
      d: () => WF,
      e: () => CF,
      i: () => zF,
      m: () => KF,
      n: () => tF
    });
    var HF = pF(1314),
      oF = pF(7856),
      vF = pF(1429);
    const WF = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      tF = "https://openai.com/policies/terms-of-use/",
      KF = "https://openai.com/policies/privacy-policy/",
      zF = "https://openai.com/enterprise-privacy/",
      CF = "https://legal.mistral.ai/terms/privacy-policy";

    function qF() {
      const {
        t: FF
      } = (0, HF.C)();
      return (0, vF.jsxs)(vF.Fragment, {
        children: [FF("aiHelperSafetyCheck:notice"), " ", (0, vF.jsx)(oF.d, {
          href: zF,
          children: FF("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, vF.jsx)(oF.d, {
          href: CF,
          children: FF("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function gF() {
      const {
        t: FF
      } = (0, HF.C)();
      return (0, vF.jsxs)(vF.Fragment, {
        children: [FF("superBotXd:deepSeekNotice"), " ", (0, vF.jsx)(oF.d, {
          href: WF,
          children: FF("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function iF() {
      const {
        t: FF
      } = (0, HF.C)();
      return (0, vF.jsxs)(vF.Fragment, {
        children: [FF("aiHelperChatGpt:notice"), " ", (0, vF.jsx)(oF.d, {
          href: tF,
          children: FF("aiHelperChatGpt:terms")
        }), " ", (0, vF.jsx)(oF.d, {
          href: KF,
          children: FF("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);