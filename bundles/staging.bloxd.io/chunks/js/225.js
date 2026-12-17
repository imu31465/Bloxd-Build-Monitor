export const id = 225;
export const ids = [225];
export const modules = {
  12608: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(12615),
      SO = MO(675),
      HO = MO(761);

    function IO(OO) {
      var DO, MO;
      if ((0, SO.B)(OO)) return !0;
      const IO = null !== (DO = null === (MO = HO.siteUsedData[HO.siteUsed]) || void 0 === MO ? void 0 : MO.adConfig.showRewardedAds) && void 0 !== DO && DO;
      for (const SO in OO) {
        const DO = OO[SO];
        if (null !== DO && void 0 !== DO && DO.items)
          for (const OO in DO.items)
            if ((0, TO.m)(DO.items[OO], IO)) return !1
      }
      return !0
    }
  },
  66277: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      getClientGameLeaderboardKey: () => TO.s,
      getClientGameMapKey: () => TO.v,
      shopIsEmpty: () => SO.e
    });
    var TO = MO(4260),
      SO = MO(12608)
  },
  12615: (OO, DO, MO) => {
    function TO(OO, DO) {
      return !OO.hidden && (DO || !OO.isRewardedAd)
    }

    function SO(OO) {
      return "object" === typeof OO ? OO.option : OO
    }

    function HO(OO, DO) {
      var MO;
      if ("dropdown" === (null === (MO = OO.userInput) || void 0 === MO ? void 0 : MO.type) && "object" === typeof OO.userInput.dropdownOptions[0]) {
        for (const MO of OO.userInput.dropdownOptions)
          if (SO(MO) === DO) return "object" === typeof MO ? MO.cost : OO.cost;
        console.error("Didn't find matching option for dropdown item. Item:", OO, "input:", DO)
      }
      return OO.cost
    }

    function IO(OO, DO, MO) {
      var TO;
      const SO = null !== (TO = MO.excludedPlayers) && void 0 !== TO ? TO : [DO];
      return OO.filter((OO => !SO.includes(OO)))
    }
    MO.d(DO, {
      e: () => HO,
      g: () => SO,
      j: () => IO,
      m: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);