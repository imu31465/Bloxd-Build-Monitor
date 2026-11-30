export const id = 29;
export const ids = [29];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  6043: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => as
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(1500),
      Ks = fs(1491),
      ls = fs(5045),
      Fs = fs(128),
      vs = fs(5101),
      Us = fs(5080),
      Hs = fs(1357);

    function as(ss) {
      let {
        game: Qs
      } = ss;
      const fs = (0, Fs.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Ts = (0, vs.d)(Qs, fs),
        as = (0, ls.i)(Ts),
        Bs = void 0 !== as.blurhash;
      return (0, Hs.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [as.isLoading && !Bs && (0, Hs.jsx)(Ks.c, {
          loaderType: "Secondary"
        }), !as.failed && (null !== as.src || Bs) && (0, Hs.jsx)("div", {
          className: ws()("SchematicImage", Us.f, {
            SchematicImageFadeIn: as.fadeIn && !Bs
          }),
          style: (0, Us.d)(as),
          children: (0, Hs.jsx)(Us.b, {
            image: as
          })
        }), as.failed && (0, Hs.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hs.jsx)(Ds.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  6052: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(53),
      ws = fs(1165),
      Ds = fs.n(ws),
      Ks = fs(1357);

    function ls(ss) {
      let {
        columns: Qs,
        rows: fs,
        getRowKey: ws,
        renderRow: ls,
        className: Fs
      } = ss;
      return (0, Ks.jsxs)("table", {
        className: Ds()("Table", Fs),
        children: [(0, Ks.jsx)("thead", {
          children: (0, Ks.jsx)("tr", {
            children: Qs.map((ss => (0, Ks.jsx)("th", {
              children: ss.header
            }, ss.key)))
          })
        }), (0, Ks.jsx)("tbody", {
          children: fs.map(((ss, Qs) => (0, Ks.jsx)(Ts.Fragment, {
            children: ls(ss, Qs)
          }, ws(ss))))
        })]
      })
    }
  },
  35856: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs,
      i: () => vs,
      m: () => Us,
      n: () => Os
    });
    var Ts = fs(53),
      ws = fs(4531),
      Ds = fs(3648),
      Ks = fs(28);
    const ls = 8,
      Fs = "InGameHeaderContainer",
      vs = "TopRightElements";

    function Us(ss) {
      const [Qs] = (0, ws.c)(), [fs, Ds] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Qs = document.querySelector(`.${Fs}`),
          fs = document.querySelector(`.${vs}`),
          Ts = () => {
            const Ts = ss.getBoundingClientRect(),
              ws = Qs ? Qs.getBoundingClientRect().right : 0,
              Ks = fs ? fs.getBoundingClientRect().left : window.innerWidth,
              Fs = Ts.left < ws + ls,
              vs = Ts.right > Ks - ls;
            Ds(Fs || vs)
          };
        Ts();
        const ws = new ResizeObserver(Ts);
        return ws.observe(ss), Qs && ws.observe(Qs), fs && ws.observe(fs), () => {
          ws.disconnect()
        }
      }), [ss, Qs]), fs
    }
    const Hs = `.InGameUi .${Fs}`,
      as = [Hs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Bs = 1e3;

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [ws, Fs] = (0, Ts.useState)(null);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Ts = new ResizeObserver((() => {
          vs()
        }));
        Ts.observe(ss), Qs && Qs !== ss && Ts.observe(Qs);
        let ws = [];

        function vs() {
          var Ds, Ks, vs;
          const Us = ss.getBoundingClientRect(),
            Bs = function() {
              const ss = as.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Qs of ss) ws.includes(Qs) || Ts.observe(Qs);
              for (const Qs of ws) ss.includes(Qs) || Ts.unobserve(Qs);
              return ws = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Qs = ss.getBoundingClientRect();
              return Qs.width > 0 && Qs.height > 0 && Us.left < Qs.right + ls && Us.right > Qs.left - ls
            }));
          if (0 === Os.length && !fs) return void Fs(null);
          const As = Bs.find((ss => ss.matches(Hs))),
            Ms = Math.max(null !== (Ds = null === As || void 0 === As ? void 0 : As.getBoundingClientRect().bottom) && void 0 !== Ds ? Ds : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ys = null !== (Ks = null === Qs || void 0 === Qs || null === (vs = Qs.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== Ks ? Ks : 0;
          Fs(Math.ceil(Ms + ls / 2) - Math.round(ys))
        }
        const Us = setInterval(vs, Bs);
        vs(), window.addEventListener("resize", vs);
        const Os = (0, Ks.m)(Ds.f, vs);
        return () => {
          Ts.disconnect(), clearInterval(Us), window.removeEventListener("resize", vs), Os()
        }
      }), [ss, Qs, fs]), ws
    }
  },
  38694: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      f: () => ws,
      i: () => Ds
    });
    var Ts = fs(53);

    function ws(ss) {
      return ls(ss, Fs)
    }

    function Ds(ss) {
      return ls(ss, vs)
    }

    function Ks(ss) {
      return `${Math.floor(ss/60)}:${String(ss%60).padStart(2,"0")}`
    }

    function ls(ss, Qs) {
      const [, fs] = (0, Ts.useState)(null);
      return (0, Ts.useEffect)((() => {
        if (0 === ss) return;
        const Ts = window.setInterval((() => {
          const Ts = Qs(ss);
          fs((Qs => (null === Qs || void 0 === Qs ? void 0 : Qs.endsAt) === ss && Qs.value === Ts ? Qs : {
            endsAt: ss,
            value: Ts
          }))
        }), 250);
        return () => {
          window.clearInterval(Ts)
        }
      }), [ss, Qs]), Qs(ss)
    }

    function Fs(ss) {
      return (ss - performance.now()) / 1e3
    }

    function vs(ss) {
      return Math.max(0, Math.ceil(Fs(ss)))
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  40593: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    const Ts = 4,
      ws = 12e3,
      Ds = 1e3;
    class Ks {
      constructor() {
        let {
          limit: ss = Ts,
          windowMs: Qs = ws,
          spacingMs: fs = Ds,
          now: Ks = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ss, this.windowMs = Qs, this.spacingMs = fs, this.now = Ks
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ss of this.priority) ss.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ss = this.now();
        this.sent.push(ss), this.lastSentAt = ss, this.schedule(), this.notify()
      }
      addPriority(ss) {
        return this.priority.add(ss), () => {
          this.priority.delete(ss)
        }
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ss of this.priority)
          if (ss.waiting()) return !0;
        return !1
      }
      prune() {
        const ss = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ss;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ss = this.now(),
          Qs = this.lastSentAt + this.spacingMs,
          fs = Math.min(Qs > ss ? Qs : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        fs !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, fs - ss)))
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38620: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Fs,
      e: () => Us,
      g: () => Ks,
      j: () => Hs,
      l: () => ls
    });
    var Ts = fs(28),
      ws = fs(1461);
    let Ds = null;

    function Ks() {
      return (0, ws.f)() ? null : Ds
    }

    function ls(ss) {
      return Ds = ss, () => {
        Ds === ss && (Ds = null)
      }
    }
    const Fs = "clientGameHeldItemLabelChanged";
    let vs = null;

    function Us() {
      return (0, ws.f)() ? null : vs
    }

    function Hs(ss) {
      return vs = ss, Ts.k.oU(Fs), () => {
        vs === ss && (vs = null, Ts.k.oU(Fs))
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);