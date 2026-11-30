export const id = 142;
export const ids = [142];
export const modules = {
  7750: (CC, DC, lC) => {
    lC.d(DC, {
      WorldCodeAiChatGptNotice: () => bC,
      WorldCodeAiDeepSeekNotice: () => vC,
      b: () => AC,
      e: () => LC,
      h: () => KC
    });
    var oC = lC(1312),
      aC = lC(7759),
      PC = lC(1431);
    const AC = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      KC = "https://openai.com/policies/terms-of-use/",
      LC = "https://openai.com/policies/privacy-policy/";

    function vC() {
      const {
        t: CC
      } = (0, oC.E)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [CC("superBotXd:deepSeekNotice"), " ", (0, PC.jsx)(aC.c, {
          href: AC,
          children: CC("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function bC() {
      const {
        t: CC
      } = (0, oC.E)();
      return (0, PC.jsxs)(PC.Fragment, {
        children: [CC("aiHelperChatGpt:notice"), " ", (0, PC.jsx)(aC.c, {
          href: KC,
          children: CC("aiHelperChatGpt:terms")
        }), " ", (0, PC.jsx)(aC.c, {
          href: LC,
          children: CC("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);