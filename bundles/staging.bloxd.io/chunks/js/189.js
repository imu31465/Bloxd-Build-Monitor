export const id = 189;
export const ids = [189];
export const modules = {
  11114: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP
    });
    var AP = RP(11119),
      fP = RP(766),
      sP = RP(832);

    function SP(PP) {
      var JP, RP;
      if ((0, fP.J)(PP)) return !0;
      const SP = null !== (JP = null === (RP = sP.siteUsedData[sP.siteUsed]) || void 0 === RP ? void 0 : RP.adConfig.showRewardedAds) && void 0 !== JP && JP;
      for (const fP in PP) {
        const JP = PP[fP];
        if (null !== JP && void 0 !== JP && JP.items)
          for (const PP in JP.items)
            if ((0, AP.i)(JP.items[PP], SP)) return !1
      }
      return !0
    }
  },
  68205: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      getClientGameLeaderboardKey: () => AP.x,
      getClientGameMapKey: () => AP.z,
      shopIsEmpty: () => fP.c
    });
    var AP = RP(3902),
      fP = RP(11114)
  },
  11119: (PP, JP, RP) => {
    function AP(PP, JP) {
      return !PP.hidden && (JP || !PP.isRewardedAd)
    }

    function fP(PP) {
      return "object" === typeof PP ? PP.option : PP
    }

    function sP(PP, JP) {
      var RP;
      if ("dropdown" === (null === (RP = PP.userInput) || void 0 === RP ? void 0 : RP.type) && "object" === typeof PP.userInput.dropdownOptions[0]) {
        for (const RP of PP.userInput.dropdownOptions)
          if (fP(RP) === JP) return "object" === typeof RP ? RP.cost : PP.cost;
        console.error("Didn't find matching option for dropdown item. Item:", PP, "input:", JP)
      }
      return PP.cost
    }

    function SP(PP, JP, RP) {
      var AP;
      const fP = null !== (AP = RP.excludedPlayers) && void 0 !== AP ? AP : [JP];
      return PP.filter((PP => !fP.includes(PP)))
    }
    RP.d(JP, {
      b: () => sP,
      f: () => fP,
      g: () => SP,
      i: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);