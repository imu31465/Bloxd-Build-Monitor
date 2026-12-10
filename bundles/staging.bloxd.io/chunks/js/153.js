export const id = 153;
export const ids = [152, 153, 760];
export const modules = {
  9018: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON
    });
    var tN = eN(1521);

    function ON(NN) {
      let {
        href: nN,
        children: eN
      } = NN;
      return (0, tN.jsxs)("a", {
        className: "WorldCodeAiExternalLink",
        href: nN,
        target: "_blank",
        rel: "noreferrer noopener",
        children: [eN, " ", (0, tN.jsx)("span", {
          "aria-hidden": "true",
          children: "\u2197"
        })]
      })
    }
  },
  9015: (NN, nN, eN) => {
    eN.d(nN, {
      WorldCodeAiChatGptNotice: () => LN,
      WorldCodeAiDeepSeekNotice: () => dN,
      WorldCodeAiMistralNotice: () => rN,
      b: () => uN,
      f: () => fN,
      j: () => FN,
      m: () => HN,
      q: () => KN
    });
    var tN = eN(1441),
      ON = eN(9018),
      VN = eN(1521);
    const uN = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
      KN = "https://openai.com/policies/terms-of-use/",
      HN = "https://openai.com/policies/privacy-policy/",
      FN = "https://openai.com/enterprise-privacy/",
      fN = "https://legal.mistral.ai/terms/privacy-policy";

    function rN() {
      const {
        t: NN
      } = (0, tN.D)();
      return (0, VN.jsxs)(VN.Fragment, {
        children: [NN("aiHelperSafetyCheck:notice"), " ", (0, VN.jsx)(ON.b, {
          href: FN,
          children: NN("aiHelperSafetyCheck:openAiPrivacy")
        }), " ", (0, VN.jsx)(ON.b, {
          href: fN,
          children: NN("aiHelperSafetyCheck:privacyPolicy")
        })]
      })
    }

    function dN() {
      const {
        t: NN
      } = (0, tN.D)();
      return (0, VN.jsxs)(VN.Fragment, {
        children: [NN("superBotXd:deepSeekNotice"), " ", (0, VN.jsx)(ON.b, {
          href: uN,
          children: NN("superBotXd:deepSeekPrivacyPolicy")
        })]
      })
    }

    function LN() {
      const {
        t: NN
      } = (0, tN.D)();
      return (0, VN.jsxs)(VN.Fragment, {
        children: [NN("aiHelperChatGpt:notice"), " ", (0, VN.jsx)(ON.b, {
          href: KN,
          children: NN("aiHelperChatGpt:terms")
        }), " ", (0, VN.jsx)(ON.b, {
          href: HN,
          children: NN("aiHelperChatGpt:privacyPolicy")
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);