export const id = 160;
export const ids = [159, 160, 681];
export const modules = {
  8762: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(1425);

    function xr(rr) {
      let {
        href: Wr,
        children: or
      } = rr;
      return (0, mr.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Wr,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [or, " ", (0, mr.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8753: (rr, Wr, or) => {
    or.d(Wr, {
      WorldCodeAiChatGptNotice: () => Er,
      WorldCodeAiDeepSeekNotice: () => Sr,
      WorldCodeAiMistralNotice: () => nr,
      d: () => Zr,
      g: () => Xr,
      k: () => gr,
      m: () => Rr,
      q: () => dr
    });
    var mr = or(1329),
      xr = or(8762),
      Vr = or(1425);
    const Zr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      dr = "https://openai.com/policies/terms-of-use/",
      Rr = "https://openai.com/policies/privacy-policy/",
      gr = "https://openai.com/enterprise-privacy/",
      Xr = "https://legal.mistral.ai/terms/privacy-policy";

    function nr() {
      const {
        t: rr
      } = (0, mr.v)();
      return (0, Vr.jsxs)(Vr.Fragment, {
        children: [rr("aiHelperSafetyCheck:notice"), " ", (0, Vr.jsx)(xr.c, {
          href: gr,
          children: rr("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Vr.jsx)(xr.c, {
          href: Xr,
          children: rr("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Sr() {
      const {
        t: rr
      } = (0, mr.v)();
      return (0, Vr.jsxs)(Vr.Fragment, {
        children: [rr("superBotXd:deepSeekNotice"), " ", (0, Vr.jsx)(xr.c, {
          href: Zr,
          children: rr("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Er() {
      const {
        t: rr
      } = (0, mr.v)();
      return (0, Vr.jsxs)(Vr.Fragment, {
        children: [rr("aiHelperChatGpt:notice"), " ", (0, Vr.jsx)(xr.c, {
          href: dr,
          children: rr("aiHelperChatGpt:terms")
        }), " ", (0, Vr.jsx)(xr.c, {
          href: Rr,
          children: rr("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);