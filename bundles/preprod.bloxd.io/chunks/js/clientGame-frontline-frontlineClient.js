export const id = 20;
export const ids = [20, 34];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  36787: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      f: () => MI,
      i: () => OI,
      j: () => lI,
      l: () => JI
    });
    var WI = sI(73),
      QI = sI(5031),
      TI = sI(3969),
      eI = sI(35);
    const gI = 8,
      MI = "InGameHeaderContainer",
      OI = "TopRightElements";

    function lI(II) {
      const [RI] = (0, QI.c)(), [sI, TI] = (0, WI.useState)(!1);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const RI = document.querySelector(`.${MI}`),
          sI = document.querySelector(`.${OI}`),
          WI = () => {
            const WI = II.getBoundingClientRect(),
              QI = RI ? RI.getBoundingClientRect().right : 0,
              eI = sI ? sI.getBoundingClientRect().left : window.innerWidth,
              MI = WI.left < QI + gI,
              OI = WI.right > eI - gI;
            TI(MI || OI)
          };
        WI();
        const QI = new ResizeObserver(WI);
        return QI.observe(II), RI && QI.observe(RI), sI && QI.observe(sI), () => {
          QI.disconnect()
        }
      }), [II, RI]), sI
    }
    const AI = `.InGameUi .${MI}`,
      cI = [AI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zI = 1e3;

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II,
        sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [QI, MI] = (0, WI.useState)(null);
      return (0, WI.useLayoutEffect)((() => {
        if (!II) return;
        const WI = new ResizeObserver((() => {
          OI()
        }));
        WI.observe(II), RI && RI !== II && WI.observe(RI);
        let QI = [];

        function OI() {
          var TI, eI, OI;
          const lI = II.getBoundingClientRect(),
            zI = function() {
              const II = cI.map((II => document.querySelector(II))).filter((II => null !== II));
              for (const RI of II) QI.includes(RI) || WI.observe(RI);
              for (const RI of QI) II.includes(RI) || WI.unobserve(RI);
              return QI = II, II
            }(),
            JI = zI.filter((II => {
              const RI = II.getBoundingClientRect();
              return RI.width > 0 && RI.height > 0 && lI.left < RI.right + gI && lI.right > RI.left - gI
            }));
          if (0 === JI.length && !sI) return void MI(null);
          const qI = zI.find((II => II.matches(AI))),
            XI = Math.max(null !== (TI = null === qI || void 0 === qI ? void 0 : qI.getBoundingClientRect().bottom) && void 0 !== TI ? TI : 0, ...JI.map((II => II.getBoundingClientRect().bottom))),
            wI = null !== (eI = null === RI || void 0 === RI || null === (OI = RI.offsetParent) || void 0 === OI ? void 0 : OI.getBoundingClientRect().top) && void 0 !== eI ? eI : 0;
          MI(Math.ceil(XI + gI / 2) - Math.round(wI))
        }
        const lI = setInterval(OI, zI);
        OI(), window.addEventListener("resize", OI);
        const JI = (0, eI.o)(TI.c, OI);
        return () => {
          WI.disconnect(), clearInterval(lI), window.removeEventListener("resize", OI), JI()
        }
      }), [II, RI, sI]), QI
    }
  },
  39796: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => QI,
      k: () => TI
    });
    var WI = sI(73);

    function QI(II) {
      return gI(II, MI)
    }

    function TI(II) {
      return gI(II, OI)
    }

    function eI(II) {
      return `${Math.floor(II/60)}:${String(II%60).padStart(2,"0")}`
    }

    function gI(II, RI) {
      const [, sI] = (0, WI.useState)(null);
      return (0, WI.useEffect)((() => {
        if (0 === II) return;
        const WI = window.setInterval((() => {
          const WI = RI(II);
          sI((RI => (null === RI || void 0 === RI ? void 0 : RI.endsAt) === II && RI.value === WI ? RI : {
            endsAt: II,
            value: WI
          }))
        }), 250);
        return () => {
          window.clearInterval(WI)
        }
      }), [II, RI]), RI(II)
    }

    function MI(II) {
      return (II - performance.now()) / 1e3
    }

    function OI(II) {
      return Math.max(0, Math.ceil(MI(II)))
    }
  },
  39841: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI
    });
    const WI = [{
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

    function QI(II, RI, sI) {
      const QI = Math.abs(II - RI),
        TI = Date.now() - sI;
      for (const eI of WI)
        if (II < eI.maxDist) return QI >= eI.hardUpdateDist || TI > eI.timeBetweenSoftChecks && QI >= eI.softUpdateDist;
      return !1
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  41742: (II, RI, sI) => {
    function WI(II, RI, sI) {
      var WI;
      const {
        width: QI,
        height: TI
      } = sI, eI = null !== (WI = II.text) && void 0 !== WI ? WI : II, gI = (eI.x / 100 - .5) * QI, MI = (eI.y / 100 - .5) * TI, OI = QI / 2 - RI.x;
      if (null !== II.text && Math.abs(gI) <= OI && MI >= RI.top - TI / 2 && MI <= TI / 2 - RI.bottom) return {
        x: eI.x,
        y: eI.y
      };
      const lI = Math.min(0 === gI ? 1 / 0 : OI / Math.abs(gI), MI > 0 ? (TI / 2 - RI.bottom) / MI : MI < 0 ? (RI.top - TI / 2) / MI : 1 / 0);
      return !Number.isFinite(lI) || lI < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + gI * lI / QI * 100,
        y: 50 + MI * lI / TI * 100
      }
    }
    sI.d(RI, {
      c: () => WI
    })
  },
  42519: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    const WI = 1e3;

    function QI(II, RI) {
      const sI = performance.now() + II;
      return 0 !== RI && Math.abs(sI - RI) < WI ? RI : sI
    }
  },
  42788: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(39841),
      QI = sI(1468),
      TI = sI(1525),
      eI = sI(41687),
      gI = sI(41742);
    class MI {
      constructor(II, RI) {
        var sI;
        this.classes = II, this.distanceKey = RI, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.pJ = !1, this.yE = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.yE), null === (sI = window.visualViewport) || void 0 === sI || sI.addEventListener("resize", this.yE)
      }
      bindMarker(II) {
        const RI = this.refs.get(II);
        if (RI) return RI;
        const sI = RI => {
          var WI;
          null === (WI = this.markers.get(II)) || void 0 === WI || WI.stopObserving(), this.markers.delete(II), RI && !this.pJ ? (this.markers.set(II, this.mount(RI)), this.refs.set(II, sI)) : this.refs.delete(II)
        };
        return this.refs.set(II, sI), sI
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(II) {
        this.render = II
      }
      update(II, RI, sI, WI, QI) {
        const TI = this.markers.get(II);
        TI && (TI.target ??= [0, 0, 0], TI.target[0] = RI, TI.target[1] = sI, TI.target[2] = WI, this.place(TI), this.Oe(TI, QI && Math.hypot(RI - QI[0], sI - QI[1], WI - QI[2])))
      }
      toggleClass(II, RI, sI) {
        var WI;
        null === (WI = this.markers.get(II)) || void 0 === WI || WI.root.classList.toggle(RI, sI)
      }
      dispose() {
        var II;
        this.pJ = !0, window.removeEventListener("resize", this.yE), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", this.yE);
        for (const RI of this.markers.values()) RI.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(II) {
        const {
          render: RI,
          viewport: sI
        } = this;
        if (!RI || !II.target) return;
        const WI = (50 - RI.screenBandPct.y) / 100 * sI.height,
          QI = {
            x: II.halfSize.width + 8,
            top: II.halfSize.height + 8,
            bottom: II.halfSize.height + II.labelsBelow + WI
          },
          TI = RI.projectWorldPosToViewport(II.target),
          MI = null !== TI && void 0 !== TI ? TI : RI.projectWorldPosToScreenPos(II.target),
          OI = (0, gI.c)({
            x: MI.x,
            y: MI.y,
            text: TI
          }, QI, sI);
        (0, eI.c)(II.root, Math.round(100 * OI.x) / 100, Math.round(100 * OI.y) / 100)
      }
      Oe(II, RI) {
        if (null === RI) return void(null !== II.metres && (II.metres = null, II.distance.textContent = ""));
        const sI = Date.now();
        (null === II.metres || (0, WI.d)(RI, II.metres, II.metresShownAt)) && (II.metres = Math.round(RI), II.metresShownAt = sI, II.distance.textContent = (0, QI.B)(TI.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(II.metres)
        }))
      }
      mount(II) {
        const RI = {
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
          sI = II.querySelector(`.${this.classes.labels}`),
          WI = new ResizeObserver((() => {
            RI.halfSize = {
              width: Math.max(II.offsetWidth, sI.offsetWidth) / 2,
              height: II.offsetHeight / 2
            }, RI.labelsBelow = sI.offsetTop + sI.offsetHeight - II.offsetHeight, this.place(RI)
          }));
        return WI.observe(II, {
          box: "border-box"
        }), WI.observe(sI, {
          box: "border-box"
        }), RI.stopObserving = () => {
          WI.disconnect()
        }, RI
      }
    }
  },
  42764: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => OR
    });
    const WI = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var QI = sI(73),
      TI = sI(3878),
      eI = sI(42773),
      gI = sI(40176),
      MI = sI(39809),
      OI = sI(2200),
      lI = sI(35);
    const AI = {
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
    const cI = 32;

    function zI(II, RI, sI, WI) {
      return {
        tag: "line",
        attrs: {
          x1: II,
          y1: RI,
          x2: sI,
          y2: WI,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function JI(II) {
      return {
        tag: "circle",
        attrs: {
          cx: cI,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cI,
          r: II,
          class: "Fill"
        }
      }
    }

    function qI(II, RI) {
      return {
        tag: "path",
        attrs: {
          d: II,
          "stroke-width": RI
        }
      }
    }

    function XI(II, RI, sI) {
      return {
        tag: "circle",
        attrs: {
          cx: cI,
          cy: cI,
          r: II,
          "stroke-width": RI,
          class: sI
        }
      }
    }

    function wI(II, RI, sI) {
      return {
        tag: "text",
        attrs: {
          x: II,
          y: RI,
          class: "Fill Label"
        },
        text: sI
      }
    }
    const EI = {
      pistol: II => [zI(cI, cI - II - 5, cI, cI - II), zI(cI - II - 5, cI, cI - II, cI), zI(cI + II, cI, cI + II + 5, cI), JI(1.4)],
      rifle: II => [zI(cI, cI - II - 8, cI, cI - II), zI(cI, cI + II, cI, cI + II + 8), zI(cI - II - 8, cI, cI - II, cI), zI(cI + II, cI, cI + II + 8, cI), JI(1)],
      smg: II => {
        const RI = Math.PI / 2,
          sI = [];
        for (let eI = 0; eI < 4; eI++) sI.push((QI = eI * RI + .35, TI = (eI + 1) * RI - .35, qI(`M${cI+(WI=6+II)*Math.cos(QI)} ${cI+WI*Math.sin(QI)} A${WI} ${WI} 0 0 1 ${cI+WI*Math.cos(TI)} ${cI+WI*Math.sin(TI)}`, 2)));
        var WI, QI, TI;
        return [...sI, JI(1.4)]
      },
      shotgun: II => [XI(II, 3, "Ring Outline"), XI(II, 1.5, "Ring")],
      marksman: II => [qI(`M${26-II/2} ${39+II/2} L32 33 L${38+II/2} ${39+II/2}`, 2), zI(14 - II, cI, 24 - II, cI, 1.5), zI(40 + II, cI, 50 + II, cI, 1.5), zI(14 - II, 30, 14 - II, 34, 1.5), zI(50 + II, 30, 50 + II, 34, 1.5)],
      machineGun: II => {
        const RI = 10 + II,
          sI = [];
        for (const [WI, QI] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) sI.push(qI(`M${cI+WI*RI} ${cI+QI*(RI-5)} L${cI+WI*RI} ${cI+QI*RI} L${cI+WI*(RI-5)} ${cI+QI*RI}`, 2));
        return [...sI, zI(cI, 28, cI, 36, 1.5), zI(28, cI, 36, cI, 1.5)]
      },
      launcher: () => [zI(14, 30, 50, 30, 1.5), zI(cI, 24, cI, 52, 1.5), zI(28, 38, 36, 38, 1.5), zI(29, 44, 35, 44, 1.5), zI(30, 50, 34, 50, 1.5), wI(38, 40, "100"), wI(37, 46, "200"), JI(1.4, 30)],
      melee: () => [qI("M32 26 L38 32 L32 38 L26 32 Z", 1.5), JI(1.2)],
      throwable: () => [JI(1.6)]
    };

    function kI(II) {
      let {
        tag: RI,
        attrs: sI,
        text: WI
      } = II, QI = `<${RI}`;
      for (const [TI, eI] of Object.entries(sI)) QI += ` ${TI}="${eI}"`;
      return void 0 === WI ? `${QI}/>` : `${QI}>${WI}</${RI}>`
    }
    class bI {
      constructor(II, RI) {
        this.api = II, this.localPlayerId = RI, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = II => {
          this.element = II, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, II && !this.enabled && (II.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, OI.getRemInPx)()))
        }, this.tokens = [lI.m.subscribe("aimingOverlay", (II => {
          this.sniperOverlay = "sniper" === II
        })), lI.m.subscribe("mouseState", (II => {
          let {
            isDown: RI
          } = II;
          this.mouseDown = RI
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      lH(II) {
        II !== this.enabled && (this.enabled = II, this.drawnVisible = null, II || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(II, RI) {
        var sI, WI;
        if (!this.enabled) return;
        const {
          api: QI
        } = this, TI = QI.isAlive(this.localPlayerId) && null !== (sI = null === (WI = QI.VQI(this.localPlayerId)) || void 0 === WI ? void 0 : WI.name) && void 0 !== sI ? sI : null, eI = (gI = TI) && AI[gI] || null;
        var gI;
        if (this.setOwnsCrosshair(null !== eI), !this.element) return;
        const MI = QI.getHeldGunInaccuracy(),
          OI = null !== MI,
          lI = null !== eI && !this.sniperOverlay && QI.isCrosshairShown();
        if (lI !== this.drawnVisible && (this.drawnVisible = lI, this.element.style.display = lI ? "block" : "none"), !lI) return;
        const cI = OI ? function(II) {
            return "launcher" === II || "melee" === II || "throwable" === II ? "none" : "shotgun" === II ? "cone" : "offset"
          }(eI) : "none",
          zI = null !== MI && void 0 !== MI ? MI : 0;
        "cone" === cI ? this.drawCone(eI, this.coneRadiusVh(zI, RI) * this.gapPerVh, II) : (this.coneDrawn = !1, this.draw(eI, "none" === cI ? 2 : this.offsetGap(zI)));
        const JI = !OI && this.mouseDown;
        JI !== this.drawnPressed && (this.drawnPressed = JI, this.element.classList.toggle("Pressed", JI))
      }
      dispose() {
        for (const II of this.tokens) lI.m.unsubscribe(II);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(II, RI) {
        var sI, WI;
        II !== this.drawnFamily ? (this.drawnFamily = II, this.drawnGap = RI, this.element.innerHTML = function(II, RI) {
          return `<svg viewBox="0 0 64 64">${EI[II](RI).map(kI).join("")}</svg>`
        }(II, RI), this.shapes = Array.from(null !== (sI = null === (WI = this.element.firstElementChild) || void 0 === WI ? void 0 : WI.children) && void 0 !== sI ? sI : [])) : RI !== this.drawnGap && (this.drawnGap = RI, function(II, RI, sI) {
          const WI = EI[RI](sI);
          for (let QI = 0; QI < WI.length; QI++)
            for (const [RI, sI] of Object.entries(WI[QI].attrs)) {
              const WI = String(sI);
              II[QI].getAttribute(RI) !== WI && II[QI].setAttribute(RI, WI)
            }
        }(this.shapes, II, RI))
      }
      drawCone(II, RI, sI) {
        II === this.drawnFamily && this.coneDrawn ? this.shownRadius += (RI - this.shownRadius) * (1 - Math.exp(-sI / 80)) : this.shownRadius = RI, this.coneDrawn = !0, this.draw(II, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(II, RI) {
        if (!(RI > 0)) return 1;
        const sI = II * gI.j / 2;
        return Math.max(50 * Math.tan(sI) / RI, 1)
      }
      offsetGap(II) {
        const RI = 2 + ((0, MI.h)(II) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * RI) / 2)
      }
      setOwnsCrosshair(II) {
        II !== this.ownsCrosshair && (this.ownsCrosshair = II, document.body.classList.toggle("FrontlineCustomCrosshair", II))
      }
    }
    var xI = sI(1368),
      SI = sI.n(xI),
      HI = sI(39761),
      pI = sI(36787),
      vI = sI(1468),
      KI = sI(1825),
      rI = sI(39796),
      dI = sI(42782),
      jI = sI(42519);
    const nI = "frontlineHudChanged",
      ZI = "frontlineScoreboardChanged";
    class LI {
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
      rA(II) {
        this.wire = II, lI.m.QA(nI, II, !0)
      }
      receiveScoreboard(II) {
        const RI = "scoreboard" === II[0] ? (0, jI.b)(II[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: II,
          endsAt: RI
        }, lI.m.QA(ZI, this.scoreboard, !0)
      }
    }
    var CI = sI(1575);
    const FI = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function iI(II) {
      let {
        className: RI,
        point: sI
      } = II;
      const [WI, QI, TI, eI, gI, MI] = sI;
      return (0, CI.jsxs)("div", {
        className: SI()(RI, `Owner-${QI||"None"}`, `Leader-${eI||"None"}`, {
          Contested: gI,
          Here: MI
        }),
        children: [(0, CI.jsx)("span", {
          className: "FrontlinePointLetter",
          children: WI
        }), (0, CI.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${TI}%`
          }
        })]
      })
    }
    const mI = (0, QI.memo)((function(II) {
        let {
          points: RI,
          markers: sI
        } = II;
        const {
          t: WI
        } = (0, vI.H)();
        return RI ? (0, CI.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: RI.map((II => {
            const [RI, , , , , , , QI] = II;
            return (0, CI.jsxs)("div", {
              ref: sI.points.bindMarker(RI),
              className: "FrontlinePointMarker",
              children: [(0, CI.jsx)(iI, {
                className: "FrontlinePointMarkerTile",
                point: II
              }), (0, CI.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [QI && (0, CI.jsx)("span", {
                  className: SI()("FrontlinePointMarkerHomeTurf", `Team-${QI}`),
                  children: WI("frontlineHud:homeTurf", {
                    team: WI(FI[QI])
                  })
                }), (0, CI.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, RI)
          }))
        }) : null
      })),
      VI = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      DI = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function BI(II) {
      let {
        hud: RI,
        crosshair: sI,
        damage: WI,
        markers: QI
      } = II;
      const TI = (0, KI.i)(nI, RI.getWire()),
        eI = (0, KI.i)(ZI, RI.getScoreboard());
      return (0, CI.jsxs)(CI.Fragment, {
        children: [(0, CI.jsx)(dI.c, {
          controller: WI
        }), (0, CI.jsx)(mI, {
          points: "scoreboard" === eI.wire[0] ? eI.wire[6] : null,
          markers: QI
        }), (0, CI.jsx)(fI, {
          view: eI
        }), (0, CI.jsx)("div", {
          className: "FrontlineReticle",
          ref: sI.bindElement
        }), (0, CI.jsx)(HI.d, {
          children: (0, CI.jsx)(tI, {
            wire: TI
          })
        })]
      })
    }
    const tI = (0, QI.memo)((function(II) {
        let {
          wire: RI
        } = II;
        const {
          t: sI
        } = (0, vI.H)();
        if ("capture" === RI[0]) {
          const [, II, WI, QI, TI, eI, gI] = RI, MI = Math.round(QI / 100 * 24);
          return (0, CI.jsxs)("div", {
            className: SI()("FrontlinePlate", `Status-${WI}`, `Leader-${TI||"None"}`),
            children: [(0, CI.jsx)(uI, {}), (0, CI.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, CI.jsx)("span", {
                className: "FrontlineObjective",
                children: II
              }), (0, CI.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, CI.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: sI("frontlineHud:objective", {
                    point: II,
                    friendly: eI,
                    enemy: gI
                  })
                }), (0, CI.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: sI(VI[WI])
                })]
              }), (0, CI.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(QI).padStart(3, "0"), (0, CI.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, CI.jsx)(UI, {
              segments: 24,
              lit: MI
            })]
          })
        }
        if ("alert" === RI[0]) {
          const [, II, WI, QI] = RI;
          return (0, CI.jsxs)("div", {
            className: SI()("FrontlinePlate", "FrontlineAlert", `Tone-${QI}`),
            children: [(0, CI.jsx)(uI, {}), (0, CI.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: sI(DI[II])
            }), (0, CI.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: WI
            })]
          })
        }
        return null
      })),
      fI = (0, QI.memo)((function(II) {
        let {
          view: RI
        } = II;
        const {
          t: sI
        } = (0, vI.H)(), WI = (0, QI.useRef)(null), TI = function(II, RI) {
          const [sI, WI] = (0, QI.useState)(!1);
          return (0, QI.useLayoutEffect)((() => {
            const RI = II.current;
            if (!RI) return;
            const sI = document.querySelector(`.${pI.f}`),
              QI = document.querySelector(`.${pI.i}`),
              TI = () => {
                var II;
                const TI = RI.querySelector(".FrontlineTeamTrack"),
                  eI = (0, OI.getRemInPx)(),
                  gI = RI.getBoundingClientRect().width - 2 * (null !== (II = null === TI || void 0 === TI ? void 0 : TI.getBoundingClientRect().width) && void 0 !== II ? II : 0),
                  MI = window.innerWidth / 2,
                  lI = sI ? sI.getBoundingClientRect().right : 0,
                  AI = QI ? QI.getBoundingClientRect().left : window.innerWidth,
                  cI = Math.min(MI - lI, AI - MI) - pI.d - gI / 2,
                  zI = cI < 6 * eI,
                  JI = zI ? (window.innerWidth - gI) / 2 - pI.d : cI;
                RI.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(JI,14*eI)))}px`), WI(zI)
              };
            TI();
            const eI = new ResizeObserver(TI);
            for (const II of [RI, sI, QI]) II && eI.observe(II);
            return window.addEventListener("resize", TI), () => {
              eI.disconnect(), window.removeEventListener("resize", TI)
            }
          }), [II, RI]), sI
        }(WI, "scoreboard" === RI.wire[0]);
        if ("scoreboard" !== RI.wire[0]) return null;
        const [, eI, gI, MI, lI, , AI] = RI.wire, cI = "Red" === eI ? "Blue" : "Red";
        return (0, CI.jsxs)("div", {
          className: SI()("FrontlineScoreboardContainer", {
            Below: TI
          }),
          children: [(0, CI.jsxs)("div", {
            ref: WI,
            className: "FrontlineScoreboard",
            children: [(0, CI.jsx)(uI, {}), (0, CI.jsx)(YI, {
              team: eI,
              tickets: gI,
              goal: lI,
              side: "Friendly"
            }), (0, CI.jsx)("div", {
              className: "FrontlinePoints",
              children: AI.map((II => (0, CI.jsx)(iI, {
                className: "FrontlinePoint",
                point: II
              }, II[0])))
            }), (0, CI.jsx)(YI, {
              team: cI,
              tickets: MI,
              goal: lI,
              side: "Enemy"
            })]
          }), (0, CI.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, CI.jsx)(GI, {
              endsAt: RI.endsAt
            }), (0, CI.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: sI("frontlineHud:ticketGoal", {
                goal: lI
              })
            })]
          })]
        })
      }));

    function YI(II) {
      let {
        team: RI,
        tickets: sI,
        goal: WI,
        side: QI
      } = II;
      const {
        t: TI
      } = (0, vI.H)(), eI = String(sI).padStart(3, "0"), gI = eI.search(/[1-9]/), MI = -1 === gI ? eI : eI.slice(0, gI), OI = Math.min(20, Math.floor(sI / WI * 20));
      return (0, CI.jsxs)("div", {
        className: SI()("FrontlineTeamScore", QI, `Team-${RI}`),
        children: [(0, CI.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, CI.jsx)("span", {
            className: "Lead",
            children: MI
          }), -1 !== gI && eI.slice(gI)]
        }), (0, CI.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, CI.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: TI(FI[RI])
          }), (0, CI.jsx)(UI, {
            segments: 20,
            lit: OI
          })]
        })]
      })
    }

    function UI(II) {
      let {
        segments: RI,
        lit: sI
      } = II;
      return (0, CI.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: RI
        }, ((II, RI) => (0, CI.jsx)("i", {
          className: SI()({
            Lit: RI < sI
          })
        }, RI)))
      })
    }

    function GI(II) {
      let {
        endsAt: RI
      } = II;
      const sI = (0, rI.k)(RI);
      return (0, CI.jsx)("div", {
        className: SI()("FrontlineClock", {
          Urgent: sI <= 60
        }),
        children: (0, rI.e)(sI)
      })
    }

    function uI() {
      return (0, CI.jsxs)(CI.Fragment, {
        children: [(0, CI.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, CI.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var NI = sI(42788);
    class aI {
      constructor(II) {
        this.hud = II, this.points = new NI.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(II, RI) {
        this.points.setRender(II);
        const sI = this.hud.getScoreboard().wire;
        if ("scoreboard" === sI[0] && this.points.hasMarkers())
          for (const [WI, , , , , , QI] of sI[6]) QI && this.points.update(WI, QI[0], QI[1] + 2.5, QI[2], RI)
      }
    }
    var oI = sI(8176),
      PI = sI(4190);
    const yI = "frontlineRoundEndChanged";
    class hI {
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
      rA(II) {
        const RI = "roundEnd" === II[0] ? performance.now() + II[5] : 0;
        this.view = {
          wire: II,
          key: this.view.key + 1,
          endsAt: RI
        }, lI.m.QA(yI, this.view, !0)
      }
    }
    var IR = sI(3572);
    const RR = (0, QI.lazy)((() => (0, PI.d)(Promise.all([sI.e(294), sI.e(247)]).then((() => sI(56645))), (II => II.FrontlineMvpLineup)))),
      sR = [4800, 4e3, 3200],
      WR = [1, 0, 2],
      QR = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      TR = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function eR(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, KI.i)(yI, RI.getView()),
        WI = (0, rI.g)(sI.endsAt);
      return "roundEnd" !== sI.wire[0] || 1e3 * WI < -2e3 ? null : (0, CI.jsx)(gR, {
        wire: sI.wire,
        secondsLeft: Math.max(0, Math.ceil(WI))
      }, sI.key)
    }
    const gR = (0, QI.memo)((function(II) {
      let {
        wire: RI,
        secondsLeft: sI
      } = II;
      const {
        t: TI
      } = (0, vI.H)();
      (0, QI.useEffect)((() => (0, IR.e)()), []);
      const [, eI, gI, MI, OI, , lI, AI] = RI, cI = (0, QI.useMemo)((() => WR.filter((II => II < AI.length))), [AI]), zI = (0, QI.useMemo)((() => cI.map((II => {
        const [, , , , , RI, sI] = AI[II];
        return {
          cosmetics: WI.map(((II, sI) => [II, RI[sI]])),
          size: 0 === II ? 1.15 : .85,
          heldGun: {
            name: sI,
            aimed: 0 === II
          },
          showAfterMs: sR[II]
        }
      }))), [AI, cI]);
      return (0, CI.jsxs)("div", {
        className: SI()("FrontlineRoundEnd", `Result-${eI}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, CI.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, CI.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, CI.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, CI.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, CI.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (JI = TI(QR[eI]), /\p{Script=Arabic}/u.test(JI) ? [JI] : (0, oI.e)(JI)).map(((II, RI) => (0, CI.jsx)("span", {
              style: {
                "--letter": RI
              },
              children: II
            }, RI)))]
          }), (0, CI.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [gI && "victory" === eI && (0, CI.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: TI("frontlineRoundEnd:comeback")
            }), (0, CI.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, CI.jsx)("b", {
                className: "Friendly",
                children: MI
              }), " \u2013 ", (0, CI.jsx)("b", {
                className: "Enemy",
                children: OI
              })]
            })]
          })]
        }), cI.length > 0 && (0, CI.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": cI.length
          },
          children: [(0, CI.jsx)(QI.Suspense, {
            fallback: null,
            children: (0, CI.jsx)(RR, {
              className: "FrontlineRoundEndLineup",
              players: zI
            })
          }), cI.map((II => (0, CI.jsx)(MR, {
            mvp: AI[II],
            place: II
          }, II)))]
        }), (0, CI.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: TI("frontlineRoundEnd:nextFront", {
            map: lI,
            seconds: String(sI)
          })
        })]
      });
      var JI
    }));

    function MR(II) {
      let {
        mvp: RI,
        place: sI
      } = II;
      const {
        t: WI
      } = (0, vI.H)(), [QI, TI, eI, gI, MI] = RI, [OI, lI] = WI(function(II, RI) {
        return 1 === RI && "damage" !== II ? `frontlineRoundEnd:${II}One` : `frontlineRoundEnd:${II}`
      }(eI, gI), {
        name: "\0",
        count: gI.toLocaleString()
      }).split("\0");
      return (0, CI.jsxs)("div", {
        className: SI()("FrontlineMvpCard", `Place-${sI+1}`, `Team-${TI}`),
        style: {
          "--revealMs": `${sR[sI]}ms`
        },
        children: [(0, CI.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, CI.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, CI.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: WI(TR[sI])
        }), (0, CI.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [OI, (0, CI.jsx)("span", {
            className: "FrontlineMvpName",
            children: QI
          }), lI]
        }), (0, CI.jsx)("div", {
          className: "FrontlineMvpKit",
          children: MI
        })]
      })
    }
    const OR = function(II, RI, sI, WI) {
      let {
        localPlayerId: gI
      } = WI;
      const MI = new LI,
        OI = new hI;
      let lI = null,
        AI = null,
        cI = null,
        zI = null,
        JI = null,
        qI = [!1, !1];
      const XI = () => {
        var II, RI;
        const [sI, WI] = qI;
        null === (II = AI) || void 0 === II || II.lH(!sI), null === (RI = cI) || void 0 === RI || RI.lH(!WI)
      };
      return {
        onCreate: II => {
          lI = II, AI = new bI(II, gI), cI = new eI.b(II, gI), zI = new aI(MI), XI(), JI = (0, TI.N)((0, QI.createElement)(QI.Fragment, null, (0, QI.createElement)(BI, {
            hud: MI,
            crosshair: AI,
            damage: cI,
            markers: zI
          }), (0, QI.createElement)(eR, {
            controller: OI
          })))
        },
        onClose: () => {
          var II, RI, sI, WI;
          null === (II = JI) || void 0 === II || II(), null === (RI = AI) || void 0 === RI || RI.dispose(), AI = null, null === (sI = cI) || void 0 === sI || sI.dispose(), cI = null, null === (WI = zI) || void 0 === WI || WI.points.dispose(), zI = null, lI = null
        },
        onAfterRender: (II, RI) => {
          var sI, WI, QI, TI, eI;
          null === (sI = AI) || void 0 === sI || sI.frame(II, RI.tanHalfFovY), null === (WI = cI) || void 0 === WI || WI.frame(RI.cameraHeading), null === (QI = zI) || void 0 === QI || QI.frame(RI, null !== (TI = null === (eI = lI) || void 0 === eI ? void 0 : eI.getPositionView(gI)) && void 0 !== TI ? TI : null)
        },
        onReceivedMessageFromServer: (II, RI) => {
          "frontlineHud" === II ? MI.rA(RI) : "frontlineScoreboard" === II ? MI.receiveScoreboard(RI) : "frontlineRoundEnd" === II ? OI.rA(RI) : "frontlinePrefs" === II && (qI = RI, XI())
        }
      }
    }
  },
  42782: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(73),
      QI = sI(1575);
    const TI = (0, WI.memo)((function(II) {
      let {
        controller: RI
      } = II;
      return (0, QI.jsxs)("div", {
        className: "DamageFeedback",
        ref: RI.bindElement,
        children: [(0, QI.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, QI.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, QI.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42773: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI
    });
    var WI = sI(35);
    const QI = "DamageFeedbackArcsShown",
      TI = .45,
      eI = .2;
    class gI {
      constructor(II, RI) {
        let {
          arcs: sI = !0,
          edgeGlow: QI = !0,
          lowHealthShade: TI = !0,
          enabled: eI = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = II, this.localPlayerId = RI, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.MR = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = II => {
          var RI, sI;
          this.clearHits(), this.root = II, this.lowLayer = null !== (RI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackLow")) && void 0 !== RI ? RI : null, this.arcLayer = null !== (sI = null === II || void 0 === II ? void 0 : II.querySelector(".DamageFeedbackArcs")) && void 0 !== sI ? sI : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: sI,
          edgeGlow: QI,
          lowHealthShade: TI
        }, this.enabled = eI, this.token = WI.m.subscribe("damagedByOtherPlayer", (II => {
          let {
            direction: RI,
            eR: sI
          } = II;
          this.onHurt(RI, sI)
        })), this.syncHealth(), this.showCustomDamage()
      }
      lH(II) {
        II !== this.enabled && (this.enabled = II, this.showCustomDamage(), II || this.clearHits(), this.showRoot())
      }
      frame(II) {
        this.syncHealth(), this.cameraHeading = II;
        for (const RI of this.arcs) this.drawArcAngle(RI)
      }
      dispose() {
        WI.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(QI)
      }
      showCustomDamage() {
        document.body.classList.toggle(QI, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const II = this.api.getClientOption(this.localPlayerId, "_health"),
          RI = this.api.getClientOption(this.localPlayerId, "_shield"),
          sI = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(II, this.readHealth) && Object.is(RI, this.readShield) && Object.is(sI, this.readMaxHealth)) return;
        if (this.readHealth = II, this.readShield = RI, this.readMaxHealth = sI, null === II || void 0 === II || !sI) return this.lastHealthPool = null, this.maxHealth = null, this.MR = 1, this.dead = !1, void this.drawLow();
        const WI = II + (null !== RI && void 0 !== RI ? RI : 0);
        if (null !== this.lastHealthPool && WI < this.lastHealthPool) {
          const II = performance.now(),
            RI = (this.lastHealthPool - WI) / sI;
          this.lastDrop = II - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + RI,
            at: this.lastDrop.at
          } : {
            frac: RI,
            at: II
          }
        }
        this.dead = II <= 0, this.dead && this.clearHits(), this.lastHealthPool = WI, this.maxHealth = sI, this.MR = II > 0 ? II / sI : 1, this.drawLow()
      }
      onHurt(II, RI) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const sI = Math.min(1, this.takeDamageFrac(RI) / .3);
        null !== II && this.parts.arcs && this.showArc(II, sI), this.parts.edgeGlow && this.flashEdge(null === II ? null : II - this.cameraHeading, .4 + .6 * sI)
      }
      takeDamageFrac(II) {
        if (void 0 !== II && this.maxHealth) return II / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: RI
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, RI
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const II = OI((TI - this.MR) / .25),
          RI = OI((eI - this.MR) / .15000000000000002),
          sI = this.MR < TI;
        this.lowLayer.classList.toggle("Active", sI), this.lowLayer.classList.toggle("Critical", this.MR < eI), this.lowLayer.style.opacity = String(sI ? .55 + .3 * II + .15 * RI : 0)
      }
      showArc(II, RI) {
        var sI, WI;
        if (!this.arcLayer) return;
        let QI = this.arcs.find((RI => MI(RI.direction, II) < .6));
        if (!QI) {
          const RI = document.createElement("div");
          RI.className = "DamageFeedbackArc", RI.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(RI), QI = {
            element: RI,
            direction: II,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(QI)
        }
        QI.direction = II, this.drawArcAngle(QI);
        const TI = QI.fade ? Number(getComputedStyle(QI.element).opacity) : 0;
        null === (sI = QI.fade) || void 0 === sI || sI.cancel(), null === (WI = QI.pop) || void 0 === WI || WI.cancel(), QI.element.style.opacity = "1";
        const eI = QI.element.animate([{
          opacity: TI
        }, {
          opacity: 1
        }], 144);
        QI.fade = eI, QI.pop = QI.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * RI
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const gI = QI;
        eI.onfinish = () => {
          if (gI.fade !== eI) return;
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
          II.startTime = eI.startTime, gI.fade = II, II.onfinish = () => {
            gI.fade === II && (gI.element.remove(), lI(this.arcs, gI))
          }
        }
      }
      drawArcAngle(II) {
        const RI = II.direction - this.cameraHeading;
        (null === II.drawnAngle || Math.abs(RI - II.drawnAngle) > .005) && (II.drawnAngle = RI, II.element.style.rotate = `${RI}rad`)
      }
      flashEdge(II, RI) {
        var sI, WI, QI;
        if (!this.root) return;
        let TI = this.flashes.find((RI => null === RI.angle || null === II ? RI.angle === II : MI(RI.angle, II) < .5));
        if (!TI) {
          const RI = document.createElement("div");
          RI.className = "DamageFeedbackFlash";
          const sI = RI.appendChild(document.createElement("div"));
          sI.className = "DamageFeedbackFlashGlow", this.root.insertBefore(RI, this.arcLayer), TI = {
            element: RI,
            glow: sI,
            angle: II,
            level: 0,
            animation: null
          }, this.flashes.push(TI)
        }
        const eI = null === (sI = TI.animation) || void 0 === sI || null === (WI = sI.effect) || void 0 === WI ? void 0 : WI.getComputedTiming().progress,
          gI = null === eI || void 0 === eI ? 0 : TI.level * (1 - eI);
        TI.level = Math.min(1, Math.max(RI, gI + .6 * RI)), TI.angle = II;
        const {
          x: OI,
          y: AI,
          rx: cI,
          ry: zI
        } = function(II, RI) {
          const sI = window.innerWidth,
            WI = window.innerHeight;
          if (null === II) return {
            x: sI / 2,
            y: WI / 2,
            rx: 0,
            ry: 0
          };
          const QI = Math.sin(II),
            TI = -Math.cos(II),
            eI = sI / 2 / Math.max(1e-6, Math.abs(QI)),
            gI = WI / 2 / Math.max(1e-6, Math.abs(TI)),
            MI = Math.min(eI, gI),
            OI = Math.round(sI / 2 + QI * MI),
            lI = Math.round(WI / 2 + TI * MI),
            AI = WI / 100 * (.85 + .25 * RI),
            cI = eI <= gI,
            zI = Math.round((cI ? 30 : 74) * AI),
            JI = Math.round((cI ? 58 : 26) * AI);
          return {
            x: OI,
            y: lI,
            rx: zI,
            ry: JI
          }
        }(II, TI.level), {
          style: JI
        } = TI.glow;
        TI.glow.classList.toggle("Everywhere", null === II), JI.setProperty("--glowX", `${OI}px`), JI.setProperty("--glowY", `${AI}px`), JI.setProperty("--glowRx", `${cI}px`), JI.setProperty("--glowRy", `${zI}px`), TI.element.style.transformOrigin = `${OI}px ${AI}px`, null === (QI = TI.animation) || void 0 === QI || QI.cancel();
        const qI = TI.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: TI.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * TI.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * TI.level
        });
        TI.animation = qI;
        const XI = TI;
        qI.onfinish = () => {
          XI.animation === qI && (XI.element.remove(), lI(this.flashes, XI))
        }
      }
      clearHits() {
        for (const WI of this.arcs) {
          var II, RI;
          null === (II = WI.fade) || void 0 === II || II.cancel(), WI.fade = null, null === (RI = WI.pop) || void 0 === RI || RI.cancel(), WI.element.remove()
        }
        this.arcs.length = 0;
        for (const WI of this.flashes) {
          var sI;
          null === (sI = WI.animation) || void 0 === sI || sI.cancel(), WI.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function MI(II, RI) {
      return Math.abs(Math.atan2(Math.sin(II - RI), Math.cos(II - RI)))
    }

    function OI(II) {
      return Math.max(0, Math.min(1, II))
    }

    function lI(II, RI) {
      const sI = II.indexOf(RI); - 1 !== sI && II.splice(sI, 1)
    }
  },
  8176: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    const WI = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function QI(II) {
      return null === WI ? Array.from(II) : Array.from(WI.segment(II), (II => {
        let {
          segment: RI
        } = II;
        return RI
      }))
    }
  },
  41687: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI,
      d: () => TI
    });
    const WI = new WeakMap;

    function QI(II) {
      let RI = WI.get(II);
      return RI || (RI = {
        hidden: II.hidden,
        x: NaN,
        y: NaN
      }, WI.set(II, RI)), RI
    }

    function TI(II, RI) {
      const sI = QI(II);
      sI.hidden !== RI && (sI.hidden = RI, II.hidden = RI)
    }

    function eI(II, RI, sI) {
      const WI = QI(II);
      WI.x === RI && WI.y === sI || (WI.x = RI, WI.y = sI, II.style.translate = `${RI}vw ${sI}vh`)
    }
  },
  40211: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = {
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