export const id = 179;
export const ids = [179];
export const modules = {
  10156: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(10159),
      aC = lC(702),
      PC = lC(157);

    function AC(CC) {
      var DC, lC;
      if ((0, aC.O)(CC)) return !0;
      const AC = null !== (DC = null === (lC = PC.siteUsedData[PC.siteUsed]) || void 0 === lC ? void 0 : lC.adConfig.showRewardedAds) && void 0 !== DC && DC;
      for (const aC in CC) {
        const DC = CC[aC];
        if (null !== DC && void 0 !== DC && DC.items)
          for (const CC in DC.items)
            if ((0, oC.n)(DC.items[CC], AC)) return !1
      }
      return !0
    }
  },
  64999: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      getClientGameLeaderboardKey: () => oC.m,
      getClientGameMapKey: () => oC.p,
      shopIsEmpty: () => aC.c
    });
    var oC = lC(3597),
      aC = lC(10156)
  },
  10159: (CC, DC, lC) => {
    function oC(CC, DC) {
      return !CC.hidden && (DC || !CC.isRewardedAd)
    }

    function aC(CC) {
      return "object" === typeof CC ? CC.option : CC
    }

    function PC(CC, DC) {
      var lC;
      if ("dropdown" === (null === (lC = CC.userInput) || void 0 === lC ? void 0 : lC.type) && "object" === typeof CC.userInput.dropdownOptions[0]) {
        for (const lC of CC.userInput.dropdownOptions)
          if (aC(lC) === DC) return "object" === typeof lC ? lC.cost : CC.cost;
        console.error("Didn't find matching option for dropdown item. Item:", CC, "input:", DC)
      }
      return CC.cost
    }

    function AC(CC, DC, lC) {
      var oC;
      const aC = null !== (oC = lC.excludedPlayers) && void 0 !== oC ? oC : [DC];
      return CC.filter((CC => !aC.includes(CC)))
    }
    lC.d(DC, {
      d: () => PC,
      h: () => aC,
      l: () => AC,
      n: () => oC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);