export const id = 10;
export const ids = [10];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  39766: (II, RI, sI) => {
    sI.d(RI, {
      b: () => HI,
      f: () => wI,
      g: () => xI
    });
    const WI = !0;
    var QI = sI(329),
      TI = sI(1692),
      eI = (sI(2473), sI(2452), sI(1650)),
      gI = sI(1825),
      MI = sI(3453),
      OI = sI(3850);
    const lI = "postMatchShownChanged";
    let AI, cI = !1,
      zI = 0,
      JI = 0;
    const qI = 3e4;

    function XI(II) {
      const RI = ++zI;
      return (0, eI.f)("post_match_screen_v1", {
        maxAgeMs: II
      }).catch((II => (console.warn("Couldn't read the post-match screen's live flag", II), null))).then((II => {
        if (null !== II && RI > JI) {
          JI = RI;
          const sI = AI !== II;
          AI = II, sI && TI.b.QA(lI, !II, !0)
        }
      }))
    }

    function wI() {
      WI && XI(null === EI ? qI : 0)
    }
    let EI = null;

    function kI(II) {
      var RI;
      return (null === (RI = EI) || void 0 === RI ? void 0 : RI.matchKey) !== II && (EI = {
        matchKey: II,
        off: AI,
        noted: !1
      }), EI
    }

    function bI(II) {
      if (cI) return !0;
      if (!WI || "results" !== QI.b.post_match_screen_v1) return !1;
      const RI = null === II ? AI : kI(II).off;
      return void 0 === RI ? void 0 : !RI
    }

    function xI() {
      var II, RI;
      const sI = null !== (II = null === (RI = (0, OI.f)("postMatchReport")) || void 0 === RI ? void 0 : RI.matchKey) && void 0 !== II ? II : null,
        WI = (0, MI.c)();
      return (0, gI.g)(lI, WI), bI(sI)
    }

    function SI(II) {
      II.off || (0, QI.k)("post_match_screen_v1")
    }

    function HI(II) {
      if (!WI) return;
      const RI = kI(II);
      RI.noted || (RI.noted = !0, void 0 === RI.off ? XI(qI).then((() => {
        var sI;
        EI === RI && (RI.off = null !== (sI = AI) && void 0 !== sI && sI, SI(RI), TI.b.QA(lI, !0 === bI(II), !0))
      })).catch((II => {
        console.warn("Couldn't apply the post-match screen's live flag", II)
      })) : SI(RI))
    }
  },
  6546: (II, RI, sI) => {
    sI.d(RI, {
      e: () => cI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1747),
      eI = sI(1845),
      gI = sI(5471),
      MI = sI(157),
      OI = sI(4409),
      lI = sI(5499),
      AI = sI(1575);

    function cI(II) {
      let {
        game: RI
      } = II;
      const sI = (0, MI.is99NightsCrazyGamesBundle)() ? "large" : "small",
        WI = (0, OI.h)(RI, sI),
        cI = (0, gI.f)(WI),
        zI = void 0 !== cI.blurhash;
      return (0, AI.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cI.isLoading && !zI && (0, AI.jsx)(eI.b, {
          loaderType: "Secondary"
        }), !cI.failed && (null !== cI.src || zI) && (0, AI.jsx)("div", {
          className: QI()("SchematicImage", lI.f, {
            SchematicImageFadeIn: cI.fadeIn && !zI
          }),
          style: (0, lI.e)(cI),
          children: (0, AI.jsx)(lI.d, {
            image: cI
          })
        }), cI.failed && (0, AI.jsx)("div", {
          className: "SchematicImageError",
          children: (0, AI.jsx)(TI.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6555: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(73),
      QI = sI(1368),
      TI = sI.n(QI),
      eI = sI(1575);

    function gI(II) {
      let {
        columns: RI,
        rows: sI,
        getRowKey: QI,
        renderRow: gI,
        className: MI
      } = II;
      return (0, eI.jsxs)("table", {
        className: TI()("Table", MI),
        children: [(0, eI.jsx)("thead", {
          children: (0, eI.jsx)("tr", {
            children: RI.map((II => (0, eI.jsx)("th", {
              children: II.header
            }, II.key)))
          })
        }), (0, eI.jsx)("tbody", {
          children: sI.map(((II, RI) => (0, eI.jsx)(WI.Fragment, {
            children: gI(II, RI)
          }, QI(II))))
        })]
      })
    }
  },
  39850: (II, RI, sI) => {
    sI.d(RI, {
      e: () => TI
    });
    var WI = sI(2488),
      QI = sI(1825);

    function TI(II) {
      (0, WI.b)("shotDamageToShow", II), (0, QI.g)("yourAttackHit", II), (0, QI.g)("localGunHitmarker", II), (0, QI.g)("damagedByOtherPlayer", II)
    }
  },
  39796: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(73);

    function QI(II) {
      return gI(II, MI)
    }

    function TI(II) {
      return gI(II, OI)
    }

    function eI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, RI) {
      const [, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (0 === II) return;
        const WI = window.setInterval((() => {
          const WI = RI(II);
          sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
            endsAt: II,
            value: WI
          }))
        }), 250);
        return () => {
          window.clearInterval(WI)
        }
      }), [II, RI]), RI(II)
    }

    function MI(II) {
      return (II - performance.now()) / 1e3
    }

    function OI(II) {
      return Math.max(0, Math.ceil(MI(II)))
    }
  },
  39774: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI
    });
    var WI = sI(1697),
      QI = sI(30),
      TI = sI(2488),
      eI = sI(1672),
      gI = sI(1918);

    function MI() {
      const II = (0, gI.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: RI
        } = (0, TI.g)("connectedGame");
      return () => {
        (0, eI.ab)((() => {
          (0, QI.j)("inGameReplay"), II((0, WI.c)(RI))
        }), "video_start")
      }
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  39672: (II, RI, sI) => {
    sI.d(RI, {
      e: () => lI,
      i: () => TI,
      j: () => cI,
      l: () => gI,
      m: () => MI,
      q: () => zI,
      r: () => OI
    });
    var WI = sI(35),
      QI = sI(1686);
    const TI = "clientGameKillfeedChanged";
    let eI = null;

    function gI() {
      return (0, QI.e)() ? null : eI
    }

    function MI() {
      WI.m.QA(TI)
    }

    function OI(II) {
      return eI = II, MI(), () => {
        eI === II && (eI = null, MI())
      }
    }
    const lI = "clientGameHeldItemLabelChanged";
    let AI = null;

    function cI() {
      return (0, QI.e)() ? null : AI
    }

    function zI(II) {
      return AI = II, WI.m.QA(lI), () => {
        AI === II && (AI = null, WI.m.QA(lI))
      }
    }
  },
  40078: (II, RI, sI) => {
    function WI(II) {
      return II.includes("Leaf Bed")
    }

    function QI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !WI(II)
    }

    function TI(II) {
      return II.includes(" Strongbed")
    }

    function eI(II) {
      return WI(II) || QI(II) || TI(II)
    }
    sI.d(RI, {
      d: () => eI,
      g: () => WI,
      j: () => TI,
      m: () => QI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);