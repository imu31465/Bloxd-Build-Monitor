export const id = 10;
export const ids = [10];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
  6941: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ie
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1676),
      Re = je(1782),
      ne = je(4625),
      Ye = je(799),
      re = je(4581),
      oe = je(5683),
      Ke = je(1515);

    function ie(ee) {
      let {
        game: Qe
      } = ee;
      const je = (0, Ye.is99NightsCrazyGamesBundle)() ? "large" : "small",
        le = (0, re.g)(Qe, je),
        ie = (0, ne.c)(le),
        Ae = void 0 !== ie.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ie.isLoading && !Ae && (0, Ke.jsx)(Re.d, {
          loaderType: "Secondary"
        }), !ie.failed && (null !== ie.src || Ae) && (0, Ke.jsx)("div", {
          className: Me()("SchematicImage", oe.h, {
            SchematicImageFadeIn: ie.fadeIn && !Ae
          }),
          style: (0, oe.e)(ie),
          children: (0, Ke.jsx)(oe.d, {
            image: ie
          })
        }), ie.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(ae.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6950: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(1515);

    function ne(ee) {
      let {
        columns: Qe,
        rows: je,
        getRowKey: Me,
        renderRow: ne,
        className: Ye
      } = ee;
      return (0, Re.jsxs)("table", {
        className: ae()("Table", Ye),
        children: [(0, Re.jsx)("thead", {
          children: (0, Re.jsx)("tr", {
            children: Qe.map((ee => (0, Re.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Re.jsx)("tbody", {
          children: je.map(((ee, Qe) => (0, Re.jsx)(le.Fragment, {
            children: ne(ee, Qe)
          }, Me(ee))))
        })]
      })
    }
  },
  40516: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(11042),
      Me = je(2434),
      ae = je(1765);

    function Re(ee) {
      (0, Me.d)("shotDamageToShow", ee);
      const Qe = (0, le.j)(ee);
      (0, ae.e)("yourAttackHit", Qe), (0, ae.e)("localGunHitmarker", ee), (0, ae.e)("damagedByOtherPlayer", Qe)
    }
  },
  40467: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => Me,
      h: () => ae
    });
    var le = je(69);

    function Me(ee) {
      return ne(ee, Ye)
    }

    function ae(ee) {
      return ne(ee, re)
    }

    function Re(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function ne(ee, Qe) {
      const [, je] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (0 === ee) return;
        const le = window.setInterval((() => {
          const le = Qe(ee);
          je((Qe => (null === Qe || void 0 === Qe ? void 0 : Qe.endsAt) === ee && Qe.value === le ? Qe : {
            endsAt: ee,
            value: le
          }))
        }), 250);
        return () => {
          window.clearInterval(le)
        }
      }), [ee, Qe]), Qe(ee)
    }

    function Ye(ee) {
      return (ee - performance.now()) / 1e3
    }

    function re(ee) {
      return Math.max(0, Math.ceil(Ye(ee)))
    }
  },
  40445: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye
    });
    var le = je(136),
      Me = je(20),
      ae = je(2434),
      Re = je(1616),
      ne = je(1850);

    function Ye() {
      const ee = (0, ne.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Qe,
          review: je
        } = (0, ae.m)("connectedGame");
      return () => {
        je ? (0, ne.navigateToHomePage)() : (0, Re.W)((() => {
          (0, Me.k)("inGameReplay"), ee((0, le.b)(Qe))
        }), "video_start")
      }
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  40248: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => oe,
      f: () => ae,
      h: () => ie,
      j: () => ne,
      m: () => Ye,
      o: () => Ae,
      s: () => re
    });
    var le = je(28),
      Me = je(1624);
    const ae = "clientGameKillfeedChanged";
    let Re = null;

    function ne() {
      return (0, Me.h)() ? null : Re
    }

    function Ye() {
      le.i.iK(ae)
    }

    function re(ee) {
      return Re = ee, Ye(), () => {
        Re === ee && (Re = null, Ye())
      }
    }
    const oe = "clientGameHeldItemLabelChanged";
    let Ke = null;

    function ie() {
      return (0, Me.h)() ? null : Ke
    }

    function Ae(ee) {
      return Ke = ee, le.i.iK(oe), () => {
        Ke === ee && (Ke = null, le.i.iK(oe))
      }
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  40737: (ee, Qe, je) => {
    function le(ee) {
      return ee.includes("Leaf Bed")
    }

    function Me(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !le(ee)
    }

    function ae(ee) {
      return ee.includes(" Strongbed")
    }

    function Re(ee) {
      return le(ee) || Me(ee) || ae(ee)
    }
    je.d(Qe, {
      d: () => Re,
      h: () => le,
      k: () => ae,
      o: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);