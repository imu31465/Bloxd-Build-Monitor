export const id = 153;
export const ids = [152, 153, 760];
export const modules = {
  8781: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(1481);

    function ns(ss) {
      let {
        href: ws,
        children: Gs
      } = ss;
      return (0, us.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: ws,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Gs, " ", (0, us.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8779: (ss, ws, Gs) => {
    Gs.d(ws, {
      WorldCodeAiChatGptNotice: () => xs,
      WorldCodeAiDeepSeekNotice: () => Ps,
      WorldCodeAiMistralNotice: () => Us,
      b: () => Es,
      e: () => Zs,
      i: () => os,
      m: () => bs,
      q: () => Ks
    });
    var us = Gs(1389),
      ns = Gs(8781),
      cs = Gs(1481);
    const Es = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Ks = "https://openai.com/policies/terms-of-use/",
      bs = "https://openai.com/policies/privacy-policy/",
      os = "https://openai.com/enterprise-privacy/",
      Zs = "https://legal.mistral.ai/terms/privacy-policy";

    function Us() {
      const {
        t: ss
      } = (0, us.B)();
      return (0, cs.jsxs)(cs.Fragment, {
        children: [ss("aiHelperSafetyCheck:notice"), " ", (0, cs.jsx)(ns.d, {
          href: os,
          children: ss("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, cs.jsx)(ns.d, {
          href: Zs,
          children: ss("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Ps() {
      const {
        t: ss
      } = (0, us.B)();
      return (0, cs.jsxs)(cs.Fragment, {
        children: [ss("superBotXd:deepSeekNotice"), " ", (0, cs.jsx)(ns.d, {
          href: Es,
          children: ss("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function xs() {
      const {
        t: ss
      } = (0, us.B)();
      return (0, cs.jsxs)(cs.Fragment, {
        children: [ss("aiHelperChatGpt:notice"), " ", (0, cs.jsx)(ns.d, {
          href: Ks,
          children: ss("aiHelperChatGpt:terms")
        }), " ", (0, cs.jsx)(ns.d, {
          href: bs,
          children: ss("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);