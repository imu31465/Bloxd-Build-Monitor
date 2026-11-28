export const id = 29;
export const ids = [29];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  5787: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => SJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(1409),
      WJ = cJ(1400),
      PJ = cJ(4847),
      xJ = cJ(119),
      FJ = cJ(4875),
      iJ = cJ(4869),
      hJ = cJ(1317);

    function SJ(JJ) {
      let {
        game: ZJ
      } = JJ;
      const cJ = (0, xJ.is99NightsCrazyGamesBundle)() ? "large" : "small",
        eJ = (0, FJ.c)(ZJ, cJ),
        SJ = (0, PJ.d)(eJ),
        RJ = void 0 !== SJ.blurhash;
      return (0, hJ.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SJ.isLoading && !RJ && (0, hJ.jsx)(WJ.d, {
          loaderType: "Secondary"
        }), !SJ.failed && (null !== SJ.src || RJ) && (0, hJ.jsx)("div", {
          className: sJ()("SchematicImage", iJ.d, {
            SchematicImageFadeIn: SJ.fadeIn && !RJ
          }),
          style: (0, iJ.c)(SJ),
          children: (0, hJ.jsx)(iJ.b, {
            image: SJ
          })
        }), SJ.failed && (0, hJ.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hJ.jsx)(nJ.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  5791: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(45),
      sJ = cJ(1116),
      nJ = cJ.n(sJ),
      WJ = cJ(1317);

    function PJ(JJ) {
      let {
        columns: ZJ,
        rows: cJ,
        getRowKey: sJ,
        renderRow: PJ,
        className: xJ
      } = JJ;
      return (0, WJ.jsxs)("table", {
        className: nJ()("Table", xJ),
        children: [(0, WJ.jsx)("thead", {
          children: (0, WJ.jsx)("tr", {
            children: ZJ.map((JJ => (0, WJ.jsx)("th", {
              children: JJ.header
            }, JJ.key)))
          })
        }), (0, WJ.jsx)("tbody", {
          children: cJ.map(((JJ, ZJ) => (0, WJ.jsx)(eJ.Fragment, {
            children: PJ(JJ, ZJ)
          }, sJ(JJ))))
        })]
      })
    }
  },
  38239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => xJ,
      i: () => FJ,
      k: () => iJ,
      o: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(4417),
      nJ = cJ(3608),
      WJ = cJ(18);
    const PJ = 8,
      xJ = "InGameHeaderContainer",
      FJ = "TopRightElements";

    function iJ(JJ) {
      const [ZJ] = (0, sJ.b)(), [cJ, nJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const ZJ = document.querySelector(`.${xJ}`),
          cJ = document.querySelector(`.${FJ}`),
          eJ = () => {
            const eJ = JJ.getBoundingClientRect(),
              sJ = ZJ ? ZJ.getBoundingClientRect().right : 0,
              WJ = cJ ? cJ.getBoundingClientRect().left : window.innerWidth,
              xJ = eJ.left < sJ + PJ,
              FJ = eJ.right > WJ - PJ;
            nJ(xJ || FJ)
          };
        eJ();
        const sJ = new ResizeObserver(eJ);
        return sJ.observe(JJ), ZJ && sJ.observe(ZJ), cJ && sJ.observe(cJ), () => {
          sJ.disconnect()
        }
      }), [JJ, ZJ]), cJ
    }
    const hJ = `.InGameUi .${xJ}`,
      SJ = [hJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RJ = 1e3;

    function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ,
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sJ, xJ] = (0, eJ.useState)(null);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const eJ = new ResizeObserver((() => {
          FJ()
        }));
        eJ.observe(JJ), ZJ && ZJ !== JJ && eJ.observe(ZJ);
        let sJ = [];

        function FJ() {
          var nJ, WJ, FJ;
          const iJ = JJ.getBoundingClientRect(),
            RJ = function() {
              const JJ = SJ.map((JJ => document.querySelector(JJ))).filter((JJ => null !== JJ));
              for (const ZJ of JJ) sJ.includes(ZJ) || eJ.observe(ZJ);
              for (const ZJ of sJ) JJ.includes(ZJ) || eJ.unobserve(ZJ);
              return sJ = JJ, JJ
            }(),
            CJ = RJ.filter((JJ => {
              const ZJ = JJ.getBoundingClientRect();
              return ZJ.width > 0 && ZJ.height > 0 && iJ.left < ZJ.right + PJ && iJ.right > ZJ.left - PJ
            }));
          if (0 === CJ.length && !cJ) return void xJ(null);
          const tJ = RJ.find((JJ => JJ.matches(hJ))),
            gJ = Math.max(null !== (nJ = null === tJ || void 0 === tJ ? void 0 : tJ.getBoundingClientRect().bottom) && void 0 !== nJ ? nJ : 0, ...CJ.map((JJ => JJ.getBoundingClientRect().bottom))),
            pJ = null !== (WJ = null === ZJ || void 0 === ZJ || null === (FJ = ZJ.offsetParent) || void 0 === FJ ? void 0 : FJ.getBoundingClientRect().top) && void 0 !== WJ ? WJ : 0;
          xJ(Math.ceil(gJ + PJ / 2) - Math.round(pJ))
        }
        const iJ = setInterval(FJ, RJ);
        FJ(), window.addEventListener("resize", FJ);
        const CJ = (0, WJ.k)(nJ.f, FJ);
        return () => {
          eJ.disconnect(), clearInterval(iJ), window.removeEventListener("resize", FJ), CJ()
        }
      }), [JJ, ZJ, cJ]), sJ
    }
  },
  38197: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(45);

    function sJ(JJ) {
      return PJ(JJ, xJ)
    }

    function nJ(JJ) {
      return PJ(JJ, FJ)
    }

    function WJ(JJ) {
      return `${Math.floor(JJ/60)}:${String(JJ%60).padStart(2,"0")}`
    }

    function PJ(JJ, ZJ) {
      const [, cJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        if (0 === JJ) return;
        const eJ = window.setInterval((() => {
          const eJ = ZJ(JJ);
          cJ((ZJ => (null === ZJ || void 0 === ZJ ? void 0 : ZJ.endsAt) === JJ && ZJ.value === eJ ? ZJ : {
            endsAt: JJ,
            value: eJ
          }))
        }), 250);
        return () => {
          window.clearInterval(eJ)
        }
      }), [JJ, ZJ]), ZJ(JJ)
    }

    function xJ(JJ) {
      return (JJ - performance.now()) / 1e3
    }

    function FJ(JJ) {
      return Math.max(0, Math.ceil(xJ(JJ)))
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  40090: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    const eJ = 4,
      sJ = 12e3,
      nJ = 1e3;
    class WJ {
      constructor() {
        let {
          limit: JJ = eJ,
          windowMs: ZJ = sJ,
          spacingMs: cJ = nJ,
          now: WJ = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = JJ, this.windowMs = ZJ, this.spacingMs = cJ, this.now = WJ
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const JJ of this.priority) JJ.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const JJ = this.now();
        this.sent.push(JJ), this.lastSentAt = JJ, this.schedule(), this.notify()
      }
      addPriority(JJ) {
        return this.priority.add(JJ), () => {
          this.priority.delete(JJ)
        }
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const JJ of this.priority)
          if (JJ.waiting()) return !0;
        return !1
      }
      prune() {
        const JJ = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= JJ;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const JJ = this.now(),
          ZJ = this.lastSentAt + this.spacingMs,
          cJ = Math.min(ZJ > JJ ? ZJ : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        cJ !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, cJ - JJ)))
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38109: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => xJ,
      f: () => iJ,
      i: () => WJ,
      m: () => hJ,
      p: () => PJ
    });
    var eJ = cJ(18),
      sJ = cJ(1385);
    let nJ = null;

    function WJ() {
      return (0, sJ.d)() ? null : nJ
    }

    function PJ(JJ) {
      return nJ = JJ, () => {
        nJ === JJ && (nJ = null)
      }
    }
    const xJ = "clientGameHeldItemLabelChanged";
    let FJ = null;

    function iJ() {
      return (0, sJ.d)() ? null : FJ
    }

    function hJ(JJ) {
      return FJ = JJ, eJ.j.ph(xJ), () => {
        FJ === JJ && (FJ = null, eJ.j.ph(xJ))
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);