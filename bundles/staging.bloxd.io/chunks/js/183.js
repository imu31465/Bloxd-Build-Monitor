export const id = 183;
export const ids = [183];
export const modules = {
  9951: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(9957),
      aX = CX(685),
      nX = CX(148);

    function AX(XX) {
      var RX, CX;
      if ((0, aX.E)(XX)) return !0;
      const AX = null !== (RX = null === (CX = nX.siteUsedData[nX.siteUsed]) || void 0 === CX ? void 0 : CX.adConfig.showRewardedAds) && void 0 !== RX && RX;
      for (const aX in XX) {
        const RX = XX[aX];
        if (null !== RX && void 0 !== RX && RX.items)
          for (const XX in RX.items)
            if ((0, fX.k)(RX.items[XX], AX)) return !1
      }
      return !0
    }
  },
  64746: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      getClientGameLeaderboardKey: () => fX.l,
      getClientGameMapKey: () => fX.p,
      shopIsEmpty: () => aX.e
    });
    var fX = CX(3483),
      aX = CX(9951)
  },
  9957: (XX, RX, CX) => {
    function fX(XX, RX) {
      return !XX.hidden && (RX || !XX.isRewardedAd)
    }

    function aX(XX) {
      return "object" === typeof XX ? XX.option : XX
    }

    function nX(XX, RX) {
      var CX;
      if ("dropdown" === (null === (CX = XX.userInput) || void 0 === CX ? void 0 : CX.type) && "object" === typeof XX.userInput.dropdownOptions[0]) {
        for (const CX of XX.userInput.dropdownOptions)
          if (aX(CX) === RX) return "object" === typeof CX ? CX.cost : XX.cost;
        console.error("Didn't find matching option for dropdown item. Item:", XX, "input:", RX)
      }
      return XX.cost
    }

    function AX(XX, RX, CX) {
      var fX;
      const aX = null !== (fX = CX.excludedPlayers) && void 0 !== fX ? fX : [RX];
      return XX.filter((XX => !aX.includes(XX)))
    }
    CX.d(RX, {
      e: () => nX,
      h: () => aX,
      j: () => AX,
      k: () => fX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);