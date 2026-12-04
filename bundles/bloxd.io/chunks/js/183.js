export const id = 183;
export const ids = [183];
export const modules = {
  10721: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    var Ps = qs(10728),
      as = qs(766),
      Ys = qs(830);

    function bs(ss) {
      var Ms, qs;
      if ((0, as.F)(ss)) return !0;
      const bs = null !== (Ms = null === (qs = Ys.siteUsedData[Ys.siteUsed]) || void 0 === qs ? void 0 : qs.adConfig.showRewardedAds) && void 0 !== Ms && Ms;
      for (const as in ss) {
        const Ms = ss[as];
        if (null !== Ms && void 0 !== Ms && Ms.items)
          for (const ss in Ms.items)
            if ((0, Ps.l)(Ms.items[ss], bs)) return !1
      }
      return !0
    }
  },
  67238: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      getClientGameLeaderboardKey: () => Ps.u,
      getClientGameMapKey: () => Ps.v,
      shopIsEmpty: () => as.d
    });
    var Ps = qs(3841),
      as = qs(10721)
  },
  10728: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return !ss.hidden && (Ms || !ss.isRewardedAd)
    }

    function as(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Ys(ss, Ms) {
      var qs;
      if ("dropdown" === (null === (qs = ss.userInput) || void 0 === qs ? void 0 : qs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const qs of ss.userInput.dropdownOptions)
          if (as(qs) === Ms) return "object" === typeof qs ? qs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Ms)
      }
      return ss.cost
    }

    function bs(ss, Ms, qs) {
      var Ps;
      const as = null !== (Ps = qs.excludedPlayers) && void 0 !== Ps ? Ps : [Ms];
      return ss.filter((ss => !as.includes(ss)))
    }
    qs.d(Ms, {
      e: () => Ys,
      h: () => as,
      j: () => bs,
      l: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);