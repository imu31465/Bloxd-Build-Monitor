export const id = 205;
export const ids = [205];
export const modules = {
  11655: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO
    });
    var kO = EO(11658),
      LO = EO(692),
      zO = EO(741);

    function nO(OO) {
      var yO, EO;
      if ((0, LO.C)(OO)) return !0;
      const nO = null !== (yO = null === (EO = zO.siteUsedData[zO.siteUsed]) || void 0 === EO ? void 0 : EO.adConfig.showRewardedAds) && void 0 !== yO && yO;
      for (const LO in OO) {
        const yO = OO[LO];
        if (null !== yO && void 0 !== yO && yO.items)
          for (const OO in yO.items)
            if ((0, kO.e)(yO.items[OO], nO)) return !1
      }
      return !0
    }
  },
  64981: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      getClientGameLeaderboardKey: () => kO.q,
      getClientGameMapKey: () => kO.u,
      shopIsEmpty: () => LO.c
    });
    var kO = EO(4114),
      LO = EO(11655)
  },
  11658: (OO, yO, EO) => {
    function kO(OO, yO) {
      return !OO.hidden && (yO || !OO.isRewardedAd)
    }

    function LO(OO) {
      return "object" === typeof OO ? OO.option : OO
    }

    function zO(OO, yO) {
      var EO;
      if ("dropdown" === (null === (EO = OO.userInput) || void 0 === EO ? void 0 : EO.type) && "object" === typeof OO.userInput.dropdownOptions[0]) {
        for (const EO of OO.userInput.dropdownOptions)
          if (LO(EO) === yO) return "object" === typeof EO ? EO.cost : OO.cost;
        console.error("Didn't find matching option for dropdown item. Item:", OO, "input:", yO)
      }
      return OO.cost
    }

    function nO(OO, yO, EO) {
      var kO;
      const LO = null !== (kO = EO.excludedPlayers) && void 0 !== kO ? kO : [yO];
      return OO.filter((OO => !LO.includes(OO)))
    }
    EO.d(yO, {
      b: () => zO,
      c: () => LO,
      d: () => nO,
      e: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);