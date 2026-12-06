export const id = 146;
export const ids = [146];
export const modules = {
  8459: (ss, Cs, ts) => {
    ts.d(Cs, {
      WorldCodeAiChatGptNotice: () => qs,
      WorldCodeAiDeepSeekNotice: () => Ds,
      WorldCodeAiMistralNotice: () => xs,
      d: () => Ps,
      e: () => ps,
      f: () => hs,
      h: () => zs,
      l: () => Os
    });
    var ks = ts(1428),
      os = ts(8462),
      Es = ts(1516);
    const Ps = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Os = "https://openai.com/policies/terms-of-use/",
      zs = "https://openai.com/policies/privacy-policy/",
      hs = "https://openai.com/enterprise-privacy/",
      ps = "https://legal.mistral.ai/terms/privacy-policy";

    function xs() {
      const {
        t: ss
      } = (0, ks.F)();
      return (0, Es.jsxs)(Es.Fragment, {
        children: [ss("aiHelperSafetyCheck:notice"), " ", (0, Es.jsx)(os.c, {
          href: hs,
          children: ss("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Es.jsx)(os.c, {
          href: ps,
          children: ss("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Ds() {
      const {
        t: ss
      } = (0, ks.F)();
      return (0, Es.jsxs)(Es.Fragment, {
        children: [ss("superBotXd:deepSeekNotice"), " ", (0, Es.jsx)(os.c, {
          href: Ps,
          children: ss("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function qs() {
      const {
        t: ss
      } = (0, ks.F)();
      return (0, Es.jsxs)(Es.Fragment, {
        children: [ss("aiHelperChatGpt:notice"), " ", (0, Es.jsx)(os.c, {
          href: Os,
          children: ss("aiHelperChatGpt:terms")
        }), " ", (0, Es.jsx)(os.c, {
          href: zs,
          children: ss("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);