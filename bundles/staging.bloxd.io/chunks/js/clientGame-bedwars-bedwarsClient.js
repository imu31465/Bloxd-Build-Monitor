export const id = 10;
export const ids = [10];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  39659: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => MF,
      f: () => SF,
      j: () => pF
    });
    const KF = !0;
    var sF = IF(934),
      AF = IF(2682),
      uF = IF(1587),
      iF = (IF(2331), IF(2300), IF(1544)),
      bF = IF(1710),
      oF = IF(3361),
      rF = IF(3761);
    const GF = "postMatchShownChanged";
    let kF, QF = !1,
      YF = 0,
      zF = 0;
    const BF = 3e4;

    function JF(FF) {
      const cF = ++YF;
      return (0, iF.e)("post_match_screen_v1", {
        maxAgeMs: FF
      }).catch((FF => (console.warn("Couldn't read the post-match screen's live flag", FF), null))).then((FF => {
        if (null !== FF && cF > zF) {
          zF = cF;
          const IF = kF !== FF;
          kF = FF, IF && uF.e.YG(GF, !FF, !0)
        }
      }))
    }

    function SF() {
      KF && JF(null === VF ? BF : 0)
    }
    let VF = null;

    function tF(FF) {
      var cF;
      return (null === (cF = VF) || void 0 === cF ? void 0 : cF.matchKey) !== FF && (VF = {
        matchKey: FF,
        off: kF,
        noted: !1
      }), VF
    }

    function RF(FF) {
      if (QF) return !0;
      if (!KF || "results" !== sF.b.post_match_screen_v1) return !1;
      const cF = null === FF ? kF : tF(FF).off;
      return void 0 === cF ? void 0 : !cF
    }

    function pF() {
      var FF, cF;
      const IF = null !== (FF = null === (cF = (0, rF.e)("postMatchReport")) || void 0 === cF ? void 0 : cF.matchKey) && void 0 !== FF ? FF : null,
        KF = (0, oF.e)();
      return (0, bF.e)(GF, KF), RF(IF)
    }

    function fF(FF) {
      FF.off || ((0, sF.i)("post_match_screen_v1"), (0, AF.e)("post_match_screen_v1", "post_match.reached"))
    }

    function MF(FF) {
      if (!KF) return;
      const cF = tF(FF);
      cF.noted || (cF.noted = !0, void 0 === cF.off ? JF(BF).then((() => {
        var IF;
        VF === cF && (cF.off = null !== (IF = kF) && void 0 !== IF && IF, fF(cF), uF.e.YG(GF, !0 === RF(FF), !0))
      })).catch((FF => {
        console.warn("Couldn't apply the post-match screen's live flag", FF)
      })) : fF(cF))
    }
  },
  6604: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1625),
      uF = IF(1722),
      iF = IF(5310),
      bF = IF(810),
      oF = IF(4338),
      rF = IF(5337),
      GF = IF(1490);

    function kF(FF) {
      let {
        game: cF
      } = FF;
      const IF = (0, bF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        KF = (0, oF.i)(cF, IF),
        kF = (0, iF.f)(KF),
        QF = void 0 !== kF.blurhash;
      return (0, GF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [kF.isLoading && !QF && (0, GF.jsx)(uF.b, {
          loaderType: "Secondary"
        }), !kF.failed && (null !== kF.src || QF) && (0, GF.jsx)("div", {
          className: sF()("SchematicImage", rF.j, {
            SchematicImageFadeIn: kF.fadeIn && !QF
          }),
          style: (0, rF.f)(kF),
          children: (0, GF.jsx)(rF.b, {
            image: kF
          })
        }), kF.failed && (0, GF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, GF.jsx)(AF.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6609: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => iF
    });
    var KF = IF(83),
      sF = IF(1294),
      AF = IF.n(sF),
      uF = IF(1490);

    function iF(FF) {
      let {
        columns: cF,
        rows: IF,
        getRowKey: sF,
        renderRow: iF,
        className: bF
      } = FF;
      return (0, uF.jsxs)("table", {
        className: AF()("Table", bF),
        children: [(0, uF.jsx)("thead", {
          children: (0, uF.jsx)("tr", {
            children: cF.map((FF => (0, uF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, uF.jsx)("tbody", {
          children: IF.map(((FF, cF) => (0, uF.jsx)(KF.Fragment, {
            children: iF(FF, cF)
          }, sF(FF))))
        })]
      })
    }
  },
  39732: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF
    });
    var KF = IF(2361),
      sF = IF(1710);

    function AF(FF) {
      (0, KF.c)("shotDamageToShow", FF), (0, sF.e)("yourAttackHit", FF), (0, sF.e)("localGunHitmarker", FF), (0, sF.e)("damagedByOtherPlayer", FF)
    }
  },
  39684: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => sF,
      f: () => AF
    });
    var KF = IF(83);

    function sF(FF) {
      return iF(FF, bF)
    }

    function AF(FF) {
      return iF(FF, oF)
    }

    function uF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function iF(FF, cF) {
      const [, IF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (0 === FF) return;
        const KF = window.setInterval((() => {
          const KF = cF(FF);
          IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
            endsAt: FF,
            value: KF
          }))
        }), 250);
        return () => {
          window.clearInterval(KF)
        }
      }), [FF, cF]), cF(FF)
    }

    function bF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function oF(FF) {
      return Math.max(0, Math.ceil(bF(FF)))
    }
  },
  39662: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF
    });
    var KF = IF(137),
      sF = IF(26),
      AF = IF(2361),
      uF = IF(1576),
      iF = IF(1775);

    function bF() {
      const FF = (0, iF.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: cF,
          review: IF
        } = (0, AF.h)("connectedGame");
      return () => {
        IF ? (0, iF.navigateToHomePage)() : (0, uF.$)((() => {
          (0, sF.j)("inGameReplay"), FF((0, KF.d)(cF))
        }), "video_start")
      }
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  39550: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => rF,
      e: () => AF,
      g: () => kF,
      k: () => iF,
      n: () => bF,
      r: () => QF,
      s: () => oF
    });
    var KF = IF(34),
      sF = IF(1582);
    const AF = "clientGameKillfeedChanged";
    let uF = null;

    function iF() {
      return (0, sF.f)() ? null : uF
    }

    function bF() {
      KF.k.YG(AF)
    }

    function oF(FF) {
      return uF = FF, bF(), () => {
        uF === FF && (uF = null, bF())
      }
    }
    const rF = "clientGameHeldItemLabelChanged";
    let GF = null;

    function kF() {
      return (0, sF.f)() ? null : GF
    }

    function QF(FF) {
      return GF = FF, KF.k.YG(rF), () => {
        GF === FF && (GF = null, KF.k.YG(rF))
      }
    }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  39930: (FF, cF, IF) => {
    function KF(FF) {
      return FF.includes("Leaf Bed")
    }

    function sF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !KF(FF)
    }

    function AF(FF) {
      return FF.includes(" Strongbed")
    }

    function uF(FF) {
      return KF(FF) || sF(FF) || AF(FF)
    }
    IF.d(cF, {
      b: () => uF,
      c: () => KF,
      e: () => AF,
      f: () => sF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);