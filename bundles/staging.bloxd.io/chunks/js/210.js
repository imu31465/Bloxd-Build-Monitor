export const id = 210;
export const ids = [210];
export const modules = {
  42121: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      c: () => BD,
      g: () => eD,
      k: () => SD,
      o: () => tD,
      r: () => LD,
      s: () => GD
    });
    var kD = FD(38704),
      sD = FD(4181),
      UD = FD(4184),
      xD = FD(11924),
      dD = FD(1855),
      uD = FD(41707),
      pD = FD(66),
      zD = FD(84),
      jD = FD(1349);

    function tD() {
      var DD;
      return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
        children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function eD(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      (0, dD.i)(sD.e, (0, sD.y)());
      const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
      return (0, pD.useEffect)((() => {
        var DD;
        FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
      }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
        showing: FD,
        globallyUniqueKey: "clientGameMenu",
        children: null === uD || void 0 === uD ? void 0 : uD.content
      })
    }
    const yD = new Map;

    function hD(DD) {
      let JD = yD.get(DD);
      return JD || (JD = new uD.c, yD.set(DD, JD)), JD
    }

    function rD(DD) {
      let {
        placement: JD = "bottom"
      } = DD;
      const FD = (0, pD.useRef)(null);
      return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
        ref: FD,
        id: `clientGameHud-${JD}`,
        style: {
          display: "contents"
        }
      })
    }

    function GD(DD) {
      return (0, uD.e)(hD(DD))
    }

    function BD(DD) {
      let {
        children: JD,
        placement: FD = "bottom"
      } = DD;
      const kD = GD(FD);
      return kD ? (0, zD.createPortal)(JD, kD) : null
    }
    const LD = new uD.c;

    function SD() {
      const DD = (0, uD.e)(LD);
      return (0, jD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, jD.jsx)(rD, {
          placement: "topCentre"
        })
      })
    }
  },
  38704: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(6745),
      sD = FD(6733);

    function UD(DD) {
      let {
        children: JD,
        showing: FD,
        globallyUniqueKey: UD,
        alwaysMountChildren: xD = !1,
        doGameplayStartStopOnShow: dD = !0,
        keepsMovement: uD = !1
      } = DD;
      return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
    }
  },
  39071: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => fD,
      F: () => tD,
      G: () => cD,
      d: () => BD,
      e: () => GD,
      f: () => hD,
      h: () => rD,
      k: () => uD,
      n: () => pD,
      q: () => zD,
      t: () => jD,
      x: () => LD,
      z: () => SD
    });
    var kD = FD(66),
      sD = FD(4812),
      UD = FD(4261),
      xD = FD(22),
      dD = FD(6432);
    const uD = 8,
      pD = "InGameHeaderContainer",
      zD = "TopRightElements",
      jD = "TopRightAlerts";

    function tD(DD) {
      const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const JD = document.querySelector(`.${pD}`),
          FD = document.querySelector(`.${zD}`),
          kD = () => {
            const kD = DD.getBoundingClientRect(),
              sD = JD ? JD.getBoundingClientRect().right : 0,
              xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
              dD = kD.left < sD + uD,
              pD = kD.right > xD - uD;
            UD(dD || pD)
          };
        kD();
        const sD = new ResizeObserver(kD);
        return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
          sD.disconnect()
        }
      }), [DD, JD]), FD
    }
    const eD = `.InGameUi .${pD}`,
      yD = [eD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      hD = `.InGameUi .${zD}`,
      rD = `${hD} .${dD.d}`,
      GD = "cornerPushed",
      BD = 1e3;

    function LD(DD, JD, FD) {
      for (const kD of FD) JD.includes(kD) || DD.observe(kD);
      for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
      return FD
    }

    function SD(DD, JD) {
      return nD(DD).some((DD => qD(DD, JD)))
    }

    function fD(DD, JD) {
      return nD(DD).some((DD => {
        var FD;
        return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
      }))
    }

    function nD(DD) {
      return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
    }

    function qD(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
      return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
    }
    const ID = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
        FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const kD = new ResizeObserver((() => {
          nD()
        }));
        kD.observe(DD), JD && JD !== DD && kD.observe(JD);
        let dD = [],
          tD = null;

        function GD(DD, JD, FD) {
          pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
            top: DD,
            bottom: JD,
            belowToasts: FD
          }))
        }

        function fD(DD) {
          var FD, kD;
          const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
          return Math.ceil(DD + uD / 2) - Math.round(sD)
        }

        function nD() {
          var JD;
          const UD = DD.getBoundingClientRect(),
            xD = Math.ceil(UD.bottom),
            pD = function() {
              var DD, JD;
              const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
              tD = sD ? document.querySelector(rD) : null;
              const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
                xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
              return dD = LD(kD, dD, tD && UD && xD ? [...FD, tD, UD, xD] : FD), FD
            }(),
            zD = function(DD) {
              if (!tD) return null;
              const JD = tD.getBoundingClientRect();
              return JD.height <= 0 ? null : SD(tD, DD) ? fD(JD.bottom) : null
            }(UD),
            BD = pD.filter((DD => {
              const JD = DD.getBoundingClientRect();
              return JD.width > 0 && JD.height > 0 && UD.left < JD.right + uD && UD.right > JD.left - uD
            }));
          if (0 === BD.length && !FD) return void GD(null, xD, zD);
          const nD = pD.find((DD => DD.matches(eD)));
          GD(fD(Math.max(null !== (JD = null === nD || void 0 === nD ? void 0 : nD.getBoundingClientRect().bottom) && void 0 !== JD ? JD : 0, ...BD.map((DD => DD.getBoundingClientRect().bottom)))), xD, zD)
        }
        zD.current = nD;
        const qD = setInterval(nD, BD);
        nD(), window.addEventListener("resize", nD);
        const ID = (0, xD.j)(UD.e, nD);
        return () => {
          zD.current = null, kD.disconnect(), clearInterval(qD), window.removeEventListener("resize", nD), ID()
        }
      }), [DD, JD, FD, sD]), (0, kD.useLayoutEffect)((() => {
        var DD;
        null === (DD = zD.current) || void 0 === DD || DD.call(zD)
      }), [dD.top, dD.belowToasts]), dD
    }
  },
  11924: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD,
      h: () => sD
    });
    let kD = null;
    const sD = function(DD) {
        const JD = {
          cycle: DD,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return kD = JD, () => {
          kD === JD && (kD = null)
        }
      },
      UD = () => {
        var DD;
        return null !== (DD = kD) && void 0 !== DD && DD.canCycle() ? kD.cycle : null
      }
  },
  66286: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      h: () => xD,
      k: () => dD,
      o: () => pD,
      r: () => jD,
      s: () => tD,
      w: () => zD
    });
    const kD = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sD = [0, 1, 2, 0, 2, 3],
      UD = [4, 5];

    function xD(DD, JD, FD, kD, sD) {
      for (let xD = 0; xD < 6; xD++) UD.includes(xD) === sD && eD(DD, JD, FD, kD, xD)
    }

    function dD(DD, JD, FD, kD) {
      for (let sD = 0; sD < 6; sD++) eD(DD, JD, FD, kD, sD)
    }

    function uD(DD, JD, FD, kD, sD) {
      for (let UD = 0; UD < 3; UD++) {
        const [xD, uD] = [(UD + 1) % 3, (UD + 2) % 3];
        for (const pD of [-1, 1])
          for (const zD of [-1, 1]) {
            const jD = [FD[0], FD[1], FD[2]];
            jD[xD] += pD * kD[xD] / 2, jD[uD] += zD * kD[uD] / 2;
            const tD = [sD, sD, sD];
            tD[UD] = kD[UD] + sD, dD(DD, JD, jD, tD)
          }
      }
    }

    function pD(DD, JD, FD, UD, xD) {
      for (let dD = 0; dD < 6; dD++)
        for (const uD of [0, 1]) {
          const [pD, zD, jD] = [uD + 2, uD + 1, (uD + 3) % 4], tD = DD.length / 3;
          for (const [JD, sD] of [
              [uD, zD],
              [pD, zD],
              [pD, jD],
              [uD, jD]
            ])
            for (let uD = 0; uD < 3; uD++) {
              const pD = kD[3 * (4 * dD + JD) + uD],
                zD = kD[3 * (4 * dD + sD) + uD];
              DD.push((pD + (zD - pD) * xD) * UD / 2 + FD[uD])
            }
          for (const DD of sD) JD.push(tD + DD)
        }
    }

    function zD(DD, JD, FD) {
      const kD = [JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2]],
        sD = [(DD[0] + JD[0]) / 2, (DD[1] + JD[1]) / 2, (DD[2] + JD[2]) / 2],
        UD = [];
      for (let xD = 0; xD < 3; xD++) {
        const dD = (xD + 1) % 3,
          uD = (xD + 2) % 3;
        for (const pD of [DD[dD], JD[dD]])
          for (const zD of [DD[uD], JD[uD]]) {
            const DD = [0, 0, 0],
              JD = [FD, FD, FD];
            DD[xD] = sD[xD], JD[xD] = kD[xD] + FD, DD[dD] = pD, DD[uD] = zD, UD.push([DD, JD])
          }
      }
      return UD
    }

    function jD(DD, JD, FD) {
      const kD = JD[0][0],
        sD = [],
        UD = [];
      for (const [xD, uD] of JD) dD(sD, UD, [xD[0] - kD[0], xD[1] - kD[1], xD[2] - kD[2]], uD);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function tD(DD, JD, FD, kD) {
      const sD = [],
        UD = [];
      for (const [xD, uD, pD, zD, jD, tD] of JD) dD(sD, UD, [zD + .5, jD + .5, tD + .5], [xD, uD, pD]);
      return DD.createGameMesh({
        positions: sD,
        indices: UD
      }, FD, kD)
    }

    function eD(DD, JD, FD, UD, xD) {
      let [dD, uD, pD] = FD, [zD, jD, tD] = UD;
      const eD = DD.length / 3;
      for (let sD = 4 * xD; sD < 4 * xD + 4; sD++) DD.push(kD[3 * sD] * zD / 2 + dD, kD[3 * sD + 1] * jD / 2 + uD, kD[3 * sD + 2] * tD / 2 + pD);
      for (const kD of sD) JD.push(eD + kD)
    }
  },
  66444: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD
    });
    var kD = FD(66439);
    const sD = 5,
      UD = [0, 0, 0],
      xD = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function dD(DD, JD, FD, dD, uD, pD) {
      let [zD, jD, tD] = dD;
      const eD = (zD + .5 - FD[0]) ** 2 + (jD - FD[1]) ** 2 + (tD + .5 - FD[2]) ** 2;
      let yD = null;
      eD <= pD ** 2 && (UD[0] = zD + .5, UD[1] = jD + uD, UD[2] = tD + .5, yD = JD.projectWorldPosToViewport(UD));
      const hD = null !== yD && yD.x > -sD && yD.x < 100 + sD && yD.y > -sD && yD.y < 100 + sD;
      return (0, kD.g)(DD, !hD), hD ? (xD.x = yD.x, xD.y = yD.y, xD.distSq = eD, xD) : null
    }
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  },
  66439: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      g: () => UD
    });
    const kD = new WeakMap;

    function sD(DD) {
      let JD = kD.get(DD);
      return JD || (JD = {
        hidden: DD.hidden,
        x: NaN,
        y: NaN
      }, kD.set(DD, JD)), JD
    }

    function UD(DD, JD) {
      const FD = sD(DD);
      FD.hidden !== JD && (FD.hidden = JD, DD.hidden = JD)
    }

    function xD(DD, JD, FD) {
      const kD = sD(DD);
      kD.x === JD && kD.y === FD || (kD.x = JD, kD.y = FD, DD.style.translate = `${JD}vw ${FD}vh`)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);