export const id = 165;
export const ids = [165];
export const modules = {
  9197: (pp, op, gp) => {
    gp.d(op, {
      WorldCodeAiChatGptNotice: () => jp,
      WorldCodeAiDeepSeekNotice: () => bp,
      WorldCodeAiMistralNotice: () => lp,
      e: () => Op,
      i: () => Ip,
      j: () => Bp,
      l: () => ap,
      o: () => Dp
    });
    var Zp = gp(1521),
      Tp = gp(9201),
      zp = gp(1620);
    const Op = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Dp = "https://openai.com/policies/terms-of-use/",
      ap = "https://openai.com/policies/privacy-policy/",
      Bp = "https://openai.com/enterprise-privacy/",
      Ip = "https://legal.mistral.ai/terms/privacy-policy";

    function lp() {
      const {
        t: pp
      } = (0, Zp.D)();
      return (0, zp.jsxs)(zp.Fragment, {
        children: [pp("aiHelperSafetyCheck:notice"), " ", (0, zp.jsx)(Tp.d, {
          href: Bp,
          children: pp("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, zp.jsx)(Tp.d, {
          href: Ip,
          children: pp("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function bp() {
      const {
        t: pp
      } = (0, Zp.D)();
      return (0, zp.jsxs)(zp.Fragment, {
        children: [pp("superBotXd:deepSeekNotice"), " ", (0, zp.jsx)(Tp.d, {
          href: Op,
          children: pp("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function jp() {
      const {
        t: pp
      } = (0, Zp.D)();
      return (0, zp.jsxs)(zp.Fragment, {
        children: [pp("aiHelperChatGpt:notice"), " ", (0, zp.jsx)(Tp.d, {
          href: Dp,
          children: pp("aiHelperChatGpt:terms")
        }), " ", (0, zp.jsx)(Tp.d, {
          href: ap,
          children: pp("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);