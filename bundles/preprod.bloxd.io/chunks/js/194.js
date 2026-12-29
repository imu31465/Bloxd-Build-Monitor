export const id = 194;
export const ids = [193, 194, 712];
export const modules = {
  11083: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    var Xk = Ck(1402);

    function Sk(kk) {
      let {
        href: ek,
        children: Ck
      } = kk;
      return (0, Xk.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: ek,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Ck, " ", (0, Xk.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  11079: (kk, ek, Ck) => {
    Ck.d(ek, {
      WorldCodeAiChatGptNotice: () => Kk,
      WorldCodeAiDeepSeekNotice: () => uk,
      WorldCodeAiMistralNotice: () => dk,
      e: () => wk,
      i: () => Yk,
      j: () => Vk,
      l: () => Gk,
      o: () => ik
    });
    var Xk = Ck(1510),
      Sk = Ck(11083),
      Tk = Ck(1402);
    const wk = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      ik = "https://openai.com/policies/terms-of-use/",
      Gk = "https://openai.com/policies/privacy-policy/",
      Vk = "https://openai.com/enterprise-privacy/",
      Yk = "https://legal.mistral.ai/terms/privacy-policy";

    function dk() {
      const {
        t: kk
      } = (0, Xk.D)();
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [kk("aiHelperSafetyCheck:notice"), " ", (0, Tk.jsx)(Sk.d, {
          href: Vk,
          children: kk("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Tk.jsx)(Sk.d, {
          href: Yk,
          children: kk("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function uk() {
      const {
        t: kk
      } = (0, Xk.D)();
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [kk("superBotXd:deepSeekNotice"), " ", (0, Tk.jsx)(Sk.d, {
          href: wk,
          children: kk("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Kk() {
      const {
        t: kk
      } = (0, Xk.D)();
      return (0, Tk.jsxs)(Tk.Fragment, {
        children: [kk("aiHelperChatGpt:notice"), " ", (0, Tk.jsx)(Sk.d, {
          href: ik,
          children: kk("aiHelperChatGpt:terms")
        }), " ", (0, Tk.jsx)(Sk.d, {
          href: Gk,
          children: kk("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);