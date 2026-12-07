export const id = 152;
export const ids = [151, 152, 754];
export const modules = {
  8537: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    var Yb = Qb(1569);

    function Vb(bb) {
      let {
        href: Lb,
        children: Qb
      } = bb;
      return (0, Yb.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Lb,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Qb, " ", (0, Yb.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8532: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      WorldCodeAiChatGptNotice: () => Xb,
      WorldCodeAiDeepSeekNotice: () => wb,
      WorldCodeAiMistralNotice: () => Fb,
      c: () => Sb,
      f: () => Ab,
      j: () => mb,
      n: () => fb,
      p: () => rb
    });
    var Yb = Qb(1477),
      Vb = Qb(8537),
      Hb = Qb(1569);
    const Sb = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      rb = "https://openai.com/policies/terms-of-use/",
      fb = "https://openai.com/policies/privacy-policy/",
      mb = "https://openai.com/enterprise-privacy/",
      Ab = "https://legal.mistral.ai/terms/privacy-policy";

    function Fb() {
      const {
        t: bb
      } = (0, Yb.F)();
      return (0, Hb.jsxs)(Hb.Fragment, {
        children: [bb("aiHelperSafetyCheck:notice"), " ", (0, Hb.jsx)(Vb.b, {
          href: mb,
          children: bb("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Hb.jsx)(Vb.b, {
          href: Ab,
          children: bb("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function wb() {
      const {
        t: bb
      } = (0, Yb.F)();
      return (0, Hb.jsxs)(Hb.Fragment, {
        children: [bb("superBotXd:deepSeekNotice"), " ", (0, Hb.jsx)(Vb.b, {
          href: Sb,
          children: bb("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Xb() {
      const {
        t: bb
      } = (0, Yb.F)();
      return (0, Hb.jsxs)(Hb.Fragment, {
        children: [bb("aiHelperChatGpt:notice"), " ", (0, Hb.jsx)(Vb.b, {
          href: rb,
          children: bb("aiHelperChatGpt:terms")
        }), " ", (0, Hb.jsx)(Vb.b, {
          href: fb,
          children: bb("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);