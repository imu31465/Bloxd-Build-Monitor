export const id = 29;
export const ids = [29];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  6051: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => hC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(1581),
      AC = lC(1572),
      KC = lC(5039),
      LC = lC(157),
      vC = lC(5103),
      bC = lC(5075),
      cC = lC(1431);

    function hC(CC) {
      let {
        game: DC
      } = CC;
      const lC = (0, LC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        oC = (0, vC.h)(DC, lC),
        hC = (0, KC.h)(oC),
        kC = void 0 !== hC.blurhash;
      return (0, cC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hC.isLoading && !kC && (0, cC.jsx)(AC.e, {
          loaderType: "Secondary"
        }), !hC.failed && (null !== hC.src || kC) && (0, cC.jsx)("div", {
          className: aC()("SchematicImage", bC.j, {
            SchematicImageFadeIn: hC.fadeIn && !kC
          }),
          style: (0, bC.i)(hC),
          children: (0, cC.jsx)(bC.e, {
            image: hC
          })
        }), hC.failed && (0, cC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, cC.jsx)(PC.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  6056: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(81),
      aC = lC(1214),
      PC = lC.n(aC),
      AC = lC(1431);

    function KC(CC) {
      let {
        columns: DC,
        rows: lC,
        getRowKey: aC,
        renderRow: KC,
        className: LC
      } = CC;
      return (0, AC.jsxs)("table", {
        className: PC()("Table", LC),
        children: [(0, AC.jsx)("thead", {
          children: (0, AC.jsx)("tr", {
            children: DC.map((CC => (0, AC.jsx)("th", {
              children: CC.header
            }, CC.key)))
          })
        }), (0, AC.jsx)("tbody", {
          children: lC.map(((CC, DC) => (0, AC.jsx)(oC.Fragment, {
            children: KC(CC, DC)
          }, aC(CC))))
        })]
      })
    }
  },
  35967: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => LC,
      j: () => vC,
      k: () => bC,
      o: () => QC
    });
    var oC = lC(81),
      aC = lC(4542),
      PC = lC(3691),
      AC = lC(29);
    const KC = 8,
      LC = "InGameHeaderContainer",
      vC = "TopRightElements";

    function bC(CC) {
      const [DC] = (0, aC.b)(), [lC, PC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const DC = document.querySelector(`.${LC}`),
          lC = document.querySelector(`.${vC}`),
          oC = () => {
            const oC = CC.getBoundingClientRect(),
              aC = DC ? DC.getBoundingClientRect().right : 0,
              AC = lC ? lC.getBoundingClientRect().left : window.innerWidth,
              LC = oC.left < aC + KC,
              vC = oC.right > AC - KC;
            PC(LC || vC)
          };
        oC();
        const aC = new ResizeObserver(oC);
        return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
          aC.disconnect()
        }
      }), [CC, DC]), lC
    }
    const cC = `.InGameUi .${LC}`,
      hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kC = 1e3;

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aC, LC] = (0, oC.useState)(null);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const oC = new ResizeObserver((() => {
          vC()
        }));
        oC.observe(CC), DC && DC !== CC && oC.observe(DC);
        let aC = [];

        function vC() {
          var PC, AC, vC;
          const bC = CC.getBoundingClientRect(),
            kC = function() {
              const CC = hC.map((CC => document.querySelector(CC))).filter((CC => null !== CC));
              for (const DC of CC) aC.includes(DC) || oC.observe(DC);
              for (const DC of aC) CC.includes(DC) || oC.unobserve(DC);
              return aC = CC, CC
            }(),
            QC = kC.filter((CC => {
              const DC = CC.getBoundingClientRect();
              return DC.width > 0 && DC.height > 0 && bC.left < DC.right + KC && bC.right > DC.left - KC
            }));
          if (0 === QC.length && !lC) return void LC(null);
          const rC = kC.find((CC => CC.matches(cC))),
            yC = Math.max(null !== (PC = null === rC || void 0 === rC ? void 0 : rC.getBoundingClientRect().bottom) && void 0 !== PC ? PC : 0, ...QC.map((CC => CC.getBoundingClientRect().bottom))),
            iC = null !== (AC = null === DC || void 0 === DC || null === (vC = DC.offsetParent) || void 0 === vC ? void 0 : vC.getBoundingClientRect().top) && void 0 !== AC ? AC : 0;
          LC(Math.ceil(yC + KC / 2) - Math.round(iC))
        }
        const bC = setInterval(vC, kC);
        vC(), window.addEventListener("resize", vC);
        const QC = (0, AC.j)(PC.f, vC);
        return () => {
          oC.disconnect(), clearInterval(bC), window.removeEventListener("resize", vC), QC()
        }
      }), [CC, DC, lC]), aC
    }
  },
  38770: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => aC,
      i: () => PC
    });
    var oC = lC(81);

    function aC(CC) {
      return KC(CC, LC)
    }

    function PC(CC) {
      return KC(CC, vC)
    }

    function AC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function KC(CC, DC) {
      const [, lC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        if (0 === CC) return;
        const oC = window.setInterval((() => {
          const oC = DC(CC);
          lC((DC => (null === DC || void 0 === DC ? void 0 : DC.endsAt) === CC && DC.value === oC ? DC : {
            endsAt: CC,
            value: oC
          }))
        }), 250);
        return () => {
          window.clearInterval(oC)
        }
      }), [CC, DC]), DC(CC)
    }

    function LC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function vC(CC) {
      return Math.max(0, Math.ceil(LC(CC)))
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  40654: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    const oC = 4,
      aC = 12e3,
      PC = 1e3;
    class AC {
      constructor() {
        let {
          limit: CC = oC,
          windowMs: DC = aC,
          spacingMs: lC = PC,
          now: AC = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = CC, this.windowMs = DC, this.spacingMs = lC, this.now = AC
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const CC of this.priority) CC.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const CC = this.now();
        this.sent.push(CC), this.lastSentAt = CC, this.schedule(), this.notify()
      }
      addPriority(CC) {
        return this.priority.add(CC), () => {
          this.priority.delete(CC)
        }
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const CC of this.priority)
          if (CC.waiting()) return !0;
        return !1
      }
      prune() {
        const CC = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= CC;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const CC = this.now(),
          DC = this.lastSentAt + this.spacingMs,
          lC = Math.min(DC > CC ? DC : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        lC !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, lC - CC)))
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38683: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => LC,
      f: () => bC,
      i: () => AC,
      j: () => cC,
      m: () => KC
    });
    var oC = lC(29),
      aC = lC(1541);
    let PC = null;

    function AC() {
      return (0, aC.f)() ? null : PC
    }

    function KC(CC) {
      return PC = CC, () => {
        PC === CC && (PC = null)
      }
    }
    const LC = "clientGameHeldItemLabelChanged";
    let vC = null;

    function bC() {
      return (0, aC.f)() ? null : vC
    }

    function cC(CC) {
      return vC = CC, oC.h.zb(LC), () => {
        vC === CC && (vC = null, oC.h.zb(LC))
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);