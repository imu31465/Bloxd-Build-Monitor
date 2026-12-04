export const id = 147;
export const ids = [146, 147, 747];
export const modules = {
  8307: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs
    });
    var fs = xs(1518);

    function Bs(ss) {
      let {
        href: ds,
        children: xs
      } = ss;
      return (0, fs.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: ds,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [xs, " ", (0, fs.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8299: (ss, ds, xs) => {
    xs.d(ds, {
      WorldCodeAiChatGptNotice: () => ws,
      WorldCodeAiDeepSeekNotice: () => Ks,
      WorldCodeAiMistralNotice: () => Ns,
      b: () => Ys,
      e: () => qs,
      g: () => Es,
      i: () => rs,
      j: () => Xs
    });
    var fs = xs(1418),
      Bs = xs(8307),
      Gs = xs(1518);
    const Ys = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Xs = "https://openai.com/policies/terms-of-use/",
      rs = "https://openai.com/policies/privacy-policy/",
      Es = "https://openai.com/enterprise-privacy/",
      qs = "https://legal.mistral.ai/terms/privacy-policy";

    function Ns() {
      const {
        t: ss
      } = (0, fs.I)();
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [ss("aiHelperSafetyCheck:notice"), " ", (0, Gs.jsx)(Bs.e, {
          href: Es,
          children: ss("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Gs.jsx)(Bs.e, {
          href: qs,
          children: ss("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Ks() {
      const {
        t: ss
      } = (0, fs.I)();
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [ss("superBotXd:deepSeekNotice"), " ", (0, Gs.jsx)(Bs.e, {
          href: Ys,
          children: ss("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function ws() {
      const {
        t: ss
      } = (0, fs.I)();
      return (0, Gs.jsxs)(Gs.Fragment, {
        children: [ss("aiHelperChatGpt:notice"), " ", (0, Gs.jsx)(Bs.e, {
          href: Xs,
          children: ss("aiHelperChatGpt:terms")
        }), " ", (0, Gs.jsx)(Bs.e, {
          href: rs,
          children: ss("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);