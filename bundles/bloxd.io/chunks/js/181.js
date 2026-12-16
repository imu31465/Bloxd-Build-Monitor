export const id = 181;
export const ids = [180, 181, 728];
export const modules = {
  9559: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    var Fw = Uw(1428);

    function Dw(ww) {
      let {
        href: Pw,
        children: Uw
      } = ww;
      return (0, Fw.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Pw,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Uw, " ", (0, Fw.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  9556: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      WorldCodeAiChatGptNotice: () => Qw,
      WorldCodeAiDeepSeekNotice: () => ew,
      WorldCodeAiMistralNotice: () => tw,
      c: () => jw,
      g: () => Kw,
      i: () => Lw,
      l: () => ow,
      m: () => pw
    });
    var Fw = Uw(1527),
      Dw = Uw(9559),
      uw = Uw(1428);
    const jw = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      pw = "https://openai.com/policies/terms-of-use/",
      ow = "https://openai.com/policies/privacy-policy/",
      Lw = "https://openai.com/enterprise-privacy/",
      Kw = "https://legal.mistral.ai/terms/privacy-policy";

    function tw() {
      const {
        t: ww
      } = (0, Fw.F)();
      return (0, uw.jsxs)(uw.Fragment, {
        children: [ww("aiHelperSafetyCheck:notice"), " ", (0, uw.jsx)(Dw.e, {
          href: Lw,
          children: ww("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, uw.jsx)(Dw.e, {
          href: Kw,
          children: ww("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function ew() {
      const {
        t: ww
      } = (0, Fw.F)();
      return (0, uw.jsxs)(uw.Fragment, {
        children: [ww("superBotXd:deepSeekNotice"), " ", (0, uw.jsx)(Dw.e, {
          href: jw,
          children: ww("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Qw() {
      const {
        t: ww
      } = (0, Fw.F)();
      return (0, uw.jsxs)(uw.Fragment, {
        children: [ww("aiHelperChatGpt:notice"), " ", (0, uw.jsx)(Dw.e, {
          href: pw,
          children: ww("aiHelperChatGpt:terms")
        }), " ", (0, uw.jsx)(Dw.e, {
          href: ow,
          children: ww("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);