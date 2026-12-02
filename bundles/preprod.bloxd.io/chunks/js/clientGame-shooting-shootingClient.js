export const id = 30;
export const ids = [30];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  6345: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV
    });
    var tV = PV(1250),
      pV = PV.n(tV),
      fV = PV(1596),
      IV = PV(1593),
      SV = PV(5337),
      gV = PV(146),
      jV = PV(4300),
      ZV = PV(5357),
      cV = PV(1452);

    function bV(VV) {
      let {
        game: XV
      } = VV;
      const PV = (0, gV.is99NightsCrazyGamesBundle)() ? "large" : "small",
        tV = (0, jV.f)(XV, PV),
        bV = (0, SV.d)(tV),
        kV = void 0 !== bV.blurhash;
      return (0, cV.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [bV.isLoading && !kV && (0, cV.jsx)(IV.d, {
          loaderType: "Secondary"
        }), !bV.failed && (null !== bV.src || kV) && (0, cV.jsx)("div", {
          className: pV()("SchematicImage", ZV.j, {
            SchematicImageFadeIn: bV.fadeIn && !kV
          }),
          style: (0, ZV.f)(bV),
          children: (0, cV.jsx)(ZV.e, {
            image: bV
          })
        }), bV.failed && (0, cV.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cV.jsx)(fV.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  6351: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV
    });
    var tV = PV(70),
      pV = PV(1250),
      fV = PV.n(pV),
      IV = PV(1452);

    function SV(VV) {
      let {
        columns: XV,
        rows: PV,
        getRowKey: pV,
        renderRow: SV,
        className: gV
      } = VV;
      return (0, IV.jsxs)("table", {
        className: fV()("Table", gV),
        children: [(0, IV.jsx)("thead", {
          children: (0, IV.jsx)("tr", {
            children: XV.map((VV => (0, IV.jsx)("th", {
              children: VV.header
            }, VV.key)))
          })
        }), (0, IV.jsx)("tbody", {
          children: PV.map(((VV, XV) => (0, IV.jsx)(tV.Fragment, {
            children: SV(VV, XV)
          }, pV(VV))))
        })]
      })
    }
  },
  36623: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => jV,
      k: () => ZV,
      n: () => LV
    });
    var tV = PV(70),
      pV = PV(4906),
      fV = PV(3860),
      IV = PV(32);
    const SV = 8,
      gV = "InGameHeaderContainer",
      jV = "TopRightElements";

    function ZV(VV) {
      const [XV] = (0, pV.b)(), [PV, fV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = document.querySelector(`.${gV}`),
          PV = document.querySelector(`.${jV}`),
          tV = () => {
            const tV = VV.getBoundingClientRect(),
              pV = XV ? XV.getBoundingClientRect().right : 0,
              IV = PV ? PV.getBoundingClientRect().left : window.innerWidth,
              gV = tV.left < pV + SV,
              jV = tV.right > IV - SV;
            fV(gV || jV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        return pV.observe(VV), XV && pV.observe(XV), PV && pV.observe(PV), () => {
          pV.disconnect()
        }
      }), [VV, XV]), PV
    }
    const cV = `.InGameUi .${gV}`,
      bV = [cV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kV = 1e3;

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [pV, gV] = (0, tV.useState)(null);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const tV = new ResizeObserver((() => {
          jV()
        }));
        tV.observe(VV), XV && XV !== VV && tV.observe(XV);
        let pV = [];

        function jV() {
          var fV, IV, jV;
          const ZV = VV.getBoundingClientRect(),
            kV = function() {
              const VV = bV.map((VV => document.querySelector(VV))).filter((VV => null !== VV));
              for (const XV of VV) pV.includes(XV) || tV.observe(XV);
              for (const XV of pV) VV.includes(XV) || tV.unobserve(XV);
              return pV = VV, VV
            }(),
            LV = kV.filter((VV => {
              const XV = VV.getBoundingClientRect();
              return XV.width > 0 && XV.height > 0 && ZV.left < XV.right + SV && ZV.right > XV.left - SV
            }));
          if (0 === LV.length && !PV) return void gV(null);
          const TV = kV.find((VV => VV.matches(cV))),
            wV = Math.max(null !== (fV = null === TV || void 0 === TV ? void 0 : TV.getBoundingClientRect().bottom) && void 0 !== fV ? fV : 0, ...LV.map((VV => VV.getBoundingClientRect().bottom))),
            nV = null !== (IV = null === XV || void 0 === XV || null === (jV = XV.offsetParent) || void 0 === jV ? void 0 : jV.getBoundingClientRect().top) && void 0 !== IV ? IV : 0;
          gV(Math.ceil(wV + SV / 2) - Math.round(nV))
        }
        const ZV = setInterval(jV, kV);
        jV(), window.addEventListener("resize", jV);
        const LV = (0, IV.n)(fV.g, jV);
        return () => {
          tV.disconnect(), clearInterval(ZV), window.removeEventListener("resize", jV), LV()
        }
      }), [VV, XV, PV]), pV
    }
  },
  39555: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      e: () => pV,
      g: () => fV
    });
    var tV = PV(70);

    function pV(VV) {
      return SV(VV, gV)
    }

    function fV(VV) {
      return SV(VV, jV)
    }

    function IV(VV) {
      return `${Math.floor(VV/60)}:${String(VV%60).padStart(2,"0")}`
    }

    function SV(VV, XV) {
      const [, PV] = (0, tV.useState)(null);
      return (0, tV.useEffect)((() => {
        if (0 === VV) return;
        const tV = window.setInterval((() => {
          const tV = XV(VV);
          PV((XV => (null === XV || void 0 === XV ? void 0 : XV.endsAt) === VV && XV.value === tV ? XV : {
            endsAt: VV,
            value: tV
          }))
        }), 250);
        return () => {
          window.clearInterval(tV)
        }
      }), [VV, XV]), XV(VV)
    }

    function gV(VV) {
      return (VV - performance.now()) / 1e3
    }

    function jV(VV) {
      return Math.max(0, Math.ceil(gV(VV)))
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  39435: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => ZV,
      g: () => fV,
      k: () => bV,
      l: () => SV,
      m: () => gV,
      q: () => kV,
      u: () => jV
    });
    var tV = PV(32),
      pV = PV(1559);
    const fV = "clientGameKillfeedChanged";
    let IV = null;

    function SV() {
      return (0, pV.f)() ? null : IV
    }

    function gV() {
      tV.j.mZ(fV)
    }

    function jV(VV) {
      return IV = VV, gV(), () => {
        IV === VV && (IV = null, gV())
      }
    }
    const ZV = "clientGameHeldItemLabelChanged";
    let cV = null;

    function bV() {
      return (0, pV.f)() ? null : cV
    }

    function kV(VV) {
      return cV = VV, tV.j.mZ(ZV), () => {
        cV === VV && (cV = null, tV.j.mZ(ZV))
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);