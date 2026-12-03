export const id = 10;
export const ids = [10];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  39954: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => GU,
      c: () => bU,
      d: () => iU
    });
    const tU = !0;
    var aU = FU(301),
      gU = FU(1656),
      pU = (FU(2430), FU(2400), FU(1614)),
      nU = FU(1789),
      NU = FU(3450),
      dU = FU(3888);
    const AU = "postMatchShownChanged";
    let oU, WU = !1,
      KU = 0,
      xU = 0;
    const LU = 3e4;

    function eU(UU) {
      const uU = ++KU;
      return (0, pU.e)("post_match_screen_v1", {
        maxAgeMs: UU
      }).catch((UU => (console.warn("Couldn't read the post-match screen's live flag", UU), null))).then((UU => {
        if (null !== UU && uU > xU) {
          xU = uU;
          const FU = oU !== UU;
          oU = UU, FU && gU.d.ao(AU, !UU, !0)
        }
      }))
    }

    function bU() {
      tU && eU(null === qU ? LU : 0)
    }
    let qU = null;

    function CU(UU) {
      var uU;
      return (null === (uU = qU) || void 0 === uU ? void 0 : uU.matchKey) !== UU && (qU = {
        matchKey: UU,
        off: oU,
        noted: !1
      }), qU
    }

    function vU(UU) {
      if (WU) return !0;
      if (!tU || "results" !== aU.d.post_match_screen_v1) return !1;
      const uU = null === UU ? oU : CU(UU).off;
      return void 0 === uU ? void 0 : !uU
    }

    function iU() {
      var UU, uU;
      const FU = null !== (UU = null === (uU = (0, dU.i)("postMatchReport")) || void 0 === uU ? void 0 : uU.matchKey) && void 0 !== UU ? UU : null,
        tU = (0, NU.d)();
      return (0, nU.d)(AU, tU), vU(FU)
    }

    function sU(UU) {
      UU.off || (0, aU.r)("post_match_screen_v1")
    }

    function GU(UU) {
      if (!tU) return;
      const uU = CU(UU);
      uU.noted || (uU.noted = !0, void 0 === uU.off ? eU(LU).then((() => {
        var FU;
        qU === uU && (uU.off = null !== (FU = oU) && void 0 !== FU && FU, sU(uU), gU.d.ao(AU, !0 === vU(UU), !0))
      })).catch((UU => {
        console.warn("Couldn't apply the post-match screen's live flag", UU)
      })) : sU(uU))
    }
  },
  6513: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1712),
      pU = FU(1811),
      nU = FU(5548),
      NU = FU(147),
      dU = FU(4473),
      AU = FU(5575),
      oU = FU(1548);

    function WU(UU) {
      let {
        game: uU
      } = UU;
      const FU = (0, NU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tU = (0, dU.f)(uU, FU),
        WU = (0, nU.g)(tU),
        KU = void 0 !== WU.blurhash;
      return (0, oU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [WU.isLoading && !KU && (0, oU.jsx)(pU.d, {
          loaderType: "Secondary"
        }), !WU.failed && (null !== WU.src || KU) && (0, oU.jsx)("div", {
          className: aU()("SchematicImage", AU.f, {
            SchematicImageFadeIn: WU.fadeIn && !KU
          }),
          style: (0, AU.d)(WU),
          children: (0, oU.jsx)(AU.c, {
            image: WU
          })
        }), WU.failed && (0, oU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oU.jsx)(gU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6522: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(55),
      aU = FU(1331),
      gU = FU.n(aU),
      pU = FU(1548);

    function nU(UU) {
      let {
        columns: uU,
        rows: FU,
        getRowKey: aU,
        renderRow: nU,
        className: NU
      } = UU;
      return (0, pU.jsxs)("table", {
        className: gU()("Table", NU),
        children: [(0, pU.jsx)("thead", {
          children: (0, pU.jsx)("tr", {
            children: uU.map((UU => (0, pU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, pU.jsx)("tbody", {
          children: FU.map(((UU, uU) => (0, pU.jsx)(tU.Fragment, {
            children: nU(UU, uU)
          }, aU(UU))))
        })]
      })
    }
  },
  40037: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => gU
    });
    var tU = FU(2453),
      aU = FU(1789);

    function gU(UU) {
      (0, tU.c)("shotDamageToShow", UU), (0, aU.d)("yourAttackHit", UU), (0, aU.d)("localGunHitmarker", UU), (0, aU.d)("damagedByOtherPlayer", UU)
    }
  },
  39982: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => pU,
      g: () => aU,
      j: () => gU
    });
    var tU = FU(55);

    function aU(UU) {
      return nU(UU, NU)
    }

    function gU(UU) {
      return nU(UU, dU)
    }

    function pU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function nU(UU, uU) {
      const [, FU] = (0, tU.useState)(null);
      return (0, tU.useEffect)((() => {
        if (0 === UU) return;
        const tU = window.setInterval((() => {
          const tU = uU(UU);
          FU((uU => (null === uU || void 0 === uU ? void 0 : uU.endsAt) === UU && uU.value === tU ? uU : {
            endsAt: UU,
            value: tU
          }))
        }), 250);
        return () => {
          window.clearInterval(tU)
        }
      }), [UU, uU]), uU(UU)
    }

    function NU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function dU(UU) {
      return Math.max(0, Math.ceil(NU(UU)))
    }
  },
  39961: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => NU
    });
    var tU = FU(1663),
      aU = FU(22),
      gU = FU(2453),
      pU = FU(1640),
      nU = FU(1862);

    function NU() {
      const UU = (0, nU.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: uU
        } = (0, gU.h)("connectedGame");
      return () => {
        (0, pU.eb)((() => {
          (0, aU.k)("inGameReplay"), UU((0, tU.c)(uU))
        }), "video_start")
      }
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  39864: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => AU,
      g: () => gU,
      i: () => WU,
      j: () => nU,
      k: () => NU,
      n: () => KU,
      r: () => dU
    });
    var tU = FU(25),
      aU = FU(1646);
    const gU = "clientGameKillfeedChanged";
    let pU = null;

    function nU() {
      return (0, aU.g)() ? null : pU
    }

    function NU() {
      tU.h.ao(gU)
    }

    function dU(UU) {
      return pU = UU, NU(), () => {
        pU === UU && (pU = null, NU())
      }
    }
    const AU = "clientGameHeldItemLabelChanged";
    let oU = null;

    function WU() {
      return (0, aU.g)() ? null : oU
    }

    function KU(UU) {
      return oU = UU, tU.h.ao(AU), () => {
        oU === UU && (oU = null, tU.h.ao(AU))
      }
    }
  },
  40242: (UU, uU, FU) => {
    function tU(UU) {
      return UU.includes("Leaf Bed")
    }

    function aU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
    }

    function gU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return tU(UU) || aU(UU) || gU(UU)
    }
    FU.d(uU, {
      e: () => pU,
      i: () => tU,
      k: () => gU,
      l: () => aU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);