export const id = 22;
export const ids = [22];
export const modules = {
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
  39684: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      e: () => sF,
      f: () => AF
    });
    var KF = IF(83);

    function sF(FF) {
      return iF(FF, bF)
    }

    function AF(FF) {
      return iF(FF, oF)
    }

    function uF(FF) {
      return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
    }

    function iF(FF, cF) {
      const [, IF] = (0, KF.useState)(null);
      return (0, KF.useEffect)((() => {
        if (0 === FF) return;
        const KF = window.setInterval((() => {
          const KF = cF(FF);
          IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
            endsAt: FF,
            value: KF
          }))
        }), 250);
        return () => {
          window.clearInterval(KF)
        }
      }), [FF, cF]), cF(FF)
    }

    function bF(FF) {
      return (FF - performance.now()) / 1e3
    }

    function oF(FF) {
      return Math.max(0, Math.ceil(bF(FF)))
    }
  },
  39727: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF
    });
    const KF = [{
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

    function sF(FF, cF, IF) {
      const sF = Math.abs(FF - cF),
        AF = Date.now() - IF;
      for (const uF of KF)
        if (FF < uF.maxDist) return sF >= uF.hardUpdateDist || AF > uF.timeBetweenSoftChecks && sF >= uF.softUpdateDist;
      return !1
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
  41505: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => iF
    });
    var KF = IF(450),
      sF = IF(36473),
      AF = IF(5076);

    function uF(FF) {
      const cF = (0, AF.e)(FF);
      return (0, KF.jc)(FF, void 0 === cF ? void 0 : (0, sF.displayNameOf)(cF))
    }

    function iF(FF, cF) {
      return FF(uF(cF))
    }
  },
  41509: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      f: () => iF,
      i: () => uF
    });
    var KF = IF(1196);
    const sF = "(max-height: 420px), (max-width: 650px)";

    function AF() {
      return (0, KF.e)(sF)
    }

    function uF(FF) {
      return (0, KF.l)(sF, FF)
    }

    function iF() {
      return (0, KF.i)(sF)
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);