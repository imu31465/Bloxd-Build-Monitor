export const id = 264;
export const ids = [264];
export const modules = {
  37587: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      f: () => VN,
      h: () => ON
    });
    let tN = "/";

    function ON(NN) {
      tN = NN
    }

    function VN() {
      return tN
    }
    let uN = !1;
    async function KN(NN, nN) {
      if (!uN) {
        uN = !0;
        try {
          const [{
            reloadBloxd: tN
          }, {
            NotificationProvider: ON
          }] = await Promise.all([Promise.resolve().then((() => eN(2152))), Promise.resolve().then((() => eN(1666)))]);
          if (!NN || !0 === await ON.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void tN(nN)
        } catch (tN) {
          console.error("Leaving the replay failed", tN)
        }
        uN = !1
      }
    }
  },
  45492: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      f: () => uN,
      g: () => HN,
      h: () => VN,
      k: () => KN,
      n: () => FN
    });
    let tN = null,
      ON = null;

    function VN(NN, nN) {
      return tN = NN, ON = null, KN(nN), () => {
        tN === NN && (tN = null, ON = null)
      }
    }

    function uN() {
      return null === ON ? null : {
        ...ON
      }
    }

    function KN(NN) {
      var nN;
      null !== (nN = tN) && void 0 !== nN && nN(NN) && (ON = {
        ...NN
      })
    }

    function HN() {
      return "undefined" === typeof location ? null : function(NN) {
        const nN = new URLSearchParams(NN).get("renderDistanceMax");
        if (null === nN || !/^\d{1,2}$/.test(nN)) return null;
        const eN = Number(nN);
        return eN >= 1 && eN <= 64 ? eN : null
      }(location.search)
    }

    function FN(NN, nN) {
      return null === nN ? NN : {
        horizontal: Math.min(NN.horizontal, nN),
        vertical: NN.vertical
      }
    }

    function fN(NN, nN) {
      return null === nN ? NN : FN(null !== NN && void 0 !== NN ? NN : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, nN)
    }
  },
  45504: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => ON,
      d: () => VN
    });
    let tN = null;

    function ON(NN, nN) {
      tN = {
        conn: NN,
        reason: nN
      }
    }

    function VN(NN) {
      var nN;
      const eN = (null === (nN = tN) || void 0 === nN ? void 0 : nN.conn) === NN ? tN.reason : null;
      return tN = null, eN
    }
  },
  39889: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN,
      j: () => KN,
      m: () => FN
    });
    var tN = eN(2442);
    let ON = null,
      VN = 0;
    const uN = new Set;

    function KN() {
      return ON
    }

    function HN() {
      return VN
    }

    function FN(NN) {
      ON = NN, VN++, (0, tN.e)();
      for (const nN of uN) nN()
    }

    function fN(NN) {
      uN.add(NN)
    }
  },
  45559: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      f: () => ON
    });
    let tN = {
      fire: () => {},
      close: () => {}
    };

    function ON(NN) {
      tN = NN
    }

    function VN() {
      return tN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);