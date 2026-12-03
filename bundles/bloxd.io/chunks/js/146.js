export const id = 146;
export const ids = [146];
export const modules = {
  8215: (UU, uU, FU) => {
    FU.d(uU, {
      WorldCodeAiChatGptNotice: () => KU,
      WorldCodeAiDeepSeekNotice: () => WU,
      WorldCodeAiMistralNotice: () => oU,
      d: () => pU,
      f: () => AU,
      h: () => dU,
      k: () => NU,
      m: () => nU
    });
    var tU = FU(1424),
      aU = FU(8224),
      gU = FU(1548);
    const pU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      nU = "https://openai.com/policies/terms-of-use/",
      NU = "https://openai.com/policies/privacy-policy/",
      dU = "https://openai.com/enterprise-privacy/",
      AU = "https://legal.mistral.ai/terms/privacy-policy";

    function oU() {
      const {
        t: UU
      } = (0, tU.C)();
      return (0, gU.jsxs)(gU.Fragment, {
        children: [UU("aiHelperSafetyCheck:notice"), " ", (0, gU.jsx)(aU.b, {
          href: dU,
          children: UU("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, gU.jsx)(aU.b, {
          href: AU,
          children: UU("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function WU() {
      const {
        t: UU
      } = (0, tU.C)();
      return (0, gU.jsxs)(gU.Fragment, {
        children: [UU("superBotXd:deepSeekNotice"), " ", (0, gU.jsx)(aU.b, {
          href: pU,
          children: UU("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function KU() {
      const {
        t: UU
      } = (0, tU.C)();
      return (0, gU.jsxs)(gU.Fragment, {
        children: [UU("aiHelperChatGpt:notice"), " ", (0, gU.jsx)(aU.b, {
          href: nU,
          children: UU("aiHelperChatGpt:terms")
        }), " ", (0, gU.jsx)(aU.b, {
          href: NU,
          children: UU("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);