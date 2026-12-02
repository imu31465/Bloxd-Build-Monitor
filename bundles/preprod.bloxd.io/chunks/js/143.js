export const id = 143;
export const ids = [142, 143, 729];
export const modules = {
  8025: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => pV
    });
    var tV = PV(1452);

    function pV(VV) {
      let {
        href: XV,
        children: PV
      } = VV;
      return (0, tV.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: XV,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [PV, " ", (0, tV.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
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