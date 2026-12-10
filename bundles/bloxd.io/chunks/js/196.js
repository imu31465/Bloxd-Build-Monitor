export const id = 196;
export const ids = [196];
export const modules = {
  11265: (ff, tf, If) => {
    If.d(tf, {
      d: () => nf
    });
    var bf = If(11267),
      ef = If(730),
      Lf = If(799);

    function nf(ff) {
      var tf, If;
      if ((0, ef.D)(ff)) return !0;
      const nf = null !== (tf = null === (If = Lf.siteUsedData[Lf.siteUsed]) || void 0 === If ? void 0 : If.adConfig.showRewardedAds) && void 0 !== tf && tf;
      for (const ef in ff) {
        const tf = ff[ef];
        if (null !== tf && void 0 !== tf && tf.items)
          for (const ff in tf.items)
            if ((0, bf.g)(tf.items[ff], nf)) return !1
      }
      return !0
    }
  },
  63930: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      getClientGameLeaderboardKey: () => bf.x,
      getClientGameMapKey: () => bf.z,
      shopIsEmpty: () => ef.d
    });
    var bf = If(3982),
      ef = If(11265)
  },
  11267: (ff, tf, If) => {
    function bf(ff, tf) {
      return !ff.hidden && (tf || !ff.isRewardedAd)
    }

    function ef(ff) {
      return "object" === typeof ff ? ff.option : ff
    }

    function Lf(ff, tf) {
      var If;
      if ("dropdown" === (null === (If = ff.userInput) || void 0 === If ? void 0 : If.type) && "object" === typeof ff.userInput.dropdownOptions[0]) {
        for (const If of ff.userInput.dropdownOptions)
          if (ef(If) === tf) return "object" === typeof If ? If.cost : ff.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ff, "input:", tf)
      }
      return ff.cost
    }

    function nf(ff, tf, If) {
      var bf;
      const ef = null !== (bf = If.excludedPlayers) && void 0 !== bf ? bf : [tf];
      return ff.filter((ff => !ef.includes(ff)))
    }
    If.d(tf, {
      d: () => Lf,
      e: () => ef,
      f: () => nf,
      g: () => bf
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);