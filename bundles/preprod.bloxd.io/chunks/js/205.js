export const id = 205;
export const ids = [205];
export const modules = {
  11716: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(11718),
      Tp = gp(776),
      zp = gp(848);

    function Op(pp) {
      var op, gp;
      if ((0, Tp.G)(pp)) return !0;
      const Op = null !== (op = null === (gp = zp.siteUsedData[zp.siteUsed]) || void 0 === gp ? void 0 : gp.adConfig.showRewardedAds) && void 0 !== op && op;
      for (const Tp in pp) {
        const op = pp[Tp];
        if (null !== op && void 0 !== op && op.items)
          for (const pp in op.items)
            if ((0, Zp.k)(op.items[pp], Op)) return !1
      }
      return !0
    }
  },
  65144: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      getClientGameLeaderboardKey: () => Zp.w,
      getClientGameMapKey: () => Zp.z,
      shopIsEmpty: () => Tp.d
    });
    var Zp = gp(4273),
      Tp = gp(11716)
  },
  11718: (pp, op, gp) => {
    function Zp(pp, op) {
      return !pp.hidden && (op || !pp.isRewardedAd)
    }

    function Tp(pp) {
      return "object" === typeof pp ? pp.option : pp
    }

    function zp(pp, op) {
      var gp;
      if ("dropdown" === (null === (gp = pp.userInput) || void 0 === gp ? void 0 : gp.type) && "object" === typeof pp.userInput.dropdownOptions[0]) {
        for (const gp of pp.userInput.dropdownOptions)
          if (Tp(gp) === op) return "object" === typeof gp ? gp.cost : pp.cost;
        console.error("Didn't find matching option for dropdown item. Item:", pp, "input:", op)
      }
      return pp.cost
    }

    function Op(pp, op, gp) {
      var Zp;
      const Tp = null !== (Zp = gp.excludedPlayers) && void 0 !== Zp ? Zp : [op];
      return pp.filter((pp => !Tp.includes(pp)))
    }
    gp.d(op, {
      c: () => zp,
      d: () => Tp,
      h: () => Op,
      k: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);