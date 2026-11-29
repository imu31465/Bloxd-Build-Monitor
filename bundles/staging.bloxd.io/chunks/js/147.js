export const id = 147;
export const ids = [147];
export const modules = {
  7484: (XX, RX, CX) => {
    CX.d(RX, {
      WorldCodeAiChatGptNotice: () => cX,
      WorldCodeAiDeepSeekNotice: () => LX,
      e: () => AX,
      h: () => iX,
      j: () => oX
    });
    var fX = CX(1275),
      aX = CX(7492),
      nX = CX(1373);
    const AX = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      oX = "https://openai.com/policies/terms-of-use/",
      iX = "https://openai.com/policies/privacy-policy/";

    function LX() {
      const {
        t: XX
      } = (0, fX.E)();
      return (0, nX.jsxs)(nX.Fragment, {
        children: [XX("superBotXd:deepSeekNotice"), " ", (0, nX.jsx)(aX.c, {
          href: AX,
          children: XX("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function cX() {
      const {
        t: XX
      } = (0, fX.E)();
      return (0, nX.jsxs)(nX.Fragment, {
        children: [XX("aiHelperChatGpt:notice"), " ", (0, nX.jsx)(aX.c, {
          href: oX,
          children: XX("aiHelperChatGpt:terms")
        }), " ", (0, nX.jsx)(aX.c, {
          href: iX,
          children: XX("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);