export const id = 189;
export const ids = [189];
export const modules = {
  11097: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re
    });
    var le = je(11099),
      Me = je(735),
      ae = je(799);

    function Re(ee) {
      var Qe, je;
      if ((0, Me.F)(ee)) return !0;
      const Re = null !== (Qe = null === (je = ae.siteUsedData[ae.siteUsed]) || void 0 === je ? void 0 : je.adConfig.showRewardedAds) && void 0 !== Qe && Qe;
      for (const Me in ee) {
        const Qe = ee[Me];
        if (null !== Qe && void 0 !== Qe && Qe.items)
          for (const ee in Qe.items)
            if ((0, le.k)(Qe.items[ee], Re)) return !1
      }
      return !0
    }
  },
  68113: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      getClientGameLeaderboardKey: () => le.x,
      getClientGameMapKey: () => le.y,
      shopIsEmpty: () => Me.b
    });
    var le = je(3916),
      Me = je(11097)
  },
  11099: (ee, Qe, je) => {
    function le(ee, Qe) {
      return !ee.hidden && (Qe || !ee.isRewardedAd)
    }

    function Me(ee) {
      return "object" === typeof ee ? ee.option : ee
    }

    function ae(ee, Qe) {
      var je;
      if ("dropdown" === (null === (je = ee.userInput) || void 0 === je ? void 0 : je.type) && "object" === typeof ee.userInput.dropdownOptions[0]) {
        for (const je of ee.userInput.dropdownOptions)
          if (Me(je) === Qe) return "object" === typeof je ? je.cost : ee.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ee, "input:", Qe)
      }
      return ee.cost
    }

    function Re(ee, Qe, je) {
      var le;
      const Me = null !== (le = je.excludedPlayers) && void 0 !== le ? le : [Qe];
      return ee.filter((ee => !Me.includes(ee)))
    }
    je.d(Qe, {
      d: () => ae,
      g: () => Me,
      i: () => Re,
      k: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);