export const id = 191;
export const ids = [190, 191, 728];
export const modules = {
  10150: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(1411);

    function qe(ee) {
      let {
        href: Pe,
        children: Ne
      } = ee;
      return (0, Me.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Pe,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Ne, " ", (0, Me.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  10145: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      WorldCodeAiChatGptNotice: () => Le,
      WorldCodeAiDeepSeekNotice: () => Re,
      WorldCodeAiMistralNotice: () => xe,
      e: () => Ye,
      i: () => Qe,
      m: () => se,
      p: () => le,
      t: () => te
    });
    var Me = Ne(1535),
      qe = Ne(10150),
      ye = Ne(1411);
    const Ye = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      te = "https://openai.com/policies/terms-of-use/",
      le = "https://openai.com/policies/privacy-policy/",
      se = "https://openai.com/enterprise-privacy/",
      Qe = "https://legal.mistral.ai/terms/privacy-policy";

    function xe() {
      const {
        t: ee
      } = (0, Me.D)();
      return (0, ye.jsxs)(ye.Fragment, {
        children: [ee("aiHelperSafetyCheck:notice"), " ", (0, ye.jsx)(qe.d, {
          href: se,
          children: ee("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, ye.jsx)(qe.d, {
          href: Qe,
          children: ee("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function Re() {
      const {
        t: ee
      } = (0, Me.D)();
      return (0, ye.jsxs)(ye.Fragment, {
        children: [ee("superBotXd:deepSeekNotice"), " ", (0, ye.jsx)(qe.d, {
          href: Ye,
          children: ee("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Le() {
      const {
        t: ee
      } = (0, Me.D)();
      return (0, ye.jsxs)(ye.Fragment, {
        children: [ee("aiHelperChatGpt:notice"), " ", (0, ye.jsx)(qe.d, {
          href: te,
          children: ee("aiHelperChatGpt:terms")
        }), " ", (0, ye.jsx)(qe.d, {
          href: le,
          children: ee("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);