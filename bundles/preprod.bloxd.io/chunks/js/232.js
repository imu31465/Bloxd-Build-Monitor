export const id = 232;
export const ids = [232];
export const modules = {
  13676: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(13683),
      Sk = Ck(435),
      Tk = Ck(814);

    function wk(kk) {
      var ek, Ck;
      if ((0, Sk.L)(kk)) return !0;
      const wk = null !== (ek = null === (Ck = Tk.siteUsedData[Tk.siteUsed]) || void 0 === Ck ? void 0 : Ck.adConfig.showRewardedAds) && void 0 !== ek && ek;
      for (const Sk in kk) {
        const ek = kk[Sk];
        if (null !== ek && void 0 !== ek && ek.items)
          for (const kk in ek.items)
            if ((0, Xk.m)(ek.items[kk], wk)) return !1
      }
      return !0
    }
  },
  66089: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      getClientGameLeaderboardKey: () => Xk.s,
      getClientGameMapKey: () => Xk.t,
      shopIsEmpty: () => Sk.b
    });
    var Xk = Ck(4791),
      Sk = Ck(13676)
  },
  13683: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return !kk.hidden && (ek || !kk.isRewardedAd)
    }

    function Sk(kk) {
      return "object" === typeof kk ? kk.option : kk
    }

    function Tk(kk, ek) {
      var Ck;
      if ("dropdown" === (null === (Ck = kk.userInput) || void 0 === Ck ? void 0 : Ck.type) && "object" === typeof kk.userInput.dropdownOptions[0]) {
        for (const Ck of kk.userInput.dropdownOptions)
          if (Sk(Ck) === ek) return "object" === typeof Ck ? Ck.cost : kk.cost;
        console.error("Didn't find matching option for dropdown item. Item:", kk, "input:", ek)
      }
      return kk.cost
    }

    function wk(kk, ek, Ck) {
      var Xk;
      const Sk = null !== (Xk = Ck.excludedPlayers) && void 0 !== Xk ? Xk : [ek];
      return kk.filter((kk => !Sk.includes(kk)))
    }
    Ck.d(ek, {
      d: () => Tk,
      h: () => Sk,
      k: () => wk,
      m: () => Xk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);