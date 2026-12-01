export const id = 143;
export const ids = [142, 143, 727];
export const modules = {
  7715: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    var Be = Pe(1456);

    function fe(ee) {
      let {
        href: Me,
        children: Pe
      } = ee;
      return (0, Be.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: Me,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [Pe, " ", (0, Be.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  7708: (ee, Me, Pe) => {
    Pe.d(Me, {
      WorldCodeAiChatGptNotice: () => ie,
      WorldCodeAiDeepSeekNotice: () => ke,
      WorldCodeAiMistralNotice: () => Ke,
      d: () => Ne,
      h: () => Ue,
      k: () => ge,
      o: () => Fe,
      p: () => Qe
    });
    var Be = Pe(1355),
      fe = Pe(7715),
      Ee = Pe(1456);
    const Ne = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      Qe = "https://openai.com/policies/terms-of-use/",
      Fe = "https://openai.com/policies/privacy-policy/",
      ge = "https://openai.com/enterprise-privacy/",
      Ue = "https://legal.mistral.ai/terms/privacy-policy";

    function Ke() {
      const {
        t: ee
      } = (0, Be.A)();
      return (0, Ee.jsxs)(Ee.Fragment, {
        children: [ee("aiHelperSafetyCheck:notice"), " ", (0, Ee.jsx)(fe.e, {
          href: ge,
          children: ee("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, Ee.jsx)(fe.e, {
          href: Ue,
          children: ee("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function ke() {
      const {
        t: ee
      } = (0, Be.A)();
      return (0, Ee.jsxs)(Ee.Fragment, {
        children: [ee("superBotXd:deepSeekNotice"), " ", (0, Ee.jsx)(fe.e, {
          href: Ne,
          children: ee("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function ie() {
      const {
        t: ee
      } = (0, Be.A)();
      return (0, Ee.jsxs)(Ee.Fragment, {
        children: [ee("aiHelperChatGpt:notice"), " ", (0, Ee.jsx)(fe.e, {
          href: Qe,
          children: ee("aiHelperChatGpt:terms")
        }), " ", (0, Ee.jsx)(fe.e, {
          href: Fe,
          children: ee("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);