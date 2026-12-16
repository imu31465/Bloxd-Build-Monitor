export const id = 218;
export const ids = [218];
export const modules = {
  12130: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(12138),
      Dw = Uw(797),
      uw = Uw(868);

    function jw(ww) {
      var Pw, Uw;
      if ((0, Dw.C)(ww)) return !0;
      const jw = null !== (Pw = null === (Uw = uw.siteUsedData[uw.siteUsed]) || void 0 === Uw ? void 0 : Uw.adConfig.showRewardedAds) && void 0 !== Pw && Pw;
      for (const Dw in ww) {
        const Pw = ww[Dw];
        if (null !== Pw && void 0 !== Pw && Pw.items)
          for (const ww in Pw.items)
            if ((0, Fw.i)(Pw.items[ww], jw)) return !1
      }
      return !0
    }
  },
  66033: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      getClientGameLeaderboardKey: () => Fw.z,
      getClientGameMapKey: () => Fw.D,
      shopIsEmpty: () => Dw.d
    });
    var Fw = Uw(4349),
      Dw = Uw(12130)
  },
  12138: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return !ww.hidden && (Pw || !ww.isRewardedAd)
    }

    function Dw(ww) {
      return "object" === typeof ww ? ww.option : ww
    }

    function uw(ww, Pw) {
      var Uw;
      if ("dropdown" === (null === (Uw = ww.userInput) || void 0 === Uw ? void 0 : Uw.type) && "object" === typeof ww.userInput.dropdownOptions[0]) {
        for (const Uw of ww.userInput.dropdownOptions)
          if (Dw(Uw) === Pw) return "object" === typeof Uw ? Uw.cost : ww.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ww, "input:", Pw)
      }
      return ww.cost
    }

    function jw(ww, Pw, Uw) {
      var Fw;
      const Dw = null !== (Fw = Uw.excludedPlayers) && void 0 !== Fw ? Fw : [Pw];
      return ww.filter((ww => !Dw.includes(ww)))
    }
    Uw.d(Pw, {
      c: () => uw,
      d: () => Dw,
      e: () => jw,
      i: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);