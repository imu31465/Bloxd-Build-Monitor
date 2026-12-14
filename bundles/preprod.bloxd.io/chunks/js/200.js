export const id = 200;
export const ids = [200];
export const modules = {
  40474: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => RT,
      g: () => AT,
      k: () => WT,
      m: () => MT,
      o: () => mT,
      r: () => DT,
      t: () => ST
    });
    var dT = NT(37346),
      yT = NT(4103),
      rT = NT(4105),
      xT = NT(11384),
      YT = NT(1826),
      GT = NT(40089),
      oT = NT(78),
      VT = NT(93),
      hT = NT(1513);

    function mT() {
      var TT;
      return (0, YT.j)(yT.h, (0, yT.D)()), (0, hT.jsx)(hT.Fragment, {
        children: null === (TT = (0, yT.D)()) || void 0 === TT ? void 0 : TT.content
      })
    }

    function WT(TT) {
      var wT;
      let {
        show: NT
      } = TT;
      (0, YT.j)(yT.h, (0, yT.D)());
      const GT = null === (wT = (0, yT.D)()) || void 0 === wT ? void 0 : wT.menu;
      return (0, oT.useEffect)((() => {
        var TT;
        NT || (null === GT || void 0 === GT || null === (TT = GT.onClose) || void 0 === TT || TT.call(GT), (0, rT.o)())
      }), [NT, GT]), (0, oT.useEffect)((() => NT ? (0, xT.f)(rT.u, rT.f) : void 0), [NT]), (0, hT.jsx)(dT.e, {
        showing: NT,
        globallyUniqueKey: "clientGameMenu",
        children: null === GT || void 0 === GT ? void 0 : GT.content
      })
    }
    const BT = new Map;

    function FT(TT) {
      let wT = BT.get(TT);
      return wT || (wT = new GT.e, BT.set(TT, wT)), wT
    }

    function RT(TT) {
      let {
        placement: wT = "bottom"
      } = TT;
      const NT = (0, oT.useRef)(null);
      return (0, oT.useLayoutEffect)((() => FT(wT).claim(NT.current)), [wT]), (0, hT.jsx)("div", {
        ref: NT,
        id: `clientGameHud-${wT}`,
        style: {
          display: "contents"
        }
      })
    }

    function ST(TT) {
      return (0, GT.h)(FT(TT))
    }

    function AT(TT) {
      let {
        children: wT,
        placement: NT = "bottom"
      } = TT;
      const dT = ST(NT);
      return dT ? (0, VT.createPortal)(wT, dT) : null
    }
    const DT = new GT.e;

    function MT() {
      const TT = (0, GT.h)(DT);
      return (0, hT.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === TT ? void 0 : {
          "--top-hud-floor": `${TT}px`
        },
        children: (0, hT.jsx)(RT, {
          placement: "topCentre"
        })
      })
    }
  },
  37346: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(6498),
      yT = NT(6485);

    function rT(TT) {
      let {
        children: wT,
        showing: NT,
        globallyUniqueKey: rT,
        alwaysMountChildren: xT = !1,
        doGameplayStartStopOnShow: YT = !0,
        keepsMovement: GT = !1
      } = TT;
      return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
    }
  },
  37589: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => MT,
      B: () => uT,
      E: () => mT,
      F: () => UT,
      c: () => AT,
      e: () => ST,
      g: () => FT,
      i: () => RT,
      m: () => GT,
      n: () => oT,
      r: () => VT,
      u: () => hT,
      w: () => DT
    });
    var dT = NT(78),
      yT = NT(4720),
      rT = NT(4203),
      xT = NT(32),
      YT = NT(6174);
    const GT = 8,
      oT = "InGameHeaderContainer",
      VT = "TopRightElements",
      hT = "TopRightAlerts";

    function mT(TT) {
      const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const wT = document.querySelector(`.${oT}`),
          NT = document.querySelector(`.${VT}`),
          dT = () => {
            const dT = TT.getBoundingClientRect(),
              yT = wT ? wT.getBoundingClientRect().right : 0,
              xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
              YT = dT.left < yT + GT,
              oT = dT.right > xT - GT;
            rT(YT || oT)
          };
        dT();
        const yT = new ResizeObserver(dT);
        return yT.observe(TT), wT && yT.observe(wT), NT && yT.observe(NT), () => {
          yT.disconnect()
        }
      }), [TT, wT]), NT
    }
    const WT = `.InGameUi .${oT}`,
      BT = [WT, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FT = `.InGameUi .${VT}`,
      RT = `${FT} .${YT.c}`,
      ST = "cornerPushed",
      AT = 1e3;

    function DT(TT, wT, NT) {
      for (const dT of NT) wT.includes(dT) || TT.observe(dT);
      for (const dT of wT) NT.includes(dT) || TT.unobserve(dT);
      return NT
    }

    function MT(TT, wT) {
      return fT(TT).some((TT => kT(TT, wT)))
    }

    function uT(TT, wT) {
      return fT(TT).some((TT => {
        var NT;
        return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
      }))
    }

    function fT(TT) {
      return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
    }

    function kT(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
      return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
    }
    const XT = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
        NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const dT = new ResizeObserver((() => {
          fT()
        }));
        dT.observe(TT), wT && wT !== TT && dT.observe(wT);
        let YT = [],
          mT = null;

        function ST(TT, wT, NT) {
          oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
            top: TT,
            bottom: wT,
            belowToasts: NT
          }))
        }

        function uT(TT) {
          var NT, dT;
          const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
          return Math.ceil(TT + GT / 2) - Math.round(yT)
        }

        function fT() {
          var wT;
          const rT = TT.getBoundingClientRect(),
            xT = Math.ceil(rT.bottom),
            oT = function() {
              var TT, wT;
              const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
              mT = yT ? document.querySelector(RT) : null;
              const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
                xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
              return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
            }(),
            VT = function(TT) {
              if (!mT) return null;
              const wT = mT.getBoundingClientRect();
              return wT.height <= 0 ? null : MT(mT, TT) ? uT(wT.bottom) : null
            }(rT),
            AT = oT.filter((TT => {
              const wT = TT.getBoundingClientRect();
              return wT.width > 0 && wT.height > 0 && rT.left < wT.right + GT && rT.right > wT.left - GT
            }));
          if (0 === AT.length && !NT) return void ST(null, xT, VT);
          const fT = oT.find((TT => TT.matches(WT)));
          ST(uT(Math.max(null !== (wT = null === fT || void 0 === fT ? void 0 : fT.getBoundingClientRect().bottom) && void 0 !== wT ? wT : 0, ...AT.map((TT => TT.getBoundingClientRect().bottom)))), xT, VT)
        }
        VT.current = fT;
        const kT = setInterval(fT, AT);
        fT(), window.addEventListener("resize", fT);
        const XT = (0, xT.i)(rT.f, fT);
        return () => {
          VT.current = null, dT.disconnect(), clearInterval(kT), window.removeEventListener("resize", fT), XT()
        }
      }), [TT, wT, NT, yT]), (0, dT.useLayoutEffect)((() => {
        var TT;
        null === (TT = VT.current) || void 0 === TT || TT.call(VT)
      }), [YT.top, YT.belowToasts]), YT
    }
  },
  11384: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      f: () => yT
    });
    let dT = null;
    const yT = function(TT) {
        const wT = {
          cycle: TT,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dT = wT, () => {
          dT === wT && (dT = null)
        }
      },
      rT = () => {
        var TT;
        return null !== (TT = dT) && void 0 !== TT && TT.canCycle() ? dT.cycle : null
      }
  },
  64100: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => GT,
      g: () => xT,
      i: () => YT,
      j: () => oT,
      n: () => hT,
      r: () => mT,
      t: () => VT
    });
    const dT = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      yT = [0, 1, 2, 0, 2, 3],
      rT = [4, 5];

    function xT(TT, wT, NT, dT, yT) {
      for (let xT = 0; xT < 6; xT++) rT.includes(xT) === yT && WT(TT, wT, NT, dT, xT)
    }

    function YT(TT, wT, NT, dT) {
      for (let yT = 0; yT < 6; yT++) WT(TT, wT, NT, dT, yT)
    }

    function GT(TT, wT, NT, dT, yT) {
      for (let rT = 0; rT < 3; rT++) {
        const [xT, GT] = [(rT + 1) % 3, (rT + 2) % 3];
        for (const oT of [-1, 1])
          for (const VT of [-1, 1]) {
            const hT = [NT[0], NT[1], NT[2]];
            hT[xT] += oT * dT[xT] / 2, hT[GT] += VT * dT[GT] / 2;
            const mT = [yT, yT, yT];
            mT[rT] = dT[rT] + yT, YT(TT, wT, hT, mT)
          }
      }
    }

    function oT(TT, wT, NT, rT, xT) {
      for (let YT = 0; YT < 6; YT++)
        for (const GT of [0, 1]) {
          const [oT, VT, hT] = [GT + 2, GT + 1, (GT + 3) % 4], mT = TT.length / 3;
          for (const [wT, yT] of [
              [GT, VT],
              [oT, VT],
              [oT, hT],
              [GT, hT]
            ])
            for (let GT = 0; GT < 3; GT++) {
              const oT = dT[3 * (4 * YT + wT) + GT],
                VT = dT[3 * (4 * YT + yT) + GT];
              TT.push((oT + (VT - oT) * xT) * rT / 2 + NT[GT])
            }
          for (const TT of yT) wT.push(mT + TT)
        }
    }

    function VT(TT, wT, NT) {
      const dT = [wT[0] - TT[0], wT[1] - TT[1], wT[2] - TT[2]],
        yT = [(TT[0] + wT[0]) / 2, (TT[1] + wT[1]) / 2, (TT[2] + wT[2]) / 2],
        rT = [];
      for (let xT = 0; xT < 3; xT++) {
        const YT = (xT + 1) % 3,
          GT = (xT + 2) % 3;
        for (const oT of [TT[YT], wT[YT]])
          for (const VT of [TT[GT], wT[GT]]) {
            const TT = [0, 0, 0],
              wT = [NT, NT, NT];
            TT[xT] = yT[xT], wT[xT] = dT[xT] + NT, TT[YT] = oT, TT[GT] = VT, rT.push([TT, wT])
          }
      }
      return rT
    }

    function hT(TT, wT, NT) {
      const dT = wT[0][0],
        yT = [],
        rT = [];
      for (const [xT, GT] of wT) YT(yT, rT, [xT[0] - dT[0], xT[1] - dT[1], xT[2] - dT[2]], GT);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function mT(TT, wT, NT, dT) {
      const yT = [],
        rT = [];
      for (const [xT, GT, oT, VT, hT, mT] of wT) YT(yT, rT, [VT + .5, hT + .5, mT + .5], [xT, GT, oT]);
      return TT.createGameMesh({
        positions: yT,
        indices: rT
      }, NT, dT)
    }

    function WT(TT, wT, NT, rT, xT) {
      let [YT, GT, oT] = NT, [VT, hT, mT] = rT;
      const WT = TT.length / 3;
      for (let yT = 4 * xT; yT < 4 * xT + 4; yT++) TT.push(dT[3 * yT] * VT / 2 + YT, dT[3 * yT + 1] * hT / 2 + GT, dT[3 * yT + 2] * mT / 2 + oT);
      for (const dT of yT) wT.push(WT + dT)
    }
  },
  64260: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT
    });
    var dT = NT(64257);
    const yT = 5,
      rT = [0, 0, 0],
      xT = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function YT(TT, wT, NT, YT, GT, oT) {
      let [VT, hT, mT] = YT;
      const WT = (VT + .5 - NT[0]) ** 2 + (hT - NT[1]) ** 2 + (mT + .5 - NT[2]) ** 2;
      let BT = null;
      WT <= oT ** 2 && (rT[0] = VT + .5, rT[1] = hT + GT, rT[2] = mT + .5, BT = wT.projectWorldPosToViewport(rT));
      const FT = null !== BT && BT.x > -yT && BT.x < 100 + yT && BT.y > -yT && BT.y < 100 + yT;
      return (0, dT.e)(TT, !FT), FT ? (xT.x = BT.x, xT.y = BT.y, xT.distSq = WT, xT) : null
    }
  },
  40089: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      h: () => rT
    });
    var dT = NT(78);
    class yT {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(TT) {
        if (TT !== this.value) {
          this.value = TT;
          for (const TT of this.listeners) TT()
        }
      }
      claim(TT) {
        return this.set(TT), () => {
          this.value === TT && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
    }

    function rT(TT) {
      const [wT, NT] = (0, dT.useState)((() => TT.get()));
      return (0, dT.useEffect)((() => (NT(TT.get()), TT.subscribe((() => {
        NT(TT.get())
      })))), [TT]), wT
    }
  },
  64257: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      e: () => rT
    });
    const dT = new WeakMap;

    function yT(TT) {
      let wT = dT.get(TT);
      return wT || (wT = {
        hidden: TT.hidden,
        x: NaN,
        y: NaN
      }, dT.set(TT, wT)), wT
    }

    function rT(TT, wT) {
      const NT = yT(TT);
      NT.hidden !== wT && (NT.hidden = wT, TT.hidden = wT)
    }

    function xT(TT, wT, NT) {
      const dT = yT(TT);
      dT.x === wT && dT.y === NT || (dT.x = wT, dT.y = NT, TT.style.translate = `${wT}vw ${NT}vh`)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);