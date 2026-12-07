export const id = 188;
export const ids = [188];
export const modules = {
  11121: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(11123),
      Px = gx(757),
      Ux = gx(825);

    function bx(xx) {
      var px, gx;
      if ((0, Px.P)(xx)) return !0;
      const bx = null !== (px = null === (gx = Ux.siteUsedData[Ux.siteUsed]) || void 0 === gx ? void 0 : gx.adConfig.showRewardedAds) && void 0 !== px && px;
      for (const Px in xx) {
        const px = xx[Px];
        if (null !== px && void 0 !== px && px.items)
          for (const xx in px.items)
            if ((0, Zx.m)(px.items[xx], bx)) return !1
      }
      return !0
    }
  },
  67582: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      getClientGameLeaderboardKey: () => Zx.w,
      getClientGameMapKey: () => Zx.z,
      shopIsEmpty: () => Px.b
    });
    var Zx = gx(3903),
      Px = gx(11121)
  },
  11123: (xx, px, gx) => {
    function Zx(xx, px) {
      return !xx.hidden && (px || !xx.isRewardedAd)
    }

    function Px(xx) {
      return "object" === typeof xx ? xx.option : xx
    }

    function Ux(xx, px) {
      var gx;
      if ("dropdown" === (null === (gx = xx.userInput) || void 0 === gx ? void 0 : gx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
        for (const gx of xx.userInput.dropdownOptions)
          if (Px(gx) === px) return "object" === typeof gx ? gx.cost : xx.cost;
        console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", px)
      }
      return xx.cost
    }

    function bx(xx, px, gx) {
      var Zx;
      const Px = null !== (Zx = gx.excludedPlayers) && void 0 !== Zx ? Zx : [px];
      return xx.filter((xx => !Px.includes(xx)))
    }
    gx.d(px, {
      e: () => Ux,
      i: () => Px,
      l: () => bx,
      m: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);