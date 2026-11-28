export const id = 29;
export const ids = [29];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  5697: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => pt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(1434),
      Wt = bt(1427),
      Dt = bt(4763),
      Qt = bt(111),
      Ct = bt(4802),
      Jt = bt(4793),
      Vt = bt(1317);

    function pt(tt) {
      let {
        game: jt
      } = tt;
      const bt = (0, Qt.is99NightsCrazyGamesBundle)() ? "large" : "small",
        dt = (0, Ct.c)(jt, bt),
        pt = (0, Dt.f)(dt),
        It = void 0 !== pt.blurhash;
      return (0, Vt.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [pt.isLoading && !It && (0, Vt.jsx)(Wt.b, {
          loaderType: "Secondary"
        }), !pt.failed && (null !== pt.src || It) && (0, Vt.jsx)("div", {
          className: qt()("SchematicImage", Jt.f, {
            SchematicImageFadeIn: pt.fadeIn && !It
          }),
          style: (0, Jt.d)(pt),
          children: (0, Vt.jsx)(Jt.b, {
            image: pt
          })
        }), pt.failed && (0, Vt.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Vt.jsx)(Kt.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  5699: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Dt
    });
    var dt = bt(44),
      qt = bt(1116),
      Kt = bt.n(qt),
      Wt = bt(1317);

    function Dt(tt) {
      let {
        columns: jt,
        rows: bt,
        getRowKey: qt,
        renderRow: Dt,
        className: Qt
      } = tt;
      return (0, Wt.jsxs)("table", {
        className: Kt()("Table", Qt),
        children: [(0, Wt.jsx)("thead", {
          children: (0, Wt.jsx)("tr", {
            children: jt.map((tt => (0, Wt.jsx)("th", {
              children: tt.header
            }, tt.key)))
          })
        }), (0, Wt.jsx)("tbody", {
          children: bt.map(((tt, jt) => (0, Wt.jsx)(dt.Fragment, {
            children: Dt(tt, jt)
          }, qt(tt))))
        })]
      })
    }
  },
  38187: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      h: () => Ct,
      i: () => Jt,
      m: () => Tt
    });
    var dt = bt(44),
      qt = bt(4334),
      Kt = bt(3518),
      Wt = bt(19);
    const Dt = 8,
      Qt = "InGameHeaderContainer",
      Ct = "TopRightElements";

    function Jt(tt) {
      const [jt] = (0, qt.c)(), [bt, Kt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const jt = document.querySelector(`.${Qt}`),
          bt = document.querySelector(`.${Ct}`),
          dt = () => {
            const dt = tt.getBoundingClientRect(),
              qt = jt ? jt.getBoundingClientRect().right : 0,
              Wt = bt ? bt.getBoundingClientRect().left : window.innerWidth,
              Qt = dt.left < qt + Dt,
              Ct = dt.right > Wt - Dt;
            Kt(Qt || Ct)
          };
        dt();
        const qt = new ResizeObserver(dt);
        return qt.observe(tt), jt && qt.observe(jt), bt && qt.observe(bt), () => {
          qt.disconnect()
        }
      }), [tt, jt]), bt
    }
    const Vt = `.InGameUi .${Qt}`,
      pt = [Vt, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      It = 1e3;

    function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [qt, Qt] = (0, dt.useState)(null);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const dt = new ResizeObserver((() => {
          Ct()
        }));
        dt.observe(tt), jt && jt !== tt && dt.observe(jt);
        let qt = [];

        function Ct() {
          var Kt, Wt, Ct;
          const Jt = tt.getBoundingClientRect(),
            It = function() {
              const tt = pt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              for (const jt of tt) qt.includes(jt) || dt.observe(jt);
              for (const jt of qt) tt.includes(jt) || dt.unobserve(jt);
              return qt = tt, tt
            }(),
            Tt = It.filter((tt => {
              const jt = tt.getBoundingClientRect();
              return jt.width > 0 && jt.height > 0 && Jt.left < jt.right + Dt && Jt.right > jt.left - Dt
            }));
          if (0 === Tt.length && !bt) return void Qt(null);
          const nt = It.find((tt => tt.matches(Vt))),
            ot = Math.max(null !== (Kt = null === nt || void 0 === nt ? void 0 : nt.getBoundingClientRect().bottom) && void 0 !== Kt ? Kt : 0, ...Tt.map((tt => tt.getBoundingClientRect().bottom))),
            rt = null !== (Wt = null === jt || void 0 === jt || null === (Ct = jt.offsetParent) || void 0 === Ct ? void 0 : Ct.getBoundingClientRect().top) && void 0 !== Wt ? Wt : 0;
          Qt(Math.ceil(ot + Dt / 2) - Math.round(rt))
        }
        const Jt = setInterval(Ct, It);
        Ct(), window.addEventListener("resize", Ct);
        const Tt = (0, Wt.o)(Kt.g, Ct);
        return () => {
          dt.disconnect(), clearInterval(Jt), window.removeEventListener("resize", Ct), Tt()
        }
      }), [tt, jt, bt]), qt
    }
  },
  38140: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(44);

    function qt(tt) {
      return Dt(tt, Qt)
    }

    function Kt(tt) {
      return Dt(tt, Ct)
    }

    function Wt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Dt(tt, jt) {
      const [, bt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        if (0 === tt) return;
        const dt = window.setInterval((() => {
          const dt = jt(tt);
          bt((jt => (null === jt || void 0 === jt ? void 0 : jt.endsAt) === tt && jt.value === dt ? jt : {
            endsAt: tt,
            value: dt
          }))
        }), 250);
        return () => {
          window.clearInterval(dt)
        }
      }), [tt, jt]), jt(tt)
    }

    function Qt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Ct(tt) {
      return Math.max(0, Math.ceil(Qt(tt)))
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  40043: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    const dt = 4,
      qt = 12e3,
      Kt = 1e3;
    class Wt {
      constructor() {
        let {
          limit: tt = dt,
          windowMs: jt = qt,
          spacingMs: bt = Kt,
          now: Wt = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = tt, this.windowMs = jt, this.spacingMs = bt, this.now = Wt
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const tt of this.priority) tt.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const tt = this.now();
        this.sent.push(tt), this.lastSentAt = tt, this.schedule(), this.notify()
      }
      addPriority(tt) {
        return this.priority.add(tt), () => {
          this.priority.delete(tt)
        }
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const tt of this.priority)
          if (tt.waiting()) return !0;
        return !1
      }
      prune() {
        const tt = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= tt;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const tt = this.now(),
          jt = this.lastSentAt + this.spacingMs,
          bt = Math.min(jt > tt ? jt : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        bt !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, bt - tt)))
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38049: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Qt,
      h: () => Jt,
      i: () => Wt,
      l: () => Vt,
      o: () => Dt
    });
    var dt = bt(19),
      qt = bt(1403);
    let Kt = null;

    function Wt() {
      return (0, qt.h)() ? null : Kt
    }

    function Dt(tt) {
      return Kt = tt, () => {
        Kt === tt && (Kt = null)
      }
    }
    const Qt = "clientGameHeldItemLabelChanged";
    let Ct = null;

    function Jt() {
      return (0, qt.h)() ? null : Ct
    }

    function Vt(tt) {
      return Ct = tt, dt.k.kC(Qt), () => {
        Ct === tt && (Ct = null, dt.k.kC(Qt))
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);