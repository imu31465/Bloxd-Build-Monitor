export const id = 10;
export const ids = [10];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  7313: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => dN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1709),
      uN = eN(1811),
      KN = eN(4788),
      HN = eN(817),
      FN = eN(4752),
      fN = eN(6051),
      rN = eN(1521);

    function dN(NN) {
      let {
        game: nN
      } = NN;
      const eN = (0, HN.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tN = (0, FN.i)(nN, eN),
        dN = (0, KN.g)(tN),
        LN = void 0 !== dN.blurhash;
      return (0, rN.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [dN.isLoading && !LN && (0, rN.jsx)(uN.c, {
          loaderType: "Secondary"
        }), !dN.failed && (null !== dN.src || LN) && (0, rN.jsx)("div", {
          className: ON()("SchematicImage", fN.h, {
            SchematicImageFadeIn: dN.fadeIn && !LN
          }),
          style: (0, fN.f)(dN),
          children: (0, rN.jsx)(fN.b, {
            image: dN
          })
        }), dN.failed && (0, rN.jsx)("div", {
          className: "SchematicImageError",
          children: (0, rN.jsx)(VN.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7320: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(1521);

    function KN(NN) {
      let {
        columns: nN,
        rows: eN,
        getRowKey: ON,
        renderRow: KN,
        className: HN
      } = NN;
      return (0, uN.jsxs)("table", {
        className: VN()("Table", HN),
        children: [(0, uN.jsx)("thead", {
          children: (0, uN.jsx)("tr", {
            children: nN.map((NN => (0, uN.jsx)("th", {
              children: NN.header
            }, NN.key)))
          })
        }), (0, uN.jsx)("tbody", {
          children: eN.map(((NN, nN) => (0, uN.jsx)(tN.Fragment, {
            children: KN(NN, nN)
          }, ON(NN))))
        })]
      })
    }
  },
  40863: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => uN
    });
    var tN = eN(11511),
      ON = eN(2502),
      VN = eN(1791);

    function uN(NN) {
      (0, ON.c)("shotDamageToShow", NN);
      const nN = (0, tN.e)(NN);
      (0, VN.e)("yourAttackHit", nN), (0, VN.e)("localGunHitmarker", NN), (0, VN.e)("damagedByOtherPlayer", nN)
    }
  },
  40824: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => ON,
      l: () => VN
    });
    var tN = eN(77);

    function ON(NN) {
      return KN(NN, HN)
    }

    function VN(NN) {
      return KN(NN, FN)
    }

    function uN(NN) {
      return `${Math.floor(NN/60)}:${String(NN%60).padStart(2,"0")}`
    }

    function KN(NN, nN) {
      const [, eN] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (0 === NN) return;
        const tN = window.setInterval((() => {
          const tN = nN(NN);
          eN((nN => (null === nN || void 0 === nN ? void 0 : nN.endsAt) === NN && nN.value === tN ? nN : {
            endsAt: NN,
            value: tN
          }))
        }), 250);
        return () => {
          window.clearInterval(tN)
        }
      }), [NN, nN]), nN(NN)
    }

    function HN(NN) {
      return (NN - performance.now()) / 1e3
    }

    function FN(NN) {
      return Math.max(0, Math.ceil(HN(NN)))
    }
  },
  40804: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => HN
    });
    var tN = eN(138),
      ON = eN(21),
      VN = eN(2502),
      uN = eN(1635),
      KN = eN(1875);

    function HN() {
      const NN = (0, KN.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: nN,
          review: eN
        } = (0, VN.k)("connectedGame");
      return () => {
        eN ? (0, KN.navigateToHomePage)() : (0, uN.eb)((() => {
          (0, ON.o)("inGameReplay"), NN((0, tN.d)(nN))
        }), "video_start")
      }
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  40605: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => fN,
      e: () => VN,
      f: () => dN,
      i: () => KN,
      j: () => HN,
      m: () => LN,
      n: () => FN
    });
    var tN = eN(27),
      ON = eN(1650);
    const VN = "clientGameKillfeedChanged";
    let uN = null;

    function KN() {
      return (0, ON.c)() ? null : uN
    }

    function HN() {
      tN.k.dr(VN)
    }

    function FN(NN) {
      return uN = NN, HN(), () => {
        uN === NN && (uN = null, HN())
      }
    }
    const fN = "clientGameHeldItemLabelChanged";
    let rN = null;

    function dN() {
      return (0, ON.c)() ? null : rN
    }

    function LN(NN) {
      return rN = NN, tN.k.dr(fN), () => {
        rN === NN && (rN = null, tN.k.dr(fN))
      }
    }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  41098: (NN, nN, eN) => {
    function tN(NN) {
      return NN.includes("Leaf Bed")
    }

    function ON(NN) {
      return / Bed(?: Head)?(?:\||$)/.test(NN) && !tN(NN)
    }

    function VN(NN) {
      return NN.includes(" Strongbed")
    }

    function uN(NN) {
      return tN(NN) || ON(NN) || VN(NN)
    }
    eN.d(nN, {
      b: () => uN,
      c: () => tN,
      e: () => VN,
      i: () => ON
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);