export const id = 215;
export const ids = [215];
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
  66766: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      c: () => EI,
      g: () => gI,
      k: () => MI,
      l: () => xI,
      p: () => kI,
      q: () => uI
    });
    const pI = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rI = [0, 1, 2, 0, 2, 3],
      mI = [4, 5];

    function EI(II, JI, iI, pI, rI) {
      for (let EI = 0; EI < 6; EI++) mI.includes(EI) === rI && eI(II, JI, iI, pI, EI)
    }

    function gI(II, JI, iI, pI) {
      for (let rI = 0; rI < 6; rI++) eI(II, JI, iI, pI, rI)
    }

    function wI(II, JI, iI, pI, rI) {
      for (let mI = 0; mI < 3; mI++) {
        const [EI, wI] = [(mI + 1) % 3, (mI + 2) % 3];
        for (const MI of [-1, 1])
          for (const uI of [-1, 1]) {
            const xI = [iI[0], iI[1], iI[2]];
            xI[EI] += MI * pI[EI] / 2, xI[wI] += uI * pI[wI] / 2;
            const kI = [rI, rI, rI];
            kI[mI] = pI[mI] + rI, gI(II, JI, xI, kI)
          }
      }
    }

    function MI(II, JI, iI, mI, EI) {
      for (let gI = 0; gI < 6; gI++)
        for (const wI of [0, 1]) {
          const [MI, uI, xI] = [wI + 2, wI + 1, (wI + 3) % 4], kI = II.length / 3;
          for (const [JI, rI] of [
              [wI, uI],
              [MI, uI],
              [MI, xI],
              [wI, xI]
            ])
            for (let wI = 0; wI < 3; wI++) {
              const MI = pI[3 * (4 * gI + JI) + wI],
                uI = pI[3 * (4 * gI + rI) + wI];
              II.push((MI + (uI - MI) * EI) * mI / 2 + iI[wI])
            }
          for (const II of rI) JI.push(kI + II)
        }
    }

    function uI(II, JI, iI) {
      const pI = [JI[0] - II[0], JI[1] - II[1], JI[2] - II[2]],
        rI = [(II[0] + JI[0]) / 2, (II[1] + JI[1]) / 2, (II[2] + JI[2]) / 2],
        mI = [];
      for (let EI = 0; EI < 3; EI++) {
        const gI = (EI + 1) % 3,
          wI = (EI + 2) % 3;
        for (const MI of [II[gI], JI[gI]])
          for (const uI of [II[wI], JI[wI]]) {
            const II = [0, 0, 0],
              JI = [iI, iI, iI];
            II[EI] = rI[EI], JI[EI] = pI[EI] + iI, II[gI] = MI, II[wI] = uI, mI.push([II, JI])
          }
      }
      return mI
    }

    function xI(II, JI, iI) {
      const pI = JI[0][0],
        rI = [],
        mI = [];
      for (const [EI, wI] of JI) gI(rI, mI, [EI[0] - pI[0], EI[1] - pI[1], EI[2] - pI[2]], wI);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function kI(II, JI, iI, pI) {
      const rI = [],
        mI = [];
      for (const [EI, wI, MI, uI, xI, kI] of JI) gI(rI, mI, [uI + .5, xI + .5, kI + .5], [EI, wI, MI]);
      return II.createGameMesh({
        positions: rI,
        indices: mI
      }, iI, pI)
    }

    function eI(II, JI, iI, mI, EI) {
      let [gI, wI, MI] = iI, [uI, xI, kI] = mI;
      const eI = II.length / 3;
      for (let rI = 4 * EI; rI < 4 * EI + 4; rI++) II.push(pI[3 * rI] * uI / 2 + gI, pI[3 * rI + 1] * xI / 2 + wI, pI[3 * rI + 2] * kI / 2 + MI);
      for (const pI of rI) JI.push(eI + pI)
    }
  },
  66913: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(66908);
    const rI = 5,
      mI = [0, 0, 0],
      EI = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function gI(II, JI, iI, gI, wI, MI) {
      let [uI, xI, kI] = gI;
      const eI = (uI + .5 - iI[0]) ** 2 + (xI - iI[1]) ** 2 + (kI + .5 - iI[2]) ** 2;
      let PI = null;
      eI <= MI ** 2 && (mI[0] = uI + .5, mI[1] = xI + wI, mI[2] = kI + .5, PI = JI.projectWorldPosToViewport(mI));
      const DI = null !== PI && PI.x > -rI && PI.x < 100 + rI && PI.y > -rI && PI.y < 100 + rI;
      return (0, pI.g)(II, !DI), DI ? (EI.x = PI.x, EI.y = PI.y, EI.distSq = eI, EI) : null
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
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);