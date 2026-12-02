export const id = 31;
export const ids = [31];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  6381: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => hU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1721),
      VU = yU(1812),
      kU = yU(5414),
      MU = yU(142),
      ZU = yU(4347),
      nU = yU(5430),
      TU = yU(1548);

    function hU(UU) {
      let {
        game: oU
      } = UU;
      const yU = (0, MU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        qU = (0, ZU.e)(oU, yU),
        hU = (0, kU.f)(qU),
        PU = void 0 !== hU.blurhash;
      return (0, TU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hU.isLoading && !PU && (0, TU.jsx)(VU.b, {
          loaderType: "Secondary"
        }), !hU.failed && (null !== hU.src || PU) && (0, TU.jsx)("div", {
          className: RU()("SchematicImage", nU.i, {
            SchematicImageFadeIn: hU.fadeIn && !PU
          }),
          style: (0, nU.h)(hU),
          children: (0, TU.jsx)(nU.e, {
            image: hU
          })
        }), hU.failed && (0, TU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, TU.jsx)(DU.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  6385: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1548);

    function kU(UU) {
      let {
        columns: oU,
        rows: yU,
        getRowKey: RU,
        renderRow: kU,
        className: MU
      } = UU;
      return (0, VU.jsxs)("table", {
        className: DU()("Table", MU),
        children: [(0, VU.jsx)("thead", {
          children: (0, VU.jsx)("tr", {
            children: oU.map((UU => (0, VU.jsx)("th", {
              children: UU.header
            }, UU.key)))
          })
        }), (0, VU.jsx)("tbody", {
          children: yU.map(((UU, oU) => (0, VU.jsx)(qU.Fragment, {
            children: kU(UU, oU)
          }, RU(UU))))
        })]
      })
    }
  },
  36608: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      e: () => MU,
      h: () => ZU,
      l: () => nU,
      n: () => pU
    });
    var qU = yU(68),
      RU = yU(4929),
      DU = yU(3884),
      VU = yU(28);
    const kU = 8,
      MU = "InGameHeaderContainer",
      ZU = "TopRightElements";

    function nU(UU) {
      const [oU] = (0, RU.c)(), [yU, DU] = (0, qU.useState)(!1);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const oU = document.querySelector(`.${MU}`),
          yU = document.querySelector(`.${ZU}`),
          qU = () => {
            const qU = UU.getBoundingClientRect(),
              RU = oU ? oU.getBoundingClientRect().right : 0,
              VU = yU ? yU.getBoundingClientRect().left : window.innerWidth,
              MU = qU.left < RU + kU,
              ZU = qU.right > VU - kU;
            DU(MU || ZU)
          };
        qU();
        const RU = new ResizeObserver(qU);
        return RU.observe(UU), oU && RU.observe(oU), yU && RU.observe(yU), () => {
          RU.disconnect()
        }
      }), [UU, oU]), yU
    }
    const TU = `.InGameUi .${MU}`,
      hU = [TU, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PU = 1e3;

    function pU(UU) {
      let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU,
        yU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [RU, MU] = (0, qU.useState)(null);
      return (0, qU.useLayoutEffect)((() => {
        if (!UU) return;
        const qU = new ResizeObserver((() => {
          ZU()
        }));
        qU.observe(UU), oU && oU !== UU && qU.observe(oU);
        let RU = [];

        function ZU() {
          var DU, VU, ZU;
          const nU = UU.getBoundingClientRect(),
            PU = function() {
              const UU = hU.map((UU => document.querySelector(UU))).filter((UU => null !== UU));
              for (const oU of UU) RU.includes(oU) || qU.observe(oU);
              for (const oU of RU) UU.includes(oU) || qU.unobserve(oU);
              return RU = UU, UU
            }(),
            pU = PU.filter((UU => {
              const oU = UU.getBoundingClientRect();
              return oU.width > 0 && oU.height > 0 && nU.left < oU.right + kU && nU.right > oU.left - kU
            }));
          if (0 === pU.length && !yU) return void MU(null);
          const mU = PU.find((UU => UU.matches(TU))),
            CU = Math.max(null !== (DU = null === mU || void 0 === mU ? void 0 : mU.getBoundingClientRect().bottom) && void 0 !== DU ? DU : 0, ...pU.map((UU => UU.getBoundingClientRect().bottom))),
            wU = null !== (VU = null === oU || void 0 === oU || null === (ZU = oU.offsetParent) || void 0 === ZU ? void 0 : ZU.getBoundingClientRect().top) && void 0 !== VU ? VU : 0;
          MU(Math.ceil(CU + kU / 2) - Math.round(wU))
        }
        const nU = setInterval(ZU, PU);
        ZU(), window.addEventListener("resize", ZU);
        const pU = (0, VU.o)(DU.h, ZU);
        return () => {
          qU.disconnect(), clearInterval(nU), window.removeEventListener("resize", ZU), pU()
        }
      }), [UU, oU, yU]), RU
    }
  },
  39579: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => VU,
      i: () => RU,
      m: () => DU
    });
    var qU = yU(68);

    function RU(UU) {
      return kU(UU, MU)
    }

    function DU(UU) {
      return kU(UU, ZU)
    }

    function VU(UU) {
      return `${Math.floor(UU/60)}:${String(UU%60).padStart(2,"0")}`
    }

    function kU(UU, oU) {
      const [, yU] = (0, qU.useState)(null);
      return (0, qU.useEffect)((() => {
        if (0 === UU) return;
        const qU = window.setInterval((() => {
          const qU = oU(UU);
          yU((oU => (null === oU || void 0 === oU ? void 0 : oU.endsAt) === UU && oU.value === qU ? oU : {
            endsAt: UU,
            value: qU
          }))
        }), 250);
        return () => {
          window.clearInterval(qU)
        }
      }), [UU, oU]), oU(UU)
    }

    function MU(UU) {
      return (UU - performance.now()) / 1e3
    }

    function ZU(UU) {
      return Math.max(0, Math.ceil(MU(UU)))
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  39455: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => nU,
      e: () => DU,
      i: () => hU,
      j: () => kU,
      n: () => MU,
      o: () => PU,
      s: () => ZU
    });
    var qU = yU(28),
      RU = yU(1667);
    const DU = "clientGameKillfeedChanged";
    let VU = null;

    function kU() {
      return (0, RU.f)() ? null : VU
    }

    function MU() {
      qU.m.MT(DU)
    }

    function ZU(UU) {
      return VU = UU, MU(), () => {
        VU === UU && (VU = null, MU())
      }
    }
    const nU = "clientGameHeldItemLabelChanged";
    let TU = null;

    function hU() {
      return (0, RU.f)() ? null : TU
    }

    function PU(UU) {
      return TU = UU, qU.m.MT(nU), () => {
        TU === UU && (TU = null, qU.m.MT(nU))
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);