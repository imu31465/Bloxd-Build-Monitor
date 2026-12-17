export const id = 21;
export const ids = [21];
export const modules = {
  42057: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => xO,
      h: () => pO,
      j: () => zO,
      l: () => CO,
      m: () => gO,
      o: () => wO,
      p: () => XO
    });
    var TO = MO(38945),
      SO = MO(4260),
      HO = MO(4269),
      IO = MO(12540),
      uO = MO(1926),
      kO = MO(6643),
      aO = MO(63),
      QO = MO(80),
      LO = MO(1386);

    function gO() {
      var OO;
      return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
        children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function zO(OO) {
      var DO;
      let {
        show: MO
      } = OO;
      (0, uO.g)(SO.d, (0, SO.B)());
      const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
      return (0, aO.useEffect)((() => {
        var OO;
        MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
      }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
        showing: MO,
        globallyUniqueKey: "clientGameMenu",
        children: null === kO || void 0 === kO ? void 0 : kO.content
      })
    }
    const EO = new Map;

    function PO(OO) {
      let DO = EO.get(OO);
      return DO || (DO = new kO.e, EO.set(OO, DO)), DO
    }

    function xO(OO) {
      let {
        placement: DO = "bottom"
      } = OO;
      const MO = (0, aO.useRef)(null);
      return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
        ref: MO,
        id: `clientGameHud-${DO}`,
        style: {
          display: "contents"
        }
      })
    }

    function XO(OO) {
      return (0, kO.i)(PO(OO))
    }

    function pO(OO) {
      let {
        children: DO,
        placement: MO = "bottom"
      } = OO;
      const TO = XO(MO);
      return TO ? (0, QO.createPortal)(DO, TO) : null
    }
    const wO = new kO.e;

    function CO() {
      const OO = (0, kO.i)(wO);
      return (0, LO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, LO.jsx)(xO, {
          placement: "topCentre"
        })
      })
    }
  },
  38945: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => HO
    });
    var TO = MO(6977),
      SO = MO(6963);

    function HO(OO) {
      let {
        children: DO,
        showing: MO,
        globallyUniqueKey: HO,
        alwaysMountChildren: IO = !1,
        doGameplayStartStopOnShow: uO = !0,
        keepsMovement: kO = !1
      } = OO;
      return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
    }
  },
  42099: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => gO,
      C: () => AO,
      e: () => pO,
      i: () => XO,
      j: () => PO,
      k: () => xO,
      l: () => kO,
      n: () => aO,
      o: () => QO,
      q: () => LO,
      u: () => wO,
      y: () => CO,
      z: () => ZO
    });
    var TO = MO(63),
      SO = MO(4935),
      HO = MO(4370),
      IO = MO(18),
      uO = MO(6626);
    const kO = 8,
      aO = "InGameHeaderContainer",
      QO = "TopRightElements",
      LO = "TopRightAlerts";

    function gO(OO) {
      const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const DO = document.querySelector(`.${aO}`),
          MO = document.querySelector(`.${QO}`),
          TO = () => {
            const TO = OO.getBoundingClientRect(),
              SO = DO ? DO.getBoundingClientRect().right : 0,
              IO = MO ? MO.getBoundingClientRect().left : window.innerWidth,
              uO = TO.left < SO + kO,
              aO = TO.right > IO - kO;
            HO(uO || aO)
          };
        TO();
        const SO = new ResizeObserver(TO);
        return SO.observe(OO), DO && SO.observe(DO), MO && SO.observe(MO), () => {
          SO.disconnect()
        }
      }), [OO, DO]), MO
    }
    const zO = `.InGameUi .${aO}`,
      EO = [zO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PO = `.InGameUi .${QO}`,
      xO = `${PO} .${uO.e}`,
      XO = "cornerPushed",
      pO = 1e3;

    function wO(OO, DO, MO) {
      for (const TO of MO) DO.includes(TO) || OO.observe(TO);
      for (const TO of DO) MO.includes(TO) || OO.unobserve(TO);
      return MO
    }

    function CO(OO, DO) {
      return KO(OO).some((OO => UO(OO, DO)))
    }

    function ZO(OO, DO) {
      return KO(OO).some((OO => {
        var MO;
        return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
      }))
    }

    function KO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
    }

    function UO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
    }
    const sO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const TO = new ResizeObserver((() => {
          KO()
        }));
        TO.observe(OO), DO && DO !== OO && TO.observe(DO);
        let uO = [],
          gO = null;

        function XO(OO, DO, MO) {
          aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
            top: OO,
            bottom: DO,
            belowToasts: MO
          }))
        }

        function ZO(OO) {
          var MO, TO;
          const SO = null !== (MO = null === DO || void 0 === DO || null === (TO = DO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : 0;
          return Math.ceil(OO + kO / 2) - Math.round(SO)
        }

        function KO() {
          var DO;
          const HO = OO.getBoundingClientRect(),
            IO = Math.ceil(HO.bottom),
            aO = function() {
              var OO, DO;
              const MO = EO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              gO = SO ? document.querySelector(xO) : null;
              const HO = null === (OO = gO) || void 0 === OO ? void 0 : OO.closest(PO),
                IO = null === (DO = gO) || void 0 === DO ? void 0 : DO.closest(`.${LO}`);
              return uO = wO(TO, uO, gO && HO && IO ? [...MO, gO, HO, IO] : MO), MO
            }(),
            QO = function(OO) {
              if (!gO) return null;
              const DO = gO.getBoundingClientRect();
              return DO.height <= 0 ? null : CO(gO, OO) ? ZO(DO.bottom) : null
            }(HO),
            pO = aO.filter((OO => {
              const DO = OO.getBoundingClientRect();
              return DO.width > 0 && DO.height > 0 && HO.left < DO.right + kO && HO.right > DO.left - kO
            }));
          if (0 === pO.length && !MO) return void XO(null, IO, QO);
          const KO = aO.find((OO => OO.matches(zO)));
          XO(ZO(Math.max(null !== (DO = null === KO || void 0 === KO ? void 0 : KO.getBoundingClientRect().bottom) && void 0 !== DO ? DO : 0, ...pO.map((OO => OO.getBoundingClientRect().bottom)))), IO, QO)
        }
        QO.current = KO;
        const UO = setInterval(KO, pO);
        KO(), window.addEventListener("resize", KO);
        const sO = (0, IO.o)(HO.f, KO);
        return () => {
          QO.current = null, TO.disconnect(), clearInterval(UO), window.removeEventListener("resize", KO), sO()
        }
      }), [OO, DO, MO, SO]), (0, TO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [uO.top, uO.belowToasts]), uO
    }
  },
  42081: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      f: () => SO,
      i: () => HO
    });
    var TO = MO(63);

    function SO(OO) {
      return uO(OO, kO)
    }

    function HO(OO) {
      return uO(OO, aO)
    }

    function IO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function uO(OO, DO) {
      const [, MO] = (0, TO.useState)(null);
      return (0, TO.useEffect)((() => {
        if (0 === OO) return;
        const TO = window.setInterval((() => {
          const TO = DO(OO);
          MO((DO => (null === DO || void 0 === DO ? void 0 : DO.endsAt) === OO && DO.value === TO ? DO : {
            endsAt: OO,
            value: TO
          }))
        }), 250);
        return () => {
          window.clearInterval(TO)
        }
      }), [OO, DO]), DO(OO)
    }

    function kO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function aO(OO) {
      return Math.max(0, Math.ceil(kO(OO)))
    }
  },
  42115: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    const TO = [{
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

    function SO(OO, DO, MO) {
      const SO = Math.abs(OO - DO),
        HO = Date.now() - MO;
      for (const IO of TO)
        if (OO < IO.maxDist) return SO >= IO.hardUpdateDist || HO > IO.timeBetweenSoftChecks && SO >= IO.softUpdateDist;
      return !1
    }
  },
  12540: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      f: () => SO
    });
    let TO = null;
    const SO = function(OO) {
        const DO = {
          cycle: OO,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return TO = DO, () => {
          TO === DO && (TO = null)
        }
      },
      HO = () => {
        var OO;
        return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
      }
  },
  66825: (OO, DO, MO) => {
    function TO(OO, DO, MO) {
      var TO;
      const {
        width: SO,
        height: HO
      } = MO, IO = null !== (TO = OO.text) && void 0 !== TO ? TO : OO, uO = (IO.x / 100 - .5) * SO, kO = (IO.y / 100 - .5) * HO, aO = SO / 2 - DO.x;
      if (null !== OO.text && Math.abs(uO) <= aO && kO >= DO.top - HO / 2 && kO <= HO / 2 - DO.bottom) return {
        x: IO.x,
        y: IO.y
      };
      const QO = Math.min(0 === uO ? 1 / 0 : aO / Math.abs(uO), kO > 0 ? (HO / 2 - DO.bottom) / kO : kO < 0 ? (DO.top - HO / 2) / kO : 1 / 0);
      return !Number.isFinite(QO) || QO < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + uO * QO / SO * 100,
        y: 50 + kO * QO / HO * 100
      }
    }
    MO.d(DO, {
      b: () => TO
    })
  },
  66515: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    const TO = 1e3;

    function SO(OO, DO) {
      const MO = performance.now() + OO;
      return 0 !== DO && Math.abs(MO - DO) < TO ? DO : MO
    }
  },
  66821: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(42115),
      SO = MO(1489),
      HO = MO(1540),
      IO = MO(66611),
      uO = MO(66825);
    class kO {
      constructor(OO, DO) {
        var MO;
        this.classes = OO, this.distanceKey = DO, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Vg = !1, this.Mw = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.Mw), null === (MO = window.visualViewport) || void 0 === MO || MO.addEventListener("resize", this.Mw)
      }
      bindMarker(OO) {
        const DO = this.refs.get(OO);
        if (DO) return DO;
        const MO = DO => {
          var TO;
          null === (TO = this.markers.get(OO)) || void 0 === TO || TO.stopObserving(), this.markers.delete(OO), DO && !this.Vg ? (this.markers.set(OO, this.mount(DO)), this.refs.set(OO, MO)) : this.refs.delete(OO)
        };
        return this.refs.set(OO, MO), MO
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(OO) {
        this.render = OO
      }
      update(OO, DO, MO, TO, SO) {
        const HO = this.markers.get(OO);
        HO && (HO.target ??= [0, 0, 0], HO.target[0] = DO, HO.target[1] = MO, HO.target[2] = TO, this.place(HO), this.HI(HO, SO && Math.hypot(DO - SO[0], MO - SO[1], TO - SO[2])))
      }
      toggleClass(OO, DO, MO) {
        var TO;
        null === (TO = this.markers.get(OO)) || void 0 === TO || TO.root.classList.toggle(DO, MO)
      }
      dispose() {
        var OO;
        this.Vg = !0, window.removeEventListener("resize", this.Mw), null === (OO = window.visualViewport) || void 0 === OO || OO.removeEventListener("resize", this.Mw);
        for (const DO of this.markers.values()) DO.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(OO) {
        const {
          render: DO,
          viewport: MO
        } = this;
        if (!DO || !OO.target) return;
        const TO = (50 - DO.screenBandPct.y) / 100 * MO.height,
          SO = {
            x: OO.halfSize.width + 8,
            top: OO.halfSize.height + 8,
            bottom: OO.halfSize.height + OO.labelsBelow + TO
          },
          HO = DO.projectWorldPosToViewport(OO.target),
          kO = null !== HO && void 0 !== HO ? HO : DO.projectWorldPosToScreenPos(OO.target),
          aO = (0, uO.b)({
            x: kO.x,
            y: kO.y,
            text: HO
          }, SO, MO);
        (0, IO.d)(OO.root, Math.round(100 * aO.x) / 100, Math.round(100 * aO.y) / 100)
      }
      HI(OO, DO) {
        if (null === DO) return void(null !== OO.metres && (OO.metres = null, OO.distance.textContent = ""));
        const MO = Date.now();
        (null === OO.metres || (0, TO.e)(DO, OO.metres, OO.metresShownAt)) && (OO.metres = Math.round(DO), OO.metresShownAt = MO, OO.distance.textContent = (0, SO.z)(HO.d.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(OO.metres)
        }))
      }
      mount(OO) {
        const DO = {
            root: OO,
            distance: OO.querySelector(`.${this.classes.distance}`),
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
          MO = OO.querySelector(`.${this.classes.labels}`),
          TO = new ResizeObserver((() => {
            DO.halfSize = {
              width: Math.max(OO.offsetWidth, MO.offsetWidth) / 2,
              height: OO.offsetHeight / 2
            }, DO.labelsBelow = MO.offsetTop + MO.offsetHeight - OO.offsetHeight, this.place(DO)
          }));
        return TO.observe(OO, {
          box: "border-box"
        }), TO.observe(MO, {
          box: "border-box"
        }), DO.stopObserving = () => {
          TO.disconnect()
        }, DO
      }
    }
  },
  66812: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => aD
    });
    const TO = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var SO = MO(63),
      HO = MO(4260),
      IO = MO(66817),
      uO = MO(9572),
      kO = MO(42088),
      aO = MO(2341),
      QO = MO(18);
    const LO = {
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
    const gO = 32;

    function zO(OO, DO, MO, TO) {
      return {
        tag: "line",
        attrs: {
          x1: OO,
          y1: DO,
          x2: MO,
          y2: TO,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function EO(OO) {
      return {
        tag: "circle",
        attrs: {
          cx: gO,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gO,
          r: OO,
          class: "Fill"
        }
      }
    }

    function PO(OO, DO) {
      return {
        tag: "path",
        attrs: {
          d: OO,
          "stroke-width": DO
        }
      }
    }

    function xO(OO, DO, MO) {
      return {
        tag: "circle",
        attrs: {
          cx: gO,
          cy: gO,
          r: OO,
          "stroke-width": DO,
          class: MO
        }
      }
    }

    function XO(OO, DO, MO) {
      return {
        tag: "text",
        attrs: {
          x: OO,
          y: DO,
          class: "Fill Label"
        },
        text: MO
      }
    }
    const pO = {
      pistol: OO => [zO(gO, gO - OO - 5, gO, gO - OO), zO(gO - OO - 5, gO, gO - OO, gO), zO(gO + OO, gO, gO + OO + 5, gO), EO(1.4)],
      rifle: OO => [zO(gO, gO - OO - 8, gO, gO - OO), zO(gO, gO + OO, gO, gO + OO + 8), zO(gO - OO - 8, gO, gO - OO, gO), zO(gO + OO, gO, gO + OO + 8, gO), EO(1)],
      smg: OO => {
        const DO = Math.PI / 2,
          MO = [];
        for (let IO = 0; IO < 4; IO++) MO.push((SO = IO * DO + .35, HO = (IO + 1) * DO - .35, PO(`M${gO+(TO=6+OO)*Math.cos(SO)} ${gO+TO*Math.sin(SO)} A${TO} ${TO} 0 0 1 ${gO+TO*Math.cos(HO)} ${gO+TO*Math.sin(HO)}`, 2)));
        var TO, SO, HO;
        return [...MO, EO(1.4)]
      },
      shotgun: OO => [xO(OO, 3, "Ring Outline"), xO(OO, 1.5, "Ring")],
      marksman: OO => [PO(`M${26-OO/2} ${39+OO/2} L32 33 L${38+OO/2} ${39+OO/2}`, 2), zO(14 - OO, gO, 24 - OO, gO, 1.5), zO(40 + OO, gO, 50 + OO, gO, 1.5), zO(14 - OO, 30, 14 - OO, 34, 1.5), zO(50 + OO, 30, 50 + OO, 34, 1.5)],
      machineGun: OO => {
        const DO = 10 + OO,
          MO = [];
        for (const [TO, SO] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) MO.push(PO(`M${gO+TO*DO} ${gO+SO*(DO-5)} L${gO+TO*DO} ${gO+SO*DO} L${gO+TO*(DO-5)} ${gO+SO*DO}`, 2));
        return [...MO, zO(gO, 28, gO, 36, 1.5), zO(28, gO, 36, gO, 1.5)]
      },
      launcher: () => [zO(14, 30, 50, 30, 1.5), zO(gO, 24, gO, 52, 1.5), zO(28, 38, 36, 38, 1.5), zO(29, 44, 35, 44, 1.5), zO(30, 50, 34, 50, 1.5), XO(38, 40, "100"), XO(37, 46, "200"), EO(1.4, 30)],
      melee: () => [PO("M32 26 L38 32 L32 38 L26 32 Z", 1.5), EO(1.2)],
      throwable: () => [EO(1.6)]
    };

    function wO(OO) {
      let {
        tag: DO,
        attrs: MO,
        text: TO
      } = OO, SO = `<${DO}`;
      for (const [HO, IO] of Object.entries(MO)) SO += ` ${HO}="${IO}"`;
      return void 0 === TO ? `${SO}/>` : `${SO}>${TO}</${DO}>`
    }
    class CO {
      constructor(OO, DO) {
        this.api = OO, this.localPlayerId = DO, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = OO => {
          this.element = OO, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, OO && !this.enabled && (OO.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, aO.getRemInPx)()))
        }, this.tokens = [QO.k.subscribe("aimingOverlay", (OO => {
          this.sniperOverlay = "sniper" === OO
        })), QO.k.subscribe("mouseState", (OO => {
          let {
            isDown: DO
          } = OO;
          this.mouseDown = DO
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      eZ(OO) {
        OO !== this.enabled && (this.enabled = OO, this.drawnVisible = null, OO || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(OO, DO) {
        var MO, TO;
        if (!this.enabled) return;
        const {
          api: SO
        } = this, HO = SO.isAlive(this.localPlayerId) && null !== (MO = null === (TO = SO.lN(this.localPlayerId)) || void 0 === TO ? void 0 : TO.name) && void 0 !== MO ? MO : null, IO = (uO = HO) && LO[uO] || null;
        var uO;
        if (this.setOwnsCrosshair(null !== IO), !this.element) return;
        const kO = SO.getHeldGunInaccuracy(),
          aO = null !== kO,
          QO = null !== IO && !this.sniperOverlay && SO.isCrosshairShown();
        if (QO !== this.drawnVisible && (this.drawnVisible = QO, this.element.style.display = QO ? "block" : "none"), !QO) return;
        const gO = aO ? function(OO) {
            return "launcher" === OO || "melee" === OO || "throwable" === OO ? "none" : "shotgun" === OO ? "cone" : "offset"
          }(IO) : "none",
          zO = null !== kO && void 0 !== kO ? kO : 0;
        "cone" === gO ? this.drawCone(IO, this.coneRadiusVh(zO, DO) * this.gapPerVh, OO) : (this.coneDrawn = !1, this.draw(IO, "none" === gO ? 2 : this.offsetGap(zO)));
        const EO = !aO && this.mouseDown;
        EO !== this.drawnPressed && (this.drawnPressed = EO, this.element.classList.toggle("Pressed", EO))
      }
      dispose() {
        for (const OO of this.tokens) QO.k.unsubscribe(OO);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(OO, DO) {
        var MO, TO;
        OO !== this.drawnFamily ? (this.drawnFamily = OO, this.drawnGap = DO, this.element.innerHTML = function(OO, DO) {
          return `<svg viewBox="0 0 64 64">${pO[OO](DO).map(wO).join("")}</svg>`
        }(OO, DO), this.shapes = Array.from(null !== (MO = null === (TO = this.element.firstElementChild) || void 0 === TO ? void 0 : TO.children) && void 0 !== MO ? MO : [])) : DO !== this.drawnGap && (this.drawnGap = DO, function(OO, DO, MO) {
          const TO = pO[DO](MO);
          for (let SO = 0; SO < TO.length; SO++)
            for (const [DO, MO] of Object.entries(TO[SO].attrs)) {
              const TO = String(MO);
              OO[SO].getAttribute(DO) !== TO && OO[SO].setAttribute(DO, TO)
            }
        }(this.shapes, OO, DO))
      }
      drawCone(OO, DO, MO) {
        OO === this.drawnFamily && this.coneDrawn ? this.shownRadius += (DO - this.shownRadius) * (1 - Math.exp(-MO / 80)) : this.shownRadius = DO, this.coneDrawn = !0, this.draw(OO, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(OO, DO) {
        if (!(DO > 0)) return 1;
        const MO = OO * uO.i / 2;
        return Math.max(50 * Math.tan(MO) / DO, 1)
      }
      offsetGap(OO) {
        const DO = 2 + ((0, kO.f)(OO) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * DO) / 2)
      }
      setOwnsCrosshair(OO) {
        OO !== this.ownsCrosshair && (this.ownsCrosshair = OO, document.body.classList.toggle("FrontlineCustomCrosshair", OO))
      }
    }
    var ZO = MO(1348),
      KO = MO.n(ZO),
      UO = MO(42057),
      sO = MO(42099),
      AO = MO(1489),
      RO = MO(1926),
      jO = MO(42081),
      eO = MO(66819),
      yO = MO(66515);
    const iO = "frontlineHudChanged",
      YO = "frontlineScoreboardChanged";
    class WO {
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
      iL(OO) {
        this.wire = OO, QO.k.kL(iO, OO, !0)
      }
      receiveScoreboard(OO) {
        const DO = "scoreboard" === OO[0] ? (0, yO.e)(OO[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: OO,
          endsAt: DO
        }, QO.k.kL(YO, this.scoreboard, !0)
      }
    }
    var fO = MO(1386);
    const NO = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function lO(OO) {
      let {
        className: DO,
        point: MO
      } = OO;
      const [TO, SO, HO, IO, uO, kO] = MO;
      return (0, fO.jsxs)("div", {
        className: KO()(DO, `Owner-${SO||"None"}`, `Leader-${IO||"None"}`, {
          Contested: uO,
          Here: kO
        }),
        children: [(0, fO.jsx)("span", {
          className: "FrontlinePointLetter",
          children: TO
        }), (0, fO.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${HO}%`
          }
        })]
      })
    }
    const dO = (0, SO.memo)((function(OO) {
        let {
          points: DO,
          markers: MO
        } = OO;
        const {
          t: TO
        } = (0, AO.E)();
        return DO ? (0, fO.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: DO.map((OO => {
            const [DO, , , , , , , SO] = OO;
            return (0, fO.jsxs)("div", {
              ref: MO.points.bindMarker(DO),
              className: "FrontlinePointMarker",
              children: [(0, fO.jsx)(lO, {
                className: "FrontlinePointMarkerTile",
                point: OO
              }), (0, fO.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [SO && (0, fO.jsx)("span", {
                  className: KO()("FrontlinePointMarkerHomeTurf", `Team-${SO}`),
                  children: TO("frontlineHud:homeTurf", {
                    team: TO(NO[SO])
                  })
                }), (0, fO.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, DO)
          }))
        }) : null
      })),
      qO = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      hO = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function rO(OO) {
      let {
        hud: DO,
        crosshair: MO,
        damage: TO,
        markers: SO
      } = OO;
      const HO = (0, RO.g)(iO, DO.getWire()),
        IO = (0, RO.g)(YO, DO.getScoreboard());
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsx)(eO.e, {
          controller: TO
        }), (0, fO.jsx)(dO, {
          points: "scoreboard" === IO.wire[0] ? IO.wire[6] : null,
          markers: SO
        }), (0, fO.jsx)(JO, {
          view: IO
        }), (0, fO.jsx)("div", {
          className: "FrontlineReticle",
          ref: MO.bindElement
        }), (0, fO.jsx)(UO.h, {
          children: (0, fO.jsx)(cO, {
            wire: HO
          })
        })]
      })
    }
    const cO = (0, SO.memo)((function(OO) {
        let {
          wire: DO
        } = OO;
        const {
          t: MO
        } = (0, AO.E)();
        if ("capture" === DO[0]) {
          const [, OO, TO, SO, HO, IO, uO] = DO, kO = Math.round(SO / 100 * 24);
          return (0, fO.jsxs)("div", {
            className: KO()("FrontlinePlate", `Status-${TO}`, `Leader-${HO||"None"}`),
            children: [(0, fO.jsx)(tO, {}), (0, fO.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, fO.jsx)("span", {
                className: "FrontlineObjective",
                children: OO
              }), (0, fO.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, fO.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: MO("frontlineHud:objective", {
                    point: OO,
                    friendly: IO,
                    enemy: uO
                  })
                }), (0, fO.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: MO(qO[TO])
                })]
              }), (0, fO.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(SO).padStart(3, "0"), (0, fO.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, fO.jsx)(mO, {
              segments: 24,
              lit: kO
            })]
          })
        }
        if ("alert" === DO[0]) {
          const [, OO, TO, SO] = DO;
          return (0, fO.jsxs)("div", {
            className: KO()("FrontlinePlate", "FrontlineAlert", `Tone-${SO}`),
            children: [(0, fO.jsx)(tO, {}), (0, fO.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: MO(hO[OO])
            }), (0, fO.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: TO
            })]
          })
        }
        return null
      })),
      JO = (0, SO.memo)((function(OO) {
        let {
          view: DO
        } = OO;
        const {
          t: MO
        } = (0, AO.E)(), TO = (0, SO.useRef)(null), HO = function(OO, DO) {
          const [MO, TO] = (0, SO.useState)(!1);
          return (0, SO.useLayoutEffect)((() => {
            const DO = OO.current;
            if (!DO) return;
            const MO = document.querySelector(`.${sO.n}`),
              SO = document.querySelector(`.${sO.o}`),
              HO = () => {
                var OO;
                const HO = DO.querySelector(".FrontlineTeamTrack"),
                  IO = (0, aO.getRemInPx)(),
                  uO = DO.getBoundingClientRect().width - 2 * (null !== (OO = null === HO || void 0 === HO ? void 0 : HO.getBoundingClientRect().width) && void 0 !== OO ? OO : 0),
                  kO = window.innerWidth / 2,
                  QO = MO ? MO.getBoundingClientRect().right : 0,
                  LO = SO ? SO.getBoundingClientRect().left : window.innerWidth,
                  gO = Math.min(kO - QO, LO - kO) - sO.l - uO / 2,
                  zO = gO < 6 * IO,
                  EO = zO ? (window.innerWidth - uO) / 2 - sO.l : gO;
                DO.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(EO,14*IO)))}px`), TO(zO)
              };
            HO();
            const IO = new ResizeObserver(HO);
            for (const OO of [DO, MO, SO]) OO && IO.observe(OO);
            return window.addEventListener("resize", HO), () => {
              IO.disconnect(), window.removeEventListener("resize", HO)
            }
          }), [OO, DO]), MO
        }(TO, "scoreboard" === DO.wire[0]);
        if ("scoreboard" !== DO.wire[0]) return null;
        const [, IO, uO, kO, QO, , LO] = DO.wire, gO = "Red" === IO ? "Blue" : "Red";
        return (0, fO.jsxs)("div", {
          className: KO()("FrontlineScoreboardContainer", {
            Below: HO
          }),
          children: [(0, fO.jsxs)("div", {
            ref: TO,
            className: "FrontlineScoreboard",
            children: [(0, fO.jsx)(tO, {}), (0, fO.jsx)(BO, {
              team: IO,
              tickets: uO,
              goal: QO,
              side: "Friendly"
            }), (0, fO.jsx)("div", {
              className: "FrontlinePoints",
              children: LO.map((OO => (0, fO.jsx)(lO, {
                className: "FrontlinePoint",
                point: OO
              }, OO[0])))
            }), (0, fO.jsx)(BO, {
              team: gO,
              tickets: kO,
              goal: QO,
              side: "Enemy"
            })]
          }), (0, fO.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, fO.jsx)(FO, {
              endsAt: DO.endsAt
            }), (0, fO.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: MO("frontlineHud:ticketGoal", {
                goal: QO
              })
            })]
          })]
        })
      }));

    function BO(OO) {
      let {
        team: DO,
        tickets: MO,
        goal: TO,
        side: SO
      } = OO;
      const {
        t: HO
      } = (0, AO.E)(), IO = String(MO).padStart(3, "0"), uO = IO.search(/[1-9]/), kO = -1 === uO ? IO : IO.slice(0, uO), aO = Math.min(20, Math.floor(MO / TO * 20));
      return (0, fO.jsxs)("div", {
        className: KO()("FrontlineTeamScore", SO, `Team-${DO}`),
        children: [(0, fO.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, fO.jsx)("span", {
            className: "Lead",
            children: kO
          }), -1 !== uO && IO.slice(uO)]
        }), (0, fO.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, fO.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: HO(NO[DO])
          }), (0, fO.jsx)(mO, {
            segments: 20,
            lit: aO
          })]
        })]
      })
    }

    function mO(OO) {
      let {
        segments: DO,
        lit: MO
      } = OO;
      return (0, fO.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: DO
        }, ((OO, DO) => (0, fO.jsx)("i", {
          className: KO()({
            Lit: DO < MO
          })
        }, DO)))
      })
    }

    function FO(OO) {
      let {
        endsAt: DO
      } = OO;
      const MO = (0, jO.i)(DO);
      return (0, fO.jsx)("div", {
        className: KO()("FrontlineClock", {
          Urgent: MO <= 60
        }),
        children: (0, jO.d)(MO)
      })
    }

    function tO() {
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, fO.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var oO = MO(66821);
    class vO {
      constructor(OO) {
        this.hud = OO, this.points = new oO.b({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(OO, DO) {
        this.points.setRender(OO);
        const MO = this.hud.getScoreboard().wire;
        if ("scoreboard" === MO[0] && this.points.hasMarkers())
          for (const [TO, , , , , , SO] of MO[6]) SO && this.points.update(TO, SO[0], SO[1] + 2.5, SO[2], DO)
      }
    }
    var VO = MO(9405),
      bO = MO(4832);
    const GO = "frontlineRoundEndChanged";
    class nO {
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
      iL(OO) {
        const DO = "roundEnd" === OO[0] ? performance.now() + OO[5] : 0;
        this.view = {
          wire: OO,
          key: this.view.key + 1,
          endsAt: DO
        }, QO.k.kL(GO, this.view, !0)
      }
    }
    var OD = MO(3966);
    const DD = (0, SO.lazy)((() => (0, bO.e)(Promise.all([MO.e(328), MO.e(299)]).then((() => MO(68964))), (OO => OO.FrontlineMvpLineup)))),
      MD = [4800, 4e3, 3200],
      TD = [1, 0, 2],
      SD = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      HD = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function ID(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, RO.g)(GO, DO.getView()),
        TO = (0, jO.f)(MO.endsAt);
      return "roundEnd" !== MO.wire[0] || 1e3 * TO < -2e3 ? null : (0, fO.jsx)(uD, {
        wire: MO.wire,
        secondsLeft: Math.max(0, Math.ceil(TO))
      }, MO.key)
    }
    const uD = (0, SO.memo)((function(OO) {
      let {
        wire: DO,
        secondsLeft: MO
      } = OO;
      const {
        t: HO
      } = (0, AO.E)();
      (0, SO.useEffect)((() => (0, OD.e)()), []);
      const [, IO, uO, kO, aO, , QO, LO] = DO, gO = (0, SO.useMemo)((() => TD.filter((OO => OO < LO.length))), [LO]), zO = (0, SO.useMemo)((() => gO.map((OO => {
        const [, , , , , DO, MO] = LO[OO];
        return {
          cosmetics: TO.map(((OO, MO) => [OO, DO[MO]])),
          size: 0 === OO ? 1.15 : .85,
          heldGun: {
            name: MO,
            aimed: 0 === OO
          },
          showAfterMs: MD[OO]
        }
      }))), [LO, gO]);
      return (0, fO.jsxs)("div", {
        className: KO()("FrontlineRoundEnd", `Result-${IO}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, fO.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, fO.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, fO.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, fO.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, fO.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (EO = HO(SD[IO]), /\p{Script=Arabic}/u.test(EO) ? [EO] : (0, VO.c)(EO)).map(((OO, DO) => (0, fO.jsx)("span", {
              style: {
                "--letter": DO
              },
              children: OO
            }, DO)))]
          }), (0, fO.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [uO && "victory" === IO && (0, fO.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: HO("frontlineRoundEnd:comeback")
            }), (0, fO.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, fO.jsx)("b", {
                className: "Friendly",
                children: kO
              }), " \u2013 ", (0, fO.jsx)("b", {
                className: "Enemy",
                children: aO
              })]
            })]
          })]
        }), gO.length > 0 && (0, fO.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": gO.length
          },
          children: [(0, fO.jsx)(SO.Suspense, {
            fallback: null,
            children: (0, fO.jsx)(DD, {
              className: "FrontlineRoundEndLineup",
              players: zO
            })
          }), gO.map((OO => (0, fO.jsx)(kD, {
            mvp: LO[OO],
            place: OO
          }, OO)))]
        }), (0, fO.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: HO("frontlineRoundEnd:nextFront", {
            map: QO,
            seconds: String(MO)
          })
        })]
      });
      var EO
    }));

    function kD(OO) {
      let {
        mvp: DO,
        place: MO
      } = OO;
      const {
        t: TO
      } = (0, AO.E)(), [SO, HO, IO, uO, kO] = DO, [aO, QO] = TO(function(OO, DO) {
        return 1 === DO && "damage" !== OO ? `frontlineRoundEnd:${OO}One` : `frontlineRoundEnd:${OO}`
      }(IO, uO), {
        name: "\0",
        count: uO.toLocaleString()
      }).split("\0");
      return (0, fO.jsxs)("div", {
        className: KO()("FrontlineMvpCard", `Place-${MO+1}`, `Team-${HO}`),
        style: {
          "--revealMs": `${MD[MO]}ms`
        },
        children: [(0, fO.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, fO.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, fO.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: TO(HD[MO])
        }), (0, fO.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [aO, (0, fO.jsx)("span", {
            className: "FrontlineMvpName",
            children: SO
          }), QO]
        }), (0, fO.jsx)("div", {
          className: "FrontlineMvpKit",
          children: kO
        })]
      })
    }
    const aD = function(OO, DO, MO, TO) {
      let {
        localPlayerId: uO
      } = TO;
      const kO = new WO,
        aO = new nO;
      let QO = null,
        LO = null,
        gO = null,
        zO = null,
        EO = null,
        PO = [!1, !1];
      const xO = () => {
        var OO, DO;
        const [MO, TO] = PO;
        null === (OO = LO) || void 0 === OO || OO.eZ(!MO), null === (DO = gO) || void 0 === DO || DO.eZ(!TO)
      };
      return {
        onCreate: OO => {
          QO = OO, LO = new CO(OO, uO), gO = new IO.b(OO, uO), zO = new vO(kO), xO(), EO = (0, HO.P)((0, SO.createElement)(SO.Fragment, null, (0, SO.createElement)(rO, {
            hud: kO,
            crosshair: LO,
            damage: gO,
            markers: zO
          }), (0, SO.createElement)(ID, {
            controller: aO
          })))
        },
        onClose: () => {
          var OO, DO, MO, TO;
          null === (OO = EO) || void 0 === OO || OO(), null === (DO = LO) || void 0 === DO || DO.dispose(), LO = null, null === (MO = gO) || void 0 === MO || MO.dispose(), gO = null, null === (TO = zO) || void 0 === TO || TO.points.dispose(), zO = null, QO = null
        },
        onAfterRender: (OO, DO) => {
          var MO, TO, SO, HO, IO;
          null === (MO = LO) || void 0 === MO || MO.frame(OO, DO.tanHalfFovY), null === (TO = gO) || void 0 === TO || TO.frame(DO.cameraHeading), null === (SO = zO) || void 0 === SO || SO.frame(DO, null !== (HO = null === (IO = QO) || void 0 === IO ? void 0 : IO.getPositionView(uO)) && void 0 !== HO ? HO : null)
        },
        onReceivedMessageFromServer: (OO, DO) => {
          "frontlineHud" === OO ? kO.iL(DO) : "frontlineScoreboard" === OO ? kO.receiveScoreboard(DO) : "frontlineRoundEnd" === OO ? aO.iL(DO) : "frontlinePrefs" === OO && (PO = DO, xO())
        }
      }
    }
  },
  66819: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO
    });
    var TO = MO(63),
      SO = MO(1386);
    const HO = (0, TO.memo)((function(OO) {
      let {
        controller: DO
      } = OO;
      return (0, SO.jsxs)("div", {
        className: "DamageFeedback",
        ref: DO.bindElement,
        children: [(0, SO.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, SO.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, SO.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66817: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO
    });
    var TO = MO(4245),
      SO = MO(18);
    const HO = "DamageFeedbackArcsShown",
      IO = "DamageFeedbackLowShown",
      uO = .45,
      kO = .2;
    class aO {
      constructor(OO, DO) {
        let {
          arcs: MO = !0,
          edgeGlow: TO = !0,
          lowHealthShade: HO = !0,
          enabled: IO = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = OO, this.localPlayerId = DO, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.vM = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = OO => {
          var DO, MO;
          this.clearHits(), this.root = OO, this.lowLayer = null !== (DO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackLow")) && void 0 !== DO ? DO : null, this.arcLayer = null !== (MO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackArcs")) && void 0 !== MO ? MO : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: MO,
          edgeGlow: TO,
          lowHealthShade: HO
        }, this.enabled = IO, this.token = SO.k.subscribe("damagedByOtherPlayer", (OO => {
          let {
            direction: DO,
            tM: MO
          } = OO;
          this.onHurt(DO, MO)
        })), this.syncHealth(), this.showBodyClasses()
      }
      eZ(OO) {
        OO !== this.enabled && (this.enabled = OO, this.showBodyClasses(), OO || this.clearHits(), this.showRoot())
      }
      frame(OO) {
        this.syncHealth(), this.cameraHeading = OO;
        for (const DO of this.arcs) this.drawArcAngle(DO)
      }
      dispose() {
        SO.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(HO, IO)
      }
      showBodyClasses() {
        document.body.classList.toggle(HO, this.enabled && this.parts.arcs), document.body.classList.toggle(IO, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var OO;
        const DO = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          MO = null !== (OO = null === DO || void 0 === DO ? void 0 : DO.watchingId) && void 0 !== OO ? OO : null;
        MO !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = MO);
        const SO = (0, TO.c)(DO, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          HO = (0, TO.c)(DO, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          IO = (0, TO.c)(DO, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(SO, this.readHealth) && Object.is(HO, this.readShield) && Object.is(IO, this.readMaxHealth)) return;
        if (this.readHealth = SO, this.readShield = HO, this.readMaxHealth = IO, null === SO || void 0 === SO || !IO) return this.lastHealthPool = null, this.maxHealth = null, this.vM = 1, this.dead = !1, void this.drawLow();
        const uO = SO + (null !== HO && void 0 !== HO ? HO : 0);
        if (null !== this.lastHealthPool && uO < this.lastHealthPool) {
          const OO = performance.now(),
            DO = (this.lastHealthPool - uO) / IO;
          this.lastDrop = OO - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + DO,
            at: this.lastDrop.at
          } : {
            frac: DO,
            at: OO
          }
        }
        this.dead = SO <= 0, this.dead && this.clearHits(), this.lastHealthPool = uO, this.maxHealth = IO, this.vM = SO > 0 ? SO / IO : 1, this.drawLow()
      }
      onHurt(OO, DO) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const MO = Math.min(1, this.takeDamageFrac(DO) / .3);
        null !== OO && this.parts.arcs && this.showArc(OO, MO), this.parts.edgeGlow && this.flashEdge(null === OO ? null : OO - this.cameraHeading, .4 + .6 * MO)
      }
      takeDamageFrac(OO) {
        if (void 0 !== OO && this.maxHealth) return OO / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: DO
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, DO
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const OO = LO((uO - this.vM) / .25),
          DO = LO((kO - this.vM) / .15000000000000002),
          MO = this.vM < uO;
        this.lowLayer.classList.toggle("Active", MO), this.lowLayer.classList.toggle("Critical", this.vM < kO), this.lowLayer.style.opacity = String(MO ? .55 + .3 * OO + .15 * DO : 0)
      }
      showArc(OO, DO) {
        var MO, TO;
        if (!this.arcLayer) return;
        let SO = this.arcs.find((DO => QO(DO.direction, OO) < .6));
        if (!SO) {
          const DO = document.createElement("div");
          DO.className = "DamageFeedbackArc", DO.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(DO), SO = {
            element: DO,
            direction: OO,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(SO)
        }
        SO.direction = OO, this.drawArcAngle(SO);
        const HO = SO.fade ? Number(getComputedStyle(SO.element).opacity) : 0;
        null === (MO = SO.fade) || void 0 === MO || MO.cancel(), null === (TO = SO.pop) || void 0 === TO || TO.cancel(), SO.element.style.opacity = "1";
        const IO = SO.element.animate([{
          opacity: HO
        }, {
          opacity: 1
        }], 144);
        SO.fade = IO, SO.pop = SO.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * DO
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const uO = SO;
        IO.onfinish = () => {
          if (uO.fade !== IO) return;
          const OO = uO.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          OO.startTime = IO.startTime, uO.fade = OO, OO.onfinish = () => {
            uO.fade === OO && (uO.element.remove(), gO(this.arcs, uO))
          }
        }
      }
      drawArcAngle(OO) {
        const DO = OO.direction - this.cameraHeading;
        (null === OO.drawnAngle || Math.abs(DO - OO.drawnAngle) > .005) && (OO.drawnAngle = DO, OO.element.style.rotate = `${DO}rad`)
      }
      flashEdge(OO, DO) {
        var MO, TO, SO;
        if (!this.root) return;
        let HO = this.flashes.find((DO => null === DO.angle || null === OO ? DO.angle === OO : QO(DO.angle, OO) < .5));
        if (!HO) {
          const DO = document.createElement("div");
          DO.className = "DamageFeedbackFlash";
          const MO = DO.appendChild(document.createElement("div"));
          MO.className = "DamageFeedbackFlashGlow", this.root.insertBefore(DO, this.arcLayer), HO = {
            element: DO,
            glow: MO,
            angle: OO,
            level: 0,
            animation: null
          }, this.flashes.push(HO)
        }
        const IO = null === (MO = HO.animation) || void 0 === MO || null === (TO = MO.effect) || void 0 === TO ? void 0 : TO.getComputedTiming().progress,
          uO = null === IO || void 0 === IO ? 0 : HO.level * (1 - IO);
        HO.level = Math.min(1, Math.max(DO, uO + .6 * DO)), HO.angle = OO;
        const {
          x: kO,
          y: aO,
          rx: LO,
          ry: zO
        } = function(OO, DO) {
          const MO = window.innerWidth,
            TO = window.innerHeight;
          if (null === OO) return {
            x: MO / 2,
            y: TO / 2,
            rx: 0,
            ry: 0
          };
          const SO = Math.sin(OO),
            HO = -Math.cos(OO),
            IO = MO / 2 / Math.max(1e-6, Math.abs(SO)),
            uO = TO / 2 / Math.max(1e-6, Math.abs(HO)),
            kO = Math.min(IO, uO),
            aO = Math.round(MO / 2 + SO * kO),
            QO = Math.round(TO / 2 + HO * kO),
            LO = TO / 100 * (.85 + .25 * DO),
            gO = IO <= uO,
            zO = Math.round((gO ? 30 : 74) * LO),
            EO = Math.round((gO ? 58 : 26) * LO);
          return {
            x: aO,
            y: QO,
            rx: zO,
            ry: EO
          }
        }(OO, HO.level), {
          style: EO
        } = HO.glow;
        HO.glow.classList.toggle("Everywhere", null === OO), EO.setProperty("--glowX", `${kO}px`), EO.setProperty("--glowY", `${aO}px`), EO.setProperty("--glowRx", `${LO}px`), EO.setProperty("--glowRy", `${zO}px`), HO.element.style.transformOrigin = `${kO}px ${aO}px`, null === (SO = HO.animation) || void 0 === SO || SO.cancel();
        const PO = HO.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: HO.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * HO.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * HO.level
        });
        HO.animation = PO;
        const xO = HO;
        PO.onfinish = () => {
          xO.animation === PO && (xO.element.remove(), gO(this.flashes, xO))
        }
      }
      clearHits() {
        for (const TO of this.arcs) {
          var OO, DO;
          null === (OO = TO.fade) || void 0 === OO || OO.cancel(), TO.fade = null, null === (DO = TO.pop) || void 0 === DO || DO.cancel(), TO.element.remove()
        }
        this.arcs.length = 0;
        for (const TO of this.flashes) {
          var MO;
          null === (MO = TO.animation) || void 0 === MO || MO.cancel(), TO.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function QO(OO, DO) {
      return Math.abs(Math.atan2(Math.sin(OO - DO), Math.cos(OO - DO)))
    }

    function LO(OO) {
      return Math.max(0, Math.min(1, OO))
    }

    function gO(OO, DO) {
      const MO = OO.indexOf(DO); - 1 !== MO && OO.splice(MO, 1)
    }
  },
  9405: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    const TO = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function SO(OO) {
      return null === TO ? Array.from(OO) : Array.from(TO.segment(OO), (OO => {
        let {
          segment: DO
        } = OO;
        return DO
      }))
    }
  },
  66611: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => HO
    });
    const TO = new WeakMap;

    function SO(OO) {
      let DO = TO.get(OO);
      return DO || (DO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, TO.set(OO, DO)), DO
    }

    function HO(OO, DO) {
      const MO = SO(OO);
      MO.hidden !== DO && (MO.hidden = DO, OO.hidden = DO)
    }

    function IO(OO, DO, MO) {
      const TO = SO(OO);
      TO.x === DO && TO.y === MO || (TO.x = DO, TO.y = MO, OO.style.translate = `${DO}vw ${MO}vh`)
    }
  },
  9758: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = {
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
for (const OO in modules) Object.freeze(modules[OO]);