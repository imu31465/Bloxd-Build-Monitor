export const id = 180;
export const ids = [180];
export const modules = {
  10507: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(10516),
      pV = PV(674),
      fV = PV(146);

    function IV(VV) {
      var XV, PV;
      if ((0, pV.K)(VV)) return !0;
      const IV = null !== (XV = null === (PV = fV.siteUsedData[fV.siteUsed]) || void 0 === PV ? void 0 : PV.adConfig.showRewardedAds) && void 0 !== XV && XV;
      for (const pV in VV) {
        const XV = VV[pV];
        if (null !== XV && void 0 !== XV && XV.items)
          for (const VV in XV.items)
            if ((0, tV.i)(XV.items[VV], IV)) return !1
      }
      return !0
    }
  },
  65825: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      getClientGameLeaderboardKey: () => tV.s,
      getClientGameMapKey: () => tV.w,
      shopIsEmpty: () => pV.d
    });
    var tV = PV(3750),
      pV = PV(10507)
  },
  10516: (VV, XV, PV) => {
    function tV(VV, XV) {
      return !VV.hidden && (XV || !VV.isRewardedAd)
    }

    function pV(VV) {
      return "object" === typeof VV ? VV.option : VV
    }

    function fV(VV, XV) {
      var PV;
      if ("dropdown" === (null === (PV = VV.userInput) || void 0 === PV ? void 0 : PV.type) && "object" === typeof VV.userInput.dropdownOptions[0]) {
        for (const PV of VV.userInput.dropdownOptions)
          if (pV(PV) === XV) return "object" === typeof PV ? PV.cost : VV.cost;
        console.error("Didn't find matching option for dropdown item. Item:", VV, "input:", XV)
      }
      return VV.cost
    }

    function IV(VV, XV, PV) {
      var tV;
      const pV = null !== (tV = PV.excludedPlayers) && void 0 !== tV ? tV : [XV];
      return VV.filter((VV => !pV.includes(VV)))
    }
    PV.d(XV, {
      b: () => fV,
      e: () => pV,
      h: () => IV,
      i: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);