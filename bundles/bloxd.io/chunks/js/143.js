export const id = 143;
export const ids = [142, 143, 727];
export const modules = {
  7797: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(1423);

    function sr(rr) {
      let {
        href: Lr,
        children: tr
      } = rr;
      return (0, pr.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Lr,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [tr, " ", (0, pr.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  7793: (rr, Lr, tr) => {
    tr.d(Lr, {
      WorldCodeAiChatGptNotice: () => qr,
      WorldCodeAiDeepSeekNotice: () => yr,
      WorldCodeAiMistralNotice: () => Nr,
      c: () => Cr,
      g: () => Rr,
      j: () => Sr,
      n: () => kr,
      o: () => br
    });
    var pr = tr(1317),
      sr = tr(7797),
      Kr = tr(1423);
    const Cr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      br = "https://openai.com/policies/terms-of-use/",
      kr = "https://openai.com/policies/privacy-policy/",
      Sr = "https://openai.com/enterprise-privacy/",
      Rr = "https://legal.mistral.ai/terms/privacy-policy";

    function Nr() {
      const {
        t: rr
      } = (0, pr.z)();
      return (0, Kr.jsxs)(Kr.Fragment, {
        children: [rr("aiHelperSafetyCheck:notice"), " ", (0, Kr.jsx)(sr.e, {
          href: Sr,
          children: rr("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Kr.jsx)(sr.e, {
          href: Rr,
          children: rr("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function yr() {
      const {
        t: rr
      } = (0, pr.z)();
      return (0, Kr.jsxs)(Kr.Fragment, {
        children: [rr("superBotXd:deepSeekNotice"), " ", (0, Kr.jsx)(sr.e, {
          href: Cr,
          children: rr("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function qr() {
      const {
        t: rr
      } = (0, pr.z)();
      return (0, Kr.jsxs)(Kr.Fragment, {
        children: [rr("aiHelperChatGpt:notice"), " ", (0, Kr.jsx)(sr.e, {
          href: br,
          children: rr("aiHelperChatGpt:terms")
        }), " ", (0, Kr.jsx)(sr.e, {
          href: kr,
          children: rr("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);