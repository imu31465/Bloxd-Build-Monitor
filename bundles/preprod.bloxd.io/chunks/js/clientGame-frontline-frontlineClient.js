export const id = 20;
export const ids = [20, 34];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  37305: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => lP,
      h: () => wP,
      l: () => IP,
      o: () => gP,
      r: () => jP,
      s: () => HP
    });
    var AP = RP(71),
      fP = RP(4486),
      sP = RP(4003),
      SP = RP(23),
      GP = RP(5817);
    const lP = 8,
      wP = "InGameHeaderContainer",
      IP = "TopRightElements",
      gP = "TopRightAlerts";

    function jP(PP) {
      const [JP] = (0, fP.d)(), [RP, sP] = (0, AP.useState)(!1);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const JP = document.querySelector(`.${wP}`),
          RP = document.querySelector(`.${IP}`),
          AP = () => {
            const AP = PP.getBoundingClientRect(),
              fP = JP ? JP.getBoundingClientRect().right : 0,
              SP = RP ? RP.getBoundingClientRect().left : window.innerWidth,
              GP = AP.left < fP + lP,
              wP = AP.right > SP - lP;
            sP(GP || wP)
          };
        AP();
        const fP = new ResizeObserver(AP);
        return fP.observe(PP), JP && fP.observe(JP), RP && fP.observe(RP), () => {
          fP.disconnect()
        }
      }), [PP, JP]), RP
    }
    const vP = `.InGameUi .${wP}`,
      yP = [vP, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      zP = `.InGameUi .${IP}`,
      pP = `${zP} .${GP.c}`,
      xP = 1e3,
      LP = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function HP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PP,
        RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        fP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [GP, wP] = (0, AP.useState)(LP), IP = (0, AP.useRef)(null);
      return (0, AP.useLayoutEffect)((() => {
        if (!PP) return;
        const AP = new ResizeObserver((() => {
          ZP()
        }));
        AP.observe(PP), JP && JP !== PP && AP.observe(JP);
        let GP = [],
          jP = null;

        function LP(PP, JP, RP) {
          wP((AP => AP.top === PP && AP.bottom === JP && AP.belowToasts === RP ? AP : {
            top: PP,
            bottom: JP,
            belowToasts: RP
          }))
        }

        function HP(PP) {
          var RP, AP;
          const fP = null !== (RP = null === JP || void 0 === JP || null === (AP = JP.offsetParent) || void 0 === AP ? void 0 : AP.getBoundingClientRect().top) && void 0 !== RP ? RP : 0;
          return Math.ceil(PP + lP / 2) - Math.round(fP)
        }

        function ZP() {
          var JP;
          const sP = PP.getBoundingClientRect(),
            SP = Math.ceil(sP.bottom),
            wP = function() {
              var PP, JP;
              const RP = yP.map((PP => document.querySelector(PP))).filter((PP => null !== PP));
              jP = fP ? document.querySelector(pP) : null;
              const sP = null === (PP = jP) || void 0 === PP ? void 0 : PP.closest(zP),
                SP = null === (JP = jP) || void 0 === JP ? void 0 : JP.closest(`.${gP}`),
                lP = jP && sP && SP ? [...RP, jP, sP, SP] : RP;
              for (const fP of lP) GP.includes(fP) || AP.observe(fP);
              for (const fP of GP) lP.includes(fP) || AP.unobserve(fP);
              return GP = lP, RP
            }(),
            IP = function(PP) {
              if (!jP) return null;
              const JP = jP.getBoundingClientRect();
              return JP.height <= 0 ? null : Array.from(jP.querySelectorAll(".NotificationToast")).some((JP => {
                const RP = JP.getBoundingClientRect();
                return RP.width > 0 && PP.left < RP.right + lP && PP.right > RP.left - lP
              })) ? HP(JP.bottom) : null
            }(sP),
            xP = wP.filter((PP => {
              const JP = PP.getBoundingClientRect();
              return JP.width > 0 && JP.height > 0 && sP.left < JP.right + lP && sP.right > JP.left - lP
            }));
          if (0 === xP.length && !RP) return void LP(null, SP, IP);
          const ZP = wP.find((PP => PP.matches(vP)));
          LP(HP(Math.max(null !== (JP = null === ZP || void 0 === ZP ? void 0 : ZP.getBoundingClientRect().bottom) && void 0 !== JP ? JP : 0, ...xP.map((PP => PP.getBoundingClientRect().bottom)))), SP, IP)
        }
        IP.current = ZP;
        const nP = setInterval(ZP, xP);
        ZP(), window.addEventListener("resize", ZP);
        const DP = (0, SP.o)(sP.f, ZP);
        return () => {
          IP.current = null, AP.disconnect(), clearInterval(nP), window.removeEventListener("resize", ZP), DP()
        }
      }), [PP, JP, RP, fP]), (0, AP.useLayoutEffect)((() => {
        var PP;
        null === (PP = IP.current) || void 0 === PP || PP.call(IP)
      }), [GP.top, GP.belowToasts]), GP
    }
  },
  40511: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => fP,
      g: () => sP
    });
    var AP = RP(71);

    function fP(PP) {
      return GP(PP, lP)
    }

    function sP(PP) {
      return GP(PP, wP)
    }

    function SP(PP) {
      return `${Math.floor(PP/60)}:${String(PP%60).padStart(2,"0")}`
    }

    function GP(PP, JP) {
      const [, RP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (0 === PP) return;
        const AP = window.setInterval((() => {
          const AP = JP(PP);
          RP((JP => (null === JP || void 0 === JP ? void 0 : JP.endsAt) === PP && JP.value === AP ? JP : {
            endsAt: PP,
            value: AP
          }))
        }), 250);
        return () => {
          window.clearInterval(AP)
        }
      }), [PP, JP]), JP(PP)
    }

    function lP(PP) {
      return (PP - performance.now()) / 1e3
    }

    function wP(PP) {
      return Math.max(0, Math.ceil(lP(PP)))
    }
  },
  40554: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP
    });
    const AP = [{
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

    function fP(PP, JP, RP) {
      const fP = Math.abs(PP - JP),
        sP = Date.now() - RP;
      for (const SP of AP)
        if (PP < SP.maxDist) return fP >= SP.hardUpdateDist || sP > SP.timeBetweenSoftChecks && fP >= SP.softUpdateDist;
      return !1
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  42497: (PP, JP, RP) => {
    function AP(PP, JP, RP) {
      var AP;
      const {
        width: fP,
        height: sP
      } = RP, SP = null !== (AP = PP.text) && void 0 !== AP ? AP : PP, GP = (SP.x / 100 - .5) * fP, lP = (SP.y / 100 - .5) * sP, wP = fP / 2 - JP.x;
      if (null !== PP.text && Math.abs(GP) <= wP && lP >= JP.top - sP / 2 && lP <= sP / 2 - JP.bottom) return {
        x: SP.x,
        y: SP.y
      };
      const IP = Math.min(0 === GP ? 1 / 0 : wP / Math.abs(GP), lP > 0 ? (sP / 2 - JP.bottom) / lP : lP < 0 ? (JP.top - sP / 2) / lP : 1 / 0);
      return !Number.isFinite(IP) || IP < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + GP * IP / fP * 100,
        y: 50 + lP * IP / sP * 100
      }
    }
    RP.d(JP, {
      b: () => AP
    })
  },
  43360: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    const AP = 1e3;

    function fP(PP, JP) {
      const RP = performance.now() + PP;
      return 0 !== JP && Math.abs(RP - JP) < AP ? JP : RP
    }
  },
  43627: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(40554),
      fP = RP(1442),
      sP = RP(1486),
      SP = RP(42437),
      GP = RP(42497);
    class lP {
      constructor(PP, JP) {
        var RP;
        this.classes = PP, this.distanceKey = JP, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Yy = !1, this.ZH = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.ZH), null === (RP = window.visualViewport) || void 0 === RP || RP.addEventListener("resize", this.ZH)
      }
      bindMarker(PP) {
        const JP = this.refs.get(PP);
        if (JP) return JP;
        const RP = JP => {
          var AP;
          null === (AP = this.markers.get(PP)) || void 0 === AP || AP.stopObserving(), this.markers.delete(PP), JP && !this.Yy ? (this.markers.set(PP, this.mount(JP)), this.refs.set(PP, RP)) : this.refs.delete(PP)
        };
        return this.refs.set(PP, RP), RP
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(PP) {
        this.render = PP
      }
      update(PP, JP, RP, AP, fP) {
        const sP = this.markers.get(PP);
        sP && (sP.target ??= [0, 0, 0], sP.target[0] = JP, sP.target[1] = RP, sP.target[2] = AP, this.place(sP), this.Es(sP, fP && Math.hypot(JP - fP[0], RP - fP[1], AP - fP[2])))
      }
      toggleClass(PP, JP, RP) {
        var AP;
        null === (AP = this.markers.get(PP)) || void 0 === AP || AP.root.classList.toggle(JP, RP)
      }
      dispose() {
        var PP;
        this.Yy = !0, window.removeEventListener("resize", this.ZH), null === (PP = window.visualViewport) || void 0 === PP || PP.removeEventListener("resize", this.ZH);
        for (const JP of this.markers.values()) JP.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(PP) {
        const {
          render: JP,
          viewport: RP
        } = this;
        if (!JP || !PP.target) return;
        const AP = (50 - JP.screenBandPct.y) / 100 * RP.height,
          fP = {
            x: PP.halfSize.width + 8,
            top: PP.halfSize.height + 8,
            bottom: PP.halfSize.height + PP.labelsBelow + AP
          },
          sP = JP.projectWorldPosToViewport(PP.target),
          lP = null !== sP && void 0 !== sP ? sP : JP.projectWorldPosToScreenPos(PP.target),
          wP = (0, GP.b)({
            x: lP.x,
            y: lP.y,
            text: sP
          }, fP, RP);
        (0, SP.b)(PP.root, Math.round(100 * wP.x) / 100, Math.round(100 * wP.y) / 100)
      }
      Es(PP, JP) {
        if (null === JP) return void(null !== PP.metres && (PP.metres = null, PP.distance.textContent = ""));
        const RP = Date.now();
        (null === PP.metres || (0, AP.c)(JP, PP.metres, PP.metresShownAt)) && (PP.metres = Math.round(JP), PP.metresShownAt = RP, PP.distance.textContent = (0, fP.x)(sP.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(PP.metres)
        }))
      }
      mount(PP) {
        const JP = {
            root: PP,
            distance: PP.querySelector(`.${this.classes.distance}`),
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
          RP = PP.querySelector(`.${this.classes.labels}`),
          AP = new ResizeObserver((() => {
            JP.halfSize = {
              width: Math.max(PP.offsetWidth, RP.offsetWidth) / 2,
              height: PP.offsetHeight / 2
            }, JP.labelsBelow = RP.offsetTop + RP.offsetHeight - PP.offsetHeight, this.place(JP)
          }));
        return AP.observe(PP, {
          box: "border-box"
        }), AP.observe(RP, {
          box: "border-box"
        }), JP.stopObserving = () => {
          AP.disconnect()
        }, JP
      }
    }
  },
  43609: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => wJ
    });
    const AP = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var fP = RP(71),
      sP = RP(3902),
      SP = RP(43615),
      GP = RP(40906),
      lP = RP(40528),
      wP = RP(2160),
      IP = RP(23);
    const gP = {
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
    const jP = 32;

    function vP(PP, JP, RP, AP) {
      return {
        tag: "line",
        attrs: {
          x1: PP,
          y1: JP,
          x2: RP,
          y2: AP,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function yP(PP) {
      return {
        tag: "circle",
        attrs: {
          cx: jP,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jP,
          r: PP,
          class: "Fill"
        }
      }
    }

    function zP(PP, JP) {
      return {
        tag: "path",
        attrs: {
          d: PP,
          "stroke-width": JP
        }
      }
    }

    function pP(PP, JP, RP) {
      return {
        tag: "circle",
        attrs: {
          cx: jP,
          cy: jP,
          r: PP,
          "stroke-width": JP,
          class: RP
        }
      }
    }

    function xP(PP, JP, RP) {
      return {
        tag: "text",
        attrs: {
          x: PP,
          y: JP,
          class: "Fill Label"
        },
        text: RP
      }
    }
    const LP = {
      pistol: PP => [vP(jP, jP - PP - 5, jP, jP - PP), vP(jP - PP - 5, jP, jP - PP, jP), vP(jP + PP, jP, jP + PP + 5, jP), yP(1.4)],
      rifle: PP => [vP(jP, jP - PP - 8, jP, jP - PP), vP(jP, jP + PP, jP, jP + PP + 8), vP(jP - PP - 8, jP, jP - PP, jP), vP(jP + PP, jP, jP + PP + 8, jP), yP(1)],
      smg: PP => {
        const JP = Math.PI / 2,
          RP = [];
        for (let SP = 0; SP < 4; SP++) RP.push((fP = SP * JP + .35, sP = (SP + 1) * JP - .35, zP(`M${jP+(AP=6+PP)*Math.cos(fP)} ${jP+AP*Math.sin(fP)} A${AP} ${AP} 0 0 1 ${jP+AP*Math.cos(sP)} ${jP+AP*Math.sin(sP)}`, 2)));
        var AP, fP, sP;
        return [...RP, yP(1.4)]
      },
      shotgun: PP => [pP(PP, 3, "Ring Outline"), pP(PP, 1.5, "Ring")],
      marksman: PP => [zP(`M${26-PP/2} ${39+PP/2} L32 33 L${38+PP/2} ${39+PP/2}`, 2), vP(14 - PP, jP, 24 - PP, jP, 1.5), vP(40 + PP, jP, 50 + PP, jP, 1.5), vP(14 - PP, 30, 14 - PP, 34, 1.5), vP(50 + PP, 30, 50 + PP, 34, 1.5)],
      machineGun: PP => {
        const JP = 10 + PP,
          RP = [];
        for (const [AP, fP] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) RP.push(zP(`M${jP+AP*JP} ${jP+fP*(JP-5)} L${jP+AP*JP} ${jP+fP*JP} L${jP+AP*(JP-5)} ${jP+fP*JP}`, 2));
        return [...RP, vP(jP, 28, jP, 36, 1.5), vP(28, jP, 36, jP, 1.5)]
      },
      launcher: () => [vP(14, 30, 50, 30, 1.5), vP(jP, 24, jP, 52, 1.5), vP(28, 38, 36, 38, 1.5), vP(29, 44, 35, 44, 1.5), vP(30, 50, 34, 50, 1.5), xP(38, 40, "100"), xP(37, 46, "200"), yP(1.4, 30)],
      melee: () => [zP("M32 26 L38 32 L32 38 L26 32 Z", 1.5), yP(1.2)],
      throwable: () => [yP(1.6)]
    };

    function HP(PP) {
      let {
        tag: JP,
        attrs: RP,
        text: AP
      } = PP, fP = `<${JP}`;
      for (const [sP, SP] of Object.entries(RP)) fP += ` ${sP}="${SP}"`;
      return void 0 === AP ? `${fP}/>` : `${fP}>${AP}</${JP}>`
    }
    class ZP {
      constructor(PP, JP) {
        this.api = PP, this.localPlayerId = JP, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = PP => {
          this.element = PP, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, PP && !this.enabled && (PP.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, wP.getRemInPx)()))
        }, this.tokens = [IP.m.subscribe("aimingOverlay", (PP => {
          this.sniperOverlay = "sniper" === PP
        })), IP.m.subscribe("mouseState", (PP => {
          let {
            isDown: JP
          } = PP;
          this.mouseDown = JP
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      lD(PP) {
        PP !== this.enabled && (this.enabled = PP, this.drawnVisible = null, PP || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(PP, JP) {
        var RP, AP;
        if (!this.enabled) return;
        const {
          api: fP
        } = this, sP = fP.isAlive(this.localPlayerId) && null !== (RP = null === (AP = fP.hsP(this.localPlayerId)) || void 0 === AP ? void 0 : AP.name) && void 0 !== RP ? RP : null, SP = (GP = sP) && gP[GP] || null;
        var GP;
        if (this.setOwnsCrosshair(null !== SP), !this.element) return;
        const lP = fP.getHeldGunInaccuracy(),
          wP = null !== lP,
          IP = null !== SP && !this.sniperOverlay && fP.isCrosshairShown();
        if (IP !== this.drawnVisible && (this.drawnVisible = IP, this.element.style.display = IP ? "block" : "none"), !IP) return;
        const jP = wP ? function(PP) {
            return "launcher" === PP || "melee" === PP || "throwable" === PP ? "none" : "shotgun" === PP ? "cone" : "offset"
          }(SP) : "none",
          vP = null !== lP && void 0 !== lP ? lP : 0;
        "cone" === jP ? this.drawCone(SP, this.coneRadiusVh(vP, JP) * this.gapPerVh, PP) : (this.coneDrawn = !1, this.draw(SP, "none" === jP ? 2 : this.offsetGap(vP)));
        const yP = !wP && this.mouseDown;
        yP !== this.drawnPressed && (this.drawnPressed = yP, this.element.classList.toggle("Pressed", yP))
      }
      dispose() {
        for (const PP of this.tokens) IP.m.unsubscribe(PP);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(PP, JP) {
        var RP, AP;
        PP !== this.drawnFamily ? (this.drawnFamily = PP, this.drawnGap = JP, this.element.innerHTML = function(PP, JP) {
          return `<svg viewBox="0 0 64 64">${LP[PP](JP).map(HP).join("")}</svg>`
        }(PP, JP), this.shapes = Array.from(null !== (RP = null === (AP = this.element.firstElementChild) || void 0 === AP ? void 0 : AP.children) && void 0 !== RP ? RP : [])) : JP !== this.drawnGap && (this.drawnGap = JP, function(PP, JP, RP) {
          const AP = LP[JP](RP);
          for (let fP = 0; fP < AP.length; fP++)
            for (const [JP, RP] of Object.entries(AP[fP].attrs)) {
              const AP = String(RP);
              PP[fP].getAttribute(JP) !== AP && PP[fP].setAttribute(JP, AP)
            }
        }(this.shapes, PP, JP))
      }
      drawCone(PP, JP, RP) {
        PP === this.drawnFamily && this.coneDrawn ? this.shownRadius += (JP - this.shownRadius) * (1 - Math.exp(-RP / 80)) : this.shownRadius = JP, this.coneDrawn = !0, this.draw(PP, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(PP, JP) {
        if (!(JP > 0)) return 1;
        const RP = PP * GP.j / 2;
        return Math.max(50 * Math.tan(RP) / JP, 1)
      }
      offsetGap(PP) {
        const JP = 2 + ((0, lP.d)(PP) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * JP) / 2)
      }
      setOwnsCrosshair(PP) {
        PP !== this.ownsCrosshair && (this.ownsCrosshair = PP, document.body.classList.toggle("FrontlineCustomCrosshair", PP))
      }
    }
    var nP = RP(1337),
      DP = RP.n(nP),
      TP = RP(40473),
      hP = RP(37305),
      aP = RP(1442),
      YP = RP(1781),
      iP = RP(40511),
      WP = RP(43620),
      mP = RP(43360);
    const OP = "frontlineHudChanged",
      rP = "frontlineScoreboardChanged";
    class XP {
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
      Xg(PP) {
        this.wire = PP, IP.m.lg(OP, PP, !0)
      }
      receiveScoreboard(PP) {
        const JP = "scoreboard" === PP[0] ? (0, mP.b)(PP[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: PP,
          endsAt: JP
        }, IP.m.lg(rP, this.scoreboard, !0)
      }
    }
    var oP = RP(1536);
    const NP = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function cP(PP) {
      let {
        className: JP,
        point: RP
      } = PP;
      const [AP, fP, sP, SP, GP, lP] = RP;
      return (0, oP.jsxs)("div", {
        className: DP()(JP, `Owner-${fP||"None"}`, `Leader-${SP||"None"}`, {
          Contested: GP,
          Here: lP
        }),
        children: [(0, oP.jsx)("span", {
          className: "FrontlinePointLetter",
          children: AP
        }), (0, oP.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${sP}%`
          }
        })]
      })
    }
    const FP = (0, fP.memo)((function(PP) {
        let {
          points: JP,
          markers: RP
        } = PP;
        const {
          t: AP
        } = (0, aP.A)();
        return JP ? (0, oP.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: JP.map((PP => {
            const [JP, , , , , , , fP] = PP;
            return (0, oP.jsxs)("div", {
              ref: RP.points.bindMarker(JP),
              className: "FrontlinePointMarker",
              children: [(0, oP.jsx)(cP, {
                className: "FrontlinePointMarkerTile",
                point: PP
              }), (0, oP.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [fP && (0, oP.jsx)("span", {
                  className: DP()("FrontlinePointMarkerHomeTurf", `Team-${fP}`),
                  children: AP("frontlineHud:homeTurf", {
                    team: AP(NP[fP])
                  })
                }), (0, oP.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, JP)
          }))
        }) : null
      })),
      kP = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      qP = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function eP(PP) {
      let {
        hud: JP,
        crosshair: RP,
        damage: AP,
        markers: fP
      } = PP;
      const sP = (0, YP.l)(OP, JP.getWire()),
        SP = (0, YP.l)(rP, JP.getScoreboard());
      return (0, oP.jsxs)(oP.Fragment, {
        children: [(0, oP.jsx)(WP.b, {
          controller: AP
        }), (0, oP.jsx)(FP, {
          points: "scoreboard" === SP.wire[0] ? SP.wire[6] : null,
          markers: fP
        }), (0, oP.jsx)(KP, {
          view: SP
        }), (0, oP.jsx)("div", {
          className: "FrontlineReticle",
          ref: RP.bindElement
        }), (0, oP.jsx)(TP.f, {
          children: (0, oP.jsx)(dP, {
            wire: sP
          })
        })]
      })
    }
    const dP = (0, fP.memo)((function(PP) {
        let {
          wire: JP
        } = PP;
        const {
          t: RP
        } = (0, aP.A)();
        if ("capture" === JP[0]) {
          const [, PP, AP, fP, sP, SP, GP] = JP, lP = Math.round(fP / 100 * 24);
          return (0, oP.jsxs)("div", {
            className: DP()("FrontlinePlate", `Status-${AP}`, `Leader-${sP||"None"}`),
            children: [(0, oP.jsx)(MP, {}), (0, oP.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, oP.jsx)("span", {
                className: "FrontlineObjective",
                children: PP
              }), (0, oP.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, oP.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: RP("frontlineHud:objective", {
                    point: PP,
                    friendly: SP,
                    enemy: GP
                  })
                }), (0, oP.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: RP(kP[AP])
                })]
              }), (0, oP.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(fP).padStart(3, "0"), (0, oP.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, oP.jsx)(QP, {
              segments: 24,
              lit: lP
            })]
          })
        }
        if ("alert" === JP[0]) {
          const [, PP, AP, fP] = JP;
          return (0, oP.jsxs)("div", {
            className: DP()("FrontlinePlate", "FrontlineAlert", `Tone-${fP}`),
            children: [(0, oP.jsx)(MP, {}), (0, oP.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: RP(qP[PP])
            }), (0, oP.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: AP
            })]
          })
        }
        return null
      })),
      KP = (0, fP.memo)((function(PP) {
        let {
          view: JP
        } = PP;
        const {
          t: RP
        } = (0, aP.A)(), AP = (0, fP.useRef)(null), sP = function(PP, JP) {
          const [RP, AP] = (0, fP.useState)(!1);
          return (0, fP.useLayoutEffect)((() => {
            const JP = PP.current;
            if (!JP) return;
            const RP = document.querySelector(`.${hP.h}`),
              fP = document.querySelector(`.${hP.l}`),
              sP = () => {
                var PP;
                const sP = JP.querySelector(".FrontlineTeamTrack"),
                  SP = (0, wP.getRemInPx)(),
                  GP = JP.getBoundingClientRect().width - 2 * (null !== (PP = null === sP || void 0 === sP ? void 0 : sP.getBoundingClientRect().width) && void 0 !== PP ? PP : 0),
                  lP = window.innerWidth / 2,
                  IP = RP ? RP.getBoundingClientRect().right : 0,
                  gP = fP ? fP.getBoundingClientRect().left : window.innerWidth,
                  jP = Math.min(lP - IP, gP - lP) - hP.e - GP / 2,
                  vP = jP < 6 * SP,
                  yP = vP ? (window.innerWidth - GP) / 2 - hP.e : jP;
                JP.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(yP,14*SP)))}px`), AP(vP)
              };
            sP();
            const SP = new ResizeObserver(sP);
            for (const PP of [JP, RP, fP]) PP && SP.observe(PP);
            return window.addEventListener("resize", sP), () => {
              SP.disconnect(), window.removeEventListener("resize", sP)
            }
          }), [PP, JP]), RP
        }(AP, "scoreboard" === JP.wire[0]);
        if ("scoreboard" !== JP.wire[0]) return null;
        const [, SP, GP, lP, IP, , gP] = JP.wire, jP = "Red" === SP ? "Blue" : "Red";
        return (0, oP.jsxs)("div", {
          className: DP()("FrontlineScoreboardContainer", {
            Below: sP
          }),
          children: [(0, oP.jsxs)("div", {
            ref: AP,
            className: "FrontlineScoreboard",
            children: [(0, oP.jsx)(MP, {}), (0, oP.jsx)(BP, {
              team: SP,
              tickets: GP,
              goal: IP,
              side: "Friendly"
            }), (0, oP.jsx)("div", {
              className: "FrontlinePoints",
              children: gP.map((PP => (0, oP.jsx)(cP, {
                className: "FrontlinePoint",
                point: PP
              }, PP[0])))
            }), (0, oP.jsx)(BP, {
              team: jP,
              tickets: lP,
              goal: IP,
              side: "Enemy"
            })]
          }), (0, oP.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, oP.jsx)(CP, {
              endsAt: JP.endsAt
            }), (0, oP.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: RP("frontlineHud:ticketGoal", {
                goal: IP
              })
            })]
          })]
        })
      }));

    function BP(PP) {
      let {
        team: JP,
        tickets: RP,
        goal: AP,
        side: fP
      } = PP;
      const {
        t: sP
      } = (0, aP.A)(), SP = String(RP).padStart(3, "0"), GP = SP.search(/[1-9]/), lP = -1 === GP ? SP : SP.slice(0, GP), wP = Math.min(20, Math.floor(RP / AP * 20));
      return (0, oP.jsxs)("div", {
        className: DP()("FrontlineTeamScore", fP, `Team-${JP}`),
        children: [(0, oP.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, oP.jsx)("span", {
            className: "Lead",
            children: lP
          }), -1 !== GP && SP.slice(GP)]
        }), (0, oP.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, oP.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: sP(NP[JP])
          }), (0, oP.jsx)(QP, {
            segments: 20,
            lit: wP
          })]
        })]
      })
    }

    function QP(PP) {
      let {
        segments: JP,
        lit: RP
      } = PP;
      return (0, oP.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: JP
        }, ((PP, JP) => (0, oP.jsx)("i", {
          className: DP()({
            Lit: JP < RP
          })
        }, JP)))
      })
    }

    function CP(PP) {
      let {
        endsAt: JP
      } = PP;
      const RP = (0, iP.g)(JP);
      return (0, oP.jsx)("div", {
        className: DP()("FrontlineClock", {
          Urgent: RP <= 60
        }),
        children: (0, iP.b)(RP)
      })
    }

    function MP() {
      return (0, oP.jsxs)(oP.Fragment, {
        children: [(0, oP.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, oP.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var UP = RP(43627);
    class tP {
      constructor(PP) {
        this.hud = PP, this.points = new UP.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(PP, JP) {
        this.points.setRender(PP);
        const RP = this.hud.getScoreboard().wire;
        if ("scoreboard" === RP[0] && this.points.hasMarkers())
          for (const [AP, , , , , , fP] of RP[6]) fP && this.points.update(AP, fP[0], fP[1] + 2.5, fP[2], JP)
      }
    }
    var bP = RP(8507),
      VP = RP(4409);
    const EP = "frontlineRoundEndChanged";
    class uP {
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
      Xg(PP) {
        const JP = "roundEnd" === PP[0] ? performance.now() + PP[5] : 0;
        this.view = {
          wire: PP,
          key: this.view.key + 1,
          endsAt: JP
        }, IP.m.lg(EP, this.view, !0)
      }
    }
    var PJ = RP(3646);
    const JJ = (0, fP.lazy)((() => (0, VP.d)(Promise.all([RP.e(301), RP.e(250)]).then((() => RP(57803))), (PP => PP.FrontlineMvpLineup)))),
      RJ = [4800, 4e3, 3200],
      AJ = [1, 0, 2],
      fJ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      sJ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function SJ(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, YP.l)(EP, JP.getView()),
        AP = (0, iP.e)(RP.endsAt);
      return "roundEnd" !== RP.wire[0] || 1e3 * AP < -2e3 ? null : (0, oP.jsx)(GJ, {
        wire: RP.wire,
        secondsLeft: Math.max(0, Math.ceil(AP))
      }, RP.key)
    }
    const GJ = (0, fP.memo)((function(PP) {
      let {
        wire: JP,
        secondsLeft: RP
      } = PP;
      const {
        t: sP
      } = (0, aP.A)();
      (0, fP.useEffect)((() => (0, PJ.e)()), []);
      const [, SP, GP, lP, wP, , IP, gP] = JP, jP = (0, fP.useMemo)((() => AJ.filter((PP => PP < gP.length))), [gP]), vP = (0, fP.useMemo)((() => jP.map((PP => {
        const [, , , , , JP, RP] = gP[PP];
        return {
          cosmetics: AP.map(((PP, RP) => [PP, JP[RP]])),
          size: 0 === PP ? 1.15 : .85,
          heldGun: {
            name: RP,
            aimed: 0 === PP
          },
          showAfterMs: RJ[PP]
        }
      }))), [gP, jP]);
      return (0, oP.jsxs)("div", {
        className: DP()("FrontlineRoundEnd", `Result-${SP}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, oP.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, oP.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, oP.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, oP.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, oP.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (yP = sP(fJ[SP]), /\p{Script=Arabic}/u.test(yP) ? [yP] : (0, bP.d)(yP)).map(((PP, JP) => (0, oP.jsx)("span", {
              style: {
                "--letter": JP
              },
              children: PP
            }, JP)))]
          }), (0, oP.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [GP && "victory" === SP && (0, oP.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: sP("frontlineRoundEnd:comeback")
            }), (0, oP.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, oP.jsx)("b", {
                className: "Friendly",
                children: lP
              }), " \u2013 ", (0, oP.jsx)("b", {
                className: "Enemy",
                children: wP
              })]
            })]
          })]
        }), jP.length > 0 && (0, oP.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": jP.length
          },
          children: [(0, oP.jsx)(fP.Suspense, {
            fallback: null,
            children: (0, oP.jsx)(JJ, {
              className: "FrontlineRoundEndLineup",
              players: vP
            })
          }), jP.map((PP => (0, oP.jsx)(lJ, {
            mvp: gP[PP],
            place: PP
          }, PP)))]
        }), (0, oP.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: sP("frontlineRoundEnd:nextFront", {
            map: IP,
            seconds: String(RP)
          })
        })]
      });
      var yP
    }));

    function lJ(PP) {
      let {
        mvp: JP,
        place: RP
      } = PP;
      const {
        t: AP
      } = (0, aP.A)(), [fP, sP, SP, GP, lP] = JP, [wP, IP] = AP(function(PP, JP) {
        return 1 === JP && "damage" !== PP ? `frontlineRoundEnd:${PP}One` : `frontlineRoundEnd:${PP}`
      }(SP, GP), {
        name: "\0",
        count: GP.toLocaleString()
      }).split("\0");
      return (0, oP.jsxs)("div", {
        className: DP()("FrontlineMvpCard", `Place-${RP+1}`, `Team-${sP}`),
        style: {
          "--revealMs": `${RJ[RP]}ms`
        },
        children: [(0, oP.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, oP.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, oP.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: AP(sJ[RP])
        }), (0, oP.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [wP, (0, oP.jsx)("span", {
            className: "FrontlineMvpName",
            children: fP
          }), IP]
        }), (0, oP.jsx)("div", {
          className: "FrontlineMvpKit",
          children: lP
        })]
      })
    }
    const wJ = function(PP, JP, RP, AP) {
      let {
        localPlayerId: GP
      } = AP;
      const lP = new XP,
        wP = new uP;
      let IP = null,
        gP = null,
        jP = null,
        vP = null,
        yP = null,
        zP = [!1, !1];
      const pP = () => {
        var PP, JP;
        const [RP, AP] = zP;
        null === (PP = gP) || void 0 === PP || PP.lD(!RP), null === (JP = jP) || void 0 === JP || JP.lD(!AP)
      };
      return {
        onCreate: PP => {
          IP = PP, gP = new ZP(PP, GP), jP = new SP.b(PP, GP), vP = new tP(lP), pP(), yP = (0, sP.R)((0, fP.createElement)(fP.Fragment, null, (0, fP.createElement)(eP, {
            hud: lP,
            crosshair: gP,
            damage: jP,
            markers: vP
          }), (0, fP.createElement)(SJ, {
            controller: wP
          })))
        },
        onClose: () => {
          var PP, JP, RP, AP;
          null === (PP = yP) || void 0 === PP || PP(), null === (JP = gP) || void 0 === JP || JP.dispose(), gP = null, null === (RP = jP) || void 0 === RP || RP.dispose(), jP = null, null === (AP = vP) || void 0 === AP || AP.points.dispose(), vP = null, IP = null
        },
        onAfterRender: (PP, JP) => {
          var RP, AP, fP, sP, SP;
          null === (RP = gP) || void 0 === RP || RP.frame(PP, JP.tanHalfFovY), null === (AP = jP) || void 0 === AP || AP.frame(JP.cameraHeading), null === (fP = vP) || void 0 === fP || fP.frame(JP, null !== (sP = null === (SP = IP) || void 0 === SP ? void 0 : SP.getPositionView(GP)) && void 0 !== sP ? sP : null)
        },
        onReceivedMessageFromServer: (PP, JP) => {
          "frontlineHud" === PP ? lP.Xg(JP) : "frontlineScoreboard" === PP ? lP.receiveScoreboard(JP) : "frontlineRoundEnd" === PP ? wP.Xg(JP) : "frontlinePrefs" === PP && (zP = JP, pP())
        }
      }
    }
  },
  43620: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(71),
      fP = RP(1536);
    const sP = (0, AP.memo)((function(PP) {
      let {
        controller: JP
      } = PP;
      return (0, fP.jsxs)("div", {
        className: "DamageFeedback",
        ref: JP.bindElement,
        children: [(0, fP.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, fP.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, fP.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43615: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP
    });
    var AP = RP(3884),
      fP = RP(23);
    const sP = "DamageFeedbackArcsShown",
      SP = .45,
      GP = .2;
    class lP {
      constructor(PP, JP) {
        let {
          arcs: RP = !0,
          edgeGlow: AP = !0,
          lowHealthShade: sP = !0,
          enabled: SP = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = PP, this.localPlayerId = JP, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Zs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = PP => {
          var JP, RP;
          this.clearHits(), this.root = PP, this.lowLayer = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".DamageFeedbackLow")) && void 0 !== JP ? JP : null, this.arcLayer = null !== (RP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".DamageFeedbackArcs")) && void 0 !== RP ? RP : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: RP,
          edgeGlow: AP,
          lowHealthShade: sP
        }, this.enabled = SP, this.token = fP.m.subscribe("damagedByOtherPlayer", (PP => {
          let {
            direction: JP,
            Ls: RP
          } = PP;
          this.onHurt(JP, RP)
        })), this.syncHealth(), this.showCustomDamage()
      }
      lD(PP) {
        PP !== this.enabled && (this.enabled = PP, this.showCustomDamage(), PP || this.clearHits(), this.showRoot())
      }
      frame(PP) {
        this.syncHealth(), this.cameraHeading = PP;
        for (const JP of this.arcs) this.drawArcAngle(JP)
      }
      dispose() {
        fP.m.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(sP)
      }
      showCustomDamage() {
        document.body.classList.toggle(sP, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var PP;
        const JP = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          RP = null !== (PP = null === JP || void 0 === JP ? void 0 : JP.watchingId) && void 0 !== PP ? PP : null;
        RP !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = RP);
        const fP = (0, AP.g)(JP, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          sP = (0, AP.g)(JP, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          SP = (0, AP.g)(JP, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(fP, this.readHealth) && Object.is(sP, this.readShield) && Object.is(SP, this.readMaxHealth)) return;
        if (this.readHealth = fP, this.readShield = sP, this.readMaxHealth = SP, null === fP || void 0 === fP || !SP) return this.lastHealthPool = null, this.maxHealth = null, this.Zs = 1, this.dead = !1, void this.drawLow();
        const GP = fP + (null !== sP && void 0 !== sP ? sP : 0);
        if (null !== this.lastHealthPool && GP < this.lastHealthPool) {
          const PP = performance.now(),
            JP = (this.lastHealthPool - GP) / SP;
          this.lastDrop = PP - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + JP,
            at: this.lastDrop.at
          } : {
            frac: JP,
            at: PP
          }
        }
        this.dead = fP <= 0, this.dead && this.clearHits(), this.lastHealthPool = GP, this.maxHealth = SP, this.Zs = fP > 0 ? fP / SP : 1, this.drawLow()
      }
      onHurt(PP, JP) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const RP = Math.min(1, this.takeDamageFrac(JP) / .3);
        null !== PP && this.parts.arcs && this.showArc(PP, RP), this.parts.edgeGlow && this.flashEdge(null === PP ? null : PP - this.cameraHeading, .4 + .6 * RP)
      }
      takeDamageFrac(PP) {
        if (void 0 !== PP && this.maxHealth) return PP / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: JP
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, JP
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const PP = IP((SP - this.Zs) / .25),
          JP = IP((GP - this.Zs) / .15000000000000002),
          RP = this.Zs < SP;
        this.lowLayer.classList.toggle("Active", RP), this.lowLayer.classList.toggle("Critical", this.Zs < GP), this.lowLayer.style.opacity = String(RP ? .55 + .3 * PP + .15 * JP : 0)
      }
      showArc(PP, JP) {
        var RP, AP;
        if (!this.arcLayer) return;
        let fP = this.arcs.find((JP => wP(JP.direction, PP) < .6));
        if (!fP) {
          const JP = document.createElement("div");
          JP.className = "DamageFeedbackArc", JP.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(JP), fP = {
            element: JP,
            direction: PP,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(fP)
        }
        fP.direction = PP, this.drawArcAngle(fP);
        const sP = fP.fade ? Number(getComputedStyle(fP.element).opacity) : 0;
        null === (RP = fP.fade) || void 0 === RP || RP.cancel(), null === (AP = fP.pop) || void 0 === AP || AP.cancel(), fP.element.style.opacity = "1";
        const SP = fP.element.animate([{
          opacity: sP
        }, {
          opacity: 1
        }], 144);
        fP.fade = SP, fP.pop = fP.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * JP
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const GP = fP;
        SP.onfinish = () => {
          if (GP.fade !== SP) return;
          const PP = GP.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          PP.startTime = SP.startTime, GP.fade = PP, PP.onfinish = () => {
            GP.fade === PP && (GP.element.remove(), gP(this.arcs, GP))
          }
        }
      }
      drawArcAngle(PP) {
        const JP = PP.direction - this.cameraHeading;
        (null === PP.drawnAngle || Math.abs(JP - PP.drawnAngle) > .005) && (PP.drawnAngle = JP, PP.element.style.rotate = `${JP}rad`)
      }
      flashEdge(PP, JP) {
        var RP, AP, fP;
        if (!this.root) return;
        let sP = this.flashes.find((JP => null === JP.angle || null === PP ? JP.angle === PP : wP(JP.angle, PP) < .5));
        if (!sP) {
          const JP = document.createElement("div");
          JP.className = "DamageFeedbackFlash";
          const RP = JP.appendChild(document.createElement("div"));
          RP.className = "DamageFeedbackFlashGlow", this.root.insertBefore(JP, this.arcLayer), sP = {
            element: JP,
            glow: RP,
            angle: PP,
            level: 0,
            animation: null
          }, this.flashes.push(sP)
        }
        const SP = null === (RP = sP.animation) || void 0 === RP || null === (AP = RP.effect) || void 0 === AP ? void 0 : AP.getComputedTiming().progress,
          GP = null === SP || void 0 === SP ? 0 : sP.level * (1 - SP);
        sP.level = Math.min(1, Math.max(JP, GP + .6 * JP)), sP.angle = PP;
        const {
          x: lP,
          y: IP,
          rx: jP,
          ry: vP
        } = function(PP, JP) {
          const RP = window.innerWidth,
            AP = window.innerHeight;
          if (null === PP) return {
            x: RP / 2,
            y: AP / 2,
            rx: 0,
            ry: 0
          };
          const fP = Math.sin(PP),
            sP = -Math.cos(PP),
            SP = RP / 2 / Math.max(1e-6, Math.abs(fP)),
            GP = AP / 2 / Math.max(1e-6, Math.abs(sP)),
            lP = Math.min(SP, GP),
            wP = Math.round(RP / 2 + fP * lP),
            IP = Math.round(AP / 2 + sP * lP),
            gP = AP / 100 * (.85 + .25 * JP),
            jP = SP <= GP,
            vP = Math.round((jP ? 30 : 74) * gP),
            yP = Math.round((jP ? 58 : 26) * gP);
          return {
            x: wP,
            y: IP,
            rx: vP,
            ry: yP
          }
        }(PP, sP.level), {
          style: yP
        } = sP.glow;
        sP.glow.classList.toggle("Everywhere", null === PP), yP.setProperty("--glowX", `${lP}px`), yP.setProperty("--glowY", `${IP}px`), yP.setProperty("--glowRx", `${jP}px`), yP.setProperty("--glowRy", `${vP}px`), sP.element.style.transformOrigin = `${lP}px ${IP}px`, null === (fP = sP.animation) || void 0 === fP || fP.cancel();
        const zP = sP.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: sP.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * sP.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * sP.level
        });
        sP.animation = zP;
        const pP = sP;
        zP.onfinish = () => {
          pP.animation === zP && (pP.element.remove(), gP(this.flashes, pP))
        }
      }
      clearHits() {
        for (const AP of this.arcs) {
          var PP, JP;
          null === (PP = AP.fade) || void 0 === PP || PP.cancel(), AP.fade = null, null === (JP = AP.pop) || void 0 === JP || JP.cancel(), AP.element.remove()
        }
        this.arcs.length = 0;
        for (const AP of this.flashes) {
          var RP;
          null === (RP = AP.animation) || void 0 === RP || RP.cancel(), AP.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function wP(PP, JP) {
      return Math.abs(Math.atan2(Math.sin(PP - JP), Math.cos(PP - JP)))
    }

    function IP(PP) {
      return Math.max(0, Math.min(1, PP))
    }

    function gP(PP, JP) {
      const RP = PP.indexOf(JP); - 1 !== RP && PP.splice(RP, 1)
    }
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  8507: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    const AP = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function fP(PP) {
      return null === AP ? Array.from(PP) : Array.from(AP.segment(PP), (PP => {
        let {
          segment: JP
        } = PP;
        return JP
      }))
    }
  },
  42437: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP,
      e: () => sP
    });
    const AP = new WeakMap;

    function fP(PP) {
      let JP = AP.get(PP);
      return JP || (JP = {
        hidden: PP.hidden,
        x: NaN,
        y: NaN
      }, AP.set(PP, JP)), JP
    }

    function sP(PP, JP) {
      const RP = fP(PP);
      RP.hidden !== JP && (RP.hidden = JP, PP.hidden = JP)
    }

    function SP(PP, JP, RP) {
      const AP = fP(PP);
      AP.x === JP && AP.y === RP || (AP.x = JP, AP.y = RP, PP.style.translate = `${JP}vw ${RP}vh`)
    }
  },
  40934: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => AP
    });
    const AP = {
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
for (const PP in modules) Object.freeze(modules[PP]);