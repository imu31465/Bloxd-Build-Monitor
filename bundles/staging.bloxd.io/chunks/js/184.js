export const id = 184;
export const ids = [184];
export const modules = {
  10196: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(10199),
      sr = tr(674),
      Kr = tr(144);

    function Cr(rr) {
      var Lr, tr;
      if ((0, sr.R)(rr)) return !0;
      const Cr = null !== (Lr = null === (tr = Kr.siteUsedData[Kr.siteUsed]) || void 0 === tr ? void 0 : tr.adConfig.showRewardedAds) && void 0 !== Lr && Lr;
      for (const sr in rr) {
        const Lr = rr[sr];
        if (null !== Lr && void 0 !== Lr && Lr.items)
          for (const rr in Lr.items)
            if ((0, pr.j)(Lr.items[rr], Cr)) return !1
      }
      return !0
    }
  },
  65467: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      getClientGameLeaderboardKey: () => pr.t,
      getClientGameMapKey: () => pr.v,
      shopIsEmpty: () => sr.d
    });
    var pr = tr(3672),
      sr = tr(10196)
  },
  10199: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return !rr.hidden && (Lr || !rr.isRewardedAd)
    }

    function sr(rr) {
      return "object" === typeof rr ? rr.option : rr
    }

    function Kr(rr, Lr) {
      var tr;
      if ("dropdown" === (null === (tr = rr.userInput) || void 0 === tr ? void 0 : tr.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
        for (const tr of rr.userInput.dropdownOptions)
          if (sr(tr) === Lr) return "object" === typeof tr ? tr.cost : rr.cost;
        console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Lr)
      }
      return rr.cost
    }

    function Cr(rr, Lr, tr) {
      var pr;
      const sr = null !== (pr = tr.excludedPlayers) && void 0 !== pr ? pr : [Lr];
      return rr.filter((rr => !sr.includes(rr)))
    }
    tr.d(Lr, {
      b: () => Kr,
      e: () => sr,
      h: () => Cr,
      j: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);