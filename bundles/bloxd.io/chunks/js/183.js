export const id = 183;
export const ids = [183];
export const modules = {
  10954: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(10961),
      os = ts(707),
      Es = ts(763);

    function Ps(ss) {
      var Cs, ts;
      if ((0, os.N)(ss)) return !0;
      const Ps = null !== (Cs = null === (ts = Es.siteUsedData[Es.siteUsed]) || void 0 === ts ? void 0 : ts.adConfig.showRewardedAds) && void 0 !== Cs && Cs;
      for (const os in ss) {
        const Cs = ss[os];
        if (null !== Cs && void 0 !== Cs && Cs.items)
          for (const ss in Cs.items)
            if ((0, ks.m)(Cs.items[ss], Ps)) return !1
      }
      return !0
    }
  },
  67117: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      getClientGameLeaderboardKey: () => ks.x,
      getClientGameMapKey: () => ks.y,
      shopIsEmpty: () => os.d
    });
    var ks = ts(3865),
      os = ts(10954)
  },
  10961: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return !ss.hidden && (Cs || !ss.isRewardedAd)
    }

    function os(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Es(ss, Cs) {
      var ts;
      if ("dropdown" === (null === (ts = ss.userInput) || void 0 === ts ? void 0 : ts.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const ts of ss.userInput.dropdownOptions)
          if (os(ts) === Cs) return "object" === typeof ts ? ts.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Cs)
      }
      return ss.cost
    }

    function Ps(ss, Cs, ts) {
      var ks;
      const os = null !== (ks = ts.excludedPlayers) && void 0 !== ks ? ks : [Cs];
      return ss.filter((ss => !os.includes(ss)))
    }
    ts.d(Cs, {
      d: () => Es,
      f: () => os,
      j: () => Ps,
      m: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);