export const id = 205;
export const ids = [205];
export const modules = {
  11894: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY
    });
    var lY = bY(11898),
      HY = bY(739),
      vY = bY(802);

    function qY(YY) {
      var QY, bY;
      if ((0, HY.E)(YY)) return !0;
      const qY = null !== (QY = null === (bY = vY.siteUsedData[vY.siteUsed]) || void 0 === bY ? void 0 : bY.adConfig.showRewardedAds) && void 0 !== QY && QY;
      for (const HY in YY) {
        const QY = YY[HY];
        if (null !== QY && void 0 !== QY && QY.items)
          for (const YY in QY.items)
            if ((0, lY.n)(QY.items[YY], qY)) return !1
      }
      return !0
    }
  },
  65423: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      getClientGameLeaderboardKey: () => lY.z,
      getClientGameMapKey: () => lY.C,
      shopIsEmpty: () => HY.e
    });
    var lY = bY(4196),
      HY = bY(11894)
  },
  11898: (YY, QY, bY) => {
    function lY(YY, QY) {
      return !YY.hidden && (QY || !YY.isRewardedAd)
    }

    function HY(YY) {
      return "object" === typeof YY ? YY.option : YY
    }

    function vY(YY, QY) {
      var bY;
      if ("dropdown" === (null === (bY = YY.userInput) || void 0 === bY ? void 0 : bY.type) && "object" === typeof YY.userInput.dropdownOptions[0]) {
        for (const bY of YY.userInput.dropdownOptions)
          if (HY(bY) === QY) return "object" === typeof bY ? bY.cost : YY.cost;
        console.error("Didn't find matching option for dropdown item. Item:", YY, "input:", QY)
      }
      return YY.cost
    }

    function qY(YY, QY, bY) {
      var lY;
      const HY = null !== (lY = bY.excludedPlayers) && void 0 !== lY ? lY : [QY];
      return YY.filter((YY => !HY.includes(YY)))
    }
    bY.d(QY, {
      e: () => vY,
      i: () => HY,
      l: () => qY,
      n: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);