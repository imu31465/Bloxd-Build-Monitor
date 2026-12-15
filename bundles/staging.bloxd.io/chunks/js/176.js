export const id = 176;
export const ids = [175, 176, 722];
export const modules = {
  9403: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(1349);

    function sD(DD) {
      let {
        href: JD,
        children: FD
      } = DD;
      return (0, kD.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: JD,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [FD, " ", (0, kD.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  9399: (DD, JD, FD) => {
    FD.d(JD, {
      WorldCodeAiChatGptNotice: () => eD,
      WorldCodeAiDeepSeekNotice: () => tD,
      WorldCodeAiMistralNotice: () => jD,
      d: () => xD,
      h: () => zD,
      j: () => pD,
      k: () => uD,
      o: () => dD
    });
    var kD = FD(1447),
      sD = FD(9403),
      UD = FD(1349);
    const xD = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      dD = "https://openai.com/policies/terms-of-use/",
      uD = "https://openai.com/policies/privacy-policy/",
      pD = "https://openai.com/enterprise-privacy/",
      zD = "https://legal.mistral.ai/terms/privacy-policy";

    function jD() {
      const {
        t: DD
      } = (0, kD.I)();
      return (0, UD.jsxs)(UD.Fragment, {
        children: [DD("aiHelperSafetyCheck:notice"), " ", (0, UD.jsx)(sD.b, {
          href: pD,
          children: DD("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, UD.jsx)(sD.b, {
          href: zD,
          children: DD("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function tD() {
      const {
        t: DD
      } = (0, kD.I)();
      return (0, UD.jsxs)(UD.Fragment, {
        children: [DD("superBotXd:deepSeekNotice"), " ", (0, UD.jsx)(sD.b, {
          href: xD,
          children: DD("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function eD() {
      const {
        t: DD
      } = (0, kD.I)();
      return (0, UD.jsxs)(UD.Fragment, {
        children: [DD("aiHelperChatGpt:notice"), " ", (0, UD.jsx)(sD.b, {
          href: dD,
          children: DD("aiHelperChatGpt:terms")
        }), " ", (0, UD.jsx)(sD.b, {
          href: uD,
          children: DD("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);