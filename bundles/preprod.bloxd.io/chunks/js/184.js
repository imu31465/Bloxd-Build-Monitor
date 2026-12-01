export const id = 184;
export const ids = [184];
export const modules = {
  10307: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF
    });
    var HF = pF(10313),
      oF = pF(654),
      vF = pF(121);

    function WF(FF) {
      var jF, pF;
      if ((0, oF.P)(FF)) return !0;
      const WF = null !== (jF = null === (pF = vF.siteUsedData[vF.siteUsed]) || void 0 === pF ? void 0 : pF.adConfig.showRewardedAds) && void 0 !== jF && jF;
      for (const oF in FF) {
        const jF = FF[oF];
        if (null !== jF && void 0 !== jF && jF.items)
          for (const FF in jF.items)
            if ((0, HF.m)(jF.items[FF], WF)) return !1
      }
      return !0
    }
  },
  65661: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      getClientGameLeaderboardKey: () => HF.r,
      getClientGameMapKey: () => HF.u,
      shopIsEmpty: () => oF.c
    });
    var HF = pF(3581),
      oF = pF(10307)
  },
  10313: (FF, jF, pF) => {
    function HF(FF, jF) {
      return !FF.hidden && (jF || !FF.isRewardedAd)
    }

    function oF(FF) {
      return "object" === typeof FF ? FF.option : FF
    }

    function vF(FF, jF) {
      var pF;
      if ("dropdown" === (null === (pF = FF.userInput) || void 0 === pF ? void 0 : pF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
        for (const pF of FF.userInput.dropdownOptions)
          if (oF(pF) === jF) return "object" === typeof pF ? pF.cost : FF.cost;
        console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", jF)
      }
      return FF.cost
    }

    function WF(FF, jF, pF) {
      var HF;
      const oF = null !== (HF = pF.excludedPlayers) && void 0 !== HF ? HF : [jF];
      return FF.filter((FF => !oF.includes(FF)))
    }
    pF.d(jF, {
      e: () => vF,
      h: () => oF,
      i: () => WF,
      m: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);