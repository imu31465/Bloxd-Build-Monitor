export const id = 165;
export const ids = [165];
export const modules = {
  9085: (OO, yO, EO) => {
    EO.d(yO, {
      WorldCodeAiChatGptNotice: () => tO,
      WorldCodeAiDeepSeekNotice: () => VO,
      WorldCodeAiMistralNotice: () => hO,
      b: () => nO,
      e: () => QO,
      h: () => HO,
      i: () => BO,
      m: () => dO
    });
    var kO = EO(1358),
      LO = EO(9087),
      zO = EO(1265);
    const nO = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      dO = "https://openai.com/policies/terms-of-use/",
      BO = "https://openai.com/policies/privacy-policy/",
      HO = "https://openai.com/enterprise-privacy/",
      QO = "https://legal.mistral.ai/terms/privacy-policy";

    function hO() {
      const {
        t: OO
      } = (0, kO.B)();
      return (0, zO.jsxs)(zO.Fragment, {
        children: [OO("aiHelperSafetyCheck:notice"), " ", (0, zO.jsx)(LO.e, {
          href: HO,
          children: OO("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, zO.jsx)(LO.e, {
          href: QO,
          children: OO("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function VO() {
      const {
        t: OO
      } = (0, kO.B)();
      return (0, zO.jsxs)(zO.Fragment, {
        children: [OO("superBotXd:deepSeekNotice"), " ", (0, zO.jsx)(LO.e, {
          href: nO,
          children: OO("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function tO() {
      const {
        t: OO
      } = (0, kO.B)();
      return (0, zO.jsxs)(zO.Fragment, {
        children: [OO("aiHelperChatGpt:notice"), " ", (0, zO.jsx)(LO.e, {
          href: dO,
          children: OO("aiHelperChatGpt:terms")
        }), " ", (0, zO.jsx)(LO.e, {
          href: BO,
          children: OO("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);