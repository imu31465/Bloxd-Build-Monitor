export const id = 27;
export const ids = [27];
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
  39224: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => YF,
      i: () => bF,
      l: () => OF,
      o: () => lF
    });
    var HF = pF(1233),
      oF = pF.n(HF),
      vF = pF(51),
      WF = pF(68),
      tF = pF(1589),
      KF = pF(1665),
      zF = pF(1587),
      CF = pF(1416),
      qF = pF(1314),
      gF = pF(39233),
      iF = pF(1429);

    function lF(FF) {
      const [jF, pF] = (0, vF.useState)((() => (0, gF.m)(FF)));
      return (0, vF.useEffect)((() => (pF((0, gF.m)(FF)), (0, gF.L)((() => {
        pF((0, gF.m)(FF))
      })))), [FF]), jF
    }

    function sF(FF, jF) {
      "function" === typeof FF ? FF(jF) : FF && (FF.current = jF)
    }

    function ZF(FF) {
      let {
        tutorial: jF,
        step: pF,
        enabled: HF = !0
      } = FF;
      const oF = lF(jF);
      return HF && oF === pF
    }

    function yF(FF, jF) {
      const pF = (0, gF.p)(FF),
        HF = pF.indexOf(jF);
      return !pF.slice(HF + 1).some((jF => (0, gF.z)(FF, jF)))
    }

    function JF(FF, jF, pF, HF) {
      let {
        tutorial: oF,
        step: vF,
        waitForClick: WF = !1,
        onPrevious: tF
      } = FF;
      const KF = jF && (0, gF.v)(oF, vF),
        zF = jF && !yF(oF, vF),
        qF = WF ? HF : pF;
      let iF = null;
      KF ? iF = () => {
        null === tF || void 0 === tF || tF(), (0, gF.t)(oF, vF)
      } : zF && (iF = () => {
        (0, gF.j)(oF)
      }), (0, CF.r)("popup", null !== qF && void 0 !== qF ? qF : pF, iF, jF && null !== qF, null, KF ? void 0 : "controller:menusSkipTutorial")
    }

    function RF(FF) {
      let {
        tutorial: jF,
        step: pF,
        text: HF,
        waitForClick: oF = !1,
        onPrevious: vF
      } = FF;
      const {
        t: WF
      } = (0, qF.C)(), tF = yF(jF, pF);
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, iF.jsx)("div", {
          className: "TutorialStepText",
          children: HF
        }), (0, iF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, gF.v)(jF, pF) && (0, iF.jsx)(KF.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vF || void 0 === vF || vF(), (0, gF.t)(jF, pF)
            },
            children: WF("tutorial:back")
          }), !oF && (0, iF.jsx)(KF.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gF.e)(pF)
            },
            padDefaultFocus: !0,
            children: WF(tF ? "tutorial:done" : "tutorial:next")
          }), !tF && (0, iF.jsx)(KF.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gF.j)(jF)
            },
            children: WF("tutorial:skip")
          })]
        })]
      })
    }
    const DF = 6;

    function hF(FF) {
      let {
        rect: jF,
        margin: pF
      } = FF;
      const HF = Math.max(0, jF.top - pF),
        oF = jF.bottom + pF,
        vF = Math.max(0, jF.left - pF),
        WF = jF.right + pF;
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: HF
          }
        }), (0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: oF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HF,
            left: 0,
            width: vF,
            height: oF - HF
          }
        }), (0, iF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HF,
            left: WF,
            right: 0,
            height: oF - HF
          }
        })]
      })
    }

    function bF(FF) {
      let {
        target: jF,
        placement: pF,
        boxRef: HF,
        className: KF,
        spotlight: CF = !0,
        spotlightMargin: qF = DF,
        children: gF
      } = FF;
      const {
        getArrowProps: lF,
        getTooltipProps: sF,
        setTooltipRef: ZF,
        setTriggerRef: yF,
        update: JF
      } = (0, tF.b)({
        placement: pF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, qF]
      });
      (0, vF.useLayoutEffect)((() => {
        yF(jF)
      }), [jF, yF]);
      const RF = function(FF, jF) {
        const [pF, HF] = (0, vF.useState)(null);
        return (0, vF.useEffect)((() => {
          if (!jF || !FF) return void HF(null);
          let pF = 0,
            oF = null;
          const vF = () => {
            const jF = FF.getBoundingClientRect();
            oF && jF.left === oF.left && jF.top === oF.top && jF.width === oF.width && jF.height === oF.height || (oF = jF, HF(jF)), pF = requestAnimationFrame(vF)
          };
          return vF(), () => {
            cancelAnimationFrame(pF)
          }
        }), [FF, jF]), pF
      }(jF, CF);
      (0, vF.useEffect)((() => {
        null === JF || void 0 === JF || JF()
      }), [RF, JF]), (0, vF.useEffect)((() => {
        if (CF || !jF || !JF) return;
        const FF = new ResizeObserver((() => {
          JF()
        }));
        return FF.observe(jF), jF.parentElement && FF.observe(jF.parentElement), () => {
          FF.disconnect()
        }
      }), [jF, CF, JF]), (0, vF.useEffect)((() => {
        CF && (null === jF || void 0 === jF || jF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jF, CF]);
      const bF = (0, vF.useCallback)((FF => {
        ZF(FF), HF && (HF.current = FF)
      }), [ZF, HF]);
      return (0, WF.createPortal)((0, iF.jsxs)(iF.Fragment, {
        children: [RF && (0, iF.jsx)(hF, {
          rect: RF,
          margin: qF
        }), (0, iF.jsxs)("div", {
          ref: bF,
          ...sF({
            className: oF()("tooltip-container SmallTextLight TutorialStep", KF)
          }),
          children: [gF, (0, iF.jsx)("div", {
            ...lF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, zF.k)())
    }
    const OF = (0, vF.forwardRef)((function(FF, jF) {
      let {
        placement: pF = "right",
        children: HF,
        ...oF
      } = FF;
      const WF = ZF(oF),
        tF = (0, vF.useRef)(null),
        KF = (0, vF.useRef)(null);
      JF(oF, WF, tF, KF);
      const [zF, CF] = (0, vF.useState)(null), qF = HF.ref, gF = (0, vF.useCallback)((FF => {
        KF.current = FF, CF(FF), sF(jF, FF), sF(qF, FF)
      }), [jF, qF]);
      return (0, iF.jsxs)(iF.Fragment, {
        children: [(0, vF.cloneElement)(HF, {
          ref: gF
        }), WF && (0, iF.jsx)(bF, {
          target: zF,
          placement: pF,
          boxRef: tF,
          children: (0, iF.jsx)(RF, {
            ...oF
          })
        })]
      })
    }));

    function YF(FF) {
      const jF = ZF(FF),
        pF = (0, vF.useRef)(null);
      return JF(FF, jF, pF, null), jF ? (0, WF.createPortal)((0, iF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, iF.jsx)("div", {
          ref: pF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, iF.jsx)(RF, {
            ...FF
          })
        })
      }), (0, zF.k)()) : null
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
  40373: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      h: () => HF,
      i: () => tF,
      j: () => oF,
      n: () => WF,
      r: () => vF
    });
    const HF = 1.001,
      oF = .501,
      vF = .025,
      WF = .75,
      tF = .08,
      KF = 4;

    function zF() {
      const FF = oF,
        jF = vF,
        pF = FF - jF / 2,
        HF = (2 * FF - 2 * jF) / (2 * KF - 1),
        WF = [];
      for (const oF of [-pF, pF])
        for (const vF of [-pF, pF])
          for (let pF = 0; pF < KF; pF++) {
            const tF = -FF + jF + HF * (2 * pF + .5);
            WF.push([HF, jF, jF, tF, oF, vF]), WF.push([jF, HF, jF, oF, tF, vF]), WF.push([jF, jF, HF, oF, vF, tF])
          }
      for (const oF of [-pF, pF])
        for (const FF of [-pF, pF])
          for (const HF of [-pF, pF]) WF.push([jF, jF, jF, oF, FF, HF]);
      return WF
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
  40853: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      e: () => tF,
      f: () => KF
    });
    const HF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      oF = [0, 1, 2, 0, 2, 3],
      vF = [4, 5];

    function WF(FF, jF, pF, HF, oF) {
      for (let WF = 0; WF < 6; WF++) vF.includes(WF) === oF && zF(FF, jF, pF, HF, WF)
    }

    function tF(FF, jF, pF, HF) {
      for (let oF = 0; oF < 6; oF++) zF(FF, jF, pF, HF, oF)
    }

    function KF(FF, jF, pF, vF, WF) {
      for (let tF = 0; tF < 6; tF++)
        for (const KF of [0, 1]) {
          const [zF, CF, qF] = [KF + 2, KF + 1, (KF + 3) % 4], gF = FF.length / 3;
          for (const [jF, oF] of [
              [KF, CF],
              [zF, CF],
              [zF, qF],
              [KF, qF]
            ])
            for (let KF = 0; KF < 3; KF++) {
              const zF = HF[3 * (4 * tF + jF) + KF],
                CF = HF[3 * (4 * tF + oF) + KF];
              FF.push((zF + (CF - zF) * WF) * vF / 2 + pF[KF])
            }
          for (const FF of oF) jF.push(gF + FF)
        }
    }

    function zF(FF, jF, pF, vF, WF) {
      let [tF, KF, zF] = pF, [CF, qF, gF] = vF;
      const iF = FF.length / 3;
      for (let oF = 4 * WF; oF < 4 * WF + 4; oF++) FF.push(HF[3 * oF] * CF / 2 + tF, HF[3 * oF + 1] * qF / 2 + KF, HF[3 * oF + 2] * gF / 2 + zF);
      for (const HF of oF) jF.push(iF + HF)
    }
  },
  42019: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      e: () => KF,
      g: () => WF,
      i: () => zF,
      k: () => CF
    });
    var HF = pF(42028),
      oF = pF(40853);
    const vF = .35,
      WF = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      tF = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      KF = [.95, .2, .15];
    class zF {
      constructor() {
        this.groups = []
      }
      add(FF, jF, pF, oF, vF) {
        let WF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : HF.e;
        for (const HF of this.groups)
          if (gF(HF, oF, vF)) return HF.cells.push(FF, jF, pF), void HF.boxes.push(WF);
        this.groups.push({
          rgb: oF,
          look: vF,
          cells: [FF, jF, pF],
          boxes: [WF]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class CF {
      constructor(FF) {
        this.api = FF, this.shown = []
      }
      show(FF) {
        const jF = [];
        for (const pF of FF) {
          const FF = this.shown.findIndex((FF => {
            let {
              group: jF
            } = FF;
            return gF(jF, pF.rgb, pF.look) && iF(jF, pF)
          })); - 1 === FF ? jF.push(this.build(pF)) : (jF.push(this.shown[FF]), this.shown.splice(FF, 1))
        }
        this.dispose(), this.shown = jF
      }
      dispose() {
        for (const {
            meshes: FF
          }
          of this.shown)
          for (const jF of FF) this.api.disposeGameMesh(jF);
        this.shown = []
      }
      build(FF) {
        const {
          rgb: jF,
          look: pF,
          boxes: HF
        } = FF, WF = [jF[0] + (1 - jF[0]) * vF, jF[1] + (1 - jF[1]) * vF, jF[2] + (1 - jF[2]) * vF], tF = [this.buildMesh(FF.cells, jF, pF.alpha, ((FF, jF, oF, vF) => {
          qF(FF, jF, oF, HF[vF], pF.size, !1)
        })), this.buildMesh(FF.cells, WF, pF.alpha, ((FF, jF, oF, vF) => {
          qF(FF, jF, oF, HF[vF], pF.size, !0)
        }))];
        return pF.crossed && tF.push(this.buildMesh(FF.cells, jF, .9, ((FF, jF, HF) => {
          (0, oF.f)(FF, jF, HF, pF.size + .01, .12)
        }))), {
          group: FF,
          meshes: tF
        }
      }
      buildMesh(FF, jF, pF, HF) {
        const oF = [FF[0], FF[1], FF[2]],
          vF = [],
          WF = [];
        for (let tF = 0; tF < FF.length; tF += 3) HF(vF, WF, [FF[tF] - oF[0] + .5, FF[tF + 1] - oF[1] + .5, FF[tF + 2] - oF[2] + .5], tF / 3);
        return this.api.createGameMesh({
          positions: vF,
          indices: WF
        }, {
          rgb: [jF[0], jF[1], jF[2]],
          alpha: pF
        }, oF)
      }
    }

    function qF(FF, jF, pF, HF, vF, WF) {
      for (let tF = 0; tF < HF.length; tF += 6) {
        const KF = [0, 0, 0],
          zF = [0, 0, 0];
        for (let FF = 0; FF < 3; FF++) KF[FF] = pF[FF] + ((HF[tF + FF] + HF[tF + FF + 3]) / 2 - .5) * vF, zF[FF] = (HF[tF + FF + 3] - HF[tF + FF]) * vF;
        (0, oF.d)(FF, jF, KF, zF, WF)
      }
    }

    function gF(FF, jF, pF) {
      return FF.rgb[0] === jF[0] && FF.rgb[1] === jF[1] && FF.rgb[2] === jF[2] && FF.look === pF
    }

    function iF(FF, jF) {
      if (FF.cells.length !== jF.cells.length) return !1;
      for (let pF = 0; pF < FF.cells.length; pF++)
        if (FF.cells[pF] !== jF.cells[pF]) return !1;
      return FF.boxes.every(((FF, pF) => FF === jF.boxes[pF]))
    }
  },
  42031: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => iH
    });
    const HF = [0, 90, 180, 270],
      oF = "plotsblueprint";
    var vF = pF(51),
      WF = pF(3581),
      tF = pF(20),
      KF = pF(1659),
      zF = pF(2273),
      CF = pF(1314),
      qF = pF(1233),
      gF = pF.n(qF),
      iF = pF(1866),
      lF = pF(42037),
      sF = pF(38984),
      ZF = pF(1550),
      yF = pF(2211),
      JF = pF(2269),
      RF = pF(4998),
      DF = pF(2007);

    function hF() {}
    const bF = (0, vF.createContext)({
      hint: null,
      journalRef: hF,
      placementCardRef: hF,
      buildRef: hF
    });
    var OF = pF(23);
    const YF = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      XF = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      QF = ["small", "medium", "large"].flatMap((FF => YF.flat().filter((jF => XF[jF].tier === FF))));

    function mF(FF) {
      return XF[FF]
    }
    const IF = new Map(YF.flatMap((FF => FF.slice(1).map(((jF, pF) => [jF, FF[pF]])))));

    function MF(FF) {
      var jF;
      return null !== (jF = IF.get(FF)) && void 0 !== jF ? jF : null
    }
    const TF = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function LF(FF, jF) {
      const pF = new Set(FF),
        HF = function(FF) {
          const jF = new Set(FF);
          return new Set(QF.filter((FF => {
            const pF = MF(FF);
            return null === pF || jF.has(pF)
          })))
        }(pF);
      return QF.map((FF => {
        const oF = FF === jF;
        if (pF.has(FF)) return {
          id: FF,
          active: oF,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const vF = TF[FF],
          WF = void 0 === vF || vF.firstBuild && pF.size > 0 ? null : vF.key;
        return HF.has(FF) ? {
          id: FF,
          active: oF,
          note: WF,
          state: "open",
          unlockedBy: null
        } : {
          id: FF,
          active: oF,
          note: WF,
          state: "locked",
          unlockedBy: MF(FF)
        }
      }))
    }
    const xF = "plotsJournalChanged";
    class fF {
      constructor(FF, jF) {
        this.api = FF, this.placement = jF, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.qq(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = FF => {
          this.placement.start(FF), (0, WF.k)()
        }, this.putAway = () => {
          this.api.sendCommand(`${oF} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      Qq(FF) {
        let [, jF, pF] = FF;
        this.pages = LF(jF, pF), OF.l.Hq(xF, this.pages, !0)
      }
      openFromServer(FF) {
        let [, jF] = FF;
        this.openRequested = jF, this.Mq()
      }
      Mq() {
        const FF = this.openRequested;
        null === FF || tF.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, iF.i)() || (0, DF.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = FF, (0, WF.E)()))
      }
      qq(FF) {
        this.reported.has(FF) || (this.reported.add(FF), this.api.sendCommand(`${oF} report ${FF}`))
      }
    }
    var aF = pF(1429);
    const VF = "KeyJ";

    function EF(FF) {
      let {
        journal: jF
      } = FF;
      const pF = (0, KF.j)(xF, jF.getPages()),
        {
          isTouchScreen: HF
        } = (0, tF.p)(["isTouchScreen"]),
        {
          t: oF
        } = (0, CF.C)(),
        zF = (0, vF.useContext)(bF),
        qF = null !== pF;
      return (0, vF.useEffect)((() => qF ? (0, lF.d)(VF) : void 0), [qF]), (0, RF.b)((FF => qF && FF.code === VF && !FF.repeat && !(0, DF.isTypingInInput)()), (FF => {
        (0, iF.L)(FF, !0, WF.E)
      })), null === pF ? null : (0, aF.jsx)(sF.h, {
        placement: "topRight",
        children: (0, aF.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, aF.jsxs)("button", {
            ref: zF.journalRef,
            type: "button",
            className: gF()("PlotsJournalButton SmallTextBold", {
              Touch: HF
            }),
            onClick: WF.E,
            children: [(0, aF.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, aF.jsx)(yF.c, {
                itemName: "Book",
                amount: 0
              })
            }), oF("plotsGame:journalButton"), !HF && (0, aF.jsx)(JF.e, {
              className: "PlotsJournalButtonKey",
              keyCode: VF
            }), "openJournal" === zF.hint && (0, aF.jsx)(ZF.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var dF = pF(10797);
    const nF = [0, 90, 180, 270],
      BF = /^(meta\|rot\d)\|([lrud]+)$/,
      AF = "nesw",
      UF = /^meta\|([nesw]*)\|?(Stacked)?$/,
      eF = function(FF) {
        const jF = new WeakMap;
        return (pF, HF) => {
          let oF = jF.get(pF);
          return void 0 === oF && (oF = FF(pF, HF), jF.set(pF, oF)), oF
        }
      }((FF => new GF(FF)));
    class GF {
      constructor(FF) {
        this.blockMetadata = FF, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const jF = new Set(Object.keys(FF).map((jF => FF[jF].id)));
        jF.add(0), this.maxBlockId = Math.max(...jF)
      }
      static
      for (FF) {
        return eF(FF)
      }
      getBlockIdMapping(FF, jF) {
        const pF = this.getBlockIdMappingKey(FF, jF);
        let HF = this.blockIdMappings.get(pF);
        return void 0 === HF && nF.includes(FF) && (HF = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, FF, jF), this.blockIdMappings.set(pF, HF)), HF
      }
      turnBlockId(FF, jF, pF) {
        return this.mapBlockId(this.blockMetadata[FF], jF, this.getRotationMapping(jF, pF), pF)
      }
      getBlockIdMappingKey(FF, jF) {
        return `r${FF}|m${Number(jF)}`
      }
      createBlockIdMapping(FF, jF, pF, HF) {
        const oF = new Uint16Array(jF + 1),
          vF = this.getRotationMapping(pF, HF);
        for (const WF in FF) {
          const jF = FF[WF];
          oF[jF.id] = this.mapBlockId(jF, pF, vF, HF)
        }
        return oF
      }
      getRotationMapping(FF, jF) {
        const pF = Math.round(FF / 90),
          HF = new Uint8Array(4);
        for (let oF = 0; oF < 4; oF++) HF[oF] = (4 + oF - pF) % 4;
        if (jF) {
          let FF = HF[0];
          HF[0] = HF[1], HF[1] = FF, FF = HF[2], HF[2] = HF[3], HF[3] = FF
        }
        return HF
      }
      mapBlockId(FF, jF, pF, HF) {
        var oF;
        const {
          blockMetadata: vF
        } = this, WF = Math.round(jF / 90), {
          id: tF,
          meta: KF
        } = FF, {
          rot: zF,
          rootName: CF,
          metaStr: qF
        } = KF;
        let gF;
        const [, iF, lF] = null !== (oF = UF.exec(qF)) && void 0 !== oF ? oF : [];
        if (void 0 !== iF) {
          var sF, ZF;
          gF = null !== (sF = null === (ZF = vF[`${CF}|meta|${[AF.split("").filter(((FF,jF)=>iF.split("").some((FF=>{const pF=AF.indexOf(FF);return((HF?3-pF:pF)+WF)%4===jF})))).join(""),lF].filter(Boolean).join("|")}`]) || void 0 === ZF ? void 0 : ZF.id) && void 0 !== sF ? sF : tF
        } else if (null === zF) gF = tF;
        else {
          var yF, JF;
          const FF = pF[zF - 1] + 1;
          let jF = qF.replace(`rot${zF}`, `rot${FF}`);
          HF && KF.stairsCorner && (jF = jF.replace(/(Left|Right)$/, (FF => "Left" === FF ? "Right" : "Left"))), HF && "Chest" === CF && (jF = jF.replace(/\|(left|right)$/, ((FF, jF) => "left" === jF ? "|right" : "|left")));
          const oF = BF.exec(jF);
          if (HF && null !== oF) {
            const FF = "lrud".split("").filter((FF => oF[2].includes("l" === FF ? "r" : "r" === FF ? "l" : FF)));
            jF = `${oF[1]}|${FF.join("")}`
          }
          const WF = `${CF}|${jF}`;
          if (gF = null !== (yF = null === (JF = vF[WF]) || void 0 === JF ? void 0 : JF.id) && void 0 !== yF ? yF : null, null === gF) {
            const FF = vF[CF];
            gF = FF.rootMetaDesc === WF ? FF.id : tF
          }
        }
        return gF
      }
    }

    function SF(FF, jF, pF) {
      let {
        xRotationMappedOrigin: HF,
        shouldSwapXZ: oF
      } = pF;
      const vF = oF ? jF : FF;
      return null === HF ? vF : HF - vF
    }

    function wF(FF, jF, pF) {
      let {
        zRotationMappedOrigin: HF,
        shouldSwapXZ: oF
      } = pF;
      const vF = oF ? FF : jF;
      return null === HF ? vF : HF - vF
    }
    const cF = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      uF = new Map;

    function rF(FF, jF) {
      const pF = `${FF}|${jF}`;
      let HF = uF.get(pF);
      if (void 0 === HF) {
        const {
          size: oF,
          palette: vF,
          layers: WF
        } = cF[FF], tF = 90 === jF || 270 === jF, [KF, zF] = tF ? [oF[2], oF[0]] : [oF[0], oF[2]], CF = function(FF, jF, pF) {
          let HF = null,
            oF = null,
            vF = !1;
          switch (FF) {
            case 0:
              break;
            case 90:
              HF = jF - 1, vF = !0;
              break;
            case 180:
              HF = jF - 1, oF = pF - 1;
              break;
            case 270:
              oF = pF - 1, vF = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${FF}`)
          }
          return {
            xRotationMappedOrigin: HF,
            zRotationMappedOrigin: oF,
            shouldSwapXZ: vF
          }
        }(jF, KF, zF), qF = GF.for(dF.i), gF = vF.map((FF => (0, dF.f)(qF.turnBlockId((0, dF.l)(FF), jF, !1)))), iF = [];
        WF.forEach(((FF, jF) => {
          FF.split(" ").forEach(((FF, pF) => {
            for (let HF = 0; HF < FF.length; HF++)
              if ("." !== FF[HF]) {
                const oF = [SF(HF, pF, CF), jF, wF(HF, pF, CF)];
                iF.push({
                  offset: oF,
                  block: gF[FF.charCodeAt(HF) - "a".charCodeAt(0)]
                })
              }
          }))
        })), HF = {
          size: [KF, oF[1], zF],
          cells: iF
        }, uF.set(pF, HF)
      }
      return HF
    }
    const kF = "plotsBuildProgressChanged",
      PF = new Map;

    function NF(FF, jF, pF) {
      let HF = 0,
        oF = 0;
      return function(FF) {
        let jF = PF.get(FF);
        if (void 0 === jF) {
          const HF = [];
          for (const {
              offset: jF
            }
            of rF(FF, 0).cells) {
            var pF;
            HF[jF[1]] = (null !== (pF = HF[jF[1]]) && void 0 !== pF ? pF : 0) + 1
          }
          jF = HF, PF.set(FF, jF)
        }
        return jF
      }(FF).forEach(((FF, pF) => {
        HF += FF, pF > jF && (oF += FF)
      })), {
        id: FF,
        filled: HF - oF - pF,
        total: HF
      }
    }
    class Fj {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(FF) {
        this.shown = FF, this.topOpen = 0, null === FF && this.Hq(null)
      }
      update(FF, jF, pF) {
        const HF = this.shown;
        null !== HF && (FF >= jF && (this.topOpen = pF), this.Hq(NF(HF.id, jF - HF.y, FF >= jF ? pF : this.topOpen + pF)))
      }
      Hq(FF) {
        const jF = this.progress;
        (null === FF || void 0 === FF ? void 0 : FF.id) === (null === jF || void 0 === jF ? void 0 : jF.id) && (null === FF || void 0 === FF ? void 0 : FF.filled) === (null === jF || void 0 === jF ? void 0 : jF.filled) && (null === FF || void 0 === FF ? void 0 : FF.total) === (null === jF || void 0 === jF ? void 0 : jF.total) || (this.progress = FF, OF.l.Hq(kF, FF, !0))
      }
    }
    const jj = "plotsPlotChanged",
      pj = "plotsGuideChanged",
      Hj = "plotsGuideDone";
    class oj {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(FF) {
        this.plot = FF, OF.l.Hq(jj, FF, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(FF) {
        this.guide = FF, OF.l.Hq(pj, FF, !0)
      }
      receiveGuideDone() {
        OF.l.Hq(Hj, void 0, !0)
      }
    }
    var vj = pF(1416),
      Wj = pF(40901),
      tj = pF(39224),
      Kj = pF(1688);

    function zj(FF) {
      let {
        onSkip: jF,
        className: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)();
      return (0, aF.jsx)("button", {
        type: "button",
        className: gF()("PlotsGuideSkipButton", pF),
        ...(0, Kj.f)(jF, "pointerup"),
        children: HF("tutorial:skip")
      })
    }

    function Cj(FF) {
      let {
        target: jF,
        placement: pF,
        spotlight: HF = null,
        children: oF
      } = FF;
      const {
        t: WF
      } = (0, CF.C)(), tF = (0, vF.useRef)(jF);
      return tF.current = jF, (0, vj.r)("popup", tF, null === HF ? null : HF.onSkip, null !== HF, null, "controller:menusSkipTutorial"), (0, aF.jsxs)(tj.i, {
        target: jF,
        placement: pF,
        className: gF()("PlotsGuideBubble", {
          Passive: null === HF
        }),
        spotlight: null !== HF,
        spotlightMargin: 30,
        children: [(0, aF.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, aF.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Wj,
            alt: "",
            draggable: !1
          }), (0, aF.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: WF("plotsGame:maverickName")
          }), null !== HF && (0, aF.jsx)(zj, {
            onSkip: HF.onSkip
          })]
        }), (0, aF.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: oF
        })]
      })
    }

    function qj(FF) {
      let {
        className: jF,
        icon: pF,
        title: HF,
        children: oF
      } = FF;
      return (0, aF.jsxs)("div", {
        className: gF()("PlotsCard", jF),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, aF.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, aF.jsx)(ZF.e, {
            name: pF
          })
        }), (0, aF.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, aF.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: HF
          }), oF]
        })]
      })
    }

    function gj(FF) {
      let {
        progress: jF,
        goal: pF
      } = FF;
      const HF = Math.min(jF, pF);
      return (0, aF.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, aF.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": pF,
          "aria-valuenow": HF,
          children: (0, aF.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${HF/pF})`
            }
          })
        }), (0, aF.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [HF, "/", pF]
        })]
      })
    }

    function ij(FF) {
      let {
        progress: jF,
        guide: pF
      } = FF;
      const {
        t: HF
      } = (0, CF.C)(), {
        isTouchScreen: oF
      } = (0, tF.p)(["isTouchScreen"]), vF = jF.filled < 5;
      return (0, aF.jsxs)(aF.Fragment, {
        children: [(vF || jF.total - jF.filled <= 5) && (0, aF.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, aF.jsx)("div", {
            ref: pF.bindHand,
            className: "PlotsGuideHand",
            children: (0, aF.jsx)(ZF.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, aF.jsx)(sF.h, {
          placement: "bottom",
          children: (0, aF.jsxs)(qj, {
            icon: "hammer",
            title: HF(mF(jF.id).displayName.translationKey),
            children: [vF && (0, aF.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: oF ? HF("plotsGame:guideBuildTouch") : lj(HF)
            }), (0, aF.jsx)(gj, {
              progress: jF.filled,
              goal: jF.total
            })]
          })
        })]
      })
    }

    function lj(FF) {
      const jF = zF.v["alt-fire"][0];
      return "Mouse3" === jF ? FF("plotsGame:guideBuildRightClick") : FF("plotsGame:guideBuildKeys", {
        key: (0, zF.m)(jF)
      })
    }

    function sj() {
      return (0, aF.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, aF.jsx)(ZF.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Zj = pF(1433),
      yj = pF(3848),
      Jj = pF(40728),
      Rj = pF(40489),
      Dj = pF(39268),
      hj = pF(10833),
      bj = pF(10858),
      Oj = pF(362),
      Yj = pF(40133);
    const Xj = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      Qj = [...Dj.c.blockRemoveActionRoots, ...Rj.d, ...hj.h, "Board", "Code Block", "Custom Lobby Block"],
      mj = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Ij = null;

    function Mj() {
      return Ij ??= function() {
        const FF = Tj(),
          jF = Math.max(...FF.map((FF => dF.i[FF].id))) + 1,
          pF = new Int32Array(jF),
          HF = new Int32Array(jF),
          oF = new Uint8Array(jF).fill(1),
          vF = new Uint8Array(jF),
          WF = new Uint8Array(jF),
          tF = new Array(jF).fill("Air"),
          KF = new Map,
          zF = FF => {
            let jF = KF.get(FF);
            return void 0 === jF && (jF = KF.size + 1, KF.set(FF, jF)), jF
          },
          CF = new Set(Qj);
        for (const gF of FF) {
          var qF;
          const {
            id: FF,
            meta: jF,
            altActionable: KF,
            canBePlacedOver: iF
          } = dF.i[gF];
          pF[FF] = zF(Lj(gF));
          const lF = jF.stairsCorner;
          if (null === lF) HF[FF] = pF[FF];
          else {
            const pF = lF.endsWith("Right");
            HF[FF] = zF(`${jF.rootName}|rot${pF?jF.rot%4+1:jF.rot}|${jF.halfblockPlacement}|${lF.replace("Right","Left")}`)
          }
          oF[FF] = iF ? 1 : 0, vF[FF] = KF || null !== jF.open || gF in Yj.c || CF.has(jF.rootName) || void 0 !== (0, Rj.g)(jF.rootName) ? 1 : 0;
          const {
            rootName: sF
          } = jF;
          WF[FF] = null !== jF.open || Rj.d.includes(sF) || sF.includes("Bookshelf") || sF.includes("Mailbox") ? 1 : 0, tF[FF] = null !== (qF = (0, Jj.e)(FF)) && void 0 !== qF ? qF : sF
        }
        return {
          kinds: pF,
          shapes: HF,
          empty: oF,
          inUse: vF,
          ownAltActionMessage: WF,
          placingItems: tF
        }
      }(), Ij
    }

    function Tj() {
      return Object.keys(dF.i).filter((FF => dF.i[FF].name === FF))
    }

    function Lj(FF) {
      var jF;
      const pF = dF.i[FF],
        {
          rootName: HF,
          rot: oF
        } = pF.meta,
        [, ...vF] = (null !== (jF = pF.rootMetaDesc) && void 0 !== jF ? jF : FF).split("|"),
        WF = vF.filter((FF => !("meta" === FF || mj.test(FF) || (0, bj.q)(pF) && /^[nesw]+$/.test(FF) || hj.h.includes(HF) && /^[lrud]+$/.test(FF) || Oj.D.includes(HF) && /^(left|right)$/.test(FF))));
      return [HF, ...WF].map((FF => "fenceGate" === pF.model && FF === `rot${oF}` ? "rot" + ((oF - 1) % 2 + 1) : FF)).join("|")
    }

    function xj(FF, jF) {
      const {
        kinds: pF,
        shapes: HF
      } = Mj();
      return pF[FF] === pF[jF] || HF[FF] === HF[jF]
    }

    function fj(FF) {
      return 1 === Mj().empty[FF]
    }

    function aj(FF) {
      return Mj().placingItems[FF]
    }

    function Vj(FF) {
      return Xj.get(dF.i[FF].meta.rootName)
    }
    var Ej = pF(42028),
      dj = pF(182);
    class nj {
      constructor(FF) {
        this.api = FF, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(FF) {
        const jF = dj.i.Jq;
        this.chunks = [];
        for (let pF = 0; pF < FF.length; pF += 3) {
          const HF = Math.floor(FF[pF] / jF),
            oF = Math.floor(FF[pF + 1] / jF),
            vF = Math.floor(FF[pF + 2] / jF);
          this.watches(HF, oF, vF) || this.chunks.push(HF, oF, vF)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const FF = performance.now();
        if (FF - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = FF;
        let jF = !1;
        for (let pF = 0; pF < this.chunks.length; pF += 3) {
          const FF = this.api.getChunkVersion(this.chunks[pF], this.chunks[pF + 1], this.chunks[pF + 2]);
          this.versions[pF / 3] !== FF && (this.versions[pF / 3] = FF, jF = !0)
        }
        return jF
      }
      watches(FF, jF, pF) {
        for (let HF = 0; HF < this.chunks.length; HF += 3)
          if (this.chunks[HF] === FF && this.chunks[HF + 1] === jF && this.chunks[HF + 2] === pF) return !0;
        return !1
      }
    }
    var Bj = pF(42019);

    function Aj(FF, jF, pF, HF, oF) {
      if (!FF.isBlockInLoadedChunk(jF, HF - 6, pF) || !FF.isBlockInLoadedChunk(jF, HF + 6 + oF, pF) || !FF.canModifyBlockAt(jF, HF, pF)) return NaN;
      let vF = HF - 1;
      if (0 !== FF.getBlockId(jF, vF, pF)) {
        for (; vF < HF + 6 && 0 !== FF.getBlockId(jF, vF + 1, pF);) vF++;
        return vF
      }
      for (; vF > HF - 6;)
        if (vF--, 0 !== FF.getBlockId(jF, vF, pF)) return vF;
      return NaN
    }

    function Uj(FF, jF, pF, HF, oF) {
      let vF = 0;
      for (let WF = HF + 1; WF <= HF + oF; WF++) 0 !== FF.getBlockId(jF, WF, pF) && vF++;
      return vF
    }

    function ej(FF) {
      const jF = new Map;
      for (const WF of FF) {
        var pF;
        if (Number.isNaN(WF)) return null;
        jF.set(WF, (null !== (pF = jF.get(WF)) && void 0 !== pF ? pF : 0) + 1)
      }
      let HF = NaN,
        oF = 0;
      for (const [WF, tF] of jF)(tF > oF || tF === oF && WF < HF) && (HF = WF, oF = tF);
      let vF = 0;
      for (const WF of FF) vF += Math.abs(WF - HF);
      return vF
    }

    function Gj(FF, jF, pF, HF) {
      const {
        eye: oF,
        forward: vF,
        tanHalfFovX: WF,
        tanHalfFovY: tF
      } = FF, [KF, zF] = function(FF) {
        let [jF, pF, HF] = FF;
        const oF = Math.hypot(jF, HF),
          [vF, WF] = [HF / oF, -jF / oF];
        return [
          [vF, 0, WF],
          [pF * WF, HF * vF - jF * WF, -pF * vF]
        ]
      }(vF), [CF, qF] = [jF * WF, pF * tF], gF = vF[0] + CF * KF[0] + qF * zF[0], iF = vF[1] + qF * zF[1], lF = vF[2] + CF * KF[2] + qF * zF[2], sF = (HF - oF[1]) / iF;
      return sF > 0 && sF < 1 / 0 ? [oF[0] + sF * gF, oF[2] + sF * lF] : null
    }
    const Sj = "plotsBlueprintPlacementChanged",
      wj = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class cj {
      constructor(FF, jF) {
        this.api = FF, this.localPlayerId = jF, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = FF => {
          var jF, pF, HF, vF;
          const WF = null !== (jF = null === (pF = this.placing) || void 0 === pF ? void 0 : pF.rotation) && void 0 !== jF ? jF : 0,
            {
              size: tF
            } = rF(FF, WF),
            KF = this.api.LJ(this.localPlayerId),
            [zF, CF] = null !== (HF = null !== (vF = function(FF, jF, pF, HF) {
              const [oF, vF, WF] = jF, [tF, KF, zF] = [Math.floor(pF[0]), Math.floor(pF[1]), Math.floor(pF[2])], CF = 6 + Math.max(oF, WF) / 2, [qF, gF] = [Math.ceil(CF + oF / 2), Math.ceil(CF + WF / 2)], [iF, lF] = [tF - qF, zF - gF], [sF, ZF] = [2 * qF + 1, 2 * gF + 1], yF = new Float64Array(sF * ZF), JF = new Uint16Array(sF * ZF);
              for (let OF = 0; OF < sF; OF++)
                for (let jF = 0; jF < ZF; jF++) {
                  const pF = Aj(FF, iF + OF, lF + jF, KF, vF);
                  yF[OF * ZF + jF] = pF, Number.isNaN(pF) || (JF[OF * ZF + jF] = Uj(FF, iF + OF, lF + jF, pF, vF))
                }
              const RF = Math.hypot(HF[0], HF[2]),
                DF = [];
              let hF = null,
                bF = 1 / 0;
              for (let OF = 0; OF + oF <= sF; OF++)
                for (let FF = 0; FF + WF <= ZF; FF++) {
                  const [jF, vF] = [iF + OF, lF + FF], [KF, qF] = [jF + oF / 2 - pF[0], vF + WF / 2 - pF[2]], gF = Math.hypot(KF, qF);
                  if (gF > CF || tF >= jF - 2 && tF < jF + oF + 2 && zF >= vF - 2 && zF < vF + WF + 2) continue;
                  DF.length = 0;
                  let sF = 0;
                  for (let pF = 0; pF < oF; pF++)
                    for (let jF = 0; jF < WF; jF++) DF.push(yF[(OF + pF) * ZF + FF + jF]), sF += JF[(OF + pF) * ZF + FF + jF];
                  const YF = ej(DF);
                  if (null === YF) continue;
                  const XF = gF + 3 * (YF + sF) + (1 - (0 === RF ? 1 : (KF * HF[0] + qF * HF[2]) / (gF * RF))) / 2 * 6;
                  XF < bF && (bF = XF, hF = [jF, vF])
                }
              return hF
            }(this.api, tF, KF, this.camera.forward)) && void 0 !== vF ? vF : this.cornerOnTarget(tF)) && void 0 !== HF ? HF : [Math.floor(KF[0]) + 2, Math.floor(KF[2])];
          this.placing = {
            id: FF,
            rotation: WF,
            corner: [zF, this.playerLevel(), CF],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${oF} preview`)
        }, this.rotate = () => {
          const {
            id: FF,
            rotation: jF,
            corner: pF
          } = this.placing, oF = HF[(HF.indexOf(jF) + 1) % HF.length], [vF, , WF] = rF(FF, jF).size, [tF, , KF] = rF(FF, oF).size;
          this.moveTo(pF[0] + Math.floor(vF / 2) - Math.floor(tF / 2), pF[2] + Math.floor(WF / 2) - Math.floor(KF / 2), oF)
        }, this.hoverAt = (FF, jF) => {
          this.placing.hover = [FF, jF], this.moveCentreTo(this.camera, FF, jF)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (FF, jF) => {
          const pF = this.placing,
            {
              eye: HF,
              forward: oF,
              tanHalfFovX: vF,
              tanHalfFovY: WF
            } = this.camera,
            tF = {
              eye: [HF[0], HF[1], HF[2]],
              forward: [oF[0], oF[1], oF[2]],
              tanHalfFovX: vF,
              tanHalfFovY: WF
            },
            KF = pF.corner[1],
            zF = Gj(tF, FF, jF, KF);
          pF.hover = null, pF.drag = zF && {
            view: tF,
            ground: zF,
            corner: [pF.corner[0], pF.corner[2]],
            level: KF
          }
        }, this.dragTo = (FF, jF) => {
          const pF = this.placing.drag,
            HF = pF && Gj(pF.view, FF, jF, pF.level);
          null !== pF && null !== HF && this.moveTo(pF.corner[0] + Math.round(HF[0] - pF.ground[0]), pF.corner[1] + Math.round(HF[1] - pF.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const FF = this.view;
          FF.waiting || (FF.blocked ? this.Hq({
            ...FF,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const FF = this.placing,
            {
              id: jF,
              rotation: pF,
              corner: HF
            } = FF;
          this.api.sendCommand(`${oF} place ${jF} ${HF.join(" ")} ${pF}`), FF.sent = {
            atMs: performance.now(),
            corner: [...HF],
            rotation: pF,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${oF} preview off`))
        }, this.chunkWatch = new nj(FF), this.meshes = new Bj.k(FF)
      }
      getView() {
        return this.view
      }
      Mq() {
        const FF = this.placing;
        null !== FF && (null !== FF.sent && !FF.sent.timedOut && performance.now() - FF.sent.atMs > 3e3 ? (FF.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(FF) || this.chunkWatch.changed() || this.view.settled !== uj(FF, this.view.blocked)) && this.update())
      }
      afterRender(FF) {
        ! function(FF, jF) {
          for (let pF = 0; pF < 3; pF++) jF.eye[pF] = FF.cameraPosition[pF], jF.forward[pF] = FF.cameraDirection[pF];
          jF.tanHalfFovX = FF.tanHalfFovX, jF.tanHalfFovY = FF.tanHalfFovY
        }(FF, this.camera);
        const jF = this.placing;
        null !== jF && null !== jF.hover && this.moveCentreTo(this.camera, jF.hover[0], jF.hover[1])
      }
      Qq(FF) {
        const jF = this.placing;
        if (null === jF || null === jF.sent || "active" !== FF[0]) return;
        const {
          sent: pF
        } = jF, [, HF, oF, vF, WF, tF, KF] = FF;
        oF && HF === jF.id && KF === pF.rotation && vF === pF.corner[0] && WF === pF.corner[1] && tF === pF.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(FF) {
        let [jF, , pF] = FF;
        const HF = this.api.getTargetedBlock();
        if (null === HF) return null;
        const [oF, , vF] = HF.position;
        return [oF - Math.floor(jF / 2), vF - Math.floor(pF / 2)]
      }
      playerLevel() {
        var FF;
        const [jF, pF, HF] = this.api.LJ(this.localPlayerId);
        if (null !== (FF = this.api.getLocalPlayerMovement()) && void 0 !== FF && FF.onGround) return Math.ceil(pF - .01);
        const [oF, vF, WF] = [Math.floor(jF), Math.floor(pF), Math.floor(HF)];
        for (let tF = vF; tF >= vF - 2; tF--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(oF, tF, WF))) return tF + 1;
        return vF
      }
      followPlayerLevel(FF) {
        if (rj(FF)) return !1;
        const jF = this.playerLevel();
        return jF !== FF.corner[1] && (FF.corner[1] = jF, !0)
      }
      moveCentreTo(FF, jF, pF) {
        const HF = this.placing,
          oF = Gj(FF, jF, pF, HF.corner[1]);
        if (null !== oF) {
          const [FF, , jF] = rF(HF.id, HF.rotation).size;
          this.moveTo(Math.round(oF[0] - FF / 2), Math.round(oF[1] - jF / 2))
        }
      }
      moveTo(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const HF = this.placing;
        if (rj(HF)) return;
        const [oF, vF, WF] = HF.corner;
        if (this.centreOnPlot(oF, WF) && !this.centreOnPlot(FF, jF, pF))
          if (this.centreOnPlot(FF, WF, pF)) jF = WF;
          else {
            if (!this.centreOnPlot(oF, jF, pF)) return;
            FF = oF
          } FF === oF && jF === WF && pF === HF.rotation || (HF.rotation = pF, HF.corner = [FF, vF, jF], HF.moved = !0, HF.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: HF,
          corner: oF
        } = this.placing, [vF, , WF] = rF(HF, pF).size;
        return this.api.canModifyBlockAt(FF + Math.floor(vF / 2), oF[1], jF + Math.floor(WF / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Hq(null)
      }
      update() {
        const {
          id: FF,
          rotation: jF,
          corner: pF,
          refusals: HF
        } = this.placing, oF = new Bj.i, vF = [];
        let WF = !1,
          tF = 0;
        for (const {
            offset: qF,
            block: gF
          }
          of rF(FF, jF).cells) {
          const [FF, jF, HF] = [pF[0] + qF[0], pF[1] + qF[1], pF[2] + qF[2]];
          vF.push(FF, jF, HF);
          const KF = !this.api.canModifyBlockAt(FF, jF, HF),
            zF = this.api.getBlockId(FF, jF, HF),
            CF = !fj(zF) && !xj(this.api.blockNameToBlockId(gF), zF);
          WF ||= KF, tF += CF ? 1 : 0, KF || CF ? oF.add(FF, jF, HF, Bj.e, Bj.d) : oF.add(FF, jF, HF, Vj(gF), wj, (0, Ej.f)(gF))
        }
        this.chunkWatch.watch(vF), this.meshes.show(oF.toArray());
        const KF = this.view,
          zF = rj(this.placing),
          CF = uj(this.placing, WF);
        (null === KF || void 0 === KF ? void 0 : KF.id) === FF && KF.blocked === WF && KF.toClear === tF && KF.waiting === zF && KF.refusals === HF && KF.settled === CF || this.Hq({
          id: FF,
          blocked: WF,
          toClear: tF,
          waiting: zF,
          refusals: HF,
          settled: CF
        })
      }
      Hq(FF) {
        this.view = FF, OF.l.Hq(Sj, FF, !0)
      }
    }

    function uj(FF, jF) {
      let {
        moved: pF,
        stillSinceMs: HF
      } = FF;
      return !jF && performance.now() - HF >= (pF ? 1500 : 6e3)
    }

    function rj(FF) {
      let {
        sent: jF
      } = FF;
      return null !== jF && !jF.timedOut
    }
    var kj = pF(5701);
    class Pj {
      constructor(FF) {
        this.placement = FF, this.press = null
      }
      down(FF) {
        if (null !== this.press) return !1;
        const {
          id: jF,
          mouse: pF,
          x: HF,
          y: oF,
          atMs: vF
        } = FF;
        return this.press = {
          id: jF,
          mouse: pF,
          x: HF,
          y: oF,
          atMs: vF,
          moved: !1
        }, pF || this.placement.beginDrag(FF.ndcX, FF.ndcY), !0
      }
      move(FF) {
        const jF = this.press;
        null !== jF && jF.id === FF.id && (jF.moved ||= Math.hypot(FF.x - jF.x, FF.y - jF.y) > 8), FF.mouse ? this.placement.hoverAt(FF.ndcX, FF.ndcY) : (null === jF || void 0 === jF ? void 0 : jF.id) === FF.id && this.placement.dragTo(FF.ndcX, FF.ndcY)
      }
      up(FF) {
        const jF = this.press;
        (null === jF || void 0 === jF ? void 0 : jF.id) === FF.id && (this.move(FF), this.end(), !jF.moved && (jF.mouse || FF.atMs - jF.atMs <= 250) && this.placement.tap())
      }
      cancel(FF) {
        var jF;
        (null === (jF = this.press) || void 0 === jF ? void 0 : jF.id) === FF && this.end()
      }
      leave(FF) {
        let {
          id: jF,
          mouse: pF
        } = FF;
        pF && this.placement.endHover(), this.cancel(jF)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Nj = "PlotsPlacementLayer";

    function Fp(FF) {
      let {
        placement: jF
      } = FF;
      return null === (0, KF.j)(Sj, jF.getView()) ? null : (0, aF.jsx)(jp, {
        placement: jF
      })
    }

    function jp(FF) {
      let {
        placement: jF
      } = FF;
      (0, kj.b)(!0, !0, Nj);
      const pF = (0, vF.useMemo)((() => new Pj(jF)), [jF]);
      return (0, aF.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: FF => {
          "mouse" === FF.pointerType && 0 !== FF.button || !pF.down(pp(FF)) || FF.currentTarget.setPointerCapture(FF.pointerId)
        },
        onPointerMove: FF => {
          pF.move(pp(FF))
        },
        onPointerUp: FF => {
          pF.up(pp(FF))
        },
        onPointerCancel: FF => {
          pF.cancel(FF.pointerId)
        },
        onLostPointerCapture: FF => {
          pF.cancel(FF.pointerId)
        },
        onPointerLeave: FF => {
          pF.leave(pp(FF))
        },
        "aria-hidden": !0
      })
    }

    function pp(FF) {
      const {
        left: jF,
        top: pF,
        width: HF,
        height: oF
      } = FF.currentTarget.getBoundingClientRect();
      return {
        id: FF.pointerId,
        mouse: "mouse" === FF.pointerType,
        x: FF.clientX,
        y: FF.clientY,
        ndcX: (FF.clientX - jF) / HF * 2 - 1,
        ndcY: 1 - (FF.clientY - pF) / oF * 2,
        atMs: FF.timeStamp
      }
    }

    function Hp() {
      return (0, Zj.k)().some((FF => FF !== Zj.d && FF !== Nj))
    }
    const op = 2500;

    function vp(FF) {
      let {
        hud: jF,
        guide: pF,
        tracker: HF,
        placement: oF,
        children: WF
      } = FF;
      const {
        t: qF
      } = (0, CF.C)(), {
        isTouchScreen: gF
      } = (0, tF.p)(["isTouchScreen"]), iF = (0, KF.j)(pj, jF.getGuide()), lF = (0, KF.j)(jj, jF.getPlot()), sF = (0, KF.j)(kF, HF.get()), ZF = function(FF) {
        const {
          openInGameMenuName: jF,
          openEverythingMenuName: pF,
          loadingOverlayVisible: HF
        } = (0, tF.p)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), oF = (0, yj.e)(), [WF, zF] = (0, vF.useState)(Hp);
        (0, vF.useEffect)((() => {
          const FF = () => {
            zF(Hp())
          };
          FF();
          const jF = (0, Zj.j)(FF),
            pF = (0, Zj.i)(FF);
          return () => {
            jF(), pF()
          }
        }), []);
        const CF = (0, KF.j)(Sj, FF.getView()),
          qF = "clientGame" === jF;
        return {
          hudHidden: oF || HF,
          journalOpen: qF,
          covered: WF || null !== pF || null !== jF && !qF,
          placing: null === CF ? null : CF.settled ? "placeBuild" : "placeSpot"
        }
      }(oF), yF = function(FF, jF, pF) {
        return "none" === FF[0] || pF.hudHidden || pF.journalOpen || pF.covered ? null : null !== pF.placing ? pF.placing : null !== jF ? "build" : "choose" === FF[1] ? "openJournal" : null
      }(iF, null === sF ? null : sF.id, ZF), JF = function() {
        const [FF, jF] = (0, vF.useState)(null), [pF, HF] = (0, vF.useState)(!1);
        return (0, KF.h)(Hj, (() => {
          jF(performance.now())
        })), (0, vF.useEffect)((() => {
          if (null === FF) return;
          const jF = window.setTimeout((() => {
              HF(!0)
            }), op),
            pF = window.setTimeout((() => {
              HF(!1)
            }), 7500);
          return () => {
            window.clearTimeout(jF), window.clearTimeout(pF)
          }
        }), [FF]), pF
      }() && !ZF.hudHidden && !ZF.covered && !ZF.journalOpen && null === ZF.placing, [RF, DF] = (0, vF.useState)(!1);
      (0, vF.useEffect)((() => {
        ZF.journalOpen && DF(!0)
      }), [ZF.journalOpen]);
      const [hF, OF] = (0, vF.useState)(null), [YF, XF] = (0, vF.useState)(null), [QF, mF] = (0, vF.useState)(null), IF = (0, vF.useMemo)((() => ({
        hint: yF,
        journalRef: OF,
        placementCardRef: XF,
        buildRef: mF
      })), [yF]), MF = "plot" === lF[0] && "own" === lF[5], TF = gF && !RF && MF ? {
        onSkip: pF.skip
      } : null;
      return (0, aF.jsxs)(bF.Provider, {
        value: IF,
        children: [WF, "openJournal" === yF && null !== hF && (0, aF.jsx)(Cj, {
          target: hF,
          placement: "left",
          spotlight: TF,
          children: gF ? qF("plotsGame:guideOpenJournal") : qF("plotsGame:guideOpenJournalKeys", {
            key: (0, zF.m)(VF)
          })
        }), "placeSpot" === yF && null !== YF && (0, aF.jsxs)(aF.Fragment, {
          children: [gF && (0, aF.jsx)(sj, {}), (0, aF.jsx)(Cj, {
            target: YF,
            placement: "top",
            children: qF(gF ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === yF && null !== QF && null !== YF && (0, aF.jsx)(Cj, {
          target: gF ? QF : YF,
          placement: "top",
          children: qF(gF ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === yF && null !== sF && (0, aF.jsx)(ij, {
          progress: sF,
          guide: pF
        }), JF && null !== hF && (0, aF.jsx)(Cj, {
          target: hF,
          placement: "left",
          children: qF("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Wp = pF(40825),
      tp = pF(40827);
    class Kp {
      constructor(FF, jF, pF) {
        this.api = FF, this.localPlayerId = jF, this.nextCell = pF, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = FF => {
          this.hand = FF
        }
      }
      afterRender(FF) {
        const jF = this.hand;
        if (null === jF) return;
        const pF = this.nextCell.get();
        if (null === pF) return void(0, Wp.h)(jF, !0);
        const HF = (0, tp.d)(jF, FF, this.api.getPositionView(this.localPlayerId), pF, 1, 40);
        null !== HF && (0, Wp.e)(jF, Math.round(100 * HF.x) / 100, Math.round(100 * HF.y) / 100)
      }
    }
    var zp = pF(1665),
      Cp = pF(5687),
      qp = pF(861);
    const gp = {
        farm_hut: pF.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: pF.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: pF.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: pF.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: pF.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: pF.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: pF.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: pF.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: pF.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: pF.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: pF.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: pF.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      ip = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      lp = ["market_stand", "rusticHome_tent", "farm_hut"].map((FF => ({
        id: FF,
        blocks: rF(FF, 0).cells.length
      }))).sort(((FF, jF) => FF.blocks - jF.blocks)).map(((FF, jF) => ({
        ...FF,
        effortKey: ip[jF]
      })));

    function sp(FF) {
      let {
        onBuild: jF
      } = FF;
      const {
        t: pF
      } = (0, CF.C)();
      return (0, aF.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, aF.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, aF.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: pF("plotsGame:guidePickTitle")
          }), (0, aF.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, aF.jsx)("img", {
              src: Wj,
              alt: "",
              draggable: !1
            }), pF("plotsGame:guidePickNote")]
          }), (0, aF.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: lp.map((FF => {
              let {
                id: HF,
                blocks: oF,
                effortKey: vF
              } = FF;
              return (0, aF.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, aF.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    jF(HF)
                  },
                  children: (0, aF.jsx)("img", {
                    src: gp[HF],
                    alt: "",
                    draggable: !1
                  })
                }), (0, aF.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, aF.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, aF.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: pF(mF(HF).displayName.translationKey)
                    }), (0, aF.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: pF(vF)
                    }), (0, aF.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: pF("plotsGame:journalBlocks", {
                        blocks: String(oF)
                      })
                    })]
                  }), (0, aF.jsx)(zp.l, {
                    onClick: () => {
                      jF(HF)
                    },
                    children: pF("plotsGame:placementBuild")
                  })]
                })]
              }, HF)
            }))
          })]
        })
      })
    }

    function Zp(FF) {
      let {
        direction: jF,
        disabled: pF,
        onTurn: HF
      } = FF;
      const {
        t: oF
      } = (0, CF.C)();
      return (0, aF.jsx)("div", {
        className: gF()("PlotsJournalArrow", jF),
        children: (0, aF.jsx)(zp.f, {
          disabled: pF,
          ariaLabel: oF("Forward" === jF ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            HF(jF)
          },
          children: (0, aF.jsx)(ZF.e, {
            name: "angle-up"
          })
        })
      })
    }
    const yp = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Jp(FF) {
      let {
        page: jF,
        building: pF,
        onBuild: HF,
        onPutAway: oF
      } = FF;
      const {
        t: vF
      } = (0, CF.C)(), {
        displayName: WF,
        tier: tF
      } = mF(jF.id), KF = rF(jF.id, 0).cells.length, zF = "locked" === jF.state, qF = pF ? zp.f : zp.l;
      return (0, aF.jsxs)("article", {
        className: gF()("PlotsJournalPage", {
          Locked: zF
        }),
        children: [(0, aF.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: vF(WF.translationKey)
        }), (0, aF.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [vF(yp[tF]), " \xb7 ", vF("plotsGame:journalBlocks", {
            blocks: String(KF)
          })]
        }), (0, aF.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [QF.map((FF => (0, aF.jsx)("img", {
            className: gF()({
              Shown: FF === jF.id
            }),
            src: gp[FF],
            alt: "",
            draggable: !1
          }, FF))), "completed" === jF.state && (0, aF.jsx)("span", {
            className: "PlotsJournalStamp",
            children: vF("plotsGame:journalBuilt")
          }), zF && (0, aF.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, aF.jsx)(ZF.e, {
              name: "lock"
            })
          })]
        }), null !== jF.note && (0, aF.jsx)("p", {
          className: "PlotsJournalNote",
          children: vF(jF.note)
        }), (0, aF.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === jF.state && (0, aF.jsx)("p", {
            className: "PlotsJournalHint",
            children: vF("plotsGame:journalLocked", {
              name: vF(mF(jF.unlockedBy).displayName.translationKey)
            })
          }), jF.active && (0, aF.jsxs)(aF.Fragment, {
            children: [(0, aF.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: vF("plotsGame:journalBuilding")
            }), (0, aF.jsx)(zp.g, {
              onClick: oF,
              children: vF("plotsGame:journalPutAway")
            })]
          }), !zF && !jF.active && (0, aF.jsx)(qF, {
            onClick: () => {
              HF(jF.id)
            },
            children: vF("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Rp(FF) {
      let {
        className: jF,
        page: pF,
        hidden: HF,
        building: oF,
        journal: vF
      } = FF;
      return (0, aF.jsxs)("div", {
        ref: FF => {
          null !== FF && (FF.inert = HF)
        },
        className: gF()("PlotsJournalSide", jF),
        children: [void 0 !== pF && (0, aF.jsx)(Jp, {
          page: pF,
          building: oF,
          onBuild: vF.build,
          onPutAway: vF.putAway
        }), void 0 === pF && (0, aF.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Dp = pF(2197);

    function hp(FF) {
      return Math.cos((0, Dp.l)(FF))
    }

    function bp(FF) {
      return (0, Dp.D)(Math.acos(Oj.c.clamp(FF, -1, 1)))
    }

    function Op(FF, jF, pF, HF, oF) {
      const vF = Math.abs(jF - FF),
        WF = (0, Dp.D)(oF / (pF * Math.abs(Math.sin((0, Dp.l)(FF))))),
        tF = 450 * Math.min(1, vF / HF),
        KF = WF > 0 ? 3 * vF / WF : 1 / 0;
      return Math.round(Math.max(120, Math.min(tF, KF)))
    }
    class Yp {
      constructor() {
        this.samples = []
      }
      add(FF, jF) {
        for (this.samples.push({
            x: FF,
            at: jF
          }); jF - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const FF = this.samples[0],
          jF = this.samples[this.samples.length - 1];
        return jF.at > FF.at ? (jF.x - FF.x) / (jF.at - FF.at) : 0
      }
    }
    var Xp = pF(4612);

    function Qp(FF) {
      return bp(new DOMMatrixReadOnly(getComputedStyle(FF).transform).m11)
    }

    function mp(FF, jF) {
      FF.style.transform = `rotateY(${-jF}deg)`, FF.classList.add("Turning")
    }

    function Ip(FF, jF, pF) {
      const [HF, oF] = (0, vF.useState)(pF), WF = (0, vF.useRef)(null), tF = (0, vF.useRef)(null), KF = (0, vF.useRef)({
        Forward: null,
        Back: null
      }), zF = jF ? 2 : 1, CF = jF ? 180 : 90, qF = HF - HF % zF, gF = qF > 0, iF = qF + zF < FF, lF = (0, vF.useCallback)((() => {
        const FF = tF.current;
        return null === FF ? qF : (tF.current = null, FF.animation.cancel(), (jF = KF.current[FF.direction]).style.transform = "", jF.classList.remove("Turning"), null === FF.next ? qF : (oF(FF.next), FF.next));
        var jF
      }), [qF]), sF = (0, vF.useCallback)(((FF, jF, pF, HF) => {
        const oF = KF.current[FF],
          vF = Qp(oF),
          WF = jF === ("Forward" === FF) ? CF : 0;
        mp(oF, WF);
        const qF = oF.animate([{
          transform: `rotateY(${-vF}deg)`
        }, {
          transform: `rotateY(${-WF}deg)`
        }], {
          duration: (0, Xp.b)() ? 0 : Op(vF, WF, oF.offsetWidth, CF, WF > vF ? -pF : pF),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        tF.current = {
          direction: FF,
          animation: qF,
          next: jF ? HF + ("Forward" === FF ? zF : -zF) : null
        }, qF.onfinish = () => {
          var FF;
          (null === (FF = tF.current) || void 0 === FF ? void 0 : FF.animation) === qF && lF()
        }
      }), [zF, CF, lF]), ZF = (0, vF.useCallback)((jF => {
        if (null !== WF.current) return;
        const pF = lF();
        ("Forward" === jF ? pF + zF < FF : pF > 0) && sF(jF, !0, 0, pF)
      }), [lF, sF, zF, FF]);
      (0, vF.useEffect)((() => () => {
        var FF;
        null === (FF = tF.current) || void 0 === FF || FF.animation.cancel()
      }), []), (0, vF.useEffect)((() => {
        const FF = FF => {
          var jF;
          FF.pointerId !== (null === (jF = WF.current) || void 0 === jF ? void 0 : jF.pointerId) || WF.current.following || (WF.current = null)
        };
        return window.addEventListener("pointerup", FF), () => {
          window.removeEventListener("pointerup", FF)
        }
      }), []);
      const yF = (FF, jF, pF) => {
          const HF = function(FF, jF, pF, HF) {
            return (FF < 0 ? pF : HF) ? Oj.c.clampAbs(FF, jF) : Math.sign(FF) * jF * (1 - 1 / (.55 * Math.abs(FF) / jF + 1))
          }(FF.base + pF, zF * FF.width, iF, gF);
          return "Forward" === jF ? Math.min(HF, 0) : Math.max(HF, 0)
        },
        JF = (FF, jF) => {
          const pF = WF.current;
          if (WF.current = null, null === pF.direction) return;
          pF.speed.add(FF, jF);
          const HF = pF.speed.get(),
            oF = yF(pF, pF.direction, FF - pF.x);
          sF(pF.direction, null !== function(FF, jF, pF, HF, oF) {
            if (Math.abs(jF) >= .3 ? Math.sign(jF) !== Math.sign(FF) : Math.abs(FF) < .5 * pF) return null;
            const vF = FF < 0 ? "Forward" : "Back";
            return ("Forward" === vF ? HF : oF) ? vF : null
          }(oF, HF, zF * pF.width, iF, gF), HF, qF)
        },
        RF = {
          onPointerDown: FF => {
            var jF;
            if (!FF.isPrimary || 0 !== FF.button || null !== tF.current && null !== FF.target.closest("button")) return;
            const pF = new Yp;
            pF.add(FF.clientX, FF.timeStamp);
            const HF = KF.current.Forward.offsetWidth,
              oF = tF.current;
            tF.current = null;
            let vF = 0;
            if (null !== oF) {
              const jF = KF.current[oF.direction],
                pF = Qp(jF);
              oF.animation.cancel(), mp(jF, pF), vF = function(FF, jF, pF, HF) {
                return (FF < 0 ? pF : HF) ? FF : Math.sign(FF) * jF * (1 / (1 - Math.min(Math.abs(FF) / jF, .99)) - 1) / .55
              }(function(FF, jF, pF, HF) {
                return pF * (hp(jF) - hp("Forward" === FF ? 0 : HF))
              }(oF.direction, pF, HF, CF), zF * HF, iF, gF), FF.currentTarget.setPointerCapture(FF.pointerId)
            }
            WF.current = {
              pointerId: FF.pointerId,
              x: FF.clientX,
              y: FF.clientY,
              base: vF,
              width: HF,
              following: null !== oF,
              direction: null !== (jF = null === oF || void 0 === oF ? void 0 : oF.direction) && void 0 !== jF ? jF : null,
              speed: pF
            }
          },
          onPointerMove: FF => {
            const jF = WF.current;
            if (null === jF || FF.pointerId !== jF.pointerId) return;
            if (0 === FF.buttons) return void JF(FF.clientX, FF.timeStamp);
            const pF = FF.clientX - jF.x;
            !jF.following && function(FF, jF) {
              return Math.abs(FF) > 8 && Math.abs(FF) > Math.abs(jF)
            }(pF, FF.clientY - jF.y) && (jF.following = !0, jF.direction = pF < 0 ? "Forward" : "Back", FF.currentTarget.setPointerCapture(FF.pointerId)), null !== jF.direction && (jF.speed.add(FF.clientX, FF.timeStamp), mp(KF.current[jF.direction], function(FF, jF, pF, HF) {
              const oF = pF * hp("Forward" === FF ? 0 : HF) + jF;
              return Oj.c.clamp(bp(oF / pF), 0, HF)
            }(jF.direction, yF(jF, jF.direction, pF), jF.width, CF)))
          },
          onPointerUp: FF => {
            var jF;
            FF.pointerId === (null === (jF = WF.current) || void 0 === jF ? void 0 : jF.pointerId) && JF(FF.clientX, FF.timeStamp)
          },
          onPointerCancel: FF => {
            const jF = WF.current;
            FF.pointerId === (null === jF || void 0 === jF ? void 0 : jF.pointerId) && (WF.current = null, null !== jF.direction && sF(jF.direction, !1, 0, qF))
          }
        };
      return {
        first: qF,
        step: zF,
        canGoBack: gF,
        canGoForward: iF,
        turnPage: ZF,
        leaves: KF,
        pagesHandlers: RF
      }
    }

    function Mp(FF, jF) {
      return FF > jF && FF >= 600
    }

    function Tp(FF) {
      let {
        journal: jF,
        hud: pF,
        guide: HF
      } = FF;
      const {
        t: oF
      } = (0, CF.C)(), tF = (0, KF.j)(xF, jF.getPages()), zF = (0, KF.j)(pj, pF.getGuide()), qF = tF.find((FF => FF.active)), iF = (lF = zF, sF = void 0 === qF ? null : qF.id, "active" === lF[0] && null === sF);
      var lF, sF;
      const ZF = (0, qp.p)(Mp),
        {
          first: yF,
          step: JF,
          canGoBack: hF,
          canGoForward: bF,
          turnPage: OF,
          leaves: YF,
          pagesHandlers: XF
        } = Ip(tF.length, ZF, (() => function(FF) {
          const jF = FF.findIndex((FF => FF.active));
          return -1 !== jF ? jF : Math.max(0, FF.findIndex((FF => "open" === FF.state)))
        }(tF)));
      (0, vF.useEffect)((() => {
        jF.onOpened()
      }), [jF]), (0, RF.b)((FF => !iF && ("ArrowLeft" === FF.code || "ArrowRight" === FF.code) && !(0, DF.isTypingInInput)()), (FF => {
        FF.stopPropagation(), OF("ArrowLeft" === FF.code ? "Back" : "Forward")
      }));
      const QF = void 0 !== qF,
        mF = (FF, pF, HF) => (0, aF.jsx)(Rp, {
          className: FF,
          page: pF >= 0 && pF < tF.length ? tF[pF] : void 0,
          hidden: HF,
          building: QF,
          journal: jF
        });
      return (0, aF.jsx)(Cp.b, {
        close: WF.n,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, aF.jsxs)("section", {
          className: gF()("PlotsJournal", {
            Spread: ZF
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": oF("plotsGame:journalTitle"),
          children: [(0, aF.jsx)(zp.h, {
            className: "PlotsJournalClose",
            onClick: WF.n
          }), "active" === zF[0] && (0, aF.jsx)(zj, {
            className: "PlotsJournalGuideSkip",
            onSkip: HF.skip
          }), iF && (0, aF.jsx)(sp, {
            onBuild: jF.build
          }), !iF && (0, aF.jsx)(Zp, {
            direction: "Back",
            disabled: !hF,
            onTurn: OF
          }), (0, aF.jsx)("div", {
            hidden: iF,
            className: "PlotsJournalBookPages",
            ...XF,
            children: (0, aF.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [ZF && mF("Left", yF - 2, !0), mF("Right", yF + 2 * JF - 1, !0), (0, aF.jsxs)("div", {
                ref: FF => {
                  YF.current.Back = FF
                },
                className: "PlotsJournalLeaf Back",
                children: [mF("Recto", yF - 1, !0), ZF && mF("Verso", yF, !1)]
              }), (0, aF.jsxs)("div", {
                ref: FF => {
                  YF.current.Forward = FF
                },
                className: "PlotsJournalLeaf Forward",
                children: [mF("Recto", yF + JF - 1, !1), ZF && mF("Verso", yF + JF, !0)]
              })]
            })
          }), !iF && (0, aF.jsx)(Zp, {
            direction: "Forward",
            disabled: !bF,
            onTurn: OF
          })]
        })
      })
    }

    function Lp(FF, jF, pF, HF, oF) {
      const vF = Math.hypot(...jF.dir);
      if (!Number.isFinite(vF) || 0 === vF) return -1;
      const {
        from: WF,
        reach: tF,
        solid: KF
      } = jF, zF = [jF.dir[0] / vF, jF.dir[1] / vF, jF.dir[2] / vF], CF = null === KF ? tF : Math.min(tF, function(FF, jF, pF) {
        const HF = xp(FF, jF, pF);
        if (HF !== 1 / 0) return HF;
        return (pF[0] + .5 - FF[0]) * jF[0] + (pF[1] + .5 - FF[1]) * jF[1] + (pF[2] + .5 - FF[2]) * jF[2]
      }(WF, zF, KF) + .75);
      let qF = -1,
        gF = 1 / 0,
        iF = 1 / 0;
      for (let lF = 0; lF < FF.length; lF += 4) {
        const jF = [FF[lF], FF[lF + 1], FF[lF + 2]],
          vF = oF(lF) ? tF : CF;
        let KF = -1,
          sF = xp(WF, zF, jF);
        if (sF > vF) {
          const FF = [jF[0] + .5 - WF[0], jF[1] + .5 - WF[1], jF[2] + .5 - WF[2]];
          if (sF = FF[0] * zF[0] + FF[1] * zF[1] + FF[2] * zF[2], sF <= 0 || sF > vF) continue;
          if (KF = Math.hypot(FF[0] - sF * zF[0], FF[1] - sF * zF[1], FF[2] - sF * zF[2]), KF > .7 || !HF(lF)) continue
        }(KF < gF || KF === gF && sF < iF) && pF(lF) && (qF = lF, gF = KF, iF = sF)
      }
      return qF
    }

    function xp(FF, jF, pF) {
      let HF = 0,
        oF = 1 / 0;
      for (let vF = 0; vF < 3; vF++) {
        const WF = pF[vF] - FF[vF];
        if (0 === jF[vF]) {
          if (WF > 0 || WF + 1 < 0) return 1 / 0;
          continue
        }
        const tF = WF / jF[vF],
          KF = (WF + 1) / jF[vF];
        HF = Math.max(HF, Math.min(tF, KF)), oF = Math.min(oF, Math.max(tF, KF))
      }
      return HF <= oF ? HF : 1 / 0
    }
    var fp = pF(39242),
      ap = pF(40373),
      Vp = pF(40853);
    const Ep = [1, 1, 1];
    class dp {
      constructor(FF) {
        this.api = FF, this.meshes = null, this.shown = null
      }
      show(FF) {
        if (!(0, fp.i)(FF, this.shown))
          if (this.shown = null === FF ? null : [FF[0], FF[1], FF[2]], null !== this.meshes)
            for (const jF of this.meshes) this.api.setGameMesh(jF, null === FF ? {
              visible: !1
            } : {
              anchor: FF,
              visible: !0
            });
          else if (null !== FF) {
          const jF = [ap.h, ap.h, ap.h, 0, 0, 0];
          this.meshes = [this.build([jF], ap.i, FF), this.build((0, ap.d)(), ap.n, FF)]
        }
      }
      dispose() {
        for (const jF of null !== (FF = this.meshes) && void 0 !== FF ? FF : []) {
          var FF;
          this.api.disposeGameMesh(jF)
        }
        this.meshes = null, this.shown = null
      }
      build(FF, jF, pF) {
        const HF = [],
          oF = [];
        for (const [vF, WF, tF, KF, zF, CF] of FF)(0, Vp.e)(HF, oF, [KF + .5, zF + .5, CF + .5], [vF, WF, tF]);
        return this.api.createGameMesh({
          positions: HF,
          indices: oF
        }, {
          rgb: Ep,
          alpha: jF,
          onTop: !0
        }, pF)
      }
    }

    function np(FF, jF) {
      const pF = dj.i.yy / 2;
      return FF[0] < jF[0] + pF && FF[0] + 1 > jF[0] - pF && FF[1] < jF[1] + dj.i.Jy && FF[1] + 1 > jF[1] && FF[2] < jF[2] + pF && FF[2] + 1 > jF[2] - pF
    }

    function Bp(FF, jF) {
      return FF.getClientOption(jF, "blockReach") + 1
    }
    class Ap {
      constructor(FF, jF, pF) {
        this.api = FF, this.localPlayerId = jF, this.foreseen = pF, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(FF) {
        this.cells = FF
      }
      playerMoved() {
        return Up(this.api.getPositionView(this.localPlayerId)).some(((FF, jF) => FF !== this.playerCells[jF]))
      }
      Di(FF) {
        const jF = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Up(jF)), this.next = this.pickFrom(null === FF ? [jF[0], jF[1] + 1, jF[2]] : (0, fp.e)(FF), (() => !1)), this.next
      }
      pickFrom(FF, jF) {
        const pF = this.api.getPositionView(this.localPlayerId),
          HF = [pF[0], pF[1] + dj.i.Jy * dj.i.playerEyeToHeightRatio, pF[2]],
          oF = Bp(this.api, this.localPlayerId),
          {
            cells: vF
          } = this,
          WF = FF => [vF[FF], vF[FF + 1], vF[FF + 2]],
          tF = function(FF, jF, pF, HF, oF, vF) {
            let WF = -1,
              tF = -1,
              KF = 1 / 0;
            for (let zF = 0; zF < FF.length; zF += jF) {
              const jF = (vF(zF) ? 2 : 0) + (HF(zF) ? 1 : 0);
              if (jF < tF || oF(zF)) continue;
              const CF = (FF[zF] + .5 - pF[0]) ** 2 + (FF[zF + 1] + .5 - pF[1]) ** 2 + (FF[zF + 2] + .5 - pF[2]) ** 2;
              (jF > tF || CF < KF) && (WF = zF, tF = jF, KF = CF)
            }
            return WF
          }(vF, 4, FF, (FF => 1 === vF[FF + 3]), (FF => {
            const HF = WF(FF);
            return np(HF, pF) || this.foreseen.has(HF.join()) || jF(HF)
          }), (FF => function(FF, jF, pF) {
            return (jF[0] + .5 - FF[0]) ** 2 + (jF[1] + .5 - FF[1]) ** 2 + (jF[2] + .5 - FF[2]) ** 2 <= pF ** 2
          }(HF, WF(FF), oF)));
        return -1 === tF ? null : WF(tF)
      }
    }

    function Up(FF) {
      let [jF, pF, HF] = FF;
      const oF = dj.i.yy / 2;
      return [Math.floor(jF), Math.floor(pF), Math.floor(HF), Math.floor(jF - oF), Math.floor(jF + oF), Math.floor(pF + dj.i.Jy), Math.floor(HF - oF), Math.floor(HF + oF)]
    }
    class ep {
      constructor(FF, jF, pF) {
        this.api = FF, this.localPlayerId = jF, this.pickNext = pF, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(FF) {
        const [jF, , pF] = FF.cameraDirection, HF = Math.hypot(jF, pF);
        HF > .001 && (this.heading = [jF / HF, pF / HF])
      }
      tapped(FF, jF, pF) {
        const HF = Bp(this.api, this.localPlayerId),
          {
            origin: oF,
            direction: vF
          } = this.api.getActionRay(),
          WF = [...oF],
          tF = [
            [WF, [WF[0] + vF[0] * HF, WF[1] + vF[1] * HF, WF[2] + vF[2] * HF]]
          ];
        null !== FF && tF.push([WF, (0, fp.e)(FF)]), this.tap = {
          lines: tF,
          next: jF,
          ms: pF
        }
      }
      filled(FF, jF) {
        this.tap = null, this.turnFrom(FF, jF), this.retry(jF)
      }
      arrived(FF, jF) {
        const {
          tap: pF
        } = this;
        if (null === pF || jF - pF.ms > 1500) return null;
        const HF = (0, fp.e)(FF);
        return (0, fp.i)(pF.next, FF) || pF.lines.some((FF => {
          let [jF, pF] = FF;
          return function(FF, jF, pF) {
            const HF = [pF[0] - jF[0], pF[1] - jF[1], pF[2] - jF[2]],
              oF = [FF[0] - jF[0], FF[1] - jF[1], FF[2] - jF[2]],
              vF = HF[0] ** 2 + HF[1] ** 2 + HF[2] ** 2,
              WF = 0 === vF ? 0 : Math.min(1, Math.max(0, (oF[0] * HF[0] + oF[1] * HF[1] + oF[2] * HF[2]) / vF));
            return Math.hypot(oF[0] - HF[0] * WF, oF[1] - HF[1] * WF, oF[2] - HF[2] * WF)
          }(HF, jF, pF) <= .9
        })) ? (this.tap = null, this.turnFrom(FF, jF), pF.ms) : null
      }
      turnFrom(FF, jF) {
        this.pending = {
          from: FF,
          ms: jF,
          turnMs: Math.max(50, Math.min(250, jF - this.lastFillMs))
        }, this.lastFillMs = jF
      }
      retry(FF) {
        const {
          pending: jF
        } = this;
        if (null === jF) return;
        if (FF - jF.ms > 1500) return void(this.pending = null);
        const pF = this.pickNext((0, fp.e)(jF.from), (FF => (0, fp.i)(FF, jF.from)));
        if (null === pF) return;
        this.pending = null;
        const {
          turning: HF
        } = this;
        if (null !== HF && FF < HF.endMs && (0, fp.i)(HF.to, pF)) return;
        const oF = this.api.getActionRay().origin,
          vF = [pF[0] + .5 - oF[0], pF[1] + .5 - oF[1], pF[2] + .5 - oF[2]],
          WF = Math.hypot(vF[0], vF[2]);
        if (WF < .3) {
          const FF = Math.max(WF, .001);
          vF[0] = this.heading[0] * FF, vF[2] = this.heading[1] * FF
        }
        this.api.turnCamera(vF, jF.turnMs), this.turning = {
          to: pF,
          endMs: FF + jF.turnMs
        }
      }
    }
    class Gp {
      constructor(FF, jF, pF, HF) {
        this.api = FF, this.localPlayerId = jF, this.juice = pF, this.tracker = HF, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new nj(FF), this.meshes = new Bj.k(FF), this.outline = new dp(FF), this.nextCell = new Ap(FF, jF, this.foreseen), this.turn = new ep(FF, jF, ((FF, jF) => this.nextCell.pickFrom(FF, jF)))
      }
      Qq(FF) {
        const jF = "active" === FF[0] ? `${FF[1]}|${FF[3]}|${FF[4]}|${FF[5]}|${FF[6]}` : "";
        if ("active" !== FF[0]) "built" === FF[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , pF, HF, oF, vF] = FF;
          jF !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = pF) : pF === this.layerY ? this.burstUnlisted(HF) : pF > this.layerY && this.finishLayer(pF), this.layerY = pF, this.layerCells.has(pF) || this.layerCells.set(pF, HF.filter(Sp)), this.ghostCells = HF, this.palette = oF, this.occupiedCells = vF
        }
        jF !== this.blueprint && (this.tracker.show("active" === FF[0] && FF[2] ? {
          id: FF[1],
          y: FF[4]
        } : null), this.blueprint = jF, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((FF => this.api.blockNameToBlockId(FF))), this.chunkWatch.watch([...this.ghostCells.filter(Sp), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(FF) {
        this.burstUnlisted([]), FF > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = FF)
      }
      Mq() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const FF = performance.now();
        let jF = !1;
        for (const [HF, oF] of this.foreseen) {
          var pF;
          if (FF - oF > 1e3) this.foreseen.delete(HF), jF = !0, (null === (pF = this.lastFilled) || void 0 === pF ? void 0 : pF.join()) === HF && (this.lastFilled = this.lastSeenFilled)
        }(jF || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(FF) {
        const jF = new Set;
        for (let oF = 0; oF < FF.length; oF += 4) jF.add(`${FF[oF]},${FF[oF+1]},${FF[oF+2]}`);
        const pF = [],
          {
            ghostCells: HF
          } = this;
        for (let oF = 0; oF < HF.length; oF += 4) {
          const FF = `${HF[oF]},${HF[oF+1]},${HF[oF+2]}`;
          !jF.has(FF) && this.open.delete(FF) && pF.push(this.filledCell(oF))
        }
        this.burst(pF)
      }
      refresh() {
        const {
          ghostCells: FF,
          palette: jF,
          occupiedCells: pF
        } = this, HF = new Bj.i, oF = new Set, vF = [], WF = [];
        let tF = 0;
        for (let KF = 0; KF < FF.length; KF += 4) {
          const [pF, zF, CF, qF] = [FF[KF], FF[KF + 1], FF[KF + 2], FF[KF + 3]], gF = this.api.getBlockId(pF, zF, CF), iF = `${pF},${zF},${CF}`, lF = xj(this.blockIds[qF], gF);
          !lF && fj(gF) ? HF.add(pF, zF, CF, Vj(jF[qF]), Bj.g, (0, Ej.f)(jF[qF])) : lF ? this.open.has(iF) && vF.push(this.filledCell(KF)) : HF.add(pF, zF, CF, Bj.e, Bj.d), lF || tF++, !lF && this.api.isBlockInLoadedChunk(pF, zF, CF) && (oF.add(iF), WF.push(pF, zF, CF, fj(gF) ? 0 : 1))
        }
        this.open = oF, this.nextCell.setCells(WF), this.tracker.update(this.layerY, this.topLayerY, tF);
        for (let KF = 0; KF < pF.length; KF += 3) {
          const [FF, jF, oF] = [pF[KF], pF[KF + 1], pF[KF + 2]];
          fj(this.api.getBlockId(FF, jF, oF)) || HF.add(FF, jF, oF, Bj.e, Bj.d)
        }
        this.meshes.show(HF.toArray()), this.burst(vF), this.showNext(), this.turn.retry(performance.now())
      }
      burst(FF) {
        const jF = performance.now(),
          pF = [];
        for (const [oF, vF, WF] of FF) {
          const FF = [oF, vF, WF];
          this.lastSeenFilled = FF, this.foreseen.delete(FF.join()) || pF.push(FF)
        }
        const HF = this.isHolding(jF);
        for (const oF of pF) {
          if (this.lastFilled = oF, HF && this.pressFilled) {
            this.turn.filled(oF, jF);
            continue
          }
          const FF = this.turn.arrived(oF, jF);
          if (null !== FF) {
            this.pressFilled = HF;
            for (const [jF, pF] of this.foreseen) pF <= FF && this.foreseen.delete(jF)
          }
        }
        this.juice.filled(FF)
      }
      showNext() {
        var FF;
        this.outline.show(null !== (FF = this.aimed) && void 0 !== FF ? FF : this.nextCell.Di(this.lastFilled))
      }
      afterRender(FF) {
        var jF;
        this.turn.look(FF);
        const pF = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === pF ? null : pF.position), this.outline.show(null !== (jF = this.aimed) && void 0 !== jF ? jF : this.nextCell.get())
      }
      isHolding(FF) {
        return null !== this.altMs && FF - this.altMs <= 500
      }
      attemptAltAction(FF) {
        const jF = performance.now();
        if (this.isHolding(jF) || (this.pressFilled = !1), this.altMs = jF, this.pressFilled) return "preventPlacement";
        const pF = this.findAimed(FF);
        if (null !== pF) return this.foreseen.set(pF.join(), jF), this.lastFilled = pF, this.aimed = null, this.showNext(), this.turn.filled(pF, jF), this.pressFilled = !0, "preventPlacement";
        {
          const pF = this.nextCell.get();
          null !== pF && this.turn.tapped(FF, pF, jF)
        }
      }
      holdPressOnEntity() {
        const FF = performance.now();
        this.pressFilled && this.isHolding(FF) && (this.altMs = FF)
      }
      findAimed(FF) {
        return function(FF, jF, pF, HF, oF, vF, WF) {
          const tF = FF.cHF(jF),
            KF = null === tF || null === FF.blockNameToBlockId(tF.name, !0) ? null : tF.name,
            zF = FF.getPositionView(jF),
            {
              origin: CF,
              direction: qF
            } = FF.getActionRay(),
            gF = Lp(HF, {
              from: CF,
              dir: qF,
              reach: Bp(FF, jF),
              solid: pF
            }, (jF => {
              const pF = [HF[jF], HF[jF + 1], HF[jF + 2]];
              return !xj(oF[HF[jF + 3]], FF.getBlockId(...pF)) && !WF.has(pF.join()) && FF.isBlockInLoadedChunk(...pF) && !np(pF, zF)
            }), (FF => null === KF || KF === aj(oF[HF[FF + 3]])), (FF => null !== vF && HF[FF] === vF[0] && HF[FF + 1] === vF[1] && HF[FF + 2] === vF[2]));
          return -1 === gF ? null : [HF[gF], HF[gF + 1], HF[gF + 2]]
        }(this.api, this.localPlayerId, FF, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(FF) {
        const {
          ghostCells: jF
        } = this, [pF, HF, oF] = Vj(this.palette[jF[FF + 3]]);
        return [jF[FF], jF[FF + 1], jF[FF + 2], pF, HF, oF]
      }
    }

    function Sp(FF, jF) {
      return jF % 4 !== 3
    }
    class wp {
      constructor(FF) {
        this.api = FF, this.sent = !1
      }
      Mq() {
        this.sent || tF.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var cp = pF(3120),
      rp = pF(41568);

    function kp(FF, jF, pF) {
      const HF = [255 * FF, 255 * jF, 255 * pF],
        [oF, vF, WF] = HF.map((FF => FF + .4 * (255 - FF)));
      return {
        texture: "square_particle",
        Nq: 48,
        minLifeTime: .3 / rp.c,
        maxLifeTime: .55 / rp.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * rp.c * rp.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...HF, 1],
          maxColor: [oF, vF, WF, 1]
        }, {
          timeFraction: 1,
          minColor: [...HF, 0],
          maxColor: [oF, vF, WF, 0]
        }],
        blendMode: cp.g.Standard
      }
    }
    const Pp = {
      texture: "glint",
      mipmaps: !1,
      Nq: 96,
      minLifeTime: .5 / rp.c,
      maxLifeTime: .9 / rp.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * rp.c * rp.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: cp.g.OneOne
    };
    class Np {
      constructor(FF, jF) {
        this.api = FF, this.localPlayerId = jF, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(FF) {
        if (this.api.particlesEnabled())
          for (const [jF, pF, HF, oF, vF, WF] of FF.slice(0, 3)) {
            const FF = `${oF},${vF},${WF}`;
            let tF = this.chips.get(FF);
            void 0 === tF && (tF = this.api.createParticles(kp(oF, vF, WF), {
              pos: [jF + .5, pF + .5, HF + .5]
            }), this.chips.set(FF, tF));
            for (let jF = 0; jF < 8; jF++) this.setPoint(jF, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            tF.emitPoints([jF + .5, pF + .5, HF + .5], this.points, 8)
          }
      }
      layerDone(FF) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const jF = FF.length / 3;
        if (0 === jF || !this.api.particlesEnabled()) return;
        const pF = Math.min(jF, 48),
          [HF, oF, vF] = [FF[0] + .5, FF[1] + 1, FF[2] + .5];
        let WF = 0;
        for (let tF = 0; tF < pF; tF++) {
          const KF = 3 * Math.floor(tF * jF / pF);
          for (let jF = 0; jF < 2; jF++) this.setPoint(WF++, FF[KF] + Math.random() - HF, FF[KF + 1] + 1 - oF, FF[KF + 2] + Math.random() - vF, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Pp, {
          pos: [HF, oF, vF]
        }), this.sparkles.emitPoints([HF, oF, vF], this.points, WF)
      }
      dispose() {
        var FF;
        for (const jF of this.chips.values()) jF.stop();
        this.chips.clear(), null === (FF = this.sparkles) || void 0 === FF || FF.stop(), this.sparkles = null
      }
      setPoint(FF, jF, pF, HF, oF) {
        const vF = 4 * FF;
        this.points[vF] = jF, this.points[vF + 1] = pF, this.points[vF + 2] = HF, this.points[vF + 3] = oF
      }
    }
    const FH = "SpecialAction1",
      jH = "KeyY",
      pH = "KeyX";

    function HH(FF) {
      let {
        placement: jF
      } = FF;
      const pF = (0, KF.j)(Sj, jF.getView()),
        {
          t: HF
        } = (0, CF.C)(),
        {
          isTouchScreen: oF
        } = (0, tF.p)(["isTouchScreen"]),
        WF = (0, vF.useContext)(bF),
        qF = null !== pF,
        lF = qF && !pF.blocked && !pF.waiting;
      if ((0, RF.b)((FF => qF && !FF.repeat && !(0, DF.isTypingInInput)() && !(0, iF.i)() && !oF), (FF => {
          const pF = function(FF, jF, pF) {
            if (FF === pH) return jF.stop;
            if (FF === jH) return pF ? jF.build : vH;
            return zF.v[FH].includes(FF) ? jF.rotate : null
          }(FF.code, jF, lF);
          null !== pF && (FF.stopPropagation(), pF())
        })), !qF) return null;
      let ZF = oF ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return pF.blocked ? ZF = "plotsGame:placementOffPlot" : pF.toClear > 0 ? ZF = "plotsGame:placementClear" : "placeSpot" !== WF.hint && "placeBuild" !== WF.hint || (ZF = null), (0, aF.jsx)(sF.h, {
        placement: "bottom",
        children: (0, aF.jsxs)("div", {
          ref: WF.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, aF.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: HF(mF(pF.id).displayName.translationKey)
          }), null !== ZF && (0, aF.jsx)("div", {
            className: gF()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: pF.refusals > 0
            }),
            children: HF(ZF)
          }, pF.refusals), (0, aF.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, aF.jsxs)(zp.f, {
              onClick: jF.rotate,
              children: [(0, aF.jsx)(oH, {
                noaAction: FH
              }), HF("plotsGame:placementRotate")]
            }), (0, aF.jsxs)(zp.H, {
              onClick: jF.stop,
              children: [(0, aF.jsx)(oH, {
                keyCode: pH
              }), HF("general:cancel")]
            }), (0, aF.jsx)("span", {
              ref: WF.buildRef,
              className: gF()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === WF.hint && lF && oF
              }),
              children: (0, aF.jsxs)(zp.l, {
                disabled: !lF,
                onClick: jF.build,
                children: [(0, aF.jsx)(oH, {
                  keyCode: jH
                }), HF("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function oH(FF) {
      return (0, aF.jsx)(JF.e, {
        className: "PlotsPlacementKey",
        ...FF
      })
    }

    function vH() {}
    var WH = pF(3447),
      tH = pF(36217),
      KH = pF(2259),
      zH = pF(1396);
    const CH = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function qH(FF) {
      let {
        hud: jF
      } = FF;
      const pF = (0, KF.j)(jj, jF.getPlot()),
        [HF, oF] = (0, vF.useState)(null),
        WF = (0, tH.j)(HF);
      if ("none" === pF[0]) return null;
      const [, tF, zF, CF, qF, iF] = pF;
      return (0, aF.jsx)("div", {
        className: gF()("PlotsPlotBannerContainer", {
          Below: WF
        }),
        children: (0, aF.jsx)(gH, {
          plotX: tF,
          plotZ: zF,
          ownerName: CF,
          ownerId: qF,
          relation: iF,
          plaqueRef: oF
        }, `${tF},${zF}`)
      })
    }

    function gH(FF) {
      var jF, pF;
      let {
        plotX: HF,
        plotZ: oF,
        ownerName: vF,
        ownerId: WF,
        relation: tF,
        plaqueRef: KF
      } = FF;
      const {
        t: zF
      } = (0, CF.C)(), qF = (0, KH.h)("hiddenPlayerNames"), iF = (0, KH.h)("players"), lF = null === WF ? null : null !== (jF = null === (pF = iF.byId[WF]) || void 0 === pF ? void 0 : pF.cosmetics) && void 0 !== jF ? jF : null, sF = zF("plotsGame:plotBannerCoords", {
        x: HF,
        z: oF
      }), yF = "own" === tF || null !== vF;
      return (0, aF.jsxs)("div", {
        ref: KF,
        className: gF()("PlotsPlotBanner", {
          Own: "own" === tF,
          Shared: "shared" === tF
        }),
        role: "status",
        children: [(0, aF.jsxs)("span", {
          className: gF()("PlotsPlotBannerSeal", {
            Face: null !== lF
          }),
          children: [null !== lF && (0, aF.jsx)(WH.d, {
            cosmetics: lF
          }), null === lF && (0, aF.jsx)(ZF.e, {
            name: CH[tF]
          })]
        }), (0, aF.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, aF.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === tF && zF("plotsGame:plotBannerYours"), "own" !== tF && null !== vF && zF("plotsGame:plotBannerOwner", {
              name: (0, zH.e)(vF, qF)
            }), !yF && sF]
          }), yF && (0, aF.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [sF, "shared" === tF && (0, aF.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: zF("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const iH = function(FF, jF, pF, HF) {
      let {
        localPlayerId: oF
      } = HF;
      const tF = new oj;
      let KF = null,
        zF = null,
        CF = null,
        qF = null,
        gF = null,
        iF = null;
      const lF = [];
      return {
        onCreate: FF => {
          KF = new Np(FF, oF);
          const jF = new Fj;
          zF = new Gp(FF, oF, KF, jF), CF = new cj(FF, oF), qF = new fF(FF, CF), gF = new Kp(FF, oF, zF.nextCell), iF = new wp(FF), lF.push((0, WF.P)((0, vF.createElement)(vp, {
            hud: tF,
            guide: gF,
            tracker: jF,
            placement: CF
          }, (0, vF.createElement)(qH, {
            hud: tF
          }), (0, vF.createElement)(EF, {
            journal: qF
          }), (0, vF.createElement)(Fp, {
            placement: CF
          }), (0, vF.createElement)(HH, {
            placement: CF
          })), {
            content: (0, vF.createElement)(Tp, {
              journal: qF,
              hud: tF,
              guide: gF
            })
          }))
        },
        Mq: () => {
          iF.Mq(), zF.Mq(), CF.Mq(), qF.Mq()
        },
        onPlayerAttemptAltAction: (FF, jF, pF, HF, oF, vF) => {
          if (null !== vF) return void zF.holdPressOnEntity();
          const WF = void 0 === jF ? null : [jF, pF, HF];
          return zF.attemptAltAction(WF)
        },
        onPlayerClickUp: () => {
          zF.endPress()
        },
        onAfterRender: (FF, jF) => {
          CF.afterRender(jF), zF.afterRender(jF), gF.afterRender(jF)
        },
        onClose: () => {
          for (const FF of lF) FF();
          KF.dispose(), zF.dispose(), CF.dispose(), KF = null, zF = null, CF = null, qF = null, gF = null, iF = null
        },
        onReceivedMessageFromServer: (FF, jF) => {
          if ("plotsPlot" === FF) tF.receivePlot(jF);
          else if ("plotsBlueprint" === FF) {
            const FF = jF;
            zF.Qq(FF), CF.Qq(FF)
          } else "plotsJournal" === FF ? qF.Qq(jF) : "plotsJournalOpen" === FF ? qF.openFromServer(jF) : "plotsPreviewEnd" === FF ? CF.endFromServer() : "plotsGuide" === FF ? tF.receiveGuide(jF) : "plotsGuideDone" === FF && tF.receiveGuideDone()
        }
      }
    }
  },
  40827: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(40825);
    const oF = 5,
      vF = [0, 0, 0],
      WF = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function tF(FF, jF, pF, tF, KF, zF) {
      let [CF, qF, gF] = tF;
      const iF = (CF + .5 - pF[0]) ** 2 + (qF - pF[1]) ** 2 + (gF + .5 - pF[2]) ** 2;
      let lF = null;
      iF <= zF ** 2 && (vF[0] = CF + .5, vF[1] = qF + KF, vF[2] = gF + .5, lF = jF.projectWorldPosToViewport(vF));
      const sF = null !== lF && lF.x > -oF && lF.x < 100 + oF && lF.y > -oF && lF.y < 100 + oF;
      return (0, HF.h)(FF, !sF), sF ? (WF.x = lF.x, WF.y = lF.y, WF.distSq = iF, WF) : null
    }
  },
  41568: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => HF,
      d: () => vF
    });
    const HF = 1 / .6,
      oF = {
        kind: "smokePuff"
      };
    class vF {
      constructor(FF, jF, pF) {
        this.style = FF, this.Nq = jF, this.half = pF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, jF, pF) {
        let vF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return pF !== this.lastFrame && (this.lastFrame = pF, this.particles || (this.particles = FF.createParticles(function(FF, jF) {
          const [
            [pF, vF, WF],
            [tF, KF, zF]
          ] = FF.colours;
          return {
            texture: FF.soft ? oF : "square_particle",
            Nq: jF,
            minLifeTime: FF.life[0] / HF,
            maxLifeTime: FF.life[1] / HF,
            minEmitPower: FF.power[0] * HF,
            maxEmitPower: FF.power[1] * HF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * HF * HF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [pF, vF, WF, FF.alpha],
              maxColor: [tF, KF, zF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [pF, vF, WF, 0],
              maxColor: [tF, KF, zF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.Nq), {
          pos: jF,
          half: this.half
        })), this.particles.moveTo(jF, this.half), this.particles.emit(vF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  42037: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF,
      f: () => tF,
      g: () => KF
    });
    const HF = new Map,
      oF = [];

    function vF() {
      for (const FF of oF) FF()
    }

    function WF(FF) {
      var jF;
      return HF.set(FF, (null !== (jF = HF.get(FF)) && void 0 !== jF ? jF : 0) + 1), vF(), () => {
        const jF = HF.get(FF) - 1;
        0 === jF ? HF.delete(FF) : HF.set(FF, jF), vF()
      }
    }

    function tF() {
      return [...HF.keys()]
    }

    function KF(FF) {
      oF.push(FF)
    }
  },
  39233: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => aF,
      E: () => VF,
      G: () => EF,
      I: () => fF,
      L: () => dF,
      d: () => KF,
      e: () => IF,
      g: () => tF,
      j: () => xF,
      m: () => QF,
      p: () => bF,
      t: () => LF,
      v: () => TF,
      z: () => XF
    });
    var HF = pF(29);
    const oF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      WF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      tF = vF.filter((FF => "docsButton" !== FF)),
      KF = WF.filter((FF => "aiHelperButton" !== FF)),
      zF = "codeEditorTutorials",
      CF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      qF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let gF = null,
      iF = null;
    const lF = new Set,
      sF = new Set;
    let ZF = null;
    const yF = new Set,
      JF = new Set;

    function RF() {
      JF.forEach((FF => {
        FF()
      }))
    }

    function DF() {
      if (!gF) {
        const FF = HF.j.getItem(zF);
        gF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return gF
    }

    function hF(FF) {
      const jF = DF();
      jF[FF] || (gF = {
        ...jF,
        [FF]: !0
      }, HF.j.setItem(zF, gF))
    }

    function bF(FF) {
      return "docsOverview" === FF ? vF : "aiHelperOverview" === FF ? WF : iF ? oF[iF] : []
    }

    function OF(FF) {
      return ("worldCodeButton" !== FF || !DF().worldCodeIntroShown) && !yF.has(FF)
    }

    function YF(FF) {
      var jF;
      return (null === (jF = ZF) || void 0 === jF ? void 0 : jF.name) === FF ? ZF.stepsDone : lF
    }

    function XF(FF, jF) {
      if (! function(FF) {
          return ZF ? ZF.name === FF : "welcome" === FF
        }(FF) || !OF(jF) || YF(FF).has(jF)) return !1;
      if (ZF) return !0;
      const pF = CF[jF];
      return pF ? !DF()[pF] || sF.has(jF) : !DF()[qF[FF]]
    }

    function QF(FF) {
      var jF;
      return null !== (jF = bF(FF).find((jF => XF(FF, jF)))) && void 0 !== jF ? jF : null
    }

    function mF(FF) {
      var jF;
      hF(qF[FF]), (null === (jF = ZF) || void 0 === jF ? void 0 : jF.name) === FF && (ZF = null)
    }

    function IF(FF) {
      const jF = (ZF ? [ZF.name] : ["welcome", "docsOverview"]).find((jF => QF(jF) === FF));
      if (!jF) return;
      YF(jF).add(FF);
      const pF = CF[FF];
      pF && (hF(pF), ZF || sF.add(FF)), null === QF(jF) && mF(jF), RF()
    }

    function MF(FF, jF) {
      const pF = bF(FF),
        HF = YF(FF);
      for (let oF = pF.indexOf(jF) - 1; oF >= 0; oF--)
        if (HF.has(pF[oF]) && OF(pF[oF])) return pF[oF];
      return null
    }

    function TF(FF, jF) {
      return null !== MF(FF, jF)
    }

    function LF(FF, jF) {
      const pF = MF(FF, jF);
      pF && (YF(FF).delete(pF), RF())
    }

    function xF(FF) {
      mF(FF), "welcome" === FF && bF("welcome").forEach((FF => {
        const jF = CF[FF];
        jF && hF(jF)
      })), RF()
    }

    function fF(FF) {
      ZF = {
        name: FF,
        stepsDone: new Set
      }, RF()
    }

    function aF() {
      (ZF || 0 !== lF.size || 0 !== sF.size) && (ZF = null, lF.clear(), sF.clear(), RF())
    }

    function VF(FF, jF) {
      const pF = jF ? FF : iF === FF ? null : iF;
      pF !== iF && (iF = pF, RF())
    }

    function EF(FF, jF) {
      yF.has(FF) === jF && (jF ? yF.delete(FF) : yF.add(FF), RF())
    }

    function dF(FF) {
      return JF.add(FF), () => {
        JF.delete(FF)
      }
    }
  },
  40825: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      h: () => vF
    });
    const HF = new WeakMap;

    function oF(FF) {
      let jF = HF.get(FF);
      return jF || (jF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, HF.set(FF, jF)), jF
    }

    function vF(FF, jF) {
      const pF = oF(FF);
      pF.hidden !== jF && (pF.hidden = jF, FF.hidden = jF)
    }

    function WF(FF, jF, pF) {
      const HF = oF(FF);
      HF.x === jF && HF.y === pF || (HF.x = jF, HF.y = pF, FF.style.translate = `${jF}vw ${pF}vh`)
    }
  },
  40744: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => iF,
      E: () => bF,
      G: () => YF,
      J: () => hF,
      L: () => DF,
      P: () => gF,
      S: () => sF,
      W: () => yF,
      Y: () => oF,
      c: () => CF,
      f: () => KF,
      i: () => RF,
      m: () => zF,
      p: () => tF,
      s: () => WF,
      t: () => vF,
      w: () => OF
    });
    var HF = pF(10893);

    function oF(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    const vF = 2e3,
      WF = .005,
      tF = .001,
      KF = 2,
      zF = "Fluid Tank",
      CF = "Coolant Mixer",
      qF = 144;

    function gF(FF) {
      const jF = FF.split("|")[0];
      return (0, HF.i)(jF) ? jF === HF.e ? "cryo" : "water" : null
    }
    const iF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      lF = 63;

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const pF = jF ? function(FF, jF, pF) {
        const HF = iF.findIndex((HF => {
          let [oF, vF, WF] = HF;
          return oF === FF && vF === jF && WF === pF
        }));
        return HF < 0 ? 0 : 1 << HF
      }(jF[0], jF[1], jF[2]) : 0;
      return "maker" === FF ? {
        kind: FF,
        faces: pF
      } : "user" === FF ? {
        kind: FF,
        faces: lF & ~pF
      } : {
        kind: FF,
        faces: lF
      }
    }

    function ZF(FF) {
      return "pipe" === FF || "tank" === FF || "maker" === FF
    }

    function yF(FF, jF, pF) {
      return 0 !== (FF.faces & 1 << pF) && 0 !== (jF.faces & 1 << (1 ^ pF)) && (ZF(FF.kind) || ZF(jF.kind))
    }
    const JF = (FF, jF, pF, HF) => ({
        input: FF,
        inputAmount: HF,
        output: jF,
        outputAmount: pF
      }),
      RF = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [JF("Uranium Grit", "Uranium Pellet", 1, 12), JF("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [JF("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: qF,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function DF(FF, jF) {
      return 1e3 * (null !== jF && void 0 !== jF ? jF : 0) / FF.opMs
    }

    function hF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const pF = DF(RF["Coolant Mixer"], qF) * jF;
      return FF <= 0 ? 0 : Math.ceil(FF / pF - 1e-9)
    }
    const bF = "baf2Water",
      OF = "baf2waterclose",
      YF = "baf2wateropen"
  },
  42028: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      f: () => qF
    });
    var HF = pF(10797),
      oF = pF(10825),
      vF = pF(10849);
    const WF = [0, 0, 0, 1, 1, 1],
      tF = (0, oF.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      KF = (0, oF.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      zF = (0, oF.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      CF = [0, 1, 2, 3].map((FF => (0, oF.d)((0, oF.o)([
        [3, 2, 0, 5, 7, 3]
      ], FF))));

    function qF(FF) {
      const {
        LZ: jF,
        model: pF,
        blockModel: oF,
        meta: qF
      } = HF.i[FF];
      return void 0 !== jF ? jF : "CentreCross" === pF ? tF : null !== oF && void 0 !== oF && oF.startsWith("torch") ? qF.halfblockPlacement === vF.b.side ? CF[qF.rot - 1] : qF.halfblockPlacement === vF.b.top ? zF : KF : WF
    }
  },
  40728: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => xF,
      e: () => fF
    });
    var HF = pF(10797),
      oF = pF(10833);
    const vF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var WF = pF(10858),
      tF = pF(40531),
      KF = pF(10849);
    const zF = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function CF(FF) {
      let [jF, pF] = FF;
      return [-pF, jF]
    }

    function qF(FF, jF) {
      return FF[0] === jF[0] && FF[1] === jF[1]
    }

    function gF(FF, jF) {
      return FF[0] * jF[0] + FF[1] * jF[1] === 0
    }
    const iF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var lF = pF(10890);

    function sF(FF, jF, pF, HF, oF) {
      return jF < lF.p || jF >= lF.p + lF.r || Math.floor(FF / lF.t) === Math.floor(HF / lF.t) && Math.floor(pF / lF.t) === Math.floor(oF / lF.t)
    }
    const ZF = "Splitter",
      yF = "Sorting Gate",
      JF = new Set(lF.F),
      RF = new Set([...lF.F, "Belt Loader", "Fast Loader", yF]),
      DF = new Set(lF.s),
      hF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function bF(FF) {
      var jF, pF;
      return null !== (jF = null === (pF = HF.i[FF]) || void 0 === pF ? void 0 : pF.meta.rootName) && void 0 !== jF ? jF : ""
    }

    function OF(FF) {
      return bF(FF) === lF.h && (0, lF.M)(HF.i[FF].name)
    }
    var YF = pF(10841),
      XF = pF(10870);
    const QF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function mF(FF) {
      var jF, pF;
      const oF = null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.meta;
      return (null === oF || void 0 === oF ? void 0 : oF.rootName) !== XF.l ? null : {
        rot: null !== (pF = oF.rot) && void 0 !== pF ? pF : 1,
        half: (0, XF.e)(oF.rootName, oF.metaStr)
      }
    }

    function IF(FF, jF, pF, HF) {
      return mF(FF(jF, pF, HF))
    }

    function MF(FF, jF, pF, HF, oF) {
      let {
        rot: vF,
        half: WF
      } = oF;
      const [tF, KF] = (0, XF.j)(vF, WF), zF = IF(FF, jF + tF, pF, HF + KF);
      return null !== zF && zF.rot === vF && zF.half === XF.o[WF]
    }
    var TF = pF(40737);
    const LF = [new class {
      constructor() {
        this.reshapeOffsets = iF
      }
      handles(FF) {
        var jF;
        return "Stairs" === (null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.model)
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, jF, pF, oF, vF) {
        const WF = this.stairsOf(vF),
          tF = this.cornerAt(FF, jF, pF, oF, WF),
          zF = WF.half === KF.b.top ? "top" : "bot";
        return (0, HF.l)(`${HF.i[vF].meta.rootName}|meta|rot${WF.rot}|${zF}${null===tF?"":`|${tF}`}`)
      }
      stairsOf(FF) {
        const {
          rot: jF,
          halfblockPlacement: pF
        } = HF.i[FF].meta;
        return {
          rot: jF,
          half: pF
        }
      }
      stairsAt(FF, jF, pF, HF) {
        const oF = FF(jF, pF, HF);
        return this.handles(oF) ? this.stairsOf(oF) : null
      }
      cornerAt(FF, jF, pF, HF, oF) {
        let {
          rot: vF,
          half: WF
        } = oF;
        const tF = zF[vF],
          KF = oF => {
            let [tF, KF] = oF;
            const zF = this.stairsAt(FF, jF + tF, pF, HF + KF);
            return null !== zF && zF.rot === vF && zF.half === WF
          },
          iF = this.stairsAt(FF, jF + tF[0], pF, HF + tF[1]);
        if (null !== iF && iF.half === WF) {
          const FF = zF[iF.rot];
          if (gF(tF, FF) && !KF([-FF[0], -FF[1]])) return qF(FF, CF(tF)) ? "outerLeft" : "outerRight"
        }
        const lF = this.stairsAt(FF, jF - tF[0], pF, HF - tF[1]);
        if (null !== lF && lF.half === WF) {
          const FF = zF[lF.rot];
          if (gF(tF, FF) && !KF(FF)) return qF(FF, CF(tF)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = vF, this.rootIds = new Set(oF.h.map((FF => (0, HF.l)(FF))))
      }
      handles(FF) {
        var jF;
        const pF = null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.meta;
        return void 0 !== pF && this.rootIds.has(pF.rootId)
      }
      affects(FF) {
        return this.handles(FF)
      }
      placedBy(FF) {
        return HF.i[FF].meta.rootName === oF.q ? null : oF.q
      }
      shape(FF, jF, pF, vF, WF) {
        const {
          rootId: tF,
          rootName: KF,
          rot: zF
        } = HF.i[WF].meta;
        let CF = 0;
        return oF.u[zF].forEach(((oF, WF) => {
          var KF;
          let [qF, gF, iF] = oF;
          const lF = null === (KF = HF.i[FF(jF + qF, pF + gF, vF + iF)]) || void 0 === KF ? void 0 : KF.meta;
          (null === lF || void 0 === lF ? void 0 : lF.rootId) === tF && lF.rot === zF && (CF |= 1 << WF)
        })), (0, HF.l)((0, oF.e)(KF, zF, CF))
      }
    }, ...WF.b.map((FF => new tF.e(FF))), new class {
      constructor() {
        this.reshapeOffsets = hF
      }
      handles(FF) {
        const jF = bF(FF);
        return JF.has(jF) || jF === lF.h
      }
      affects(FF) {
        const jF = bF(FF);
        return RF.has(jF) || DF.has(jF) || jF === ZF || jF === lF.h || void 0 !== lF.e[jF]
      }
      shape(FF, jF, pF, oF, vF, WF) {
        const {
          rootName: tF,
          rot: KF
        } = HF.i[vF].meta;
        return tF === lF.h ? WF ? vF : function(FF, jF, pF, oF, vF) {
          const [WF, tF] = lF.g[vF - 1];
          for (let KF = 1; KF <= lF.E; KF++) {
            const [zF, CF] = [jF - WF * KF, oF - tF * KF], qF = FF(zF, pF, CF);
            if (bF(qF) === lF.h && HF.i[qF].meta.rot === vF && sF(jF, pF, oF, zF, CF)) return (0, HF.l)((0, lF.T)(vF, !OF(qF)))
          }
          return (0, HF.l)((0, lF.T)(vF, !1))
        }(FF, jF, pF, oF, KF) : (0, HF.l)((0, lF.G)(tF, KF, function(FF, jF, pF, oF, vF) {
          const [WF, tF] = lF.g[vF - 1], KF = (vF, WF) => function(FF, jF, pF) {
            var oF;
            const vF = null === (oF = HF.i[FF]) || void 0 === oF ? void 0 : oF.meta;
            if (!vF) return !1;
            const WF = vF.rootName,
              tF = RF.has(WF) || OF(FF);
            if (!tF && !DF.has(WF) && WF !== ZF) return !1;
            const [KF, zF] = lF.g[vF.rot - 1];
            if (tF && KF === -jF && zF === -pF) return !0;
            if (DF.has(WF)) return KF === jF && zF === pF;
            const CF = HF.i[FF].name;
            return (WF === ZF ? (0, lF.R)(CF, KF, zF) : WF === yF ? [(0, lF.K)(CF, KF, zF)] : []).some((FF => {
              let [HF, oF] = FF;
              return HF === -jF && oF === -pF
            }))
          }(FF(jF + vF, pF, oF + WF), vF, WF), zF = FF(jF - WF, pF, oF - tF), CF = bF(zF) === ZF && HF.i[zF].meta.rot === vF, qF = 1 === lF.e[bF(FF(jF, pF - 1, oF))] || -1 === lF.e[bF(FF(jF, pF + 1, oF))];
          if (qF || CF || KF(-WF, -tF)) return null;
          const gF = KF(-tF, WF),
            iF = KF(tF, -WF);
          if (gF === iF) return null;
          return gF ? "turnLeft" : "turnRight"
        }(FF, jF, pF, oF, KF)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = QF, this.rootId = (0, HF.l)(XF.l)
      }
      handles(FF) {
        var jF;
        return (null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.meta.rootId) === this.rootId
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, jF, pF, oF, vF, WF) {
        const tF = mF(vF);
        return (0, HF.l)((KF = tF.rot, null !== (zF = WF ? this.reshapedHalf(FF, jF, pF, oF, tF) : this.placedHalf(FF, jF, pF, oF, tF.rot)) ? (0, XF.c)(XF.l, KF, zF) : 1 === KF ? XF.l : `${XF.l}|meta|rot${KF}`));
        var KF, zF
      }
      placedHalf(FF, jF, pF, HF, oF) {
        const [vF, WF] = YF.e[oF];
        for (const [tF, KF] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const zF = jF + KF * vF,
            CF = HF + KF * WF,
            qF = IF(FF, zF, pF, CF);
          if (null !== qF && qF.rot === oF && (null === qF.half || !MF(FF, zF, pF, CF, qF))) return tF
        }
        return null
      }
      reshapedHalf(FF, jF, pF, HF, oF) {
        if (null !== oF.half && MF(FF, jF, pF, HF, oF)) return oF.half;
        for (const vF of ["right", "left"]) {
          const [WF, tF] = (0, XF.j)(oF.rot, vF), KF = IF(FF, jF + WF, pF, HF + tF);
          if (null !== KF && KF.rot === oF.rot && KF.half === XF.o[vF]) return vF
        }
        return null
      }
    }, new TF.c];

    function xF(FF, jF, pF, HF, oF) {
      let vF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const WF of LF)
        if (WF.handles(oF)) return WF.shape(FF, jF, pF, HF, oF, vF);
      return oF
    }

    function fF(FF) {
      for (const HF of LF) {
        var jF, pF;
        if (HF.handles(FF)) return null !== (jF = null === (pF = HF.placedBy) || void 0 === pF ? void 0 : pF.call(HF, FF)) && void 0 !== jF ? jF : null
      }
      return null
    }
  },
  40737: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => XF,
      g: () => DF,
      i: () => RF
    });
    var HF = pF(10797),
      oF = pF(10816),
      vF = pF(10893),
      WF = pF(40744),
      tF = pF(10890);
    const KF = (0, WF.S)("pipe"),
      zF = (0, WF.S)("tank"),
      CF = (0, WF.S)("port"),
      qF = "Reactor Port";

    function gF(FF, jF, pF) {
      const HF = new Set([vF.f, vF.e, qF, ...jF, ...pF, ...FF ? [WF.m] : []]);
      return {
        makers: new Set(jF),
        roots: HF
      }
    }
    const iF = {
        water: gF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", WF.c]),
        cryo: gF(!1, [WF.c], [])
      },
      lF = new Set([...iF.water.roots, ...iF.cryo.roots]),
      sF = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ZF = oF.h.map((FF => sF[FF])),
      yF = ZF.map((FF => {
        let [jF, pF, HF] = FF;
        return WF.A.findIndex((FF => {
          let [oF, vF, WF] = FF;
          return oF === jF && vF === pF && WF === HF
        }))
      }));

    function JF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const pF = HF.i[FF],
        oF = null === pF || void 0 === pF ? void 0 : pF.meta.rootName,
        gF = iF[jF];
      if (!oF || !gF.roots.has(oF)) return null;
      if ((0, vF.i)(oF)) return (0, WF.P)(pF.name) === jF ? KF : null;
      if (oF === WF.m) return zF;
      if (oF === qF) return pF.name.endsWith("|Water") ? CF : null;
      const [lF, sF] = tF.g[(pF.meta.rot || 1) - 1];
      return (0, WF.S)(gF.makers.has(oF) ? "maker" : "user", [-lF, 0, -sF])
    }

    function RF(FF, jF, pF, oF) {
      let vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: tF
      } = iF[vF];
      return ZF.some(((zF, CF) => {
        var qF, gF;
        let [iF, lF, sF] = zF;
        const ZF = FF(jF + iF, pF + lF, oF + sF),
          RF = JF(ZF, vF);
        return null !== RF && tF.has(null !== (qF = null === (gF = HF.i[ZF]) || void 0 === gF ? void 0 : gF.meta.rootName) && void 0 !== qF ? qF : "") && !(0, WF.W)(KF, RF, yF[CF])
      }))
    }

    function DF(FF) {
      const jF = HF.i[FF];
      return jF ? (0, WF.P)(jF.name) : null
    }
    let hF = null;

    function bF(FF) {
      if (!hF) {
        hF = new Map;
        for (const FF of ["water", "cryo"])
          for (let jF = 0; jF < 64; jF++)
            for (const pF of [!1, !0]) hF.set((0, vF.l)(FF, jF, pF), {
              Ii: FF,
              mask: jF,
              full: pF
            })
      }
      return hF.get(FF)
    }
    const OF = new Map(Array.from({
      length: vF.h + 1
    }, ((FF, jF) => [(0, vF.o)(jF), jF])));

    function YF(FF, jF, pF, oF, vF, WF) {
      return ZF.some(((tF, KF) => {
        var zF, CF, qF;
        let [gF, iF, lF] = tF;
        if (0 === (WF >> KF & 1)) return !1;
        const sF = null !== (zF = null === (CF = HF.i[FF(jF + gF, pF + iF, oF + lF)]) || void 0 === CF ? void 0 : CF.name) && void 0 !== zF ? zF : "",
          ZF = bF(sF);
        return ZF ? ZF.Ii === vF && ZF.full : (null !== (qF = function(FF) {
          var jF;
          return null !== (jF = OF.get(FF)) && void 0 !== jF ? jF : null
        }(sF)) && void 0 !== qF ? qF : 0) > 0
      }))
    }
    class XF {
      constructor() {
        this.reshapeOffsets = ZF
      }
      handles(FF) {
        return null !== DF(FF)
      }
      affects(FF) {
        var jF, pF;
        return lF.has(null !== (jF = null === (pF = HF.i[FF]) || void 0 === pF ? void 0 : pF.meta.rootName) && void 0 !== jF ? jF : "")
      }
      placedBy(FF) {
        var jF;
        return (null === (jF = HF.i[FF]) || void 0 === jF ? void 0 : jF.meta.rootName) === vF.e ? vF.f : null
      }
      shape(FF, jF, pF, oF, tF, zF) {
        var CF, qF, gF;
        const iF = null !== (CF = null === (qF = HF.i[tF]) || void 0 === qF ? void 0 : qF.name) && void 0 !== CF ? CF : "",
          lF = zF || iF !== vF.f ? null !== (gF = (0, WF.P)(iF)) && void 0 !== gF ? gF : "water" : function(FF, jF, pF, HF) {
            return ZF.some(((oF, vF) => {
              let [tF, zF, CF] = oF;
              const qF = JF(FF(jF + tF, pF + zF, HF + CF), "cryo");
              return null !== qF && "port" !== qF.kind && (0, WF.W)(KF, qF, yF[vF])
            })) ? "cryo" : "water"
          }(FF, jF, pF, oF),
          sF = function(FF, jF, pF, HF) {
            let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              vF = 0;
            return ZF.forEach(((tF, zF) => {
              let [CF, qF, gF] = tF;
              const iF = JF(FF(jF + CF, pF + qF, HF + gF), oF);
              iF && (0, WF.W)(KF, iF, yF[zF]) && (vF |= 1 << zF)
            })), vF
          }(FF, jF, pF, oF, lF),
          RF = zF ? function(FF) {
            var jF;
            return !0 === (null === (jF = bF(FF)) || void 0 === jF ? void 0 : jF.full)
          }(iF) : YF(FF, jF, pF, oF, lF, sF);
        return (0, HF.l)((0, vF.l)(lF, sF, RF))
      }
    }
  },
  39242: (FF, jF, pF) => {
    function HF(FF, jF) {
      return null === FF || null === jF ? FF === jF : FF[0] === jF[0] && FF[1] === jF[1] && FF[2] === jF[2]
    }

    function oF(FF) {
      return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
    }
    pF.d(jF, {
      e: () => oF,
      i: () => HF
    })
  },
  40489: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => HF,
      g: () => vF
    });
    const HF = ["Chest", "Loot Chest", "Moonstone Chest"],
      oF = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function vF(FF) {
      return oF.find((jF => jF.exactMatch ? FF === jF.name : FF.includes(jF.name)))
    }
  },
  39274: (FF, jF, pF) => {
    function HF(FF) {
      return FF.includes("Leaf Bed")
    }

    function oF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !HF(FF)
    }

    function vF(FF) {
      return FF.includes(" Strongbed")
    }

    function WF(FF) {
      return HF(FF) || oF(FF) || vF(FF)
    }
    pF.d(jF, {
      c: () => WF,
      f: () => HF,
      i: () => vF,
      l: () => oF
    })
  },
  39268: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF
    });
    var HF = pF(39274),
      oF = pF(10797);
    const vF = [],
      WF = [],
      tF = [],
      KF = [];
    for (const CF of Object.keys(oF.n))(0, HF.f)(CF) ? vF.push(CF) : (0, HF.l)(CF) && WF.push(CF), (0, HF.i)(CF) && tF.push(CF), (CF.includes(" Bed Head") || CF.includes(" Strongbed Head")) && KF.push(CF);
    const zF = {
      leafBeds: vF,
      woolBeds: WF,
      strongBeds: tF,
      beds: [...vF, ...WF, ...tF],
      bedHeads: KF,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40901: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);