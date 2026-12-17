export const id = 225;
export const ids = [225];
export const modules = {
  12945: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU
    });
    var nU = eU(12952),
      FU = eU(783),
      OU = eU(858);

    function pU(UU) {
      var jU, eU;
      if ((0, FU.I)(UU)) return !0;
      const pU = null !== (jU = null === (eU = OU.siteUsedData[OU.siteUsed]) || void 0 === eU ? void 0 : eU.adConfig.showRewardedAds) && void 0 !== jU && jU;
      for (const FU in UU) {
        const jU = UU[FU];
        if (null !== jU && void 0 !== jU && jU.items)
          for (const UU in jU.items)
            if ((0, nU.m)(jU.items[UU], pU)) return !1
      }
      return !0
    }
  },
  66214: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      getClientGameLeaderboardKey: () => nU.t,
      getClientGameMapKey: () => nU.x,
      shopIsEmpty: () => FU.d
    });
    var nU = eU(4375),
      FU = eU(12945)
  },
  12952: (UU, jU, eU) => {
    function nU(UU, jU) {
      return !UU.hidden && (jU || !UU.isRewardedAd)
    }

    function FU(UU) {
      return "object" === typeof UU ? UU.option : UU
    }

    function OU(UU, jU) {
      var eU;
      if ("dropdown" === (null === (eU = UU.userInput) || void 0 === eU ? void 0 : eU.type) && "object" === typeof UU.userInput.dropdownOptions[0]) {
        for (const eU of UU.userInput.dropdownOptions)
          if (FU(eU) === jU) return "object" === typeof eU ? eU.cost : UU.cost;
        console.error("Didn't find matching option for dropdown item. Item:", UU, "input:", jU)
      }
      return UU.cost
    }

    function pU(UU, jU, eU) {
      var nU;
      const FU = null !== (nU = eU.excludedPlayers) && void 0 !== nU ? nU : [jU];
      return UU.filter((UU => !FU.includes(UU)))
    }
    eU.d(jU, {
      b: () => OU,
      f: () => FU,
      j: () => pU,
      m: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);