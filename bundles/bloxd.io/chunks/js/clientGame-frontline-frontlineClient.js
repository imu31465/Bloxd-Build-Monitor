export const id = 18;
export const ids = [18];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  38196: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      g: () => iX,
      k: () => LX,
      m: () => cX,
      p: () => GX
    });
    var fX = CX(58),
      aX = CX(4334),
      nX = CX(3570),
      AX = CX(27);
    const oX = 8,
      iX = "InGameHeaderContainer",
      LX = "TopRightElements";

    function cX(XX) {
      const [RX] = (0, aX.b)(), [CX, nX] = (0, fX.useState)(!1);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const RX = document.querySelector(`.${iX}`),
          CX = document.querySelector(`.${LX}`),
          fX = () => {
            const fX = XX.getBoundingClientRect(),
              aX = RX ? RX.getBoundingClientRect().right : 0,
              AX = CX ? CX.getBoundingClientRect().left : window.innerWidth,
              iX = fX.left < aX + oX,
              LX = fX.right > AX - oX;
            nX(iX || LX)
          };
        fX();
        const aX = new ResizeObserver(fX);
        return aX.observe(XX), RX && aX.observe(RX), CX && aX.observe(CX), () => {
          aX.disconnect()
        }
      }), [XX, RX]), CX
    }
    const dX = `.InGameUi .${iX}`,
      hX = [dX, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PX = 1e3;

    function GX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XX,
        CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [aX, iX] = (0, fX.useState)(null);
      return (0, fX.useLayoutEffect)((() => {
        if (!XX) return;
        const fX = new ResizeObserver((() => {
          LX()
        }));
        fX.observe(XX), RX && RX !== XX && fX.observe(RX);
        let aX = [];

        function LX() {
          var nX, AX, LX;
          const cX = XX.getBoundingClientRect(),
            PX = function() {
              const XX = hX.map((XX => document.querySelector(XX))).filter((XX => null !== XX));
              for (const RX of XX) aX.includes(RX) || fX.observe(RX);
              for (const RX of aX) XX.includes(RX) || fX.unobserve(RX);
              return aX = XX, XX
            }(),
            GX = PX.filter((XX => {
              const RX = XX.getBoundingClientRect();
              return RX.width > 0 && RX.height > 0 && cX.left < RX.right + oX && cX.right > RX.left - oX
            }));
          if (0 === GX.length && !CX) return void iX(null);
          const NX = PX.find((XX => XX.matches(dX))),
            eX = Math.max(null !== (nX = null === NX || void 0 === NX ? void 0 : NX.getBoundingClientRect().bottom) && void 0 !== nX ? nX : 0, ...GX.map((XX => XX.getBoundingClientRect().bottom))),
            bX = null !== (AX = null === RX || void 0 === RX || null === (LX = RX.offsetParent) || void 0 === LX ? void 0 : LX.getBoundingClientRect().top) && void 0 !== AX ? AX : 0;
          iX(Math.ceil(eX + oX / 2) - Math.round(bX))
        }
        const cX = setInterval(LX, PX);
        LX(), window.addEventListener("resize", LX);
        const GX = (0, AX.m)(nX.f, LX);
        return () => {
          fX.disconnect(), clearInterval(cX), window.removeEventListener("resize", LX), GX()
        }
      }), [XX, RX, CX]), aX
    }
  },
  38142: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => aX,
      i: () => nX
    });
    var fX = CX(58);

    function aX(XX) {
      return oX(XX, iX)
    }

    function nX(XX) {
      return oX(XX, LX)
    }

    function AX(XX) {
      return `${Math.floor(XX/60)}:${String(XX%60).padStart(2,"0")}`
    }

    function oX(XX, RX) {
      const [, CX] = (0, fX.useState)(null);
      return (0, fX.useEffect)((() => {
        if (0 === XX) return;
        const fX = window.setInterval((() => {
          const fX = RX(XX);
          CX((RX => (null === RX || void 0 === RX ? void 0 : RX.endsAt) === XX && RX.value === fX ? RX : {
            endsAt: XX,
            value: fX
          }))
        }), 250);
        return () => {
          window.clearInterval(fX)
        }
      }), [XX, RX]), RX(XX)
    }

    function iX(XX) {
      return (XX - performance.now()) / 1e3
    }

    function LX(XX) {
      return Math.max(0, Math.ceil(iX(XX)))
    }
  },
  38190: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    const fX = [{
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

    function aX(XX, RX, CX) {
      const aX = Math.abs(XX - RX),
        nX = Date.now() - CX;
      for (const AX of fX)
        if (XX < AX.maxDist) return aX >= AX.hardUpdateDist || nX > AX.timeBetweenSoftChecks && aX >= AX.softUpdateDist;
      return !1
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  40080: (XX, RX, CX) => {
    function fX(XX, RX, CX) {
      var fX;
      const {
        width: aX,
        height: nX
      } = CX, AX = null !== (fX = XX.text) && void 0 !== fX ? fX : XX, oX = (AX.x / 100 - .5) * aX, iX = (AX.y / 100 - .5) * nX, LX = aX / 2 - RX.x;
      if (null !== XX.text && Math.abs(oX) <= LX && iX >= RX.top - nX / 2 && iX <= nX / 2 - RX.bottom) return {
        x: AX.x,
        y: AX.y
      };
      const cX = Math.min(0 === oX ? 1 / 0 : LX / Math.abs(oX), iX > 0 ? (nX / 2 - RX.bottom) / iX : iX < 0 ? (RX.top - nX / 2) / iX : 1 / 0);
      return !Number.isFinite(cX) || cX < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + oX * cX / aX * 100,
        y: 50 + iX * cX / nX * 100
      }
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  41120: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX
    });
    const fX = 1e3;

    function aX(XX, RX) {
      const CX = performance.now() + XX;
      return 0 !== RX && Math.abs(CX - RX) < fX ? RX : CX
    }
  },
  41129: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => iX
    });
    var fX = CX(38190),
      aX = CX(1275),
      nX = CX(1335),
      AX = CX(40023),
      oX = CX(40080);
    class iX {
      constructor(XX, RX) {
        var CX;
        this.classes = XX, this.distanceKey = RX, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.vG = !1, this.kS = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.kS), null === (CX = window.visualViewport) || void 0 === CX || CX.addEventListener("resize", this.kS)
      }
      bindMarker(XX) {
        const RX = this.refs.get(XX);
        if (RX) return RX;
        const CX = RX => {
          var fX;
          null === (fX = this.markers.get(XX)) || void 0 === fX || fX.stopObserving(), this.markers.delete(XX), RX && !this.vG ? (this.markers.set(XX, this.mount(RX)), this.refs.set(XX, CX)) : this.refs.delete(XX)
        };
        return this.refs.set(XX, CX), CX
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(XX) {
        this.render = XX
      }
      update(XX, RX, CX, fX, aX) {
        const nX = this.markers.get(XX);
        nX && (nX.target ??= [0, 0, 0], nX.target[0] = RX, nX.target[1] = CX, nX.target[2] = fX, this.place(nX), this.sR(nX, aX && Math.hypot(RX - aX[0], CX - aX[1], fX - aX[2])))
      }
      dispose() {
        var XX;
        this.vG = !0, window.removeEventListener("resize", this.kS), null === (XX = window.visualViewport) || void 0 === XX || XX.removeEventListener("resize", this.kS);
        for (const RX of this.markers.values()) RX.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(XX) {
        const {
          render: RX,
          viewport: CX
        } = this;
        if (!RX || !XX.target) return;
        const fX = (50 - RX.screenBandPct.y) / 100 * CX.height,
          aX = {
            x: XX.halfSize.width + 8,
            top: XX.halfSize.height + 8,
            bottom: XX.halfSize.height + XX.labelsBelow + fX
          },
          nX = RX.projectWorldPosToViewport(XX.target),
          iX = null !== nX && void 0 !== nX ? nX : RX.projectWorldPosToScreenPos(XX.target),
          LX = (0, oX.b)({
            x: iX.x,
            y: iX.y,
            text: nX
          }, aX, CX);
        (0, AX.e)(XX.root, Math.round(100 * LX.x) / 100, Math.round(100 * LX.y) / 100)
      }
      sR(XX, RX) {
        if (null === RX) return void(null !== XX.metres && (XX.metres = null, XX.distance.textContent = ""));
        const CX = Date.now();
        (null === XX.metres || (0, fX.b)(RX, XX.metres, XX.metresShownAt)) && (XX.metres = Math.round(RX), XX.metresShownAt = CX, XX.distance.textContent = (0, aX.z)(nX.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(XX.metres)
        }))
      }
      mount(XX) {
        const RX = {
            root: XX,
            distance: XX.querySelector(`.${this.classes.distance}`),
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
          CX = XX.querySelector(`.${this.classes.labels}`),
          fX = new ResizeObserver((() => {
            RX.halfSize = {
              width: Math.max(XX.offsetWidth, CX.offsetWidth) / 2,
              height: XX.offsetHeight / 2
            }, RX.labelsBelow = CX.offsetTop + CX.offsetHeight - XX.offsetHeight, this.place(RX)
          }));
        return fX.observe(XX, {
          box: "border-box"
        }), fX.observe(CX, {
          box: "border-box"
        }), RX.stopObserving = () => {
          fX.disconnect()
        }, RX
      }
    }
  },
  41100: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => LR
    });
    const fX = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back"];
    var aX = CX(58),
      nX = CX(3483),
      AX = CX(41103),
      oX = CX(38496),
      iX = CX(38155),
      LX = CX(1926),
      cX = CX(27);
    const dX = {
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
    const hX = 32;

    function PX(XX, RX, CX, fX) {
      return {
        tag: "line",
        attrs: {
          x1: XX,
          y1: RX,
          x2: CX,
          y2: fX,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function GX(XX) {
      return {
        tag: "circle",
        attrs: {
          cx: hX,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hX,
          r: XX,
          class: "Fill"
        }
      }
    }

    function NX(XX, RX) {
      return {
        tag: "path",
        attrs: {
          d: XX,
          "stroke-width": RX
        }
      }
    }

    function eX(XX, RX, CX) {
      return {
        tag: "circle",
        attrs: {
          cx: hX,
          cy: hX,
          r: XX,
          "stroke-width": RX,
          class: CX
        }
      }
    }

    function bX(XX, RX, CX) {
      return {
        tag: "text",
        attrs: {
          x: XX,
          y: RX,
          class: "Fill Label"
        },
        text: CX
      }
    }
    const QX = {
      pistol: XX => [PX(hX, hX - XX - 5, hX, hX - XX), PX(hX - XX - 5, hX, hX - XX, hX), PX(hX + XX, hX, hX + XX + 5, hX), GX(1.4)],
      rifle: XX => [PX(hX, hX - XX - 8, hX, hX - XX), PX(hX, hX + XX, hX, hX + XX + 8), PX(hX - XX - 8, hX, hX - XX, hX), PX(hX + XX, hX, hX + XX + 8, hX), GX(1)],
      smg: XX => {
        const RX = Math.PI / 2,
          CX = [];
        for (let AX = 0; AX < 4; AX++) CX.push((aX = AX * RX + .35, nX = (AX + 1) * RX - .35, NX(`M${hX+(fX=6+XX)*Math.cos(aX)} ${hX+fX*Math.sin(aX)} A${fX} ${fX} 0 0 1 ${hX+fX*Math.cos(nX)} ${hX+fX*Math.sin(nX)}`, 2)));
        var fX, aX, nX;
        return [...CX, GX(1.4)]
      },
      shotgun: XX => [eX(XX, 3, "Ring Outline"), eX(XX, 1.5, "Ring")],
      marksman: XX => [NX(`M${26-XX/2} ${39+XX/2} L32 33 L${38+XX/2} ${39+XX/2}`, 2), PX(14 - XX, hX, 24 - XX, hX, 1.5), PX(40 + XX, hX, 50 + XX, hX, 1.5), PX(14 - XX, 30, 14 - XX, 34, 1.5), PX(50 + XX, 30, 50 + XX, 34, 1.5)],
      machineGun: XX => {
        const RX = 10 + XX,
          CX = [];
        for (const [fX, aX] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) CX.push(NX(`M${hX+fX*RX} ${hX+aX*(RX-5)} L${hX+fX*RX} ${hX+aX*RX} L${hX+fX*(RX-5)} ${hX+aX*RX}`, 2));
        return [...CX, PX(hX, 28, hX, 36, 1.5), PX(28, hX, 36, hX, 1.5)]
      },
      launcher: () => [PX(14, 30, 50, 30, 1.5), PX(hX, 24, hX, 52, 1.5), PX(28, 38, 36, 38, 1.5), PX(29, 44, 35, 44, 1.5), PX(30, 50, 34, 50, 1.5), bX(38, 40, "100"), bX(37, 46, "200"), GX(1.4, 30)],
      melee: () => [NX("M32 26 L38 32 L32 38 L26 32 Z", 1.5), GX(1.2)],
      throwable: () => [GX(1.6)]
    };

    function TX(XX) {
      let {
        tag: RX,
        attrs: CX,
        text: fX
      } = XX, aX = `<${RX}`;
      for (const [nX, AX] of Object.entries(CX)) aX += ` ${nX}="${AX}"`;
      return void 0 === fX ? `${aX}/>` : `${aX}>${fX}</${RX}>`
    }
    class uX {
      constructor(XX, RX) {
        this.api = XX, this.localPlayerId = RX, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = XX => {
          this.element = XX, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, XX && !this.enabled && (XX.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, LX.getRemInPx)()))
        }, this.tokens = [cX.j.subscribe("aimingOverlay", (XX => {
          this.sniperOverlay = "sniper" === XX
        })), cX.j.subscribe("mouseState", (XX => {
          let {
            isDown: RX
          } = XX;
          this.mouseDown = RX
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      OW(XX) {
        XX !== this.enabled && (this.enabled = XX, this.drawnVisible = null, XX || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(XX, RX) {
        var CX, fX;
        if (!this.enabled) return;
        const {
          api: aX
        } = this, nX = aX.isAlive(this.localPlayerId) && null !== (CX = null === (fX = aX.ACX(this.localPlayerId)) || void 0 === fX ? void 0 : fX.name) && void 0 !== CX ? CX : null, AX = (oX = nX) && dX[oX] || null;
        var oX;
        if (this.setOwnsCrosshair(null !== AX), !this.element) return;
        const iX = aX.getHeldGunInaccuracy(),
          LX = null !== iX,
          cX = null !== AX && !this.sniperOverlay && aX.isCrosshairShown();
        if (cX !== this.drawnVisible && (this.drawnVisible = cX, this.element.style.display = cX ? "block" : "none"), !cX) return;
        const hX = LX ? function(XX) {
            return "launcher" === XX || "melee" === XX || "throwable" === XX ? "none" : "shotgun" === XX ? "cone" : "offset"
          }(AX) : "none",
          PX = null !== iX && void 0 !== iX ? iX : 0;
        "cone" === hX ? this.drawCone(AX, this.coneRadiusVh(PX, RX) * this.gapPerVh, XX) : (this.coneDrawn = !1, this.draw(AX, "none" === hX ? 2 : this.offsetGap(PX)));
        const GX = !LX && this.mouseDown;
        GX !== this.drawnPressed && (this.drawnPressed = GX, this.element.classList.toggle("Pressed", GX))
      }
      dispose() {
        for (const XX of this.tokens) cX.j.unsubscribe(XX);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(XX, RX) {
        var CX, fX;
        XX !== this.drawnFamily ? (this.drawnFamily = XX, this.drawnGap = RX, this.element.innerHTML = function(XX, RX) {
          return `<svg viewBox="0 0 64 64">${QX[XX](RX).map(TX).join("")}</svg>`
        }(XX, RX), this.shapes = Array.from(null !== (CX = null === (fX = this.element.firstElementChild) || void 0 === fX ? void 0 : fX.children) && void 0 !== CX ? CX : [])) : RX !== this.drawnGap && (this.drawnGap = RX, function(XX, RX, CX) {
          const fX = QX[RX](CX);
          for (let aX = 0; aX < fX.length; aX++)
            for (const [RX, CX] of Object.entries(fX[aX].attrs)) {
              const fX = String(CX);
              XX[aX].getAttribute(RX) !== fX && XX[aX].setAttribute(RX, fX)
            }
        }(this.shapes, XX, RX))
      }
      drawCone(XX, RX, CX) {
        XX === this.drawnFamily && this.coneDrawn ? this.shownRadius += (RX - this.shownRadius) * (1 - Math.exp(-CX / 80)) : this.shownRadius = RX, this.coneDrawn = !0, this.draw(XX, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(XX, RX) {
        if (!(RX > 0)) return 1;
        const CX = XX * oX.k / 2;
        return Math.max(50 * Math.tan(CX) / RX, 1)
      }
      offsetGap(XX) {
        const RX = 2 + ((0, iX.d)(XX) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * RX) / 2)
      }
      setOwnsCrosshair(XX) {
        XX !== this.ownsCrosshair && (this.ownsCrosshair = XX, document.body.classList.toggle("FrontlineCustomCrosshair", XX))
      }
    }
    var jX = CX(1189),
      SX = CX.n(jX),
      zX = CX(38128),
      WX = CX(38196),
      ZX = CX(1275),
      JX = CX(1585),
      pX = CX(38142),
      BX = CX(41111),
      VX = CX(41120);
    const MX = "frontlineHudChanged",
      UX = "frontlineScoreboardChanged";
    class FX {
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
      ld(XX) {
        this.wire = XX, cX.j.ed(MX, XX, !0)
      }
      receiveScoreboard(XX) {
        const RX = "scoreboard" === XX[0] ? (0, VX.d)(XX[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: XX,
          endsAt: RX
        }, cX.j.ed(UX, this.scoreboard, !0)
      }
    }
    var xX = CX(1373);
    const yX = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function kX(XX) {
      let {
        className: RX,
        point: CX
      } = XX;
      const [fX, aX, nX, AX, oX, iX] = CX;
      return (0, xX.jsxs)("div", {
        className: SX()(RX, `Owner-${aX||"None"}`, `Leader-${AX||"None"}`, {
          Contested: oX,
          Here: iX
        }),
        children: [(0, xX.jsx)("span", {
          className: "FrontlinePointLetter",
          children: fX
        }), (0, xX.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${nX}%`
          }
        })]
      })
    }
    const mX = (0, aX.memo)((function(XX) {
        let {
          points: RX,
          markers: CX
        } = XX;
        const {
          t: fX
        } = (0, ZX.E)();
        return RX ? (0, xX.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: RX.map((XX => {
            const [RX, , , , , , , aX] = XX;
            return (0, xX.jsxs)("div", {
              ref: CX.points.bindMarker(RX),
              className: "FrontlinePointMarker",
              children: [(0, xX.jsx)(kX, {
                className: "FrontlinePointMarkerTile",
                point: XX
              }), (0, xX.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [aX && (0, xX.jsx)("span", {
                  className: SX()("FrontlinePointMarkerHomeTurf", `Team-${aX}`),
                  children: fX("frontlineHud:homeTurf", {
                    team: fX(yX[aX])
                  })
                }), (0, xX.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, RX)
          }))
        }) : null
      })),
      vX = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      KX = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function qX(XX) {
      let {
        hud: RX,
        crosshair: CX,
        damage: fX,
        markers: aX
      } = XX;
      const nX = (0, JX.d)(MX, RX.getWire()),
        AX = (0, JX.d)(UX, RX.getScoreboard());
      return (0, xX.jsxs)(xX.Fragment, {
        children: [(0, xX.jsx)(BX.d, {
          controller: fX
        }), (0, xX.jsx)(mX, {
          points: "scoreboard" === AX.wire[0] ? AX.wire[6] : null,
          markers: aX
        }), (0, xX.jsx)(YX, {
          view: AX
        }), (0, xX.jsx)("div", {
          className: "FrontlineReticle",
          ref: CX.bindElement
        }), (0, xX.jsx)(zX.c, {
          children: (0, xX.jsx)(lX, {
            wire: nX
          })
        })]
      })
    }
    const lX = (0, aX.memo)((function(XX) {
        let {
          wire: RX
        } = XX;
        const {
          t: CX
        } = (0, ZX.E)();
        if ("capture" === RX[0]) {
          const [, XX, fX, aX, nX, AX, oX] = RX, iX = Math.round(aX / 100 * 24);
          return (0, xX.jsxs)("div", {
            className: SX()("FrontlinePlate", `Status-${fX}`, `Leader-${nX||"None"}`),
            children: [(0, xX.jsx)(HX, {}), (0, xX.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, xX.jsx)("span", {
                className: "FrontlineObjective",
                children: XX
              }), (0, xX.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, xX.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: CX("frontlineHud:objective", {
                    point: XX,
                    friendly: AX,
                    enemy: oX
                  })
                }), (0, xX.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: CX(vX[fX])
                })]
              }), (0, xX.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(aX).padStart(3, "0"), (0, xX.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, xX.jsx)(IX, {
              segments: 24,
              lit: iX
            })]
          })
        }
        if ("alert" === RX[0]) {
          const [, XX, fX, aX] = RX;
          return (0, xX.jsxs)("div", {
            className: SX()("FrontlinePlate", "FrontlineAlert", `Tone-${aX}`),
            children: [(0, xX.jsx)(HX, {}), (0, xX.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: CX(KX[XX])
            }), (0, xX.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: fX
            })]
          })
        }
        return null
      })),
      YX = (0, aX.memo)((function(XX) {
        let {
          view: RX
        } = XX;
        const {
          t: CX
        } = (0, ZX.E)(), fX = (0, aX.useRef)(null), nX = function(XX, RX) {
          const [CX, fX] = (0, aX.useState)(!1);
          return (0, aX.useLayoutEffect)((() => {
            const RX = XX.current;
            if (!RX) return;
            const CX = document.querySelector(`.${WX.g}`),
              aX = document.querySelector(`.${WX.k}`),
              nX = () => {
                var XX;
                const nX = RX.querySelector(".FrontlineTeamTrack"),
                  AX = (0, LX.getRemInPx)(),
                  oX = RX.getBoundingClientRect().width - 2 * (null !== (XX = null === nX || void 0 === nX ? void 0 : nX.getBoundingClientRect().width) && void 0 !== XX ? XX : 0),
                  iX = window.innerWidth / 2,
                  cX = CX ? CX.getBoundingClientRect().right : 0,
                  dX = aX ? aX.getBoundingClientRect().left : window.innerWidth,
                  hX = Math.min(iX - cX, dX - iX) - WX.d - oX / 2,
                  PX = hX < 6 * AX,
                  GX = PX ? (window.innerWidth - oX) / 2 - WX.d : hX;
                RX.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(GX,14*AX)))}px`), fX(PX)
              };
            nX();
            const AX = new ResizeObserver(nX);
            for (const XX of [RX, CX, aX]) XX && AX.observe(XX);
            return window.addEventListener("resize", nX), () => {
              AX.disconnect(), window.removeEventListener("resize", nX)
            }
          }), [XX, RX]), CX
        }(fX, "scoreboard" === RX.wire[0]);
        if ("scoreboard" !== RX.wire[0]) return null;
        const [, AX, oX, iX, cX, , dX] = RX.wire, hX = "Red" === AX ? "Blue" : "Red";
        return (0, xX.jsxs)("div", {
          className: SX()("FrontlineScoreboardContainer", {
            Below: nX
          }),
          children: [(0, xX.jsxs)("div", {
            ref: fX,
            className: "FrontlineScoreboard",
            children: [(0, xX.jsx)(HX, {}), (0, xX.jsx)(DX, {
              team: AX,
              tickets: oX,
              goal: cX,
              side: "Friendly"
            }), (0, xX.jsx)("div", {
              className: "FrontlinePoints",
              children: dX.map((XX => (0, xX.jsx)(kX, {
                className: "FrontlinePoint",
                point: XX
              }, XX[0])))
            }), (0, xX.jsx)(DX, {
              team: hX,
              tickets: iX,
              goal: cX,
              side: "Enemy"
            })]
          }), (0, xX.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, xX.jsx)(wX, {
              endsAt: RX.endsAt
            }), (0, xX.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: CX("frontlineHud:ticketGoal", {
                goal: cX
              })
            })]
          })]
        })
      }));

    function DX(XX) {
      let {
        team: RX,
        tickets: CX,
        goal: fX,
        side: aX
      } = XX;
      const {
        t: nX
      } = (0, ZX.E)(), AX = String(CX).padStart(3, "0"), oX = AX.search(/[1-9]/), iX = -1 === oX ? AX : AX.slice(0, oX), LX = Math.min(20, Math.floor(CX / fX * 20));
      return (0, xX.jsxs)("div", {
        className: SX()("FrontlineTeamScore", aX, `Team-${RX}`),
        children: [(0, xX.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, xX.jsx)("span", {
            className: "Lead",
            children: iX
          }), -1 !== oX && AX.slice(oX)]
        }), (0, xX.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, xX.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: nX(yX[RX])
          }), (0, xX.jsx)(IX, {
            segments: 20,
            lit: LX
          })]
        })]
      })
    }

    function IX(XX) {
      let {
        segments: RX,
        lit: CX
      } = XX;
      return (0, xX.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: RX
        }, ((XX, RX) => (0, xX.jsx)("i", {
          className: SX()({
            Lit: RX < CX
          })
        }, RX)))
      })
    }

    function wX(XX) {
      let {
        endsAt: RX
      } = XX;
      const CX = (0, pX.i)(RX);
      return (0, xX.jsx)("div", {
        className: SX()("FrontlineClock", {
          Urgent: CX <= 60
        }),
        children: (0, pX.c)(CX)
      })
    }

    function HX() {
      return (0, xX.jsxs)(xX.Fragment, {
        children: [(0, xX.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, xX.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var sX = CX(41129);
    class OX {
      constructor(XX) {
        this.hud = XX, this.points = new sX.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(XX, RX) {
        this.points.setRender(XX);
        const CX = this.hud.getScoreboard().wire;
        if ("scoreboard" === CX[0] && this.points.hasMarkers())
          for (const [fX, , , , , , aX] of CX[6]) aX && this.points.update(fX, aX[0], aX[1] + 2.5, aX[2], RX)
      }
    }
    var gX = CX(7372),
      EX = CX(3727);
    const tX = "frontlineRoundEndChanged";
    class rX {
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
      ld(XX) {
        const RX = "roundEnd" === XX[0] ? performance.now() + XX[5] : 0;
        this.view = {
          wire: XX,
          key: this.view.key + 1,
          endsAt: RX
        }, cX.j.ed(tX, this.view, !0)
      }
    }
    var XR = CX(3087);
    const RR = (0, aX.lazy)((() => (0, EX.b)(Promise.all([CX.e(267), CX.e(229)]).then((() => CX(54151))), (XX => XX.FrontlineMvpLineup)))),
      CR = [4800, 4e3, 3200],
      fR = [1, 0, 2],
      aR = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      nR = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function AR(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, JX.d)(tX, RX.getView()),
        fX = (0, pX.e)(CX.endsAt);
      return "roundEnd" !== CX.wire[0] || 1e3 * fX < -2e3 ? null : (0, xX.jsx)(oR, {
        wire: CX.wire,
        secondsLeft: Math.max(0, Math.ceil(fX))
      }, CX.key)
    }
    const oR = (0, aX.memo)((function(XX) {
      let {
        wire: RX,
        secondsLeft: CX
      } = XX;
      const {
        t: nX
      } = (0, ZX.E)();
      (0, aX.useEffect)((() => (0, XR.d)()), []);
      const [, AX, oX, iX, LX, , cX, dX] = RX, hX = (0, aX.useMemo)((() => fR.filter((XX => XX < dX.length))), [dX]), PX = (0, aX.useMemo)((() => hX.map((XX => {
        const [, , , , , RX, CX] = dX[XX];
        return {
          cosmetics: fX.map(((XX, CX) => [XX, RX[CX]])),
          size: 0 === XX ? 1.15 : .85,
          heldGun: {
            name: CX,
            aimed: 0 === XX
          },
          showAfterMs: CR[XX]
        }
      }))), [dX, hX]);
      return (0, xX.jsxs)("div", {
        className: SX()("FrontlineRoundEnd", `Result-${AX}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, xX.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, xX.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, xX.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, xX.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, xX.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (GX = nX(aR[AX]), /\p{Script=Arabic}/u.test(GX) ? [GX] : (0, gX.b)(GX)).map(((XX, RX) => (0, xX.jsx)("span", {
              style: {
                "--letter": RX
              },
              children: XX
            }, RX)))]
          }), (0, xX.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [oX && "victory" === AX && (0, xX.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: nX("frontlineRoundEnd:comeback")
            }), (0, xX.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, xX.jsx)("b", {
                className: "Friendly",
                children: iX
              }), " \u2013 ", (0, xX.jsx)("b", {
                className: "Enemy",
                children: LX
              })]
            })]
          })]
        }), hX.length > 0 && (0, xX.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": hX.length
          },
          children: [(0, xX.jsx)(aX.Suspense, {
            fallback: null,
            children: (0, xX.jsx)(RR, {
              className: "FrontlineRoundEndLineup",
              players: PX
            })
          }), hX.map((XX => (0, xX.jsx)(iR, {
            mvp: dX[XX],
            place: XX
          }, XX)))]
        }), (0, xX.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: nX("frontlineRoundEnd:nextFront", {
            map: cX,
            seconds: String(CX)
          })
        })]
      });
      var GX
    }));

    function iR(XX) {
      let {
        mvp: RX,
        place: CX
      } = XX;
      const {
        t: fX
      } = (0, ZX.E)(), [aX, nX, AX, oX, iX] = RX, [LX, cX] = fX(function(XX, RX) {
        return 1 === RX && "damage" !== XX ? `frontlineRoundEnd:${XX}One` : `frontlineRoundEnd:${XX}`
      }(AX, oX), {
        name: "\0",
        count: oX.toLocaleString()
      }).split("\0");
      return (0, xX.jsxs)("div", {
        className: SX()("FrontlineMvpCard", `Place-${CX+1}`, `Team-${nX}`),
        style: {
          "--revealMs": `${CR[CX]}ms`
        },
        children: [(0, xX.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, xX.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, xX.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: fX(nR[CX])
        }), (0, xX.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [LX, (0, xX.jsx)("span", {
            className: "FrontlineMvpName",
            children: aX
          }), cX]
        }), (0, xX.jsx)("div", {
          className: "FrontlineMvpKit",
          children: iX
        })]
      })
    }
    const LR = function(XX, RX, CX, fX) {
      let {
        localPlayerId: oX
      } = fX;
      const iX = new FX,
        LX = new rX;
      let cX = null,
        dX = null,
        hX = null,
        PX = null,
        GX = null,
        NX = [!1, !1];
      const eX = () => {
        var XX, RX;
        const [CX, fX] = NX;
        null === (XX = dX) || void 0 === XX || XX.OW(!CX), null === (RX = hX) || void 0 === RX || RX.OW(!fX)
      };
      return {
        onCreate: XX => {
          cX = XX, dX = new uX(XX, oX), hX = new AX.e(XX, oX), PX = new OX(iX), eX(), GX = (0, nX.J)((0, aX.createElement)(aX.Fragment, null, (0, aX.createElement)(qX, {
            hud: iX,
            crosshair: dX,
            damage: hX,
            markers: PX
          }), (0, aX.createElement)(AR, {
            controller: LX
          })))
        },
        onClose: () => {
          var XX, RX, CX, fX;
          null === (XX = GX) || void 0 === XX || XX(), null === (RX = dX) || void 0 === RX || RX.dispose(), dX = null, null === (CX = hX) || void 0 === CX || CX.dispose(), hX = null, null === (fX = PX) || void 0 === fX || fX.points.dispose(), PX = null, cX = null
        },
        onAfterRender: (XX, RX) => {
          var CX, fX, aX, nX, AX;
          null === (CX = dX) || void 0 === CX || CX.frame(XX, RX.tanHalfFovY), null === (fX = hX) || void 0 === fX || fX.frame(RX.cameraHeading), null === (aX = PX) || void 0 === aX || aX.frame(RX, null !== (nX = null === (AX = cX) || void 0 === AX ? void 0 : AX.getPositionView(oX)) && void 0 !== nX ? nX : null)
        },
        onReceivedMessageFromServer: (XX, RX) => {
          "frontlineHud" === XX ? iX.ld(RX) : "frontlineScoreboard" === XX ? iX.receiveScoreboard(RX) : "frontlineRoundEnd" === XX ? LX.ld(RX) : "frontlinePrefs" === XX && (NX = RX, eX())
        }
      }
    }
  },
  41111: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(58),
      aX = CX(1373);
    const nX = (0, fX.memo)((function(XX) {
      let {
        controller: RX
      } = XX;
      return (0, aX.jsxs)("div", {
        className: "DamageFeedback",
        ref: RX.bindElement,
        children: [(0, aX.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, aX.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, aX.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  41103: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX
    });
    var fX = CX(27);
    const aX = "DamageFeedbackArcsShown",
      nX = .45,
      AX = .2;
    class oX {
      constructor(XX, RX) {
        let {
          arcs: CX = !0,
          edgeGlow: aX = !0,
          lowHealthShade: nX = !0,
          enabled: AX = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = XX, this.localPlayerId = RX, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.va = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = XX => {
          var RX, CX;
          this.clearHits(), this.root = XX, this.lowLayer = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".DamageFeedbackLow")) && void 0 !== RX ? RX : null, this.arcLayer = null !== (CX = null === XX || void 0 === XX ? void 0 : XX.querySelector(".DamageFeedbackArcs")) && void 0 !== CX ? CX : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: CX,
          edgeGlow: aX,
          lowHealthShade: nX
        }, this.enabled = AX, this.token = fX.j.subscribe("damagedByOtherPlayer", (XX => {
          let {
            direction: RX,
            ka: CX
          } = XX;
          this.onHurt(RX, CX)
        })), this.syncHealth(), this.showCustomDamage()
      }
      OW(XX) {
        XX !== this.enabled && (this.enabled = XX, this.showCustomDamage(), XX || this.clearHits(), this.showRoot())
      }
      frame(XX) {
        this.syncHealth(), this.cameraHeading = XX;
        for (const RX of this.arcs) this.drawArcAngle(RX)
      }
      dispose() {
        fX.j.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(aX)
      }
      showCustomDamage() {
        document.body.classList.toggle(aX, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const XX = this.api.getClientOption(this.localPlayerId, "_health"),
          RX = this.api.getClientOption(this.localPlayerId, "_shield"),
          CX = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(XX, this.readHealth) && Object.is(RX, this.readShield) && Object.is(CX, this.readMaxHealth)) return;
        if (this.readHealth = XX, this.readShield = RX, this.readMaxHealth = CX, null === XX || void 0 === XX || !CX) return this.lastHealthPool = null, this.maxHealth = null, this.va = 1, this.dead = !1, void this.drawLow();
        const fX = XX + (null !== RX && void 0 !== RX ? RX : 0);
        if (null !== this.lastHealthPool && fX < this.lastHealthPool) {
          const XX = performance.now(),
            RX = (this.lastHealthPool - fX) / CX;
          this.lastDrop = XX - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + RX,
            at: this.lastDrop.at
          } : {
            frac: RX,
            at: XX
          }
        }
        this.dead = XX <= 0, this.dead && this.clearHits(), this.lastHealthPool = fX, this.maxHealth = CX, this.va = XX > 0 ? XX / CX : 1, this.drawLow()
      }
      onHurt(XX, RX) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const CX = Math.min(1, this.takeDamageFrac(RX) / .3);
        null !== XX && this.parts.arcs && this.showArc(XX, CX), this.parts.edgeGlow && this.flashEdge(null === XX ? null : XX - this.cameraHeading, .4 + .6 * CX)
      }
      takeDamageFrac(XX) {
        if (void 0 !== XX && this.maxHealth) return XX / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: RX
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, RX
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const XX = LX((nX - this.va) / .25),
          RX = LX((AX - this.va) / .15000000000000002),
          CX = this.va < nX;
        this.lowLayer.classList.toggle("Active", CX), this.lowLayer.classList.toggle("Critical", this.va < AX), this.lowLayer.style.opacity = String(CX ? .55 + .3 * XX + .15 * RX : 0)
      }
      showArc(XX, RX) {
        var CX, fX;
        if (!this.arcLayer) return;
        let aX = this.arcs.find((RX => iX(RX.direction, XX) < .6));
        if (!aX) {
          const RX = document.createElement("div");
          RX.className = "DamageFeedbackArc", RX.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(RX), aX = {
            element: RX,
            direction: XX,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(aX)
        }
        aX.direction = XX, this.drawArcAngle(aX);
        const nX = aX.fade ? Number(getComputedStyle(aX.element).opacity) : 0;
        null === (CX = aX.fade) || void 0 === CX || CX.cancel(), null === (fX = aX.pop) || void 0 === fX || fX.cancel(), aX.element.style.opacity = "1";
        const AX = aX.element.animate([{
          opacity: nX
        }, {
          opacity: 1
        }], 144);
        aX.fade = AX, aX.pop = aX.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * RX
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const oX = aX;
        AX.onfinish = () => {
          if (oX.fade !== AX) return;
          const XX = oX.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          XX.startTime = AX.startTime, oX.fade = XX, XX.onfinish = () => {
            oX.fade === XX && (oX.element.remove(), cX(this.arcs, oX))
          }
        }
      }
      drawArcAngle(XX) {
        const RX = XX.direction - this.cameraHeading;
        (null === XX.drawnAngle || Math.abs(RX - XX.drawnAngle) > .005) && (XX.drawnAngle = RX, XX.element.style.rotate = `${RX}rad`)
      }
      flashEdge(XX, RX) {
        var CX, fX, aX;
        if (!this.root) return;
        let nX = this.flashes.find((RX => null === RX.angle || null === XX ? RX.angle === XX : iX(RX.angle, XX) < .5));
        if (!nX) {
          const RX = document.createElement("div");
          RX.className = "DamageFeedbackFlash";
          const CX = RX.appendChild(document.createElement("div"));
          CX.className = "DamageFeedbackFlashGlow", this.root.insertBefore(RX, this.arcLayer), nX = {
            element: RX,
            glow: CX,
            angle: XX,
            level: 0,
            animation: null
          }, this.flashes.push(nX)
        }
        const AX = null === (CX = nX.animation) || void 0 === CX || null === (fX = CX.effect) || void 0 === fX ? void 0 : fX.getComputedTiming().progress,
          oX = null === AX || void 0 === AX ? 0 : nX.level * (1 - AX);
        nX.level = Math.min(1, Math.max(RX, oX + .6 * RX)), nX.angle = XX;
        const {
          x: LX,
          y: dX,
          rx: hX,
          ry: PX
        } = function(XX, RX) {
          const CX = window.innerWidth,
            fX = window.innerHeight;
          if (null === XX) return {
            x: CX / 2,
            y: fX / 2,
            rx: 0,
            ry: 0
          };
          const aX = Math.sin(XX),
            nX = -Math.cos(XX),
            AX = CX / 2 / Math.max(1e-6, Math.abs(aX)),
            oX = fX / 2 / Math.max(1e-6, Math.abs(nX)),
            iX = Math.min(AX, oX),
            LX = Math.round(CX / 2 + aX * iX),
            cX = Math.round(fX / 2 + nX * iX),
            dX = fX / 100 * (.85 + .25 * RX),
            hX = AX <= oX,
            PX = Math.round((hX ? 30 : 74) * dX),
            GX = Math.round((hX ? 58 : 26) * dX);
          return {
            x: LX,
            y: cX,
            rx: PX,
            ry: GX
          }
        }(XX, nX.level), {
          style: GX
        } = nX.glow;
        nX.glow.classList.toggle("Everywhere", null === XX), GX.setProperty("--glowX", `${LX}px`), GX.setProperty("--glowY", `${dX}px`), GX.setProperty("--glowRx", `${hX}px`), GX.setProperty("--glowRy", `${PX}px`), nX.element.style.transformOrigin = `${LX}px ${dX}px`, null === (aX = nX.animation) || void 0 === aX || aX.cancel();
        const NX = nX.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: nX.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * nX.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * nX.level
        });
        nX.animation = NX;
        const eX = nX;
        NX.onfinish = () => {
          eX.animation === NX && (eX.element.remove(), cX(this.flashes, eX))
        }
      }
      clearHits() {
        for (const fX of this.arcs) {
          var XX, RX;
          null === (XX = fX.fade) || void 0 === XX || XX.cancel(), fX.fade = null, null === (RX = fX.pop) || void 0 === RX || RX.cancel(), fX.element.remove()
        }
        this.arcs.length = 0;
        for (const fX of this.flashes) {
          var CX;
          null === (CX = fX.animation) || void 0 === CX || CX.cancel(), fX.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function iX(XX, RX) {
      return Math.abs(Math.atan2(Math.sin(XX - RX), Math.cos(XX - RX)))
    }

    function LX(XX) {
      return Math.max(0, Math.min(1, XX))
    }

    function cX(XX, RX) {
      const CX = XX.indexOf(RX); - 1 !== CX && XX.splice(CX, 1)
    }
  },
  7372: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    const fX = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function aX(XX) {
      return null === fX ? Array.from(XX) : Array.from(fX.segment(XX), (XX => {
        let {
          segment: RX
        } = XX;
        return RX
      }))
    }
  },
  40023: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX,
      f: () => nX
    });
    const fX = new WeakMap;

    function aX(XX) {
      let RX = fX.get(XX);
      return RX || (RX = {
        hidden: XX.hidden,
        x: NaN,
        y: NaN
      }, fX.set(XX, RX)), RX
    }

    function nX(XX, RX) {
      const CX = aX(XX);
      CX.hidden !== RX && (CX.hidden = RX, XX.hidden = RX)
    }

    function AX(XX, RX, CX) {
      const fX = aX(XX);
      fX.x === RX && fX.y === CX || (fX.x = RX, fX.y = CX, XX.style.translate = `${RX}vw ${CX}vh`)
    }
  },
  38513: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => fX
    });
    const fX = {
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
for (const XX in modules) Object.freeze(modules[XX]);