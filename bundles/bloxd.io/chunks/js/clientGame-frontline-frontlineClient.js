export const id = 18;
export const ids = [18];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  38239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      h: () => xJ,
      i: () => FJ,
      k: () => iJ,
      o: () => CJ
    });
    var eJ = cJ(45),
      sJ = cJ(4417),
      nJ = cJ(3608),
      WJ = cJ(18);
    const PJ = 8,
      xJ = "InGameHeaderContainer",
      FJ = "TopRightElements";

    function iJ(JJ) {
      const [ZJ] = (0, sJ.b)(), [cJ, nJ] = (0, eJ.useState)(!1);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const ZJ = document.querySelector(`.${xJ}`),
          cJ = document.querySelector(`.${FJ}`),
          eJ = () => {
            const eJ = JJ.getBoundingClientRect(),
              sJ = ZJ ? ZJ.getBoundingClientRect().right : 0,
              WJ = cJ ? cJ.getBoundingClientRect().left : window.innerWidth,
              xJ = eJ.left < sJ + PJ,
              FJ = eJ.right > WJ - PJ;
            nJ(xJ || FJ)
          };
        eJ();
        const sJ = new ResizeObserver(eJ);
        return sJ.observe(JJ), ZJ && sJ.observe(ZJ), cJ && sJ.observe(cJ), () => {
          sJ.disconnect()
        }
      }), [JJ, ZJ]), cJ
    }
    const hJ = `.InGameUi .${xJ}`,
      SJ = [hJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      RJ = 1e3;

    function CJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : JJ,
        cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [sJ, xJ] = (0, eJ.useState)(null);
      return (0, eJ.useLayoutEffect)((() => {
        if (!JJ) return;
        const eJ = new ResizeObserver((() => {
          FJ()
        }));
        eJ.observe(JJ), ZJ && ZJ !== JJ && eJ.observe(ZJ);
        let sJ = [];

        function FJ() {
          var nJ, WJ, FJ;
          const iJ = JJ.getBoundingClientRect(),
            RJ = function() {
              const JJ = SJ.map((JJ => document.querySelector(JJ))).filter((JJ => null !== JJ));
              for (const ZJ of JJ) sJ.includes(ZJ) || eJ.observe(ZJ);
              for (const ZJ of sJ) JJ.includes(ZJ) || eJ.unobserve(ZJ);
              return sJ = JJ, JJ
            }(),
            CJ = RJ.filter((JJ => {
              const ZJ = JJ.getBoundingClientRect();
              return ZJ.width > 0 && ZJ.height > 0 && iJ.left < ZJ.right + PJ && iJ.right > ZJ.left - PJ
            }));
          if (0 === CJ.length && !cJ) return void xJ(null);
          const tJ = RJ.find((JJ => JJ.matches(hJ))),
            gJ = Math.max(null !== (nJ = null === tJ || void 0 === tJ ? void 0 : tJ.getBoundingClientRect().bottom) && void 0 !== nJ ? nJ : 0, ...CJ.map((JJ => JJ.getBoundingClientRect().bottom))),
            pJ = null !== (WJ = null === ZJ || void 0 === ZJ || null === (FJ = ZJ.offsetParent) || void 0 === FJ ? void 0 : FJ.getBoundingClientRect().top) && void 0 !== WJ ? WJ : 0;
          xJ(Math.ceil(gJ + PJ / 2) - Math.round(pJ))
        }
        const iJ = setInterval(FJ, RJ);
        FJ(), window.addEventListener("resize", FJ);
        const CJ = (0, WJ.k)(nJ.f, FJ);
        return () => {
          eJ.disconnect(), clearInterval(iJ), window.removeEventListener("resize", FJ), CJ()
        }
      }), [JJ, ZJ, cJ]), sJ
    }
  },
  38197: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => WJ,
      e: () => sJ,
      h: () => nJ
    });
    var eJ = cJ(45);

    function sJ(JJ) {
      return PJ(JJ, xJ)
    }

    function nJ(JJ) {
      return PJ(JJ, FJ)
    }

    function WJ(JJ) {
      return `${Math.floor(JJ/60)}:${String(JJ%60).padStart(2,"0")}`
    }

    function PJ(JJ, ZJ) {
      const [, cJ] = (0, eJ.useState)(null);
      return (0, eJ.useEffect)((() => {
        if (0 === JJ) return;
        const eJ = window.setInterval((() => {
          const eJ = ZJ(JJ);
          cJ((ZJ => (null === ZJ || void 0 === ZJ ? void 0 : ZJ.endsAt) === JJ && ZJ.value === eJ ? ZJ : {
            endsAt: JJ,
            value: eJ
          }))
        }), 250);
        return () => {
          window.clearInterval(eJ)
        }
      }), [JJ, ZJ]), ZJ(JJ)
    }

    function xJ(JJ) {
      return (JJ - performance.now()) / 1e3
    }

    function FJ(JJ) {
      return Math.max(0, Math.ceil(xJ(JJ)))
    }
  },
  38232: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    const eJ = [{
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

    function sJ(JJ, ZJ, cJ) {
      const sJ = Math.abs(JJ - ZJ),
        nJ = Date.now() - cJ;
      for (const WJ of eJ)
        if (JJ < WJ.maxDist) return sJ >= WJ.hardUpdateDist || nJ > WJ.timeBetweenSoftChecks && sJ >= WJ.softUpdateDist;
      return !1
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  40054: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ) {
      var eJ;
      const {
        width: sJ,
        height: nJ
      } = cJ, WJ = null !== (eJ = JJ.text) && void 0 !== eJ ? eJ : JJ, PJ = (WJ.x / 100 - .5) * sJ, xJ = (WJ.y / 100 - .5) * nJ, FJ = sJ / 2 - ZJ.x;
      if (null !== JJ.text && Math.abs(PJ) <= FJ && xJ >= ZJ.top - nJ / 2 && xJ <= nJ / 2 - ZJ.bottom) return {
        x: WJ.x,
        y: WJ.y
      };
      const iJ = Math.min(0 === PJ ? 1 / 0 : FJ / Math.abs(PJ), xJ > 0 ? (nJ / 2 - ZJ.bottom) / xJ : xJ < 0 ? (ZJ.top - nJ / 2) / xJ : 1 / 0);
      return !Number.isFinite(iJ) || iJ < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + PJ * iJ / sJ * 100,
        y: 50 + xJ * iJ / nJ * 100
      }
    }
    cJ.d(ZJ, {
      d: () => eJ
    })
  },
  41104: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    const eJ = 1e3;

    function sJ(JJ, ZJ) {
      const cJ = performance.now() + JJ;
      return 0 !== ZJ && Math.abs(cJ - ZJ) < eJ ? ZJ : cJ
    }
  },
  41109: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => xJ
    });
    var eJ = cJ(38232),
      sJ = cJ(1201),
      nJ = cJ(1278),
      WJ = cJ(39994),
      PJ = cJ(40054);
    class xJ {
      constructor(JJ, ZJ) {
        var cJ;
        this.classes = JJ, this.distanceKey = ZJ, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.KC = !1, this.mq = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mq), null === (cJ = window.visualViewport) || void 0 === cJ || cJ.addEventListener("resize", this.mq)
      }
      bindMarker(JJ) {
        const ZJ = this.refs.get(JJ);
        if (ZJ) return ZJ;
        const cJ = ZJ => {
          var eJ;
          null === (eJ = this.markers.get(JJ)) || void 0 === eJ || eJ.stopObserving(), this.markers.delete(JJ), ZJ && !this.KC ? (this.markers.set(JJ, this.mount(ZJ)), this.refs.set(JJ, cJ)) : this.refs.delete(JJ)
        };
        return this.refs.set(JJ, cJ), cJ
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(JJ) {
        this.render = JJ
      }
      update(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.markers.get(JJ);
        nJ && (nJ.target ??= [0, 0, 0], nJ.target[0] = ZJ, nJ.target[1] = cJ, nJ.target[2] = eJ, this.place(nJ), this.BZ(nJ, sJ && Math.hypot(ZJ - sJ[0], cJ - sJ[1], eJ - sJ[2])))
      }
      dispose() {
        var JJ;
        this.KC = !0, window.removeEventListener("resize", this.mq), null === (JJ = window.visualViewport) || void 0 === JJ || JJ.removeEventListener("resize", this.mq);
        for (const ZJ of this.markers.values()) ZJ.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(JJ) {
        const {
          render: ZJ,
          viewport: cJ
        } = this;
        if (!ZJ || !JJ.target) return;
        const eJ = (50 - ZJ.screenBandPct.y) / 100 * cJ.height,
          sJ = {
            x: JJ.halfSize.width + 8,
            top: JJ.halfSize.height + 8,
            bottom: JJ.halfSize.height + JJ.labelsBelow + eJ
          },
          nJ = ZJ.projectWorldPosToViewport(JJ.target),
          xJ = null !== nJ && void 0 !== nJ ? nJ : ZJ.projectWorldPosToScreenPos(JJ.target),
          FJ = (0, PJ.d)({
            x: xJ.x,
            y: xJ.y,
            text: nJ
          }, sJ, cJ);
        (0, WJ.b)(JJ.root, Math.round(100 * FJ.x) / 100, Math.round(100 * FJ.y) / 100)
      }
      BZ(JJ, ZJ) {
        if (null === ZJ) return void(null !== JJ.metres && (JJ.metres = null, JJ.distance.textContent = ""));
        const cJ = Date.now();
        (null === JJ.metres || (0, eJ.b)(ZJ, JJ.metres, JJ.metresShownAt)) && (JJ.metres = Math.round(ZJ), JJ.metresShownAt = cJ, JJ.distance.textContent = (0, sJ.t)(nJ.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(JJ.metres)
        }))
      }
      mount(JJ) {
        const ZJ = {
            root: JJ,
            distance: JJ.querySelector(`.${this.classes.distance}`),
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
          cJ = JJ.querySelector(`.${this.classes.labels}`),
          eJ = new ResizeObserver((() => {
            ZJ.halfSize = {
              width: Math.max(JJ.offsetWidth, cJ.offsetWidth) / 2,
              height: JJ.offsetHeight / 2
            }, ZJ.labelsBelow = cJ.offsetTop + cJ.offsetHeight - JJ.offsetHeight, this.place(ZJ)
          }));
        return eJ.observe(JJ, {
          box: "border-box"
        }), eJ.observe(cJ, {
          box: "border-box"
        }), ZJ.stopObserving = () => {
          eJ.disconnect()
        }, ZJ
      }
    }
  },
  41093: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => FZ
    });
    const eJ = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back"];
    var sJ = cJ(45),
      nJ = cJ(3511),
      WJ = cJ(41096),
      PJ = cJ(38521),
      xJ = cJ(38205),
      FJ = cJ(1880),
      iJ = cJ(18);
    const hJ = {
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
    const SJ = 32;

    function RJ(JJ, ZJ, cJ, eJ) {
      return {
        tag: "line",
        attrs: {
          x1: JJ,
          y1: ZJ,
          x2: cJ,
          y2: eJ,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function CJ(JJ) {
      return {
        tag: "circle",
        attrs: {
          cx: SJ,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SJ,
          r: JJ,
          class: "Fill"
        }
      }
    }

    function tJ(JJ, ZJ) {
      return {
        tag: "path",
        attrs: {
          d: JJ,
          "stroke-width": ZJ
        }
      }
    }

    function gJ(JJ, ZJ, cJ) {
      return {
        tag: "circle",
        attrs: {
          cx: SJ,
          cy: SJ,
          r: JJ,
          "stroke-width": ZJ,
          class: cJ
        }
      }
    }

    function pJ(JJ, ZJ, cJ) {
      return {
        tag: "text",
        attrs: {
          x: JJ,
          y: ZJ,
          class: "Fill Label"
        },
        text: cJ
      }
    }
    const qJ = {
      pistol: JJ => [RJ(SJ, SJ - JJ - 5, SJ, SJ - JJ), RJ(SJ - JJ - 5, SJ, SJ - JJ, SJ), RJ(SJ + JJ, SJ, SJ + JJ + 5, SJ), CJ(1.4)],
      rifle: JJ => [RJ(SJ, SJ - JJ - 8, SJ, SJ - JJ), RJ(SJ, SJ + JJ, SJ, SJ + JJ + 8), RJ(SJ - JJ - 8, SJ, SJ - JJ, SJ), RJ(SJ + JJ, SJ, SJ + JJ + 8, SJ), CJ(1)],
      smg: JJ => {
        const ZJ = Math.PI / 2,
          cJ = [];
        for (let WJ = 0; WJ < 4; WJ++) cJ.push((sJ = WJ * ZJ + .35, nJ = (WJ + 1) * ZJ - .35, tJ(`M${SJ+(eJ=6+JJ)*Math.cos(sJ)} ${SJ+eJ*Math.sin(sJ)} A${eJ} ${eJ} 0 0 1 ${SJ+eJ*Math.cos(nJ)} ${SJ+eJ*Math.sin(nJ)}`, 2)));
        var eJ, sJ, nJ;
        return [...cJ, CJ(1.4)]
      },
      shotgun: JJ => [gJ(JJ, 3, "Ring Outline"), gJ(JJ, 1.5, "Ring")],
      marksman: JJ => [tJ(`M${26-JJ/2} ${39+JJ/2} L32 33 L${38+JJ/2} ${39+JJ/2}`, 2), RJ(14 - JJ, SJ, 24 - JJ, SJ, 1.5), RJ(40 + JJ, SJ, 50 + JJ, SJ, 1.5), RJ(14 - JJ, 30, 14 - JJ, 34, 1.5), RJ(50 + JJ, 30, 50 + JJ, 34, 1.5)],
      machineGun: JJ => {
        const ZJ = 10 + JJ,
          cJ = [];
        for (const [eJ, sJ] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) cJ.push(tJ(`M${SJ+eJ*ZJ} ${SJ+sJ*(ZJ-5)} L${SJ+eJ*ZJ} ${SJ+sJ*ZJ} L${SJ+eJ*(ZJ-5)} ${SJ+sJ*ZJ}`, 2));
        return [...cJ, RJ(SJ, 28, SJ, 36, 1.5), RJ(28, SJ, 36, SJ, 1.5)]
      },
      launcher: () => [RJ(14, 30, 50, 30, 1.5), RJ(SJ, 24, SJ, 52, 1.5), RJ(28, 38, 36, 38, 1.5), RJ(29, 44, 35, 44, 1.5), RJ(30, 50, 34, 50, 1.5), pJ(38, 40, "100"), pJ(37, 46, "200"), CJ(1.4, 30)],
      melee: () => [tJ("M32 26 L38 32 L32 38 L26 32 Z", 1.5), CJ(1.2)],
      throwable: () => [CJ(1.6)]
    };

    function jJ(JJ) {
      let {
        tag: ZJ,
        attrs: cJ,
        text: eJ
      } = JJ, sJ = `<${ZJ}`;
      for (const [nJ, WJ] of Object.entries(cJ)) sJ += ` ${nJ}="${WJ}"`;
      return void 0 === eJ ? `${sJ}/>` : `${sJ}>${eJ}</${ZJ}>`
    }
    class IJ {
      constructor(JJ, ZJ) {
        this.api = JJ, this.localPlayerId = ZJ, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = JJ => {
          this.element = JJ, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, JJ && !this.enabled && (JJ.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, FJ.getRemInPx)()))
        }, this.tokens = [iJ.j.subscribe("aimingOverlay", (JJ => {
          this.sniperOverlay = "sniper" === JJ
        })), iJ.j.subscribe("mouseState", (JJ => {
          let {
            isDown: ZJ
          } = JJ;
          this.mouseDown = ZJ
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      Xw(JJ) {
        JJ !== this.enabled && (this.enabled = JJ, this.drawnVisible = null, JJ || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(JJ, ZJ) {
        var cJ, eJ;
        if (!this.enabled) return;
        const {
          api: sJ
        } = this, nJ = sJ.isAlive(this.localPlayerId) && null !== (cJ = null === (eJ = sJ.EcJ(this.localPlayerId)) || void 0 === eJ ? void 0 : eJ.name) && void 0 !== cJ ? cJ : null, WJ = (PJ = nJ) && hJ[PJ] || null;
        var PJ;
        if (this.setOwnsCrosshair(null !== WJ), !this.element) return;
        const xJ = sJ.getHeldGunInaccuracy(),
          FJ = null !== xJ,
          iJ = null !== WJ && !this.sniperOverlay && sJ.isCrosshairShown();
        if (iJ !== this.drawnVisible && (this.drawnVisible = iJ, this.element.style.display = iJ ? "block" : "none"), !iJ) return;
        const SJ = FJ ? function(JJ) {
            return "launcher" === JJ || "melee" === JJ || "throwable" === JJ ? "none" : "shotgun" === JJ ? "cone" : "offset"
          }(WJ) : "none",
          RJ = null !== xJ && void 0 !== xJ ? xJ : 0;
        "cone" === SJ ? this.drawCone(WJ, this.coneRadiusVh(RJ, ZJ) * this.gapPerVh, JJ) : (this.coneDrawn = !1, this.draw(WJ, "none" === SJ ? 2 : this.offsetGap(RJ)));
        const CJ = !FJ && this.mouseDown;
        CJ !== this.drawnPressed && (this.drawnPressed = CJ, this.element.classList.toggle("Pressed", CJ))
      }
      dispose() {
        for (const JJ of this.tokens) iJ.j.unsubscribe(JJ);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(JJ, ZJ) {
        var cJ, eJ;
        JJ !== this.drawnFamily ? (this.drawnFamily = JJ, this.drawnGap = ZJ, this.element.innerHTML = function(JJ, ZJ) {
          return `<svg viewBox="0 0 64 64">${qJ[JJ](ZJ).map(jJ).join("")}</svg>`
        }(JJ, ZJ), this.shapes = Array.from(null !== (cJ = null === (eJ = this.element.firstElementChild) || void 0 === eJ ? void 0 : eJ.children) && void 0 !== cJ ? cJ : [])) : ZJ !== this.drawnGap && (this.drawnGap = ZJ, function(JJ, ZJ, cJ) {
          const eJ = qJ[ZJ](cJ);
          for (let sJ = 0; sJ < eJ.length; sJ++)
            for (const [ZJ, cJ] of Object.entries(eJ[sJ].attrs)) {
              const eJ = String(cJ);
              JJ[sJ].getAttribute(ZJ) !== eJ && JJ[sJ].setAttribute(ZJ, eJ)
            }
        }(this.shapes, JJ, ZJ))
      }
      drawCone(JJ, ZJ, cJ) {
        JJ === this.drawnFamily && this.coneDrawn ? this.shownRadius += (ZJ - this.shownRadius) * (1 - Math.exp(-cJ / 80)) : this.shownRadius = ZJ, this.coneDrawn = !0, this.draw(JJ, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(JJ, ZJ) {
        if (!(ZJ > 0)) return 1;
        const cJ = JJ * PJ.f / 2;
        return Math.max(50 * Math.tan(cJ) / ZJ, 1)
      }
      offsetGap(JJ) {
        const ZJ = 2 + ((0, xJ.h)(JJ) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * ZJ) / 2)
      }
      setOwnsCrosshair(JJ) {
        JJ !== this.ownsCrosshair && (this.ownsCrosshair = JJ, document.body.classList.toggle("FrontlineCustomCrosshair", JJ))
      }
    }
    var wJ = cJ(1116),
      LJ = cJ.n(wJ),
      AJ = cJ(38177),
      bJ = cJ(38239),
      EJ = cJ(1201),
      HJ = cJ(1532),
      aJ = cJ(38197),
      vJ = cJ(41101),
      zJ = cJ(41104);
    const QJ = "frontlineHudChanged",
      VJ = "frontlineScoreboardChanged";
    class GJ {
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
      yh(JJ) {
        this.wire = JJ, iJ.j.ph(QJ, JJ, !0)
      }
      receiveScoreboard(JJ) {
        const ZJ = "scoreboard" === JJ[0] ? (0, zJ.e)(JJ[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: JJ,
          endsAt: ZJ
        }, iJ.j.ph(VJ, this.scoreboard, !0)
      }
    }
    var kJ = cJ(1317);
    const dJ = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function MJ(JJ) {
      let {
        className: ZJ,
        point: cJ
      } = JJ;
      const [eJ, sJ, nJ, WJ, PJ, xJ] = cJ;
      return (0, kJ.jsxs)("div", {
        className: LJ()(ZJ, `Owner-${sJ||"None"}`, `Leader-${WJ||"None"}`, {
          Contested: PJ,
          Here: xJ
        }),
        children: [(0, kJ.jsx)("span", {
          className: "FrontlinePointLetter",
          children: eJ
        }), (0, kJ.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${nJ}%`
          }
        })]
      })
    }
    const YJ = (0, sJ.memo)((function(JJ) {
        let {
          points: ZJ,
          markers: cJ
        } = JJ;
        const {
          t: eJ
        } = (0, EJ.y)();
        return ZJ ? (0, kJ.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: ZJ.map((JJ => {
            const [ZJ, , , , , , , sJ] = JJ;
            return (0, kJ.jsxs)("div", {
              ref: cJ.points.bindMarker(ZJ),
              className: "FrontlinePointMarker",
              children: [(0, kJ.jsx)(MJ, {
                className: "FrontlinePointMarkerTile",
                point: JJ
              }), (0, kJ.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [sJ && (0, kJ.jsx)("span", {
                  className: LJ()("FrontlinePointMarkerHomeTurf", `Team-${sJ}`),
                  children: eJ("frontlineHud:homeTurf", {
                    team: eJ(dJ[sJ])
                  })
                }), (0, kJ.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, ZJ)
          }))
        }) : null
      })),
      uJ = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      OJ = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function KJ(JJ) {
      let {
        hud: ZJ,
        crosshair: cJ,
        damage: eJ,
        markers: sJ
      } = JJ;
      const nJ = (0, HJ.h)(QJ, ZJ.getWire()),
        WJ = (0, HJ.h)(VJ, ZJ.getScoreboard());
      return (0, kJ.jsxs)(kJ.Fragment, {
        children: [(0, kJ.jsx)(vJ.e, {
          controller: eJ
        }), (0, kJ.jsx)(YJ, {
          points: "scoreboard" === WJ.wire[0] ? WJ.wire[6] : null,
          markers: sJ
        }), (0, kJ.jsx)(NJ, {
          view: WJ
        }), (0, kJ.jsx)("div", {
          className: "FrontlineReticle",
          ref: cJ.bindElement
        }), (0, kJ.jsx)(AJ.g, {
          children: (0, kJ.jsx)(lJ, {
            wire: nJ
          })
        })]
      })
    }
    const lJ = (0, sJ.memo)((function(JJ) {
        let {
          wire: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, EJ.y)();
        if ("capture" === ZJ[0]) {
          const [, JJ, eJ, sJ, nJ, WJ, PJ] = ZJ, xJ = Math.round(sJ / 100 * 24);
          return (0, kJ.jsxs)("div", {
            className: LJ()("FrontlinePlate", `Status-${eJ}`, `Leader-${nJ||"None"}`),
            children: [(0, kJ.jsx)(rJ, {}), (0, kJ.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, kJ.jsx)("span", {
                className: "FrontlineObjective",
                children: JJ
              }), (0, kJ.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, kJ.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: cJ("frontlineHud:objective", {
                    point: JJ,
                    friendly: WJ,
                    enemy: PJ
                  })
                }), (0, kJ.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: cJ(uJ[eJ])
                })]
              }), (0, kJ.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(sJ).padStart(3, "0"), (0, kJ.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, kJ.jsx)(DJ, {
              segments: 24,
              lit: xJ
            })]
          })
        }
        if ("alert" === ZJ[0]) {
          const [, JJ, eJ, sJ] = ZJ;
          return (0, kJ.jsxs)("div", {
            className: LJ()("FrontlinePlate", "FrontlineAlert", `Tone-${sJ}`),
            children: [(0, kJ.jsx)(rJ, {}), (0, kJ.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: cJ(OJ[JJ])
            }), (0, kJ.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: eJ
            })]
          })
        }
        return null
      })),
      NJ = (0, sJ.memo)((function(JJ) {
        let {
          view: ZJ
        } = JJ;
        const {
          t: cJ
        } = (0, EJ.y)(), eJ = (0, sJ.useRef)(null), nJ = function(JJ, ZJ) {
          const [cJ, eJ] = (0, sJ.useState)(!1);
          return (0, sJ.useLayoutEffect)((() => {
            const ZJ = JJ.current;
            if (!ZJ) return;
            const cJ = document.querySelector(`.${bJ.h}`),
              sJ = document.querySelector(`.${bJ.i}`),
              nJ = () => {
                var JJ;
                const nJ = ZJ.querySelector(".FrontlineTeamTrack"),
                  WJ = (0, FJ.getRemInPx)(),
                  PJ = ZJ.getBoundingClientRect().width - 2 * (null !== (JJ = null === nJ || void 0 === nJ ? void 0 : nJ.getBoundingClientRect().width) && void 0 !== JJ ? JJ : 0),
                  xJ = window.innerWidth / 2,
                  iJ = cJ ? cJ.getBoundingClientRect().right : 0,
                  hJ = sJ ? sJ.getBoundingClientRect().left : window.innerWidth,
                  SJ = Math.min(xJ - iJ, hJ - xJ) - bJ.e - PJ / 2,
                  RJ = SJ < 6 * WJ,
                  CJ = RJ ? (window.innerWidth - PJ) / 2 - bJ.e : SJ;
                ZJ.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(CJ,14*WJ)))}px`), eJ(RJ)
              };
            nJ();
            const WJ = new ResizeObserver(nJ);
            for (const JJ of [ZJ, cJ, sJ]) JJ && WJ.observe(JJ);
            return window.addEventListener("resize", nJ), () => {
              WJ.disconnect(), window.removeEventListener("resize", nJ)
            }
          }), [JJ, ZJ]), cJ
        }(eJ, "scoreboard" === ZJ.wire[0]);
        if ("scoreboard" !== ZJ.wire[0]) return null;
        const [, WJ, PJ, xJ, iJ, , hJ] = ZJ.wire, SJ = "Red" === WJ ? "Blue" : "Red";
        return (0, kJ.jsxs)("div", {
          className: LJ()("FrontlineScoreboardContainer", {
            Below: nJ
          }),
          children: [(0, kJ.jsxs)("div", {
            ref: eJ,
            className: "FrontlineScoreboard",
            children: [(0, kJ.jsx)(rJ, {}), (0, kJ.jsx)(yJ, {
              team: WJ,
              tickets: PJ,
              goal: iJ,
              side: "Friendly"
            }), (0, kJ.jsx)("div", {
              className: "FrontlinePoints",
              children: hJ.map((JJ => (0, kJ.jsx)(MJ, {
                className: "FrontlinePoint",
                point: JJ
              }, JJ[0])))
            }), (0, kJ.jsx)(yJ, {
              team: SJ,
              tickets: xJ,
              goal: iJ,
              side: "Enemy"
            })]
          }), (0, kJ.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, kJ.jsx)(BJ, {
              endsAt: ZJ.endsAt
            }), (0, kJ.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: cJ("frontlineHud:ticketGoal", {
                goal: iJ
              })
            })]
          })]
        })
      }));

    function yJ(JJ) {
      let {
        team: ZJ,
        tickets: cJ,
        goal: eJ,
        side: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, EJ.y)(), WJ = String(cJ).padStart(3, "0"), PJ = WJ.search(/[1-9]/), xJ = -1 === PJ ? WJ : WJ.slice(0, PJ), FJ = Math.min(20, Math.floor(cJ / eJ * 20));
      return (0, kJ.jsxs)("div", {
        className: LJ()("FrontlineTeamScore", sJ, `Team-${ZJ}`),
        children: [(0, kJ.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, kJ.jsx)("span", {
            className: "Lead",
            children: xJ
          }), -1 !== PJ && WJ.slice(PJ)]
        }), (0, kJ.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, kJ.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: nJ(dJ[ZJ])
          }), (0, kJ.jsx)(DJ, {
            segments: 20,
            lit: FJ
          })]
        })]
      })
    }

    function DJ(JJ) {
      let {
        segments: ZJ,
        lit: cJ
      } = JJ;
      return (0, kJ.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: ZJ
        }, ((JJ, ZJ) => (0, kJ.jsx)("i", {
          className: LJ()({
            Lit: ZJ < cJ
          })
        }, ZJ)))
      })
    }

    function BJ(JJ) {
      let {
        endsAt: ZJ
      } = JJ;
      const cJ = (0, aJ.h)(ZJ);
      return (0, kJ.jsx)("div", {
        className: LJ()("FrontlineClock", {
          Urgent: cJ <= 60
        }),
        children: (0, aJ.c)(cJ)
      })
    }

    function rJ() {
      return (0, kJ.jsxs)(kJ.Fragment, {
        children: [(0, kJ.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, kJ.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var mJ = cJ(41109);
    class fJ {
      constructor(JJ) {
        this.hud = JJ, this.points = new mJ.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(JJ, ZJ) {
        this.points.setRender(JJ);
        const cJ = this.hud.getScoreboard().wire;
        if ("scoreboard" === cJ[0] && this.points.hasMarkers())
          for (const [eJ, , , , , , sJ] of cJ[6]) sJ && this.points.update(eJ, sJ[0], sJ[1] + 2.5, sJ[2], ZJ)
      }
    }
    var XJ = cJ(7514),
      UJ = cJ(3800);
    const TJ = "frontlineRoundEndChanged";
    class oJ {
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
      yh(JJ) {
        const ZJ = "roundEnd" === JJ[0] ? performance.now() + JJ[5] : 0;
        this.view = {
          wire: JJ,
          key: this.view.key + 1,
          endsAt: ZJ
        }, iJ.j.ph(TJ, this.view, !0)
      }
    }
    var JZ = cJ(3091);
    const ZZ = (0, sJ.lazy)((() => (0, UJ.e)(Promise.all([cJ.e(267), cJ.e(229)]).then((() => cJ(54352))), (JJ => JJ.FrontlineMvpLineup)))),
      cZ = [4800, 4e3, 3200],
      eZ = [1, 0, 2],
      sZ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      nZ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function WZ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, HJ.h)(TJ, ZJ.getView()),
        eJ = (0, aJ.e)(cJ.endsAt);
      return "roundEnd" !== cJ.wire[0] || 1e3 * eJ < -2e3 ? null : (0, kJ.jsx)(PZ, {
        wire: cJ.wire,
        secondsLeft: Math.max(0, Math.ceil(eJ))
      }, cJ.key)
    }
    const PZ = (0, sJ.memo)((function(JJ) {
      let {
        wire: ZJ,
        secondsLeft: cJ
      } = JJ;
      const {
        t: nJ
      } = (0, EJ.y)();
      (0, sJ.useEffect)((() => (0, JZ.f)()), []);
      const [, WJ, PJ, xJ, FJ, , iJ, hJ] = ZJ, SJ = (0, sJ.useMemo)((() => eZ.filter((JJ => JJ < hJ.length))), [hJ]), RJ = (0, sJ.useMemo)((() => SJ.map((JJ => {
        const [, , , , , ZJ, cJ] = hJ[JJ];
        return {
          cosmetics: eJ.map(((JJ, cJ) => [JJ, ZJ[cJ]])),
          size: 0 === JJ ? 1.15 : .85,
          heldGun: {
            name: cJ,
            aimed: 0 === JJ
          },
          showAfterMs: cZ[JJ]
        }
      }))), [hJ, SJ]);
      return (0, kJ.jsxs)("div", {
        className: LJ()("FrontlineRoundEnd", `Result-${WJ}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, kJ.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, kJ.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, kJ.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, kJ.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, kJ.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (CJ = nJ(sZ[WJ]), /\p{Script=Arabic}/u.test(CJ) ? [CJ] : (0, XJ.b)(CJ)).map(((JJ, ZJ) => (0, kJ.jsx)("span", {
              style: {
                "--letter": ZJ
              },
              children: JJ
            }, ZJ)))]
          }), (0, kJ.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [PJ && "victory" === WJ && (0, kJ.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: nJ("frontlineRoundEnd:comeback")
            }), (0, kJ.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, kJ.jsx)("b", {
                className: "Friendly",
                children: xJ
              }), " \u2013 ", (0, kJ.jsx)("b", {
                className: "Enemy",
                children: FJ
              })]
            })]
          })]
        }), SJ.length > 0 && (0, kJ.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": SJ.length
          },
          children: [(0, kJ.jsx)(sJ.Suspense, {
            fallback: null,
            children: (0, kJ.jsx)(ZZ, {
              className: "FrontlineRoundEndLineup",
              players: RJ
            })
          }), SJ.map((JJ => (0, kJ.jsx)(xZ, {
            mvp: hJ[JJ],
            place: JJ
          }, JJ)))]
        }), (0, kJ.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: nJ("frontlineRoundEnd:nextFront", {
            map: iJ,
            seconds: String(cJ)
          })
        })]
      });
      var CJ
    }));

    function xZ(JJ) {
      let {
        mvp: ZJ,
        place: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, EJ.y)(), [sJ, nJ, WJ, PJ, xJ] = ZJ, [FJ, iJ] = eJ(function(JJ, ZJ) {
        return 1 === ZJ && "damage" !== JJ ? `frontlineRoundEnd:${JJ}One` : `frontlineRoundEnd:${JJ}`
      }(WJ, PJ), {
        name: "\0",
        count: PJ.toLocaleString()
      }).split("\0");
      return (0, kJ.jsxs)("div", {
        className: LJ()("FrontlineMvpCard", `Place-${cJ+1}`, `Team-${nJ}`),
        style: {
          "--revealMs": `${cZ[cJ]}ms`
        },
        children: [(0, kJ.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, kJ.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, kJ.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: eJ(nZ[cJ])
        }), (0, kJ.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [FJ, (0, kJ.jsx)("span", {
            className: "FrontlineMvpName",
            children: sJ
          }), iJ]
        }), (0, kJ.jsx)("div", {
          className: "FrontlineMvpKit",
          children: xJ
        })]
      })
    }
    const FZ = function(JJ, ZJ, cJ, eJ) {
      let {
        localPlayerId: PJ
      } = eJ;
      const xJ = new GJ,
        FJ = new oJ;
      let iJ = null,
        hJ = null,
        SJ = null,
        RJ = null,
        CJ = null,
        tJ = [!1, !1];
      const gJ = () => {
        var JJ, ZJ;
        const [cJ, eJ] = tJ;
        null === (JJ = hJ) || void 0 === JJ || JJ.Xw(!cJ), null === (ZJ = SJ) || void 0 === ZJ || ZJ.Xw(!eJ)
      };
      return {
        onCreate: JJ => {
          iJ = JJ, hJ = new IJ(JJ, PJ), SJ = new WJ.c(JJ, PJ), RJ = new fJ(xJ), gJ(), CJ = (0, nJ.P)((0, sJ.createElement)(sJ.Fragment, null, (0, sJ.createElement)(KJ, {
            hud: xJ,
            crosshair: hJ,
            damage: SJ,
            markers: RJ
          }), (0, sJ.createElement)(WZ, {
            controller: FJ
          })))
        },
        onClose: () => {
          var JJ, ZJ, cJ, eJ;
          null === (JJ = CJ) || void 0 === JJ || JJ(), null === (ZJ = hJ) || void 0 === ZJ || ZJ.dispose(), hJ = null, null === (cJ = SJ) || void 0 === cJ || cJ.dispose(), SJ = null, null === (eJ = RJ) || void 0 === eJ || eJ.points.dispose(), RJ = null, iJ = null
        },
        onAfterRender: (JJ, ZJ) => {
          var cJ, eJ, sJ, nJ, WJ;
          null === (cJ = hJ) || void 0 === cJ || cJ.frame(JJ, ZJ.tanHalfFovY), null === (eJ = SJ) || void 0 === eJ || eJ.frame(ZJ.cameraHeading), null === (sJ = RJ) || void 0 === sJ || sJ.frame(ZJ, null !== (nJ = null === (WJ = iJ) || void 0 === WJ ? void 0 : WJ.getPositionView(PJ)) && void 0 !== nJ ? nJ : null)
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          "frontlineHud" === JJ ? xJ.yh(ZJ) : "frontlineScoreboard" === JJ ? xJ.receiveScoreboard(ZJ) : "frontlineRoundEnd" === JJ ? FJ.yh(ZJ) : "frontlinePrefs" === JJ && (tJ = ZJ, gJ())
        }
      }
    }
  },
  41101: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(45),
      sJ = cJ(1317);
    const nJ = (0, eJ.memo)((function(JJ) {
      let {
        controller: ZJ
      } = JJ;
      return (0, sJ.jsxs)("div", {
        className: "DamageFeedback",
        ref: ZJ.bindElement,
        children: [(0, sJ.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sJ.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sJ.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41096: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ
    });
    var eJ = cJ(18);
    const sJ = "DamageFeedbackArcsShown",
      nJ = .45,
      WJ = .2;
    class PJ {
      constructor(JJ, ZJ) {
        let {
          arcs: cJ = !0,
          edgeGlow: sJ = !0,
          lowHealthShade: nJ = !0,
          enabled: WJ = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = JJ, this.localPlayerId = ZJ, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Bs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = JJ => {
          var ZJ, cJ;
          this.clearHits(), this.root = JJ, this.lowLayer = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".DamageFeedbackLow")) && void 0 !== ZJ ? ZJ : null, this.arcLayer = null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.querySelector(".DamageFeedbackArcs")) && void 0 !== cJ ? cJ : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: cJ,
          edgeGlow: sJ,
          lowHealthShade: nJ
        }, this.enabled = WJ, this.token = eJ.j.subscribe("damagedByOtherPlayer", (JJ => {
          let {
            direction: ZJ,
            ys: cJ
          } = JJ;
          this.onHurt(ZJ, cJ)
        })), this.syncHealth(), this.showCustomDamage()
      }
      Xw(JJ) {
        JJ !== this.enabled && (this.enabled = JJ, this.showCustomDamage(), JJ || this.clearHits(), this.showRoot())
      }
      frame(JJ) {
        this.syncHealth(), this.cameraHeading = JJ;
        for (const ZJ of this.arcs) this.drawArcAngle(ZJ)
      }
      dispose() {
        eJ.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sJ)
      }
      showCustomDamage() {
        document.body.classList.toggle(sJ, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const JJ = this.api.getClientOption(this.localPlayerId, "_health"),
          ZJ = this.api.getClientOption(this.localPlayerId, "_shield"),
          cJ = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(JJ, this.readHealth) && Object.is(ZJ, this.readShield) && Object.is(cJ, this.readMaxHealth)) return;
        if (this.readHealth = JJ, this.readShield = ZJ, this.readMaxHealth = cJ, null === JJ || void 0 === JJ || !cJ) return this.lastHealthPool = null, this.maxHealth = null, this.Bs = 1, this.dead = !1, void this.drawLow();
        const eJ = JJ + (null !== ZJ && void 0 !== ZJ ? ZJ : 0);
        if (null !== this.lastHealthPool && eJ < this.lastHealthPool) {
          const JJ = performance.now(),
            ZJ = (this.lastHealthPool - eJ) / cJ;
          this.lastDrop = JJ - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + ZJ,
            at: this.lastDrop.at
          } : {
            frac: ZJ,
            at: JJ
          }
        }
        this.dead = JJ <= 0, this.dead && this.clearHits(), this.lastHealthPool = eJ, this.maxHealth = cJ, this.Bs = JJ > 0 ? JJ / cJ : 1, this.drawLow()
      }
      onHurt(JJ, ZJ) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const cJ = Math.min(1, this.takeDamageFrac(ZJ) / .3);
        null !== JJ && this.parts.arcs && this.showArc(JJ, cJ), this.parts.edgeGlow && this.flashEdge(null === JJ ? null : JJ - this.cameraHeading, .4 + .6 * cJ)
      }
      takeDamageFrac(JJ) {
        if (void 0 !== JJ && this.maxHealth) return JJ / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: ZJ
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, ZJ
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const JJ = FJ((nJ - this.Bs) / .25),
          ZJ = FJ((WJ - this.Bs) / .15000000000000002),
          cJ = this.Bs < nJ;
        this.lowLayer.classList.toggle("Active", cJ), this.lowLayer.classList.toggle("Critical", this.Bs < WJ), this.lowLayer.style.opacity = String(cJ ? .55 + .3 * JJ + .15 * ZJ : 0)
      }
      showArc(JJ, ZJ) {
        var cJ, eJ;
        if (!this.arcLayer) return;
        let sJ = this.arcs.find((ZJ => xJ(ZJ.direction, JJ) < .6));
        if (!sJ) {
          const ZJ = document.createElement("div");
          ZJ.className = "DamageFeedbackArc", ZJ.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(ZJ), sJ = {
            element: ZJ,
            direction: JJ,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sJ)
        }
        sJ.direction = JJ, this.drawArcAngle(sJ);
        const nJ = sJ.fade ? Number(getComputedStyle(sJ.element).opacity) : 0;
        null === (cJ = sJ.fade) || void 0 === cJ || cJ.cancel(), null === (eJ = sJ.pop) || void 0 === eJ || eJ.cancel(), sJ.element.style.opacity = "1";
        const WJ = sJ.element.animate([{
          opacity: nJ
        }, {
          opacity: 1
        }], 144);
        sJ.fade = WJ, sJ.pop = sJ.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * ZJ
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const PJ = sJ;
        WJ.onfinish = () => {
          if (PJ.fade !== WJ) return;
          const JJ = PJ.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          JJ.startTime = WJ.startTime, PJ.fade = JJ, JJ.onfinish = () => {
            PJ.fade === JJ && (PJ.element.remove(), iJ(this.arcs, PJ))
          }
        }
      }
      drawArcAngle(JJ) {
        const ZJ = JJ.direction - this.cameraHeading;
        (null === JJ.drawnAngle || Math.abs(ZJ - JJ.drawnAngle) > .005) && (JJ.drawnAngle = ZJ, JJ.element.style.rotate = `${ZJ}rad`)
      }
      flashEdge(JJ, ZJ) {
        var cJ, eJ, sJ;
        if (!this.root) return;
        let nJ = this.flashes.find((ZJ => null === ZJ.angle || null === JJ ? ZJ.angle === JJ : xJ(ZJ.angle, JJ) < .5));
        if (!nJ) {
          const ZJ = document.createElement("div");
          ZJ.className = "DamageFeedbackFlash";
          const cJ = ZJ.appendChild(document.createElement("div"));
          cJ.className = "DamageFeedbackFlashGlow", this.root.insertBefore(ZJ, this.arcLayer), nJ = {
            element: ZJ,
            glow: cJ,
            angle: JJ,
            level: 0,
            animation: null
          }, this.flashes.push(nJ)
        }
        const WJ = null === (cJ = nJ.animation) || void 0 === cJ || null === (eJ = cJ.effect) || void 0 === eJ ? void 0 : eJ.getComputedTiming().progress,
          PJ = null === WJ || void 0 === WJ ? 0 : nJ.level * (1 - WJ);
        nJ.level = Math.min(1, Math.max(ZJ, PJ + .6 * ZJ)), nJ.angle = JJ;
        const {
          x: FJ,
          y: hJ,
          rx: SJ,
          ry: RJ
        } = function(JJ, ZJ) {
          const cJ = window.innerWidth,
            eJ = window.innerHeight;
          if (null === JJ) return {
            x: cJ / 2,
            y: eJ / 2,
            rx: 0,
            ry: 0
          };
          const sJ = Math.sin(JJ),
            nJ = -Math.cos(JJ),
            WJ = cJ / 2 / Math.max(1e-6, Math.abs(sJ)),
            PJ = eJ / 2 / Math.max(1e-6, Math.abs(nJ)),
            xJ = Math.min(WJ, PJ),
            FJ = Math.round(cJ / 2 + sJ * xJ),
            iJ = Math.round(eJ / 2 + nJ * xJ),
            hJ = eJ / 100 * (.85 + .25 * ZJ),
            SJ = WJ <= PJ,
            RJ = Math.round((SJ ? 30 : 74) * hJ),
            CJ = Math.round((SJ ? 58 : 26) * hJ);
          return {
            x: FJ,
            y: iJ,
            rx: RJ,
            ry: CJ
          }
        }(JJ, nJ.level), {
          style: CJ
        } = nJ.glow;
        nJ.glow.classList.toggle("Everywhere", null === JJ), CJ.setProperty("--glowX", `${FJ}px`), CJ.setProperty("--glowY", `${hJ}px`), CJ.setProperty("--glowRx", `${SJ}px`), CJ.setProperty("--glowRy", `${RJ}px`), nJ.element.style.transformOrigin = `${FJ}px ${hJ}px`, null === (sJ = nJ.animation) || void 0 === sJ || sJ.cancel();
        const tJ = nJ.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: nJ.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * nJ.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * nJ.level
        });
        nJ.animation = tJ;
        const gJ = nJ;
        tJ.onfinish = () => {
          gJ.animation === tJ && (gJ.element.remove(), iJ(this.flashes, gJ))
        }
      }
      clearHits() {
        for (const eJ of this.arcs) {
          var JJ, ZJ;
          null === (JJ = eJ.fade) || void 0 === JJ || JJ.cancel(), eJ.fade = null, null === (ZJ = eJ.pop) || void 0 === ZJ || ZJ.cancel(), eJ.element.remove()
        }
        this.arcs.length = 0;
        for (const eJ of this.flashes) {
          var cJ;
          null === (cJ = eJ.animation) || void 0 === cJ || cJ.cancel(), eJ.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function xJ(JJ, ZJ) {
      return Math.abs(Math.atan2(Math.sin(JJ - ZJ), Math.cos(JJ - ZJ)))
    }

    function FJ(JJ) {
      return Math.max(0, Math.min(1, JJ))
    }

    function iJ(JJ, ZJ) {
      const cJ = JJ.indexOf(ZJ); - 1 !== cJ && JJ.splice(cJ, 1)
    }
  },
  7514: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ
    });
    const eJ = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function sJ(JJ) {
      return null === eJ ? Array.from(JJ) : Array.from(eJ.segment(JJ), (JJ => {
        let {
          segment: ZJ
        } = JJ;
        return ZJ
      }))
    }
  },
  39994: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ,
      d: () => nJ
    });
    const eJ = new WeakMap;

    function sJ(JJ) {
      let ZJ = eJ.get(JJ);
      return ZJ || (ZJ = {
        hidden: JJ.hidden,
        x: NaN,
        y: NaN
      }, eJ.set(JJ, ZJ)), ZJ
    }

    function nJ(JJ, ZJ) {
      const cJ = sJ(JJ);
      cJ.hidden !== ZJ && (cJ.hidden = ZJ, JJ.hidden = ZJ)
    }

    function WJ(JJ, ZJ, cJ) {
      const eJ = sJ(JJ);
      eJ.x === ZJ && eJ.y === cJ || (eJ.x = ZJ, eJ.y = cJ, JJ.style.translate = `${ZJ}vw ${cJ}vh`)
    }
  },
  38556: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => eJ
    });
    const eJ = {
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
for (const JJ in modules) Object.freeze(modules[JJ]);