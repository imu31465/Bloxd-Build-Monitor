export const id = 18;
export const ids = [18];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  35967: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => LC,
      j: () => vC,
      k: () => bC,
      o: () => QC
    });
    var oC = lC(81),
      aC = lC(4542),
      PC = lC(3691),
      AC = lC(29);
    const KC = 8,
      LC = "InGameHeaderContainer",
      vC = "TopRightElements";

    function bC(CC) {
      const [DC] = (0, aC.b)(), [lC, PC] = (0, oC.useState)(!1);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const DC = document.querySelector(`.${LC}`),
          lC = document.querySelector(`.${vC}`),
          oC = () => {
            const oC = CC.getBoundingClientRect(),
              aC = DC ? DC.getBoundingClientRect().right : 0,
              AC = lC ? lC.getBoundingClientRect().left : window.innerWidth,
              LC = oC.left < aC + KC,
              vC = oC.right > AC - KC;
            PC(LC || vC)
          };
        oC();
        const aC = new ResizeObserver(oC);
        return aC.observe(CC), DC && aC.observe(DC), lC && aC.observe(lC), () => {
          aC.disconnect()
        }
      }), [CC, DC]), lC
    }
    const cC = `.InGameUi .${LC}`,
      hC = [cC, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kC = 1e3;

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CC,
        lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aC, LC] = (0, oC.useState)(null);
      return (0, oC.useLayoutEffect)((() => {
        if (!CC) return;
        const oC = new ResizeObserver((() => {
          vC()
        }));
        oC.observe(CC), DC && DC !== CC && oC.observe(DC);
        let aC = [];

        function vC() {
          var PC, AC, vC;
          const bC = CC.getBoundingClientRect(),
            kC = function() {
              const CC = hC.map((CC => document.querySelector(CC))).filter((CC => null !== CC));
              for (const DC of CC) aC.includes(DC) || oC.observe(DC);
              for (const DC of aC) CC.includes(DC) || oC.unobserve(DC);
              return aC = CC, CC
            }(),
            QC = kC.filter((CC => {
              const DC = CC.getBoundingClientRect();
              return DC.width > 0 && DC.height > 0 && bC.left < DC.right + KC && bC.right > DC.left - KC
            }));
          if (0 === QC.length && !lC) return void LC(null);
          const rC = kC.find((CC => CC.matches(cC))),
            yC = Math.max(null !== (PC = null === rC || void 0 === rC ? void 0 : rC.getBoundingClientRect().bottom) && void 0 !== PC ? PC : 0, ...QC.map((CC => CC.getBoundingClientRect().bottom))),
            iC = null !== (AC = null === DC || void 0 === DC || null === (vC = DC.offsetParent) || void 0 === vC ? void 0 : vC.getBoundingClientRect().top) && void 0 !== AC ? AC : 0;
          LC(Math.ceil(yC + KC / 2) - Math.round(iC))
        }
        const bC = setInterval(vC, kC);
        vC(), window.addEventListener("resize", vC);
        const QC = (0, AC.j)(PC.f, vC);
        return () => {
          oC.disconnect(), clearInterval(bC), window.removeEventListener("resize", vC), QC()
        }
      }), [CC, DC, lC]), aC
    }
  },
  38770: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      e: () => aC,
      i: () => PC
    });
    var oC = lC(81);

    function aC(CC) {
      return KC(CC, LC)
    }

    function PC(CC) {
      return KC(CC, vC)
    }

    function AC(CC) {
      return `${Math.floor(CC/60)}:${String(CC%60).padStart(2,"0")}`
    }

    function KC(CC, DC) {
      const [, lC] = (0, oC.useState)(null);
      return (0, oC.useEffect)((() => {
        if (0 === CC) return;
        const oC = window.setInterval((() => {
          const oC = DC(CC);
          lC((DC => (null === DC || void 0 === DC ? void 0 : DC.endsAt) === CC && DC.value === oC ? DC : {
            endsAt: CC,
            value: oC
          }))
        }), 250);
        return () => {
          window.clearInterval(oC)
        }
      }), [CC, DC]), DC(CC)
    }

    function LC(CC) {
      return (CC - performance.now()) / 1e3
    }

    function vC(CC) {
      return Math.max(0, Math.ceil(LC(CC)))
    }
  },
  38808: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    const oC = [{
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

    function aC(CC, DC, lC) {
      const aC = Math.abs(CC - DC),
        PC = Date.now() - lC;
      for (const AC of oC)
        if (CC < AC.maxDist) return aC >= AC.hardUpdateDist || PC > AC.timeBetweenSoftChecks && aC >= AC.softUpdateDist;
      return !1
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  40619: (CC, DC, lC) => {
    function oC(CC, DC, lC) {
      var oC;
      const {
        width: aC,
        height: PC
      } = lC, AC = null !== (oC = CC.text) && void 0 !== oC ? oC : CC, KC = (AC.x / 100 - .5) * aC, LC = (AC.y / 100 - .5) * PC, vC = aC / 2 - DC.x;
      if (null !== CC.text && Math.abs(KC) <= vC && LC >= DC.top - PC / 2 && LC <= PC / 2 - DC.bottom) return {
        x: AC.x,
        y: AC.y
      };
      const bC = Math.min(0 === KC ? 1 / 0 : vC / Math.abs(KC), LC > 0 ? (PC / 2 - DC.bottom) / LC : LC < 0 ? (DC.top - PC / 2) / LC : 1 / 0);
      return !Number.isFinite(bC) || bC < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + KC * bC / aC * 100,
        y: 50 + LC * bC / PC * 100
      }
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  41628: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    const oC = 1e3;

    function aC(CC, DC) {
      const lC = performance.now() + CC;
      return 0 !== DC && Math.abs(lC - DC) < oC ? DC : lC
    }
  },
  41632: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => LC
    });
    var oC = lC(38808),
      aC = lC(1312),
      PC = lC(1386),
      AC = lC(40568),
      KC = lC(40619);
    class LC {
      constructor(CC, DC) {
        var lC;
        this.classes = CC, this.distanceKey = DC, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.uQ = !1, this.aE = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.aE), null === (lC = window.visualViewport) || void 0 === lC || lC.addEventListener("resize", this.aE)
      }
      bindMarker(CC) {
        const DC = this.refs.get(CC);
        if (DC) return DC;
        const lC = DC => {
          var oC;
          null === (oC = this.markers.get(CC)) || void 0 === oC || oC.stopObserving(), this.markers.delete(CC), DC && !this.uQ ? (this.markers.set(CC, this.mount(DC)), this.refs.set(CC, lC)) : this.refs.delete(CC)
        };
        return this.refs.set(CC, lC), lC
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(CC) {
        this.render = CC
      }
      update(CC, DC, lC, oC, aC) {
        const PC = this.markers.get(CC);
        PC && (PC.target ??= [0, 0, 0], PC.target[0] = DC, PC.target[1] = lC, PC.target[2] = oC, this.place(PC), this.TD(PC, aC && Math.hypot(DC - aC[0], lC - aC[1], oC - aC[2])))
      }
      dispose() {
        var CC;
        this.uQ = !0, window.removeEventListener("resize", this.aE), null === (CC = window.visualViewport) || void 0 === CC || CC.removeEventListener("resize", this.aE);
        for (const DC of this.markers.values()) DC.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(CC) {
        const {
          render: DC,
          viewport: lC
        } = this;
        if (!DC || !CC.target) return;
        const oC = (50 - DC.screenBandPct.y) / 100 * lC.height,
          aC = {
            x: CC.halfSize.width + 8,
            top: CC.halfSize.height + 8,
            bottom: CC.halfSize.height + CC.labelsBelow + oC
          },
          PC = DC.projectWorldPosToViewport(CC.target),
          LC = null !== PC && void 0 !== PC ? PC : DC.projectWorldPosToScreenPos(CC.target),
          vC = (0, KC.e)({
            x: LC.x,
            y: LC.y,
            text: PC
          }, aC, lC);
        (0, AC.e)(CC.root, Math.round(100 * vC.x) / 100, Math.round(100 * vC.y) / 100)
      }
      TD(CC, DC) {
        if (null === DC) return void(null !== CC.metres && (CC.metres = null, CC.distance.textContent = ""));
        const lC = Date.now();
        (null === CC.metres || (0, oC.c)(DC, CC.metres, CC.metresShownAt)) && (CC.metres = Math.round(DC), CC.metresShownAt = lC, CC.distance.textContent = (0, aC.A)(PC.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(CC.metres)
        }))
      }
      mount(CC) {
        const DC = {
            root: CC,
            distance: CC.querySelector(`.${this.classes.distance}`),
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
          lC = CC.querySelector(`.${this.classes.labels}`),
          oC = new ResizeObserver((() => {
            DC.halfSize = {
              width: Math.max(CC.offsetWidth, lC.offsetWidth) / 2,
              height: CC.offsetHeight / 2
            }, DC.labelsBelow = lC.offsetTop + lC.offsetHeight - CC.offsetHeight, this.place(DC)
          }));
        return oC.observe(CC, {
          box: "border-box"
        }), oC.observe(lC, {
          box: "border-box"
        }), DC.stopObserving = () => {
          oC.disconnect()
        }, DC
      }
    }
  },
  41602: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => vD
    });
    const oC = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back"];
    var aC = lC(81),
      PC = lC(3597),
      AC = lC(41611),
      KC = lC(39094),
      LC = lC(38783),
      vC = lC(2004),
      bC = lC(29);
    const cC = {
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
    const hC = 32;

    function kC(CC, DC, lC, oC) {
      return {
        tag: "line",
        attrs: {
          x1: CC,
          y1: DC,
          x2: lC,
          y2: oC,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function QC(CC) {
      return {
        tag: "circle",
        attrs: {
          cx: hC,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hC,
          r: CC,
          class: "Fill"
        }
      }
    }

    function rC(CC, DC) {
      return {
        tag: "path",
        attrs: {
          d: CC,
          "stroke-width": DC
        }
      }
    }

    function yC(CC, DC, lC) {
      return {
        tag: "circle",
        attrs: {
          cx: hC,
          cy: hC,
          r: CC,
          "stroke-width": DC,
          class: lC
        }
      }
    }

    function iC(CC, DC, lC) {
      return {
        tag: "text",
        attrs: {
          x: CC,
          y: DC,
          class: "Fill Label"
        },
        text: lC
      }
    }
    const XC = {
      pistol: CC => [kC(hC, hC - CC - 5, hC, hC - CC), kC(hC - CC - 5, hC, hC - CC, hC), kC(hC + CC, hC, hC + CC + 5, hC), QC(1.4)],
      rifle: CC => [kC(hC, hC - CC - 8, hC, hC - CC), kC(hC, hC + CC, hC, hC + CC + 8), kC(hC - CC - 8, hC, hC - CC, hC), kC(hC + CC, hC, hC + CC + 8, hC), QC(1)],
      smg: CC => {
        const DC = Math.PI / 2,
          lC = [];
        for (let AC = 0; AC < 4; AC++) lC.push((aC = AC * DC + .35, PC = (AC + 1) * DC - .35, rC(`M${hC+(oC=6+CC)*Math.cos(aC)} ${hC+oC*Math.sin(aC)} A${oC} ${oC} 0 0 1 ${hC+oC*Math.cos(PC)} ${hC+oC*Math.sin(PC)}`, 2)));
        var oC, aC, PC;
        return [...lC, QC(1.4)]
      },
      shotgun: CC => [yC(CC, 3, "Ring Outline"), yC(CC, 1.5, "Ring")],
      marksman: CC => [rC(`M${26-CC/2} ${39+CC/2} L32 33 L${38+CC/2} ${39+CC/2}`, 2), kC(14 - CC, hC, 24 - CC, hC, 1.5), kC(40 + CC, hC, 50 + CC, hC, 1.5), kC(14 - CC, 30, 14 - CC, 34, 1.5), kC(50 + CC, 30, 50 + CC, 34, 1.5)],
      machineGun: CC => {
        const DC = 10 + CC,
          lC = [];
        for (const [oC, aC] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) lC.push(rC(`M${hC+oC*DC} ${hC+aC*(DC-5)} L${hC+oC*DC} ${hC+aC*DC} L${hC+oC*(DC-5)} ${hC+aC*DC}`, 2));
        return [...lC, kC(hC, 28, hC, 36, 1.5), kC(28, hC, 36, hC, 1.5)]
      },
      launcher: () => [kC(14, 30, 50, 30, 1.5), kC(hC, 24, hC, 52, 1.5), kC(28, 38, 36, 38, 1.5), kC(29, 44, 35, 44, 1.5), kC(30, 50, 34, 50, 1.5), iC(38, 40, "100"), iC(37, 46, "200"), QC(1.4, 30)],
      melee: () => [rC("M32 26 L38 32 L32 38 L26 32 Z", 1.5), QC(1.2)],
      throwable: () => [QC(1.6)]
    };

    function RC(CC) {
      let {
        tag: DC,
        attrs: lC,
        text: oC
      } = CC, aC = `<${DC}`;
      for (const [PC, AC] of Object.entries(lC)) aC += ` ${PC}="${AC}"`;
      return void 0 === oC ? `${aC}/>` : `${aC}>${oC}</${DC}>`
    }
    class EC {
      constructor(CC, DC) {
        this.api = CC, this.localPlayerId = DC, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = CC => {
          this.element = CC, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, CC && !this.enabled && (CC.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, vC.getRemInPx)()))
        }, this.tokens = [bC.h.subscribe("aimingOverlay", (CC => {
          this.sniperOverlay = "sniper" === CC
        })), bC.h.subscribe("mouseState", (CC => {
          let {
            isDown: DC
          } = CC;
          this.mouseDown = DC
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      fn(CC) {
        CC !== this.enabled && (this.enabled = CC, this.drawnVisible = null, CC || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(CC, DC) {
        var lC, oC;
        if (!this.enabled) return;
        const {
          api: aC
        } = this, PC = aC.isAlive(this.localPlayerId) && null !== (lC = null === (oC = aC.joC(this.localPlayerId)) || void 0 === oC ? void 0 : oC.name) && void 0 !== lC ? lC : null, AC = (KC = PC) && cC[KC] || null;
        var KC;
        if (this.setOwnsCrosshair(null !== AC), !this.element) return;
        const LC = aC.getHeldGunInaccuracy(),
          vC = null !== LC,
          bC = null !== AC && !this.sniperOverlay && aC.isCrosshairShown();
        if (bC !== this.drawnVisible && (this.drawnVisible = bC, this.element.style.display = bC ? "block" : "none"), !bC) return;
        const hC = vC ? function(CC) {
            return "launcher" === CC || "melee" === CC || "throwable" === CC ? "none" : "shotgun" === CC ? "cone" : "offset"
          }(AC) : "none",
          kC = null !== LC && void 0 !== LC ? LC : 0;
        "cone" === hC ? this.drawCone(AC, this.coneRadiusVh(kC, DC) * this.gapPerVh, CC) : (this.coneDrawn = !1, this.draw(AC, "none" === hC ? 2 : this.offsetGap(kC)));
        const QC = !vC && this.mouseDown;
        QC !== this.drawnPressed && (this.drawnPressed = QC, this.element.classList.toggle("Pressed", QC))
      }
      dispose() {
        for (const CC of this.tokens) bC.h.unsubscribe(CC);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(CC, DC) {
        var lC, oC;
        CC !== this.drawnFamily ? (this.drawnFamily = CC, this.drawnGap = DC, this.element.innerHTML = function(CC, DC) {
          return `<svg viewBox="0 0 64 64">${XC[CC](DC).map(RC).join("")}</svg>`
        }(CC, DC), this.shapes = Array.from(null !== (lC = null === (oC = this.element.firstElementChild) || void 0 === oC ? void 0 : oC.children) && void 0 !== lC ? lC : [])) : DC !== this.drawnGap && (this.drawnGap = DC, function(CC, DC, lC) {
          const oC = XC[DC](lC);
          for (let aC = 0; aC < oC.length; aC++)
            for (const [DC, lC] of Object.entries(oC[aC].attrs)) {
              const oC = String(lC);
              CC[aC].getAttribute(DC) !== oC && CC[aC].setAttribute(DC, oC)
            }
        }(this.shapes, CC, DC))
      }
      drawCone(CC, DC, lC) {
        CC === this.drawnFamily && this.coneDrawn ? this.shownRadius += (DC - this.shownRadius) * (1 - Math.exp(-lC / 80)) : this.shownRadius = DC, this.coneDrawn = !0, this.draw(CC, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(CC, DC) {
        if (!(DC > 0)) return 1;
        const lC = CC * KC.l / 2;
        return Math.max(50 * Math.tan(lC) / DC, 1)
      }
      offsetGap(CC) {
        const DC = 2 + ((0, LC.h)(CC) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * DC) / 2)
      }
      setOwnsCrosshair(CC) {
        CC !== this.ownsCrosshair && (this.ownsCrosshair = CC, document.body.classList.toggle("FrontlineCustomCrosshair", CC))
      }
    }
    var xC = lC(1214),
      nC = lC.n(xC),
      wC = lC(38756),
      uC = lC(35967),
      jC = lC(1312),
      SC = lC(1692),
      BC = lC(38770),
      sC = lC(41620),
      ZC = lC(41628);
    const UC = "frontlineHudChanged",
      TC = "frontlineScoreboardChanged";
    class dC {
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
      nc(CC) {
        this.wire = CC, bC.h.zb(UC, CC, !0)
      }
      receiveScoreboard(CC) {
        const DC = "scoreboard" === CC[0] ? (0, ZC.c)(CC[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: CC,
          endsAt: DC
        }, bC.h.zb(TC, this.scoreboard, !0)
      }
    }
    var MC = lC(1431);
    const IC = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function eC(CC) {
      let {
        className: DC,
        point: lC
      } = CC;
      const [oC, aC, PC, AC, KC, LC] = lC;
      return (0, MC.jsxs)("div", {
        className: nC()(DC, `Owner-${aC||"None"}`, `Leader-${AC||"None"}`, {
          Contested: KC,
          Here: LC
        }),
        children: [(0, MC.jsx)("span", {
          className: "FrontlinePointLetter",
          children: oC
        }), (0, MC.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${PC}%`
          }
        })]
      })
    }
    const qC = (0, aC.memo)((function(CC) {
        let {
          points: DC,
          markers: lC
        } = CC;
        const {
          t: oC
        } = (0, jC.E)();
        return DC ? (0, MC.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: DC.map((CC => {
            const [DC, , , , , , , aC] = CC;
            return (0, MC.jsxs)("div", {
              ref: lC.points.bindMarker(DC),
              className: "FrontlinePointMarker",
              children: [(0, MC.jsx)(eC, {
                className: "FrontlinePointMarkerTile",
                point: CC
              }), (0, MC.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [aC && (0, MC.jsx)("span", {
                  className: nC()("FrontlinePointMarkerHomeTurf", `Team-${aC}`),
                  children: oC("frontlineHud:homeTurf", {
                    team: oC(IC[aC])
                  })
                }), (0, MC.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, DC)
          }))
        }) : null
      })),
      tC = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      FC = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function JC(CC) {
      let {
        hud: DC,
        crosshair: lC,
        damage: oC,
        markers: aC
      } = CC;
      const PC = (0, SC.k)(UC, DC.getWire()),
        AC = (0, SC.k)(TC, DC.getScoreboard());
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)(sC.c, {
          controller: oC
        }), (0, MC.jsx)(qC, {
          points: "scoreboard" === AC.wire[0] ? AC.wire[6] : null,
          markers: aC
        }), (0, MC.jsx)(VC, {
          view: AC
        }), (0, MC.jsx)("div", {
          className: "FrontlineReticle",
          ref: lC.bindElement
        }), (0, MC.jsx)(wC.f, {
          children: (0, MC.jsx)(OC, {
            wire: PC
          })
        })]
      })
    }
    const OC = (0, aC.memo)((function(CC) {
        let {
          wire: DC
        } = CC;
        const {
          t: lC
        } = (0, jC.E)();
        if ("capture" === DC[0]) {
          const [, CC, oC, aC, PC, AC, KC] = DC, LC = Math.round(aC / 100 * 24);
          return (0, MC.jsxs)("div", {
            className: nC()("FrontlinePlate", `Status-${oC}`, `Leader-${PC||"None"}`),
            children: [(0, MC.jsx)(fC, {}), (0, MC.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, MC.jsx)("span", {
                className: "FrontlineObjective",
                children: CC
              }), (0, MC.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, MC.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: lC("frontlineHud:objective", {
                    point: CC,
                    friendly: AC,
                    enemy: KC
                  })
                }), (0, MC.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: lC(tC[oC])
                })]
              }), (0, MC.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(aC).padStart(3, "0"), (0, MC.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, MC.jsx)(WC, {
              segments: 24,
              lit: LC
            })]
          })
        }
        if ("alert" === DC[0]) {
          const [, CC, oC, aC] = DC;
          return (0, MC.jsxs)("div", {
            className: nC()("FrontlinePlate", "FrontlineAlert", `Tone-${aC}`),
            children: [(0, MC.jsx)(fC, {}), (0, MC.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: lC(FC[CC])
            }), (0, MC.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: oC
            })]
          })
        }
        return null
      })),
      VC = (0, aC.memo)((function(CC) {
        let {
          view: DC
        } = CC;
        const {
          t: lC
        } = (0, jC.E)(), oC = (0, aC.useRef)(null), PC = function(CC, DC) {
          const [lC, oC] = (0, aC.useState)(!1);
          return (0, aC.useLayoutEffect)((() => {
            const DC = CC.current;
            if (!DC) return;
            const lC = document.querySelector(`.${uC.g}`),
              aC = document.querySelector(`.${uC.j}`),
              PC = () => {
                var CC;
                const PC = DC.querySelector(".FrontlineTeamTrack"),
                  AC = (0, vC.getRemInPx)(),
                  KC = DC.getBoundingClientRect().width - 2 * (null !== (CC = null === PC || void 0 === PC ? void 0 : PC.getBoundingClientRect().width) && void 0 !== CC ? CC : 0),
                  LC = window.innerWidth / 2,
                  bC = lC ? lC.getBoundingClientRect().right : 0,
                  cC = aC ? aC.getBoundingClientRect().left : window.innerWidth,
                  hC = Math.min(LC - bC, cC - LC) - uC.e - KC / 2,
                  kC = hC < 6 * AC,
                  QC = kC ? (window.innerWidth - KC) / 2 - uC.e : hC;
                DC.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(QC,14*AC)))}px`), oC(kC)
              };
            PC();
            const AC = new ResizeObserver(PC);
            for (const CC of [DC, lC, aC]) CC && AC.observe(CC);
            return window.addEventListener("resize", PC), () => {
              AC.disconnect(), window.removeEventListener("resize", PC)
            }
          }), [CC, DC]), lC
        }(oC, "scoreboard" === DC.wire[0]);
        if ("scoreboard" !== DC.wire[0]) return null;
        const [, AC, KC, LC, bC, , cC] = DC.wire, hC = "Red" === AC ? "Blue" : "Red";
        return (0, MC.jsxs)("div", {
          className: nC()("FrontlineScoreboardContainer", {
            Below: PC
          }),
          children: [(0, MC.jsxs)("div", {
            ref: oC,
            className: "FrontlineScoreboard",
            children: [(0, MC.jsx)(fC, {}), (0, MC.jsx)(HC, {
              team: AC,
              tickets: KC,
              goal: bC,
              side: "Friendly"
            }), (0, MC.jsx)("div", {
              className: "FrontlinePoints",
              children: cC.map((CC => (0, MC.jsx)(eC, {
                className: "FrontlinePoint",
                point: CC
              }, CC[0])))
            }), (0, MC.jsx)(HC, {
              team: hC,
              tickets: LC,
              goal: bC,
              side: "Enemy"
            })]
          }), (0, MC.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, MC.jsx)(mC, {
              endsAt: DC.endsAt
            }), (0, MC.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: lC("frontlineHud:ticketGoal", {
                goal: bC
              })
            })]
          })]
        })
      }));

    function HC(CC) {
      let {
        team: DC,
        tickets: lC,
        goal: oC,
        side: aC
      } = CC;
      const {
        t: PC
      } = (0, jC.E)(), AC = String(lC).padStart(3, "0"), KC = AC.search(/[1-9]/), LC = -1 === KC ? AC : AC.slice(0, KC), vC = Math.min(20, Math.floor(lC / oC * 20));
      return (0, MC.jsxs)("div", {
        className: nC()("FrontlineTeamScore", aC, `Team-${DC}`),
        children: [(0, MC.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, MC.jsx)("span", {
            className: "Lead",
            children: LC
          }), -1 !== KC && AC.slice(KC)]
        }), (0, MC.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, MC.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: PC(IC[DC])
          }), (0, MC.jsx)(WC, {
            segments: 20,
            lit: vC
          })]
        })]
      })
    }

    function WC(CC) {
      let {
        segments: DC,
        lit: lC
      } = CC;
      return (0, MC.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: DC
        }, ((CC, DC) => (0, MC.jsx)("i", {
          className: nC()({
            Lit: DC < lC
          })
        }, DC)))
      })
    }

    function mC(CC) {
      let {
        endsAt: DC
      } = CC;
      const lC = (0, BC.i)(DC);
      return (0, MC.jsx)("div", {
        className: nC()("FrontlineClock", {
          Urgent: lC <= 60
        }),
        children: (0, BC.d)(lC)
      })
    }

    function fC() {
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, MC.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var GC = lC(41632);
    class gC {
      constructor(CC) {
        this.hud = CC, this.points = new GC.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(CC, DC) {
        this.points.setRender(CC);
        const lC = this.hud.getScoreboard().wire;
        if ("scoreboard" === lC[0] && this.points.hasMarkers())
          for (const [oC, , , , , , aC] of lC[6]) aC && this.points.update(oC, aC[0], aC[1] + 2.5, aC[2], DC)
      }
    }
    var zC = lC(7645),
      YC = lC(3907);
    const NC = "frontlineRoundEndChanged";
    class pC {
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
      nc(CC) {
        const DC = "roundEnd" === CC[0] ? performance.now() + CC[5] : 0;
        this.view = {
          wire: CC,
          key: this.view.key + 1,
          endsAt: DC
        }, bC.h.zb(NC, this.view, !0)
      }
    }
    var CD = lC(3353);
    const DD = (0, aC.lazy)((() => (0, YC.e)(Promise.all([lC.e(274), lC.e(232)]).then((() => lC(54636))), (CC => CC.FrontlineMvpLineup)))),
      lD = [4800, 4e3, 3200],
      oD = [1, 0, 2],
      aD = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      PD = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function AD(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, SC.k)(NC, DC.getView()),
        oC = (0, BC.e)(lC.endsAt);
      return "roundEnd" !== lC.wire[0] || 1e3 * oC < -2e3 ? null : (0, MC.jsx)(KD, {
        wire: lC.wire,
        secondsLeft: Math.max(0, Math.ceil(oC))
      }, lC.key)
    }
    const KD = (0, aC.memo)((function(CC) {
      let {
        wire: DC,
        secondsLeft: lC
      } = CC;
      const {
        t: PC
      } = (0, jC.E)();
      (0, aC.useEffect)((() => (0, CD.g)()), []);
      const [, AC, KC, LC, vC, , bC, cC] = DC, hC = (0, aC.useMemo)((() => oD.filter((CC => CC < cC.length))), [cC]), kC = (0, aC.useMemo)((() => hC.map((CC => {
        const [, , , , , DC, lC] = cC[CC];
        return {
          cosmetics: oC.map(((CC, lC) => [CC, DC[lC]])),
          size: 0 === CC ? 1.15 : .85,
          heldGun: {
            name: lC,
            aimed: 0 === CC
          },
          showAfterMs: lD[CC]
        }
      }))), [cC, hC]);
      return (0, MC.jsxs)("div", {
        className: nC()("FrontlineRoundEnd", `Result-${AC}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, MC.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, MC.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, MC.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, MC.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, MC.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (QC = PC(aD[AC]), /\p{Script=Arabic}/u.test(QC) ? [QC] : (0, zC.b)(QC)).map(((CC, DC) => (0, MC.jsx)("span", {
              style: {
                "--letter": DC
              },
              children: CC
            }, DC)))]
          }), (0, MC.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [KC && "victory" === AC && (0, MC.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: PC("frontlineRoundEnd:comeback")
            }), (0, MC.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, MC.jsx)("b", {
                className: "Friendly",
                children: LC
              }), " \u2013 ", (0, MC.jsx)("b", {
                className: "Enemy",
                children: vC
              })]
            })]
          })]
        }), hC.length > 0 && (0, MC.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": hC.length
          },
          children: [(0, MC.jsx)(aC.Suspense, {
            fallback: null,
            children: (0, MC.jsx)(DD, {
              className: "FrontlineRoundEndLineup",
              players: kC
            })
          }), hC.map((CC => (0, MC.jsx)(LD, {
            mvp: cC[CC],
            place: CC
          }, CC)))]
        }), (0, MC.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: PC("frontlineRoundEnd:nextFront", {
            map: bC,
            seconds: String(lC)
          })
        })]
      });
      var QC
    }));

    function LD(CC) {
      let {
        mvp: DC,
        place: lC
      } = CC;
      const {
        t: oC
      } = (0, jC.E)(), [aC, PC, AC, KC, LC] = DC, [vC, bC] = oC(function(CC, DC) {
        return 1 === DC && "damage" !== CC ? `frontlineRoundEnd:${CC}One` : `frontlineRoundEnd:${CC}`
      }(AC, KC), {
        name: "\0",
        count: KC.toLocaleString()
      }).split("\0");
      return (0, MC.jsxs)("div", {
        className: nC()("FrontlineMvpCard", `Place-${lC+1}`, `Team-${PC}`),
        style: {
          "--revealMs": `${lD[lC]}ms`
        },
        children: [(0, MC.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, MC.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, MC.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: oC(PD[lC])
        }), (0, MC.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [vC, (0, MC.jsx)("span", {
            className: "FrontlineMvpName",
            children: aC
          }), bC]
        }), (0, MC.jsx)("div", {
          className: "FrontlineMvpKit",
          children: LC
        })]
      })
    }
    const vD = function(CC, DC, lC, oC) {
      let {
        localPlayerId: KC
      } = oC;
      const LC = new dC,
        vC = new pC;
      let bC = null,
        cC = null,
        hC = null,
        kC = null,
        QC = null,
        rC = [!1, !1];
      const yC = () => {
        var CC, DC;
        const [lC, oC] = rC;
        null === (CC = cC) || void 0 === CC || CC.fn(!lC), null === (DC = hC) || void 0 === DC || DC.fn(!oC)
      };
      return {
        onCreate: CC => {
          bC = CC, cC = new EC(CC, KC), hC = new AC.c(CC, KC), kC = new gC(LC), yC(), QC = (0, PC.I)((0, aC.createElement)(aC.Fragment, null, (0, aC.createElement)(JC, {
            hud: LC,
            crosshair: cC,
            damage: hC,
            markers: kC
          }), (0, aC.createElement)(AD, {
            controller: vC
          })))
        },
        onClose: () => {
          var CC, DC, lC, oC;
          null === (CC = QC) || void 0 === CC || CC(), null === (DC = cC) || void 0 === DC || DC.dispose(), cC = null, null === (lC = hC) || void 0 === lC || lC.dispose(), hC = null, null === (oC = kC) || void 0 === oC || oC.points.dispose(), kC = null, bC = null
        },
        onAfterRender: (CC, DC) => {
          var lC, oC, aC, PC, AC;
          null === (lC = cC) || void 0 === lC || lC.frame(CC, DC.tanHalfFovY), null === (oC = hC) || void 0 === oC || oC.frame(DC.cameraHeading), null === (aC = kC) || void 0 === aC || aC.frame(DC, null !== (PC = null === (AC = bC) || void 0 === AC ? void 0 : AC.getPositionView(KC)) && void 0 !== PC ? PC : null)
        },
        onReceivedMessageFromServer: (CC, DC) => {
          "frontlineHud" === CC ? LC.nc(DC) : "frontlineScoreboard" === CC ? LC.receiveScoreboard(DC) : "frontlineRoundEnd" === CC ? vC.nc(DC) : "frontlinePrefs" === CC && (rC = DC, yC())
        }
      }
    }
  },
  41620: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(81),
      aC = lC(1431);
    const PC = (0, oC.memo)((function(CC) {
      let {
        controller: DC
      } = CC;
      return (0, aC.jsxs)("div", {
        className: "DamageFeedback",
        ref: DC.bindElement,
        children: [(0, aC.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aC.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aC.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41611: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => KC
    });
    var oC = lC(29);
    const aC = "DamageFeedbackArcsShown",
      PC = .45,
      AC = .2;
    class KC {
      constructor(CC, DC) {
        let {
          arcs: lC = !0,
          edgeGlow: aC = !0,
          lowHealthShade: PC = !0,
          enabled: AC = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = CC, this.localPlayerId = DC, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.ka = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = CC => {
          var DC, lC;
          this.clearHits(), this.root = CC, this.lowLayer = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackLow")) && void 0 !== DC ? DC : null, this.arcLayer = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.querySelector(".DamageFeedbackArcs")) && void 0 !== lC ? lC : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: lC,
          edgeGlow: aC,
          lowHealthShade: PC
        }, this.enabled = AC, this.token = oC.h.subscribe("damagedByOtherPlayer", (CC => {
          let {
            direction: DC,
            ca: lC
          } = CC;
          this.onHurt(DC, lC)
        })), this.syncHealth(), this.showCustomDamage()
      }
      fn(CC) {
        CC !== this.enabled && (this.enabled = CC, this.showCustomDamage(), CC || this.clearHits(), this.showRoot())
      }
      frame(CC) {
        this.syncHealth(), this.cameraHeading = CC;
        for (const DC of this.arcs) this.drawArcAngle(DC)
      }
      dispose() {
        oC.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aC)
      }
      showCustomDamage() {
        document.body.classList.toggle(aC, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const CC = this.api.getClientOption(this.localPlayerId, "_health"),
          DC = this.api.getClientOption(this.localPlayerId, "_shield"),
          lC = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(CC, this.readHealth) && Object.is(DC, this.readShield) && Object.is(lC, this.readMaxHealth)) return;
        if (this.readHealth = CC, this.readShield = DC, this.readMaxHealth = lC, null === CC || void 0 === CC || !lC) return this.lastHealthPool = null, this.maxHealth = null, this.ka = 1, this.dead = !1, void this.drawLow();
        const oC = CC + (null !== DC && void 0 !== DC ? DC : 0);
        if (null !== this.lastHealthPool && oC < this.lastHealthPool) {
          const CC = performance.now(),
            DC = (this.lastHealthPool - oC) / lC;
          this.lastDrop = CC - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + DC,
            at: this.lastDrop.at
          } : {
            frac: DC,
            at: CC
          }
        }
        this.dead = CC <= 0, this.dead && this.clearHits(), this.lastHealthPool = oC, this.maxHealth = lC, this.ka = CC > 0 ? CC / lC : 1, this.drawLow()
      }
      onHurt(CC, DC) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const lC = Math.min(1, this.takeDamageFrac(DC) / .3);
        null !== CC && this.parts.arcs && this.showArc(CC, lC), this.parts.edgeGlow && this.flashEdge(null === CC ? null : CC - this.cameraHeading, .4 + .6 * lC)
      }
      takeDamageFrac(CC) {
        if (void 0 !== CC && this.maxHealth) return CC / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: DC
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, DC
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const CC = vC((PC - this.ka) / .25),
          DC = vC((AC - this.ka) / .15000000000000002),
          lC = this.ka < PC;
        this.lowLayer.classList.toggle("Active", lC), this.lowLayer.classList.toggle("Critical", this.ka < AC), this.lowLayer.style.opacity = String(lC ? .55 + .3 * CC + .15 * DC : 0)
      }
      showArc(CC, DC) {
        var lC, oC;
        if (!this.arcLayer) return;
        let aC = this.arcs.find((DC => LC(DC.direction, CC) < .6));
        if (!aC) {
          const DC = document.createElement("div");
          DC.className = "DamageFeedbackArc", DC.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(DC), aC = {
            element: DC,
            direction: CC,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aC)
        }
        aC.direction = CC, this.drawArcAngle(aC);
        const PC = aC.fade ? Number(getComputedStyle(aC.element).opacity) : 0;
        null === (lC = aC.fade) || void 0 === lC || lC.cancel(), null === (oC = aC.pop) || void 0 === oC || oC.cancel(), aC.element.style.opacity = "1";
        const AC = aC.element.animate([{
          opacity: PC
        }, {
          opacity: 1
        }], 144);
        aC.fade = AC, aC.pop = aC.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * DC
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const KC = aC;
        AC.onfinish = () => {
          if (KC.fade !== AC) return;
          const CC = KC.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          CC.startTime = AC.startTime, KC.fade = CC, CC.onfinish = () => {
            KC.fade === CC && (KC.element.remove(), bC(this.arcs, KC))
          }
        }
      }
      drawArcAngle(CC) {
        const DC = CC.direction - this.cameraHeading;
        (null === CC.drawnAngle || Math.abs(DC - CC.drawnAngle) > .005) && (CC.drawnAngle = DC, CC.element.style.rotate = `${DC}rad`)
      }
      flashEdge(CC, DC) {
        var lC, oC, aC;
        if (!this.root) return;
        let PC = this.flashes.find((DC => null === DC.angle || null === CC ? DC.angle === CC : LC(DC.angle, CC) < .5));
        if (!PC) {
          const DC = document.createElement("div");
          DC.className = "DamageFeedbackFlash";
          const lC = DC.appendChild(document.createElement("div"));
          lC.className = "DamageFeedbackFlashGlow", this.root.insertBefore(DC, this.arcLayer), PC = {
            element: DC,
            glow: lC,
            angle: CC,
            level: 0,
            animation: null
          }, this.flashes.push(PC)
        }
        const AC = null === (lC = PC.animation) || void 0 === lC || null === (oC = lC.effect) || void 0 === oC ? void 0 : oC.getComputedTiming().progress,
          KC = null === AC || void 0 === AC ? 0 : PC.level * (1 - AC);
        PC.level = Math.min(1, Math.max(DC, KC + .6 * DC)), PC.angle = CC;
        const {
          x: vC,
          y: cC,
          rx: hC,
          ry: kC
        } = function(CC, DC) {
          const lC = window.innerWidth,
            oC = window.innerHeight;
          if (null === CC) return {
            x: lC / 2,
            y: oC / 2,
            rx: 0,
            ry: 0
          };
          const aC = Math.sin(CC),
            PC = -Math.cos(CC),
            AC = lC / 2 / Math.max(1e-6, Math.abs(aC)),
            KC = oC / 2 / Math.max(1e-6, Math.abs(PC)),
            LC = Math.min(AC, KC),
            vC = Math.round(lC / 2 + aC * LC),
            bC = Math.round(oC / 2 + PC * LC),
            cC = oC / 100 * (.85 + .25 * DC),
            hC = AC <= KC,
            kC = Math.round((hC ? 30 : 74) * cC),
            QC = Math.round((hC ? 58 : 26) * cC);
          return {
            x: vC,
            y: bC,
            rx: kC,
            ry: QC
          }
        }(CC, PC.level), {
          style: QC
        } = PC.glow;
        PC.glow.classList.toggle("Everywhere", null === CC), QC.setProperty("--glowX", `${vC}px`), QC.setProperty("--glowY", `${cC}px`), QC.setProperty("--glowRx", `${hC}px`), QC.setProperty("--glowRy", `${kC}px`), PC.element.style.transformOrigin = `${vC}px ${cC}px`, null === (aC = PC.animation) || void 0 === aC || aC.cancel();
        const rC = PC.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: PC.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * PC.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * PC.level
        });
        PC.animation = rC;
        const yC = PC;
        rC.onfinish = () => {
          yC.animation === rC && (yC.element.remove(), bC(this.flashes, yC))
        }
      }
      clearHits() {
        for (const oC of this.arcs) {
          var CC, DC;
          null === (CC = oC.fade) || void 0 === CC || CC.cancel(), oC.fade = null, null === (DC = oC.pop) || void 0 === DC || DC.cancel(), oC.element.remove()
        }
        this.arcs.length = 0;
        for (const oC of this.flashes) {
          var lC;
          null === (lC = oC.animation) || void 0 === lC || lC.cancel(), oC.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function LC(CC, DC) {
      return Math.abs(Math.atan2(Math.sin(CC - DC), Math.cos(CC - DC)))
    }

    function vC(CC) {
      return Math.max(0, Math.min(1, CC))
    }

    function bC(CC, DC) {
      const lC = CC.indexOf(DC); - 1 !== lC && CC.splice(lC, 1)
    }
  },
  7645: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    const oC = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function aC(CC) {
      return null === oC ? Array.from(CC) : Array.from(oC.segment(CC), (CC => {
        let {
          segment: DC
        } = CC;
        return DC
      }))
    }
  },
  40568: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => AC,
      f: () => PC
    });
    const oC = new WeakMap;

    function aC(CC) {
      let DC = oC.get(CC);
      return DC || (DC = {
        hidden: CC.hidden,
        x: NaN,
        y: NaN
      }, oC.set(CC, DC)), DC
    }

    function PC(CC, DC) {
      const lC = aC(CC);
      lC.hidden !== DC && (lC.hidden = DC, CC.hidden = DC)
    }

    function AC(CC, DC, lC) {
      const oC = aC(CC);
      oC.x === DC && oC.y === lC || (oC.x = DC, oC.y = lC, CC.style.translate = `${DC}vw ${lC}vh`)
    }
  },
  39121: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => oC
    });
    const oC = {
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
for (const CC in modules) Object.freeze(modules[CC]);