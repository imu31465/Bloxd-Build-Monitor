export const id = 189;
export const ids = [189];
export const modules = {
  11309: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(11312),
      ns = Gs(701),
      cs = Gs(763);

    function Es(ss) {
      var ws, Gs;
      if ((0, ns.H)(ss)) return !0;
      const Es = null !== (ws = null === (Gs = cs.siteUsedData[cs.siteUsed]) || void 0 === Gs ? void 0 : Gs.adConfig.showRewardedAds) && void 0 !== ws && ws;
      for (const ns in ss) {
        const ws = ss[ns];
        if (null !== ws && void 0 !== ws && ws.items)
          for (const ss in ws.items)
            if ((0, us.o)(ws.items[ss], Es)) return !1
      }
      return !0
    }
  },
  68180: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      getClientGameLeaderboardKey: () => us.w,
      getClientGameMapKey: () => us.x,
      shopIsEmpty: () => ns.c
    });
    var us = Gs(3925),
      ns = Gs(11309)
  },
  11312: (ss, ws, Gs) => {
    function us(ss, ws) {
      return !ss.hidden && (ws || !ss.isRewardedAd)
    }

    function ns(ss) {
      return "object" === typeof ss ? ss.option : ss
    }

    function cs(ss, ws) {
      var Gs;
      if ("dropdown" === (null === (Gs = ss.userInput) || void 0 === Gs ? void 0 : Gs.type) && "object" === typeof ss.userInput.dropdownOptions[0]) {
        for (const Gs of ss.userInput.dropdownOptions)
          if (ns(Gs) === ws) return "object" === typeof Gs ? Gs.cost : ss.cost;
        console.error("Didn't find matching option for dropdown item. Item:", ss, "input:", ws)
      }
      return ss.cost
    }

    function Es(ss, ws, Gs) {
      var us;
      const ns = null !== (us = Gs.excludedPlayers) && void 0 !== us ? us : [ws];
      return ss.filter((ss => !ns.includes(ss)))
    }
    Gs.d(ws, {
      e: () => cs,
      h: () => ns,
      l: () => Es,
      o: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);