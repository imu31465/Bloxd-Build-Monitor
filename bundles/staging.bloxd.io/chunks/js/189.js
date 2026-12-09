export const id = 189;
export const ids = [189];
export const modules = {
  11387: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt
    });
    var Lt = ht(11389),
      Rt = ht(723),
      At = ht(781);

    function bt(tt) {
      var pt, ht;
      if ((0, Rt.I)(tt)) return !0;
      const bt = null !== (pt = null === (ht = At.siteUsedData[At.siteUsed]) || void 0 === ht ? void 0 : ht.adConfig.showRewardedAds) && void 0 !== pt && pt;
      for (const Rt in tt) {
        const pt = tt[Rt];
        if (null !== pt && void 0 !== pt && pt.items)
          for (const tt in pt.items)
            if ((0, Lt.k)(pt.items[tt], bt)) return !1
      }
      return !0
    }
  },
  68380: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      getClientGameLeaderboardKey: () => Lt.l,
      getClientGameMapKey: () => Lt.p,
      shopIsEmpty: () => Rt.e
    });
    var Lt = ht(3981),
      Rt = ht(11387)
  },
  11389: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return !tt.hidden && (pt || !tt.isRewardedAd)
    }

    function Rt(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function At(tt, pt) {
      var ht;
      if ("dropdown" === (null === (ht = tt.userInput) || void 0 === ht ? void 0 : ht.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const ht of tt.userInput.dropdownOptions)
          if (Rt(ht) === pt) return "object" === typeof ht ? ht.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", pt)
      }
      return tt.cost
    }

    function bt(tt, pt, ht) {
      var Lt;
      const Rt = null !== (Lt = ht.excludedPlayers) && void 0 !== Lt ? Lt : [pt];
      return tt.filter((tt => !Rt.includes(tt)))
    }
    ht.d(pt, {
      c: () => At,
      f: () => Rt,
      g: () => bt,
      k: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);