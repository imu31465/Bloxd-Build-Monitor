export const id = 202;
export const ids = [202];
export const modules = {
  11451: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx
    });
    var Kx = Hx(11457),
      rx = Hx(735),
      vx = Hx(799);

    function Bx(xx) {
      var Ex, Hx;
      if ((0, rx.F)(xx)) return !0;
      const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
      for (const rx in xx) {
        const Ex = xx[rx];
        if (null !== Ex && void 0 !== Ex && Ex.items)
          for (const xx in Ex.items)
            if ((0, Kx.m)(Ex.items[xx], Bx)) return !1
      }
      return !0
    }
  },
  63994: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      getClientGameLeaderboardKey: () => Kx.w,
      getClientGameMapKey: () => Kx.x,
      shopIsEmpty: () => rx.e
    });
    var Kx = Hx(4058),
      rx = Hx(11451)
  },
  11457: (xx, Ex, Hx) => {
    function Kx(xx, Ex) {
      return !xx.hidden && (Ex || !xx.isRewardedAd)
    }

    function rx(xx) {
      return "object" === typeof xx ? xx.option : xx
    }

    function vx(xx, Ex) {
      var Hx;
      if ("dropdown" === (null === (Hx = xx.userInput) || void 0 === Hx ? void 0 : Hx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
        for (const Hx of xx.userInput.dropdownOptions)
          if (rx(Hx) === Ex) return "object" === typeof Hx ? Hx.cost : xx.cost;
        console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Ex)
      }
      return xx.cost
    }

    function Bx(xx, Ex, Hx) {
      var Kx;
      const rx = null !== (Kx = Hx.excludedPlayers) && void 0 !== Kx ? Kx : [Ex];
      return xx.filter((xx => !rx.includes(xx)))
    }
    Hx.d(Ex, {
      c: () => vx,
      f: () => rx,
      j: () => Bx,
      m: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);