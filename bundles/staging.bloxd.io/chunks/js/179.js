export const id = 179;
export const ids = [179];
export const modules = {
  10150: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    var Ts = fs(10155),
      ws = fs(641),
      Ds = fs(128);

    function Ks(ss) {
      var Qs, fs;
      if ((0, ws.O)(ss)) return !0;
      const Ks = null !== (Qs = null === (fs = Ds.siteUsedData[Ds.siteUsed]) || void 0 === fs ? void 0 : fs.adConfig.showRewardedAds) && void 0 !== Qs && Qs;
      for (const ws in ss) {
        const Qs = ss[ws];
        if (null !== Qs && void 0 !== Qs && Qs.items)
          for (const ss in Qs.items)
            if ((0, Ts.l)(Qs.items[ss], Ks)) return !1
      }
      return !0
    }
  },
  65102: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      getClientGameLeaderboardKey: () => Ts.q,
      getClientGameMapKey: () => Ts.t,
      shopIsEmpty: () => ws.b
    });
    var Ts = fs(3551),
      ws = fs(10150)
  },
  10155: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return !ss.hidden && (Qs || !ss.isRewardedAd)
    }

    function ws(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function Ds(ss, Qs) {
      var fs;
      if ("dropdown" === (null === (fs = ss.userInput) || void 0 === fs ? void 0 : fs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const fs of ss.userInput.dropdownOptions)
          if (ws(fs) === Qs) return "object" === typeof fs ? fs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", Qs)
      }
      return ss.cost
    }

    function Ks(ss, Qs, fs) {
      var Ts;
      const ws = null !== (Ts = fs.excludedPlayers) && void 0 !== Ts ? Ts : [Qs];
      return ss.filter((ss => !ws.includes(ss)))
    }
    fs.d(Qs, {
      c: () => Ds,
      g: () => ws,
      k: () => Ks,
      l: () => Ts
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);