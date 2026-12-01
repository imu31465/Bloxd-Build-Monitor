export const id = 30;
export const ids = [30];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  6171: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => gF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(1550),
      WF = pF(1545),
      tF = pF(5129),
      KF = pF(121),
      zF = pF(5176),
      CF = pF(5159),
      qF = pF(1429);

    function gF(FF) {
      let {
        game: jF
      } = FF;
      const pF = (0, KF.is99NightsCrazyGamesBundle)() ? "large" : "small",
        HF = (0, zF.f)(jF, pF),
        gF = (0, tF.e)(HF),
        iF = void 0 !== gF.blurhash;
      return (0, qF.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [gF.isLoading && !iF && (0, qF.jsx)(WF.b, {
          loaderType: "Secondary"
        }), !gF.failed && (null !== gF.src || iF) && (0, qF.jsx)("div", {
          className: oF()("SchematicImage", CF.g, {
            SchematicImageFadeIn: gF.fadeIn && !iF
          }),
          style: (0, CF.e)(gF),
          children: (0, qF.jsx)(CF.d, {
            image: gF
          })
        }), gF.failed && (0, qF.jsx)("div", {
          className: "SchematicImageError",
          children: (0, qF.jsx)(vF.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  6179: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF
    });
    var HF = pF(51),
      oF = pF(1233),
      vF = pF.n(oF),
      WF = pF(1429);

    function tF(FF) {
      let {
        columns: jF,
        rows: pF,
        getRowKey: oF,
        renderRow: tF,
        className: KF
      } = FF;
      return (0, WF.jsxs)("table", {
        className: vF()("Table", KF),
        children: [(0, WF.jsx)("thead", {
          children: (0, WF.jsx)("tr", {
            children: jF.map((FF => (0, WF.jsx)("th", {
              children: FF.header
            }, FF.key)))
          })
        }), (0, WF.jsx)("tbody", {
          children: pF.map(((FF, jF) => (0, WF.jsx)(HF.Fragment, {
            children: tF(FF, jF)
          }, oF(FF))))
        })]
      })
    }
  },
  36217: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF,
      f: () => zF,
      i: () => CF,
      j: () => qF,
      m: () => sF
    });
    var HF = pF(51),
      oF = pF(4608),
      vF = pF(2355),
      WF = pF(3681),
      tF = pF(23);
    const KF = 8,
      zF = "InGameHeaderContainer",
      CF = "TopRightElements";

    function qF(FF) {
      const [jF] = (0, oF.c)(), [pF, WF] = (0, HF.useState)(!1);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const jF = document.querySelector(`.${zF}`),
          pF = document.querySelector(`.${CF}`),
          HF = () => {
            const HF = FF.getBoundingClientRect(),
              oF = jF ? jF.getBoundingClientRect().right : 0,
              vF = pF ? pF.getBoundingClientRect().left : window.innerWidth,
              tF = HF.left < oF + KF,
              zF = HF.right > vF - KF;
            WF(tF || zF)
          };
        HF();
        const oF = new ResizeObserver(HF);
        return oF.observe(FF), jF && oF.observe(jF), pF && oF.observe(pF), () => {
          oF.disconnect()
        }
      }), [FF, jF]), (0, vF.g)(FF, {
        placement: pF
      }), pF
    }
    const gF = `.InGameUi .${zF}`,
      iF = [gF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lF = 1e3;

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [oF, zF] = (0, HF.useState)(null);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const HF = new ResizeObserver((() => {
          vF()
        }));
        HF.observe(FF), jF && jF !== FF && HF.observe(jF);
        let oF = [];

        function vF() {
          var vF, WF, tF;
          const CF = FF.getBoundingClientRect(),
            qF = function() {
              const FF = iF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const jF of FF) oF.includes(jF) || HF.observe(jF);
              for (const jF of oF) FF.includes(jF) || HF.unobserve(jF);
              return oF = FF, FF
            }(),
            lF = qF.filter((FF => {
              const jF = FF.getBoundingClientRect();
              return jF.width > 0 && jF.height > 0 && CF.left < jF.right + KF && CF.right > jF.left - KF
            }));
          if (0 === lF.length && !pF) return void zF(null);
          const sF = qF.find((FF => FF.matches(gF))),
            ZF = Math.max(null !== (vF = null === sF || void 0 === sF ? void 0 : sF.getBoundingClientRect().bottom) && void 0 !== vF ? vF : 0, ...lF.map((FF => FF.getBoundingClientRect().bottom))),
            yF = null !== (WF = null === jF || void 0 === jF || null === (tF = jF.offsetParent) || void 0 === tF ? void 0 : tF.getBoundingClientRect().top) && void 0 !== WF ? WF : 0;
          zF(Math.ceil(ZF + KF / 2) - Math.round(yF))
        }
        const CF = setInterval(vF, lF);
        vF(), window.addEventListener("resize", vF);
        const qF = (0, tF.p)(WF.c, vF);
        return () => {
          HF.disconnect(), clearInterval(CF), window.removeEventListener("resize", vF), qF()
        }
      }), [FF, jF, pF]), (0, vF.g)(FF, {
        placement: oF
      }), oF
    }
  },
  39019: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      e: () => oF,
      h: () => vF
    });
    var HF = pF(51);

    function oF(FF) {
      return tF(FF, KF)
    }

    function vF(FF) {
      return tF(FF, zF)
    }

    function WF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function tF(FF, jF) {
      const [, pF] = (0, HF.useState)(null);
      return (0, HF.useEffect)((() => {
        if (0 === FF) return;
        const HF = window.setInterval((() => {
          const HF = jF(FF);
          pF((jF => (null === jF || void 0 === jF ? void 0 : jF.endsAt) === FF && jF.value === HF ? jF : {
            endsAt: FF,
            value: HF
          }))
        }), 250);
        return () => {
          window.clearInterval(HF)
        }
      }), [FF, jF]), jF(FF)
    }

    function KF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function zF(FF) {
      return Math.max(0, Math.ceil(KF(FF)))
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  40921: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF
    });
    const HF = 4,
      oF = 12e3,
      vF = 1e3;
    class WF {
      constructor() {
        let {
          limit: FF = HF,
          windowMs: jF = oF,
          spacingMs: pF = vF,
          now: WF = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = FF, this.windowMs = jF, this.spacingMs = pF, this.now = WF
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const FF of this.priority) FF.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const FF = this.now();
        this.sent.push(FF), this.lastSentAt = FF, this.schedule(), this.notify()
      }
      addPriority(FF) {
        return this.priority.add(FF), () => {
          this.priority.delete(FF)
        }
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const FF of this.priority)
          if (FF.waiting()) return !0;
        return !1
      }
      prune() {
        const FF = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= FF;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const FF = this.now(),
          jF = this.lastSentAt + this.spacingMs,
          pF = Math.min(jF > FF ? jF : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        pF !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, pF - FF)))
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38909: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => CF,
      g: () => vF,
      j: () => gF,
      n: () => tF,
      p: () => KF,
      q: () => iF,
      s: () => zF
    });
    var HF = pF(23),
      oF = pF(1518);
    const vF = "clientGameKillfeedChanged";
    let WF = null;

    function tF() {
      return (0, oF.d)() ? null : WF
    }

    function KF() {
      HF.l.Hq(vF)
    }

    function zF(FF) {
      return WF = FF, KF(), () => {
        WF === FF && (WF = null, KF())
      }
    }
    const CF = "clientGameHeldItemLabelChanged";
    let qF = null;

    function gF() {
      return (0, oF.d)() ? null : qF
    }

    function iF(FF) {
      return qF = FF, HF.l.Hq(CF), () => {
        qF === FF && (qF = null, HF.l.Hq(CF))
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);