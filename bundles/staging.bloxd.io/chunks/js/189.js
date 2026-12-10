export const id = 189;
export const ids = [189];
export const modules = {
  11572: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN
    });
    var tN = eN(11578),
      ON = eN(742),
      VN = eN(817);

    function uN(NN) {
      var nN, eN;
      if ((0, ON.G)(NN)) return !0;
      const uN = null !== (nN = null === (eN = VN.siteUsedData[VN.siteUsed]) || void 0 === eN ? void 0 : eN.adConfig.showRewardedAds) && void 0 !== nN && nN;
      for (const ON in NN) {
        const nN = NN[ON];
        if (null !== nN && void 0 !== nN && nN.items)
          for (const NN in nN.items)
            if ((0, tN.i)(nN.items[NN], uN)) return !1
      }
      return !0
    }
  },
  68466: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      getClientGameLeaderboardKey: () => tN.p,
      getClientGameMapKey: () => tN.s,
      shopIsEmpty: () => ON.e
    });
    var tN = eN(4036),
      ON = eN(11572)
  },
  11578: (NN, nN, eN) => {
    function tN(NN, nN) {
      return !NN.hidden && (nN || !NN.isRewardedAd)
    }

    function ON(NN) {
      return "object" === typeof NN ? NN.option : NN
    }

    function VN(NN, nN) {
      var eN;
      if ("dropdown" === (null === (eN = NN.userInput) || void 0 === eN ? void 0 : eN.type) && "object" === typeof NN.userInput.dropdownOptions[0]) {
        for (const eN of NN.userInput.dropdownOptions)
          if (ON(eN) === nN) return "object" === typeof eN ? eN.cost : NN.cost;
        console.error("Didn't find matching option for dropdown item. Item:", NN, "input:", nN)
      }
      return NN.cost
    }

    function uN(NN, nN, eN) {
      var tN;
      const ON = null !== (tN = eN.excludedPlayers) && void 0 !== tN ? tN : [nN];
      return NN.filter((NN => !ON.includes(NN)))
    }
    eN.d(nN, {
      c: () => VN,
      e: () => ON,
      f: () => uN,
      i: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);