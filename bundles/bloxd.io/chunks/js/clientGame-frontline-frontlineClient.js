export const id = 21;
export const ids = [21];
export const modules = {
  42458: (II, JI, iI) => {
    iI.d(JI, {
      d: () => LI,
      f: () => HI,
      i: () => eI,
      l: () => hI,
      p: () => kI,
      s: () => qI,
      v: () => XI
    });
    var pI = iI(39038),
      rI = iI(4411),
      mI = iI(4420),
      EI = iI(12267),
      gI = iI(2002),
      wI = iI(6727),
      MI = iI(66),
      uI = iI(88),
      xI = iI(1453);

    function kI() {
      var II;
      return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
        children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
      })
    }

    function eI(II) {
      var JI;
      let {
        show: iI
      } = II;
      (0, gI.h)(rI.d, (0, rI.C)());
      const wI = null === (JI = (0, rI.C)()) || void 0 === JI ? void 0 : JI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
      }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
        showing: iI,
        globallyUniqueKey: "clientGameMenu",
        children: null === wI || void 0 === wI ? void 0 : wI.content
      })
    }
    const PI = new Map;

    function DI(II) {
      let JI = PI.get(II);
      return JI || (JI = new wI.d, PI.set(II, JI)), JI
    }

    function LI(II) {
      let {
        placement: JI = "bottom"
      } = II;
      const iI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => DI(JI).claim(iI.current)), [JI]), (0, xI.jsx)("div", {
        ref: iI,
        id: `clientGameHud-${JI}`,
        style: {
          display: "contents"
        }
      })
    }

    function XI(II) {
      return (0, wI.g)(DI(II))
    }

    function HI(II) {
      let {
        children: JI,
        placement: iI = "bottom"
      } = II;
      const pI = XI(iI);
      return pI ? (0, uI.createPortal)(JI, pI) : null
    }
    const qI = new wI.d;

    function hI() {
      const II = (0, wI.g)(qI);
      return (0, xI.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === II ? void 0 : {
          "--top-hud-floor": `${II}px`
        },
        children: (0, xI.jsx)(LI, {
          placement: "topCentre"
        })
      })
    }
  },
  39038: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(7082),
      rI = iI(7064);

    function mI(II) {
      let {
        children: JI,
        showing: iI,
        globallyUniqueKey: mI,
        alwaysMountChildren: EI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: wI = !1
      } = II;
      return (0, rI.e)(!0, iI, mI, wI), (0, pI.b)(gI, iI), iI || EI ? JI : null
    }
  },
  42503: (II, JI, iI) => {
    iI.d(JI, {
      B: () => kI,
      E: () => nI,
      c: () => HI,
      e: () => XI,
      i: () => DI,
      l: () => LI,
      n: () => wI,
      p: () => MI,
      q: () => uI,
      s: () => xI,
      u: () => qI,
      v: () => hI,
      x: () => ZI
    });
    var pI = iI(66),
      rI = iI(5109),
      mI = iI(4523),
      EI = iI(19),
      gI = iI(6708);
    const wI = 8,
      MI = "InGameHeaderContainer",
      uI = "TopRightElements",
      xI = "TopRightAlerts";

    function kI(II) {
      const [JI] = (0, rI.e)(), [iI, mI] = (0, pI.useState)(!1);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const JI = document.querySelector(`.${MI}`),
          iI = document.querySelector(`.${uI}`),
          pI = () => {
            const pI = II.getBoundingClientRect(),
              rI = JI ? JI.getBoundingClientRect().right : 0,
              EI = iI ? iI.getBoundingClientRect().left : window.innerWidth,
              gI = pI.left < rI + wI,
              MI = pI.right > EI - wI;
            mI(gI || MI)
          };
        pI();
        const rI = new ResizeObserver(pI);
        return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
          rI.disconnect()
        }
      }), [II, JI]), iI
    }
    const eI = `.InGameUi .${MI}`,
      PI = [eI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      DI = `.InGameUi .${uI}`,
      LI = `${DI} .${gI.d}`,
      XI = "cornerPushed",
      HI = 1e3;

    function qI(II, JI, iI) {
      for (const pI of iI) JI.includes(pI) || II.observe(pI);
      for (const pI of JI) iI.includes(pI) || II.unobserve(pI);
      return iI
    }

    function hI(II, JI) {
      return KI(II).some((II => yI(II, JI)))
    }

    function ZI(II, JI) {
      return KI(II).some((II => {
        var iI;
        return II.getBoundingClientRect().bottom > JI.top && 0 !== (null === (iI = II.closest(`.${gI.l}-exit`)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().height) && yI(II, JI)
      }))
    }

    function KI(II) {
      return Array.from(II.querySelectorAll(`:scope > .${gI.l} .NotificationToast`))
    }

    function yI(II, JI) {
      const iI = II.getBoundingClientRect(),
        pI = new DOMMatrixReadOnly(getComputedStyle(II).transform).m41;
      return iI.width > 0 && JI.left < iI.right - pI + wI && JI.right > iI.left - pI - wI
    }
    const cI = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function nI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [gI, MI] = (0, pI.useState)(cI), uI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        if (!II) return;
        const pI = new ResizeObserver((() => {
          KI()
        }));
        pI.observe(II), JI && JI !== II && pI.observe(JI);
        let gI = [],
          kI = null;

        function XI(II, JI, iI) {
          MI((pI => pI.top === II && pI.bottom === JI && pI.belowToasts === iI ? pI : {
            top: II,
            bottom: JI,
            belowToasts: iI
          }))
        }

        function ZI(II) {
          var iI, pI;
          const rI = null !== (iI = null === JI || void 0 === JI || null === (pI = JI.offsetParent) || void 0 === pI ? void 0 : pI.getBoundingClientRect().top) && void 0 !== iI ? iI : 0;
          return Math.ceil(II + wI / 2) - Math.round(rI)
        }

        function KI() {
          var JI;
          const mI = II.getBoundingClientRect(),
            EI = Math.ceil(mI.bottom),
            MI = function() {
              var II, JI;
              const iI = PI.map((II => document.querySelector(II))).filter((II => null !== II));
              kI = rI ? document.querySelector(LI) : null;
              const mI = null === (II = kI) || void 0 === II ? void 0 : II.closest(DI),
                EI = null === (JI = kI) || void 0 === JI ? void 0 : JI.closest(`.${xI}`);
              return gI = qI(pI, gI, kI && mI && EI ? [...iI, kI, mI, EI] : iI), iI
            }(),
            uI = function(II) {
              if (!kI) return null;
              const JI = kI.getBoundingClientRect();
              return JI.height <= 0 ? null : hI(kI, II) ? ZI(JI.bottom) : null
            }(mI),
            HI = MI.filter((II => {
              const JI = II.getBoundingClientRect();
              return JI.width > 0 && JI.height > 0 && mI.left < JI.right + wI && mI.right > JI.left - wI
            }));
          if (0 === HI.length && !iI) return void XI(null, EI, uI);
          const KI = MI.find((II => II.matches(eI)));
          XI(ZI(Math.max(null !== (JI = null === KI || void 0 === KI ? void 0 : KI.getBoundingClientRect().bottom) && void 0 !== JI ? JI : 0, ...HI.map((II => II.getBoundingClientRect().bottom)))), EI, uI)
        }
        uI.current = KI;
        const yI = setInterval(KI, HI);
        KI(), window.addEventListener("resize", KI);
        const cI = (0, EI.r)(mI.g, KI);
        return () => {
          uI.current = null, pI.disconnect(), clearInterval(yI), window.removeEventListener("resize", KI), cI()
        }
      }), [II, JI, iI, rI]), (0, pI.useLayoutEffect)((() => {
        var II;
        null === (II = uI.current) || void 0 === II || II.call(uI)
      }), [gI.top, gI.belowToasts]), gI
    }
  },
  42480: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => rI,
      i: () => mI
    });
    var pI = iI(66);

    function rI(II) {
      return gI(II, wI)
    }

    function mI(II) {
      return gI(II, MI)
    }

    function EI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, JI) {
      const [, iI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        if (0 === II) return;
        const pI = window.setInterval((() => {
          const pI = JI(II);
          iI((JI => (null === JI || void 0 === JI ? void 0 : JI.endsAt) === II && JI.value === pI ? JI : {
            endsAt: II,
            value: pI
          }))
        }), 250);
        return () => {
          window.clearInterval(pI)
        }
      }), [II, JI]), JI(II)
    }

    function wI(II) {
      return (II - performance.now()) / 1e3
    }

    function MI(II) {
      return Math.max(0, Math.ceil(wI(II)))
    }
  },
  42515: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    const pI = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function rI(II, JI, iI) {
      const rI = Math.abs(II - JI),
        mI = Date.now() - iI;
      for (const EI of pI)
        if (II < EI.maxDist) return rI >= EI.hardUpdateDist || mI > EI.timeBetweenSoftChecks && rI >= EI.softUpdateDist;
      return !1
    }
  },
  12267: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      g: () => rI
    });
    let pI = null;
    const rI = function(II) {
        const JI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pI = JI, () => {
          pI === JI && (pI = null)
        }
      },
      mI = () => {
        var II;
        return null !== (II = pI) && void 0 !== II && II.canCycle() ? pI.cycle : null
      }
  },
  67152: (II, JI, iI) => {
    function pI(II, JI, iI) {
      var pI;
      const {
        width: rI,
        height: mI
      } = iI, EI = null !== (pI = II.text) && void 0 !== pI ? pI : II, gI = (EI.x / 100 - .5) * rI, wI = (EI.y / 100 - .5) * mI, MI = rI / 2 - JI.x;
      if (null !== II.text && Math.abs(gI) <= MI && wI >= JI.top - mI / 2 && wI <= mI / 2 - JI.bottom) return {
        x: EI.x,
        y: EI.y
      };
      const uI = Math.min(0 === gI ? 1 / 0 : MI / Math.abs(gI), wI > 0 ? (mI / 2 - JI.bottom) / wI : wI < 0 ? (JI.top - mI / 2) / wI : 1 / 0);
      return !Number.isFinite(uI) || uI < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gI * uI / rI * 100,
        y: 50 + wI * uI / mI * 100
      }
    }
    iI.d(JI, {
      b: () => pI
    })
  },
  66827: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    const pI = 1e3;

    function rI(II, JI) {
      const iI = performance.now() + II;
      return 0 !== JI && Math.abs(iI - JI) < pI ? JI : iI
    }
  },
  67144: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI
    });
    var pI = iI(42515),
      rI = iI(1566),
      mI = iI(1612),
      EI = iI(66908),
      gI = iI(67152);
    class wI {
      constructor(II, JI) {
        var iI;
        this.classes = II, this.distanceKey = JI, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.De = !1, this.mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mq), null === (iI = window.visualViewport) || void 0 === iI || iI.addEventListener("resize", this.mq)
      }
      bindMarker(II) {
        const JI = this.refs.get(II);
        if (JI) return JI;
        const iI = JI => {
          var pI;
          null === (pI = this.markers.get(II)) || void 0 === pI || pI.stopObserving(), this.markers.delete(II), JI && !this.De ? (this.markers.set(II, this.mount(JI)), this.refs.set(II, iI)) : this.refs.delete(II)
        };
        return this.refs.set(II, iI), iI
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(II) {
        this.render = II
      }
      update(II, JI, iI, pI, rI) {
        const mI = this.markers.get(II);
        mI && (mI.target ??= [0, 0, 0], mI.target[0] = JI, mI.target[1] = iI, mI.target[2] = pI, this.place(mI), this.SJ(mI, rI && Math.hypot(JI - rI[0], iI - rI[1], pI - rI[2])))
      }
      toggleClass(II, JI, iI) {
        var pI;
        null === (pI = this.markers.get(II)) || void 0 === pI || pI.root.classList.toggle(JI, iI)
      }
      dispose() {
        var II;
        this.De = !0, window.removeEventListener("resize", this.mq), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", this.mq);
        for (const JI of this.markers.values()) JI.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(II) {
        const {
          render: JI,
          viewport: iI
        } = this;
        if (!JI || !II.target) return;
        const pI = (50 - JI.screenBandPct.y) / 100 * iI.height,
          rI = {
            x: II.halfSize.width + 8,
            top: II.halfSize.height + 8,
            bottom: II.halfSize.height + II.labelsBelow + pI
          },
          mI = JI.projectWorldPosToViewport(II.target),
          wI = null !== mI && void 0 !== mI ? mI : JI.projectWorldPosToScreenPos(II.target),
          MI = (0, gI.b)({
            x: wI.x,
            y: wI.y,
            text: mI
          }, rI, iI);
        (0, EI.c)(II.root, Math.round(100 * MI.x) / 100, Math.round(100 * MI.y) / 100)
      }
      SJ(II, JI) {
        if (null === JI) return void(null !== II.metres && (II.metres = null, II.distance.textContent = ""));
        const iI = Date.now();
        (null === II.metres || (0, pI.e)(JI, II.metres, II.metresShownAt)) && (II.metres = Math.round(JI), II.metresShownAt = iI, II.distance.textContent = (0, rI.x)(mI.i.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(II.metres)
        }))
      }
      mount(II) {
        const JI = {
            root: II,
            distance: II.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          iI = II.querySelector(`.${this.classes.labels}`),
          pI = new ResizeObserver((() => {
            JI.halfSize = {
              width: Math.max(II.offsetWidth, iI.offsetWidth) / 2,
              height: II.offsetHeight / 2
            }, JI.labelsBelow = iI.offsetTop + iI.offsetHeight - II.offsetHeight, this.place(JI)
          }));
        return pI.observe(II, {
          box: "border-box"
        }), pI.observe(iI, {
          box: "border-box"
        }), JI.stopObserving = () => {
          pI.disconnect()
        }, JI
      }
    }
  },
  67135: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => MJ
    });
    const pI = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var rI = iI(66),
      mI = iI(4411),
      EI = iI(67137),
      gI = iI(43099),
      wI = iI(42491),
      MI = iI(2421),
      uI = iI(19);
    const xI = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const kI = 32;

    function eI(II, JI, iI, pI) {
      return {
        tag: "line",
        attrs: {
          x1: II,
          y1: JI,
          x2: iI,
          y2: pI,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function PI(II) {
      return {
        tag: "circle",
        attrs: {
          cx: kI,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kI,
          r: II,
          class: "Fill"
        }
      }
    }

    function DI(II, JI) {
      return {
        tag: "path",
        attrs: {
          d: II,
          "stroke-width": JI
        }
      }
    }

    function LI(II, JI, iI) {
      return {
        tag: "circle",
        attrs: {
          cx: kI,
          cy: kI,
          r: II,
          "stroke-width": JI,
          class: iI
        }
      }
    }

    function XI(II, JI, iI) {
      return {
        tag: "text",
        attrs: {
          x: II,
          y: JI,
          class: "Fill Label"
        },
        text: iI
      }
    }
    const HI = {
      pistol: II => [eI(kI, kI - II - 5, kI, kI - II), eI(kI - II - 5, kI, kI - II, kI), eI(kI + II, kI, kI + II + 5, kI), PI(1.4)],
      rifle: II => [eI(kI, kI - II - 8, kI, kI - II), eI(kI, kI + II, kI, kI + II + 8), eI(kI - II - 8, kI, kI - II, kI), eI(kI + II, kI, kI + II + 8, kI), PI(1)],
      smg: II => {
        const JI = Math.PI / 2,
          iI = [];
        for (let EI = 0; EI < 4; EI++) iI.push((rI = EI * JI + .35, mI = (EI + 1) * JI - .35, DI(`M${kI+(pI=6+II)*Math.cos(rI)} ${kI+pI*Math.sin(rI)} A${pI} ${pI} 0 0 1 ${kI+pI*Math.cos(mI)} ${kI+pI*Math.sin(mI)}`, 2)));
        var pI, rI, mI;
        return [...iI, PI(1.4)]
      },
      shotgun: II => [LI(II, 3, "Ring Outline"), LI(II, 1.5, "Ring")],
      marksman: II => [DI(`M${26-II/2} ${39+II/2} L32 33 L${38+II/2} ${39+II/2}`, 2), eI(14 - II, kI, 24 - II, kI, 1.5), eI(40 + II, kI, 50 + II, kI, 1.5), eI(14 - II, 30, 14 - II, 34, 1.5), eI(50 + II, 30, 50 + II, 34, 1.5)],
      machineGun: II => {
        const JI = 10 + II,
          iI = [];
        for (const [pI, rI] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) iI.push(DI(`M${kI+pI*JI} ${kI+rI*(JI-5)} L${kI+pI*JI} ${kI+rI*JI} L${kI+pI*(JI-5)} ${kI+rI*JI}`, 2));
        return [...iI, eI(kI, 28, kI, 36, 1.5), eI(28, kI, 36, kI, 1.5)]
      },
      launcher: () => [eI(14, 30, 50, 30, 1.5), eI(kI, 24, kI, 52, 1.5), eI(28, 38, 36, 38, 1.5), eI(29, 44, 35, 44, 1.5), eI(30, 50, 34, 50, 1.5), XI(38, 40, "100"), XI(37, 46, "200"), PI(1.4, 30)],
      melee: () => [DI("M32 26 L38 32 L32 38 L26 32 Z", 1.5), PI(1.2)],
      throwable: () => [PI(1.6)]
    };

    function qI(II) {
      let {
        tag: JI,
        attrs: iI,
        text: pI
      } = II, rI = `<${JI}`;
      for (const [mI, EI] of Object.entries(iI)) rI += ` ${mI}="${EI}"`;
      return void 0 === pI ? `${rI}/>` : `${rI}>${pI}</${JI}>`
    }
    class hI {
      constructor(II, JI) {
        this.api = II, this.localPlayerId = JI, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = II => {
          this.element = II, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, II && !this.enabled && (II.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, MI.getRemInPx)()))
        }, this.tokens = [uI.p.subscribe("aimingOverlay", (II => {
          this.sniperOverlay = "sniper" === II
        })), uI.p.subscribe("mouseState", (II => {
          let {
            isDown: JI
          } = II;
          this.mouseDown = JI
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Iy(II) {
        II !== this.enabled && (this.enabled = II, this.drawnVisible = null, II || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(II, JI) {
        var iI, pI;
        if (!this.enabled) return;
        const {
          api: rI
        } = this, mI = rI.isAlive(this.localPlayerId) && null !== (iI = null === (pI = rI.eT(this.localPlayerId)) || void 0 === pI ? void 0 : pI.name) && void 0 !== iI ? iI : null, EI = (gI = mI) && xI[gI] || null;
        var gI;
        if (this.setOwnsCrosshair(null !== EI), !this.element) return;
        const wI = rI.getHeldGunInaccuracy(),
          MI = null !== wI,
          uI = null !== EI && !this.sniperOverlay && rI.isCrosshairShown();
        if (uI !== this.drawnVisible && (this.drawnVisible = uI, this.element.style.display = uI ? "block" : "none"), !uI) return;
        const kI = MI ? function(II) {
            return "launcher" === II || "melee" === II || "throwable" === II ? "none" : "shotgun" === II ? "cone" : "offset"
          }(EI) : "none",
          eI = null !== wI && void 0 !== wI ? wI : 0;
        "cone" === kI ? this.drawCone(EI, this.coneRadiusVh(eI, JI) * this.gapPerVh, II) : (this.coneDrawn = !1, this.draw(EI, "none" === kI ? 2 : this.offsetGap(eI)));
        const PI = !MI && this.mouseDown;
        PI !== this.drawnPressed && (this.drawnPressed = PI, this.element.classList.toggle("Pressed", PI))
      }
      dispose() {
        for (const II of this.tokens) uI.p.unsubscribe(II);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(II, JI) {
        var iI, pI;
        II !== this.drawnFamily ? (this.drawnFamily = II, this.drawnGap = JI, this.element.innerHTML = function(II, JI) {
          return `<svg viewBox="0 0 64 64">${HI[II](JI).map(qI).join("")}</svg>`
        }(II, JI), this.shapes = Array.from(null !== (iI = null === (pI = this.element.firstElementChild) || void 0 === pI ? void 0 : pI.children) && void 0 !== iI ? iI : [])) : JI !== this.drawnGap && (this.drawnGap = JI, function(II, JI, iI) {
          const pI = HI[JI](iI);
          for (let rI = 0; rI < pI.length; rI++)
            for (const [JI, iI] of Object.entries(pI[rI].attrs)) {
              const pI = String(iI);
              II[rI].getAttribute(JI) !== pI && II[rI].setAttribute(JI, pI)
            }
        }(this.shapes, II, JI))
      }
      drawCone(II, JI, iI) {
        II === this.drawnFamily && this.coneDrawn ? this.shownRadius += (JI - this.shownRadius) * (1 - Math.exp(-iI / 80)) : this.shownRadius = JI, this.coneDrawn = !0, this.draw(II, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(II, JI) {
        if (!(JI > 0)) return 1;
        const iI = II * gI.g / 2;
        return Math.max(50 * Math.tan(iI) / JI, 1)
      }
      offsetGap(II) {
        const JI = 2 + ((0, wI.g)(II) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * JI) / 2)
      }
      setOwnsCrosshair(II) {
        II !== this.ownsCrosshair && (this.ownsCrosshair = II, document.body.classList.toggle("FrontlineCustomCrosshair", II))
      }
    }
    var ZI = iI(1427),
      KI = iI.n(ZI),
      yI = iI(42458),
      cI = iI(42503),
      nI = iI(1566),
      CI = iI(2002),
      FI = iI(42480),
      NI = iI(67139),
      AI = iI(66827);
    const VI = "frontlineHudChanged",
      bI = "frontlineScoreboardChanged";
    class WI {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      jx(II) {
        this.wire = II, uI.p.Mx(VI, II, !0)
      }
      receiveScoreboard(II) {
        const JI = "scoreboard" === II[0] ? (0, AI.b)(II[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: II,
          endsAt: JI
        }, uI.p.Mx(bI, this.scoreboard, !0)
      }
    }
    var GI = iI(1453);
    const jI = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function oI(II) {
      let {
        className: JI,
        point: iI
      } = II;
      const [pI, rI, mI, EI, gI, wI] = iI;
      return (0, GI.jsxs)("div", {
        className: KI()(JI, `Owner-${rI||"None"}`, `Leader-${EI||"None"}`, {
          Contested: gI,
          Here: wI
        }),
        children: [(0, GI.jsx)("span", {
          className: "FrontlinePointLetter",
          children: pI
        }), (0, GI.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${mI}%`
          }
        })]
      })
    }
    const fI = (0, rI.memo)((function(II) {
        let {
          points: JI,
          markers: iI
        } = II;
        const {
          t: pI
        } = (0, nI.D)();
        return JI ? (0, GI.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: JI.map((II => {
            const [JI, , , , , , , rI] = II;
            return (0, GI.jsxs)("div", {
              ref: iI.points.bindMarker(JI),
              className: "FrontlinePointMarker",
              children: [(0, GI.jsx)(oI, {
                className: "FrontlinePointMarkerTile",
                point: II
              }), (0, GI.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [rI && (0, GI.jsx)("span", {
                  className: KI()("FrontlinePointMarkerHomeTurf", `Team-${rI}`),
                  children: pI("frontlineHud:homeTurf", {
                    team: pI(jI[rI])
                  })
                }), (0, GI.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, JI)
          }))
        }) : null
      })),
      sI = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      tI = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function SI(II) {
      let {
        hud: JI,
        crosshair: iI,
        damage: pI,
        markers: rI
      } = II;
      const mI = (0, CI.h)(VI, JI.getWire()),
        EI = (0, CI.h)(bI, JI.getScoreboard());
      return (0, GI.jsxs)(GI.Fragment, {
        children: [(0, GI.jsx)(NI.e, {
          controller: pI
        }), (0, GI.jsx)(fI, {
          points: "scoreboard" === EI.wire[0] ? EI.wire[6] : null,
          markers: rI
        }), (0, GI.jsx)(dI, {
          view: EI
        }), (0, GI.jsx)("div", {
          className: "FrontlineReticle",
          ref: iI.bindElement
        }), (0, GI.jsx)(yI.f, {
          children: (0, GI.jsx)(TI, {
            wire: mI
          })
        })]
      })
    }
    const TI = (0, rI.memo)((function(II) {
        let {
          wire: JI
        } = II;
        const {
          t: iI
        } = (0, nI.D)();
        if ("capture" === JI[0]) {
          const [, II, pI, rI, mI, EI, gI] = JI, wI = Math.round(rI / 100 * 24);
          return (0, GI.jsxs)("div", {
            className: KI()("FrontlinePlate", `Status-${pI}`, `Leader-${mI||"None"}`),
            children: [(0, GI.jsx)(RI, {}), (0, GI.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, GI.jsx)("span", {
                className: "FrontlineObjective",
                children: II
              }), (0, GI.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, GI.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: iI("frontlineHud:objective", {
                    point: II,
                    friendly: EI,
                    enemy: gI
                  })
                }), (0, GI.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: iI(sI[pI])
                })]
              }), (0, GI.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(rI).padStart(3, "0"), (0, GI.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, GI.jsx)(OI, {
              segments: 24,
              lit: wI
            })]
          })
        }
        if ("alert" === JI[0]) {
          const [, II, pI, rI] = JI;
          return (0, GI.jsxs)("div", {
            className: KI()("FrontlinePlate", "FrontlineAlert", `Tone-${rI}`),
            children: [(0, GI.jsx)(RI, {}), (0, GI.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: iI(tI[II])
            }), (0, GI.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: pI
            })]
          })
        }
        return null
      })),
      dI = (0, rI.memo)((function(II) {
        let {
          view: JI
        } = II;
        const {
          t: iI
        } = (0, nI.D)(), pI = (0, rI.useRef)(null), mI = function(II, JI) {
          const [iI, pI] = (0, rI.useState)(!1);
          return (0, rI.useLayoutEffect)((() => {
            const JI = II.current;
            if (!JI) return;
            const iI = document.querySelector(`.${cI.p}`),
              rI = document.querySelector(`.${cI.q}`),
              mI = () => {
                var II;
                const mI = JI.querySelector(".FrontlineTeamTrack"),
                  EI = (0, MI.getRemInPx)(),
                  gI = JI.getBoundingClientRect().width - 2 * (null !== (II = null === mI || void 0 === mI ? void 0 : mI.getBoundingClientRect().width) && void 0 !== II ? II : 0),
                  wI = window.innerWidth / 2,
                  uI = iI ? iI.getBoundingClientRect().right : 0,
                  xI = rI ? rI.getBoundingClientRect().left : window.innerWidth,
                  kI = Math.min(wI - uI, xI - wI) - cI.n - gI / 2,
                  eI = kI < 6 * EI,
                  PI = eI ? (window.innerWidth - gI) / 2 - cI.n : kI;
                JI.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(PI,14*EI)))}px`), pI(eI)
              };
            mI();
            const EI = new ResizeObserver(mI);
            for (const II of [JI, iI, rI]) II && EI.observe(II);
            return window.addEventListener("resize", mI), () => {
              EI.disconnect(), window.removeEventListener("resize", mI)
            }
          }), [II, JI]), iI
        }(pI, "scoreboard" === JI.wire[0]);
        if ("scoreboard" !== JI.wire[0]) return null;
        const [, EI, gI, wI, uI, , xI] = JI.wire, kI = "Red" === EI ? "Blue" : "Red";
        return (0, GI.jsxs)("div", {
          className: KI()("FrontlineScoreboardContainer", {
            Below: mI
          }),
          children: [(0, GI.jsxs)("div", {
            ref: pI,
            className: "FrontlineScoreboard",
            children: [(0, GI.jsx)(RI, {}), (0, GI.jsx)(aI, {
              team: EI,
              tickets: gI,
              goal: uI,
              side: "Friendly"
            }), (0, GI.jsx)("div", {
              className: "FrontlinePoints",
              children: xI.map((II => (0, GI.jsx)(oI, {
                className: "FrontlinePoint",
                point: II
              }, II[0])))
            }), (0, GI.jsx)(aI, {
              team: kI,
              tickets: wI,
              goal: uI,
              side: "Enemy"
            })]
          }), (0, GI.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, GI.jsx)(YI, {
              endsAt: JI.endsAt
            }), (0, GI.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: iI("frontlineHud:ticketGoal", {
                goal: uI
              })
            })]
          })]
        })
      }));

    function aI(II) {
      let {
        team: JI,
        tickets: iI,
        goal: pI,
        side: rI
      } = II;
      const {
        t: mI
      } = (0, nI.D)(), EI = String(iI).padStart(3, "0"), gI = EI.search(/[1-9]/), wI = -1 === gI ? EI : EI.slice(0, gI), MI = Math.min(20, Math.floor(iI / pI * 20));
      return (0, GI.jsxs)("div", {
        className: KI()("FrontlineTeamScore", rI, `Team-${JI}`),
        children: [(0, GI.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, GI.jsx)("span", {
            className: "Lead",
            children: wI
          }), -1 !== gI && EI.slice(gI)]
        }), (0, GI.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, GI.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: mI(jI[JI])
          }), (0, GI.jsx)(OI, {
            segments: 20,
            lit: MI
          })]
        })]
      })
    }

    function OI(II) {
      let {
        segments: JI,
        lit: iI
      } = II;
      return (0, GI.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: JI
        }, ((II, JI) => (0, GI.jsx)("i", {
          className: KI()({
            Lit: JI < iI
          })
        }, JI)))
      })
    }

    function YI(II) {
      let {
        endsAt: JI
      } = II;
      const iI = (0, FI.i)(JI);
      return (0, GI.jsx)("div", {
        className: KI()("FrontlineClock", {
          Urgent: iI <= 60
        }),
        children: (0, FI.d)(iI)
      })
    }

    function RI() {
      return (0, GI.jsxs)(GI.Fragment, {
        children: [(0, GI.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, GI.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var QI = iI(67144);
    class UI {
      constructor(II) {
        this.hud = II, this.points = new QI.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(II, JI) {
        this.points.setRender(II);
        const iI = this.hud.getScoreboard().wire;
        if ("scoreboard" === iI[0] && this.points.hasMarkers())
          for (const [pI, , , , , , rI] of iI[6]) rI && this.points.update(pI, rI[0], rI[1] + 2.5, rI[2], JI)
      }
    }
    var lI = iI(9572),
      vI = iI(5022);
    const zI = "frontlineRoundEndChanged";
    class BI {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      jx(II) {
        const JI = "roundEnd" === II[0] ? performance.now() + II[5] : 0;
        this.view = {
          wire: II,
          key: this.view.key + 1,
          endsAt: JI
        }, uI.p.Mx(zI, this.view, !0)
      }
    }
    var IJ = iI(4096);
    const JJ = (0, rI.lazy)((() => (0, vI.b)(Promise.all([iI.e(325), iI.e(295)]).then((() => iI(69280))), (II => II.FrontlineMvpLineup)))),
      iJ = [4800, 4e3, 3200],
      pJ = [1, 0, 2],
      rJ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      mJ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function EJ(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, CI.h)(zI, JI.getView()),
        pI = (0, FI.g)(iI.endsAt);
      return "roundEnd" !== iI.wire[0] || 1e3 * pI < -2e3 ? null : (0, GI.jsx)(gJ, {
        wire: iI.wire,
        secondsLeft: Math.max(0, Math.ceil(pI))
      }, iI.key)
    }
    const gJ = (0, rI.memo)((function(II) {
      let {
        wire: JI,
        secondsLeft: iI
      } = II;
      const {
        t: mI
      } = (0, nI.D)();
      (0, rI.useEffect)((() => (0, IJ.d)()), []);
      const [, EI, gI, wI, MI, , uI, xI] = JI, kI = (0, rI.useMemo)((() => pJ.filter((II => II < xI.length))), [xI]), eI = (0, rI.useMemo)((() => kI.map((II => {
        const [, , , , , JI, iI] = xI[II];
        return {
          cosmetics: pI.map(((II, iI) => [II, JI[iI]])),
          size: 0 === II ? 1.15 : .85,
          heldGun: {
            name: iI,
            aimed: 0 === II
          },
          showAfterMs: iJ[II]
        }
      }))), [xI, kI]);
      return (0, GI.jsxs)("div", {
        className: KI()("FrontlineRoundEnd", `Result-${EI}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, GI.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, GI.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, GI.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, GI.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, GI.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (PI = mI(rJ[EI]), /\p{Script=Arabic}/u.test(PI) ? [PI] : (0, lI.b)(PI)).map(((II, JI) => (0, GI.jsx)("span", {
              style: {
                "--letter": JI
              },
              children: II
            }, JI)))]
          }), (0, GI.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [gI && "victory" === EI && (0, GI.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: mI("frontlineRoundEnd:comeback")
            }), (0, GI.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, GI.jsx)("b", {
                className: "Friendly",
                children: wI
              }), " \u2013 ", (0, GI.jsx)("b", {
                className: "Enemy",
                children: MI
              })]
            })]
          })]
        }), kI.length > 0 && (0, GI.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": kI.length
          },
          children: [(0, GI.jsx)(rI.Suspense, {
            fallback: null,
            children: (0, GI.jsx)(JJ, {
              className: "FrontlineRoundEndLineup",
              players: eI
            })
          }), kI.map((II => (0, GI.jsx)(wJ, {
            mvp: xI[II],
            place: II
          }, II)))]
        }), (0, GI.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: mI("frontlineRoundEnd:nextFront", {
            map: uI,
            seconds: String(iI)
          })
        })]
      });
      var PI
    }));

    function wJ(II) {
      let {
        mvp: JI,
        place: iI
      } = II;
      const {
        t: pI
      } = (0, nI.D)(), [rI, mI, EI, gI, wI] = JI, [MI, uI] = pI(function(II, JI) {
        return 1 === JI && "damage" !== II ? `frontlineRoundEnd:${II}One` : `frontlineRoundEnd:${II}`
      }(EI, gI), {
        name: "\0",
        count: gI.toLocaleString()
      }).split("\0");
      return (0, GI.jsxs)("div", {
        className: KI()("FrontlineMvpCard", `Place-${iI+1}`, `Team-${mI}`),
        style: {
          "--revealMs": `${iJ[iI]}ms`
        },
        children: [(0, GI.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, GI.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, GI.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: pI(mJ[iI])
        }), (0, GI.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [MI, (0, GI.jsx)("span", {
            className: "FrontlineMvpName",
            children: rI
          }), uI]
        }), (0, GI.jsx)("div", {
          className: "FrontlineMvpKit",
          children: wI
        })]
      })
    }
    const MJ = function(II, JI, iI, pI) {
      let {
        localPlayerId: gI
      } = pI;
      const wI = new WI,
        MI = new BI;
      let uI = null,
        xI = null,
        kI = null,
        eI = null,
        PI = null,
        DI = [!1, !1];
      const LI = () => {
        var II, JI;
        const [iI, pI] = DI;
        null === (II = xI) || void 0 === II || II.Iy(!iI), null === (JI = kI) || void 0 === JI || JI.Iy(!pI)
      };
      return {
        onCreate: II => {
          uI = II, xI = new hI(II, gI), kI = new EI.c(II, gI), eI = new UI(wI), LI(), PI = (0, mI.S)((0, rI.createElement)(rI.Fragment, null, (0, rI.createElement)(SI, {
            hud: wI,
            crosshair: xI,
            damage: kI,
            markers: eI
          }), (0, rI.createElement)(EJ, {
            controller: MI
          })))
        },
        onClose: () => {
          var II, JI, iI, pI;
          null === (II = PI) || void 0 === II || II(), null === (JI = xI) || void 0 === JI || JI.dispose(), xI = null, null === (iI = kI) || void 0 === iI || iI.dispose(), kI = null, null === (pI = eI) || void 0 === pI || pI.points.dispose(), eI = null, uI = null
        },
        onAfterRender: (II, JI) => {
          var iI, pI, rI, mI, EI;
          null === (iI = xI) || void 0 === iI || iI.frame(II, JI.tanHalfFovY), null === (pI = kI) || void 0 === pI || pI.frame(JI.cameraHeading), null === (rI = eI) || void 0 === rI || rI.frame(JI, null !== (mI = null === (EI = uI) || void 0 === EI ? void 0 : EI.getPositionView(gI)) && void 0 !== mI ? mI : null)
        },
        onReceivedMessageFromServer: (II, JI) => {
          "frontlineHud" === II ? wI.jx(JI) : "frontlineScoreboard" === II ? wI.receiveScoreboard(JI) : "frontlineRoundEnd" === II ? MI.jx(JI) : "frontlinePrefs" === II && (DI = JI, LI())
        }
      }
    }
  },
  67139: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI
    });
    var pI = iI(66),
      rI = iI(1453);
    const mI = (0, pI.memo)((function(II) {
      let {
        controller: JI
      } = II;
      return (0, rI.jsxs)("div", {
        className: "DamageFeedback",
        ref: JI.bindElement,
        children: [(0, rI.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, rI.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, rI.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  67137: (II, JI, iI) => {
    iI.d(JI, {
      c: () => MI
    });
    var pI = iI(4389),
      rI = iI(19);
    const mI = "DamageFeedbackArcsShown",
      EI = "DamageFeedbackLowShown",
      gI = .45,
      wI = .2;
    class MI {
      constructor(II, JI) {
        let {
          arcs: iI = !0,
          edgeGlow: pI = !0,
          lowHealthShade: mI = !0,
          enabled: EI = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = II, this.localPlayerId = JI, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.am = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = II => {
          var JI, iI;
          this.clearHits(), this.root = II, this.lowLayer = null !== (JI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== JI ? JI : null, this.arcLayer = null !== (iI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackArcs")) && void 0 !== iI ? iI : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: iI,
          edgeGlow: pI,
          lowHealthShade: mI
        }, this.enabled = EI, this.token = rI.p.subscribe("damagedByOtherPlayer", (II => {
          let {
            direction: JI,
            Tm: iI
          } = II;
          this.onHurt(JI, iI)
        })), this.syncHealth(), this.showBodyClasses()
      }
      Iy(II) {
        II !== this.enabled && (this.enabled = II, this.showBodyClasses(), II || this.clearHits(), this.showRoot())
      }
      frame(II) {
        this.syncHealth(), this.cameraHeading = II;
        for (const JI of this.arcs) this.drawArcAngle(JI)
      }
      dispose() {
        rI.p.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(mI, EI)
      }
      showBodyClasses() {
        document.body.classList.toggle(mI, this.enabled && this.parts.arcs), document.body.classList.toggle(EI, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var II;
        const JI = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.watchingId) && void 0 !== II ? II : null;
        iI !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = iI);
        const rI = (0, pI.e)(JI, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          mI = (0, pI.e)(JI, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          EI = (0, pI.e)(JI, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(rI, this.readHealth) && Object.is(mI, this.readShield) && Object.is(EI, this.readMaxHealth)) return;
        if (this.readHealth = rI, this.readShield = mI, this.readMaxHealth = EI, null === rI || void 0 === rI || !EI) return this.lastHealthPool = null, this.maxHealth = null, this.am = 1, this.dead = !1, void this.drawLow();
        const gI = rI + (null !== mI && void 0 !== mI ? mI : 0);
        if (null !== this.lastHealthPool && gI < this.lastHealthPool) {
          const II = performance.now(),
            JI = (this.lastHealthPool - gI) / EI;
          this.lastDrop = II - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + JI,
            at: this.lastDrop.at
          } : {
            frac: JI,
            at: II
          }
        }
        this.dead = rI <= 0, this.dead && this.clearHits(), this.lastHealthPool = gI, this.maxHealth = EI, this.am = rI > 0 ? rI / EI : 1, this.drawLow()
      }
      onHurt(II, JI) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const iI = Math.min(1, this.takeDamageFrac(JI) / .3);
        null !== II && this.parts.arcs && this.showArc(II, iI), this.parts.edgeGlow && this.flashEdge(null === II ? null : II - this.cameraHeading, .4 + .6 * iI)
      }
      takeDamageFrac(II) {
        if (void 0 !== II && this.maxHealth) return II / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: JI
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, JI
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const II = xI((gI - this.am) / .25),
          JI = xI((wI - this.am) / .15000000000000002),
          iI = this.am < gI;
        this.lowLayer.classList.toggle("Active", iI), this.lowLayer.classList.toggle("Critical", this.am < wI), this.lowLayer.style.opacity = String(iI ? .55 + .3 * II + .15 * JI : 0)
      }
      showArc(II, JI) {
        var iI, pI;
        if (!this.arcLayer) return;
        let rI = this.arcs.find((JI => uI(JI.direction, II) < .6));
        if (!rI) {
          const JI = document.createElement("div");
          JI.className = "DamageFeedbackArc", JI.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(JI), rI = {
            element: JI,
            direction: II,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(rI)
        }
        rI.direction = II, this.drawArcAngle(rI);
        const mI = rI.fade ? Number(getComputedStyle(rI.element).opacity) : 0;
        null === (iI = rI.fade) || void 0 === iI || iI.cancel(), null === (pI = rI.pop) || void 0 === pI || pI.cancel(), rI.element.style.opacity = "1";
        const EI = rI.element.animate([{
          opacity: mI
        }, {
          opacity: 1
        }], 144);
        rI.fade = EI, rI.pop = rI.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * JI
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gI = rI;
        EI.onfinish = () => {
          if (gI.fade !== EI) return;
          const II = gI.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          II.startTime = EI.startTime, gI.fade = II, II.onfinish = () => {
            gI.fade === II && (gI.element.remove(), kI(this.arcs, gI))
          }
        }
      }
      drawArcAngle(II) {
        const JI = II.direction - this.cameraHeading;
        (null === II.drawnAngle || Math.abs(JI - II.drawnAngle) > .005) && (II.drawnAngle = JI, II.element.style.rotate = `${JI}rad`)
      }
      flashEdge(II, JI) {
        var iI, pI, rI;
        if (!this.root) return;
        let mI = this.flashes.find((JI => null === JI.angle || null === II ? JI.angle === II : uI(JI.angle, II) < .5));
        if (!mI) {
          const JI = document.createElement("div");
          JI.className = "DamageFeedbackFlash";
          const iI = JI.appendChild(document.createElement("div"));
          iI.className = "DamageFeedbackFlashGlow", this.root.insertBefore(JI, this.arcLayer), mI = {
            element: JI,
            glow: iI,
            angle: II,
            level: 0,
            animation: null
          }, this.flashes.push(mI)
        }
        const EI = null === (iI = mI.animation) || void 0 === iI || null === (pI = iI.effect) || void 0 === pI ? void 0 : pI.getComputedTiming().progress,
          gI = null === EI || void 0 === EI ? 0 : mI.level * (1 - EI);
        mI.level = Math.min(1, Math.max(JI, gI + .6 * JI)), mI.angle = II;
        const {
          x: wI,
          y: MI,
          rx: xI,
          ry: eI
        } = function(II, JI) {
          const iI = window.innerWidth,
            pI = window.innerHeight;
          if (null === II) return {
            x: iI / 2,
            y: pI / 2,
            rx: 0,
            ry: 0
          };
          const rI = Math.sin(II),
            mI = -Math.cos(II),
            EI = iI / 2 / Math.max(1e-6, Math.abs(rI)),
            gI = pI / 2 / Math.max(1e-6, Math.abs(mI)),
            wI = Math.min(EI, gI),
            MI = Math.round(iI / 2 + rI * wI),
            uI = Math.round(pI / 2 + mI * wI),
            xI = pI / 100 * (.85 + .25 * JI),
            kI = EI <= gI,
            eI = Math.round((kI ? 30 : 74) * xI),
            PI = Math.round((kI ? 58 : 26) * xI);
          return {
            x: MI,
            y: uI,
            rx: eI,
            ry: PI
          }
        }(II, mI.level), {
          style: PI
        } = mI.glow;
        mI.glow.classList.toggle("Everywhere", null === II), PI.setProperty("--glowX", `${wI}px`), PI.setProperty("--glowY", `${MI}px`), PI.setProperty("--glowRx", `${xI}px`), PI.setProperty("--glowRy", `${eI}px`), mI.element.style.transformOrigin = `${wI}px ${MI}px`, null === (rI = mI.animation) || void 0 === rI || rI.cancel();
        const DI = mI.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: mI.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * mI.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * mI.level
        });
        mI.animation = DI;
        const LI = mI;
        DI.onfinish = () => {
          LI.animation === DI && (LI.element.remove(), kI(this.flashes, LI))
        }
      }
      clearHits() {
        for (const pI of this.arcs) {
          var II, JI;
          null === (II = pI.fade) || void 0 === II || II.cancel(), pI.fade = null, null === (JI = pI.pop) || void 0 === JI || JI.cancel(), pI.element.remove()
        }
        this.arcs.length = 0;
        for (const pI of this.flashes) {
          var iI;
          null === (iI = pI.animation) || void 0 === iI || iI.cancel(), pI.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function uI(II, JI) {
      return Math.abs(Math.atan2(Math.sin(II - JI), Math.cos(II - JI)))
    }

    function xI(II) {
      return Math.max(0, Math.min(1, II))
    }

    function kI(II, JI) {
      const iI = II.indexOf(JI); - 1 !== iI && II.splice(iI, 1)
    }
  },
  9572: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    const pI = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function rI(II) {
      return null === pI ? Array.from(II) : Array.from(pI.segment(II), (II => {
        let {
          segment: JI
        } = II;
        return JI
      }))
    }
  },
  66908: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI,
      g: () => mI
    });
    const pI = new WeakMap;

    function rI(II) {
      let JI = pI.get(II);
      return JI || (JI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, pI.set(II, JI)), JI
    }

    function mI(II, JI) {
      const iI = rI(II);
      iI.hidden !== JI && (iI.hidden = JI, II.hidden = JI)
    }

    function EI(II, JI, iI) {
      const pI = rI(II);
      pI.x === JI && pI.y === iI || (pI.x = JI, pI.y = iI, II.style.translate = `${JI}vw ${iI}vh`)
    }
  },
  43125: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);