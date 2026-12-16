export const id = 218;
export const ids = [218];
export const modules = {
  12340: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(12343),
      rI = iI(784),
      mI = iI(870);

    function EI(II) {
      var JI, iI;
      if ((0, rI.G)(II)) return !0;
      const EI = null !== (JI = null === (iI = mI.siteUsedData[mI.siteUsed]) || void 0 === iI ? void 0 : iI.adConfig.showRewardedAds) && void 0 !== JI && JI;
      for (const rI in II) {
        const JI = II[rI];
        if (null !== JI && void 0 !== JI && JI.items)
          for (const II in JI.items)
            if ((0, pI.j)(JI.items[II], EI)) return !1
      }
      return !0
    }
  },
  66605: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      getClientGameLeaderboardKey: () => pI.t,
      getClientGameMapKey: () => pI.v,
      shopIsEmpty: () => rI.c
    });
    var pI = iI(4411),
      rI = iI(12340)
  },
  12343: (II, JI, iI) => {
    function pI(II, JI) {
      return !II.hidden && (JI || !II.isRewardedAd)
    }

    function rI(II) {
      return "object" === typeof II ? II.option : II
    }

    function mI(II, JI) {
      var iI;
      if ("dropdown" === (null === (iI = II.userInput) || void 0 === iI ? void 0 : iI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
        for (const iI of II.userInput.dropdownOptions)
          if (rI(iI) === JI) return "object" === typeof iI ? iI.cost : II.cost;
        console.error("Didn't find matching option for dropdown item. Item:", II, "input:", JI)
      }
      return II.cost
    }

    function EI(II, JI, iI) {
      var pI;
      const rI = null !== (pI = iI.excludedPlayers) && void 0 !== pI ? pI : [JI];
      return II.filter((II => !rI.includes(II)))
    }
    iI.d(JI, {
      d: () => mI,
      f: () => rI,
      g: () => EI,
      j: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);