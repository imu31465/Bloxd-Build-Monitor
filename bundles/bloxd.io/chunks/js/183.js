export const id = 183;
export const ids = [183];
export const modules = {
  10069: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(10071),
      sJ = cJ(640),
      nJ = cJ(119);

    function WJ(JJ) {
      var ZJ, cJ;
      if ((0, sJ.G)(JJ)) return !0;
      const WJ = null !== (ZJ = null === (cJ = nJ.siteUsedData[nJ.siteUsed]) || void 0 === cJ ? void 0 : cJ.adConfig.showRewardedAds) && void 0 !== ZJ && ZJ;
      for (const sJ in JJ) {
        const ZJ = JJ[sJ];
        if (null !== ZJ && void 0 !== ZJ && ZJ.items)
          for (const JJ in ZJ.items)
            if ((0, eJ.m)(ZJ.items[JJ], WJ)) return !1
      }
      return !0
    }
  },
  64858: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      getClientGameLeaderboardKey: () => eJ.u,
      getClientGameMapKey: () => eJ.v,
      shopIsEmpty: () => sJ.d
    });
    var eJ = cJ(3511),
      sJ = cJ(10069)
  },
  10071: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      return !JJ.hidden && (ZJ || !JJ.isRewardedAd)
    }

    function sJ(JJ) {
      return "object" === typeof JJ ? JJ.option : JJ
    }

    function nJ(JJ, ZJ) {
      var cJ;
      if ("dropdown" === (null === (cJ = JJ.userInput) || void 0 === cJ ? void 0 : cJ.type) && "object" === typeof JJ.userInput.dropdownOptions[0]) {
        for (const cJ of JJ.userInput.dropdownOptions)
          if (sJ(cJ) === ZJ) return "object" === typeof cJ ? cJ.cost : JJ.cost;
        console.error("Didn't find matching option for dropdown item. Item:", JJ, "input:", ZJ)
      }
      return JJ.cost
    }

    function WJ(JJ, ZJ, cJ) {
      var eJ;
      const sJ = null !== (eJ = cJ.excludedPlayers) && void 0 !== eJ ? eJ : [ZJ];
      return JJ.filter((JJ => !sJ.includes(JJ)))
    }
    cJ.d(ZJ, {
      e: () => nJ,
      h: () => sJ,
      l: () => WJ,
      m: () => eJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);