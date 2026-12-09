export const id = 153;
export const ids = [152, 153, 756];
export const modules = {
  8564: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(1515);

    function Me(ee) {
      let {
        href: Qe,
        children: je
      } = ee;
      return (0, le.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Qe,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [je, " ", (0, le.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  8555: (ee, Qe, je) => {
    je.d(Qe, {
      WorldCodeAiChatGptNotice: () => Ae,
      WorldCodeAiDeepSeekNotice: () => ie,
      WorldCodeAiMistralNotice: () => Ke,
      b: () => Re,
      d: () => oe,
      f: () => re,
      g: () => Ye,
      j: () => ne
    });
    var le = je(1412),
      Me = je(8564),
      ae = je(1515);
    const Re = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      ne = "https://openai.com/policies/terms-of-use/",
      Ye = "https://openai.com/policies/privacy-policy/",
      re = "https://openai.com/enterprise-privacy/",
      oe = "https://legal.mistral.ai/terms/privacy-policy";

    function Ke() {
      const {
        t: ee
      } = (0, le.F)();
      return (0, ae.jsxs)(ae.Fragment, {
        children: [ee("aiHelperSafetyCheck:notice"), " ", (0, ae.jsx)(Me.e, {
          href: re,
          children: ee("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, ae.jsx)(Me.e, {
          href: oe,
          children: ee("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function ie() {
      const {
        t: ee
      } = (0, le.F)();
      return (0, ae.jsxs)(ae.Fragment, {
        children: [ee("superBotXd:deepSeekNotice"), " ", (0, ae.jsx)(Me.e, {
          href: Re,
          children: ee("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function Ae() {
      const {
        t: ee
      } = (0, le.F)();
      return (0, ae.jsxs)(ae.Fragment, {
        children: [ee("aiHelperChatGpt:notice"), " ", (0, ae.jsx)(Me.e, {
          href: ne,
          children: ee("aiHelperChatGpt:terms")
        }), " ", (0, ae.jsx)(Me.e, {
          href: Ye,
          children: ee("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);