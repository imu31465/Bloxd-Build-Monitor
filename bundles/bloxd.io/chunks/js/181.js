export const id = 181;
export const ids = [180, 181, 728];
export const modules = {
  9795: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI
    });
    var pI = iI(1453);

    function rI(II) {
      let {
        href: JI,
        children: iI
      } = II;
      return (0, pI.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: JI,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [iI, " ", (0, pI.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  9787: (II, JI, iI) => {
    iI.d(JI, {
      WorldCodeAiChatGptNotice: () => eI,
      WorldCodeAiDeepSeekNotice: () => kI,
      WorldCodeAiMistralNotice: () => xI,
      e: () => EI,
      h: () => uI,
      i: () => MI,
      j: () => wI,
      m: () => gI
    });
    var pI = iI(1566),
      rI = iI(9795),
      mI = iI(1453);
    const EI = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      gI = "https://openai.com/policies/terms-of-use/",
      wI = "https://openai.com/policies/privacy-policy/",
      MI = "https://openai.com/enterprise-privacy/",
      uI = "https://legal.mistral.ai/terms/privacy-policy";

    function xI() {
      const {
        t: II
      } = (0, pI.D)();
      return (0, mI.jsxs)(mI.Fragment, {
        children: [II("aiHelperSafetyCheck:notice"), " ", (0, mI.jsx)(rI.d, {
          href: MI,
          children: II("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, mI.jsx)(rI.d, {
          href: uI,
          children: II("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function kI() {
      const {
        t: II
      } = (0, pI.D)();
      return (0, mI.jsxs)(mI.Fragment, {
        children: [II("superBotXd:deepSeekNotice"), " ", (0, mI.jsx)(rI.d, {
          href: EI,
          children: II("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function eI() {
      const {
        t: II
      } = (0, pI.D)();
      return (0, mI.jsxs)(mI.Fragment, {
        children: [II("aiHelperChatGpt:notice"), " ", (0, mI.jsx)(rI.d, {
          href: gI,
          children: II("aiHelperChatGpt:terms")
        }), " ", (0, mI.jsx)(rI.d, {
          href: wI,
          children: II("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);