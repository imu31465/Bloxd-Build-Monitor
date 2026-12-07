export const id = 188;
export const ids = [188];
export const modules = {
  10951: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb
    });
    var Yb = Qb(10957),
      Vb = Qb(745),
      Hb = Qb(810);

    function Sb(bb) {
      var Lb, Qb;
      if ((0, Vb.I)(bb)) return !0;
      const Sb = null !== (Lb = null === (Qb = Hb.siteUsedData[Hb.siteUsed]) || void 0 === Qb ? void 0 : Qb.adConfig.showRewardedAds) && void 0 !== Lb && Lb;
      for (const Vb in bb) {
        const Lb = bb[Vb];
        if (null !== Lb && void 0 !== Lb && Lb.items)
          for (const bb in Lb.items)
            if ((0, Yb.j)(Lb.items[bb], Sb)) return !1
      }
      return !0
    }
  },
  67996: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      getClientGameLeaderboardKey: () => Yb.s,
      getClientGameMapKey: () => Yb.t,
      shopIsEmpty: () => Vb.c
    });
    var Yb = Qb(3852),
      Vb = Qb(10951)
  },
  10957: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return !bb.hidden && (Lb || !bb.isRewardedAd)
    }

    function Vb(bb) {
      return "object" === typeof bb ? bb.option : bb
    }

    function Hb(bb, Lb) {
      var Qb;
      if ("dropdown" === (null === (Qb = bb.userInput) || void 0 === Qb ? void 0 : Qb.type) && "object" === typeof bb.userInput.dropdownOptions[0]) {
        for (const Qb of bb.userInput.dropdownOptions)
          if (Vb(Qb) === Lb) return "object" === typeof Qb ? Qb.cost : bb.cost;
        console.error("Didn't find matching option for dropdown item. Item:", bb, "input:", Lb)
      }
      return bb.cost
    }

    function Sb(bb, Lb, Qb) {
      var Yb;
      const Vb = null !== (Yb = Qb.excludedPlayers) && void 0 !== Yb ? Yb : [Lb];
      return bb.filter((bb => !Vb.includes(bb)))
    }
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Vb,
      f: () => Sb,
      j: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);