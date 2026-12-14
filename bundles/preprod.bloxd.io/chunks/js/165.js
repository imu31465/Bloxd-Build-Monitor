export const id = 165;
export const ids = [164, 165, 695];
export const modules = {
  8957: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(1513);

    function yT(TT) {
      let {
        href: wT,
        children: NT
      } = TT;
      return (0, dT.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: wT,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [NT, " ", (0, dT.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8951: (TT, wT, NT) => {
    NT.d(wT, {
      WorldCodeAiChatGptNotice: () => WT,
      WorldCodeAiDeepSeekNotice: () => mT,
      WorldCodeAiMistralNotice: () => hT,
      e: () => xT,
      g: () => VT,
      j: () => oT,
      n: () => GT,
      q: () => YT
    });
    var dT = NT(1414),
      yT = NT(8957),
      rT = NT(1513);
    const xT = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      YT = "https://openai.com/policies/terms-of-use/",
      GT = "https://openai.com/policies/privacy-policy/",
      oT = "https://openai.com/enterprise-privacy/",
      VT = "https://legal.mistral.ai/terms/privacy-policy";

    function hT() {
      const {
        t: TT
      } = (0, dT.G)();
      return (0, rT.jsxs)(rT.Fragment, {
        children: [TT("aiHelperSafetyCheck:notice"), " ", (0, rT.jsx)(yT.b, {
          href: oT,
          children: TT("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, rT.jsx)(yT.b, {
          href: VT,
          children: TT("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function mT() {
      const {
        t: TT
      } = (0, dT.G)();
      return (0, rT.jsxs)(rT.Fragment, {
        children: [TT("superBotXd:deepSeekNotice"), " ", (0, rT.jsx)(yT.b, {
          href: xT,
          children: TT("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function WT() {
      const {
        t: TT
      } = (0, dT.G)();
      return (0, rT.jsxs)(rT.Fragment, {
        children: [TT("aiHelperChatGpt:notice"), " ", (0, rT.jsx)(yT.b, {
          href: YT,
          children: TT("aiHelperChatGpt:terms")
        }), " ", (0, rT.jsx)(yT.b, {
          href: GT,
          children: TT("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);