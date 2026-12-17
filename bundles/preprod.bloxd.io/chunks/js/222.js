export const id = 222;
export const ids = [222];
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
  66441: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      g: () => IO,
      i: () => uO,
      k: () => aO,
      m: () => LO,
      n: () => gO,
      p: () => QO
    });
    const TO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      SO = [0, 1, 2, 0, 2, 3],
      HO = [4, 5];

    function IO(OO, DO, MO, TO, SO) {
      for (let IO = 0; IO < 6; IO++) HO.includes(IO) === SO && zO(OO, DO, MO, TO, IO)
    }

    function uO(OO, DO, MO, TO) {
      for (let SO = 0; SO < 6; SO++) zO(OO, DO, MO, TO, SO)
    }

    function kO(OO, DO, MO, TO, SO) {
      for (let HO = 0; HO < 3; HO++) {
        const [IO, kO] = [(HO + 1) % 3, (HO + 2) % 3];
        for (const aO of [-1, 1])
          for (const QO of [-1, 1]) {
            const LO = [MO[0], MO[1], MO[2]];
            LO[IO] += aO * TO[IO] / 2, LO[kO] += QO * TO[kO] / 2;
            const gO = [SO, SO, SO];
            gO[HO] = TO[HO] + SO, uO(OO, DO, LO, gO)
          }
      }
    }

    function aO(OO, DO, MO, HO, IO) {
      for (let uO = 0; uO < 6; uO++)
        for (const kO of [0, 1]) {
          const [aO, QO, LO] = [kO + 2, kO + 1, (kO + 3) % 4], gO = OO.length / 3;
          for (const [DO, SO] of [
              [kO, QO],
              [aO, QO],
              [aO, LO],
              [kO, LO]
            ])
            for (let kO = 0; kO < 3; kO++) {
              const aO = TO[3 * (4 * uO + DO) + kO],
                QO = TO[3 * (4 * uO + SO) + kO];
              OO.push((aO + (QO - aO) * IO) * HO / 2 + MO[kO])
            }
          for (const OO of SO) DO.push(gO + OO)
        }
    }

    function QO(OO, DO, MO) {
      const TO = [DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2]],
        SO = [(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2],
        HO = [];
      for (let IO = 0; IO < 3; IO++) {
        const uO = (IO + 1) % 3,
          kO = (IO + 2) % 3;
        for (const aO of [OO[uO], DO[uO]])
          for (const QO of [OO[kO], DO[kO]]) {
            const OO = [0, 0, 0],
              DO = [MO, MO, MO];
            OO[IO] = SO[IO], DO[IO] = TO[IO] + MO, OO[uO] = aO, OO[kO] = QO, HO.push([OO, DO])
          }
      }
      return HO
    }

    function LO(OO, DO, MO) {
      const TO = DO[0][0],
        SO = [],
        HO = [];
      for (const [IO, kO] of DO) uO(SO, HO, [IO[0] - TO[0], IO[1] - TO[1], IO[2] - TO[2]], kO);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function gO(OO, DO, MO, TO) {
      const SO = [],
        HO = [];
      for (const [IO, kO, aO, QO, LO, gO] of DO) uO(SO, HO, [QO + .5, LO + .5, gO + .5], [IO, kO, aO]);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function zO(OO, DO, MO, HO, IO) {
      let [uO, kO, aO] = MO, [QO, LO, gO] = HO;
      const zO = OO.length / 3;
      for (let SO = 4 * IO; SO < 4 * IO + 4; SO++) OO.push(TO[3 * SO] * QO / 2 + uO, TO[3 * SO + 1] * LO / 2 + kO, TO[3 * SO + 2] * gO / 2 + aO);
      for (const TO of SO) DO.push(zO + TO)
    }
  },
  66613: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO
    });
    var TO = MO(66611);
    const SO = 5,
      HO = [0, 0, 0],
      IO = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function uO(OO, DO, MO, uO, kO, aO) {
      let [QO, LO, gO] = uO;
      const zO = (QO + .5 - MO[0]) ** 2 + (LO - MO[1]) ** 2 + (gO + .5 - MO[2]) ** 2;
      let EO = null;
      zO <= aO ** 2 && (HO[0] = QO + .5, HO[1] = LO + kO, HO[2] = gO + .5, EO = DO.projectWorldPosToViewport(HO));
      const PO = null !== EO && EO.x > -SO && EO.x < 100 + SO && EO.y > -SO && EO.y < 100 + SO;
      return (0, TO.g)(OO, !PO), PO ? (IO.x = EO.x, IO.y = EO.y, IO.distSq = zO, IO) : null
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);