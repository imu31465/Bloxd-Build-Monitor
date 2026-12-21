export const id = 191;
export const ids = [190, 191, 728];
export const modules = {
  10040: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(1413);

    function Yk(kk) {
      let {
        href: Rk,
        children: jk
      } = kk;
      return (0, rk.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Rk,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [jk, " ", (0, rk.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10037: (kk, Rk, jk) => {
    jk.d(Rk, {
      WorldCodeAiChatGptNotice: () => Ek,
      WorldCodeAiDeepSeekNotice: () => Ck,
      WorldCodeAiMistralNotice: () => Ak,
      e: () => wk,
      g: () => Uk,
      k: () => yk,
      m: () => ck,
      o: () => Tk
    });
    var rk = jk(1528),
      Yk = jk(10040),
      Qk = jk(1413);
    const wk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Tk = "https://openai.com/policies/terms-of-use/",
      ck = "https://openai.com/policies/privacy-policy/",
      yk = "https://openai.com/enterprise-privacy/",
      Uk = "https://legal.mistral.ai/terms/privacy-policy";

    function Ak() {
      const {
        t: kk
      } = (0, rk.D)();
      return (0, Qk.jsxs)(Qk.Fragment, {
        children: [kk("aiHelperSafetyCheck:notice"), " ", (0, Qk.jsx)(Yk.e, {
          href: yk,
          children: kk("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Qk.jsx)(Yk.e, {
          href: Uk,
          children: kk("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Ck() {
      const {
        t: kk
      } = (0, rk.D)();
      return (0, Qk.jsxs)(Qk.Fragment, {
        children: [kk("superBotXd:deepSeekNotice"), " ", (0, Qk.jsx)(Yk.e, {
          href: wk,
          children: kk("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Ek() {
      const {
        t: kk
      } = (0, rk.D)();
      return (0, Qk.jsxs)(Qk.Fragment, {
        children: [kk("aiHelperChatGpt:notice"), " ", (0, Qk.jsx)(Yk.e, {
          href: Tk,
          children: kk("aiHelperChatGpt:terms")
        }), " ", (0, Qk.jsx)(Yk.e, {
          href: ck,
          children: kk("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);