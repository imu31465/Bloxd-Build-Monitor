export const id = 184;
export const ids = [184];
export const modules = {
  10208: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(10215),
      fe = Pe(666),
      Ee = Pe(151);

    function Ne(ee) {
      var Me, Pe;
      if ((0, fe.M)(ee)) return !0;
      const Ne = null !== (Me = null === (Pe = Ee.siteUsedData[Ee.siteUsed]) || void 0 === Pe ? void 0 : Pe.adConfig.showRewardedAds) && void 0 !== Me && Me;
      for (const fe in ee) {
        const Me = ee[fe];
        if (null !== Me && void 0 !== Me && Me.items)
          for (const ee in Me.items)
            if ((0, Be.j)(Me.items[ee], Ne)) return !1
      }
      return !0
    }
  },
  65955: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      getClientGameLeaderboardKey: () => Be.y,
      getClientGameMapKey: () => Be.A,
      shopIsEmpty: () => fe.b
    });
    var Be = Pe(3547),
      fe = Pe(10208)
  },
  10215: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return !ee.hidden && (Me || !ee.isRewardedAd)
    }

    function fe(ee) {
      return "object" === typeof ee ? ee.option : ee
    }

    function Ee(ee, Me) {
      var Pe;
      if ("dropdown" === (null === (Pe = ee.userInput) || void 0 === Pe ? void 0 : Pe.type) && "object" === typeof ee.userInput.dropdownOptions[0]) {
        for (const Pe of ee.userInput.dropdownOptions)
          if (fe(Pe) === Me) return "object" === typeof Pe ? Pe.cost : ee.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ee, "input:", Me)
      }
      return ee.cost
    }

    function Ne(ee, Me, Pe) {
      var Be;
      const fe = null !== (Be = Pe.excludedPlayers) && void 0 !== Be ? Be : [Me];
      return ee.filter((ee => !fe.includes(ee)))
    }
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe,
      i: () => Ne,
      j: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);