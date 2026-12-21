export const id = 225;
export const ids = [225];
export const modules = {
  12639: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(12647),
      Yk = jk(776),
      Qk = jk(835);

    function wk(kk) {
      var Rk, jk;
      if ((0, Yk.B)(kk)) return !0;
      const wk = null !== (Rk = null === (jk = Qk.siteUsedData[Qk.siteUsed]) || void 0 === jk ? void 0 : jk.adConfig.showRewardedAds) && void 0 !== Rk && Rk;
      for (const Yk in kk) {
        const Rk = kk[Yk];
        if (null !== Rk && void 0 !== Rk && Rk.items)
          for (const kk in Rk.items)
            if ((0, rk.j)(Rk.items[kk], wk)) return !1
      }
      return !0
    }
  },
  66001: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      getClientGameLeaderboardKey: () => rk.v,
      getClientGameMapKey: () => rk.y,
      shopIsEmpty: () => Yk.b
    });
    var rk = jk(4343),
      Yk = jk(12639)
  },
  12647: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return !kk.hidden && (Rk || !kk.isRewardedAd)
    }

    function Yk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function Qk(kk, Rk) {
      var jk;
      if ("dropdown" === (null === (jk = kk.userInput) || void 0 === jk ? void 0 : jk.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const jk of kk.userInput.dropdownOptions)
          if (Yk(jk) === Rk) return "object" === typeof jk ? jk.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", Rk)
      }
      return kk.cost
    }

    function wk(kk, Rk, jk) {
      var rk;
      const Yk = null !== (rk = jk.excludedPlayers) && void 0 !== rk ? rk : [Rk];
      return kk.filter((kk => !Yk.includes(kk)))
    }
    jk.d(Rk, {
      d: () => Qk,
      e: () => Yk,
      i: () => wk,
      j: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);