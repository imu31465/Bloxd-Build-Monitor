export const id = 147;
export const ids = [147];
export const modules = {
  7601: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      WorldCodeAiChatGptNotice: () => iJ,
      WorldCodeAiDeepSeekNotice: () => FJ,
      d: () => WJ,
      e: () => xJ,
      h: () => PJ
    });
    var eJ = cJ(1201),
      sJ = cJ(7606),
      nJ = cJ(1317);
    const WJ = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      PJ = "https://openai.com/policies/terms-of-use/",
      xJ = "https://openai.com/policies/privacy-policy/";

    function FJ() {
      const {
        t: JJ
      } = (0, eJ.y)();
      return (0, nJ.jsxs)(nJ.Fragment, {
        children: [JJ("superBotXd:deepSeekNotice"), " ", (0, nJ.jsx)(sJ.b, {
          href: WJ,
          children: JJ("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function iJ() {
      const {
        t: JJ
      } = (0, eJ.y)();
      return (0, nJ.jsxs)(nJ.Fragment, {
        children: [JJ("aiHelperChatGpt:notice"), " ", (0, nJ.jsx)(sJ.b, {
          href: PJ,
          children: JJ("aiHelperChatGpt:terms")
        }), " ", (0, nJ.jsx)(sJ.b, {
          href: xJ,
          children: JJ("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);