export const id = 179;
export const ids = [179];
export const modules = {
  10235: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx
    });
    var rx = Ox(10243),
      Kx = Ox(730),
      hx = Ox(142);

    function cx(xx) {
      var Hx, Ox;
      if ((0, Kx.O)(xx)) return !0;
      const cx = null !== (Hx = null === (Ox = hx.siteUsedData[hx.siteUsed]) || void 0 === Ox ? void 0 : Ox.adConfig.showRewardedAds) && void 0 !== Hx && Hx;
      for (const Kx in xx) {
        const Hx = xx[Kx];
        if (null !== Hx && void 0 !== Hx && Hx.items)
          for (const xx in Hx.items)
            if ((0, rx.i)(Hx.items[xx], cx)) return !1
      }
      return !0
    }
  },
  65444: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      getClientGameLeaderboardKey: () => rx.p,
      getClientGameMapKey: () => rx.q,
      shopIsEmpty: () => Kx.e
    });
    var rx = Ox(3663),
      Kx = Ox(10235)
  },
  10243: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      return !xx.hidden && (Hx || !xx.isRewardedAd)
    }

    function Kx(xx) {
      return "object" === typeof xx ? xx.option : xx
    }

    function hx(xx, Hx) {
      var Ox;
      if ("dropdown" === (null === (Ox = xx.userInput) || void 0 === Ox ? void 0 : Ox.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
        for (const Ox of xx.userInput.dropdownOptions)
          if (Kx(Ox) === Hx) return "object" === typeof Ox ? Ox.cost : xx.cost;
        console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Hx)
      }
      return xx.cost
    }

    function cx(xx, Hx, Ox) {
      var rx;
      const Kx = null !== (rx = Ox.excludedPlayers) && void 0 !== rx ? rx : [Hx];
      return xx.filter((xx => !Kx.includes(xx)))
    }
    Ox.d(Hx, {
      b: () => hx,
      c: () => Kx,
      g: () => cx,
      i: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);