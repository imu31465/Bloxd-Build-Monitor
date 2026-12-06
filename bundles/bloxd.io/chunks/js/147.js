export const id = 147;
export const ids = [146, 147, 746];
export const modules = {
  8462: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(1516);

    function os(ss) {
      let {
        href: Cs,
        children: ts
      } = ss;
      return (0, ks.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Cs,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [ts, " ", (0, ks.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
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