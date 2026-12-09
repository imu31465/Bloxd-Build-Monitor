export const id = 10;
export const ids = [10];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  7235: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Tt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1679),
      bt = ht(1771),
      Ut = ht(4685),
      Gt = ht(781),
      et = ht(4649),
      kt = ht(5950),
      mt = ht(1504);

    function Tt(tt) {
      let {
        game: pt
      } = tt;
      const ht = (0, Gt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Lt = (0, et.h)(pt, ht),
        Tt = (0, Ut.d)(Lt),
        Ot = void 0 !== Tt.blurhash;
      return (0, mt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Tt.isLoading && !Ot && (0, mt.jsx)(bt.b, {
          loaderType: "Secondary"
        }), !Tt.failed && (null !== Tt.src || Ot) && (0, mt.jsx)("div", {
          className: Rt()("SchematicImage", kt.l, {
            SchematicImageFadeIn: Tt.fadeIn && !Ot
          }),
          style: (0, kt.h)(Tt),
          children: (0, mt.jsx)(kt.e, {
            image: Tt
          })
        }), Tt.failed && (0, mt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, mt.jsx)(At.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  7243: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(1504);

    function Ut(tt) {
      let {
        columns: pt,
        rows: ht,
        getRowKey: Rt,
        renderRow: Ut,
        className: Gt
      } = tt;
      return (0, bt.jsxs)("table", {
        className: At()("Table", Gt),
        children: [(0, bt.jsx)("thead", {
          children: (0, bt.jsx)("tr", {
            children: pt.map((tt => (0, bt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, bt.jsx)("tbody", {
          children: ht.map(((tt, pt) => (0, bt.jsx)(Lt.Fragment, {
            children: Ut(tt, pt)
          }, Rt(tt))))
        })]
      })
    }
  },
  40850: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt
    });
    var Lt = ht(11334),
      Rt = ht(2444),
      At = ht(1760);

    function bt(tt) {
      (0, Rt.b)("shotDamageToShow", tt);
      const pt = (0, Lt.j)(tt);
      (0, At.e)("yourAttackHit", pt), (0, At.e)("localGunHitmarker", tt), (0, At.e)("damagedByOtherPlayer", pt)
    }
  },
  40803: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => Rt,
      l: () => At
    });
    var Lt = ht(64);

    function Rt(tt) {
      return Ut(tt, Gt)
    }

    function At(tt) {
      return Ut(tt, et)
    }

    function bt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Ut(tt, pt) {
      const [, ht] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (0 === tt) return;
        const Lt = window.setInterval((() => {
          const Lt = pt(tt);
          ht((pt => (null === pt || void 0 === pt ? void 0 : pt.endsAt) === tt && pt.value === Lt ? pt : {
            endsAt: tt,
            value: Lt
          }))
        }), 250);
        return () => {
          window.clearInterval(Lt)
        }
      }), [tt, pt]), pt(tt)
    }

    function Gt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function et(tt) {
      return Math.max(0, Math.ceil(Gt(tt)))
    }
  },
  40782: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(118),
      Rt = ht(22),
      At = ht(2444),
      bt = ht(1605),
      Ut = ht(1847);

    function Gt() {
      const tt = (0, Ut.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: pt,
          review: ht
        } = (0, At.i)("connectedGame");
      return () => {
        ht ? (0, Ut.navigateToHomePage)() : (0, bt.U)((() => {
          (0, Rt.k)("inGameReplay"), tt((0, Lt.e)(pt))
        }), "video_start")
      }
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  40585: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => kt,
      f: () => At,
      i: () => Tt,
      j: () => Ut,
      k: () => Gt,
      o: () => Ot,
      r: () => et
    });
    var Lt = ht(26),
      Rt = ht(1613);
    const At = "clientGameKillfeedChanged";
    let bt = null;

    function Ut() {
      return (0, Rt.e)() ? null : bt
    }

    function Gt() {
      Lt.m.bm(At)
    }

    function et(tt) {
      return bt = tt, Gt(), () => {
        bt === tt && (bt = null, Gt())
      }
    }
    const kt = "clientGameHeldItemLabelChanged";
    let mt = null;

    function Tt() {
      return (0, Rt.e)() ? null : mt
    }

    function Ot(tt) {
      return mt = tt, Lt.m.bm(kt), () => {
        mt === tt && (mt = null, Lt.m.bm(kt))
      }
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  41070: (tt, pt, ht) => {
    function Lt(tt) {
      return tt.includes("Leaf Bed")
    }

    function Rt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !Lt(tt)
    }

    function At(tt) {
      return tt.includes(" Strongbed")
    }

    function bt(tt) {
      return Lt(tt) || Rt(tt) || At(tt)
    }
    ht.d(pt, {
      d: () => bt,
      h: () => Lt,
      i: () => At,
      j: () => Rt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);