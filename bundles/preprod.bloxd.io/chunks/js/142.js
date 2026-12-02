export const id = 142;
export const ids = [142];
export const modules = {
  8021: (VV, XV, PV) => {
    PV.d(XV, {
      WorldCodeAiChatGptNotice: () => kV,
      WorldCodeAiDeepSeekNotice: () => bV,
      WorldCodeAiMistralNotice: () => cV,
      c: () => IV,
      f: () => ZV,
      h: () => jV,
      i: () => gV,
      k: () => SV
    });
    var tV = PV(1338),
      pV = PV(8025),
      fV = PV(1452);
    const IV = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      SV = "https://openai.com/policies/terms-of-use/",
      gV = "https://openai.com/policies/privacy-policy/",
      jV = "https://openai.com/enterprise-privacy/",
      ZV = "https://legal.mistral.ai/terms/privacy-policy";

    function cV() {
      const {
        t: VV
      } = (0, tV.F)();
      return (0, fV.jsxs)(fV.Fragment, {
        children: [VV("aiHelperSafetyCheck:notice"), " ", (0, fV.jsx)(pV.e, {
          href: jV,
          children: VV("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, fV.jsx)(pV.e, {
          href: ZV,
          children: VV("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function bV() {
      const {
        t: VV
      } = (0, tV.F)();
      return (0, fV.jsxs)(fV.Fragment, {
        children: [VV("superBotXd:deepSeekNotice"), " ", (0, fV.jsx)(pV.e, {
          href: IV,
          children: VV("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function kV() {
      const {
        t: VV
      } = (0, tV.F)();
      return (0, fV.jsxs)(fV.Fragment, {
        children: [VV("aiHelperChatGpt:notice"), " ", (0, fV.jsx)(pV.e, {
          href: SV,
          children: VV("aiHelperChatGpt:terms")
        }), " ", (0, fV.jsx)(pV.e, {
          href: gV,
          children: VV("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);