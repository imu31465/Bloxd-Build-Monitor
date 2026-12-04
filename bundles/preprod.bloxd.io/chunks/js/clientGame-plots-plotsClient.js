export const id = 28;
export const ids = [28];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  39891: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => MF,
      e: () => pF,
      g: () => fF,
      i: () => YF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(83),
      uF = IF(103),
      iF = IF(1602),
      bF = IF(1714),
      oF = IF(1600),
      rF = IF(1473),
      GF = IF(1393),
      kF = IF(39894),
      QF = IF(1490);

    function YF(FF) {
      const [cF, IF] = (0, AF.useState)((() => (0, kF.m)(FF)));
      return (0, AF.useEffect)((() => (IF((0, kF.m)(FF)), (0, kF.L)((() => {
        IF((0, kF.m)(FF))
      })))), [FF]), cF
    }

    function zF(FF, cF) {
      "function" === typeof FF ? FF(cF) : FF && (FF.current = cF)
    }

    function BF(FF) {
      let {
        tutorial: cF,
        step: IF,
        enabled: KF = !0
      } = FF;
      const sF = YF(cF);
      return KF && sF === IF
    }

    function JF(FF, cF) {
      const IF = (0, kF.p)(FF),
        KF = IF.indexOf(cF);
      return !IF.slice(KF + 1).some((cF => (0, kF.x)(FF, cF)))
    }

    function SF(FF, cF, IF, KF) {
      let {
        tutorial: sF,
        step: AF,
        waitForClick: uF = !1,
        onPrevious: iF
      } = FF;
      const bF = cF && (0, kF.u)(sF, AF),
        oF = cF && !JF(sF, AF),
        GF = uF ? KF : IF;
      let QF = null;
      bF ? QF = () => {
        null === iF || void 0 === iF || iF(), (0, kF.t)(sF, AF)
      } : oF && (QF = () => {
        (0, kF.k)(sF)
      }), (0, rF.u)("popup", null !== GF && void 0 !== GF ? GF : IF, QF, cF && null !== GF, null, bF ? void 0 : "controller:menusSkipTutorial")
    }

    function VF(FF) {
      let {
        tutorial: cF,
        step: IF,
        text: KF,
        waitForClick: sF = !1,
        onPrevious: AF
      } = FF;
      const {
        t: uF
      } = (0, GF.F)(), iF = JF(cF, IF);
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)("div", {
          className: "TutorialStepText",
          children: KF
        }), (0, QF.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, kF.u)(cF, IF) && (0, QF.jsx)(bF.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === AF || void 0 === AF || AF(), (0, kF.t)(cF, IF)
            },
            children: uF("tutorial:back")
          }), !sF && (0, QF.jsx)(bF.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kF.d)(IF)
            },
            padDefaultFocus: !0,
            children: uF(iF ? "tutorial:done" : "tutorial:next")
          }), !iF && (0, QF.jsx)(bF.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kF.k)(cF)
            },
            children: uF("tutorial:skip")
          })]
        })]
      })
    }
    const tF = 6;

    function RF(FF) {
      let {
        rect: cF,
        margin: IF
      } = FF;
      const KF = Math.max(0, cF.top - IF),
        sF = cF.bottom + IF,
        AF = Math.max(0, cF.left - IF),
        uF = cF.right + IF;
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: KF
          }
        }), (0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sF,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: KF,
            left: 0,
            width: AF,
            height: sF - KF
          }
        }), (0, QF.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: KF,
            left: uF,
            right: 0,
            height: sF - KF
          }
        })]
      })
    }

    function pF(FF) {
      let {
        target: cF,
        placement: IF,
        boxRef: KF,
        className: bF,
        spotlight: rF = !0,
        spotlightMargin: GF = tF,
        children: kF
      } = FF;
      const {
        getArrowProps: YF,
        getTooltipProps: zF,
        setTooltipRef: BF,
        setTriggerRef: JF,
        update: SF
      } = (0, iF.d)({
        placement: IF,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, GF]
      });
      (0, AF.useLayoutEffect)((() => {
        JF(cF)
      }), [cF, JF]);
      const VF = function(FF, cF) {
        const [IF, KF] = (0, AF.useState)(null);
        return (0, AF.useEffect)((() => {
          if (!cF || !FF) return void KF(null);
          let IF = 0,
            sF = null;
          const AF = () => {
            const cF = FF.getBoundingClientRect();
            sF && cF.left === sF.left && cF.top === sF.top && cF.width === sF.width && cF.height === sF.height || (sF = cF, KF(cF)), IF = requestAnimationFrame(AF)
          };
          return AF(), () => {
            cancelAnimationFrame(IF)
          }
        }), [FF, cF]), IF
      }(cF, rF);
      (0, AF.useEffect)((() => {
        null === SF || void 0 === SF || SF()
      }), [VF, SF]), (0, AF.useEffect)((() => {
        if (rF || !cF || !SF) return;
        const FF = new ResizeObserver((() => {
          SF()
        }));
        return FF.observe(cF), cF.parentElement && FF.observe(cF.parentElement), () => {
          FF.disconnect()
        }
      }), [cF, rF, SF]), (0, AF.useEffect)((() => {
        rF && (null === cF || void 0 === cF || cF.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [cF, rF]);
      const pF = (0, AF.useCallback)((FF => {
        BF(FF), KF && (KF.current = FF)
      }), [BF, KF]);
      return (0, uF.createPortal)((0, QF.jsxs)(QF.Fragment, {
        children: [VF && (0, QF.jsx)(RF, {
          rect: VF,
          margin: GF
        }), (0, QF.jsxs)("div", {
          ref: pF,
          ...zF({
            className: sF()("tooltip-container SmallTextLight TutorialStep", bF)
          }),
          children: [kF, (0, QF.jsx)("div", {
            ...YF({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, oF.k)())
    }
    const fF = (0, AF.forwardRef)((function(FF, cF) {
      let {
        placement: IF = "right",
        children: KF,
        ...sF
      } = FF;
      const uF = BF(sF),
        iF = (0, AF.useRef)(null),
        bF = (0, AF.useRef)(null);
      SF(sF, uF, iF, bF);
      const [oF, rF] = (0, AF.useState)(null), GF = KF.ref, kF = (0, AF.useCallback)((FF => {
        bF.current = FF, rF(FF), zF(cF, FF), zF(GF, FF)
      }), [cF, GF]);
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, AF.cloneElement)(KF, {
          ref: kF
        }), uF && (0, QF.jsx)(pF, {
          target: oF,
          placement: IF,
          boxRef: iF,
          children: (0, QF.jsx)(VF, {
            ...sF
          })
        })]
      })
    }));

    function MF(FF) {
      const cF = BF(FF),
        IF = (0, AF.useRef)(null);
      return SF(FF, cF, IF, null), cF ? (0, uF.createPortal)((0, QF.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, QF.jsx)("div", {
          ref: IF,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, QF.jsx)(VF, {
            ...FF
          })
        })
      }), (0, oF.k)()) : null
    }
  },
  36654: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      h: () => bF,
      l: () => oF,
      n: () => rF,
      r: () => zF
    });
    var KF = IF(83),
      sF = IF(4905),
      AF = IF(3874),
      uF = IF(34);
    const iF = 8,
      bF = "InGameHeaderContainer",
      oF = "TopRightElements";

    function rF(FF) {
      const [cF] = (0, sF.e)(), [IF, AF] = (0, KF.useState)(!1);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const cF = document.querySelector(`.${bF}`),
          IF = document.querySelector(`.${oF}`),
          KF = () => {
            const KF = FF.getBoundingClientRect(),
              sF = cF ? cF.getBoundingClientRect().right : 0,
              uF = IF ? IF.getBoundingClientRect().left : window.innerWidth,
              bF = KF.left < sF + iF,
              oF = KF.right > uF - iF;
            AF(bF || oF)
          };
        KF();
        const sF = new ResizeObserver(KF);
        return sF.observe(FF), cF && sF.observe(cF), IF && sF.observe(IF), () => {
          sF.disconnect()
        }
      }), [FF, cF]), IF
    }
    const GF = `.InGameUi .${bF}`,
      kF = [GF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      QF = 1e3,
      YF = {
        top: null,
        bottom: null
      };

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sF, bF] = (0, KF.useState)(YF), oF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        if (!FF) return;
        const KF = new ResizeObserver((() => {
          YF()
        }));
        KF.observe(FF), cF && cF !== FF && KF.observe(cF);
        let sF = [];

        function rF(FF, cF) {
          bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
            top: FF,
            bottom: cF
          }))
        }

        function YF() {
          var AF, uF, bF;
          const oF = FF.getBoundingClientRect(),
            QF = Math.ceil(oF.bottom),
            YF = function() {
              const FF = kF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const cF of FF) sF.includes(cF) || KF.observe(cF);
              for (const cF of sF) FF.includes(cF) || KF.unobserve(cF);
              return sF = FF, FF
            }(),
            zF = YF.filter((FF => {
              const cF = FF.getBoundingClientRect();
              return cF.width > 0 && cF.height > 0 && oF.left < cF.right + iF && oF.right > cF.left - iF
            }));
          if (0 === zF.length && !IF) return void rF(null, QF);
          const BF = YF.find((FF => FF.matches(GF))),
            JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
            SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
          rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
        }
        oF.current = YF;
        const zF = setInterval(YF, QF);
        YF(), window.addEventListener("resize", YF);
        const BF = (0, uF.o)(AF.e, YF);
        return () => {
          oF.current = null, KF.disconnect(), clearInterval(zF), window.removeEventListener("resize", YF), BF()
        }
      }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.call(oF)
      }), [sF.top]), sF
    }
  },
  10926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(83);

    function sF(FF, cF) {
      (0, KF.useEffect)((() => {
        var IF;
        null === (IF = FF.current) || void 0 === IF || IF.toggleAttribute("inert", cF)
      }), [FF, cF])
    }
  },
  41029: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => kF,
      f: () => KF,
      h: () => rF,
      k: () => sF,
      l: () => uF,
      n: () => iF,
      o: () => bF,
      s: () => oF,
      v: () => AF
    });
    const KF = 1.001,
      sF = .501,
      AF = .025,
      uF = .75,
      iF = .375,
      bF = 1 - (1 - uF) / (1 - iF);

    function oF(FF) {
      return FF * (1 - iF) / (1 - iF * FF)
    }
    const rF = .08,
      GF = 4;

    function kF() {
      const FF = sF,
        cF = AF,
        IF = FF - cF / 2,
        KF = (2 * FF - 2 * cF) / (2 * GF - 1),
        uF = [];
      for (const sF of [-IF, IF])
        for (const AF of [-IF, IF])
          for (let IF = 0; IF < GF; IF++) {
            const iF = -FF + cF + KF * (2 * IF + .5);
            uF.push([KF, cF, cF, iF, sF, AF]), uF.push([cF, KF, cF, sF, iF, AF]), uF.push([cF, cF, KF, sF, AF, iF])
          }
      for (const sF of [-IF, IF])
        for (const FF of [-IF, IF])
          for (const KF of [-IF, IF]) uF.push([cF, cF, cF, sF, FF, KF]);
      return uF
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  41536: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF,
      d: () => uF,
      g: () => iF,
      j: () => oF,
      k: () => GF,
      m: () => kF,
      n: () => rF
    });
    const KF = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      sF = [0, 1, 2, 0, 2, 3],
      AF = [4, 5];

    function uF(FF, cF, IF, KF, sF) {
      for (let uF = 0; uF < 6; uF++) AF.includes(uF) === sF && QF(FF, cF, IF, KF, uF)
    }

    function iF(FF, cF, IF, KF) {
      for (let sF = 0; sF < 6; sF++) QF(FF, cF, IF, KF, sF)
    }

    function bF(FF, cF, IF, KF, sF) {
      for (let AF = 0; AF < 3; AF++) {
        const [uF, bF] = [(AF + 1) % 3, (AF + 2) % 3];
        for (const oF of [-1, 1])
          for (const rF of [-1, 1]) {
            const GF = [IF[0], IF[1], IF[2]];
            GF[uF] += oF * KF[uF] / 2, GF[bF] += rF * KF[bF] / 2;
            const kF = [sF, sF, sF];
            kF[AF] = KF[AF] + sF, iF(FF, cF, GF, kF)
          }
      }
    }

    function oF(FF, cF, IF, AF, uF) {
      for (let iF = 0; iF < 6; iF++)
        for (const bF of [0, 1]) {
          const [oF, rF, GF] = [bF + 2, bF + 1, (bF + 3) % 4], kF = FF.length / 3;
          for (const [cF, sF] of [
              [bF, rF],
              [oF, rF],
              [oF, GF],
              [bF, GF]
            ])
            for (let bF = 0; bF < 3; bF++) {
              const oF = KF[3 * (4 * iF + cF) + bF],
                rF = KF[3 * (4 * iF + sF) + bF];
              FF.push((oF + (rF - oF) * uF) * AF / 2 + IF[bF])
            }
          for (const FF of sF) cF.push(kF + FF)
        }
    }

    function rF(FF, cF, IF) {
      const KF = [cF[0] - FF[0], cF[1] - FF[1], cF[2] - FF[2]],
        sF = [(FF[0] + cF[0]) / 2, (FF[1] + cF[1]) / 2, (FF[2] + cF[2]) / 2],
        AF = [];
      for (let uF = 0; uF < 3; uF++) {
        const iF = (uF + 1) % 3,
          bF = (uF + 2) % 3;
        for (const oF of [FF[iF], cF[iF]])
          for (const rF of [FF[bF], cF[bF]]) {
            const FF = [0, 0, 0],
              cF = [IF, IF, IF];
            FF[uF] = sF[uF], cF[uF] = KF[uF] + IF, FF[iF] = oF, FF[bF] = rF, AF.push([FF, cF])
          }
      }
      return AF
    }

    function GF(FF, cF, IF) {
      const KF = cF[0][0],
        sF = [],
        AF = [];
      for (const [uF, bF] of cF) iF(sF, AF, [uF[0] - KF[0], uF[1] - KF[1], uF[2] - KF[2]], bF);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function kF(FF, cF, IF, KF) {
      const sF = [],
        AF = [];
      for (const [uF, bF, oF, rF, GF, kF] of cF) iF(sF, AF, [rF + .5, GF + .5, kF + .5], [uF, bF, oF]);
      return FF.createGameMesh({
        positions: sF,
        indices: AF
      }, IF, KF)
    }

    function QF(FF, cF, IF, AF, uF) {
      let [iF, bF, oF] = IF, [rF, GF, kF] = AF;
      const QF = FF.length / 3;
      for (let sF = 4 * uF; sF < 4 * uF + 4; sF++) FF.push(KF[3 * sF] * rF / 2 + iF, KF[3 * sF + 1] * GF / 2 + bF, KF[3 * sF + 2] * kF / 2 + oF);
      for (const KF of sF) cF.push(QF + KF)
    }
  },
  42658: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF,
      i: () => bF,
      l: () => uF,
      o: () => oF,
      s: () => rF
    });
    var KF = IF(42666),
      sF = IF(41536);
    const AF = .35,
      uF = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      iF = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      bF = [.95, .2, .15];
    class oF {
      constructor() {
        this.groups = []
      }
      add(FF, cF, IF, sF, AF) {
        let uF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : KF.e;
        for (const KF of this.groups)
          if (kF(KF, sF, AF)) return KF.cells.push(FF, cF, IF), void KF.boxes.push(uF);
        this.groups.push({
          rgb: sF,
          look: AF,
          cells: [FF, cF, IF],
          boxes: [uF]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class rF {
      constructor(FF) {
        this.api = FF, this.shown = []
      }
      show(FF) {
        const cF = [];
        for (const IF of FF) {
          const FF = this.shown.findIndex((FF => {
            let {
              group: cF
            } = FF;
            return kF(cF, IF.rgb, IF.look) && QF(cF, IF)
          })); - 1 === FF ? cF.push(this.build(IF)) : (cF.push(this.shown[FF]), this.shown.splice(FF, 1))
        }
        this.dispose(), this.shown = cF
      }
      dispose() {
        for (const {
            meshes: FF
          }
          of this.shown)
          for (const cF of FF) this.api.disposeGameMesh(cF);
        this.shown = []
      }
      build(FF) {
        const {
          rgb: cF,
          look: IF,
          boxes: KF
        } = FF, uF = [cF[0] + (1 - cF[0]) * AF, cF[1] + (1 - cF[1]) * AF, cF[2] + (1 - cF[2]) * AF], iF = [this.buildMesh(FF.cells, cF, IF.alpha, ((FF, cF, sF, AF) => {
          GF(FF, cF, sF, KF[AF], IF.size, !1)
        })), this.buildMesh(FF.cells, uF, IF.alpha, ((FF, cF, sF, AF) => {
          GF(FF, cF, sF, KF[AF], IF.size, !0)
        }))];
        return IF.crossed && iF.push(this.buildMesh(FF.cells, cF, .9, ((FF, cF, KF) => {
          (0, sF.j)(FF, cF, KF, IF.size + .01, .12)
        }))), {
          group: FF,
          meshes: iF
        }
      }
      buildMesh(FF, cF, IF, KF) {
        const sF = [FF[0], FF[1], FF[2]],
          AF = [],
          uF = [];
        for (let iF = 0; iF < FF.length; iF += 3) KF(AF, uF, [FF[iF] - sF[0] + .5, FF[iF + 1] - sF[1] + .5, FF[iF + 2] - sF[2] + .5], iF / 3);
        return this.api.createGameMesh({
          positions: AF,
          indices: uF
        }, {
          rgb: [cF[0], cF[1], cF[2]],
          alpha: IF
        }, sF)
      }
    }

    function GF(FF, cF, IF, KF, AF, uF) {
      for (let iF = 0; iF < KF.length; iF += 6) {
        const bF = [0, 0, 0],
          oF = [0, 0, 0];
        for (let FF = 0; FF < 3; FF++) bF[FF] = IF[FF] + ((KF[iF + FF] + KF[iF + FF + 3]) / 2 - .5) * AF, oF[FF] = (KF[iF + FF + 3] - KF[iF + FF]) * AF;
        (0, sF.d)(FF, cF, bF, oF, uF)
      }
    }

    function kF(FF, cF, IF) {
      return FF.rgb[0] === cF[0] && FF.rgb[1] === cF[1] && FF.rgb[2] === cF[2] && FF.look === IF
    }

    function QF(FF, cF) {
      if (FF.cells.length !== cF.cells.length) return !1;
      for (let IF = 0; IF < FF.cells.length; IF++)
        if (FF.cells[IF] !== cF.cells[IF]) return !1;
      return FF.boxes.every(((FF, IF) => FF === cF.boxes[IF]))
    }
  },
  42669: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => YK
    });
    const KF = [0, 90, 180, 270],
      sF = "plotsBlueprintRequest";
    var AF = IF(83),
      uF = IF(3793),
      iF = IF(26),
      bF = IF(1710),
      oF = IF(2266),
      rF = IF(1393),
      GF = IF(1294),
      kF = IF.n(GF),
      QF = IF(1905),
      YF = IF(42677),
      zF = IF(39651),
      BF = IF(1625),
      JF = IF(2441),
      SF = IF(2257),
      VF = IF(5189),
      tF = IF(2029);

    function RF() {}
    const pF = (0, AF.createContext)({
      hint: null,
      journalRef: RF,
      placementCardRef: RF,
      buildRef: RF
    });
    var fF = IF(34);
    const MF = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      eF = {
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
      DF = ["small", "medium", "large"].flatMap((FF => MF.flat().filter((cF => eF[cF].tier === FF))));

    function LF(FF) {
      return eF[FF]
    }
    const CF = new Map(MF.flatMap((FF => FF.slice(1).map(((cF, IF) => [cF, FF[IF]])))));

    function xF(FF) {
      var cF;
      return null !== (cF = CF.get(FF)) && void 0 !== cF ? cF : null
    }
    const aF = {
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

    function qF(FF, cF) {
      const IF = new Set(FF),
        KF = function(FF) {
          const cF = new Set(FF);
          return new Set(DF.filter((FF => {
            const IF = xF(FF);
            return null === IF || cF.has(IF)
          })))
        }(IF);
      return DF.map((FF => {
        const sF = FF === cF;
        if (IF.has(FF)) return {
          id: FF,
          active: sF,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const AF = aF[FF],
          uF = void 0 === AF || AF.firstBuild && IF.size > 0 ? null : AF.key;
        return KF.has(FF) ? {
          id: FF,
          active: sF,
          note: uF,
          state: "open",
          unlockedBy: null
        } : {
          id: FF,
          active: sF,
          note: uF,
          state: "locked",
          unlockedBy: xF(FF)
        }
      }))
    }
    const PF = "plotsJournalChanged";
    class TF {
      constructor(FF, cF) {
        this.api = FF, this.placement = cF, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.MG(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = FF => {
          this.placement.start(FF), (0, uF.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(sF, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      OG(FF) {
        let [, cF, IF] = FF;
        this.pages = qF(cF, IF), fF.k.YG(PF, this.pages, !0)
      }
      openFromServer(FF) {
        let [, cF] = FF;
        this.openRequested = cF, this.mG()
      }
      mG() {
        const FF = this.openRequested;
        null === FF || iF.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, QF.n)() || (0, tF.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = FF, (0, uF.N)()))
      }
      MG(FF) {
        this.reported.has(FF) || (this.reported.add(FF), this.api.sendMessageToServer(sF, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: FF
        }))
      }
    }
    var dF = IF(1490);
    const XF = "KeyJ";

    function yF(FF) {
      let {
        journal: cF
      } = FF;
      const IF = (0, bF.g)(PF, cF.getPages()),
        {
          isTouchScreen: KF
        } = (0, iF.n)(["isTouchScreen"]),
        {
          t: sF
        } = (0, rF.F)(),
        oF = (0, AF.useContext)(pF),
        GF = null !== IF;
      return (0, AF.useEffect)((() => GF ? (0, YF.b)(XF) : void 0), [GF]), (0, VF.d)((FF => GF && FF.code === XF && !FF.repeat && !(0, tF.isTypingInInput)()), (FF => {
        (0, QF.J)(FF, !0, uF.N)
      })), null === IF ? null : (0, dF.jsx)(zF.i, {
        placement: "topRight",
        children: (0, dF.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, dF.jsxs)("button", {
            ref: oF.journalRef,
            type: "button",
            className: kF()("PlotsJournalButton SmallTextBold", {
              Touch: KF
            }),
            onClick: uF.N,
            children: [(0, dF.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, dF.jsx)(JF.c, {
                itemName: "Book",
                amount: 0
              })
            }), sF("plotsGame:journalButton"), !KF && (0, dF.jsx)(SF.d, {
              className: "PlotsJournalButtonKey",
              keyCode: XF
            }), "openJournal" === oF.hint && (0, dF.jsx)(BF.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var lF = IF(11284);
    const HF = [0, 90, 180, 270],
      OF = /^(meta\|rot\d)\|([lrud]+)$/,
      UF = "nesw",
      hF = /^meta\|([nesw]*)\|?(Stacked)?$/,
      mF = function(FF) {
        const cF = new WeakMap;
        return (IF, KF) => {
          let sF = cF.get(IF);
          return void 0 === sF && (sF = FF(IF, KF), cF.set(IF, sF)), sF
        }
      }((FF => new nF(FF)));
    class nF {
      constructor(FF) {
        this.blockMetadata = FF, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const cF = new Set(Object.keys(FF).map((cF => FF[cF].id)));
        cF.add(0), this.maxBlockId = Math.max(...cF)
      }
      static
      for (FF) {
        return mF(FF)
      }
      getBlockIdMapping(FF, cF) {
        const IF = this.getBlockIdMappingKey(FF, cF);
        let KF = this.blockIdMappings.get(IF);
        return void 0 === KF && HF.includes(FF) && (KF = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, FF, cF), this.blockIdMappings.set(IF, KF)), KF
      }
      turnBlockId(FF, cF, IF) {
        return this.mapBlockId(this.blockMetadata[FF], cF, this.getRotationMapping(cF, IF), IF)
      }
      getBlockIdMappingKey(FF, cF) {
        return `r${FF}|m${Number(cF)}`
      }
      createBlockIdMapping(FF, cF, IF, KF) {
        const sF = new Uint16Array(cF + 1),
          AF = this.getRotationMapping(IF, KF);
        for (const uF in FF) {
          const cF = FF[uF];
          sF[cF.id] = this.mapBlockId(cF, IF, AF, KF)
        }
        return sF
      }
      getRotationMapping(FF, cF) {
        const IF = Math.round(FF / 90),
          KF = new Uint8Array(4);
        for (let sF = 0; sF < 4; sF++) KF[sF] = (4 + sF - IF) % 4;
        if (cF) {
          let FF = KF[0];
          KF[0] = KF[1], KF[1] = FF, FF = KF[2], KF[2] = KF[3], KF[3] = FF
        }
        return KF
      }
      mapBlockId(FF, cF, IF, KF) {
        var sF;
        const {
          blockMetadata: AF
        } = this, uF = Math.round(cF / 90), {
          id: iF,
          meta: bF
        } = FF, {
          rot: oF,
          rootName: rF,
          metaStr: GF
        } = bF;
        let kF;
        const [, QF, YF] = null !== (sF = hF.exec(GF)) && void 0 !== sF ? sF : [];
        if (void 0 !== QF) {
          var zF, BF;
          kF = null !== (zF = null === (BF = AF[`${rF}|meta|${[UF.split("").filter(((FF,cF)=>QF.split("").some((FF=>{const IF=UF.indexOf(FF);return((KF?3-IF:IF)+uF)%4===cF})))).join(""),YF].filter(Boolean).join("|")}`]) || void 0 === BF ? void 0 : BF.id) && void 0 !== zF ? zF : iF
        } else if (null === oF) kF = iF;
        else {
          var JF, SF;
          const FF = IF[oF - 1] + 1;
          let cF = GF.replace(`rot${oF}`, `rot${FF}`);
          KF && bF.stairsCorner && (cF = cF.replace(/(Left|Right)$/, (FF => "Left" === FF ? "Right" : "Left"))), KF && "Chest" === rF && (cF = cF.replace(/\|(left|right)$/, ((FF, cF) => "left" === cF ? "|right" : "|left")));
          const sF = OF.exec(cF);
          if (KF && null !== sF) {
            const FF = "lrud".split("").filter((FF => sF[2].includes("l" === FF ? "r" : "r" === FF ? "l" : FF)));
            cF = `${sF[1]}|${FF.join("")}`
          }
          const uF = `${rF}|${cF}`;
          if (kF = null !== (JF = null === (SF = AF[uF]) || void 0 === SF ? void 0 : SF.id) && void 0 !== JF ? JF : null, null === kF) {
            const FF = AF[rF];
            kF = FF.rootMetaDesc === uF ? FF.id : iF
          }
        }
        return kF
      }
    }

    function ZF(FF, cF, IF) {
      let {
        xRotationMappedOrigin: KF,
        shouldSwapXZ: sF
      } = IF;
      const AF = sF ? cF : FF;
      return null === KF ? AF : KF - AF
    }

    function jF(FF, cF, IF) {
      let {
        zRotationMappedOrigin: KF,
        shouldSwapXZ: sF
      } = IF;
      const AF = sF ? FF : cF;
      return null === KF ? AF : KF - AF
    }
    const NF = {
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
      wF = new Map;

    function EF(FF, cF) {
      const IF = `${FF}|${cF}`;
      let KF = wF.get(IF);
      if (void 0 === KF) {
        const {
          size: sF,
          palette: AF,
          layers: uF
        } = NF[FF], iF = 90 === cF || 270 === cF, [bF, oF] = iF ? [sF[2], sF[0]] : [sF[0], sF[2]], rF = function(FF, cF, IF) {
          let KF = null,
            sF = null,
            AF = !1;
          switch (FF) {
            case 0:
              break;
            case 90:
              KF = cF - 1, AF = !0;
              break;
            case 180:
              KF = cF - 1, sF = IF - 1;
              break;
            case 270:
              sF = IF - 1, AF = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${FF}`)
          }
          return {
            xRotationMappedOrigin: KF,
            zRotationMappedOrigin: sF,
            shouldSwapXZ: AF
          }
        }(cF, bF, oF), GF = nF.for(lF.g), kF = AF.map((FF => (0, lF.f)(GF.turnBlockId((0, lF.k)(FF), cF, !1)))), QF = [];
        uF.forEach(((FF, cF) => {
          FF.split(" ").forEach(((FF, IF) => {
            for (let KF = 0; KF < FF.length; KF++)
              if ("." !== FF[KF]) {
                const sF = [ZF(KF, IF, rF), cF, jF(KF, IF, rF)];
                QF.push({
                  offset: sF,
                  block: kF[FF.charCodeAt(KF) - "a".charCodeAt(0)]
                })
              }
          }))
        })), KF = {
          size: [bF, sF[1], oF],
          cells: QF
        }, wF.set(IF, KF)
      }
      return KF
    }
    const gF = "plotsBuildProgressChanged",
      WF = new Map;

    function vF(FF, cF, IF) {
      let KF = 0,
        sF = 0;
      return function(FF) {
        let cF = WF.get(FF);
        if (void 0 === cF) {
          const KF = [];
          for (const {
              offset: cF
            }
            of EF(FF, 0).cells) {
            var IF;
            KF[cF[1]] = (null !== (IF = KF[cF[1]]) && void 0 !== IF ? IF : 0) + 1
          }
          cF = KF, WF.set(FF, cF)
        }
        return cF
      }(FF).forEach(((FF, IF) => {
        KF += FF, IF > cF && (sF += FF)
      })), {
        id: FF,
        filled: KF - sF - IF,
        total: KF
      }
    }
    class Fc {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(FF) {
        this.shown = FF, this.topOpen = 0, null === FF && this.YG(null)
      }
      update(FF, cF, IF) {
        const KF = this.shown;
        null !== KF && (FF >= cF && (this.topOpen = IF), this.YG(vF(KF.id, cF - KF.y, FF >= cF ? IF : this.topOpen + IF)))
      }
      YG(FF) {
        const cF = this.progress;
        (null === FF || void 0 === FF ? void 0 : FF.id) === (null === cF || void 0 === cF ? void 0 : cF.id) && (null === FF || void 0 === FF ? void 0 : FF.filled) === (null === cF || void 0 === cF ? void 0 : cF.filled) && (null === FF || void 0 === FF ? void 0 : FF.total) === (null === cF || void 0 === cF ? void 0 : cF.total) || (this.progress = FF, fF.k.YG(gF, FF, !0))
      }
    }
    const cc = "plotsPlotChanged",
      Ic = "plotsGuideChanged",
      Kc = "plotsGuideDone";
    class sc {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(FF) {
        this.plot = FF, fF.k.YG(cc, FF, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(FF) {
        this.guide = FF, fF.k.YG(Ic, FF, !0)
      }
      receiveGuideDone() {
        fF.k.YG(Kc, void 0, !0)
      }
    }
    var Ac = IF(1473),
      uc = IF(41569),
      ic = IF(39891),
      bc = IF(1740);

    function oc(FF) {
      let {
        onSkip: cF,
        className: IF
      } = FF;
      const {
        t: KF
      } = (0, rF.F)();
      return (0, dF.jsx)("button", {
        type: "button",
        className: kF()("PlotsGuideSkipButton", IF),
        ...(0, bc.h)(cF, "pointerup"),
        children: KF("tutorial:skip")
      })
    }

    function rc(FF) {
      let {
        target: cF,
        placement: IF,
        spotlight: KF = null,
        children: sF
      } = FF;
      const {
        t: uF
      } = (0, rF.F)(), iF = (0, AF.useRef)(cF);
      return iF.current = cF, (0, Ac.u)("popup", iF, null === KF ? null : KF.onSkip, null !== KF, null, "controller:menusSkipTutorial"), (0, dF.jsxs)(ic.e, {
        target: cF,
        placement: IF,
        className: kF()("PlotsGuideBubble", {
          Passive: null === KF
        }),
        spotlight: null !== KF,
        spotlightMargin: 30,
        children: [(0, dF.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, dF.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: uc,
            alt: "",
            draggable: !1
          }), (0, dF.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: uF("plotsGame:maverickName")
          }), null !== KF && (0, dF.jsx)(oc, {
            onSkip: KF.onSkip
          })]
        }), (0, dF.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: sF
        })]
      })
    }

    function Gc(FF) {
      let {
        className: cF,
        icon: IF,
        title: KF,
        children: sF
      } = FF;
      return (0, dF.jsxs)("div", {
        className: kF()("PlotsCard", cF),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, dF.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, dF.jsx)(BF.b, {
            name: IF
          })
        }), (0, dF.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, dF.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: KF
          }), sF]
        })]
      })
    }

    function kc(FF) {
      let {
        progress: cF,
        goal: IF
      } = FF;
      const KF = Math.min(cF, IF);
      return (0, dF.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, dF.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": IF,
          "aria-valuenow": KF,
          children: (0, dF.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${KF/IF})`
            }
          })
        }), (0, dF.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [KF, "/", IF]
        })]
      })
    }

    function Qc(FF) {
      let {
        progress: cF,
        guide: IF
      } = FF;
      const {
        t: KF
      } = (0, rF.F)(), {
        isTouchScreen: sF
      } = (0, iF.n)(["isTouchScreen"]), AF = cF.filled < 5;
      return (0, dF.jsxs)(dF.Fragment, {
        children: [(AF || cF.total - cF.filled <= 5) && (0, dF.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, dF.jsx)("div", {
            ref: IF.bindHand,
            className: "PlotsGuideHand",
            children: (0, dF.jsx)(BF.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, dF.jsx)(zF.i, {
          placement: "bottom",
          children: (0, dF.jsxs)(Gc, {
            icon: "hammer",
            title: KF(LF(cF.id).displayName.translationKey),
            children: [AF && (0, dF.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: sF ? KF("plotsGame:guideBuildTouch") : Yc(KF)
            }), (0, dF.jsx)(kc, {
              progress: cF.filled,
              goal: cF.total
            })]
          })
        })]
      })
    }

    function Yc(FF) {
      const cF = oF.u["alt-fire"][0];
      return "Mouse3" === cF ? FF("plotsGame:guideBuildRightClick") : FF("plotsGame:guideBuildKeys", {
        key: (0, oF.l)(cF)
      })
    }

    function zc() {
      return (0, dF.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, dF.jsx)(BF.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Bc = IF(1496),
      Jc = IF(4061),
      Sc = IF(41499),
      Vc = IF(41407),
      tc = IF(41161),
      Rc = IF(39926),
      pc = IF(11322),
      fc = IF(11345),
      Mc = IF(450),
      ec = IF(40804);
    const Dc = new Map([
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
      Lc = [...Rc.b.blockRemoveActionRoots, ...tc.d, ...pc.f, "Board", "Code Block", "Custom Lobby Block"],
      Cc = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let xc = null;

    function ac() {
      return xc ??= function() {
        const FF = qc(),
          cF = Math.max(...FF.map((FF => lF.g[FF].id))) + 1,
          IF = new Int32Array(cF),
          KF = new Int32Array(cF),
          sF = new Uint8Array(cF).fill(1),
          AF = new Uint8Array(cF),
          uF = new Uint8Array(cF),
          iF = new Array(cF).fill("Air"),
          bF = new Map,
          oF = FF => {
            let cF = bF.get(FF);
            return void 0 === cF && (cF = bF.size + 1, bF.set(FF, cF)), cF
          },
          rF = new Set(Lc);
        for (const kF of FF) {
          var GF;
          const {
            id: FF,
            meta: cF,
            altActionable: bF,
            canBePlacedOver: QF
          } = lF.g[kF];
          IF[FF] = oF(Pc(kF));
          const YF = cF.stairsCorner;
          if (null === YF) KF[FF] = IF[FF];
          else {
            const IF = YF.endsWith("Right");
            KF[FF] = oF(`${cF.rootName}|rot${IF?cF.rot%4+1:cF.rot}|${cF.halfblockPlacement}|${YF.replace("Right","Left")}`)
          }
          sF[FF] = QF ? 1 : 0, AF[FF] = bF || null !== cF.open || kF in ec.d || rF.has(cF.rootName) || void 0 !== (0, tc.e)(cF.rootName) ? 1 : 0;
          const {
            rootName: zF
          } = cF;
          uF[FF] = null !== cF.open || tc.d.includes(zF) || zF.includes("Bookshelf") || zF.includes("Mailbox") ? 1 : 0, iF[FF] = null !== (GF = (0, Vc.f)(FF)) && void 0 !== GF ? GF : zF
        }
        return {
          kinds: IF,
          shapes: KF,
          empty: sF,
          inUse: AF,
          ownAltActionMessage: uF,
          placingItems: iF
        }
      }(), xc
    }

    function qc() {
      return Object.keys(lF.g).filter((FF => lF.g[FF].name === FF))
    }

    function Pc(FF) {
      var cF;
      const IF = lF.g[FF],
        {
          rootName: KF,
          rot: sF
        } = IF.meta,
        [, ...AF] = (null !== (cF = IF.rootMetaDesc) && void 0 !== cF ? cF : FF).split("|"),
        uF = AF.filter((FF => !("meta" === FF || Cc.test(FF) || (0, fc.A)(IF) && /^[nesw]+$/.test(FF) || pc.f.includes(KF) && /^[lrud]+$/.test(FF) || Mc.K.includes(KF) && /^(left|right)$/.test(FF))));
      return [KF, ...uF].map((FF => "fenceGate" === IF.model && FF === `rot${sF}` ? "rot" + ((sF - 1) % 2 + 1) : FF)).join("|")
    }

    function Tc(FF, cF) {
      const {
        kinds: IF,
        shapes: KF
      } = ac();
      return IF[FF] === IF[cF] || KF[FF] === KF[cF]
    }

    function dc(FF) {
      return 1 === ac().empty[FF]
    }

    function Xc(FF) {
      return ac().placingItems[FF]
    }

    function yc(FF) {
      return Dc.get(lF.g[FF].meta.rootName)
    }
    var lc = IF(42666),
      Hc = IF(879);
    class Oc {
      constructor(FF) {
        this.api = FF, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(FF) {
        const cF = Hc.g.qG;
        this.chunks = [];
        for (let IF = 0; IF < FF.length; IF += 3) {
          const KF = Math.floor(FF[IF] / cF),
            sF = Math.floor(FF[IF + 1] / cF),
            AF = Math.floor(FF[IF + 2] / cF);
          this.watches(KF, sF, AF) || this.chunks.push(KF, sF, AF)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const FF = performance.now();
        if (FF - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = FF;
        let cF = !1;
        for (let IF = 0; IF < this.chunks.length; IF += 3) {
          const FF = this.api.getChunkVersion(this.chunks[IF], this.chunks[IF + 1], this.chunks[IF + 2]);
          this.versions[IF / 3] !== FF && (this.versions[IF / 3] = FF, cF = !0)
        }
        return cF
      }
      watches(FF, cF, IF) {
        for (let KF = 0; KF < this.chunks.length; KF += 3)
          if (this.chunks[KF] === FF && this.chunks[KF + 1] === cF && this.chunks[KF + 2] === IF) return !0;
        return !1
      }
    }
    var Uc = IF(42658);

    function hc(FF, cF, IF, KF, sF) {
      if (!FF.isBlockInLoadedChunk(cF, KF - 6, IF) || !FF.isBlockInLoadedChunk(cF, KF + 6 + sF, IF) || !FF.canModifyBlockAt(cF, KF, IF)) return NaN;
      let AF = KF - 1;
      if (0 !== FF.getBlockId(cF, AF, IF)) {
        for (; AF < KF + 6 && 0 !== FF.getBlockId(cF, AF + 1, IF);) AF++;
        return AF
      }
      for (; AF > KF - 6;)
        if (AF--, 0 !== FF.getBlockId(cF, AF, IF)) return AF;
      return NaN
    }

    function mc(FF, cF, IF, KF, sF) {
      let AF = 0;
      for (let uF = KF + 1; uF <= KF + sF; uF++) 0 !== FF.getBlockId(cF, uF, IF) && AF++;
      return AF
    }

    function nc(FF) {
      const cF = new Map;
      for (const uF of FF) {
        var IF;
        if (Number.isNaN(uF)) return null;
        cF.set(uF, (null !== (IF = cF.get(uF)) && void 0 !== IF ? IF : 0) + 1)
      }
      let KF = NaN,
        sF = 0;
      for (const [uF, iF] of cF)(iF > sF || iF === sF && uF < KF) && (KF = uF, sF = iF);
      let AF = 0;
      for (const uF of FF) AF += Math.abs(uF - KF);
      return AF
    }

    function Zc(FF, cF, IF, KF) {
      const {
        eye: sF,
        forward: AF,
        tanHalfFovX: uF,
        tanHalfFovY: iF
      } = FF, [bF, oF] = function(FF) {
        let [cF, IF, KF] = FF;
        const sF = Math.hypot(cF, KF),
          [AF, uF] = [KF / sF, -cF / sF];
        return [
          [AF, 0, uF],
          [IF * uF, KF * AF - cF * uF, -IF * AF]
        ]
      }(AF), [rF, GF] = [cF * uF, IF * iF], kF = AF[0] + rF * bF[0] + GF * oF[0], QF = AF[1] + GF * oF[1], YF = AF[2] + rF * bF[2] + GF * oF[2], zF = (KF - sF[1]) / QF;
      return zF > 0 && zF < 1 / 0 ? [sF[0] + zF * kF, sF[2] + zF * YF] : null
    }
    const jc = "plotsBlueprintPlacementChanged",
      Nc = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class wc {
      constructor(FF, cF) {
        this.api = FF, this.localPlayerId = cF, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = FF => {
          var cF, IF, KF, AF;
          const uF = null !== (cF = null === (IF = this.placing) || void 0 === IF ? void 0 : IF.rotation) && void 0 !== cF ? cF : 0,
            {
              size: iF
            } = EF(FF, uF),
            bF = this.api.VV(this.localPlayerId),
            [oF, rF] = null !== (KF = null !== (AF = function(FF, cF, IF, KF) {
              const [sF, AF, uF] = cF, [iF, bF, oF] = [Math.floor(IF[0]), Math.floor(IF[1]), Math.floor(IF[2])], rF = 6 + Math.max(sF, uF) / 2, [GF, kF] = [Math.ceil(rF + sF / 2), Math.ceil(rF + uF / 2)], [QF, YF] = [iF - GF, oF - kF], [zF, BF] = [2 * GF + 1, 2 * kF + 1], JF = new Float64Array(zF * BF), SF = new Uint16Array(zF * BF);
              for (let fF = 0; fF < zF; fF++)
                for (let cF = 0; cF < BF; cF++) {
                  const IF = hc(FF, QF + fF, YF + cF, bF, AF);
                  JF[fF * BF + cF] = IF, Number.isNaN(IF) || (SF[fF * BF + cF] = mc(FF, QF + fF, YF + cF, IF, AF))
                }
              const VF = Math.hypot(KF[0], KF[2]),
                tF = [];
              let RF = null,
                pF = 1 / 0;
              for (let fF = 0; fF + sF <= zF; fF++)
                for (let FF = 0; FF + uF <= BF; FF++) {
                  const [cF, AF] = [QF + fF, YF + FF], [bF, GF] = [cF + sF / 2 - IF[0], AF + uF / 2 - IF[2]], kF = Math.hypot(bF, GF);
                  if (kF > rF || iF >= cF - 2 && iF < cF + sF + 2 && oF >= AF - 2 && oF < AF + uF + 2) continue;
                  tF.length = 0;
                  let zF = 0;
                  for (let IF = 0; IF < sF; IF++)
                    for (let cF = 0; cF < uF; cF++) tF.push(JF[(fF + IF) * BF + FF + cF]), zF += SF[(fF + IF) * BF + FF + cF];
                  const MF = nc(tF);
                  if (null === MF) continue;
                  const eF = kF + 3 * (MF + zF) + (1 - (0 === VF ? 1 : (bF * KF[0] + GF * KF[2]) / (kF * VF))) / 2 * 6;
                  eF < pF && (pF = eF, RF = [cF, AF])
                }
              return RF
            }(this.api, iF, bF, this.camera.forward)) && void 0 !== AF ? AF : this.cornerOnTarget(iF)) && void 0 !== KF ? KF : [Math.floor(bF[0]) + 2, Math.floor(bF[2])];
          this.placing = {
            id: FF,
            rotation: uF,
            corner: [oF, this.playerLevel(), rF],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(sF, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: FF,
            rotation: cF,
            corner: IF
          } = this.placing, sF = KF[(KF.indexOf(cF) + 1) % KF.length], [AF, , uF] = EF(FF, cF).size, [iF, , bF] = EF(FF, sF).size;
          this.moveTo(IF[0] + Math.floor(AF / 2) - Math.floor(iF / 2), IF[2] + Math.floor(uF / 2) - Math.floor(bF / 2), sF)
        }, this.hoverAt = (FF, cF) => {
          this.placing.hover = [FF, cF], this.moveCentreTo(this.camera, FF, cF)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (FF, cF) => {
          const IF = this.placing,
            {
              eye: KF,
              forward: sF,
              tanHalfFovX: AF,
              tanHalfFovY: uF
            } = this.camera,
            iF = {
              eye: [KF[0], KF[1], KF[2]],
              forward: [sF[0], sF[1], sF[2]],
              tanHalfFovX: AF,
              tanHalfFovY: uF
            },
            bF = IF.corner[1],
            oF = Zc(iF, FF, cF, bF);
          IF.hover = null, IF.drag = oF && {
            view: iF,
            ground: oF,
            corner: [IF.corner[0], IF.corner[2]],
            level: bF
          }
        }, this.dragTo = (FF, cF) => {
          const IF = this.placing.drag,
            KF = IF && Zc(IF.view, FF, cF, IF.level);
          null !== IF && null !== KF && this.moveTo(IF.corner[0] + Math.round(KF[0] - IF.ground[0]), IF.corner[1] + Math.round(KF[1] - IF.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const FF = this.view;
          FF.waiting || (FF.blocked ? this.YG({
            ...FF,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const FF = this.placing,
            {
              id: cF,
              rotation: IF,
              corner: KF
            } = FF;
          this.api.sendMessageToServer(sF, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: cF,
            plotsCornerX: KF[0],
            plotsCornerY: KF[1],
            plotsCornerZ: KF[2],
            plotsRotation: IF
          }), FF.sent = {
            atMs: performance.now(),
            corner: [...KF],
            rotation: IF,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(sF, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Oc(FF), this.meshes = new Uc.s(FF)
      }
      getView() {
        return this.view
      }
      mG() {
        const FF = this.placing;
        null !== FF && (null !== FF.sent && !FF.sent.timedOut && performance.now() - FF.sent.atMs > Sc.c ? (FF.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(FF) || this.chunkWatch.changed() || this.view.settled !== Ec(FF, this.view.blocked)) && this.update())
      }
      afterRender(FF) {
        ! function(FF, cF) {
          for (let IF = 0; IF < 3; IF++) cF.eye[IF] = FF.cameraPosition[IF], cF.forward[IF] = FF.cameraDirection[IF];
          cF.tanHalfFovX = FF.tanHalfFovX, cF.tanHalfFovY = FF.tanHalfFovY
        }(FF, this.camera);
        const cF = this.placing;
        null !== cF && null !== cF.hover && this.moveCentreTo(this.camera, cF.hover[0], cF.hover[1])
      }
      OG(FF) {
        const cF = this.placing;
        if (null === cF || null === cF.sent || "active" !== FF[0]) return;
        const {
          sent: IF
        } = cF, [, KF, sF, AF, uF, iF, bF] = FF;
        sF && KF === cF.id && bF === IF.rotation && AF === IF.corner[0] && uF === IF.corner[1] && iF === IF.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(FF) {
        let [cF, , IF] = FF;
        const KF = this.api.getTargetedBlock();
        if (null === KF) return null;
        const [sF, , AF] = KF.position;
        return [sF - Math.floor(cF / 2), AF - Math.floor(IF / 2)]
      }
      playerLevel() {
        var FF;
        const [cF, IF, KF] = this.api.VV(this.localPlayerId);
        if (null !== (FF = this.api.getLocalPlayerMovement()) && void 0 !== FF && FF.onGround) return Math.ceil(IF - .01);
        const [sF, AF, uF] = [Math.floor(cF), Math.floor(IF), Math.floor(KF)];
        for (let iF = AF; iF >= AF - 2; iF--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(sF, iF, uF))) return iF + 1;
        return AF
      }
      followPlayerLevel(FF) {
        if (gc(FF)) return !1;
        const cF = this.playerLevel();
        return cF !== FF.corner[1] && (FF.corner[1] = cF, !0)
      }
      moveCentreTo(FF, cF, IF) {
        const KF = this.placing,
          sF = Zc(FF, cF, IF, KF.corner[1]);
        if (null !== sF) {
          const [FF, , cF] = EF(KF.id, KF.rotation).size;
          this.moveTo(Math.round(sF[0] - FF / 2), Math.round(sF[1] - cF / 2))
        }
      }
      moveTo(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const KF = this.placing;
        if (gc(KF)) return;
        const [sF, AF, uF] = KF.corner;
        if (this.centreOnPlot(sF, uF) && !this.centreOnPlot(FF, cF, IF))
          if (this.centreOnPlot(FF, uF, IF)) cF = uF;
          else {
            if (!this.centreOnPlot(sF, cF, IF)) return;
            FF = sF
          } FF === sF && cF === uF && IF === KF.rotation || (KF.rotation = IF, KF.corner = [FF, AF, cF], KF.moved = !0, KF.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: KF,
          corner: sF
        } = this.placing, [AF, , uF] = EF(KF, IF).size;
        return this.api.canModifyBlockAt(FF + Math.floor(AF / 2), sF[1], cF + Math.floor(uF / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.YG(null)
      }
      update() {
        const {
          id: FF,
          rotation: cF,
          corner: IF,
          refusals: KF
        } = this.placing, sF = new Uc.o, AF = [];
        let uF = !1,
          iF = 0;
        for (const {
            offset: GF,
            block: kF
          }
          of EF(FF, cF).cells) {
          const [FF, cF, KF] = [IF[0] + GF[0], IF[1] + GF[1], IF[2] + GF[2]];
          AF.push(FF, cF, KF);
          const bF = !this.api.canModifyBlockAt(FF, cF, KF),
            oF = this.api.getBlockId(FF, cF, KF),
            rF = !dc(oF) && !Tc(this.api.blockNameToBlockId(kF), oF);
          uF ||= bF, iF += rF ? 1 : 0, bF || rF ? sF.add(FF, cF, KF, Uc.i, Uc.e) : sF.add(FF, cF, KF, yc(kF), Nc, (0, lc.f)(kF))
        }
        this.chunkWatch.watch(AF), this.meshes.show(sF.toArray());
        const bF = this.view,
          oF = gc(this.placing),
          rF = Ec(this.placing, uF);
        (null === bF || void 0 === bF ? void 0 : bF.id) === FF && bF.blocked === uF && bF.toClear === iF && bF.waiting === oF && bF.refusals === KF && bF.settled === rF || this.YG({
          id: FF,
          blocked: uF,
          toClear: iF,
          waiting: oF,
          refusals: KF,
          settled: rF
        })
      }
      YG(FF) {
        this.view = FF, fF.k.YG(jc, FF, !0)
      }
    }

    function Ec(FF, cF) {
      let {
        moved: IF,
        stillSinceMs: KF
      } = FF;
      return !cF && performance.now() - KF >= (IF ? 1500 : 6e3)
    }

    function gc(FF) {
      let {
        sent: cF
      } = FF;
      return null !== cF && !cF.timedOut
    }
    var Wc = IF(5869);
    class vc {
      constructor(FF) {
        this.placement = FF, this.press = null
      }
      down(FF) {
        if (null !== this.press) return !1;
        const {
          id: cF,
          mouse: IF,
          x: KF,
          y: sF,
          atMs: AF
        } = FF;
        return this.press = {
          id: cF,
          mouse: IF,
          x: KF,
          y: sF,
          atMs: AF,
          moved: !1
        }, IF || this.placement.beginDrag(FF.ndcX, FF.ndcY), !0
      }
      move(FF) {
        const cF = this.press;
        null !== cF && cF.id === FF.id && (cF.moved ||= Math.hypot(FF.x - cF.x, FF.y - cF.y) > 8), FF.mouse ? this.placement.hoverAt(FF.ndcX, FF.ndcY) : (null === cF || void 0 === cF ? void 0 : cF.id) === FF.id && this.placement.dragTo(FF.ndcX, FF.ndcY)
      }
      up(FF) {
        const cF = this.press;
        (null === cF || void 0 === cF ? void 0 : cF.id) === FF.id && (this.move(FF), this.end(), !cF.moved && (cF.mouse || FF.atMs - cF.atMs <= 250) && this.placement.tap())
      }
      cancel(FF) {
        var cF;
        (null === (cF = this.press) || void 0 === cF ? void 0 : cF.id) === FF && this.end()
      }
      leave(FF) {
        let {
          id: cF,
          mouse: IF
        } = FF;
        IF && this.placement.endHover(), this.cancel(cF)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const FI = "PlotsPlacementLayer";

    function cI(FF) {
      let {
        placement: cF
      } = FF;
      return null === (0, bF.g)(jc, cF.getView()) ? null : (0, dF.jsx)(II, {
        placement: cF
      })
    }

    function II(FF) {
      let {
        placement: cF
      } = FF;
      (0, Wc.e)(!0, !0, FI);
      const IF = (0, AF.useMemo)((() => new vc(cF)), [cF]);
      return (0, dF.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: FF => {
          "mouse" === FF.pointerType && 0 !== FF.button || !IF.down(KI(FF)) || FF.currentTarget.setPointerCapture(FF.pointerId)
        },
        onPointerMove: FF => {
          IF.move(KI(FF))
        },
        onPointerUp: FF => {
          IF.up(KI(FF))
        },
        onPointerCancel: FF => {
          IF.cancel(FF.pointerId)
        },
        onLostPointerCapture: FF => {
          IF.cancel(FF.pointerId)
        },
        onPointerLeave: FF => {
          IF.leave(KI(FF))
        },
        "aria-hidden": !0
      })
    }

    function KI(FF) {
      const {
        left: cF,
        top: IF,
        width: KF,
        height: sF
      } = FF.currentTarget.getBoundingClientRect();
      return {
        id: FF.pointerId,
        mouse: "mouse" === FF.pointerType,
        x: FF.clientX,
        y: FF.clientY,
        ndcX: (FF.clientX - cF) / KF * 2 - 1,
        ndcY: 1 - (FF.clientY - IF) / sF * 2,
        atMs: FF.timeStamp
      }
    }

    function sI() {
      return (0, Bc.p)().some((FF => FF !== Bc.b && FF !== FI))
    }
    const AI = 2500;

    function uI(FF) {
      let {
        hud: cF,
        guide: IF,
        tracker: KF,
        placement: sF,
        children: uF
      } = FF;
      const {
        t: GF
      } = (0, rF.F)(), {
        isTouchScreen: kF
      } = (0, iF.n)(["isTouchScreen"]), QF = (0, bF.g)(Ic, cF.getGuide()), YF = (0, bF.g)(cc, cF.getPlot()), zF = (0, bF.g)(gF, KF.get()), BF = function(FF) {
        const {
          openInGameMenuName: cF,
          openEverythingMenuName: IF,
          loadingOverlayVisible: KF
        } = (0, iF.n)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), sF = (0, Jc.d)(), [uF, oF] = (0, AF.useState)(sI);
        (0, AF.useEffect)((() => {
          const FF = () => {
            oF(sI())
          };
          FF();
          const cF = (0, Bc.n)(FF),
            IF = (0, Bc.j)(FF);
          return () => {
            cF(), IF()
          }
        }), []);
        const rF = (0, bF.g)(jc, FF.getView()),
          GF = "clientGame" === cF;
        return {
          hudHidden: sF || KF,
          journalOpen: GF,
          covered: uF || null !== IF || null !== cF && !GF,
          placing: null === rF ? null : rF.settled ? "placeBuild" : "placeSpot"
        }
      }(sF), JF = function(FF, cF, IF) {
        return "none" === FF[0] || IF.hudHidden || IF.journalOpen || IF.covered ? null : null !== IF.placing ? IF.placing : null !== cF ? "build" : "choose" === FF[1] ? "openJournal" : null
      }(QF, null === zF ? null : zF.id, BF), SF = function() {
        const [FF, cF] = (0, AF.useState)(null), [IF, KF] = (0, AF.useState)(!1);
        return (0, bF.e)(Kc, (() => {
          cF(performance.now())
        })), (0, AF.useEffect)((() => {
          if (null === FF) return;
          const cF = window.setTimeout((() => {
              KF(!0)
            }), AI),
            IF = window.setTimeout((() => {
              KF(!1)
            }), 7500);
          return () => {
            window.clearTimeout(cF), window.clearTimeout(IF)
          }
        }), [FF]), IF
      }() && !BF.hudHidden && !BF.covered && !BF.journalOpen && null === BF.placing, [VF, tF] = (0, AF.useState)(!1);
      (0, AF.useEffect)((() => {
        BF.journalOpen && tF(!0)
      }), [BF.journalOpen]);
      const [RF, fF] = (0, AF.useState)(null), [MF, eF] = (0, AF.useState)(null), [DF, LF] = (0, AF.useState)(null), CF = (0, AF.useMemo)((() => ({
        hint: JF,
        journalRef: fF,
        placementCardRef: eF,
        buildRef: LF
      })), [JF]), xF = "plot" === YF[0] && "own" === YF[5], aF = kF && !VF && xF ? {
        onSkip: IF.skip
      } : null;
      return (0, dF.jsxs)(pF.Provider, {
        value: CF,
        children: [uF, "openJournal" === JF && null !== RF && (0, dF.jsx)(rc, {
          target: RF,
          placement: "left",
          spotlight: aF,
          children: kF ? GF("plotsGame:guideOpenJournal") : GF("plotsGame:guideOpenJournalKeys", {
            key: (0, oF.l)(XF)
          })
        }), "placeSpot" === JF && null !== MF && (0, dF.jsxs)(dF.Fragment, {
          children: [kF && (0, dF.jsx)(zc, {}), (0, dF.jsx)(rc, {
            target: MF,
            placement: "top",
            children: GF(kF ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === JF && null !== DF && null !== MF && (0, dF.jsx)(rc, {
          target: kF ? DF : MF,
          placement: "top",
          children: GF(kF ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === JF && null !== zF && (0, dF.jsx)(Qc, {
          progress: zF,
          guide: IF
        }), SF && null !== RF && (0, dF.jsx)(rc, {
          target: RF,
          placement: "left",
          children: GF("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var iI = IF(41517),
      bI = IF(41520);
    class oI {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.nextCell = IF, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = FF => {
          this.hand = FF
        }
      }
      afterRender(FF) {
        const cF = this.hand;
        if (null === cF) return;
        const IF = this.nextCell.get();
        if (null === IF) return void(0, iI.e)(cF, !0);
        const KF = (0, bI.b)(cF, FF, this.api.getPositionView(this.localPlayerId), IF, 1, 40);
        null !== KF && (0, iI.d)(cF, Math.round(100 * KF.x) / 100, Math.round(100 * KF.y) / 100)
      }
    }
    var rI = IF(1714),
      GI = IF(5858),
      kI = IF(1191);
    const QI = {
        farm_hut: IF.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: IF.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: IF.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: IF.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: IF.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: IF.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: IF.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: IF.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: IF.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: IF.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: IF.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: IF.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      YI = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      zI = ["market_stand", "rusticHome_tent", "farm_hut"].map((FF => ({
        id: FF,
        blocks: EF(FF, 0).cells.length
      }))).sort(((FF, cF) => FF.blocks - cF.blocks)).map(((FF, cF) => ({
        ...FF,
        effortKey: YI[cF]
      })));

    function BI(FF) {
      let {
        onBuild: cF
      } = FF;
      const {
        t: IF
      } = (0, rF.F)();
      return (0, dF.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, dF.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, dF.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: IF("plotsGame:guidePickTitle")
          }), (0, dF.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, dF.jsx)("img", {
              src: uc,
              alt: "",
              draggable: !1
            }), IF("plotsGame:guidePickNote")]
          }), (0, dF.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: zI.map((FF => {
              let {
                id: KF,
                blocks: sF,
                effortKey: AF
              } = FF;
              return (0, dF.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, dF.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    cF(KF)
                  },
                  children: (0, dF.jsx)("img", {
                    src: QI[KF],
                    alt: "",
                    draggable: !1
                  })
                }), (0, dF.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, dF.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, dF.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: IF(LF(KF).displayName.translationKey)
                    }), (0, dF.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: IF(AF)
                    }), (0, dF.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: IF("plotsGame:journalBlocks", {
                        blocks: String(sF)
                      })
                    })]
                  }), (0, dF.jsx)(rI.m, {
                    onClick: () => {
                      cF(KF)
                    },
                    children: IF("plotsGame:placementBuild")
                  })]
                })]
              }, KF)
            }))
          })]
        })
      })
    }

    function JI(FF) {
      let {
        direction: cF,
        disabled: IF,
        onTurn: KF
      } = FF;
      const {
        t: sF
      } = (0, rF.F)();
      return (0, dF.jsx)("div", {
        className: kF()("PlotsJournalArrow", cF),
        children: (0, dF.jsx)(rI.e, {
          disabled: IF,
          ariaLabel: sF("Forward" === cF ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            KF(cF)
          },
          children: (0, dF.jsx)(BF.b, {
            name: "angle-up"
          })
        })
      })
    }
    var SI = IF(10926);
    const VI = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function tI(FF) {
      let {
        page: cF,
        building: IF,
        onBuild: KF,
        onPutAway: sF
      } = FF;
      const {
        t: AF
      } = (0, rF.F)(), {
        displayName: uF,
        tier: iF
      } = LF(cF.id), bF = EF(cF.id, 0).cells.length, oF = "locked" === cF.state, GF = IF ? rI.e : rI.m;
      return (0, dF.jsxs)("article", {
        className: kF()("PlotsJournalPage", {
          Locked: oF
        }),
        children: [(0, dF.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: AF(uF.translationKey)
        }), (0, dF.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [AF(VI[iF]), " \xb7 ", AF("plotsGame:journalBlocks", {
            blocks: String(bF)
          })]
        }), (0, dF.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [DF.map((FF => (0, dF.jsx)("img", {
            className: kF()({
              Shown: FF === cF.id
            }),
            src: QI[FF],
            alt: "",
            draggable: !1
          }, FF))), "completed" === cF.state && (0, dF.jsx)("span", {
            className: "PlotsJournalStamp",
            children: AF("plotsGame:journalBuilt")
          }), oF && (0, dF.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, dF.jsx)(BF.b, {
              name: "lock"
            })
          })]
        }), null !== cF.note && (0, dF.jsx)("p", {
          className: "PlotsJournalNote",
          children: AF(cF.note)
        }), (0, dF.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === cF.state && (0, dF.jsx)("p", {
            className: "PlotsJournalHint",
            children: AF("plotsGame:journalLocked", {
              name: AF(LF(cF.unlockedBy).displayName.translationKey)
            })
          }), cF.active && (0, dF.jsxs)(dF.Fragment, {
            children: [(0, dF.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: AF("plotsGame:journalBuilding")
            }), (0, dF.jsx)(rI.h, {
              onClick: sF,
              children: AF("plotsGame:journalPutAway")
            })]
          }), !oF && !cF.active && (0, dF.jsx)(GF, {
            onClick: () => {
              KF(cF.id)
            },
            children: AF("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function RI(FF) {
      let {
        className: cF,
        page: IF,
        hidden: KF,
        building: sF,
        journal: uF
      } = FF;
      const iF = (0, AF.useRef)(null);
      return (0, SI.b)(iF, KF), (0, dF.jsxs)("div", {
        ref: iF,
        className: kF()("PlotsJournalSide", cF),
        children: [void 0 !== IF && (0, dF.jsx)(tI, {
          page: IF,
          building: sF,
          onBuild: uF.build,
          onPutAway: uF.putAway
        }), void 0 === IF && (0, dF.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var pI = IF(2240);

    function fI(FF) {
      return Math.cos((0, pI.j)(FF))
    }

    function MI(FF) {
      return (0, pI.C)(Math.acos(Mc.d.clamp(FF, -1, 1)))
    }

    function eI(FF, cF, IF, KF, sF) {
      const AF = Math.abs(cF - FF),
        uF = (0, pI.C)(sF / (IF * Math.abs(Math.sin((0, pI.j)(FF))))),
        iF = 450 * Math.min(1, AF / KF),
        bF = uF > 0 ? 3 * AF / uF : 1 / 0;
      return Math.round(Math.max(120, Math.min(iF, bF)))
    }
    class DI {
      constructor() {
        this.samples = []
      }
      add(FF, cF) {
        for (this.samples.push({
            x: FF,
            at: cF
          }); cF - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const FF = this.samples[0],
          cF = this.samples[this.samples.length - 1];
        return cF.at > FF.at ? (cF.x - FF.x) / (cF.at - FF.at) : 0
      }
    }
    var LI = IF(4913);

    function CI(FF) {
      return MI(new DOMMatrixReadOnly(getComputedStyle(FF).transform).m11)
    }

    function xI(FF, cF) {
      FF.style.transform = `rotateY(${-cF}deg)`, FF.classList.add("Turning")
    }

    function aI(FF, cF, IF) {
      const [KF, sF] = (0, AF.useState)(IF), uF = (0, AF.useRef)(null), iF = (0, AF.useRef)(null), bF = (0, AF.useRef)({
        Forward: null,
        Back: null
      }), oF = cF ? 2 : 1, rF = cF ? 180 : 90, GF = KF - KF % oF, kF = GF > 0, QF = GF + oF < FF, YF = (0, AF.useCallback)((() => {
        const FF = iF.current;
        return null === FF ? GF : (iF.current = null, FF.animation.cancel(), (cF = bF.current[FF.direction]).style.transform = "", cF.classList.remove("Turning"), null === FF.next ? GF : (sF(FF.next), FF.next));
        var cF
      }), [GF]), zF = (0, AF.useCallback)(((FF, cF, IF, KF) => {
        const sF = bF.current[FF],
          AF = CI(sF),
          uF = cF === ("Forward" === FF) ? rF : 0;
        xI(sF, uF);
        const GF = sF.animate([{
          transform: `rotateY(${-AF}deg)`
        }, {
          transform: `rotateY(${-uF}deg)`
        }], {
          duration: (0, LI.b)() ? 0 : eI(AF, uF, sF.offsetWidth, rF, uF > AF ? -IF : IF),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        iF.current = {
          direction: FF,
          animation: GF,
          next: cF ? KF + ("Forward" === FF ? oF : -oF) : null
        }, GF.onfinish = () => {
          var FF;
          (null === (FF = iF.current) || void 0 === FF ? void 0 : FF.animation) === GF && YF()
        }
      }), [oF, rF, YF]), BF = (0, AF.useCallback)((cF => {
        if (null !== uF.current) return;
        const IF = YF();
        ("Forward" === cF ? IF + oF < FF : IF > 0) && zF(cF, !0, 0, IF)
      }), [YF, zF, oF, FF]);
      (0, AF.useEffect)((() => () => {
        var FF;
        null === (FF = iF.current) || void 0 === FF || FF.animation.cancel()
      }), []), (0, AF.useEffect)((() => {
        const FF = FF => {
          var cF;
          FF.pointerId !== (null === (cF = uF.current) || void 0 === cF ? void 0 : cF.pointerId) || uF.current.following || (uF.current = null)
        };
        return window.addEventListener("pointerup", FF), () => {
          window.removeEventListener("pointerup", FF)
        }
      }), []);
      const JF = (FF, cF, IF) => {
          const KF = function(FF, cF, IF, KF) {
            return (FF < 0 ? IF : KF) ? Mc.d.clampAbs(FF, cF) : Math.sign(FF) * cF * (1 - 1 / (.55 * Math.abs(FF) / cF + 1))
          }(FF.base + IF, oF * FF.width, QF, kF);
          return "Forward" === cF ? Math.min(KF, 0) : Math.max(KF, 0)
        },
        SF = (FF, cF) => {
          const IF = uF.current;
          if (uF.current = null, null === IF.direction) return;
          IF.speed.add(FF, cF);
          const KF = IF.speed.get(),
            sF = JF(IF, IF.direction, FF - IF.x);
          zF(IF.direction, null !== function(FF, cF, IF, KF, sF) {
            if (Math.abs(cF) >= .3 ? Math.sign(cF) !== Math.sign(FF) : Math.abs(FF) < .5 * IF) return null;
            const AF = FF < 0 ? "Forward" : "Back";
            return ("Forward" === AF ? KF : sF) ? AF : null
          }(sF, KF, oF * IF.width, QF, kF), KF, GF)
        },
        VF = {
          onPointerDown: FF => {
            var cF;
            if (!FF.isPrimary || 0 !== FF.button || null !== iF.current && null !== FF.target.closest("button")) return;
            const IF = new DI;
            IF.add(FF.clientX, FF.timeStamp);
            const KF = bF.current.Forward.offsetWidth,
              sF = iF.current;
            iF.current = null;
            let AF = 0;
            if (null !== sF) {
              const cF = bF.current[sF.direction],
                IF = CI(cF);
              sF.animation.cancel(), xI(cF, IF), AF = function(FF, cF, IF, KF) {
                return (FF < 0 ? IF : KF) ? FF : Math.sign(FF) * cF * (1 / (1 - Math.min(Math.abs(FF) / cF, .99)) - 1) / .55
              }(function(FF, cF, IF, KF) {
                return IF * (fI(cF) - fI("Forward" === FF ? 0 : KF))
              }(sF.direction, IF, KF, rF), oF * KF, QF, kF), FF.currentTarget.setPointerCapture(FF.pointerId)
            }
            uF.current = {
              pointerId: FF.pointerId,
              x: FF.clientX,
              y: FF.clientY,
              base: AF,
              width: KF,
              following: null !== sF,
              direction: null !== (cF = null === sF || void 0 === sF ? void 0 : sF.direction) && void 0 !== cF ? cF : null,
              speed: IF
            }
          },
          onPointerMove: FF => {
            const cF = uF.current;
            if (null === cF || FF.pointerId !== cF.pointerId) return;
            if (0 === FF.buttons) return void SF(FF.clientX, FF.timeStamp);
            const IF = FF.clientX - cF.x;
            !cF.following && function(FF, cF) {
              return Math.abs(FF) > 8 && Math.abs(FF) > Math.abs(cF)
            }(IF, FF.clientY - cF.y) && (cF.following = !0, cF.direction = IF < 0 ? "Forward" : "Back", FF.currentTarget.setPointerCapture(FF.pointerId)), null !== cF.direction && (cF.speed.add(FF.clientX, FF.timeStamp), xI(bF.current[cF.direction], function(FF, cF, IF, KF) {
              const sF = IF * fI("Forward" === FF ? 0 : KF) + cF;
              return Mc.d.clamp(MI(sF / IF), 0, KF)
            }(cF.direction, JF(cF, cF.direction, IF), cF.width, rF)))
          },
          onPointerUp: FF => {
            var cF;
            FF.pointerId === (null === (cF = uF.current) || void 0 === cF ? void 0 : cF.pointerId) && SF(FF.clientX, FF.timeStamp)
          },
          onPointerCancel: FF => {
            const cF = uF.current;
            FF.pointerId === (null === cF || void 0 === cF ? void 0 : cF.pointerId) && (uF.current = null, null !== cF.direction && zF(cF.direction, !1, 0, GF))
          }
        };
      return {
        first: GF,
        step: oF,
        canGoBack: kF,
        canGoForward: QF,
        turnPage: BF,
        leaves: bF,
        pagesHandlers: VF
      }
    }

    function qI(FF, cF) {
      return FF > cF && FF >= 600
    }

    function PI(FF) {
      let {
        journal: cF,
        hud: IF,
        guide: KF
      } = FF;
      const {
        t: sF
      } = (0, rF.F)(), iF = (0, bF.g)(PF, cF.getPages()), oF = (0, bF.g)(Ic, IF.getGuide()), GF = iF.find((FF => FF.active)), QF = (YF = oF, zF = void 0 === GF ? null : GF.id, "active" === YF[0] && null === zF);
      var YF, zF;
      const BF = (0, kI.s)(qI),
        {
          first: JF,
          step: SF,
          canGoBack: RF,
          canGoForward: pF,
          turnPage: fF,
          leaves: MF,
          pagesHandlers: eF
        } = aI(iF.length, BF, (() => function(FF) {
          const cF = FF.findIndex((FF => FF.active));
          return -1 !== cF ? cF : Math.max(0, FF.findIndex((FF => "open" === FF.state)))
        }(iF)));
      (0, AF.useEffect)((() => {
        cF.onOpened()
      }), [cF]), (0, VF.d)((FF => !QF && ("ArrowLeft" === FF.code || "ArrowRight" === FF.code) && !(0, tF.isTypingInInput)()), (FF => {
        FF.stopPropagation(), fF("ArrowLeft" === FF.code ? "Back" : "Forward")
      }));
      const DF = void 0 !== GF,
        LF = (FF, IF, KF) => (0, dF.jsx)(RI, {
          className: FF,
          page: IF >= 0 && IF < iF.length ? iF[IF] : void 0,
          hidden: KF,
          building: DF,
          journal: cF
        });
      return (0, dF.jsx)(GI.c, {
        close: uF.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, dF.jsxs)("section", {
          className: kF()("PlotsJournal", {
            Spread: BF
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sF("plotsGame:journalTitle"),
          children: [(0, dF.jsx)(rI.j, {
            className: "PlotsJournalClose",
            onClick: uF.p
          }), "active" === oF[0] && (0, dF.jsx)(oc, {
            className: "PlotsJournalGuideSkip",
            onSkip: KF.skip
          }), QF && (0, dF.jsx)(BI, {
            onBuild: cF.build
          }), !QF && (0, dF.jsx)(JI, {
            direction: "Back",
            disabled: !RF,
            onTurn: fF
          }), (0, dF.jsx)("div", {
            hidden: QF,
            className: "PlotsJournalBookPages",
            ...eF,
            children: (0, dF.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [BF && LF("Left", JF - 2, !0), LF("Right", JF + 2 * SF - 1, !0), (0, dF.jsxs)("div", {
                ref: FF => {
                  MF.current.Back = FF
                },
                className: "PlotsJournalLeaf Back",
                children: [LF("Recto", JF - 1, !0), BF && LF("Verso", JF, !1)]
              }), (0, dF.jsxs)("div", {
                ref: FF => {
                  MF.current.Forward = FF
                },
                className: "PlotsJournalLeaf Forward",
                children: [LF("Recto", JF + SF - 1, !1), BF && LF("Verso", JF + SF, !0)]
              })]
            })
          }), !QF && (0, dF.jsx)(JI, {
            direction: "Forward",
            disabled: !pF,
            onTurn: fF
          })]
        })
      })
    }

    function TI(FF, cF, IF, KF, sF) {
      const AF = Math.hypot(...cF.dir);
      if (!Number.isFinite(AF) || 0 === AF) return -1;
      const {
        from: uF,
        reach: iF,
        solid: bF
      } = cF, oF = [cF.dir[0] / AF, cF.dir[1] / AF, cF.dir[2] / AF], rF = null === bF ? iF : Math.min(iF, function(FF, cF, IF) {
        const KF = dI(FF, cF, IF);
        if (KF !== 1 / 0) return KF;
        return (IF[0] + .5 - FF[0]) * cF[0] + (IF[1] + .5 - FF[1]) * cF[1] + (IF[2] + .5 - FF[2]) * cF[2]
      }(uF, oF, bF) + .75);
      let GF = -1,
        kF = 1 / 0,
        QF = 1 / 0;
      for (let YF = 0; YF < FF.length; YF += 4) {
        const cF = [FF[YF], FF[YF + 1], FF[YF + 2]],
          AF = sF(YF) ? iF : rF;
        let bF = -1,
          zF = dI(uF, oF, cF);
        if (zF > AF) {
          const FF = [cF[0] + .5 - uF[0], cF[1] + .5 - uF[1], cF[2] + .5 - uF[2]];
          if (zF = FF[0] * oF[0] + FF[1] * oF[1] + FF[2] * oF[2], zF <= 0 || zF > AF) continue;
          if (bF = Math.hypot(FF[0] - zF * oF[0], FF[1] - zF * oF[1], FF[2] - zF * oF[2]), bF > .7 || !KF(YF)) continue
        }(bF < kF || bF === kF && zF < QF) && IF(YF) && (GF = YF, kF = bF, QF = zF)
      }
      return GF
    }

    function dI(FF, cF, IF) {
      let KF = 0,
        sF = 1 / 0;
      for (let AF = 0; AF < 3; AF++) {
        const uF = IF[AF] - FF[AF];
        if (0 === cF[AF]) {
          if (uF > 0 || uF + 1 < 0) return 1 / 0;
          continue
        }
        const iF = uF / cF[AF],
          bF = (uF + 1) / cF[AF];
        KF = Math.max(KF, Math.min(iF, bF)), sF = Math.min(sF, Math.max(iF, bF))
      }
      return KF <= sF ? KF : 1 / 0
    }
    var XI = IF(39896),
      yI = IF(41029),
      lI = IF(41536);
    const HI = [1, 1, 1];
    class OI {
      constructor(FF) {
        this.api = FF, this.meshes = null, this.shown = null
      }
      show(FF) {
        if (!(0, XI.e)(FF, this.shown))
          if (this.shown = null === FF ? null : [FF[0], FF[1], FF[2]], null !== this.meshes)
            for (const cF of this.meshes) this.api.setGameMesh(cF, null === FF ? {
              visible: !1
            } : {
              anchor: FF,
              visible: !0
            });
          else if (null !== FF) {
          const cF = [yI.f, yI.f, yI.f, 0, 0, 0];
          this.meshes = [this.build([cF], yI.h, FF), this.build((0, yI.b)(), yI.l, FF)]
        }
      }
      dispose() {
        for (const cF of null !== (FF = this.meshes) && void 0 !== FF ? FF : []) {
          var FF;
          this.api.disposeGameMesh(cF)
        }
        this.meshes = null, this.shown = null
      }
      build(FF, cF, IF) {
        return (0, lI.m)(this.api, FF, {
          rgb: HI,
          alpha: cF,
          onTop: !0
        }, IF)
      }
    }

    function UI(FF, cF) {
      const IF = Hc.g.fJ / 2;
      return FF[0] < cF[0] + IF && FF[0] + 1 > cF[0] - IF && FF[1] < cF[1] + Hc.g.MJ && FF[1] + 1 > cF[1] && FF[2] < cF[2] + IF && FF[2] + 1 > cF[2] - IF
    }

    function hI(FF, cF) {
      return FF.getClientOption(cF, "blockReach") + 1
    }
    class mI {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.foreseen = IF, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(FF) {
        this.cells = FF
      }
      playerMoved() {
        return nI(this.api.getPositionView(this.localPlayerId)).some(((FF, cF) => FF !== this.playerCells[cF]))
      }
      qQ(FF) {
        const cF = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...nI(cF)), this.next = this.pickFrom(null === FF ? [cF[0], cF[1] + 1, cF[2]] : (0, XI.c)(FF), (() => !1)), this.next
      }
      pickFrom(FF, cF) {
        const IF = this.api.getPositionView(this.localPlayerId),
          KF = [IF[0], IF[1] + Hc.g.MJ * Hc.g.playerEyeToHeightRatio, IF[2]],
          sF = hI(this.api, this.localPlayerId),
          {
            cells: AF
          } = this,
          uF = FF => [AF[FF], AF[FF + 1], AF[FF + 2]],
          iF = function(FF, cF, IF, KF, sF, AF) {
            let uF = -1,
              iF = -1,
              bF = 1 / 0;
            for (let oF = 0; oF < FF.length; oF += cF) {
              const cF = (AF(oF) ? 2 : 0) + (KF(oF) ? 1 : 0);
              if (cF < iF || sF(oF)) continue;
              const rF = (FF[oF] + .5 - IF[0]) ** 2 + (FF[oF + 1] + .5 - IF[1]) ** 2 + (FF[oF + 2] + .5 - IF[2]) ** 2;
              (cF > iF || rF < bF) && (uF = oF, iF = cF, bF = rF)
            }
            return uF
          }(AF, 4, FF, (FF => 1 === AF[FF + 3]), (FF => {
            const KF = uF(FF);
            return UI(KF, IF) || this.foreseen.has(KF.join()) || cF(KF)
          }), (FF => function(FF, cF, IF) {
            return (cF[0] + .5 - FF[0]) ** 2 + (cF[1] + .5 - FF[1]) ** 2 + (cF[2] + .5 - FF[2]) ** 2 <= IF ** 2
          }(KF, uF(FF), sF)));
        return -1 === iF ? null : uF(iF)
      }
    }

    function nI(FF) {
      let [cF, IF, KF] = FF;
      const sF = Hc.g.fJ / 2;
      return [Math.floor(cF), Math.floor(IF), Math.floor(KF), Math.floor(cF - sF), Math.floor(cF + sF), Math.floor(IF + Hc.g.MJ), Math.floor(KF - sF), Math.floor(KF + sF)]
    }
    class ZI {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.pickNext = IF, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(FF) {
        const [cF, , IF] = FF.cameraDirection, KF = Math.hypot(cF, IF);
        KF > .001 && (this.heading = [cF / KF, IF / KF])
      }
      tapped(FF, cF, IF) {
        const KF = hI(this.api, this.localPlayerId),
          {
            origin: sF,
            direction: AF
          } = this.api.getActionRay(),
          uF = [...sF],
          iF = [
            [uF, [uF[0] + AF[0] * KF, uF[1] + AF[1] * KF, uF[2] + AF[2] * KF]]
          ];
        null !== FF && iF.push([uF, (0, XI.c)(FF)]), this.tap = {
          lines: iF,
          next: cF,
          ms: IF
        }
      }
      filled(FF, cF) {
        this.tap = null, this.turnFrom(FF, cF), this.retry(cF)
      }
      arrived(FF, cF) {
        const {
          tap: IF
        } = this;
        if (null === IF || cF - IF.ms > 1500) return null;
        const KF = (0, XI.c)(FF);
        return (0, XI.e)(IF.next, FF) || IF.lines.some((FF => {
          let [cF, IF] = FF;
          return function(FF, cF, IF) {
            const KF = [IF[0] - cF[0], IF[1] - cF[1], IF[2] - cF[2]],
              sF = [FF[0] - cF[0], FF[1] - cF[1], FF[2] - cF[2]],
              AF = KF[0] ** 2 + KF[1] ** 2 + KF[2] ** 2,
              uF = 0 === AF ? 0 : Math.min(1, Math.max(0, (sF[0] * KF[0] + sF[1] * KF[1] + sF[2] * KF[2]) / AF));
            return Math.hypot(sF[0] - KF[0] * uF, sF[1] - KF[1] * uF, sF[2] - KF[2] * uF)
          }(KF, cF, IF) <= .9
        })) ? (this.tap = null, this.turnFrom(FF, cF), IF.ms) : null
      }
      turnFrom(FF, cF) {
        this.pending = {
          from: FF,
          ms: cF,
          turnMs: Math.max(50, Math.min(250, cF - this.lastFillMs))
        }, this.lastFillMs = cF
      }
      retry(FF) {
        const {
          pending: cF
        } = this;
        if (null === cF) return;
        if (FF - cF.ms > 1500) return void(this.pending = null);
        const IF = this.pickNext((0, XI.c)(cF.from), (FF => (0, XI.e)(FF, cF.from)));
        if (null === IF) return;
        this.pending = null;
        const {
          turning: KF
        } = this;
        if (null !== KF && FF < KF.endMs && (0, XI.e)(KF.to, IF)) return;
        const sF = this.api.getActionRay().origin,
          AF = [IF[0] + .5 - sF[0], IF[1] + .5 - sF[1], IF[2] + .5 - sF[2]],
          uF = Math.hypot(AF[0], AF[2]);
        if (uF < .3) {
          const FF = Math.max(uF, .001);
          AF[0] = this.heading[0] * FF, AF[2] = this.heading[1] * FF
        }
        this.api.turnCamera(AF, cF.turnMs), this.turning = {
          to: IF,
          endMs: FF + cF.turnMs
        }
      }
    }
    class jI {
      constructor(FF, cF, IF, KF) {
        this.api = FF, this.localPlayerId = cF, this.juice = IF, this.tracker = KF, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Oc(FF), this.meshes = new Uc.s(FF), this.outline = new OI(FF), this.nextCell = new mI(FF, cF, this.foreseen), this.turn = new ZI(FF, cF, ((FF, cF) => this.nextCell.pickFrom(FF, cF)))
      }
      OG(FF) {
        const cF = "active" === FF[0] ? `${FF[1]}|${FF[3]}|${FF[4]}|${FF[5]}|${FF[6]}` : "";
        if ("active" !== FF[0]) "built" === FF[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , IF, KF, sF, AF] = FF;
          cF !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = IF) : IF === this.layerY ? this.burstUnlisted(KF) : IF > this.layerY && this.finishLayer(IF), this.layerY = IF, this.layerCells.has(IF) || this.layerCells.set(IF, KF.filter(NI)), this.ghostCells = KF, this.palette = sF, this.occupiedCells = AF
        }
        cF !== this.blueprint && (this.tracker.show("active" === FF[0] && FF[2] ? {
          id: FF[1],
          y: FF[4]
        } : null), this.blueprint = cF, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((FF => this.api.blockNameToBlockId(FF))), this.chunkWatch.watch([...this.ghostCells.filter(NI), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(FF) {
        this.burstUnlisted([]), FF > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = FF)
      }
      mG() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const FF = performance.now();
        let cF = !1;
        for (const [KF, sF] of this.foreseen) {
          var IF;
          if (FF - sF > 1e3) this.foreseen.delete(KF), cF = !0, (null === (IF = this.lastFilled) || void 0 === IF ? void 0 : IF.join()) === KF && (this.lastFilled = this.lastSeenFilled)
        }(cF || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(FF) {
        const cF = new Set;
        for (let sF = 0; sF < FF.length; sF += 4) cF.add(`${FF[sF]},${FF[sF+1]},${FF[sF+2]}`);
        const IF = [],
          {
            ghostCells: KF
          } = this;
        for (let sF = 0; sF < KF.length; sF += 4) {
          const FF = `${KF[sF]},${KF[sF+1]},${KF[sF+2]}`;
          !cF.has(FF) && this.open.delete(FF) && IF.push(this.filledCell(sF))
        }
        this.burst(IF)
      }
      refresh() {
        const {
          ghostCells: FF,
          palette: cF,
          occupiedCells: IF
        } = this, KF = new Uc.o, sF = new Set, AF = [], uF = [];
        let iF = 0;
        for (let bF = 0; bF < FF.length; bF += 4) {
          const [IF, oF, rF, GF] = [FF[bF], FF[bF + 1], FF[bF + 2], FF[bF + 3]], kF = this.api.getBlockId(IF, oF, rF), QF = `${IF},${oF},${rF}`, YF = Tc(this.blockIds[GF], kF);
          !YF && dc(kF) ? KF.add(IF, oF, rF, yc(cF[GF]), Uc.l, (0, lc.f)(cF[GF])) : YF ? this.open.has(QF) && AF.push(this.filledCell(bF)) : KF.add(IF, oF, rF, Uc.i, Uc.e), YF || iF++, !YF && this.api.isBlockInLoadedChunk(IF, oF, rF) && (sF.add(QF), uF.push(IF, oF, rF, dc(kF) ? 0 : 1))
        }
        this.open = sF, this.nextCell.setCells(uF), this.tracker.update(this.layerY, this.topLayerY, iF);
        for (let bF = 0; bF < IF.length; bF += 3) {
          const [FF, cF, sF] = [IF[bF], IF[bF + 1], IF[bF + 2]];
          dc(this.api.getBlockId(FF, cF, sF)) || KF.add(FF, cF, sF, Uc.i, Uc.e)
        }
        this.meshes.show(KF.toArray()), this.burst(AF), this.showNext(), this.turn.retry(performance.now())
      }
      burst(FF) {
        const cF = performance.now(),
          IF = [];
        for (const [sF, AF, uF] of FF) {
          const FF = [sF, AF, uF];
          this.lastSeenFilled = FF, this.foreseen.delete(FF.join()) || IF.push(FF)
        }
        const KF = this.isHolding(cF);
        for (const sF of IF) {
          if (this.lastFilled = sF, KF && this.pressFilled) {
            this.turn.filled(sF, cF);
            continue
          }
          const FF = this.turn.arrived(sF, cF);
          if (null !== FF) {
            this.pressFilled = KF;
            for (const [cF, IF] of this.foreseen) IF <= FF && this.foreseen.delete(cF)
          }
        }
        this.juice.filled(FF)
      }
      showNext() {
        var FF;
        this.outline.show(null !== (FF = this.aimed) && void 0 !== FF ? FF : this.nextCell.qQ(this.lastFilled))
      }
      afterRender(FF) {
        var cF;
        this.turn.look(FF);
        const IF = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === IF ? null : IF.position), this.outline.show(null !== (cF = this.aimed) && void 0 !== cF ? cF : this.nextCell.get())
      }
      isHolding(FF) {
        return null !== this.altMs && FF - this.altMs <= 500
      }
      attemptAltAction(FF) {
        const cF = performance.now();
        if (this.isHolding(cF) || (this.pressFilled = !1), this.altMs = cF, this.pressFilled) return "preventPlacement";
        const IF = this.findAimed(FF);
        if (null !== IF) return this.foreseen.set(IF.join(), cF), this.lastFilled = IF, this.aimed = null, this.showNext(), this.turn.filled(IF, cF), this.pressFilled = !0, "preventPlacement";
        {
          const IF = this.nextCell.get();
          null !== IF && this.turn.tapped(FF, IF, cF)
        }
      }
      holdPressOnEntity() {
        const FF = performance.now();
        this.pressFilled && this.isHolding(FF) && (this.altMs = FF)
      }
      findAimed(FF) {
        return function(FF, cF, IF, KF, sF, AF, uF) {
          const iF = FF.nsF(cF),
            bF = null === iF || null === FF.blockNameToBlockId(iF.name, !0) ? null : iF.name,
            oF = FF.getPositionView(cF),
            {
              origin: rF,
              direction: GF
            } = FF.getActionRay(),
            kF = TI(KF, {
              from: rF,
              dir: GF,
              reach: hI(FF, cF),
              solid: IF
            }, (cF => {
              const IF = [KF[cF], KF[cF + 1], KF[cF + 2]];
              return !Tc(sF[KF[cF + 3]], FF.getBlockId(...IF)) && !uF.has(IF.join()) && FF.isBlockInLoadedChunk(...IF) && !UI(IF, oF)
            }), (FF => null === bF || bF === Xc(sF[KF[FF + 3]])), (FF => null !== AF && KF[FF] === AF[0] && KF[FF + 1] === AF[1] && KF[FF + 2] === AF[2]));
          return -1 === kF ? null : [KF[kF], KF[kF + 1], KF[kF + 2]]
        }(this.api, this.localPlayerId, FF, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(FF) {
        const {
          ghostCells: cF
        } = this, [IF, KF, sF] = yc(this.palette[cF[FF + 3]]);
        return [cF[FF], cF[FF + 1], cF[FF + 2], IF, KF, sF]
      }
    }

    function NI(FF, cF) {
      return cF % 4 !== 3
    }
    class wI {
      constructor(FF) {
        this.api = FF, this.sent = !1
      }
      mG() {
        this.sent || iF.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var EI = IF(3339),
      gI = IF(42176);

    function WI(FF, cF, IF) {
      const KF = [255 * FF, 255 * cF, 255 * IF],
        [sF, AF, uF] = KF.map((FF => FF + .4 * (255 - FF)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / gI.d,
        maxLifeTime: .55 / gI.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * gI.d * gI.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...KF, 1],
          maxColor: [sF, AF, uF, 1]
        }, {
          timeFraction: 1,
          minColor: [...KF, 0],
          maxColor: [sF, AF, uF, 0]
        }],
        blendMode: EI.g.Standard
      }
    }
    const vI = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / gI.d,
      maxLifeTime: .9 / gI.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * gI.d * gI.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: EI.g.OneOne
    };
    class FK {
      constructor(FF, cF) {
        this.api = FF, this.localPlayerId = cF, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(FF) {
        if (this.api.particlesEnabled())
          for (const [cF, IF, KF, sF, AF, uF] of FF.slice(0, 3)) {
            const FF = `${sF},${AF},${uF}`;
            let iF = this.chips.get(FF);
            void 0 === iF && (iF = this.api.createParticles(WI(sF, AF, uF), {
              pos: [cF + .5, IF + .5, KF + .5]
            }), this.chips.set(FF, iF));
            for (let cF = 0; cF < 8; cF++) this.setPoint(cF, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            iF.emitPoints([cF + .5, IF + .5, KF + .5], this.points, 8)
          }
      }
      layerDone(FF) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const cF = FF.length / 3;
        if (0 === cF || !this.api.particlesEnabled()) return;
        const IF = Math.min(cF, 48),
          [KF, sF, AF] = [FF[0] + .5, FF[1] + 1, FF[2] + .5];
        let uF = 0;
        for (let iF = 0; iF < IF; iF++) {
          const bF = 3 * Math.floor(iF * cF / IF);
          for (let cF = 0; cF < 2; cF++) this.setPoint(uF++, FF[bF] + Math.random() - KF, FF[bF + 1] + 1 - sF, FF[bF + 2] + Math.random() - AF, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(vI, {
          pos: [KF, sF, AF]
        }), this.sparkles.emitPoints([KF, sF, AF], this.points, uF)
      }
      dispose() {
        var FF;
        for (const cF of this.chips.values()) cF.stop();
        this.chips.clear(), null === (FF = this.sparkles) || void 0 === FF || FF.stop(), this.sparkles = null
      }
      setPoint(FF, cF, IF, KF, sF) {
        const AF = 4 * FF;
        this.points[AF] = cF, this.points[AF + 1] = IF, this.points[AF + 2] = KF, this.points[AF + 3] = sF
      }
    }
    const cK = "SpecialAction1",
      IK = "KeyY",
      KK = "KeyX";

    function sK(FF) {
      let {
        placement: cF
      } = FF;
      const IF = (0, bF.g)(jc, cF.getView()),
        {
          t: KF
        } = (0, rF.F)(),
        {
          isTouchScreen: sF
        } = (0, iF.n)(["isTouchScreen"]),
        uF = (0, AF.useContext)(pF),
        GF = null !== IF,
        YF = GF && !IF.blocked && !IF.waiting;
      if ((0, VF.d)((FF => GF && !FF.repeat && !(0, tF.isTypingInInput)() && !(0, QF.n)() && !sF), (FF => {
          const IF = function(FF, cF, IF) {
            if (FF === KK) return cF.stop;
            if (FF === IK) return IF ? cF.build : uK;
            return oF.u[cK].includes(FF) ? cF.rotate : null
          }(FF.code, cF, YF);
          null !== IF && (FF.stopPropagation(), IF())
        })), !GF) return null;
      let BF = sF ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return IF.blocked ? BF = "plotsGame:placementOffPlot" : IF.toClear > 0 ? BF = "plotsGame:placementClear" : "placeSpot" !== uF.hint && "placeBuild" !== uF.hint || (BF = null), (0, dF.jsx)(zF.i, {
        placement: "bottom",
        children: (0, dF.jsxs)("div", {
          ref: uF.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, dF.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: KF(LF(IF.id).displayName.translationKey)
          }), null !== BF && (0, dF.jsx)("div", {
            className: kF()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: IF.refusals > 0
            }),
            children: KF(BF)
          }, IF.refusals), (0, dF.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, dF.jsxs)(rI.e, {
              onClick: cF.rotate,
              children: [(0, dF.jsx)(AK, {
                noaAction: cK
              }), KF("plotsGame:placementRotate")]
            }), (0, dF.jsxs)(rI.J, {
              onClick: cF.stop,
              children: [(0, dF.jsx)(AK, {
                keyCode: KK
              }), KF("general:cancel")]
            }), (0, dF.jsx)("span", {
              ref: uF.buildRef,
              className: kF()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === uF.hint && YF && sF
              }),
              children: (0, dF.jsxs)(rI.m, {
                disabled: !YF,
                onClick: cF.build,
                children: [(0, dF.jsx)(AK, {
                  keyCode: IK
                }), KF("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function AK(FF) {
      return (0, dF.jsx)(SF.d, {
        className: "PlotsPlacementKey",
        ...FF
      })
    }

    function uK() {}
    var iK = IF(3675),
      bK = IF(36654),
      oK = IF(2361),
      rK = IF(1460);
    const GK = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function kK(FF) {
      let {
        hud: cF
      } = FF;
      const IF = (0, bF.g)(cc, cF.getPlot()),
        [KF, sF] = (0, AF.useState)(null),
        uF = (0, bK.n)(KF);
      if ("none" === IF[0]) return null;
      const [, iF, oF, rF, GF, QF] = IF;
      return (0, dF.jsx)("div", {
        className: kF()("PlotsPlotBannerContainer", {
          Below: uF
        }),
        children: (0, dF.jsx)(QK, {
          plotX: iF,
          plotZ: oF,
          ownerName: rF,
          ownerId: GF,
          relation: QF,
          plaqueRef: sF
        }, `${iF},${oF}`)
      })
    }

    function QK(FF) {
      var cF, IF;
      let {
        plotX: KF,
        plotZ: sF,
        ownerName: AF,
        ownerId: uF,
        relation: iF,
        plaqueRef: bF
      } = FF;
      const {
        t: oF
      } = (0, rF.F)(), GF = (0, oK.h)("hiddenPlayerNames"), QF = (0, oK.h)("players"), YF = null === uF ? null : null !== (cF = null === (IF = QF.byId[uF]) || void 0 === IF ? void 0 : IF.cosmetics) && void 0 !== cF ? cF : null, zF = oF("plotsGame:plotBannerCoords", {
        x: KF,
        z: sF
      }), JF = "own" === iF || null !== AF;
      return (0, dF.jsxs)("div", {
        ref: bF,
        className: kF()("PlotsPlotBanner", {
          Own: "own" === iF,
          Shared: "shared" === iF
        }),
        role: "status",
        children: [(0, dF.jsxs)("span", {
          className: kF()("PlotsPlotBannerSeal", {
            Face: null !== YF
          }),
          children: [null !== YF && (0, dF.jsx)(iK.b, {
            cosmetics: YF
          }), null === YF && (0, dF.jsx)(BF.b, {
            name: GK[iF]
          })]
        }), (0, dF.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, dF.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === iF && oF("plotsGame:plotBannerYours"), "own" !== iF && null !== AF && oF("plotsGame:plotBannerOwner", {
              name: (0, rK.g)(AF, GF)
            }), !JF && zF]
          }), JF && (0, dF.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [zF, "shared" === iF && (0, dF.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: oF("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const YK = function(FF, cF, IF, KF) {
      let {
        localPlayerId: sF
      } = KF;
      const iF = new sc;
      let bF = null,
        oF = null,
        rF = null,
        GF = null,
        kF = null,
        QF = null;
      const YF = [];
      return {
        onCreate: FF => {
          bF = new FK(FF, sF);
          const cF = new Fc;
          oF = new jI(FF, sF, bF, cF), rF = new wc(FF, sF), GF = new TF(FF, rF), kF = new oI(FF, sF, oF.nextCell), QF = new wI(FF), YF.push((0, uF.Y)((0, AF.createElement)(uI, {
            hud: iF,
            guide: kF,
            tracker: cF,
            placement: rF
          }, (0, AF.createElement)(kK, {
            hud: iF
          }), (0, AF.createElement)(yF, {
            journal: GF
          }), (0, AF.createElement)(cI, {
            placement: rF
          }), (0, AF.createElement)(sK, {
            placement: rF
          })), {
            content: (0, AF.createElement)(PI, {
              journal: GF,
              hud: iF,
              guide: kF
            })
          }))
        },
        mG: () => {
          QF.mG(), oF.mG(), rF.mG(), GF.mG()
        },
        onPlayerAttemptAltAction: (FF, cF, IF, KF, sF, AF) => {
          if (null !== AF) return void oF.holdPressOnEntity();
          const uF = void 0 === cF ? null : [cF, IF, KF];
          return oF.attemptAltAction(uF)
        },
        onPlayerClickUp: () => {
          oF.endPress()
        },
        onAfterRender: (FF, cF) => {
          rF.afterRender(cF), oF.afterRender(cF), kF.afterRender(cF)
        },
        onClose: () => {
          for (const FF of YF) FF();
          bF.dispose(), oF.dispose(), rF.dispose(), bF = null, oF = null, rF = null, GF = null, kF = null, QF = null
        },
        onReceivedMessageFromServer: (FF, cF) => {
          if ("plotsPlot" === FF) iF.receivePlot(cF);
          else if ("plotsBlueprint" === FF) {
            const FF = cF;
            oF.OG(FF), rF.OG(FF)
          } else "plotsJournal" === FF ? GF.OG(cF) : "plotsJournalOpen" === FF ? GF.openFromServer(cF) : "plotsPreviewEnd" === FF ? rF.endFromServer() : "plotsGuide" === FF ? iF.receiveGuide(cF) : "plotsGuideDone" === FF && iF.receiveGuideDone()
        }
      }
    }
  },
  41520: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF
    });
    var KF = IF(41517);
    const sF = 5,
      AF = [0, 0, 0],
      uF = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function iF(FF, cF, IF, iF, bF, oF) {
      let [rF, GF, kF] = iF;
      const QF = (rF + .5 - IF[0]) ** 2 + (GF - IF[1]) ** 2 + (kF + .5 - IF[2]) ** 2;
      let YF = null;
      QF <= oF ** 2 && (AF[0] = rF + .5, AF[1] = GF + bF, AF[2] = kF + .5, YF = cF.projectWorldPosToViewport(AF));
      const zF = null !== YF && YF.x > -sF && YF.x < 100 + sF && YF.y > -sF && YF.y < 100 + sF;
      return (0, KF.e)(FF, !zF), zF ? (uF.x = YF.x, uF.y = YF.y, uF.distSq = QF, uF) : null
    }
  },
  42176: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => AF
    });
    const KF = 1 / .6,
      sF = {
        kind: "smokePuff"
      };
    class AF {
      constructor(FF, cF, IF) {
        this.style = FF, this.capacity = cF, this.half = IF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, cF, IF) {
        let AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return IF !== this.lastFrame && (this.lastFrame = IF, this.particles || (this.particles = FF.createParticles(function(FF, cF) {
          const [
            [IF, AF, uF],
            [iF, bF, oF]
          ] = FF.colours;
          return {
            texture: FF.soft ? sF : "square_particle",
            capacity: cF,
            minLifeTime: FF.life[0] / KF,
            maxLifeTime: FF.life[1] / KF,
            minEmitPower: FF.power[0] * KF,
            maxEmitPower: FF.power[1] * KF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * KF * KF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [IF, AF, uF, FF.alpha],
              maxColor: [iF, bF, oF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [IF, AF, uF, 0],
              maxColor: [iF, bF, oF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.capacity), {
          pos: cF,
          half: this.half
        })), this.particles.moveTo(cF, this.half), this.particles.emit(AF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  42677: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => iF,
      f: () => bF
    });
    const KF = new Map,
      sF = [];

    function AF() {
      for (const FF of sF) FF()
    }

    function uF(FF) {
      var cF;
      return KF.set(FF, (null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : 0) + 1), AF(), () => {
        const cF = KF.get(FF) - 1;
        0 === cF ? KF.delete(FF) : KF.set(FF, cF), AF()
      }
    }

    function iF() {
      return [...KF.keys()]
    }

    function bF(FF) {
      sF.push(FF)
    }
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  39894: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => XF,
      F: () => yF,
      I: () => TF,
      L: () => lF,
      c: () => bF,
      d: () => CF,
      h: () => iF,
      k: () => PF,
      m: () => DF,
      p: () => pF,
      t: () => qF,
      u: () => aF,
      x: () => eF,
      y: () => dF
    });
    var KF = IF(49);
    const sF = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      AF = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      uF = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      iF = AF.filter((FF => "docsButton" !== FF)),
      bF = uF.filter((FF => "aiHelperButton" !== FF)),
      oF = "codeEditorTutorials",
      rF = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      GF = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let kF = null,
      QF = null;
    const YF = new Set,
      zF = new Set;
    let BF = null;
    const JF = new Set,
      SF = new Set;

    function VF() {
      SF.forEach((FF => {
        FF()
      }))
    }

    function tF() {
      if (!kF) {
        const FF = KF.g.getItem(oF);
        kF = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof FF && null !== FF ? FF : {}
        }
      }
      return kF
    }

    function RF(FF) {
      const cF = tF();
      cF[FF] || (kF = {
        ...cF,
        [FF]: !0
      }, KF.g.setItem(oF, kF))
    }

    function pF(FF) {
      return "docsOverview" === FF ? AF : "aiHelperOverview" === FF ? uF : QF ? sF[QF] : []
    }

    function fF(FF) {
      return ("worldCodeButton" !== FF || !tF().worldCodeIntroShown) && !JF.has(FF)
    }

    function MF(FF) {
      var cF;
      return (null === (cF = BF) || void 0 === cF ? void 0 : cF.name) === FF ? BF.stepsDone : YF
    }

    function eF(FF, cF) {
      if (! function(FF) {
          return BF ? BF.name === FF : "welcome" === FF
        }(FF) || !fF(cF) || MF(FF).has(cF)) return !1;
      if (BF) return !0;
      const IF = rF[cF];
      return IF ? !tF()[IF] || zF.has(cF) : !tF()[GF[FF]]
    }

    function DF(FF) {
      var cF;
      return null !== (cF = pF(FF).find((cF => eF(FF, cF)))) && void 0 !== cF ? cF : null
    }

    function LF(FF) {
      var cF;
      RF(GF[FF]), (null === (cF = BF) || void 0 === cF ? void 0 : cF.name) === FF && (BF = null)
    }

    function CF(FF) {
      const cF = (BF ? [BF.name] : ["welcome", "docsOverview"]).find((cF => DF(cF) === FF));
      if (!cF) return;
      MF(cF).add(FF);
      const IF = rF[FF];
      IF && (RF(IF), BF || zF.add(FF)), null === DF(cF) && LF(cF), VF()
    }

    function xF(FF, cF) {
      const IF = pF(FF),
        KF = MF(FF);
      for (let sF = IF.indexOf(cF) - 1; sF >= 0; sF--)
        if (KF.has(IF[sF]) && fF(IF[sF])) return IF[sF];
      return null
    }

    function aF(FF, cF) {
      return null !== xF(FF, cF)
    }

    function qF(FF, cF) {
      const IF = xF(FF, cF);
      IF && (MF(FF).delete(IF), VF())
    }

    function PF(FF) {
      LF(FF), "welcome" === FF && pF("welcome").forEach((FF => {
        const cF = rF[FF];
        cF && RF(cF)
      })), VF()
    }

    function TF(FF) {
      BF = {
        name: FF,
        stepsDone: new Set
      }, VF()
    }

    function dF() {
      (BF || 0 !== YF.size || 0 !== zF.size) && (BF = null, YF.clear(), zF.clear(), VF())
    }

    function XF(FF, cF) {
      const IF = cF ? FF : QF === FF ? null : QF;
      IF !== QF && (QF = IF, VF())
    }

    function yF(FF, cF) {
      JF.has(FF) === cF && (cF ? JF.delete(FF) : JF.add(FF), VF())
    }

    function lF(FF) {
      return SF.add(FF), () => {
        SF.delete(FF)
      }
    }
  },
  41517: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => AF
    });
    const KF = new WeakMap;

    function sF(FF) {
      let cF = KF.get(FF);
      return cF || (cF = {
        hidden: FF.hidden,
        x: NaN,
        y: NaN
      }, KF.set(FF, cF)), cF
    }

    function AF(FF, cF) {
      const IF = sF(FF);
      IF.hidden !== cF && (IF.hidden = cF, FF.hidden = cF)
    }

    function uF(FF, cF, IF) {
      const KF = sF(FF);
      KF.x === cF && KF.y === IF || (KF.x = cF, KF.y = IF, FF.style.translate = `${cF}vw ${IF}vh`)
    }
  },
  41425: (FF, cF, IF) => {
    IF.d(cF, {
      B: () => tF,
      C: () => kF,
      G: () => zF,
      I: () => JF,
      K: () => sF,
      b: () => rF,
      d: () => bF,
      f: () => VF,
      i: () => oF,
      j: () => iF,
      n: () => uF,
      p: () => AF,
      r: () => QF,
      u: () => pF,
      v: () => fF,
      y: () => RF
    });
    var KF = IF(11373);

    function sF(FF) {
      return Math.floor(FF).toLocaleString("en-US")
    }
    const AF = 2e3,
      uF = .005,
      iF = .001,
      bF = 2,
      oF = "Fluid Tank",
      rF = "Coolant Mixer",
      GF = 144;

    function kF(FF) {
      const cF = FF.split("|")[0];
      return (0, KF.h)(cF) ? cF === KF.c ? "cryo" : "water" : null
    }
    const QF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      YF = 63;

    function zF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const IF = cF ? function(FF, cF, IF) {
        const KF = QF.findIndex((KF => {
          let [sF, AF, uF] = KF;
          return sF === FF && AF === cF && uF === IF
        }));
        return KF < 0 ? 0 : 1 << KF
      }(cF[0], cF[1], cF[2]) : 0;
      return "maker" === FF ? {
        kind: FF,
        faces: IF
      } : "user" === FF ? {
        kind: FF,
        faces: YF & ~IF
      } : {
        kind: FF,
        faces: YF
      }
    }

    function BF(FF) {
      return "pipe" === FF || "tank" === FF || "maker" === FF
    }

    function JF(FF, cF, IF) {
      return 0 !== (FF.faces & 1 << IF) && 0 !== (cF.faces & 1 << (1 ^ IF)) && (BF(FF.kind) || BF(cF.kind))
    }
    const SF = (FF, cF, IF, KF) => ({
        input: FF,
        inputAmount: KF,
        output: cF,
        outputAmount: IF
      }),
      VF = {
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
          recipes: [SF("Uranium Grit", "Uranium Pellet", 1, 12), SF("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [SF("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: GF,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function tF(FF, cF) {
      return 1e3 * (null !== cF && void 0 !== cF ? cF : 0) / FF.opMs
    }

    function RF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const IF = tF(VF["Coolant Mixer"], GF) * cF;
      return FF <= 0 ? 0 : Math.ceil(FF / IF - 1e-9)
    }
    const pF = "baf2Water",
      fF = "baf2WaterRequest"
  },
  42666: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => uF,
      f: () => GF
    });
    var KF = IF(11284),
      sF = IF(11315),
      AF = IF(11338);
    const uF = [0, 0, 0, 1, 1, 1],
      iF = (0, sF.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      bF = (0, sF.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      oF = (0, sF.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      rF = [0, 1, 2, 3].map((FF => (0, sF.e)((0, sF.q)([
        [3, 2, 0, 5, 7, 3]
      ], FF))));

    function GF(FF) {
      const {
        aB: cF,
        model: IF,
        blockModel: sF,
        meta: GF
      } = KF.g[FF];
      return void 0 !== cF ? cF : "CentreCross" === IF ? iF : null !== sF && void 0 !== sF && sF.startsWith("torch") ? GF.halfblockPlacement === AF.c.side ? rF[GF.rot - 1] : GF.halfblockPlacement === AF.c.top ? oF : bF : uF
    }
  },
  41407: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => TF,
      f: () => dF
    });
    var KF = IF(11284),
      sF = IF(11322);
    const AF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var uF = IF(11345),
      iF = IF(41219),
      bF = IF(11338);
    const oF = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function rF(FF) {
      let [cF, IF] = FF;
      return [-IF, cF]
    }

    function GF(FF, cF) {
      return FF[0] === cF[0] && FF[1] === cF[1]
    }

    function kF(FF, cF) {
      return FF[0] * cF[0] + FF[1] * cF[1] === 0
    }
    const QF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var YF = IF(11370);

    function zF(FF, cF, IF, KF, sF) {
      return cF < YF.p || cF >= YF.p + YF.s || Math.floor(FF / YF.z) === Math.floor(KF / YF.z) && Math.floor(IF / YF.z) === Math.floor(sF / YF.z)
    }
    const BF = "Splitter",
      JF = "Sorting Gate",
      SF = new Set(YF.T),
      VF = new Set([...YF.T, "Belt Loader", "Fast Loader", JF]),
      tF = new Set(YF.v),
      RF = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function pF(FF) {
      var cF, IF;
      return null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : ""
    }

    function fF(FF) {
      return pF(FF) === YF.h && (0, YF.$)(KF.g[FF].name)
    }
    var MF = IF(11329),
      eF = IF(11359);
    const DF = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function LF(FF) {
      var cF, IF;
      const sF = null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta;
      return (null === sF || void 0 === sF ? void 0 : sF.rootName) !== eF.n ? null : {
        rot: null !== (IF = sF.rot) && void 0 !== IF ? IF : 1,
        half: (0, eF.g)(sF.rootName, sF.metaStr)
      }
    }

    function CF(FF, cF, IF, KF) {
      return LF(FF(cF, IF, KF))
    }

    function xF(FF, cF) {
      return null !== cF ? (0, eF.c)(eF.n, FF, cF) : 1 === FF ? eF.n : `${eF.n}|meta|rot${FF}`
    }

    function aF(FF, cF, IF, KF, sF) {
      let {
        rot: AF,
        half: uF
      } = sF;
      const [iF, bF] = (0, eF.j)(AF, uF), oF = CF(FF, cF + iF, IF, KF + bF);
      return null !== oF && oF.rot === AF && oF.half === eF.r[uF]
    }
    var qF = IF(41416);
    const PF = [new class {
      constructor() {
        this.reshapeOffsets = QF
      }
      handles(FF) {
        var cF;
        return "Stairs" === (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.model)
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, cF, IF, sF, AF) {
        const uF = this.stairsOf(AF),
          iF = this.cornerAt(FF, cF, IF, sF, uF),
          oF = uF.half === bF.c.top ? "top" : "bot";
        return (0, KF.k)(`${KF.g[AF].meta.rootName}|meta|rot${uF.rot}|${oF}${null===iF?"":`|${iF}`}`)
      }
      stairsOf(FF) {
        const {
          rot: cF,
          halfblockPlacement: IF
        } = KF.g[FF].meta;
        return {
          rot: cF,
          half: IF
        }
      }
      stairsAt(FF, cF, IF, KF) {
        const sF = FF(cF, IF, KF);
        return this.handles(sF) ? this.stairsOf(sF) : null
      }
      cornerAt(FF, cF, IF, KF, sF) {
        let {
          rot: AF,
          half: uF
        } = sF;
        const iF = oF[AF],
          bF = sF => {
            let [iF, bF] = sF;
            const oF = this.stairsAt(FF, cF + iF, IF, KF + bF);
            return null !== oF && oF.rot === AF && oF.half === uF
          },
          QF = this.stairsAt(FF, cF + iF[0], IF, KF + iF[1]);
        if (null !== QF && QF.half === uF) {
          const FF = oF[QF.rot];
          if (kF(iF, FF) && !bF([-FF[0], -FF[1]])) return GF(FF, rF(iF)) ? "outerLeft" : "outerRight"
        }
        const YF = this.stairsAt(FF, cF - iF[0], IF, KF - iF[1]);
        if (null !== YF && YF.half === uF) {
          const FF = oF[YF.rot];
          if (kF(iF, FF) && !bF(FF)) return GF(FF, rF(iF)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = AF, this.rootIds = new Set(sF.f.map((FF => (0, KF.k)(FF))))
      }
      handles(FF) {
        var cF;
        const IF = null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta;
        return void 0 !== IF && this.rootIds.has(IF.rootId)
      }
      affects(FF) {
        return this.handles(FF)
      }
      placedBy(FF) {
        return KF.g[FF].meta.rootName === sF.n ? null : sF.n
      }
      shape(FF, cF, IF, AF, uF) {
        const {
          rootId: iF,
          rootName: bF,
          rot: oF
        } = KF.g[uF].meta;
        let rF = 0;
        return sF.y[oF].forEach(((sF, uF) => {
          var bF;
          let [GF, kF, QF] = sF;
          const YF = null === (bF = KF.g[FF(cF + GF, IF + kF, AF + QF)]) || void 0 === bF ? void 0 : bF.meta;
          (null === YF || void 0 === YF ? void 0 : YF.rootId) === iF && YF.rot === oF && (rF |= 1 << uF)
        })), (0, KF.k)((0, sF.d)(bF, oF, rF))
      }
    }, ...uF.c.map((FF => new iF.d(FF))), new class {
      constructor() {
        this.reshapeOffsets = RF
      }
      handles(FF) {
        const cF = pF(FF);
        return SF.has(cF) || cF === YF.h
      }
      affects(FF) {
        const cF = pF(FF);
        return VF.has(cF) || tF.has(cF) || cF === BF || cF === YF.h || void 0 !== YF.b[cF]
      }
      shape(FF, cF, IF, sF, AF, uF) {
        const {
          rootName: iF,
          rot: bF
        } = KF.g[AF].meta;
        return iF === YF.h ? uF ? AF : function(FF, cF, IF, sF, AF) {
          const [uF, iF] = YF.f[AF - 1];
          for (let bF = 1; bF <= YF.P; bF++) {
            const [oF, rF] = [cF - uF * bF, sF - iF * bF], GF = FF(oF, IF, rF);
            if (pF(GF) === YF.h && KF.g[GF].meta.rot === AF && zF(cF, IF, sF, oF, rF)) return (0, KF.k)((0, YF.kb)(AF, !fF(GF)))
          }
          return (0, KF.k)((0, YF.kb)(AF, !1))
        }(FF, cF, IF, sF, bF) : (0, KF.k)((0, YF.W)(iF, bF, function(FF, cF, IF, sF, AF) {
          const [uF, iF] = YF.f[AF - 1], bF = (AF, uF) => function(FF, cF, IF) {
            var sF;
            const AF = null === (sF = KF.g[FF]) || void 0 === sF ? void 0 : sF.meta;
            if (!AF) return !1;
            const uF = AF.rootName,
              iF = VF.has(uF) || fF(FF);
            if (!iF && !tF.has(uF) && uF !== BF) return !1;
            const [bF, oF] = YF.f[AF.rot - 1];
            if (iF && bF === -cF && oF === -IF) return !0;
            if (tF.has(uF)) return bF === cF && oF === IF;
            const rF = KF.g[FF].name;
            return (uF === BF ? (0, YF.gb)(rF, bF, oF) : uF === JF ? [(0, YF.Y)(rF, bF, oF)] : []).some((FF => {
              let [KF, sF] = FF;
              return KF === -cF && sF === -IF
            }))
          }(FF(cF + AF, IF, sF + uF), AF, uF), oF = FF(cF - uF, IF, sF - iF), rF = pF(oF) === BF && KF.g[oF].meta.rot === AF, GF = 1 === YF.b[pF(FF(cF, IF - 1, sF))] || -1 === YF.b[pF(FF(cF, IF + 1, sF))];
          if (GF || rF || bF(-uF, -iF)) return null;
          const kF = bF(-iF, uF),
            QF = bF(iF, -uF);
          if (kF === QF) return null;
          return kF ? "turnLeft" : "turnRight"
        }(FF, cF, IF, sF, bF)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = DF, this.rootId = (0, KF.k)(eF.n)
      }
      handles(FF) {
        var cF;
        return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootId) === this.rootId
      }
      affects(FF) {
        return this.handles(FF)
      }
      shape(FF, cF, IF, sF, AF, uF, iF) {
        const bF = LF(AF);
        return uF ? (0, KF.k)(xF(bF.rot, this.reshapedHalf(FF, cF, IF, sF, bF))) : (0, KF.k)(xF(bF.rot, iF ? null : this.placedHalf(FF, cF, IF, sF, bF.rot)))
      }
      placedHalf(FF, cF, IF, KF, sF) {
        const [AF, uF] = MF.d[sF];
        for (const [iF, bF] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const oF = cF + bF * AF,
            rF = KF + bF * uF,
            GF = CF(FF, oF, IF, rF);
          if (null !== GF && GF.rot === sF && (null === GF.half || !aF(FF, oF, IF, rF, GF))) return iF
        }
        return null
      }
      reshapedHalf(FF, cF, IF, KF, sF) {
        if (null !== sF.half && aF(FF, cF, IF, KF, sF)) return sF.half;
        for (const AF of ["right", "left"]) {
          const [uF, iF] = (0, eF.j)(sF.rot, AF), bF = CF(FF, cF + uF, IF, KF + iF);
          if (null !== bF && bF.rot === sF.rot && bF.half === eF.r[AF]) return AF
        }
        return null
      }
    }, new qF.c];

    function TF(FF, cF, IF, KF, sF) {
      let AF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        uF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const iF of PF)
        if (iF.handles(sF)) return iF.shape(FF, cF, IF, KF, sF, AF, uF);
      return sF
    }

    function dF(FF) {
      for (const KF of PF) {
        var cF, IF;
        if (KF.handles(FF)) return null !== (cF = null === (IF = KF.placedBy) || void 0 === IF ? void 0 : IF.call(KF, FF)) && void 0 !== cF ? cF : null
      }
      return null
    }
  },
  41416: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => eF,
      d: () => tF,
      h: () => VF
    });
    var KF = IF(11284),
      sF = IF(11308),
      AF = IF(11373),
      uF = IF(41425),
      iF = IF(11370);
    const bF = (0, uF.G)("pipe"),
      oF = (0, uF.G)("tank"),
      rF = (0, uF.G)("port"),
      GF = "Reactor Port";

    function kF(FF, cF, IF) {
      const KF = new Set([AF.e, AF.c, GF, ...cF, ...IF, ...FF ? [uF.i] : []]);
      return {
        makers: new Set(cF),
        roots: KF
      }
    }
    const QF = {
        water: kF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", uF.b]),
        cryo: kF(!1, [uF.b], [])
      },
      YF = new Set([...QF.water.roots, ...QF.cryo.roots]),
      zF = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      BF = sF.e.map((FF => zF[FF])),
      JF = BF.map((FF => {
        let [cF, IF, KF] = FF;
        return uF.r.findIndex((FF => {
          let [sF, AF, uF] = FF;
          return sF === cF && AF === IF && uF === KF
        }))
      }));

    function SF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const IF = KF.g[FF],
        sF = null === IF || void 0 === IF ? void 0 : IF.meta.rootName,
        kF = QF[cF];
      if (!sF || !kF.roots.has(sF)) return null;
      if ((0, AF.h)(sF)) return (0, uF.C)(IF.name) === cF ? bF : null;
      if (sF === uF.i) return oF;
      if (sF === GF) return IF.name.endsWith("|Water") ? rF : null;
      const [YF, zF] = iF.f[(IF.meta.rot || 1) - 1];
      return (0, uF.G)(kF.makers.has(sF) ? "maker" : "user", [-YF, 0, -zF])
    }

    function VF(FF, cF, IF, sF) {
      let AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: iF
      } = QF[AF];
      return BF.some(((oF, rF) => {
        var GF, kF;
        let [QF, YF, zF] = oF;
        const BF = FF(cF + QF, IF + YF, sF + zF),
          VF = SF(BF, AF);
        return null !== VF && iF.has(null !== (GF = null === (kF = KF.g[BF]) || void 0 === kF ? void 0 : kF.meta.rootName) && void 0 !== GF ? GF : "") && !(0, uF.I)(bF, VF, JF[rF])
      }))
    }

    function tF(FF) {
      const cF = KF.g[FF];
      return cF ? (0, uF.C)(cF.name) : null
    }
    let RF = null;

    function pF(FF) {
      if (!RF) {
        RF = new Map;
        for (const FF of ["water", "cryo"])
          for (let cF = 0; cF < 64; cF++)
            for (const IF of [!1, !0]) RF.set((0, AF.j)(FF, cF, IF), {
              HQ: FF,
              mask: cF,
              full: IF
            })
      }
      return RF.get(FF)
    }
    const fF = new Map(Array.from({
      length: AF.f + 1
    }, ((FF, cF) => [(0, AF.n)(cF), cF])));

    function MF(FF, cF, IF, sF, AF, uF) {
      return BF.some(((iF, bF) => {
        var oF, rF, GF;
        let [kF, QF, YF] = iF;
        if (0 === (uF >> bF & 1)) return !1;
        const zF = null !== (oF = null === (rF = KF.g[FF(cF + kF, IF + QF, sF + YF)]) || void 0 === rF ? void 0 : rF.name) && void 0 !== oF ? oF : "",
          BF = pF(zF);
        return BF ? BF.HQ === AF && BF.full : (null !== (GF = function(FF) {
          var cF;
          return null !== (cF = fF.get(FF)) && void 0 !== cF ? cF : null
        }(zF)) && void 0 !== GF ? GF : 0) > 0
      }))
    }
    class eF {
      constructor() {
        this.reshapeOffsets = BF
      }
      handles(FF) {
        return null !== tF(FF)
      }
      affects(FF) {
        var cF, IF;
        return YF.has(null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : "")
      }
      placedBy(FF) {
        var cF;
        return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootName) === AF.c ? AF.e : null
      }
      shape(FF, cF, IF, sF, iF, oF) {
        var rF, GF, kF;
        const QF = null !== (rF = null === (GF = KF.g[iF]) || void 0 === GF ? void 0 : GF.name) && void 0 !== rF ? rF : "",
          YF = oF || QF !== AF.e ? null !== (kF = (0, uF.C)(QF)) && void 0 !== kF ? kF : "water" : function(FF, cF, IF, KF) {
            return BF.some(((sF, AF) => {
              let [iF, oF, rF] = sF;
              const GF = SF(FF(cF + iF, IF + oF, KF + rF), "cryo");
              return null !== GF && "port" !== GF.kind && (0, uF.I)(bF, GF, JF[AF])
            })) ? "cryo" : "water"
          }(FF, cF, IF, sF),
          zF = function(FF, cF, IF, KF) {
            let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              AF = 0;
            return BF.forEach(((iF, oF) => {
              let [rF, GF, kF] = iF;
              const QF = SF(FF(cF + rF, IF + GF, KF + kF), sF);
              QF && (0, uF.I)(bF, QF, JF[oF]) && (AF |= 1 << oF)
            })), AF
          }(FF, cF, IF, sF, YF),
          VF = oF ? function(FF) {
            var cF;
            return !0 === (null === (cF = pF(FF)) || void 0 === cF ? void 0 : cF.full)
          }(QF) : MF(FF, cF, IF, sF, YF, zF);
        return (0, KF.k)((0, AF.j)(YF, zF, VF))
      }
    }
  },
  39896: (FF, cF, IF) => {
    function KF(FF, cF) {
      return null === FF || null === cF ? FF === cF : FF[0] === cF[0] && FF[1] === cF[1] && FF[2] === cF[2]
    }

    function sF(FF) {
      return [FF[0] + .5, FF[1] + .5, FF[2] + .5]
    }
    IF.d(cF, {
      c: () => sF,
      e: () => KF
    })
  },
  41161: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => AF
    });
    const KF = ["Chest", "Loot Chest", "Moonstone Chest"],
      sF = [{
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

    function AF(FF) {
      return sF.find((cF => cF.exactMatch ? FF === cF.name : FF.includes(cF.name)))
    }
  },
  39930: (FF, cF, IF) => {
    function KF(FF) {
      return FF.includes("Leaf Bed")
    }

    function sF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !KF(FF)
    }

    function AF(FF) {
      return FF.includes(" Strongbed")
    }

    function uF(FF) {
      return KF(FF) || sF(FF) || AF(FF)
    }
    IF.d(cF, {
      b: () => uF,
      c: () => KF,
      e: () => AF,
      f: () => sF
    })
  },
  39926: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => oF
    });
    var KF = IF(39930),
      sF = IF(11284);
    const AF = [],
      uF = [],
      iF = [],
      bF = [];
    for (const rF of Object.keys(sF.n))(0, KF.c)(rF) ? AF.push(rF) : (0, KF.f)(rF) && uF.push(rF), (0, KF.e)(rF) && iF.push(rF), (rF.includes(" Bed Head") || rF.includes(" Strongbed Head")) && bF.push(rF);
    const oF = {
      leafBeds: AF,
      woolBeds: uF,
      strongBeds: iF,
      beds: [...AF, ...uF, ...iF],
      bedHeads: bF,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41569: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);