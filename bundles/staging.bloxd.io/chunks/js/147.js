export const id = 147;
export const ids = [147];
export const modules = {
  7479: (tt, jt, bt) => {
    bt.d(jt, {
      WorldCodeAiChatGptNotice: () => Jt,
      WorldCodeAiDeepSeekNotice: () => Ct,
      c: () => Wt,
      d: () => Qt,
      g: () => Dt
    });
    var dt = bt(1204),
      qt = bt(7488),
      Kt = bt(1317);
    const Wt = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Dt = "https://openai.com/policies/terms-of-use/",
      Qt = "https://openai.com/policies/privacy-policy/";

    function Ct() {
      const {
        t: tt
      } = (0, dt.J)();
      return (0, Kt.jsxs)(Kt.Fragment, {
        children: [tt("superBotXd:deepSeekNotice"), " ", (0, Kt.jsx)(qt.e, {
          href: Wt,
          children: tt("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Jt() {
      const {
        t: tt
      } = (0, dt.J)();
      return (0, Kt.jsxs)(Kt.Fragment, {
        children: [tt("aiHelperChatGpt:notice"), " ", (0, Kt.jsx)(qt.e, {
          href: Dt,
          children: tt("aiHelperChatGpt:terms")
        }), " ", (0, Kt.jsx)(qt.e, {
          href: Qt,
          children: tt("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);