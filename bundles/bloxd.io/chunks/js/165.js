export const id = 165;
export const ids = [165];
export const modules = {
  9350: (YY, QY, bY) => {
    bY.d(QY, {
      WorldCodeAiChatGptNotice: () => CY,
      WorldCodeAiDeepSeekNotice: () => fY,
      WorldCodeAiMistralNotice: () => ZY,
      c: () => qY,
      f: () => pY,
      g: () => yY,
      k: () => VY,
      l: () => BY
    });
    var lY = bY(1517),
      HY = bY(9354),
      vY = bY(1418);
    const qY = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      BY = "https://openai.com/policies/terms-of-use/",
      VY = "https://openai.com/policies/privacy-policy/",
      yY = "https://openai.com/enterprise-privacy/",
      pY = "https://legal.mistral.ai/terms/privacy-policy";

    function ZY() {
      const {
        t: YY
      } = (0, lY.B)();
      return (0, vY.jsxs)(vY.Fragment, {
        children: [YY("aiHelperSafetyCheck:notice"), " ", (0, vY.jsx)(HY.c, {
          href: yY,
          children: YY("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, vY.jsx)(HY.c, {
          href: pY,
          children: YY("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function fY() {
      const {
        t: YY
      } = (0, lY.B)();
      return (0, vY.jsxs)(vY.Fragment, {
        children: [YY("superBotXd:deepSeekNotice"), " ", (0, vY.jsx)(HY.c, {
          href: qY,
          children: YY("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function CY() {
      const {
        t: YY
      } = (0, lY.B)();
      return (0, vY.jsxs)(vY.Fragment, {
        children: [YY("aiHelperChatGpt:notice"), " ", (0, vY.jsx)(HY.c, {
          href: BY,
          children: YY("aiHelperChatGpt:terms")
        }), " ", (0, vY.jsx)(HY.c, {
          href: VY,
          children: YY("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);