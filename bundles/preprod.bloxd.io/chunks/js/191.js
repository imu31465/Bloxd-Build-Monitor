export const id = 191;
export const ids = [190, 191, 725];
export const modules = {
  9984: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(1386);

    function SO(OO) {
      let {
        href: DO,
        children: MO
      } = OO;
      return (0, TO.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: DO,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [MO, " ", (0, TO.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  9978: (OO, DO, MO) => {
    MO.d(DO, {
      WorldCodeAiChatGptNotice: () => zO,
      WorldCodeAiDeepSeekNotice: () => gO,
      WorldCodeAiMistralNotice: () => LO,
      b: () => IO,
      c: () => QO,
      f: () => aO,
      i: () => kO,
      m: () => uO
    });
    var TO = MO(1489),
      SO = MO(9984),
      HO = MO(1386);
    const IO = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      uO = "https://openai.com/policies/terms-of-use/",
      kO = "https://openai.com/policies/privacy-policy/",
      aO = "https://openai.com/enterprise-privacy/",
      QO = "https://legal.mistral.ai/terms/privacy-policy";

    function LO() {
      const {
        t: OO
      } = (0, TO.E)();
      return (0, HO.jsxs)(HO.Fragment, {
        children: [OO("aiHelperSafetyCheck:notice"), " ", (0, HO.jsx)(SO.c, {
          href: aO,
          children: OO("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, HO.jsx)(SO.c, {
          href: QO,
          children: OO("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function gO() {
      const {
        t: OO
      } = (0, TO.E)();
      return (0, HO.jsxs)(HO.Fragment, {
        children: [OO("superBotXd:deepSeekNotice"), " ", (0, HO.jsx)(SO.c, {
          href: IO,
          children: OO("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function zO() {
      const {
        t: OO
      } = (0, TO.E)();
      return (0, HO.jsxs)(HO.Fragment, {
        children: [OO("aiHelperChatGpt:notice"), " ", (0, HO.jsx)(SO.c, {
          href: uO,
          children: OO("aiHelperChatGpt:terms")
        }), " ", (0, HO.jsx)(SO.c, {
          href: kO,
          children: OO("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);