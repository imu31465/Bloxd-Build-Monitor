export const id = 183;
export const ids = [183];
export const modules = {
  10789: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    var WI = sI(10795),
      QI = sI(744),
      TI = sI(157);

    function eI(II) {
      var RI, sI;
      if ((0, QI.L)(II)) return !0;
      const eI = null !== (RI = null === (sI = TI.siteUsedData[TI.siteUsed]) || void 0 === sI ? void 0 : sI.adConfig.showRewardedAds) && void 0 !== RI && RI;
      for (const QI in II) {
        const RI = II[QI];
        if (null !== RI && void 0 !== RI && RI.items)
          for (const II in RI.items)
            if ((0, WI.j)(RI.items[II], eI)) return !1
      }
      return !0
    }
  },
  67024: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      getClientGameLeaderboardKey: () => WI.s,
      getClientGameMapKey: () => WI.v,
      shopIsEmpty: () => QI.d
    });
    var WI = sI(3878),
      QI = sI(10789)
  },
  10795: (II, RI, sI) => {
    function WI(II, RI) {
      return !II.hidden && (RI || !II.isRewardedAd)
    }

    function QI(II) {
      return "object" === typeof II ? II.option : II
    }

    function TI(II, RI) {
      var sI;
      if ("dropdown" === (null === (sI = II.userInput) || void 0 === sI ? void 0 : sI.type) && "object" === typeof II.userInput.dropdownOptions[0]) {
        for (const sI of II.userInput.dropdownOptions)
          if (QI(sI) === RI) return "object" === typeof sI ? sI.cost : II.cost;
        console.error("Didn't find matching option for dropdown item. Item:", II, "input:", RI)
      }
      return II.cost
    }

    function eI(II, RI, sI) {
      var WI;
      const QI = null !== (WI = sI.excludedPlayers) && void 0 !== WI ? WI : [RI];
      return II.filter((II => !QI.includes(II)))
    }
    sI.d(RI, {
      d: () => TI,
      e: () => QI,
      h: () => eI,
      j: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);