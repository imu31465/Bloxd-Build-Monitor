export const id = 196;
export const ids = [196];
export const modules = {
  11290: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr
    });
    var mr = or(11297),
      xr = or(699),
      Vr = or(773);

    function Zr(rr) {
      var Wr, or;
      if ((0, xr.E)(rr)) return !0;
      const Zr = null !== (Wr = null === (or = Vr.siteUsedData[Vr.siteUsed]) || void 0 === or ? void 0 : or.adConfig.showRewardedAds) && void 0 !== Wr && Wr;
      for (const xr in rr) {
        const Wr = rr[xr];
        if (null !== Wr && void 0 !== Wr && Wr.items)
          for (const rr in Wr.items)
            if ((0, mr.e)(Wr.items[rr], Zr)) return !1
      }
      return !0
    }
  },
  63730: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      getClientGameLeaderboardKey: () => mr.r,
      getClientGameMapKey: () => mr.s,
      shopIsEmpty: () => xr.c
    });
    var mr = or(3976),
      xr = or(11290)
  },
  11297: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return !rr.hidden && (Wr || !rr.isRewardedAd)
    }

    function xr(rr) {
      return "object" === typeof rr ? rr.option : rr
    }

    function Vr(rr, Wr) {
      var or;
      if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
        for (const or of rr.userInput.dropdownOptions)
          if (xr(or) === Wr) return "object" === typeof or ? or.cost : rr.cost;
        console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Wr)
      }
      return rr.cost
    }

    function Zr(rr, Wr, or) {
      var mr;
      const xr = null !== (mr = or.excludedPlayers) && void 0 !== mr ? mr : [Wr];
      return rr.filter((rr => !xr.includes(rr)))
    }
    or.d(Wr, {
      b: () => Vr,
      c: () => xr,
      d: () => Zr,
      e: () => mr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);