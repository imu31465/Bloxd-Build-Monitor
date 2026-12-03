export const id = 183;
export const ids = [183];
export const modules = {
  10777: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(10783),
      aU = FU(721),
      gU = FU(147);

    function pU(UU) {
      var uU, FU;
      if ((0, aU.Q)(UU)) return !0;
      const pU = null !== (uU = null === (FU = gU.siteUsedData[gU.siteUsed]) || void 0 === FU ? void 0 : FU.adConfig.showRewardedAds) && void 0 !== uU && uU;
      for (const aU in UU) {
        const uU = UU[aU];
        if (null !== uU && void 0 !== uU && uU.items)
          for (const UU in uU.items)
            if ((0, tU.g)(uU.items[UU], pU)) return !1
      }
      return !0
    }
  },
  67247: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      getClientGameLeaderboardKey: () => tU.t,
      getClientGameMapKey: () => tU.v,
      shopIsEmpty: () => aU.c
    });
    var tU = FU(3919),
      aU = FU(10777)
  },
  10783: (UU, uU, FU) => {
    function tU(UU, uU) {
      return !UU.hidden && (uU || !UU.isRewardedAd)
    }

    function aU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function gU(UU, uU) {
      var FU;
      if ("dropdown" === (null === (FU = UU.userInput) || void 0 === FU ? void 0 : FU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const FU of UU.userInput.dropdownOptions)
          if (aU(FU) === uU) return "object" === typeof FU ? FU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", uU)
      }
      return UU.cost
    }

    function pU(UU, uU, FU) {
      var tU;
      const aU = null !== (tU = FU.excludedPlayers) && void 0 !== tU ? tU : [uU];
      return UU.filter((UU => !aU.includes(UU)))
    }
    FU.d(uU, {
      b: () => gU,
      c: () => aU,
      e: () => pU,
      g: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);