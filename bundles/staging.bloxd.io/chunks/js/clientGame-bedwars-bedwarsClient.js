export const id = 10;
export const ids = [10];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  6936: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1693),
      bx = gx(1780),
      Fx = gx(4595),
      fx = gx(825),
      zx = gx(4559),
      kx = gx(5610),
      sx = gx(1526);

    function ax(xx) {
      let {
        game: px
      } = xx;
      const gx = (0, fx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Zx = (0, zx.e)(px, gx),
        ax = (0, Fx.g)(Zx),
        wx = void 0 !== ax.blurhash;
      return (0, sx.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ax.isLoading && !wx && (0, sx.jsx)(bx.e, {
          loaderType: "Secondary"
        }), !ax.failed && (null !== ax.src || wx) && (0, sx.jsx)("div", {
          className: Px()("SchematicImage", kx.j, {
            SchematicImageFadeIn: ax.fadeIn && !wx
          }),
          style: (0, kx.f)(ax),
          children: (0, sx.jsx)(kx.e, {
            image: ax
          })
        }), ax.failed && (0, sx.jsx)("div", {
          className: "SchematicImageError",
          children: (0, sx.jsx)(Ux.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  6938: (xx, px, gx) => {
    gx.d(px, {
      c: () => Fx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1526);

    function Fx(xx) {
      let {
        columns: px,
        rows: gx,
        getRowKey: Px,
        renderRow: Fx,
        className: fx
      } = xx;
      return (0, bx.jsxs)("table", {
        className: Ux()("Table", fx),
        children: [(0, bx.jsx)("thead", {
          children: (0, bx.jsx)("tr", {
            children: px.map((xx => (0, bx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, bx.jsx)("tbody", {
          children: gx.map(((xx, px) => (0, bx.jsx)(Zx.Fragment, {
            children: Fx(xx, px)
          }, Px(xx))))
        })]
      })
    }
  },
  40257: (xx, px, gx) => {
    gx.d(px, {
      b: () => bx
    });
    var Zx = gx(11072),
      Px = gx(2473),
      Ux = gx(1764);

    function bx(xx) {
      (0, Px.e)("shotDamageToShow", xx);
      const px = (0, Zx.h)(xx);
      (0, Ux.g)("yourAttackHit", px), (0, Ux.g)("localGunHitmarker", xx), (0, Ux.g)("damagedByOtherPlayer", px)
    }
  },
  40219: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      d: () => Px,
      e: () => Ux
    });
    var Zx = gx(74);

    function Px(xx) {
      return Fx(xx, fx)
    }

    function Ux(xx) {
      return Fx(xx, zx)
    }

    function bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Fx(xx, px) {
      const [, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (0 === xx) return;
        const Zx = window.setInterval((() => {
          const Zx = px(xx);
          gx((px => (null === px || void 0 === px ? void 0 : px.endsAt) === xx && px.value === Zx ? px : {
            endsAt: xx,
            value: Zx
          }))
        }), 250);
        return () => {
          window.clearInterval(Zx)
        }
      }), [xx, px]), px(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function zx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  40201: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx
    });
    var Zx = gx(133),
      Px = gx(24),
      Ux = gx(2473),
      bx = gx(1620),
      Fx = gx(1844);

    function fx() {
      const xx = (0, Fx.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: px,
          review: gx
        } = (0, Ux.g)("connectedGame");
      return () => {
        gx ? (0, Fx.navigateToHomePage)() : (0, bx.T)((() => {
          (0, Px.l)("inGameReplay"), xx((0, Zx.b)(px))
        }), "video_start")
      }
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  4e4: (xx, px, gx) => {
    gx.d(px, {
      e: () => kx,
      h: () => Ux,
      j: () => ax,
      k: () => Fx,
      m: () => fx,
      n: () => wx,
      o: () => zx
    });
    var Zx = gx(32),
      Px = gx(1626);
    const Ux = "clientGameKillfeedChanged";
    let bx = null;

    function Fx() {
      return (0, Px.d)() ? null : bx
    }

    function fx() {
      Zx.m.Ak(Ux)
    }

    function zx(xx) {
      return bx = xx, fx(), () => {
        bx === xx && (bx = null, fx())
      }
    }
    const kx = "clientGameHeldItemLabelChanged";
    let sx = null;

    function ax() {
      return (0, Px.d)() ? null : sx
    }

    function wx(xx) {
      return sx = xx, Zx.m.Ak(kx), () => {
        sx === xx && (sx = null, Zx.m.Ak(kx))
      }
    }
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  40496: (xx, px, gx) => {
    function Zx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Px(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Zx(xx)
    }

    function Ux(xx) {
      return xx.includes(" Strongbed")
    }

    function bx(xx) {
      return Zx(xx) || Px(xx) || Ux(xx)
    }
    gx.d(px, {
      c: () => bx,
      g: () => Zx,
      j: () => Ux,
      m: () => Px
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);