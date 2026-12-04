export const id = 147;
export const ids = [146, 147, 746];
export const modules = {
  8250: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(1552);

    function as(ss) {
      let {
        href: Ms,
        children: qs
      } = ss;
      return (0, Ps.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Ms,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [qs, " ", (0, Ps.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8245: (ss, Ms, qs) => {
    qs.d(Ms, {
      WorldCodeAiChatGptNotice: () => os,
      WorldCodeAiDeepSeekNotice: () => ds,
      WorldCodeAiMistralNotice: () => Xs,
      e: () => bs,
      h: () => zs,
      i: () => Fs,
      k: () => vs,
      o: () => gs
    });
    var Ps = qs(1467),
      as = qs(8250),
      Ys = qs(1552);
    const bs = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      gs = "https://openai.com/policies/terms-of-use/",
      vs = "https://openai.com/policies/privacy-policy/",
      Fs = "https://openai.com/enterprise-privacy/",
      zs = "https://legal.mistral.ai/terms/privacy-policy";

    function Xs() {
      const {
        t: ss
      } = (0, Ps.H)();
      return (0, Ys.jsxs)(Ys.Fragment, {
        children: [ss("aiHelperSafetyCheck:notice"), " ", (0, Ys.jsx)(as.d, {
          href: Fs,
          children: ss("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Ys.jsx)(as.d, {
          href: zs,
          children: ss("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function ds() {
      const {
        t: ss
      } = (0, Ps.H)();
      return (0, Ys.jsxs)(Ys.Fragment, {
        children: [ss("superBotXd:deepSeekNotice"), " ", (0, Ys.jsx)(as.d, {
          href: bs,
          children: ss("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function os() {
      const {
        t: ss
      } = (0, Ps.H)();
      return (0, Ys.jsxs)(Ys.Fragment, {
        children: [ss("aiHelperChatGpt:notice"), " ", (0, Ys.jsx)(as.d, {
          href: gs,
          children: ss("aiHelperChatGpt:terms")
        }), " ", (0, Ys.jsx)(as.d, {
          href: vs,
          children: ss("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);