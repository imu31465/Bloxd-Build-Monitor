export const id = 212;
export const ids = [212];
export const modules = {
  11990: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(11994),
      sD = FD(723),
      UD = FD(791);

    function xD(DD) {
      var JD, FD;
      if ((0, sD.B)(DD)) return !0;
      const xD = null !== (JD = null === (FD = UD.siteUsedData[UD.siteUsed]) || void 0 === FD ? void 0 : FD.adConfig.showRewardedAds) && void 0 !== JD && JD;
      for (const sD in DD) {
        const JD = DD[sD];
        if (null !== JD && void 0 !== JD && JD.items)
          for (const DD in JD.items)
            if ((0, kD.n)(JD.items[DD], xD)) return !1
      }
      return !0
    }
  },
  66120: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      getClientGameLeaderboardKey: () => kD.q,
      getClientGameMapKey: () => kD.u,
      shopIsEmpty: () => sD.e
    });
    var kD = FD(4181),
      sD = FD(11990)
  },
  11994: (DD, JD, FD) => {
    function kD(DD, JD) {
      return !DD.hidden && (JD || !DD.isRewardedAd)
    }

    function sD(DD) {
      return "object" === typeof DD ? DD.option : DD
    }

    function UD(DD, JD) {
      var FD;
      if ("dropdown" === (null === (FD = DD.userInput) || void 0 === FD ? void 0 : FD.type) && "object" === typeof DD.userInput.dropdownOptions[0]) {
        for (const FD of DD.userInput.dropdownOptions)
          if (sD(FD) === JD) return "object" === typeof FD ? FD.cost : DD.cost;
        console.error("Didn't find matching option for dropdown item. Item:", DD, "input:", JD)
      }
      return DD.cost
    }

    function xD(DD, JD, FD) {
      var kD;
      const sD = null !== (kD = FD.excludedPlayers) && void 0 !== kD ? kD : [JD];
      return DD.filter((DD => !sD.includes(DD)))
    }
    FD.d(JD, {
      d: () => UD,
      h: () => sD,
      k: () => xD,
      n: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);