export const id = 146;
export const ids = [146];
export const modules = {
  8292: (II, RI, sI) => {
    sI.d(RI, {
      WorldCodeAiChatGptNotice: () => zI,
      WorldCodeAiDeepSeekNotice: () => cI,
      WorldCodeAiMistralNotice: () => AI,
      e: () => eI,
      f: () => lI,
      i: () => OI,
      j: () => MI,
      k: () => gI
    });
    var WI = sI(1468),
      QI = sI(8295),
      TI = sI(1575);
    const eI = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      gI = "https://openai.com/policies/terms-of-use/",
      MI = "https://openai.com/policies/privacy-policy/",
      OI = "https://openai.com/enterprise-privacy/",
      lI = "https://legal.mistral.ai/terms/privacy-policy";

    function AI() {
      const {
        t: II
      } = (0, WI.H)();
      return (0, TI.jsxs)(TI.Fragment, {
        children: [II("aiHelperSafetyCheck:notice"), " ", (0, TI.jsx)(QI.d, {
          href: OI,
          children: II("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, TI.jsx)(QI.d, {
          href: lI,
          children: II("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function cI() {
      const {
        t: II
      } = (0, WI.H)();
      return (0, TI.jsxs)(TI.Fragment, {
        children: [II("superBotXd:deepSeekNotice"), " ", (0, TI.jsx)(QI.d, {
          href: eI,
          children: II("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function zI() {
      const {
        t: II
      } = (0, WI.H)();
      return (0, TI.jsxs)(TI.Fragment, {
        children: [II("aiHelperChatGpt:notice"), " ", (0, TI.jsx)(QI.d, {
          href: gI,
          children: II("aiHelperChatGpt:terms")
        }), " ", (0, TI.jsx)(QI.d, {
          href: MI,
          children: II("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);