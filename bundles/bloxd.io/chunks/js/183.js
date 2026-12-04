export const id = 183;
export const ids = [183];
export const modules = {
  10831: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys
    });
    var fs = xs(10837),
      Bs = xs(744),
      Gs = xs(803);

    function Ys(ss) {
      var ds, xs;
      if ((0, Bs.P)(ss)) return !0;
      const Ys = null !== (ds = null === (xs = Gs.siteUsedData[Gs.siteUsed]) || void 0 === xs ? void 0 : xs.adConfig.showRewardedAds) && void 0 !== ds && ds;
      for (const Bs in ss) {
        const ds = ss[Bs];
        if (null !== ds && void 0 !== ds && ds.items)
          for (const ss in ds.items)
            if ((0, fs.j)(ds.items[ss], Ys)) return !1
      }
      return !0
    }
  },
  67149: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      getClientGameLeaderboardKey: () => fs.t,
      getClientGameMapKey: () => fs.v,
      shopIsEmpty: () => Bs.b
    });
    var fs = xs(3872),
      Bs = xs(10831)
  },
  10837: (ss, ds, xs) => {
    function fs(ss, ds) {
      return !ss.hidden && (ds || !ss.isRewardedAd)
    }

    function Bs(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Gs(ss, ds) {
      var xs;
      if ("dropdown" === (null === (xs = ss.userInput) || void 0 === xs ? void 0 : xs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const xs of ss.userInput.dropdownOptions)
          if (Bs(xs) === ds) return "object" === typeof xs ? xs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", ds)
      }
      return ss.cost
    }

    function Ys(ss, ds, xs) {
      var fs;
      const Bs = null !== (fs = xs.excludedPlayers) && void 0 !== fs ? fs : [ds];
      return ss.filter((ss => !Bs.includes(ss)))
    }
    xs.d(ds, {
      e: () => Gs,
      f: () => Bs,
      g: () => Ys,
      j: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);