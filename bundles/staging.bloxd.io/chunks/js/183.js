export const id = 183;
export const ids = [183];
export const modules = {
  9931: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(9935),
      qt = bt(645),
      Kt = bt(111);

    function Wt(tt) {
      var jt, bt;
      if ((0, qt.C)(tt)) return !0;
      const Wt = null !== (jt = null === (bt = Kt.siteUsedData[Kt.siteUsed]) || void 0 === bt ? void 0 : bt.adConfig.showRewardedAds) && void 0 !== jt && jt;
      for (const qt in tt) {
        const jt = tt[qt];
        if (null !== jt && void 0 !== jt && jt.items)
          for (const tt in jt.items)
            if ((0, dt.l)(jt.items[tt], Wt)) return !1
      }
      return !0
    }
  },
  64626: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      getClientGameLeaderboardKey: () => dt.q,
      getClientGameMapKey: () => dt.s,
      shopIsEmpty: () => qt.d
    });
    var dt = bt(3398),
      qt = bt(9931)
  },
  9935: (tt, jt, bt) => {
    function dt(tt, jt) {
      return !tt.hidden && (jt || !tt.isRewardedAd)
    }

    function qt(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function Kt(tt, jt) {
      var bt;
      if ("dropdown" === (null === (bt = tt.userInput) || void 0 === bt ? void 0 : bt.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const bt of tt.userInput.dropdownOptions)
          if (qt(bt) === jt) return "object" === typeof bt ? bt.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", jt)
      }
      return tt.cost
    }

    function Wt(tt, jt, bt) {
      var dt;
      const qt = null !== (dt = bt.excludedPlayers) && void 0 !== dt ? dt : [jt];
      return tt.filter((tt => !qt.includes(tt)))
    }
    bt.d(jt, {
      d: () => Kt,
      f: () => qt,
      i: () => Wt,
      l: () => dt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);