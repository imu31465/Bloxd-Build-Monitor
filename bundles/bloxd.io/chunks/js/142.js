export const id = 142;
export const ids = [142];
export const modules = {
  7688: (ss, Qs, fs) => {
    fs.d(Qs, {
      WorldCodeAiChatGptNotice: () => Us,
      WorldCodeAiDeepSeekNotice: () => vs,
      e: () => Ks,
      g: () => Fs,
      j: () => ls
    });
    var Ts = fs(1260),
      ws = fs(7695),
      Ds = fs(1357);
    const Ks = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      ls = "https://openai.com/policies/terms-of-use/",
      Fs = "https://openai.com/policies/privacy-policy/";

    function vs() {
      const {
        t: ss
      } = (0, Ts.D)();
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [ss("superBotXd:deepSeekNotice"), " ", (0, Ds.jsx)(ws.e, {
          href: Ks,
          children: ss("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Us() {
      const {
        t: ss
      } = (0, Ts.D)();
      return (0, Ds.jsxs)(Ds.Fragment, {
        children: [ss("aiHelperChatGpt:notice"), " ", (0, Ds.jsx)(ws.e, {
          href: ls,
          children: ss("aiHelperChatGpt:terms")
        }), " ", (0, Ds.jsx)(ws.e, {
          href: Fs,
          children: ss("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);