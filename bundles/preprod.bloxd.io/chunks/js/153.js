export const id = 153;
export const ids = [152, 153, 756];
export const modules = {
  8617: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP
    });
    var AP = RP(1536);

    function fP(PP) {
      let {
        href: JP,
        children: RP
      } = PP;
      return (0, AP.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: JP,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [RP, " ", (0, AP.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8614: (PP, JP, RP) => {
    RP.d(JP, {
      WorldCodeAiChatGptNotice: () => vP,
      WorldCodeAiDeepSeekNotice: () => jP,
      WorldCodeAiMistralNotice: () => gP,
      e: () => SP,
      g: () => IP,
      k: () => wP,
      n: () => lP,
      r: () => GP
    });
    var AP = RP(1442),
      fP = RP(8617),
      sP = RP(1536);
    const SP = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      GP = "https://openai.com/policies/terms-of-use/",
      lP = "https://openai.com/policies/privacy-policy/",
      wP = "https://openai.com/enterprise-privacy/",
      IP = "https://legal.mistral.ai/terms/privacy-policy";

    function gP() {
      const {
        t: PP
      } = (0, AP.A)();
      return (0, sP.jsxs)(sP.Fragment, {
        children: [PP("aiHelperSafetyCheck:notice"), " ", (0, sP.jsx)(fP.e, {
          href: wP,
          children: PP("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, sP.jsx)(fP.e, {
          href: IP,
          children: PP("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function jP() {
      const {
        t: PP
      } = (0, AP.A)();
      return (0, sP.jsxs)(sP.Fragment, {
        children: [PP("superBotXd:deepSeekNotice"), " ", (0, sP.jsx)(fP.e, {
          href: SP,
          children: PP("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function vP() {
      const {
        t: PP
      } = (0, AP.A)();
      return (0, sP.jsxs)(sP.Fragment, {
        children: [PP("aiHelperChatGpt:notice"), " ", (0, sP.jsx)(fP.e, {
          href: GP,
          children: PP("aiHelperChatGpt:terms")
        }), " ", (0, sP.jsx)(fP.e, {
          href: lP,
          children: PP("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);