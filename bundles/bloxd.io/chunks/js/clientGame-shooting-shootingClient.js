export const id = 30;
export const ids = [30];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  6053: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1585),
      Ne = Pe(1576),
      Qe = Pe(4969),
      Fe = Pe(151),
      ge = Pe(5024),
      Ue = Pe(5001),
      Ke = Pe(1456);

    function ke(ee) {
      let {
        game: Me
      } = ee;
      const Pe = (0, Fe.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Be = (0, ge.g)(Me, Pe),
        ke = (0, Qe.f)(Be),
        ie = void 0 !== ke.blurhash;
      return (0, Ke.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [ke.isLoading && !ie && (0, Ke.jsx)(Ne.d, {
          loaderType: "Secondary"
        }), !ke.failed && (null !== ke.src || ie) && (0, Ke.jsx)("div", {
          className: fe()("SchematicImage", Ue.h, {
            SchematicImageFadeIn: ke.fadeIn && !ie
          }),
          style: (0, Ue.f)(ke),
          children: (0, Ke.jsx)(Ue.d, {
            image: ke
          })
        }), ke.failed && (0, Ke.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Ke.jsx)(Ee.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  6061: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Qe
    });
    var Be = Pe(59),
      fe = Pe(1251),
      Ee = Pe.n(fe),
      Ne = Pe(1456);

    function Qe(ee) {
      let {
        columns: Me,
        rows: Pe,
        getRowKey: fe,
        renderRow: Qe,
        className: Fe
      } = ee;
      return (0, Ne.jsxs)("table", {
        className: Ee()("Table", Fe),
        children: [(0, Ne.jsx)("thead", {
          children: (0, Ne.jsx)("tr", {
            children: Me.map((ee => (0, Ne.jsx)("th", {
              children: ee.header
            }, ee.key)))
          })
        }), (0, Ne.jsx)("tbody", {
          children: Pe.map(((ee, Me) => (0, Ne.jsx)(Be.Fragment, {
            children: Qe(ee, Me)
          }, fe(ee))))
        })]
      })
    }
  },
  36302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      k: () => Ue,
      n: () => Ke,
      p: () => me
    });
    var Be = Pe(59),
      fe = Pe(4539),
      Ee = Pe(2452),
      Ne = Pe(3645),
      Qe = Pe(26);
    const Fe = 8,
      ge = "InGameHeaderContainer",
      Ue = "TopRightElements";

    function Ke(ee) {
      const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = document.querySelector(`.${ge}`),
          Pe = document.querySelector(`.${Ue}`),
          Be = () => {
            const Be = ee.getBoundingClientRect(),
              fe = Me ? Me.getBoundingClientRect().right : 0,
              Ee = Pe ? Pe.getBoundingClientRect().left : window.innerWidth,
              Qe = Be.left < fe + Fe,
              ge = Be.right > Ee - Fe;
            Ne(Qe || ge)
          };
        Be();
        const fe = new ResizeObserver(Be);
        return fe.observe(ee), Me && fe.observe(Me), Pe && fe.observe(Pe), () => {
          fe.disconnect()
        }
      }), [ee, Me]), (0, Ee.f)(ee, {
        placement: Pe
      }), Pe
    }
    const ke = `.InGameUi .${ge}`,
      ie = [ke, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      de = 1e3;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [fe, ge] = (0, Be.useState)(null);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Be = new ResizeObserver((() => {
          Ee()
        }));
        Be.observe(ee), Me && Me !== ee && Be.observe(Me);
        let fe = [];

        function Ee() {
          var Ee, Ne, Qe;
          const Ue = ee.getBoundingClientRect(),
            Ke = function() {
              const ee = ie.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              for (const Me of ee) fe.includes(Me) || Be.observe(Me);
              for (const Me of fe) ee.includes(Me) || Be.unobserve(Me);
              return fe = ee, ee
            }(),
            de = Ke.filter((ee => {
              const Me = ee.getBoundingClientRect();
              return Me.width > 0 && Me.height > 0 && Ue.left < Me.right + Fe && Ue.right > Me.left - Fe
            }));
          if (0 === de.length && !Pe) return void ge(null);
          const me = Ke.find((ee => ee.matches(ke))),
            Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
            Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          ge(Math.ceil(Oe + Fe / 2) - Math.round(Re))
        }
        const Ue = setInterval(Ee, de);
        Ee(), window.addEventListener("resize", Ee);
        const Ke = (0, Qe.j)(Ne.h, Ee);
        return () => {
          Be.disconnect(), clearInterval(Ue), window.removeEventListener("resize", Ee), Ke()
        }
      }), [ee, Me, Pe]), (0, Ee.f)(ee, {
        placement: fe
      }), fe
    }
  },
  39165: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => fe,
      g: () => Ee
    });
    var Be = Pe(59);

    function fe(ee) {
      return Qe(ee, Fe)
    }

    function Ee(ee) {
      return Qe(ee, ge)
    }

    function Ne(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function Qe(ee, Me) {
      const [, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (0 === ee) return;
        const Be = window.setInterval((() => {
          const Be = Me(ee);
          Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
            endsAt: ee,
            value: Be
          }))
        }), 250);
        return () => {
          window.clearInterval(Be)
        }
      }), [ee, Me]), Me(ee)
    }

    function Fe(ee) {
      return (ee - performance.now()) / 1e3
    }

    function ge(ee) {
      return Math.max(0, Math.ceil(Fe(ee)))
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  41147: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    const Be = 4,
      fe = 12e3,
      Ee = 1e3;
    class Ne {
      constructor() {
        let {
          limit: ee = Be,
          windowMs: Me = fe,
          spacingMs: Pe = Ee,
          now: Ne = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ee, this.windowMs = Me, this.spacingMs = Pe, this.now = Ne
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ee of this.priority) ee.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ee = this.now();
        this.sent.push(ee), this.lastSentAt = ee, this.schedule(), this.notify()
      }
      addPriority(ee) {
        return this.priority.add(ee), () => {
          this.priority.delete(ee)
        }
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ee of this.priority)
          if (ee.waiting()) return !0;
        return !1
      }
      prune() {
        const ee = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ee;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ee = this.now(),
          Me = this.lastSentAt + this.spacingMs,
          Pe = Math.min(Me > ee ? Me : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Pe !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Pe - ee)))
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  39061: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ue,
      g: () => Ee,
      i: () => ke,
      l: () => Qe,
      n: () => Fe,
      r: () => ie,
      s: () => ge
    });
    var Be = Pe(26),
      fe = Pe(1551);
    const Ee = "clientGameKillfeedChanged";
    let Ne = null;

    function Qe() {
      return (0, fe.f)() ? null : Ne
    }

    function Fe() {
      Be.i.cU(Ee)
    }

    function ge(ee) {
      return Ne = ee, Fe(), () => {
        Ne === ee && (Ne = null, Fe())
      }
    }
    const Ue = "clientGameHeldItemLabelChanged";
    let Ke = null;

    function ke() {
      return (0, fe.f)() ? null : Ke
    }

    function ie(ee) {
      return Ke = ee, Be.i.cU(Ue), () => {
        Ke === ee && (Ke = null, Be.i.cU(Ue))
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);