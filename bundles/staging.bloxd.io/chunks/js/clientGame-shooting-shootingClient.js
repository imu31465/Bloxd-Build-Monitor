export const id = 29;
export const ids = [29];
export const modules = {
  39046: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      d: () => Ax,
      f: () => ix,
      h: () => ox
    });
    var rx = Ox(35970),
      Kx = Ox(3663),
      hx = Ox(3667),
      cx = Ox(10186),
      Jx = Ox(1770),
      tx = Ox(64),
      Sx = Ox(83),
      Dx = Ox(1484);

    function ox() {
      var xx;
      return (0, Jx.i)(Kx.c, (0, Kx.x)()), (0, Dx.jsx)(Dx.Fragment, {
        children: null === (xx = (0, Kx.x)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function ix(xx) {
      var Hx;
      let {
        show: Ox
      } = xx;
      (0, Jx.i)(Kx.c, (0, Kx.x)());
      const Sx = null === (Hx = (0, Kx.x)()) || void 0 === Hx ? void 0 : Hx.menu;
      return (0, tx.useEffect)((() => {
        var xx;
        Ox || (null === Sx || void 0 === Sx || null === (xx = Sx.onClose) || void 0 === xx || xx.call(Sx), (0, hx.t)())
      }), [Ox, Sx]), (0, tx.useEffect)((() => Ox ? (0, cx.f)(hx.y, hx.h) : void 0), [Ox]), (0, Dx.jsx)(rx.d, {
        showing: Ox,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sx || void 0 === Sx ? void 0 : Sx.content
      })
    }
    const Xx = new Map,
      Ix = new Set;

    function jx(xx, Hx) {
      Hx ? Xx.set(xx, Hx) : Xx.delete(xx);
      for (const Ox of Ix) Ox()
    }

    function Nx(xx) {
      let {
        placement: Hx = "bottom"
      } = xx;
      const Ox = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        const xx = Ox.current;
        return jx(Hx, xx), () => {
          Xx.get(Hx) === xx && jx(Hx, null)
        }
      }), [Hx]), (0, Dx.jsx)("div", {
        ref: Ox,
        id: `clientGameHud-${Hx}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ax(xx) {
      let {
        children: Hx,
        placement: Ox = "bottom"
      } = xx;
      const [rx, Kx] = (0, tx.useState)((() => {
        var xx;
        return null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null
      }));
      return (0, tx.useEffect)((() => {
        const xx = () => {
          var xx;
          Kx(null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null)
        };
        return Ix.add(xx), xx(), () => {
          Ix.delete(xx)
        }
      }), [Ox]), rx ? (0, Sx.createPortal)(Hx, rx) : null
    }
  },
  6084: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => ix
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(1641),
      cx = Ox(1636),
      Jx = Ox(5085),
      tx = Ox(142),
      Sx = Ox(5132),
      Dx = Ox(5116),
      ox = Ox(1484);

    function ix(xx) {
      let {
        game: Hx
      } = xx;
      const Ox = (0, tx.is99NightsCrazyGamesBundle)() ? "large" : "small",
        rx = (0, Sx.f)(Hx, Ox),
        ix = (0, Jx.e)(rx),
        Xx = void 0 !== ix.blurhash;
      return (0, ox.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ix.isLoading && !Xx && (0, ox.jsx)(cx.c, {
          loaderType: "Secondary"
        }), !ix.failed && (null !== ix.src || Xx) && (0, ox.jsx)("div", {
          className: Kx()("SchematicImage", Dx.h, {
            SchematicImageFadeIn: ix.fadeIn && !Xx
          }),
          style: (0, Dx.g)(ix),
          children: (0, ox.jsx)(Dx.c, {
            image: ix
          })
        }), ix.failed && (0, ox.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ox.jsx)(hx.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  6092: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Jx
    });
    var rx = Ox(64),
      Kx = Ox(1271),
      hx = Ox.n(Kx),
      cx = Ox(1484);

    function Jx(xx) {
      let {
        columns: Hx,
        rows: Ox,
        getRowKey: Kx,
        renderRow: Jx,
        className: tx
      } = xx;
      return (0, cx.jsxs)("table", {
        className: hx()("Table", tx),
        children: [(0, cx.jsx)("thead", {
          children: (0, cx.jsx)("tr", {
            children: Hx.map((xx => (0, cx.jsx)("th", {
              children: xx.header
            }, xx.key)))
          })
        }), (0, cx.jsx)("tbody", {
          children: Ox.map(((xx, Hx) => (0, cx.jsx)(rx.Fragment, {
            children: Jx(xx, Hx)
          }, Kx(xx))))
        })]
      })
    }
  },
  36131: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx,
      f: () => tx,
      j: () => Sx,
      n: () => Dx,
      o: () => Ix
    });
    var rx = Ox(64),
      Kx = Ox(4603),
      hx = Ox(3735),
      cx = Ox(21);
    const Jx = 8,
      tx = "InGameHeaderContainer",
      Sx = "TopRightElements";

    function Dx(xx) {
      const [Hx] = (0, Kx.e)(), [Ox, hx] = (0, rx.useState)(!1);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const Hx = document.querySelector(`.${tx}`),
          Ox = document.querySelector(`.${Sx}`),
          rx = () => {
            const rx = xx.getBoundingClientRect(),
              Kx = Hx ? Hx.getBoundingClientRect().right : 0,
              cx = Ox ? Ox.getBoundingClientRect().left : window.innerWidth,
              tx = rx.left < Kx + Jx,
              Sx = rx.right > cx - Jx;
            hx(tx || Sx)
          };
        rx();
        const Kx = new ResizeObserver(rx);
        return Kx.observe(xx), Hx && Kx.observe(Hx), Ox && Kx.observe(Ox), () => {
          Kx.disconnect()
        }
      }), [xx, Hx]), Ox
    }
    const ox = `.InGameUi .${tx}`,
      ix = [ox, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Xx = 1e3;

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Kx, tx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        if (!xx) return;
        const rx = new ResizeObserver((() => {
          Sx()
        }));
        rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
        let Kx = [];

        function Sx() {
          var hx, cx, Sx;
          const Dx = xx.getBoundingClientRect(),
            Xx = function() {
              const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              for (const Hx of xx) Kx.includes(Hx) || rx.observe(Hx);
              for (const Hx of Kx) xx.includes(Hx) || rx.unobserve(Hx);
              return Kx = xx, xx
            }(),
            Ix = Xx.filter((xx => {
              const Hx = xx.getBoundingClientRect();
              return Hx.width > 0 && Hx.height > 0 && Dx.left < Hx.right + Jx && Dx.right > Hx.left - Jx
            }));
          if (0 === Ix.length && !Ox) return void tx(null);
          const jx = Xx.find((xx => xx.matches(ox))),
            Nx = Math.max(null !== (hx = null === jx || void 0 === jx ? void 0 : jx.getBoundingClientRect().bottom) && void 0 !== hx ? hx : 0, ...Ix.map((xx => xx.getBoundingClientRect().bottom))),
            Ax = null !== (cx = null === Hx || void 0 === Hx || null === (Sx = Hx.offsetParent) || void 0 === Sx ? void 0 : Sx.getBoundingClientRect().top) && void 0 !== cx ? cx : 0;
          tx(Math.ceil(Nx + Jx / 2) - Math.round(Ax))
        }
        const Dx = setInterval(Sx, Xx);
        Sx(), window.addEventListener("resize", Sx);
        const Ix = (0, cx.m)(hx.f, Sx);
        return () => {
          rx.disconnect(), clearInterval(Dx), window.removeEventListener("resize", Sx), Ix()
        }
      }), [xx, Hx, Ox]), Kx
    }
  },
  39061: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => cx,
      g: () => Kx,
      k: () => hx
    });
    var rx = Ox(64);

    function Kx(xx) {
      return Jx(xx, tx)
    }

    function hx(xx) {
      return Jx(xx, Sx)
    }

    function cx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Jx(xx, Hx) {
      const [, Ox] = (0, rx.useState)(null);
      return (0, rx.useEffect)((() => {
        if (0 === xx) return;
        const rx = window.setInterval((() => {
          const rx = Hx(xx);
          Ox((Hx => (null === Hx || void 0 === Hx ? void 0 : Hx.endsAt) === xx && Hx.value === rx ? Hx : {
            endsAt: xx,
            value: rx
          }))
        }), 250);
        return () => {
          window.clearInterval(rx)
        }
      }), [xx, Hx]), Hx(xx)
    }

    function tx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function Sx(xx) {
      return Math.max(0, Math.ceil(tx(xx)))
    }
  },
  10186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    let rx = null;
    const Kx = function(xx) {
        const Hx = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rx = Hx, () => {
          rx === Hx && (rx = null)
        }
      },
      hx = () => {
        var xx;
        return null !== (xx = rx) && void 0 !== xx && xx.canCycle() ? rx.cycle : null
      }
  },
  40924: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    const rx = 4,
      Kx = 12e3,
      hx = 1e3;
    class cx {
      constructor() {
        let {
          limit: xx = rx,
          windowMs: Hx = Kx,
          spacingMs: Ox = hx,
          now: cx = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = xx, this.windowMs = Hx, this.spacingMs = Ox, this.now = cx
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const xx of this.priority) xx.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const xx = this.now();
        this.sent.push(xx), this.lastSentAt = xx, this.schedule(), this.notify()
      }
      addPriority(xx) {
        return this.priority.add(xx), () => {
          this.priority.delete(xx)
        }
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const xx of this.priority)
          if (xx.waiting()) return !0;
        return !1
      }
      prune() {
        const xx = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= xx;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const xx = this.now(),
          Hx = this.lastSentAt + this.spacingMs,
          Ox = Math.min(Hx > xx ? Hx : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Ox !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Ox - xx)))
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38972: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => tx,
      e: () => Dx,
      f: () => cx,
      g: () => ox,
      k: () => Jx
    });
    var rx = Ox(21),
      Kx = Ox(1602);
    let hx = null;

    function cx() {
      return (0, Kx.f)() ? null : hx
    }

    function Jx(xx) {
      return hx = xx, () => {
        hx === xx && (hx = null)
      }
    }
    const tx = "clientGameHeldItemLabelChanged";
    let Sx = null;

    function Dx() {
      return (0, Kx.f)() ? null : Sx
    }

    function ox(xx) {
      return Sx = xx, rx.j.ao(tx), () => {
        Sx === xx && (Sx = null, rx.j.ao(tx))
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);