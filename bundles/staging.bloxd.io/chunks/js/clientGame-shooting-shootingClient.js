export const id = 29;
export const ids = [29];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  5640: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => hX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(1482),
      AX = CX(1479),
      oX = CX(4750),
      iX = CX(148),
      LX = CX(4782),
      cX = CX(4775),
      dX = CX(1373);

    function hX(XX) {
      let {
        game: RX
      } = XX;
      const CX = (0, iX.is99NightsCrazyGamesBundle)() ? "large" : "small",
        fX = (0, LX.f)(RX, CX),
        hX = (0, oX.f)(fX),
        PX = void 0 !== hX.blurhash;
      return (0, dX.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [hX.isLoading && !PX && (0, dX.jsx)(AX.c, {
          loaderType: "Secondary"
        }), !hX.failed && (null !== hX.src || PX) && (0, dX.jsx)("div", {
          className: aX()("SchematicImage", cX.j, {
            SchematicImageFadeIn: hX.fadeIn && !PX
          }),
          style: (0, cX.h)(hX),
          children: (0, dX.jsx)(cX.e, {
            image: hX
          })
        }), hX.failed && (0, dX.jsx)("div", {
          className: "SchematicImageError",
          children: (0, dX.jsx)(nX.c, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  5647: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(58),
      aX = CX(1189),
      nX = CX.n(aX),
      AX = CX(1373);

    function oX(XX) {
      let {
        columns: RX,
        rows: CX,
        getRowKey: aX,
        renderRow: oX,
        className: iX
      } = XX;
      return (0, AX.jsxs)("table", {
        className: nX()("Table", iX),
        children: [(0, AX.jsx)("thead", {
          children: (0, AX.jsx)("tr", {
            children: RX.map((XX => (0, AX.jsx)("th", {
              children: XX.header
            }, XX.key)))
          })
        }), (0, AX.jsx)("tbody", {
          children: CX.map(((XX, RX) => (0, AX.jsx)(fX.Fragment, {
            children: oX(XX, RX)
          }, aX(XX))))
        })]
      })
    }
  },
  38196: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      g: () => iX,
      k: () => LX,
      m: () => cX,
      p: () => GX
    });
    var fX = CX(58),
      aX = CX(4334),
      nX = CX(3570),
      AX = CX(27);
    const oX = 8,
      iX = "InGameHeaderContainer",
      LX = "TopRightElements";

    function cX(XX) {
      const [RX] = (0, aX.b)(), [CX, nX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const RX = document.querySelector(`.${iX}`),
          CX = document.querySelector(`.${LX}`),
          fX = () => {
            const fX = XX.getBoundingClientRect(),
              aX = RX ? RX.getBoundingClientRect().right : 0,
              AX = CX ? CX.getBoundingClientRect().left : window.innerWidth,
              iX = fX.left < aX + oX,
              LX = fX.right > AX - oX;
            nX(iX || LX)
          };
        fX();
        const aX = new ResizeObserver(fX);
        return aX.observe(XX), RX && aX.observe(RX), CX && aX.observe(CX), () => {
          aX.disconnect()
        }
      }), [XX, RX]), CX
    }
    const dX = `.InGameUi .${iX}`,
      hX = [dX, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PX = 1e3;

    function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX,
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aX, iX] = (0, fX.useState)(null);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const fX = new ResizeObserver((() => {
          LX()
        }));
        fX.observe(XX), RX && RX !== XX && fX.observe(RX);
        let aX = [];

        function LX() {
          var nX, AX, LX;
          const cX = XX.getBoundingClientRect(),
            PX = function() {
              const XX = hX.map((XX => document.querySelector(XX))).filter((XX => null !== XX));
              for (const RX of XX) aX.includes(RX) || fX.observe(RX);
              for (const RX of aX) XX.includes(RX) || fX.unobserve(RX);
              return aX = XX, XX
            }(),
            GX = PX.filter((XX => {
              const RX = XX.getBoundingClientRect();
              return RX.width > 0 && RX.height > 0 && cX.left < RX.right + oX && cX.right > RX.left - oX
            }));
          if (0 === GX.length && !CX) return void iX(null);
          const NX = PX.find((XX => XX.matches(dX))),
            eX = Math.max(null !== (nX = null === NX || void 0 === NX ? void 0 : NX.getBoundingClientRect().bottom) && void 0 !== nX ? nX : 0, ...GX.map((XX => XX.getBoundingClientRect().bottom))),
            bX = null !== (AX = null === RX || void 0 === RX || null === (LX = RX.offsetParent) || void 0 === LX ? void 0 : LX.getBoundingClientRect().top) && void 0 !== AX ? AX : 0;
          iX(Math.ceil(eX + oX / 2) - Math.round(bX))
        }
        const cX = setInterval(LX, PX);
        LX(), window.addEventListener("resize", LX);
        const GX = (0, AX.m)(nX.f, LX);
        return () => {
          fX.disconnect(), clearInterval(cX), window.removeEventListener("resize", LX), GX()
        }
      }), [XX, RX, CX]), aX
    }
  },
  38142: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => aX,
      i: () => nX
    });
    var fX = CX(58);

    function aX(XX) {
      return oX(XX, iX)
    }

    function nX(XX) {
      return oX(XX, LX)
    }

    function AX(XX) {
      return `${Math.floor(XX/60)}:${String(XX%60).padStart(2,"0")}`
    }

    function oX(XX, RX) {
      const [, CX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        if (0 === XX) return;
        const fX = window.setInterval((() => {
          const fX = RX(XX);
          CX((RX => (null === RX || void 0 === RX ? void 0 : RX.endsAt) === XX && RX.value === fX ? RX : {
            endsAt: XX,
            value: fX
          }))
        }), 250);
        return () => {
          window.clearInterval(fX)
        }
      }), [XX, RX]), RX(XX)
    }

    function iX(XX) {
      return (XX - performance.now()) / 1e3
    }

    function LX(XX) {
      return Math.max(0, Math.ceil(iX(XX)))
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  40117: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    const fX = 4,
      aX = 12e3,
      nX = 1e3;
    class AX {
      constructor() {
        let {
          limit: XX = fX,
          windowMs: RX = aX,
          spacingMs: CX = nX,
          now: AX = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = XX, this.windowMs = RX, this.spacingMs = CX, this.now = AX
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const XX of this.priority) XX.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const XX = this.now();
        this.sent.push(XX), this.lastSentAt = XX, this.schedule(), this.notify()
      }
      addPriority(XX) {
        return this.priority.add(XX), () => {
          this.priority.delete(XX)
        }
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const XX of this.priority)
          if (XX.waiting()) return !0;
        return !1
      }
      prune() {
        const XX = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= XX;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const XX = this.now(),
          RX = this.lastSentAt + this.spacingMs,
          CX = Math.min(RX > XX ? RX : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        CX !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, CX - XX)))
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  38062: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => iX,
      f: () => cX,
      j: () => AX,
      n: () => dX,
      q: () => oX
    });
    var fX = CX(27),
      aX = CX(1459);
    let nX = null;

    function AX() {
      return (0, aX.c)() ? null : nX
    }

    function oX(XX) {
      return nX = XX, () => {
        nX === XX && (nX = null)
      }
    }
    const iX = "clientGameHeldItemLabelChanged";
    let LX = null;

    function cX() {
      return (0, aX.c)() ? null : LX
    }

    function dX(XX) {
      return LX = XX, fX.j.ed(iX), () => {
        LX === XX && (LX = null, fX.j.ed(iX))
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);