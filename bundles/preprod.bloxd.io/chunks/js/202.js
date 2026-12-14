export const id = 202;
export const ids = [202];
export const modules = {
  11458: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT
    });
    var dT = NT(11462),
      yT = NT(727),
      rT = NT(792);

    function xT(TT) {
      var wT, NT;
      if ((0, yT.s)(TT)) return !0;
      const xT = null !== (wT = null === (NT = rT.siteUsedData[rT.siteUsed]) || void 0 === NT ? void 0 : NT.adConfig.showRewardedAds) && void 0 !== wT && wT;
      for (const yT in TT) {
        const wT = TT[yT];
        if (null !== wT && void 0 !== wT && wT.items)
          for (const TT in wT.items)
            if ((0, dT.m)(wT.items[TT], xT)) return !1
      }
      return !0
    }
  },
  63944: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      getClientGameLeaderboardKey: () => dT.s,
      getClientGameMapKey: () => dT.v,
      shopIsEmpty: () => yT.c
    });
    var dT = NT(4103),
      yT = NT(11458)
  },
  11462: (TT, wT, NT) => {
    function dT(TT, wT) {
      return !TT.hidden && (wT || !TT.isRewardedAd)
    }

    function yT(TT) {
      return "object" === typeof TT ? TT.option : TT
    }

    function rT(TT, wT) {
      var NT;
      if ("dropdown" === (null === (NT = TT.userInput) || void 0 === NT ? void 0 : NT.type) && "object" === typeof TT.userInput.dropdownOptions[0]) {
        for (const NT of TT.userInput.dropdownOptions)
          if (yT(NT) === wT) return "object" === typeof NT ? NT.cost : TT.cost;
        console.error("Didn't find matching option for dropdown item. Item:", TT, "input:", wT)
      }
      return TT.cost
    }

    function xT(TT, wT, NT) {
      var dT;
      const yT = null !== (dT = NT.excludedPlayers) && void 0 !== dT ? dT : [wT];
      return TT.filter((TT => !yT.includes(TT)))
    }
    NT.d(wT, {
      d: () => rT,
      h: () => yT,
      i: () => xT,
      m: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);