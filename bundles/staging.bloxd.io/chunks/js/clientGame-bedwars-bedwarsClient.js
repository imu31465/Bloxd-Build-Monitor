export const id = 10;
export const ids = [10];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  6957: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => jP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1706),
      SP = RP(1797),
      GP = RP(4639),
      lP = RP(832),
      wP = RP(4610),
      IP = RP(5716),
      gP = RP(1536);

    function jP(PP) {
      let {
        game: JP
      } = PP;
      const RP = (0, lP.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AP = (0, wP.d)(JP, RP),
        jP = (0, GP.f)(AP),
        vP = void 0 !== jP.blurhash;
      return (0, gP.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [jP.isLoading && !vP && (0, gP.jsx)(SP.b, {
          loaderType: "Secondary"
        }), !jP.failed && (null !== jP.src || vP) && (0, gP.jsx)("div", {
          className: fP()("SchematicImage", IP.j, {
            SchematicImageFadeIn: jP.fadeIn && !vP
          }),
          style: (0, IP.f)(jP),
          children: (0, gP.jsx)(IP.e, {
            image: jP
          })
        }), jP.failed && (0, gP.jsx)("div", {
          className: "SchematicImageError",
          children: (0, gP.jsx)(sP.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6963: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(1536);

    function GP(PP) {
      let {
        columns: JP,
        rows: RP,
        getRowKey: fP,
        renderRow: GP,
        className: lP
      } = PP;
      return (0, SP.jsxs)("table", {
        className: sP()("Table", lP),
        children: [(0, SP.jsx)("thead", {
          children: (0, SP.jsx)("tr", {
            children: JP.map((PP => (0, SP.jsx)("th", {
              children: PP.header
            }, PP.key)))
          })
        }), (0, SP.jsx)("tbody", {
          children: RP.map(((PP, JP) => (0, SP.jsx)(AP.Fragment, {
            children: GP(PP, JP)
          }, fP(PP))))
        })]
      })
    }
  },
  40559: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP
    });
    var AP = RP(11063),
      fP = RP(2460),
      sP = RP(1781);

    function SP(PP) {
      (0, fP.e)("shotDamageToShow", PP);
      const JP = (0, AP.i)(PP);
      (0, sP.h)("yourAttackHit", JP), (0, sP.h)("localGunHitmarker", PP), (0, sP.h)("damagedByOtherPlayer", JP)
    }
  },
  40511: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => fP,
      g: () => sP
    });
    var AP = RP(71);

    function fP(PP) {
      return GP(PP, lP)
    }

    function sP(PP) {
      return GP(PP, wP)
    }

    function SP(PP) {
      return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
    }

    function GP(PP, JP) {
      const [, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (0 === PP) return;
        const AP = window.setInterval((() => {
          const AP = JP(PP);
          RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
            endsAt: PP,
            value: AP
          }))
        }), 250);
        return () => {
          window.clearInterval(AP)
        }
      }), [PP, JP]), JP(PP)
    }

    function lP(PP) {
      return (PP - performance.now()) / 1e3
    }

    function wP(PP) {
      return Math.max(0, Math.ceil(lP(PP)))
    }
  },
  40480: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(134),
      fP = RP(16),
      sP = RP(2460),
      SP = RP(1630),
      GP = RP(1857);

    function lP() {
      const PP = (0, GP.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: JP,
          review: RP
        } = (0, sP.l)("connectedGame");
      return () => {
        RP ? (0, GP.navigateToHomePage)() : (0, SP.S)((() => {
          (0, fP.m)("inGameReplay"), PP((0, AP.d)(JP))
        }), "video_start")
      }
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  40250: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => IP,
      e: () => sP,
      f: () => jP,
      i: () => GP,
      l: () => lP,
      n: () => vP,
      q: () => wP
    });
    var AP = RP(23),
      fP = RP(1637);
    const sP = "clientGameKillfeedChanged";
    let SP = null;

    function GP() {
      return (0, fP.d)() ? null : SP
    }

    function lP() {
      AP.m.lg(sP)
    }

    function wP(PP) {
      return SP = PP, lP(), () => {
        SP === PP && (SP = null, lP())
      }
    }
    const IP = "clientGameHeldItemLabelChanged";
    let gP = null;

    function jP() {
      return (0, fP.d)() ? null : gP
    }

    function vP(PP) {
      return gP = PP, AP.m.lg(IP), () => {
        gP === PP && (gP = null, AP.m.lg(IP))
      }
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  40815: (PP, JP, RP) => {
    function AP(PP) {
      return PP.includes("Leaf Bed")
    }

    function fP(PP) {
      return / Bed(?: Head)?(?:\||$)/.test(PP) && !AP(PP)
    }

    function sP(PP) {
      return PP.includes(" Strongbed")
    }

    function SP(PP) {
      return AP(PP) || fP(PP) || sP(PP)
    }
    RP.d(JP, {
      d: () => SP,
      g: () => AP,
      h: () => sP,
      j: () => fP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);