export const id = 145;
export const ids = [144, 145, 743];
export const modules = {
  8036: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => RU
    });
    var qU = yU(1548);

    function RU(UU) {
      let {
        href: oU,
        children: yU
      } = UU;
      return (0, qU.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: oU,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [yU, " ", (0, qU.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8034: (UU, oU, yU) => {
    yU.d(oU, {
      WorldCodeAiChatGptNotice: () => PU,
      WorldCodeAiDeepSeekNotice: () => hU,
      WorldCodeAiMistralNotice: () => TU,
      b: () => VU,
      f: () => nU,
      j: () => ZU,
      l: () => MU,
      n: () => kU
    });
    var qU = yU(1440),
      RU = yU(8036),
      DU = yU(1548);
    const VU = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      kU = "https://openai.com/policies/terms-of-use/",
      MU = "https://openai.com/policies/privacy-policy/",
      ZU = "https://openai.com/enterprise-privacy/",
      nU = "https://legal.mistral.ai/terms/privacy-policy";

    function TU() {
      const {
        t: UU
      } = (0, qU.J)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [UU("aiHelperSafetyCheck:notice"), " ", (0, DU.jsx)(RU.b, {
          href: ZU,
          children: UU("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, DU.jsx)(RU.b, {
          href: nU,
          children: UU("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function hU() {
      const {
        t: UU
      } = (0, qU.J)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [UU("superBotXd:deepSeekNotice"), " ", (0, DU.jsx)(RU.b, {
          href: VU,
          children: UU("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function PU() {
      const {
        t: UU
      } = (0, qU.J)();
      return (0, DU.jsxs)(DU.Fragment, {
        children: [UU("aiHelperChatGpt:notice"), " ", (0, DU.jsx)(RU.b, {
          href: kU,
          children: UU("aiHelperChatGpt:terms")
        }), " ", (0, DU.jsx)(RU.b, {
          href: MU,
          children: UU("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);