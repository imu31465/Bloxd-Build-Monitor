export const id = 183;
export const ids = [183];
export const modules = {
  10760: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF
    });
    var KF = IF(10763),
      sF = IF(741),
      AF = IF(810);

    function uF(FF) {
      var cF, IF;
      if ((0, sF.y)(FF)) return !0;
      const uF = null !== (cF = null === (IF = AF.siteUsedData[AF.siteUsed]) || void 0 === IF ? void 0 : IF.adConfig.showRewardedAds) && void 0 !== cF && cF;
      for (const sF in FF) {
        const cF = FF[sF];
        if (null !== cF && void 0 !== cF && cF.items)
          for (const FF in cF.items)
            if ((0, KF.k)(cF.items[FF], uF)) return !1
      }
      return !0
    }
  },
  66999: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      getClientGameLeaderboardKey: () => KF.x,
      getClientGameMapKey: () => KF.B,
      shopIsEmpty: () => sF.b
    });
    var KF = IF(3793),
      sF = IF(10760)
  },
  10763: (FF, cF, IF) => {
    function KF(FF, cF) {
      return !FF.hidden && (cF || !FF.isRewardedAd)
    }

    function sF(FF) {
      return "object" === typeof FF ? FF.option : FF
    }

    function AF(FF, cF) {
      var IF;
      if ("dropdown" === (null === (IF = FF.userInput) || void 0 === IF ? void 0 : IF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
        for (const IF of FF.userInput.dropdownOptions)
          if (sF(IF) === cF) return "object" === typeof IF ? IF.cost : FF.cost;
        console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", cF)
      }
      return FF.cost
    }

    function uF(FF, cF, IF) {
      var KF;
      const sF = null !== (KF = IF.excludedPlayers) && void 0 !== KF ? KF : [cF];
      return FF.filter((FF => !sF.includes(FF)))
    }
    IF.d(cF, {
      c: () => AF,
      d: () => sF,
      h: () => uF,
      k: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);