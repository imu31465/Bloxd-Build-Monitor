export const id = 20;
export const ids = [20, 34];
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
  41560: (FF, cF, IF) => {
    function KF(FF, cF, IF) {
      var KF;
      const {
        width: sF,
        height: AF
      } = IF, uF = null !== (KF = FF.text) && void 0 !== KF ? KF : FF, iF = (uF.x / 100 - .5) * sF, bF = (uF.y / 100 - .5) * AF, oF = sF / 2 - cF.x;
      if (null !== FF.text && Math.abs(iF) <= oF && bF >= cF.top - AF / 2 && bF <= AF / 2 - cF.bottom) return {
        x: uF.x,
        y: uF.y
      };
      const rF = Math.min(0 === iF ? 1 / 0 : oF / Math.abs(iF), bF > 0 ? (AF / 2 - cF.bottom) / bF : bF < 0 ? (cF.top - AF / 2) / bF : 1 / 0);
      return !Number.isFinite(rF) || rF < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + iF * rF / sF * 100,
        y: 50 + bF * rF / AF * 100
      }
    }
    IF.d(cF, {
      d: () => KF
    })
  },
  42324: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    const KF = 1e3;

    function sF(FF, cF) {
      const IF = performance.now() + FF;
      return 0 !== cF && Math.abs(IF - cF) < KF ? cF : IF
    }
  },
  42569: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    var KF = IF(39727),
      sF = IF(1393),
      AF = IF(1442),
      uF = IF(41517),
      iF = IF(41560);
    class bF {
      constructor(FF, cF) {
        var IF;
        this.classes = FF, this.distanceKey = cF, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.lY = !1, this.GV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.GV), null === (IF = window.visualViewport) || void 0 === IF || IF.addEventListener("resize", this.GV)
      }
      bindMarker(FF) {
        const cF = this.refs.get(FF);
        if (cF) return cF;
        const IF = cF => {
          var KF;
          null === (KF = this.markers.get(FF)) || void 0 === KF || KF.stopObserving(), this.markers.delete(FF), cF && !this.lY ? (this.markers.set(FF, this.mount(cF)), this.refs.set(FF, IF)) : this.refs.delete(FF)
        };
        return this.refs.set(FF, IF), IF
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(FF) {
        this.render = FF
      }
      update(FF, cF, IF, KF, sF) {
        const AF = this.markers.get(FF);
        AF && (AF.target ??= [0, 0, 0], AF.target[0] = cF, AF.target[1] = IF, AF.target[2] = KF, this.place(AF), this.vc(AF, sF && Math.hypot(cF - sF[0], IF - sF[1], KF - sF[2])))
      }
      toggleClass(FF, cF, IF) {
        var KF;
        null === (KF = this.markers.get(FF)) || void 0 === KF || KF.root.classList.toggle(cF, IF)
      }
      dispose() {
        var FF;
        this.lY = !0, window.removeEventListener("resize", this.GV), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.GV);
        for (const cF of this.markers.values()) cF.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(FF) {
        const {
          render: cF,
          viewport: IF
        } = this;
        if (!cF || !FF.target) return;
        const KF = (50 - cF.screenBandPct.y) / 100 * IF.height,
          sF = {
            x: FF.halfSize.width + 8,
            top: FF.halfSize.height + 8,
            bottom: FF.halfSize.height + FF.labelsBelow + KF
          },
          AF = cF.projectWorldPosToViewport(FF.target),
          bF = null !== AF && void 0 !== AF ? AF : cF.projectWorldPosToScreenPos(FF.target),
          oF = (0, iF.d)({
            x: bF.x,
            y: bF.y,
            text: AF
          }, sF, IF);
        (0, uF.d)(FF.root, Math.round(100 * oF.x) / 100, Math.round(100 * oF.y) / 100)
      }
      vc(FF, cF) {
        if (null === cF) return void(null !== FF.metres && (FF.metres = null, FF.distance.textContent = ""));
        const IF = Date.now();
        (null === FF.metres || (0, KF.c)(cF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(cF), FF.metresShownAt = IF, FF.distance.textContent = (0, sF.x)(AF.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(FF.metres)
        }))
      }
      mount(FF) {
        const cF = {
            root: FF,
            distance: FF.querySelector(`.${this.classes.distance}`),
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
          IF = FF.querySelector(`.${this.classes.labels}`),
          KF = new ResizeObserver((() => {
            cF.halfSize = {
              width: Math.max(FF.offsetWidth, IF.offsetWidth) / 2,
              height: FF.offsetHeight / 2
            }, cF.labelsBelow = IF.offsetTop + IF.offsetHeight - FF.offsetHeight, this.place(cF)
          }));
        return KF.observe(FF, {
          box: "border-box"
        }), KF.observe(IF, {
          box: "border-box"
        }), cF.stopObserving = () => {
          KF.disconnect()
        }, cF
      }
    }
  },
  42551: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => oc
    });
    const KF = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var sF = IF(83),
      AF = IF(3793),
      uF = IF(42553),
      iF = IF(40013),
      bF = IF(39697),
      oF = IF(2029),
      rF = IF(34);
    const GF = {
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
    const kF = 32;

    function QF(FF, cF, IF, KF) {
      return {
        tag: "line",
        attrs: {
          x1: FF,
          y1: cF,
          x2: IF,
          y2: KF,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function YF(FF) {
      return {
        tag: "circle",
        attrs: {
          cx: kF,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kF,
          r: FF,
          class: "Fill"
        }
      }
    }

    function zF(FF, cF) {
      return {
        tag: "path",
        attrs: {
          d: FF,
          "stroke-width": cF
        }
      }
    }

    function BF(FF, cF, IF) {
      return {
        tag: "circle",
        attrs: {
          cx: kF,
          cy: kF,
          r: FF,
          "stroke-width": cF,
          class: IF
        }
      }
    }

    function JF(FF, cF, IF) {
      return {
        tag: "text",
        attrs: {
          x: FF,
          y: cF,
          class: "Fill Label"
        },
        text: IF
      }
    }
    const SF = {
      pistol: FF => [QF(kF, kF - FF - 5, kF, kF - FF), QF(kF - FF - 5, kF, kF - FF, kF), QF(kF + FF, kF, kF + FF + 5, kF), YF(1.4)],
      rifle: FF => [QF(kF, kF - FF - 8, kF, kF - FF), QF(kF, kF + FF, kF, kF + FF + 8), QF(kF - FF - 8, kF, kF - FF, kF), QF(kF + FF, kF, kF + FF + 8, kF), YF(1)],
      smg: FF => {
        const cF = Math.PI / 2,
          IF = [];
        for (let uF = 0; uF < 4; uF++) IF.push((sF = uF * cF + .35, AF = (uF + 1) * cF - .35, zF(`M${kF+(KF=6+FF)*Math.cos(sF)} ${kF+KF*Math.sin(sF)} A${KF} ${KF} 0 0 1 ${kF+KF*Math.cos(AF)} ${kF+KF*Math.sin(AF)}`, 2)));
        var KF, sF, AF;
        return [...IF, YF(1.4)]
      },
      shotgun: FF => [BF(FF, 3, "Ring Outline"), BF(FF, 1.5, "Ring")],
      marksman: FF => [zF(`M${26-FF/2} ${39+FF/2} L32 33 L${38+FF/2} ${39+FF/2}`, 2), QF(14 - FF, kF, 24 - FF, kF, 1.5), QF(40 + FF, kF, 50 + FF, kF, 1.5), QF(14 - FF, 30, 14 - FF, 34, 1.5), QF(50 + FF, 30, 50 + FF, 34, 1.5)],
      machineGun: FF => {
        const cF = 10 + FF,
          IF = [];
        for (const [KF, sF] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) IF.push(zF(`M${kF+KF*cF} ${kF+sF*(cF-5)} L${kF+KF*cF} ${kF+sF*cF} L${kF+KF*(cF-5)} ${kF+sF*cF}`, 2));
        return [...IF, QF(kF, 28, kF, 36, 1.5), QF(28, kF, 36, kF, 1.5)]
      },
      launcher: () => [QF(14, 30, 50, 30, 1.5), QF(kF, 24, kF, 52, 1.5), QF(28, 38, 36, 38, 1.5), QF(29, 44, 35, 44, 1.5), QF(30, 50, 34, 50, 1.5), JF(38, 40, "100"), JF(37, 46, "200"), YF(1.4, 30)],
      melee: () => [zF("M32 26 L38 32 L32 38 L26 32 Z", 1.5), YF(1.2)],
      throwable: () => [YF(1.6)]
    };

    function VF(FF) {
      let {
        tag: cF,
        attrs: IF,
        text: KF
      } = FF, sF = `<${cF}`;
      for (const [AF, uF] of Object.entries(IF)) sF += ` ${AF}="${uF}"`;
      return void 0 === KF ? `${sF}/>` : `${sF}>${KF}</${cF}>`
    }
    class tF {
      constructor(FF, cF) {
        this.api = FF, this.localPlayerId = cF, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = FF => {
          this.element = FF, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, FF && !this.enabled && (FF.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, oF.getRemInPx)()))
        }, this.tokens = [rF.k.subscribe("aimingOverlay", (FF => {
          this.sniperOverlay = "sniper" === FF
        })), rF.k.subscribe("mouseState", (FF => {
          let {
            isDown: cF
          } = FF;
          this.mouseDown = cF
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      pR(FF) {
        FF !== this.enabled && (this.enabled = FF, this.drawnVisible = null, FF || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(FF, cF) {
        var IF, KF;
        if (!this.enabled) return;
        const {
          api: sF
        } = this, AF = sF.isAlive(this.localPlayerId) && null !== (IF = null === (KF = sF.nsF(this.localPlayerId)) || void 0 === KF ? void 0 : KF.name) && void 0 !== IF ? IF : null, uF = (iF = AF) && GF[iF] || null;
        var iF;
        if (this.setOwnsCrosshair(null !== uF), !this.element) return;
        const bF = sF.getHeldGunInaccuracy(),
          oF = null !== bF,
          rF = null !== uF && !this.sniperOverlay && sF.isCrosshairShown();
        if (rF !== this.drawnVisible && (this.drawnVisible = rF, this.element.style.display = rF ? "block" : "none"), !rF) return;
        const kF = oF ? function(FF) {
            return "launcher" === FF || "melee" === FF || "throwable" === FF ? "none" : "shotgun" === FF ? "cone" : "offset"
          }(uF) : "none",
          QF = null !== bF && void 0 !== bF ? bF : 0;
        "cone" === kF ? this.drawCone(uF, this.coneRadiusVh(QF, cF) * this.gapPerVh, FF) : (this.coneDrawn = !1, this.draw(uF, "none" === kF ? 2 : this.offsetGap(QF)));
        const YF = !oF && this.mouseDown;
        YF !== this.drawnPressed && (this.drawnPressed = YF, this.element.classList.toggle("Pressed", YF))
      }
      dispose() {
        for (const FF of this.tokens) rF.k.unsubscribe(FF);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(FF, cF) {
        var IF, KF;
        FF !== this.drawnFamily ? (this.drawnFamily = FF, this.drawnGap = cF, this.element.innerHTML = function(FF, cF) {
          return `<svg viewBox="0 0 64 64">${SF[FF](cF).map(VF).join("")}</svg>`
        }(FF, cF), this.shapes = Array.from(null !== (IF = null === (KF = this.element.firstElementChild) || void 0 === KF ? void 0 : KF.children) && void 0 !== IF ? IF : [])) : cF !== this.drawnGap && (this.drawnGap = cF, function(FF, cF, IF) {
          const KF = SF[cF](IF);
          for (let sF = 0; sF < KF.length; sF++)
            for (const [cF, IF] of Object.entries(KF[sF].attrs)) {
              const KF = String(IF);
              FF[sF].getAttribute(cF) !== KF && FF[sF].setAttribute(cF, KF)
            }
        }(this.shapes, FF, cF))
      }
      drawCone(FF, cF, IF) {
        FF === this.drawnFamily && this.coneDrawn ? this.shownRadius += (cF - this.shownRadius) * (1 - Math.exp(-IF / 80)) : this.shownRadius = cF, this.coneDrawn = !0, this.draw(FF, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(FF, cF) {
        if (!(cF > 0)) return 1;
        const IF = FF * iF.g / 2;
        return Math.max(50 * Math.tan(IF) / cF, 1)
      }
      offsetGap(FF) {
        const cF = 2 + ((0, bF.f)(FF) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * cF) / 2)
      }
      setOwnsCrosshair(FF) {
        FF !== this.ownsCrosshair && (this.ownsCrosshair = FF, document.body.classList.toggle("FrontlineCustomCrosshair", FF))
      }
    }
    var RF = IF(1294),
      pF = IF.n(RF),
      fF = IF(39651),
      MF = IF(36654),
      eF = IF(1393),
      DF = IF(1710),
      LF = IF(39684),
      CF = IF(42561),
      xF = IF(42324);
    const aF = "frontlineHudChanged",
      qF = "frontlineScoreboardChanged";
    class PF {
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
      OG(FF) {
        this.wire = FF, rF.k.YG(aF, FF, !0)
      }
      receiveScoreboard(FF) {
        const cF = "scoreboard" === FF[0] ? (0, xF.b)(FF[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: FF,
          endsAt: cF
        }, rF.k.YG(qF, this.scoreboard, !0)
      }
    }
    var TF = IF(1490);
    const dF = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function XF(FF) {
      let {
        className: cF,
        point: IF
      } = FF;
      const [KF, sF, AF, uF, iF, bF] = IF;
      return (0, TF.jsxs)("div", {
        className: pF()(cF, `Owner-${sF||"None"}`, `Leader-${uF||"None"}`, {
          Contested: iF,
          Here: bF
        }),
        children: [(0, TF.jsx)("span", {
          className: "FrontlinePointLetter",
          children: KF
        }), (0, TF.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${AF}%`
          }
        })]
      })
    }
    const yF = (0, sF.memo)((function(FF) {
        let {
          points: cF,
          markers: IF
        } = FF;
        const {
          t: KF
        } = (0, eF.F)();
        return cF ? (0, TF.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: cF.map((FF => {
            const [cF, , , , , , , sF] = FF;
            return (0, TF.jsxs)("div", {
              ref: IF.points.bindMarker(cF),
              className: "FrontlinePointMarker",
              children: [(0, TF.jsx)(XF, {
                className: "FrontlinePointMarkerTile",
                point: FF
              }), (0, TF.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [sF && (0, TF.jsx)("span", {
                  className: pF()("FrontlinePointMarkerHomeTurf", `Team-${sF}`),
                  children: KF("frontlineHud:homeTurf", {
                    team: KF(dF[sF])
                  })
                }), (0, TF.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, cF)
          }))
        }) : null
      })),
      lF = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      HF = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function OF(FF) {
      let {
        hud: cF,
        crosshair: IF,
        damage: KF,
        markers: sF
      } = FF;
      const AF = (0, DF.g)(aF, cF.getWire()),
        uF = (0, DF.g)(qF, cF.getScoreboard());
      return (0, TF.jsxs)(TF.Fragment, {
        children: [(0, TF.jsx)(CF.e, {
          controller: KF
        }), (0, TF.jsx)(yF, {
          points: "scoreboard" === uF.wire[0] ? uF.wire[6] : null,
          markers: sF
        }), (0, TF.jsx)(hF, {
          view: uF
        }), (0, TF.jsx)("div", {
          className: "FrontlineReticle",
          ref: IF.bindElement
        }), (0, TF.jsx)(fF.i, {
          children: (0, TF.jsx)(UF, {
            wire: AF
          })
        })]
      })
    }
    const UF = (0, sF.memo)((function(FF) {
        let {
          wire: cF
        } = FF;
        const {
          t: IF
        } = (0, eF.F)();
        if ("capture" === cF[0]) {
          const [, FF, KF, sF, AF, uF, iF] = cF, bF = Math.round(sF / 100 * 24);
          return (0, TF.jsxs)("div", {
            className: pF()("FrontlinePlate", `Status-${KF}`, `Leader-${AF||"None"}`),
            children: [(0, TF.jsx)(jF, {}), (0, TF.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, TF.jsx)("span", {
                className: "FrontlineObjective",
                children: FF
              }), (0, TF.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, TF.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: IF("frontlineHud:objective", {
                    point: FF,
                    friendly: uF,
                    enemy: iF
                  })
                }), (0, TF.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: IF(lF[KF])
                })]
              }), (0, TF.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(sF).padStart(3, "0"), (0, TF.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, TF.jsx)(nF, {
              segments: 24,
              lit: bF
            })]
          })
        }
        if ("alert" === cF[0]) {
          const [, FF, KF, sF] = cF;
          return (0, TF.jsxs)("div", {
            className: pF()("FrontlinePlate", "FrontlineAlert", `Tone-${sF}`),
            children: [(0, TF.jsx)(jF, {}), (0, TF.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: IF(HF[FF])
            }), (0, TF.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: KF
            })]
          })
        }
        return null
      })),
      hF = (0, sF.memo)((function(FF) {
        let {
          view: cF
        } = FF;
        const {
          t: IF
        } = (0, eF.F)(), KF = (0, sF.useRef)(null), AF = function(FF, cF) {
          const [IF, KF] = (0, sF.useState)(!1);
          return (0, sF.useLayoutEffect)((() => {
            const cF = FF.current;
            if (!cF) return;
            const IF = document.querySelector(`.${MF.h}`),
              sF = document.querySelector(`.${MF.l}`),
              AF = () => {
                var FF;
                const AF = cF.querySelector(".FrontlineTeamTrack"),
                  uF = (0, oF.getRemInPx)(),
                  iF = cF.getBoundingClientRect().width - 2 * (null !== (FF = null === AF || void 0 === AF ? void 0 : AF.getBoundingClientRect().width) && void 0 !== FF ? FF : 0),
                  bF = window.innerWidth / 2,
                  rF = IF ? IF.getBoundingClientRect().right : 0,
                  GF = sF ? sF.getBoundingClientRect().left : window.innerWidth,
                  kF = Math.min(bF - rF, GF - bF) - MF.e - iF / 2,
                  QF = kF < 6 * uF,
                  YF = QF ? (window.innerWidth - iF) / 2 - MF.e : kF;
                cF.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(YF,14*uF)))}px`), KF(QF)
              };
            AF();
            const uF = new ResizeObserver(AF);
            for (const FF of [cF, IF, sF]) FF && uF.observe(FF);
            return window.addEventListener("resize", AF), () => {
              uF.disconnect(), window.removeEventListener("resize", AF)
            }
          }), [FF, cF]), IF
        }(KF, "scoreboard" === cF.wire[0]);
        if ("scoreboard" !== cF.wire[0]) return null;
        const [, uF, iF, bF, rF, , GF] = cF.wire, kF = "Red" === uF ? "Blue" : "Red";
        return (0, TF.jsxs)("div", {
          className: pF()("FrontlineScoreboardContainer", {
            Below: AF
          }),
          children: [(0, TF.jsxs)("div", {
            ref: KF,
            className: "FrontlineScoreboard",
            children: [(0, TF.jsx)(jF, {}), (0, TF.jsx)(mF, {
              team: uF,
              tickets: iF,
              goal: rF,
              side: "Friendly"
            }), (0, TF.jsx)("div", {
              className: "FrontlinePoints",
              children: GF.map((FF => (0, TF.jsx)(XF, {
                className: "FrontlinePoint",
                point: FF
              }, FF[0])))
            }), (0, TF.jsx)(mF, {
              team: kF,
              tickets: bF,
              goal: rF,
              side: "Enemy"
            })]
          }), (0, TF.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, TF.jsx)(ZF, {
              endsAt: cF.endsAt
            }), (0, TF.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: IF("frontlineHud:ticketGoal", {
                goal: rF
              })
            })]
          })]
        })
      }));

    function mF(FF) {
      let {
        team: cF,
        tickets: IF,
        goal: KF,
        side: sF
      } = FF;
      const {
        t: AF
      } = (0, eF.F)(), uF = String(IF).padStart(3, "0"), iF = uF.search(/[1-9]/), bF = -1 === iF ? uF : uF.slice(0, iF), oF = Math.min(20, Math.floor(IF / KF * 20));
      return (0, TF.jsxs)("div", {
        className: pF()("FrontlineTeamScore", sF, `Team-${cF}`),
        children: [(0, TF.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, TF.jsx)("span", {
            className: "Lead",
            children: bF
          }), -1 !== iF && uF.slice(iF)]
        }), (0, TF.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, TF.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: AF(dF[cF])
          }), (0, TF.jsx)(nF, {
            segments: 20,
            lit: oF
          })]
        })]
      })
    }

    function nF(FF) {
      let {
        segments: cF,
        lit: IF
      } = FF;
      return (0, TF.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: cF
        }, ((FF, cF) => (0, TF.jsx)("i", {
          className: pF()({
            Lit: cF < IF
          })
        }, cF)))
      })
    }

    function ZF(FF) {
      let {
        endsAt: cF
      } = FF;
      const IF = (0, LF.f)(cF);
      return (0, TF.jsx)("div", {
        className: pF()("FrontlineClock", {
          Urgent: IF <= 60
        }),
        children: (0, LF.d)(IF)
      })
    }

    function jF() {
      return (0, TF.jsxs)(TF.Fragment, {
        children: [(0, TF.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, TF.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var NF = IF(42569);
    class wF {
      constructor(FF) {
        this.hud = FF, this.points = new NF.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(FF, cF) {
        this.points.setRender(FF);
        const IF = this.hud.getScoreboard().wire;
        if ("scoreboard" === IF[0] && this.points.hasMarkers())
          for (const [KF, , , , , , sF] of IF[6]) sF && this.points.update(KF, sF[0], sF[1] + 2.5, sF[2], cF)
      }
    }
    var EF = IF(8246),
      gF = IF(4094);
    const WF = "frontlineRoundEndChanged";
    class vF {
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
      OG(FF) {
        const cF = "roundEnd" === FF[0] ? performance.now() + FF[5] : 0;
        this.view = {
          wire: FF,
          key: this.view.key + 1,
          endsAt: cF
        }, rF.k.YG(WF, this.view, !0)
      }
    }
    var Fc = IF(3499);
    const cc = (0, sF.lazy)((() => (0, gF.d)(Promise.all([IF.e(293), IF.e(247)]).then((() => IF(56582))), (FF => FF.FrontlineMvpLineup)))),
      Ic = [4800, 4e3, 3200],
      Kc = [1, 0, 2],
      sc = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Ac = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function uc(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, DF.g)(WF, cF.getView()),
        KF = (0, LF.e)(IF.endsAt);
      return "roundEnd" !== IF.wire[0] || 1e3 * KF < -2e3 ? null : (0, TF.jsx)(ic, {
        wire: IF.wire,
        secondsLeft: Math.max(0, Math.ceil(KF))
      }, IF.key)
    }
    const ic = (0, sF.memo)((function(FF) {
      let {
        wire: cF,
        secondsLeft: IF
      } = FF;
      const {
        t: AF
      } = (0, eF.F)();
      (0, sF.useEffect)((() => (0, Fc.d)()), []);
      const [, uF, iF, bF, oF, , rF, GF] = cF, kF = (0, sF.useMemo)((() => Kc.filter((FF => FF < GF.length))), [GF]), QF = (0, sF.useMemo)((() => kF.map((FF => {
        const [, , , , , cF, IF] = GF[FF];
        return {
          cosmetics: KF.map(((FF, IF) => [FF, cF[IF]])),
          size: 0 === FF ? 1.15 : .85,
          heldGun: {
            name: IF,
            aimed: 0 === FF
          },
          showAfterMs: Ic[FF]
        }
      }))), [GF, kF]);
      return (0, TF.jsxs)("div", {
        className: pF()("FrontlineRoundEnd", `Result-${uF}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, TF.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, TF.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, TF.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, TF.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, TF.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (YF = AF(sc[uF]), /\p{Script=Arabic}/u.test(YF) ? [YF] : (0, EF.d)(YF)).map(((FF, cF) => (0, TF.jsx)("span", {
              style: {
                "--letter": cF
              },
              children: FF
            }, cF)))]
          }), (0, TF.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [iF && "victory" === uF && (0, TF.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: AF("frontlineRoundEnd:comeback")
            }), (0, TF.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, TF.jsx)("b", {
                className: "Friendly",
                children: bF
              }), " \u2013 ", (0, TF.jsx)("b", {
                className: "Enemy",
                children: oF
              })]
            })]
          })]
        }), kF.length > 0 && (0, TF.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": kF.length
          },
          children: [(0, TF.jsx)(sF.Suspense, {
            fallback: null,
            children: (0, TF.jsx)(cc, {
              className: "FrontlineRoundEndLineup",
              players: QF
            })
          }), kF.map((FF => (0, TF.jsx)(bc, {
            mvp: GF[FF],
            place: FF
          }, FF)))]
        }), (0, TF.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: AF("frontlineRoundEnd:nextFront", {
            map: rF,
            seconds: String(IF)
          })
        })]
      });
      var YF
    }));

    function bc(FF) {
      let {
        mvp: cF,
        place: IF
      } = FF;
      const {
        t: KF
      } = (0, eF.F)(), [sF, AF, uF, iF, bF] = cF, [oF, rF] = KF(function(FF, cF) {
        return 1 === cF && "damage" !== FF ? `frontlineRoundEnd:${FF}One` : `frontlineRoundEnd:${FF}`
      }(uF, iF), {
        name: "\0",
        count: iF.toLocaleString()
      }).split("\0");
      return (0, TF.jsxs)("div", {
        className: pF()("FrontlineMvpCard", `Place-${IF+1}`, `Team-${AF}`),
        style: {
          "--revealMs": `${Ic[IF]}ms`
        },
        children: [(0, TF.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, TF.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, TF.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: KF(Ac[IF])
        }), (0, TF.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [oF, (0, TF.jsx)("span", {
            className: "FrontlineMvpName",
            children: sF
          }), rF]
        }), (0, TF.jsx)("div", {
          className: "FrontlineMvpKit",
          children: bF
        })]
      })
    }
    const oc = function(FF, cF, IF, KF) {
      let {
        localPlayerId: iF
      } = KF;
      const bF = new PF,
        oF = new vF;
      let rF = null,
        GF = null,
        kF = null,
        QF = null,
        YF = null,
        zF = [!1, !1];
      const BF = () => {
        var FF, cF;
        const [IF, KF] = zF;
        null === (FF = GF) || void 0 === FF || FF.pR(!IF), null === (cF = kF) || void 0 === cF || cF.pR(!KF)
      };
      return {
        onCreate: FF => {
          rF = FF, GF = new tF(FF, iF), kF = new uF.d(FF, iF), QF = new wF(bF), BF(), YF = (0, AF.Y)((0, sF.createElement)(sF.Fragment, null, (0, sF.createElement)(OF, {
            hud: bF,
            crosshair: GF,
            damage: kF,
            markers: QF
          }), (0, sF.createElement)(uc, {
            controller: oF
          })))
        },
        onClose: () => {
          var FF, cF, IF, KF;
          null === (FF = YF) || void 0 === FF || FF(), null === (cF = GF) || void 0 === cF || cF.dispose(), GF = null, null === (IF = kF) || void 0 === IF || IF.dispose(), kF = null, null === (KF = QF) || void 0 === KF || KF.points.dispose(), QF = null, rF = null
        },
        onAfterRender: (FF, cF) => {
          var IF, KF, sF, AF, uF;
          null === (IF = GF) || void 0 === IF || IF.frame(FF, cF.tanHalfFovY), null === (KF = kF) || void 0 === KF || KF.frame(cF.cameraHeading), null === (sF = QF) || void 0 === sF || sF.frame(cF, null !== (AF = null === (uF = rF) || void 0 === uF ? void 0 : uF.getPositionView(iF)) && void 0 !== AF ? AF : null)
        },
        onReceivedMessageFromServer: (FF, cF) => {
          "frontlineHud" === FF ? bF.OG(cF) : "frontlineScoreboard" === FF ? bF.receiveScoreboard(cF) : "frontlineRoundEnd" === FF ? oF.OG(cF) : "frontlinePrefs" === FF && (zF = cF, BF())
        }
      }
    }
  },
  42561: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(83),
      sF = IF(1490);
    const AF = (0, KF.memo)((function(FF) {
      let {
        controller: cF
      } = FF;
      return (0, sF.jsxs)("div", {
        className: "DamageFeedback",
        ref: cF.bindElement,
        children: [(0, sF.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sF.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sF.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42553: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(34);
    const sF = "DamageFeedbackArcsShown",
      AF = .45,
      uF = .2;
    class iF {
      constructor(FF, cF) {
        let {
          arcs: IF = !0,
          edgeGlow: sF = !0,
          lowHealthShade: AF = !0,
          enabled: uF = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = FF, this.localPlayerId = cF, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.uA = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = FF => {
          var cF, IF;
          this.clearHits(), this.root = FF, this.lowLayer = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackLow")) && void 0 !== cF ? cF : null, this.arcLayer = null !== (IF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".DamageFeedbackArcs")) && void 0 !== IF ? IF : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: IF,
          edgeGlow: sF,
          lowHealthShade: AF
        }, this.enabled = uF, this.token = KF.k.subscribe("damagedByOtherPlayer", (FF => {
          let {
            direction: cF,
            sA: IF
          } = FF;
          this.onHurt(cF, IF)
        })), this.syncHealth(), this.showCustomDamage()
      }
      pR(FF) {
        FF !== this.enabled && (this.enabled = FF, this.showCustomDamage(), FF || this.clearHits(), this.showRoot())
      }
      frame(FF) {
        this.syncHealth(), this.cameraHeading = FF;
        for (const cF of this.arcs) this.drawArcAngle(cF)
      }
      dispose() {
        KF.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sF)
      }
      showCustomDamage() {
        document.body.classList.toggle(sF, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const FF = this.api.getClientOption(this.localPlayerId, "_health"),
          cF = this.api.getClientOption(this.localPlayerId, "_shield"),
          IF = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(FF, this.readHealth) && Object.is(cF, this.readShield) && Object.is(IF, this.readMaxHealth)) return;
        if (this.readHealth = FF, this.readShield = cF, this.readMaxHealth = IF, null === FF || void 0 === FF || !IF) return this.lastHealthPool = null, this.maxHealth = null, this.uA = 1, this.dead = !1, void this.drawLow();
        const KF = FF + (null !== cF && void 0 !== cF ? cF : 0);
        if (null !== this.lastHealthPool && KF < this.lastHealthPool) {
          const FF = performance.now(),
            cF = (this.lastHealthPool - KF) / IF;
          this.lastDrop = FF - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + cF,
            at: this.lastDrop.at
          } : {
            frac: cF,
            at: FF
          }
        }
        this.dead = FF <= 0, this.dead && this.clearHits(), this.lastHealthPool = KF, this.maxHealth = IF, this.uA = FF > 0 ? FF / IF : 1, this.drawLow()
      }
      onHurt(FF, cF) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const IF = Math.min(1, this.takeDamageFrac(cF) / .3);
        null !== FF && this.parts.arcs && this.showArc(FF, IF), this.parts.edgeGlow && this.flashEdge(null === FF ? null : FF - this.cameraHeading, .4 + .6 * IF)
      }
      takeDamageFrac(FF) {
        if (void 0 !== FF && this.maxHealth) return FF / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: cF
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, cF
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const FF = oF((AF - this.uA) / .25),
          cF = oF((uF - this.uA) / .15000000000000002),
          IF = this.uA < AF;
        this.lowLayer.classList.toggle("Active", IF), this.lowLayer.classList.toggle("Critical", this.uA < uF), this.lowLayer.style.opacity = String(IF ? .55 + .3 * FF + .15 * cF : 0)
      }
      showArc(FF, cF) {
        var IF, KF;
        if (!this.arcLayer) return;
        let sF = this.arcs.find((cF => bF(cF.direction, FF) < .6));
        if (!sF) {
          const cF = document.createElement("div");
          cF.className = "DamageFeedbackArc", cF.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(cF), sF = {
            element: cF,
            direction: FF,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sF)
        }
        sF.direction = FF, this.drawArcAngle(sF);
        const AF = sF.fade ? Number(getComputedStyle(sF.element).opacity) : 0;
        null === (IF = sF.fade) || void 0 === IF || IF.cancel(), null === (KF = sF.pop) || void 0 === KF || KF.cancel(), sF.element.style.opacity = "1";
        const uF = sF.element.animate([{
          opacity: AF
        }, {
          opacity: 1
        }], 144);
        sF.fade = uF, sF.pop = sF.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * cF
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const iF = sF;
        uF.onfinish = () => {
          if (iF.fade !== uF) return;
          const FF = iF.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          FF.startTime = uF.startTime, iF.fade = FF, FF.onfinish = () => {
            iF.fade === FF && (iF.element.remove(), rF(this.arcs, iF))
          }
        }
      }
      drawArcAngle(FF) {
        const cF = FF.direction - this.cameraHeading;
        (null === FF.drawnAngle || Math.abs(cF - FF.drawnAngle) > .005) && (FF.drawnAngle = cF, FF.element.style.rotate = `${cF}rad`)
      }
      flashEdge(FF, cF) {
        var IF, KF, sF;
        if (!this.root) return;
        let AF = this.flashes.find((cF => null === cF.angle || null === FF ? cF.angle === FF : bF(cF.angle, FF) < .5));
        if (!AF) {
          const cF = document.createElement("div");
          cF.className = "DamageFeedbackFlash";
          const IF = cF.appendChild(document.createElement("div"));
          IF.className = "DamageFeedbackFlashGlow", this.root.insertBefore(cF, this.arcLayer), AF = {
            element: cF,
            glow: IF,
            angle: FF,
            level: 0,
            animation: null
          }, this.flashes.push(AF)
        }
        const uF = null === (IF = AF.animation) || void 0 === IF || null === (KF = IF.effect) || void 0 === KF ? void 0 : KF.getComputedTiming().progress,
          iF = null === uF || void 0 === uF ? 0 : AF.level * (1 - uF);
        AF.level = Math.min(1, Math.max(cF, iF + .6 * cF)), AF.angle = FF;
        const {
          x: oF,
          y: GF,
          rx: kF,
          ry: QF
        } = function(FF, cF) {
          const IF = window.innerWidth,
            KF = window.innerHeight;
          if (null === FF) return {
            x: IF / 2,
            y: KF / 2,
            rx: 0,
            ry: 0
          };
          const sF = Math.sin(FF),
            AF = -Math.cos(FF),
            uF = IF / 2 / Math.max(1e-6, Math.abs(sF)),
            iF = KF / 2 / Math.max(1e-6, Math.abs(AF)),
            bF = Math.min(uF, iF),
            oF = Math.round(IF / 2 + sF * bF),
            rF = Math.round(KF / 2 + AF * bF),
            GF = KF / 100 * (.85 + .25 * cF),
            kF = uF <= iF,
            QF = Math.round((kF ? 30 : 74) * GF),
            YF = Math.round((kF ? 58 : 26) * GF);
          return {
            x: oF,
            y: rF,
            rx: QF,
            ry: YF
          }
        }(FF, AF.level), {
          style: YF
        } = AF.glow;
        AF.glow.classList.toggle("Everywhere", null === FF), YF.setProperty("--glowX", `${oF}px`), YF.setProperty("--glowY", `${GF}px`), YF.setProperty("--glowRx", `${kF}px`), YF.setProperty("--glowRy", `${QF}px`), AF.element.style.transformOrigin = `${oF}px ${GF}px`, null === (sF = AF.animation) || void 0 === sF || sF.cancel();
        const zF = AF.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: AF.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * AF.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * AF.level
        });
        AF.animation = zF;
        const BF = AF;
        zF.onfinish = () => {
          BF.animation === zF && (BF.element.remove(), rF(this.flashes, BF))
        }
      }
      clearHits() {
        for (const KF of this.arcs) {
          var FF, cF;
          null === (FF = KF.fade) || void 0 === FF || FF.cancel(), KF.fade = null, null === (cF = KF.pop) || void 0 === cF || cF.cancel(), KF.element.remove()
        }
        this.arcs.length = 0;
        for (const KF of this.flashes) {
          var IF;
          null === (IF = KF.animation) || void 0 === IF || IF.cancel(), KF.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function bF(FF, cF) {
      return Math.abs(Math.atan2(Math.sin(FF - cF), Math.cos(FF - cF)))
    }

    function oF(FF) {
      return Math.max(0, Math.min(1, FF))
    }

    function rF(FF, cF) {
      const IF = FF.indexOf(cF); - 1 !== IF && FF.splice(IF, 1)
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
  8246: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    const KF = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function sF(FF) {
      return null === KF ? Array.from(FF) : Array.from(KF.segment(FF), (FF => {
        let {
          segment: cF
        } = FF;
        return cF
      }))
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
  40040: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = {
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
for (const FF in modules) Object.freeze(modules[FF]);