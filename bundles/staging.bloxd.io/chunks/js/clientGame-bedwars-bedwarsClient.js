export const id = 10;
export const ids = [10];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  6921: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => wb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1729),
      Sb = Qb(1821),
      rb = Qb(4551),
      fb = Qb(810),
      mb = Qb(4515),
      Ab = Qb(5607),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        game: Lb
      } = bb;
      const Qb = (0, fb.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Yb = (0, mb.g)(Lb, Qb),
        wb = (0, rb.c)(Yb),
        Xb = void 0 !== wb.blurhash;
      return (0, Fb.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
          loaderType: "Secondary"
        }), !wb.failed && (null !== wb.src || Xb) && (0, Fb.jsx)("div", {
          className: Vb()("SchematicImage", Ab.e, {
            SchematicImageFadeIn: wb.fadeIn && !Xb
          }),
          style: (0, Ab.d)(wb),
          children: (0, Fb.jsx)(Ab.b, {
            image: wb
          })
        }), wb.failed && (0, Fb.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Fb.jsx)(Hb.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6928: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => rb
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        columns: Lb,
        rows: Qb,
        getRowKey: Vb,
        renderRow: rb,
        className: fb
      } = bb;
      return (0, Sb.jsxs)("table", {
        className: Hb()("Table", fb),
        children: [(0, Sb.jsx)("thead", {
          children: (0, Sb.jsx)("tr", {
            children: Lb.map((bb => (0, Sb.jsx)("th", {
              children: bb.header
            }, bb.key)))
          })
        }), (0, Sb.jsx)("tbody", {
          children: Qb.map(((bb, Lb) => (0, Sb.jsx)(Yb.Fragment, {
            children: rb(bb, Lb)
          }, Vb(bb))))
        })]
      })
    }
  },
  40241: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb
    });
    var Yb = Qb(10920),
      Vb = Qb(2476),
      Hb = Qb(1804);

    function Sb(bb) {
      (0, Vb.c)("shotDamageToShow", bb);
      const Lb = (0, Yb.h)(bb);
      (0, Hb.d)("yourAttackHit", Lb), (0, Hb.d)("localGunHitmarker", bb), (0, Hb.d)("damagedByOtherPlayer", Lb)
    }
  },
  40198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      return rb(bb, fb)
    }

    function Hb(bb) {
      return rb(bb, mb)
    }

    function Sb(bb) {
      return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
    }

    function rb(bb, Lb) {
      const [, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (0 === bb) return;
        const Yb = window.setInterval((() => {
          const Yb = Lb(bb);
          Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
            endsAt: bb,
            value: Yb
          }))
        }), 250);
        return () => {
          window.clearInterval(Yb)
        }
      }), [bb, Lb]), Lb(bb)
    }

    function fb(bb) {
      return (bb - performance.now()) / 1e3
    }

    function mb(bb) {
      return Math.max(0, Math.ceil(fb(bb)))
    }
  },
  40174: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb
    });
    var Yb = Qb(125),
      Vb = Qb(23),
      Hb = Qb(2476),
      Sb = Qb(1664),
      rb = Qb(1889);

    function fb() {
      const bb = (0, rb.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: Lb,
          review: Qb
        } = (0, Hb.g)("connectedGame");
      return () => {
        Qb ? (0, rb.navigateToHomePage)() : (0, Sb.db)((() => {
          (0, Vb.i)("inGameReplay"), bb((0, Yb.b)(Lb))
        }), "video_start")
      }
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  39984: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => Hb,
      h: () => wb,
      i: () => rb,
      k: () => fb,
      o: () => Xb,
      p: () => mb
    });
    var Yb = Qb(30),
      Vb = Qb(1676);
    const Hb = "clientGameKillfeedChanged";
    let Sb = null;

    function rb() {
      return (0, Vb.f)() ? null : Sb
    }

    function fb() {
      Yb.i.YF(Hb)
    }

    function mb(bb) {
      return Sb = bb, fb(), () => {
        Sb === bb && (Sb = null, fb())
      }
    }
    const Ab = "clientGameHeldItemLabelChanged";
    let Fb = null;

    function wb() {
      return (0, Vb.f)() ? null : Fb
    }

    function Xb(bb) {
      return Fb = bb, Yb.i.YF(Ab), () => {
        Fb === bb && (Fb = null, Yb.i.YF(Ab))
      }
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  40465: (bb, Lb, Qb) => {
    function Yb(bb) {
      return bb.includes("Leaf Bed")
    }

    function Vb(bb) {
      return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
    }

    function Hb(bb) {
      return bb.includes(" Strongbed")
    }

    function Sb(bb) {
      return Yb(bb) || Vb(bb) || Hb(bb)
    }
    Qb.d(Lb, {
      c: () => Sb,
      e: () => Yb,
      i: () => Hb,
      l: () => Vb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);