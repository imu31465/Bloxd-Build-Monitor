export const id = 140;
export const ids = [87, 140];
export const modules = {
  41641: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => UO,
      i: () => FO,
      l: () => cO,
      n: () => DO,
      q: () => KO
    });
    var kO = EO(58),
      LO = EO(74),
      zO = EO(3875),
      nO = EO(41233),
      dO = EO(11716),
      BO = EO(2436),
      HO = EO(4652),
      QO = EO(1527),
      hO = EO(21),
      VO = EO(399),
      tO = EO(1245),
      gO = EO(1759),
      wO = EO(11718),
      bO = (EO(41219), EO(1265));
    const DO = Object.entries(zO.c),
      UO = 3e4;

    function RO(OO) {
      if ("all" === OO || BO.gameBridge.latest("connectedGame").replay) return DO.map((OO => {
        let [yO] = OO;
        return yO
      }));
      const yO = BO.gameBridge.latest("players"),
        EO = new Set;
      for (const zO of yO.ids) {
        var kO, LO;
        EO.add(null === (kO = yO.byId[zO]) || void 0 === kO || null === (LO = kO.cosmetics) || void 0 === LO ? void 0 : LO.profileEffect)
      }
      return DO.flatMap((OO => {
        let [yO] = OO;
        return EO.has(yO) ? [yO] : []
      }))
    }

    function KO(OO) {
      var yO;
      const EO = RO(OO).filter((OO => !(0, HO.m)((0, HO.d)(OO)))),
        kO = null !== (yO = EO.find((OO => OO === function(OO) {
          var yO, EO, kO;
          return null === OO.localId ? void 0 : null !== (yO = null === (EO = OO.byId[OO.localId]) || void 0 === EO || null === (kO = EO.cosmetics) || void 0 === kO ? void 0 : kO.profileEffect) && void 0 !== yO ? yO : void 0
        }(BO.gameBridge.latest("players"))))) && void 0 !== yO ? yO : EO[0];
      return void 0 === kO ? void 0 : DO.findIndex((OO => {
        let [yO] = OO;
        return yO === kO
      }))
    }

    function cO() {
      const [OO, yO] = (0, kO.useState)(null), EO = (0, kO.useRef)((() => {})), LO = (0, dO.n)("chat effect", (OO => {
        const kO = "all" === (0, QO.m)("chatWarm") ? "all" : "present",
          LO = (0, dO.j)(Object.values(nO.b), UO, {
            lowPriority: !0
          });
        let zO = "drew",
          BO = null,
          gO = !1,
          bO = !1,
          cO = !1,
          FO = !1,
          fO = !1;
        const GO = () => {
            var OO;
            if (FO) return;
            FO = !0;
            const yO = fO ? zO : 0 === RO(kO).length ? "found no effect worn" : "drew in the join's waits";
            (0, wO.B)("chat effect", yO, performance.now() - (null !== (OO = BO) && void 0 !== OO ? OO : performance.now()))
          },
          ZO = () => {
            cO = !1, GO()
          },
          vO = () => {
            const OO = KO(kO);
            if (void 0 !== OO) return {
              index: OO,
              why: "worn"
            };
            const yO = function() {
              const OO = (0, tO.u)(hO.e.get("menuStack"));
              return OO === VO.m.CUSTOMISATION || OO === VO.m.COSMETIC_SHOP || OO === VO.m.SEASON_PASS
            }() ? function() {
              const OO = DO.findIndex((OO => {
                let [yO] = OO;
                return !(0, HO.m)((0, HO.d)(yO)) && !(0, HO.m)((0, HO.g)(yO))
              }));
              return -1 === OO ? void 0 : OO
            }() : void 0;
            return void 0 === yO ? void 0 : {
              index: yO,
              why: "menu"
            }
          },
          JO = () => {
            void 0 !== vO() ? (cO = !0, OO.whenIdle((EO => {
              const kO = vO();
              if (void 0 === kO) return EO(), void ZO();
              const {
                index: LO,
                why: zO
              } = kO;
              "menu" === zO && GO();
              const nO = DO[LO][0],
                dO = performance.now();
              yO(LO);
              const BO = (0, HO.n)((0, HO.d)(nO));
              OO.afterFrames((() => {
                yO(null), BO(), EO(), fO = !0, FO && (0, wO.e)(nO, performance.now() - dO, zO), JO()
              }))
            }))) : ZO()
          };
        EO.current = () => {
          !bO || cO || OO.over() || OO.paused() || JO()
        }, OO.whenShown((() => {
          cO = !1, bO = !1, yO(null), BO ??= performance.now(), LO.then((yO => {
            OO.over() || OO.paused() || bO || (gO || (gO = !0, zO = "decoded" === yO ? "drew" : "drew, its pictures timed out", (0, wO.f)(kO, RO("present"))), bO = !0, EO.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, kO.useEffect)((() => BO.gameBridge.subscribe("players", (() => {
        EO.current()
      }))), []), (0, gO.g)("appManagerUpdated|menuStack", (() => {
        EO.current()
      })), LO && null !== OO ? (0, bO.jsx)(FO, {
        index: OO
      }) : null
    }

    function FO(OO) {
      let {
        index: yO
      } = OO;
      const EO = DO[yO];
      if (void 0 === EO) return null;
      const [, kO] = EO;
      return (0, LO.createPortal)((0, bO.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, bO.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, bO.jsx)(kO, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, bO.jsx)("div", {
            className: "TextFromServer",
            children: (0, bO.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41363: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      d: () => UO,
      g: () => tO,
      j: () => KO,
      n: () => VO,
      o: () => RO,
      r: () => DO
    });
    var kO = EO(38069),
      LO = EO(4114),
      zO = EO(4119),
      nO = EO(11585),
      dO = EO(1759),
      BO = EO(40989),
      HO = EO(58),
      QO = EO(74),
      hO = EO(1265);

    function VO() {
      var OO;
      return (0, dO.k)(LO.f, (0, LO.z)()), (0, hO.jsx)(hO.Fragment, {
        children: null === (OO = (0, LO.z)()) || void 0 === OO ? void 0 : OO.content
      })
    }

    function tO(OO) {
      var yO;
      let {
        show: EO
      } = OO;
      (0, dO.k)(LO.f, (0, LO.z)());
      const BO = null === (yO = (0, LO.z)()) || void 0 === yO ? void 0 : yO.menu;
      return (0, HO.useEffect)((() => {
        var OO;
        EO || (null === BO || void 0 === BO || null === (OO = BO.onClose) || void 0 === OO || OO.call(BO), (0, zO.m)())
      }), [EO, BO]), (0, HO.useEffect)((() => EO ? (0, nO.f)(zO.s, zO.c) : void 0), [EO]), (0, hO.jsx)(kO.c, {
        showing: EO,
        globallyUniqueKey: "clientGameMenu",
        children: null === BO || void 0 === BO ? void 0 : BO.content
      })
    }
    const gO = new Map;

    function wO(OO) {
      let yO = gO.get(OO);
      return yO || (yO = new BO.c, gO.set(OO, yO)), yO
    }

    function bO(OO) {
      let {
        placement: yO = "bottom"
      } = OO;
      const EO = (0, HO.useRef)(null);
      return (0, HO.useLayoutEffect)((() => wO(yO).claim(EO.current)), [yO]), (0, hO.jsx)("div", {
        ref: EO,
        id: `clientGameHud-${yO}`,
        style: {
          display: "contents"
        }
      })
    }

    function DO(OO) {
      return (0, BO.f)(wO(OO))
    }

    function UO(OO) {
      let {
        children: yO,
        placement: EO = "bottom"
      } = OO;
      const kO = DO(EO);
      return kO ? (0, QO.createPortal)(yO, kO) : null
    }
    const RO = new BO.c;

    function KO() {
      const OO = (0, BO.f)(RO);
      return (0, hO.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === OO ? void 0 : {
          "--top-hud-floor": `${OO}px`
        },
        children: (0, hO.jsx)(bO, {
          placement: "topCentre"
        })
      })
    }
  },
  41162: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => pO,
      d: () => ZO,
      e: () => vO,
      h: () => fO,
      i: () => GO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(4692),
      dO = EO(399),
      BO = EO(4082),
      HO = EO(5984),
      QO = EO(24),
      hO = EO(2463),
      VO = EO(32),
      tO = EO(2498),
      gO = EO(21),
      wO = EO(2400),
      bO = EO(1693),
      DO = EO(11737),
      UO = EO(2423),
      RO = EO(1358),
      KO = EO(41166),
      cO = EO(1265);
    const FO = 7e3;

    function fO() {
      const {
        loadingOverlayVisible: OO,
        menuStack: yO
      } = (0, gO.r)(["loadingOverlayVisible", "menuStack"]), EO = (0, HO.c)();
      return OO || yO.length > 0 || EO
    }

    function GO(OO, yO, EO) {
      const LO = (0, kO.useRef)(EO);
      LO.current = EO;
      const zO = (0, kO.useRef)({
        card: OO,
        ms: 0
      });
      (0, kO.useEffect)((() => {
        if (yO || null === OO) return;
        zO.current.card !== OO && (zO.current = {
          card: OO,
          ms: 0
        });
        const EO = zO.current,
          kO = performance.now(),
          nO = setTimeout((() => {
            LO.current()
          }), FO - EO.ms);
        return () => {
          clearTimeout(nO), EO.ms += performance.now() - kO
        }
      }), [yO, OO])
    }
    const ZO = (0, kO.memo)((function() {
      const {
        isTouchScreen: OO
      } = (0, gO.r)(["isTouchScreen"]), yO = (0, bO.x)();
      (0, nO.c)();
      const EO = (0, BO.k)("showBasicMovementControls"),
        [LO, HO] = (0, kO.useState)("movement"),
        hO = "movement" === LO,
        tO = yO && !1 !== EO;
      (0, kO.useEffect)((() => {
        "padActions" !== LO || tO || HO("done")
      }), [LO, tO]);
      const wO = fO();
      GO("done" === LO ? null : LO, wO, (() => {
        HO("movement" === LO && (0, bO.k)() ? "padActions" : "done")
      }));
      const DO = VO.i.getItem(dO.ub) > 2,
        UO = (!OO || yO) && hO && !1 !== EO,
        RO = "padActions" === LO && tO,
        FO = (0, kO.useRef)(null);
      (0, KO.e)(!DO && !wO && UO, FO), (0, KO.e)(!DO && !wO && RO);
      const ZO = !DO && UO;
      return (0, kO.useEffect)((() => {
        ZO && !wO && QO.l.Bh("controlsTutorialShown", "movement")
      }), [ZO, wO]), DO ? (0, cO.jsx)(mO, {
        showingMovementControls: !1
      }) : (0, cO.jsxs)(cO.Fragment, {
        children: [UO ? (0, cO.jsxs)("div", {
          ref: FO,
          className: zO()("ControlsTutorialDiv", {
            Covered: wO
          }),
          children: [(0, cO.jsx)(vO, {}), (0, cO.jsx)(pO, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, cO.jsx)(pO, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, RO && (0, cO.jsx)(JO, {
          covered: wO
        }), (0, cO.jsx)(mO, {
          showingMovementControls: "done" !== LO
        })]
      })
    }));

    function vO() {
      const OO = (0, bO.x)();
      return (0, cO.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, cO.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), OO && (0, cO.jsx)(wO.c, {
          noaAction: "forward"
        }), !OO && (0, cO.jsxs)(cO.Fragment, {
          children: [(0, cO.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, cO.jsx)(wO.c, {
              noaAction: "forward"
            })
          }), (0, cO.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, cO.jsx)(wO.c, {
              noaAction: "left"
            }), (0, cO.jsx)(wO.c, {
              noaAction: "backward"
            }), (0, cO.jsx)(wO.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function JO(OO) {
      let {
        covered: yO
      } = OO;
      const {
        t: EO
      } = (0, RO.B)(), kO = (0, BO.k)("useInventory");
      return (0, cO.jsxs)("div", {
        className: zO()("ControlsTutorialDiv", {
          Covered: yO
        }),
        children: [(0, cO.jsx)(pO, {
          header: EO("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, cO.jsx)(pO, {
          header: EO("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kO && (0, cO.jsx)(pO, {
          header: EO("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, cO.jsx)(pO, {
          header: EO("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function pO(OO) {
      let {
        header: yO,
        noaAction: EO
      } = OO;
      return (0, cO.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, cO.jsx)("div", {
          className: "KeyHeader",
          children: yO
        }), (0, cO.jsx)(wO.c, {
          noaAction: EO
        })]
      })
    }

    function mO(OO) {
      let {
        showingMovementControls: yO
      } = OO;
      const {
        isTouchScreen: EO
      } = (0, gO.r)(["isTouchScreen"]), LO = (0, bO.x)(), zO = (0, UO.e)("OpenShop"), [nO, dO] = (0, kO.useState)(!1), HO = `SeenShopControls|${(0,tO.h)("connectedGame",(OO=>OO.gameNameWithVariation))}`, wO = () => (!(0, bO.k)() || null !== (0, DO.d)("OpenShop")) && !VO.i.getItem(HO) && hO.e.get("shopInfo") && !yO, RO = () => (dO(!0), VO.i.setItem(HO, !0), (0, bO.k)() || QO.l.Bh("showShopTouchTutorial"), setTimeout((() => {
        dO(!1)
      }), 7e3));
      (0, kO.useEffect)((() => {
        let OO;
        const yO = QO.l.subscribe("showShopTutorial", (() => {
          wO() && (OO = RO())
        }));
        return () => {
          clearTimeout(OO), QO.l.unsubscribe(yO)
        }
      }), [yO]);
      const KO = (0, kO.useRef)();
      return (0, BO.h)("currencyAmounts", (OO => {
        if (wO()) {
          let EO = !1;
          const kO = hO.e.get("shopInfo");
          for (const LO in kO) {
            for (const zO in kO[LO].items) {
              var yO;
              const nO = kO[LO].items[zO];
              if (void 0 !== nO.currency && OO[nO.currency] && nO.cost <= OO[nO.currency].amount && (null === (yO = nO.hidden) || void 0 === yO || !yO)) {
                EO = !0;
                break
              }
            }
            if (EO) break
          }
          EO && (KO.current = RO())
        }
      })), (0, kO.useEffect)((() => () => {
        clearTimeout(KO.current)
      }), [yO]), !nO || LO && !zO ? null : (0, cO.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: EO && !LO ? null : (0, cO.jsx)(pO, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41233: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => ZO,
      f: () => vO
    });
    var kO = EO(58);
    const LO = EO.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      zO = EO.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      nO = EO.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      dO = EO.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      BO = EO.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      HO = EO.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      QO = EO.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      hO = EO.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      VO = EO.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      tO = EO.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      gO = EO.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      wO = EO.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      bO = EO.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      DO = EO.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      UO = EO.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      RO = EO.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      KO = EO.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      cO = EO.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      FO = EO.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var fO = EO(3026),
      GO = EO(6086);
    const ZO = {
      "aurora-cyan": LO,
      "aurora-green": zO,
      "aurora-ridge": nO,
      "aurora-violet": dO,
      "bee-comb": BO,
      "candy-cane": HO,
      "halloween-bat-body": QO,
      "halloween-bat-wing": hO,
      "halloween-bat-wing-right": VO,
      "halloween-hills-far": tO,
      "halloween-hills-near": gO,
      "halloween-manor": wO,
      "halloween-manor-windows": bO,
      "halloween-tree": DO,
      "jingle-bell": UO,
      "jingle-bow": RO,
      "jingle-garland": KO,
      "jingle-mistletoe": cO,
      "snowflakes-crystal": FO
    };

    function vO() {
      (0, kO.useEffect)((() => {
        (0, GO.f)((() => {
          for (const OO of Object.values(ZO))(0, fO.k)(OO)
        }))
      }), [])
    }
  },
  41160: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => rb
    });
    EO(41158);
    var kO = EO(2295),
      LO = EO(58),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(3213),
      BO = EO(1759),
      HO = EO(2391),
      QO = EO(1265);

    function hO() {
      const OO = 2e3,
        [yO, EO] = (0, LO.useState)(null),
        [kO, zO] = (0, LO.useState)(null),
        hO = (0, LO.useRef)(null);
      (0, BO.g)("showBottomMessage", (yO => {
        let {
          message: EO,
          timeoutLength: kO = OO,
          type: LO
        } = yO;
        zO({
          message: EO,
          type: LO
        }), clearTimeout(hO.current), hO.current = setTimeout((() => {
          zO(null)
        }), kO)
      })), (0, BO.g)("hideBottomMessage", (OO => {
        zO((yO => (null === yO || void 0 === yO ? void 0 : yO.message) === OO ? null : yO))
      })), (0, BO.g)("showPermanentBottomMessage", (OO => {
        EO(OO)
      })), (0, LO.useEffect)((() => ((0, dO.b)((() => {
        EO(null)
      })), () => {
        clearTimeout(hO.current)
      })), []);
      const VO = kO || yO;
      return VO ? (0, QO.jsx)("div", {
        className: nO()("BottomScreenMessage", VO.type),
        children: (0, QO.jsx)(HO.b, {
          text: VO.message
        })
      }) : null
    }
    var VO = EO(38175),
      tO = EO(24),
      gO = EO(2436),
      wO = EO(1829),
      bO = EO(4085);

    function DO() {
      let OO;
      const yO = () => {
          clearTimeout(OO), OO = setTimeout((() => {
            gO.gameBridge.latest("connectedGame").replay || (tO.l.Bh("kickedForAfk"), gO.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, wO.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        EO = () => {
          clearTimeout(OO)
        };
      return window.addEventListener("focus", EO), window.addEventListener("blur", yO), () => {
        window.removeEventListener("blur", yO), window.removeEventListener("focus", EO), clearTimeout(OO)
      }
    }
    var UO = EO(1284),
      RO = EO(41162),
      KO = EO(21),
      cO = EO(4082),
      FO = EO(32),
      fO = EO(1358);
    const GO = "SeenSurvivalTouchArm";

    function ZO() {
      return (0, QO.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, QO.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const vO = (0, LO.memo)((function() {
      const {
        t: OO
      } = (0, fO.B)(), yO = (0, RO.h)(), [EO, kO] = (0, LO.useState)((() => !FO.i.getItem(GO))), zO = (0, LO.useRef)(0);
      if ((0, LO.useEffect)((() => {
          if (!EO || yO) return;
          FO.i.setItem(GO, !0);
          const OO = performance.now(),
            LO = setTimeout((() => {
              kO(!1)
            }), 9e3 - zO.current);
          return () => {
            clearTimeout(LO), zO.current += performance.now() - OO
          }
        }), [EO, yO]), !EO) return null;
      const dO = [
        ["Stick", OO("controls:touchCardMove")],
        ["Swipe", OO("controls:touchCardLook")],
        ["Hold", OO("controls:touchCardBreak")],
        ["Jump", OO("controls:touchCardJump")]
      ];
      return (0, QO.jsx)("div", {
        className: nO()("TouchControlsCard", {
          Covered: yO
        }),
        children: dO.map((OO => {
          let [yO, EO] = OO;
          return (0, QO.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, QO.jsxs)("div", {
              className: nO()("TouchCardPicture", yO),
              children: [(0, QO.jsx)("div", {
                className: "TouchCardMark"
              }), (0, QO.jsx)(ZO, {})]
            }), (0, QO.jsx)("div", {
              children: EO
            })]
          }, yO)
        }))
      })
    }));
    var JO = EO(4692),
      pO = EO(2158),
      mO = EO(3852);

    function jO() {
      var OO;
      const yO = null === (OO = document.querySelector(".JoystickZone")) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
      return yO && yO.width > 0 ? yO : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const sO = (0, LO.memo)((function() {
        const {
          t: OO
        } = (0, fO.B)(), yO = (0, RO.h)();
        (0, JO.c)();
        const [EO, kO] = (0, LO.useState)((() => FO.i.getItem(GO) ? null : "move")), zO = (0, LO.useRef)({
          step: EO,
          covered: yO
        });
        zO.current = {
          step: EO,
          covered: yO
        };
        const dO = null !== EO;
        (0, LO.useEffect)((() => {
          if (dO) return (0, mO.f)()
        }), [dO]), (0, LO.useEffect)((() => {
          if (!dO) return;
          const OO = new Map,
            yO = new Map,
            EO = EO => {
              if (zO.current.covered) return;
              const LO = jO();
              for (const HO of Array.from(EO.changedTouches)) {
                const EO = (nO = LO, dO = HO.clientX, BO = HO.clientY, dO >= nO.left && dO <= nO.right && BO >= nO.top && BO <= nO.bottom);
                yO.set(HO.identifier, {
                  x: HO.clientX,
                  onStick: EO
                }), "break" !== zO.current.step || EO || OO.set(HO.identifier, setTimeout((() => {
                  kO("done")
                }), 700))
              }
              var nO, dO, BO
            },
            LO = OO => {
              for (const EO of Array.from(OO.changedTouches)) {
                const OO = yO.get(EO.identifier);
                void 0 === OO || zO.current.covered || ("move" === zO.current.step && OO.onStick ? kO("look") : "look" === zO.current.step && !OO.onStick && Math.abs(EO.clientX - OO.x) > 30 && kO("break"))
              }
            },
            nO = EO => {
              for (const kO of Array.from(EO.changedTouches)) clearTimeout(OO.get(kO.identifier)), OO.delete(kO.identifier), yO.delete(kO.identifier)
            };
          return document.addEventListener("touchstart", EO, {
            passive: !0
          }), document.addEventListener("touchmove", LO, {
            passive: !0
          }), document.addEventListener("touchend", nO, {
            passive: !0
          }), document.addEventListener("touchcancel", nO, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", EO), document.removeEventListener("touchmove", LO), document.removeEventListener("touchend", nO), document.removeEventListener("touchcancel", nO);
            for (const yO of OO.values()) clearTimeout(yO)
          }
        }), [dO]), (0, LO.useEffect)((() => {
          dO && !yO && FO.i.setItem(GO, !0)
        }), [dO, yO]);
        const [, BO] = (0, LO.useState)(0);
        if ((0, LO.useEffect)((() => {
            if ("move" !== EO) return;
            const OO = setInterval((() => {
              BO((OO => OO + 1))
            }), 500);
            return () => {
              clearInterval(OO)
            }
          }), [EO]), (0, LO.useEffect)((() => {
            if ("done" !== EO) return;
            const OO = setTimeout((() => {
              kO(null)
            }), 2500);
            return () => {
              clearTimeout(OO)
            }
          }), [EO]), null === EO) return null;
        const HO = {
            move: OO("controls:touchCoachMove"),
            look: OO("controls:touchCoachLook"),
            break: OO("controls:touchCoachBreak"),
            done: OO("controls:touchCoachDone")
          } [EO],
          hO = "move" === EO ? function() {
            var OO;
            const yO = null === (OO = document.querySelector(".JoystickBase")) || void 0 === OO ? void 0 : OO.getBoundingClientRect(),
              EO = yO && yO.width > 0 ? yO : jO();
            return {
              left: EO.right + 4 * (0, pO.getRemInPx)(),
              top: EO.top + EO.height / 2
            }
          }() : null;
        return (0, QO.jsxs)("div", {
          className: nO()("TouchControlsCoach", `Step-${EO}`, {
            Covered: yO
          }),
          children: ["done" !== EO && (0, QO.jsxs)("div", {
            className: "TouchCoachTarget",
            style: hO ? {
              left: hO.left,
              top: hO.top
            } : void 0,
            children: ["move" !== EO && (0, QO.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, QO.jsx)(ZO, {})]
          }), (0, QO.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== EO && (0, QO.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(EO) + 1, "/3"
              ]
            }), HO]
          })]
        })
      })),
      oO = (0, LO.memo)((function() {
        const OO = (0, cO.k)("survivalOnboarding"),
          {
            isTouchScreen: yO
          } = (0, KO.r)(["isTouchScreen"]);
        return OO ? (0, QO.jsxs)(QO.Fragment, {
          children: [yO && "coach" === OO.touch && (0, QO.jsx)(sO, {}), yO && "card" === OO.touch && (0, QO.jsx)(vO, {})]
        }) : null
      }));
    var iO = EO(2574);

    function lO(OO) {
      let {
        goals: yO
      } = OO;
      const {
        t: EO
      } = (0, fO.B)(), {
        steps: kO,
        current: LO
      } = yO, zO = kO.filter((OO => OO.done)).length, dO = kO[LO];
      return (0, QO.jsxs)("div", {
        className: nO()("StarterGoalsCard", {
          AllDone: void 0 === dO
        }),
        children: [(0, QO.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, QO.jsx)("span", {
            children: EO("classicGame:starterGoalsTitle")
          }), (0, QO.jsxs)("span", {
            children: [zO, "/", kO.length]
          })]
        }), dO && (0, QO.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, QO.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, QO.jsx)(iO.c, {
              itemName: dO.icon,
              amount: 0
            })
          }), (0, QO.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, QO.jsx)("div", {
              children: EO(dO.textKey)
            }), (0, QO.jsx)("div", {
              className: "StarterGoalsHint",
              children: EO(dO.hintKey)
            })]
          })]
        }, dO.textKey)]
      })
    }
    var TO = EO(1643),
      uO = EO(1674);
    const qO = (0, LO.memo)((function() {
      return (0, JO.c)(), (0, QO.jsx)(xO, {})
    }));
    class xO extends LO.Component {
      constructor(OO) {
        super(OO), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = tO.l.subscribe("TopRightHelper", (OO => {
          this.showQueue.push(OO), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        tO.l.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(OO, yO) {
        this.justShowed && (this.justShowed = !1, this.setState({
          currState: "slideIn"
        }), this.slideOutTimeout = setTimeout((() => {
          this.setState({
            currState: "slideOut"
          })
        }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
          this.showQueue.shift(), this.currMessage = null, this.setState({
            showQueue: this.showQueue,
            currState: null
          })
        }), 1e3 * (this.currMessage.duration || 8)))
      }
      render() {
        let OO, yO, EO, kO, LO, zO = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, OO = "slideIn") : "slideOut" === this.state.currState ? OO = "slideOut" : null === this.currMessage && (zO = !1), this.currMessage) {
          const zO = this.currMessage.color || "rgb(102, 102, 102)";
          yO = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === OO ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, EO = {
            backgroundColor: zO
          }, kO = {
            animation: "2s " + ("slideOut" === OO ? "CloseNotification" : "ExpandNotification")
          }, LO = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === OO ? "textDisappear" : "textAppear")
          }
        }
        return zO ? (0, QO.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...yO
          },
          children: [(0, QO.jsx)("div", {
            className: "LeftSide",
            style: EO,
            children: (0, QO.jsx)(uO.c, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, QO.jsx)("div", {
            className: "RightSide",
            style: kO,
            children: (0, QO.jsx)("div", {
              className: "HelperText",
              style: LO,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var NO = EO(3806),
      IO = EO(9128),
      YO = EO(2639),
      XO = EO(11753),
      aO = EO(5984),
      CO = EO(404),
      PO = EO(399),
      rO = EO(2579),
      WO = EO(2498);
    const AO = -2;
    var eO = EO(38087),
      SO = EO(1693);
    const MO = (OO, yO) => (null === OO || void 0 === OO ? void 0 : OO.idx) === yO ? OO.amount : null,
      Oy = (OO, yO) => {
        let EO = OO,
          kO = !1;
        for (const LO of yO) null !== LO && (kO = !0, EO > 0 && (EO -= LO));
        return {
          displayedAmt: EO,
          shown: !kO || EO > 0
        }
      };
    const yy = OO => {
      let {
        idx: yO
      } = OO;
      return (0, SO.x)() ? null : (0, QO.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: yO < 9 ? yO + 1 : 0
      })
    };

    function Ey(OO) {
      let {
        idx: yO,
        draggedInfo: EO,
        specialItemInfo: kO,
        craftFlyHoldbackInfo: LO,
        ...zO
      } = OO;
      const nO = yO === AO ? kO : null;
      return (0, QO.jsx)(ky, {
        idx: yO,
        draggedHeld: MO(EO, yO),
        specialHeld: MO(kO, yO),
        craftHeld: MO(LO, yO),
        specialName: null === nO || void 0 === nO ? void 0 : nO.name,
        specialAmount: null === nO || void 0 === nO ? void 0 : nO.amount,
        specialAttributes: null === nO || void 0 === nO ? void 0 : nO.attributes,
        ...zO
      })
    }
    const ky = (0, LO.memo)((function(OO) {
      var yO, EO, kO;
      let {
        idx: LO,
        setHovered: zO,
        pointerDown: dO,
        pointerUp: BO,
        draggedHeld: HO,
        specialHeld: hO,
        craftHeld: VO,
        specialName: tO,
        specialAmount: wO,
        specialAttributes: bO,
        defaultIconB64: DO = null,
        variation: UO,
        isSelected: RO = !1,
        hotbarHighlighted: KO = !1,
        hoverDisabled: cO = !1,
        showNumber: FO = !1,
        showNewDot: fO = !1
      } = OO;
      const GO = (0, WO.h)("inventory", (OO => LO === AO ? null : (0, eO.p)(OO, LO)));
      let ZO, vO, JO, pO;
      if (LO === AO) void 0 !== tO && (ZO = tO, JO = wO, pO = bO);
      else if (GO) {
        var mO;
        ZO = GO.name, vO = GO.icon, JO = null !== (mO = GO.amount) && void 0 !== mO ? mO : 0, pO = GO.attributes
      }
      const jO = null === (yO = pO) || void 0 === yO || null === (EO = yO.customAttributes) || void 0 === EO ? void 0 : EO.enchantmentTier,
        sO = (0, rO.i)(pO),
        {
          displayedAmt: oO,
          shown: lO
        } = Oy(JO, [HO, hO, VO]),
        TO = ZO && lO,
        uO = void 0 !== UO && function(OO, yO) {
          const {
            enchantable: EO,
            salvageable: kO
          } = gO.gameBridge.latest("stationItems");
          return "Enchanting Table" === OO ? !0 === EO[yO] : "Salvaging Table" === OO && !0 === kO[yO]
        }(UO, ZO);
      return (0, QO.jsxs)("div", {
        className: nO()("InvenItem", {
          Highlighted: TO && uO,
          Selected: RO,
          HotbarHighlighted: KO,
          HoverDisabled: cO
        }),
        onPointerEnter: () => {
          null === zO || void 0 === zO || zO(!0)
        },
        onPointerLeave: () => {
          null === zO || void 0 === zO || zO(!1)
        },
        onPointerDown: dO,
        onPointerUp: BO,
        "data-inven-idx": LO,
        children: [TO && (0, QO.jsx)(iO.c, {
          itemName: null !== (kO = vO) && void 0 !== kO ? kO : ZO,
          amount: oO,
          enchantmentTier: jO,
          bar: sO
        }), TO && fO && (0, QO.jsx)("div", {
          className: "InvenItemNewDot"
        }), FO && (0, QO.jsx)(yy, {
          idx: LO
        }), DO && !TO && (0, QO.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${DO})`
          }
        })]
      })
    }));
    var Ly = EO(11552),
      zy = EO(41170);

    function ny(OO) {
      var yO, EO, kO, zO;
      let {
        slotIdx: dO
      } = OO;
      const hO = (0, WO.h)("hotbar", (OO => {
          var yO;
          return null !== (yO = OO.items[dO]) && void 0 !== yO ? yO : null
        })),
        VO = (0, WO.h)("hotbar", (OO => OO.ammo)),
        [tO, gO] = (0, LO.useState)(!1),
        wO = (0, LO.useRef)(null),
        [bO, DO] = (0, LO.useState)(null),
        [UO, RO] = (0, LO.useState)(null),
        KO = (0, cO.g)("maxAuraLevel"),
        FO = (0, aO.c)(),
        fO = (0, NO.d)(),
        GO = (0, LO.useCallback)((() => {
          if (clearTimeout(wO.current), hO) {
            var OO, yO, EO, kO;
            const dO = hO.displayName,
              BO = [],
              HO = Array.isArray(dO) ? dO : [dO],
              QO = {
                fontStyle: null !== (OO = hO.attributes.customAttributes) && void 0 !== OO && OO.author ? "italic" : "normal"
              };
            for (const OO of HO) OO.str ? BO.push(OO) : BO.push({
              str: OO,
              style: QO
            });
            if (null !== (yO = hO.attributes.customAttributes) && void 0 !== yO && yO.enchantments) {
              BO.push(" ");
              const OO = Object.entries(hO.attributes.customAttributes.enchantments).sort(((OO, yO) => yO[1] - OO[1])),
                yO = hO.attributes.customAttributes.enchantmentData;
              for (const [EO, kO] of OO) {
                var LO, zO;
                const OO = null !== (LO = null === yO || void 0 === yO || null === (zO = yO[EO]) || void 0 === zO ? void 0 : zO.icon) && void 0 !== LO ? LO : `${EO} Enchantment`;
                var nO;
                if (kO < 4)
                  for (let yO = 0; yO < kO; yO++) BO.push({
                    icon: OO,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else BO.push({
                  icon: OO,
                  style: {
                    fontSize: "1.5em"
                  }
                }), BO.push(null !== (nO = (0, CO.F)(kO)) && void 0 !== nO ? nO : kO.toString())
              }
            }
            DO(BO), RO(null !== (EO = null === (kO = hO.attributes.customAttributes) || void 0 === kO ? void 0 : kO.enchantmentTier) && void 0 !== EO ? EO : null)
          } else DO(null), RO(null);
          gO(!0), fO();
          const dO = null === hO || void 0 === hO ? void 0 : hO.attributes.customAttributes;
          void 0 === (null === dO || void 0 === dO ? void 0 : dO.shotsLeft) && (wO.current = setTimeout((() => {
            gO(!1)
          }), 2e3))
        }), [null === hO || void 0 === hO ? void 0 : hO.name, dO, null === hO || void 0 === hO ? void 0 : hO.instance, null === hO || void 0 === hO ? void 0 : hO.displayName]);
      (0, LO.useEffect)((() => (GO(), () => {
        clearTimeout(wO.current), gO(!1)
      })), [null === hO || void 0 === hO ? void 0 : hO.name, dO, null === hO || void 0 === hO ? void 0 : hO.instance, GO]);
      const ZO = null === hO || void 0 === hO || null === (yO = hO.attributes.customAttributes) || void 0 === yO ? void 0 : yO.shotsLeft,
        vO = void 0 === ZO ? null : (0, QO.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${ZO}|${hO.requiresAmmo?`${VO}x${hO.clipSize}`:hO.clipSize}`
        }),
        JO = (0, Ly.j)();
      (0, BO.g)(zy.c, fO);
      const pO = hO && null !== (EO = null === (kO = (0, zy.j)()) || void 0 === kO ? void 0 : kO(hO)) && void 0 !== EO ? EO : null;
      return (0, QO.jsx)(QO.Fragment, {
        children: tO && hO && !JO.showing && !FO ? (0, QO.jsxs)("div", {
          className: nO()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === KO,
            Enchanted: null !== UO
          }),
          style: {
            "--enchantmentColour": null !== (zO = CO.cb[UO]) && void 0 !== zO ? zO : CO.cb.None,
            "--duration": UO ? (0, CO._)(UO) + "s" : void 0
          },
          children: [pO, null === pO && UO && (0, QO.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, QO.jsx)(HO.b, {
              text: bO
            }), vO]
          }), null === pO && (0, QO.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, QO.jsx)(HO.b, {
              text: bO
            }), vO]
          })]
        }) : null
      })
    }
    let dy = 0;

    function By() {
      return dy += 1, dy
    }

    function Hy(OO, yO) {
      let EO = 0;
      for (const kO of OO) "ingredient" !== kO.kind && kO.Gn === yO && (EO += kO.amount);
      return EO > 0 ? {
        idx: yO,
        amount: EO
      } : null
    }

    function Qy(OO) {
      var yO, EO;
      let {
        anim: kO,
        onComplete: zO
      } = OO;
      const dO = null !== (yO = kO.delayMs) && void 0 !== yO ? yO : 0,
        BO = null !== (EO = kO.durationMs) && void 0 !== EO ? EO : 350,
        [HO, hO] = (0, LO.useState)(kO.from),
        [VO, tO] = (0, LO.useState)(0 === dO),
        [gO, wO] = (0, LO.useState)(!1),
        bO = (0, LO.useRef)(!1);
      return (0, LO.useEffect)((() => {
        let OO, yO;
        const EO = () => {
            bO.current = !0, tO(!0), OO = requestAnimationFrame((() => {
              yO = requestAnimationFrame((() => {
                hO({
                  x: kO.to.x,
                  y: kO.to.y
                }), wO(!0)
              }))
            }))
          },
          LO = bO.current ? 0 : dO;
        let nO;
        LO > 0 ? nO = setTimeout(EO, LO) : EO();
        const HO = setTimeout((() => {
          zO(kO.id)
        }), LO + BO + 50);
        return () => {
          clearTimeout(nO), cancelAnimationFrame(OO), cancelAnimationFrame(yO), clearTimeout(HO)
        }
      }), [kO.id, kO.to.x, kO.to.y, zO, dO, BO]), (0, QO.jsx)("div", {
        className: nO()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === kO.kind,
          Waiting: !VO,
          Arrived: gO
        }),
        style: {
          left: HO.x,
          top: HO.y,
          "--fly-duration": `${BO}ms`
        },
        children: (0, QO.jsx)(iO.c, {
          itemName: kO.itemName,
          amount: kO.amount
        })
      })
    }
    var hy = EO(1235),
      Vy = EO(1245),
      ty = EO(692),
      gy = EO(5908),
      wy = EO(5910);
    var by = EO(1077),
      Dy = EO(1280),
      Uy = EO(4185),
      Ry = EO(11872);

    function Ky(OO) {
      return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(OO)) >= 0
    }

    function cy() {
      const OO = document.documentElement.classList;
      return !Ry.j.some((yO => OO.contains(yO))) && Ky("--touch-hotbar-open-ends-spare")
    }
    var Fy = EO(11884),
      fy = EO(11874),
      Gy = EO(11866);
    const Zy = "--touch-hotbar-moved-keys-reach";

    function vy(OO) {
      var yO, EO, kO;
      const LO = OO.documentElement,
        zO = LO.classList,
        nO = null === (yO = OO.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === yO ? void 0 : yO.closest(".BottomMiddleElements"),
        dO = OO.querySelector(".EntireInventoryWrapper"),
        BO = null === dO || void 0 === dO ? void 0 : dO.querySelector(".Inventory");
      if (!zO.contains("TouchHotbar") || !zO.contains("TouchHotbarKeysAbove") || !Ry.k.some((OO => zO.contains(OO))) || null === nO || void 0 === nO || !nO.classList.contains("TouchInventoryOpen") || !dO || !BO || !1 !== (null === (EO = OO.defaultView) || void 0 === EO || null === (kO = EO.matchMedia) || void 0 === kO ? void 0 : kO.call(EO, Gy.c).matches)) return void LO.style.removeProperty(Zy);
      const HO = LO.style.getPropertyValue(Zy);
      LO.style.setProperty(Zy, "0px");
      const QO = BO.getBoundingClientRect();
      if (0 === QO.width) return void("" === HO ? LO.style.removeProperty(Zy) : LO.style.setProperty(Zy, HO));
      const hO = Array.from(nO.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        VO = hO.filter((OO => OO.hasAttribute("data-pressing"))).map((OO => {
          const yO = OO.style.transform;
          return OO.style.transform = "none", {
            key: OO,
            own: yO
          }
        })),
        tO = hO.map(fy.i).filter((OO => null !== OO));
      for (const {
          key: gO,
          own: wO
        }
        of VO) gO.style.transform = wO;
      LO.style.setProperty(Zy, `${function(OO,yO,EO){const kO=OO.filter((OO=>OO.left<yO.right+Ry.d&&OO.right>yO.left-Ry.d));if(0===kO.length)return 0;const LO=Math.min(...kO.map((OO=>OO.top)));return Math.max(0,Math.ceil(EO-LO))}(tO,QO,dO.getBoundingClientRect().bottom)}px`)
    }
    var Jy = EO(1434),
      py = EO(38124),
      my = EO(38092),
      jy = EO(4114);
    const sy = new Set(["inventory", "ironChestPasskeyInput"]);
    var oy = EO(6153),
      iy = EO(2658),
      ly = EO(6474);
    const Ty = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      uy = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let qy = null;

    function xy() {
      var OO, yO;
      return null !== (OO = null === (yO = qy) || void 0 === yO ? void 0 : yO.state) && void 0 !== OO ? OO : null
    }

    function Ny(OO) {
      if (!(0, ly.e)()) return void tO.l.Bh("inventoryDraggedItemUpdated", OO);
      const yO = function(OO) {
          return uy.flatMap((yO => {
            if ("draggedInfo" !== yO && "specialItemInfo" !== yO) return [OO[yO]];
            const EO = OO[yO];
            return [EO, ...Ty.map((OO => null === EO || void 0 === EO ? void 0 : EO[OO]))]
          }))
        }(OO),
        EO = null === qy || (kO = qy.key, LO = yO, !kO.every(((OO, yO) => Object.is(OO, LO[yO]))));
      var kO, LO;
      qy = {
        state: OO,
        key: yO
      }, EO && tO.l.Bh("inventoryDraggedItemUpdated", OO)
    }

    function Iy() {
      qy = null
    }
    var Yy = EO(6468);
    const Xy = (0, LO.memo)((function() {
        (0, Yy.q)();
        const [OO, yO] = (0, LO.useState)(0), EO = (0, cO.k)("useFullInventory"), kO = (0, cO.g)("highlightedHotbarSlots"), {
          isTouchScreen: zO,
          deathScreenShown: dO
        } = (0, KO.r)(["isTouchScreen", "deathScreenShown"]), HO = (0, hy.l)(), hO = null !== HO && "inventory" !== HO, VO = (0, iy.d)(), wO = function(OO, yO, EO) {
          return OO && !yO && !EO
        }(dO, VO, (0, oy.l)()), bO = function(OO) {
          const yO = (0, by.p)(((OO, yO) => `${OO}:${(0,Dy.f)(OO,yO)?"portrait":"landscape"}`)),
            [EO, kO] = (0, LO.useState)((() => Ky("--touch-hotbar-ends-spare"))),
            [zO, nO] = (0, LO.useState)(cy);
          return (0, LO.useLayoutEffect)((() => {
            kO(Ky("--touch-hotbar-ends-spare"))
          }), [yO]), (0, LO.useLayoutEffect)((() => {
            nO(cy())
          }), [yO, OO]), (0, BO.g)(Uy.c, (() => {
            kO(Ky("--touch-hotbar-ends-spare")), nO(cy())
          })), EO || OO && zO
        }(VO), DO = zO && !bO;
        ! function(OO, yO, EO) {
          (0, LO.useLayoutEffect)((() => {
            const kO = document.documentElement.classList;
            return OO && (kO.add("TouchHotbar"), kO.toggle("TouchHotbarKeysAbove", yO), kO.toggle("TouchHotbarHasBag", EO)), (0, gy.j)(), tO.l.Bh(wy.e), () => {
              kO.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarHasBag"), (0, gy.j)(), tO.l.Bh(wy.e)
            }
          }), [OO, yO, EO])
        }(zO, DO, EO);
        const [UO, RO] = (0, IO.c)("changedHotbarUsingNumkeys", !0), FO = (0, WO.h)("hotbar", (OO => OO.selectedSlot)), fO = null !== FO && void 0 !== FO ? FO : OO, GO = (0, aO.e)(), ZO = (0, NO.d)(), vO = (0, LO.useRef)((0, ly.e)() ? xy() : null), JO = (0, BO.k)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, BO.g)("inventoryDraggedItemUpdated", (OO => {
          vO.current = OO, ZO()
        })), (0, LO.useEffect)((() => {
          const OO = (0, ly.e)() ? xy() : null;
          OO !== vO.current && (vO.current = OO, ZO())
        }), [ZO]), (0, WO.c)("hotbarScrolled", (OO => {
          null === FO && mO(OO)
        })), (0, WO.c)("hotbarSlotRequested", (OO => {
          pO(OO), RO(!1)
        })), (0, WO.c)("numberKeyPressed", (() => {
          RO(!1)
        })), (0, WO.c)("hotbarDropRequested", (OO => {
          if (GO) return;
          const yO = gO.gameBridge.latest("hotbar").items[fO];
          if (yO) {
            var EO;
            const kO = OO && null !== (EO = yO.amount) && void 0 !== EO ? EO : 1;
            gO.gameBridge.send("removeInventoryItem", {
              slot: fO,
              amount: kO,
              drop: !0
            })
          }
        }));
        const pO = OO => {
            gO.gameBridge.send("selectHotbarSlot", OO), yO(OO)
          },
          mO = OO => {
            GO || pO((fO + OO + ty.j) % ty.j)
          };
        let jO, sO = null,
          oO = null,
          iO = OO => OO => {},
          lO = OO => yO => {
            GO || pO(OO)
          },
          TO = OO => OO => {},
          uO = [];
        if (VO) {
          var qO;
          const OO = vO.current;
          if (null === OO || void 0 === OO || !OO.setHovered) return (0, QO.jsx)("div", {
            className: nO()("HotBarContainer", {
              Touch: zO,
              KeysAbove: DO
            }),
            children: (0, QO.jsx)("div", {
              className: "HotBar"
            })
          });
          sO = OO.draggedInfo, oO = OO.specialItemInfo, iO = OO.setHovered, lO = OO.pointerDown, TO = OO.pointerUp, jO = OO.variation, uO = null !== (qO = OO.craftFlyAnims) && void 0 !== qO ? qO : []
        }
        return (0, QO.jsxs)("div", {
          className: nO()("HotBarContainer", {
            Touch: zO,
            PopupOpen: zO && hO,
            KeysAbove: DO
          }),
          children: [(0, QO.jsxs)("div", {
            className: nO()("HotBar", {
              HoverDisabled: JO
            }),
            children: [zO && (0, QO.jsx)(ay, {
              useFullInventory: EO,
              inventoryOpen: VO,
              bagHidden: wO
            }), !zO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, QO.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, QO.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((OO, yO) => (0, QO.jsx)(Ey, {
                idx: yO,
                draggedInfo: sO,
                specialItemInfo: oO,
                craftFlyHoldbackInfo: Hy(uO, yO),
                setHovered: iO(yO),
                pointerDown: lO(yO),
                pointerUp: TO(yO),
                variation: jO,
                isSelected: yO === fO,
                hotbarHighlighted: !0 === (null === kO || void 0 === kO ? void 0 : kO.includes(yO)),
                hoverDisabled: JO,
                showNumber: UO && !zO
              }, yO)))
            }), !zO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsx)("div", {
                className: "HotBarFiller"
              }), (0, QO.jsxs)("div", {
                className: nO()("HotBarBagStack", {
                  NoBag: !EO
                }),
                children: [(0, QO.jsx)(Cy, {
                  holdingItem: null !== sO
                }), (0, QO.jsx)("div", {
                  className: nO()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !EO || wO
                  }),
                  onPointerDown: () => {
                    hy.c.toggleDialog("inventory")
                  },
                  children: (0, QO.jsx)(Wy, {})
                })]
              })]
            })]
          }), (0, QO.jsx)(ny, {
            slotIdx: fO
          })]
        })
      })),
      ay = (0, LO.memo)((function(OO) {
        let {
          useFullInventory: yO,
          inventoryOpen: EO,
          bagHidden: kO
        } = OO;
        const zO = (0, cO.g)("maxAuraLevel"),
          dO = (0, LO.useRef)(null),
          BO = (0, aO.d)(),
          HO = (0, XO.b)() && !BO;
        return function(OO, yO, EO) {
            (0, LO.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", yO), tO.l.Bh(wy.e), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [yO]), (0, LO.useLayoutEffect)((() => {
              const yO = OO.current.closest(".BottomMiddleElements");
              return yO.classList.toggle("TouchInventoryOpen", EO), () => {
                yO.classList.remove("TouchInventoryOpen")
              }
            }), [OO, EO])
          }(dO, HO, EO), (0, Fy.f)(dO, HO, EO),
          function(OO, yO) {
            (0, LO.useLayoutEffect)((() => {
              if (!yO || !OO.current) return;
              const EO = new ResizeObserver((() => {
                dO()
              }));
              let kO = null;
              const LO = () => {
                const OO = document.querySelector(".EntireInventoryWrapper .Inventory");
                return OO && OO !== kO && (kO = OO, EO.observe(OO)), null !== OO
              };
              let zO = null,
                nO = 0;
              const dO = () => {
                zO ??= requestAnimationFrame((() => {
                  zO = null;
                  const OO = LO();
                  vy(document), !OO && ++nO < 60 && dO()
                }))
              };
              LO(), vy(document), dO(), EO.observe(OO.current), window.addEventListener("resize", dO);
              const BO = [(0, tO.n)(Uy.c, dO), (0, tO.n)(wy.e, dO)];
              return () => {
                EO.disconnect(), window.removeEventListener("resize", dO);
                for (const OO of BO) OO();
                null !== zO && cancelAnimationFrame(zO), document.documentElement.style.removeProperty(Zy)
              }
            }), [OO, yO])
          }(dO, EO), (0, QO.jsxs)("div", {
            ref: dO,
            className: nO()("TouchInventoryKeys", {
              NoAuraBar: 0 === zO,
              InventoryOpen: EO
            }),
            children: [(0, QO.jsx)(Cy, {
              touchKey: !0
            }), (0, QO.jsx)("div", {
              className: nO()("TouchInventoryKey BagKey", {
                Hidden: !yO,
                HiddenByDeathScreen: kO
              }),
              ...Jy.d,
              children: (0, QO.jsx)(Wy, {
                touchKey: !0
              })
            })]
          })
      })),
      Cy = (0, LO.memo)((function(OO) {
        var yO, EO;
        let {
          touchKey: kO = !1,
          holdingItem: LO = !1
        } = OO;
        const zO = (0, XO.b)(),
          dO = (0, aO.d)(),
          BO = (0, py.g)(),
          HO = kO && null !== (yO = null === BO || void 0 === BO ? void 0 : BO.opens) && void 0 !== yO ? yO : null;
        return (0, QO.jsx)("div", {
          className: kO ? nO()("TouchInventoryKey ShopKey", {
            Hidden: !zO || dO,
            ShopKeyGlow: null !== HO
          }) : nO()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !zO
          }),
          ...kO ? Jy.d : {},
          children: (0, QO.jsx)(YO.e, {
            icon: (0, CO.Sb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              LO || (null !== HO ? tO.l.Bh(my.h, HO) : zO && hy.c.openPage(PO.m.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (EO = null === BO || void 0 === BO ? void 0 : BO.goldDot) && void 0 !== EO ? EO : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Py(OO) {
      let {
        player: yO
      } = OO;
      return yO.some((OO => null !== OO && CO.Bc.includes(OO.name)))
    }

    function ry(OO) {
      OO.creative || FO.i.getItem("LogInInventoryRedDotTutorialComplete") || (Py(OO) ? (tO.l.Bh("RedDotOpenInventoryIcon", !0), tO.l.Bh("TouchTutorialOpenInventoryIcon", !0)) : (tO.l.Bh("RedDotOpenInventoryIcon", !1), tO.l.Bh("TouchTutorialOpenInventoryIcon", !1)))
    }
    const Wy = (0, LO.memo)((function(OO) {
      let {
        touchKey: yO = !1
      } = OO;
      return (0, LO.useEffect)((() => {
        (0, aO.b)() || ry(gO.gameBridge.latest("inventory"))
      }), []), (0, WO.c)("inventory", (OO => {
        (0, aO.b)() || ry(OO)
      })), (0, BO.g)("appManagerUpdated|menuStack", (OO => {
        "inventory" === (0, Vy.r)(OO) && !(0, aO.b)() && Py(gO.gameBridge.latest("inventory")) && (FO.i.setItem("LogInInventoryRedDotTutorialComplete", !0), tO.l.Bh("RedDotOpenInventoryIcon", !1), tO.l.Bh("TouchTutorialOpenInventoryIcon", !1))
      })), yO ? (0, QO.jsx)(YO.e, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          hy.c.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, QO.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          hy.c.toggleDialog("inventory")
        },
        children: (0, QO.jsx)(YO.e, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: OO => {
            hy.c.toggleDialog("inventory"), OO.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var Ay = EO(4187),
      ey = EO(1710);
    const Sy = (0, ey.i)((OO => OO.PadSneakChip));

    function My(OO) {
      const [yO, EO, kO] = function(OO) {
        const yO = parseInt(OO.substring(1), 16),
          EO = (yO >> 16) / 255,
          kO = (yO >> 8 & 255) / 255,
          LO = (255 & yO) / 255,
          zO = Math.max(EO, kO, LO),
          nO = Math.min(EO, kO, LO),
          dO = (zO + nO) / 2,
          BO = zO - nO;
        if (0 === BO) return [0, 0, dO];
        const HO = BO / (1 - Math.abs(2 * dO - 1));
        let QO;
        QO = zO === EO ? (kO - LO) / BO % 6 : zO === kO ? (LO - EO) / BO + 2 : (EO - kO) / BO + 4;
        return [(60 * QO + 360) % 360, HO, dO]
      }(OO), LO = 0 === EO ? 0 : Math.min(.6, EO + .03), zO = kO > .5 ? -1 : 1, nO = OE(kO + .09 * zO);
      return {
        panel: OO,
        slot: yE(yO, LO, nO),
        slotSelected: yE(yO, LO, OE(nO + .2 * zO)),
        slotUnavailable: yE(yO, LO, OE(kO + -.1 * zO))
      }
    }

    function OE(OO) {
      return Math.min(1, Math.max(0, OO))
    }

    function yE(OO, yO, EO) {
      const kO = (1 - Math.abs(2 * EO - 1)) * yO,
        LO = kO * (1 - Math.abs(OO / 60 % 2 - 1)),
        zO = EO - kO / 2;
      let nO;
      return nO = OO < 60 ? [kO, LO, 0] : OO < 120 ? [LO, kO, 0] : OO < 180 ? [0, kO, LO] : OO < 240 ? [0, LO, kO] : OO < 300 ? [LO, 0, kO] : [kO, 0, LO], "#" + nO.map((OO => function(OO) {
        return Math.round(255 * OO).toString(16).padStart(2, "0")
      }(OO + zO))).join("")
    }
    var EE = EO(4087),
      kE = EO(38001),
      LE = EO(38003);

    function zE() {
      (0, LO.useEffect)((() => function(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          EO = null,
          kO = -1 / 0,
          LO = null;
        const zO = () => {
          LO = null;
          const zO = (0, kE.j)((0, LE.b)());
          zO !== EO && (EO = zO, kO = yO(), OO(zO))
        };
        zO();
        const nO = (0, LE.f)((() => {
          null === LO && (LO = setTimeout(zO, Math.max(0, kO + 500 - yO())))
        }));
        return () => {
          nO(), null !== LO && (clearTimeout(LO), LO = null)
        }
      }((OO => {
        gO.gameBridge.send("setServerCookie", {
          key: EE.c,
          value: OO
        })
      }))), [])
    }
    var nE = EO(41178),
      dE = EO.n(nE),
      BE = EO(6496),
      HE = EO(92),
      QE = EO(718),
      hE = EO(1962),
      VE = EO(2090),
      tE = EO(2417),
      gE = EO(2651),
      wE = EO(5228),
      bE = EO(41186),
      DE = EO(41225),
      UE = EO(1784);

    function RE(OO, yO) {
      for (let EO = 0; EO < OO.length; EO++)
        if (OO[EO].identifier === yO) return OO[EO];
      return null
    }

    function KE(OO, yO) {
      return null !== RE(OO, yO)
    }
    var cE = EO(6416),
      FE = EO(1450);
    const fE = ["touchstart", "touchend", "touchcancel"];
    const GE = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = OO => {
          this.touchesDown = OO.touches.length, this.due && 0 === this.touchesDown && this.putBack()
        }
      }
      keyboardUp() {
        if (!this.saved) {
          this.saved = {
            x: window.scrollX,
            y: window.scrollY,
            viewportTop: window.visualViewport.offsetTop,
            viewportLeft: window.visualViewport.offsetLeft
          };
          for (const OO of fE) window.addEventListener(OO, this.countTouches, {
            capture: !0,
            passive: !0
          })
        }
        this.due = !1, this.settled = !1
      }
      keyboardDown() {
        this.putBack()
      }
      keyboardSettled() {
        this.saved && (this.settled = !0, this.putBack())
      }
      putBack() {
        if (!this.saved) return;
        if (this.touchesDown > 0) return void(this.due = !0);
        this.due = !1;
        const {
          x: OO,
          y: yO,
          viewportTop: EO,
          viewportLeft: kO
        } = this.saved, LO = window.visualViewport;
        if (window.scrollX === OO && window.scrollY === yO && LO.offsetTop === EO && LO.offsetLeft === kO || window.scrollTo(OO, yO), this.settled) {
          this.saved = null, this.settled = !1;
          for (const OO of fE) window.removeEventListener(OO, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    cE.b.onRelease((() => {
      GE.keyboardSettled()
    }));
    var ZE = EO(11669),
      vE = EO(11660);

    function JE() {
      const {
        t: OO
      } = (0, fO.B)(), [yO, EO] = (0, LO.useState)(!1), [kO, zO] = (0, LO.useState)(0), [dO, BO] = (0, LO.useState)(null), HO = (0, LO.useRef)(null), hO = (0, LO.useRef)(null), VO = (0, ZE.u)();
      (0, LO.useEffect)((() => {
        if (!yO) return;
        const OO = OO => {
          var yO;
          OO.target instanceof Node && null !== (yO = HO.current) && void 0 !== yO && yO.contains(OO.target) || EO(!1)
        };
        return document.addEventListener("pointerdown", OO, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", OO, {
            capture: !0
          })
        }
      }), [yO]), (0, LO.useEffect)((() => {
        const OO = kO - performance.now();
        if (!yO || OO <= 0) return;
        const EO = setTimeout((() => {
          zO(0)
        }), OO);
        return () => {
          clearTimeout(EO)
        }
      }), [yO, kO]), (0, LO.useLayoutEffect)((() => {
        var OO;
        const EO = hO.current,
          kO = HO.current;
        if (!yO || !EO || !kO) return void BO(null);
        const LO = () => {
          const OO = kO.getBoundingClientRect(),
            yO = window.innerWidth - 8 - OO.left;
          EO.style.maxWidth = `${yO>=256?yO:window.innerWidth-16}px`;
          const LO = Math.max(8, Math.min(OO.left, window.innerWidth - 8 - EO.offsetWidth));
          BO({
            above: OO.bottom + EO.offsetHeight + 8 > window.innerHeight && OO.top > window.innerHeight - OO.bottom,
            shiftPx: LO - OO.left
          })
        };
        LO();
        const zO = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(LO);
        null === zO || void 0 === zO || zO.observe(null !== (OO = kO.closest(".Chat")) && void 0 !== OO ? OO : kO);
        const nO = (0, by.t)(LO);
        return () => {
          null === zO || void 0 === zO || zO.disconnect(), nO()
        }
      }), [yO]);
      const tO = kO > performance.now();
      return (0, QO.jsxs)("div", {
        ref: HO,
        className: "QuickChat",
        children: [(0, QO.jsx)("button", {
          type: "button",
          className: nO()("QuickChatIconWrapper SmallTextLight", {
            Open: yO
          }),
          "aria-label": OO("touchKeys:quickChat"),
          "aria-expanded": yO,
          ...(0, UE.h)((() => {
            EO(!yO), zO(vE.f.nextClaimMs())
          }), "pointerup"),
          children: (0, QO.jsx)(uO.c, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), yO && (0, QO.jsx)("div", {
          ref: hO,
          className: nO()("QuickChatMenu", {
            Above: null === dO || void 0 === dO ? void 0 : dO.above
          }),
          style: {
            left: (null === dO || void 0 === dO ? void 0 : dO.shiftPx) || void 0
          },
          role: "menu",
          children: VO.map(((OO, yO) => (0, QO.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: nO()("QuickChatPhrase SmallTextLight", {
              Waiting: tO
            }),
            "aria-disabled": tO,
            ...(0, UE.h)((() => {
              var yO;
              vE.f.claim(performance.now()) ? (EO(!1), null === (yO = (0, VE.b)()) || void 0 === yO || yO.sendLine(OO)) : zO(vE.f.nextClaimMs())
            }), "pointerup"),
            children: (0, QO.jsx)("span", {
              className: "QuickChatPhraseText",
              children: OO
            })
          }, vE.c[yO])))
        })]
      })
    }
    var pE = EO(37654),
      mE = EO(41233),
      jE = EO(4067);
    const sE = EO(41346),
      oE = ["enter", "t", "/"];

    function iE() {
      var OO, yO;
      (0, gE.d)();
      const EO = null !== (OO = null === (yO = (0, ey.h)()) || void 0 === yO ? void 0 : yO.getBoundButton("keyboardChannel")) && void 0 !== OO ? OO : null;
      return EO ? (0, QO.jsx)(tE.b, {
        className: "ChatInputChannelGlyph",
        glyph: EO
      }) : null
    }

    function lE() {
      const {
        t: OO
      } = (0, fO.B)(), {
        isTouchScreen: yO,
        isChatFoldedByPostMatch: EO
      } = (0, KO.r)(["isTouchScreen", "isChatFoldedByPostMatch"]), kO = (0, iy.d)(), zO = yO && kO, dO = (0, SO.x)(), [hO, VO] = (0, LO.useState)(!1), tO = (0, LO.useRef)(hO), wO = (0, LO.useRef)(null), {
        messages: DO,
        reportedPlayers: UO,
        channel: RO
      } = (0, wE.h)(), cO = (0, LO.useRef)(0), FO = (0, LO.useRef)(""), GO = (0, LO.useRef)(null);
      var ZO;
      ZO = GO, (0, LO.useEffect)((() => {
        if (!(0, HE.isIOS)()) return;
        const OO = ZO.current;
        let yO = null;
        const EO = EO => {
            const kO = EO.changedTouches[0];
            yO = "none" === getComputedStyle(OO).pointerEvents ? {
              id: kO.identifier,
              y: kO.clientY
            } : null
          },
          kO = EO => {
            const kO = yO,
              LO = kO && RE(EO.changedTouches, kO.id);
            LO && (EO.preventDefault(), OO.scrollBy({
              top: kO.y - LO.clientY,
              behavior: "instant"
            }), kO.y = LO.clientY)
          };
        return OO.addEventListener("touchstart", EO, {
          passive: !0
        }), OO.addEventListener("touchmove", kO, {
          passive: !1
        }), () => {
          OO.removeEventListener("touchstart", EO), OO.removeEventListener("touchmove", kO)
        }
      }), [ZO]);
      const [vO, JO] = (0, LO.useState)(!1), [mO, jO] = (0, LO.useState)(!1), sO = (0, LO.useRef)(vO), oO = (0, LO.useRef)(null), iO = (0, LO.useRef)(!1), lO = (0, LO.useRef)(null), TO = (0, LO.useRef)(null), qO = (0, LO.useRef)(null), xO = (0, LO.useRef)(XO);
      xO.current = XO;
      const NO = (0, bO.l)();

      function IO() {
        tO.current = !1, VO(!1), TO.current.blur()
      }

      function YO(OO) {
        sO.current = OO, JO(OO)
      }

      function XO() {
        const OO = TO.current.value;
        TO.current.value = "", aO(OO)
      }

      function aO(OO) {
        (0, wE.g)(OO), (0, pE.i)(), cO.current = 0, YO(!1)
      }

      function PO(OO, yO) {
        0 === cO.current && (FO.current = TO.current.value);
        const EO = (0, wE.e)(cO.current + OO, yO);
        cO.current = EO.stepsBack, TO.current.value = 0 === EO.stepsBack ? FO.current : EO.text, setTimeout((() => {
          TO.current && TO.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function rO() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        GO.current && (!OO && sO.current || (GO.current.scrollTop = 1e5))
      }
      return (0, BE.b)(!0, hO, "ChatComponent", !0), (0, LO.useEffect)((() => ((0, pE.s)(hO), () => {
          (0, pE.s)(!1)
        })), [hO]), (0, mE.f)(), (0, BO.g)("appManagerUpdated|menuStack", (() => {
          (0, hE.s)() && VO(!1)
        })), (0, LO.useEffect)((() => {
          TO.current.addEventListener("blur", (OO => {
            if (null === TO.current) return;
            Array.from(document.querySelectorAll(":hover")).some((OO => OO.classList.contains("ChatInputChannel") || OO.classList.contains("ChatMsgSelectWrapper"))) || ((0, HE.isMobile)() && tO.current && "" !== TO.current.value && xO.current(), VO(!1))
          }));
          const OO = OO => {
            wO.current.contains(OO.target) || (0, VE.h)(OO.target) || VO(!1)
          };
          document.addEventListener("touchstart", OO, {
            capture: !0
          });
          const yO = OO => {
            (0, DE.j)(OO.target) && (tO.current = !1, VO(!1))
          };
          document.addEventListener("mousedown", yO, {
            capture: !0
          });
          const EO = () => {
              clearTimeout(oO.current), YO(!0)
            },
            kO = () => {
              clearTimeout(oO.current), oO.current = setTimeout((() => {
                YO(!1), rO()
              }), 4e3)
            },
            LO = () => {
              document.pointerLockElement ? (VO(!1), jO(!0), iO.current = !1, YO(!1), rO()) : jO(!1)
            };
          GO.current.addEventListener("pointermove", (OO => {
            "touch" === OO.pointerType || iO.current || document.pointerLockElement || (iO.current = !0, clearTimeout(oO.current))
          })), GO.current.addEventListener("pointerleave", (OO => {
            "touch" !== OO.pointerType && (iO.current = !1, sO.current && kO())
          })), GO.current.addEventListener("pointerdown", (OO => {
            "touch" === OO.pointerType || document.pointerLockElement || (iO.current = !0, EO())
          })), GO.current.addEventListener("wheel", (OO => {
            document.pointerLockElement || OO.deltaY >= 0 && Math.abs(GO.current.scrollTop) < 1 || (EO(), iO.current || (oO.current = setTimeout((() => {
              YO(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), GO.current.addEventListener("touchstart", EO), GO.current.addEventListener("touchend", kO), GO.current.addEventListener("touchcancel", kO), document.addEventListener("pointerlockchange", LO);
          const zO = OO => {
            if (NO.shown && (tO.current || ! function(OO) {
                if ((0, pO.isTypingInInput)()) return !0;
                const yO = document.activeElement;
                return (yO instanceof HTMLButtonElement || "button" === (null === yO || void 0 === yO ? void 0 : yO.getAttribute("role"))) && ["Enter", " "].includes(OO.key)
              }(OO)) && !(0, jE.o)(hy.c.stack()) && !gO.gameBridge.latest("connectedGame").replay)
              if (tO.current || !(0, hE.s)()) {
                if (tO.current) {
                  if ("ArrowUp" === OO.code || "ArrowDown" === OO.code) return PO("ArrowUp" === OO.code ? 1 : -1, !1), void OO.stopPropagation();
                  if ("Tab" === OO.code) return wE.c.selectNextChannel(), OO.stopPropagation(), void OO.preventDefault();
                  if (OO.ctrlKey && TE.includes(sE[OO.keyCode])) return OO.preventDefault(), void OO.stopPropagation()
                }
                if ([...oE, "esc"].includes(dE()(OO)))
                  if ("esc" !== dE()(OO)) {
                    if (!tO.current || "/" !== dE()(OO)) {
                      if ("t" === dE()(OO)) {
                        if (tO.current) return void OO.stopPropagation();
                        OO.preventDefault()
                      }
                      tO.current && "" !== TO.current.value && xO.current(), OO.repeat || (tO.current || "/" === dE()(OO) && (TO.current.value = "/", OO.preventDefault()), VO(!tO.current))
                    }
                  } else tO.current && (VO(!1), OO.stopPropagation());
                else tO.current && OO.stopPropagation()
              } else oE.includes(dE()(OO)) && !(0, hE.F)() && (OO.preventDefault(), OO.stopPropagation(), (0, hE.h)(OO))
          };
          document.addEventListener("keydown", zO, {
            capture: !0
          });
          const nO = GO.current;
          let dO = !1;
          const BO = new ResizeObserver((() => {
              dO && (dO = !1, rO())
            })),
            HO = () => {
              dO = !0, BO.unobserve(nO), BO.observe(nO)
            };
          lO.current = HO;
          const QO = new MutationObserver(HO);
          return QO.observe(nO, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", zO, {
              capture: !0
            }), document.removeEventListener("touchstart", OO, {
              capture: !0
            }), document.removeEventListener("mousedown", yO, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", LO), lO.current = null, QO.disconnect(), BO.disconnect(), clearTimeout(oO.current)
          }
        }), []), (0, VE.l)(TO, {
          open: () => {
            VO(!0)
          },
          close: () => {
            IO()
          },
          submit: () => {
            "" !== TO.current.value && XO(), IO()
          },
          stepHistory: () => {
            PO(1, !0)
          },
          sendLine: OO => {
            aO(OO), IO()
          },
          selectNextChannel: () => {
            wE.c.selectNextChannel()
          }
        }), (0, LO.useEffect)((() => {
          var OO;
          (tO.current = hO, TO.current) && (hO ? (cO.current = 0, TO.current.focus()) : (TO.current.blur(), null === (OO = lO.current) || void 0 === OO || OO.call(lO)))
        }), [hO]),
        function(OO, yO) {
          (0, LO.useLayoutEffect)((() => {
            if (!yO) return;
            cE.b.hold(), GE.keyboardUp();
            const EO = OO.current.closest(".InGameHeaderAndChat"),
              kO = (0, FE.d)((OO => {
                let {
                  top: yO,
                  height: kO
                } = OO;
                EO.style.setProperty("--keyboard-top", `${yO+kO}px`)
              }));
            return () => {
              kO(), EO.style.removeProperty("--keyboard-top"), cE.b.release(), GE.keyboardDown()
            }
          }), [OO, yO])
        }(wO, hO && yO), (0, QO.jsx)(QO.Fragment, {
          children: (0, QO.jsxs)("div", {
            ref: wO,
            className: nO()("Chat", {
              Chatting: hO,
              UnderTouchInventory: zO
            }),
            "data-camera-keeper": hO ? "" : void 0,
            children: [(0, QO.jsx)("div", {
              ref: GO,
              className: nO()("ChatMessages", {
                HideScrollbar: !vO && !hO,
                NoScrolling: !(0, HE.isMobile)() && mO
              }),
              children: (0, QO.jsx)(bE.d, {
                messages: DO,
                reportedPlayers: UO
              })
            }), (yO || EO) && !hO && !zO && (0, QO.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, QO.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": OO("general:chat"),
                ...(0, UE.h)((() => {
                  VO(!0), qO.current.style.display = "flex", (0, HE.isIOS)() && TO.current.focus()
                }), "pointerup"),
                children: (0, QO.jsx)(uO.c, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), yO && (0, QO.jsx)(JE, {})]
            }), (0, QO.jsxs)("div", {
              ref: qO,
              className: "ChatInputWrapper",
              style: {
                display: "" + (hO ? "flex" : "none")
              },
              children: [RO && (0, QO.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: RO.elementBgColor
                },
                onClick: OO => {
                  wE.c.selectNextChannel(), TO.current.focus()
                },
                children: (0, QO.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, QO.jsx)(HO.b, {
                    text: RO.elementContent
                  })
                })
              }), RO && dO && (0, QO.jsx)(iE, {}), (0, QO.jsx)("input", {
                className: "ChatInput",
                maxLength: CO.Dc,
                ref: TO,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": OO("general:chat"),
                placeholder: RO ? `${RO.channelName} Chat${"touchOnly"===(0,QE.d)()||dO?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const TE = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var uE = EO(4041),
      qE = EO(4050),
      xE = EO(41350),
      NE = EO(7286);
    const IE = "AtFloatingSpot",
      YE = "--floating-stick-size";

    function XE(OO, yO, EO, kO) {
      OO.style.display = "";
      const LO = OO.offsetWidth,
        zO = OO.offsetHeight,
        nO = Math.min(Math.max((yO.left + yO.right) / 2 - LO / 2, 8), window.innerWidth - 8 - LO);
      let dO = yO.top - EO - zO;
      const BO = [...kO].sort(((OO, yO) => yO.top - OO.top));
      for (const HO of BO) nO < HO.right && nO + LO > HO.left && dO < HO.bottom && dO + zO > HO.top && (dO = HO.top - 8 - zO);
      return dO < 8 ? (OO.style.display = "none", null) : (OO.style.transform = `translate(${nO-yO.left}px, ${dO-yO.top}px)`, {
        left: nO,
        top: dO,
        right: nO + LO,
        bottom: dO + zO
      })
    }

    function aE(OO) {
      const yO = [];
      for (const EO of document.querySelectorAll(OO)) {
        const OO = EO.getBoundingClientRect();
        OO.width > 0 && "visible" === getComputedStyle(EO).visibility && yO.push(OO)
      }
      return yO
    }

    function CE(OO, yO) {
      return OO.clientX >= yO.left - 8 && OO.clientX <= yO.right + 8 && OO.clientY >= yO.top - 8 && OO.clientY <= yO.bottom + 8
    }
    var PE = EO(11824);
    const rE = 1e3;
    class WE {
      constructor(OO) {
        this.deps = OO, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(OO) {
        OO && "armed" === this.phase ? this.setPhase("ready") : OO || "ready" !== this.phase || this.setPhase("armed")
      }
      lift() {
        return "ready" !== this.phase ? (this.cancel(), !1) : (this.setPhase("locked"), !0)
      }
      cancel() {
        "idle" !== this.phase && this.setPhase("idle")
      }
      suspend() {
        this.suspendArming(), this.cancel()
      }
      suspendArming() {
        this.suspended = !0, "locked" !== this.phase && this.cancel()
      }
      startTouch() {
        this.suspended = !1, this.cancel()
      }
      hold(OO, yO) {
        this.suspended || (this.offered ? yO || this.setPhase("idle") : OO && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), rE)) : OO || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(OO) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const yO = this.phase;
        this.phase = OO, this.deps.onPhase(OO, yO)
      }
    }
    const AE = 25 * Math.PI / 180,
      eE = 45 * Math.PI / 180;
    class SE extends WE {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(OO, yO, EO) {
        this.speed = EO;
        const kO = Math.hypot(OO, yO),
          LO = kO > 0 ? Math.acos(Math.min(1, -yO / kO)) : Math.PI;
        this.hold(kO >= .8 && LO <= AE, kO >= .5 && LO <= eE)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var ME = EO(4134);

    function Ok(OO) {
      return OO.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const yk = (0, LO.forwardRef)((function(OO, yO) {
      let {
        className: EO
      } = OO;
      const kO = "round" === (0, ME.db)().hudShape;
      return (0, QO.jsx)("svg", {
        className: EO,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, QO.jsx)("rect", {
          ref: yO,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: kO ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Ek = EO(1468);

    function kk(OO, yO) {
      const EO = (0, LO.useRef)(yO);
      EO.current = yO;
      const kO = (0, LO.useRef)(OO);
      kO.current = OO, (0, LO.useEffect)((() => {
        if (!OO) return;
        const yO = OO => {
            EO.current(OO)
          },
          kO = () => {
            "hidden" === document.visibilityState && yO({
              cause: "hidden"
            })
          },
          LO = () => {
            yO({
              cause: "blur"
            })
          };
        let zO = window.innerWidth;
        const nO = () => {
            const OO = window.innerWidth !== zO;
            zO = window.innerWidth, yO({
              cause: "resize",
              widthChanged: OO
            })
          },
          dO = (0, Ek.s)((OO => {
            let {
              keepsMovement: EO
            } = OO;
            yO({
              cause: "unlock",
              keepsMovement: EO
            })
          }));
        return document.addEventListener("visibilitychange", kO), window.addEventListener("blur", LO), window.addEventListener("resize", nO), () => {
          dO(), document.removeEventListener("visibilitychange", kO), window.removeEventListener("blur", LO), window.removeEventListener("resize", nO)
        }
      }), [OO]), (0, WO.c)("localPlayerAliveSet", (() => {
        kO.current && EO.current({
          cause: "aliveSet"
        })
      }))
    }

    function Lk(OO, yO) {
      const EO = (0, LO.useRef)(null),
        kO = (0, LO.useRef)(yO);
      return kO.current = yO, (0, LO.useEffect)((() => {
        if (!OO) return;
        const {
          create: yO,
          elementRef: LO,
          ringRef: zO,
          classPrefix: nO
        } = kO.current, dO = {
          charging: `${nO}Charging`,
          armed: `${nO}Armed`,
          ready: `${nO}Ready`,
          locked: `${nO}Locked`
        };
        let BO = null;
        const HO = yO({
          onPhase: (OO, yO) => {
            const EO = LO.current;
            if (null !== EO) {
              for (const [yO, kO] of Object.entries(dO)) EO.classList.toggle(kO, yO === OO);
              if ("charging" === OO) BO = Ok(zO.current);
              else if ("idle" === OO) {
                var nO;
                null === (nO = BO) || void 0 === nO || nO.cancel(), BO = null
              }
              var HO, QO;
              if ("armed" === OO && "charging" === yO && kO.current.onArmed(), "ready" === OO && PE.g.play("lockReady"), "locked" === OO) PE.g.play("lockLocked"), null === (HO = (QO = kO.current).onLocked) || void 0 === HO || HO.call(QO);
              "locked" === yO && kO.current.onUnlocked()
            }
          }
        });
        return EO.current = HO, () => {
          HO.cancel(), EO.current = null
        }
      }), [OO]), kk(OO, (OO => {
        const yO = EO.current;
        if (null === yO) return;
        const {
          keptBehindMovementPanels: LO,
          resizeEnds: zO
        } = kO.current;
        "unlock" === OO.cause && OO.keepsMovement && LO || "resize" === OO.cause && !(zO && OO.widthChanged) ? yO.suspendArming() : yO.suspend()
      })), EO
    }
    const zk = "data-joystick-tap";

    function nk(OO) {
      var yO, EO;
      const kO = null === (yO = (EO = OO).closest) || void 0 === yO ? void 0 : yO.call(EO, `[${zk}]`);
      return kO instanceof HTMLElement ? kO : null
    }
    class dk {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var OO, yO;
        return null !== (OO = null === (yO = this.tap) || void 0 === yO ? void 0 : yO.id) && void 0 !== OO ? OO : null
      }
      land(OO, yO) {
        null === this.tap && (this.tap = {
          key: OO,
          id: yO.identifier,
          x: yO.clientX,
          y: yO.clientY
        }, (0, Jy.g)(OO, !0))
      }
      slidFrom(OO) {
        const yO = this.tap,
          EO = yO ? OO.find((OO => OO.identifier === yO.id)) : void 0;
        return !EO || Math.hypot(EO.clientX - yO.x, EO.clientY - yO.y) <= 12 ? null : (this.end(!1), {
          identifier: yO.id,
          clientX: yO.x,
          clientY: yO.y
        })
      }
      end(OO) {
        const yO = this.tap;
        yO && (this.tap = null, (0, Jy.g)(yO.key, !1), OO && yO.key.click())
      }
    }
    var Bk = EO(4182);

    function Hk(OO, yO, EO) {
      const kO = function(OO, yO, EO) {
        const kO = EO.map((EO => ({
            left: Math.max(0, EO.left),
            top: Math.max(0, EO.top),
            right: Math.min(OO, EO.right),
            bottom: Math.min(yO, EO.bottom)
          }))).filter((OO => OO.right > OO.left && OO.bottom > OO.top)),
          LO = [...new Set([0, yO, ...kO.flatMap((OO => [OO.top, OO.bottom]))])].sort(((OO, yO) => OO - yO)),
          zO = [];
        for (let nO = 0; nO < LO.length - 1; nO++) {
          const yO = LO[nO],
            EO = LO[nO + 1],
            dO = kO.filter((OO => OO.top <= yO && OO.bottom >= EO)).map((OO => [OO.left, OO.right])).sort(((OO, yO) => OO[0] - yO[0]));
          let BO = 0;
          for (const [OO, kO] of dO) OO > BO && zO.push({
            left: BO,
            top: yO,
            right: OO,
            bottom: EO
          }), BO = Math.max(BO, kO);
          BO < OO && zO.push({
            left: BO,
            top: yO,
            right: OO,
            bottom: EO
          })
        }
        return zO
      }(OO, yO, EO);
      if (0 === kO.length) return 'path("M0 0Z")';
      if (1 === kO.length && 0 === kO[0].left && 0 === kO[0].top && kO[0].right === OO && kO[0].bottom === yO) return "";
      const LO = OO => Math.round(10 * OO) / 10;
      return `path("${kO.map((OO=>`M${LO(OO.left)} ${LO(OO.top)}H${LO(OO.right)}V${LO(OO.bottom)}H${LO(OO.left)}Z`)).join("")}")`
    }

    function Qk(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const LO = [],
        zO = 2 * EO / kO;
      for (let nO = 0; nO < kO; nO++) {
        const kO = yO - EO + nO * zO,
          dO = kO + zO,
          BO = Math.min(Math.max(yO, kO), dO) - yO,
          HO = Math.sqrt(Math.max(0, EO * EO - BO * BO));
        LO.push({
          left: OO - HO,
          top: kO,
          right: OO + HO,
          bottom: dO
        })
      }
      return LO
    }
    var hk = EO(11854);

    function Vk(OO) {
      const yO = OO.getBoundingClientRect(),
        EO = {
          left: yO.left,
          top: yO.top,
          right: yO.right,
          bottom: yO.bottom
        },
        kO = (0, xE.j)(OO);
      if (kO.whole) return [EO];
      const LO = function(OO) {
          const yO = OO.right - OO.left,
            EO = OO.bottom - OO.top,
            kO = Math.min(yO, EO) / 2,
            LO = (OO.left + OO.right) / 2,
            zO = (OO.top + OO.bottom) / 2;
          return yO >= EO ? [{
            left: OO.left + kO,
            top: OO.top,
            right: OO.right - kO,
            bottom: OO.bottom
          }, ...Qk(OO.left + kO, zO, kO), ...Qk(OO.right - kO, zO, kO)] : [{
            left: OO.left,
            top: OO.top + kO,
            right: OO.right,
            bottom: OO.bottom - kO
          }, ...Qk(LO, OO.top + kO, kO), ...Qk(LO, OO.bottom - kO, kO)]
        }(EO),
        zO = kO.keyBox;
      if (zO) {
        const OO = (EO.left + EO.right) / 2,
          yO = (EO.top + EO.bottom) / 2;
        LO.push({
          left: OO - zO.width / 2,
          top: yO - zO.height / 2,
          right: OO + zO.width / 2,
          bottom: yO + zO.height / 2
        })
      }
      return LO
    }

    function tk(OO) {
      const yO = OO.getBoundingClientRect();
      return 0 === yO.width && 0 === yO.height || "visible" !== getComputedStyle(OO).visibility ? [] : [(0, hk.A)(yO, 44)]
    }

    function gk(OO, yO) {
      (0, LO.useEffect)((() => {
        const EO = OO.current;
        if (!yO || !EO) return;
        const kO = () => {
          const OO = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            yO = OO.find((OO => OO.classList.contains("TouchInteractHit")));
          yO !== LO && (LO && zO.unobserve(LO), LO = yO, yO && zO.observe(yO));
          const kO = Array.from(document.querySelectorAll(Uy.b)),
            nO = [...OO.flatMap((OO => Vk(OO))), ...kO.flatMap(tk)],
            dO = function(OO, yO) {
              const EO = yO.map((yO => ({
                left: yO.left - OO.left,
                top: yO.top - OO.top,
                right: yO.right - OO.left,
                bottom: yO.bottom - OO.top
              })));
              return Hk(Math.ceil(OO.width), Math.ceil(OO.height), EO)
            }(EO.getBoundingClientRect(), nO);
          EO.style.clipPath !== dO && (EO.style.clipPath = dO)
        };
        let LO;
        const zO = new ResizeObserver((() => {
          kO()
        }));
        kO(), zO.observe(EO);
        const nO = EO.closest(".InGameUi"),
          dO = new MutationObserver(kO);
        nO && dO.observe(nO, {
          attributes: !0,
          attributeFilter: ["class", DE.g]
        });
        const BO = [(0, tO.n)(wy.e, kO), (0, tO.n)(Uy.p, kO), (0, tO.n)(Uy.c, kO)];
        return () => {
          zO.disconnect(), dO.disconnect();
          for (const OO of BO) OO();
          EO.style.clipPath = ""
        }
      }), [OO, yO])
    }
    var wk = EO(6398);

    function bk(OO) {
      let {
        onMove: yO,
        mode: EO,
        speedCurve: kO,
        autorun: zO = !1,
        keys: nO
      } = OO;
      const dO = (0, LO.useRef)(null),
        BO = (0, LO.useRef)(null),
        HO = (0, LO.useRef)(null),
        hO = (0, LO.useRef)(null),
        VO = (0, LO.useRef)(null),
        wO = (0, LO.useRef)(null),
        bO = (0, LO.useRef)(new dk).current,
        DO = (0, LO.useRef)(null),
        UO = (0, LO.useRef)(null),
        RO = (0, LO.useRef)(null),
        cO = (0, LO.useRef)(!1),
        FO = (0, LO.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: GO
        } = (0, fO.B)(),
        ZO = (0, wk.q)(EO),
        vO = (0, KO.r)(["notchSize"]).notchSize,
        JO = vO.left,
        pO = (0, LO.useRef)(16),
        mO = (0, Bk.f)(),
        [jO, sO, oO] = "pinned" === EO ? (0, ME.p)("joystick") : (0, ME.A)(mO.hudElements, "joystick"),
        iO = "pinned" === EO ? null : mO.hudSafe,
        lO = Math.max(wk.l, wk.p * oO);
      gk(BO, "pinned" !== EO);
      const TO = function(OO, yO, EO, kO, zO) {
        const nO = (0, LO.useRef)(null),
          dO = () => {
            clearInterval(nO.current), nO.current = null
          },
          BO = Lk(OO, {
            create: OO => new SE(OO),
            elementRef: yO,
            ringRef: EO,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: zO,
            onLocked: () => {
              nO.current = setInterval((() => {
                gO.gameBridge.lookup("dropAhead", null) && (PE.g.play("autorunLedgeStop"), BO.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              dO(), kO()
            }
          });
        return (0, LO.useEffect)((() => dO), []), BO
      }(zO, HO, DO, (() => {
        PO(), CO()
      }), (() => {
        qO(), null === RO.current && TO.current.suspend()
      }));

      function qO() {
        const OO = HO.current.getBoundingClientRect();
        RO.current = XE(UO.current, OO, 80, aE(`.TouchInventoryKey, .TouchSprintKey, ${Uy.b}`)), cO.current = null !== RO.current && CE(FO.current, RO.current)
      }

      function xO() {
        const {
          innerWidth: OO,
          innerHeight: yO
        } = window, EO = (0, Uy.J)(iO, OO, yO, (0, Uy.O)(vO, OO, yO), pO.current);
        return {
          left: EO[3],
          bottom: EO[2]
        }
      }

      function NO() {
        const {
          innerWidth: OO,
          innerHeight: yO
        } = window, EO = xO(), kO = JO * OO / 100 + EO.left, LO = dO.current.offsetHeight || yO, zO = ((0, Dy.f)(OO, yO) ? wk.g : wk.d) + EO.bottom;
        return {
          x: Math.min(OO - lO, Math.max(lO, kO + wk.k + jO * OO)),
          y: Math.min(LO - lO, Math.max(lO, LO - zO + sO * LO))
        }
      }

      function IO(OO) {
        HO.current.style.transform = `translate(${OO.x-lO}px, ${OO.y-lO}px)`
      }

      function YO(OO) {
        const yO = HO.current;
        yO.classList.add("Resting"), yO.classList.remove("AutorunHome"), yO.classList.toggle("Returning", OO), yO.style.display = "fixed_hidden" === EO ? "none" : "block", IO(NO())
      }

      function XO() {
        var OO;
        if (null !== (OO = TO.current) && void 0 !== OO && OO.locked) {
          const OO = HO.current;
          OO.classList.remove("Resting", "Returning"), OO.classList.add("AutorunHome"), OO.style.display = "block", IO(NO())
        } else YO(!1)
      }
      const aO = (0, LO.useRef)({
        rehomeFixed: XO,
        release: rO
      });

      function CO() {
        ZO ? YO("fixed_shown" === EO) : "floating" === EO && (HO.current.style.display = "none"), yO({
          x: 0,
          y: 0
        })
      }

      function PO() {
        wO.current = null, VO.current = null, HO.current.classList.remove("Held"), hO.current.style.transform = "translate(-50%, -50%)"
      }

      function rO(OO) {
        PO();
        const EO = TO.current;
        OO && null !== EO && void 0 !== EO && EO.lift() ? yO({
          x: 0,
          y: -EO.lockedSpeed
        }) : (null === EO || void 0 === EO || EO.cancel(), CO())
      }

      function WO(OO) {
        var yO;
        if (null === (yO = TO.current) || void 0 === yO || yO.startTouch(), HO.current.classList.add("Held"), HO.current.classList.remove(IE), "pinned" === EO) {
          const OO = HO.current.getBoundingClientRect();
          VO.current = {
            x: OO.left + OO.width / 2,
            y: OO.top + OO.height / 2
          }
        } else {
          VO.current = {
            x: OO.clientX,
            y: OO.clientY
          }, HO.current.classList.remove("Resting", "Returning", "AutorunHome"), HO.current.style.display = "block";
          const yO = dO.current.getBoundingClientRect();
          IO({
            x: OO.clientX - yO.left,
            y: OO.clientY - yO.top
          }), zO && (FO.current = {
            clientX: OO.clientX,
            clientY: OO.clientY
          }, qO())
        }
      }

      function AO(OO) {
        const EO = bO.slidFrom(Array.from(OO.touches));
        EO && null === wO.current && (wO.current = EO.identifier, WO(EO));
        const LO = Array.from(OO.touches).find((OO => OO.identifier === wO.current));
        if (null === VO.current || null === wO.current || (0, ty.C)(LO)) return;
        const zO = TO.current,
          nO = LO.clientX - VO.current.x,
          dO = LO.clientY - VO.current.y,
          BO = Math.hypot(nO, dO),
          HO = BO > 0 ? Math.min(1, lO / BO) : 0,
          QO = nO * HO,
          tO = dO * HO,
          gO = Math.hypot(QO, tO) / lO,
          DO = kO && gO > 0 ? kO(gO) / gO : 1;
        hO.current.style.transform = `translate(calc(-50% + ${QO}px), calc(-50% + ${tO}px))`;
        const UO = QO / lO,
          KO = tO / lO;
        if (yO({
            x: UO * DO,
            y: KO * DO
          }), null !== zO && null !== RO.current) {
          zO.move(UO, KO, gO * DO), FO.current = {
            clientX: LO.clientX,
            clientY: LO.clientY
          };
          const OO = cO.current;
          cO.current = CE(LO, RO.current), cO.current !== OO && zO.target(cO.current)
        }
      }
      return aO.current = {
          rehomeFixed: XO,
          release: rO
        }, (0, LO.useLayoutEffect)((() => {
          if (!ZO) return;
          const OO = () => {
            pO.current = (0, Uy.S)(document)
          };
          OO(), null === wO.current && aO.current.rehomeFixed();
          const yO = () => {
              OO(), null === wO.current && aO.current.rehomeFixed()
            },
            EO = new ResizeObserver(yO);
          EO.observe(dO.current);
          const kO = (0, tO.n)(Uy.c, yO),
            LO = HO.current;
          return () => {
            EO.disconnect(), kO(), LO.classList.remove("Resting", "Returning", "AutorunHome"), null === wO.current && (LO.style.display = "", LO.style.transform = "")
          }
        }), [ZO, EO, vO, jO, sO, lO, iO]),
        function(OO, yO, EO) {
          (0, LO.useLayoutEffect)((() => {
            const kO = OO.current;
            if (kO.classList.toggle(IE, "floating" === yO && "" === kO.style.display), "floating" !== yO) return;
            const LO = document.documentElement.style;
            return LO.setProperty(YE, 2 * EO + "px"), () => {
              LO.removeProperty(YE)
            }
          }), [OO, yO, EO])
        }(HO, EO, lO), (0, LO.useEffect)((() => {
          const OO = (OO, yO) => void 0 === yO || null === yO || Array.from(OO.touches).some((OO => OO.identifier === yO)) ? null : {
              lifted: "touchend" === OO.type && Array.from(OO.changedTouches).some((OO => OO.identifier === yO))
            },
            yO = yO => {
              const EO = OO(yO, wO.current);
              EO && aO.current.release(EO.lifted);
              const kO = OO(yO, bO.touchId);
              kO && bO.end(kO.lifted)
            },
            EO = () => {
              null !== wO.current && aO.current.release(!1), bO.end(!1)
            },
            kO = () => {
              "hidden" === document.visibilityState && EO()
            };
          document.addEventListener("touchstart", yO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", yO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", yO, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", yO, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", EO), document.addEventListener("visibilitychange", kO);
          const LO = (0, Ek.s)((OO => {
            let {
              keepsMovement: yO
            } = OO;
            yO || EO()
          }));
          return () => {
            LO(), document.removeEventListener("touchstart", yO, {
              capture: !0
            }), document.removeEventListener("touchmove", yO, {
              capture: !0
            }), document.removeEventListener("touchend", yO, {
              capture: !0
            }), document.removeEventListener("touchcancel", yO, {
              capture: !0
            }), window.removeEventListener("blur", EO), document.removeEventListener("visibilitychange", kO)
          }
        }), []), (0, LO.useEffect)((() => {
          const OO = dO.current,
            yO = OO => {
              OO.preventDefault()
            };
          return OO.addEventListener("touchstart", yO, {
            passive: !1
          }), () => {
            OO.removeEventListener("touchstart", yO)
          }
        }), []), (0, QO.jsxs)("div", {
          ref: dO,
          className: "JoystickZone",
          style: ZO && (jO > 0 || oO > 1 || xO().left > 0) ? {
            width: `max(35vw, calc(${JO+100*jO}vw + ${xO().left+wk.k+lO+24}px))`
          } : void 0,
          onTouchStart: function(OO) {
            const yO = Array.from(OO.changedTouches).filter((OO => {
              var yO;
              return null === (yO = dO.current) || void 0 === yO ? void 0 : yO.contains(OO.target)
            }));
            for (const kO of yO) {
              const OO = nk(kO.target);
              OO && bO.land(OO, kO)
            }
            const EO = yO.find((OO => null === nk(OO.target)));
            EO && null === wO.current && (wO.current = EO.identifier, WO(EO), AO(OO))
          },
          onTouchMove: AO,
          children: [(0, QO.jsx)("div", {
            ref: BO,
            className: "JoystickTouchLayer"
          }), (0, QO.jsxs)("div", {
            ref: HO,
            className: "Joystick",
            style: {
              width: 2 * lO + "px",
              height: 2 * lO + "px",
              transform: "pinned" === EO ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, QO.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * lO + "px",
                height: 2 * lO + "px"
              }
            }), zO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, QO.jsx)("circle", {
                  ref: DO,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, QO.jsxs)("div", {
                ref: UO,
                className: "AutorunTarget",
                children: [(0, QO.jsx)(uO.c, {
                  name: "lock"
                }), GO("settingsMenu:autoRun")]
              })]
            }), (0, QO.jsx)("div", {
              ref: hO,
              className: "JoystickKnob",
              style: {
                width: `${lO}px`,
                height: `${lO}px`
              }
            })]
          }), nO]
        })
    }
    const Dk = .35,
      Uk = .22;

    function Rk(OO) {
      if (OO < .1) return 0;
      if (OO < Dk) {
        const yO = (OO - .1) / (Dk - .1);
        return .06 + .16 * yO * yO
      }
      return OO < .85 ? Uk + .78 * (OO - Dk) / .5 : 1
    }
    var Kk = EO(41353);
    class ck extends WE {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(OO, yO) {
        this.start = {
          x: OO,
          y: yO
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(OO, yO, EO) {
        const kO = Math.hypot(OO - this.start.x, yO - this.start.y) <= 12;
        this.moved ||= !kO;
        const LO = null !== EO && yO < this.start.y - 12 && CE({
          clientX: OO,
          clientY: yO
        }, EO);
        this.hold(!this.moved, kO || LO)
      }
    }
    var Fk = EO(41358);

    function fk(OO, yO) {
      return null === yO ? null : RE(OO.nativeEvent.changedTouches, yO.id)
    }

    function Gk(OO) {
      let {
        lockable: yO
      } = OO;
      const {
        t: EO
      } = (0, fO.B)(), kO = (0, LO.useRef)(!1);
      (0, Kk.v)(uE.y.Jump, kO);
      const zO = (0, LO.useRef)(null),
        nO = (0, LO.useRef)(null),
        dO = (0, LO.useRef)(null),
        BO = (0, LO.useRef)(null),
        HO = (0, LO.useRef)(null),
        hO = (0, LO.useRef)(null),
        VO = (0, LO.useRef)(!1),
        tO = (OO, yO) => {
          kO.current = OO, (0, qE.y)(uE.y.Jump, OO, yO)
        },
        gO = function() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          kO.current && (zO.current && (0, Jy.g)(zO.current, !1), tO(!1, OO))
        },
        wO = Lk(yO, {
          create: OO => new ck(OO),
          elementRef: zO,
          ringRef: nO,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const OO = zO.current.getBoundingClientRect(),
              yO = dO.current.parentElement,
              EO = yO.getBoundingClientRect(),
              kO = {
                left: EO.left + yO.clientLeft,
                top: EO.top + yO.clientTop,
                right: EO.right - yO.clientLeft,
                bottom: EO.bottom - yO.clientTop
              };
            if (HO.current = XE(dO.current, kO, 16, aE(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Uy.b}`)), null === HO.current) return void wO.current.suspend();
            const LO = HO.current;
            hO.current = {
              left: Math.min(OO.left, LO.left),
              top: LO.top,
              right: Math.max(OO.right, LO.right),
              bottom: OO.bottom
            }, VO.current = null !== BO.current && CE({
              clientX: BO.current.x,
              clientY: BO.current.y
            }, LO)
          },
          onUnlocked: () => {
            null === BO.current && gO()
          }
        }),
        bO = OO => {
          var yO;
          BO.current = null, null === (yO = wO.current) || void 0 === yO || yO.cancel(), gO(OO)
        },
        DO = (0, Fk.e)((() => {
          bO()
        })),
        UO = OO => {
          const yO = BO.current;
          var EO;
          return null === yO ? null !== (EO = wO.current) && void 0 !== EO && EO.locked ? null : "lifted" : fk(OO, yO) ? "lifted" : KE(OO.nativeEvent.touches, yO.id) ? null : "dropped"
        };
      return (0, QO.jsxs)(Kk.e, {
        ref: zO,
        slot: Kk.i.Jump,
        className: "JumpKey",
        onTouchStart: OO => {
          DO.onTouchStart(OO), (0, Jy.g)(OO.currentTarget, !0), null === BO.current || KE(OO.nativeEvent.touches, BO.current.id) || bO();
          const yO = OO.changedTouches[0];
          var EO;
          null === BO.current && yO && (BO.current = {
            id: yO.identifier,
            x: yO.clientX,
            y: yO.clientY
          }, null === (EO = wO.current) || void 0 === EO || EO.press(yO.clientX, yO.clientY));
          kO.current || tO(!0, OO.nativeEvent)
        },
        onTouchMove: OO => {
          const yO = BO.current,
            EO = fk(OO, yO);
          if (!EO) return;
          const kO = wO.current;
          if (null === kO || void 0 === kO || kO.move(EO.clientX, EO.clientY, hO.current), null !== kO && void 0 !== kO && kO.offered) {
            const OO = CE(EO, HO.current);
            OO !== VO.current && (VO.current = OO, kO.target(OO))
          }
          yO.x = EO.clientX, yO.y = EO.clientY
        },
        onTouchEnd: OO => {
          var yO;
          DO.onTouchEnd(OO);
          const EO = UO(OO);
          null !== EO && ("dropped" !== EO ? (BO.current = null, null !== (yO = wO.current) && void 0 !== yO && yO.lift() ? (0, Jy.g)(OO.currentTarget, !1) : gO(OO.nativeEvent)) : bO(OO.nativeEvent))
        },
        onTouchCancel: OO => {
          DO.onTouchCancel(OO), null !== UO(OO) && bO(OO.nativeEvent)
        },
        children: [(0, QO.jsx)(uO.c, {
          name: "arrow-up-from-line"
        }), yO && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, QO.jsx)(uO.c, {
              name: "lock"
            })
          }), (0, QO.jsx)(yk, {
            ref: nO,
            className: "JumpLockRing"
          }), (0, QO.jsxs)("div", {
            ref: dO,
            className: "JumpLockTarget",
            children: [(0, QO.jsx)(uO.c, {
              name: "lock"
            }), EO("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var Zk = EO(2074);

    function vk(OO) {
      let {
        hidden: yO
      } = OO;
      const {
        t: EO
      } = (0, fO.B)(), kO = (0, cO.k)("useInventory"), zO = (0, LO.useRef)(null), nO = (0, LO.useRef)(null), dO = (0, LO.useRef)(null), BO = () => {
        var OO;
        const yO = dO.current;
        null !== yO && (dO.current = null, clearTimeout(yO.timer), yO.ring.cancel(), yO.stopWatching(), null === (OO = zO.current) || void 0 === OO || OO.classList.remove("DropKeyCharging"))
      }, HO = () => {
        BO(), zO.current && (0, Jy.g)(zO.current, !1)
      }, hO = OO => {
        null !== dO.current && dO.current.pointerId !== OO.pointerId || HO()
      };
      (0, WO.c)("hotbarSlotRequested", BO), (0, WO.c)("hotbarScrolled", BO);
      const VO = !1 !== kO;
      kk(VO, HO), (0, LO.useEffect)((() => {
        !yO && VO || HO()
      }), [yO, VO]), (0, LO.useEffect)((() => BO), []);
      const tO = (0, Fk.e)(HO, {
        pressesOnPointerDown: !0
      });
      return VO ? (0, QO.jsxs)(Kk.e, {
        ref: zO,
        slot: Kk.i.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": EO("touchKeys:drop"),
        ...tO,
        onPointerDown: OO => {
          (0, Jy.g)(OO.currentTarget, !0), "touch" !== OO.pointerType && (0, Zk.c)(OO.currentTarget, OO.pointerId), BO();
          const yO = OO.nativeEvent;
          if (!(0, qE.h)(uE.y.Drop, yO)) return;
          OO.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: EO
          } = yO, kO = OO => {
            OO.pointerId !== EO && HO()
          };
          window.addEventListener("pointerdown", kO, {
            capture: !0
          });
          let LO = () => {};
          if (null === gO.gameBridge.untilState("hotbar")) {
            const OO = gO.gameBridge.latest("hotbar").selectedSlot;
            LO = gO.gameBridge.subscribe("hotbar", (yO => {
              yO.selectedSlot !== OO && HO()
            }))
          }
          const {
            isTrusted: zO
          } = yO;
          dO.current = {
            pointerId: EO,
            ring: Ok(nO.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", kO, {
                capture: !0
              }), LO()
            },
            timer: setTimeout((() => {
              BO(), (0, qE.h)(uE.y.DropStack, {
                isTrusted: zO,
                timeStamp: performance.now()
              }) && PE.g.play("lockLocked")
            }), rE)
          }
        },
        onPointerUp: hO,
        onPointerCancel: hO,
        onPointerMove: OO => {
          null !== dO.current && (dO.current.pointerId !== OO.pointerId || CE(OO, OO.currentTarget.getBoundingClientRect()) || HO())
        },
        children: [(0, QO.jsx)(uO.c, {
          name: "hand-holding-box"
        }), (0, QO.jsx)(yk, {
          ref: nO,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Jk = EO(11812);

    function pk(OO) {
      let {
        atHome: yO
      } = OO;
      const {
        t: EO
      } = (0, fO.B)(), kO = (0, Jk.l)((0, cO.k)("runningSpeed"), (0, cO.k)("walkingSpeed")), zO = (0, ME.u)((0, Bk.f)().hudElements, "sprint"), dO = (0, BO.k)(Jk.c, (0, Jk.g)()), HO = (0, iy.d)();
      return (0, LO.useEffect)((() => {
        kO && !zO || (0, Jk.k)(!0)
      }), [kO, zO]), (0, LO.useEffect)((() => () => {
        (0, Jk.k)(!0)
      }), []), !kO || HO ? null : (0, QO.jsx)("div", {
        className: nO()("TouchSprintHit", {
          AtHome: yO
        }),
        role: "switch",
        "aria-checked": dO,
        "aria-label": EO("touchKeys:sprint"),
        [zk]: "",
        onClick: () => {
          (0, Jk.k)(!(0, Jk.g)())
        },
        children: (0, QO.jsx)("div", {
          className: nO()("TouchKey TouchSprintKey", {
            Lit: dO
          }),
          children: (0, QO.jsx)(uO.c, {
            name: dO ? "person-running" : "person-walking"
          })
        })
      })
    }
    const mk = new WeakMap;
    class jk {
      constructor(OO) {
        this.zones = OO, this.followed = new Map, this.onStart = OO => {
          if (this.releaseMissing(OO.touches), OO.target instanceof HTMLCanvasElement)
            for (let EO = 0; EO < OO.changedTouches.length; EO++) {
              var yO;
              const {
                identifier: kO,
                clientX: LO,
                clientY: zO
              } = OO.changedTouches[EO];
              this.release(kO);
              const nO = this.zones.hitZone(LO, zO);
              if (!nO) continue;
              const {
                key: dO
              } = nO;
              null === (yO = mk.get(dO)) || void 0 === yO || yO.cancel();
              const BO = {
                hit: nO.element,
                key: dO,
                x: nO.x,
                y: nO.y,
                reach: .6 * nO.radius
              };
              this.followed.set(kO, BO), (0, Jy.g)(nO.element, !0), sk(BO, LO, zO)
            }
        }, this.onMove = OO => {
          this.releaseMissing(OO.touches);
          for (let yO = 0; yO < OO.changedTouches.length; yO++) {
            const {
              identifier: EO,
              clientX: kO,
              clientY: LO
            } = OO.changedTouches[yO], zO = this.followed.get(EO);
            zO && sk(zO, kO, LO)
          }
        }, this.onEnd = OO => {
          for (let yO = 0; yO < OO.changedTouches.length; yO++) this.release(OO.changedTouches[yO].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const OO = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, OO), document.addEventListener("touchmove", this.onMove, OO), document.addEventListener("touchend", this.onEnd, OO), document.addEventListener("touchcancel", this.onEnd, OO), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(OO) {
        for (const yO of [...this.followed.keys()]) KE(OO, yO) || this.release(yO)
      }
      releaseAll() {
        for (const OO of [...this.followed.keys()]) this.release(OO)
      }
      release(OO) {
        const yO = this.followed.get(OO);
        if (!yO) return;
        this.followed.delete(OO);
        for (const LO of this.followed.values())
          if (LO.key === yO.key) return;
        (0, Jy.g)(yO.hit, !1);
        const {
          key: EO
        } = yO, kO = EO.style.translate;
        EO.style.translate = "", kO && mk.set(EO, EO.animate({
          translate: [kO, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function sk(OO, yO, EO) {
      let {
        key: kO,
        x: LO,
        y: zO,
        reach: nO
      } = OO;
      const dO = yO - LO,
        BO = EO - zO,
        HO = Math.min(1, nO / (Math.hypot(dO, BO) || 1));
      kO.style.translate = `${dO*HO}px ${BO*HO}px`
    }
    var ik = EO(1787),
      lk = EO(1631);
    const Tk = "threeFingerHintShown",
      uk = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let qk = 0,
      xk = !1;

    function Nk() {
      const OO = new Set;
      let yO = -1 / 0,
        EO = -1 / 0,
        kO = null,
        LO = 0;
      const zO = () => {
          OO.clear()
        },
        nO = zO => {
          if (zO.touches.length > 0) return;
          for (let yO = 0; yO < zO.changedTouches.length; yO++) OO.add(zO.changedTouches[yO].identifier);
          const nO = OO.size;
          if (nO < 3 || !(0, Ek.F)()) return;
          if (LO = nO, null !== kO) return;
          const dO = performance.now(),
            BO = yO >= dO - 200;
          kO = setTimeout((() => {
            if (kO = null, !(0, Ek.F)()) return;
            const OO = EO >= dO - 200 || document.hidden;
            ! function(OO, yO) {
              var EO;
              const kO = (0, HE.getOperatingSystem)();
              qk < 5 && (qk++, (0, ik.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === yO ? `${kO}:${OO}` : `${kO}:${OO}:${yO}`
              })), null === yO && (xk || !0 === FO.i.getItem(Tk) || (xk = !0, FO.i.setItem(Tk, !0), lk.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (EO = uk[kO]) && void 0 !== EO ? EO : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(LO, OO ? "hide" : BO ? "blur" : null)
          }), 500)
        },
        dO = () => {
          EO = performance.now()
        },
        BO = () => {
          yO = performance.now()
        },
        HO = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", zO, HO), document.addEventListener("touchcancel", nO, HO), document.addEventListener("visibilitychange", dO), window.addEventListener("blur", BO), window.addEventListener("resize", dO), window.addEventListener("orientationchange", dO), () => {
        document.removeEventListener("touchstart", zO, HO), document.removeEventListener("touchcancel", nO, HO), document.removeEventListener("visibilitychange", dO), window.removeEventListener("blur", BO), window.removeEventListener("resize", dO), window.removeEventListener("orientationchange", dO), null !== kO && clearTimeout(kO)
      }
    }
    const Ik = () => {
      const OO = (0, oy.l)(),
        yO = (0, SO.z)(),
        EO = (0, aO.d)();
      return OO || yO || EO
    };

    function Yk(OO) {
      (0, xE.r)(OO.x, OO.y), 0 === OO.x && 0 === OO.y || tO.l.Bh("stickMoved")
    }
    const Xk = (0, LO.memo)((function() {
        const OO = Ik(),
          yO = (0, iy.d)(),
          {
            joystickMode: EO,
            touchSpeedCurve: kO,
            autorun: zO
          } = (0, KO.r)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, LO.useEffect)((() => ((0, NE.f)(uE.z.TouchControls, uE.z.TouchControls), () => {
          (0, NE.f)(uE.z.TouchControls, 0), (0, xE.r)(0, 0)
        })), []), (0, LO.useEffect)(Nk, []), (0, QO.jsx)("div", {
          className: nO()("TouchMovementWrapper", {
            Hidden: OO,
            UnderInventory: yO
          }),
          "data-camera-keeper": "",
          children: (0, QO.jsx)(bk, {
            onMove: Yk,
            mode: EO,
            speedCurve: kO ? Rk : void 0,
            autorun: zO,
            keys: (0, QO.jsx)(pk, {
              atHome: !(0, wk.q)(EO)
            })
          })
        })
      })),
      ak = (0, LO.memo)((function() {
        const OO = Ik(),
          yO = (0, iy.d)(),
          EO = OO || yO,
          {
            clientEscMenuOptions: kO
          } = (0, KO.r)(["clientEscMenuOptions"]),
          zO = kO.touchActionButtons;
        (0, LO.useEffect)((() => new jk(xE.n).start()), []), (0, LO.useEffect)((() => {
          tO.l.Bh(wy.e)
        }), [EO]);
        const dO = (0, LO.useRef)(null),
          BO = (0, fy.j)(zO, dO);
        return (0, QO.jsxs)("div", {
          ref: dO,
          className: nO()("TouchComponentsButtons", {
            Hidden: EO
          }),
          "data-camera-keeper": "",
          children: [(0, QO.jsx)(Gk, {
            lockable: kO.jumpLock && !EO
          }), (0, QO.jsx)(kL, {
            hidden: EO,
            actionButtons: zO,
            contextSlots: BO
          }), (0, QO.jsx)(Ck, {}), (0, QO.jsx)(Pk, {}), (0, QO.jsx)(vk, {
            hidden: EO
          })]
        })
      }));

    function Ck() {
      const OO = (0, cO.k)("canCrouch"),
        yO = (0, WO.k)("crouching"),
        {
          keyRef: EO,
          handlers: kO
        } = (0, Kk.s)(uE.y.Crouch, !1 !== OO);
      return !1 === OO ? null : (0, QO.jsx)(Kk.e, {
        ref: EO,
        slot: Kk.i.Crouch,
        className: "CrouchKey",
        lit: yO,
        ...kO,
        children: (0, QO.jsx)(uO.c, {
          name: "arrow-down-to-line"
        })
      })
    }

    function Pk() {
      const {
        t: OO
      } = (0, fO.B)(), yO = (0, cO.k)("canUseZoomKey"), {
        keyRef: EO,
        handlers: kO
      } = (0, Kk.s)(uE.y.Zoom, !1 !== yO);
      return !1 === yO ? null : (0, QO.jsx)(Kk.e, {
        ref: EO,
        slot: Kk.i.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": OO("touchKeys:zoom"),
        ...kO,
        children: (0, QO.jsx)(uO.c, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const rk = [{
        icon: "arrows-rotate"
      }],
      Wk = [{
        icon: "Arrow"
      }],
      Ak = [{
        icon: "crosshairs"
      }],
      ek = [{
        icon: "swords"
      }],
      Sk = [{
        icon: "hand-back-point-up"
      }],
      Mk = [{
        icon: "Firecracker"
      }];

    function OL(OO, yO, EO, kO) {
      return {
        id: JSON.stringify(yO),
        render: LO => (0, QO.jsx)(LL, {
          code: OO,
          slot: LO,
          icon: yO,
          label: kO,
          hidden: EO
        })
      }
    }

    function yL(OO, yO) {
      return {
        id: "fly",
        render: EO => (0, QO.jsx)(EL, {
          slot: EO,
          flying: OO,
          label: yO
        })
      }
    }

    function EL(OO) {
      let {
        slot: yO,
        flying: EO,
        label: kO
      } = OO;
      return (0, QO.jsx)(Kk.e, {
        slot: yO,
        className: "FlyKey",
        lit: EO,
        label: kO,
        ...(0, Kk.o)(((OO, yO) => {
          (0, qE.y)(uE.y.Fly, OO, yO)
        })),
        children: (0, QO.jsx)(uO.c, {
          name: "feather-pointed"
        })
      })
    }

    function kL(OO) {
      var yO, EO, kO, LO, zO, nO;
      let {
        hidden: dO,
        actionButtons: BO,
        contextSlots: HO
      } = OO;
      const {
        t: hO
      } = (0, fO.B)(), {
        gun: VO,
        aimable: tO,
        chargeName: gO,
        dashName: wO
      } = (0, WO.k)("heldItemAim"), bO = (0, WO.k)("gliderBoostFuel"), {
        canFly: DO,
        flying: UO
      } = (0, WO.k)("flight"), RO = (0, cO.k)("touchscreenActionButton"), KO = (0, ME.u)((0, Bk.f)().hudElements, "extra"), FO = VO ? rk : RO, GO = tO ? {
        icon: Wk,
        label: hO("touchKeys:aim")
      } : null, ZO = null !== gO ? {
        icon: [{
          icon: gO
        }]
      } : null, vO = null !== wO ? {
        icon: [{
          icon: wO
        }],
        label: hO("touchKeys:dash"),
        zone: xE.d.Use
      } : null, JO = VO && GO ? {
        icon: ek,
        label: hO("touchKeys:fire")
      } : null, pO = null !== (yO = null !== (EO = null !== JO && void 0 !== JO ? JO : GO) && void 0 !== EO ? EO : ZO) && void 0 !== yO ? yO : vO, mO = null !== (kO = null === (LO = null !== (zO = null !== ZO && void 0 !== ZO ? ZO : GO) && void 0 !== zO ? zO : vO) || void 0 === LO ? void 0 : LO.icon) && void 0 !== kO ? kO : Sk, jO = [!BO && pO ? OL(null !== (nO = pO.zone) && void 0 !== nO ? nO : xE.d.Action2, pO.icon, dO, pO.label) : null, VO ? OL(xE.d.Action3, Ak, dO, hO("touchKeys:scope")) : null, DO ? yL(UO, hO("touchKeys:fly")) : null];
      return (0, QO.jsxs)(QO.Fragment, {
        children: [FO && (0, QO.jsx)(LL, {
          code: xE.d.Action1,
          slot: Kk.i.Game,
          icon: FO,
          label: VO ? hO("touchKeys:reload") : void 0,
          hidden: dO
        }, JSON.stringify(FO)), BO && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(LL, {
            code: xE.d.Attack,
            slot: Kk.i.Attack,
            icon: ek,
            name: hO("touchKeys:attack"),
            hidden: dO
          }), (!VO || KO) && (0, QO.jsx)(LL, {
            code: xE.d.Use,
            slot: Kk.i.Use,
            icon: mO,
            name: hO("touchKeys:use"),
            hidden: dO
          })]
        }), (0, Kk.m)(jO, HO), bO > 0 && (0, QO.jsx)(LL, {
          code: xE.d.Boost,
          slot: Kk.i.Context,
          className: "BoostKey",
          icon: Mk,
          label: hO("touchKeys:boost", {
            fuel: bO > 99 ? "99+" : bO
          }),
          hidden: dO
        })]
      })
    }

    function LL(OO) {
      let {
        code: yO,
        slot: EO,
        icon: kO,
        label: LO,
        name: zO,
        hidden: dO,
        className: BO
      } = OO;
      const hO = (0, Kk.x)(yO, dO);
      return (0, QO.jsx)(Kk.e, {
        ref: hO,
        slot: EO,
        className: nO()("TouchActionKey", BO),
        canvasZone: !0,
        label: LO,
        role: void 0 !== zO ? "img" : void 0,
        "aria-label": zO,
        children: (0, QO.jsx)(HO.b, {
          text: kO
        })
      })
    }
    var zL = EO(3829),
      nL = EO(1048),
      dL = EO(41166),
      BL = EO(1295),
      HL = EO.n(BL);

    function QL(OO) {
      return "string" === typeof OO ? OO : "str" in OO && "string" === typeof OO.str ? OO.str : null
    }

    function hL(OO) {
      let yO = null,
        EO = !1;
      for (let zO = 0; zO < OO.length; zO++) {
        const nO = QL(OO[zO]);
        if (null === nO) continue;
        const dO = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(nO);
        if (null !== yO || null === dO && /\d/.test(nO)) return null;
        if (null !== dO && (EO || dO[1].includes("+"))) {
          var kO, LO;
          const OO = null !== (kO = null === (LO = dO[3]) || void 0 === LO ? void 0 : LO.length) && void 0 !== kO ? kO : 0;
          yO = {
            part: zO,
            before: dO[1],
            amount: Number(0 === OO ? dO[2] : `${dO[2]}.${dO[3]}`),
            decimals: OO
          }
        }
        EO ||= nO.includes("+")
      }
      return yO
    }

    function VL(OO) {
      return "string" === typeof OO ? "" : {
        ...OO,
        str: ""
      }
    }

    function tL(OO, yO) {
      const EO = hL(OO),
        kO = hL(yO);
      if (null === EO || null === kO || OO.length !== yO.length || EO.part !== kO.part || EO.before !== kO.before) return null;
      if (!OO.every(((OO, kO) => kO === EO.part ? HL()(VL(OO), VL(yO[kO])) : HL()(OO, yO[kO])))) return null;
      const LO = Math.max(EO.decimals, kO.decimals);
      if (LO > 20) return null;
      const zO = (EO.amount + kO.amount).toFixed(LO);
      if (Number(zO) > Number.MAX_SAFE_INTEGER) return null;
      const nO = `${EO.before}${0===LO?zO:zO.replace(/\.?0+$/,"")} XP`;
      return OO.map(((OO, yO) => yO !== EO.part ? OO : "string" === typeof OO ? nO : {
        ...OO,
        str: nO
      }))
    }

    function gL(OO) {
      return null !== hL(OO)
    }
    const wL = (0, LO.memo)((function() {
      (0, JO.c)();
      const OO = (0, LO.useRef)([]),
        yO = (0, NO.d)(),
        EO = (0, LO.useRef)(0),
        kO = (0, LO.useRef)(0),
        zO = (0, LO.useRef)([]),
        nO = (0, LO.useRef)(null);

      function dO(yO) {
        OO.current = OO.current.filter((OO => OO.id !== yO))
      }

      function hO(EO, kO, LO, zO, nO) {
        if (nO && gL(EO)) {
          const yO = OO.current.filter((OO => OO.isMessage && gL(OO.content)));
          yO.length >= 6 && (clearTimeout(yO[0].removeTimeout), dO(yO[0].id))
        }
        const BO = (0, nL.g)(),
          HO = setTimeout((() => {
            dO(BO), yO()
          }), zO);
        gO.gameBridge.send("recordFlyingMiddleText", {
          content: EO,
          jO: kO,
          angle: LO,
          sO: zO
        }), OO.current.push({
          id: BO,
          content: EO,
          jO: kO,
          sO: zO,
          removeTimeout: HO,
          angle: LO,
          isMessage: nO
        }), yO()
      }
      return (0, WO.c)("shotDamageToShow", (OO => {
        let {
          damage: yO,
          wasCrit: EO,
          distance: kO
        } = OO;
        const LO = -Math.PI / 4 + Math.random() * Math.PI / 2;
        hO(EO ? [{
          str: yO.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [yO.toString()], kO, LO, 1e3, !1)
      })), (0, BO.g)("flyingMiddleMessage", (OO => {
        let {
          content: yO,
          jO: LO,
          sO: dO
        } = OO, BO = !1;
        for (let EO = zO.current.length - 1; EO >= 0 && !BO; EO--) {
          const OO = zO.current[EO],
            kO = OO.jO === LO && OO.sO === dO ? tL(OO.content, yO) : null;
          null !== kO && (OO.content = kO, BO = !0)
        }
        BO || zO.current.push({
          content: yO,
          jO: LO,
          sO: dO
        });
        const HO = () => {
          const {
            content: OO,
            jO: yO,
            sO: LO
          } = zO.current.shift(), nO = function(OO) {
            const yO = -Math.PI / 4,
              EO = Math.PI / 4,
              kO = EO - yO,
              LO = (1 + Math.sqrt(5)) / 2,
              zO = 2 * Math.PI / (LO * LO);
            let nO = OO + zO;
            for (; nO > EO;) nO -= kO;
            for (; nO < yO;) nO += kO;
            const dO = Math.PI / 6;
            if (Math.abs(nO - OO) < dO) {
              nO = OO + (Math.sign(nO - OO) || 1) * dO, nO > EO && (nO = OO - dO), nO < yO && (nO = OO + dO)
            }
            return nO
          }(kO.current);
          kO.current = nO, EO.current = Date.now(), hO(OO, yO, nO, LO, !0)
        };
        if (!nO.current) {
          const OO = () => {
            zO.current.length > 0 && HO(), 0 === zO.current.length && (clearInterval(nO.current), nO.current = null)
          };
          nO.current = setInterval(OO, 200), EO.current + 200 < Date.now() && OO()
        }
        for (; zO.current.length > 4;) HO()
      })), (0, BO.g)("forceFlyingMiddleMessage", (OO => {
        let {
          content: yO,
          jO: EO,
          angle: kO,
          sO: LO
        } = OO;
        hO(yO, EO, kO, LO, !0)
      })), (0, LO.useEffect)((() => () => {
        clearInterval(nO.current), nO.current = null;
        for (const yO of OO.current) clearTimeout(yO.removeTimeout)
      }), []), (0, dL.e)(OO.current.some((OO => OO.isMessage))), (0, QO.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: OO.current.map((OO => {
          const {
            id: yO,
            content: EO,
            jO: kO,
            sO: LO,
            angle: zO
          } = OO;
          return OO.pos || (OO.pos = function(OO, yO) {
            const EO = 50 / (OO ** .7 * .35);
            return {
              x: EO * Math.sin(yO),
              y: -EO * Math.cos(yO)
            }
          }(kO, zO)), (0, QO.jsx)(bL, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: LO,
            enterActiveStyle: {
              transform: `translate(${OO.pos.x}vw, ${OO.pos.y}vh)`,
              transition: `transform ${LO}ms ease-out`
            },
            children: (0, QO.jsx)("div", {
              children: (0, QO.jsx)(HO.b, {
                text: EO
              })
            })
          }, yO)
        }))
      })
    }));

    function bL(OO) {
      let {
        children: yO,
        className: EO,
        classNames: kO,
        timeout: zO,
        enterActiveStyle: nO
      } = OO;
      const [dO, BO] = (0, LO.useState)(!1), [HO, hO] = (0, LO.useState)(!1), VO = (0, LO.useRef)(null);
      return (0, LO.useEffect)((() => {
        BO(!0)
      }), []), (0, QO.jsx)(zL.c, {
        className: EO,
        classNames: kO || EO,
        in: dO,
        timeout: zO,
        nodeRef: VO,
        onEntering: () => {
          hO(!0)
        },
        children: (0, LO.cloneElement)(yO, {
          ref: VO,
          style: HO && nO || void 0
        })
      })
    }
    var DL = EO(41363);

    function UL() {
      const OO = (0, WO.k)("health");
      return (0, QO.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, QO.jsx)(DL.c, {
          placement: "statBars"
        }), (0, QO.jsx)(RL, {
          actualValue: OO.shield,
          maxValue: OO.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, QO.jsx)(RL, {
          actualValue: OO.health,
          maxValue: OO.maxHealth,
          icon: "heart",
          className: "HealthBar"
        })]
      })
    }

    function RL(OO) {
      let {
        actualValue: yO,
        maxValue: EO,
        hideAtValue: kO,
        icon: LO,
        className: zO
      } = OO;
      return (0, JO.e)(), null === yO || null === EO || yO === kO || EO === kO ? null : (0, QO.jsx)("div", {
        className: "BottomScreenStatBarWrapper",
        children: (0, QO.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, QO.jsx)("div", {
            className: `BottomScreenStatBar ${zO}`,
            style: {
              transform: `scaleX(${Math.max(yO/EO,0)})`,
              transformOrigin: "left center"
            }
          }), (0, QO.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, QO.jsx)(uO.c, {
              name: LO
            }), ` ${Math.ceil(yO)}/${EO}`]
          })]
        })
      })
    }
    var KL = EO(38069),
      cL = EO(6501),
      FL = EO(109),
      fL = EO(1431),
      GL = EO(5303),
      ZL = EO(1768),
      vL = EO(1603),
      JL = EO(5922),
      pL = EO(3230),
      mL = EO(2463),
      jL = EO(2772),
      sL = EO(111),
      oL = EO(6040),
      iL = EO(741);

    function lL(OO, yO) {
      let {
        shownName: EO,
        lifeformType: kO
      } = OO;
      return null !== EO ? EO : null !== kO ? yO(`lifeform:${(0,CO.ud)(kO)}`) : null
    }
    var TL = EO(4960),
      uL = EO(4978),
      qL = EO(6138),
      xL = EO(4833),
      NL = EO(4849),
      IL = EO(38327),
      YL = EO(4794);

    function XL(OO) {
      let {
        config: yO,
        track: EO,
        xp: kO,
        tileState: LO
      } = OO;
      const {
        t: zO
      } = (0, fO.B)(), dO = (0, UO.d)().userContext.getOwnedCosmeticPacks(), BO = (0, xL.l)(yO, kO), HO = (0, xL.p)(yO, kO), hO = BO < yO.tierCount ? BO + 1 : null, VO = Math.min(4, yO.tierCount), tO = Math.max(1, Math.min(BO - 1, yO.tierCount - VO + 1)), gO = null !== hO ? hO - tO : BO - tO, wO = null !== hO && hO > tO ? hO - tO : gO + 1, bO = HO.xpForNextTier - HO.xpIntoTier, DO = HO.xpForNextTier > 0 ? HO.xpIntoTier / HO.xpForNextTier : 1, RO = {
        "--road-cols": VO,
        "--road-fill": gO,
        "--road-chip": wO
      }, KO = [];
      for (let nO = 0; nO < VO; nO++) KO.push(tO + nO);
      return (0, QO.jsxs)("div", {
        className: "SeasonPassRoad",
        style: RO,
        children: [(0, QO.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, QO.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, QO.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), KO.map((OO => (0, QO.jsxs)("div", {
            className: nO()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: OO === hO,
              SeasonPassRoadColumnAhead: null !== hO && OO > hO
            }),
            children: [(0, QO.jsx)(NL.f, {
              reward: (0, xL.f)(yO, {
                tier: OO,
                track: EO
              }),
              tileState: LO(OO),
              track: EO,
              size: "small",
              ownedSuperGems: (0, YL.j)(yO, {
                tier: OO,
                track: EO
              }, dO)
            }), (0, QO.jsx)(IL.e, {
              tier: OO,
              state: OO === hO ? "earning" : OO <= BO ? "reached" : "locked",
              progress: DO,
              size: "small"
            })]
          }, OO))), null !== hO && (0, QO.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: zO("seasonPass:xpToGo", {
              xp: bO
            })
          })]
        }), tO + VO - 1 < yO.tierCount && (0, QO.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", yO.tierCount]
        })]
      })
    }
    var aL = EO(4819);
    const CL = (0, LO.memo)((function() {
      const {
        t: OO
      } = (0, fO.B)(), yO = (0, qL.c)(), EO = (0, uL.i)("listen");
      if (null === yO || yO.seasonPassRoomXp <= 0) return null;
      const kO = "loaded" === EO.status ? EO.view : null,
        LO = kO ? kO.config : (0, aL.d)(),
        zO = uL.e.getProvisionalXp(yO),
        nO = yO.seasonPassLifeXp > 0 ? OO("seasonPass:xpThisLife", {
          xp: yO.seasonPassLifeXp
        }) : OO("seasonPass:xpSinceJoined", {
          xp: yO.seasonPassRoomXp
        }),
        dO = kO ? (0, TL.k)(kO) : null;
      return (0, QO.jsxs)(fL.b, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, QO.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [nO, dO && (0, QO.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, QO.jsx)(uO.c, {
              name: "angles-up"
            }), " ", OO("seasonPass:xpBoostMultiplier", {
              multiplier: dO.multiplier
            })]
          })]
        }), LO && null !== zO && (0, QO.jsx)(PL, {
          config: LO,
          view: kO,
          xp: zO
        })]
      })
    }));

    function PL(OO) {
      var yO;
      let {
        config: EO,
        view: kO,
        xp: LO
      } = OO;
      const zO = null !== kO && void 0 !== kO && kO.state.hasHyperRank ? "hyper" : "free",
        nO = kO ? {
          ...kO.state,
          xp: Math.max(LO, kO.state.xp)
        } : null;
      return (0, QO.jsx)(XL, {
        config: EO,
        track: zO,
        xp: null !== (yO = null === nO || void 0 === nO ? void 0 : nO.xp) && void 0 !== yO ? yO : LO,
        tileState: OO => nO ? (0, TL.p)(EO, nO, {
          tier: OO,
          track: zO
        }) : "locked"
      })
    }
    var rL = EO(5934),
      WL = EO(5939),
      AL = EO(5555),
      eL = EO(6175);

    function SL() {
      const {
        isUiHiddenByPostMatch: OO
      } = (0, KO.r)(["isUiHiddenByPostMatch"]), yO = !0 === (0, eL.j)();
      return OO && yO && (0, AL.m)()
    }
    var ML = EO(41371);
    const Oz = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      yz = (0, LO.memo)((function() {
        var OO, yO;
        const EO = (0, JO.c)(),
          kO = (0, wO.useNavigatePreserveSearch)(),
          {
            t: zO
          } = (0, fO.B)(),
          {
            loadingOverlayVisible: dO
          } = (0, KO.r)(["loadingOverlayVisible"]),
          HO = (0, SO.x)(),
          [hO, VO] = (0, LO.useState)(!1),
          [tO, bO] = (0, LO.useState)(!0),
          [DO, UO] = (0, LO.useState)(null),
          RO = (0, NO.d)();
        (0, BO.g)(jy.c, RO);
        const FO = (0, jy.v)(),
          GO = (0, jy.p)(),
          ZO = (0, ML.c)(),
          vO = (0, cO.k)("respawnButtonText"),
          pO = (0, cO.k)("usePlayAgainButton"),
          mO = (0, cO.k)("useRespawnButton"),
          {
            gameNameWithVariation: jO
          } = (0, WO.k)("connectedGame"),
          sO = (0, LO.useRef)(mL.e.get("secsToRespawn")),
          oO = (0, LO.useRef)(gO.gameBridge.latest("localPlayerAlive")),
          iO = (0, LO.useRef)(mL.e.get("secsToRespawn")),
          lO = (0, LO.useRef)(mL.e.get("autoRespawn")),
          TO = (0, LO.useRef)(null);
        (0, LO.useEffect)((() => () => {
          clearInterval(TO.current)
        }), []);
        const qO = (0, LO.useRef)(0),
          xO = (0, LO.useRef)(0),
          [IO, YO] = (0, LO.useState)(!1),
          XO = (0, LO.useRef)(null),
          aO = (0, LO.useRef)(null),
          CO = (0, LO.useRef)(null);
        (0, cO.h)("secsToRespawn", (OO => {
          console.log("Received new secsToRespawn with", OO, "and current canRespawn value of ", lO.current), iO.current = OO, eO()
        })), (0, cO.h)("autoRespawn", (OO => {
          console.log("Received autorespawn", OO, "current canRespawn value of ", sO.current), lO.current = OO, eO()
        }));
        const PO = OO => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", OO), OO || qO.current++, oO.current = OO, eO()
        };
        (0, WO.c)("localPlayerAliveSet", PO), (0, BO.g)(pL.C, (OO => {
          "connected" === OO && !oO.current && lO.current && sO.current <= 0 && (xO.current = 0, MO())
        })), (0, LO.useEffect)((() => {
          const OO = gO.gameBridge.latest("localPlayerAlive");
          OO === oO.current ? (console.log("Updating respawn component from initial mount"), eO()) : PO(OO)
        }), []), (0, LO.useEffect)((() => {
          if (hO) return KO.e.set({
            deathScreenShown: !0
          }), () => {
            KO.e.set({
              deathScreenShown: !1
            })
          }
        }), [hO]), (0, LO.useEffect)((() => {
          if (hO) {
            YO(!1);
            const OO = setTimeout((() => {
              YO(!0)
            }), 600);
            return () => {
              clearTimeout(OO)
            }
          }
          return () => {}
        }), [hO]);
        (0, WO.c)("kill", (OO => {
          let {
            killer: yO,
            victim: EO,
            withItem: kO
          } = OO;
          if (!EO.local) return;
          const LO = ((OO, yO) => {
            if (OO.local) {
              const OO = Oz[yO];
              return OO ? zO(OO) : null
            }
            const EO = lL(OO, zO);
            return EO ? zO("respawnPage:killedBy", {
              name: EO
            }) : null
          })(yO, kO);
          LO && UO({
            text: LO,
            deathCount: oO.current ? qO.current + 1 : qO.current
          })
        }));
        const rO = () => {
            hO && lO.current && oO.current && IO && VO(!1)
          },
          AO = hO && lO.current && oO.current && IO && !dO;
        (0, BO.g)("usedKeyboard", (() => {
          rO()
        })), (0, WL.e)("respawn", AO, rO);
        const eO = () => {
            bO(iO.current >= 3 || !lO.current), oO.current ? (clearInterval(TO.current), TO.current = null, lO.current && !(0, jy.h)() ? RO() : VO(!1)) : (VO(!0), sO.current = iO.current, RO(), console.log("Running respawn stats updated", lO.current, sO.current), lO.current && sO.current <= 0 && MO(), clearInterval(TO.current), sO.current > 0 && (TO.current = setInterval((() => {
              sO.current = Math.max(sO.current - 1, 0), RO(), sO.current <= 0 && (clearInterval(TO.current), TO.current = null, mL.e.get("autoRespawn") && MO())
            }), 1e3)))
          },
          MO = () => {
            if (Date.now() - xO.current > 1e3) {
              const OO = () => {
                gO.gameBridge.send("respawn", null), xO.current = Date.now()
              };
              mL.e.get("autoRespawn") ? OO() : (0, vL.hb)((() => {
                OO()
              }), "video_respawn")
            }
          },
          Oy = (0, LO.useMemo)((() => {
            var OO;
            return null === (OO = (0, sL.p)(jO)) || void 0 === OO ? void 0 : OO.otherGameLinksOnRespawnPage
          }), [jO]),
          yy = 0 === sO.current,
          Ey = (null === DO || void 0 === DO ? void 0 : DO.deathCount) === qO.current ? DO.text : null,
          ky = SL(),
          Ly = !1 === (0, eL.j)(),
          zy = null === (0, cO.k)("postMatchReport"),
          [ny, dy] = (0, LO.useState)(!1),
          [By, Hy] = (0, LO.useState)(ky);
        By !== ky ? (Hy(ky), dy(!ky && zy)) : ny && hO && dy(!1), (0, LO.useEffect)((() => {
          if (!ny) return;
          const OO = setTimeout((() => {
            dy(!1)
          }), 3e3);
          return () => {
            clearTimeout(OO)
          }
        }), [ny]);
        const Qy = ky || ny && !hO,
          hy = (hO && tO || Qy) && !dO,
          Vy = function(OO, yO) {
            const {
              isUiHiddenByPostMatch: EO
            } = (0, KO.r)(["isUiHiddenByPostMatch"]), kO = SL(), [zO, nO] = (0, LO.useState)(!1), [dO, BO] = (0, LO.useState)(!1);
            !zO && OO && kO && nO(!0), !dO || zO && !EO ? zO && dO && !OO && nO(!1) : BO(!1);
            const HO = zO && !EO && !dO && !yO;
            return (0, LO.useEffect)((() => {
              if (!HO) return;
              const OO = setTimeout((() => {
                BO(!0)
              }), 1e4);
              return () => {
                clearTimeout(OO)
              }
            }), [HO]), zO
          }(hy, dO),
          ty = HO && AO && null !== (OO = null === (yO = (0, ey.h)()) || void 0 === yO ? void 0 : yO.getBoundButton("menuConfirm")) && void 0 !== OO ? OO : null,
          gy = (OO, yO) => zO("respawnPage:actionInSeconds", {
            action: OO,
            seconds: yO
          }),
          wy = OO => yy ? OO : gy(OO, sO.current),
          by = OO => {
            const yO = iO.current;
            return (0, QO.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": yO > 0 ? gy(OO, yO) : OO,
              children: (0, QO.jsx)("span", {
                children: wy(OO)
              })
            })
          },
          Dy = (0, QO.jsxs)(QO.Fragment, {
            children: [null === ty && (oO.current ? zO("respawnPage:pressAnywhereToContinue") : yy ? zO("respawnPage:respawning") : wy(zO("general:respawn"))), null !== ty && (0, QO.jsx)(rL.c, {
              text: zO("controller:screensPressToContinue", {
                button: rL.e
              }),
              glyph: ty,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, QO.jsx)(KL.c, {
          showing: hO,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, QO.jsx)(JL.b, {
            show: hO || Qy,
            className: nO()({
              RespawnFramingPostMatch: Qy,
              RespawnBannerTail: Qy && !ky,
              RespawnOverGameResults: Ly
            }),
            "data-holds-camera-keeper": "",
            children: (0, QO.jsxs)(cL.e, {
              close: () => {
                VO(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: lO.current || dO ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, iL.is99NightsCrazyGamesBundle)() && (0, QO.jsx)(ZL.c, {
                onClick: jL.c,
                children: zO("homePage:backToGames")
              }), (0, QO.jsxs)("div", {
                className: "RespawnContainer",
                onClick: rO,
                children: [(0, QO.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, QO.jsx)("div", {
                    ref: aO,
                    className: "RespawnSideSquareBannerDiv",
                    children: EO[0] > 925 && (0, AL.m)() && (0, QO.jsx)(GL.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: aO
                      },
                      showing: hy,
                      keepsAd: Vy,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, QO.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, QO.jsxs)(fL.b, {
                      level: 3,
                      surface: "page",
                      className: nO()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: HO
                      }),
                      children: [lO.current && (null === FO || void 0 === FO ? void 0 : FO({
                        secondsLeft: sO.current,
                        totalSeconds: iO.current,
                        alive: oO.current,
                        showing: hO,
                        status: Dy
                      })), lO.current && !FO && (0, QO.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, QO.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, QO.jsx)(uO.c, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), zO("respawnPage:youDied")]
                        }), (0, QO.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Dy
                        }), Ey && (0, QO.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: Ey
                        })]
                      }), !lO.current && (Uy = (0, QO.jsxs)(QO.Fragment, {
                        children: [(0, QO.jsxs)("div", {
                          className: nO()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !Oy
                          }),
                          children: [pO && (0, QO.jsx)(ZL.j, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: ZO,
                            disabled: !yy || !IO,
                            touchPressOn: "pointerup",
                            children: by(zO("respawnPage:playAgain"))
                          }), mO && (0, QO.jsx)(ZL.d, {
                            className: "RespawnPageButton",
                            onClick: MO,
                            padDefaultFocus: !pO,
                            padBack: "sessionBasedGame:stayInLobby" === vO,
                            disabled: !yy || !IO,
                            touchPressOn: "pointerup",
                            children: by(zO(vO))
                          }), !(0, iL.is99NightsCrazyGamesBundle)() && (0, QO.jsx)(ZL.N, {
                            className: "RespawnPageButton",
                            onClick: jL.c,
                            disabled: !yy || !IO,
                            touchPressOn: "pointerup",
                            children: by(zO("respawnPage:exitGame"))
                          })]
                        }), Oy && (0, QO.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, QO.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: zO("respawnPage:orTry")
                          }), (0, QO.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: Oy.map((OO => (0, QO.jsx)(oL.d, {
                              source: {
                                type: "game",
                                gameNameWithVariation: OO
                              },
                              disabled: !yy || !IO,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, KO.n)("inGameReplay"), kO((0, FL.b)(OO))
                              }
                            }, OO)))
                          })]
                        })]
                      }), GO ? GO(Uy, hO) : Uy), hO && (0, QO.jsx)(CL, {})]
                    })
                  }), (0, QO.jsx)("div", {
                    ref: CO,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, QO.jsx)("div", {
                  ref: XO,
                  className: "RespawnBottom",
                  children: (0, AL.m)() && (0, QO.jsx)(GL.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: XO
                    },
                    showing: hy,
                    keepsAd: Vy,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var Uy
      }));

    function Ez(OO) {
      let {
        children: yO
      } = OO;
      return (0, WO.h)("connectedGame", (OO => OO.replay)) ? null : (0, LO.createElement)(LO.Fragment, null, yO)
    }
    var kz = EO(38378),
      Lz = EO(4618),
      zz = EO(41379),
      nz = EO(41385),
      dz = EO(4028),
      Bz = EO(41393),
      Hz = EO(6556);

    function Qz(OO) {
      let {
        view: yO
      } = OO;
      const EO = (0, WO.k)("players"),
        kO = yO.advanced,
        [zO, dO] = (0, LO.useState)((() => new Set)),
        BO = yO.groups.flatMap((OO => OO.rows)),
        hO = (0, LO.useRef)(null),
        {
          after: VO
        } = (0, Hz.f)(hO, "x");
      return (0, QO.jsx)("div", {
        ref: hO,
        className: nO()("PostMatchAdvanced", {
          MoreRight: VO
        }),
        children: (0, QO.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, QO.jsx)("thead", {
            children: (0, QO.jsxs)("tr", {
              children: [(0, QO.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), BO.map((OO => {
                var yO;
                const kO = (0, zz.n)(OO, EO.byId);
                return (0, QO.jsxs)("th", {
                  className: nO()("PostMatchAdvancedPlayer", {
                    IsLocal: OO.isLocal,
                    Left: !0 === OO.left
                  }),
                  style: {
                    "--teamColour": null !== (yO = OO.colour) && void 0 !== yO ? yO : void 0
                  },
                  children: [(0, QO.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: kO && (0, QO.jsx)(dz.d, {
                      cosmetics: kO
                    })
                  }), (0, QO.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: OO.name
                  }), (0, QO.jsx)(nz.c, {
                    row: OO
                  }), (0, QO.jsx)(nz.d, {
                    row: OO
                  })]
                }, OO.index)
              }))]
            })
          }), (0, QO.jsx)("tbody", {
            children: kO.map((OO => {
              const yO = zO.has(OO.key);
              return (0, QO.jsxs)(LO.Fragment, {
                children: [(0, QO.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, QO.jsx)("th", {
                    colSpan: BO.length + 1,
                    children: (0, QO.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !yO,
                      onClick: () => {
                        const EO = new Set(zO);
                        yO ? EO.delete(OO.key) : EO.add(OO.key), dO(EO)
                      },
                      children: [(0, QO.jsx)(uO.c, {
                        name: "angle-down",
                        className: nO()("PostMatchAdvancedChevron", {
                          Folded: yO
                        })
                      }), (0, QO.jsx)(HO.b, {
                        text: OO.label
                      })]
                    })
                  })
                }), !yO && OO.columns.map((OO => (0, QO.jsxs)("tr", {
                  children: [(0, QO.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, QO.jsx)(Bz.d, {
                      column: OO
                    })
                  }), BO.map((yO => {
                    var EO;
                    return (0, QO.jsx)("td", {
                      className: nO()({
                        IsLocal: yO.isLocal,
                        Left: !0 === yO.left
                      }),
                      children: (null !== (EO = yO.stats[OO.key]) && void 0 !== EO ? EO : 0).toLocaleString()
                    }, yO.index)
                  }))]
                }, OO.key)))]
              }, OO.key)
            }))
          })]
        })
      })
    }
    var hz = EO(41397),
      Vz = EO(38411);
    const tz = (0, LO.lazy)((() => (0, Lz.e)(Promise.all([EO.e(308), EO.e(307)]).then((() => EO(54414))), (OO => OO.PostMatchWinners)))),
      gz = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      wz = (0, LO.memo)((function() {
        var OO;
        const yO = (0, cO.k)("postMatchReport"),
          EO = (0, kz.b)(),
          kO = !0 === (0, eL.j)() && !EO,
          [zO, nO] = (0, LO.useState)(null),
          {
            isUiHidden: dO
          } = (0, KO.r)(["isUiHidden"]),
          BO = null !== yO && kO && zO !== yO.matchKey && !dO,
          HO = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.matchKey) && void 0 !== OO ? OO : null,
          hO = (0, LO.useRef)({
            key: null,
            at: 0
          });
        return null !== HO && hO.current.key !== HO && (hO.current = {
          key: HO,
          at: performance.now()
        }), (0, LO.useEffect)((() => {
          null === HO ? (0, eL.f)() : (0, eL.c)(HO)
        }), [HO]), (0, Vz.m)(BO), (0, Vz.b)(BO), (0, QO.jsx)(KL.c, {
          showing: BO,
          globallyUniqueKey: "PostMatchScreen",
          children: BO && null !== yO && (0, QO.jsx)(bz, {
            Dh: yO,
            arrivedAt: hO.current.at,
            close: () => {
              nO(yO.matchKey)
            }
          }, yO.matchKey)
        })
      }));

    function bz(OO) {
      let {
        Dh: yO,
        arrivedAt: EO,
        close: kO
      } = OO;
      const zO = (0, WO.k)("players"),
        dO = (0, LO.useMemo)((() => {
          var OO;
          return (0, zz.e)(yO, null !== (OO = zO.localId) && void 0 !== OO ? OO : null)
        }), [yO, zO.localId]),
        BO = (0, hz.j)(EO + 1e3 * yO.secsUntilLobby),
        [HO] = (0, LO.useState)((() => performance.now())),
        hO = (0, Vz.k)(HO),
        [VO, tO] = (0, LO.useState)(!1),
        gO = dO.advanced.length > 0,
        wO = SL(),
        bO = function() {
          const [OO] = (0, JO.c)();
          return OO > 925
        }(),
        {
          isTouchScreen: DO
        } = (0, KO.r)(["isTouchScreen"]),
        UO = dO.winners.length > 0 && !VO;
      return (0, QO.jsx)(cL.e, {
        close: kO,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: nO()("PostMatchScreen", `Result-${dO.result}`, {
          WithBanners: wO,
          WithSideBanner: wO && bO,
          TouchScreen: DO
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, QO.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, QO.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, QO.jsx)(Uz, {
              view: dO
            }), UO && (0, QO.jsx)(LO.Suspense, {
              fallback: null,
              children: (0, QO.jsx)(tz, {
                view: dO
              })
            }), (0, QO.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: [(0, QO.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: (0, QO.jsx)(Dz, {
                  seconds: BO
                })
              }), (0, QO.jsx)(Kz, {
                enabled: hO,
                close: kO,
                advancedToggle: gO ? {
                  open: VO,
                  toggle: () => {
                    tO(!VO)
                  }
                } : null
              })]
            })]
          }), (0, QO.jsxs)("div", {
            className: "PostMatchBody",
            children: [VO && (0, QO.jsx)(Qz, {
              view: dO
            }), !VO && yO.columns.length > 0 && (0, QO.jsx)(nz.h, {
              view: dO
            })]
          })]
        })
      })
    }

    function Dz(OO) {
      let {
        seconds: yO
      } = OO;
      const {
        t: EO
      } = (0, fO.B)();
      return (0, QO.jsx)(QO.Fragment, {
        children: EO("postMatch:nextGameIn", {
          seconds: String(yO)
        })
      })
    }

    function Uz(OO) {
      var yO;
      let {
        view: EO
      } = OO;
      const {
        t: kO
      } = (0, fO.B)(), {
        Dh: LO,
        result: zO
      } = EO, nO = EO.winningGroup;
      return (0, QO.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, QO.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: kO(gz[zO])
        }), (0, QO.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== LO.headline && (0, QO.jsx)(HO.b, {
            text: LO.headline
          }), null === LO.headline && void 0 !== nO && (0, QO.jsxs)("span", {
            children: [(0, QO.jsx)(nz.i, {
              Dh: LO,
              group: nO
            }), " ", kO(void 0 === (null === (yO = LO.teamLabels) || void 0 === yO ? void 0 : yO[nO.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === LO.headline && void 0 === nO && !LO.teams && (0, QO.jsx)(Rz, {
            view: EO
          })]
        })]
      })
    }

    function Rz(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO
      } = (0, fO.B)(), {
        local: kO
      } = yO, LO = yO.rows.filter((OO => !0 !== OO.left)), zO = LO.find((OO => OO.won)), nO = LO.filter((OO => !OO.isLocal));
      if (null !== kO && kO.won) {
        var dO, BO;
        if (2 === LO.length) return (0, QO.jsx)("span", {
          children: EO("postMatch:youBeat", {
            name: null !== (dO = null === (BO = nO[0]) || void 0 === BO ? void 0 : BO.name) && void 0 !== dO ? dO : ""
          })
        });
        if (LO.length < 2) return null
      }
      return null !== kO && LO.length > 2 && (0, zz.h)(yO.Dh) ? (0, QO.jsxs)("span", {
        children: [EO("postMatch:yourPlace", {
          place: String((0, zz.j)(kO)),
          count: String(yO.rows.length)
        }), !kO.won && void 0 !== zO && ` \xb7 ${EO("postMatch:playerWins",{name:zO.name})}`]
      }) : void 0 !== zO ? (0, QO.jsx)("span", {
        children: EO("postMatch:playerWins", {
          name: zO.name
        })
      }) : null
    }

    function Kz(OO) {
      let {
        enabled: yO,
        close: EO,
        advancedToggle: kO
      } = OO;
      const {
        t: LO
      } = (0, fO.B)(), zO = (0, ML.c)(), nO = (0, cO.k)("usePlayAgainButton");
      return (0, QO.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== kO && (0, QO.jsxs)(ZL.g, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: kO.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: kO.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, QO.jsx)(uO.c, {
            name: kO.open ? "arrow-left" : "list"
          }), " ", LO(kO.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), (0, QO.jsx)(ZL.d, {
          className: "PostMatchAction",
          onClick: EO,
          analyticsClick: {
            id: "post_match.stay"
          },
          padDefaultFocus: !nO,
          padBack: !0,
          disabled: !yO,
          touchPressOn: "pointerup",
          children: LO("sessionBasedGame:stayInLobby")
        }), nO && (0, QO.jsx)(ZL.j, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: {
            id: "post_match.play_again"
          },
          onClick: zO,
          disabled: !yO,
          touchPressOn: "pointerup",
          children: LO("respawnPage:playAgain")
        })]
      })
    }
    var cz = EO(38374),
      Fz = EO(41405);
    const fz = [{
        opacity: 1,
        transform: "scale(1.5)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1)",
        offset: .25
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      Gz = [{
        opacity: 1,
        transform: "scale(1.7)",
        offset: 0
      }, {
        opacity: 1,
        transform: "scale(1.1)",
        offset: .2
      }, {
        opacity: .9,
        transform: "scale(1)",
        offset: .5
      }, {
        opacity: 0,
        transform: "scale(0.85)",
        offset: 1
      }],
      Zz = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      vz = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Jz = (0, LO.memo)((function() {
        const OO = (0, LO.useRef)(null),
          yO = (0, LO.useRef)(null);

        function EO(EO) {
          var kO;
          let {
            YO: LO,
            screenPos: zO
          } = EO;
          const nO = OO.current;
          null === (kO = yO.current) || void 0 === kO || kO.cancel(), nO.classList.remove("HitmarkerCrit"), zO ? (nO.style.left = `${zO.x}%`, nO.style.top = `${zO.y}%`) : (nO.style.left = "50%", nO.style.top = "50%"), nO.style.rotate = 16 * (Math.random() - .5) + "deg", LO && nO.classList.add("HitmarkerCrit");
          const dO = nO.animate(LO ? Gz : fz, LO ? vz : Zz);
          yO.current = dO, dO.onfinish = () => {
            nO.classList.remove("HitmarkerCrit")
          }
        }
        return (0, BO.g)("localGunHitmarker", (OO => {
          let {
            YO: yO
          } = OO;
          EO({
            YO: yO
          })
        })), (0, BO.g)("yourAttackHit", (OO => {
          let {
            YO: yO,
            screenPos: kO
          } = OO;
          EO({
            YO: yO,
            screenPos: KO.e.get("isTouchScreen") ? kO : void 0
          })
        })), (0, BO.g)("sendHitmarker", (OO => {
          let {
            YO: yO,
            screenPos: kO
          } = OO;
          EO({
            YO: yO,
            screenPos: kO
          })
        })), (0, QO.jsxs)("div", {
          ref: OO,
          className: "Hitmarker",
          children: [(0, QO.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, QO.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, QO.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, QO.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var pz = EO(11602);

    function mz() {
      const OO = (0, LO.useRef)(!0);
      return (0, BO.g)("localBlockMined", (() => {
        PE.g.play("blockMined")
      })), (0, BO.g)("yourAttackHit", (0, pz.g)((() => {
        PE.g.play("hitLanded")
      }))), (0, BO.g)("localGunHitmarker", (() => {
        PE.g.play("hitLanded")
      })), (0, BO.g)("damagedByOtherPlayer", (0, pz.g)((() => {
        PE.g.play("damageTaken")
      }))), (0, WO.c)("localPlayerAliveSet", (yO => {
        !yO && OO.current && PE.g.play("death"), OO.current = yO
      })), null
    }
    var jz = EO(4142),
      sz = EO.n(jz),
      oz = EO(2501),
      iz = EO(2486),
      lz = EO(5807),
      Tz = EO(38100),
      uz = EO(38415);
    const qz = CO.kd ? 7e7 : 7e3,
      xz = sz()("#ffffff").alpha(.5).string();

    function Nz(OO) {
      const yO = (0, lz.b)(OO);
      return void 0 !== yO && "Gun" === (0, Tz.itemTypeOf)(yO)
    }

    function Iz(OO) {
      if (!OO) return console.error(`Killfeed colour was ${OO}`), null;
      try {
        return sz()(OO)
      } catch {
        return console.warn(`Killfeed colour ${OO} is not a colour`), null
      }
    }

    function Yz(OO) {
      return (0, pz.b)(OO.id, (() => OO.local))
    }
    const Xz = "MeasuringRows",
      az = "OverTouchKeys";
    const Cz = (0, LO.memo)((function() {
      const {
        t: OO
      } = (0, fO.B)(), yO = (0, LO.useRef)([]), EO = (0, NO.d)(), [kO, zO] = (0, LO.useState)(null), dO = function(OO) {
        const [yO, EO] = (0, LO.useState)(0), kO = (0, LO.useCallback)((OO => {
          const yO = () => {
              var yO, kO, LO, zO;
              OO.classList.add(Xz);
              const nO = [...OO.querySelectorAll(":scope > .IndividualKillWrapper")].map((OO => OO.getBoundingClientRect()));
              OO.classList.remove(Xz);
              const dO = null !== (yO = null === (kO = nO[0]) || void 0 === kO ? void 0 : kO.top) && void 0 !== yO ? yO : 0,
                BO = null !== (LO = null === (zO = nO.at(-1)) || void 0 === zO ? void 0 : zO.bottom) && void 0 !== LO ? LO : 0,
                HO = [];
              let QO = 1 / 0,
                hO = -1 / 0;
              for (let OO = nO.length - 1; OO >= 0; OO--) QO = Math.min(QO, nO[OO].left), hO = Math.max(hO, nO[OO].right), HO[OO] = {
                left: QO,
                right: hO
              };
              let VO = 0;
              for (; VO < nO.length;) {
                const OO = (0, wy.k)(HO[VO].left, HO[VO].right, dO);
                if (null === OO || BO - (nO[VO].top - dO) <= OO - wy.f) break;
                VO++
              }
              EO(VO)
            },
            kO = document.querySelector(uz.h),
            LO = new ResizeObserver(yO);
          return kO && LO.observe(kO), yO(), {
            layout: yO,
            clear: () => {
              LO.disconnect(), EO(0)
            }
          }
        }), []), zO = (0, wy.t)(OO, kO);
        return (0, LO.useLayoutEffect)((() => {
          zO()
        })), (0, BO.g)(uz.e, zO), yO
      }(kO);
      (0, BO.g)(zy.f, EO), (0, WO.c)("kill", (function(kO) {
        var LO, zO, nO, dO, BO, HO, QO, hO, VO, tO;
        const {
          killer: wO,
          victim: bO,
          withItem: DO,
          killstreak: UO
        } = kO, RO = yO.current;
        if (RO.length >= 3) {
          const OO = RO.shift();
          clearTimeout(OO.timeout)
        }
        const KO = gO.gameBridge.latest("hiddenPlayerNames"),
          cO = (0, zy.m)(),
          FO = Iz(wO.colour),
          fO = Iz(bO.colour),
          GO = {
            deadName: lL(bO, OO),
            killerName: lL(wO, OO),
            isFriend: {
              killer: (0, oz.e)(wO.realName, KO),
              dead: (0, oz.e)(bO.realName, KO)
            },
            withItem: DO,
            wasHeadshot: null !== wO.id && null !== bO.id && null !== (LO = null === cO || void 0 === cO || null === (zO = cO.headshot) || void 0 === zO ? void 0 : zO.call(cO, wO.id, bO.id)) && void 0 !== LO && LO,
            killstreakLabel: UO >= 2 && null !== (nO = null === cO || void 0 === cO || null === (dO = cO.streakLabel) || void 0 === dO ? void 0 : dO.call(cO, UO)) && void 0 !== nO ? nO : null,
            killstreak: UO,
            isLocal: Yz(wO) || Yz(bO),
            timeout: setTimeout((() => {
              RO.shift(), EO()
            }), qz),
            reactId: `${null!==(BO=wO.id)&&void 0!==BO?BO:wO.shownName}|${null!==(HO=bO.id)&&void 0!==HO?HO:bO.shownName}|${Date.now()}`,
            kill: kO,
            arrivedAt: performance.now(),
            killerBackground: null !== (QO = null === FO || void 0 === FO ? void 0 : FO.alpha(.5).string()) && void 0 !== QO ? QO : xz,
            deadBackground: null !== (hO = null === fO || void 0 === fO ? void 0 : fO.alpha(.5).string()) && void 0 !== hO ? hO : xz,
            killerColour: null !== (VO = null === FO || void 0 === FO ? void 0 : FO.string()) && void 0 !== VO ? VO : null,
            deadColour: null !== (tO = null === fO || void 0 === fO ? void 0 : fO.string()) && void 0 !== tO ? tO : null
          };
        RO.push(GO), EO()
      })), (0, LO.useEffect)((() => {
        const OO = yO.current;
        return () => {
          for (; OO.length > 0;) {
            const {
              timeout: yO
            } = OO.pop();
            clearTimeout(yO)
          }
        }
      }), []);
      const HO = (0, zy.m)(),
        hO = new Set(yO.current.slice(0, dO).map((OO => {
          let {
            reactId: yO
          } = OO;
          return yO
        })));
      return (0, QO.jsx)("div", {
        ref: zO,
        className: "Killfeed",
        children: yO.current.map((OO => {
          var yO, EO, kO;
          let {
            kill: LO,
            arrivedAt: zO,
            deadName: dO,
            killerName: BO,
            withItem: VO,
            wasHeadshot: tO,
            killstreak: gO,
            killstreakLabel: wO,
            isLocal: bO,
            killerBackground: DO,
            deadBackground: UO,
            killerColour: RO,
            deadColour: KO,
            reactId: cO,
            isFriend: FO
          } = OO;
          const fO = null !== (yO = null === HO || void 0 === HO || null === (EO = HO.mark) || void 0 === EO ? void 0 : EO.call(HO, LO, zO)) && void 0 !== yO ? yO : null;
          return (0, QO.jsxs)(fL.b, {
            level: 3,
            className: nO()("IndividualKillWrapper SmallTextLight", null === fO || void 0 === fO ? void 0 : fO.className, {
              Local: bO,
              [az]: hO.has(cO)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${DO} calc(100% - 10rem), ${UO} 100%)`,
              "--killfeedKillerColour": null !== RO && void 0 !== RO ? RO : void 0,
              "--killfeedDeadColour": null !== KO && void 0 !== KO ? KO : void 0
            },
            children: [gO >= 2 && null === wO && (0, QO.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, CO.F)(gO)
            }), (0, QO.jsx)("div", {
              className: "KillfeedKillerName",
              children: BO
            }), FO.killer && (0, QO.jsx)(iz.d, {}), null !== wO && (0, QO.jsx)("div", {
              className: "KillfeedKillstreak",
              children: wO
            }), (0, QO.jsx)("div", {
              className: nO()("KillfeedItem", {
                Gun: Nz(VO)
              }),
              children: (0, QO.jsx)(iO.c, {
                itemName: VO,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), tO ? (0, QO.jsx)(uO.c, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === fO || void 0 === fO ? void 0 : fO.tag) && (0, QO.jsx)("div", {
              className: "KillfeedTag",
              children: fO.tag
            }), (0, QO.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (kO = null === fO || void 0 === fO ? void 0 : fO.victimName) && void 0 !== kO ? kO : dO
            }), FO.dead && (0, QO.jsx)(iz.d, {})]
          }, cO)
        }))
      })
    }));
    var Pz = EO(41421);
    const rz = [Wz()];

    function Wz() {
      return {
        source: null,
        direction: null,
        nVO: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Az(OO) {
      return rz.find((yO => null !== yO.source && yO.source === OO))
    }

    function ez(OO) {
      clearTimeout(OO.timeout), OO.source = null, OO.direction = null, OO.writtenAngle = null, OO.nVO && (OO.nVO.style.rotate = "")
    }
    const Sz = (0, LO.memo)((function() {
      const [, OO] = (0, LO.useReducer)((OO => OO + 1), 0);
      return (0, BO.g)("damagedByOtherPlayer", (yO => {
        let {
          FL: EO,
          direction: kO
        } = yO;
        const LO = EO || "nonDirectional",
          zO = function(OO) {
            var yO;
            const EO = null !== (yO = Az(OO)) && void 0 !== yO ? yO : rz.find((OO => null === OO.source));
            if (EO) return EO;
            const kO = {
              source: null,
              direction: null,
              nVO: null,
              timeout: void 0,
              writtenAngle: null
            };
            return rz.push(kO), kO
          }(LO);
        clearTimeout(zO.timeout), zO.source = LO, zO.direction = kO, zO.timeout = setTimeout((() => {
          ez(zO), OO()
        }), 800), OO()
      })), (0, WO.c)("kill", (yO => {
        let {
          killer: EO,
          victim: kO
        } = yO;
        const LO = (0, pz.b)(EO.id, (() => EO.local)) && Az(kO.id);
        LO && (ez(LO), OO())
      })), (0, LO.useEffect)((() => {
        const OO = (0, Pz.f)("turnDamageIndicators", Mz);
        return () => {
          OO(), rz.forEach(ez)
        }
      }), []), (0, QO.jsx)("div", {
        className: "DirectionalDamage",
        children: rz.map(((OO, yO) => (0, QO.jsx)("div", {
          ref: yO => {
            OO.nVO = yO
          },
          className: nO()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, ty.C)(OO.direction),
            DamageIndicatorIdle: null === OO.source
          })
        }, yO)))
      })
    }));

    function Mz(OO) {
      for (const yO of rz) {
        if (null === yO.source || (0, ty.C)(yO.direction)) continue;
        const EO = yO.direction - OO;
        EO !== yO.writtenAngle && (yO.writtenAngle = EO, yO.nVO.style.rotate = `${EO}rad`)
      }
    }
    var On = EO(41423),
      yn = EO(37552);
    const En = 20 * Math.PI / 180,
      kn = new Map,
      Ln = 25 * Math.PI / 180,
      zn = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        nVO: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let nn = null,
      dn = null,
      Bn = [];

    function Hn(OO) {
      const yO = "combat" === OO.kind || "explosion" === OO.kind,
        EO = null !== dn && null !== OO.writtenAngle && function(OO, yO, EO, kO) {
          const LO = yO.width / 3.8,
            zO = (kO ? .7 : .35) * LO + 1,
            nO = (kO ? .175 : .1) * LO + 1,
            dO = yO.width / 2 - nO,
            BO = Math.sin(OO),
            HO = Math.cos(OO),
            QO = yO.left + yO.width / 2 + BO * dO,
            hO = yO.top + yO.height / 2 - HO * dO,
            VO = Math.abs(HO) * zO + Math.abs(BO) * nO,
            tO = Math.abs(BO) * zO + Math.abs(HO) * nO;
          return EO.some((OO => QO + VO > OO.left - 2 && QO - VO < OO.right + 2 && hO + tO > OO.top - 2 && hO - tO < OO.bottom + 2))
        }(OO.writtenAngle, dn, Bn, yO);
      EO !== OO.away && OO.nVO && (OO.away = EO, OO.nVO.classList.toggle("SoundCueAway", EO))
    }
    let Qn = 0;

    function hn(OO) {
      var yO;
      clearTimeout(OO.timeout), null === (yO = OO.fade) || void 0 === yO || yO.cancel(), OO.fade = null, OO.kind = null, OO.writtenAngle = null, OO.away = !1, OO.nVO && (OO.nVO.className = "SoundCue SoundCueIdle", OO.nVO.style.rotate = "")
    }

    function Vn(OO, yO) {
      var EO, kO, LO;
      const zO = performance.now();
      if (Math.abs((0, On.z)(Qn, yO)) < En || zO - (null !== (EO = kn.get(OO)) && void 0 !== EO ? EO : -1 / 0) < 250) return;
      kn.set(OO, zO), null === (kO = nn) || void 0 === kO || kO();
      const nO = function(OO, yO) {
          const EO = zn.find((EO => EO.kind === OO && Math.abs((0, On.z)(EO.direction, yO)) < Ln));
          if (EO) return EO;
          return zn.find((OO => null === OO.kind)) || zn.reduce(((OO, yO) => yO.shownAt < OO.shownAt ? yO : OO))
        }(OO, yO),
        dO = nO.nVO;
      dO && (clearTimeout(nO.timeout), null === (LO = nO.fade) || void 0 === LO || LO.cancel(), nO.kind = OO, nO.direction = yO, nO.shownAt = zO, dO.className = `SoundCue SoundCue-${OO}`, nO.away = !1, tn(nO, Qn), Hn(nO), nO.fade = dO.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), nO.timeout = setTimeout((() => {
        hn(nO)
      }), 1200))
    }

    function tn(OO, yO) {
      const EO = OO.direction - yO;
      EO !== OO.writtenAngle && OO.nVO && (OO.writtenAngle = EO, OO.nVO.style.rotate = `${EO}rad`, Hn(OO))
    }

    function gn(OO) {
      Qn = OO;
      for (const yO of zn) null !== yO.kind && tn(yO, OO)
    }
    const wn = (0, LO.memo)((function() {
        const OO = (0, LO.useRef)(null);
        return (0, LO.useEffect)((() => {
          const yO = OO.current,
            EO = () => {
              const {
                anywhere: OO,
                boxes: EO
              } = (0, dL.b)();
              yO.classList.toggle("SoundDirectionsHidden", OO), dn = yO.getBoundingClientRect(), Bn = EO;
              for (const yO of zn) Hn(yO)
            };
          let kO = 0;
          const LO = () => {
            cancelAnimationFrame(kO), kO = requestAnimationFrame((() => {
              kO = requestAnimationFrame(EO)
            }))
          };
          EO(), nn = EO, window.addEventListener("resize", LO);
          const zO = (0, dL.g)(EO),
            nO = new ResizeObserver(EO);
          return nO.observe(yO), () => {
            nO.disconnect(), zO(), window.removeEventListener("resize", LO), cancelAnimationFrame(kO), nn = null, dn = null, Bn = []
          }
        }), []), (0, LO.useEffect)((() => {
          const OO = (0, Pz.f)("turnSoundCues", gn),
            yO = (0, yn.d)(Vn);
          return () => {
            yO(), OO(), zn.forEach(hn), kn.clear()
          }
        }), []), (0, QO.jsx)("div", {
          ref: OO,
          className: "SoundDirections",
          children: zn.map(((OO, yO) => (0, QO.jsx)("div", {
            ref: yO => {
              OO.nVO = yO
            },
            className: "SoundCue SoundCueIdle"
          }, yO)))
        })
      })),
      bn = (0, LO.memo)((function() {
        const {
          clientEscMenuOptions: OO
        } = (0, KO.r)(["clientEscMenuOptions"]);
        return OO.showSoundDirections ? (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(wn, {}), (0, QO.jsx)(Dn, {})]
        }) : null
      })),
      Dn = (0, LO.memo)((function() {
        const [OO, yO] = (0, LO.useState)((() => {
          var OO;
          return null === (OO = gO.gameBridge.latest("localPlayerAlive")) || void 0 === OO || OO
        }));
        return (0, WO.c)("localPlayerAliveSet", yO), (0, dL.e)(!OO), null
      }));
    var Un = EO(40543);
    const Rn = (0, LO.memo)((function() {
      const {
        clientEscMenuOptions: OO
      } = (0, KO.r)(["clientEscMenuOptions"]), yO = OO.showTeamSymbols;
      return (0, LO.useEffect)((() => {
        (0, Un.h)(yO)
      }), [yO]), null
    }));
    var Kn = EO(41428),
      cn = EO(1478);
    const Fn = {},
      fn = (0, LO.memo)((function() {
        const OO = (0, LO.useRef)({}),
          [, yO] = (0, LO.useReducer)((OO => OO + 1), 0);
        (0, BO.g)("setDirectionArrow", (EO => {
          let {
            id: kO,
            position: LO,
            style: zO,
            text: nO,
            tO: dO
          } = EO;
          const BO = OO.current,
            HO = zO || Fn,
            QO = nO,
            hO = BO[kO];
          if (!hO) return BO[kO] = {
            position: LO,
            style: HO,
            text: QO,
            shouldShowDistance: dO,
            nVO: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void yO();
          const VO = !HL()(hO.style, HO) || !HL()(hO.text, QO) || hO.shouldShowDistance !== dO;
          hO.position = LO, hO.style = HO, hO.text = QO, hO.shouldShowDistance = dO, VO && yO()
        })), (0, BO.g)("clearDirectionArrow", (EO => {
          let {
            id: kO
          } = EO;
          const LO = OO.current;
          if (null === kO)
            for (const OO in LO) delete LO[OO];
          else delete LO[kO];
          yO()
        })), (0, LO.useEffect)((() => {
          const yO = OO.current,
            EO = (0, cn.M)((() => {
              ! function(OO) {
                const yO = gO.gameBridge.lookup("localPos", null),
                  EO = gy.e - Gn,
                  kO = (0, gy.k)() - Gn;
                for (const LO in OO) {
                  const zO = OO[LO];
                  if (!zO.nVO) continue;
                  const nO = gO.gameBridge.lookup("screenPos", zO.position),
                    dO = nO.x - 50,
                    BO = nO.y - 50;
                  nO.x === zO.lastScreenX && nO.y === zO.lastScreenY || (zO.lastScreenX = nO.x, zO.lastScreenY = nO.y, zO.nVO.style.translate = `${nO.x}vw ${nO.y}vh`, zO.chevronElement && (zO.chevronElement.style.rotate = `${CO.c.fastATan2(BO,dO)}rad`));
                  const HO = Math.abs(dO) < EO && Math.abs(BO) < kO;
                  if (HO !== zO.onScreen && (zO.onScreen = HO, zO.nVO.classList.toggle("DirectionArrowOnScreen", HO)), zO.shouldShowDistance && zO.distanceElement) {
                    const OO = zO.position[0] - yO[0],
                      EO = zO.position[1] - yO[1],
                      kO = zO.position[2] - yO[2],
                      LO = Math.round(Math.sqrt(OO * OO + EO * EO + kO * kO));
                    (-1 === zO.lastRenderedDist || (0, Kn.d)(LO, zO.lastRenderedDist, zO.lastDistUpdateTime)) && (zO.distanceElement.textContent = `${LO}m`, zO.lastRenderedDist = LO, zO.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(yO)
            }));
          return () => {
            EO();
            for (const OO in yO) delete yO[OO]
          }
        }), []);
        const EO = OO.current;
        return (0, QO.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(EO).map((OO => {
            var yO;
            let [kO, LO] = OO;
            const zO = null !== (yO = (0, PO.Kb)(LO.style)) && void 0 !== yO ? yO : "#ffffff";
            return (0, QO.jsxs)("div", {
              ref: OO => {
                EO[kO] && (EO[kO].nVO = OO)
              },
              className: "DirectionArrow",
              style: {
                fontSize: LO.style.fontSize,
                opacity: LO.style.opacity
              },
              children: [(0, QO.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: OO => {
                  EO[kO] && (EO[kO].chevronElement = OO)
                },
                children: [(0, QO.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, QO.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, QO.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, QO.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: zO
                    }
                  }), (0, QO.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: zO
                    }
                  })]
                })]
              }), (0, QO.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: zO,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${zO}`
                }
              }), LO.text && (0, QO.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: zO,
                  fontWeight: LO.style.fontWeight,
                  fontStyle: LO.style.fontStyle
                },
                children: (0, QO.jsx)(HO.b, {
                  text: LO.text
                })
              }), LO.shouldShowDistance && (0, QO.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: OO => {
                  EO[kO] && (EO[kO].distanceElement = OO)
                },
                style: {
                  color: zO,
                  fontWeight: LO.style.fontWeight,
                  fontStyle: LO.style.fontStyle
                }
              })]
            }, kO)
          }))
        })
      })),
      Gn = .5;
    const Zn = (0, LO.memo)((function(OO) {
        let {
          isTouchScreen: yO
        } = OO;
        return (0, QO.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, QO.jsx)(mn, {}), yO && (0, QO.jsx)(ak, {})]
        })
      })),
      vn = {
        readyForNext: 0,
        running: 1
      },
      Jn = 50;

    function pn(OO) {
      console.assert(OO.state.current === vn.readyForNext);
      const yO = OO.queue.current,
        EO = OO.foreground.current;
      if (yO.length > 0 && EO) {
        const {
          toFraction: kO,
          toDuration: LO
        } = yO.shift();
        OO.state.current = vn.running, EO.style.transition = `transform ${Math.max(LO-Jn,0)}ms linear`, EO.classList.remove("Complete"), OO.timeout.current = setTimeout((() => {
          EO.style.transform = `scaleX(${kO})`, OO.timeout.current = setTimeout((() => {
            1 === kO && EO.classList.add("Complete"), OO.state.current = vn.readyForNext, pn(OO)
          }), Math.max(LO - Jn, 0))
        }), Jn)
      }
    }

    function mn() {
      const OO = (0, LO.useRef)([]),
        yO = (0, LO.useRef)(vn.readyForNext),
        EO = (0, LO.useRef)(void 0),
        kO = (0, LO.useRef)(null),
        zO = (0, LO.useRef)({
          queue: OO,
          state: yO,
          timeout: EO,
          foreground: kO
        }),
        nO = (0, cO.g)("showProgressBar");
      if ((0, LO.useLayoutEffect)((() => (nO && yO.current === vn.readyForNext && pn(zO.current), () => {
          yO.current = vn.readyForNext, clearTimeout(EO.current), nO && (OO.current.length = 0)
        })), [nO]), (0, LO.useEffect)((() => (0, pz.k)((() => {
          clearTimeout(EO.current), yO.current = vn.readyForNext, OO.current.length = 0;
          const LO = kO.current;
          LO && (LO.style.transition = "none", LO.style.transform = "scaleX(0)", LO.classList.remove("Complete"))
        }))), []), (0, BO.g)("progressBarUpdate", (EO => {
          let {
            toFraction: kO,
            toDuration: LO
          } = EO;
          OO.current.push({
            toFraction: kO,
            toDuration: LO
          }), yO.current === vn.readyForNext && pn(zO.current)
        })), !nO) return null;
      return (0, QO.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, QO.jsx)("div", {
          className: "ProgressBarForeground",
          ref: kO,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var jn = EO(1238),
      sn = EO(4180);
    const Tn = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function un(OO) {
      const yO = document.documentElement;
      return {
        classes: ME.E.map(Uy.E).filter((OO => yO.classList.contains(OO))),
        gone: jn.b ? [] : [...OO.querySelectorAll(`.TopRightTrayToggle.${sn.i}`)]
      }
    }

    function qn(OO) {
      let {
        classes: yO,
        gone: EO
      } = OO;
      return yO.length > 0 || EO.length > 0
    }

    function xn(OO) {
      let {
        classes: yO,
        gone: EO
      } = OO;
      const kO = document.documentElement;
      kO.classList.remove(...yO);
      for (const LO of EO) LO.style.display = "block";
      return () => {
        kO.classList.add(...yO);
        for (const OO of EO) OO.style.display = ""
      }
    }

    function Nn(OO) {
      const {
        isTouchScreen: yO
      } = (0, KO.r)(["isTouchScreen"]);
      (0, LO.useLayoutEffect)((() => {
        if (!yO) return;
        const EO = OO.current,
          kO = document.querySelector(`.${uz.s}`),
          LO = OO => {
            const yO = () => {
              const yO = OO.querySelector(sn.f),
                kO = un(OO);
              yO && function(OO, yO) {
                (0, sn.D)(OO, qn(yO), (() => xn(yO)))
              }(yO, kO);
              const LO = `${Math.floor(function(OO,yO,EO){const kO=document.documentElement,LO=kO.classList.contains((0,Uy.H)("menu")),zO=kO.style.getPropertyValue((0,Uy.M)("menu"));if(!LO&&""===zO)return OO.getBoundingClientRect().left;const nO=yO?(0,sn.l)(yO):()=>{},dO=xn(EO);kO.classList.remove((0,Uy.H)("menu")),kO.style.removeProperty((0,Uy.M)("menu"));const BO=OO.getBoundingClientRect().left;return dO(),nO(),LO&&kO.classList.add((0,Uy.H)("menu")),""!==zO&&kO.style.setProperty((0,Uy.M)("menu"),zO),BO}(OO,yO,kO)-EO.getBoundingClientRect().left-4)}px`;
              EO.style.getPropertyValue("--InGameHeaderMaxWidth") !== LO && EO.style.setProperty("--InGameHeaderMaxWidth", LO)
            };
            yO();
            const LO = new ResizeObserver(yO);
            LO.observe(OO), LO.observe(kO), window.addEventListener("resize", yO);
            const zO = () => Tn.map((OO => document.documentElement.style.getPropertyValue(OO))).join();
            let nO = zO();
            const dO = new MutationObserver((() => {
              const OO = zO();
              OO !== nO && (nO = OO, yO())
            }));
            dO.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const BO = (0, tO.n)(Uy.c, yO),
              HO = new MutationObserver((() => {
                (function(OO) {
                  if (qn(un(OO))) return !0;
                  const yO = OO.querySelector(sn.f);
                  return null !== yO && (0, sn.o)(yO)
                })(OO) && yO()
              }));
            return HO.observe(OO, {
              childList: !0,
              subtree: !0
            }), () => {
              LO.disconnect(), dO.disconnect(), HO.disconnect(), BO(), window.removeEventListener("resize", yO);
              const EO = OO.querySelector(sn.f);
              EO && (0, sn.l)(EO)
            }
          },
          zO = () => kO.querySelector(".TopRightIconsContainer"),
          nO = zO();
        let dO;
        if (nO) dO = LO(nO);
        else {
          const OO = new MutationObserver((() => {
            const yO = zO();
            yO && (OO.disconnect(), dO = LO(yO))
          }));
          OO.observe(kO, {
            childList: !0,
            subtree: !0
          }), dO = () => {
            OO.disconnect()
          }
        }
        return () => {
          dO(), EO.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [yO, OO])
    }
    var In = EO(3129),
      Yn = EO(6144),
      Xn = EO(1812),
      an = EO(1973),
      Cn = EO(1986),
      Pn = EO(1286),
      rn = EO(2967),
      Wn = EO(1637);
    const An = 2e4,
      en = 6e5,
      Sn = new Set;

    function Mn() {
      const {
        gameEntrySource: OO,
        loadingOverlayVisible: yO
      } = (0, KO.r)(["gameEntrySource", "loadingOverlayVisible"]), EO = (0, WO.h)("connectedGame", (OO => (0, rn.h)(OO) ? OO.lobbyName : null)), kO = (0, WO.k)("localPlayerAlive"), zO = (0, WO.h)("players", (OO => null !== OO.localId && void 0 !== OO.byId[OO.localId])), [nO, dO] = (0, LO.useState)(null);
      return !yO && kO && zO && null !== EO && nO !== EO && dO(EO), (0, LO.useEffect)((() => {
        if (!(0, rn.l)(OO) || null === nO || nO !== EO || Sn.has(nO)) return;
        const yO = setTimeout((() => {
          Sn.add(nO), async function(OO) {
            const yO = await Pn.userContextManager.getCurrentUserContext();
            let EO;
            try {
              EO = (await Xn.d.getWorldOwnerFriendOffer(yO)).owner
            } catch (LO) {
              return void console.warn("Couldn't ask who owns this world", LO)
            }
            if (!EO || (0, rn.o)(EO.name, Date.now())) return;
            const kO = EO;
            ! function(OO, yO) {
              const EO = Date.now() + en;
              let kO = Date.now(),
                LO = 0;
              const zO = () => {
                const nO = Date.now(),
                  dO = gO.gameBridge.latest("connectedGame");
                dO.lobbyName !== OO || nO > EO || (null === dO.websocketUrl ? kO = 1 / 0 : kO === 1 / 0 && !KO.e.get("loadingOverlayVisible") && gO.gameBridge.latest("localPlayerAlive") && (kO = nO + An), LO = nO < kO || !gO.gameBridge.latest("localPlayerAlive") || KO.e.get("isUiHidden") || KO.e.get("isUiHiddenByCamera") || (0, pO.isTypingInInput)() || KO.e.get("loadingOverlayVisible") || (0, hE.o)() || (0, In.f)() || (0, Wn.i)() ? 0 : LO + 1, LO >= 2 ? yO() : setTimeout(zO, 500))
              };
              zO()
            }(OO, (() => {
              (0, rn.f)(an.e.getSocialState().friends, kO.name) || ((0, rn.n)(kO.name, Date.now()), Cn.k.showWorldOwnerOffer(kO), (0, ik.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(nO).catch((OO => {
            console.error("Failed to offer the world's owner as a friend", OO)
          }))
        }), An);
        return () => {
          clearTimeout(yO)
        }
      }), [OO, nO, EO]), null
    }
    EO(3859);
    var Od = EO(74),
      yd = EO(860),
      Ed = EO(2699),
      kd = EO(41431),
      Ld = EO(4280),
      zd = EO(3110),
      nd = EO(3856),
      dd = EO(6189);
    const Bd = "dailyDropInGameAnnounced";

    function Hd(OO) {
      const yO = yd.c.save_prompt_where_v1;
      return OO.signIn && ("hud_chip" === yO || "exit_sheet" === yO) && (0, Ed.d)("signIn")
    }

    function Qd() {
      const {
        userContext: OO
      } = (0, UO.d)(), yO = (0, LO.useRef)(OO);
      yO.current = OO;
      const {
        health: EO,
        shield: kO
      } = (0, WO.k)("health");
      hd(EO), hd(kO), (0, kd.d)((() => {
        (0, zd.F)(Date.now())
      })), (0, LO.useEffect)((() => {
        let OO = 0;
        const EO = setInterval((() => {
          const EO = Date.now();
          "inGame" === KO.e.get("gameState") && gO.gameBridge.latest("localPlayerAlive") && !KO.e.get("loadingOverlayVisible") && !document.hidden && (0, zd.c)(1e3);
          const kO = (0, zd.v)();
          kO >= 18e4 && (0, zd.j)() && async function(OO) {
              var yO;
              return {
                signIn: !OO.isLoggedIn() && (0, nd.e)().length > 0 && await (0, Ed.f)(),
                appDownload: null !== (0, Ed.h)(),
                dailyDrop: "ready" === (null === (yO = (0, Ld.k)(OO.dailyDrop, Date.now())) || void 0 === yO ? void 0 : yO.kind)
              }
            }(yO.current).then((OO => {
              (0, zd.K)(OO),
              function(OO) {
                Hd(OO) || OO.dailyDrop && (0, zd.q)("daily_drop_ingame_v1")
              }(OO)
            }), (OO => {
              console.error("Couldn't read who the in-game prompts may ask", OO)
            })), OO = (0, zd.B)(EO) ? 0 : OO + 1,
            function(OO, yO, EO, kO) {
              var LO;
              const zO = (0, zd.u)();
              if (null === zO || (0, zd.w)()) return;
              const nO = !OO.isLoggedIn(),
                dO = yd.c.save_prompt_where_v1;
              if (zO.signIn && nO && "hud_chip" === dO && yO >= 3e5 && !(0, zd.g)() && (0, zd.i)("signIn", "hud")) return void(0, zd.N)(!0);
              if (nO && Hd(zO)) return;
              if (!EO) return;
              const BO = OO.dailyDrop;
              if (null !== BO && zO.dailyDrop && "toast" === yd.c.daily_drop_ingame_v1 && yO >= 18e4 && "ready" === (null === (LO = (0, Ld.k)(BO, kO)) || void 0 === LO ? void 0 : LO.kind) && FO.i.getItem(Bd) !== BO.collected.length && (0, zd.l)()) return FO.i.setItem(Bd, BO.collected.length), (0, Ld.o)("daily_drop.shown", "toast"), void Cn.k.showInGamePrompt("dailyDrop");
              if (yO < 6e5) return;
              const HO = zO.signIn && nO && (0, Ed.d)("signIn");
              HO && (0, zd.q)("save_prompt_where_v1"), HO && "in_game" === dO && (0, zd.i)("signIn", "in_game") ? Cn.k.showInGamePrompt("signIn") : zO.appDownload && !HO && ((0, zd.q)("app_prompt_ingame_v1"), "in_game" === yd.c.app_prompt_ingame_v1 && (0, zd.i)("appDownload", "in_game") && Cn.k.showInGamePrompt("appDownload"))
            }(yO.current, kO, OO >= 2, EO)
        }), 1e3);
        return () => {
          clearInterval(EO)
        }
      }), []), (0, LO.useEffect)((() => (0, dd.c)()), []);
      const [zO, nO] = (0, LO.useState)(zd.D);
      return (0, LO.useEffect)((() => (nO((0, zd.D)()), (0, zd.G)((() => {
        nO((0, zd.D)())
      })))), []), !zO || OO.isLoggedIn() ? null : (0, QO.jsx)(Vd, {})
    }

    function hd(OO) {
      const yO = (0, LO.useRef)(null),
        EO = !(0, pz.f)();
      (0, LO.useEffect)((() => (0, pz.k)((() => {
        yO.current = null
      }))), []), (0, LO.useEffect)((() => {
        var kO;
        EO && null !== OO && !0 === (null === (kO = yO.current) || void 0 === kO ? void 0 : kO.own) && OO < yO.current.value && (0, zd.F)(Date.now()), yO.current = null === OO ? null : {
          value: OO,
          own: EO
        }
      }), [OO, EO])
    }

    function Vd() {
      const {
        t: OO
      } = (0, fO.B)(), {
        menuStack: yO,
        isTouchScreen: EO
      } = (0, KO.r)(["menuStack", "isTouchScreen"]), kO = yO.length > 0;
      if (kO && EO) return null;
      const LO = (0, QO.jsxs)("div", {
        className: kO ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, QO.jsxs)(ZL.j, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, zd.n)() && (0, zd.I)("prompt.accept", "hud", "signIn"), (0, nd.j)("hud")
          },
          children: [(0, QO.jsx)(uO.c, {
            name: "shield"
          }), OO("savePrompt:chip")]
        }), (0, QO.jsx)(ZL.X, {
          className: "SaveProgressChipClose",
          ariaLabel: OO("savePrompt:close"),
          onClick: () => {
            (0, zd.I)("prompt.dismiss", "hud", "signIn"), (0, zd.N)(!1)
          },
          children: (0, QO.jsx)(uO.c, {
            name: "xmark"
          })
        })]
      });
      return kO ? (0, Od.createPortal)(LO, document.body) : LO
    }
    var td = EO(2566);
    const gd = (0, LO.memo)((function(OO) {
        let {
          durationMs: yO,
          endsAtMs: EO
        } = OO;
        const [, kO] = (0, LO.useReducer)((OO => OO + 1), 0), zO = null === EO ? yO : Math.max(EO - Date.now(), 0);
        return (0, LO.useEffect)((() => {
          if (null === EO || zO <= 0) return;
          const OO = setTimeout(kO, zO - 1e3 * (Math.ceil(zO / 1e3) - 1));
          return () => {
            clearTimeout(OO)
          }
        })), (0, QO.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, CO.X)(zO)
        })
      })),
      wd = (0, LO.memo)((function() {
        const OO = (0, WO.k)("localEffects");
        return (0, QO.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(OO).map((OO => {
            let [yO, {
              icon: EO,
              displayName: kO,
              durationMs: LO,
              endsAtMs: zO,
              level: dO
            }] = OO;
            return (0, QO.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, QO.jsx)(td.c, {
                icon: EO,
                className: "EffectInfoIcon"
              }), (0, QO.jsxs)("div", {
                className: nO()("EffectInfoRightSide", {
                  Untimed: null === LO
                }),
                children: [(0, QO.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, QO.jsx)(HO.b, {
                    text: null !== kO && void 0 !== kO ? kO : yO,
                    className: "EffectInfoName SmallTextBold"
                  }), dO > 1 && (0, QO.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, CO.F)(dO)
                  })]
                }), null !== LO && (0, QO.jsx)(gd, {
                  durationMs: LO,
                  endsAtMs: zO
                })]
              })]
            }, yO)
          })), (0, QO.jsx)(DL.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var bd = EO(2648),
      Dd = EO(6510);

    function Ud(OO) {
      let {
        className: yO,
        style: EO,
        vw: kO,
        maxPx: LO,
        children: zO
      } = OO;
      console.assert("number" === typeof kO && "number" === typeof LO, "vw and maxPx passed to Text must be numbers");
      const nO = window.innerWidth * (kO / 100) > LO ? `${LO}px` : `${kO}vw`;
      return (0, QO.jsx)("div", {
        className: yO,
        style: {
          ...EO,
          fontSize: nO
        },
        children: zO
      })
    }
    var Rd = EO(41436);

    function Kd(OO) {
      let {
        tasks: yO,
        lastDisplayedTasks: EO
      } = OO;
      return (0, QO.jsx)(QO.Fragment, {
        children: Object.keys(yO).map((OO => (0, QO.jsx)(cd, {
          task: yO[OO],
          lastDisplayedAs: EO[OO]
        }, yO[OO].text)))
      })
    }

    function cd(OO) {
      let {
        task: yO,
        lastDisplayedAs: EO
      } = OO;
      const [kO, zO] = (0, LO.useState)(null !== EO && void 0 !== EO && EO.progress ? EO.progress / yO.goal : 0), [nO, dO] = (0, LO.useState)(!1), [BO, HO] = (0, LO.useState)(yO.claimed || !1);
      return (0, LO.useEffect)((() => {
        zO(yO.progress / yO.goal)
      }), [yO.progress, yO.goal]), BO ? null : (0, QO.jsxs)("div", {
        className: "Task",
        children: [(0, QO.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, QO.jsx)(Ud, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: yO.text
          })
        }), yO.progress < yO.goal ? (0, QO.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== kO ? (0, QO.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * kO + "%"
            }
          }) : null, (0, QO.jsx)("div", {
            className: "TaskProgressText",
            children: `${yO.progress}/${yO.goal}`
          })]
        }) : (0, QO.jsx)(ZL.j, {
          className: "ClaimRewardButton",
          onClick: () => {
            dO(!0)
          },
          children: (0, QO.jsx)(Ud, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), nO ? (0, QO.jsx)(Fd, {
          task: yO,
          close: () => {
            yO.claimed = !0, HO(!0), dO(!1)
          }
        }) : null]
      })
    }

    function Fd(OO) {
      let {
        task: yO,
        close: EO
      } = OO;
      const [kO, zO] = (0, LO.useState)({}), [nO, dO] = (0, LO.useState)("closed");
      (0, LO.useEffect)((() => {
        let OO;
        return "animStart" === nO && (OO = setTimeout((() => {
          dO("animEnd")
        }), 700)), () => {
          clearTimeout(OO)
        }
      }), [nO]), (0, Rd.d)((() => {
        gO.gameBridge.send("completeTask", yO.text)
      }));
      const BO = (0, cO.k)("currencyAmounts");
      return (0, QO.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === nO)
            if (0 === yO.rewards.length) EO(), gO.gameBridge.send("completeTask", yO.text);
            else {
              const OO = {
                ...mL.e.get("currencyAmounts")
              };
              for (const yO in kO) OO[yO] = {
                ...OO[yO],
                amount: OO[yO].amount + kO[yO]
              };
              mL.e.apply({
                currencyAmounts: OO
              }), dO("closed")
            }
          else "closed" === nO && (zO(yO.rewards.pop()), dO("animStart"))
        },
        children: [(0, QO.jsx)("img", {
          className: "Chest",
          alt: "closed" !== nO ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==nO?"open":"closed"}.png`
        }), (0, QO.jsx)("div", {
          className: "Rewards",
          children: "closed" !== nO ? Object.keys(kO).map((OO => {
            const yO = null === BO || void 0 === BO ? void 0 : BO[OO];
            return !yO || yO.hidden ? null : (0, QO.jsxs)("div", {
              className: "Reward",
              children: [(0, QO.jsx)(uO.c, {
                name: yO.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: yO.iconColour
                }
              }), (0, QO.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === nO ? 0 : kO[OO]
              })]
            }, OO)
          })) : null
        }), "animStart" === nO ? (0, QO.jsx)(fd, {}) : null, (0, QO.jsx)("div", {
          className: "ChestsLeft",
          children: yO.rewards.length
        })]
      })
    }

    function fd() {
      const [OO, yO] = (0, LO.useState)(0);
      (0, LO.useEffect)((() => {
        yO(1)
      }), []);
      return (0, QO.jsx)(QO.Fragment, {
        children: Array.from({
          length: 40
        }).map(((yO, EO) => (0, QO.jsx)(uO.c, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * OO * Math.cos(EO / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * OO * Math.sin(EO / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === OO ? 1 : 0
          }
        }, EO)))
      })
    }

    function Gd() {
      setTimeout((() => {
        const OO = new Image,
          yO = new Image;
        OO.src = "/textures/miscImages/Treasure Chest open.png", yO.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    KO.e.get("requiredLibrariesLoaded") ? Gd() : tO.l.subscribe("requiredLibrariesLoaded", Gd);
    var Zd = EO(5107),
      vd = EO(1772);

    function Jd(OO) {
      var yO, EO;
      let {
        byId: kO,
        localId: LO
      } = OO;
      return null === LO ? null : null !== (yO = null === (EO = kO[LO]) || void 0 === EO ? void 0 : EO.name) && void 0 !== yO ? yO : null
    }

    function pd(OO) {
      let {
        lbStats: yO,
        storedState: EO = {}
      } = OO;
      const {
        userContext: kO
      } = (0, UO.d)(), zO = (0, WO.h)("players", Jd), [nO, dO] = (0, LO.useState)(EO.selectedCat || (null === yO || void 0 === yO ? void 0 : yO[0]) || null), [hO, VO] = (0, LO.useState)(EO.selectedTimeframe || "Today"), [tO, wO] = (0, LO.useState)(null);
      (0, LO.useEffect)((() => {
        null === nO && null !== yO && yO.length > 0 && dO(yO[0])
      }), [yO, nO]);
      const [bO, DO] = (0, LO.useState)(EO.seeingTop || !1), [RO, KO] = (0, LO.useState)(!1), cO = (0, LO.useRef)(null), FO = (0, LO.useCallback)((() => {
        null !== nO && null !== hO && (cO.current = {
          category: nO.value,
          timeframe: hO,
          seeTop: bO
        }, gO.gameBridge.send("requestLeaderboard", {
          category: nO.value,
          timeframe: hO,
          seeTop: bO
        }), GO(!0), pO && mO(null))
      }), [nO, hO, EO, bO]);
      (0, LO.useEffect)((() => {
        FO(), EO.selectedCat = nO, EO.selectedTimeframe = hO, EO.seeingTop = bO
      }), [nO, hO, EO, bO, FO]), (0, LO.useEffect)((() => {
        if ((null === tO || void 0 === tO ? void 0 : tO.length) > 0)
          if (bO) bO && KO(null === ZO(tO));
          else {
            for (const OO of tO)
              if (1 === OO.place) return void KO(!1);
            KO(!0)
          }
      }), [tO, bO]), (0, BO.g)("leaderboardResponse", (OO => {
        let {
          category: yO,
          timeframe: EO,
          seeTop: kO,
          data: LO
        } = OO;
        const zO = cO.current;
        yO === (null === zO || void 0 === zO ? void 0 : zO.category) && EO === zO.timeframe && kO === zO.seeTop && (wO(LO), GO(!1))
      }));
      const [fO, GO] = (0, LO.useState)(!0);

      function ZO(OO) {
        const yO = Jd(gO.gameBridge.latest("players"));
        for (let EO = 0; EO < OO.length; EO++)
          if (OO[EO].name === yO) return OO[EO].place;
        return null
      }
      const [vO, JO] = (0, LO.useState)(!1), [pO, mO] = (0, LO.useState)(null);
      (0, LO.useEffect)((() => {
        if (tO && !vO) {
          const OO = ZO(tO);
          null !== OO && OO < (EO.lastSeenPlayerPlace || 0) && mO(EO.lastSeenPlayerPlace - OO), JO(!0)
        }
      }), [tO, EO, vO]), (0, LO.useEffect)((() => () => {
        (null === tO || void 0 === tO ? void 0 : tO.length) > 0 && (EO.lastSeenPlayerPlace = ZO(tO))
      }), [tO, EO]);
      const jO = (0, LO.useRef)(null),
        [sO, oO] = (0, LO.useState)(void 0);
      return (0, LO.useEffect)((() => {
        var OO, yO;
        sO !== (null === (OO = jO.current) || void 0 === OO ? void 0 : OO.offsetHeight) && oO(null === (yO = jO.current) || void 0 === yO ? void 0 : yO.offsetHeight)
      })), kO.isLoggedIn() ? (0, QO.jsxs)(QO.Fragment, {
        children: [(0, QO.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, QO.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, QO.jsx)(Zd.c, {
              options: yO.map((OO => ({
                label: OO.label,
                value: OO.value
              }))),
              value: nO,
              onChange: OO => {
                dO(OO)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, QO.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, QO.jsx)(Zd.c, {
              options: CO.yc.map((OO => ({
                value: OO,
                label: OO,
                className: "LBDropdownMenuItem"
              }))),
              value: hO,
              onChange: OO => {
                VO(OO.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), RO ? (0, QO.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              DO(!bO)
            },
            children: bO ? "See Yourself" : "See Top"
          }) : null]
        }), (0, QO.jsx)("div", {
          className: "LBTableWrapper",
          children: fO ? (0, QO.jsx)("div", {
            className: "LoaderContainer",
            children: (0, QO.jsx)(vd.d, {})
          }) : null === pO ? (0, QO.jsx)(QO.Fragment, {
            children: (0, QO.jsxs)("table", {
              className: "LBTable",
              children: [(0, QO.jsx)("thead", {
                className: "LBTableTHead",
                ref: jO,
                children: (0, QO.jsxs)("tr", {
                  children: [(0, QO.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, QO.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, QO.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: nO.label.toUpperCase()
                  })]
                })
              }), (0, QO.jsx)("tbody", {
                children: tO.map((OO => (0, QO.jsxs)("tr", {
                  className: "LBTableTR " + (OO.name === zO ? "LBTableTRYou" : ""),
                  children: [(0, QO.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${OO.place}`
                  }), (0, QO.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, QO.jsx)(HO.b, {
                      text: [{
                        entityName: OO.name
                      }]
                    })
                  }), (0, QO.jsx)("td", {
                    className: "LBTableTD",
                    children: OO.stat
                  })]
                }, OO.place)))
              })]
            })
          }) : (0, QO.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              mO(null)
            },
            children: (0, QO.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, QO.jsx)("div", {
                className: "TriangleUp"
              }), (0, QO.jsx)("div", {
                className: "LBIncreaseText",
                children: `${pO} Place${pO>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, QO.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, QO.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, QO.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var md = EO(4208);
    const jd = (0, LO.memo)((function(OO) {
      let {
        show: yO,
        onClose: EO
      } = OO;
      (0, JO.c)();
      const kO = (0, cO.k)("_tasks"),
        zO = (0, cO.k)("_availableLeaderboards"),
        [nO, dO] = (0, LO.useState)({});
      kO && Object.keys(kO).length > 0 && 0 === Object.keys(nO).length && dO(kO);
      const [BO] = (0, LO.useState)({
        tasks: {},
        leaderboard: {}
      }), HO = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!kO && Object.keys(kO).length > 0,
          content: (0, QO.jsx)(Kd, {
            tasks: kO,
            lastDisplayedTasks: nO
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === zO || void 0 === zO ? void 0 : zO.length) > 0,
          content: (0, QO.jsx)(pd, {
            lbStats: zO,
            storedState: BO.leaderboard
          })
        }
      };

      function hO() {
        for (const OO in HO)
          if (HO[OO].getIsDefined()) return OO;
        return null
      }
      const [VO, tO] = (0, LO.useState)(hO());

      function gO() {
        dO({
          ...kO
        }), EO()
      }(0, LO.useEffect)((() => {
        VO || tO(hO())
      }), [hO()]), (0, Dd.c)(!0, VO && yO), (0, LO.useEffect)((() => {
        yO && !VO && (console.log("CLOSE"), gO())
      }), [yO, VO]);
      const [wO, bO] = (0, LO.useState)(!1);
      return (0, LO.useEffect)((() => {
        yO && VO && !wO && bO(!0)
      }), [yO, wO, VO]), (0, LO.useEffect)((() => {
        !wO && kO && "tasks" !== VO && tO("tasks")
      }), [wO, kO, VO]), (0, QO.jsx)(QO.Fragment, {
        children: VO ? (0, QO.jsx)(JL.b, {
          className: "RetentionFeaturesWrapper",
          show: yO,
          children: (0, QO.jsxs)(cL.e, {
            close: gO,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, QO.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, QO.jsx)(od, {}), (0, QO.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, QO.jsx)(sd, {
                  setCategory: tO,
                  menuCategories: HO,
                  selectedCat: VO
                }), (0, QO.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: HO[VO].content
                })]
              })]
            }), (0, QO.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: HE.featureFlags.useDiscord && (0, QO.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, QO.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, QO.jsx)(ld, {
                    tasks: kO
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function sd(OO) {
      let {
        selectedCat: yO,
        setCategory: EO,
        menuCategories: kO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(kO).map((OO => kO[OO].getIsDefined() ? (0, QO.jsx)(fL.b, {
          level: 2,
          className: "MenuHeaderCategory " + (OO === yO ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            EO(OO)
          },
          children: kO[OO].Title
        }, OO) : null))
      })
    }

    function od() {
      const OO = (0, cO.k)("currencyAmounts");
      return (0, QO.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== OO && void 0 !== OO ? OO : {}).map((yO => {
          const EO = OO[yO];
          return EO.hidden ? null : (0, QO.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, QO.jsx)(uO.c, {
              name: EO.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: EO.iconColour
              }
            }), (0, QO.jsx)("div", {
              className: "UiCurrencyAmount",
              children: EO.amount
            })]
          }, yO)
        }))
      })
    }

    function ld(OO) {
      let {
        tasks: yO
      } = OO;
      return (0, QO.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          FO.i.setItem("DiscordPressed", !0), gO.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, md.b)("discord_visit"), "joinDiscord" in yO && tO.l.Bh("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, QO.jsx)(uO.c, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, QO.jsx)(bd.c, {})]
      })
    }
    var Td = EO(37829),
      ud = EO(6594),
      qd = EO(685),
      xd = EO(1387),
      Nd = EO(5161),
      Id = EO(2823),
      Yd = EO(2919),
      Xd = EO(2510),
      Cd = EO(1409),
      Pd = EO(41440),
      rd = EO(41443),
      Wd = EO(41447),
      Ad = EO(41452),
      ed = EO(41455),
      Sd = EO(5032);

    function Md(OO) {
      let {
        playersHere: yO,
        exclude: EO,
        lG: kO
      } = OO;
      const {
        t: zO
      } = (0, fO.B)(), nO = (0, Sd.h)(Sd.f), [dO, BO] = (0, LO.useState)([]), HO = [], hO = (OO, yO) => {
        const kO = [...EO, ...HO.map((OO => OO.player.name))];
        HO.length < 3 && !(0, rd.n)(kO, OO.name) && HO.push({
          player: OO,
          status: yO
        })
      };
      for (const LO of yO) hO((0, ed.d)(LO.name, LO.cosmetics, LO.ranks), zO("worldSocial:inThisWorld"));
      if ("loaded" === nO.state.status)
        for (const LO of nO.state.recentPlayers) LO.preview.name && !LO.preview.isError && hO({
          ...LO.preview,
          location: {
            status: "offline"
          }
        }, zO("worldSocial:playedWithYou"));
      const VO = OO => {
        BO((yO => [...yO, OO])), kO(OO).finally((() => {
          BO((yO => yO.filter((yO => yO !== OO))))
        }))
      };
      return (0, QO.jsx)(QO.Fragment, {
        children: HO.map(((OO, yO) => {
          let {
            player: EO,
            status: kO
          } = OO;
          return (0, QO.jsx)(ed.c, {
            zIndex: HO.length - yO,
            player: EO,
            status: kO,
            onSendFriendRequest: () => {
              VO(EO.name)
            },
            actions: (0, QO.jsx)(TO.g, {
              tooltipInner: (0, QO.jsx)(QO.Fragment, {
                children: zO("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, QO.jsx)(ZL.d, {
                className: "FriendRequestButton",
                disabled: dO.includes(EO.name),
                ariaLabel: `${zO("recentPlayers:addFriend")} ${EO.name}`,
                onClick: () => {
                  VO(EO.name)
                },
                children: (0, QO.jsx)(uO.c, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${EO.name}`)
        }))
      })
    }
    var OB = EO(41471),
      yB = EO(2833),
      EB = EO(393),
      kB = EO(1807),
      LB = EO(3124),
      zB = EO(6578);
    const nB = ["auto", "auto_existing"];

    function dB(OO) {
      return nB.includes(OO)
    }

    function BB(OO, yO) {
      const EO = (0, EB.ib)(OO);
      return null !== yO && (0, EB.ib)(yO) === EO || (0, zB.d)().some((OO => (0, EB.ib)(OO.name) === EO))
    }
    const HB = new Set;

    function QB(OO) {
      return `worldSocialSeen:${OO}`
    }

    function hB(OO) {
      return !OO || HB.has(OO) || !0 === FO.i.getItem(QB(OO))
    }

    function VB(OO) {
      OO && !HB.has(OO) && (HB.add(OO), FO.i.setItem(QB(OO), !0))
    }
    var tB = EO(4096),
      gB = EO(4102);

    function wB(OO) {
      let {
        show: yO,
        onClose: EO,
        opener: kO
      } = OO;
      const {
        lobbyName: zO,
        shownLobbyName: nO
      } = (0, WO.k)("connectedGame");
      return (0, LO.useEffect)((() => {
        yO && (0, ik.reportAnalyticsClick)({
          id: "world_social.open",
          value: kO
        })
      }), [yO]), (0, QO.jsx)(cL.e, {
        show: yO && null !== zO,
        close: EO,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== kO,
        children: yO && null !== zO && (0, QO.jsx)(bB, {
          lobbyName: zO,
          worldCode: null !== nO && void 0 !== nO ? nO : zO,
          onClose: EO
        }, zO)
      })
    }

    function bB(OO) {
      var yO;
      let {
        lobbyName: EO,
        worldCode: kO,
        onClose: zO
      } = OO;
      const {
        t: nO
      } = (0, fO.B)(), dO = (0, LO.useRef)(null), {
        settings: BO,
        loading: HO,
        answered: hO,
        change: VO,
        retry: tO
      } = (0, Pd.d)(EO), gO = (0, an.l)(), wO = (0, WO.k)("players"), bO = (0, WO.k)("hiddenPlayerNames"), [DO, RO] = (0, LO.useState)([]), [KO, cO] = (0, LO.useState)([]), [FO, GO] = (0, LO.useState)(!1), ZO = (0, tB.e)(), vO = (0, LO.useMemo)((() => {
        var OO, yO;
        const EO = null === wO.localId ? null : null !== (OO = null === (yO = wO.byId[wO.localId]) || void 0 === yO ? void 0 : yO.name) && void 0 !== OO ? OO : null;
        return wO.ids.flatMap((OO => {
          const yO = wO.byId[OO];
          return null !== yO && void 0 !== yO && yO.name && yO.name !== EO ? [{
            name: yO.name,
            cosmetics: yO.cosmetics,
            ranks: yO.ranks
          }] : []
        }))
      }), [wO]), JO = (0, LO.useMemo)((() => (0, rd.l)(gO.friends, EO, vO.map((OO => OO.name)))), [gO.friends, EO, vO]), pO = HE.featureFlags.canSeeRealPlayerNames ? vO.filter((OO => null === (0, Cd.e)(OO.name, bO))) : [], mO = null !== BO && void 0 !== BO && BO.canManage ? BO : null, jO = null !== mO, sO = null !== (yO = null === BO || void 0 === BO ? void 0 : BO.visibility) && void 0 !== yO ? yO : null, oO = "whitelist" === (null === mO || void 0 === mO ? void 0 : mO.visibility), iO = "private" === sO || "whitelist" === sO && !jO, {
        userContext: lO
      } = (0, UO.d)();
      (0, LO.useEffect)((() => {
        jO && BB(EO, lO.getPersonalWorldLobbyName()) && VB(lO.whamm)
      }), [jO, EO, lO]);
      const qO = iO ? nO("whitelist" === sO ? "socialBar:inviteWorldManagersOnly" : jO ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        xO = null === qO;
      (0, LO.useEffect)((() => iO ? void 0 : Cn.k.quietFriendAdded()), [iO]), (0, LO.useEffect)((() => Cn.k.quietFriendRequests()), []);
      const NO = (0, LO.useRef)(!1);
      (0, LO.useEffect)((() => {
        const OO = dO.current,
          yO = !NO.current;
        NO.current = !0;
        const EO = null === document.activeElement || document.activeElement === document.body;
        null !== OO && void 0 !== OO && OO.contains(document.activeElement) || !yO && !EO || (0, pE.h)() || null === OO || void 0 === OO || OO.focus({
          preventScroll: !0
        })
      }), [xO]), (0, LO.useEffect)((() => {
        const OO = OO => {
          "Escape" !== OO.key || null !== document.activeElement && document.activeElement !== document.body || zO()
        };
        return document.addEventListener("keydown", OO), () => {
          document.removeEventListener("keydown", OO)
        }
      }), [zO]);
      const IO = null === BO && !hO,
        YO = (HO || gO.loading) && 0 === gO.friends.length,
        XO = gO.friends.flatMap((OO => OO.name ? [OO.name] : [])),
        aO = DO.filter((OO => !(0, rd.n)(XO, OO))),
        CO = JO.length + 3,
        PO = aO.length + CO,
        rO = FO ? gO.requests : gO.requests.slice(0, 1),
        AO = async function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const EO of (0, rd.p)(OO, ud.A)) {
            if (!await VO({
                whitelistAdd: EO
              }, (OO => (0, rd.t)(OO, EO, !0)), {
                quiet: yO
              })) return !1
          }
          return !0
        }, eO = OO => {
          if (oO && mO) return {
            on: (0, rd.n)(mO.whitelist, OO),
            onChange: yO => {
              (0, ik.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: yO ? "on" : "off"
              }), VO(yO ? {
                whitelistAdd: [OO]
              } : {
                whitelistRemove: OO
              }, (EO => (0, rd.t)(EO, [OO], yO)))
            }
          }
        }, SO = async (OO, yO) => {
          (0, ik.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: yO
          });
          const EO = await (0, Yd.k)(OO, "world_social");
          return (0, Yd.e)(EO, OO, {
            announceSent: !1
          }), "failed" !== EO.kind && ("sent" === EO.kind && RO((yO => (0, rd.n)(yO, OO) ? yO : [...yO, OO])), oO && await AO([OO]), !0)
        };
      return (0, QO.jsxs)(fL.b, {
        level: 3,
        surface: "panel",
        ref: dO,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: OO => {
          OO.target === OO.currentTarget && " " === OO.key && OO.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, QO.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, QO.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: nO("worldSocial:title")
          }), (0, QO.jsx)(ZL.h, {
            className: "WorldSocialClose",
            onClick: zO
          })]
        }), IO && (0, QO.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, QO.jsx)(vd.d, {})
        }), !IO && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(Wd.c, {
            worldCode: kO,
            message: qO,
            discordInvite: (0, iL.isDiscordClient)()
          }), null === BO && !HO && (0, QO.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: tO,
            children: nO("worldSocial:loadFailed")
          }), jO && null !== sO && (0, QO.jsx)(Ad.e, {
            visibility: sO,
            onPick: OO => {
              (async OO => {
                if (OO === sO) return;
                (0, ik.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: OO
                });
                const yO = [...yB.g.getRecentlyInvited(EO), ...KO],
                  kO = "whitelist" === OO && BO ? (0, rd.i)(JO, yO, BO.whitelist) : [];
                await VO({
                  setVisibility: OO
                }, (yO => ({
                  ...yO,
                  visibility: OO
                }))) && await AO(kO)
              })(OO)
            }
          }), gO.requests.length > 0 && (0, QO.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, QO.jsx)(Nd.i, {
              label: (0, QO.jsxs)(QO.Fragment, {
                children: [(0, QO.jsx)(uO.c, {
                  name: Xd.g
                }), " ", nO("socialBar:requests")]
              }),
              meta: (0, QO.jsxs)(QO.Fragment, {
                children: [gO.requests.length, gO.requests.length === xd.u && (0, QO.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: nO("socialBar:limitReached")
                }), !FO && gO.requests.length > 1 && (0, QO.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    GO(!0)
                  },
                  children: nO("worldSocial:moreRequests", {
                    count: gO.requests.length - 1
                  })
                })]
              })
            }), (0, QO.jsx)("div", {
              className: "PlayerRows",
              children: rO.map(((OO, yO) => (0, QO.jsx)(ed.c, {
                zIndex: rO.length - yO,
                player: OO,
                actions: (0, QO.jsxs)(QO.Fragment, {
                  children: [(0, QO.jsx)(TO.g, {
                    tooltipInner: (0, QO.jsx)(QO.Fragment, {
                      children: nO("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, QO.jsx)(ZL.d, {
                      className: "FriendRequestButton",
                      ariaLabel: `${nO("general:accept")} ${OO.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, Yd.g)(OO.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, QO.jsx)(uO.c, {
                        name: "check"
                      })
                    })
                  }), (0, QO.jsx)(TO.g, {
                    tooltipInner: (0, QO.jsx)(QO.Fragment, {
                      children: nO("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, QO.jsx)(ZL.g, {
                      className: "FriendRequestButton",
                      ariaLabel: `${nO("general:decline")} ${OO.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, Yd.g)(OO.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, QO.jsx)(uO.c, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${OO.name}`)))
            })]
          }), (0, QO.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, QO.jsx)(Nd.i, {
              label: (0, QO.jsxs)(QO.Fragment, {
                children: [(0, QO.jsx)(uO.c, {
                  name: Xd.c
                }), " ", nO("socialBar:friends")]
              }),
              meta: gO.loaded && !iO ? gO.friends.length : void 0
            }), (0, QO.jsx)(OB.c, {
              label: nO("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: nO("worldSocial:addFriendPlaceholder"),
              onSubmit: async OO => await SO(OO, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), YO && (0, QO.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, QO.jsx)(vd.d, {})
            }), !YO && (0, QO.jsxs)(QO.Fragment, {
              children: [(0, QO.jsxs)("div", {
                className: "PlayerRows",
                children: [aO.map(((OO, yO) => (0, QO.jsx)(ed.c, {
                  zIndex: PO - yO,
                  player: (0, ed.d)(OO, null),
                  status: nO("worldSocial:requestSent"),
                  xh: eO(OO)
                }, `request:${OO}`))), !iO && JO.map(((OO, yO) => (0, QO.jsx)(ed.b, {
                  zIndex: CO - yO,
                  row: OO,
                  xh: eO(OO.friend.name),
                  canInvite: (0, rd.e)(BO) && "here" !== OO.place,
                  invited: KO.includes(OO.friend.name),
                  onInvite: () => {
                    (async OO => {
                      (0, ik.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const yO = () => {
                        cO((yO => yO.filter((yO => yO !== OO))))
                      };
                      cO((yO => [...yO, OO]));
                      const kO = (0, rd.q)(BO, OO);
                      if ("none" !== kO) {
                        const EO = AO([OO], "quiet" === kO);
                        if ("required" === kO && !await EO) return void yO()
                      }
                      await (0, Id.l)(OO, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (yB.g.record(EO, OO), setTimeout(yO, qd.u)) : yO()
                    })(OO.friend.name)
                  }
                }, OO.friend.name))), gO.loaded && 0 === gO.friends.length && (0, QO.jsx)(Md, {
                  playersHere: pO,
                  exclude: DO,
                  lG: OO => SO(OO, "suggestion")
                })]
              }), oO && gO.loaded && 0 === gO.friends.length && 0 === aO.length && (0, QO.jsx)("div", {
                className: "WorldSocialEmpty",
                children: nO("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), ZO && (0, QO.jsxs)(ZL.X, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, gB.h)({
              page: "players",
              source: "invite_popup"
            }), zO()
          },
          children: [(0, QO.jsx)(uO.c, {
            name: "users-gear"
          }), " ", nO("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var DB = EO(4125);

    function UB(OO) {
      let {
        show: yO,
        onClose: EO,
        option: kO
      } = OO;
      const zO = (0, WO.h)("connectedGame", (OO => (0, DB.d)(OO) ? OO.lobbyName : null));
      return function(OO) {
        const {
          gameEntrySource: yO,
          loadingOverlayVisible: EO
        } = (0, KO.r)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: kO
        } = (0, UO.d)(), zO = (0, WO.k)("localPlayerAlive"), nO = (0, WO.h)("players", (OO => null !== OO.localId && void 0 !== OO.byId[OO.localId])), dO = (0, bO.l)(), BO = (0, LO.useRef)(null), HO = (0, LO.useRef)(null), QO = "worldCreation" === yO, hO = kO.whamm, VO = kO.getPersonalWorldLobbyName();
        (0, LO.useEffect)((() => {
          var yO;
          null !== OO && (null === (yO = HO.current) || void 0 === yO ? void 0 : yO.lobbyName) !== OO && null !== FB(OO, QO, hO, VO) && (HO.current = (0, Pd.c)(OO))
        }), [QO, OO, hO, VO]), (0, LO.useEffect)((() => {
          if (null !== OO && (!EO && zO && nO)) return dO.whenShown((() => {
            var yO;
            const EO = BO.current === OO ? null : FB(OO, QO, hO, VO);
            if (null === EO) return;
            const kO = (null === (yO = HO.current) || void 0 === yO ? void 0 : yO.lobbyName) === OO ? HO.current : (0, Pd.c)(OO);
            HO.current = null, BO.current = OO,
              function(OO, yO, EO, kO) {
                const {
                  lobbyName: LO
                } = OO, zO = () => {
                  ! function(OO, yO) {
                    if (!JB()) return void yO(!0);
                    const EO = performance.now() + ZB;
                    let kO = 0;
                    const LO = () => {
                      kO = JB() ? 0 : kO + 1, kO >= 2 ? yO(!0) : !vB(OO) || performance.now() > EO ? yO(!1) : setTimeout(LO, GB)
                    };
                    setTimeout(LO, GB)
                  }(LO, (zO => {
                    var nO;
                    kO();
                    const dO = "auto_existing" === yO && hB(EO);
                    zO && vB(LO) && !KB(LO) && !dO && (fB(OO) ? cB(LO) : (cB(LO), VB(EO), function(OO) {
                      const yO = yd.c.world_social_popup_v1;
                      return (0, yd.p)("world_social_popup_v1"), (0, ik.reportAnalyticsClick)({
                        id: "world_social.auto_open",
                        value: `${yO}:${(0,LB.e)()}:${OO}`
                      }), (0, kB.flushClientAnalyticsEvents)(), "auto_open" === yO
                    }(yO) && ((0, Pd.b)(OO), hy.c.toggleDialog("inviteLink", yO), "inviteLink" !== (null === (nO = hy.c.topDialog()) || void 0 === nO ? void 0 : nO.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open"))))
                  }))
                };
                if ("auto" === yO && !fB(OO)) return void zO();
                OO.response.then((OO => {
                  if (!("error" in OO)) return OO.settings.canManage ? void zO() : (cB(LO), void kO());
                  kO()
                }))
              }(kO, EO, hO, (() => {
                BO.current === OO && (BO.current = null)
              }))
          }))
        }), [dO, QO, EO, OO, zO, nO, hO, VO])
      }(zO), (0, LO.useEffect)((() => {
        yO && null !== zO && cB(zO)
      }), [yO, zO]), null !== zO ? (0, QO.jsx)(wB, {
        show: yO,
        onClose: EO,
        opener: dB(kO) ? kO : "icon"
      }) : (0, QO.jsx)(Td.b, {
        show: yO,
        onClose: EO
      })
    }
    const RB = new Set;

    function KB(OO) {
      return RB.has(OO) || !!FO.k.getItem(`worldSocialShown:${OO}`)
    }

    function cB(OO) {
      RB.add(OO), FO.k.setItem(`worldSocialShown:${OO}`, !0)
    }

    function FB(OO, yO, EO, kO) {
      return KB(OO) ? null : function(OO) {
        let {
          justMade: yO,
          playerId: EO,
          lobbyName: kO,
          personalWorld: LO
        } = OO;
        return yO ? "auto" : !hB(EO) && BB(kO, LO) ? "auto_existing" : null
      }({
        justMade: yO,
        playerId: EO,
        lobbyName: OO,
        personalWorld: kO
      })
    }

    function fB(OO) {
      let {
        answer: yO
      } = OO;
      return null !== yO && "settings" in yO && !yO.settings.canManage
    }
    const GB = 500,
      ZB = 3e4;

    function vB(OO) {
      return "inGame" === KO.e.get("gameState") && gO.gameBridge.latest("connectedGame").lobbyName === OO
    }

    function JB() {
      return (0, pE.h)() || KO.e.get("loadingOverlayVisible") || (0, hE.o)()
    }
    var pB = EO(40599),
      mB = EO(5698),
      jB = EO(2407),
      sB = EO(5689);

    function oB(OO, yO, EO) {
      return sB.c.overridesTexture(OO) ? sB.c.getTexture(OO, yO).url : EO
    }
    var iB = EO(13116);
    const lB = (OO, yO) => {
        (0, LO.useEffect)((() => {
          setTimeout((() => {
            OO && OO.current && OO.current.focus()
          }), 1)
        }), [yO])
      },
      TB = (0, LO.memo)((function(OO) {
        let {
          isInputActive: yO,
          onClose: EO,
          onChange: kO,
          textAreaRef: LO,
          fontSize: zO,
          lineHeight: nO,
          currText: dO
        } = OO;
        return (0, QO.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, QO.jsx)("img", {
            src: oB("board_full", mB.h.BLOCK, iB),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, QO.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: dO,
            ref: LO,
            style: {
              fontSize: `${zO}rem`,
              lineHeight: `${nO}rem`
            },
            onKeyDown: OO => {
              "Escape" !== OO.key && (OO.stopPropagation(), "Tab" === OO.key && function(OO) {
                OO.preventDefault();
                const yO = OO.target,
                  {
                    value: EO
                  } = yO;
                let kO = yO.selectionStart,
                  LO = yO.selectionEnd,
                  zO = EO.slice(kO, LO);
                if (!zO.includes("\n") && !OO.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; kO > 0 && "\n" !== EO[kO - 1];) kO--;
                const nO = "\n" === EO[LO - 1];
                nO && LO--;
                zO = EO.slice(kO, LO);
                const dO = zO.split("\n").map((yO => OO.shiftKey ? yO.replace(/^\t/, "") : "\t" + yO)).join("\n");
                if (OO.shiftKey && EO.slice(kO, LO) === dO) return;
                let {
                  selectionStart: BO
                } = yO;
                yO.setSelectionRange(kO, LO), BO > kO && (!OO.shiftKey || "\t" === zO[0]) && (BO += OO.shiftKey ? -1 : 1);
                LO = kO + dO.length + (nO ? 1 : 0), document.execCommand("insertText", !1, dO), yO.setSelectionRange(BO, LO)
              }(OO), (0, jB.v)(OO.code) && EO())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kO
          })]
        })
      }));

    function uB(OO) {
      return 1.3 * OO
    }
    const qB = (0, LO.memo)((function(OO) {
        let {
          show: yO,
          onOpen: EO,
          onClose: kO
        } = OO;
        const [zO, nO] = (0, LO.useState)(null), [dO, BO] = (0, LO.useState)(""), [HO, hO] = (0, LO.useState)(0), [VO, tO] = (0, LO.useState)(null), [wO, bO] = (0, LO.useState)({
          text: "",
          textSize: 0
        }), DO = (OO, yO) => VO ? (0, pB.q)(OO, yO, VO.width, VO.height) : (0, pB.i)(OO, yO), UO = OO => {
          BO(DO(dO, OO)), hO(OO), FO.i.setItem("lastBoardTextSize", OO)
        }, RO = () => {
          kO(), VO && dO === wO.text && HO === wO.textSize || gO.gameBridge.send("writeOnBoard", {
            pos: zO,
            text: dO,
            ld: (0, pB.x)(wO.text),
            textSize: HO
          })
        };
        (0, WO.c)("boardEditRequested", (OO => {
          var LO, zO;
          if (!HE.featureFlags.canSeePlayerWrittenText) return;
          if (null === OO) return nO(null), void(yO && kO());
          const {
            pos: dO,
            noticeboardSpan: HO,
            text: QO
          } = OO;
          nO(dO), tO(HO), BO(QO);
          const VO = null !== (LO = null !== (zO = OO.textSize) && void 0 !== zO ? zO : FO.i.getItem("lastBoardTextSize")) && void 0 !== LO ? LO : 0;
          hO(VO), bO({
            text: QO,
            textSize: VO
          }), FO.i.setItem("lastBoardTextSize", VO), EO()
        }));
        const KO = (0, LO.useRef)(null);
        lB(KO, yO), (0, VE.n)(KO, {
          kind: "sign",
          submit: RO
        });
        const cO = function(OO, yO) {
            const EO = pB.e[OO];
            if (!yO) return EO.uiFontSize;
            const {
              numLines: kO,
              charsPerLine: LO
            } = (0, pB.E)(yO.width, yO.height, OO);
            return EO.uiFontSize * Math.min(EO.charsPerLine / LO, EO.numLines / kO)
          }(HO, VO),
          fO = uB(cO);
        return (0, QO.jsxs)(cL.e, {
          className: "WriteOnBoardBg",
          close: RO,
          escDoesExit: !0,
          show: yO,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, QO.jsx)(TB, {
            isInputActive: () => yO,
            onClose: RO,
            onChange: OO => {
              BO(DO(OO.target.value, HO))
            },
            textAreaRef: KO,
            fontSize: cO,
            lineHeight: fO,
            currText: dO
          }), (0, QO.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, QO.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, QO.jsx)(ZL.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                UO(0)
              },
              disabled: 0 === HO,
              children: "Small"
            }), (0, QO.jsx)(ZL.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                UO(1)
              },
              disabled: 1 === HO,
              children: "Medium"
            }), (0, QO.jsx)(ZL.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                UO(2)
              },
              disabled: 2 === HO,
              children: "Large"
            })]
          })]
        })
      })),
      xB = (0, LO.memo)((function(OO) {
        let {
          show: yO,
          onOpen: EO,
          onClose: kO
        } = OO;
        const [zO, nO] = (0, LO.useState)(""), dO = () => {
          kO(), gO.gameBridge.send("writeNameTag", zO)
        };
        (0, BO.g)("EditNameTag", (OO => {
          HE.featureFlags.canSeePlayerWrittenText && null !== OO && (nO(OO), EO())
        }));
        const HO = (0, LO.useRef)(null);
        lB(HO, yO), (0, VE.n)(HO, {
          kind: "nameTag",
          submit: dO
        });
        const hO = pB.N.nameTag.uiFontSize,
          VO = uB(hO);
        return (0, QO.jsxs)(cL.e, {
          className: "WriteOnBoardBg",
          close: dO,
          escDoesExit: !0,
          show: yO,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, QO.jsx)("div", {
            className: "NameTagTrim",
            children: (0, QO.jsx)(TB, {
              isInputActive: () => yO,
              onClose: dO,
              onChange: OO => {
                const yO = OO.target.value.replaceAll("\n", "");
                nO((0, pB.u)(yO, "nameTag"))
              },
              textAreaRef: HO,
              fontSize: hO,
              lineHeight: VO,
              currText: zO
            })
          }), (0, QO.jsx)(ZL.d, {
            onClick: dO,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var NB = EO(709),
      IB = EO(21125);

    function YB(OO, yO, EO, kO, LO) {
      const zO = (0, NB.P)(OO);
      return zO[yO] = EO, {
        pages: zO,
        title: kO,
        published: LO
      }
    }
    class XB {
      constructor(OO) {
        this.read = OO, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(OO) {
        this.clearTimer(), this.sentKey = JSON.stringify(OO), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(OO) {
        const yO = this.sentAt + 600 - Date.now();
        yO <= 0 ? this.sendIfChanged(OO) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), yO))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(OO) {
        this.clearTimer();
        const yO = JSON.stringify(OO);
        this.opening || yO === this.sentKey || (this.sentKey = yO, this.sentSinceOpen = !0, this.sentAt = Date.now(), gO.gameBridge.send("writeBook", OO))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const aB = (0, LO.memo)((function(OO) {
      let {
        show: yO,
        onOpen: EO,
        onClose: kO
      } = OO;
      const [zO, nO] = (0, LO.useState)(""), [dO, HO] = (0, LO.useState)(0), [hO, VO] = (0, LO.useState)(!1), [tO, gO] = (0, LO.useState)((0, NB.P)([])), [wO, bO] = (0, LO.useState)("Title"), [DO, UO] = (0, LO.useState)(!0), RO = () => YB(tO, dO, zO, wO, !DO), KO = (0, LO.useRef)(RO), [cO] = (0, LO.useState)((() => new XB((() => KO.current()))));
      (0, LO.useLayoutEffect)((() => {
        KO.current = RO, cO.rendered()
      })), (0, LO.useEffect)((() => {
        if (!yO) return;
        const OO = () => {
            "hidden" === document.visibilityState && cO.saveNow()
          },
          EO = () => {
            cO.saveNow()
          };
        return document.addEventListener("visibilitychange", OO), window.addEventListener("pagehide", EO), () => {
          document.removeEventListener("visibilitychange", OO), window.removeEventListener("pagehide", EO), cO.saveNow()
        }
      }), [yO, cO]);
      (0, BO.g)("gameConnectionResumed", (() => {
        cO.resumed()
      })), (0, BO.g)("EditBook", (OO => {
        let {
          pages: yO,
          title: kO,
          isPublished: LO
        } = OO;
        var zO, dO;
        HE.featureFlags.canSeePlayerWrittenText && (null !== yO ? (cO.opened(YB(yO, 0, null !== (zO = yO[0]) && void 0 !== zO ? zO : "", kO, LO)), gO(yO), nO(null !== (dO = yO[0]) && void 0 !== dO ? dO : ""), bO(kO), HO(0), VO(!1), UO(!LO), EO()) : gO((0, NB.P)([])))
      }));
      const FO = (0, LO.useRef)(null),
        fO = (0, LO.useRef)(null);
      lB(FO, yO), (0, VE.n)(FO, {
        kind: "book"
      }), (0, VE.n)(fO, {
        kind: "nH"
      });
      const GO = pB.N.book.uiFontSize,
        ZO = uB(GO),
        vO = OO => {
          hO && (tO[dO] = zO, VO(!1)), nO(tO[OO]), HO(OO)
        };
      return (0, QO.jsxs)(cL.e, {
        className: "WriteOnBoardBg",
        close: () => {
          cO.saveNow(), kO()
        },
        escDoesExit: !0,
        show: yO,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, QO.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, QO.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: wO,
            ref: fO,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${ZO}rem`
            },
            onKeyDown: OO => {
              DO && OO.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: OO => {
              let yO = OO.target.value;
              yO = (0, pB.u)(yO, "nH"), bO(yO)
            },
            readOnly: !DO
          }), (0, QO.jsx)("img", {
            src: oB("book_page", mB.h.ITEM, IB),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, QO.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, QO.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: zO,
              ref: FO,
              style: {
                fontSize: `${GO}rem`,
                lineHeight: `${ZO}rem`
              },
              onKeyDown: OO => {
                DO && OO.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: OO => {
                const yO = OO.target.value;
                nO((0, pB.u)(yO, "book")), VO(!0)
              },
              readOnly: !DO
            })
          })]
        }), (0, QO.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, QO.jsx)(ZL.d, {
            disabled: 0 === dO,
            onClick: () => {
              vO(dO - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, QO.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, QO.jsx)(ZL.d, {
            disabled: 9 === dO,
            onClick: () => {
              vO(dO + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, QO.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, QO.jsx)(ZL.d, {
            onClick: () => {
              UO(!DO), cO.save({
                ...RO(),
                published: DO
              })
            },
            className: "BookNavButton",
            children: DO ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var CB = EO(4119),
      PB = EO(11545);

    function rB(OO) {
      let {
        show: yO,
        buttons: EO
      } = OO;
      const {
        t: kO
      } = (0, fO.B)(), zO = (0, LO.useRef)(null);
      return (0, LO.useEffect)((() => {
        var OO, EO;
        const kO = yO ? (0, CB.u)() : null;
        if (!kO || !(0, SO.k)()) return;
        const LO = (0, CB.h)().findIndex((OO => OO.id === kO));
        (0, PB.o)(null !== (OO = null === (EO = zO.current) || void 0 === EO ? void 0 : EO.children[LO]) && void 0 !== OO ? OO : null)
      }), [yO]), 0 === EO.length ? null : (0, QO.jsx)("div", {
        ref: zO,
        className: "ClientGameInventoryButtons",
        onPointerDown: OO => {
          OO.stopPropagation()
        },
        onPointerUp: OO => {
          OO.stopPropagation()
        },
        children: EO.map((OO => {
          const yO = kO(OO.labelKey);
          return (0, QO.jsxs)(ZL.j, {
            className: OO.className,
            disabled: OO.disabled,
            onClick: () => {
              (0, CB.n)(OO)
            },
            ariaLabel: OO.iconOnly ? yO : void 0,
            title: OO.iconOnly ? yO : void 0,
            children: [OO.icon && (0, QO.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === OO.icon.kind && (0, QO.jsx)(iO.c, {
                itemName: OO.icon.name,
                amount: 0
              }), "image" === OO.icon.kind && (0, QO.jsx)("img", {
                src: OO.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === OO.icon.kind && (0, QO.jsx)(uO.c, {
                name: OO.icon.name
              })]
            }), !OO.iconOnly && yO]
          }, OO.id)
        }))
      })
    }
    var WB = EO(38366),
      AB = EO(37505),
      eB = EO(1625);
    let SB = null;
    window.setShowInventoryAdsOverride = OO => {
      SB = OO
    };
    const MB = 24e4;

    function OH(OO) {
      var yO;
      let {
        draggedInfo: {
          name: EO,
          attributes: kO,
          amount: LO
        },
        toAddRef: zO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "DraggedInvenItem",
        ref: zO,
        children: (0, QO.jsx)(iO.c, {
          itemName: EO,
          amount: LO,
          enchantmentTier: null === kO || void 0 === kO || null === (yO = kO.customAttributes) || void 0 === yO ? void 0 : yO.enchantmentTier,
          bar: (0, rO.i)(kO)
        })
      })
    }

    function yH(OO) {
      let {
        className: yO = "",
        displayInfo: EO,
        domRef: kO
      } = OO;
      return (0, QO.jsxs)(fL.b, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${yO}`,
        ref: kO,
        children: [(0, QO.jsx)(HO.b, {
          text: (0, CO.kb)(EO.name, {
            fontStyle: EO.fontStyle
          })
        }), (0, QO.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, QO.jsx)(HO.b, {
            text: EO.desc
          })
        })]
      })
    }

    function EH(OO) {
      let {
        info: yO,
        draggedInfo: EO
      } = OO;
      const kO = (0, LO.useRef)(null);
      return (0, LO.useLayoutEffect)((() => {
        const OO = kO.current,
          {
            left: EO,
            top: LO
          } = function(OO, yO, EO, kO) {
            const LO = kO.left * EO.width / 100 + 4,
              zO = EO.width - kO.right * EO.width / 100 - 4 - yO.width,
              nO = kO.top * EO.height / 100 + 4,
              dO = EO.height - 4 - yO.height;
            return {
              left: Math.max(LO, Math.min(OO.x - yO.width / 2, zO)),
              top: Math.max(nO, Math.min(OO.y - 48 - yO.height, dO))
            }
          }({
            x: yO.initTouchX,
            y: yO.initTouchY
          }, {
            width: OO.offsetWidth,
            height: OO.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, KO.e.get("notchSize"));
        OO.style.left = `${EO}px`, OO.style.top = `${LO}px`
      }), [yO]), (0, QO.jsxs)(fL.b, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: kO,
        children: [(0, QO.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: EO.amount / yO.maxAmount * 100 + "%"
          }
        }), (0, QO.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [EO.amount, "/", yO.maxAmount]
        })]
      })
    }
    var kH = EO(809);
    const LH = (0, LO.memo)((function(OO) {
      let {
        show: yO,
        onOpen: EO,
        onClose: kO
      } = OO;
      const zO = (0, LO.useRef)({
          pos: null
        }),
        [nO, dO] = (0, LO.useState)([0, 0, 0, 0]),
        {
          userContext: BO
        } = (0, UO.d)();
      (0, WO.c)("ironChestOpenRequested", (OO => {
        let {
          pos: yO,
          ownerDbId: kO,
          cachedPasskey: LO
        } = OO;
        if (zO.current.pos = yO, kO !== BO.whamm) return null !== LO ? (dO(LO), void HO(LO)) : void EO();
        HO(nO)
      })), (0, WO.c)("localEffectUpdated", (OO => {
        "Thief" === OO && kO()
      }));
      const HO = OO => {
        const {
          pos: yO
        } = zO.current;
        gO.gameBridge.send("openIronChest", {
          pos: yO,
          NB: OO
        })
      };
      return (0, QO.jsx)(cL.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: kO,
        escDoesExit: !0,
        show: yO,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, QO.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, QO.jsx)(zH, {
            NB: nO,
            onPasskeyUpdated: dO,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              HO(nO)
            }
          })
        })
      })
    }));

    function zH(OO) {
      let {
        className: yO = "",
        NB: EO,
        onPasskeyUpdated: kO,
        confirmText: LO,
        onConfirm: zO
      } = OO;
      const {
        t: nO
      } = (0, fO.B)();
      return (0, QO.jsxs)("div", {
        className: `${yO} IronChestPasskeyInput`,
        children: [(0, QO.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: nO("ironChest:passkeyInputTitle")
        }), (0, QO.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(kH.i.ironChestPasskeyLength).fill(0).map(((OO, yO) => (0, QO.jsx)(nH, {
            digit: EO[yO],
            onPasskeyDigitUpdated: OO => {
              const LO = [...EO];
              LO[yO] = OO, kO(LO)
            }
          }, yO)))
        }), (0, QO.jsx)(ZL.j, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: zO,
          children: nO(LO)
        })]
      })
    }

    function nH(OO) {
      let {
        digit: yO,
        onPasskeyDigitUpdated: EO
      } = OO;
      return (0, QO.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, QO.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, QO.jsx)(ZL.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              EO(CO.c.mod(yO + 1, 10))
            },
            children: (0, QO.jsx)(uO.c, {
              name: "angle-up"
            })
          }), (0, QO.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: yO
          }), (0, QO.jsx)(ZL.j, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              EO(CO.c.mod(yO - 1, 10))
            },
            children: (0, QO.jsx)(uO.c, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function dH(OO, yO) {
      return function(OO) {
        return "number" === typeof OO && Number.isFinite(OO) && OO > 0
      }(yO) ? Math.floor((null !== OO && void 0 !== OO ? OO : 0) / yO) : null
    }

    function BH(OO, yO, EO) {
      const kO = dH(OO, yO);
      return null === kO ? 0 : kO === EO ? 100 : (null !== OO && void 0 !== OO ? OO : 0) % yO / yO * 100
    }
    var HH = EO(38079),
      QH = EO(41478);

    function hH(OO) {
      let {
        specialItemInfo: yO,
        setHovered: EO,
        pointerDown: kO,
        pointerUp: zO,
        enchantingTablePosition: nO,
        enchantingTableBlockName: dO
      } = OO;
      const {
        t: BO
      } = (0, fO.B)(), [HO, hO] = (0, LO.useState)(null), [VO, tO] = (0, LO.useState)(null), wO = (0, cO.k)("auraPerLevel"), bO = dH((0, WO.k)("aura"), wO);
      (0, LO.useEffect)((() => {
        if (!yO) return void hO(null);
        let OO = !0;
        return gO.gameBridge.query("enchantingOffer", {
          slot: yO.idx,
          name: yO.name,
          blockName: dO
        }).then((EO => {
          var kO, LO;
          let {
            perks: zO,
            options: nO
          } = EO;
          if (!OO) return;
          const dO = {
            isEnchantable: zO.length > 0,
            possibleEnchantments: zO,
            options: nO.map((OO => {
              let {
                level: yO,
                odds: EO
              } = OO;
              return {
                level: yO,
                possibilities: Object.fromEntries(EO.map(((OO, yO) => [`Tier ${yO+1}`, OO])))
              }
            })),
            isAlreadyEnchanted: zO.length > 0 && void 0 !== (null === (kO = yO.attributes) || void 0 === kO || null === (LO = kO.customAttributes) || void 0 === LO ? void 0 : LO.enchantmentTier)
          };
          hO(dO), (OO => {
            const yO = OO.options.map((OO => Object.entries(OO.possibilities).map((OO => {
              let [yO, EO] = OO;
              return {
                str: `${yO}: ${EO>0?EO<.01?EO.toPrecision(1):EO.toFixed(2):0}%\n`,
                style: {
                  color: CO.cb[yO]
                }
              }
            }))));
            tO(yO)
          })(dO)
        })), () => {
          OO = !1
        }
      }), [yO, nO, dO]);
      const DO = [];
      for (let LO = 0; LO < QH.f; LO++) {
        const OO = null === HO || void 0 === HO ? void 0 : HO.options[LO],
          kO = !OO || null === bO || OO.level > bO;
        DO.push((0, QO.jsx)(ZL.d, {
          className: "EnchantmentButton",
          onPointerEnter: OO ? OO => null === EO || void 0 === EO ? void 0 : EO()(!0, {
            name: "",
            desc: VO[LO]
          }, OO) : void 0,
          onPointerLeave: OO ? () => null === EO || void 0 === EO ? void 0 : EO()(!1) : void 0,
          onClick: kO ? void 0 : () => {
            gO.gameBridge.send("enchantItem", {
              slot: yO.idx,
              level: OO.level,
              tablePos: nO
            }), hO(null)
          },
          disabled: kO,
          children: OO ? (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [(0, QO.jsxs)("span", {
                className: "EnchantmentLevelsCost",
                children: [BO("enchantments:cost"), ": "]
              }), " ", BO("enchantments:levels", {
                level: OO.level
              })]
            }), (0, QO.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, QO.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, QO.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: BO("enchantments:tier")
                }), Object.entries(OO.possibilities).map((OO => {
                  let [yO, EO] = OO;
                  return 0 === EO ? null : (0, QO.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: CO.cb[yO]
                    },
                    children: yO
                  }, yO)
                }))]
              }), (0, QO.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, QO.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: BO("enchantments:odds")
                }), Object.entries(OO.possibilities).map((OO => {
                  let [yO, EO] = OO;
                  return 0 === EO ? null : (0, QO.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: CO.cb[yO]
                    },
                    children: [EO > 0 && EO < .1 ? "<0.1" : EO.toFixed(0 < EO && EO < .95 ? 1 : 0), "%"]
                  }, yO)
                }))]
              })]
            })]
          }) : !1 === (null === HO || void 0 === HO ? void 0 : HO.isEnchantable) ? (0, QO.jsx)("h1", {
            className: "EnchantmentLevels",
            children: BO("enchantments:notEnchantable")
          }) : (0, QO.jsx)("h1", {
            className: "EnchantmentLevels",
            children: BO("enchantments:enterItem")
          })
        }, LO))
      }
      return (0, QO.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: dO
        }), (0, QO.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, QO.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, QO.jsx)(Ey, {
              idx: AO,
              setHovered: OO => {
                null === EO || void 0 === EO || EO(AO)(OO)
              },
              pointerDown: kO,
              pointerUp: zO,
              draggedInfo: null,
              specialItemInfo: yO,
              variation: "Enchanting Table"
            }), HO && HO.possibleEnchantments.length > 0 && (0, QO.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, QO.jsx)("h2", {
                children: "Possible Perks:"
              }), HO.possibleEnchantments.map((OO => (0, QO.jsxs)(LO.Fragment, {
                children: [(0, QO.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, QO.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, QO.jsx)(iO.c, {
                      itemName: `${OO} Enchantment`,
                      amount: 1
                    })
                  }), (0, QO.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: OO
                  })]
                }), (0, QO.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: BO((0, HH.f)(OO).translationKey)
                })]
              }, OO)))]
            })]
          }), (0, QO.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [HO && HO.isAlreadyEnchanted && (0, QO.jsx)(fL.b, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: BO("enchantments:alreadyEnchanted")
            }), DO]
          })]
        })]
      })
    }
    var VH = EO(41483);

    function tH(OO) {
      var yO;
      let {
        specialItemInfo: EO,
        setSpecialItemInfo: kO,
        setHovered: zO,
        pointerDown: nO,
        pointerUp: dO
      } = OO;
      const {
        t: BO
      } = (0, fO.B)(), HO = (0, WO.h)("inventory", (OO => OO.freeSlots)), [hO, VO] = (0, LO.useState)(null);
      (0, LO.useEffect)((() => {
        if (EO) {
          const OO = (0, VH.d)(EO.name, EO.amount);
          VO({
            salvageable: !!OO,
            produces: OO
          })
        } else VO(null)
      }), [EO, null === EO || void 0 === EO ? void 0 : EO.name, null === EO || void 0 === EO ? void 0 : EO.amount]);
      const tO = !!EO && !(null === hO || void 0 === hO || !hO.salvageable) && !(null !== (yO = hO.produces) && void 0 !== yO && yO.some((OO => {
        let {
          amt: yO
        } = OO;
        return yO < 1
      })));
      return (0, QO.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: BO("item:salvagingTable")
        }), (0, QO.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, QO.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, QO.jsx)(Ey, {
              idx: AO,
              setHovered: OO => {
                null === zO || void 0 === zO || zO(AO)(OO)
              },
              pointerDown: nO,
              pointerUp: dO,
              draggedInfo: null,
              specialItemInfo: EO,
              variation: "Salvaging Table"
            })
          }), (0, QO.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, QO.jsx)(ZL.d, {
              className: "SalvageButton",
              onClick: tO ? () => {
                const {
                  idx: OO,
                  name: yO,
                  amount: LO
                } = EO;
                gO.gameBridge.send("salvageItem", {
                  slot: OO,
                  name: yO,
                  amount: LO
                }) && (VO(null), kO(null))
              } : void 0,
              disabled: !tO,
              children: hO ? hO.salvageable ? hO.produces.some((OO => {
                let {
                  amt: yO
                } = OO;
                return yO < 1
              })) ? (0, QO.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, QO.jsx)("div", {
                  className: "SalvageText Error",
                  children: BO("salvagingTable:notEnoughResources")
                })
              }) : HO < hO.produces.length ? (0, QO.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, QO.jsx)("div", {
                  className: "SalvageText Error",
                  children: BO("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, QO.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, QO.jsx)("div", {
                  className: "SalvageText",
                  children: BO("salvagingTable:salvage")
                }), (0, QO.jsx)("div", {
                  className: "SalvageIcons",
                  children: hO.produces.map(((OO, yO) => {
                    let {
                      item: EO,
                      amt: kO
                    } = OO;
                    return (0, QO.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: EO,
                        amount: Math.floor(kO)
                      })
                    }, yO)
                  }))
                })]
              }) : (0, QO.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, QO.jsx)("div", {
                  className: "SalvageText Error",
                  children: BO("salvagingTable:unsalvageable")
                })
              }) : (0, QO.jsx)(QO.Fragment, {})
            })
          })]
        })]
      })
    }
    var gH = EO(118),
      wH = EO(12305),
      bH = EO(5155),
      DH = EO(2086),
      UH = EO(11559),
      RH = EO(2070);

    function KH(OO, yO) {
      const EO = OO.map((OO => {
          let {
            items: yO
          } = OO;
          return function(OO) {
            return JSON.stringify([...new Set(OO)].sort())
          }(yO)
        })),
        kO = new Map;
      for (const nO of EO) {
        var LO;
        kO.set(nO, (null !== (LO = kO.get(nO)) && void 0 !== LO ? LO : 0) + 1)
      }
      const zO = new Map;
      return OO.map(((OO, LO) => {
        let {
          items: nO,
          amt: dO
        } = OO, BO = 0;
        const HO = [];
        for (const EO of new Set(nO)) {
          const OO = yO(EO);
          BO += OO, OO > 0 && HO.push(EO)
        }
        0 === HO.length && HO.push(nO[0]);
        const QO = EO[LO];
        let hO = BO;
        if (kO.get(QO) > 1) {
          var VO;
          const OO = null !== (VO = zO.get(QO)) && void 0 !== VO ? VO : BO;
          hO = Math.max(Math.min(dO, OO), 0), zO.set(QO, OO - hO)
        }
        return {
          shownItems: HO,
          need: dO,
          have: hO,
          missing: Math.max(dO - hO, 0)
        }
      }))
    }

    function cH(OO, yO, EO) {
      const kO = OO.trim().toLowerCase();
      if ("" === kO) return 0;
      let LO = null;
      for (const zO of yO) {
        const OO = zO.toLowerCase().indexOf(kO);
        if (0 === OO) return 0;
        OO > 0 && (LO = 1)
      }
      if (null !== LO) return LO;
      for (const zO of EO)
        if (zO.toLowerCase().includes(kO)) return 2;
      return null
    }

    function FH(OO) {
      return OO.map((OO => {
        var yO;
        return OO ? {
          name: OO.name,
          amount: null !== (yO = OO.amount) && void 0 !== yO ? yO : 1
        } : null
      }))
    }

    function fH(OO) {
      return OO < 1e3 ? `${OO}` : OO < 1e4 ? Math.floor(OO / 100) / 10 + "k" : `${Math.floor(OO/1e3)}k`
    }
    var GH = EO(41487),
      ZH = EO(4524);
    const vH = ZL.d,
      JH = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      pH = () => {
        const OO = (0, ey.h)();
        return OO ? OO.getPadRepeatTiming(JH) : JH
      };

    function mH(OO, yO, EO) {
      var kO, LO;
      const zO = (0, eO.w)(yO, OO);
      let nO = null === (kO = yO[OO]) || void 0 === kO ? void 0 : kO.description;
      if (EO && (null === (LO = (0, GH.g)().get(OO)) || void 0 === LO || !LO.hideIngredients)) {
        nO ? (nO = (0, CO.kb)(nO), nO.push({
          str: "\n"
        })) : nO = [], nO.push({
          str: "\n"
        }), nO.push({
          str: "Can be crafted from:\n"
        });
        for (const OO of EO) "string" === typeof OO && (nO.push({
          icon: OO,
          style: {
            fontSize: "1.5em"
          }
        }), nO.push({
          str: " "
        }), nO.push(...(0, CO.kb)((0, eO.w)(yO, OO))), nO.push({
          str: "\n"
        }))
      }
      return {
        name: zO,
        desc: nO
      }
    }

    function jH(OO) {
      let {
        name: yO,
        Cd: EO
      } = OO;
      return `${yO}_${EO}`
    }

    function sH(OO) {
      var yO;
      let {
        onClick: EO,
        itemName: kO,
        recipeId: zO,
        isSelected: dO,
        haveIngredients: BO,
        craftable: hO,
        setHovered: VO,
        padActions: tO,
        marked: gO,
        lock: wO,
        itemInfo: bO
      } = OO;
      const DO = (0, LO.useRef)(null);
      return (0, UH.e)(DO, {
        press: OO => !BO || "secondary" === OO && !hO ? (tO.refuse(), !1) : "primary" === OO ? (tO.choose(), !0) : tO.craft(),
        release: tO.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, QO.jsxs)("div", {
        ref: DO,
        className: nO()("InvenItem", {
          CraftableItemNotEnoughIngredients: !BO && !wO,
          CraftableItemMarked: gO,
          CraftableItemLocked: void 0 !== wO,
          CraftableItemLockedFar: (null !== (yO = null === wO || void 0 === wO ? void 0 : wO.stepsAway) && void 0 !== yO ? yO : 1) > 1
        }),
        "data-recipe-key": zO,
        "data-pad-inventory-default": dO ? "" : void 0,
        onClick: EO,
        style: {
          cursor: dO ? null : "pointer"
        },
        onPointerEnter: OO => {
          null === VO || void 0 === VO || VO(!0, mH(kO, bO)), !dO && (0, RH.m)(OO.nativeEvent) && (0, Ly.h)() && EO()
        },
        onPointerLeave: () => {
          null === VO || void 0 === VO || VO(!1)
        },
        children: [(0, QO.jsx)(iO.c, {
          itemName: kO,
          amount: 1
        }), gO && (0, QO.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), wO && (0, QO.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, QO.jsx)(uO.c, {
            name: "lock"
          }), (0, QO.jsx)(HO.b, {
            text: wO.tag
          })]
        })]
      })
    }

    function oH(OO) {
      let {
        idx: yO,
        status: EO,
        shownItem: kO,
        dim: zO,
        onHoverStart: dO,
        onHoverEnd: BO,
        onPadBack: HO
      } = OO;
      const hO = (0, LO.useRef)(null);
      (0, UH.e)(hO, {
        press: () => !1,
        back: HO,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const VO = EO.need > 0 ? Math.min(EO.have / EO.need, 1) : 1;
      return (0, QO.jsxs)("div", {
        ref: hO,
        className: nO()("CupTile", {
          Short: EO.missing > 0
        }),
        style: {
          width: zO,
          height: zO
        },
        "data-craft-ingredient": yO,
        onPointerEnter: dO,
        onPointerLeave: BO,
        children: [(0, QO.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${VO})`
          }
        }), (0, QO.jsx)(iO.c, {
          itemName: kO,
          amount: 0
        }), (0, QO.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [fH(EO.have), "/", fH(EO.need)]
        })]
      })
    }

    function iH(OO) {
      var yO, EO, kO, zO, dO;
      let {
        show: BO,
        recipeItem: {
          name: hO,
          Cd: VO,
          requires: tO,
          produces: wO,
          haveIngredients: bO
        },
        detail: DO,
        onCraft: UO,
        setHovered: RO,
        craftButtonRef: KO,
        onPadBack: cO,
        showPadShortcut: FO,
        refusedCount: GO,
        lock: ZO,
        itemInfo: vO
      } = OO;
      const {
        t: JO
      } = (0, fO.B)(), pO = null !== DO && !DO.roomForOne, mO = null !== (yO = null === DO || void 0 === DO ? void 0 : DO.craftAllTimes) && void 0 !== yO ? yO : 0, jO = KH(tO, (OO => {
        var yO;
        return null !== (yO = null === DO || void 0 === DO ? void 0 : DO.amounts[OO]) && void 0 !== yO ? yO : 0
      }));
      let sO = "4rem",
        oO = 4;
      3 === tO.length || 4 === tO.length ? sO = "3.75rem" : tO.length >= 5 && (sO = "3rem"), 4 === tO.length ? oO = 2 : tO.length <= 6 && (oO = 3);
      const lO = `calc(${oO} * ${sO} + ${oO-1} * 0.4rem + 1px)`,
        TO = (0, LO.useRef)(null),
        uO = (0, LO.useRef)(null);
      (0, LO.useLayoutEffect)((() => {
        TO.current.scrollTop = 0
      }), [hO, VO]);
      const qO = (0, LO.useRef)(GO);
      (0, LO.useEffect)((() => {
        if (GO === qO.current) return;
        qO.current = GO;
        const OO = (0, ZH.b)() ? [{
          opacity: 1
        }, {
          opacity: .4
        }, {
          opacity: 1
        }] : [{
          transform: "translateX(0)"
        }, {
          transform: "translateX(-0.25rem)"
        }, {
          transform: "translateX(0.25rem)"
        }, {
          transform: "translateX(-0.15rem)"
        }, {
          transform: "translateX(0)"
        }];
        for (const kO of null !== (yO = null === (EO = TO.current) || void 0 === EO ? void 0 : EO.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== yO ? yO : []) {
          var yO, EO;
          kO.animate(OO, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [GO]);
      const xO = (OO, yO, EO) => {
          var kO;
          if ((0, GH.g)().has(hO)) return void(EO && clearInterval(NO.current));
          const LO = null !== (kO = null === DO || void 0 === DO ? void 0 : DO.resultStackable) && void 0 !== kO && kO,
            zO = FH(gO.gameBridge.latest("inventory").player),
            {
              Pd: nO,
              Gn: dO,
              amountAddedToSlot: BO
            } = gO.gameBridge.send("craftRecipe", {
              name: hO,
              Cd: VO,
              times: yO || OO && LO ? null : 1
            });
          if (nO > 0) {
            const yO = [],
              kO = new Set(tO.flatMap((OO => {
                let {
                  items: yO
                } = OO;
                return yO
              }))),
              nO = function(OO, yO, EO) {
                const kO = [];
                for (let LO = 0; LO < OO.length; LO++) {
                  const zO = OO[LO];
                  if (!zO || !EO.has(zO.name)) continue;
                  const nO = yO[LO],
                    dO = (null === nO || void 0 === nO ? void 0 : nO.name) === zO.name ? nO.amount : 0;
                  dO < zO.amount && kO.push({
                    idx: LO,
                    itemName: zO.name,
                    amount: zO.amount - dO
                  })
                }
                return kO
              }(zO, FH(gO.gameBridge.latest("inventory").player), kO).slice(0, 12),
              QO = EO ? 0 : Math.min(50, 400 / nO.length),
              VO = EO ? 220 : 320;
            for (const OO of nO) {
              var HO;
              const EO = tO.findIndex((yO => {
                  let {
                    items: EO
                  } = yO;
                  return EO.includes(OO.itemName)
                })),
                kO = null === (HO = TO.current) || void 0 === HO ? void 0 : HO.querySelector(`[data-craft-ingredient="${EO}"]`),
                LO = (0, eO.i)(OO.idx);
              kO && LO && yO.push({
                kind: "ingredient",
                itemName: OO.itemName,
                amount: OO.amount,
                Gn: OO.idx,
                from: LO,
                to: (0, eO.i)(kO),
                delayMs: Math.round(yO.length * QO),
                durationMs: VO
              })
            }
            let wO;
            if (null !== dO && BO > 0 && uO.current) {
              const OO = yO.length > 0 ? yO[yO.length - 1].delayMs + .6 * VO : 0;
              wO = {
                itemName: hO,
                amount: BO,
                Gn: dO,
                from: (0, eO.i)(uO.current),
                delayMs: Math.round(OO)
              }
            }
            UO(wO, OO && !LO ? dO : null, yO), AB.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        NO = (0, LO.useRef)(null);
      (0, LO.useEffect)((() => () => {
        clearInterval(NO.current)
      }), []);
      const IO = (OO, yO) => {
          xO(OO, !1, !1), clearInterval(NO.current), yO && (NO.current = setTimeout((() => {
            NO.current = setInterval((() => {
              xO(OO, !1, !0)
            }), yO.intervalMs)
          }), yO.initialDelayMs))
        },
        YO = () => {
          clearInterval(NO.current)
        },
        XO = !bO || pO || Boolean(ZO),
        aO = (0, LO.useRef)(null),
        CO = null !== (EO = null === (kO = (0, gE.d)()) || void 0 === kO ? void 0 : kO.hideButtonHints) && void 0 !== EO && EO,
        PO = null !== (zO = null === (dO = (0, ey.h)()) || void 0 === dO ? void 0 : dO.getBoundButton("inventorySecondary")) && void 0 !== zO ? zO : null,
        rO = () => !XO && (xO(!1, !0, !1), !0);
      (0, UH.e)(KO, {
        press: OO => "secondary" === OO ? rO() : !XO && (IO(!1, pH()), !0),
        release: YO,
        back: cO,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, UH.e)(aO, {
        press: rO,
        back: cO,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [WO, AO] = (0, LO.useState)(0), [SO, MO] = (0, LO.useState)(null);
      (0, LO.useEffect)((() => {
        if (!0 === BO) {
          AO(0);
          const OO = setInterval((() => {
            AO((OO => OO + 1))
          }), 1e3);
          return () => {
            clearInterval(OO)
          }
        }
        return () => {}
      }), [BO]);
      const Oy = null === DO || void 0 === DO ? void 0 : DO.ingredientsCraftedFrom,
        yy = (0, LO.useRef)(RO);
      (0, LO.useEffect)((() => {
        yy.current = RO
      }), [RO]);
      const Ey = !(null === ZO || void 0 === ZO || !ZO.hideIngredients);
      (0, LO.useEffect)((() => {
        var OO, yO;
        if (!SO) return;
        if (Ey) return MO(null), void(null === (yO = yy.current) || void 0 === yO || yO.call(yy, !1));
        const EO = SO[WO % SO.length];
        null === (OO = yy.current) || void 0 === OO || OO.call(yy, !0, mH(EO, vO, null === Oy || void 0 === Oy ? void 0 : Oy[EO]))
      }), [SO, WO, vO, Oy, Ey]);
      const ky = !!ZO,
        Ly = (0, LO.useRef)(!1);
      (0, LO.useEffect)((() => {
        var OO;
        ky && (clearInterval(NO.current), Ey && Ly.current && (Ly.current = !1, null === (OO = yy.current) || void 0 === OO || OO.call(yy, !1)))
      }), [ky, Ey]);
      const zy = (0, eO.w)(vO, hO);
      return (0, QO.jsxs)("div", {
        ref: TO,
        className: "CraftableInfo SmallTextBold",
        children: [(0, QO.jsx)("div", {
          className: "CraftableHeader",
          children: (0, QO.jsx)(HO.b, {
            text: zy
          })
        }), !Ey && (0, QO.jsx)("div", {
          className: nO()("CraftableIngredients", {
            Compact: tO.length >= 5
          }),
          style: {
            maxWidth: lO
          },
          children: jO.map(((OO, yO) => {
            const EO = OO.shownItems[WO % OO.shownItems.length];
            return (0, QO.jsx)(oH, {
              idx: yO,
              status: OO,
              shownItem: EO,
              dim: sO,
              onHoverStart: () => {
                MO(OO.shownItems)
              },
              onHoverEnd: () => {
                MO(null), null === RO || void 0 === RO || RO(!1)
              },
              onPadBack: cO
            }, yO)
          }))
        }), ZO && (0, QO.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, QO.jsx)(HO.b, {
            text: ZO.reason
          })
        }), !ZO && (!bO || pO) && (0, QO.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!bO && "Missing ingredients", (0, QO.jsx)("br", {}), pO && "Inventory is full"]
        }), !Ey && (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsxs)(vH, {
            ref: KO,
            className: "DoCraftButton",
            onPointerDown: OO => {
              IO((0, eO.x)(OO), (0, RH.m)(OO.nativeEvent) ? pH() : JH)
            },
            onPointerUp: YO,
            onPointerLeave: YO,
            disabled: XO,
            children: [FO && PO && !XO && !CO && (0, QO.jsx)(tE.b, {
              className: "CraftShortcutGlyph",
              glyph: PO
            }), (0, QO.jsx)("div", {
              ref: uO,
              className: "DoCraftItem",
              onPointerEnter: () => {
                Ly.current = !0, null === RO || void 0 === RO || RO(!0, mH(hO, vO))
              },
              onPointerLeave: () => {
                Ly.current = !1, null === RO || void 0 === RO || RO(!1)
              },
              children: (0, QO.jsx)(iO.c, {
                itemName: hO,
                amount: wO
              })
            })]
          }), (0, QO.jsxs)(vH, {
            ref: aO,
            className: "DoCraftAllButton",
            onPointerDown: OO => {
              xO((0, eO.x)(OO), !0, !1)
            },
            disabled: XO,
            children: [(0, QO.jsx)("span", {
              className: "CraftAllLabel",
              children: JO("general:craftAll")
            }), mO > 0 && (0, QO.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", fH(mO)]
            })]
          })]
        })]
      })
    }

    function lH(OO) {
      let {
        selectedIdx: yO,
        hidden: EO
      } = OO;
      const kO = (0, SO.x)(),
        zO = (0, LO.useRef)(null);
      return (0, LO.useLayoutEffect)((() => {
        const OO = zO.current,
          kO = null === OO || void 0 === OO ? void 0 : OO.parentElement;
        if (!kO || !OO) return;
        const LO = kO.querySelector(".CraftableItems"),
          nO = () => {
            var zO, nO;
            if (EO) return void(OO.style.opacity = "0");
            const dO = null === LO || void 0 === LO ? void 0 : LO.children[yO],
              BO = null === (zO = null !== (nO = null === dO || void 0 === dO ? void 0 : dO.querySelector(".InvenItem")) && void 0 !== nO ? nO : dO) || void 0 === zO ? void 0 : zO.getBoundingClientRect();
            if (!BO || 0 === BO.width) return void(OO.style.opacity = "0");
            const HO = kO.getBoundingClientRect();
            OO.style.opacity = "1", OO.style.width = `${BO.width}px`, OO.style.height = `${BO.height}px`, OO.style.transform = `translate(${BO.left-HO.left+kO.scrollLeft}px, ${BO.top-HO.top+kO.scrollTop}px)`
          };
        nO();
        const dO = new MutationObserver(nO),
          BO = new ResizeObserver(nO);
        return BO.observe(kO), LO && (dO.observe(LO, {
          childList: !0,
          subtree: !0
        }), BO.observe(LO)), () => {
          dO.disconnect(), BO.disconnect()
        }
      }), [yO, EO]), (0, QO.jsx)("div", {
        ref: zO,
        className: nO()("SelectionReticle", {
          Secondary: kO
        })
      })
    }

    function TH(OO, yO, EO) {
      return OO ? (0, gH.e)(wH.h, OO) ? uH(OO, yO, EO) : OO : EO("classicGame:handCrafting")
    }

    function uH(OO, yO, EO) {
      var kO;
      const LO = null === (kO = yO[OO]) || void 0 === kO ? void 0 : kO.displayName;
      if ("string" === typeof LO) return EO(LO);
      const zO = gO.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(LO) ? LO.map((OO => {
        if ("string" === typeof OO) return OO;
        if ("translationKey" in OO) return EO(OO.translationKey, (0, fO.r)(OO.params, zO));
        if ("str" in OO) {
          if ("string" === typeof OO.str) return OO.str;
          if ("translationKey" in OO.str) return EO(OO.str.translationKey, (0, fO.r)(OO.str.params, zO))
        }
        return ""
      })).join("") : LO && "translationKey" in LO ? EO(LO.translationKey, (0, fO.r)(LO.params, zO)) : OO
    }

    function qH(OO, yO) {
      return OO === yO || null !== OO && null !== yO && OO.name === yO.name && OO.Cd === yO.Cd
    }

    function xH(OO) {
      var yO, EO, kO;
      let {
        show: zO,
        onCraft: nO,
        dispatchSelectedCraftable: dO,
        selectedCraftable: BO,
        craftingStation: HO,
        setHovered: hO
      } = OO;
      const {
        t: VO
      } = (0, fO.B)(), [tO, wO] = (0, LO.useState)(""), [bO, DO] = (0, LO.useState)(0);
      (0, LO.useEffect)((() => {
        zO || (wO(""), DO((OO => OO + 1)))
      }), [zO]);
      const [UO, RO] = (0, LO.useState)(HO);
      UO !== HO && (RO(HO), "" !== tO && (wO(""), DO((OO => OO + 1))));
      const KO = (0, LO.useRef)(null),
        cO = (0, LO.useRef)(null),
        FO = (0, Ly.j)(),
        GO = FO.showing && "recipe" === FO.kind,
        [ZO, vO] = (0, LO.useState)(0),
        JO = null !== HO && void 0 !== HO ? HO : null,
        pO = (0, LO.useRef)(null),
        mO = OO => {
          return !((yO = pO.current) === (EO = OO) || null !== yO && null !== EO && yO.station === EO.station && qH(yO.recipe, EO.recipe)) && (pO.current = OO, gO.gameBridge.send("focusCrafting", OO), !0);
          var yO, EO
        };
      mO(zO ? {
        station: JO,
        recipe: (null === (yO = pO.current) || void 0 === yO ? void 0 : yO.station) === JO ? pO.current.recipe : null
      } : null);
      let jO = gO.gameBridge.latest("crafting");
      const sO = (0, WO.k)("itemInfo"),
        oO = "" !== tO.trim(),
        iO = (0, GH.x)(),
        lO = (0, GH.u)(),
        TO = (0, GH.B)(),
        uO = function(OO, yO) {
          const [EO, kO] = (0, LO.useState)(!1);
          (0, LO.useEffect)((() => {
            if (!OO) return void kO(!1);
            const yO = setTimeout((() => {
              kO(!0)
            }), 0);
            return () => {
              clearTimeout(yO)
            }
          }), [OO]);
          const zO = OO && EO,
            nO = (0, LO.useRef)({
              station: yO,
              at: new Map
            });
          return (nO.current.station !== yO || !zO && nO.current.at.size > 0) && (nO.current = {
            station: yO,
            at: new Map
          }), zO ? nO.current.at : null
        }(zO, HO);
      let qO = jO.recipes.filter((OO => {
        let {
          listed: yO
        } = OO;
        return yO
      }));
      if (oO) {
        const OO = [];
        for (const yO of jO.recipes) {
          var xO;
          const EO = null !== (xO = lO.get(yO.name)) && void 0 !== xO && xO.hideIngredients ? [] : yO.requires.flatMap((OO => {
              let {
                items: yO
              } = OO;
              return yO.flatMap((OO => [OO, uH(OO, sO, VO)]))
            })),
            kO = cH(tO, [yO.name, uH(yO.name, sO, VO)], EO);
          null !== kO && OO.push({
            item: yO,
            rank: kO
          })
        }
        OO.sort(((OO, yO) => OO.rank - yO.rank)), qO = OO.map((OO => {
          let {
            item: yO
          } = OO;
          return yO
        }))
      } else {
        if (uO && uO.size > 0) {
          const OO = jO.recipes.filter((OO => !OO.listed && uO.has(jH(OO))));
          qO = qO.concat(OO)
        }
        qO = (0, GH.k)(qO, iO, lO, TO), uO && (qO = (0, GH.j)(qO, uO, jH))
      }
      const NO = OO => qO.find((yO => jH(yO) === OO)),
        IO = `${HO}|${tO}`,
        [YO, XO] = (0, LO.useState)(null),
        aO = (null === YO || void 0 === YO ? void 0 : YO.context) === IO ? YO.key : null,
        CO = BO ? jH(BO) : null,
        PO = null !== (EO = null !== (kO = NO(CO)) && void 0 !== kO ? kO : NO(aO)) && void 0 !== EO ? EO : qO[0],
        rO = PO ? jH(PO) : null,
        AO = PO ? {
          name: PO.name,
          Cd: PO.Cd
        } : null;
      zO && mO({
        station: JO,
        recipe: AO
      }) && (jO = gO.gameBridge.latest("crafting")), rO !== CO && rO !== aO && XO(rO ? {
        context: IO,
        key: rO
      } : null), (0, LO.useEffect)((() => () => {
        pO.current = null, gO.gameBridge.send("focusCrafting", null)
      }), []);
      const eO = qH(jO.detail, AO) ? jO.detail : null,
        SO = null !== eO && !eO.roomForOne,
        MO = qO.findIndex((OO => jH(OO) === jH(PO))),
        Oy = () => cO.current ? (0, UH.b)(cO.current) : null,
        yy = (0, LO.useRef)(null),
        Ey = (0, LO.useRef)(0);
      Ey.current++;
      const ky = Ey.current;
      (0, LO.useEffect)((() => {
        const OO = yy.current;
        if (!OO || ky <= OO.afterRender) return;
        if (yy.current = null, OO.key !== rO) return;
        const yO = Oy();
        var EO;
        null !== yO && void 0 !== yO && yO.press("primary") && !OO.held && (null === (EO = yO.release) || void 0 === EO || EO.call(yO))
      }));
      const zy = OO => {
          const yO = {
            name: OO.name,
            Cd: OO.Cd
          };
          return {
            choose: () => {
              dO(yO), (0, PB.o)(cO.current)
            },
            craft: () => {
              var OO, EO;
              return dO(yO), jH(yO) !== jH(PO) ? (yy.current = {
                key: jH(yO),
                held: !0,
                afterRender: Ey.current
              }, !0) : null !== (OO = null === (EO = Oy()) || void 0 === EO ? void 0 : EO.press("primary")) && void 0 !== OO && OO
            },
            stopCraft: () => {
              var OO, yO;
              yy.current ? yy.current.held = !1 : null === (OO = Oy()) || void 0 === OO || null === (yO = OO.release) || void 0 === yO || yO.call(OO)
            },
            refuse: () => {
              jH(yO) !== jH(PO) && dO(yO), vO((OO => OO + 1))
            }
          }
        },
        ny = () => {
          var OO, yO, EO;
          (0, PB.o)(null !== (OO = null === (yO = KO.current) || void 0 === yO || null === (EO = yO.querySelector(".CraftableItems")) || void 0 === EO ? void 0 : EO.children[MO]) && void 0 !== OO ? OO : null)
        },
        dy = qO.map(jH).join("|"),
        By = (0, LO.useRef)(dy);
      return (0, LO.useEffect)((() => {
        By.current !== dy && (By.current = dy, GO && MO >= 0 && (0, Ly.h)() && ny())
      })), (0, QO.jsxs)("div", {
        className: "Craftables",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: TH(HO, sO, VO)
        }), (0, QO.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, QO.jsx)(DH.d, {
            className: "CraftingSearch",
            placeholderText: VO("general:searchRecipes"),
            defaultValue: tO,
            maxLength: 100,
            onValueChange: OO => {
              wO(OO)
            },
            blurOnEnter: !0
          }, bO), 0 === qO.length && oO && (0, QO.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: VO("general:noRecipesMatchSearch")
          }), qO.length > 0 && (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsxs)("div", {
              ref: KO,
              className: "CraftablesLeftSide",
              children: [(0, QO.jsx)(bH.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(qO.map((OO => {
                  let {
                    name: yO,
                    Cd: EO,
                    haveIngredients: kO
                  } = OO;
                  return {
                    name: yO,
                    Cd: EO,
                    haveIngredients: kO
                  }
                })))],
                observing: zO,
                children: qO.map((OO => {
                  const {
                    name: yO,
                    Cd: EO,
                    haveIngredients: kO
                  } = OO, LO = jH(OO);
                  return (0, QO.jsx)(sH, {
                    recipeId: LO,
                    itemName: yO,
                    onClick: () => {
                      dO({
                        name: yO,
                        Cd: EO
                      })
                    },
                    isSelected: jH(PO) === LO,
                    haveIngredients: kO,
                    craftable: kO && !lO.has(yO) && !(jH(PO) === LO && SO),
                    setHovered: hO,
                    padActions: zy(OO),
                    marked: iO.has(yO),
                    lock: lO.get(yO),
                    itemInfo: sO
                  }, LO)
                }))
              }), (0, QO.jsx)(lH, {
                selectedIdx: MO,
                hidden: GO && FO.steppingSlots
              })]
            }), (0, QO.jsx)(iH, {
              show: zO,
              recipeItem: PO,
              detail: eO,
              onCraft: nO,
              setHovered: hO,
              craftButtonRef: cO,
              onPadBack: ny,
              showPadShortcut: GO,
              refusedCount: ZO,
              lock: lO.get(PO.name),
              itemInfo: sO
            })]
          })]
        })]
      })
    }
    var NH = EO(2685),
      IH = EO(11537);
    class YH {
      constructor(OO, yO, EO) {
        this.commit = OO, this.delayMs = yO, this.defers = EO, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const OO = this.pending;
          null !== OO && (this.pending = null, this.commit(OO))
        }
      }
      type(OO) {
        this.pending = OO, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(OO) {
        var yO;
        return null !== (yO = this.pending) && void 0 !== yO ? yO : OO
      }
      isHeld() {
        return this.held
      }
      setHeld(OO) {
        this.held = OO, OO || this.flush()
      }
    }

    function XH(OO, yO) {
      for (let EO = OO.indexOf(yO); - 1 !== EO; EO = OO.indexOf(yO, EO + 1))
        if (0 === EO || !/[\p{L}\p{N}]/u.test(OO[EO - 1])) return !0;
      return !1
    }

    function aH(OO) {
      return null === OO ? "creativeInventory:all" : `creativeInventory:${OO}`
    }

    function CH(OO) {
      let {
        category: yO
      } = OO;
      return null === yO ? (0, QO.jsx)(uO.c, {
        name: "layer-group"
      }) : (0, QO.jsx)(iO.c, {
        itemName: Tz.creativeItemCategoryIcons[yO],
        amount: 0
      })
    }

    function PH(OO) {
      let {
        labelKey: yO,
        isSelected: EO,
        onSelect: kO,
        setHovered: LO,
        children: zO
      } = OO;
      return (0, QO.jsx)("div", {
        className: nO()("CreativeCategoryTab", {
          Selected: EO
        }),
        onClick: kO,
        onPointerEnter: OO => {
          (0, eO.v)(OO) || LO(!0, {
            name: {
              translationKey: yO
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          LO(!1)
        },
        children: zO
      })
    }

    function rH(OO) {
      let {
        categories: yO,
        selectedCategory: EO,
        onSelect: kO
      } = OO;
      const {
        t: zO
      } = (0, fO.B)(), [dO, BO] = (0, LO.useState)(!1), HO = (0, LO.useRef)(null), hO = (0, LO.useCallback)((() => {
        BO(!1)
      }), []);
      return (0, NH.d)(HO, hO), (0, QO.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: HO,
        children: [(0, QO.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            BO(!dO)
          },
          children: [(0, QO.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, QO.jsx)(CH, {
              category: EO
            })
          }), (0, QO.jsx)("span", {
            children: zO(aH(EO))
          }), (0, QO.jsx)(uO.c, {
            name: dO ? "caret-up" : "caret-down"
          })]
        }), dO && (0, QO.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: yO.map((OO => (0, QO.jsxs)("div", {
            className: nO()("CreativeCategoryDropdownOption", {
              Selected: EO === OO
            }),
            onClick: () => {
              kO(OO), BO(!1)
            },
            children: [(0, QO.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, QO.jsx)(CH, {
                category: OO
              })
            }), (0, QO.jsx)("span", {
              children: zO(aH(OO))
            })]
          }, null !== OO && void 0 !== OO ? OO : "all")))
        })]
      })
    }
    const WH = (0, LO.memo)((function(OO) {
      let {
        creativeScrollDiv: yO,
        playerInvenNumSlots: EO,
        getSetHoveringForIdx: kO,
        getPointerDownForIdx: zO,
        getPointerUpForIdx: dO,
        creativeSearchVal: HO,
        setCreativeSearchVal: hO,
        creativeCategory: VO,
        setCreativeCategory: tO,
        show: wO
      } = OO;
      const {
        t: bO
      } = (0, fO.B)(), DO = (0, WO.k)("creativeVisibility"), {
        userContext: RO
      } = (0, UO.d)(), FO = (0, cO.k)("canUseDevCreativeItems"), GO = RO.playerHasRank("developer") || !!FO, ZO = (0, LO.useMemo)((() => eH("", DO, GO)), [DO, GO]);
      (0, LO.useEffect)((() => {
        const OO = (0, Tz.creativeItemIds)();
        gO.gameBridge.send("prewarmCreativeIcons", ZO.filter((yO => !(0, Tz.showOnlyInCreativeCategory)(OO[yO]))).slice(0, 63).map((yO => String(OO[yO]))))
      }), [ZO]);
      const vO = (0, LO.useMemo)((() => {
          const OO = (0, Tz.creativeItemIds)(),
            yO = new Set(ZO.map((yO => (0, Tz.creativeCategoryOf)(OO[yO]))));
          return Tz.creativeItemCategories.filter((OO => yO.has(OO)))
        }), [ZO]),
        JO = null !== VO && vO.includes(VO) ? VO : null,
        pO = (0, LO.useMemo)((() => "" === HO ? ZO : eH(HO, DO, GO)), [ZO, HO, DO, GO]),
        mO = (0, LO.useMemo)((() => {
          const OO = (0, Tz.creativeItemIds)();
          return null !== JO ? pO.filter((yO => (0, Tz.creativeCategoryOf)(OO[yO]) === JO)) : "" === HO ? pO.filter((yO => !(0, Tz.showOnlyInCreativeCategory)(OO[yO]))) : pO
        }), [pO, JO, HO]),
        jO = kO();

      function sO(OO) {
        tO(OO), yO.current.scrollTop = 0
      }
      const oO = [null, ...vO],
        {
          isTouchScreen: iO
        } = (0, KO.r)(["isTouchScreen"]),
        lO = !iO,
        TO = (0, LO.useRef)(null),
        [qO, xO] = (0, LO.useState)(0);
      (0, LO.useEffect)((() => {
        const OO = TO.current;
        if (!OO) return;
        const yO = new ResizeObserver((OO => {
          xO(OO[0].contentRect.height)
        }));
        return yO.observe(OO), () => {
          yO.disconnect()
        }
      }), [lO]);
      const NO = (0, LO.useRef)(null),
        IO = (0, LO.useCallback)((function OO() {
          "up" === NO.current ? yO.current.scrollTop -= 10 : "down" === NO.current && (yO.current.scrollTop += 10), NO.current && requestAnimationFrame(OO)
        }), [yO]),
        YO = (0, LO.useCallback)((function(OO) {
          NO.current || (NO.current = OO, IO())
        }), [IO]);

      function XO() {
        NO.current = null
      }
      const aO = (0, LO.useRef)({
        creativeSearchVal: HO,
        setCreativeSearchVal: hO
      });
      aO.current = {
        creativeSearchVal: HO,
        setCreativeSearchVal: hO
      };
      const [CO] = (0, LO.useState)((() => new YH((OO => {
        aO.current.setCreativeSearchVal(OO)
      }), 250, SO.k))), PO = OO => {
        var EO;
        null === (EO = yO.current) || void 0 === EO || EO.classList.toggle("CreativeItemSlotsStale", OO)
      };
      (0, BO.g)(IH.d, (OO => {
        CO.setHeld(OO), OO || PO(!1)
      })), (0, LO.useEffect)((() => CO.flush), [CO]);
      const rO = (0, QO.jsx)(DH.d, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: HO,
          maxLength: 1e4,
          onValueChange: (OO, yO) => {
            "" === CO.getTyped(aO.current.creativeSearchVal) && "" !== OO && tO(null), CO.type(OO), PO(CO.isHeld())
          },
          onEnter: CO.flush,
          blurOnEnter: !0
        }),
        AO = (0, QO.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [iO && (0, QO.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, QO.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                YO("up")
              },
              onPointerLeave: XO,
              onPointerUp: XO,
              children: (0, QO.jsx)(uO.c, {
                name: "arrow-up"
              })
            }), (0, QO.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                YO("down")
              },
              onPointerLeave: XO,
              onPointerUp: XO,
              children: (0, QO.jsx)(uO.c, {
                name: "arrow-up"
              })
            })]
          }), (0, QO.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: yO,
            children: [0 === mO.length && "" !== HO && (0, QO.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: bO("general:noResults")
            }), (0, QO.jsx)(bH.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [HO, JO],
              observerRoot: "CreativeItemSlots",
              observing: wO,
              children: mO.map((OO => {
                const yO = EO + OO;
                return (0, QO.jsx)(Ey, {
                  idx: yO,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: kO(yO),
                  pointerDown: zO(yO),
                  pointerUp: dO(yO)
                }, yO)
              }))
            })]
          })]
        });
      return (0, QO.jsxs)("div", {
        className: nO()("CreativeItemSlotsWrapper", lO ? "WithRail" : "WithDropdown"),
        children: [lO && (0, QO.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: TO,
          style: {
            "--rail-height": qO > 0 ? `${qO}px` : void 0,
            "--tab-rows": Math.ceil(oO.length / 2)
          },
          children: oO.map((OO => (0, QO.jsx)(PH, {
            labelKey: aH(OO),
            isSelected: JO === OO,
            onSelect: () => {
              sO(OO)
            },
            setHovered: jO,
            children: (0, QO.jsx)(CH, {
              category: OO
            })
          }, null !== OO && void 0 !== OO ? OO : "all")))
        }), (0, QO.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, QO.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [rO, !lO && (0, QO.jsx)(rH, {
              categories: oO,
              selectedCategory: JO,
              onSelect: sO
            })]
          }), AO]
        })]
      })
    }));

    function AH(OO) {
      var yO;
      return null !== (yO = (0, lz.d)(OO)) && void 0 !== yO ? yO : ""
    }

    function eH(OO, yO, EO) {
      let {
        publicLobby: kO,
        shownInGame: LO
      } = yO;
      const zO = OO.toLowerCase(),
        nO = (0, Tz.creativeItemIds)(),
        dO = OO => {
          var yO;
          const zO = nO[OO];
          return !(0, Tz.itemIsDisabled)(zO, kO, null === (yO = LO[AH(zO)]) || void 0 === yO || yO, EO)
        };
      if ("" === zO) return nO.map(((OO, yO) => yO)).filter((OO => !(0, Tz.showOnlyInCreativeSearch)(nO[OO]))).filter(dO);
      const BO = function(OO, yO) {
        const EO = [],
          kO = [],
          LO = [];
        for (const [zO, nO] of OO.entries()) nO === yO ? EO.push(zO) : XH(nO, yO) ? kO.push(zO) : nO.includes(yO) && LO.push(zO);
        return [...EO, ...kO, ...LO]
      }(nO.map((OO => AH(OO).toLowerCase())), zO);
      for (const [HO, QO] of(0, Tz.creativeAltNames)())
        for (const OO of QO)
          if (OO.toLowerCase().includes(zO)) {
            const OO = nO.indexOf(HO);
            BO.includes(OO) || BO.push(OO)
          } return BO.filter(dO)
    }
    var SH = EO(41500);

    function MH(OO) {
      return OO > ty.h
    }

    function OQ(OO) {
      const yO = OO / 2,
        EO = [];
      for (let kO = 0; kO < yO / 6; kO++)
        for (let OO = 0; OO < 12; OO++) {
          const LO = OO < 6 ? 0 : yO;
          EO.push(LO + 6 * kO + OO % 6)
        }
      return EO
    }

    function yQ(OO) {
      let {
        numSlots: yO,
        renderSlot: EO
      } = OO;
      const {
        t: kO
      } = (0, fO.B)(), zO = (0, LO.useRef)(null);
      var nO;
      return nO = zO, (0, LO.useLayoutEffect)((() => {
        var OO;
        const yO = null === (OO = nO.current) || void 0 === OO ? void 0 : OO.closest(".InvenBody");
        if (!yO) return;
        const EO = () => {
          yO.style.zoom = "";
          const OO = parseFloat(getComputedStyle(document.documentElement).fontSize),
            EO = window.innerWidth - 2 * OO,
            kO = yO.getBoundingClientRect().width;
          kO > EO && (yO.style.zoom = "" + EO / kO)
        };
        return EO(), window.addEventListener("resize", EO), () => {
          window.removeEventListener("resize", EO), yO.style.zoom = ""
        }
      }), [nO]), (0, QO.jsxs)("div", {
        ref: zO,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, QO.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kO("doubleChest:title")
        }), (0, QO.jsx)("div", {
          className: "GridItemSlots",
          children: OQ(yO).map((OO => EO(OO)))
        })]
      })
    }

    function EQ(OO) {
      let {
        KE: yO,
        initialPasskey: EO
      } = OO;
      const {
        t: kO
      } = (0, fO.B)(), [zO, nO] = (0, LO.useState)(EO), [dO, BO] = (0, LO.useState)(EO);
      (0, LO.useEffect)((() => {
        nO(EO), BO(EO)
      }), [...yO]);
      return (0, QO.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, QO.jsx)("div", {
          className: "SmallTextBold",
          children: kO("ironChest:currentPasskey", {
            currentPasskey: zO.join("")
          })
        }), (0, QO.jsx)(zH, {
          className: "IronChestPasskeyEditor",
          NB: dO,
          onPasskeyUpdated: BO,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            gO.gameBridge.send("changeIronChestPasskey", {
              pos: [...yO],
              NB: [...dO]
            }), nO([...dO])
          }
        })]
      })
    }

    function kQ(OO, yO) {
      return "Iron" === OO.type && OO.ironChest.ownerDbId === yO
    }

    function LQ(OO) {
      let {
        variation: yO,
        canCraft: EO,
        show: kO,
        creativeMounted: LO,
        specialItemRef: zO,
        draggedInfo: dO,
        getSetHovering: BO,
        getPointerDownForIdx: HO,
        getPointerUpForIdx: hO,
        enchantingTablePosition: VO,
        enchantingTableBlockName: tO,
        selectedCraftable: gO,
        dispatchSelectedCraftable: wO,
        creativeScrollDiv: bO,
        creativeSearchVal: DO,
        setCreativeSearchVal: RO,
        creativeCategory: KO,
        setCreativeCategory: cO,
        onCraft: FO
      } = OO;
      const {
        userContext: GO
      } = (0, UO.d)(), {
        t: ZO
      } = (0, fO.B)(), vO = (0, WO.h)("inventory", (OO => OO.chest)), JO = (0, WO.h)("inventory", (OO => OO.player.length)), pO = (0, WO.h)("inventory", (OO => OO.creative));
      if (0 === JO) return null;
      let mO, jO;
      const sO = OO => {
          const yO = JO + OO;
          return (0, QO.jsx)(Ey, {
            idx: yO,
            draggedInfo: dO,
            specialItemInfo: zO.current,
            setHovered: BO(yO),
            pointerDown: HO(yO),
            pointerUp: hO(yO)
          }, yO)
        },
        oO = vO ? (0, SH.d)(vO.type) : null;
      if (oO) mO = nO()("InvenLeftSideChestCustom", oO.className), jO = (0, QO.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: oO.render({
          KE: vO.pos,
          renderSlot: sO
        })
      });
      else if (vO) {
        const OO = vO.pos,
          yO = "Iron" === vO.type || "Moonstone" === vO.type ? vO.type : "Standard";
        mO = `InvenLeftSideChest${yO}`;
        const EO = MH(vO.numSlots);
        jO = (0, QO.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [kQ(vO, GO.whamm) && (0, QO.jsx)(EQ, {
            KE: OO,
            initialPasskey: vO.ironChest.NB
          }), EO && (0, QO.jsx)(yQ, {
            numSlots: vO.numSlots,
            renderSlot: sO
          }), !EO && (0, QO.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, QO.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: ZO("Moonstone" === yO ? "item:moonstoneChest" : "Iron" === yO ? "item:ironChest" : "item:chest")
            }), (0, QO.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(vO.numSlots).fill(0).map(((OO, yO) => sO(yO)))
            })]
          })]
        })
      } else if (!pO || yO && EO)
        if (EO && "Enchanting Table" === yO) mO = `InvenLeftSide${(null!==tO&&void 0!==tO?tO:"").replace(/ /gi,"")}`, jO = (0, QO.jsx)(hH, {
          specialItemInfo: zO.current,
          setHovered: BO,
          pointerDown: HO(AO),
          pointerUp: hO(AO),
          enchantingTablePosition: VO,
          enchantingTableBlockName: tO
        });
        else if (EO && "Salvaging Table" === yO) mO = "InvenLeftSideSalvagingTable", jO = (0, QO.jsx)(tH, {
        specialItemInfo: zO.current,
        setSpecialItemInfo: OO => {
          zO.current = OO
        },
        setHovered: BO,
        pointerDown: HO(AO),
        pointerUp: hO(AO)
      });
      else {
        if (!EO) return null;
        mO = `InvenLeftSide${(null!==yO&&void 0!==yO?yO:"HandCrafting").replace(/ /gi,"")}`, jO = (0, QO.jsx)(xH, {
          show: kO,
          onCraft: FO,
          craftingStation: yO,
          selectedCraftable: gO,
          dispatchSelectedCraftable: wO,
          setHovered: BO()
        })
      } else mO = "InvenLeftSideCreative", jO = LO ? (0, QO.jsx)(WH, {
        creativeScrollDiv: bO,
        playerInvenNumSlots: JO,
        getSetHoveringForIdx: BO,
        getPointerDownForIdx: HO,
        getPointerUpForIdx: hO,
        creativeSearchVal: DO,
        setCreativeSearchVal: RO,
        creativeCategory: KO,
        setCreativeCategory: cO,
        show: kO
      }) : null;
      const iO = !!vO || EO && !!yO;
      return (0, QO.jsx)(fL.b, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${mO}`,
        "data-pad-inventory-start": iO ? "" : void 0,
        children: jO
      })
    }
    var zQ = EO(687),
      nQ = EO(23085),
      dQ = EO(23090),
      BQ = EO(23095);
    const HQ = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: EO(23104)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: dQ
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: BQ
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: EO(23110)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: nQ
      }
    };

    function QQ(OO) {
      const {
        sprite: yO,
        image: EO
      } = HQ[OO];
      return oB(yO, mB.h.ITEM, EO)
    }

    function hQ(OO) {
      let {
        draggedInfo: yO,
        specialItemInfo: EO,
        craftFlyAnims: kO,
        getSetHovering: LO,
        getPointerDownForIdx: zO,
        getPointerUpForIdx: nO,
        variation: dO,
        canCraft: BO,
        isNewSlot: HO
      } = OO;
      const hO = (0, WO.h)("inventory", (OO => OO.player.length));
      return 0 === hO ? null : (0, QO.jsxs)(fL.b, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, QO.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(zQ.c.length).fill(0).map(((OO, VO) => {
            const tO = hO - zQ.c.length + VO;
            return (0, QO.jsx)(Ey, {
              idx: tO,
              draggedInfo: yO,
              specialItemInfo: EO,
              craftFlyHoldbackInfo: Hy(kO, tO),
              setHovered: LO(tO),
              pointerDown: zO(tO),
              pointerUp: nO(tO),
              defaultIconB64: QQ(zQ.c[VO]),
              variation: BO ? dO : void 0,
              showNewDot: HO(tO)
            }, tO)
          }))
        }), (0, QO.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(hO - 10 - zQ.c.length).fill(0).map(((OO, VO) => {
            const tO = hO - zQ.c.length - VO - 1;
            return (0, QO.jsx)(Ey, {
              idx: tO,
              draggedInfo: yO,
              specialItemInfo: EO,
              craftFlyHoldbackInfo: Hy(kO, tO),
              setHovered: LO(tO),
              pointerDown: zO(tO),
              pointerUp: nO(tO),
              variation: BO ? dO : void 0,
              showNewDot: HO(tO)
            }, tO)
          }))
        })]
      })
    }
    var VQ = EO(3154),
      tQ = EO(3138),
      gQ = EO(5509);
    const wQ = ["Unable to create vertex buffer"];
    let bQ = {};
    (0, tQ.onGameReset)((() => {
      bQ = {}
    }));
    var DQ = EO(41505);

    function UQ(OO) {
      const {
        e: yO,
        idx: EO
      } = OO, kO = (0, eO.p)(OO.readInventory(), EO), LO = (0, eO.u)(yO); - 1 === EO ? function(OO, yO) {
        const {
          draggedInfoRef: EO,
          removeItem: kO,
          removeDraggedInfoRef: LO,
          close: zO
        } = OO;
        if (EO.current) {
          const OO = yO && EO.current.amount || 1;
          kO(EO.current.idx, OO, !0) && (EO.current.amount -= OO, EO.current.amount <= 0 && LO())
        } else yO && zO()
      }(OO, LO) : EO === AO ? function(OO, yO) {
        const {
          e: EO,
          draggedInfoRef: kO,
          specialItemRef: LO,
          moveAmtIntoSlot: zO,
          removeDraggedInfoRef: nO
        } = OO;
        if ((0, eO.x)(EO) && LO.current) LO.current = null;
        else if (kO.current && LO.current && (kO.current.idx === LO.current.idx || (0, DQ.c)(kO.current, LO.current)) && kO.current.amount > 0 && LO.current.amount > 0 && LO.current.amount < kH.i.maxItemStackSize)
          if (kO.current.idx === LO.current.idx) {
            if (yO) {
              const OO = Math.min(kO.current.amount, kH.i.maxItemStackSize - LO.current.amount);
              LO.current.amount += OO, kO.current.amount -= OO
            } else kO.current.amount--, LO.current.amount++;
            kO.current.amount <= 0 && nO()
          } else if (yO) {
          const OO = Math.min(kO.current.amount, kH.i.maxItemStackSize - LO.current.amount);
          zO(LO.current.idx, OO) && (LO.current.amount += OO)
        } else {
          zO(LO.current.idx, 1) && LO.current.amount++
        } else if (kO.current && !LO.current && !yO && kO.current.amount > 0) kO.current.amount--, LO.current = {
          idx: kO.current.idx,
          name: kO.current.name,
          attributes: kO.current.attributes,
          amount: 1
        }, kO.current.amount <= 0 && nO();
        else {
          const OO = kO.current;
          kO.current = LO.current, LO.current = OO
        }
      }(OO, LO) : (0, eO.x)(yO) ? function(OO, yO) {
        var EO, kO;
        const {
          idx: LO,
          draggedInfoRef: zO,
          specialItemRef: nO,
          canCraft: dO,
          variation: BO,
          swapSlots: HO,
          moveIntoSlots: QO
        } = OO;
        if (!yO) return;
        let hO = yO.amount;
        LO === (null === (EO = zO.current) || void 0 === EO ? void 0 : EO.idx) && (hO = zO.current.amount <= 0 ? 0 : yO.amount - zO.current.amount);
        LO === (null === (kO = nO.current) || void 0 === kO ? void 0 : kO.idx) && (hO = nO.current.amount <= 0 ? 0 : yO.amount - nO.current.amount);
        if (0 === hO) return;
        const VO = OO.readInventory(),
          tO = VO.player.length,
          gO = VO.chest,
          wO = tO - zQ.c.length,
          bO = () => {
            if (!(0, SO.k)()) return void QO(10, wO, LO, hO);
            const OO = OO => {
              const EO = (0, eO.p)(VO, OO);
              return EO ? {
                amount: EO.amount,
                stacksWithMoved: (0, DQ.c)(EO, yO)
              } : null
            };
            for (const yO of ((OO, yO, EO, kO, LO) => {
                const zO = [];
                let nO = kO;
                if (null !== kO) {
                  let dO = 0;
                  for (let kO = yO; kO < EO; kO++) {
                    const yO = OO(kO);
                    null !== yO && void 0 !== yO && yO.stacksWithMoved && null !== yO.amount && yO.amount > 0 && (dO += Math.max(0, LO - yO.amount))
                  }
                  const BO = Math.min(kO, dO);
                  if (BO > 0 && (zO.push({
                      start: yO,
                      end: EO,
                      amount: BO
                    }), nO = kO - BO), nO <= 0) return zO
                }
                for (let dO = EO - 1; dO >= yO; dO--)
                  if (null === OO(dO)) {
                    zO.push({
                      start: dO,
                      end: dO + 1,
                      amount: nO
                    });
                    break
                  } return zO
              })(OO, 10, wO, hO, kH.i.maxItemStackSize)) QO(yO.start, yO.end, LO, yO.amount)
          };
        if (!dO || "Enchanting Table" !== BO && "Salvaging Table" !== BO) {
          const EO = (0, CO.mb)(yO.name),
            kO = EO ? (0, CO.lb)(EO) : null;
          if (!zQ.c.includes(EO) || LO !== kO && (0, eO.r)(VO, OO.itemInfo, kO, LO))
            if (gO)
              if (LO < tO) {
                var DO, UO;
                const [OO, yO] = null !== (DO = null === (UO = (0, SH.d)(gO.type)) || void 0 === UO ? void 0 : UO.quickMoveRange) && void 0 !== DO ? DO : [0, gO.numSlots];
                QO(tO + OO, tO + yO, LO, hO)
              } else QO(0, tO - zQ.c.length, LO, hO);
          else VO.creative ? LO < 10 ? bO() : LO < tO ? QO(0, 10, LO, hO) : QO(0, tO - zQ.c.length, LO, null !== yO.amount ? kH.i.maxItemStackSize : null) : LO < 10 ? bO() : QO(0, 10, LO, hO);
          else LO < tO - zQ.c.length || LO >= tO ? HO(kO, LO) : (QO(0, tO - zQ.c.length, kO, hO), AB.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else nO.current = {
          idx: LO,
          name: yO.name,
          attributes: yO.attributes,
          amount: null !== yO.amount ? hO : 0
        }
      }(OO, kO) : OO.draggedInfoRef.current ? function(OO, yO, EO, kO) {
        const {
          draggedInfoRef: LO,
          specialItemRef: zO,
          moveAmtIntoSlot: nO,
          swapSlots: dO,
          removeItem: BO,
          removeDraggedInfoRef: HO
        } = OO, QO = OO.readInventory(), hO = LO.current.idx;
        if (EO && (yO === hO || (0, DQ.c)(LO.current, EO)) && LO.current.amount > 0 && (0, eO.e)(EO) > 0 && (EO.amount < kH.i.maxItemStackSize || yO === hO)) kO ? EO.amount + LO.current.amount <= kH.i.maxItemStackSize || yO === hO ? nO(yO, LO.current.amount) : nO(yO, kH.i.maxItemStackSize - EO.amount) : nO(yO, 1);
        else if (LO.current.amount > 0 && !EO) nO(yO, kO ? LO.current.amount : 1);
        else if (kO || EO || 0 === LO.current.amount)
          if (QO.creative && !QO.chest && yO >= QO.player.length) {
            const OO = 0 === LO.current.amount ? 1 : LO.current.amount;
            BO(LO.current.idx, OO, !1) && HO()
          } else {
            var VO;
            const EO = (null === (VO = zO.current) || void 0 === VO ? void 0 : VO.idx) === yO;
            if (dO(yO, LO.current.idx)) {
              const kO = OO.readInventory(),
                nO = (0, eO.p)(kO, hO),
                dO = !kO.chest && kO.creative && LO.current.idx >= kO.player.length;
              if (nO && LO.current.idx !== yO && !dO) {
                let OO = (0, eO.e)(nO);
                EO && (OO -= zO.current.amount), LO.current = EO && 0 === OO ? null : {
                  idx: LO.current.idx,
                  name: nO.name,
                  attributes: nO.attributes,
                  amount: OO
                }
              } else HO()
            }
          }
        else nO(yO, 1)
      }(OO, EO, kO, LO) : function(OO, yO, EO, kO) {
        var LO;
        const {
          draggedInfoRef: zO,
          specialItemRef: nO
        } = OO;
        if (!EO) return;
        let dO = (0, eO.e)(EO);
        const BO = (null === (LO = nO.current) || void 0 === LO ? void 0 : LO.idx) === yO;
        BO && (dO -= nO.current.amount);
        kO || (dO = Math.ceil(dO / 2));
        zO.current = BO && 0 === dO ? null : {
          idx: yO,
          name: EO.name,
          attributes: EO.attributes,
          amount: dO
        }
      }(OO, EO, kO, LO)
    }

    function RQ(OO, yO, EO) {
      return Math.round((yO + OO) * EO) / EO - yO
    }
    const KQ = new WeakMap;

    function cQ(OO) {
      const yO = window.devicePixelRatio || 1,
        EO = KQ.get(OO);
      if (EO && EO.pixelRatio === yO && EO.width === window.innerWidth && EO.height === window.innerHeight) return EO;
      let kO = 0,
        LO = 0;
      const zO = OO.offsetParent;
      if (zO) {
        const OO = zO.getBoundingClientRect();
        kO = OO.left + zO.clientLeft, LO = OO.top + zO.clientTop
      }
      const nO = {
        left: kO,
        top: LO,
        pixelRatio: yO,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Uy.S)(document)
      };
      return KQ.set(OO, nO), nO
    }

    function FQ(OO, yO, EO) {
      const {
        left: kO,
        top: LO,
        pixelRatio: zO
      } = cQ(OO);
      return `translate(${RQ(yO,kO,zO)}px, ${RQ(EO,LO,zO)}px)`
    }

    function fQ(OO) {
      const {
        halfRem: yO
      } = cQ(OO);
      return FQ(OO, yO, yO)
    }

    function GQ(OO, yO) {
      return !!yO && yO.name === OO.name
    }

    function ZQ(OO) {
      return (0, LO.useMemo)((() => {
        const yO = new Map;
        return function() {
          if (!(0, ly.e)()) return OO(...arguments);
          let EO = yO.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === EO && (EO = OO(...arguments), yO.set(arguments.length <= 0 ? void 0 : arguments[0], EO)), EO
        }
      }), [OO])
    }

    function vQ() {
      return gO.gameBridge.latest("inventory")
    }

    function JQ(OO, yO, EO) {
      return gO.gameBridge.send("removeInventoryItem", {
        slot: OO,
        amount: yO,
        drop: EO
      })
    }

    function pQ(OO) {
      return (0, eO.l)(OO, gO.gameBridge.latest("itemInfo"), gO.gameBridge.latest("stationItems").enchantable)
    }

    function mQ(OO) {
      let {
        show: yO,
        close: EO,
        canCraft: kO,
        variation: zO,
        inventoryItemsMoveable: nO,
        setCraftFlyAnims: dO
      } = OO;
      (0, WO.k)("itemInfo");
      const [BO, HO] = (0, LO.useState)(null), [QO, hO] = (0, LO.useState)(null), [VO, tO] = (0, LO.useState)(!1), wO = (0, LO.useRef)(null), bO = (0, LO.useRef)(null), DO = (0, LO.useRef)(null), UO = (0, LO.useRef)(null), [RO, KO] = (0, LO.useReducer)((OO => OO + 1), 0), cO = (0, LO.useCallback)((() => {
        yO && KO()
      }), [yO, KO]), FO = (0, LO.useCallback)((() => {
        bO.current = null, iO.current = null, cO()
      }), [cO]), fO = (0, LO.useCallback)(((OO, yO) => {
        dO((EO => EO.map((EO => "ingredient" === EO.kind ? EO : EO.Gn === OO ? {
          ...EO,
          Gn: yO,
          to: (0, eO.i)(yO)
        } : EO.Gn === yO ? {
          ...EO,
          Gn: OO,
          to: (0, eO.i)(OO)
        } : EO))))
      }), [dO]), GO = (0, LO.useCallback)(((OO, yO) => {
        const EO = uO.current;
        if (EO.x = OO, EO.y = yO, wO.current) !qO.current.isTouch || qO.current.itemBeingDragged && !iO.current ? (wO.current.style.transform = FQ(wO.current, EO.x, EO.y), tO(qO.current.isTouch && !iO.current)) : (wO.current.style.transform = fQ(wO.current), tO(!0));
        else if (UO.current) {
          const EO = UO.current;
          let kO = OO + 10,
            LO = yO + 10;
          const zO = EO.offsetWidth,
            nO = EO.offsetHeight;
          kO + zO > window.innerWidth && (kO = OO - zO - 10), LO + nO > window.innerHeight && (LO = yO - nO - 10), kO < 0 && (kO = 0), LO < 0 && (LO = 0), UO.current.style.transform = `translate(${kO}px, ${LO}px)`
        }
      }), []), ZO = (0, LO.useCallback)((OO => (yO, EO, kO) => {
        if (HO(yO && void 0 !== OO ? OO : null), yO) {
          if (void 0 === OO && !EO) return void
          function(OO, yO) {
            const EO = new Date;
            console.error(`${EO.getUTCHours()}:${EO.getUTCMinutes()}:${EO.getUTCSeconds()}`, OO, yO, null === yO || void 0 === yO ? void 0 : yO.stack), wQ.includes(null === yO || void 0 === yO ? void 0 : yO.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, VQ.e)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${yO.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, gQ.logError)("warning", `${OO}\n ${yO} "\n" ${null===yO||void 0===yO?void 0:yO.stack}`);
            const kO = OO + yO + (null === yO || void 0 === yO ? void 0 : yO.stack);
            kO in bQ || ((0, gQ.logError)("error", `${OO}\n ${yO} "\n" ${null===yO||void 0===yO?void 0:yO.stack}`), bQ[kO] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== OO) {
            var LO;
            const yO = vQ();
            let EO;
            if (EO = OO === AO ? DO.current ? (0, eO.p)(yO, DO.current.idx) : null : (0, eO.p)(yO, OO), !EO) return void hO(null);
            if ((null === (LO = DO.current) || void 0 === LO ? void 0 : LO.idx) === OO) {
              if (0 === (0, eO.e)(EO) - DO.current.amount) return void hO(null)
            }
            hO(pQ(EO))
          } else hO({
            name: EO.name,
            desc: EO.desc,
            fontStyle: "normal"
          })
        } else hO(null);
        kO && setTimeout((() => {
          GO(kO.pageX, kO.pageY)
        }), 0)
      }), [GO]), vO = ZQ(ZO), JO = (0, LO.useCallback)(((OO, yO) => {
        const EO = gO.gameBridge.send("moveInventoryItem", {
          from: bO.current.idx,
          to: OO,
          amount: yO
        });
        return EO ? (bO.current.amount -= yO, bO.current.amount <= 0 && FO()) : console.error("moveInventoryItem failed"), EO
      }), [FO]), pO = (0, LO.useCallback)(((OO, yO) => {
        const EO = DO.current,
          kO = null === EO || void 0 === EO ? void 0 : EO.idx;
        EO && (EO.idx = function(OO, yO, EO) {
          return OO === yO ? EO : OO === EO ? yO : OO
        }(kO, OO, yO));
        const LO = gO.gameBridge.send("swapInventorySlots", {
          a: OO,
          b: yO
        });
        return LO ? fO(OO, yO) : EO && (EO.idx = kO), LO
      }), [fO]), mO = (0, LO.useCallback)(((OO, yO, EO, kO) => {
        const LO = gO.gameBridge.send("quickMoveInventoryItem", {
          slot: EO,
          start: OO,
          end: yO,
          amount: kO
        });
        null !== LO && fO(EO, LO)
      }), [fO]), jO = (0, LO.useCallback)(((OO, yO) => {
        var LO;
        ((OO, yO, EO) => {
          const kO = OO - (EO - zQ.c.length);
          return !(!yO || kO < 0 || kO >= zQ.c.length) && (0, CO.mb)(yO) !== zQ.c[kO]
        })(yO, null === (LO = bO.current) || void 0 === LO ? void 0 : LO.name, vQ().player.length) || (UQ({
          e: OO,
          idx: yO,
          readInventory: vQ,
          itemInfo: gO.gameBridge.latest("itemInfo"),
          draggedInfoRef: bO,
          specialItemRef: DO,
          moveAmtIntoSlot: JO,
          swapSlots: pO,
          moveIntoSlots: mO,
          removeItem: JQ,
          removeDraggedInfoRef: FO,
          close: EO,
          canCraft: kO,
          variation: zO
        }), cO())
      }), [kO, EO, JO, mO, FO, pO, zO, cO]), sO = (0, LO.useRef)(0), oO = (0, LO.useRef)(null), iO = (0, LO.useRef)(null), lO = (0, LO.useRef)(null), TO = (0, LO.useRef)(new Set), uO = (0, LO.useRef)({
        x: 0,
        y: 0
      }), qO = (0, LO.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), xO = (0, LO.useCallback)((() => (lO.current = null, qO.current.itemBeingDragged = !1, clearTimeout(oO.current), !!iO.current && (iO.current = null, cO(), !0))), [cO]);
      (0, LO.useEffect)((() => {
        xO(), TO.current.clear()
      }), [yO]);
      const NO = OO => void 0 !== OO && (TO.current.has(OO) || null !== lO.current && OO !== lO.current),
        IO = OO => {
          qO.current.isTouch = (0, eO.v)(OO)
        },
        YO = ZQ((0, LO.useCallback)((OO => yO => {
          const kO = (0, eO.v)(yO);
          if (kO || GO(yO.pageX, yO.pageY), nO)
            if (NO(yO.pointerId)) void 0 !== yO.pointerId && TO.current.add(yO.pointerId);
            else {
              if (IO(yO), kO) {
                sO.current = yO.timeStamp, qO.current.itemBeingDragged = !0, lO.current = yO.pointerId;
                const EO = (0, eO.p)(vQ(), OO);
                if (EO && EO.amount && EO.amount > 0) {
                  const EO = yO.pageX,
                    kO = yO.pageY,
                    LO = uO.current.x,
                    zO = uO.current.y;
                  clearTimeout(oO.current), oO.current = setTimeout((() => {
                    if (bO.current && bO.current.idx === OO && (Math.abs(EO - uO.current.x) < 20 && Math.abs(kO - uO.current.y) < 20 || LO === uO.current.x && zO === uO.current.y) && qO.current.itemBeingDragged) {
                      const OO = vQ(),
                        EO = OO.creative && !OO.chest && bO.current.idx >= kH.i.numInvenSlots && null !== (0, eO.p)(OO, bO.current.idx).amount ? kH.i.maxItemStackSize : bO.current.amount;
                      iO.current = {
                        initTouchX: yO.pageX,
                        initTouchY: yO.pageY,
                        maxAmount: EO
                      }, bO.current.amount = Math.ceil(bO.current.amount / 2), wO.current.style.transform = fQ(wO.current), tO(!0), cO()
                    }
                  }), 500)
                }
              }
              jO(yO, OO)
            }
          else - 1 === OO && (0, eO.u)(yO) && EO()
        }), [GO, jO, nO, EO, cO])),
        XO = ZQ((0, LO.useCallback)((OO => OO => {
          if (NO(OO.pointerId)) return;
          const yO = (0, eO.v)(OO);
          if (IO(OO), !xO()) {
            if (yO && nO && bO.current && OO.timeStamp - sO.current > 150) {
              const yO = document.elementFromPoint(OO.clientX, OO.clientY);
              if (null !== yO) {
                const EO = yO.getAttribute("data-inven-idx");
                null !== EO ? jO(OO, parseInt(EO)) : yO.classList.contains("InventoryBackgroundScreen") && jO(OO, -1)
              }
            }
            GO(OO.pageX, OO.pageY)
          }
        }), [GO, jO, xO, nO]));
      (0, LO.useEffect)((() => {
        let OO;
        const EO = ["pointerup", "pointercancel"],
          kO = OO => {
            TO.current.has(OO.pointerId) ? setTimeout((() => {
              TO.current.delete(OO.pointerId)
            }), 0) : OO.pointerId === lO.current && setTimeout((() => {
              lO.current === OO.pointerId && xO()
            }), 0)
          };
        if (yO) {
          for (const OO of EO) document.addEventListener(OO, kO, !0);
          if (!qO.current.isTouch) {
            const OO = uO.current;
            GO(OO.x, OO.y)
          }
          OO = OO => {
            OO.preventDefault(), NO(OO.pointerId) || ((0, Yy.f)(OO.pointerType), IO(OO), GO(OO.pageX, OO.pageY), iO.current && OO.pointerId === lO.current && (OO => {
              if (!bO.current) return iO.current = null, void cO();
              const {
                initTouchX: yO,
                maxAmount: EO
              } = iO.current, kO = (OO.pageX - yO) * iO.current.maxAmount / 160, LO = Math.ceil(EO / 2) + Math.ceil(kO);
              bO.current.amount = Math.min(EO, Math.max(1, LO)), cO()
            })(OO))
          }, document.addEventListener("pointermove", OO, !0)
        }
        return () => {
          document.removeEventListener("pointermove", OO, !0);
          for (const OO of EO) document.removeEventListener(OO, kO, !0)
        }
      }));
      const aO = (0, LO.useCallback)((() => {
          if (bO.current) {
            const OO = (0, eO.p)(vQ(), bO.current.idx);
            (!GQ(bO.current, OO) || OO.amount < bO.current.amount) && FO()
          }
        }), [FO]),
        PO = (0, LO.useCallback)((() => {
          const OO = bO.current;
          if (OO) {
            const yO = (0, eO.p)(vQ(), OO.idx);
            GQ(OO, yO) && (OO.attributes = yO.attributes)
          }
        }), []);
      return {
        draggedDomRef: wO,
        draggedInfoRef: bO,
        specialItemRef: DO,
        hoverInfoDomRef: UO,
        longHoldSplitInfoRef: iO,
        currHoveredIdx: BO,
        currHoveredDisplayInfo: QO,
        displayDraggedItemName: VO,
        forceRerenderIfVisible: cO,
        removeDraggedInfoRef: FO,
        checkDraggedItemConsistencyWithInven: aO,
        refreshDraggedAttributes: PO,
        swapSlots: pO,
        getPointerDownForIdx: YO,
        getPointerUpForIdx: XO,
        getSetHovering: vO,
        setCurrHoveredDisplayInfo: hO,
        moveFollowerTo: GO
      }
    }
    class jQ {
      constructor(OO) {
        this.snapshot = [], this.newSlots = new Set, this.update(OO, !1)
      }
      update(OO, yO) {
        const EO = OO.map((OO => {
          var yO;
          return OO ? {
            name: OO.name,
            amount: null !== (yO = OO.amount) && void 0 !== yO ? yO : 1
          } : null
        }));
        EO.forEach(((OO, EO) => {
          const kO = this.snapshot[EO],
            LO = (null === OO || void 0 === OO ? void 0 : OO.name) !== (null === kO || void 0 === kO ? void 0 : kO.name);
          (!OO || LO || OO.amount < kO.amount) && this.newSlots.delete(EO), yO && OO && (LO || OO.amount > kO.amount) && this.newSlots.add(EO)
        })), this.snapshot = EO
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(OO) {
        return this.newSlots.has(OO)
      }
    }
    const sQ = (OO, yO, EO) => ({
        button: yO,
        shiftKey: EO,
        pageX: OO.clientX,
        pageY: OO.clientY,
        clientX: OO.clientX,
        clientY: OO.clientY,
        pointerType: "mouse"
      }),
      oQ = OO => {
        const yO = (0, LO.useRef)(OO);
        yO.current = OO, (0, LO.useEffect)((() => {
          if (!OO.show) return;
          const EO = (OO, EO, kO, LO) => {
              const {
                getPointerDownForIdx: zO,
                getPointerUpForIdx: nO
              } = yO.current;
              zO(OO)(sQ(EO, kO, LO)), nO(OO)(sQ(EO, kO, LO))
            },
            kO = {
              primary: (OO, yO) => {
                EO(OO, yO, 0, !1)
              },
              secondary: (OO, yO) => {
                EO(OO, yO, 2, !1)
              },
              quickMove: (OO, yO) => {
                EO(OO, yO, 0, !0)
              },
              dropHeld: (OO, EO) => {
                yO.current.getPointerDownForIdx(-1)(sQ(EO, OO ? 0 : 2, !1))
              },
              dropSlot: (OO, EO) => {
                yO.current.dropFromIdx(OO, EO)
              },
              swapWithHotbar: (OO, EO) => {
                yO.current.swapWithHotbar(OO, EO)
              },
              cancel: () => {
                yO.current.removeDraggedInfoRef()
              },
              isHolding: () => !!yO.current.draggedInfoRef.current,
              hasItemAt: OO => {
                const {
                  draggedInfoRef: EO,
                  specialItemRef: kO
                } = yO.current;
                if (OO === AO) return !!kO.current;
                const LO = (0, eO.p)(gO.gameBridge.latest("inventory"), OO);
                return !!LO && ((OO, yO, EO) => Oy(yO, EO.map((yO => MO(yO, OO)))))(OO, (0, eO.e)(LO), [EO.current, kO.current]).shown
              },
              hover: (OO, EO) => {
                const {
                  moveFollowerTo: kO,
                  getSetHovering: LO
                } = yO.current;
                kO(EO.clientX, EO.clientY), LO(null !== OO && void 0 !== OO ? OO : void 0)(null !== OO, void 0, {
                  pageX: EO.clientX,
                  pageY: EO.clientY
                })
              },
              moveTo: OO => {
                yO.current.moveFollowerTo(OO.clientX, OO.clientY)
              },
              close: () => {
                yO.current.close()
              }
            };
          return (0, PB.n)(kO)
        }), [OO.show])
      };

    function iQ(OO) {
      const [yO, EO] = (0, LO.useState)(OO);
      return OO && !yO && EO(!0), (0, LO.useEffect)((() => {
        if (yO) return;
        let OO = !0;
        const kO = () => {
            OO && (OO = !1, EO(!0))
          },
          LO = "function" === typeof window.requestIdleCallback,
          zO = LO ? window.requestIdleCallback(kO, {
            timeout: 2e3
          }) : void 0,
          nO = setTimeout(kO, LO ? 2e3 : 1e3);
        return () => {
          OO = !1, clearTimeout(nO), void 0 !== zO && window.cancelIdleCallback(zO)
        }
      }), [yO]), yO
    }
    var lQ = EO(4308),
      TQ = EO(38226),
      uQ = EO(40471),
      qQ = EO(5993),
      xQ = EO(38158);
    new URLSearchParams(window.location.search);
    const NQ = {
      wear: {},
      armour: null,
      fps: null
    };
    const IQ = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Uy.b}`,
      YQ = ".EffectInfosWrapper, .ChatIcons",
      XQ = {
        height: 0,
        top: 0
      };

    function aQ(OO) {
      let {
        show: yO
      } = OO;
      const EO = (0, LO.useRef)(null),
        {
          isTouchScreen: kO
        } = (0, KO.r)(["isTouchScreen"]),
        {
          height: zO,
          top: dO
        } = function(OO, yO, EO) {
          const [kO, zO] = (0, LO.useState)(XQ), nO = (0, LO.useCallback)((OO => {
            (0, Od.flushSync)((() => {
              zO((yO => yO.height === OO.height && yO.top === OO.top ? yO : OO))
            }))
          }), []);
          return (0, LO.useLayoutEffect)((() => {
            var kO;
            const LO = null === (kO = OO.current) || void 0 === kO ? void 0 : kO.parentElement,
              zO = null === LO || void 0 === LO ? void 0 : LO.querySelector(".InvenBody"),
              dO = null === LO || void 0 === LO ? void 0 : LO.closest(".EntireInventoryWrapper");
            if (!LO || !(zO instanceof HTMLElement) || !(dO instanceof HTMLElement)) return;
            const BO = matchMedia(Gy.c),
              HO = () => {
                if (BO.matches) return void nO(XQ);
                const OO = LO.getBoundingClientRect().left,
                  yO = zO.getBoundingClientRect(),
                  kO = dO.getBoundingClientRect().left + (parseFloat(getComputedStyle(dO).paddingLeft) || 0),
                  HO = EO ? function() {
                    const OO = document.querySelector(".InGameHeaderAndChat");
                    if (!(OO instanceof HTMLElement) || null === OO.querySelector(".Chat")) return null;
                    const yO = OO.getBoundingClientRect();
                    if (0 === yO.width) return null;
                    const EO = parseFloat(getComputedStyle(OO).maxHeight),
                      kO = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      LO = Number.isFinite(EO) ? EO : Math.min(22 * kO, .4 * window.innerHeight);
                    return {
                      floor: yO.top + LO,
                      right: yO.right
                    }
                  }() : null,
                  QO = LO.getBoundingClientRect().top,
                  hO = EO => {
                    const kO = OO - xQ.h - EO * qQ.b,
                      LO = null !== HO && HO.right > kO ? HO.floor : -1 / 0,
                      zO = Math.ceil(Math.max(yO.top + (yO.height - EO * (1 - xQ.f)) / 2, LO) - QO);
                    return {
                      top: zO,
                      height: Math.min(EO, Math.floor((yO.bottom - QO - zO) / (1 - xQ.f)))
                    }
                  },
                  VO = (0, xQ.u)(OO - kO, yO.height);
                if (0 === VO) return void nO(XQ);
                const tO = yO.top + (yO.height - VO * (1 - xQ.f)) / 2,
                  gO = null !== HO && HO.floor > tO ? yO.bottom : tO + VO * (1 - xQ.f);
                let wO = kO;
                for (const EO of document.querySelectorAll(IQ)) {
                  const yO = EO.getBoundingClientRect();
                  yO.width > 0 && yO.height > 0 && yO.left < OO && yO.top < gO && yO.bottom > tO && "visible" === getComputedStyle(EO).visibility && (wO = Math.max(wO, yO.right))
                }
                const bO = (0, xQ.u)(OO - wO, yO.height);
                let DO = hO(bO);
                if (null !== HO) {
                  const yO = hO(Math.min(bO, Math.floor((OO - xQ.h - HO.right) / qQ.b)));
                  DO = yO.height >= DO.height ? yO : DO
                }
                nO(DO.height < xQ.l ? XQ : DO)
              },
              QO = new ResizeObserver(HO);
            QO.observe(LO), QO.observe(zO), QO.observe(dO);
            for (const OO of document.querySelectorAll(YQ)) QO.observe(OO);
            const hO = document.querySelector(".TopLeftElements");
            yO && EO && null !== hO && QO.observe(hO);
            const VO = new MutationObserver(HO),
              tO = document.querySelector(".InGameUi");
            return null !== tO && VO.observe(tO, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              QO.disconnect(), VO.disconnect()
            }
          }), [OO, yO, EO, nO]), kO
        }(EO, yO, !kO),
        BO = zO > 0,
        HO = yO && BO,
        [hO, VO] = (0, LO.useState)((() => (0, xQ.p)(CQ(gO.gameBridge.latest("inventory").player)))),
        tO = function(OO, yO, EO, kO) {
          var zO;
          const nO = (0, LO.useRef)(null),
            [dO, BO] = (0, LO.useState)(!1),
            [HO, QO] = (0, LO.useState)(!1),
            hO = (0, bO.l)(),
            {
              userContext: VO
            } = (0, UO.d)(),
            tO = (0, WO.h)("players", (OO => {
              var yO, EO;
              const kO = null === OO.localId ? null : null !== (yO = null === (EO = OO.byId[OO.localId]) || void 0 === EO ? void 0 : EO.cosmetics) && void 0 !== yO ? yO : null;
              return null === kO ? null : JSON.stringify(kO)
            })),
            wO = (0, LO.useMemo)((() => ({
              ...null === tO ? VO.getPlayerCosmetics() : JSON.parse(tO),
              ...NQ.wear
            })), [tO, VO]),
            DO = (0, LO.useRef)(wO),
            RO = (0, LO.useRef)(new Map),
            KO = (0, LO.useCallback)((() => {
              const OO = nO.current;
              if (null !== OO)
                for (const EO of NB.q) {
                  var yO;
                  const kO = null !== (yO = DO.current[EO]) && void 0 !== yO ? yO : (0, lQ.e)(EO);
                  RO.current.get(EO) !== kO && (RO.current.set(EO, kO), OO.setCosmetic(EO, kO))
                }
            }), []);
          (0, LO.useEffect)((() => {
            if (!HO && EO) {
              if (!yO) return hO.whenShown((() => {
                const OO = setTimeout((() => {
                  QO(!0)
                }), 6e3);
                return () => {
                  clearTimeout(OO)
                }
              }));
              QO(!0)
            }
          }), [HO, EO, yO, hO]), (0, LO.useEffect)((() => {
            const yO = OO.current;
            if (!HO || null === yO) return;
            const EO = TQ.h.openCharacter(yO, "player");
            nO.current = EO, EO.setStill(!0), RO.current.clear(), KO(), EO.setArmour(CQ(gO.gameBridge.latest("inventory").player));
            const kO = (0, uQ.n)();
            let LO = !1;
            const zO = EO.ready.then((() => {
              if (!LO) return Promise.all(NB.q.map((OO => EO.untilDrawn(OO))))
            }));
            let dO;
            const QO = new Promise((OO => {
              dO = setTimeout(OO, 1e4)
            }));
            return Promise.race([zO, QO]).catch((OO => {
              console.warn("[inventory-character] the character couldn't draw", OO)
            })).finally((() => {
              kO(), LO || BO(!0)
            })), () => {
              LO = !0, clearTimeout(dO), kO(), nO.current = null, EO.close()
            }
          }), [HO, OO, KO]), (0, LO.useEffect)((() => {
            DO.current = wO;
            const OO = nO.current;
            if (null === OO) return;
            if (KO(), !yO) return void OO.setParked(dO);
            let EO = requestAnimationFrame((() => {
              EO = requestAnimationFrame((() => {
                OO.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(EO)
            }
          }), [yO, dO, wO, KO]);
          const cO = null !== (zO = NQ.fps) && void 0 !== zO ? zO : xQ.d,
            FO = "still" === cO ? null : cO,
            fO = null !== FO && (kO || (0, xQ.w)(wO));
          return (0, LO.useEffect)((() => {
            const OO = nO.current;
            if (!HO || null === OO || !fO || null === FO) return;
            OO.setStill(!1);
            const EO = yO && FO > 0 ? (0, uQ.n)(FO) : void 0;
            return () => {
              null === EO || void 0 === EO || EO(), OO.setStill(!0)
            }
          }), [HO, yO, fO, FO]), (0, LO.useEffect)((() => {
            const yO = OO.current;
            if (!HO || null === yO) return;
            const EO = new ResizeObserver((OO => {
              let [yO] = OO;
              const {
                width: EO,
                height: kO
              } = yO.contentRect;
              var LO;
              EO > 0 && kO > 0 && (null === (LO = nO.current) || void 0 === LO || LO.resize(EO, kO))
            }));
            return EO.observe(yO), () => {
              EO.disconnect()
            }
          }), [HO, OO]), nO
        }(EO, HO, BO, hO);
      (0, WO.c)("inventory", (OO => {
        var yO;
        let {
          player: EO
        } = OO;
        const kO = CQ(EO);
        null === (yO = tO.current) || void 0 === yO || yO.setArmour(kO), VO((0, xQ.p)(kO))
      }));
      const wO = Math.round(zO * qQ.b);
      return (0, QO.jsx)("div", {
        ref: EO,
        className: nO()("InventoryCharacter", {
          InventoryCharacterHidden: !HO
        }),
        style: {
          height: zO,
          width: wO,
          right: `calc(100% + ${xQ.h}px)`,
          top: dO
        },
        "aria-hidden": !0
      })
    }

    function CQ(OO) {
      var yO;
      return null !== (yO = function(OO) {
        const yO = NQ.armour;
        return null === yO ? null : Uint32Array.from(zQ.c, (EO => {
          const kO = OO(`${yO.material} ${EO}`);
          return void 0 === kO ? 0 : kO | yO.tier << 16
        }))
      }(lz.b)) && void 0 !== yO ? yO : (0, xQ.t)(OO, lz.b)
    }
    const PQ = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      rQ = PQ || "beside" === yd.c.inventory_character_v1;
    const WQ = (0, LO.memo)((function(OO) {
      var yO;
      let {
        show: EO,
        onOpen: kO,
        onClose: zO,
        variation: dO
      } = OO;
      (0, Yy.q)(), (0, Yy.m)(EO);
      const HO = (0, LO.useRef)(null),
        hO = (0, LO.useRef)(null),
        VO = function(OO) {
          const [yO, EO] = (0, LO.useState)(!0), [kO, zO] = (0, LO.useState)(!1), nO = (0, LO.useRef)(null), dO = (0, LO.useRef)(null), BO = (0, cO.k)("_shield"), HO = (0, LO.useRef)(null), QO = (0, cO.k)("_health"), hO = (0, LO.useRef)(null);

          function VO(OO) {
            const yO = Date.now() + OO;
            yO < dO.current || (EO(!1), clearTimeout(nO.current), dO.current = yO, nO.current = setTimeout((() => {
              EO(!0)
            }), OO))
          }
          return (0, LO.useEffect)((() => {
            VO(MB);
            const OO = eB.d.subscribe("requestingPlayVideoAd", (() => {
              VO(MB)
            }));
            return () => {
              clearTimeout(nO.current), eB.d.unsubscribe(OO)
            }
          }), []), (0, LO.useEffect)((() => {
            (HO.current > BO || hO.current > QO) && VO(6e4), HO.current = BO, hO.current = QO
          }), [BO, QO]), (0, LO.useEffect)((() => {
            let yO = null;
            return OO ? yO = setTimeout((() => {
              zO(!0)
            }), 250) : zO(!1), () => {
              clearTimeout(yO)
            }
          }), [OO]), yO && kO
        }(EO);
      (0, BO.k)(CB.b, null);
      const tO = (0, CB.h)(),
        wO = tO.some((OO => OO.panel)),
        {
          userContext: DO
        } = (0, UO.d)(),
        RO = (0, WO.h)("inventory", (OO => {
          const yO = OO.chest;
          return null !== yO && (MH(yO.numSlots) || kQ(yO, DO.whamm))
        })),
        FO = iQ(EO),
        fO = (0, WB.b)(EO && FO),
        GO = iQ(EO);
      (0, LO.useEffect)((() => {
        EO && (PQ || (0, yd.p)("inventory_character_v1"), (0, ly.h)())
      }), [EO]);
      const [ZO, vO] = (0, LO.useState)([]), JO = (0, LO.useCallback)((OO => {
        vO((yO => yO.filter((yO => yO.id !== OO))))
      }), []), pO = (0, LO.useRef)(null), mO = (0, LO.useRef)(0), jO = (0, LO.useCallback)((() => {
        pO.current && (mO.current = pO.current.scrollTop), zO()
      }), [zO]), sO = (0, aO.e)(), oO = (0, cO.k)("inventoryItemsMoveable") && !sO, iO = (0, cO.k)("canCraft"), {
        clientEscMenuOptions: lO
      } = (0, KO.r)(["clientEscMenuOptions"]), TO = (0, LO.useRef)(null);
      TO.current || (TO.current = new jQ(gO.gameBridge.latest("inventory").player));
      const uO = TO.current,
        {
          draggedDomRef: qO,
          draggedInfoRef: xO,
          specialItemRef: NO,
          hoverInfoDomRef: IO,
          longHoldSplitInfoRef: YO,
          currHoveredIdx: XO,
          currHoveredDisplayInfo: PO,
          displayDraggedItemName: rO,
          forceRerenderIfVisible: SO,
          removeDraggedInfoRef: MO,
          checkDraggedItemConsistencyWithInven: Oy,
          refreshDraggedAttributes: yy,
          swapSlots: Ey,
          getPointerDownForIdx: ky,
          getPointerUpForIdx: Ly,
          getSetHovering: zy,
          setCurrHoveredDisplayInfo: ny,
          moveFollowerTo: dy
        } = mQ({
          show: EO,
          close: jO,
          canCraft: iO,
          variation: dO,
          inventoryItemsMoveable: oO,
          setCraftFlyAnims: vO
        });
      (0, LO.useEffect)((() => {
        const OO = !EO && null !== gO.gameBridge.latest("inventory").chest;
        if (OO && gO.gameBridge.send("closeChest", null), EO || (uO.clearMarks(), zy(null)(!1)), OO) {
          AB.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [EO]), (0, WO.c)("chestToggled", (OO => {
        if (OO ? kO() : EO && jO(), OO) {
          AB.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Hy = (0, bO.l)(),
        hy = (0, LO.useRef)(!1);
      (0, WO.c)("inventory", (OO => {
        let {
          player: yO
        } = OO;
        const kO = (0, aO.b)();
        var LO, zO, nO;
        (kO && !hy.current && uO.clearMarks(), uO.update(yO, !EO && Hy.shown && !kO && !hy.current), hy.current = kO, NO.current) && (NO.current = (zO = NO.current, nO = null !== (LO = yO[NO.current.idx]) && void 0 !== LO ? LO : null, GQ(zO, nO) ? (zO.attributes = nO.attributes, null !== nO.amount && zO.amount > nO.amount && (zO.amount = nO.amount), zO) : null));
        yy(), null !== XO && zy(XO)(!0), SO()
      })), (0, LO.useEffect)((() => (gO.gameBridge.send("setInventoryOpen", EO), () => {
        gO.gameBridge.send("setInventoryOpen", !1)
      })), [EO]);
      const Vy = (OO, yO) => {
        if (sO) return;
        if (OO === AO) return void(OO => {
          const yO = NO.current;
          if (!yO || null === (0, eO.p)(gO.gameBridge.latest("inventory"), yO.idx)) return;
          const EO = OO ? Math.max(yO.amount, 1) : 1,
            kO = yO.amount - EO;
          if (!gO.gameBridge.send("removeInventoryItem", {
              slot: yO.idx,
              amount: EO,
              drop: !0
            })) return;
          const LO = NO.current;
          LO && (LO.amount = Math.min(LO.amount, kO), LO.amount <= 0 && (NO.current = null)), SO()
        })(yO);
        const EO = null === OO ? null : (0, eO.p)(gO.gameBridge.latest("inventory"), OO);
        if (null !== EO) {
          var kO, LO, zO;
          const nO = yO && null !== (kO = EO.amount) && void 0 !== kO ? kO : 1;
          gO.gameBridge.send("removeInventoryItem", {
            slot: OO,
            amount: nO,
            drop: !0
          }), OO === (null === (LO = xO.current) || void 0 === LO ? void 0 : LO.idx) && (xO.current.amount -= nO, xO.current.amount <= 0 && MO(), SO()), OO === (null === (zO = NO.current) || void 0 === zO ? void 0 : zO.idx) && (NO.current = null, SO())
        }
      };
      (0, WO.c)("inventoryDropRequested", (OO => {
        EO && XO !== AO && Vy(XO, OO)
      }));
      const ty = (OO, yO) => {
        if (!oO) return;
        let EO = yO;
        if (yO === AO) {
          if (!NO.current) return;
          EO = NO.current.idx
        }
        const kO = Ey(OO, EO);
        if (kO && xO.current && (xO.current.idx === EO ? xO.current.idx = OO : xO.current.idx === OO && (xO.current.idx = EO)), kO && yO === AO) {
          const OO = (0, eO.p)(gO.gameBridge.latest("inventory"), EO);
          NO.current = OO ? {
            idx: EO,
            name: OO.name,
            attributes: OO.attributes,
            amount: (0, eO.e)(OO)
          } : null
        }
        SO()
      };
      (0, WO.c)("numberKeyPressed", (OO => {
        null !== XO && EO && ty(OO - 1, XO)
      })), (0, LO.useEffect)((() => {
        EO || (NO.current = null, MO(), ny(null))
      }), [EO, MO, ny, NO]), (0, LO.useEffect)((() => {
        sO && (NO.current = null, MO())
      }), [sO, MO, NO]);
      const gy = NO.current;
      (0, LO.useEffect)((() => {
        XO === AO && zy(AO)(!0)
      }), [gy, XO, zy]);
      const wy = () => {
        Oy(), yy(), SO()
      };
      (0, WO.c)("chestRefreshed", wy), (0, WO.c)("inventorySynced", wy);
      const [by, Dy] = (0, LO.useState)(new Map), Uy = null !== (yO = by.get(dO)) && void 0 !== yO ? yO : null, Ry = (OO, yO) => {
        Dy((EO => {
          const kO = EO.get(OO);
          return kO && kO.name === yO.name && kO.Cd === yO.Cd ? EO : new Map(EO).set(OO, yO)
        }))
      };
      (0, BO.g)("craftingRecipesEdited", (() => {
        SO()
      })), (0, BO.g)(GH.c, (OO => {
        let {
          variation: yO,
          itemName: EO
        } = OO;
        Ry(yO, {
          name: EO,
          Cd: 0
        })
      }));
      const [Ky, cy] = (0, LO.useState)(null), [Fy, fy] = (0, LO.useState)(null);
      (0, WO.c)("enchantingTableOpened", (OO => {
        let {
          position: yO,
          blockName: EO
        } = OO;
        cy(yO), fy(EO)
      }));
      const [Gy, Zy] = (0, LO.useState)(""), [vy, Jy] = (0, LO.useState)(null);
      (0, LO.useEffect)((() => {
        EO && pO.current && (pO.current.scrollTop = mO.current)
      }), [EO]);
      return oQ({
        show: EO,
        close: jO,
        draggedInfoRef: xO,
        specialItemRef: NO,
        getPointerDownForIdx: ky,
        getPointerUpForIdx: Ly,
        getSetHovering: zy,
        moveFollowerTo: dy,
        removeDraggedInfoRef: MO,
        dropFromIdx: Vy,
        swapWithHotbar: ty
      }), (0, LO.useEffect)((() => {
        Ny({
          draggedInfo: xO.current,
          specialItemInfo: NO.current,
          setHovered: zy,
          pointerDown: ky,
          pointerUp: Ly,
          variation: iO ? dO : void 0,
          craftFlyAnims: ZO
        })
      })), (0, LO.useEffect)((() => Iy), []), (0, QO.jsxs)(JL.b, {
        show: EO,
        style: {
          touchAction: EO ? "none" : void 0
        },
        children: [xO.current && (0, QO.jsx)(OH, {
          draggedInfo: xO.current,
          toAddRef: qO
        }), xO.current && rO && (0, QO.jsx)(yH, {
          className: "DraggedInvenItemName",
          displayInfo: pQ(xO.current),
          domRef: null
        }), !xO.current && PO && (0, QO.jsx)(yH, {
          displayInfo: PO,
          domRef: IO
        }), YO.current && xO.current && (0, QO.jsx)(EH, {
          info: YO.current,
          draggedInfo: xO.current
        }), ZO.map((OO => (0, QO.jsx)(Qy, {
          anim: OO,
          onComplete: JO
        }, OO.id))), (0, QO.jsx)(cL.e, {
          show: EO,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: jO,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: ky(-1),
          pointerUp: Ly(-1),
          doGameplayStartStopOnShow: !0
        }), FO && (0, QO.jsxs)("div", {
          ref: fO,
          className: "EntireInventoryWrapper",
          children: [(0, QO.jsx)("div", {
            ref: HO,
            className: "InventoryAdOuter",
            children: (0, AL.m)() && (0, QO.jsx)(GL.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: HO
              },
              verticalAlign: "start",
              showing: EO && VO,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, QO.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, QO.jsxs)("div", {
              className: nO()("Inventory", {
                WithGameButtons: tO.length > 0,
                WithPanelButtons: wO,
                WideChestOpen: RO
              }),
              children: [(0, QO.jsx)("div", {
                className: "InventoryFiller"
              }), (0, QO.jsx)(rB, {
                show: EO,
                buttons: tO
              }), (0, QO.jsxs)("div", {
                className: "InvenBody",
                children: [(0, QO.jsx)(LQ, {
                  variation: dO,
                  canCraft: iO,
                  show: EO,
                  creativeMounted: GO,
                  specialItemRef: NO,
                  draggedInfo: xO.current,
                  getSetHovering: zy,
                  getPointerDownForIdx: ky,
                  getPointerUpForIdx: Ly,
                  enchantingTablePosition: Ky,
                  enchantingTableBlockName: Fy,
                  selectedCraftable: Uy,
                  dispatchSelectedCraftable: OO => {
                    Ry(dO, OO)
                  },
                  creativeScrollDiv: pO,
                  creativeSearchVal: Gy,
                  setCreativeSearchVal: Zy,
                  creativeCategory: vy,
                  setCreativeCategory: Jy,
                  onCraft: function(OO, yO) {
                    let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (Oy(), (OO || EO.length > 0) && vO((yO => {
                        const kO = [...yO],
                          LO = yO.filter((OO => "ingredient" === OO.kind)).length;
                        for (const OO of EO.slice(0, Math.max(0, 24 - LO))) kO.push({
                          id: By(),
                          ...OO,
                          to: OO.to
                        });
                        return OO && kO.push({
                          id: By(),
                          ...OO,
                          to: (0, eO.i)(OO.Gn)
                        }), kO
                      })), null !== yO && oO) {
                      var kO;
                      const OO = gO.gameBridge.latest("inventory");
                      (0, CO.mb)(null === (kO = (0, eO.p)(OO, yO)) || void 0 === kO ? void 0 : kO.name) ? ky(yO)({
                        button: 0,
                        shiftKey: !0
                      }): Ey(yO, OO.selectedSlot)
                    }
                  }
                }), (0, QO.jsx)(hQ, {
                  draggedInfo: xO.current,
                  specialItemInfo: NO.current,
                  craftFlyAnims: ZO,
                  getSetHovering: zy,
                  getPointerDownForIdx: ky,
                  getPointerUpForIdx: Ly,
                  variation: dO,
                  canCraft: iO,
                  isNewSlot: OO => lO.showNewItemIndicator && uO.isNew(OO)
                })]
              }), rQ && (0, QO.jsx)(aQ, {
                show: EO && !sO
              })]
            }), (0, QO.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, QO.jsx)("div", {
                ref: hO,
                className: "InventoryAd",
                children: (0, QO.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var AQ = EO(1745);
    const eQ = (0, LO.memo)((function(OO) {
      let {
        show: yO,
        onOpen: EO,
        onClose: kO
      } = OO;
      const zO = (0, LO.useRef)(0),
        nO = () => (0, AQ.f)() && !(0, AQ.l)() && zO.current <= 2;
      yO = nO() && yO;
      const dO = () => {
        zO.current++, kO()
      };
      (0, BO.g)("ctrlCrouchWithoutFullscreen", (() => {
        nO() && EO()
      })), (0, BO.g)("displaymodeFullscreenChange", (OO => {
        yO && OO && dO()
      }));
      const HO = "crazygames" === iL.siteUsed;
      return (0, QO.jsx)(cL.e, {
        close: dO,
        escDoesExit: !0,
        show: yO,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, QO.jsxs)(fL.b, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, QO.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), HO && (0, QO.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, QO.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, QO.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!HO && (0, QO.jsx)(ZL.j, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, AQ.q)(), dO()
              },
              children: (0, QO.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, QO.jsx)(ZL.N, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                dO()
              },
              children: (0, QO.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var SQ = EO(5204),
      MQ = EO(5223),
      Oh = EO(5024),
      yh = EO(5167),
      Eh = EO(6130),
      kh = EO(6135);

    function Lh(OO, yO) {
      return (0, yh.m)(!0, OO, yO) ? () => {
        !async function(OO) {
          await Oh.c.refresh();
          const {
            data: yO,
            failed: EO
          } = Oh.c.getState();
          if (null === yO || EO) return;
          const kO = Oh.c.getExclusion(OO);
          if ("blocked" === kO) return;
          const LO = null === kO;
          lk.NotificationProvider.showCustomPopup({
            body: yO => {
              const EO = EO => ({
                text: Eh.k[EO].text,
                onClick: () => {
                  yO(), (0, kh.e)(EO, OO, null)
                }
              });
              return (0, QO.jsx)(Wn.g, {
                title: LO ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: OO
                  }
                },
                secondary: LO ? EO("ignore") : void 0,
                confirm: EO("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: yO
                },
                destructive: !0
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(OO)
      } : null
    }
    EO(5219);
    const zh = (0, LO.memo)((function(OO) {
      let {
        show: yO,
        onOpen: EO,
        onClose: kO
      } = OO;
      const [zO, nO] = (0, LO.useState)(""), [dO, HO] = (0, LO.useState)(""), [hO, VO] = (0, LO.useState)(null), [tO, wO] = (0, LO.useState)(null), bO = (0, WO.k)("hiddenPlayerNames"), DO = {
        kind: "worldCodeLine",
        onSubmit: (OO, yO) => {
          kO(), gO.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: tO,
            policy: OO,
            details: yO
          })
        }
      }, UO = {
        kind: "player",
        shownPlayerName: (0, Cd.h)(zO, bO),
        onSubmit: (OO, yO) => {
          kO(), (0, MQ.e)({
            playerId: dO,
            playerName: zO,
            chatMsgId: tO,
            policyId: OO,
            details: yO,
            onAccepted: Lh(zO, bO)
          })
        }
      };
      return (0, BO.g)("OpenReportMenu", (OO => {
        let {
          playerEId: yO,
          playerName: kO,
          Rd: LO,
          serverChatMsgId: zO
        } = OO;
        HO(yO), nO(kO), VO(LO), wO(zO), EO()
      })), (0, QO.jsx)(cL.e, {
        show: yO,
        close: kO,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, QO.jsx)(fL.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: yO && (0, QO.jsx)(SQ.d, {
            reported: null === dO ? DO : UO,
            chatMessage: hO,
            inGame: !0,
            onCancel: kO
          })
        })
      })
    }));
    var nh = EO(40883),
      dh = EO(5213);
    const Bh = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Hh = (0, LO.memo)((function(OO) {
        var yO, EO;
        let {
          show: kO,
          onOpen: zO,
          onClose: nO
        } = OO;
        const {
          t: dO
        } = (0, fO.B)(), [HO, hO] = (0, LO.useState)(null), [VO, tO] = (0, LO.useState)(0);
        (0, BO.g)("OpenDiscordReportBox", (OO => {
          gO.gameBridge.send("requestDiscordReportKey", OO), hO(null), tO(0), zO()
        })), (0, BO.g)("setDiscordReportKey", hO);
        const wO = kO && null === HO;
        (0, LO.useEffect)((() => {
          if (!wO) return;
          const OO = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), hO({
              ly: null,
              Ty: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(OO)
          }
        }), [wO]);
        const bO = null !== (yO = null === HO || void 0 === HO ? void 0 : HO.ly) && void 0 !== yO ? yO : null,
          DO = null !== (EO = null === HO || void 0 === HO ? void 0 : HO.Ty) && void 0 !== EO ? EO : null;
        return (0, QO.jsx)(cL.e, {
          show: kO,
          close: nO,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, QO.jsx)(fL.b, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, QO.jsxs)(Wn.g, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === DO ? "report:discordReportDescription" : void 0,
              confirm: null === DO ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(nh.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === DO ? "general:cancel" : "general:ok",
                onClick: nO
              },
              padStartsOn: "cancel",
              children: [null !== DO && (0, QO.jsx)(dh.c, {
                children: dO(Bh[DO])
              }), null === DO && (0, QO.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, QO.jsx)(fL.b, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== bO && void 0 !== bO ? bO : dO("report:loadingReportKey")
                }), (0, QO.jsx)(ZL.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(bO).catch((OO => {
                      console.error("Failed to copy report key:", OO)
                    })), tO(Date.now())
                  },
                  disabled: Date.now() - VO < 1e3 || !bO,
                  children: Date.now() - VO < 1e3 ? dO("general:copied") : dO("general:copy")
                })]
              })]
            })
          })
        })
      })),
      Qh = {
        "game:sandbox": {
          "customLobbyBlock:classicLobbySpawn": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:classicLobbySpawnDescription"
          }
        },
        "game:bedwars": {
          "customLobbyBlock:bedwarsBeds": {
            blocks: ["Red Bed", "Blue Bed", "Lime Bed", "Yellow Bed", "Cyan Bed", "White Bed", "Pink Bed", "Gray Bed"],
            tooltip: "customLobbyBlock:bedwarsBedsDescription"
          },
          "customLobbyBlock:bedwarsChests": {
            blocks: ["Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:bedwarsChestsDescription"
          },
          "customLobbyBlock:bedwarsTeamSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)", "Spawn Block (Lime)", "Spawn Block (Yellow)", "Spawn Block (Cyan)", "Spawn Block (White)", "Spawn Block (Pink)", "Spawn Block (Gray)"],
            tooltip: "customLobbyBlock:bedwarsTeamSpawnsDescription"
          },
          "customLobbyBlock:bedwarsShopkeeperSpawns": {
            blocks: ["Wizard Shop Spawn Block", "Trader Shop Spawn Block"],
            tooltip: "customLobbyBlock:bedwarsShopkeeperSpawnsDescription"
          },
          "customLobbyBlock:bedwarsGenerators": {
            blocks: ["Generator Spawn Block (Red)", "Generator Spawn Block (Blue)", "Generator Spawn Block (Lime)", "Generator Spawn Block (Yellow)", "Generator Spawn Block (Cyan)", "Generator Spawn Block (White)", "Generator Spawn Block (Pink)", "Generator Spawn Block (Gray)", "Generator Spawn Block (Diamond)", "Generator Spawn Block (Moonstone)", "Generator Spawn Block (Ore)"],
            tooltip: "customLobbyBlock:bedwarsGeneratorsDescription"
          }
        },
        "game:skyWars": {
          "customLobbyBlock:skywarsBlocks": {
            blocks: ["Spawn Block (White)", "Chest", "Moonstone Chest"],
            tooltip: "customLobbyBlock:skywarsBlocksDescription"
          }
        },
        "game:cubeWarfare": {
          "customLobbyBlock:cubeWarfareSpawns": {
            blocks: ["Spawn Block (White)"],
            tooltip: "customLobbyBlock:cubeWarfareSpawnsDescription"
          }
        },
        "game:bridge": {
          "customLobbyBlock:bridgeSpawns": {
            blocks: ["Spawn Block (Red)", "Spawn Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeSpawnsDescription"
          },
          "customLobbyBlock:bridgeGoals": {
            blocks: ["Goal Block (Red)", "Goal Block (Blue)"],
            tooltip: "customLobbyBlock:bridgeGoalsDescription"
          }
        },
        "game:rocketSpleef": {
          "customLobbyBlock:rocketSpleefSpawns": {
            blocks: ["Spawn Block (White)", "Drop Location Block"],
            tooltip: "customLobbyBlock:rocketSpleefSpawnsDescription"
          }
        },
        "game:rocketObby": {
          "customLobbyBlock:rocketObbyBlocks": {
            blocks: ["Spawn Block (White)", "Checkpoint Block", "Finish Block", "Obby Death Block", "Obby Absorb Block", "Obby Absorb Death Block"],
            tooltip: "customLobbyBlock:rocketObbyBlocksDescription"
          }
        }
      },
      hh = (0, LO.memo)((function(OO) {
        let {
          show: yO,
          onOpen: EO,
          onClose: kO
        } = OO;
        const [zO, nO] = (0, LO.useState)(null), dO = (0, LO.useRef)(0), HO = (0, LO.useRef)(null), {
          t: hO
        } = (0, fO.B)();
        (0, BO.g)("EditCustomLobbyBlock", (OO => {
          let {
            pos: yO
          } = OO;
          nO(yO), null !== yO && EO(), HO.current.scrollTo(0, dO.current)
        }));
        const VO = OO => {
          gO.gameBridge.send("setCustomLobbyBlock", {
            pos: zO,
            blockName: OO
          }), kO()
        };
        return (0, QO.jsx)(cL.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: kO,
          escDoesExit: !0,
          show: yO,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, QO.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: HO,
            onScroll: () => {
              dO.current = HO.current.scrollTop
            },
            children: (0, QO.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Qh).map((OO => {
                let [yO, EO] = OO;
                return (0, QO.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, QO.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: hO(yO)
                  }), (0, QO.jsx)(fL.b, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(EO).map((OO => {
                      let [yO, {
                        tooltip: EO,
                        blocks: kO
                      }] = OO;
                      return (0, QO.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, QO.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [hO(yO), (0, QO.jsx)(TO.e, {
                            hoverInfo: hO(EO),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, QO.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: kO.map((OO => (0, QO.jsx)(Vh, {
                            blockName: OO,
                            selectBlock: VO
                          }, OO)))
                        })]
                      }, yO)
                    }))
                  })]
                }, yO)
              }))
            })
          })
        })
      })),
      Vh = (0, LO.memo)((function(OO) {
        var yO;
        let {
          blockName: EO,
          selectBlock: kO
        } = OO;
        const LO = (0, lz.b)(EO),
          zO = null !== (yO = void 0 === LO ? void 0 : (0, Tz.displayNameOf)(LO)) && void 0 !== yO ? yO : EO,
          nO = void 0 === LO ? void 0 : (0, Tz.descriptionOf)(LO);
        return (0, QO.jsx)(TO.g, {
          tooltipInner: (0, QO.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, QO.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, QO.jsx)(HO.b, {
                text: zO
              })
            }), nO && (0, QO.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, QO.jsx)(HO.b, {
                text: nO
              })
            })]
          }),
          children: (0, QO.jsx)(fL.b, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => kO(EO),
            children: (0, QO.jsx)(iO.c, {
              itemName: EO,
              amount: 1
            })
          })
        }, EO)
      }));
    var th = EO(3775);

    function gh() {
      const OO = (0, WO.k)("itemInfo");
      return (0, LO.useMemo)((() => function(OO) {
        return {
          getDefaultItemStat(yO, EO) {
            var kO;
            const LO = OO[yO];
            return "description" === EO ? null === LO || void 0 === LO ? void 0 : LO.description : null !== (kO = null === LO || void 0 === LO ? void 0 : LO.displayName) && void 0 !== kO ? kO : yO
          }
        }
      }(OO)), [OO])
    }
    const wh = (0, LO.memo)((function(OO) {
        var yO, EO, kO, zO, dO, HO, hO, VO, tO, gO, wO, bO, DO, UO, RO, KO, cO, FO, GO, ZO, vO, JO, pO;
        let {
          togglePointerLock: mO,
          show: jO,
          onOpen: sO,
          onClose: oO
        } = OO;
        const {
          t: lO
        } = (0, fO.B)(), qO = gh(), xO = (0, LO.useRef)(null), IO = (0, LO.useRef)(th.d.MobHungerLevel.Hungry), YO = (0, LO.useRef)(null), XO = (0, NO.d)(), aO = (0, LO.useRef)(null), CO = (0, LO.useRef)(null), PO = xO.current;
        (0, LO.useEffect)((() => {
          if (!jO) return;
          const OO = TQ.h.openPet(aO.current);
          return CO.current = OO, () => {
            OO.close(), CO.current = null
          }
        }), [jO]), (0, LO.useEffect)((() => {
          jO && PO && CO.current.show(function(OO) {
            var yO;
            let {
              mobType: EO,
              mobSettings: kO
            } = OO;
            return {
              mobType: EO,
              variation: null !== (yO = kO.variation) && void 0 !== yO ? yO : "default",
              metaInfo: kO.metaInfo,
              tamed: !(0, ty.C)(kO.ownerDbId)
            }
          }(PO))
        }), [jO, PO]), (0, LO.useEffect)((() => {
          const OO = () => {
            var OO;
            const yO = th.d.getMobHungerLevel(null === (OO = xO.current) || void 0 === OO ? void 0 : OO.mobSettings.petInfo.lastFedAt);
            if (yO !== IO.current && (IO.current = yO, XO()), YO.current) {
              var EO;
              const OO = Date.now(),
                yO = th.d.getNextStateAt(null === (EO = xO.current) || void 0 === EO ? void 0 : EO.mobSettings.petInfo.lastFedAt);
              let kO = Math.floor((yO - OO) / 1e3),
                LO = "";
              if (kO > 3600) {
                LO += Math.floor(kO / 60 / 60).toString().padStart(2, "0"), LO += ":", kO %= 3600
              }
              const zO = kO % 60;
              LO += Math.floor(kO / 60).toString().padStart(2, "0"), LO += ":", LO += zO.toString().padStart(2, "0"), YO.current.textContent = LO
            }
          };
          OO();
          const yO = setInterval(OO, 250);
          return () => {
            clearInterval(yO)
          }
        }), [PO, XO]), (0, BO.g)("showPetUi", (OO => {
          let {
            mobType: yO,
            mobSettings: EO
          } = OO;
          xO.current = {
            mobType: yO,
            mobSettings: EO
          }, jO || sO()
        }));
        const rO = null === (yO = xO.current) || void 0 === yO ? void 0 : yO.mobSettings.health,
          WO = null === (EO = xO.current) || void 0 === EO ? void 0 : EO.mobSettings.maxHealth,
          AO = th.d.getFriendshipLevelInfo(null !== (kO = null === (zO = xO.current) || void 0 === zO ? void 0 : zO.mobSettings.petInfo.friendshipPoints) && void 0 !== kO ? kO : 0);
        return (0, QO.jsx)(cL.e, {
          className: "PetUIOuter",
          close: oO,
          escDoesExit: !0,
          show: jO,
          togglePointerLock: mO,
          forcePointerUnlock: jO,
          globallyUniqueKey: "PetUI",
          children: (0, QO.jsx)("div", {
            className: "PetUI",
            children: (0, QO.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, QO.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, QO.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (dO = null === (HO = xO.current) || void 0 === HO ? void 0 : HO.mobSettings.name) && void 0 !== dO ? dO : "Your Pet"
                }), (0, QO.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: aO
                })]
              }), (0, QO.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, ty.C)(null === (hO = xO.current) || void 0 === hO ? void 0 : hO.mobSettings.petInfo.friendshipPoints) && (0, QO.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, QO.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: lO("mobAiPlugin:friendshipTitle")
                  }), (0, QO.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: th.d.getIconsFromFriendshipPoints(null !== (VO = xO.current.mobSettings.petInfo.friendshipPoints) && void 0 !== VO ? VO : 0).map(((OO, yO) => (0, QO.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: OO,
                        amount: 1
                      })
                    }, yO)))
                  }), (0, QO.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, QO.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${AO.totalPointsForNextLevel>0?Math.max(AO.pointsIntoCurrentLevel/AO.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: th.d.getFriendshipBarText(AO)
                      })]
                    })
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, QO.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: lO("mobAiPlugin:hungerTitle")
                  }), (0, QO.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: th.d.hungerLevelIcons[IO.current].map(((OO, yO) => (0, QO.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: OO,
                        amount: 1
                      })
                    }, yO)))
                  }), (0, QO.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [lO(th.d.hungerLevelTranslations[IO.current].translationKey), IO.current !== th.d.MobHungerLevel.Starving && !(0, ty.C)(null === (tO = xO.current) || void 0 === tO ? void 0 : tO.mobSettings.petInfo.lastFedAt) && (0, QO.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [lO("mobAiPlugin:nextFeedIn", {
                        state: lO(th.d.hungerLevelTranslations[IO.current + 1].translationKey)
                      }), ":", " ", (0, QO.jsx)("span", {
                        ref: YO
                      })]
                    })]
                  })]
                }), (0, QO.jsx)(TO.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: lO("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: nO()("PetUIQuickStatsItem", {
                      Disabled: (0, ty.C)(rO) || (0, ty.C)(WO)
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, ty.C)(rO) || (0, ty.C)(WO) ? "" : (0, QO.jsxs)(QO.Fragment, {
                        children: [Math.ceil(rO), (0, QO.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(WO)]
                        })]
                      })
                    })]
                  })
                }), (0, QO.jsx)(TO.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: lO("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: nO()("PetUIQuickStatsItem", {
                      Disabled: (0, ty.C)(null === (gO = xO.current) || void 0 === gO ? void 0 : gO.mobSettings.attackDamage) || xO.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (wO = xO.current) || void 0 === wO ? void 0 : wO.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, QO.jsx)(TO.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: lO("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: nO()("PetUIQuickStatsItem", {
                      Disabled: (0, ty.C)(null === (bO = xO.current) || void 0 === bO ? void 0 : bO.mobSettings.secondaryAttackDamage) || xO.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (DO = xO.current) || void 0 === DO ? void 0 : DO.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, QO.jsx)(TO.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: lO("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: nO()("PetUIQuickStatsItem", {
                      Disabled: (0, ty.C)(null === (UO = xO.current) || void 0 === UO ? void 0 : UO.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (RO = null === (KO = xO.current) || void 0 === KO || null === (cO = KO.mobSettings.baseRunningSpeed) || void 0 === cO ? void 0 : cO.toFixed(2)) && void 0 !== RO ? RO : ""
                    })]
                  })
                }), (0, QO.jsx)(TO.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, QO.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: lO("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, QO.jsxs)("div", {
                    className: nO()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (FO = xO.current) || void 0 === FO ? void 0 : FO.mobSettings.metaInfo)
                    }),
                    children: [(0, QO.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, QO.jsx)(iO.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, QO.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (GO = xO.current) || void 0 === GO ? void 0 : GO.mobSettings.metaInfo) ? (0, QO.jsx)(uO.c, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, ty.C)(null === (ZO = xO.current) || void 0 === ZO ? void 0 : ZO.mobSettings.tameInfo) && (0, QO.jsxs)(QO.Fragment, {
                  children: [(0, QO.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(Dh, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: th.d.feedTextColours[th.d.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, QO.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: xO.current.mobSettings.petInfo.superlikedFoodKnown ? (0, QO.jsx)(bh, {
                            food: xO.current.mobSettings.petInfo.superlikedFood
                          }) : (0, QO.jsx)(Dh, {
                            icon: "Question Mark",
                            displayName: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownTitle"
                            },
                            description: {
                              translationKey: "mobAiPlugin:superlikedFoodUnknownDescription"
                            }
                          })
                        })
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(Dh, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: th.d.feedTextColours[th.d.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (vO = xO.current.mobSettings.tameInfo.likedFoods) || void 0 === vO ? void 0 : vO.filter((OO => !xO.current.mobSettings.petInfo.superlikedFoodKnown || OO !== xO.current.mobSettings.petInfo.superlikedFood)).map((OO => (0, QO.jsx)(bh, {
                          food: OO
                        }, OO)))
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(Dh, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: th.d.feedTextColours[th.d.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (JO = xO.current.mobSettings.tameInfo.neutralFoods) || void 0 === JO ? void 0 : JO.map((OO => (0, QO.jsx)(bh, {
                          food: OO
                        }, OO)))
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, QO.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, QO.jsx)(Dh, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: th.d.feedTextColours[th.d.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, QO.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (pO = xO.current.mobSettings.tameInfo.dislikedFoods) || void 0 === pO ? void 0 : pO.map((OO => (0, QO.jsx)(bh, {
                          food: OO
                        }, OO)))
                      })]
                    })]
                  }), xO.current.mobSettings.tameInfo.levelUpBonuses && (0, QO.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: th.d.MAX_LEVEL + 1
                    }).map(((OO, yO) => {
                      const EO = yO;
                      if (0 === EO) return null;
                      const kO = xO.current.mobSettings.tameInfo.levelUpBonuses[EO],
                        LO = th.d.getBonusDisplayInfo(qO, xO.current.mobSettings, xO.current.mobType, kO);
                      return (0, QO.jsxs)("div", {
                        className: nO()("PetUIFeedDropContainer", {
                          Selected: EO === th.d.getFriendshipLevelInfo(xO.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, QO.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: EO
                          }).map(((OO, yO) => (0, QO.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, QO.jsx)(iO.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${EO}-${yO}`)))
                        }), (0, QO.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: LO && (0, QO.jsx)(Dh, {
                            icon: LO.icon,
                            displayName: LO.displayName,
                            description: LO.description
                          })
                        })]
                      }, EO)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      bh = (0, LO.memo)((function(OO) {
        let {
          food: yO,
          includeDescription: EO = !1
        } = OO;
        const kO = gh(),
          LO = kO.getDefaultItemStat(yO, "displayName"),
          zO = kO.getDefaultItemStat(yO, "description");
        return (0, QO.jsx)(Dh, {
          icon: yO,
          displayName: LO,
          description: EO ? zO : null
        })
      })),
      Dh = (0, LO.memo)((function(OO) {
        let {
          icon: yO,
          displayName: EO,
          description: kO,
          tintColor: LO,
          className: zO = "PetUIFoodItem"
        } = OO;
        return (0, QO.jsx)(TO.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, QO.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, QO.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, QO.jsx)(HO.b, {
                text: EO
              })
            }), kO && (0, QO.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, QO.jsx)(HO.b, {
                text: kO
              })
            })]
          }),
          children: (0, QO.jsx)("div", {
            className: zO,
            children: (0, QO.jsx)(iO.c, {
              itemName: yO,
              amount: 1,
              tintColor: LO
            })
          })
        })
      }));
    var Uh = EO(41514);

    function Rh(OO) {
      return "inventory" === OO
    }

    function Kh(OO) {
      return () => {
        hy.c.toggleDialog(OO)
      }
    }

    function ch() {
      hy.c.closeDialog()
    }
    const Fh = {
        cantCrouchIfNotFullscreen: Kh("cantCrouchIfNotFullscreen"),
        makeReport: Kh("makeReport"),
        makeDiscordReport: Kh("makeDiscordReport"),
        editBook: Kh("editBook"),
        editNameTag: Kh("editNameTag"),
        inventory: () => {
          if (!gO.gameBridge.latest("localPlayerAlive")) return void gO.gameBridge.send("closeChest", null);
          const OO = hy.c.topDialog();
          "inventory" === (null === OO || void 0 === OO ? void 0 : OO.menu) && null === OO.opt || hy.c.toggleDialog("inventory")
        },
        writeOnBoard: Kh("writeOnBoard"),
        codeEditor: Kh("codeEditor"),
        lobbyCodeEditor: Kh("lobbyCodeEditor"),
        customLobbyBlockEditor: Kh("customLobbyBlockEditor"),
        ironChestPasskeyInput: Kh("ironChestPasskeyInput"),
        petUi: Kh("petUi")
      },
      fh = (0, LO.memo)((function() {
        var OO, yO;
        const EO = (0, hy.m)(),
          kO = null !== (OO = null === EO || void 0 === EO ? void 0 : EO.menu) && void 0 !== OO ? OO : null,
          zO = null !== (yO = null === EO || void 0 === EO ? void 0 : EO.opt) && void 0 !== yO ? yO : null,
          nO = (0, WO.k)("fullInventory"),
          dO = (0, bO.l)();
        return (0, LO.useEffect)((() => dO.whenShown((() => hy.c.registerDialogGate((OO => ! function(OO, yO) {
          return OO && "ironChestPasskeyInput" === yO
        }(!gO.gameBridge.latest("localPlayerAlive"), OO)))))), [dO]), (0, BO.g)("appManagerUpdated|menuStack", (OO => {
          const yO = (0, Vy.D)(OO);
          null !== yO && (0, Ek.C)(Ek.f, {
            keepsMovement: Rh(yO.menu)
          })
        })), (0, LO.useEffect)((() => {
          null === kO && (0, Ek.y)(Ek.f)
        }), [kO]), (0, WO.c)("localPlayerAliveSet", (OO => {
          OO || function() {
            (0, jy.i)();
            const OO = hy.c.topDialog();
            null !== OO && sy.has(OO.menu) && hy.c.closeDialog()
          }()
        })), (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)(DL.g, {
            show: "clientGame" === kO
          }), (0, QO.jsx)(eQ, {
            show: "cantCrouchIfNotFullscreen" === kO,
            onOpen: Fh.cantCrouchIfNotFullscreen,
            onClose: ch
          }), (0, QO.jsx)(zh, {
            show: "makeReport" === kO,
            onOpen: Fh.makeReport,
            onClose: ch
          }), (0, QO.jsx)(Hh, {
            show: "makeDiscordReport" === kO,
            onOpen: Fh.makeDiscordReport,
            onClose: ch
          }), (0, QO.jsx)(aB, {
            show: "editBook" === kO,
            onOpen: Fh.editBook,
            onClose: ch
          }), (0, QO.jsx)(xB, {
            show: "editNameTag" === kO,
            onOpen: Fh.editNameTag,
            onClose: ch
          }), nO && (0, QO.jsx)(WQ, {
            show: "inventory" === kO,
            onOpen: Fh.inventory,
            onClose: ch,
            variation: "inventory" === kO ? zO : null
          }), (0, QO.jsx)(UB, {
            show: "inviteLink" === kO,
            onClose: ch,
            option: "inviteLink" === kO ? zO : null
          }), (0, QO.jsx)(jd, {
            show: "retentionFeatures" === kO,
            onClose: ch
          }), (0, QO.jsx)(qB, {
            show: "writeOnBoard" === kO,
            onOpen: Fh.writeOnBoard,
            onClose: ch
          }), !jn.b && (0, QO.jsx)(Uh.CodeEditor, {
            show: "lobbyCodeEditor" === kO,
            onOpen: Fh.lobbyCodeEditor,
            onClose: ch,
            isLobbyCode: !0
          }), (0, QO.jsx)(Uh.CodeEditor, {
            show: "codeEditor" === kO,
            onOpen: Fh.codeEditor,
            onClose: ch,
            isLobbyCode: !1
          }), (0, QO.jsx)(hh, {
            show: "customLobbyBlockEditor" === kO,
            onOpen: Fh.customLobbyBlockEditor,
            onClose: ch
          }), (0, QO.jsx)(LH, {
            show: "ironChestPasskeyInput" === kO,
            onOpen: Fh.ironChestPasskeyInput,
            onClose: ch
          }), (0, QO.jsx)(wh, {
            togglePointerLock: !0,
            show: "petUi" === kO,
            onOpen: Fh.petUi,
            onClose: ch
          })]
        })
      }));
    var Gh = EO(41612),
      Zh = EO(5324);
    var vh = EO(5531);

    function Jh(OO, yO) {
      (0, LO.useLayoutEffect)((() => {
        let yO, EO;
        const kO = requestAnimationFrame((() => {
          EO = setTimeout((() => {
            EO = void 0;
            const kO = OO();
            yO = "function" === typeof kO ? kO : void 0
          }), 0)
        }));
        return () => {
          var OO;
          cancelAnimationFrame(kO), clearTimeout(EO), null === (OO = yO) || void 0 === OO || OO()
        }
      }), yO)
    }
    const ph = [5, 5, 5],
      mh = [7, 4, 4, 4];

    function jh(OO) {
      return OO.reduce(((OO, yO) => OO + yO), 0)
    }

    function sh(OO, yO, EO, kO, LO) {
      const zO = OO.getContext("2d");
      if (!zO) return null;
      const nO = yO.color,
        dO = `${yO.fontWeight} ${LO}px ${yO.fontFamily}`,
        BO = () => {
          OO.width = EO, OO.height = kO, zO.fillStyle = nO, zO.textAlign = "center", zO.textBaseline = "middle", zO.font = dO
        };
      return BO(), {
        ctx: zO,
        reset: BO
      }
    }
    const oh = (0, LO.memo)((function(OO) {
      let {
        show: yO,
        asText: EO
      } = OO;
      const kO = (0, LO.useRef)(null),
        zO = (0, LO.useRef)(null),
        nO = (0, LO.useRef)(null),
        dO = (0, LO.useRef)(null),
        BO = (0, bO.l)();
      return (0, LO.useEffect)((() => BO.whenShown((() => {
        let OO = 0,
          yO = 0,
          EO = performance.now(),
          kO = 0;
        const LO = (0, cn.M)((() => {
          var LO, zO, BO;
          OO++, yO++;
          const HO = performance.now();
          if (HO - EO < 1e3) return;
          const QO = Math.round(OO / (HO - EO) * 1e3);
          if (nO.current = QO, null === (LO = dO.current) || void 0 === LO || LO.call(dO, QO), OO = 0, EO = HO, QO >= 55) return void(kO = 0);
          if (kO += 1, kO < 15) return;
          const hO = null !== (zO = FO.i.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== zO ? zO : 0,
            [VO, wO] = mL.e.get("minChunkAddDist");
          if (function(OO, yO) {
              const EO = gO.gameBridge.lookup("GK", null);
              return null !== EO && (EO.horizontal > OO || EO.vertical > yO)
            }(VO, wO) && (null !== (BO = FO.i.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== BO ? BO : 0) + 432e5 < Date.now() && hO < 3) {
            FO.i.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            lk.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((OO => {
              "notificationTornDown" !== OO && (OO ? (gO.gameBridge.send("setChunkAddDistance", {
                horizontal: VO,
                vertical: wO
              }), FO.i.setItem("chunkHorizAddDist", VO), FO.i.setItem("chunkVertAddDist", wO), tO.l.Bh("updatedChunkLoadDist"), FO.i.setItem("decreaseLoadDistPromptDeniedCount", 0)) : FO.i.setItem("decreaseLoadDistPromptDeniedCount", hO + 1))
            }))
          }
        }));
        let zO = performance.now();
        yO = 0;
        let BO = null,
          HO = !document.hidden,
          QO = !1;

        function hO() {
          const OO = performance.now() - zO,
            EO = 1e3 * yO / OO;
          HO && !QO && (null === BO && (BO = EO), Zh.d.setFps(EO, BO)), yO = 0, zO = performance.now()
        }
        let VO = setInterval(hO, vh.b);

        function wO() {
          yO = 0, zO = performance.now(), clearInterval(VO), VO = setInterval(hO, vh.b)
        }

        function bO() {
          const OO = HO;
          HO = !document.hidden, !OO && HO && wO()
        }
        document.addEventListener("visibilitychange", bO);
        const DO = (0, tO.n)(pL.C, (OO => {
          const yO = QO;
          QO = (0, pL.F)(OO), yO && !QO && wO()
        }));
        return () => {
          LO(), document.removeEventListener("visibilitychange", bO), DO(), clearInterval(VO)
        }
      }))), [BO]), Jh((() => {
        var OO;
        if (EO) {
          const OO = document.createTextNode("");
          zO.current.appendChild(OO);
          const yO = function(OO) {
            return yO => {
              const EO = yO.toString();
              OO.data !== EO && (OO.data = EO)
            }
          }(OO);
          return dO.current = yO, null !== nO.current && yO(nO.current), () => {
            OO.remove(), dO.current = null
          }
        }
        if (!yO || dO.current) return;
        const LO = kO.current,
          BO = window.getComputedStyle(LO.parentElement),
          HO = null !== (OO = window.devicePixelRatio) && void 0 !== OO ? OO : 1,
          QO = parseFloat(BO.fontSize) * HO,
          hO = Math.round(3 * QO),
          VO = Math.round(QO),
          tO = sh(LO, BO, hO, VO, QO);
        if (!tO) return;
        const {
          ctx: gO,
          reset: wO
        } = tO, bO = OO => {
          wO(), gO.fillText(OO.toString(), LO.width / 2, LO.height / 2)
        };
        dO.current = bO, null !== nO.current && bO(nO.current)
      }), [yO, EO]), (0, QO.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: yO ? "flex" : "none"
        },
        children: [(0, QO.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), EO && (0, QO.jsx)("span", {
          className: "FpsText",
          ref: zO
        }), !EO && (0, QO.jsx)("canvas", {
          className: "FpsCanvas",
          ref: kO,
          width: 48,
          height: 16
        })]
      })
    }));

    function ih(OO) {
      return Math.sign(OO) * Math.round(100 * Math.abs(OO))
    }

    function lh(OO) {
      let {
        getCoordinates: yO,
        showChunkCoords: EO,
        columns: kO
      } = OO;
      const zO = (0, LO.useRef)(null);
      return Jh((() => {
        var OO;
        const LO = zO.current,
          nO = window.getComputedStyle(LO.parentElement),
          dO = null !== (OO = window.devicePixelRatio) && void 0 !== OO ? OO : 1,
          BO = parseFloat(nO.fontSize) * dO,
          HO = Math.round(BO * jh(kO)),
          QO = Math.round(BO),
          hO = sh(LO, nO, HO, QO, BO);
        if (!hO) return;
        const {
          ctx: VO,
          reset: tO
        } = hO;
        let wO = !0,
          bO = 0,
          DO = 0,
          UO = 0,
          RO = 0,
          KO = 0,
          cO = 0;
        const FO = () => {
          wO = !0
        };
        document.fonts.load(VO.font).then(FO, FO);
        const fO = () => {
          tO(), FO()
        };
        LO.addEventListener("contextrestored", fO);
        let GO = performance.now();
        const ZO = (0, cn.P)((() => {
          var OO, zO, nO, dO, HO, QO;
          const hO = performance.now();
          hO - GO >= 1e3 && (GO = hO, tO(), FO());
          const [fO, ZO, vO] = yO(), JO = ih(fO), pO = ih(ZO), mO = ih(vO);
          let jO = null;
          if (EO) {
            const OO = gO.gameBridge.lookup("localPos", null);
            jO = (0, ty.U)(OO[0], OO[1], OO[2])
          }
          const sO = null !== (OO = null === (zO = jO) || void 0 === zO ? void 0 : zO[0]) && void 0 !== OO ? OO : 0,
            oO = null !== (nO = null === (dO = jO) || void 0 === dO ? void 0 : dO[1]) && void 0 !== nO ? nO : 0,
            iO = null !== (HO = null === (QO = jO) || void 0 === QO ? void 0 : QO[2]) && void 0 !== HO ? HO : 0;
          if (!wO && JO === bO && pO === DO && mO === UO && sO === RO && oO === KO && iO === cO) return;
          wO = !1, bO = JO, DO = pO, UO = mO, RO = sO, KO = oO, cO = iO;
          const lO = [(JO / 100).toFixed(2), (pO / 100).toFixed(2), (mO / 100).toFixed(2)];
          jO && lO.unshift(`${sO} ${oO} ${iO}`), VO.clearRect(0, 0, LO.width, LO.height);
          const TO = LO.height / 2;
          let uO = 0;
          for (let yO = 0; yO < lO.length; yO++) {
            const OO = BO * kO[yO];
            VO.fillText(lO[yO], uO + OO / 2, TO, OO), uO += OO
          }
        }));
        return () => {
          ZO(), LO.removeEventListener("contextrestored", fO)
        }
      }), [yO, EO, kO]), (0, QO.jsx)("div", {
        className: "CoordinateUI",
        children: (0, QO.jsx)("canvas", {
          ref: zO,
          className: "CoordinateCanvas",
          width: 16 * jh(kO),
          height: 16
        })
      })
    }
    const Th = (0, LO.memo)((function() {
        const OO = (0, LO.useCallback)((() => {
          const OO = gO.gameBridge.lookup("localPos", null);
          return [OO[0], OO[1], OO[2]]
        }), []);
        return (0, QO.jsx)(lh, {
          getCoordinates: OO,
          showChunkCoords: !1,
          columns: ph
        })
      })),
      uh = (0, LO.memo)((function() {
        const OO = (0, LO.useCallback)((() => {
          const OO = gO.gameBridge.lookup("localPos", null),
            yO = kH.i.Zh;
          let EO = OO[0] % yO,
            kO = OO[1] % yO,
            LO = OO[2] % yO;
          return EO < 0 && (EO += yO), kO < 0 && (kO += yO), LO < 0 && (LO += yO), [EO, kO, LO]
        }), []);
        return (0, QO.jsx)(lh, {
          getCoordinates: OO,
          showChunkCoords: !0,
          columns: mh
        })
      }));
    var qh = EO(2633),
      xh = EO(1770);
    const Nh = (0, LO.memo)((function() {
      const OO = (0, cO.g)("maxAuraLevel");
      return 0 === OO ? null : (0, QO.jsx)(Ih, {
        maxLevel: OO
      })
    }));

    function Ih(OO) {
      let {
        maxLevel: yO
      } = OO;
      const EO = (0, cO.g)("auraPerLevel"),
        kO = (0, LO.useRef)(EO);
      kO.current = EO;
      const [zO, nO] = (0, LO.useState)((() => {
        var OO;
        return null !== (OO = gO.gameBridge.latest("aura")) && void 0 !== OO ? OO : void 0
      })), [dO, BO] = (0, LO.useState)((() => BH(zO, EO, yO))), [HO, hO] = (0, LO.useReducer)((OO => OO + 1), 0), VO = (0, LO.useRef)(null), tO = (0, LO.useRef)([]), wO = (0, LO.useRef)({
        width: 0,
        level: 0
      }), bO = (0, LO.useRef)(null), DO = (0, LO.useRef)(null), UO = (0, LO.useRef)(!1);

      function RO() {
        clearTimeout(DO.current), clearTimeout(bO.current), DO.current = null, bO.current = null, tO.current = [], wO.current = {
          width: 0,
          level: 0
        }, UO.current = !0, nO(void 0), BO(0)
      }

      function KO(OO) {
        DO.current && clearTimeout(DO.current), DO.current = setTimeout((() => {
          const EO = UO.current ? void 0 : zO;
          UO.current = !1;
          const LO = kO.current,
            dO = dH(OO, LO);
          if (null === dO) return DO.current = null, void nO(OO);
          const BO = Math.floor(EO / LO),
            HO = BH(OO, LO, yO);
          OO > EO && AB.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), dO > BO ? (dO % 5 === 0 && AB.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), hO(), tO.current.push({
            width: 100,
            level: BO
          })) : dO < BO && tO.current.push({
            width: 0,
            level: BO
          }), OO === EO && dO === BO || tO.current.push({
            width: HO,
            level: dO
          }), nO(OO), fO()
        }), 50)
      }(0, LO.useEffect)((() => () => {
        GO(), clearTimeout(DO.current), DO.current = null
      }), []), (0, WO.c)("aura", (OO => {
        null !== OO ? KO(OO) : RO()
      }));
      const FO = (0, LO.useRef)(KO);

      function fO() {
        if (null !== bO.current) return;
        if (0 === tO.current.length) return;
        const {
          width: OO,
          level: yO
        } = tO.current.shift();
        let EO;
        if (yO !== wO.current.level && yO > wO.current.level !== OO > wO.current.width) {
          const kO = yO > wO.current.level;
          EO = kO ? OO : 100 - OO, VO.current.style.transition = "none", VO.current.style.width = kO ? "0%" : "100%", VO.current.offsetWidth
        } else EO = Math.abs(OO - wO.current.width);
        const kO = 100 * EO / 20;
        VO.current.style.transition = `width ${kO}ms linear`, BO(OO), wO.current = {
          width: OO,
          level: yO
        }, tO.current.length > 0 && (bO.current = setTimeout((() => {
          bO.current = null, fO()
        }), kO))
      }

      function GO() {
        clearTimeout(bO.current), bO.current = null, tO.current = []
      }
      FO.current = KO, (0, LO.useEffect)((() => (0, pz.k)((() => {
        RO();
        const OO = gO.gameBridge.latest("aura");
        null !== OO && FO.current(OO)
      }))), []);
      const ZO = dH(zO, EO),
        vO = null !== ZO;
      return (0, LO.useLayoutEffect)((() => {
        if (GO(), !vO) return;
        const OO = BH(zO, EO, yO);
        wO.current = {
          width: OO,
          level: ZO
        }, BO(OO)
      }), [vO]), (0, JO.e)(), vO ? (0, QO.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, QO.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, QO.jsx)(xh.c, {
            showSignal: HO,
            particleElement: (0, QO.jsx)("img", {
              src: (0, sB.d)("glint"),
              alt: ""
            })
          }), (0, QO.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, sB.d)("glint"),
            alt: "aura"
          }), (0, QO.jsx)("div", {
            className: "AuraBarLabelText",
            children: ZO
          })]
        }), (0, QO.jsx)(fL.b, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, QO.jsx)("div", {
            ref: VO,
            className: "AuraBarBackground",
            style: {
              width: `${dO}%`
            }
          })
        })]
      }) : null
    }
    var Yh = EO(4980);

    function Xh(OO) {
      OO.timed && (OO.endedAnimation = OO.timed.animation, OO.timed = null)
    }
    const ah = (0, LO.memo)((function() {
      const OO = (0, LO.useRef)(null),
        yO = (0, LO.useRef)(null),
        EO = (0, LO.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, BO.g)("middleScreenBarInitiate", (OO => {
        var kO;
        let {
          duration: LO,
          ny: zO,
          horizBarRemOffset: nO
        } = OO;
        const dO = EO.current;
        Xh(dO);
        const BO = yO.current;
        if (!(LO >= 0) || !BO) return;
        null === (kO = dO.endedAnimation) || void 0 === kO || kO.cancel(), dO.endedAnimation = null;
        const HO = BO.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: LO,
          fill: "forwards"
        });
        dO.timed = {
          ny: zO,
          horizBarRemOffset: nO,
          animation: HO
        }
      })), (0, BO.g)("middleScreenBarRemove", (() => {
        Xh(EO.current)
      })), (0, LO.useEffect)((() => {
        const kO = EO.current;
        let LO = Number.NaN,
          zO = Number.NaN,
          nO = Number.NaN;
        return (0, cn.L)((() => {
          var EO, dO, BO, HO;
          const QO = OO.current,
            hO = yO.current;
          if (!QO || !hO) return;
          null !== (EO = kO.timed) && void 0 !== EO && EO.ny && "finished" === kO.timed.animation.playState && Xh(kO), null === (dO = kO.endedAnimation) || void 0 === dO || dO.cancel(), kO.endedAnimation = null;
          let VO = kO.timed ? 1 : 0;
          if (!kO.timed) {
            const OO = gO.gameBridge.lookup("momentumFrac", null);
            VO = OO > 0 ? 1 : 0, OO !== nO && (nO = OO, hO.style.transform = `scaleX(${OO})`)
          }
          const tO = null !== (BO = null === (HO = kO.timed) || void 0 === HO ? void 0 : HO.horizBarRemOffset) && void 0 !== BO ? BO : 0;
          tO === LO && VO === zO || (LO = tO, zO = VO, QO.style.transform = `translateX(calc(-50% + ${tO}rem)) scaleX(${VO})`)
        }))
      }), []), (0, QO.jsx)("div", {
        className: "MiddleScreenBar",
        ref: OO,
        children: (0, QO.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: yO
        })
      })
    }));
    var Ch = EO(6806),
      Ph = EO(5296);

    function rh() {
      const {
        t: OO
      } = (0, fO.B)(), yO = (0, BO.k)("serverUpdating", null), EO = (0, Ph.e)(250, null !== yO);
      return null === yO || EO - yO > 3e4 ? null : (0, QO.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, QO.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: OO("updateWaiting:updatingIn", {
            countdown: (0, Ch.n)(yO - EO)
          })
        }), (0, QO.jsx)("div", {
          children: OO("updateWaiting:bringYouBack")
        })]
      })
    }
    var Wh = EO(41625),
      Ah = EO(2423),
      eh = EO(2400);
    const Sh = [{
        translationKey: "general:interact"
      }],
      Mh = (0, LO.memo)((function() {
        var OO;
        const yO = (0, cO.g)("crosshairText"),
          {
            interactPrompt: EO,
            blockText: kO,
            neededTool: zO
          } = (0, WO.k)("crosshairTarget"),
          {
            isTouchScreen: nO
          } = (0, KO.r)(["isTouchScreen"]),
          dO = (0, SO.x)(),
          hO = (0, Ah.e)("alt-fire");
        (0, LO.useEffect)((() => {
          gO.gameBridge.send("setCrosshairInteractPrompt", !nO || dO ? "key" : "touch")
        }), [nO, dO]);
        const [VO, tO] = (0, LO.useReducer)((OO => OO + 1), 0);
        (0, BO.g)("customBindingsChanged", tO);
        const wO = null !== EO && (dO && null !== hO || !nO && null !== (0, jB.r)("alt-fire"));
        let bO = null;
        null !== kO ? bO = kO : null !== yO && "" !== yO ? bO = yO : null !== zO && (bO = [{
          icon: zO,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const DO = (0, LO.useRef)(null),
          UO = JSON.stringify(wO ? null !== (OO = EO.label) && void 0 !== OO ? OO : Sh : bO);
        var RO;
        return (0, dL.e)(wO || !!bO, DO, UO), wO ? (0, QO.jsxs)("div", {
          ref: DO,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, QO.jsx)(eh.c, {
            noaAction: "alt-fire"
          }), (0, QO.jsx)(HO.b, {
            text: null !== (RO = EO.label) && void 0 !== RO ? RO : Sh
          })]
        }) : bO ? (0, QO.jsx)("div", {
          ref: DO,
          className: "CrosshairText SmallTextBold",
          children: (0, QO.jsx)(HO.b, {
            text: bO
          })
        }) : null
      }));
    var OV = EO(4988);
    const yV = (0, LO.memo)((function() {
      var OO;
      const {
        interactPrompt: yO
      } = (0, WO.k)("crosshairTarget"), {
        menuStack: EO
      } = (0, KO.r)(["menuStack"]), kO = (0, BO.k)("aimingOverlay", "none"), LO = (0, oy.l)(), zO = (0, OV.e)();
      return null === yO || EO.length > 0 || "sniper" === kO || LO || zO ? null : (0, QO.jsx)(EV, {
        label: null !== (OO = yO.label) && void 0 !== OO ? OO : Sh
      })
    }));

    function EV(OO) {
      let {
        label: yO
      } = OO;
      const EO = (0, Kk.x)(xE.d.Interact, !1);
      return (0, LO.useEffect)((() => (tO.l.Bh(Uy.p), () => {
        tO.l.Bh(Uy.p)
      })), []), (0, QO.jsx)("div", {
        ref: EO,
        className: "TouchInteractHit",
        children: (0, QO.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, QO.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, QO.jsx)(uO.c, {
              name: "hand-back-point-up"
            })
          }), (0, QO.jsx)(HO.b, {
            text: yO
          })]
        })
      })
    }
    var kV = EO(37843),
      LV = EO(2175),
      zV = EO(37858);
    const nV = "ScreenshotMode";
    let dV = [];
    const BV = new Set;

    function HV(OO) {
      dV = OO;
      for (const yO of BV) yO(OO)
    }
    const QV = (0, LO.memo)((function() {
      const {
        screenshotMode: OO,
        isTouchScreen: yO,
        menuStack: EO
      } = (0, KO.r)(["screenshotMode", "isTouchScreen", "menuStack"]), kO = EO.length > 0, zO = (0, WO.k)("localPlayerAlive");
      return (0, LO.useEffect)((() => {
        !OO || !kO && yO && zO || (0, kV.h)()
      }), [OO, kO, yO, zO]), (0, LO.useEffect)((() => kV.h), []), (0, LO.useEffect)((() => {
        if (OO) return document.documentElement.classList.add(nV), (0, NE.f)(uE.z.ScreenshotMode, uE.z.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(nV), (0, NE.f)(uE.z.ScreenshotMode, 0, "screenshotMode")
        }
      }), [OO]), OO ? (0, Od.createPortal)((0, QO.jsx)(hV, {}), document.body) : null
    }));

    function hV() {
      const {
        t: OO
      } = (0, fO.B)(), [yO, EO] = (0, LO.useState)(!1), [kO, zO] = (0, LO.useState)(0), [nO, dO] = (0, LO.useState)(null), BO = function() {
        const [OO, yO] = (0, LO.useState)(dV);
        return (0, LO.useEffect)((() => (BV.add(yO), yO(dV), () => {
          BV.delete(yO)
        })), []), OO
      }(), HO = (0, LO.useRef)(), hO = (0, LO.useRef)(!1);
      (0, LO.useEffect)((() => () => {
        clearTimeout(HO.current)
      }), []);
      const VO = OO => {
          clearTimeout(HO.current), dO(OO), OO && (HO.current = setTimeout((() => {
            dO(null)
          }), 2e3))
        },
        tO = (yO, EO) => {
          switch (yO) {
            case "saved":
              VO(OO("screenshotMode:saved"));
              break;
            case "denied":
              VO(OO("screenshotMode:denied"));
              break;
            case "needsTap":
              dV.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), VO(OO("screenshotMode:saveWaitingFirst"))) : HV([...dV, EO])
          }
        },
        gO = yO => {
          console.error("Screenshot mode: the photo wasn't saved", yO), VO(OO(yO instanceof kV.d ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, QO.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, QO.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, QO.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), kO > 0 && (0, QO.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, kO), (0, QO.jsx)(fL.b, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": OO("screenshotMode:back"),
          onClick: kV.h,
          children: (0, QO.jsx)(uO.c, {
            name: "arrow-left"
          })
        }), (0, QO.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": OO("screenshotMode:takePhoto"),
          "aria-busy": yO,
          onClick: () => {
            (async () => {
              if (!yO) {
                EO(!0), VO(null);
                try {
                  const OO = await (0, kV.k)();
                  zO((OO => OO + 1)), tO(await (0, zV.d)(OO), OO)
                } catch (OO) {
                  gO(OO)
                } finally {
                  EO(!1)
                }
              }
            })()
          },
          children: (0, QO.jsx)(uO.c, {
            name: "camera-alt"
          })
        }), null !== nO ? (0, QO.jsx)(fL.b, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: nO
        }) : BO.length > 0 && (0, QO.jsxs)(fL.b, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (hO.current) return;
            hO.current = !0;
            const [OO] = dV;
            HV(dV.slice(1));
            const yO = yO => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", yO), (0, LV.e)(OO, OO.name), tO("saved", OO)
            };
            (0, zV.g)(OO).then((EO => {
              "needsTap" === EO ? yO(EO) : tO(EO, OO)
            }), yO).catch(gO).finally((() => {
              hO.current = !1
            }))
          },
          children: [(0, QO.jsx)(uO.c, {
            name: "image"
          }), OO("screenshotMode:savePhoto"), BO.length > 1 && ` (${BO.length})`]
        })]
      })
    }
    var VV = EO(7238),
      tV = EO(7316);
    const gV = (0, LO.forwardRef)((function(OO, yO) {
        let {
          text: EO,
          className: kO,
          children: LO
        } = OO;
        return EO.hasText ? (0, QO.jsx)("div", {
          ref: yO,
          className: nO()("HudTextPanel", kO, {
            NoBackground: !EO.showBackground
          }),
          children: null !== LO && void 0 !== LO ? LO : (0, QO.jsx)(HO.b, {
            text: EO.content
          })
        }) : null
      })),
      wV = (0, LO.memo)((function() {
        const OO = (0, cO.o)("middleTextTop"),
          [yO, EO] = (0, LO.useState)(null),
          kO = (0, uz.B)(yO);
        return OO.hasText ? (0, QO.jsx)("div", {
          className: nO()("MiddleTextTopContainer", {
            MiddleTextTopBelow: kO
          }),
          children: (0, QO.jsx)(gV, {
            ref: EO,
            className: "MiddleTextTop",
            text: OO
          })
        }) : null
      })),
      bV = (0, LO.memo)((function() {
        const OO = (0, cO.e)();
        return (0, QO.jsx)(QO.Fragment, {
          children: OO.map(((OO, yO) => (0, QO.jsx)(gV, {
            className: "HeaderChip",
            text: OO
          }, yO)))
        })
      }));
    var DV = EO(699),
      UV = EO(6574);
    const RV = (0, LO.memo)((function() {
      const {
        t: OO
      } = (0, fO.B)(), [yO, EO] = (0, LO.useState)(!1), kO = (0, LO.useRef)(!1), zO = function(OO) {
        let {
          gameNameWithVariation: yO,
          lobbyName: EO
        } = OO;
        if ((0, DV.k)(yO)) return "customGame";
        if ((0, EB.z)(EO)) return "lobby";
        return null
      }((0, WO.k)("connectedGame"));
      if (!zO || yO) return null;
      const nO = UV.b[zO];
      return (0, QO.jsx)(TO.g, {
        tooltipInner: (0, QO.jsx)("div", {
          children: OO(nO.reportButtonTooltip)
        }),
        children: (0, QO.jsx)("div", {
          children: (0, QO.jsx)(ZL.T, {
            onClick: () => {
              kO.current || (kO.current = !0, (0, UV.d)(nO).then((OO => {
                null !== OO && void 0 !== OO && OO.selectedPolicyId && (gO.gameBridge.send("reportLobbyOrGame", {
                  target: zO,
                  policy: OO.selectedPolicyId,
                  details: OO.Md
                }), EO(!0))
              })).finally((() => {
                kO.current = !1
              })))
            }
          })
        })
      })
    }));
    var KV = EO(11673),
      cV = EO(41641),
      FV = EO(38398),
      fV = EO(41645),
      GV = EO(38027),
      ZV = EO(3784),
      vV = EO(3217),
      JV = EO(3246),
      pV = EO.n(JV);
    const mV = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      jV = "EV_boolean",
      sV = "EV_double",
      oV = "EV_string",
      iV = "EV_doubleArr",
      lV = "EV_armour",
      TV = "EV_other",
      uV = "EV_cosmetics",
      qV = "OEV_boolean",
      xV = "OEV_int",
      NV = "OEV_double",
      IV = "OEV_string",
      YV = "OEV_stringArr",
      XV = "OEV_meshScaling",
      aV = "IV_int",
      CV = "IV_string",
      PV = "IV_doubleArr",
      rV = "IV_double",
      WV = "HV_int",
      AV = "HV_slots",
      eV = "EnvV_string",
      SV = "EnvV_double",
      MV = "EnvV_doubleArr",
      Ot = "EnvV_boolean",
      yt = {
        type: oV,
        name: oV,
        position: iV,
        rotation: iV,
        scale: sV,
        speed: sV,
        jumping: jV,
        crouching: jV,
        cameraPitch: sV,
        armSwinging: jV,
        heldItemName: oV,
        heldItemEnchantmentTier: oV,
        pose: oV,
        followingEId: oV,
        ridingVehicleEId: oV,
        leaderboardTop: oV,
        meshKind: oV,
        meshOpts: oV,
        followingOffset: iV,
        shouldMatchFollowingEntityRotation: jV,
        meshOffset: iV,
        baseRenderHeading: sV,
        armour: lV,
        BV: TV,
        playerCustomisations: uV,
        variation: oV,
        metaInfo: oV,
        soundName: oV,
        volume: sV,
        refDistance: sV,
        maxHearDist: sV,
        rate: sV,
        aiState: oV,
        meshAttachments: oV,
        meshParticleSystems: oV
      },
      Et = {
        opacity: NV,
        zIndex: xV,
        overlayColour: IV,
        canSee: qV,
        meshScaling: XV,
        nameTagInfo: IV,
        multilineTextBox: IV,
        hasPriorityNametag: qV,
        ranks: YV,
        nameColour: IV,
        _isAlive: qV,
        _invisibleEffect: qV,
        _invincible: qV,
        killfeedColour: IV,
        hideNameSeed: xV,
        _glowingEffect: qV,
        lockHeadToBody: qV
      },
      kt = {
        itemName: CV,
        amount: aV,
        position: PV,
        size: rV,
        attributes: CV
      },
      Lt = {
        skyBox: eV,
        fogColourOverride: eV,
        fogChunkDistanceOverride: SV,
        cameraTint: MV,
        fogOnSkybox: Ot,
        fogBlockDistanceOverride: SV
      },
      zt = {
        type: "array",
        items: "double"
      },
      nt = {
        type: "array",
        items: "int"
      },
      dt = {
        type: "map",
        values: {
          type: "record",
          name: "RecordedArmourPiece",
          fields: [{
            name: "itemName",
            type: "string"
          }, {
            name: "enchantmentTier",
            type: ["null", "string"],
            default: null
          }]
        }
      },
      Bt = {
        type: "map",
        values: zt
      };

    function Ht(OO, yO) {
      return {
        type: "record",
        name: OO,
        fields: [{
          name: "x",
          type: yO
        }]
      }
    }
    const Qt = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(qV, "boolean"), Ht(xV, "int"), Ht(NV, "double"), Ht(IV, "string"), Ht(YV, {
              type: "array",
              items: "string"
            }), Ht(XV, Bt)]
          }]
        }
      },
      ht = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(jV, "boolean"), Ht(sV, "double"), Ht(oV, "string"), Ht(iV, zt), Ht(lV, dt), Ht(TV, Qt), Ht(uV, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Vt = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(aV, "int"), Ht(CV, "string"), Ht(rV, "double"), Ht(PV, zt)]
          }]
        }
      },
      tt = {
        type: "map",
        values: ["null", {
          type: "record",
          name: "RecordedHotbarSlot",
          fields: [{
            name: "name",
            type: "string"
          }, {
            name: "amount",
            type: ["null", "int"],
            default: null
          }, {
            name: "attributes",
            type: "string"
          }]
        }]
      },
      gt = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Ht(WV, "int"), Ht(AV, tt)]
        }]
      },
      wt = {
        type: "array",
        items: {
          type: "record",
          name: "PlayerHudDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "int", "double"]
          }]
        }
      },
      bt = {
        type: "array",
        items: {
          type: "record",
          name: "UiElementsDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", "string"]
          }]
        }
      },
      Dt = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Ht(eV, "string"), Ht(SV, "double"), Ht(MV, zt), Ht(Ot, "boolean")]
          }]
        }
      },
      Ut = [{
        name: "HV",
        type: "record",
        fields: [{
          name: "pos",
          type: nt
        }, {
          name: "fromBlockId",
          type: "int"
        }, {
          name: "toBlockId",
          type: "int"
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "setBlockData",
        type: "record",
        fields: [{
          name: "pos",
          type: nt
        }, {
          name: "fromBlockData",
          type: ["null", "string"],
          default: null
        }, {
          name: "toBlockData",
          type: ["null", "string"],
          default: null
        }]
      }, {
        name: "chunkAdded",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }, {
        name: "chunkRemoved",
        type: "record",
        fields: [{
          name: "chunkX",
          type: "int"
        }, {
          name: "chunkY",
          type: "int"
        }, {
          name: "chunkZ",
          type: "int"
        }, {
          name: "rle",
          type: "bytes"
        }, {
          name: "sharedBlockData",
          type: "string"
        }]
      }],
      Rt = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "oO",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "uO",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "qO",
              type: ["null", "string", zt],
              default: null
            }, {
              name: "xO",
              type: ["null", "double"],
              default: null
            }, {
              name: "IO",
              type: ["null", "double"],
              default: null
            }]
          }],
          default: null
        }]
      }, {
        name: "animateEntity",
        type: "record",
        fields: [{
          name: "Tz",
          type: "string"
        }, {
          name: "uz",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "qz",
          type: "double"
        }, {
          name: "xz",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "FL",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: zt
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Lz",
          type: "string"
        }, {
          name: "RL",
          type: ["null", "double"],
          default: null
        }, {
          name: "KL",
          type: ["null", "double"],
          default: null
        }]
      }, {
        name: "particleEffectPlayed",
        type: "record",
        fields: [{
          name: "opts",
          type: "string"
        }]
      }, {
        name: "flyingMiddleText",
        type: "record",
        fields: [{
          name: "content",
          type: "string"
        }, {
          name: "jO",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "sO",
          type: "int"
        }]
      }, {
        name: "playerKilled",
        type: "record",
        fields: [{
          name: "deadEId",
          type: "string"
        }, {
          name: "killerEId",
          type: "string"
        }, {
          name: "withItem",
          type: "string"
        }, {
          name: "killstreak",
          type: "int"
        }]
      }, {
        name: "customKillfeed",
        type: "record",
        fields: [{
          name: "killer",
          type: {
            type: "record",
            name: "RecordedKillfeedParty",
            fields: [{
              name: "eId",
              type: ["null", "string"],
              default: null
            }, {
              name: "name",
              type: ["null", "string"],
              default: null
            }, {
              name: "colour",
              type: ["null", "string"],
              default: null
            }]
          }
        }, {
          name: "victim",
          type: "RecordedKillfeedParty"
        }, {
          name: "withItem",
          type: "string"
        }]
      }],
      Kt = [{
        name: "position",
        type: zt
      }, {
        name: "direction",
        type: zt
      }, {
        name: "firstPerson",
        type: "boolean"
      }, {
        name: "aiming",
        type: "boolean"
      }, {
        name: "reloading",
        type: "boolean"
      }, {
        name: "charging",
        type: "boolean"
      }];

    function ct() {
      const OO = [{
        name: "entities",
        type: {
          type: "map",
          values: ht
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Vt
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Kt
        }
      }, {
        name: "hotbar",
        type: ["null", {
          type: "record",
          name: "HotbarFieldDelta",
          fields: [{
            name: "fullSlotsArray",
            type: "boolean"
          }, {
            name: "entries",
            type: {
              type: "array",
              items: gt
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", wt],
        default: null
      }];
      return OO.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Lz",
              type: "string"
            }, {
              name: "name",
              type: "string"
            }, {
              name: "icon",
              type: "string"
            }, {
              name: "level",
              type: "float"
            }, {
              name: "displayName",
              type: ["null", "string"],
              default: null
            }, {
              name: "endTick",
              type: ["null", "int"],
              default: null
            }, {
              name: "showInNametag",
              type: "boolean"
            }]
          }
        }],
        default: null
      }), OO.push({
        name: "uiElements",
        type: bt
      }, {
        name: "environment",
        type: Dt
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: Ut
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: Rt
        }
      }), OO
    }
    const Ft = {
      name: "editState",
      type: {
        type: "record",
        name: "ReplayEditState",
        fields: [{
          name: "cameraKeyframes",
          type: {
            type: "array",
            items: {
              type: "record",
              name: "ReplayCameraKeyframe",
              fields: [{
                name: "xh",
                type: "int"
              }, {
                name: "position",
                type: zt
              }, {
                name: "direction",
                type: zt
              }, {
                name: "easing",
                type: zt
              }]
            }
          }
        }, {
          name: "playbackMark",
          type: ["null", {
            type: "record",
            name: "ReplayPlaybackMark",
            fields: [{
              name: "inTick",
              type: "int"
            }, {
              name: "outTick",
              type: "int"
            }]
          }],
          default: null
        }]
      }
    };
    let ft;

    function Gt(OO) {
      if (9 === OO) return ft ??= (yO = [{
        name: "meta",
        type: {
          type: "record",
          name: "RecordingMeta",
          fields: [{
            name: "formatVersion",
            type: "int"
          }, {
            name: "recordedAt",
            type: "string"
          }, {
            name: "QV",
            type: "int"
          }, {
            name: "keyframeIntervalTicks",
            type: "int"
          }, {
            name: "gameNameWithVariation",
            type: "string"
          }, {
            name: "lobbyName",
            type: "string"
          }, {
            name: "gameName",
            type: "string"
          }, {
            name: "variation",
            type: ["null", "string"],
            default: null
          }, {
            name: "lobbyType",
            type: "int"
          }, {
            name: "localPlayerEntityId",
            type: "string"
          }, {
            name: "serverPlayerEntityId",
            type: "string"
          }]
        }
      }, {
        name: "initialChunks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "InitialChunk",
            fields: [{
              name: "chunkPos",
              type: nt
            }, {
              name: "rle",
              type: "bytes"
            }, {
              name: "sharedBlockData",
              type: "string"
            }]
          }
        }
      }, {
        name: "ticks",
        type: {
          type: "array",
          items: {
            type: "record",
            name: "RecordingTick",
            fields: ct()
          }
        }
      }, Ft], pV().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: yO
      }, {
        Rh: Object.create(null)
      })), ft;
      var yO
    }
    var Zt = EO(5469);
    let vt, Jt, pt, mt;
    const jt = 12;
    var st, ot;
    const it = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 1023, 65536, 10, 55296, 56320, 128, 31, 15, 18, 192, 224, 240, !1, 16, 3, 56319, 64512, 65535, 57343, 4294967168, 4294965248, 4294901760, 4292870144, 2048, 248, 1114111, 127, 133, 4, 134, 135, !0, 130, null, 2, 5, 11, 9];

    function lt(OO) {
      return typeof st[OO] === it[5] ? st[OO] = function(OO) {
        var yO, EO, kO, LO, zO, nO, dO;
        for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
          var BO = 'dCa$yMk*]PB;uOhe[v#{XHN~^9,Fn"p)I1tjE?|+Q3wsxZqV}WUAr5LTimJ</lo6@(=>:%.zY4c_7!`fK082&DgGbRS'.indexOf(yO[dO]);
          if (BO !== -it[1])
            if (nO < it[0]) nO = BO;
            else {
              qt(nO += BO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
              do {
                qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
              } while (zO > it[9]);
              nO = -it[1]
            }
        }
        return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
      }(ot[OO]) : st[OO]
    }

    function Tt(OO) {
      return typeof Ng !== it[5] && Ng ? (new Ng).decode(new Ig(OO)) : typeof Yg !== it[5] && Yg ? Yg.from(OO).toString("utf-8") : Cg(OO)
    }

    function ut() {}

    function qt() {
      qt = function() {}
    }
    var xt, Nt;
    qt(st = {}, ot = ['Qu6n%Yl"l<C_L|SE6o=Isig^d#uXB0<jjtmL<t90I#xTQ$^3OC', "&9?BA_j*H@yYYzY)MLmI!Ecp4XvpwO|{cZIPK0d", "@ow!$c*6y", '/P5cmA5j!hB:bel"J(:T"4H*(me?+a/j*qvpX7ua', '>}IWw.Xaw;*J_,t?F/s":t@J1/zWH/HjAto)EV1{noA=X$', "+:S534e{yLZH9y", "SZ0A,|xJ{PL7QY=^hm<5CY{j!hf.f$]?%:6PG%B^ymi", "<(D)nV:kL{6<0y", "=4pnbU4%$mXA5y/wl}GL%/PC", 'k"!zwL&^<iBLrFB', "##zr9Q>O`#a?E$j9<txBa/uqk", "pLG7S1pcBX$PjJ%?S]gz;oTVI=dFsa", 'Lz3IQ_A{?JL7b/qQ"t%)*g13AmXkO&.|Nza', "zv7!!7*{N{BYNlC)!A<cnrEa", "hkzPV.~3&ObcN|apsACL^", "_wQp5&G*sh3$_|=p[k.)nDIpa/;fC", "1/~nQ6;_OHtfCM", "vz0]R4`q=ui7`|}Q9LX!Bc;%:@WvX<.|vu8APT8u6e[o7e23C/[k[rd", "AuZ)7o<31P", "aLCL$T*08LVy!yk", "z}lctlMO.O4!C", '"sgnpz"5GJ9%%Y=#rA.rr85jveF', "j,y!NDHj$", "}se155irBvNkaM9~^I}Lr_F{fei)DEGNp:MB", "!~jI2oO{{LSqQVj)*W9_ho{3$P9$Nl}QOzZrg|xJW#H}EVAt", '3:f7u2P*S;6.[Vz{T:)LJJ.pTO7q"yk)u6|T+4x#FvUoC', "iXGP]o!m)69Y&ESNbAZy2mZD?OgCbe]", "0.uT>})*7<,^a9x9XzC", ",c%TJY}axv>K+F&FTZ2c~<]r[#U)6.%)ks|T<.d", '$L`*<!kp<o(H8Wbn_X@40Z0A/(09(/.^c;H*8EUg/h"BdeY?b<C', "Qc!,,2:pj/a`NM", 'Khs"8|P{L{H?g9Z+d#)7e0^p0mUH6.tpN:?c/+5_l5CYQze,7:zL]0d', "|u,Iccd", "`i.y*EnaO#lHl^Q,H(VP3LdEKeQf49ksXcJI56<j!;", "/vor4T:pQv)Y2h;|8?~7yt95[u", "Q(bLWA7#e6c>aM", "y:H*Lt4md6Unp?0QL$lT`}*3`6tt|OWF|sfy", 'eW$"HQ!C', "b(LrD7oa", "u:sB#ELJOHSqsaIpgXMT&o_fBh9o|W|^dmEcnz+O[P5", "~L~4,2[^kBr4wObwXQ$", ":o>54/krpeBAR/R[5(PpzoRfuoUjbzM9!ZDU*0F5vLAK{8K+OQA!;gfOrOi", 'e/8]{%7q5{p^b$%#<hp)1jSq<hW<xVE)$Lu"mA9*J;Ef_ee', 'z?(kqJ;{A{:=~h/wjLk*>o%38m&c89n"D9q)KE?*[e', "}PFYE<>OdH", "Ro8A]ttrM", ';qGyB/6CN{[YtM$9&4aA4}FVI6ulG,z?<<tA3:Ng@#S@Y<)"', "QXCkeULg^JA;}<At", 'P~"*?:){g@;AYFapL}3AQ:~5zOA;68WQd"YWD7e{f/9XME@^zd', "cAHrqJ6~v6#k.%*{eQ&!lJ!Cl]VHY<F3u~a", '>47"|?/g(6(H|9h', "T<:U<!**tPfWbe?|_ZQ_P/5O7<<", '^c!*K|lCHL=#X<P9":[FZW,K(PG.;z/E', "i<#_]72m=enBG,:v*6.40rq#a6))k0+9&4HT9Qd", "5$k*^VGC", "JL:*VJk]]JKC_.vX!i+p)z+CsiX%l%:#pef7U!|#1u8]H[pvus9`)VH3[P", "j/_,*0v3Fo[Xv}DQbvvk", 'fog*j<~5jP7!5Y?{3z+L4E@J3(EY2<.#Ri_c"4AOIH1', "+$vF8o&u^O?^[<5nue)yV.gKgJE}AhFwGoXc~2TVv6n)ea?#|oW]Smd", 'rL#FyE6"We%.3}$s>AE)u2`QtmXkplbNNL3kz/}Qr@&56|x+,czWjl#]y', "fXMBmA6V*B_qT8jv,X$I<fDC9hcjoOrQ):X*", "iL:*|W~*cXq%*8P{m~sIN|!fA{!eE<j?Yw@P47ua_hh_8a", 'T$>"W+d', 'v/rTucM*[=WhIF)p4h)nyg)j!5l4ml+{3"*P6+d', "Amh7%f*%|JG6v/h", '}Qj".EppxvBFW}s+o:~1H2FV:LVj[$)EL,q7ZiN^o;*aG,BXHAXBU:0C`<"^C', "B,cI;USu0LMa,0/wp(A!kto^?L$LFaFnoPyMDry@U/}yS91wLZW]", 'xo.W/f^^9(2"EF23h#wIZ6OOJX', ".XKL:5zC7vd8o0s{=tPpj_.#$LeoCYvQD+oy", "@t8I=oaJ}5;[D^Tj<(?r;Td", "mQ?)m+|Kt/b!#MCw`o9I&%^a", '$W_II`R"w;_CEFHFBznTS|iQ!5|$C', "*z<IiJbqFh0>D%s|YLDr7U*Ox;", 'GZ}4~V^a`5?%vM3)]"Lr1D;{bXXfhM', "t$a_i/#q]BuYrFk?tLbLBgKq${1%xy", "vAMTFj/aPJzeC", "YA.yxL{C", "Rv;!4E7Jf]b.Gzb[[L3I*TH3NJFBe8;,+?A5tQt^=eR>$erQt~xcgZ|a", "7tVyB|5Vr{+*<h49t/LT0r&QkO1Y]}&Nc)vpn`@q[H$_?yx+", 'cA{BV6DDX@j7zh~"usoTM}ice6dXea"EtQoyM5+C', "P,wAM5{5EP*J#0&F8}L4#", 'RX!zZ6"VNJ4!UO:vpuo*y553t6X%S.8t?LCF`UiQBTnOj.bnrQ`7!Uia', "]~~W{oj{BX9Y$U8tlQVWZ_ZjP(lnO[G3E~6PK2y#}#<", 'J,<!6t"jZ=lh?y9tA,L)h', "Y<DyK0M5`6M:]Eop{m8!s8*%Z<PY,hC)hC", "EcnccUM5S<^Y40],Wk1kM%POp6}y!E)~hC", '9/>!s_W3$/<<y2VF:Lt"U!j6<;XYX}d^8(JID7P3pH[v!^C~@?tAV.N]Cu9', "{u:,o&_6QX0yWyk", "tA(A1Q!AD{s<=O6pMmon:Enu|JOFueM^^Af4^`8^zX6iNMNj]zVWH", "P?mA,D]#f/p*&e23EPp)47JJ?O>nUOvQttLr<td", "/z3pqi(A~O#Y:y", '_id_V_lCj/|BsaM#fi5yM59"Xm{}G.tEz(.TplLplhwBhl/w;W855Jqa', ".?+ntWEa", "mdqvlI0C", "G[i;*oKC", "`Nvndue", "ynMV,;W5P", 'Nm".3^=^U', "Y[61#b|uP", "vQ2IX7c^6M(Ktlj;WQp)l&d", "U!<PI^,/|[Wn7=iF.T3S6,0&{Bgwqmt", 'w>6NhEdy_B}^if"Ok>!KfWY', "j/5Bu0_xFWD{sXny1aNw(_=v$Gg|Y@%", "?Ipgy`]&_qA*fbBrPT+s,]u4c}%CK@7", '"&[n=q?Q|y5RnSv.@`[an!kQq"y', ">|;g3sF", "lQp)CYna", "9e_]", ":*SC:;fk", "641sT23k", "amQ5s", "s*PxD`)k", "mDF0/}zU", "(Q]v,rhU", "&a0SDH9", "tSjWxvBU", "SC<V_3RU", "{y]w+}NU", "{y{0S", "cj1CI.@G<q/=X^SLNjBa^7Z", "P+_0=Vv!6Qer:f(B82Xyjv/,lNJSua<", "[a^dPUpj*V&9rFbs>a7BF6H", "]kv*$F.Z9P<3Yxt2&QWfg.}78J>+nI`", ")Z*vjL<SyB6}{K[H5CTAb<I&D21MYi`", "cj1CI.@G$]xFC%*R`L1PC0yG.c]", "_m,v[>s", ")S!{AhrK", "+e2I", "xt!4Vljk", "ss{cw", "|>KwE$@A", "z$VpU/:A", "lwrSX", "u_W^", "Y_Vp0Z]A", "xwzj", "<_sO2,vA", "B*_wMFTA", "o}X,", "(!4xkxXF", "fu${", "8}cN`duj"]), qt(xg = function() {
      var OO, yO, EO, kO = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      qt(OO = void 0, yO = []);
      try {
        qt(OO = Object, yO[it[11]]("".__proto__.constructor.name))
      } catch (Ig) {}
      OO: for (EO = it[0]; EO < kO[it[4]]; EO++) try {
        var LO;
        for (OO = kO[EO](), LO = it[0]; LO < yO[it[4]]; LO++)
          if (typeof OO[yO[LO]] === it[5]) continue OO;
        return OO
      } catch (Ig) {}
      return OO || this
    }() || {}, Ng = xg.TextDecoder, Ig = xg.Uint8Array, Yg = xg.Hh, Xg = xg.String || String, ag = xg.Array || Array, Cg = function() {
      var OO, yO, EO = new ag(it[22]);
      return qt(OO = Xg[it[8]] || Xg.fromCharCode, yO = []),
        function(kO) {
          var LO, zO, nO, dO;
          for (qt(zO = void 0, nO = kO[it[4]], yO[it[4]] = it[0]), dO = it[0]; dO < nO;) qt(zO = kO[dO++], zO <= it[43] ? LO = zO : zO <= 223 ? LO = (zO & it[23]) << it[7] | kO[dO++] & it[6] : zO <= 239 ? LO = (zO & it[24]) << it[10] | (kO[dO++] & it[6]) << it[7] | kO[dO++] & it[6] : Xg[it[8]] ? LO = (zO & it[9]) << it[25] | (kO[dO++] & it[6]) << it[10] | (kO[dO++] & it[6]) << it[7] | kO[dO++] & it[6] : (LO = it[6], dO += it[31]), yO[it[11]](EO[LO] || (EO[LO] = OO(LO))));
          return yO.join("")
        }
    }()), lt(92) in ut && function() {
      ! function(OO) {
        var yO, EO, kO, LO;

        function zO(OO) {
          var yO, EO, kO, LO, zO, nO, dO, BO = 'FzNV"Syo8HWrZ=x{9neX(`;DIqkjG)]w%sUOPc:|baY072ipAgQMC<f~dETK+Jlmth}vL1!B*45,@6_$3?#&/u>[.^R';
          for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
            var HO = BO.indexOf(yO[dO]);
            if (HO !== -it[1])
              if (nO < it[0]) nO = HO;
              else {
                qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                do {
                  qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                } while (zO > it[9]);
                nO = -it[1]
              }
          }
          return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
        }

        function nO(OO) {
          return typeof st[OO] === it[5] ? st[OO] = zO(ot[OO]) : st[OO]
        }

        function dO(OO) {
          var yO, EO, kO, LO, zO = [];
          for (qt(yO = it[0], EO = OO.length, kO = void 0, LO = void 0); yO < EO;) qt(kO = OO.charCodeAt(yO++), kO >= it[20] && kO <= it[32] && yO < EO ? ((LO = OO.charCodeAt(yO++)) & it[33]) == it[21] ? zO.push(((kO & it[17]) << it[19]) + (LO & it[17]) + it[18]) : (zO.push(kO), yO--) : zO.push(kO));
          return zO
        }

        function BO(OO) {
          var EO, kO, LO, zO = OO.length;
          for (qt(EO = -it[1], kO = void 0, LO = ""); ++EO < zO;)(kO = OO[EO]) > it[34] && qt(kO -= it[18], LO += yO(kO >>> it[19] & it[17] | it[20]), kO = it[21] | kO & it[17]), LO += yO(kO);
          return LO
        }

        function HO(OO) {
          if (OO >= it[20] && OO <= it[35]) {
            function yO(OO) {
              var yO, EO, kO, LO, zO, nO, dO, BO = 'eQCmgkUPsHVDKM/NZS:qRBI)5nf4F?u`v"{O%E~L9,!drc|10#_[i($8hjw=<yx]Ya>*b^.loJ&z7;62+p@AG3WTtX}';
              for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                var HO = BO.indexOf(yO[dO]);
                if (HO !== -it[1])
                  if (nO < it[0]) nO = HO;
                  else {
                    qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                    do {
                      qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                    } while (zO > it[9]);
                    nO = -it[1]
                  }
              }
              return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
            }

            function EO(OO) {
              return typeof st[OO] === it[5] ? st[OO] = yO(ot[OO]) : st[OO]
            }
            throw Error(EO(93) + EO(94) + EO(95) + OO.toString(it[30]).toUpperCase() + (EO(96) + EO(97) + EO(98) + "e"))
          }
        }

        function QO(OO, EO) {
          return yO(OO >> EO & it[6] | it[22])
        }

        function hO(OO) {
          var EO;
          return (OO & it[36]) == it[0] ? yO(OO) : (EO = "", (OO & it[37]) == it[0] ? EO = yO(OO >> it[7] & it[23] | it[26]) : (OO & it[38]) == it[0] ? qt(HO(OO), EO = yO(OO >> it[10] & it[24] | it[27]), EO += QO(OO, it[7])) : (OO & it[39]) == it[0] && qt(EO = yO(OO >> it[25] & it[9] | it[28]), EO += QO(OO, it[10]), EO += QO(OO, it[7])), EO += yO(OO & it[6] | it[22]))
        }

        function VO(OO) {
          var yO, EO, kO, LO, zO = dO(OO);
          for (qt(yO = zO.length, EO = -it[1], kO = void 0, LO = ""); ++EO < yO;) qt(kO = zO[EO], LO += hO(kO));
          return LO
        }

        function tO() {
          var OO;

          function yO(OO) {
            var yO, EO, kO, LO, zO, nO, dO, BO = 'X~oMLBEiSHYhtQN6ZUp0Ib*J/u.;5"A#PxqC9F>c!?DjKa}2v=[3lsRrO@GWTmV{|gnfke41d%,z^y7+w&8<$](:)`_';
            for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
              var HO = BO.indexOf(yO[dO]);
              if (HO !== -it[1])
                if (nO < it[0]) nO = HO;
                else {
                  qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                  do {
                    qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                  } while (zO > it[9]);
                  nO = -it[1]
                }
            }
            return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
          }

          function zO(OO) {
            return typeof st[OO] === it[5] ? st[OO] = yO(ot[OO]) : st[OO]
          }
          if (LO >= kO) throw Error(lt(99));
          if (qt(OO = EO[LO] & it[3], LO++), (OO & it[26]) == it[22]) return OO & it[6];
          throw Error(zO(100))
        }

        function gO() {
          var OO, yO, zO, nO, dO;

          function BO(OO) {
            var yO, EO, kO, LO, zO, nO, dO, BO = 'EbP73$c*a8s`4DGjh"H.=1JTQ9lgR]0LnZNWedC(&Ii^B;tfY:ymU_5@uFrS/Oko|A{Xv+2!KV?}q6p#w>x[,~)z%<M';
            for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
              var HO = BO.indexOf(yO[dO]);
              if (HO !== -it[1])
                if (nO < it[0]) nO = HO;
                else {
                  qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                  do {
                    qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                  } while (zO > it[9]);
                  nO = -it[1]
                }
            }
            return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
          }

          function QO(OO) {
            return typeof st[OO] === it[5] ? st[OO] = BO(ot[OO]) : st[OO]
          }
          if (qt(OO = void 0, yO = void 0, zO = void 0, nO = void 0, dO = void 0), LO > kO) {
            function hO(OO) {
              var yO, EO, kO, LO, zO, nO, dO, BO = 'YI9VmBqbslPOaX;)Tw3zh@Jvy.p1:x!KNRi"n(o,>]$?7cZ<tkG2e5rgM0+F`f[_{}~QASU&/*dCEHD4^|L6Wj=u%#8';
              for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                var HO = BO.indexOf(yO[dO]);
                if (HO !== -it[1])
                  if (nO < it[0]) nO = HO;
                  else {
                    qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                    do {
                      qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                    } while (zO > it[9]);
                    nO = -it[1]
                  }
              }
              return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
            }

            function VO(OO) {
              return typeof st[OO] === it[5] ? st[OO] = hO(ot[OO]) : st[OO]
            }
            throw Error(VO(101))
          }
          if (LO == kO) return it[29];
          if (qt(OO = EO[LO] & it[3], LO++), (OO & it[22]) == it[0]) return OO;
          if ((OO & it[27]) == it[26]) {
            if (qt(yO = tO(), dO = (OO & it[23]) << it[7] | yO), dO >= it[22]) return dO;
            {
              function gO(OO) {
                var yO, EO, kO, LO, zO, nO, dO, BO = 'MP)4OG!nw>"z%2t(Kj,=uAZhx61eISqcBCYfLyr;/8EQHm&#}XWN?R*V.9<Da@:$Fg{o3[pl7k_~0Jsd|vT5bi+`]^U';
                for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                  var HO = BO.indexOf(yO[dO]);
                  if (HO !== -it[1])
                    if (nO < it[0]) nO = HO;
                    else {
                      qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                      do {
                        qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                      } while (zO > it[9]);
                      nO = -it[1]
                    }
                }
                return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
              }

              function wO(OO) {
                return typeof st[OO] === it[5] ? st[OO] = gO(ot[OO]) : st[OO]
              }
              throw Error(wO(102))
            }
          }
          if ((OO & it[28]) == it[27]) {
            if (qt(yO = tO(), zO = tO(), dO = (OO & it[24]) << it[10] | yO << it[7] | zO), dO >= it[40]) return HO(dO), dO;
            {
              function bO(OO) {
                var yO, EO, kO, LO, zO, nO, dO, BO = 'v;{.[}SBs8(m7Gx,R?#uyW)~&!P5h<UZg:Kn=rN$ILwd3H>olbq+ikQJ6XaAT@Fc_%*V2"1D/e]^`tfzC4Mpj09EOY|';
                for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                  var HO = BO.indexOf(yO[dO]);
                  if (HO !== -it[1])
                    if (nO < it[0]) nO = HO;
                    else {
                      qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                      do {
                        qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                      } while (zO > it[9]);
                      nO = -it[1]
                    }
                }
                return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
              }

              function DO(OO) {
                return typeof st[OO] === it[5] ? st[OO] = bO(ot[OO]) : st[OO]
              }
              throw Error(DO(103))
            }
          }
          if ((OO & it[41]) == it[28] && (qt(yO = tO(), zO = tO(), nO = tO(), dO = (OO & it[9]) << it[25] | yO << it[10] | zO << it[7] | nO), dO >= it[18] && dO <= it[42])) return dO;
          throw Error(QO(104))
        }

        function wO(OO) {
          var yO, zO;
          for (qt(EO = dO(OO), kO = EO.length, LO = it[0], yO = [], zO = void 0);
            (zO = gO()) !== it[29];) yO.push(zO);
          return BO(yO)
        }
        yO = String.fromCharCode, qt(EO = void 0, kO = void 0, LO = void 0), qt(OO.version = nO(105), OO.encode = VO, OO.decode = wO)
      }(typeof exports === lt(106) + lt(107) ? this.utf8 = {} : exports)
    }(), (() => {
      function OO(OO) {
        return typeof st[OO] === it[5] ? st[OO] = function(OO) {
          var yO, EO, kO, LO, zO, nO, dO;
          for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
            var BO = 'ZbkATqrhPDnLeUYmEcfRIMotGOsKFHBaCQXSd+)Vj{pwJgil}N]z!4x`_:&%3^y<$/|,*250#6@9.;>(=[817?~v"uW'.indexOf(yO[dO]);
            if (BO !== -it[1])
              if (nO < it[0]) nO = BO;
              else {
                qt(nO += BO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                do {
                  qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                } while (zO > it[9]);
                nO = -it[1]
              }
          }
          return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
        }(ot[OO]) : st[OO]
      }
      const yO = it[30],
        EO = OO(108) + OO(109) + OO(110),
        kO = [it[0], it[1], it[51], it[31]].map((yO => {
          OO(111) in ut && function() {
            function yO(OO) {
              var yO, EO, kO, LO, zO, nO, dO, BO = 'wAKtJTCvIu;9Fq0e[o]y_l|k,+QWrG!{"n}#m(EsS/L%f*Z^gM<VN8cd43Y1?)7OUx.6zH$Xhb=2~>pR5:@D&Ba`jiP';
              for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                var HO = BO.indexOf(yO[dO]);
                if (HO !== -it[1])
                  if (nO < it[0]) nO = HO;
                  else {
                    qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                    do {
                      qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                    } while (zO > it[9]);
                    nO = -it[1]
                  }
              }
              return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
            }

            function EO(OO) {
              return typeof st[OO] === it[5] ? st[OO] = yO(ot[OO]) : st[OO]
            }! function(yO) {
              var EO, kO, LO, zO;

              function nO(OO) {
                var yO, EO, kO, LO, zO, nO, dO, BO = 'sqc}GtuaOinA/3)62<B@Mf,h~FCb]+dUl>$.SZXm|Re98r:LEvV5*xzkDHP1jI(p0;WJgK4Q#%NT"o7y[`=^!w_?&{Y';
                for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                  var HO = BO.indexOf(yO[dO]);
                  if (HO !== -it[1])
                    if (nO < it[0]) nO = HO;
                    else {
                      qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                      do {
                        qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                      } while (zO > it[9]);
                      nO = -it[1]
                    }
                }
                return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
              }

              function dO(OO) {
                return typeof st[OO] === it[5] ? st[OO] = nO(ot[OO]) : st[OO]
              }

              function BO(OO) {
                var yO, EO, kO, LO, zO = [];
                for (qt(yO = it[0], EO = OO.length, kO = void 0, LO = void 0); yO < EO;) qt(kO = OO.charCodeAt(yO++), kO >= it[20] && kO <= it[32] && yO < EO ? ((LO = OO.charCodeAt(yO++)) & it[33]) == it[21] ? zO.push(((kO & it[17]) << it[19]) + (LO & it[17]) + it[18]) : (zO.push(kO), yO--) : zO.push(kO));
                return zO
              }

              function HO(OO) {
                var yO, kO, LO, zO = OO.length;
                for (qt(yO = -it[1], kO = void 0, LO = ""); ++yO < zO;)(kO = OO[yO]) > it[34] && qt(kO -= it[18], LO += EO(kO >>> it[19] & it[17] | it[20]), kO = it[21] | kO & it[17]), LO += EO(kO);
                return LO
              }

              function QO(OO) {
                if (OO >= it[20] && OO <= it[35]) {
                  function yO(OO) {
                    var yO, EO, kO, LO, zO, nO, dO, BO = '9CUmJOqLVsWEhjgaRl^FKM}65S!?c@H&0%yIf.i7BxPD["onz<YQ]wNdp>k8=t*X;T1,Ab#/r$+{~v`G3:4e(2)u_|Z';
                    for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                      var HO = BO.indexOf(yO[dO]);
                      if (HO !== -it[1])
                        if (nO < it[0]) nO = HO;
                        else {
                          qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                          do {
                            qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                          } while (zO > it[9]);
                          nO = -it[1]
                        }
                    }
                    return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
                  }

                  function EO(OO) {
                    return typeof st[OO] === it[5] ? st[OO] = yO(ot[OO]) : st[OO]
                  }
                  throw Error(EO(112) + EO(113) + EO(114) + OO.toString(it[30]).toUpperCase() + (EO(115) + EO(116) + EO(117) + EO(118)))
                }
              }

              function hO(OO, yO) {
                return EO(OO >> yO & it[6] | it[22])
              }

              function VO(OO) {
                var yO;
                return (OO & it[36]) == it[0] ? EO(OO) : (yO = "", (OO & it[37]) == it[0] ? yO = EO(OO >> it[7] & it[23] | it[26]) : (OO & it[38]) == it[0] ? qt(QO(OO), yO = EO(OO >> it[10] & it[24] | it[27]), yO += hO(OO, it[7])) : (OO & it[39]) == it[0] && qt(yO = EO(OO >> it[25] & it[9] | it[28]), yO += hO(OO, it[10]), yO += hO(OO, it[7])), yO += EO(OO & it[6] | it[22]))
              }

              function tO(OO) {
                var yO, EO, kO, LO, zO = BO(OO);
                for (qt(yO = zO.length, EO = -it[1], kO = void 0, LO = ""); ++EO < yO;) qt(kO = zO[EO], LO += VO(kO));
                return LO
              }

              function gO() {
                var yO;

                function EO(OO) {
                  var yO, EO, kO, LO, zO, nO, dO, BO = '3#|m>N;(yp)G<Kxj.Pt/=]D^!n8}RMzb0guOdBWZ+&iTLI?s~fQX"7EqC9*e2a$l6Jr@oYAFh5v1V%:[S,H_kw4U`{c';
                  for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                    var HO = BO.indexOf(yO[dO]);
                    if (HO !== -it[1])
                      if (nO < it[0]) nO = HO;
                      else {
                        qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                        do {
                          qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                        } while (zO > it[9]);
                        nO = -it[1]
                      }
                  }
                  return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
                }

                function nO(OO) {
                  return typeof st[OO] === it[5] ? st[OO] = EO(ot[OO]) : st[OO]
                }
                if (zO >= LO) throw Error(OO(119));
                if (qt(yO = kO[zO] & it[3], zO++), (yO & it[26]) == it[22]) return yO & it[6];
                throw Error(nO(120))
              }

              function wO() {
                var yO, EO, nO, dO, BO;
                if (qt(EO = void 0, nO = void 0, dO = void 0, BO = void 0), zO > LO) {
                  function HO(OO) {
                    var yO, EO, kO, LO, zO, nO, dO, BO = 'H0wv.VC@~3%sGe{K1[SfPgt_j582!D7Bd,rbLQWyaucAMN($h>iZO=Ez):Xn<Fk*]&"`YRT|}lpxU?#+9I4^6Jmq;o/';
                    for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                      var HO = BO.indexOf(yO[dO]);
                      if (HO !== -it[1])
                        if (nO < it[0]) nO = HO;
                        else {
                          qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                          do {
                            qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                          } while (zO > it[9]);
                          nO = -it[1]
                        }
                    }
                    return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
                  }

                  function hO(OO) {
                    return typeof st[OO] === it[5] ? st[OO] = HO(ot[OO]) : st[OO]
                  }
                  throw Error(hO(121))
                }
                if (zO == LO) return it[29];
                if (qt(yO = kO[zO] & it[3], zO++), (yO & it[22]) == it[0]) return yO;
                if ((yO & it[27]) == it[26]) {
                  if (qt(EO = gO(), BO = (yO & it[23]) << it[7] | EO), BO >= it[22]) return BO;
                  {
                    function VO(OO) {
                      var yO, EO, kO, LO, zO, nO, dO, BO = 'A;VabJGtfKy~`qjg4],}$6%OZm&i)|o{*wnLH2l0k!BC^/":hxPWDz(Eu5[<QIT89>31Rp=cr@.NFUYX+7#vSs_Med?';
                      for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                        var HO = BO.indexOf(yO[dO]);
                        if (HO !== -it[1])
                          if (nO < it[0]) nO = HO;
                          else {
                            qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                            do {
                              qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                            } while (zO > it[9]);
                            nO = -it[1]
                          }
                      }
                      return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
                    }

                    function tO(OO) {
                      return typeof st[OO] === it[5] ? st[OO] = VO(ot[OO]) : st[OO]
                    }
                    throw Error(tO(122))
                  }
                }
                if ((yO & it[28]) == it[27]) {
                  if (qt(EO = gO(), nO = gO(), BO = (yO & it[24]) << it[10] | EO << it[7] | nO), BO >= it[40]) return QO(BO), BO;
                  {
                    function wO(OO) {
                      var yO, EO, kO, LO, zO, nO, dO, BO = '$8=9;2t[Az!"`d?bu)#Ij|,FSO5Jq](kv:Y.EHr3ZoQ7gfl@pKBTcw/n^eV6CihDy1}PW4G+>0<NLm{UM&a*%_RsX~x';
                      for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                        var HO = BO.indexOf(yO[dO]);
                        if (HO !== -it[1])
                          if (nO < it[0]) nO = HO;
                          else {
                            qt(nO += HO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                            do {
                              qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                            } while (zO > it[9]);
                            nO = -it[1]
                          }
                      }
                      return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
                    }

                    function bO(OO) {
                      return typeof st[OO] === it[5] ? st[OO] = wO(ot[OO]) : st[OO]
                    }
                    throw Error(bO(123))
                  }
                }
                if ((yO & it[41]) == it[28] && (qt(EO = gO(), nO = gO(), dO = gO(), BO = (yO & it[9]) << it[25] | EO << it[10] | nO << it[7] | dO), BO >= it[18] && BO <= it[42])) return BO;
                throw Error(OO(124))
              }

              function bO(OO) {
                var yO, EO;
                for (qt(kO = BO(OO), LO = kO.length, zO = it[0], yO = [], EO = void 0);
                  (EO = wO()) !== it[29];) yO.push(EO);
                return HO(yO)
              }
              EO = String.fromCharCode, qt(kO = void 0, LO = void 0, zO = void 0), qt(yO.version = dO(125), yO.encode = tO, yO.decode = bO)
            }(typeof exports === EO(126) + EO(it[43]) ? this.utf8 = {} : exports)
          }();
          let kO = it[0];
          for (let LO = it[31]; LO >= it[0]; LO--) {
            function zO(OO) {
              var yO, EO, kO, LO, zO, nO, dO;
              for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                var BO = '*WCMfcXZJoKhNaOsDnYmSgpR3vb!Uwi=$_[.|(+"?1y@&;8#02~`z5<%k74B}LG96]e,{EATuPVIQ>l^/HFj:dxr)qt'.indexOf(yO[dO]);
                if (BO !== -it[1])
                  if (nO < it[0]) nO = BO;
                  else {
                    qt(nO += BO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                    do {
                      qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                    } while (zO > it[9]);
                    nO = -it[1]
                  }
              }
              return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
            }

            function nO(OO) {
              return typeof st[OO] === it[5] ? st[OO] = zO(ot[OO]) : st[OO]
            }
            kO = kO << it[2] | EO[OO(it[22]) + nO(129)](yO * it[45] + LO)
          }
          return kO >>> it[0]
        })),
        LO = (OO, yO) => OO << yO | OO >>> 32 - yO,
        zO = (OO, yO, EO, kO, zO) => {
          qt(OO[yO] += OO[EO], OO[zO] = LO(OO[zO] ^ OO[yO], it[30]), OO[kO] += OO[zO], OO[EO] = LO(OO[EO] ^ OO[kO], it[10]), OO[yO] += OO[EO], OO[zO] = LO(OO[zO] ^ OO[yO], it[2]), OO[kO] += OO[zO], OO[EO] = LO(OO[EO] ^ OO[kO], it[9]))
        };
      mt = (OO, EO, LO, nO) => {
        function dO(OO) {
          return typeof st[OO] === it[5] ? st[OO] = function(OO) {
            var yO, EO, kO, LO, zO, nO, dO;
            for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
              var BO = 'nKAkj9e0S4^Iq[|_(JYgsW:<;Qv8EXu}pB?i`z]M=1Ny.7@h&P!Glfw/+*{m>%T)d"xV563$#FZ~UO2Rb,orCcDatHL'.indexOf(yO[dO]);
              if (BO !== -it[1])
                if (nO < it[0]) nO = BO;
                else {
                  qt(nO += BO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                  do {
                    qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                  } while (zO > it[9]);
                  nO = -it[1]
                }
            }
            return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
          }(ot[OO]) : st[OO]
        }
        const BO = new DataView(EO[dO(it[49])], EO[dO(131) + dO(132)], jt),
          HO = new Uint32Array(yO);
        qt(HO[dO(it[44])](kO), HO[dO(it[44])](OO, it[45]), HO[it[15]] = BO[dO(it[46]) + dO(it[47])](it[0], it[48]), HO[it[16]] = BO[dO(it[46]) + dO(it[47])](it[45], it[48]), HO[it[24]] = BO[dO(it[46]) + dO(it[47])](it[2], it[48]));
        const QO = new Uint32Array(yO),
          hO = new Uint8Array(QO[dO(it[49])]);
        for (let VO = it[0], tO = LO; VO < nO[dO(136)]; VO += yO * it[45], tO++) {
          function gO(OO) {
            var yO, EO, kO, LO, zO, nO, dO;
            for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
              var BO = '4ZjL~CUR^{,%Fn)}0*7qcX58OYu"IGohViPJy+W]x3lM#9Hf.zg=Q&?r;/TSBs(k$A|_bDvameEK<N`t1d!p[>:26@w'.indexOf(yO[dO]);
              if (BO !== -it[1])
                if (nO < it[0]) nO = BO;
                else {
                  qt(nO += BO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                  do {
                    qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                  } while (zO > it[9]);
                  nO = -it[1]
                }
            }
            return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
          }

          function wO(OO) {
            return typeof st[OO] === it[5] ? st[OO] = gO(ot[OO]) : st[OO]
          }
          dO(137), qt(HO[it[10]] = tO, QO[wO(138)](HO));
          for (let DO = it[0]; DO < it[19]; DO++) qt(zO(QO, it[0], it[45], it[2], it[10]), zO(QO, it[1], it[52], it[54], it[15]), zO(QO, it[51], it[7], it[19], it[16]), zO(QO, it[31], it[9], it[53], it[24]), zO(QO, it[0], it[52], it[19], it[24]), zO(QO, it[1], it[7], it[53], it[10]), zO(QO, it[51], it[9], it[2], it[15]), zO(QO, it[31], it[45], it[54], it[16]));
          for (let UO = it[0]; UO < yO; UO++) {
            function RO(OO) {
              var yO, EO, kO, LO, zO, nO, dO;
              for (qt(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = it[0], zO = it[0], nO = -it[1]), dO = it[0]; dO < EO; dO++) {
                var BO = 'ABF(qJPEcSam"~^LD+y<>7?h,M@eg=ib1IokOQ6_/fCUW%}jX3r9s2x*dGlwZ$YKv4!{[#R5V.utHNpnTz:8&|0)`];'.indexOf(yO[dO]);
                if (BO !== -it[1])
                  if (nO < it[0]) nO = BO;
                  else {
                    qt(nO += BO * it[12], LO |= nO << zO, zO += (nO & it[13]) > it[14] ? it[15] : it[16]);
                    do {
                      qt(kO.push(LO & it[3]), LO >>= it[2], zO -= it[2])
                    } while (zO > it[9]);
                    nO = -it[1]
                  }
              }
              return nO > -it[1] && kO.push((LO | nO << zO) & it[3]), Tt(kO)
            }

            function KO(OO) {
              return typeof st[OO] === it[5] ? st[OO] = RO(ot[OO]) : st[OO]
            }

            function cO() {
              var OO = function(OO) {
                qt(this.capacity = OO, this.length = it[0], this.map = {}, this.head = it[50], this.tail = it[50])
              };
              qt(OO.prototype.get = function(OO) {
                var yO = this.map[OO];
                return yO ? (this.remove(yO), this.insert(yO.key, yO.val), yO.val) : -it[1]
              }, OO.prototype.put = function(OO, yO) {
                this.map[OO] ? (this.remove(this.map[OO]), this.insert(OO, yO)) : this.length === this.capacity ? (this.remove(this.head), this.insert(OO, yO)) : (this.insert(OO, yO), this.length++)
              }, OO.prototype.remove = function(OO) {
                var yO, EO = OO.prev;
                (yO = OO.next) && (yO.prev = EO), EO && (EO.next = yO), this.head === OO && (this.head = yO), this.tail === OO && (this.tail = EO), delete this.map[OO.key]
              }, OO.prototype.insert = function(OO, yO) {
                var EO = new List(OO, yO);
                qt(this.tail ? (this.tail.next = EO, EO.prev = this.tail, this.tail = EO) : (this.tail = EO, this.head = EO), this.map[OO] = EO)
              }, console.log(OO))
            }
            KO(139) + "j" in ut && cO(), QO[UO] += HO[UO]
          }
          const bO = Math[wO(140)](yO * it[45], nO[wO(141)] - VO);
          for (let FO = it[0]; FO < bO; FO++) nO[VO + FO] ^= hO[FO]
        }
      }
    })();
    const It = [1, 2, 0, 8, 28, 73, 195, 42, 69, 39, 255, "length", "undefined", void 0, 165, 10, "c", 89, 63, 6, "fromCodePoint", 7, 12, "push", "a", 145, 3, 211, "h", "i", "g", 91, 5, "f", 8191, 88, 13, 14, "d", !1, 53, "e", 40, 4, !0, 138, 9, 100, 163, 93, 45, "b", 171, 192, 221, 107, 47, 130, 142, 72, 71, 147, 214, 102, 123, 1023, 65536, 55296, 56320, 127, 128, 16, 248, 31, 15, 18, 206, 136, 150, 219, 119, 23, 224, 240, 162, 226, 170, 148, 49, 236, 243, 151, 133, 74, 167];

    function Yt(OO) {
      return typeof Ng !== It[12] && Ng ? (new Ng).decode(new Ig(OO)) : typeof Yg !== It[12] && Yg ? Yg.from(OO).toString("utf-8") : Cg(OO)
    }

    function Xt() {}

    function Ct() {
      Ct = function() {}
    }
    Ct(xt = {}, Nt = ["IJZle:IvO?xD6cH1/:W1G`)YtNjhdH", 'i~l8`"3,BpC1:baB(gS_3_:DTiEnFblXz[6a', 'o~R3|J~9SK"k>zX@Tl21WCP;K(4CYux[i~NivC"Dc(lO~uN)A!}:5', 'D"!Jjmhhzq)l]b#=KA{0s#N)+t@MZba', 'qBdNN2i5#;ZYey?/<2C3)^qUwgG+q*z@Vlw8<I4toc[V_7[#y:~8}w8"9tH_U', ")JH!w%>)0Y0C`#D{^ckwoIw)Bc}JL>b@4~9l:OehgY", '+"8liOXv5Ml|RI!/1/o+Gw9P', "$?`Nw*@}@AW]T5M,PY`a&0#P", '}X%@u%9Mf"s7U69@pdLsvdiUw25pxn', '2"U7T#~~ui"w8H<[&/%15dktuiLQ_kd1~_vwt"XMfYR_U', 'D0El==D5YcjRWKOv?p{0=0Dy_NeOzqOX.69id"4t,AMzi=:tQiF|!', 'H/5aXd%st"ayBMvXPBn', "$Kc87WQ,z?P[&PIx(O~1jrPM_f", 'Vg~!.:7`8c"C1*kIUT"h{0^D7prok0ZR9[i^#Qats;8#U', "([?dlW$XAioeZbP#Wr+d~3IMLNuFj0tA._{i", '3gxiC=lP3MFD.n@&nKLJ3>S"o3n[m%@X(:siZm{&ip"b[5W&h/bs', "x9_J,(>Chps^Kq%xs@g7U9;xKF^hD>vXxiKo1:$", "?g`aC_*vJpto~7G{Ep{alNF,KOqv9D0@N[ei~9S%xMl", '7!r3%3#v~fTlo`s=B@_2g%^,T?R[.y1=b"Elu:ex;i}8Ac.X9=Rs', "VabC6^SsGYVtKnc!ni?0%3hhm(EVx#z).r[7jc}za", "LJX_^*%DV??bQxR[T6{iY", "iJV0rQY}ff$_<xSg%_^L:KW//DPvW6G)Z$", "s02Cr(D2Af3b<z^IaKRlBGO~et=Cdxh", '?1"_#QTJH', "C_(NCG}xbTC1A7TtgNT27:D29(onT%2)}p)dm`3s6KiiU", 'd=)aAu#PH"DAyG@lfJ(N`"[Y@p2', "2)o7D`g5ib3kgeP/tiA!ACD5JFe=EeQ&2)}HkKi^$TP^.H", "i/vsK9fD9T0duPe[~_U", "&Jhvt%IYrT(s<xb)`=I1o%/&L", "B~_hp>5yjOy1?MP=upElRW]/a", ":~H!>m<!CD(kvI2l1/low%<VUi", "znj+*kBDDc+%=|C7ZbqwgO^WbTC", '![J+"8r^0qLGU', "9O>sK94PGf", "t!r3OKdDxpX&2e/,d/imXG+v5p_znua", '*_#o7W49]f;bIQ=5!qH*^OVszYC1wu07JF7+/wB&f"2dID)f[)L*iOI#Pq*lU', "7B5vq:c!gNtV%62&2$", "daG+s`f2~f", '`_k0[&)C4cUam56{zlZlx)y"[N1%|#Y@3O0_1d+xr(ZYS61=Jg21)d$', "N:bsuO$", "A@lJbJLfrF;HX5C[+Yb1!", '2[rs=(y&op90&G,f~~W16~{&sowJWz877qJhu%+t(DNCDe"XOc9ln3pU', "drh^;{.9~f*tS|1v.6ywt", ';gNlQ2`"<p.8(n<l):,7q"/U', "5:gND#eCn", "C_em(|D,?Y2wRP&v@/!1N{XYMcW]U", "mk]22_|9K2F3>:tA]O9i@I[veq=|HnQX5N]LAO.9^(`RF@&xN@P", "Odl!9~8,rcQ0p|?!.F_hF*ff#;{d$", "PiH!+&$", "i9qi@WA9QFHVu&7Xt@_h*~UZ6T7O[Q]=UiF|B_$", "%1eSS~s^vTkk7nO!?bMhs%/,QO!wXM@!,!&!h`]DcA", "`1o^#&Ktcg^&U", '9"^h6GYtch@63IA[vK9iX(G9STBs?kx[sBSvC?D5CD[', 'xqA8H6Jt,be~*MElun>@/""yUK*%h7r7i?P', 'gKUvm*<,xMm`/@`@J_"aM2H#m(h6V@,f"[2Jq#l#lc4oT=o', "l)UvD#M)rOf|wKPt", "E/w2OKHtZD7|H:=f(p`_@w]!ID", "Vr*8P[8VTNY|LKE)H/DsM>Xx4bWKU", "jOQ1~[/!L", "ei&83kaMmhSA*Di", "4g(07uWDKcM8x7i", "B12J;{:D`iFGFP{t8O=C#~Y9gt#", 'D0l3{~V!FAZ5~n[g=:*7J%(t)pBO/bD@;1{0JJH}Sqm("#]geYP', "HK?abJg2BAdzhuoAi9i|TO*)5bd08#g)N:qSgu/fRD`K&InvBAsw!z$", '0"u+Bk+xsA^8+Ho1p6Zlk*eCPKZJ>n)=YJVHi#C)lc6', 'Y+&8$9!"qT#66nbf,_`_(9WD]K"8dx~1waQs', "+_f8gIHMXp%04cR)Cpea", "!Kqv_M$X%;BbPL,13)za60L2Hf??[Q=5SBH*tw9)Yp(lrec/<rawP}Bfa", "W_SN3G99^gq^RbWlCA[^T|ex:D", "4Yn+.*=fwFF7f@p1h9v33>pU", "k65vI~!&,AY7T0px", "yBLs%K],;qgx/@p#7K8w4Q)YFpneM0W)<b78``OaL", "dXH!@dAP", "O~Y10>XYcbxn.cPg5)vl7)t9/A)6`60{,gT_>OOJ(AXgxn", 't:n|08p%&fYv"H!/it~JlC|v!bJhIQaxgYt_{?B%r2ovYng7,O/vD', "=_@76(t9UN;(P5I=bBgvIGu&rFg|#nHtqYi73?u!vc*xG%?gka`_JI$", "&alo?9y,?t,oM`e{1Y~8E", "r:H8X^]^V?u!cG@!rB>LN(Ctbq", 'gaW*]JWVeKpkg|*[^=[_%K(tu"`Rhq$!BpmiZCWUL', "]rUmjSt9L;=%`K)I*ra3vWd!h3rH[Q#I/qsCc2R9jAlx9D$x/i<NW*YP", "YY_h`wL2hD", "Q)[+e`tJ7cnPU", 'EA[_&&>Jy2DQ;q3)b9:d|Kp?u":9+:+x7:ViG"VWffy36n[#ZARs^"WU', '"Nqw<W_D_"ktp|672aOsi`H#uN!A^b~v&@Jh', "!Ja1{yAP", 'K"zj+(9)', "M8OUO|1)", "QxX_}g>f", "gf@g_B8v", "(LKDAhf|", "}JZDg/G<", "lrF=gS4|", "gfKDQdi|", "@vtlr.B|", ".9&kl=<", "{LGzB^2J6r>", "uLfI)H=R[JX", "39]pl=riqc1", "2J|1di*~[JC", "z!z0<0[4ucE", "F9%zm=#4ZJO", "c+U6WW35zrz", "OM%B,ewu", "!ZI<)mv/", "j2R3),r/", ";uHKZ.`j", "DZwB<$(/", "3>l>?1Ge", "e[A,_Be4", 'N/$a2"6R', "H@^x?%>R", "($D,]@0R", "TQ^k>vJI", "~oK`v;LI", "o)^xnmn:jVGsIqG]8~9", "*R([|]T:W8M+Iq,od!R", "tuf,IWLaWE2@R~mDxL9", "G]41G<,B@PM!IqZ$euR", ".M{hSeyI7Z?(@=dhP*]kYDw!opa+u:a", 'PZXk"s&@g"UL0~_Q:+@(7G~)DP}Lipd', "OO2;,faf]n?(I(JE.++,lG/VP$_V#ea", "wuVi*Gafk$qH=qSEz=~;:fg_tcDeHqN", "z=i(Rb(!opZL0~_Q:+z(7G~)[F/5tTF", "2*i(By,/O$_VUot|z3%9=GOa|1}54", "qGt:77.Xg+&", 'yiGC"`nZ', "sNX]vp5Z", '"9K2twoZ', ".M5}Ejz", "F}bO2An0q", "Mc;3`=f=s", "Z!|&49Tjq", 'r)S`"u9|c{LyJ6!I*)_W6bx', 'Ro}muY/:&["Ht.T9wP,aN/j2~c<*@+s', "`08C_m:XU=M~o4Ox+0hJ4j2", "Xfu,o/AZ]0*`Vl6m2}i+;ALnkMzJ98e", "5A]d[TbRN@ErpU6hQ8;x?bzW!>a0#c/", "#(0WJVx?y[pDWdk8R.0>W+4?V#[", "@*dJ$ah", "R>m{g[7B", "aASO", "Mqpjx.rZ", "hN{3G.JZ", "]qHD", "qq<T^.YZ", ".9CO>", "Aq`]dO<", "Aqe21=6Z", "LqdD", 'wuB"sWd|', "dc`9T~8X", "KiQKz1JFKU", "tz%R@M!X", "AWof", "Iigf8", "MZqf", "ozhK0u%", "0<ug<=kH", 'g4"f@orb', "Vsdv)&cc", 'vc#Or"!X']), Ct(xg = function() {
        var OO, yO, EO, kO = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        Ct(OO = void 0, yO = []);
        try {
          Ct(OO = Object, yO[It[23]]("".__proto__.constructor.name))
        } catch (Ig) {}
        OO: for (EO = It[2]; EO < kO[It[11]]; EO++) try {
          var LO;
          for (OO = kO[EO](), LO = It[2]; LO < yO[It[11]]; LO++)
            if (typeof OO[yO[LO]] === It[12]) continue OO;
          return OO
        } catch (Ig) {}
        return OO || this
      }() || {}, Ng = xg.TextDecoder, Ig = xg.Uint8Array, Yg = xg.Hh, Xg = xg.String || String, ag = xg.Array || Array, Cg = function(...OO) {
        return Ct(OO[It[11]] = It[2], OO[It[24]] = new ag(It[70]), OO[It[25]] = Xg[It[20]] || Xg.fromCharCode, OO[-It[14]] = []),
          function(...yO) {
            for (Ct(yO[It[11]] = It[0], yO[-It[17]] = It[13], yO[It[1]] = It[13], yO[It[16]] = yO[It[2]][It[11]], OO[-It[14]][It[11]] = It[2]), yO[It[15]] = It[2]; yO[It[15]] < yO[It[16]];) Ct(yO[It[1]] = yO[It[2]][yO[It[15]]++], yO[It[1]] <= It[69] ? yO[-It[17]] = yO[It[1]] : yO[It[1]] <= 223 ? yO[-It[17]] = (yO[It[1]] & It[73]) << It[19] | yO[It[2]][yO[It[15]]++] & It[18] : yO[It[1]] <= 239 ? yO[-It[17]] = (yO[It[1]] & It[74]) << It[22] | (yO[It[2]][yO[It[15]]++] & It[18]) << It[19] | yO[It[2]][yO[It[15]]++] & It[18] : Xg[It[20]] ? yO[-It[17]] = (yO[It[1]] & It[21]) << It[75] | (yO[It[2]][yO[It[15]]++] & It[18]) << It[22] | (yO[It[2]][yO[It[15]]++] & It[18]) << It[19] | yO[It[2]][yO[It[15]]++] & It[18] : (yO[-It[17]] = It[18], yO[It[15]] += It[26]), OO[-It[14]][It[23]](OO[It[24]][yO[-It[17]]] || (OO[It[24]][yO[-It[17]]] = OO[It[25]](yO[-It[17]]))));
            return OO[-It[14]].join("")
          }
      }()),
      function(...OO) {
        return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = function(...OO) {
          for (Ct(OO[It[11]] = It[0], OO[It[0]] = '$UPnHLashioFYDbqegtfAER/x5@7l!v1+S[&#=I{),XB4r9y60*_C2N3("McKQO?;pT]~%k:|dJ^w8mVz`Gu>W}Z.<j', OO[It[1]] = "" + (OO[It[2]] || ""), OO[It[4]] = OO[It[1]].length, OO[It[9]] = [], OO[-It[7]] = It[2], OO[It[8]] = It[2], OO[-It[6]] = -It[0]), OO[It[3]] = It[2]; OO[It[3]] < OO[It[4]]; OO[It[3]]++)
            if (OO[-It[5]] = OO[It[0]].indexOf(OO[It[1]][OO[It[3]]]), OO[-It[5]] !== -It[0])
              if (OO[-It[6]] < It[2]) OO[-It[6]] = OO[-It[5]];
              else {
                Ct(OO[-It[6]] += OO[-It[5]] * It[31], OO[-It[7]] |= OO[-It[6]] << OO[It[8]], OO[It[8]] += (OO[-It[6]] & It[34]) > It[35] ? It[36] : It[37]);
                do {
                  Ct(OO[It[9]].push(OO[-It[7]] & It[10]), OO[-It[7]] >>= It[3], OO[It[8]] -= It[3])
                } while (OO[It[8]] > It[21]);
                OO[-It[6]] = -It[0]
              } return OO[-It[6]] > -It[0] && OO[It[9]].push((OO[-It[7]] | OO[-It[6]] << OO[It[8]]) & It[10]), Yt(OO[It[9]])
        }(Nt[OO[It[2]]]) : xt[OO[It[2]]]
      }(84) + "7" in Xt && function(...OO) {
        function yO(...OO) {
          for (Ct(OO[It[11]] = It[0], OO[It[24]] = 'I)fBJCjT>XV~G3/SWld*A0?Kza^=:yZD%m8b&E[$69rM`xs1tw|_Nq}(c!gRnh.F<i;2]e+,{vuU@Q5HLO47kpPo"Y#', OO[It[27]] = "" + (OO[It[2]] || ""), OO[It[26]] = OO[It[27]].length, OO[It[38]] = [], OO[It[32]] = It[2], OO[It[33]] = It[2], OO[It[30]] = -It[0]), OO[It[28]] = It[2]; OO[It[28]] < OO[It[26]]; OO[It[28]]++)
            if (OO[It[29]] = OO[It[24]].indexOf(OO[It[27]][OO[It[28]]]), OO[It[29]] !== -It[0])
              if (OO[It[30]] < It[2]) OO[It[30]] = OO[It[29]];
              else {
                Ct(OO[It[30]] += OO[It[29]] * It[31], OO[It[32]] |= OO[It[30]] << OO[It[33]], OO[It[33]] += (OO[It[30]] & It[34]) > It[35] ? It[36] : It[37]);
                do {
                  Ct(OO[It[38]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[It[33]] -= It[3])
                } while (OO[It[33]] > It[21]);
                OO[It[30]] = -It[0]
              } return OO[It[30]] > -It[0] && OO[It[38]].push((OO[It[32]] | OO[It[30]] << OO[It[33]]) & It[10]), Yt(OO[It[38]])
        }

        function EO(...OO) {
          return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = yO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
        }

        function kO(...OO) {
          OO[It[11]] = It[0];
          const yO = {};
          for (let EO of OO[It[2]].replace(/[^w]/g, "").toLowerCase()) yO[EO] = yO[EO] + It[0] || It[0];
          return yO
        }

        function LO(...OO) {
          OO[It[11]] = It[1];
          const yO = buildCharMap(OO[It[2]]),
            EO = buildCharMap(OO[It[0]]);
          for (let kO in yO)
            if (yO[kO] !== EO[kO]) return It[39];
          return Object.keys(yO).length !== Object.keys(EO).length ? It[39] : It[44]
        }

        function zO(...OO) {
          OO[It[11]] = It[0];
          return nO(OO[It[2]]) !== 1 / 0
        }

        function nO(...OO) {
          if (OO[It[11]] = It[0], !OO[It[2]]) return -It[0];
          const yO = nO(OO[It[2]].left),
            EO = nO(OO[It[2]].right),
            kO = Math.abs(yO - EO);
          if (yO === 1 / 0 || EO === 1 / 0 || kO > It[0]) return 1 / 0;
          return Math.max(yO, EO) + It[0]
        }
        OO[It[11]] = It[2], window[EO(85) + EO(86) + EO(87) + "_"] = {
          buildCharacterMap: kO,
          isAnagrams: LO,
          isBalanced: zO,
          getHeightBalanced: nO
        }
      }(), (() => {
        function OO(...OO) {
          return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = function(...OO) {
            for (Ct(OO[It[11]] = It[0], OO[It[24]] = '<v|96Y~w[Dxs#eL:PJyMt}d@ZXp1E$g"kF5Ho^B)ib`mj!4A>zOCRIrl%u{+fUc7GaV&hW=/0q?Q*8S,K;._3]n2(NT', OO[It[1]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[1]].length, OO[It[43]] = [], OO[It[41]] = It[2], OO[-It[42]] = It[2], OO[It[30]] = -It[0]), OO[It[40]] = It[2]; OO[It[40]] < OO[It[16]]; OO[It[40]]++)
              if (OO[It[29]] = OO[It[24]].indexOf(OO[It[1]][OO[It[40]]]), OO[It[29]] !== -It[0])
                if (OO[It[30]] < It[2]) OO[It[30]] = OO[It[29]];
                else {
                  Ct(OO[It[30]] += OO[It[29]] * It[31], OO[It[41]] |= OO[It[30]] << OO[-It[42]], OO[-It[42]] += (OO[It[30]] & It[34]) > It[35] ? It[36] : It[37]);
                  do {
                    Ct(OO[It[43]].push(OO[It[41]] & It[10]), OO[It[41]] >>= It[3], OO[-It[42]] -= It[3])
                  } while (OO[-It[42]] > It[21]);
                  OO[It[30]] = -It[0]
                } return OO[It[30]] > -It[0] && OO[It[43]].push((OO[It[41]] | OO[It[30]] << OO[-It[42]]) & It[10]), Yt(OO[It[43]])
          }(Nt[OO[It[2]]]) : xt[OO[It[2]]]
        } [][It[11]] = It[2], OO(It[35]) in Xt && function(...OO) {
          OO[It[11]] = It[2];
          const yO = require("big-integer");
          Ct(OO[It[16]] = class {
            static randomPrime(...OO) {
              OO[It[11]] = It[0];
              const EO = yO.one.shiftLeft(OO[It[2]] - It[0]),
                kO = yO.one.shiftLeft(OO[It[2]]).prev();
              for (; It[44];) {
                let OO = yO.randBetween(EO, kO);
                if (OO.isProbablePrime(256)) return OO
              }
            }
            static generate(...OO) {
              OO[It[11]] = It[0];
              const EO = yO(65537);
              let kO, LO;
              OO[It[24]] = It[13];
              do {
                Ct(kO = this.randomPrime(OO[It[2]] / It[1]), LO = this.randomPrime(OO[It[2]] / It[1]), OO[It[24]] = yO.lcm(kO.prev(), LO.prev()))
              } while (yO.gcd(EO, OO[It[24]]).notEquals(It[0]) || kO.minus(LO).abs().shiftRight(OO[It[2]] / It[1] - It[47]).isZero());
              return {
                e: EO,
                n: kO.multiply(LO),
                d: EO.modInv(OO[It[24]])
              }
            }
            static encrypt(...OO) {
              return OO[It[11]] = It[26], yO(OO[It[2]]).modPow(OO[It[1]], OO[It[0]])
            }
            static decrypt(...OO) {
              return OO[It[11]] = It[26], yO(OO[It[2]]).modPow(OO[It[0]], OO[It[1]])
            }
            static encode(...OO) {
              OO[It[11]] = It[0];
              const EO = OO[It[2]].split("").map((OO => OO.charCodeAt())).join("");
              return yO(EO)
            }
            static decode(...OO) {
              OO[It[11]] = It[0];
              const yO = OO[It[2]].toString();
              OO[-It[45]] = "";
              for (let EO = It[2]; EO < yO.length; EO += It[1]) {
                let kO = Number(yO.substr(EO, It[1]));
                kO <= 30 ? (OO[-It[45]] += String.fromCharCode(Number(yO.substr(EO, It[26]))), EO++) : OO[-It[45]] += String.fromCharCode(kO)
              }
              return OO[-It[45]]
            }
          }, module.exports = OO[It[16]])
        }();
        const yO = It[46],
          EO = OO(It[17]) + OO(90) + OO(It[31]) + OO(92) + OO(It[49]) + OO(94),
          kO = {
            [It[46]]: OO(95) + OO(96) + OO(97) + OO(98) + OO(99) + OO(It[47]) + OO(101) + "1"
          },
          LO = (...OO) => {
            OO[It[11]] = It[0];
            const yO = kO[OO[It[2]]];
            if (!yO) {
              function EO(...OO) {
                for (Ct(OO[It[11]] = It[0], OO[It[24]] = 'ju/}2!8|>*36+POACiGFrESkg@"~#D;)B:Ucn4=sM_vZoHl<qJ(w19XTb7]xYRa?`L&N$5Qmy{e,KtIp.WVdhz0f[^%', OO[It[48]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[48]].length, OO[It[38]] = [], OO[It[32]] = It[2], OO[It[33]] = It[2], OO[It[30]] = -It[0]), OO[It[3]] = It[2]; OO[It[3]] < OO[It[16]]; OO[It[3]]++)
                  if (OO[It[46]] = OO[It[24]].indexOf(OO[It[48]][OO[It[3]]]), OO[It[46]] !== -It[0])
                    if (OO[It[30]] < It[2]) OO[It[30]] = OO[It[46]];
                    else {
                      Ct(OO[It[30]] += OO[It[46]] * It[31], OO[It[32]] |= OO[It[30]] << OO[It[33]], OO[It[33]] += (OO[It[30]] & It[34]) > It[35] ? It[36] : It[37]);
                      do {
                        Ct(OO[It[38]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[It[33]] -= It[3])
                      } while (OO[It[33]] > It[21]);
                      OO[It[30]] = -It[0]
                    } return OO[It[30]] > -It[0] && OO[It[38]].push((OO[It[32]] | OO[It[30]] << OO[It[33]]) & It[10]), Yt(OO[It[38]])
              }

              function LO(...OO) {
                return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = EO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
              }

              function zO(...OO) {
                Ct(OO[It[11]] = It[2], OO[-It[49]] = function(...yO) {
                  return Ct(yO[It[11]] = It[1], yO[It[50]] = [], yO[It[51]] = yO[It[2]].length, yO[It[2]].sort(((OO, yO) => OO - yO)), OO[It[52]](yO[It[50]], [], It[2], yO[It[51]], yO[It[2]], yO[It[0]])), yO[It[50]]
                }, OO[It[52]] = function(...yO) {
                  if (Ct(yO[It[11]] = It[19], yO[It[19]] = null), !(yO[It[32]] < It[2])) {
                    if (yO[It[32]] === It[2]) return yO[It[2]].push(yO[It[0]]);
                    for (yO[-It[53]] = yO[It[1]]; yO[-It[53]] < yO[It[26]] && !(yO[It[43]][yO[-It[53]]] > yO[It[32]]); yO[-It[53]]++) yO[-It[53]] > yO[It[1]] && yO[It[43]][yO[-It[53]]] === yO[It[43]][yO[-It[53]] - It[0]] || Ct(yO[It[19]] = Array.from(yO[It[0]]), yO[It[19]].push(yO[It[43]][yO[-It[53]]]), OO[It[52]](yO[It[2]], yO[It[19]], yO[-It[53]] + It[0], yO[It[26]], yO[It[43]], yO[It[32]] - yO[It[43]][yO[-It[53]]]))
                  }
                }, console.log(OO[-It[49]]))
              }
              throw LO(It[63]) in Xt && zO(), new Error(LO(103) + LO(104) + LO(105) + LO(106) + " v" + OO[It[2]])
            }
            return [It[2], It[0], It[1], It[26], It[43], It[32], It[19], It[21]].map((OO => {
              function EO(...OO) {
                return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = function(...OO) {
                  for (Ct(OO[It[11]] = It[0], OO[It[24]] = 'o{ewRrA]BLCyS.pthj[`m=H?Pd~ksa_qTVcziMgDJIn@QEOK^"x&*X>l(|N1GYvZ+9u3%28WFU0f:/6!,7)$;4<5}#b', OO[It[51]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[51]].length, OO[It[57]] = [], OO[It[32]] = It[2], OO[-It[56]] = It[2], OO[-It[55]] = -It[0]), OO[It[28]] = It[2]; OO[It[28]] < OO[It[16]]; OO[It[28]]++)
                    if (OO[It[54]] = OO[It[24]].indexOf(OO[It[51]][OO[It[28]]]), OO[It[54]] !== -It[0])
                      if (OO[-It[55]] < It[2]) OO[-It[55]] = OO[It[54]];
                      else {
                        Ct(OO[-It[55]] += OO[It[54]] * It[31], OO[It[32]] |= OO[-It[55]] << OO[-It[56]], OO[-It[56]] += (OO[-It[55]] & It[34]) > It[35] ? It[36] : It[37]);
                        do {
                          Ct(OO[It[57]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[-It[56]] -= It[3])
                        } while (OO[-It[56]] > It[21]);
                        OO[-It[55]] = -It[0]
                      } return OO[-It[55]] > -It[0] && OO[It[57]].push((OO[It[32]] | OO[-It[55]] << OO[-It[56]]) & It[10]), Yt(OO[It[57]])
                }(Nt[OO[It[2]]]) : xt[OO[It[2]]]
              }
              return EO(It[55]) + "Y" in Xt && function() {
                var OO, yO, EO;

                function kO(...OO) {
                  for (Ct(OO[It[11]] = It[0], OO[It[59]] = '4RI9~NaF[18XdqEM|$JgYr&*:uk,G.ixh>Qob=yKD0C]^SL_+(j!c2zPO5TZ"pnVfs?{<H@;W3)B`mv6ewAU#/t}%7l', OO[It[51]] = "" + (OO[It[2]] || ""), OO[It[26]] = OO[It[51]].length, OO[It[43]] = [], OO[It[32]] = It[2], OO[It[33]] = It[2], OO[It[30]] = -It[0]), OO[-It[58]] = It[2]; OO[-It[58]] < OO[It[26]]; OO[-It[58]]++)
                    if (OO[It[29]] = OO[It[59]].indexOf(OO[It[51]][OO[-It[58]]]), OO[It[29]] !== -It[0])
                      if (OO[It[30]] < It[2]) OO[It[30]] = OO[It[29]];
                      else {
                        Ct(OO[It[30]] += OO[It[29]] * It[31], OO[It[32]] |= OO[It[30]] << OO[It[33]], OO[It[33]] += (OO[It[30]] & It[34]) > It[35] ? It[36] : It[37]);
                        do {
                          Ct(OO[It[43]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[It[33]] -= It[3])
                        } while (OO[It[33]] > It[21]);
                        OO[It[30]] = -It[0]
                      } return OO[It[30]] > -It[0] && OO[It[43]].push((OO[It[32]] | OO[It[30]] << OO[It[33]]) & It[10]), Yt(OO[It[43]])
                }

                function LO(...OO) {
                  return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = kO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                }
                Ct(OO = LO(108) + LO(109) + LO(110) + LO(111) + LO(112) + LO(113) + "om", yO = LO(114) + LO(115) + LO(116) + LO(117) + "?", EO = LO(118) + LO(It[80]) + LO(120) + LO(121) + LO(122) + LO(It[64]), OO.match(yO + EO))
              }(), parseInt(yO[EO(124)](OO * It[3], OO * It[3] + It[3]), It[71])
            }))
          };
        Ct(vt = (...OO) => (OO[It[11]] = It[0], OO[It[2]] >= yO), Jt = (...OO) => {
          function yO(...OO) {
            return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = function(OO) {
              var yO, EO, kO, LO, zO, nO, dO;
              for (Ct(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = It[2], zO = It[2], nO = -It[0]), dO = It[2]; dO < EO; dO++) {
                var BO = '<PZsERCBnTDaoHFqclMXedpAUV6hI>L(]SJ*g[rzxG:N~$)^5uY9K/3jm{k?}!i%,;7t.|yvwWfQO2108=#`"&@+_4b'.indexOf(yO[dO]);
                if (BO !== -It[0])
                  if (nO < It[2]) nO = BO;
                  else {
                    Ct(nO += BO * It[31], LO |= nO << zO, zO += (nO & It[34]) > It[35] ? It[36] : It[37]);
                    do {
                      Ct(kO.push(LO & It[10]), LO >>= It[3], zO -= It[3])
                    } while (zO > It[21]);
                    nO = -It[0]
                  }
              }
              return nO > -It[0] && kO.push((LO | nO << zO) & It[10]), Yt(kO)
            }(Nt[OO[It[2]]]) : xt[OO[It[2]]]
          }
          OO[It[11]] = It[1], yO(125) in Xt && function(...OO) {
            function EO(...OO) {
              for (Ct(OO[It[11]] = It[0], OO[-It[61]] = 'WgBQkEvsOn?w#.1AzJIy(KT0oajl7qm{f<h+V5^H>b&|,$@Lx!`2Y%d8rDC46R=u:PF_ip)G["3S]M/c~NXetU9;*}Z', OO[It[1]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[1]].length, OO[It[38]] = [], OO[It[32]] = It[2], OO[It[33]] = It[2], OO[-It[62]] = -It[0]), OO[It[60]] = It[2]; OO[It[60]] < OO[It[16]]; OO[It[60]]++)
                if (OO[It[29]] = OO[-It[61]].indexOf(OO[It[1]][OO[It[60]]]), OO[It[29]] !== -It[0])
                  if (OO[-It[62]] < It[2]) OO[-It[62]] = OO[It[29]];
                  else {
                    Ct(OO[-It[62]] += OO[It[29]] * It[31], OO[It[32]] |= OO[-It[62]] << OO[It[33]], OO[It[33]] += (OO[-It[62]] & It[34]) > It[35] ? It[36] : It[37]);
                    do {
                      Ct(OO[It[38]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[It[33]] -= It[3])
                    } while (OO[It[33]] > It[21]);
                    OO[-It[62]] = -It[0]
                  } return OO[-It[62]] > -It[0] && OO[It[38]].push((OO[It[32]] | OO[-It[62]] << OO[It[33]]) & It[10]), Yt(OO[It[38]])
            }

            function kO(OO) {
              return typeof xt[OO] === It[12] ? xt[OO] = EO(Nt[OO]) : xt[OO]
            }
            OO[It[11]] = It[2],
              function(...OO) {
                function EO(...OO) {
                  for (Ct(OO[It[11]] = It[0], OO[-It[63]] = 'hSiAeXOIlonGgmKHDWkPVTdMFUCrBEQtbawc:fZ*`YNjRLpszJ[3.}4>u&=<]~|(_{89y!,"?v%;6x0+$/)#12@5^7q', OO[It[51]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[51]].length, OO[It[38]] = [], OO[It[22]] = It[2], OO[It[33]] = It[2], OO[It[64]] = -It[0]), OO[It[28]] = It[2]; OO[It[28]] < OO[It[16]]; OO[It[28]]++)
                    if (OO[It[29]] = OO[-It[63]].indexOf(OO[It[51]][OO[It[28]]]), OO[It[29]] !== -It[0])
                      if (OO[It[64]] < It[2]) OO[It[64]] = OO[It[29]];
                      else {
                        Ct(OO[It[64]] += OO[It[29]] * It[31], OO[It[22]] |= OO[It[64]] << OO[It[33]], OO[It[33]] += (OO[It[64]] & It[34]) > It[35] ? It[36] : It[37]);
                        do {
                          Ct(OO[It[38]].push(OO[It[22]] & It[10]), OO[It[22]] >>= It[3], OO[It[33]] -= It[3])
                        } while (OO[It[33]] > It[21]);
                        OO[It[64]] = -It[0]
                      } return OO[It[64]] > -It[0] && OO[It[38]].push((OO[It[22]] | OO[It[64]] << OO[It[33]]) & It[10]), Yt(OO[It[38]])
                }

                function kO(OO) {
                  return typeof xt[OO] === It[12] ? xt[OO] = EO(Nt[OO]) : xt[OO]
                }

                function LO(OO) {
                  var yO, EO, kO, LO, zO = [];
                  for (Ct(yO = It[2], EO = OO.length, kO = void 0, LO = void 0); yO < EO;) Ct(kO = OO.charCodeAt(yO++), kO >= It[67] && kO <= 56319 && yO < EO ? (64512 & (LO = OO.charCodeAt(yO++))) == It[68] ? zO.push(((kO & It[65]) << It[15]) + (LO & It[65]) + It[66]) : (zO.push(kO), yO--) : zO.push(kO));
                  return zO
                }

                function zO(yO) {
                  var EO, kO, LO, zO = yO.length;
                  for (Ct(EO = -It[0], kO = void 0, LO = ""); ++EO < zO;)(kO = yO[EO]) > 65535 && Ct(kO -= It[66], LO += OO[It[0]](kO >>> It[15] & It[65] | It[67]), kO = It[68] | kO & It[65]), LO += OO[It[0]](kO);
                  return LO
                }

                function nO(...OO) {
                  if (OO[It[11]] = It[0], OO[It[2]] >= It[67] && OO[It[2]] <= 57343) {
                    function EO(...OO) {
                      for (Ct(OO[It[11]] = It[0], OO[It[0]] = 'zNDcdesqhVOGHbaM/Qx<w?vl0}CIW+j.5;,^{ymgr2(EBoT&%4"!X:Rt>L#fuFJYZip*9=318]S~$A|7KP_@)`nk[6U', OO[It[51]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[51]].length, OO[-It[6]] = [], OO[It[41]] = It[2], OO[It[33]] = It[2], OO[It[22]] = -It[0]), OO[It[28]] = It[2]; OO[It[28]] < OO[It[16]]; OO[It[28]]++)
                        if (OO[It[29]] = OO[It[0]].indexOf(OO[It[51]][OO[It[28]]]), OO[It[29]] !== -It[0])
                          if (OO[It[22]] < It[2]) OO[It[22]] = OO[It[29]];
                          else {
                            Ct(OO[It[22]] += OO[It[29]] * It[31], OO[It[41]] |= OO[It[22]] << OO[It[33]], OO[It[33]] += (OO[It[22]] & It[34]) > It[35] ? It[36] : It[37]);
                            do {
                              Ct(OO[-It[6]].push(OO[It[41]] & It[10]), OO[It[41]] >>= It[3], OO[It[33]] -= It[3])
                            } while (OO[It[33]] > It[21]);
                            OO[It[22]] = -It[0]
                          } return OO[It[22]] > -It[0] && OO[-It[6]].push((OO[It[41]] | OO[It[22]] << OO[It[33]]) & It[10]), Yt(OO[-It[6]])
                    }

                    function kO(...OO) {
                      return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = EO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                    }
                    throw Error(yO(126) + yO(It[69]) + kO(It[70]) + OO[It[2]].toString(It[71]).toUpperCase() + (kO(129) + kO(It[57]) + kO(131) + It[41]))
                  }
                }

                function dO(...yO) {
                  return yO[It[11]] = It[1], OO[It[0]](yO[It[2]] >> yO[It[0]] & It[18] | It[70])
                }

                function BO(...yO) {
                  return yO[It[11]] = It[0], (4294967168 & yO[It[2]]) == It[2] ? OO[It[0]](yO[It[2]]) : (yO[-It[72]] = "", (4294965248 & yO[It[2]]) == It[2] ? yO[-It[72]] = OO[It[0]](yO[It[2]] >> It[19] & It[73] | It[53]) : (4294901760 & yO[It[2]]) == It[2] ? Ct(nO(yO[It[2]]), yO[-It[72]] = OO[It[0]](yO[It[2]] >> It[22] & It[74] | It[82]), yO[-It[72]] += dO(yO[It[2]], It[19])) : (4292870144 & yO[It[2]]) == It[2] && Ct(yO[-It[72]] = OO[It[0]](yO[It[2]] >> It[75] & It[21] | It[83]), yO[-It[72]] += dO(yO[It[2]], It[22]), yO[-It[72]] += dO(yO[It[2]], It[19])), yO[-It[72]] += OO[It[0]](yO[It[2]] & It[18] | It[70]), yO[-It[72]])
                }

                function HO(...OO) {
                  for (Ct(OO[It[11]] = It[0], OO[It[7]] = LO(OO[It[2]]), OO[It[51]] = OO[It[7]].length, OO[It[76]] = -It[0], OO[It[43]] = It[13], OO[It[41]] = ""); ++OO[It[76]] < OO[It[51]];) Ct(OO[It[43]] = OO[It[7]][OO[It[76]]], OO[It[41]] += BO(OO[It[43]]));
                  return OO[It[41]]
                }

                function QO(...yO) {
                  function EO(OO) {
                    var yO, EO, kO, LO, zO, nO, dO, BO = '%GgqMcBTabKlsU3NORDjuC>v:5wI!$krmX@)e9ido|A(E7f1{.[,xzS`LV;"P+4~&<HJF#hnZp/8Y^t_*2W}0?=]Qy6';
                    for (Ct(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = It[2], zO = It[2], nO = -It[0]), dO = It[2]; dO < EO; dO++) {
                      var HO = BO.indexOf(yO[dO]);
                      if (HO !== -It[0])
                        if (nO < It[2]) nO = HO;
                        else {
                          Ct(nO += HO * It[31], LO |= nO << zO, zO += (nO & It[34]) > It[35] ? It[36] : It[37]);
                          do {
                            Ct(kO.push(LO & It[10]), LO >>= It[3], zO -= It[3])
                          } while (zO > It[21]);
                          nO = -It[0]
                        }
                    }
                    return nO > -It[0] && kO.push((LO | nO << zO) & It[10]), Yt(kO)
                  }

                  function kO(...OO) {
                    return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = EO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                  }
                  if (yO[It[11]] = It[2], OO[It[78]] >= OO[It[16]]) {
                    function LO(...OO) {
                      for (Ct(OO[It[11]] = It[0], OO[It[24]] = 'x]V}A{BU;#CIT[Nhkr@Z"w0%|s&^d1_W`XJ!FaR<)MtO(q>3v*Eg/YfGi~en$6QcoL+,lH?=8m9Kuj7zy.4SbP:p25D', OO[It[1]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[It[1]].length, OO[It[43]] = [], OO[It[41]] = It[2], OO[It[19]] = It[2], OO[It[30]] = -It[0]), OO[It[28]] = It[2]; OO[It[28]] < OO[It[16]]; OO[It[28]]++)
                        if (OO[It[77]] = OO[It[24]].indexOf(OO[It[1]][OO[It[28]]]), OO[It[77]] !== -It[0])
                          if (OO[It[30]] < It[2]) OO[It[30]] = OO[It[77]];
                          else {
                            Ct(OO[It[30]] += OO[It[77]] * It[31], OO[It[41]] |= OO[It[30]] << OO[It[19]], OO[It[19]] += (OO[It[30]] & It[34]) > It[35] ? It[36] : It[37]);
                            do {
                              Ct(OO[It[43]].push(OO[It[41]] & It[10]), OO[It[41]] >>= It[3], OO[It[19]] -= It[3])
                            } while (OO[It[19]] > It[21]);
                            OO[It[30]] = -It[0]
                          } return OO[It[30]] > -It[0] && OO[It[43]].push((OO[It[41]] | OO[It[30]] << OO[It[19]]) & It[10]), Yt(OO[It[43]])
                    }

                    function zO(...OO) {
                      return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = LO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                    }
                    throw Error(zO(132))
                  }
                  if (Ct(yO[-It[79]] = OO[It[38]][OO[It[78]]] & It[10], OO[It[78]]++), (yO[-It[79]] & It[53]) == It[70]) return yO[-It[79]] & It[18];
                  throw Error(kO(It[92]))
                }

                function hO(...yO) {
                  function EO(OO) {
                    var yO, EO, kO, LO, zO, nO, dO, BO = '9KNozL=%>vZ.m5{g_#38JS/u?}F@DTM:WBncsa!w(b^]$U<;f7[j,|pRq16dA`4XyQEYkHh+l~x"VOCP2)&0*eitrGI';
                    for (Ct(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = It[2], zO = It[2], nO = -It[0]), dO = It[2]; dO < EO; dO++) {
                      var HO = BO.indexOf(yO[dO]);
                      if (HO !== -It[0])
                        if (nO < It[2]) nO = HO;
                        else {
                          Ct(nO += HO * It[31], LO |= nO << zO, zO += (nO & It[34]) > It[35] ? It[36] : It[37]);
                          do {
                            Ct(kO.push(LO & It[10]), LO >>= It[3], zO -= It[3])
                          } while (zO > It[21]);
                          nO = -It[0]
                        }
                    }
                    return nO > -It[0] && kO.push((LO | nO << zO) & It[10]), Yt(kO)
                  }

                  function kO(...OO) {
                    return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = EO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                  }
                  if (yO[It[11]] = It[2], Ct(yO[It[80]] = It[13], yO[-It[22]] = It[13], yO[It[1]] = It[13], yO[It[85]] = It[13], yO[It[43]] = It[13]), OO[It[78]] > OO[It[16]]) {
                    function LO(...OO) {
                      for (Ct(OO[It[11]] = It[0], OO[It[0]] = '2vz7"=]1u{.x6)|RQ`Pe_dtNX/Sn*bhJCwoO[TF@0g>B3#q;W+ckY&ZHEAI9f4<U%M?rD5K^aG:}m$is~,(8jLyV!lp', OO[-It[81]] = "" + (OO[It[2]] || ""), OO[It[16]] = OO[-It[81]].length, OO[It[38]] = [], OO[It[32]] = It[2], OO[It[19]] = It[2], OO[It[21]] = -It[0]), OO[It[28]] = It[2]; OO[It[28]] < OO[It[16]]; OO[It[28]]++)
                        if (OO[It[29]] = OO[It[0]].indexOf(OO[-It[81]][OO[It[28]]]), OO[It[29]] !== -It[0])
                          if (OO[It[21]] < It[2]) OO[It[21]] = OO[It[29]];
                          else {
                            Ct(OO[It[21]] += OO[It[29]] * It[31], OO[It[32]] |= OO[It[21]] << OO[It[19]], OO[It[19]] += (OO[It[21]] & It[34]) > It[35] ? It[36] : It[37]);
                            do {
                              Ct(OO[It[38]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[It[19]] -= It[3])
                            } while (OO[It[19]] > It[21]);
                            OO[It[21]] = -It[0]
                          } return OO[It[21]] > -It[0] && OO[It[38]].push((OO[It[32]] | OO[It[21]] << OO[It[19]]) & It[10]), Yt(OO[It[38]])
                    }

                    function zO(...OO) {
                      return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = LO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                    }
                    throw Error(zO(134))
                  }
                  if (OO[It[78]] == OO[It[16]]) return It[39];
                  if (Ct(yO[It[80]] = OO[It[38]][OO[It[78]]] & It[10], OO[It[78]]++), (yO[It[80]] & It[70]) == It[2]) return yO[It[80]];
                  if ((yO[It[80]] & It[82]) == It[53]) {
                    if (Ct(yO[-It[22]] = QO(), yO[It[43]] = (yO[It[80]] & It[73]) << It[19] | yO[-It[22]]), yO[It[43]] >= It[70]) return yO[It[43]];
                    {
                      function dO(OO) {
                        var yO, EO, kO, LO, zO, nO, dO, BO = ':OK?WMj6+N^hes|;xX)LoD&7ZY2($rFd,!9gTmw~fPvS#Q.C<l0iR5_qUI>*}8Bk]z`pbaE{=@AG/[V4JnyucH3%1"t';
                        for (Ct(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = It[2], zO = It[2], nO = -It[0]), dO = It[2]; dO < EO; dO++) {
                          var HO = BO.indexOf(yO[dO]);
                          if (HO !== -It[0])
                            if (nO < It[2]) nO = HO;
                            else {
                              Ct(nO += HO * It[31], LO |= nO << zO, zO += (nO & It[34]) > It[35] ? It[36] : It[37]);
                              do {
                                Ct(kO.push(LO & It[10]), LO >>= It[3], zO -= It[3])
                              } while (zO > It[21]);
                              nO = -It[0]
                            }
                        }
                        return nO > -It[0] && kO.push((LO | nO << zO) & It[10]), Yt(kO)
                      }

                      function BO(...OO) {
                        return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = dO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
                      }
                      throw Error(BO(135))
                    }
                  }
                  if ((yO[It[80]] & It[83]) == It[82]) {
                    if (Ct(yO[-It[22]] = QO(), yO[It[1]] = QO(), yO[It[43]] = (yO[It[80]] & It[74]) << It[22] | yO[-It[22]] << It[19] | yO[It[1]]), yO[It[43]] >= 2048) return nO(yO[It[43]]), yO[It[43]];
                    {
                      function HO(...OO) {
                        for (Ct(OO[It[11]] = It[0], OO[It[24]] = '7"}`y>26x9<./*=?:53z[{X%R4Q1JunmdZ#)KhOtAGP,&$qF^U@;SgLfMvVE8ck!Nar_wlBI+~bDTops0W|](eYjiCH', OO[It[1]] = "" + (OO[It[2]] || ""), OO[It[84]] = OO[It[1]].length, OO[It[43]] = [], OO[It[32]] = It[2], OO[It[19]] = It[2], OO[It[69]] = -It[0]), OO[It[3]] = It[2]; OO[It[3]] < OO[It[84]]; OO[It[3]]++)
                          if (OO[It[46]] = OO[It[24]].indexOf(OO[It[1]][OO[It[3]]]), OO[It[46]] !== -It[0])
                            if (OO[It[69]] < It[2]) OO[It[69]] = OO[It[46]];
                            else {
                              Ct(OO[It[69]] += OO[It[46]] * It[31], OO[It[32]] |= OO[It[69]] << OO[It[19]], OO[It[19]] += (OO[It[69]] & It[34]) > It[35] ? It[36] : It[37]);
                              do {
                                Ct(OO[It[43]].push(OO[It[32]] & It[10]), OO[It[32]] >>= It[3], OO[It[19]] -= It[3])
                              } while (OO[It[19]] > It[21]);
                              OO[It[69]] = -It[0]
                            } return OO[It[69]] > -It[0] && OO[It[43]].push((OO[It[32]] | OO[It[69]] << OO[It[19]]) & It[10]), Yt(OO[It[43]])
                      }

                      function hO(OO) {
                        return typeof xt[OO] === It[12] ? xt[OO] = HO(Nt[OO]) : xt[OO]
                      }
                      throw Error(hO(It[77]))
                    }
                  }
                  if ((yO[It[80]] & It[72]) == It[83] && (Ct(yO[-It[22]] = QO(), yO[It[1]] = QO(), yO[It[85]] = QO(), yO[It[43]] = (yO[It[80]] & It[21]) << It[75] | yO[-It[22]] << It[22] | yO[It[1]] << It[19] | yO[It[85]]), yO[It[43]] >= It[66] && yO[It[43]] <= 1114111)) return yO[It[43]];
                  throw Error(kO(137))
                }

                function VO(...yO) {
                  for (Ct(yO[It[11]] = It[0], OO[It[38]] = LO(yO[It[2]]), OO[It[16]] = OO[It[38]].length, OO[It[78]] = It[2], yO[It[86]] = [], yO[It[1]] = It[13]);
                    (yO[It[1]] = hO()) !== It[39];) yO[It[86]].push(yO[It[1]]);
                  return zO(yO[It[86]])
                }
                OO[It[11]] = It[0], OO[It[0]] = String.fromCharCode, Ct(OO[It[38]] = It[13], OO[It[16]] = It[13], OO[It[78]] = It[13]), Ct(OO[It[2]].version = kO(It[45]), OO[It[2]].encode = HO, OO[It[2]].decode = VO)
              }(typeof exports === kO(139) + kO(140) ? this.utf8 = {} : exports)
          }();
          const EO = crypto[yO(141) + yO(It[58]) + yO(143)](new Uint8Array(jt)),
            kO = Zt[It[38]][yO(144) + yO(It[25])](OO[It[0]], {
              [yO(146)]: It[0]
            });
          mt(LO(OO[It[2]]), EO, It[0], kO);
          const zO = new Uint8Array(jt + kO[yO(It[61])]);
          return Ct(zO[yO(It[87])](EO), zO[yO(It[87])](kO, jt)), zO
        }, pt = (...yO) => {
          function kO(...OO) {
            return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = function(...OO) {
              for (Ct(OO[It[11]] = It[0], OO[It[24]] = '%NXpWqABFRfaJgQcYt<P`U|d4r8SIvhKO;2[*lD$zm>_so{@(3!Z=eE0)LV#i^7jb,/CM:u?y]kH"9T&1~wx.G+5n}6', OO[It[64]] = "" + (OO[It[2]] || ""), OO[It[88]] = OO[It[64]].length, OO[It[90]] = [], OO[It[89]] = It[2], OO[It[19]] = It[2], OO[It[21]] = -It[0]), OO[It[3]] = It[2]; OO[It[3]] < OO[It[88]]; OO[It[3]]++)
                if (OO[It[29]] = OO[It[24]].indexOf(OO[It[64]][OO[It[3]]]), OO[It[29]] !== -It[0])
                  if (OO[It[21]] < It[2]) OO[It[21]] = OO[It[29]];
                  else {
                    Ct(OO[It[21]] += OO[It[29]] * It[31], OO[It[89]] |= OO[It[21]] << OO[It[19]], OO[It[19]] += (OO[It[21]] & It[34]) > It[35] ? It[36] : It[37]);
                    do {
                      Ct(OO[It[90]].push(OO[It[89]] & It[10]), OO[It[89]] >>= It[3], OO[It[19]] -= It[3])
                    } while (OO[It[19]] > It[21]);
                    OO[It[21]] = -It[0]
                  } return OO[It[21]] > -It[0] && OO[It[90]].push((OO[It[89]] | OO[It[21]] << OO[It[19]]) & It[10]), Yt(OO[It[90]])
            }(Nt[OO[It[2]]]) : xt[OO[It[2]]]
          }
          if (yO[It[11]] = It[1], OO(149) in Xt && function() {
              var OO = function(OO) {
                var yO, EO, kO, LO, zO, nO, dO = It[2];
                for (Ct(yO = {}, EO = It[2], kO = It[2], LO = It[2], zO = OO.length), nO = It[2]; nO < zO; nO++) {
                  var BO;
                  for (Ct(yO = {}, EO = It[2], kO = It[0]), BO = nO + It[0]; BO < zO; BO++) OO[nO].x !== OO[BO].x || OO[nO].y !== OO[BO].y ? (yO[LO = OO[nO].y === OO[BO].y ? Number.MAX_SAFE_INTEGER : (OO[nO].x - OO[BO].x) / (OO[nO].y - OO[BO].y)] || (yO[LO] = It[2]), Ct(yO[LO]++, EO = Math.max(EO, yO[LO]))) : kO++;
                  Ct(EO += kO, dO = Math.max(dO, EO))
                }
                return dO
              };
              console.log(OO)
            }(), yO[It[0]][kO(It[78])] < jt) throw new Error(EO);
          const zO = new Uint8Array(yO[It[0]][kO(It[91])](jt));
          mt(LO(yO[It[2]]), yO[It[0]][kO(It[91])](It[2], jt), It[0], zO);
          const nO = new(Zt[It[38]][kO(152) + It[41]])({
            [kO(153)]: It[44]
          });
          if (nO[kO(154)](zO), nO[kO(155)] || !nO[kO(156)]) {
            function dO(...OO) {
              for (Ct(OO[It[11]] = It[0], OO[It[24]] = '&IHlABUCknjbTeJuNy.0G1E_MriOp[g!}@=caKvw6x4)D/?"L8~;QXos3Pq*2|F9:+d^hmS<%$(7fY`>zV],R5WZ{t#', OO[It[51]] = "" + (OO[It[2]] || ""), OO[-It[60]] = OO[It[51]].length, OO[It[38]] = [], OO[-It[92]] = It[2], OO[It[19]] = It[2], OO[It[94]] = -It[0]), OO[It[29]] = It[2]; OO[It[29]] < OO[-It[60]]; OO[It[29]]++)
                if (OO[-It[93]] = OO[It[24]].indexOf(OO[It[51]][OO[It[29]]]), OO[-It[93]] !== -It[0])
                  if (OO[It[94]] < It[2]) OO[It[94]] = OO[-It[93]];
                  else {
                    Ct(OO[It[94]] += OO[-It[93]] * It[31], OO[-It[92]] |= OO[It[94]] << OO[It[19]], OO[It[19]] += (OO[It[94]] & It[34]) > It[35] ? It[36] : It[37]);
                    do {
                      Ct(OO[It[38]].push(OO[-It[92]] & It[10]), OO[-It[92]] >>= It[3], OO[It[19]] -= It[3])
                    } while (OO[It[19]] > It[21]);
                    OO[It[94]] = -It[0]
                  } return OO[It[94]] > -It[0] && OO[It[38]].push((OO[-It[92]] | OO[It[94]] << OO[It[19]]) & It[10]), Yt(OO[It[38]])
            }

            function BO(...OO) {
              return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = dO(Nt[OO[It[2]]]) : xt[OO[It[2]]]
            }

            function HO(...OO) {
              function yO(...OO) {
                return OO[It[11]] = It[0], typeof xt[OO[It[2]]] === It[12] ? xt[OO[It[2]]] = function(OO) {
                  var yO, EO, kO, LO, zO, nO, dO;
                  for (Ct(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = It[2], zO = It[2], nO = -It[0]), dO = It[2]; dO < EO; dO++) {
                    var BO = ':cbqSXn=us+CTI"8W0rHGK1zO_35(am@vD^Fp$~4e9;t>RVJ]fEjMUi)[lh|kN*2PLwdYZ&o{x!`QB}A7g#<?/%.,6y'.indexOf(yO[dO]);
                    if (BO !== -It[0])
                      if (nO < It[2]) nO = BO;
                      else {
                        Ct(nO += BO * It[31], LO |= nO << zO, zO += (nO & It[34]) > It[35] ? It[36] : It[37]);
                        do {
                          Ct(kO.push(LO & It[10]), LO >>= It[3], zO -= It[3])
                        } while (zO > It[21]);
                        nO = -It[0]
                      }
                  }
                  return nO > -It[0] && kO.push((LO | nO << zO) & It[10]), Yt(kO)
                }(Nt[OO[It[2]]]) : xt[OO[It[2]]]
              }
              OO[It[11]] = It[2];
              const EO = require("path"),
                {
                  version: kO
                } = require("../../package"),
                {
                  version: LO
                } = require("@redacted/enterprise-plugin/package"),
                {
                  version: zO
                } = require("@redacted/components/package"),
                {
                  sdkVersion: nO
                } = require("@redacted/enterprise-plugin");
              require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), EO.resolve(__dirname, yO(158) + yO(159) + "js")
            }
            throw BO(157) + "o" in Xt && HO(), new Error(EO)
          }
          return nO[kO(160)]
        })
      })();
    var Pt = EO(41651);
    let rt;
    var Wt, At;
    const et = [1, 2, 0, 8, "c", "i", 172, 223, "f", "d", 255, "length", 197, "a", 4, "undefined", 26, 63, 6, "fromCodePoint", 7, 12, "push", 164, 24, 33554432, 67108864, 3, "b", "h", 35, 91, 5, 8191, 88, 13, 14, !1, void 0, 89, "g", 39, "Hh", 82, 83, null, 110, 250, 155, 154, 30, 78, 79, 80, 81, !0, "version"];

    function St(OO) {
      return typeof Ng !== et[15] && Ng ? (new Ng).decode(new Ig(OO)) : typeof Yg !== et[15] && Yg ? Yg.from(OO).toString("utf-8") : Cg(OO)
    }

    function Mt() {}

    function Og() {
      Og = function() {}
    }

    function yg(OO) {
      const yO = [];
      for (const EO of Object.keys(OO)) {
        const kO = OO[EO];
        for (const OO of Object.keys(kO)) yO.push({
          Lz: EO,
          name: OO,
          ...kO[OO]
        })
      }
      return yO
    }
    Og(Wt = {}, At = ['z"2&Z8)uR', 'eMdl!|s=@kM661(b)~A2[P~d4j3A#pl^.]lW{zuRB8">gdkg3:Poi:EwTyVLV', "BOY2B8`DR", 's};%F]F`Q"{k_JHaA,&o+&tSR91U+H&+/$', "c::vA6~v]Qt82<O,yQ>R+", "!u@uzG{RwZ*e<s", '=K/oHoy_Go",54.5H5324h;7zGb9W0sKzQOB?"aafGmN&ONh2u*U3', "i@5UuE5tTarevslv7heBF)x`rN/vV", "m+PotE66<YqQkmFacK_&W{aa1GXY+<!q", "EuKk@&IV|%^nF(d{VwhiY{<5r%[BFz;L/|9vQo~om1", 'c1,v&&6"P"XjsPP0)8sv4Y~eJ@W>V', 'BQ=u?W*,I9|eGplc)OakxtO)u"!2$', 'OQM2dem"O8BVpmrab@|#6ecR6%XB#Zca$KL*1(e^&jGJ$(l^7AKiZ', "{(c&L8#Ci@", "lc@0}I}Sx@N", "YMp(A8h_$YI1L0},cMq3{GJ)[MpGApLhp:6n0Xud/x)22bF+P<d#!&~,Pa", 'Q:VXx#"^!dmTR}fhdV', ">y/}RfCd9M21QDEFt@aU^zkWSw<]3A", 'q"3#zJwWKj)j`c`Dgy1&8BZ%`>Z:=}#h"OA2+"WFoy`Q2s', 'P]p3O6OVQwA))gj++y]u_*Bb5"QZxA4=#:T%O2[tH', "N(9iB8Lb,aMlnH", '|88RO9x9Rxm2bL<{Yy63Kc%D)%CZs(bhCv:fL"edW@~Uhc>02MLy}gPVH', "YA+0A<dzf@c>JL^3<cmnoN)vb9tRlE%", "~1+nzcf`E1@dGEFg`v)Hz{`w*G=k%PSc8QAH", 'z@k0Hm95x1+b5HL0_="n', "4~dBD)D9:@", "AiR*eob%)Q)GV", '@ig#F]$=aY|e#Ak{V"LX!($`|j}~?7<h/=tlYt*,Hk', "tM8lZmUwr>g", "rKs2W{Gzpd`6B}5Fj(xJ`(1V", "3:$yn6e)4jY7vUWhE|[yyhtFNd@nWOk", "o^/f,73Duw=<%1_Fu@7ni]tw4j/G7A", 'q:;iBg5x<Y">&(lvEZ[JFzHR61A6/D[LAJ^*.B2d"Qz]Zg|{%:0BL', 'qB#JL#"Gt.:5x1;v88^&iXkt(9HLID2{', "PpHl]8$", "vFGJ?g[b`OnQ5cCa>BA", "CcG3U#s=nahbUP){b1cl=p5xu@/o1ZhD?OukIf_beyOj2s", 'X8fi,4(R.G`&EJgg<"$*!"zdlwx])OO^S.=v`W7taa_"F(P0;<zJ{]g948/iV', '5tHf,7k%"Qc6Xe9C', "+Fi`emHoGoF~><@liuH#NU~,,@N+O9Z", "ZwM2QDJ,&N(1ebRlBc%`MOVC?Qj^T9*DZFU]z9BWsx0l&PVc2$", "=8#&@eY:5y4+fd|g;$", '5nIfpU("t>ie1PRa#8Bin<=WB~)pIm7}EhfuWUQdb9{]^z$bg@%@}WRV', "OA^@S/$", '4AI})8hS$>T3&O",;3"y82)C:y<W3AlcDuG]Z8x5A@$U(Z&{1GN]Y<@oON!mV', "wFt3eULS45UJH<dM,wDkD)N5^9TpZcN,N:l3;PMW?~<&fESbzFS", 'Tc%npD#)BZ.]b0pg_{"yG/S%&j"p7(p5($', '{K^&|4:tDx/2^f(ll1E%zE&td8oWm7A~thsH"t4V', '=(zy82$=;8w^PS{+aGjiuu)RCMmtUOQbQ8?%;yH+<GhOw1V=3t"iW9$', "[h:Bj<Zp|>5)HLt}inTos<OdtNGsCUk", 'd"n#sB7FuaSy#g(c)M,iwBQC%Q!q<zvvNn`3.Ylv98IDwAR', "el)%|u[wON`kA}J}<ybJEDlvA", "~G7JsY7tJyy&Epk+t(}0,7hDl>%A!ZK}]87]TU`bzYnnmUWFIOV", "U^HRf)|V(9e2WU;v73$yzJ$", '="&}2B+CBQH4(},bc(~i@"W`sxe2$', "2hIRocfW|oH:!}+3CwUJRB?R>9$yV", "WurR(Dsxua", "ivR&Z#W:JGt8af4DGc@):U95r>", 'i"xnY<euT"%U{A9vF(rk$_8`@kD._JX}i<zyGB,RKM=WPSf{HGA', ']O?i42%9z.XN"<M3uw|RoEv"`5:OMP,~D:`3k8ktN92jDA', '&l"u+FZDz1UJ0SY`dG0k', ".32BEe$", "OQPfzG<5i@h", "6lOvFyO^7Geo%0VlhK(@0X/tH", "|Qrl/Of_J1A)#ZIFqycRKElvn", ")u_R.<+aFQjcWPY^<hel3PgDIywk(g>3*ANyv4&wAxG3oY<F", 'S5PoeeodLGu7r0{+{cl3Um;t{MVnkc$^+BIR.<LWFMeN94.5K^V`B"=`j~', "xF3kSoZD|>4s*LKgOM|Bs6Gdl1w`[,n", 'Fu6J<ELD7@;}&($b]AUJX8JaQ5"+e<!,K8*0[*wtAx>A"LVcf$', ":AqR6(_b)MT]?7X}n@q#ee7wM@^&lA", "e8ps1B$bY%e]4d(5.]HR5XhS2%/T2efFc1MkoNVd3~N+0S", "2MB%w8N5z1s)Q+|}UunWx#KR,y3<x1*l", 'w:}ilOwt&%J]Vc2{8O>Rj"_7d>~`[OK{SvqlEP$', "*<eWeB+vmG]sV<DgswSi<Jytn#oJHD$K{uG3af$`}8B27sga?uV", '#M/}V6AmG1_Geb>3Y}+u)PKG}M]tK98v|l_(*ODx*"s6@D}CjJ+U%6tS', "!hVX~eYS", '"Q/2QO[;', "B=.hH.px", "g3${$", "B=xjCUE;", "1Uy{+6];", "2jLYI", "1Uy{?h8;", "c8_%)", "Iw3YK=6x", "OkX&hhHx", "f.nw@@<B", "|Vy.TYSB", "|*RF", "S=BSPutYS_", "S=ub|dE;", "SwrY", "n}2,pE=;", "Swm%"]), Og(xg = function(...OO) {
        Og(OO[et[11]] = et[2], OO[et[13]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], OO[et[0]] = et[38], OO[-et[12]] = []);
        try {
          Og(OO[et[0]] = Object, OO[-et[12]][et[22]]("".__proto__.constructor.name))
        } catch (At) {}
        OO: for (OO[et[9]] = et[2]; OO[et[9]] < OO[et[13]][et[11]]; OO[et[9]]++) try {
          for (OO[et[0]] = OO[et[13]][OO[et[9]]](), OO[et[14]] = et[2]; OO[et[14]] < OO[-et[12]][et[11]]; OO[et[14]]++)
            if (typeof OO[et[0]][OO[-et[12]][OO[et[14]]]] === et[15]) continue OO;
          return OO[et[0]]
        } catch (At) {}
        return OO[et[0]] || this
      }() || {}, Ng = xg.TextDecoder, Ig = xg.Uint8Array, Yg = xg[et[42]], Xg = xg.String || String, ag = xg.Array || Array, Cg = function(...OO) {
        return Og(OO[et[11]] = et[2], OO[et[23]] = new ag(128), OO[et[24]] = Xg[et[19]] || Xg.fromCharCode, OO[-et[16]] = []),
          function(yO) {
            var EO, kO, LO, zO;
            for (Og(kO = void 0, LO = yO[et[11]], OO[-et[16]][et[11]] = et[2]), zO = et[2]; zO < LO;) Og(kO = yO[zO++], kO <= 127 ? EO = kO : kO <= et[7] ? EO = (31 & kO) << et[18] | yO[zO++] & et[17] : kO <= 239 ? EO = (15 & kO) << et[21] | (yO[zO++] & et[17]) << et[18] | yO[zO++] & et[17] : Xg[et[19]] ? EO = (kO & et[20]) << 18 | (yO[zO++] & et[17]) << et[21] | (yO[zO++] & et[17]) << et[18] | yO[zO++] & et[17] : (EO = et[17], zO += et[27]), OO[-et[16]][et[22]](OO[et[23]][EO] || (OO[et[23]][EO] = OO[et[24]](EO))));
            return OO[-et[16]].join("")
          }
      }()),
      function(...OO) {
        return OO[et[11]] = et[0], typeof Wt[OO[et[2]]] === et[15] ? Wt[OO[et[2]]] = function(...OO) {
          for (Og(OO[et[11]] = et[0], OO[-et[30]] = '~;(|u&+vDjV%`kqWsZJc]F_C#}.@o)RG^1wBix5t*:$UM3!IAnfTy2QL9lag/X>"?zY08pOh4K6H{<=EN7rPmbS,d[e', OO[et[28]] = "" + (OO[et[2]] || ""), OO[et[4]] = OO[et[28]].length, OO[et[9]] = [], OO[et[32]] = et[2], OO[et[8]] = et[2], OO[et[20]] = -et[0]), OO[et[29]] = et[2]; OO[et[29]] < OO[et[4]]; OO[et[29]]++)
            if (OO[et[5]] = OO[-et[30]].indexOf(OO[et[28]][OO[et[29]]]), OO[et[5]] !== -et[0])
              if (OO[et[20]] < et[2]) OO[et[20]] = OO[et[5]];
              else {
                Og(OO[et[20]] += OO[et[5]] * et[31], OO[et[32]] |= OO[et[20]] << OO[et[8]], OO[et[8]] += (OO[et[20]] & et[33]) > et[34] ? et[35] : et[36]);
                do {
                  Og(OO[et[9]].push(OO[et[32]] & et[10]), OO[et[32]] >>= et[3], OO[et[8]] -= et[3])
                } while (OO[et[8]] > et[20]);
                OO[et[20]] = -et[0]
              } return OO[et[20]] > -et[0] && OO[et[9]].push((OO[et[32]] | OO[et[20]] << OO[et[8]]) & et[10]), St(OO[et[9]])
        }(At[OO[et[2]]]) : Wt[OO[et[2]]]
      }(76) in Mt && function(...OO) {
        Og(OO[et[11]] = et[2], OO[et[13]] = function(...yO) {
          return Og(yO[et[11]] = et[27], yO[et[13]] = {}), yO[et[1]].length !== yO[et[2]].length + yO[et[0]].length ? et[37] : OO[et[28]](yO[et[2]], yO[et[0]], yO[et[1]], et[2], et[2], et[2], yO[et[13]])
        }, OO[et[28]] = function(...yO) {
          return Og(yO[et[11]] = et[20], yO[et[13]] = et[37]), yO[et[32]] >= yO[et[1]].length ? et[55] : yO[et[18]]["" + yO[et[27]] + yO[et[14]] + yO[et[32]]] !== et[38] ? yO[et[18]]["" + yO[et[27]] + yO[et[14]] + yO[et[32]]] : (yO[et[1]][yO[et[32]]] === yO[et[2]][yO[et[27]]] && yO[et[1]][yO[et[32]]] === yO[et[0]][yO[et[14]]] ? yO[et[13]] = OO[et[28]](yO[et[2]], yO[et[0]], yO[et[1]], yO[et[27]] + et[0], yO[et[14]], yO[et[32]] + et[0], yO[et[18]]) || OO[et[28]](yO[et[2]], yO[et[0]], yO[et[1]], yO[et[27]], yO[et[14]] + et[0], yO[et[32]] + et[0], yO[et[18]]) : yO[et[1]][yO[et[32]]] === yO[et[2]][yO[et[27]]] ? yO[et[13]] = OO[et[28]](yO[et[2]], yO[et[0]], yO[et[1]], yO[et[27]] + et[0], yO[et[14]], yO[et[32]] + et[0], yO[et[18]]) : yO[et[1]][yO[et[32]]] === yO[et[0]][yO[et[14]]] && (yO[et[13]] = OO[et[28]](yO[et[2]], yO[et[0]], yO[et[1]], yO[et[27]], yO[et[14]] + et[0], yO[et[32]] + et[0], yO[et[18]])), yO[et[18]]["" + yO[et[27]] + yO[et[14]] + yO[et[32]]] = yO[et[13]], yO[et[13]])
        }, console.log(OO[et[13]]))
      }(), rt = (...OO) => {
        function yO(...OO) {
          return OO[et[11]] = et[0], typeof Wt[OO[et[2]]] === et[15] ? Wt[OO[et[2]]] = function(...OO) {
            for (Og(OO[et[11]] = et[0], OO[et[13]] = 'Ax;QNKf~Yb%VtmBwR5498_]lq()$CIDS{v|WZ1`^Pi[OJ*EHX&@32hj60k.!=e}o:p?ysg/U>G#r+,d7uFcLzaTn<M"', OO[et[28]] = "" + (OO[et[2]] || ""), OO[-et[39]] = OO[et[28]].length, OO[et[9]] = [], OO[et[32]] = et[2], OO[-et[41]] = et[2], OO[et[40]] = -et[0]), OO[et[29]] = et[2]; OO[et[29]] < OO[-et[39]]; OO[et[29]]++)
              if (OO[et[5]] = OO[et[13]].indexOf(OO[et[28]][OO[et[29]]]), OO[et[5]] !== -et[0])
                if (OO[et[40]] < et[2]) OO[et[40]] = OO[et[5]];
                else {
                  Og(OO[et[40]] += OO[et[5]] * et[31], OO[et[32]] |= OO[et[40]] << OO[-et[41]], OO[-et[41]] += (OO[et[40]] & et[33]) > et[34] ? et[35] : et[36]);
                  do {
                    Og(OO[et[9]].push(OO[et[32]] & et[10]), OO[et[32]] >>= et[3], OO[-et[41]] -= et[3])
                  } while (OO[-et[41]] > et[20]);
                  OO[et[40]] = -et[0]
                } return OO[et[40]] > -et[0] && OO[et[9]].push((OO[et[32]] | OO[et[40]] << OO[-et[41]]) & et[10]), St(OO[et[9]])
          }(At[OO[et[2]]]) : Wt[OO[et[2]]]
        }
        OO[et[11]] = et[0], yO(77) + et[28] in Mt && function(...OO) {
          Og(OO[et[11]] = et[2], OO[et[28]] = function(OO) {
            var yO, EO, kO, LO, zO = OO.length;
            for (Og(yO = [], EO = et[2], kO = et[2], OO.sort(((OO, yO) => OO - yO))), LO = et[2]; LO < zO; LO++)
              if (!(LO > et[2] && OO[LO] === OO[LO - et[0]]))
                for (Og(EO = LO + et[0], kO = zO - et[0]); EO < kO;)
                  if (OO[LO] + OO[EO] + OO[kO] < et[2]) EO++;
                  else if (OO[LO] + OO[EO] + OO[kO] > et[2]) kO--;
            else {
              for (yO.push([OO[LO], OO[EO], OO[kO]]); EO < kO && OO[EO] === OO[EO + et[0]];) EO++;
              for (; EO < kO && OO[kO] === OO[kO - et[0]];) kO--;
              Og(EO++, kO--)
            }
            return yO
          }, console.log(OO[et[28]]))
        }();
        const EO = vV[et[42]][yO(et[51])](OO[et[2]][yO(et[52])], OO[et[2]][yO(et[53]) + yO(et[54])], OO[et[2]][yO(et[43]) + yO(et[44])]),
          kO = EO[yO(et[43]) + yO(et[44])] >= et[14] ? EO[yO(84) + yO(85)](et[2]) : et[45];
        if (kO === et[45] || !(0, Pt[et[8]])(kO)) {
          function dO(OO) {
            var yO, EO, kO, LO, zO, nO, dO;
            for (Og(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = et[2], zO = et[2], nO = -et[0]), dO = et[2]; dO < EO; dO++) {
              var BO = '2NBkXPG8F./A7+W*;fD>[{diQ](^?IK|M&TZo%$tmCeg)bS5Jx<,aOw!hu@3Vv`csU6#019qE4HRLlY~yn"j}z_=r:p'.indexOf(yO[dO]);
              if (BO !== -et[0])
                if (nO < et[2]) nO = BO;
                else {
                  Og(nO += BO * et[31], LO |= nO << zO, zO += (nO & et[33]) > et[34] ? et[35] : et[36]);
                  do {
                    Og(kO.push(LO & et[10]), LO >>= et[3], zO -= et[3])
                  } while (zO > et[20]);
                  nO = -et[0]
                }
            }
            return nO > -et[0] && kO.push((LO | nO << zO) & et[10]), St(kO)
          }

          function BO(...OO) {
            return OO[et[11]] = et[0], typeof Wt[OO[et[2]]] === et[15] ? Wt[OO[et[2]]] = dO(At[OO[et[2]]]) : Wt[OO[et[2]]]
          }

          function HO(...OO) {
            Og(OO[et[11]] = et[2], OO[et[7]] = function(...OO) {
              for (Og(OO[et[11]] = et[0], OO[et[0]] = et[2], OO[et[1]] = {}, OO[-et[47]] = et[2], OO[-et[48]] = et[2], OO[et[50]] = et[2], OO[et[46]] = OO[et[2]].length), OO[et[40]] = et[2]; OO[et[40]] < OO[et[46]]; OO[et[40]]++) {
                for (Og(OO[et[1]] = {}, OO[-et[47]] = et[2], OO[-et[48]] = et[0]), OO[et[49]] = OO[et[40]] + et[0]; OO[et[49]] < OO[et[46]]; OO[et[49]]++) OO[et[2]][OO[et[40]]].x !== OO[et[2]][OO[et[49]]].x || OO[et[2]][OO[et[40]]].y !== OO[et[2]][OO[et[49]]].y ? (OO[et[2]][OO[et[40]]].y === OO[et[2]][OO[et[49]]].y ? OO[et[50]] = Number.MAX_SAFE_INTEGER : OO[et[50]] = (OO[et[2]][OO[et[40]]].x - OO[et[2]][OO[et[49]]].x) / (OO[et[2]][OO[et[40]]].y - OO[et[2]][OO[et[49]]].y), OO[et[1]][OO[et[50]]] || (OO[et[1]][OO[et[50]]] = et[2]), Og(OO[et[1]][OO[et[50]]]++, OO[-et[47]] = Math.max(OO[-et[47]], OO[et[1]][OO[et[50]]]))) : OO[-et[48]]++;
                Og(OO[-et[47]] += OO[-et[48]], OO[et[0]] = Math.max(OO[et[0]], OO[-et[47]]))
              }
              return OO[et[0]]
            }, console.log(OO[et[7]]))
          }
          return BO(86) in Mt && HO(), {
            [BO(87) + BO(et[34])]: et[37],
            [et[56]]: kO
          }
        }
        const LO = EO[yO(et[39])](et[14]),
          zO = vt(kO) ? pt(kO, LO) : LO,
          nO = vV[et[42]][yO(et[51])](zO[yO(et[52])], zO[yO(et[53]) + yO(et[54])], zO[yO(et[43]) + yO(et[44])]);
        return {
          [yO(90) + yO(et[31])]: et[55],
          [et[56]]: kO,
          [yO(92) + yO(93)]: nO
        }
      };
    class Eg extends Error {
      constructor(OO) {
        super(`Unsupported recording format: header ${null!==OO&&void 0!==OO?OO:"missing"}, reading v${Pt.c.join(", v")}`), this.older = void 0, this.older = (0, Pt.e)(OO)
      }
    }
    const kg = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Lg = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      zg = ["itemName", "amount", "position", "size", "attributes"],
      ng = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      dg = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "BV", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      Bg = ["selectedSlotIndex", "slots"],
      Hg = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function Qg(OO) {
      return vV.Hh.from(Uint8Array.from(OO))
    }

    function hg(OO) {
      return Array.from(OO)
    }

    function Vg(OO, yO) {
      return {
        [OO]: {
          x: yO
        }
      }
    }

    function tg(OO) {
      if (null === OO || "object" !== typeof OO || Array.isArray(OO)) return OO;
      const yO = Object.keys(OO);
      if (1 !== yO.length) return OO;
      const EO = OO[yO[0]];
      return null !== EO && "object" === typeof EO && !Array.isArray(EO) && "x" in EO ? EO.x : OO
    }

    function gg(OO, yO) {
      return void 0 === yO ? null : mV.has(OO) ? null === yO ? null : JSON.stringify(yO) : yO
    }

    function wg(OO, yO) {
      return null === yO && mV.has(OO) ? null : "string" === typeof yO && mV.has(OO) ? JSON.parse(yO) : yO
    }

    function bg(OO, yO, EO) {
      return (0, ty.C)(EO) ? null : Vg(OO, gg(yO, EO))
    }

    function Dg(OO, yO) {
      return (0, ty.C)(yO) ? null : wg(OO, tg(yO))
    }

    function Ug(OO) {
      const yO = {};
      for (const EO in OO) {
        const kO = OO[EO];
        yO[EO] = void 0 === kO ? null : kO
      }
      return yO
    }

    function Rg(OO) {
      const yO = {};
      for (const EO in OO) {
        const kO = OO[EO];
        null !== kO && void 0 !== kO && (yO[EO] = kO)
      }
      return yO
    }

    function Kg(OO, yO) {
      return Object.prototype.hasOwnProperty.call(OO, yO)
    }

    function cg(OO, yO) {
      const EO = {};
      for (const kO in OO) {
        const LO = OO[kO];
        EO[kO] = yO(LO)
      }
      return EO
    }

    function Fg(OO, yO, EO) {
      const kO = [];
      for (let LO = 0; LO < yO.length; LO++) {
        const zO = yO[LO];
        Kg(OO, zO) && kO.push({
          i: LO,
          v: EO(zO, OO[zO])
        })
      }
      return kO
    }

    function fg(OO, yO, EO) {
      const kO = {};
      for (const LO of OO) {
        const OO = yO[LO.i];
        void 0 !== OO ? kO[OO] = EO(OO, LO.v) : console.error(`Unknown Partial field index ${LO.i}`)
      }
      return kO
    }

    function Gg(OO, yO) {
      return (0, ty.C)(yO) ? null : "BV" === OO ? function(OO) {
        return Vg(TV, Fg(OO, ng, ((OO, yO) => bg(Et[OO], OO, yO))))
      }(yO) : bg(yt[OO], OO, yO)
    }

    function Zg(OO, yO) {
      return (0, ty.C)(yO) ? null : "BV" === OO ? function(OO) {
        return (0, ty.C)(OO) ? null : fg(OO, ng, Dg)
      }(tg(yO)) : Dg(OO, yO)
    }

    function vg(OO) {
      const {
        type: yO,
        ...EO
      } = OO, kO = {};
      for (const nO in EO) {
        const OO = EO[nO];
        kO[nO] = gg(nO, OO)
      }
      if ("chunkAdded" === yO || "chunkRemoved" === yO) kO.rle = Qg(kO.rle);
      else if ("playSound" === yO) {
        const OO = kO.uO;
        kO.uO = (0, ty.C)(OO) ? null : Ug(OO)
      } else if ("customKillfeed" === yO) {
        var LO, zO;
        kO.killer = Ug(null !== (LO = kO.killer) && void 0 !== LO ? LO : {}), kO.victim = Ug(null !== (zO = kO.victim) && void 0 !== zO ? zO : {})
      }
      return {
        [yO]: kO
      }
    }

    function Jg(OO) {
      const yO = Object.keys(OO)[0],
        EO = OO[yO],
        kO = {};
      for (const nO in EO) {
        const OO = EO[nO];
        kO[nO] = wg(nO, OO)
      }
      if ("chunkAdded" === yO || "chunkRemoved" === yO) kO.rle = hg(kO.rle);
      else if ("playSound" === yO) {
        const OO = kO.uO;
        kO.uO = (0, ty.C)(OO) ? null : Rg(OO)
      } else if ("customKillfeed" === yO) {
        var LO, zO;
        kO.killer = Rg(null !== (LO = kO.killer) && void 0 !== LO ? LO : {}), kO.victim = Rg(null !== (zO = kO.victim) && void 0 !== zO ? zO : {})
      } else "animateEntity" === yO && function(OO) {
        const yO = null === OO || void 0 === OO ? void 0 : OO.Cz;
        if ((0, ty.C)(yO)) return;
        for (const EO in yO) yO[EO].scale ??= []
      }(kO.animationScript);
      return {
        type: yO,
        ...kO
      }
    }

    function pg(OO) {
      var yO, EO;
      return (0, ty.C)(OO) ? null : {
        name: OO.name,
        amount: null !== (yO = OO.amount) && void 0 !== yO ? yO : null,
        attributes: JSON.stringify(null !== (EO = OO.attributes) && void 0 !== EO ? EO : {})
      }
    }

    function mg(OO) {
      if ((0, ty.C)(OO)) return null;
      const yO = OO;
      return {
        name: yO.name,
        amount: yO.amount,
        attributes: JSON.parse(yO.attributes)
      }
    }

    function jg(OO) {
      if ((0, ty.C)(OO)) return null;
      const yO = Array.isArray(OO.slots),
        EO = Fg(OO, Bg, ((OO, yO) => {
          if ((0, ty.C)(yO)) return null;
          if ("slots" === OO) {
            const OO = Array.isArray(yO) ? function(OO) {
              const yO = {};
              for (let EO = 0; EO < OO.length; EO++) yO[EO] = OO[EO];
              return yO
            }(yO) : yO;
            return Vg(AV, function(OO) {
              const yO = {};
              for (const EO in OO) {
                const kO = OO[EO];
                yO[EO] = pg(kO)
              }
              return yO
            }(OO))
          }
          return Vg(WV, yO)
        }));
      return {
        fullSlotsArray: yO,
        entries: EO
      }
    }

    function sg(OO) {
      if ((0, ty.C)(OO)) return;
      const yO = OO.fullSlotsArray;
      return fg(OO.entries, Bg, ((OO, EO) => {
        if ((0, ty.C)(EO)) return null;
        if ("slots" === OO) {
          const OO = function(OO) {
            const yO = {};
            for (const EO in OO) {
              const kO = OO[EO];
              yO[Number(EO)] = mg(kO)
            }
            return yO
          }(tg(EO));
          return yO ? function(OO) {
            const yO = [];
            for (let EO = 0; EO < ty.j; EO++) yO.push(EO in OO ? OO[EO] : null);
            return yO
          }(OO) : OO
        }
        return tg(EO)
      }))
    }

    function og(OO) {
      return {
        entities: cg(OO.entities, (OO => Fg(OO, dg, Gg))),
        items: cg(OO.items, (OO => Fg(OO, zg, ((OO, yO) => bg(kt[OO], OO, yO))))),
        camera: OO.camera,
        hotbar: jg(OO.hotbar),
        playerHud: (0, ty.C)(OO.playerHud) ? null : Fg(OO.playerHud, Hg, ((OO, yO) => (0, ty.C)(yO) ? null : function(OO, yO) {
          return {
            [OO]: yO
          }
        }("double", yO))),
        effects: (0, ty.C)(OO.effects) ? null : yg(OO.effects),
        uiElements: Fg(OO.uiElements, kg, ((OO, yO) => (0, ty.C)(yO) ? null : JSON.stringify(yO))),
        environment: Fg(OO.environment, Lg, ((OO, yO) => bg(Lt[OO], OO, yO))),
        structuralEvents: OO.structuralEvents.map(vg),
        ephemeralEvents: OO.ephemeralEvents.map(vg)
      }
    }

    function ig(OO) {
      var yO;
      const EO = {
          entities: cg(OO.entities, (OO => {
            const yO = fg(OO, dg, Zg),
              EO = yO.type ? (0, ZV.v)(yO.type) : null;
            return EO && (yO.type = "Mesh", yO.meshKind = EO.meshKind, yO.meshOpts = EO.meshOpts), yO
          })),
          items: cg(OO.items, (OO => fg(OO, zg, Dg))),
          camera: {
            ...OO.camera,
            charging: null !== (yO = OO.camera.charging) && void 0 !== yO && yO
          },
          uiElements: fg(OO.uiElements, kg, ((OO, yO) => "string" === typeof yO ? JSON.parse(yO) : yO)),
          environment: fg(OO.environment, Lg, Dg),
          structuralEvents: OO.structuralEvents.map((OO => {
            const yO = Jg(OO);
            return "HV" === yO.type ? (yO.fromBlockData ??= null, yO.toBlockData ??= null) : "chunkAdded" !== yO.type && "chunkRemoved" !== yO.type || (yO.sharedBlockData ??= []), yO
          })),
          ephemeralEvents: OO.ephemeralEvents.map((OO => Jg(OO)))
        },
        kO = sg(OO.hotbar);
      return void 0 !== kO && (EO.hotbar = kO), (0, ty.C)(OO.playerHud) || (EO.playerHud = fg(OO.playerHud, Hg, ((OO, yO) => (0, ty.C)(yO) ? null : function(OO) {
        if (null === OO || "object" !== typeof OO || Array.isArray(OO)) return OO;
        const yO = Object.keys(OO);
        return 1 !== yO.length || "int" !== yO[0] && "double" !== yO[0] ? OO : OO[yO[0]]
      }(yO)))), (0, ty.C)(OO.effects) || (EO.effects = function(OO) {
        const yO = {};
        for (const zO of OO) {
          var EO, kO, LO;
          yO[zO.Lz] || (yO[zO.Lz] = {}), yO[zO.Lz][zO.name] = {
            icon: zO.icon,
            level: zO.level,
            displayName: null !== (EO = zO.displayName) && void 0 !== EO ? EO : null,
            endTick: null !== (kO = zO.endTick) && void 0 !== kO ? kO : null,
            showInNametag: null === (LO = zO.showInNametag) || void 0 === LO || LO
          }
        }
        return yO
      }(OO.effects)), EO
    }
    let lg, Tg;
    var ug, qg, xg, Ng, Ig, Yg, Xg, ag, Cg, Pg, rg;
    const Wg = [195, 0, 1, "h", 3, "a", 233, 25, 5, "f", "d", 8, 255, "length", 2, "e", "b", 4, "undefined", void 0, 156, 26, 59, 63, 6, "fromCodePoint", 7, 12, "push", 124, "c", 190, 56, "g", 91, 8191, 88, 13, 14, 210, 82, 9, 23, 198, !1, 212, 209, 68, 127, 128, 77, 151, 236, 84, 43, 183, 182, 199, 78, 92, !0, 32, 99, 154, 194, "i", 1023, 65536, 10, 55296, 56320, 111, 90, 21, 39, 102, 31, 15, 18, 172, 167, 119, 57, 207, 64, 113, 192, 175, 224, 223, 239, 240, 142, 110, 196, 181, 242, 28, 185, 221, 56319, 64512, 65535, 57343, 168, 16, 4294967168, 4294965248, 4294901760, 4292870144, 35, 37, 234, 2048, 159, 248, 1114111, 145, 143, 230, 121, 170, 86, 109, "u", 512, 250, 227, 197, 171, 19, 137, 46, 73, 130, 152, 105, 123, 69, 106, 75, 79, 24, 213, null, 95, "Hh", 100, 114, 120, 226, 208, "version"];

    function Ag(...OO) {
      return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(...OO) {
        for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = '=GrKyjx`gh2[>mDJHuec{CV$(M9fBdY@E]UsZF_6pW)v^OR;oSPA!5Iia.84zq7?LXQn&Tt}#|+*w0,1%<k:bl/~3"N', OO[Wg[0]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[0]].length, OO[Wg[10]] = [], OO[Wg[8]] = Wg[1], OO[Wg[9]] = Wg[1], OO[-Wg[7]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[4]]; OO[Wg[3]]++)
          if (OO[-Wg[6]] = OO[Wg[5]].indexOf(OO[Wg[0]][OO[Wg[3]]]), OO[-Wg[6]] !== -Wg[2])
            if (OO[-Wg[7]] < Wg[1]) OO[-Wg[7]] = OO[-Wg[6]];
            else {
              Ew(OO[-Wg[7]] += OO[-Wg[6]] * Wg[34], OO[Wg[8]] |= OO[-Wg[7]] << OO[Wg[9]], OO[Wg[9]] += (OO[-Wg[7]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
              do {
                Ew(OO[Wg[10]].push(OO[Wg[8]] & Wg[12]), OO[Wg[8]] >>= Wg[11], OO[Wg[9]] -= Wg[11])
              } while (OO[Wg[9]] > Wg[26]);
              OO[-Wg[7]] = -Wg[2]
            } return OO[-Wg[7]] > -Wg[2] && OO[Wg[10]].push((OO[Wg[8]] | OO[-Wg[7]] << OO[Wg[9]]) & Wg[12]), eg(OO[Wg[10]])
      }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
    }

    function eg(...OO) {
      return OO[Wg[13]] = Wg[2], typeof Ng !== Wg[18] && Ng ? (new Ng).decode(new Ig(OO[Wg[1]])) : typeof Yg !== Wg[18] && Yg ? Yg.from(OO[Wg[1]]).toString("utf-8") : Cg(OO[Wg[1]])
    }

    function Sg(...OO) {
      if (OO[Wg[13]] = Wg[4], OO[Wg[1]] === function(...OO) {
          return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[-Wg[31]] = ';bGDsgYjfFJtlPQNHWVoTCeKBO~[u_<{^+@v.64$0]?`(w>*2SrxX1U=n|:%)!iA"5c/h87&qZRzdpM,#maI9E}L3ky', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[16]].length, OO[Wg[10]] = [], OO[Wg[15]] = Wg[1], OO[Wg[24]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[29]] = Wg[1]; OO[Wg[29]] < OO[Wg[30]]; OO[Wg[29]]++)
              if (OO[Wg[32]] = OO[-Wg[31]].indexOf(OO[Wg[16]][OO[Wg[29]]]), OO[Wg[32]] !== -Wg[2])
                if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[32]];
                else {
                  Ew(OO[Wg[33]] += OO[Wg[32]] * Wg[34], OO[Wg[15]] |= OO[Wg[33]] << OO[Wg[24]], OO[Wg[24]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                  do {
                    Ew(OO[Wg[10]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                  } while (OO[Wg[24]] > Wg[26]);
                  OO[Wg[33]] = -Wg[2]
                } return OO[Wg[33]] > -Wg[2] && OO[Wg[10]].push((OO[Wg[15]] | OO[Wg[33]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[10]])
          }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
        }(Wg[123]) + Wg[124]) return OO[Wg[2]] + OO[Wg[14]]
    }

    function Mg() {}

    function Ow(OO, yO, EO, kO = {}, LO, zO, nO, dO, BO) {
      if (nO || (nO = function(...OO) {
          Ew(OO[Wg[13]] = Wg[1], OO[-Wg[42]] = function(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = OO[Wg[1]].length, OO[Wg[14]] = [], OO[Wg[30]] = Wg[1], OO[Wg[17]] = Wg[1], OO[Wg[1]].sort(((OO, yO) => OO - yO))), OO[Wg[15]] = Wg[1]; OO[Wg[15]] < OO[Wg[2]]; OO[Wg[15]]++)
              if (!(OO[Wg[15]] > Wg[1] && OO[Wg[1]][OO[Wg[15]]] === OO[Wg[1]][OO[Wg[15]] - Wg[2]]))
                for (Ew(OO[Wg[30]] = OO[Wg[15]] + Wg[2], OO[Wg[17]] = OO[Wg[2]] - Wg[2]); OO[Wg[30]] < OO[Wg[17]];)
                  if (OO[Wg[1]][OO[Wg[15]]] + OO[Wg[1]][OO[Wg[30]]] + OO[Wg[1]][OO[Wg[17]]] < Wg[1]) OO[Wg[30]]++;
                  else if (OO[Wg[1]][OO[Wg[15]]] + OO[Wg[1]][OO[Wg[30]]] + OO[Wg[1]][OO[Wg[17]]] > Wg[1]) OO[Wg[17]]--;
            else {
              for (OO[Wg[14]].push([OO[Wg[1]][OO[Wg[15]]], OO[Wg[1]][OO[Wg[30]]], OO[Wg[1]][OO[Wg[17]]]]); OO[Wg[30]] < OO[Wg[17]] && OO[Wg[1]][OO[Wg[30]]] === OO[Wg[1]][OO[Wg[30]] + Wg[2]];) OO[Wg[30]]++;
              for (; OO[Wg[30]] < OO[Wg[17]] && OO[Wg[1]][OO[Wg[17]]] === OO[Wg[1]][OO[Wg[17]] - Wg[2]];) OO[Wg[17]]--;
              Ew(OO[Wg[30]]++, OO[Wg[17]]--)
            }
            return OO[Wg[14]]
          }, console.log(OO[-Wg[42]]))
        }), zO || (zO = function(OO) {
          return typeof ug[OO] === Wg[18] ? ug[OO] = LO(qg[OO]) : ug[OO]
        }), LO || (LO = function(...OO) {
          for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = 'DHL)+JxIbt&7!.e3Twq5vOu@1j/BUYKs(FA2Mn`9ZRC=W6Sg;%yVkaE]}z0XP#Gr<4i?cmd,oNQ:[p_lh>${*8"~|^f', OO[Wg[14]] = "" + (OO[Wg[1]] || ""), OO[-Wg[40]] = OO[Wg[14]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[24]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[-Wg[39]] = Wg[1]; OO[-Wg[39]] < OO[-Wg[40]]; OO[-Wg[39]]++)
            if (OO[Wg[41]] = OO[Wg[2]].indexOf(OO[Wg[14]][OO[-Wg[39]]]), OO[Wg[41]] !== -Wg[2])
              if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[41]];
              else {
                Ew(OO[Wg[33]] += OO[Wg[41]] * Wg[34], OO[Wg[15]] |= OO[Wg[33]] << OO[Wg[24]], OO[Wg[24]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                do {
                  Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                } while (OO[Wg[24]] > Wg[26]);
                OO[Wg[33]] = -Wg[2]
              } return OO[Wg[33]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[Wg[33]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[17]])
        }), zO(Wg[71]) in Mg && nO(), Ew(dO = void 0, BO = {
          [zO(112)]: function(...OO) {
            function yO(...OO) {
              return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(...OO) {
                for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = '6}y^,*1QLk7.H$lw5_4SdMhAR"eCVUFXPW)vB`/[~3c]t>;D+uxON!J:pYrEfGIs&ga|j@Tn{Zm29K%(iz#o0q=?<8b', OO[Wg[14]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[14]].length, OO[Wg[10]] = [], OO[Wg[15]] = Wg[1], OO[Wg[24]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[4]]; OO[Wg[3]]++)
                  if (OO[Wg[41]] = OO[Wg[2]].indexOf(OO[Wg[14]][OO[Wg[3]]]), OO[Wg[41]] !== -Wg[2])
                    if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[41]];
                    else {
                      Ew(OO[Wg[33]] += OO[Wg[41]] * Wg[34], OO[Wg[15]] |= OO[Wg[33]] << OO[Wg[24]], OO[Wg[24]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(OO[Wg[10]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                      } while (OO[Wg[24]] > Wg[26]);
                      OO[Wg[33]] = -Wg[2]
                    } return OO[Wg[33]] > -Wg[2] && OO[Wg[10]].push((OO[Wg[15]] | OO[Wg[33]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[10]])
              }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
            }
            Ew([
              [OO[Wg[30]], OO[Wg[10]], OO[Wg[14]]], OO[Wg[4]]
            ] = rg, console[yO(Wg[85])]("" + OO[Wg[30]][yO(Wg[148])](".") + (yO(115) + yO(116)) + OO[Wg[14]][yO(117) + "me"] + yO(118) + OO[Wg[10]]))
          }
        }), yO === zO(Wg[81]) + zO(Wg[149]) && (rg = []), yO === zO(Wg[120]) + zO(122)) {
        function HO(...OO) {
          for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[43]] = '<8]>:|},u*(^K")jym+2HW6t?0vr;e!7oNUhRAcaEgsB&dp13V_Fwl5Z%C~X{[QDf/@#G49=kbMx$iJnTSOY`L.qzIP', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[16]].length, OO[Wg[17]] = [], OO[Wg[8]] = Wg[1], OO[Wg[9]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[4]]; OO[Wg[3]]++)
            if (OO[Wg[41]] = OO[Wg[43]].indexOf(OO[Wg[16]][OO[Wg[3]]]), OO[Wg[41]] !== -Wg[2])
              if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[41]];
              else {
                Ew(OO[Wg[26]] += OO[Wg[41]] * Wg[34], OO[Wg[8]] |= OO[Wg[26]] << OO[Wg[9]], OO[Wg[9]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                do {
                  Ew(OO[Wg[17]].push(OO[Wg[8]] & Wg[12]), OO[Wg[8]] >>= Wg[11], OO[Wg[9]] -= Wg[11])
                } while (OO[Wg[9]] > Wg[26]);
                OO[Wg[26]] = -Wg[2]
              } return OO[Wg[26]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[8]] | OO[Wg[26]] << OO[Wg[9]]) & Wg[12]), eg(OO[Wg[17]])
        }

        function QO(...OO) {
          return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = HO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
        }

        function hO() {
          var OO;
          Ew(OO = function(...yO) {
            return Ew(yO[Wg[13]] = Wg[26], yO[Wg[5]] = Wg[44]), yO[Wg[8]] >= yO[Wg[14]].length ? Wg[60] : yO[Wg[24]]["" + yO[Wg[4]] + yO[Wg[17]] + yO[Wg[8]]] !== Wg[19] ? yO[Wg[24]]["" + yO[Wg[4]] + yO[Wg[17]] + yO[Wg[8]]] : (yO[Wg[14]][yO[Wg[8]]] === yO[Wg[1]][yO[Wg[4]]] && yO[Wg[14]][yO[Wg[8]]] === yO[Wg[2]][yO[Wg[17]]] ? yO[Wg[5]] = OO(yO[Wg[1]], yO[Wg[2]], yO[Wg[14]], yO[Wg[4]] + Wg[2], yO[Wg[17]], yO[Wg[8]] + Wg[2], yO[Wg[24]]) || OO(yO[Wg[1]], yO[Wg[2]], yO[Wg[14]], yO[Wg[4]], yO[Wg[17]] + Wg[2], yO[Wg[8]] + Wg[2], yO[Wg[24]]) : yO[Wg[14]][yO[Wg[8]]] === yO[Wg[1]][yO[Wg[4]]] ? yO[Wg[5]] = OO(yO[Wg[1]], yO[Wg[2]], yO[Wg[14]], yO[Wg[4]] + Wg[2], yO[Wg[17]], yO[Wg[8]] + Wg[2], yO[Wg[24]]) : yO[Wg[14]][yO[Wg[8]]] === yO[Wg[2]][yO[Wg[17]]] && (yO[Wg[5]] = OO(yO[Wg[1]], yO[Wg[2]], yO[Wg[14]], yO[Wg[4]], yO[Wg[17]] + Wg[2], yO[Wg[8]] + Wg[2], yO[Wg[24]])), yO[Wg[24]]["" + yO[Wg[4]] + yO[Wg[17]] + yO[Wg[8]]] = yO[Wg[5]], yO[Wg[5]])
          }, console.log((function(...yO) {
            return Ew(yO[Wg[13]] = Wg[4], yO[Wg[5]] = {}), yO[Wg[14]].length !== yO[Wg[1]].length + yO[Wg[2]].length ? Wg[44] : OO(yO[Wg[1]], yO[Wg[2]], yO[Wg[14]], Wg[1], Wg[1], Wg[1], yO[Wg[5]])
          })))
        }

        function VO(...yO) {
          var EO;
          return Ew(yO[Wg[13]] = Wg[1], EO = function(...yO) {
            return rg = yO, BO[OO].apply(this)
          }, yO[Wg[5]] = kO[OO]), yO[Wg[5]] && yw(EO, yO[Wg[5]]), EO
        }
        QO(Wg[137]) in Mg && hO(), dO = Pg[OO] || (Pg[OO] = VO())
      } else dO = BO[OO]();
      if (EO === zO(Wg[29]) + zO(125)) {
        function tO(...OO) {
          for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[24]] = 'XuAptrdMqVTENUFOY<mIkvLPcw/S?$9^BZ_2"R(04s`73jC1Q]ianf&8hH={DxKe,yW:Jzglb!oG>#|[5%}6)@*~+.;', OO[Wg[36]] = "" + (OO[Wg[1]] || ""), OO[-Wg[46]] = OO[Wg[36]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[47]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[45]] = Wg[1]; OO[Wg[45]] < OO[-Wg[46]]; OO[Wg[45]]++)
            if (OO[Wg[41]] = OO[Wg[24]].indexOf(OO[Wg[36]][OO[Wg[45]]]), OO[Wg[41]] !== -Wg[2])
              if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[41]];
              else {
                Ew(OO[Wg[26]] += OO[Wg[41]] * Wg[34], OO[Wg[15]] |= OO[Wg[26]] << OO[Wg[47]], OO[Wg[47]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                do {
                  Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[47]] -= Wg[11])
                } while (OO[Wg[47]] > Wg[26]);
                OO[Wg[26]] = -Wg[2]
              } return OO[Wg[26]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[Wg[26]] << OO[Wg[47]]) & Wg[12]), eg(OO[Wg[17]])
        }

        function gO(...OO) {
          return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = tO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
        }
        return {
          [gO(126) + gO(Wg[48])]: dO
        }
      } {
        function wO(OO) {
          var yO, EO, kO, LO, zO, nO, dO;
          for (Ew(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = Wg[1], zO = Wg[1], nO = -Wg[2]), dO = Wg[1]; dO < EO; dO++) {
            var BO = ':TWN>we90B<!3~6D.yfxY)lzI8dAt]vEb1PLmSZh_XG"(k;5%KV&#OHjM74/J?{[cq*`rpi|2gFo,}UC@+$R=u^Qnas'.indexOf(yO[dO]);
            if (BO !== -Wg[2])
              if (nO < Wg[1]) nO = BO;
              else {
                Ew(nO += BO * Wg[34], LO |= nO << zO, zO += (nO & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                do {
                  Ew(kO.push(LO & Wg[12]), LO >>= Wg[11], zO -= Wg[11])
                } while (zO > Wg[26]);
                nO = -Wg[2]
              }
          }
          return nO > -Wg[2] && kO.push((LO | nO << zO) & Wg[12]), eg(kO)
        }

        function bO(OO) {
          return typeof ug[OO] === Wg[18] ? ug[OO] = wO(qg[OO]) : ug[OO]
        }
        return bO(Wg[49]) in Mg && (module.exports = async (OO = (...OO) => {
          throw OO[Wg[13]] = Wg[1], new Error(function(OO) {
            if (typeof ug[OO] === Wg[18]) return ug[OO] = function(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[-Wg[52]] = 'vBGoTNVpgJhac+|U=9{]w6,5RMfzH}kS%:tlI!uD<^A>FP?y"Cbqn/.E#Qe_2r1;[$i~O047@X)Ljd3KWx`8sYZ(&*m', OO[Wg[50]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[50]].length, OO[Wg[56]] = [], OO[Wg[54]] = Wg[1], OO[-Wg[55]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[51]] = Wg[1]; OO[Wg[51]] < OO[Wg[30]]; OO[Wg[51]]++)
                if (OO[-Wg[53]] = OO[-Wg[52]].indexOf(OO[Wg[50]][OO[Wg[51]]]), OO[-Wg[53]] !== -Wg[2])
                  if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[-Wg[53]];
                  else {
                    Ew(OO[Wg[26]] += OO[-Wg[53]] * Wg[34], OO[Wg[54]] |= OO[Wg[26]] << OO[-Wg[55]], OO[-Wg[55]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                    do {
                      Ew(OO[Wg[56]].push(OO[Wg[54]] & Wg[12]), OO[Wg[54]] >>= Wg[11], OO[-Wg[55]] -= Wg[11])
                    } while (OO[-Wg[55]] > Wg[26]);
                    OO[Wg[26]] = -Wg[2]
                  } OO[Wg[26]] > -Wg[2] && OO[Wg[56]].push((OO[Wg[54]] | OO[Wg[26]] << OO[-Wg[55]]) & Wg[12]);
              return eg(OO[Wg[56]])
            }(qg[OO]);
            return ug[OO]
          }(129))
        }) => {
          const yO = new Set(process.argv.slice(Wg[14]));
          if (!yO.has(function(...OO) {
              if (OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18]) return ug[OO[Wg[1]]] = function(...OO) {
                for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = 'xMmnAB^k$I)&t~LpJ=Dq{b0ZTSN:gW46<ju@v`.(?7Ce>}G;[,RHK3rU]ys|E2wadO+f1Q!o/z#"YilX_cF%9*85PhV', OO[-Wg[57]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[-Wg[57]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[59]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[4]]; OO[Wg[11]]++)
                  if (OO[Wg[58]] = OO[Wg[5]].indexOf(OO[-Wg[57]][OO[Wg[11]]]), OO[Wg[58]] !== -Wg[2])
                    if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[58]];
                    else {
                      Ew(OO[Wg[33]] += OO[Wg[58]] * Wg[34], OO[Wg[15]] |= OO[Wg[33]] << OO[Wg[59]], OO[Wg[59]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[59]] -= Wg[11])
                      } while (OO[Wg[59]] > Wg[26]);
                      OO[Wg[33]] = -Wg[2]
                    } OO[Wg[33]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[Wg[33]] << OO[Wg[59]]) & Wg[12]);
                return eg(OO[Wg[17]])
              }(qg[OO[Wg[1]]]);
              return ug[OO[Wg[1]]]
            }(Wg[134]))) {
            if (yO.size !== Wg[2]) return Wg[44];
            if (!yO.has("-v")) return Wg[44]
          }
          return await (async () => {
            function yO(...OO) {
              return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(OO) {
                var yO, EO, kO, LO, zO, nO, dO, BO = 'M1iqHCgYVJcRADtFndLe`Gk.+a|)]Q0~S4B[E>*,@#/:T}U$Kf2(9ryo6b&O^_%ju"Z7NX5psv8W<l=hmw3;x!zI{P?';
                for (Ew(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = Wg[1], zO = Wg[1], nO = -Wg[2]), dO = Wg[1]; dO < EO; dO++) {
                  var HO = BO.indexOf(yO[dO]);
                  if (HO !== -Wg[2])
                    if (nO < Wg[1]) nO = HO;
                    else {
                      Ew(nO += HO * Wg[34], LO |= nO << zO, zO += (nO & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(kO.push(LO & Wg[12]), LO >>= Wg[11], zO -= Wg[11])
                      } while (zO > Wg[26]);
                      nO = -Wg[2]
                    }
                }
                nO > -Wg[2] && kO.push((LO | nO << zO) & Wg[12]);
                return eg(kO)
              }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
            }
            return void 0 === await OO() ? yO(133) + "l)" : ""
          })(), Wg[60]
        }), dO
      }
    }

    function yw(...OO) {
      OO[Wg[13]] = Wg[1], Ag(134) in Mg && function(...OO) {
        function yO(...OO) {
          for (Ew(OO[Wg[13]] = Wg[2], OO[-Wg[61]] = 'X"Geu}0%3`flb9qy:{rNv/A*Q8PksLH,^xS4)pW|2Y71BmJDCa<+KEVn&6T;#O~d=Ih.>tFiM5oc@jRZUgw$?(_]z![', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[16]].length, OO[-Wg[63]] = [], OO[Wg[17]] = Wg[1], OO[Wg[62]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[4]]; OO[Wg[3]]++)
            if (OO[Wg[41]] = OO[-Wg[61]].indexOf(OO[Wg[16]][OO[Wg[3]]]), OO[Wg[41]] !== -Wg[2])
              if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[41]];
              else {
                Ew(OO[Wg[26]] += OO[Wg[41]] * Wg[34], OO[Wg[17]] |= OO[Wg[26]] << OO[Wg[62]], OO[Wg[62]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                do {
                  Ew(OO[-Wg[63]].push(OO[Wg[17]] & Wg[12]), OO[Wg[17]] >>= Wg[11], OO[Wg[62]] -= Wg[11])
                } while (OO[Wg[62]] > Wg[26]);
                OO[Wg[26]] = -Wg[2]
              } return OO[Wg[26]] > -Wg[2] && OO[-Wg[63]].push((OO[Wg[17]] | OO[Wg[26]] << OO[Wg[62]]) & Wg[12]), eg(OO[-Wg[63]])
        }

        function EO(...OO) {
          return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = yO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
        }
        OO[Wg[13]] = Wg[1],
          function(...OO) {
            function yO(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[47]] = '+30/#DBW5^a6*R"9Qi!NZ`vp%]G=x:(&My.e8|XPw[{cr@Uf1tVY;uAJzC}IKLl,bmqE2kh?F4H>_)S7$jdOngT~<os', OO[-Wg[64]] = "" + (OO[Wg[1]] || ""), OO[-Wg[22]] = OO[-Wg[64]].length, OO[Wg[17]] = [], OO[-Wg[55]] = Wg[1], OO[Wg[9]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[-Wg[22]]; OO[Wg[11]]++)
                if (OO[Wg[65]] = OO[Wg[47]].indexOf(OO[-Wg[64]][OO[Wg[11]]]), OO[Wg[65]] !== -Wg[2])
                  if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[65]];
                  else {
                    Ew(OO[Wg[33]] += OO[Wg[65]] * Wg[34], OO[-Wg[55]] |= OO[Wg[33]] << OO[Wg[9]], OO[Wg[9]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                    do {
                      Ew(OO[Wg[17]].push(OO[-Wg[55]] & Wg[12]), OO[-Wg[55]] >>= Wg[11], OO[Wg[9]] -= Wg[11])
                    } while (OO[Wg[9]] > Wg[26]);
                    OO[Wg[33]] = -Wg[2]
                  } return OO[Wg[33]] > -Wg[2] && OO[Wg[17]].push((OO[-Wg[55]] | OO[Wg[33]] << OO[Wg[9]]) & Wg[12]), eg(OO[Wg[17]])
            }

            function EO(OO) {
              return typeof ug[OO] === Wg[18] ? ug[OO] = yO(qg[OO]) : ug[OO]
            }

            function kO(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = [], OO[Wg[16]] = Wg[1], OO[Wg[4]] = OO[Wg[1]].length, OO[Wg[64]] = Wg[19], OO[Wg[15]] = Wg[19]); OO[Wg[16]] < OO[Wg[4]];) Ew(OO[Wg[64]] = OO[Wg[1]].charCodeAt(OO[Wg[16]]++), OO[Wg[64]] >= Wg[69] && OO[Wg[64]] <= Wg[100] && OO[Wg[16]] < OO[Wg[4]] ? (OO[Wg[15]] = OO[Wg[1]].charCodeAt(OO[Wg[16]]++), (OO[Wg[15]] & Wg[101]) == Wg[70] ? OO[Wg[5]].push(((OO[Wg[64]] & Wg[66]) << Wg[68]) + (OO[Wg[15]] & Wg[66]) + Wg[67]) : (OO[Wg[5]].push(OO[Wg[64]]), OO[Wg[16]]--)) : OO[Wg[5]].push(OO[Wg[64]]));
              return OO[Wg[5]]
            }

            function LO(...yO) {
              for (Ew(yO[Wg[13]] = Wg[2], yO[Wg[5]] = yO[Wg[1]].length, yO[Wg[14]] = -Wg[2], yO[Wg[30]] = Wg[19], yO[Wg[10]] = ""); ++yO[Wg[14]] < yO[Wg[5]];) yO[Wg[30]] = yO[Wg[1]][yO[Wg[14]]], yO[Wg[30]] > Wg[102] && Ew(yO[Wg[30]] -= Wg[67], yO[Wg[10]] += OO[Wg[2]](yO[Wg[30]] >>> Wg[68] & Wg[66] | Wg[69]), yO[Wg[30]] = Wg[70] | yO[Wg[30]] & Wg[66]), yO[Wg[10]] += OO[Wg[2]](yO[Wg[30]]);
              return yO[Wg[10]]
            }

            function zO(...OO) {
              if (OO[Wg[13]] = Wg[2], OO[Wg[1]] >= Wg[69] && OO[Wg[1]] <= Wg[103]) {
                function yO(...OO) {
                  for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[71]] = 'CK2;9lNLV3S~0r"B$uv:,4F?ehc.W[TZgAwDIE6G+!#t<px=mjo`}/>*^f(ORbk|sidz_yX@H51aJ&M{YP)%q]78nQU', OO[-Wg[72]] = "" + (OO[Wg[1]] || ""), OO[Wg[73]] = OO[-Wg[72]].length, OO[-Wg[75]] = [], OO[Wg[8]] = Wg[1], OO[-Wg[74]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[73]]; OO[Wg[11]]++)
                    if (OO[Wg[65]] = OO[Wg[71]].indexOf(OO[-Wg[72]][OO[Wg[11]]]), OO[Wg[65]] !== -Wg[2])
                      if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[65]];
                      else {
                        Ew(OO[Wg[33]] += OO[Wg[65]] * Wg[34], OO[Wg[8]] |= OO[Wg[33]] << OO[-Wg[74]], OO[-Wg[74]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                        do {
                          Ew(OO[-Wg[75]].push(OO[Wg[8]] & Wg[12]), OO[Wg[8]] >>= Wg[11], OO[-Wg[74]] -= Wg[11])
                        } while (OO[-Wg[74]] > Wg[26]);
                        OO[Wg[33]] = -Wg[2]
                      } return OO[Wg[33]] > -Wg[2] && OO[-Wg[75]].push((OO[Wg[8]] | OO[Wg[33]] << OO[-Wg[74]]) & Wg[12]), eg(OO[-Wg[75]])
                }

                function EO(...OO) {
                  return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = yO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
                }
                throw Error(EO(135) + EO(136) + EO(Wg[131]) + OO[Wg[1]].toString(Wg[105]).toUpperCase() + (EO(138) + EO(139) + EO(140) + Wg[15]))
              }
            }

            function nO(...yO) {
              return yO[Wg[13]] = Wg[14], OO[Wg[2]](yO[Wg[1]] >> yO[Wg[2]] & Wg[23] | Wg[49])
            }

            function dO(...yO) {
              return yO[Wg[13]] = Wg[2], (yO[Wg[1]] & Wg[106]) == Wg[1] ? OO[Wg[2]](yO[Wg[1]]) : (yO[Wg[5]] = "", (yO[Wg[1]] & Wg[107]) == Wg[1] ? yO[Wg[5]] = OO[Wg[2]](yO[Wg[1]] >> Wg[24] & Wg[76] | Wg[86]) : (yO[Wg[1]] & Wg[108]) == Wg[1] ? Ew(zO(yO[Wg[1]]), yO[Wg[5]] = OO[Wg[2]](yO[Wg[1]] >> Wg[27] & Wg[77] | Wg[88]), yO[Wg[5]] += nO(yO[Wg[1]], Wg[24])) : (yO[Wg[1]] & Wg[109]) == Wg[1] && Ew(yO[Wg[5]] = OO[Wg[2]](yO[Wg[1]] >> Wg[78] & Wg[26] | Wg[91]), yO[Wg[5]] += nO(yO[Wg[1]], Wg[27]), yO[Wg[5]] += nO(yO[Wg[1]], Wg[24])), yO[Wg[5]] += OO[Wg[2]](yO[Wg[1]] & Wg[23] | Wg[49]), yO[Wg[5]])
            }

            function BO(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = kO(OO[Wg[1]]), OO[Wg[79]] = OO[Wg[5]].length, OO[Wg[4]] = -Wg[2], OO[Wg[10]] = Wg[19], OO[Wg[80]] = ""); ++OO[Wg[4]] < OO[Wg[79]];) Ew(OO[Wg[10]] = OO[Wg[5]][OO[Wg[4]]], OO[Wg[80]] += dO(OO[Wg[10]]));
              return OO[Wg[80]]
            }

            function HO(...yO) {
              if (yO[Wg[13]] = Wg[1], OO[Wg[14]] >= OO[Wg[30]]) {
                function EO(...OO) {
                  for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[81]] = '<JYjI`TX&qbrc2n_$6DsKya(d8iOPxG^kQhZ1WMuB"!p=H%+7f5g{~#},FlmL]>CRtv;eNVSEz0U|.@9?o:A3)w4*[/', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[16]].length, OO[Wg[10]] = [], OO[-Wg[83]] = Wg[1], OO[-Wg[84]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[82]] = Wg[1]; OO[Wg[82]] < OO[Wg[30]]; OO[Wg[82]]++)
                    if (OO[Wg[41]] = OO[Wg[81]].indexOf(OO[Wg[16]][OO[Wg[82]]]), OO[Wg[41]] !== -Wg[2])
                      if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[41]];
                      else {
                        Ew(OO[Wg[33]] += OO[Wg[41]] * Wg[34], OO[-Wg[83]] |= OO[Wg[33]] << OO[-Wg[84]], OO[-Wg[84]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                        do {
                          Ew(OO[Wg[10]].push(OO[-Wg[83]] & Wg[12]), OO[-Wg[83]] >>= Wg[11], OO[-Wg[84]] -= Wg[11])
                        } while (OO[-Wg[84]] > Wg[26]);
                        OO[Wg[33]] = -Wg[2]
                      } return OO[Wg[33]] > -Wg[2] && OO[Wg[10]].push((OO[-Wg[83]] | OO[Wg[33]] << OO[-Wg[84]]) & Wg[12]), eg(OO[Wg[10]])
                }

                function kO(...OO) {
                  return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = EO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
                }
                throw Error(kO(141))
              }
              if (Ew(yO[-Wg[85]] = OO[Wg[17]][OO[Wg[14]]] & Wg[12], OO[Wg[14]]++), (yO[-Wg[85]] & Wg[86]) == Wg[49]) return yO[-Wg[85]] & Wg[23];
              throw Error(Ag(Wg[92]))
            }

            function QO(...yO) {
              if (Ew(yO[Wg[13]] = Wg[1], yO[Wg[16]] = Wg[19], yO[Wg[2]] = Wg[19], yO[Wg[14]] = Wg[19], yO[Wg[4]] = Wg[19], yO[Wg[9]] = Wg[19]), OO[Wg[14]] > OO[Wg[30]]) {
                function EO(...OO) {
                  for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = '5,2zZjrM1mB$7f]T0tRlw3g:P%/*hx;|+)9Sn!XeD#_vW<O>p=q`6i~d8u?4NL{c}IGk(["E&.VoyCJAKF@^aYUHbQs', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[87]] = OO[Wg[16]].length, OO[Wg[10]] = [], OO[-Wg[57]] = Wg[1], OO[Wg[24]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[87]]; OO[Wg[11]]++)
                    if (OO[Wg[41]] = OO[Wg[2]].indexOf(OO[Wg[16]][OO[Wg[11]]]), OO[Wg[41]] !== -Wg[2])
                      if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[41]];
                      else {
                        Ew(OO[Wg[26]] += OO[Wg[41]] * Wg[34], OO[-Wg[57]] |= OO[Wg[26]] << OO[Wg[24]], OO[Wg[24]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                        do {
                          Ew(OO[Wg[10]].push(OO[-Wg[57]] & Wg[12]), OO[-Wg[57]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                        } while (OO[Wg[24]] > Wg[26]);
                        OO[Wg[26]] = -Wg[2]
                      } return OO[Wg[26]] > -Wg[2] && OO[Wg[10]].push((OO[-Wg[57]] | OO[Wg[26]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[10]])
                }

                function kO(...OO) {
                  return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = EO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
                }
                throw Error(kO(Wg[118]))
              }
              if (OO[Wg[14]] == OO[Wg[30]]) return Wg[44];
              if (Ew(yO[Wg[16]] = OO[Wg[17]][OO[Wg[14]]] & Wg[12], OO[Wg[14]]++), (yO[Wg[16]] & Wg[49]) == Wg[1]) return yO[Wg[16]];
              if ((yO[Wg[16]] & Wg[88]) == Wg[86]) {
                if (Ew(yO[Wg[2]] = HO(), yO[Wg[9]] = (yO[Wg[16]] & Wg[76]) << Wg[24] | yO[Wg[2]]), yO[Wg[9]] >= Wg[49]) return yO[Wg[9]];
                {
                  function LO(...OO) {
                    for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = 'Gq2<tW{,0/1c%`iC)5QU.T:o&EFK"SR]D3PbMB>Our@_m}?L=86yepd7nlI(YJ!xz^4kaHV;wAg9N*f#~ZX+h[vj$|s', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[16]].length, OO[-Wg[89]] = [], OO[Wg[15]] = Wg[1], OO[Wg[88]] = Wg[1], OO[-Wg[90]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[30]]; OO[Wg[3]]++)
                      if (OO[Wg[6]] = OO[Wg[5]].indexOf(OO[Wg[16]][OO[Wg[3]]]), OO[Wg[6]] !== -Wg[2])
                        if (OO[-Wg[90]] < Wg[1]) OO[-Wg[90]] = OO[Wg[6]];
                        else {
                          Ew(OO[-Wg[90]] += OO[Wg[6]] * Wg[34], OO[Wg[15]] |= OO[-Wg[90]] << OO[Wg[88]], OO[Wg[88]] += (OO[-Wg[90]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                          do {
                            Ew(OO[-Wg[89]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[88]] -= Wg[11])
                          } while (OO[Wg[88]] > Wg[26]);
                          OO[-Wg[90]] = -Wg[2]
                        } return OO[-Wg[90]] > -Wg[2] && OO[-Wg[89]].push((OO[Wg[15]] | OO[-Wg[90]] << OO[Wg[88]]) & Wg[12]), eg(OO[-Wg[89]])
                  }

                  function nO(...OO) {
                    return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = LO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
                  }
                  throw Error(nO(144))
                }
              }
              if ((yO[Wg[16]] & Wg[91]) == Wg[88]) {
                if (Ew(yO[Wg[2]] = HO(), yO[Wg[14]] = HO(), yO[Wg[9]] = (yO[Wg[16]] & Wg[77]) << Wg[27] | yO[Wg[2]] << Wg[24] | yO[Wg[14]]), yO[Wg[9]] >= Wg[113]) return zO(yO[Wg[9]]), yO[Wg[9]];
                throw Error(Ag(Wg[92]))
              }
              if ((yO[Wg[16]] & Wg[115]) == Wg[91] && (Ew(yO[Wg[2]] = HO(), yO[Wg[14]] = HO(), yO[Wg[4]] = HO(), yO[Wg[9]] = (yO[Wg[16]] & Wg[26]) << Wg[78] | yO[Wg[2]] << Wg[27] | yO[Wg[14]] << Wg[24] | yO[Wg[4]]), yO[Wg[9]] >= Wg[67] && yO[Wg[9]] <= Wg[116])) return yO[Wg[9]];
              throw Error(Ag(Wg[117]))
            }

            function hO(...yO) {
              for (Ew(yO[Wg[13]] = Wg[2], OO[Wg[17]] = kO(yO[Wg[1]]), OO[Wg[30]] = OO[Wg[17]].length, OO[Wg[14]] = Wg[1], yO[Wg[5]] = [], yO[Wg[16]] = Wg[19]);
                (yO[Wg[16]] = QO()) !== Wg[44];) yO[Wg[5]].push(yO[Wg[16]]);
              return LO(yO[Wg[5]])
            }
            OO[Wg[13]] = Wg[2], OO[Wg[2]] = String.fromCharCode, Ew(OO[Wg[17]] = Wg[19], OO[Wg[30]] = Wg[19], OO[Wg[14]] = Wg[19]), Ew(OO[Wg[1]].version = EO(146), OO[Wg[1]].encode = BO, OO[Wg[1]].decode = hO)
          }(typeof exports === EO(147) + EO(148) ? this.utf8 = {} : exports)
      }()
    }

    function Ew() {
      Ew = function() {}
    }
    Ew(ug = {}, qg = ['j+$w[iJmP?#gnD}eXFuxYq"lz7<tG', "*ONExzAsszWKzJy(povdNwisY4Z@yJwM&IxwH<2gFcG#py!W{{Pf9.lG", "S9q@;0WlG.61USMsi4T980QxBXZ1tSEZK>WxzR|dE.ZT1f19H}uIq0=", "e9w+n+O.b.gHIq#@hFVyFqXWK", "y$MA4#9ZZcW|!Kv9ER(,EsIrbm*0nJ;pZ$?h=R>()[`1ej", 'O7e#[oQYQzET"M?$K+r', 'zIGffpMWzX"joJM$:4#S/]h*xLSw=', "%XV!l]((:II@At06GeO@jz9gIm", "SIoSDZa8D4D$`_TFq7Ad`1r/~m+g]yTe=d3xe,,pzgq", "t{wPvqb>g8Q?#4N)GQUEGbEYK", ">??If4M;RQ7QaK9B", '{.5@q51dUJFKLfHpMdPE)qnWE?5Tm<Csmed`c<Gm"8C1ybeU~xr', "B+O2@I[`dDJ{Oo>6$.n2", 'Zh+EHi"T4uHfi8x(Y+Exk!T$+7?sKkQZW}W#[P$5$L8', "aU(xz5#e?a<gHf9)cd@h", "ch~yM|=gTL5|!4VU]p1S85IYo?Y#y}{pC?iy6lN(9X(", 'GQ80yzlux2nQ}8+9uRQ0VwF.XJY!S#n@")52ibo8Ra3zXoLeQ=', "]KeEzz~.w4x83J=YPI(Asqet05,V>4MdEIcdrbs<vuu&pHW@ax]*C", "g.YiN,d.v4P%$;S6Ove#,w:G", "F{/w>+C;DJh$#Jf)j}1|/TnAc.H(t<!U", "lUXxH_(RUJM(6r(dRv>040#(hD:aG", '8D;!$wCdn.=&Xy"VEF~S^qgRGJOycrRc2y0}c,;G', "IoCygz^R}L{T3;e{iOR!kwb!,5d(&J<U7&<A/lNRr>b0zy#91[+g", 'sAHh"wPe2X.%M#^cSA]EU|cs9u5y|#H6#I&PrR9!.X9TbyU(kOLSH.1m`', 'mzz0h.L8cc9Ap4"H"UL|^*oes>$m.#NW]vQEu', "KINg,..;M{m#L43B9}*5J_m`qerIit;6Na#|TZ,ep85C4k~s7|7!EsU(Qc;DG", "0@2#c,|m*gRS2<ddvv)Eib%!ueC#SzT(+{yPTi3/Kh", "%x&d56fdeI|aeFu{LoZ2iFgRJ?#t(Hh_rI`I|wHZh8?4H4HfQ=", '"oL|{!txnco|s;BY_hr*d;f*wgPw=Jbp1xr', "@J`!3PcdI8p!1r", "]J!d7zi;24L4qo!U", "R9G*q5JTXhS%3:UYczR`cPN7WX1SUF]F`?q2NI`T[XcT0y", "{AT@i1Cm%zF|lo}_5Ang!6~W^aw5bJKvlBO`IUz%u?c#Sy=e=Riwjocd?>W", 'zoEAYI?W%hxh[_]uKdMA!?GM[7@#WM"V*xK', ">v&9_FcdShuu|y3d4Ik0DP++n.v!:r?uJe_ijoTG}Lp", "BpD@)FEr", "775@<<=", "MRy03}xeK", "L76h!RZLQ>yUmZ2{?xNE>", "Z.OBi5t>k.@`^}Hp|=", 'FA(hNOq;"8/+Ho3UC.6YxZ=e)X"+883Hre_yP0qd=.g{jb]Z,aYh', "aDwdhwz8LJ%ey6=$zokE>/%+,ao(&feUM+7i)&sd=z!|=JVpSIY!+P>!W{a", "SxA0slb!470+o;F@,aJxNw:m|7<<~DZY6{!29", "@xqi45mT1J", "!K~w_k~WO7^QK_FFs9%IUq*dme?!&f`c)7+AtoggEJI", "Ks@BWsv.<>x1{fjYOuJ]d:)r2uFi9F^c`e?yHZk>y", "Dpzd3!TW:I>1f}jv%40!p|re*700dy8W*A_yI8W<ZLFT[k)_IxhfV}TA|8V2G", "SOy`T5UerIaBCHfsquuxhi(g+[O2&K", "SpW*`+Zr<>40xF|@H?zd2Zd?87x;vkCB&7k5O%1mYCR469_MVhJhJ_CG", "`y@|NOx!xi)QrqVpKs?!e", "dJoSB;.sO[XQv9D6CAG", "YU!dyo<Gw[K8G", "6KY@3;)8t86wPmNW", "NB$y{T|dWX92w}$dixr", "Zv}w[+ScJQ{2;_Ip~DoSh1!+DQ=A}9_@Uh*Et7U+=QW!ej7sDG", "RX:E:O0A1gNc$DbWFF0PZ*)(N{iw,tmce9Uf2+cs{mQ|A4~d;XNj", "{R&iwPYZ3{2&Rm9W", 'pI^d[T>(QJ_ukT>cX$d2k./8pmbghH8ZN7kdG/(Ycz~+`_`M"Dr', "gyM,R8apz45", "UUwP9:A$czg#yb>", "p}`wi1X.p8nt!:tejh;h0wa/YQaD.(:fry}|Cp*??JZTboM$g$@hu", "*aLIQ+[5lLo[v9yebA9di8jT15||BH]up+F`9,x!HCm&doKFixwj", "N{$ho8}.v[bt;_WM4oofg+b(87zE7SPBw@$yb}&8>DCF68WMtFi|yohWGe", "b@ux{4Gc:>R2*t2M0U3|q5<mim/E*_FczI@y^tBL1J*E{fm9hv8AMlDr", "{?>`LU$5@JY16D1f=dwdSacdBu/tJfquP{$]1<B(S?dTckNd5=", ']K;B^F_Z@?c#iJp@*xz2(!1l"uD7Bfmc=.P5DPS;hD', "]p/@1ioe75/R_F9ZdXndgPI&w7^D/Mlp", "77qy6k3UW8[{H;sFD?}SvFL>K", 'BXd@{7>!NuX|wohMIA&jE!pZ]?_!Umip"5>dQbA`eJ', "w$nd*+;`Oac8NTD{>>QgG<Z!n>qG6D<p?@3|M.Xdv{NnG", "n&ZdY!OlTmjh.HNdiu0`rR_!JCR@~t,9s&6h", "eRW*@sd`d42INS@FSh3h$,IRT8qQ!:v9W}K", "[d;|++!R+7=]|ZT(uh)fl]t(27_", ";.^@bO}`|XT?Dq](QpDw$.B/7g", '^@)f/Tae*Xkd;t*6I$!d":0.Kh', "jzp|FFIr", "hFY`?6%RqaUQG", "2}Q0kPHRm7U1:sjc^@lPgzwe!LUQvtBsPo/S1i6.hud8CZlfXhox", '{zb}iAdcN[Mo`9OczpG,PRge){rk(}"BUdTi!8.$0eP(:t&YbDVyNO2ty', "$d;!`+=YbLKhYSZ@9X{@Mps*BDc*Lf=Y)AE*%!7r0aPs3:W6k{1w@s=", "&&uAtoGM0gs#OS~W@+=hLbM5:>", '3)Yy|z(ZgmV12kpe(AY|:P"d1?Aa3K~d@+529IyebLQ5q(1fdpJh', ")+T}ab$;N[o@b}B)L&6S,ZS*eI<M$9S9YI/B:]w(R[oQ^49)JG", 'bBwPC:#eh8"+JkopH?<AM!rY??r8wJCUGdWA6Ix(AILs^K)MA=', ".}!`:49gAc$wR_q$=Qz@x13(cLODrjN$AA9f`zGTTcy8gJ06HRr", "FvYBs%&(?g(x}9/fN51hs4sm?eZ#p4dd%MVis4Q>nz{1h<jv@ptB^%IYK", "]pUA^F2Y=z@`c9.s`.;!B", "&7/S}<W.FL{xADx@#O52G6F;;CH$J_mcRv7!]|pZj", "VJ4dFlqW%zr*Vjh9Lhb0Sak8x", ";@e#H!;cXJ=&5qNVBU&53.Ipc>b+*fgc^vR!lOO.im+Ef9|M)v&j", "8{T}ARz+g{", "/X5y)So82uc(jz_M.UkE?8{g1J8", "p&z0DT8pDQ9#~K", "8DTP_S=", "qFaST1=", 'S9;wUq[<7a^(<(`FqoY@"|6cLh`hckIUM{q+]s=', "1a&27#@TUzUwImqZI$PgrZ#/[X0d>4^9<=", "vu)#x+DgVm/.6DyuFJl`Vl;W1>o|Xzt(`IF2", ')X0+%:a8Fcfxc9nY"O&@8#)Rf7PeG', ":xiSRSE+p8[#rFd$NK4dflY%Cc0Guow9+a;IE%x8o?p", 'Je%|Di!RlI:VHJ4Zh}"Ix7Xm??q`T#HfH.K', "hyI`w+te?5RQG", "AOMID79gJzNG5#neZzXEHw<1x", "R&IB56G5jI7?vr)M$Jm+q#?mp8oQ^K", 'G?.E"OGW/cem^4G(NU/wl}dWj', "Gz_S9!,p)D", ",a9ElPZ(^a:n8D&F", "D}I|yoge]>", "g}|gPA{+44YwhFqZj.Rhn+xtRga!MZ_MjJydZ&d.9{E{0([6iKr", "75}F@!>G", "QA_@0<{r", "J,*I%*1L", "jY6scP1L", "jONK]i6", 'W]"JC', "fb~,x[7}", "PYoLnh6", ":nvPH:Hy", ";bCoq~P6", "FYJQ|[}L", "X4!&B", "<@wx9E3H", "J3FKu", "C5Ue;wa8", "l7my5zML", "I@hN1", "pVR8(!#u", "poxo<", "7yQ>wCGW", "N>3yS7Lp>91n!TDDkQ=J33`ZL$]qACc", "^`c<7_p33qU", "=kRcfN*i", ";qHl^l`i", "=kilxXAi", 'EF&2Ws"G', ";t:g@Fm2", "q`}&zH02", "ZBghtTC", "bhrS!&7eL", "B;AX]yOyN", "s`M=j_xTL", "6BAkK|0dC`t?h]ZrfBG^]3<", "up:E{w+(LP4Q,S`F9zAgJ+c<?jX%Uq>", "tD^+wyVPcjIK9LS$=D;|La5", "5u+D.Ng&z6(4f8,BFYy0CgUZxW^~PJ%", "up:E{w+(LPIBE4&ci[:gE}7(wuP", "TPvt$y+", 'O2H,"MsG', "8yc3", "~*f99/9P", "koqin`?I", 'Z"Vb(S+I', "NHico=z", "!crOLb%JU", "HkE68.R.|", '["BDC_j=U', "X`.]oyRgYFTHE=I+k`pJ=[d", "K/(G:^w6*X@=W)Zy;[.BLw<m~f0s>&d", "4riW3+Z.EO;TAvgm9r<6v]=", "4riW3+Z.SHLo298&jkDQXZuREO;TAv~", "4riW3+Z.SH`hWL/upmiQWN:.+4H", "1hM/+rE", "vr<6PYhC", "zX}Q", "HLPZO&i9", "/v9t", "yB=Dl3nJV<j_3e53%rHt", "*dtIi*HaQN;T,Wz%%HKD", "tYpOhMivDgqQ;5X)*Ozt", "k&SD=OV*Pty`hmI%*B4t", "=z1H^*>J", "s5{9uc?d", "O|WO6;rd", "<fk>V", "O|WOn@Sl", "bP{$J", "<1nldpKvdS(7Opg2", "lCsOkS%c6$y3+$8<", ":1@u5ASoj:[[N#Cz", "&C=3wUQH[;EP#g1C", "3pKAtTK!tRwUeUl", "TTA:M%Hax*", "568ZTSk", '!7Ja*&"|D', "i3]jJcLT", "vJto", "3mEdE1W=", "(dW!H&hJ", "^XcY*^D=", "luPBh", ",:^CUrOJ", "ve;@h", "ZAq93@c=", 'Zp"p[', "pHEZPik", "W6|Jw419", "@]5Zjd$9", "6kT0A2*C", "N&:B", "XG8y{/>@", ".$v5fQtF@SzW@", "xJ38fQ{l", "y%u)"]), Ew(xg = function(...OO) {
      Ew(OO[Wg[13]] = Wg[1], OO[Wg[16]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], OO[Wg[2]] = Wg[19], OO[Wg[14]] = []);
      try {
        Ew(OO[Wg[2]] = Object, OO[Wg[14]][Wg[28]]("".__proto__.constructor.name))
      } catch (qg) {}
      OO: for (OO[Wg[15]] = Wg[1]; OO[Wg[15]] < OO[Wg[16]][Wg[13]]; OO[Wg[15]]++) try {
        for (OO[Wg[2]] = OO[Wg[16]][OO[Wg[15]]](), OO[Wg[17]] = Wg[1]; OO[Wg[17]] < OO[Wg[14]][Wg[13]]; OO[Wg[17]]++)
          if (typeof OO[Wg[2]][OO[Wg[14]][OO[Wg[17]]]] === Wg[18]) continue OO;
        return OO[Wg[2]]
      } catch (qg) {}
      return OO[Wg[2]] || this
    }() || {}, Ng = xg.TextDecoder, Ig = xg.Uint8Array, Yg = xg[Wg[146]], Xg = xg.String || String, ag = xg.Array || Array, Cg = function(...OO) {
      return Ew(OO[Wg[13]] = Wg[1], OO[Wg[5]] = new ag(Wg[49]), OO[Wg[16]] = Xg[Wg[25]] || Xg.fromCharCode, OO[-Wg[20]] = []),
        function(...yO) {
          for (Ew(yO[Wg[13]] = Wg[2], yO[Wg[2]] = Wg[19], yO[-Wg[22]] = Wg[19], yO[Wg[4]] = yO[Wg[1]][Wg[13]], OO[-Wg[20]][Wg[13]] = Wg[1]), yO[Wg[21]] = Wg[1]; yO[Wg[21]] < yO[Wg[4]];) Ew(yO[-Wg[22]] = yO[Wg[1]][yO[Wg[21]]++], yO[-Wg[22]] <= Wg[48] ? yO[Wg[2]] = yO[-Wg[22]] : yO[-Wg[22]] <= Wg[89] ? yO[Wg[2]] = (yO[-Wg[22]] & Wg[76]) << Wg[24] | yO[Wg[1]][yO[Wg[21]]++] & Wg[23] : yO[-Wg[22]] <= Wg[90] ? yO[Wg[2]] = (yO[-Wg[22]] & Wg[77]) << Wg[27] | (yO[Wg[1]][yO[Wg[21]]++] & Wg[23]) << Wg[24] | yO[Wg[1]][yO[Wg[21]]++] & Wg[23] : Xg[Wg[25]] ? yO[Wg[2]] = (yO[-Wg[22]] & Wg[26]) << Wg[78] | (yO[Wg[1]][yO[Wg[21]]++] & Wg[23]) << Wg[27] | (yO[Wg[1]][yO[Wg[21]]++] & Wg[23]) << Wg[24] | yO[Wg[1]][yO[Wg[21]]++] & Wg[23] : (yO[Wg[2]] = Wg[23], yO[Wg[21]] += Wg[4]), OO[-Wg[20]][Wg[28]](OO[Wg[5]][yO[Wg[2]]] || (OO[Wg[5]][yO[Wg[2]]] = OO[Wg[16]](yO[Wg[2]]))));
          return OO[-Wg[20]].join("")
        }
    }()), Ew(Pg = Object[Ag(Wg[93])](Wg[144]), rg = void 0), (() => {
      function OO(...OO) {
        return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(...OO) {
          for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[95]] = '=PCGMO%8Q01m~{>X(4qu3IaF.zjshl<6WVAg@&d?rB|7_w*Ux9HD)^`pc"nLkv:ES;ot/,#NYKZ}+y2JTR[i]!f5$be', OO[Wg[94]] = "" + (OO[Wg[1]] || ""), OO[Wg[93]] = OO[Wg[94]].length, OO[Wg[10]] = [], OO[-Wg[96]] = Wg[1], OO[-Wg[97]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[93]]; OO[Wg[3]]++)
            if (OO[Wg[41]] = OO[Wg[95]].indexOf(OO[Wg[94]][OO[Wg[3]]]), OO[Wg[41]] !== -Wg[2])
              if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[41]];
              else {
                Ew(OO[Wg[26]] += OO[Wg[41]] * Wg[34], OO[-Wg[96]] |= OO[Wg[26]] << OO[-Wg[97]], OO[-Wg[97]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                do {
                  Ew(OO[Wg[10]].push(OO[-Wg[96]] & Wg[12]), OO[-Wg[96]] >>= Wg[11], OO[-Wg[97]] -= Wg[11])
                } while (OO[-Wg[97]] > Wg[26]);
                OO[Wg[26]] = -Wg[2]
              } return OO[Wg[26]] > -Wg[2] && OO[Wg[10]].push((OO[-Wg[96]] | OO[Wg[26]] << OO[-Wg[97]]) & Wg[12]), eg(OO[Wg[10]])
        }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
      } [][Wg[13]] = Wg[1], OO(149) in Mg && function() {
        ! function(...yO) {
          function EO(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[99]] = 'E|ApSjeNRLZQHFqYWgkObcMJGlfsntDUdraBIVKhTCXiyPmo6/*)8x@0(93}z%[^!.:2>w]"#`_v{75=+$4?,u1<&~;', OO[Wg[98]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[98]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[9]] = Wg[1], OO[Wg[54]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[4]]; OO[Wg[3]]++)
              if (OO[-Wg[72]] = OO[Wg[99]].indexOf(OO[Wg[98]][OO[Wg[3]]]), OO[-Wg[72]] !== -Wg[2])
                if (OO[Wg[54]] < Wg[1]) OO[Wg[54]] = OO[-Wg[72]];
                else {
                  Ew(OO[Wg[54]] += OO[-Wg[72]] * Wg[34], OO[Wg[15]] |= OO[Wg[54]] << OO[Wg[9]], OO[Wg[9]] += (OO[Wg[54]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                  do {
                    Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[9]] -= Wg[11])
                  } while (OO[Wg[9]] > Wg[26]);
                  OO[Wg[54]] = -Wg[2]
                } return OO[Wg[54]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[Wg[54]] << OO[Wg[9]]) & Wg[12]), eg(OO[Wg[17]])
          }

          function kO(...OO) {
            return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = EO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
          }

          function LO(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = [], OO[Wg[14]] = Wg[1], OO[-Wg[74]] = OO[Wg[1]].length, OO[Wg[17]] = Wg[19], OO[Wg[15]] = Wg[19]); OO[Wg[14]] < OO[-Wg[74]];) Ew(OO[Wg[17]] = OO[Wg[1]].charCodeAt(OO[Wg[14]]++), OO[Wg[17]] >= Wg[69] && OO[Wg[17]] <= Wg[100] && OO[Wg[14]] < OO[-Wg[74]] ? (OO[Wg[15]] = OO[Wg[1]].charCodeAt(OO[Wg[14]]++), (OO[Wg[15]] & Wg[101]) == Wg[70] ? OO[Wg[5]].push(((OO[Wg[17]] & Wg[66]) << Wg[68]) + (OO[Wg[15]] & Wg[66]) + Wg[67]) : (OO[Wg[5]].push(OO[Wg[17]]), OO[Wg[14]]--)) : OO[Wg[5]].push(OO[Wg[17]]));
            return OO[Wg[5]]
          }

          function zO(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = OO[Wg[1]].length, OO[Wg[14]] = -Wg[2], OO[Wg[4]] = Wg[19], OO[Wg[17]] = ""); ++OO[Wg[14]] < OO[Wg[2]];) OO[Wg[4]] = OO[Wg[1]][OO[Wg[14]]], OO[Wg[4]] > Wg[102] && Ew(OO[Wg[4]] -= Wg[67], OO[Wg[17]] += yO[Wg[2]](OO[Wg[4]] >>> Wg[68] & Wg[66] | Wg[69]), OO[Wg[4]] = Wg[70] | OO[Wg[4]] & Wg[66]), OO[Wg[17]] += yO[Wg[2]](OO[Wg[4]]);
            return OO[Wg[17]]
          }

          function nO(...OO) {
            if (OO[Wg[13]] = Wg[2], OO[Wg[1]] >= Wg[69] && OO[Wg[1]] <= Wg[103]) {
              function yO(...OO) {
                for (Ew(OO[Wg[13]] = Wg[2], OO[-Wg[36]] = 'zTIkxg|Uu,Ot+rQHP5Gq#}`:JcF0Y>=NiE&aM~34$Llo;pjD?C*"VyW2h]fR<!KX[m@(_.6nSv9w^bB)71eAZ8%sd{/', OO[Wg[104]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[104]].length, OO[Wg[10]] = [], OO[Wg[15]] = Wg[1], OO[Wg[24]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[3]] = Wg[1]; OO[Wg[3]] < OO[Wg[30]]; OO[Wg[3]]++)
                  if (OO[Wg[41]] = OO[-Wg[36]].indexOf(OO[Wg[104]][OO[Wg[3]]]), OO[Wg[41]] !== -Wg[2])
                    if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[41]];
                    else {
                      Ew(OO[Wg[26]] += OO[Wg[41]] * Wg[34], OO[Wg[15]] |= OO[Wg[26]] << OO[Wg[24]], OO[Wg[24]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(OO[Wg[10]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                      } while (OO[Wg[24]] > Wg[26]);
                      OO[Wg[26]] = -Wg[2]
                    } return OO[Wg[26]] > -Wg[2] && OO[Wg[10]].push((OO[Wg[15]] | OO[Wg[26]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[10]])
              }

              function EO(...OO) {
                return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = yO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
              }
              throw Error(EO(150) + EO(Wg[51]) + EO(Wg[135]) + OO[Wg[1]].toString(Wg[105]).toUpperCase() + (EO(153) + EO(Wg[63]) + EO(155) + Wg[15]))
            }
          }

          function dO(...OO) {
            return OO[Wg[13]] = Wg[14], yO[Wg[2]](OO[Wg[1]] >> OO[Wg[2]] & Wg[23] | Wg[49])
          }

          function BO(...OO) {
            return OO[Wg[13]] = Wg[2], (OO[Wg[1]] & Wg[106]) == Wg[1] ? yO[Wg[2]](OO[Wg[1]]) : (OO[Wg[2]] = "", (OO[Wg[1]] & Wg[107]) == Wg[1] ? OO[Wg[2]] = yO[Wg[2]](OO[Wg[1]] >> Wg[24] & Wg[76] | Wg[86]) : (OO[Wg[1]] & Wg[108]) == Wg[1] ? Ew(nO(OO[Wg[1]]), OO[Wg[2]] = yO[Wg[2]](OO[Wg[1]] >> Wg[27] & Wg[77] | Wg[88]), OO[Wg[2]] += dO(OO[Wg[1]], Wg[24])) : (OO[Wg[1]] & Wg[109]) == Wg[1] && Ew(OO[Wg[2]] = yO[Wg[2]](OO[Wg[1]] >> Wg[78] & Wg[26] | Wg[91]), OO[Wg[2]] += dO(OO[Wg[1]], Wg[27]), OO[Wg[2]] += dO(OO[Wg[1]], Wg[24])), OO[Wg[2]] += yO[Wg[2]](OO[Wg[1]] & Wg[23] | Wg[49]), OO[Wg[2]])
          }

          function HO(OO) {
            var yO, EO, kO, zO, nO = LO(OO);
            for (Ew(yO = nO.length, EO = -Wg[2], kO = void 0, zO = ""); ++EO < yO;) Ew(kO = nO[EO], zO += BO(kO));
            return zO
          }

          function QO() {
            var OO;

            function EO(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = '{PecAfrZBqaUdbFLMKg<:J2p67;$nIoYGR>"5yCN/,`EHui?9)X.%!xzvT#@[&3~*0=V1Skt8}wl^OW+smh(Q4Dj_|]', OO[Wg[14]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[14]].length, OO[Wg[17]] = [], OO[Wg[111]] = Wg[1], OO[-Wg[112]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[4]]; OO[Wg[11]]++)
                if (OO[-Wg[110]] = OO[Wg[5]].indexOf(OO[Wg[14]][OO[Wg[11]]]), OO[-Wg[110]] !== -Wg[2])
                  if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[-Wg[110]];
                  else {
                    Ew(OO[Wg[26]] += OO[-Wg[110]] * Wg[34], OO[Wg[111]] |= OO[Wg[26]] << OO[-Wg[112]], OO[-Wg[112]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                    do {
                      Ew(OO[Wg[17]].push(OO[Wg[111]] & Wg[12]), OO[Wg[111]] >>= Wg[11], OO[-Wg[112]] -= Wg[11])
                    } while (OO[-Wg[112]] > Wg[26]);
                    OO[Wg[26]] = -Wg[2]
                  } return OO[Wg[26]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[111]] | OO[Wg[26]] << OO[-Wg[112]]) & Wg[12]), eg(OO[Wg[17]])
            }

            function kO(...OO) {
              return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = EO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
            }
            if (yO[-Wg[75]] >= yO[Wg[30]]) {
              function LO(OO) {
                var yO, EO, kO, LO, zO, nO, dO, BO = 'dZAB,F/_qG?+9S@zhXi}ou(Ug~)*#rpJ]sEIva|6`>KC:&VNjkn;3<5{OcW^M=%YeTwx8Db2P7R$y!Q4H01.[L"lmft';
                for (Ew(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = Wg[1], zO = Wg[1], nO = -Wg[2]), dO = Wg[1]; dO < EO; dO++) {
                  var HO = BO.indexOf(yO[dO]);
                  if (HO !== -Wg[2])
                    if (nO < Wg[1]) nO = HO;
                    else {
                      Ew(nO += HO * Wg[34], LO |= nO << zO, zO += (nO & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(kO.push(LO & Wg[12]), LO >>= Wg[11], zO -= Wg[11])
                      } while (zO > Wg[26]);
                      nO = -Wg[2]
                    }
                }
                return nO > -Wg[2] && kO.push((LO | nO << zO) & Wg[12]), eg(kO)
              }

              function zO(...OO) {
                return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = LO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
              }
              throw Error(zO(Wg[20]))
            }
            if (Ew(OO = yO[Wg[10]][yO[-Wg[75]]] & Wg[12], yO[-Wg[75]]++), (OO & Wg[86]) == Wg[49]) return OO & Wg[23];
            throw Error(kO(157))
          }

          function hO() {
            var EO, kO, LO, zO, dO;
            if (Ew(kO = void 0, LO = void 0, zO = void 0, dO = void 0), yO[-Wg[75]] > yO[Wg[30]]) throw Error(OO(158));
            if (yO[-Wg[75]] == yO[Wg[30]]) return Wg[44];
            if (Ew(EO = yO[Wg[10]][yO[-Wg[75]]] & Wg[12], yO[-Wg[75]]++), (EO & Wg[49]) == Wg[1]) return EO;
            if ((EO & Wg[88]) == Wg[86]) {
              if (Ew(kO = QO(), dO = (EO & Wg[76]) << Wg[24] | kO), dO >= Wg[49]) return dO;
              throw Error(OO(Wg[114]))
            }
            if ((EO & Wg[91]) == Wg[88]) {
              if (Ew(kO = QO(), LO = QO(), dO = (EO & Wg[77]) << Wg[27] | kO << Wg[24] | LO), dO >= Wg[113]) return nO(dO), dO;
              throw Error(OO(Wg[114]))
            }
            if ((EO & Wg[115]) == Wg[91] && (Ew(kO = QO(), LO = QO(), zO = QO(), dO = (EO & Wg[26]) << Wg[78] | kO << Wg[27] | LO << Wg[24] | zO), dO >= Wg[67] && dO <= Wg[116])) return dO;
            throw Error(OO(160))
          }

          function VO(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], yO[Wg[10]] = LO(OO[Wg[1]]), yO[Wg[30]] = yO[Wg[10]].length, yO[-Wg[75]] = Wg[1], OO[Wg[2]] = [], OO[Wg[16]] = Wg[19]);
              (OO[Wg[16]] = hO()) !== Wg[44];) OO[Wg[2]].push(OO[Wg[16]]);
            return zO(OO[Wg[2]])
          }
          yO[Wg[13]] = Wg[2], yO[Wg[2]] = String.fromCharCode, Ew(yO[Wg[10]] = Wg[19], yO[Wg[30]] = Wg[19], yO[-Wg[75]] = Wg[19]), Ew(yO[Wg[1]].version = kO(161), yO[Wg[1]].encode = HO, yO[Wg[1]].decode = VO)
        }(typeof exports === OO(162) + OO(163) ? this.utf8 = {} : exports)
      }(), Ew(lg = (...OO) => {
        function yO(...OO) {
          return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = 'k9sGEMD{[JxutF;)3@Rl*XOb|vej:LaAw}Hd?_+V]=(T~NI0cmn68Q7!U>`#g$r2<zy.5if4%Y"p&ZB1SKq,PCW^ho/', OO[Wg[14]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[14]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[9]] = Wg[1], OO[Wg[33]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[30]]; OO[Wg[11]]++)
              if (OO[Wg[65]] = OO[Wg[2]].indexOf(OO[Wg[14]][OO[Wg[11]]]), OO[Wg[65]] !== -Wg[2])
                if (OO[Wg[33]] < Wg[1]) OO[Wg[33]] = OO[Wg[65]];
                else {
                  Ew(OO[Wg[33]] += OO[Wg[65]] * Wg[34], OO[Wg[15]] |= OO[Wg[33]] << OO[Wg[9]], OO[Wg[9]] += (OO[Wg[33]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                  do {
                    Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[9]] -= Wg[11])
                  } while (OO[Wg[9]] > Wg[26]);
                  OO[Wg[33]] = -Wg[2]
                } return OO[Wg[33]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[Wg[33]] << OO[Wg[9]]) & Wg[12]), eg(OO[Wg[17]])
          }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
        }
        OO[Wg[13]] = Wg[2], yO(164) + "L" in Mg && function(...OO) {
          Ew(OO[Wg[13]] = Wg[1], OO[Wg[114]] = function(...OO) {
            function yO(...OO) {
              return OO[Wg[13]] = Wg[2], dO(zO(QO(OO[Wg[1]])))
            }

            function EO(...OO) {
              return OO[Wg[13]] = Wg[14], dO(nO(QO(OO[Wg[1]]), QO(OO[Wg[2]])))
            }

            function kO(...OO) {
              return OO[Wg[13]] = Wg[14], BO(nO(QO(OO[Wg[1]]), QO(OO[Wg[2]])))
            }

            function LO(...OO) {
              return OO[Wg[13]] = Wg[4], HO(nO(QO(OO[Wg[1]]), QO(OO[Wg[2]])), OO[Wg[14]])
            }

            function zO(...OO) {
              return OO[Wg[13]] = Wg[2], VO(cO(hO(OO[Wg[1]]), OO[Wg[1]].length * Wg[11]))
            }

            function nO(...OO) {
              function yO(...OO) {
                for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[5]] = '+]Jj}XunvH,e{L6SmUk@o~Z.[:EKD;4$5w^"(d?YR_`bql>M2x7sTfFC9I8iy*pVazcB!G=#r3)AOh0t%P&/Wg1<N|Q', OO[Wg[48]] = "" + (OO[Wg[1]] || ""), OO[Wg[4]] = OO[Wg[48]].length, OO[-Wg[122]] = [], OO[Wg[120]] = Wg[1], OO[-Wg[121]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[4]]; OO[Wg[11]]++)
                  if (OO[-Wg[68]] = OO[Wg[5]].indexOf(OO[Wg[48]][OO[Wg[11]]]), OO[-Wg[68]] !== -Wg[2])
                    if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[-Wg[68]];
                    else {
                      Ew(OO[Wg[26]] += OO[-Wg[68]] * Wg[34], OO[Wg[120]] |= OO[Wg[26]] << OO[-Wg[121]], OO[-Wg[121]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(OO[-Wg[122]].push(OO[Wg[120]] & Wg[12]), OO[Wg[120]] >>= Wg[11], OO[-Wg[121]] -= Wg[11])
                      } while (OO[-Wg[121]] > Wg[26]);
                      OO[Wg[26]] = -Wg[2]
                    } return OO[Wg[26]] > -Wg[2] && OO[-Wg[122]].push((OO[Wg[120]] | OO[Wg[26]] << OO[-Wg[121]]) & Wg[12]), eg(OO[-Wg[122]])
              }

              function EO(...OO) {
                return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = yO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
              }
              OO[Wg[13]] = Wg[14], OO[Wg[5]] = hO(OO[Wg[1]]), OO[Wg[5]].length > Wg[105] && (OO[Wg[5]] = cO(OO[Wg[5]], OO[Wg[1]].length * Wg[11]));
              var kO = Array(Wg[105]),
                LO = Array(Wg[105]);
              for (OO[-Wg[123]] = Wg[1]; OO[-Wg[123]] < Wg[105]; OO[-Wg[123]]++) Ew(kO[OO[-Wg[123]]] = 909522486 ^ OO[Wg[5]][OO[-Wg[123]]], LO[OO[-Wg[123]]] = 1549556828 ^ OO[Wg[5]][OO[-Wg[123]]]);
              return OO[Wg[17]] = cO(kO.concat(hO(OO[Wg[2]])), Wg[125] + OO[Wg[2]].length * Wg[11]), VO(cO(LO.concat(OO[Wg[17]]), Sg(EO(Wg[121]) + Wg[124], Wg[125], 256)))
            }

            function dO(...yO) {
              function EO(...OO) {
                for (Ew(OO[Wg[13]] = Wg[2], OO[-Wg[119]] = 'QdlYRAhGLkBfPZS?XVICKMeiqJUOmDabsEnFcTopWrNt3;4j5Hg>*$%71"(`_)v/u|#:@&.98[^2z}=6w0y,{~]x!+<', OO[Wg[14]] = "" + (OO[Wg[1]] || ""), OO[-Wg[126]] = OO[Wg[14]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[24]] = Wg[1], OO[-Wg[128]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[-Wg[126]]; OO[Wg[11]]++)
                  if (OO[Wg[127]] = OO[-Wg[119]].indexOf(OO[Wg[14]][OO[Wg[11]]]), OO[Wg[127]] !== -Wg[2])
                    if (OO[-Wg[128]] < Wg[1]) OO[-Wg[128]] = OO[Wg[127]];
                    else {
                      Ew(OO[-Wg[128]] += OO[Wg[127]] * Wg[34], OO[Wg[15]] |= OO[-Wg[128]] << OO[Wg[24]], OO[Wg[24]] += (OO[-Wg[128]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                      } while (OO[Wg[24]] > Wg[26]);
                      OO[-Wg[128]] = -Wg[2]
                    } return OO[-Wg[128]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[-Wg[128]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[17]])
              }

              function kO(...OO) {
                return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = EO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
              }
              yO[Wg[13]] = Wg[2];
              try {
                OO[Wg[5]]
              } catch (LO) {
                OO[Wg[5]] = Wg[1]
              }
              for (Ew(yO[Wg[5]] = OO[Wg[5]] ? kO(Wg[129]) + kO(Wg[79]) + kO(173) : kO(Wg[129]) + kO(174) + kO(Wg[87]), yO[Wg[98]] = "", yO[Wg[30]] = Wg[19]), yO[-Wg[130]] = Wg[1]; yO[-Wg[130]] < yO[Wg[1]].length; yO[-Wg[130]]++) Ew(yO[Wg[30]] = yO[Wg[1]].charCodeAt(yO[-Wg[130]]), yO[Wg[98]] += yO[Wg[5]].charAt(yO[Wg[30]] >>> Wg[17] & Wg[77]) + yO[Wg[5]].charAt(yO[Wg[30]] & Wg[77]));
              return yO[Wg[98]]
            }

            function BO(...yO) {
              function EO(...OO) {
                for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = '6EbQDl1ruR~h+"7$g?m4;/>YcHJ25O%<3j!=T&z}vo(Cw9{Mp#asxq]fIS`[e^,:tdN@iB8A_F*yX0P)UkZnK.GWL|V', OO[Wg[14]] = "" + (OO[Wg[1]] || ""), OO[-Wg[49]] = OO[Wg[14]].length, OO[Wg[17]] = [], OO[Wg[8]] = Wg[1], OO[Wg[131]] = Wg[1], OO[-Wg[90]] = -Wg[2]), OO[Wg[132]] = Wg[1]; OO[Wg[132]] < OO[-Wg[49]]; OO[Wg[132]]++)
                  if (OO[Wg[65]] = OO[Wg[2]].indexOf(OO[Wg[14]][OO[Wg[132]]]), OO[Wg[65]] !== -Wg[2])
                    if (OO[-Wg[90]] < Wg[1]) OO[-Wg[90]] = OO[Wg[65]];
                    else {
                      Ew(OO[-Wg[90]] += OO[Wg[65]] * Wg[34], OO[Wg[8]] |= OO[-Wg[90]] << OO[Wg[131]], OO[Wg[131]] += (OO[-Wg[90]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                      do {
                        Ew(OO[Wg[17]].push(OO[Wg[8]] & Wg[12]), OO[Wg[8]] >>= Wg[11], OO[Wg[131]] -= Wg[11])
                      } while (OO[Wg[131]] > Wg[26]);
                      OO[-Wg[90]] = -Wg[2]
                    } return OO[-Wg[90]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[8]] | OO[-Wg[90]] << OO[Wg[131]]) & Wg[12]), eg(OO[Wg[17]])
              }

              function kO(...OO) {
                return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = EO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
              }
              yO[Wg[13]] = Wg[2];
              try {
                OO[Wg[117]]
              } catch (LO) {
                OO[Wg[117]] = ""
              }
              for (Ew(yO[-Wg[122]] = kO(176) + kO(177) + kO(178) + kO(179) + kO(180), yO[Wg[117]] = "", yO[Wg[30]] = yO[Wg[1]].length), yO[Wg[17]] = Wg[1]; yO[Wg[17]] < yO[Wg[30]]; yO[Wg[17]] += Wg[4])
                for (yO[-Wg[133]] = yO[Wg[1]].charCodeAt(yO[Wg[17]]) << Wg[105] | (yO[Wg[17]] + Wg[2] < yO[Wg[30]] ? yO[Wg[1]].charCodeAt(yO[Wg[17]] + Wg[2]) << Wg[11] : Wg[1]) | (yO[Wg[17]] + Wg[14] < yO[Wg[30]] ? yO[Wg[1]].charCodeAt(yO[Wg[17]] + Wg[14]) : Wg[1]), yO[Wg[24]] = Wg[1]; yO[Wg[24]] < Wg[17]; yO[Wg[24]]++) yO[Wg[17]] * Wg[11] + yO[Wg[24]] * Wg[24] > yO[Wg[1]].length * Wg[11] ? yO[Wg[117]] += OO[Wg[117]] : yO[Wg[117]] += yO[-Wg[122]].charAt(yO[-Wg[133]] >>> Wg[24] * (Wg[4] - yO[Wg[24]]) & Wg[23]);
              return yO[Wg[117]]
            }

            function HO(...OO) {
              var yO, EO, kO, LO;
              for (Ew(OO[Wg[13]] = Wg[14], OO[Wg[134]] = OO[Wg[2]].length, OO[Wg[135]] = Array()), OO[Wg[30]] = Array(Math.ceil(OO[Wg[1]].length / Wg[14])), yO = Wg[1]; yO < OO[Wg[30]].length; yO++) OO[Wg[30]][yO] = OO[Wg[1]].charCodeAt(yO * Wg[14]) << Wg[11] | OO[Wg[1]].charCodeAt(yO * Wg[14] + Wg[2]);
              for (; OO[Wg[30]].length > Wg[1];) {
                for (Ew(LO = Array(), kO = Wg[1]), yO = Wg[1]; yO < OO[Wg[30]].length; yO++) Ew(kO = (kO << Wg[105]) + OO[Wg[30]][yO], EO = Math.floor(kO / OO[Wg[134]]), kO -= EO * OO[Wg[134]]), (LO.length > Wg[1] || EO > Wg[1]) && (LO[LO.length] = EO);
                Ew(OO[Wg[135]][OO[Wg[135]].length] = kO, OO[Wg[30]] = LO)
              }
              for (OO[Wg[27]] = "", yO = OO[Wg[135]].length - Wg[2]; yO >= Wg[1]; yO--) OO[Wg[27]] += OO[Wg[2]].charAt(OO[Wg[135]][yO]);
              for (OO[Wg[136]] = Math.ceil(OO[Wg[1]].length * Wg[11] / (Math.log(OO[Wg[2]].length) / Math.log(Wg[14]))), yO = OO[Wg[27]].length; yO < OO[Wg[136]]; yO++) OO[Wg[27]] = OO[Wg[2]][Wg[1]] + OO[Wg[27]];
              return OO[Wg[27]]
            }

            function QO(...OO) {
              var yO, EO;
              for (Ew(OO[Wg[13]] = Wg[2], OO[-Wg[137]] = "", OO[Wg[16]] = -Wg[2]); ++OO[Wg[16]] < OO[Wg[1]].length;) Ew(yO = OO[Wg[1]].charCodeAt(OO[Wg[16]]), EO = OO[Wg[16]] + Wg[2] < OO[Wg[1]].length ? OO[Wg[1]].charCodeAt(OO[Wg[16]] + Wg[2]) : Wg[1]), Wg[69] <= yO && yO <= Wg[100] && Wg[70] <= EO && EO <= Wg[103] && Ew(yO = Wg[67] + ((yO & Wg[66]) << Wg[68]) + (EO & Wg[66]), OO[Wg[16]]++), yO <= Wg[48] ? OO[-Wg[137]] += String.fromCharCode(yO) : yO <= 2047 ? OO[-Wg[137]] += String.fromCharCode(Wg[86] | yO >>> Wg[24] & Wg[76], Wg[49] | yO & Wg[23]) : yO <= Wg[102] ? OO[-Wg[137]] += String.fromCharCode(Wg[88] | yO >>> Wg[27] & Wg[77], Wg[49] | yO >>> Wg[24] & Wg[23], Wg[49] | yO & Wg[23]) : yO <= 2097151 && (OO[-Wg[137]] += String.fromCharCode(Wg[91] | yO >>> Wg[78] & Wg[26], Wg[49] | yO >>> Wg[27] & Wg[23], Wg[49] | yO >>> Wg[24] & Wg[23], Wg[49] | yO & Wg[23]));
              return OO[-Wg[137]]
            }

            function hO(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[2]] = Array(OO[Wg[1]].length >> Wg[14])), OO[Wg[16]] = Wg[1]; OO[Wg[16]] < OO[Wg[2]].length; OO[Wg[16]]++) OO[Wg[2]][OO[Wg[16]]] = Wg[1];
              for (OO[Wg[16]] = Wg[1]; OO[Wg[16]] < OO[Wg[1]].length * Wg[11]; OO[Wg[16]] += Wg[11]) OO[Wg[2]][OO[Wg[16]] >> Wg[8]] |= (OO[Wg[1]].charCodeAt(OO[Wg[16]] / Wg[11]) & Wg[12]) << Wg[142] - OO[Wg[16]] % Wg[61];
              return OO[Wg[2]]
            }

            function VO(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[141]] = ""), OO[Wg[140]] = Wg[1]; OO[Wg[140]] < OO[Wg[1]].length * Wg[61]; OO[Wg[140]] += Wg[11]) OO[Wg[141]] += String.fromCharCode(OO[Wg[1]][OO[Wg[140]] >> Wg[8]] >>> Wg[142] - OO[Wg[140]] % Wg[61] & Wg[12]);
              return OO[Wg[141]]
            }

            function tO(...OO) {
              return OO[Wg[13]] = Wg[14], OO[Wg[1]] >>> OO[Wg[2]] | OO[Wg[1]] << Wg[61] - OO[Wg[2]]
            }

            function gO(...OO) {
              return OO[Wg[13]] = Wg[14], OO[Wg[1]] >>> OO[Wg[2]]
            }

            function wO(...OO) {
              return OO[Wg[13]] = Wg[4], OO[Wg[1]] & OO[Wg[2]] ^ ~OO[Wg[1]] & OO[Wg[14]]
            }

            function bO(...OO) {
              return OO[Wg[13]] = Wg[4], OO[Wg[1]] & OO[Wg[2]] ^ OO[Wg[1]] & OO[Wg[14]] ^ OO[Wg[2]] & OO[Wg[14]]
            }

            function DO(...OO) {
              return OO[Wg[13]] = Wg[2], tO(OO[Wg[1]], Wg[14]) ^ tO(OO[Wg[1]], Wg[37]) ^ tO(OO[Wg[1]], 22)
            }

            function UO(...OO) {
              return OO[Wg[13]] = Wg[2], tO(OO[Wg[1]], Wg[24]) ^ tO(OO[Wg[1]], 11) ^ tO(OO[Wg[1]], Wg[7])
            }

            function RO(...OO) {
              return OO[Wg[13]] = Wg[2], tO(OO[Wg[1]], Wg[26]) ^ tO(OO[Wg[1]], Wg[78]) ^ gO(OO[Wg[1]], Wg[4])
            }

            function KO(OO) {
              return tO(OO, 17) ^ tO(OO, Wg[130]) ^ gO(OO, Wg[68])
            }

            function cO(yO, EO) {
              var kO, LO, zO, nO, dO, BO, HO, QO, hO, VO, tO, gO, cO, fO = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
              for (kO = new Array(Wg[84]), Ew(yO[EO >> Wg[8]] |= Wg[49] << Wg[142] - EO % Wg[61], yO[(EO + Wg[84] >> Wg[41] << Wg[17]) + Wg[77]] = EO), VO = Wg[1]; VO < yO.length; VO += Wg[105]) {
                for (Ew(LO = fO[Wg[1]], zO = fO[Wg[2]], nO = fO[Wg[14]], dO = fO[Wg[4]], BO = fO[Wg[17]], HO = fO[Wg[8]], QO = fO[Wg[24]], hO = fO[Wg[26]]), tO = Wg[1]; tO < Wg[84]; tO++) Ew(tO < Wg[105] ? kO[tO] = yO[tO + VO] : kO[tO] = FO(FO(FO(KO(kO[tO - Wg[14]]), kO[tO - Wg[26]]), RO(kO[tO - Wg[77]])), kO[tO - Wg[105]]), gO = FO(FO(FO(FO(hO, UO(BO)), wO(BO, HO, QO)), OO[Wg[14]][tO]), kO[tO]), cO = FO(DO(LO), bO(LO, zO, nO)), hO = QO, QO = HO, HO = BO, BO = FO(dO, gO), dO = nO, nO = zO, zO = LO, LO = FO(gO, cO));
                Ew(fO[Wg[1]] = FO(LO, fO[Wg[1]]), fO[Wg[2]] = FO(zO, fO[Wg[2]]), fO[Wg[14]] = FO(nO, fO[Wg[14]]), fO[Wg[4]] = FO(dO, fO[Wg[4]]), fO[Wg[17]] = FO(BO, fO[Wg[17]]), fO[Wg[8]] = FO(HO, fO[Wg[8]]), fO[Wg[24]] = FO(QO, fO[Wg[24]]), fO[Wg[26]] = FO(hO, fO[Wg[26]]))
              }
              return fO
            }

            function FO(...OO) {
              return Ew(OO[Wg[13]] = Wg[14], OO[Wg[5]] = (OO[Wg[1]] & Wg[102]) + (OO[Wg[2]] & Wg[102]), OO[Wg[4]] = (OO[Wg[1]] >> Wg[105]) + (OO[Wg[2]] >> Wg[105]) + (OO[Wg[5]] >> Wg[105])), OO[Wg[4]] << Wg[105] | OO[Wg[5]] & Wg[102]
            }
            return Ew(OO[Wg[13]] = Wg[1], OO[Wg[5]] = Wg[1], OO[Wg[117]] = ""), OO[Wg[14]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: yO,
              b64: kO,
              any: LO,
              hex_hmac: EO,
              b64_hmac: kO,
              any_hmac: LO
            }
          }(), console.log(OO[Wg[114]]))
        }();
        const EO = function(OO) {
            var yO;
            return {
              meta: {
                ...OO.meta,
                formatVersion: 9,
                variation: null !== (yO = OO.meta.variation) && void 0 !== yO ? yO : null
              },
              initialChunks: OO.initialChunks.map((OO => ({
                chunkPos: OO.chunkPos,
                rle: Qg(OO.rle),
                sharedBlockData: gg("sharedBlockData", OO.sharedBlockData)
              }))),
              ticks: OO.ticks.map(og),
              editState: OO.editState
            }
          }(OO[Wg[1]]),
          kO = Gt(9);
        OO[Wg[5]] = Wg[19];
        try {
          OO[Wg[5]] = kO[yO(Wg[95])](EO)
        } catch (Cg) {
          function dO(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[98]] = 'DTn(+HK^Uo}hWq8/.S@g_sp>|%AXf#R,9Qu~:VvYtBkJ5PZ*r"$3]L7<Oz1&NdIE;[2Mie{`aFyl6j=bcmw!C4x0?)G', OO[Wg[114]] = "" + (OO[Wg[1]] || ""), OO[Wg[140]] = OO[Wg[114]].length, OO[Wg[17]] = [], OO[Wg[15]] = Wg[1], OO[Wg[143]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[23]] = Wg[1]; OO[Wg[23]] < OO[Wg[140]]; OO[Wg[23]]++)
              if (OO[Wg[65]] = OO[Wg[98]].indexOf(OO[Wg[114]][OO[Wg[23]]]), OO[Wg[65]] !== -Wg[2])
                if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[65]];
                else {
                  Ew(OO[Wg[26]] += OO[Wg[65]] * Wg[34], OO[Wg[15]] |= OO[Wg[26]] << OO[Wg[143]], OO[Wg[143]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                  do {
                    Ew(OO[Wg[17]].push(OO[Wg[15]] & Wg[12]), OO[Wg[15]] >>= Wg[11], OO[Wg[143]] -= Wg[11])
                  } while (OO[Wg[143]] > Wg[26]);
                  OO[Wg[26]] = -Wg[2]
                } return OO[Wg[26]] > -Wg[2] && OO[Wg[17]].push((OO[Wg[15]] | OO[Wg[26]] << OO[Wg[143]]) & Wg[12]), eg(OO[Wg[17]])
          }

          function BO(...OO) {
            return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = dO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
          }
          throw Ew(console[yO(Wg[56])](EO), kO[yO(Wg[55])](EO, {
            [BO(184) + BO(Wg[98])](...OO) {
              function yO(...OO) {
                return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(OO) {
                  var yO, EO, kO, LO, zO, nO, dO;
                  for (Ew(yO = "" + (OO || ""), EO = yO.length, kO = [], LO = Wg[1], zO = Wg[1], nO = -Wg[2]), dO = Wg[1]; dO < EO; dO++) {
                    var BO = 'N=JZTibvIAz:6>+sn[~U*R_eh(YBXd}!{4PVOq3xf8u/QWM|K#CmLDa9orE]&"`?S27gH^1l5@pyFc.,;wGj$)%t0k<'.indexOf(yO[dO]);
                    if (BO !== -Wg[2])
                      if (nO < Wg[1]) nO = BO;
                      else {
                        Ew(nO += BO * Wg[34], LO |= nO << zO, zO += (nO & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                        do {
                          Ew(kO.push(LO & Wg[12]), LO >>= Wg[11], zO -= Wg[11])
                        } while (zO > Wg[26]);
                        nO = -Wg[2]
                      }
                  }
                  return nO > -Wg[2] && kO.push((LO | nO << zO) & Wg[12]), eg(kO)
                }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
              }
              return yO(186) + "H" in Mg && function(...OO) {
                function yO() {}
                OO[Wg[13]] = Wg[1], Ew(OO[-Wg[53]] = function(...OO) {
                  for (Ew(OO[Wg[13]] = Wg[14], OO[Wg[43]] = Wg[1], OO[Wg[145]] = Wg[1], OO[Wg[51]] = new yO(Wg[1]), OO[Wg[8]] = OO[Wg[51]], OO[Wg[24]] = OO[Wg[1]], OO[Wg[9]] = OO[Wg[2]]); OO[Wg[24]] !== Wg[144] || OO[Wg[9]] !== Wg[144];) Ew(OO[Wg[145]] = (OO[Wg[24]] ? OO[Wg[24]].val : Wg[1]) + (OO[Wg[9]] ? OO[Wg[9]].val : Wg[1]) + OO[Wg[43]], OO[Wg[43]] = Math.floor(OO[Wg[145]] / Wg[68]), OO[Wg[8]].next = new yO(OO[Wg[145]] % Wg[68]), OO[Wg[8]] = OO[Wg[8]].next, OO[Wg[24]] = OO[Wg[24]] ? OO[Wg[24]].next : Wg[144], OO[Wg[9]] = OO[Wg[9]] ? OO[Wg[9]].next : Wg[144]);
                  return OO[Wg[43]] && (OO[Wg[8]].next = new yO(OO[Wg[43]])), OO[Wg[51]].next
                }, console.log(OO[-Wg[53]]))
              }(), rg = [OO, {}], Ow(yO(187), yO(188) + yO(189), yO(Wg[31]) + yO(191))[yO(Wg[86]) + yO(193)]
            }
          })), Cg
        }
        const LO = Jt(9, OO[Wg[5]]),
          zO = vV[Wg[146]][yO(Wg[64])](Wg[17]);
        return zO[yO(Wg[0]) + yO(Wg[94]) + "E"](9), vV[Wg[146]].concat([zO, LO])
      }, Tg = (...yO) => {
        yO[Wg[13]] = Wg[2];
        const EO = rt(yO[Wg[1]]);
        if (EO[OO(Wg[128]) + function(...OO) {
            return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = function(...OO) {
              for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[147]] = 'DuOY<WC8BL;Mti%&Uf]I^P}35x$#7GvNg[rheaSy+oq/b94!A=(1d*F~kR|2?@Q.m6,VjpEcJ_>:Xw`0{"HlznKZs)T', OO[-Wg[21]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[-Wg[21]].length, OO[Wg[17]] = [], OO[-Wg[37]] = Wg[1], OO[Wg[24]] = Wg[1], OO[-Wg[77]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[30]]; OO[Wg[11]]++)
                if (OO[Wg[41]] = OO[Wg[147]].indexOf(OO[-Wg[21]][OO[Wg[11]]]), OO[Wg[41]] !== -Wg[2])
                  if (OO[-Wg[77]] < Wg[1]) OO[-Wg[77]] = OO[Wg[41]];
                  else {
                    Ew(OO[-Wg[77]] += OO[Wg[41]] * Wg[34], OO[-Wg[37]] |= OO[-Wg[77]] << OO[Wg[24]], OO[Wg[24]] += (OO[-Wg[77]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                    do {
                      Ew(OO[Wg[17]].push(OO[-Wg[37]] & Wg[12]), OO[-Wg[37]] >>= Wg[11], OO[Wg[24]] -= Wg[11])
                    } while (OO[Wg[24]] > Wg[26]);
                    OO[-Wg[77]] = -Wg[2]
                  } return OO[-Wg[77]] > -Wg[2] && OO[Wg[17]].push((OO[-Wg[37]] | OO[-Wg[77]] << OO[Wg[24]]) & Wg[12]), eg(OO[Wg[17]])
            }(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
          }(Wg[43])]) {
          function kO(...OO) {
            for (Ew(OO[Wg[13]] = Wg[2], OO[Wg[150]] = 'C@lbMsBHiL)KcuU%[Tner!jm49*vG0ty5gI=F(k~q,"VApQZh6a$3>wY?&od{^JS1fO_:.W]PD};#8E/z+|N`2Xx7R<', OO[Wg[16]] = "" + (OO[Wg[1]] || ""), OO[Wg[30]] = OO[Wg[16]].length, OO[-Wg[148]] = [], OO[Wg[149]] = Wg[1], OO[-Wg[151]] = Wg[1], OO[Wg[26]] = -Wg[2]), OO[Wg[11]] = Wg[1]; OO[Wg[11]] < OO[Wg[30]]; OO[Wg[11]]++)
              if (OO[Wg[65]] = OO[Wg[150]].indexOf(OO[Wg[16]][OO[Wg[11]]]), OO[Wg[65]] !== -Wg[2])
                if (OO[Wg[26]] < Wg[1]) OO[Wg[26]] = OO[Wg[65]];
                else {
                  Ew(OO[Wg[26]] += OO[Wg[65]] * Wg[34], OO[Wg[149]] |= OO[Wg[26]] << OO[-Wg[151]], OO[-Wg[151]] += (OO[Wg[26]] & Wg[35]) > Wg[36] ? Wg[37] : Wg[38]);
                  do {
                    Ew(OO[-Wg[148]].push(OO[Wg[149]] & Wg[12]), OO[Wg[149]] >>= Wg[11], OO[-Wg[151]] -= Wg[11])
                  } while (OO[-Wg[151]] > Wg[26]);
                  OO[Wg[26]] = -Wg[2]
                } return OO[Wg[26]] > -Wg[2] && OO[-Wg[148]].push((OO[Wg[149]] | OO[Wg[26]] << OO[-Wg[151]]) & Wg[12]), eg(OO[-Wg[148]])
          }

          function LO(...OO) {
            return OO[Wg[13]] = Wg[2], typeof ug[OO[Wg[1]]] === Wg[18] ? ug[OO[Wg[1]]] = kO(qg[OO[Wg[1]]]) : ug[OO[Wg[1]]]
          }

          function zO(...OO) {
            OO[Wg[13]] = Wg[1]
          }
          return LO(Wg[57]) + "2" in Mg && zO(),
            function(OO) {
              var yO, EO, kO, LO, zO;
              const nO = null === (yO = OO.meta) || void 0 === yO ? void 0 : yO.formatVersion;
              if (!(0, Pt.f)(nO)) throw new Error(`Unsupported recording format version: ${nO}`);
              if (!Array.isArray(OO.initialChunks) || !Array.isArray(OO.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const BO of OO.ticks)
                if (!Array.isArray(BO.structuralEvents) || !Array.isArray(BO.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const dO = {
                ...OO.meta
              };
              return dO.formatVersion = 9, (0, ty.C)(dO.variation) && delete dO.variation, {
                meta: dO,
                initialChunks: OO.initialChunks.map((OO => {
                  var yO;
                  return {
                    chunkPos: OO.chunkPos,
                    rle: hg(OO.rle),
                    sharedBlockData: null !== (yO = wg("sharedBlockData", OO.sharedBlockData)) && void 0 !== yO ? yO : []
                  }
                })),
                ticks: OO.ticks.map(ig),
                editState: {
                  cameraKeyframes: null !== (EO = null === (kO = OO.editState) || void 0 === kO ? void 0 : kO.cameraKeyframes) && void 0 !== EO ? EO : [],
                  playbackMark: null !== (LO = null === (zO = OO.editState) || void 0 === zO ? void 0 : zO.playbackMark) && void 0 !== LO ? LO : null
                }
              }
            }(Gt(EO[Wg[152]])[LO(200)](EO[LO(201) + LO(202)]))
        }
        throw new Eg(EO[Wg[152]])
      })
    })();
    var kw = EO(774);
    const Lw = {
      description: "Bloxd Replay",
      accept: {
        [GV.h]: GV.e
      }
    };

    function zw() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, kw.c)()
    }

    function nw(OO) {
      return OO instanceof DOMException && "AbortError" === OO.name
    }
    async function dw(OO) {
      if (OO && await async function(OO) {
          const yO = {
            mode: "readwrite"
          };
          return "granted" === await OO.queryPermission(yO) || "granted" === await OO.requestPermission(yO)
        }(OO)) return OO;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, GV.l)(),
          types: [Lw]
        })
      } catch (yO) {
        if (nw(yO)) return null;
        throw yO
      }
    }
    async function Bw(OO, yO) {
      const EO = await OO.createWritable();
      await EO.write(new Blob([yO], {
        type: GV.h
      })), await EO.close()
    }
    var Hw = EO(11939);
    let Qw = !1;
    async function hw(OO, yO) {
      var EO, kO;
      const {
        files: LO
      } = yO, zO = LO.replayKey();
      if (null === zO) return "none";
      if (Qw) throw new Error(Hw.c.saveBusy.text);
      const nO = null !== (EO = null === (kO = LO.saveRefusal) || void 0 === kO ? void 0 : kO.call(LO)) && void 0 !== EO ? EO : null;
      if (null !== nO) throw new Error(nO);
      if (!yO.pickerSupported() && !yO.downloadSupported()) throw new Error(Hw.c.appCantSave.text);
      Qw = !0;
      try {
        return await async function(OO, yO, EO) {
          const {
            files: kO
          } = yO, LO = () => kO.replayKey() === EO, zO = (OO, yO) => {
            LO() && kO.markSaved(OO, yO)
          };
          let nO = null;
          if (yO.pickerSupported()) {
            try {
              if (nO = await yO.chooseFile(OO ? null : kO.fileHandle()), null === nO) return "xy"
            } catch (BO) {
              yO.onFallback(BO)
            }
            if (!LO()) throw new Error(Hw.c.saveClosed.text)
          }
          const dO = await kO.encode();
          if (null === dO) {
            if (null !== nO) throw new Error(Hw.c.saveClosed.text);
            return "none"
          }
          if (null !== nO) try {
            return await yO.write(nO, dO), zO(nO), "written"
          } catch (BO) {
            yO.onFallback(BO)
          }
          return zO(null, yO.download(dO)), "downloaded"
        }(OO, yO, zO)
      } finally {
        Qw = !1
      }
    }
    var Vw = EO(41655),
      tw = EO(11930);
    const gw = [1, 2, 4, 8, 16, 32, 64];

    function ww(OO, yO) {
      return Math.max(0, Math.min(OO, yO))
    }

    function bw(OO, yO, EO) {
      return EO <= yO ? 0 : (OO - yO) / (EO - yO) * 100
    }

    function Dw(OO, yO, EO) {
      const kO = EO - yO;
      return Math.round(yO + OO / 100 * kO)
    }

    function Uw(OO, yO) {
      const EO = Math.floor(OO / yO / 60),
        kO = Math.floor(OO / yO % 60),
        LO = OO % yO;
      return `${EO.toString().padStart(2,"0")}:${kO.toString().padStart(2,"0")}:${LO.toString().padStart(2,"0")}`
    }

    function Rw(OO) {
      return Number.isInteger(OO) || gw.includes(OO) ? `${Math.round(OO)}\xd7` : `${OO.toFixed(1)}\xd7`
    }

    function Kw(OO, yO) {
      const EO = gw.indexOf(OO);
      if (-1 !== EO) return "in" === yO ? gw[Math.min(EO + 1, gw.length - 1)] : gw[Math.max(EO - 1, 0)];
      if ("in" === yO) {
        for (const yO of gw)
          if (yO >= OO) return yO;
        return OO
      }
      for (let kO = gw.length - 1; kO >= 0; kO--)
        if (gw[kO] <= OO) return gw[kO];
      return gw[0]
    }

    function Fw(OO, yO) {
      const EO = yO.getBoundingClientRect();
      if (EO.width <= 0) return 0;
      const kO = (OO - EO.left) / EO.width * 100;
      return Math.max(0, Math.min(100, kO))
    }

    function fw(OO, yO) {
      return yO <= 0 ? 0 : OO / yO * 100
    }

    function Gw(OO, yO, EO) {
      const kO = [];
      let LO = Math.ceil(OO / EO) * EO;
      for (; LO <= yO;) kO.push(LO), LO += EO;
      return kO
    }
    var Zw = EO(41662);
    const vw = [{
        label: "Linear",
        easing: Zw.l
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: Zw.e
      }, {
        label: "Ease Out",
        easing: Zw.i
      }, {
        label: "Ease In Out",
        easing: Zw.c
      }],
      Jw = 200,
      pw = 150;

    function mw(OO) {
      const yO = OO => Number(OO.toFixed(3)).toString();
      return `cubic-bezier(${yO(OO[0])}, ${yO(OO[1])}, ${yO(OO[2])}, ${yO(OO[3])})`
    }

    function jw(OO, yO) {
      return {
        cx: 25 + OO * pw,
        cy: 25 + (1 - yO) * pw
      }
    }

    function sw(OO, yO, EO) {
      const kO = OO - EO.left,
        LO = yO - EO.top;
      return {
        x: CO.c.clamp((kO - 25) / pw, 0, 1),
        y: CO.c.clamp(1 - (LO - 25) / pw, -1, 2)
      }
    }

    function ow(OO, yO, EO, kO, LO) {
      return {
        x: (0, Zw.s)(OO, EO, LO),
        y: (0, Zw.s)(yO, kO, LO)
      }
    }
    const iw = (0, LO.memo)((function(OO) {
        let {
          value: yO,
          onChange: EO
        } = OO;
        const kO = (0, LO.useRef)(null),
          zO = (0, LO.useRef)(null),
          [nO, dO] = (0, LO.useState)(null),
          BO = (0, LO.useCallback)((() => {
            const OO = kO.current;
            if (!OO) return;
            const EO = OO.getContext("2d");
            if (!EO) return;
            const LO = window.devicePixelRatio || 1;
            OO.width = Jw * LO, OO.height = Jw * LO, EO.setTransform(LO, 0, 0, LO, 0, 0), EO.clearRect(0, 0, Jw, Jw), EO.fillStyle = "rgba(38, 52, 93, 0.85)", EO.fillRect(0, 0, Jw, Jw), EO.beginPath();
            const zO = jw(0, 0),
              dO = jw(1, 1);
            EO.moveTo(zO.cx, zO.cy), EO.lineTo(dO.cx, dO.cy), EO.strokeStyle = "rgba(164, 164, 164, 0.35)", EO.setLineDash([3, 3]), EO.stroke(), EO.setLineDash([]);
            const [BO, HO, QO, hO] = yO, VO = jw(BO, HO), tO = jw(QO, hO);
            EO.strokeStyle = "rgba(252, 211, 115, 0.55)", EO.lineWidth = 1.5, EO.beginPath(), EO.moveTo(zO.cx, zO.cy), EO.lineTo(VO.cx, VO.cy), EO.moveTo(dO.cx, dO.cy), EO.lineTo(tO.cx, tO.cy), EO.stroke(), EO.strokeStyle = "#fcd373", EO.lineWidth = 2, EO.beginPath();
            for (let yO = 0; yO <= 50; yO++) {
              const OO = ow(BO, HO, QO, hO, yO / 50),
                kO = jw(OO.x, OO.y);
              0 === yO ? EO.moveTo(kO.cx, kO.cy) : EO.lineTo(kO.cx, kO.cy)
            }
            EO.stroke();
            const gO = (OO, yO, kO) => {
              EO.beginPath(), EO.arc(OO, yO, kO ? 6 : 5, 0, 2 * Math.PI), EO.fillStyle = kO ? "#ffb914" : "#fcd373", EO.fill(), EO.strokeStyle = "#1a1f2e", EO.lineWidth = 1.5, EO.stroke()
            };
            gO(VO.cx, VO.cy, "p1" === nO), gO(tO.cx, tO.cy, "p2" === nO)
          }), [nO, yO]);
        (0, LO.useEffect)((() => {
          BO()
        }), [BO]);
        const HO = (0, LO.useCallback)(((OO, LO) => {
            const nO = kO.current,
              dO = zO.current;
            if (!nO || !dO) return;
            const BO = nO.getBoundingClientRect(),
              {
                x: HO,
                y: QO
              } = sw(OO, LO, BO);
            EO("p1" === dO ? [HO, QO, yO[2], yO[3]] : [yO[0], yO[1], HO, QO])
          }), [EO, yO]),
          hO = (0, LO.useCallback)((OO => {
            const EO = kO.current;
            if (!EO) return;
            const LO = EO.getBoundingClientRect();
            let {
              x: nO,
              y: BO
            } = sw(OO.clientX, OO.clientY, LO);
            nO = CO.c.clamp(nO, 0, 1), BO = CO.c.clamp(BO, 0, 1);
            const [QO, hO, VO, tO] = yO.map((OO => CO.c.clamp(OO, 0, 1))), gO = Math.hypot(nO - QO, BO - hO), wO = Math.hypot(nO - VO, BO - tO), bO = gO <= wO ? "p1" : "p2";
            ("p1" === bO ? gO : wO) > .12 || (zO.current = bO, dO(bO), EO.setPointerCapture(OO.pointerId), HO(OO.clientX, OO.clientY))
          }), [HO, yO]),
          VO = (0, LO.useCallback)((OO => {
            zO.current && HO(OO.clientX, OO.clientY)
          }), [HO]),
          tO = (0, LO.useCallback)((OO => {
            zO.current = null, dO(null), OO.currentTarget.hasPointerCapture(OO.pointerId) && OO.currentTarget.releasePointerCapture(OO.pointerId)
          }), []);
        return (0, QO.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, QO.jsx)("canvas", {
            ref: kO,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: Jw,
              height: Jw
            },
            onPointerDown: hO,
            onPointerMove: VO,
            onPointerUp: tO,
            onPointerCancel: tO
          }), (0, QO.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: mw(yO)
          })]
        })
      })),
      lw = 12;

    function Tw(OO) {
      return {
        left: OO.left + OO.width / 2,
        top: OO.top - 8
      }
    }

    function uw(OO, yO) {
      const [EO, kO] = (0, LO.useState)(null);
      return (0, LO.useLayoutEffect)((() => {
        const EO = OO.current;
        if (!EO) return;
        const {
          width: LO,
          height: zO
        } = EO.getBoundingClientRect();
        kO(function(OO, yO, EO) {
          const kO = window.innerWidth,
            LO = window.innerHeight,
            zO = yO / 2;
          let nO = OO.left + OO.width / 2;
          nO = Math.max(lw + zO, Math.min(nO, kO - lw - zO));
          const dO = OO.top - 8 - lw,
            BO = LO - OO.bottom - 8 - lw,
            HO = dO < EO && BO >= dO;
          let QO;
          HO ? (QO = OO.bottom + 8, QO + EO > LO - lw && (QO = LO - lw - EO), QO = Math.max(lw, QO)) : (QO = OO.top - 8, QO - EO < lw && (QO = lw + EO));
          return {
            left: nO,
            top: QO,
            placeBelow: HO
          }
        }(yO, LO, zO))
      }), [yO, OO]), EO
    }

    function qw(OO, yO, EO) {
      (0, LO.useEffect)((() => (0, RH.c)("pointerdown", (kO => {
        var LO, zO;
        const nO = kO.target;
        nO instanceof Node && (null !== (LO = OO.current) && void 0 !== LO && LO.contains(nO) || null !== EO && void 0 !== EO && null !== (zO = EO.current) && void 0 !== zO && zO.contains(nO) || (0, VE.h)(nO) || yO())
      }))), [EO, yO, OO])
    }

    function xw(OO) {
      let {
        label: yO,
        value: EO,
        onChange: kO
      } = OO;
      return (0, QO.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, QO.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: yO
        }), (0, QO.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((OO, yO) => (0, QO.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, QO.jsx)("span", {
              children: OO
            }), (0, QO.jsx)("input", {
              type: "number",
              step: "any",
              value: EO[yO],
              onChange: OO => {
                const LO = Number.parseFloat(OO.target.value);
                if (Number.isNaN(LO)) return;
                const zO = [EO[0], EO[1], EO[2]];
                zO[yO] = LO, kO(zO)
              }
            })]
          }, OO)))
        })]
      })
    }
    const Nw = (0, LO.memo)((function(OO) {
        var yO, EO, kO;
        let {
          keyframe: zO,
          anchor: dO,
          hasOutgoingSegment: BO,
          onClose: HO,
          onApply: hO,
          onDelete: VO,
          onUseCurrentCamera: tO
        } = OO;
        const gO = (0, LO.useRef)(null),
          wO = uw(gO, dO.rect),
          [bO, DO] = (0, LO.useState)((() => [zO.position[0], zO.position[1], zO.position[2]])),
          [UO, RO] = (0, LO.useState)((() => [zO.direction[0], zO.direction[1], zO.direction[2]])),
          [KO, cO] = (0, LO.useState)((() => zO.easing));
        (0, LO.useEffect)((() => {
          DO([zO.position[0], zO.position[1], zO.position[2]]), RO([zO.direction[0], zO.direction[1], zO.direction[2]]), cO(zO.easing)
        }), [zO]), qw(gO, HO);
        const FO = (0, LO.useCallback)((() => {
            hO({
              xh: zO.xh,
              position: bO,
              direction: UO,
              easing: KO
            }), HO()
          }), [UO, KO, zO.xh, hO, HO, bO]),
          fO = (0, LO.useCallback)((() => {
            VO(zO.xh), HO()
          }), [zO.xh, VO, HO]),
          GO = (0, LO.useCallback)((() => {
            const OO = tO();
            OO && (DO([OO.position[0], OO.position[1], OO.position[2]]), RO([OO.direction[0], OO.direction[1], OO.direction[2]]))
          }), [tO]),
          ZO = Tw(dO.rect);
        return (0, QO.jsxs)(fL.b, {
          level: 3,
          ref: gO,
          className: nO()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (yO = null === wO || void 0 === wO ? void 0 : wO.placeBelow) && void 0 !== yO && yO,
            Positioned: null !== wO
          }),
          style: {
            left: `${null!==(EO=null===wO||void 0===wO?void 0:wO.left)&&void 0!==EO?EO:ZO.left}px`,
            top: `${null!==(kO=null===wO||void 0===wO?void 0:wO.top)&&void 0!==kO?kO:ZO.top}px`
          },
          onPointerDown: OO => {
            OO.stopPropagation()
          },
          children: [(0, QO.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, QO.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, QO.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", dO.xh]
            })]
          }), (0, QO.jsx)(xw, {
            label: "Position",
            value: bO,
            onChange: DO
          }), (0, QO.jsx)(xw, {
            label: "Direction",
            value: UO,
            onChange: RO
          }), BO && (0, QO.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, QO.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, QO.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: vw.map((OO => {
                const yO = (EO = KO, kO = OO.easing, EO[0] === kO[0] && EO[1] === kO[1] && EO[2] === kO[2] && EO[3] === kO[3]);
                var EO, kO;
                return (0, QO.jsx)(ZL.X, {
                  className: nO()("ReplayKeyframePopoverPreset", {
                    Active: yO
                  }),
                  onClick: () => {
                    cO(OO.easing)
                  },
                  children: OO.label
                }, OO.label)
              }))
            }), (0, QO.jsx)(iw, {
              value: KO,
              onChange: cO
            })]
          }), (0, QO.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, QO.jsx)(ZL.d, {
              className: "ReplayViewerCompactButton",
              onClick: GO,
              children: "Use current view"
            }), (0, QO.jsx)(ZL.j, {
              className: "ReplayViewerCompactButton",
              onClick: FO,
              children: "Apply"
            }), (0, QO.jsx)(ZL.N, {
              className: "ReplayViewerCompactButton",
              onClick: fO,
              children: "Delete"
            })]
          })]
        })
      })),
      Iw = (0, LO.memo)((function(OO) {
        var yO, EO, kO;
        let {
          anchor: zO,
          hasPlaybackMark: dO,
          onClose: BO,
          onMark: HO,
          onZoom: hO,
          onCrop: VO,
          onDeleteKeyframes: tO,
          onClearMark: gO
        } = OO;
        const wO = (0, LO.useRef)(null),
          bO = uw(wO, zO.rect),
          DO = Tw(zO.rect),
          UO = {
            startTick: zO.startTick,
            endTick: zO.endTick
          },
          RO = zO.endTick > zO.startTick;
        return qw(wO, BO), (0, QO.jsx)(fL.b, {
          level: 3,
          ref: wO,
          className: nO()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (yO = null === bO || void 0 === bO ? void 0 : bO.placeBelow) && void 0 !== yO && yO,
            Positioned: null !== bO
          }),
          style: {
            left: `${null!==(EO=null===bO||void 0===bO?void 0:bO.left)&&void 0!==EO?EO:DO.left}px`,
            top: `${null!==(kO=null===bO||void 0===bO?void 0:bO.top)&&void 0!==kO?kO:DO.top}px`
          },
          onPointerDown: OO => {
            OO.stopPropagation()
          },
          children: (0, QO.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, QO.jsx)(ZL.j, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                HO(UO)
              },
              disabled: !RO,
              children: (0, QO.jsx)("span", {
                children: " Play range "
              })
            }), (0, QO.jsx)(ZL.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                hO(UO)
              },
              children: (0, QO.jsx)("span", {
                children: " Zoom "
              })
            }), (0, QO.jsx)(ZL.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                VO(UO)
              },
              disabled: !RO,
              children: (0, QO.jsx)("span", {
                children: " Crop "
              })
            }), (0, QO.jsx)(ZL.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                tO(UO)
              },
              children: (0, QO.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), dO && (0, QO.jsx)(ZL.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                gO()
              },
              children: (0, QO.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var Yw = EO(4740);

    function Xw(OO) {
      OO.stopPropagation()
    }

    function aw(OO) {
      let {
        cluster: yO,
        QV: EO,
        onSeek: kO
      } = OO;
      const [LO] = yO.markers, zO = yO.markers.length, nO = yO.markers.every((OO => OO.tone === LO.tone));
      return (0, QO.jsx)(TO.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, QO.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: yO.markers.map(((OO, yO) => (0, QO.jsxs)("div", {
            children: [(0, QO.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: Uw(OO.xh, EO)
            }), " ", OO.label]
          }, yO)))
        }),
        children: (0, QO.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": nO ? LO.tone : "neutral",
          style: {
            left: `${yO.left}%`
          },
          onPointerDown: Xw,
          onClick: () => {
            kO(LO.xh)
          },
          "aria-label": 1 === zO ? LO.label : `${zO} moments, the first: ${LO.label}`,
          children: 1 === zO ? (0, QO.jsx)(uO.c, {
            name: LO.icon
          }) : zO
        })
      })
    }
    const Cw = (0, LO.memo)((function(OO) {
        let {
          moments: yO,
          viewStart: EO,
          viewEnd: kO,
          QV: zO,
          onSeekMoment: nO
        } = OO;
        const dO = (0, LO.useRef)(null),
          [BO, HO] = (0, LO.useState)({
            track: 0,
            marker: 0
          });
        (0, LO.useEffect)((() => {
          const OO = dO.current,
            yO = () => {
              HO({
                track: OO.clientWidth,
                marker: parseFloat(getComputedStyle(OO).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            EO = new ResizeObserver(yO);
          EO.observe(OO), window.addEventListener("resize", yO);
          const kO = window.matchMedia("(pointer: coarse)");
          return kO.addEventListener("change", yO), () => {
            EO.disconnect(), window.removeEventListener("resize", yO), kO.removeEventListener("change", yO)
          }
        }), []);
        const hO = (0, LO.useMemo)((() => BO.track > 0 ? function(OO, yO, EO, kO, LO) {
          const zO = [];
          for (const nO of OO) {
            const OO = bw(nO.xh, yO, EO),
              dO = zO[zO.length - 1];
            void 0 !== dO && (OO - dO.left) / 100 * kO < LO ? dO.markers.push(nO) : zO.push({
              left: OO,
              markers: [nO]
            })
          }
          return zO.flatMap((OO => {
            const kO = OO.markers.filter((OO => OO.xh >= yO)),
              LO = 0 === kO.length ? -1 : bw(kO[0].xh, yO, EO);
            return LO >= 0 && LO <= 100 ? [{
              left: LO,
              markers: kO
            }] : []
          }))
        }(yO.markers, EO, kO, BO.track, BO.marker) : []), [yO.markers, kO, EO, BO]);
        return (0, QO.jsx)("div", {
          ref: dO,
          className: "ReplayTimelineMoments",
          children: hO.map((OO => (0, QO.jsx)(aw, {
            cluster: OO,
            QV: zO,
            onSeek: nO
          }, OO.markers[0].xh)))
        })
      })),
      Pw = (0, LO.memo)((function(OO) {
        let {
          moments: yO
        } = OO;
        return null === yO.followed ? null : (0, QO.jsx)(Yw.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, QO.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: yO.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: yO.scope,
          onChange: yO.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      rw = (0, LO.memo)((function(OO) {
        var yO, EO;
        let {
          maxTick: kO,
          displayTick: zO,
          QV: dO,
          cameraKeyframes: BO,
          playbackMark: HO,
          moments: hO,
          onSeek: VO,
          onPause: tO,
          onScrubTickChange: gO,
          onMoveCameraKeyframe: wO,
          onUpdateCameraKeyframe: bO,
          onDeleteCameraKeyframe: DO,
          onUseCurrentCamera: UO,
          onMarkRange: RO,
          onCropRange: KO,
          onDeleteKeyframesInRange: cO,
          onClearMark: FO,
          zoomLevel: fO,
          onZoomLevelChange: GO
        } = OO;
        const ZO = (0, LO.useRef)(null),
          vO = (0, LO.useRef)(null),
          JO = (0, LO.useRef)(!1),
          pO = (0, LO.useRef)(!1),
          mO = (0, LO.useRef)(fO),
          jO = (0, LO.useRef)(null),
          sO = (0, LO.useRef)(null),
          oO = (0, LO.useRef)(null),
          iO = (0, LO.useRef)(null),
          [lO, TO] = (0, LO.useState)(null),
          [uO, qO] = (0, LO.useState)(zO),
          [xO, NO] = (0, LO.useState)(null),
          [IO, YO] = (0, LO.useState)(null),
          [XO, aO] = (0, LO.useState)(null),
          [CO, PO] = (0, LO.useState)(null),
          rO = (0, LO.useMemo)((() => BO.map((OO => OO.xh))), [BO]),
          WO = null !== lO && void 0 !== lO ? lO : zO,
          {
            viewStart: AO,
            viewEnd: eO
          } = (0, LO.useMemo)((() => function(OO) {
            const yO = OO.maxTick + 1,
              EO = Math.max(1, Math.ceil(yO / OO.zoomLevel)),
              kO = Math.floor(EO / 2);
            let LO = OO.centerTick - kO;
            return LO = Math.max(0, Math.min(LO, OO.maxTick - EO + 1)), {
              viewStart: LO,
              viewEnd: Math.min(OO.maxTick, LO + EO - 1)
            }
          }({
            maxTick: kO,
            zoomLevel: fO,
            centerTick: uO
          })), [kO, fO, uO]);
        (0, LO.useEffect)((() => {
          if (null !== lO || null !== sO.current || null !== oO.current || null !== iO.current) return;
          if (JO.current) return void(JO.current = !1);
          if (pO.current) return void(pO.current = !1);
          const OO = mO.current !== fO;
          mO.current = fO, OO && qO(zO)
        }), [fO, zO, lO]);
        const SO = (0, LO.useCallback)((OO => {
            let yO = ww(OO, kO);
            return HO && (yO = Math.max(HO.inTick, Math.min(yO, HO.outTick))), yO
          }), [kO, HO]),
          MO = (0, LO.useCallback)((OO => {
            var yO;
            const EO = function(OO, yO, EO, kO) {
              const LO = null !== EO && (OO < EO.inTick || OO > EO.outTick),
                zO = null !== EO && null !== kO && EO.inTick === kO.inTick && EO.outTick === kO.outTick;
              return {
                xh: Math.max(0, OO - 3 * yO),
                clearMark: LO && zO,
                pastMark: LO && !zO
              }
            }(OO, dO, HO, null !== (yO = null === hO || void 0 === hO ? void 0 : hO.gameMark) && void 0 !== yO ? yO : null);
            EO.clearMark && FO(), EO.pastMark ? (tO(), VO(EO.xh, {
              ignorePlaybackMark: !0
            })) : VO(EO.xh)
          }), [null === hO || void 0 === hO ? void 0 : hO.gameMark, FO, tO, VO, HO, dO]),
          Oy = (0, LO.useCallback)(((OO, yO) => {
            const EO = SO(OO);
            VO(EO), yO && qO(EO)
          }), [SO, VO]),
          yy = (0, LO.useCallback)(((OO, yO) => {
            const EO = SO(OO);
            TO(EO), gO(EO), Oy(EO, yO)
          }), [SO, Oy, gO]),
          Ey = (0, LO.useCallback)((() => {
            TO((OO => (null !== OO && qO(OO), null))), gO(null)
          }), [gO]),
          ky = (0, LO.useCallback)((() => {
            aO(null), PO(null)
          }), []),
          Ly = (0, LO.useCallback)((OO => {
            const yO = ZO.current;
            if (!yO) return 0;
            return ww(Dw(Fw(OO, yO), AO, eO), kO)
          }), [kO, eO, AO]),
          zy = (0, LO.useCallback)((OO => {
            const yO = vO.current;
            if (!yO) return 0;
            return ww(Dw(Fw(OO, yO), 0, kO), kO)
          }), [kO]),
          ny = (0, LO.useMemo)((() => {
            if (!xO) return [...rO];
            const OO = rO.filter((OO => OO !== xO.fromTick));
            return OO.push(xO.previewTick), OO.sort(((OO, yO) => OO - yO)), OO
          }), [rO, xO]),
          dy = (0, LO.useMemo)((() => {
            var OO;
            return IO && null !== (OO = BO.find((OO => OO.xh === IO.xh))) && void 0 !== OO ? OO : null
          }), [BO, IO]),
          By = (0, LO.useMemo)((() => !!dy && BO.some((OO => OO.xh > dy.xh))), [BO, dy]);
        (0, LO.useEffect)((() => {
          IO && !dy && YO(null)
        }), [IO, dy]), (0, LO.useEffect)((() => {
          if (!CO) return () => {};
          const OO = OO => {
            "Escape" === OO.key && ky()
          };
          return window.addEventListener("keydown", OO), () => {
            window.removeEventListener("keydown", OO)
          }
        }), [ky, CO]);
        const Hy = (0, LO.useCallback)(((OO, yO) => {
            ky(), tO(), VO(OO, {
              ignorePlaybackMark: !0
            }), YO({
              xh: OO,
              rect: yO.getBoundingClientRect()
            })
          }), [ky, tO, VO]),
          Qy = (0, LO.useCallback)(((OO, yO) => EO => {
            0 === EO.button && (EO.stopPropagation(), YO(null), ky(), tO(), jO.current = {
              fromTick: OO,
              startX: EO.clientX,
              startY: EO.clientY,
              didDrag: !1,
              track: yO
            }, NO({
              fromTick: OO,
              previewTick: OO,
              track: yO
            }), EO.currentTarget.setPointerCapture(EO.pointerId))
          }), [ky, tO]),
          hy = (0, LO.useCallback)((OO => {
            if (!xO) return;
            OO.stopPropagation();
            const yO = jO.current;
            if (yO && !yO.didDrag) {
              const EO = OO.clientX - yO.startX,
                kO = OO.clientY - yO.startY;
              Math.hypot(EO, kO) > 5 && (yO.didDrag = !0)
            }
            const EO = "detail" === xO.track ? Ly(OO.clientX) : zy(OO.clientX);
            EO !== xO.previewTick && NO({
              ...xO,
              previewTick: EO
            })
          }), [xO, Ly, zy]),
          Vy = (0, LO.useCallback)((OO => {
            if (!xO) return;
            OO.stopPropagation();
            const yO = jO.current,
              EO = "detail" === xO.track ? Ly(OO.clientX) : zy(OO.clientX);
            yO && !yO.didDrag ? Hy(yO.fromTick, OO.currentTarget) : EO !== xO.fromTick && wO(xO.fromTick, EO), NO(null), jO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId)
          }), [xO, wO, Hy, Ly, zy]),
          ty = (0, LO.useCallback)((OO => {
            if (0 !== OO.button) return;
            YO(null), tO();
            const yO = Ly(OO.clientX);
            sO.current = {
              pointerId: OO.pointerId,
              startX: OO.clientX,
              startY: OO.clientY,
              startTick: yO,
              currentTick: yO,
              didSelect: !1
            }, aO(null), PO(null), OO.currentTarget.setPointerCapture(OO.pointerId)
          }), [tO, Ly]),
          gy = (0, LO.useCallback)((OO => {
            const yO = sO.current;
            if (!yO || yO.pointerId !== OO.pointerId) return;
            const EO = Ly(OO.clientX);
            if (yO.currentTick = EO, !yO.didSelect) {
              const EO = OO.clientX - yO.startX,
                kO = OO.clientY - yO.startY;
              if (Math.hypot(EO, kO) <= 5) return;
              yO.didSelect = !0
            }
            const kO = Math.min(yO.startTick, EO),
              LO = Math.max(yO.startTick, EO);
            aO({
              startTick: kO,
              endTick: LO
            })
          }), [Ly]),
          wy = (0, LO.useCallback)((OO => {
            const yO = sO.current;
            if (!yO || yO.pointerId !== OO.pointerId) return;
            if (sO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId), !yO.didSelect) return ky(), void Oy(yO.startTick, !0);
            const EO = Ly(OO.clientX),
              kO = Math.min(yO.startTick, EO),
              LO = Math.max(yO.startTick, EO),
              zO = {
                startTick: kO,
                endTick: LO
              };
            aO(zO);
            const nO = ZO.current;
            if (!nO) return;
            const dO = nO.getBoundingClientRect(),
              BO = bw(kO, AO, eO) / 100,
              HO = bw(LO, AO, eO) / 100,
              QO = dO.left + BO * dO.width,
              hO = dO.left + HO * dO.width;
            PO({
              ...zO,
              rect: new DOMRect(QO, dO.top, Math.max(hO - QO, 1), dO.height)
            })
          }), [ky, Oy, Ly, eO, AO]),
          by = (0, LO.useCallback)((OO => yO => {
            if (0 !== yO.button) return;
            yO.stopPropagation(), YO(null), ky(), tO(), oO.current = {
              pointerId: yO.pointerId,
              track: OO
            }, yO.currentTarget.setPointerCapture(yO.pointerId);
            const EO = "detail" === OO ? Ly(yO.clientX) : zy(yO.clientX);
            yy(EO, !1)
          }), [ky, tO, yy, Ly, zy]),
          Dy = (0, LO.useCallback)((OO => {
            const yO = oO.current;
            if (!yO || yO.pointerId !== OO.pointerId) return;
            OO.stopPropagation();
            const EO = "detail" === yO.track ? Ly(OO.clientX) : zy(OO.clientX);
            yy(EO, !1)
          }), [yy, Ly, zy]),
          Uy = (0, LO.useCallback)((OO => {
            const yO = oO.current;
            yO && yO.pointerId === OO.pointerId && (OO.stopPropagation(), oO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId), Ey())
          }), [Ey]),
          Ry = (0, LO.useCallback)((OO => {
            0 === OO.button && (ky(), tO(), iO.current = {
              pointerId: OO.pointerId
            }, OO.currentTarget.setPointerCapture(OO.pointerId), yy(zy(OO.clientX), !0))
          }), [ky, tO, yy, zy]),
          Ky = (0, LO.useCallback)((OO => {
            const yO = iO.current;
            yO && yO.pointerId === OO.pointerId && yy(zy(OO.clientX), !0)
          }), [yy, zy]),
          cy = (0, LO.useCallback)((OO => {
            const yO = iO.current;
            yO && yO.pointerId === OO.pointerId && (iO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId), Ey())
          }), [Ey]),
          Fy = (0, LO.useCallback)((OO => {
            const yO = Math.max(1, OO.endTick - OO.startTick + 1),
              EO = kO + 1,
              LO = EO / yO,
              zO = Math.max(1, Math.ceil(EO / LO)),
              nO = OO.startTick + Math.floor((zO - 1) / 2);
            pO.current = !0, mO.current = LO, qO(ww(nO, kO)), GO(LO), ky()
          }), [ky, kO, GO]),
          fy = (0, LO.useCallback)((OO => {
            RO(OO), ky()
          }), [ky, RO]),
          Gy = (0, LO.useCallback)((OO => {
            KO(OO), ky()
          }), [ky, KO]),
          Zy = (0, LO.useCallback)((OO => {
            cO(OO), ky()
          }), [ky, cO]),
          vy = (0, LO.useCallback)((() => {
            FO(), ky()
          }), [ky, FO]);
        (0, LO.useEffect)((() => {
          const OO = ZO.current;
          if (!OO) return () => {};
          const yO = yO => {
            yO.preventDefault();
            const EO = ww(Dw(Fw(yO.clientX, OO), AO, eO), kO),
              LO = yO.deltaY < 0 ? "in" : "out",
              zO = Kw(fO, LO);
            zO !== fO && (JO.current = !0, qO(EO), GO(zO))
          };
          return OO.addEventListener("wheel", yO, {
            passive: !1
          }), () => {
            OO.removeEventListener("wheel", yO)
          }
        }), [kO, GO, eO, AO, fO]);
        const Jy = bw(WO, AO, eO),
          py = fw(WO, kO),
          my = fw(AO, kO),
          jy = kO > 0 ? fw(eO, kO) : 100,
          sy = null !== HO,
          oy = null !== (yO = null === HO || void 0 === HO ? void 0 : HO.inTick) && void 0 !== yO ? yO : 0,
          iy = null !== (EO = null === HO || void 0 === HO ? void 0 : HO.outTick) && void 0 !== EO ? EO : kO,
          ly = fw(oy, kO),
          Ty = Math.max(fw(iy, kO) - ly, 0),
          uy = bw(Math.max(oy, AO), AO, eO),
          qy = bw(Math.min(iy, eO), AO, eO),
          xy = Math.max(qy - uy, 0),
          Ny = sy && iy >= AO && oy <= eO,
          Iy = bw(oy, AO, eO),
          Yy = bw(iy, AO, eO),
          Xy = sy && oy >= AO && oy <= eO,
          ay = sy && iy >= AO && iy <= eO,
          Cy = fw(oy, kO),
          Py = fw(iy, kO),
          ry = null !== XO && void 0 !== XO ? XO : CO ? {
            startTick: CO.startTick,
            endTick: CO.endTick
          } : null,
          Wy = ry ? bw(Math.max(ry.startTick, AO), AO, eO) : 0,
          Ay = ry ? bw(Math.min(ry.endTick, eO), AO, eO) : 0,
          ey = Math.max(Ay - Wy, 0),
          Sy = null !== ry && ry.endTick >= AO && ry.startTick <= eO,
          My = (0, LO.useMemo)((() => Gw(0, kO, dO)), [kO, dO]),
          OE = (0, LO.useMemo)((() => Gw(AO, eO, dO)), [AO, eO, dO]),
          yE = (0, LO.useMemo)((() => ny.filter((OO => OO >= AO && OO <= eO))), [ny, eO, AO]),
          EE = (0, LO.useCallback)(((OO, yO, EO) => {
            const LO = "detail" === yO ? bw(OO, AO, eO) : fw(OO, kO),
              zO = null !== xO && EO === xO.fromTick,
              dO = null !== IO && IO.xh === EO;
            return (0, QO.jsx)("button", {
              type: "button",
              className: nO()("ReplayTimelineCameraKeyframeMarker", "detail" === yO ? "Detail" : "Overview", {
                Dragging: zO,
                Selected: dO
              }),
              style: {
                left: `${LO}%`
              },
              onPointerDown: Qy(EO, yO),
              onPointerMove: hy,
              onPointerUp: Vy,
              onPointerCancel: Vy,
              "aria-label": `Camera keyframe at tick ${EO}`
            }, `cam-${yO}-${EO}`)
          }), [Qy, IO, Vy, xO, kO, hy, eO, AO]),
          kE = (0, LO.useCallback)((OO => xO && OO === xO.previewTick ? xO.fromTick : OO), [xO]);
        return kO <= 0 ? null : (0, QO.jsxs)("div", {
          className: "ReplayTimeline",
          children: [IO && dy && (0, Od.createPortal)((0, QO.jsx)(Nw, {
            keyframe: dy,
            anchor: IO,
            hasOutgoingSegment: By,
            onClose: () => {
              YO(null)
            },
            onApply: bO,
            onDelete: DO,
            onUseCurrentCamera: UO
          }), document.body), CO && (0, Od.createPortal)((0, QO.jsx)(Iw, {
            anchor: CO,
            hasPlaybackMark: sy,
            onClose: ky,
            onMark: fy,
            onZoom: Fy,
            onCrop: Gy,
            onDeleteKeyframes: Zy,
            onClearMark: vy
          }), document.body), (0, QO.jsxs)("div", {
            className: nO()("ReplayTimelineOverviewSection", {
              Hidden: fO <= 1
            }),
            children: [(0, QO.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, QO.jsxs)("div", {
              ref: vO,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Ry,
              onPointerMove: Ky,
              onPointerUp: cy,
              onPointerCancel: cy,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": kO,
              "aria-valuenow": WO,
              tabIndex: 0,
              children: [My.map((OO => {
                const yO = fw(OO, kO);
                return (0, QO.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${yO}%`
                  }
                }, OO)
              })), sy && (0, QO.jsxs)(QO.Fragment, {
                children: [(0, QO.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${ly}%`,
                    width: `${Ty}%`
                  }
                }), (0, QO.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${Cy}%`
                  },
                  "aria-hidden": !0
                }), (0, QO.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${Py}%`
                  },
                  "aria-hidden": !0
                })]
              }), ny.map((OO => EE(OO, "overview", kE(OO)))), (0, QO.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${my}%`,
                  width: `${Math.max(jy-my,.5)}%`
                }
              }), (0, QO.jsx)("button", {
                type: "button",
                className: nO()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== lO
                }),
                style: {
                  left: `${py}%`
                },
                onPointerDown: by("overview"),
                onPointerMove: Dy,
                onPointerUp: Uy,
                onPointerCancel: Uy,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, QO.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, QO.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, QO.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), hO && (0, QO.jsx)(Pw, {
                moments: hO
              }), (0, QO.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [Uw(AO, dO), " \u2013 ", Uw(eO, dO), fO > 1 && (0, QO.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: Rw(fO)
                })]
              })]
            }), (0, QO.jsxs)("div", {
              ref: ZO,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: ty,
              onPointerMove: gy,
              onPointerUp: wy,
              onPointerCancel: wy,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": AO,
              "aria-valuemax": eO,
              "aria-valuenow": WO,
              tabIndex: 0,
              children: [OE.map((OO => {
                const yO = bw(OO, AO, eO);
                return (0, QO.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${yO}%`
                  }
                }, OO)
              })), Ny && (0, QO.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${uy}%`,
                  width: `${xy}%`
                }
              }), Xy && (0, QO.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${Iy}%`
                },
                "aria-label": `Play range start at tick ${oy}`
              }), ay && (0, QO.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Yy}%`
                },
                "aria-label": `Play range end at tick ${iy}`
              }), Sy && ry && (0, QO.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Wy}%`,
                  width: `${ey}%`
                }
              }), hO && (0, QO.jsx)(Cw, {
                moments: hO,
                viewStart: AO,
                viewEnd: eO,
                QV: dO,
                onSeekMoment: MO
              }), yE.map((OO => EE(OO, "detail", kE(OO)))), (0, QO.jsx)("button", {
                type: "button",
                className: nO()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== lO
                }),
                style: {
                  left: `${Jy}%`
                },
                onPointerDown: by("detail"),
                onPointerMove: Dy,
                onPointerUp: Uy,
                onPointerCancel: Uy,
                "aria-label": "Scrub playhead"
              })]
            }), (0, QO.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, QO.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var Ww = EO(38392);
    const Aw = (0, LO.memo)((function(OO) {
      let {
        enabled: yO
      } = OO;
      const EO = (0, LO.useRef)(!1),
        kO = (0, LO.useRef)(null),
        [zO, dO] = (0, LO.useState)(!1),
        BO = (0, LO.useCallback)((OO => {
          yO && 0 === OO.button && (EO.current = !0, dO(!0), kO.current = {
            x: OO.clientX,
            y: OO.clientY
          }, OO.currentTarget.setPointerCapture(OO.pointerId))
        }), [yO]),
        HO = (0, LO.useCallback)((OO => {
          if (!yO || !EO.current || !kO.current) return;
          const LO = OO.clientX - kO.current.x,
            zO = OO.clientY - kO.current.y;
          kO.current = {
            x: OO.clientX,
            y: OO.clientY
          }, gO.gameBridge.send("dragReplayCamera", {
            dx: LO,
            dy: zO
          })
        }), [yO]),
        hO = (0, LO.useCallback)((OO => {
          EO.current && (EO.current = !1, dO(!1), kO.current = null, OO.currentTarget.releasePointerCapture(OO.pointerId))
        }), []);
      return yO ? (0, QO.jsx)("div", {
        className: nO()("ReplayViewerCameraDragSurface", {
          Dragging: zO
        }),
        onPointerDown: BO,
        onPointerMove: HO,
        onPointerUp: hO,
        onPointerCancel: hO,
        "aria-hidden": !0
      }) : null
    }));
    var ew = EO(6726),
      Sw = EO(6723),
      Mw = EO(6302);
    const Ob = (0, LO.memo)((function(OO) {
        var yO, EO, kO;
        let {
          anchorRect: zO,
          anchorRef: dO,
          onClose: HO
        } = OO;
        const hO = (0, LO.useRef)(null),
          VO = uw(hO, zO),
          [tO, gO] = (0, LO.useState)(Sw.e),
          wO = (0, LO.useMemo)((() => Object.values(tO).every((OO => OO))), [tO]);
        (0, BO.g)("replayViewer|uiVisibilityChanged", (() => {
          gO((0, Sw.e)())
        })), qw(hO, HO, dO);
        const bO = (0, LO.useCallback)(((OO, yO) => {
            (0, Sw.j)(OO, yO), gO((0, Sw.e)())
          }), []),
          DO = (0, LO.useCallback)((OO => {
            for (const {
                group: yO
              }
              of ew.f)(0, Sw.j)(yO, OO);
            gO((0, Sw.e)())
          }), []),
          UO = Tw(zO);
        return (0, Od.createPortal)((0, QO.jsxs)(fL.b, {
          level: 3,
          ref: hO,
          className: nO()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (yO = null === VO || void 0 === VO ? void 0 : VO.placeBelow) && void 0 !== yO && yO,
            Positioned: null !== VO
          }),
          style: {
            left: `${null!==(EO=null===VO||void 0===VO?void 0:VO.left)&&void 0!==EO?EO:UO.left}px`,
            top: `${null!==(kO=null===VO||void 0===VO?void 0:VO.top)&&void 0!==kO?kO:UO.top}px`
          },
          onPointerDown: OO => {
            OO.stopPropagation()
          },
          children: [(0, QO.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, QO.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, QO.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, QO.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, QO.jsx)(Mw.d, {
                checked: wO,
                onChange: OO => {
                  DO(OO.target.checked)
                }
              }), (0, QO.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), ew.f.map((OO => {
              let {
                group: yO,
                label: EO
              } = OO;
              return (0, QO.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, QO.jsx)(Mw.d, {
                  checked: tO[yO],
                  onChange: OO => {
                    bO(yO, OO.target.checked)
                  }
                }), (0, QO.jsx)("span", {
                  children: EO
                })]
              }, yO)
            }))]
          })]
        }), document.body)
      })),
      yb = (0, LO.memo)((function(OO) {
        let {
          disabled: yO
        } = OO;
        const EO = (0, LO.useRef)(null),
          [kO, zO] = (0, LO.useState)(!1),
          [nO, dO] = (0, LO.useState)(null),
          BO = (0, LO.useCallback)((() => {
            EO.current && (dO(EO.current.getBoundingClientRect()), zO((OO => !OO)))
          }), []),
          HO = (0, LO.useCallback)((() => {
            zO(!1)
          }), []);
        return (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsx)("div", {
            ref: EO,
            children: (0, QO.jsx)(ZL.d, {
              className: "ReplayViewerActionButton",
              onClick: BO,
              disabled: yO,
              children: (0, QO.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), kO && nO && (0, QO.jsx)(Ob, {
            anchorRect: nO,
            anchorRef: EO,
            onClose: HO
          })]
        })
      })),
      Eb = ["freeCamUp", "freeCamDown"];

    function kb(OO, yO) {
      gO.gameBridge.send("holdReplayFreecamVertical", {
        action: OO,
        held: yO
      })
    }
    const Lb = (0, LO.memo)((function() {
      (0, LO.useEffect)((() => () => {
        ! function() {
          gO.gameBridge.send("moveReplayFreecam", null);
          for (const OO of Eb) kb(OO, !1)
        }()
      }), []);
      const OO = (0, LO.useCallback)((OO => {
          gO.gameBridge.send("moveReplayFreecam", OO)
        }), []),
        yO = (0, LO.useCallback)((OO => ({
          onTouchStart: yO => {
            yO.preventDefault(), yO.stopPropagation(), kb(OO, !0)
          },
          onTouchEnd: yO => {
            yO.preventDefault(), yO.stopPropagation(), kb(OO, !1)
          },
          onTouchCancel: yO => {
            yO.preventDefault(), yO.stopPropagation(), kb(OO, !1)
          }
        })), []);
      return (0, QO.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, QO.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, QO.jsx)(bk, {
            onMove: OO,
            mode: "pinned"
          })
        }), (0, QO.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, QO.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...yO("freeCamUp"),
            children: (0, QO.jsx)(uO.c, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, QO.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...yO("freeCamDown"),
            children: (0, QO.jsx)(uO.c, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var zb = EO(5651),
      nb = EO(38409),
      db = EO(38386),
      Bb = EO(38400),
      Hb = EO(38404);
    const Qb = [],
      hb = (0, LO.memo)((function() {
        const OO = (0, oy.l)(),
          {
            gameState: yO
          } = (0, KO.r)(["gameState"]),
          EO = "inGame" === yO;
        return (0, WO.c)("replayViewerRequested", (OO => {
          (0, oy.k)("toggle" === OO ? !(0, oy.g)() : "open" === OO)
        })), (0, LO.useEffect)((() => {
          if (!EO) return;
          const OO = (0, tw.j)();
          (0, Vw.h)().then((yO => null !== yO ? ((0, oy.k)(!0), (0, Ww.h)(yO.bytes, yO.source)) : null === OO ? void 0 : (0, db.e)(OO))).catch((OO => {
            (0, oy.k)(!0), (0, nb.g)(OO)
          }))
        }), [EO]), OO ? (0, QO.jsx)(Vb, {}) : null
      })),
      Vb = (0, LO.memo)((function() {
        var OO, yO, EO, kO, zO, dO, BO, HO, hO, VO, tO, wO, bO;
        const DO = LO.useRef(null),
          [UO, RO] = (0, LO.useState)(1),
          [cO, FO] = (0, LO.useState)(null),
          [fO, GO] = (0, LO.useState)(!1),
          {
            isTouchScreen: ZO
          } = (0, KO.r)(["isTouchScreen"]),
          vO = (0, WO.k)("replay"),
          JO = (0, WO.k)("replayEdits"),
          pO = null !== vO,
          mO = null !== (OO = null === vO || void 0 === vO ? void 0 : vO.xh) && void 0 !== OO ? OO : 0,
          jO = null !== (yO = null === vO || void 0 === vO ? void 0 : vO.totalTicks) && void 0 !== yO ? yO : 0,
          sO = Math.max(0, jO - 1),
          oO = null !== (EO = null === vO || void 0 === vO ? void 0 : vO.playing) && void 0 !== EO && EO,
          iO = null !== (kO = null === vO || void 0 === vO ? void 0 : vO.speed) && void 0 !== kO ? kO : 1,
          lO = null !== (zO = null === vO || void 0 === vO ? void 0 : vO.QV) && void 0 !== zO ? zO : 20,
          qO = null !== cO && void 0 !== cO ? cO : mO,
          xO = null !== (dO = null === vO || void 0 === vO ? void 0 : vO.freecam) && void 0 !== dO && dO,
          NO = null !== (BO = null === vO || void 0 === vO ? void 0 : vO.cameraMode) && void 0 !== BO ? BO : "recording",
          IO = null !== (HO = null === JO || void 0 === JO ? void 0 : JO.cameraKeyframes) && void 0 !== HO ? HO : Qb,
          YO = null !== (hO = null === JO || void 0 === JO ? void 0 : JO.playbackMark) && void 0 !== hO ? hO : null,
          XO = (0, Ww.i)(null !== (VO = null === vO || void 0 === vO ? void 0 : vO.id) && void 0 !== VO ? VO : null),
          aO = null !== (tO = null === JO || void 0 === JO ? void 0 : JO.fileName) && void 0 !== tO ? tO : null,
          CO = null !== (wO = null === JO || void 0 === JO ? void 0 : JO.unsavedChanges) && void 0 !== wO && wO,
          PO = null !== (bO = null === JO || void 0 === JO ? void 0 : JO.suggestSaveAs) && void 0 !== bO && bO,
          rO = (0, WO.k)("replayVideoExporting"),
          AO = !rO && pO && ("freecam" === NO || ("recording" === NO || "keyframe" === NO) && !oO),
          eO = ZO && pO && "freecam" === NO && !rO && !fO;
        (0, BE.b)(!0, !0, "ReplayViewerOverlay"), (0, LO.useEffect)((() => {
          gO.gameBridge.send("syncReplayCameraMode", null)
        }), [xO]);
        const SO = (0, LO.useCallback)(((OO, yO) => {
            gO.gameBridge.send("seekReplay", {
              xh: OO,
              ignorePlaybackMark: null === yO || void 0 === yO ? void 0 : yO.ignorePlaybackMark
            })
          }), []),
          MO = (0, LO.useCallback)((() => {
            gO.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Oy = (0, LO.useCallback)(((OO, yO) => {
            gO.gameBridge.send("moveReplayCameraKeyframe", {
              from: OO,
              to: yO
            })
          }), []),
          yy = (0, LO.useCallback)((OO => {
            gO.gameBridge.send("setReplayCameraKeyframe", OO)
          }), []),
          Ey = (0, LO.useCallback)((OO => {
            gO.gameBridge.send("deleteReplayCameraKeyframes", {
              start: OO,
              end: OO
            })
          }), []),
          ky = (0, LO.useCallback)((OO => {
            gO.gameBridge.send("deleteReplayCameraKeyframes", {
              start: OO.startTick,
              end: OO.endTick
            })
          }), []),
          Ly = (0, LO.useCallback)((() => gO.gameBridge.lookup("replayCamera", null)), []),
          zy = (0, LO.useCallback)((OO => {
            FO(OO)
          }), []),
          ny = (0, LO.useCallback)((OO => {
            gO.gameBridge.send("setReplayPlaybackMark", {
              inTick: OO.startTick,
              outTick: OO.endTick
            })
          }), []),
          dy = (0, LO.useCallback)((() => {
            gO.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          By = (0, LO.useCallback)((OO => {
            const yO = gO.gameBridge.latest("replay");
            if (null === yO || OO.endTick <= OO.startTick) return;
            const EO = OO.startTick,
              kO = OO.endTick;
            lk.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              destructive: !0,
              cancelText: "Cancel"
            }).getResult().then((OO => {
              var LO;
              if (!0 !== OO) return;
              if ((null === (LO = gO.gameBridge.latest("replay")) || void 0 === LO ? void 0 : LO.id) !== yO.id) return;
              gO.gameBridge.send("cropReplay", {
                start: EO,
                end: kO
              }) && ((0, Ww.e)(yO.id, EO, kO), FO(null), RO(1))
            }))
          }), []),
          Hy = (0, LO.useCallback)(((OO, yO) => {
            RO(1), FO(null), (0, Ww.h)(OO, yO).catch(nb.g)
          }), []),
          Qy = (0, LO.useCallback)(((OO, yO) => {
            (0, Bb.c)().then((EO => {
              EO && Hy(OO, yO)
            }))
          }), [Hy]),
          hy = (0, LO.useCallback)((OO => {
            var yO;
            const EO = null === (yO = OO.target.files) || void 0 === yO ? void 0 : yO[0];
            if (OO.target.value = "", !EO) return;
            const kO = new FileReader;
            kO.onload = () => {
              Qy(new Uint8Array(kO.result), {
                fileName: EO.name
              })
            }, kO.onerror = () => {
              (0, nb.g)(kO.error)
            }, kO.readAsArrayBuffer(EO)
          }), [Qy]),
          Vy = (0, LO.useCallback)((() => {
            const OO = () => {
              null !== DO.current && (0, zb.f)(DO.current)
            };
            zw() ? async function() {
              try {
                const [OO] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [Lw]
                }), yO = await OO.getFile();
                return {
                  handle: OO,
                  bytes: new Uint8Array(await yO.arrayBuffer())
                }
              } catch (OO) {
                if (nw(OO)) return null;
                throw OO
              }
            }().then((OO => {
              OO && Qy(OO.bytes, {
                fileHandle: OO.handle
              })
            })).catch((yO => {
              console.error(yO), lk.NotificationProvider.showPromptPopup({
                title: nb.e,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((yO => {
                !0 === yO && OO()
              }))
            })): OO()
          }), [Qy]),
          ty = (0, LO.useCallback)((async function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let yO;
            try {
              yO = await hw(OO, {
                files: (0, FV.e)(),
                pickerSupported: zw,
                chooseFile: dw,
                write: Bw,
                downloadSupported: GV.j,
                download: GV.k,
                onFallback: console.error
              })
            } catch (EO) {
              return void(0, nb.k)("Failed to save recording", EO)
            }
            "written" !== yO && "downloaded" !== yO || (() => {
              const OO = lk.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                OO.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          gy = (0, LO.useCallback)((OO => {
            gO.gameBridge.send("replayAction", OO)
          }), []),
          wy = (0, LO.useCallback)((OO => {
            RO((yO => Kw(yO, OO)))
          }), []),
          by = (0, LO.useCallback)((OO => {
            if (!gO.gameBridge.latest("replayVideoExporting")) switch (OO) {
              case "replayLoad":
                Vy();
                break;
              case "replaySave":
                ty(!1);
                break;
              case "replaySaveAs":
                ty(!0);
                break;
              case "replayTimelineZoomIn":
                wy("in");
                break;
              case "replayTimelineZoomOut":
                wy("out")
            }
          }), [Vy, ty, wy]);
        (0, WO.c)("replayUiActionRequested", by);
        const Dy = (0, LO.useCallback)((OO => {
            gO.gameBridge.send("setReplayCameraMode", OO)
          }), []),
          Uy = pO ? ZL.d : ZL.j,
          Ry = CO && !PO ? ZL.j : ZL.d,
          Ky = CO && PO ? ZL.j : ZL.d;
        return (0, QO.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, QO.jsx)(Aw, {
            enabled: AO
          }), eO && (0, QO.jsx)(Lb, {}), (0, QO.jsx)("input", {
            ref: DO,
            type: "file",
            accept: GV.e,
            className: "ReplayViewerFileInput",
            onChange: hy
          }), (0, QO.jsxs)("div", {
            className: nO()("ReplayViewerBar", {
              Collapsed: fO
            }),
            children: [(0, QO.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                fO ? GO(!1) : pO ? GO(!0) : (0, oy.d)()
              },
              "aria-expanded": !fO,
              "aria-label": fO ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, QO.jsx)(uO.c, {
                name: fO ? "angle-up" : "angle-down"
              })
            }), !fO && (0, QO.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [pO && jO > 0 && (0, QO.jsx)(rw, {
                maxTick: sO,
                displayTick: qO,
                QV: lO,
                cameraKeyframes: IO,
                playbackMark: YO,
                moments: XO,
                onSeek: SO,
                onPause: MO,
                onScrubTickChange: zy,
                onMoveCameraKeyframe: Oy,
                onUpdateCameraKeyframe: yy,
                onDeleteCameraKeyframe: Ey,
                onUseCurrentCamera: Ly,
                onMarkRange: ny,
                onCropRange: By,
                onDeleteKeyframesInRange: ky,
                onClearMark: dy,
                zoomLevel: UO,
                onZoomLevelChange: RO
              }, sO), (0, QO.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, QO.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, QO.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [pO && (0, QO.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== aO && void 0 !== aO ? aO : "Unsaved recording", CO ? " *" : ""]
                    }), (0, QO.jsxs)(Uy, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        by("replayLoad")
                      },
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, QO.jsxs)(ZL.d, {
                      className: "ReplayViewerActionButton",
                      onClick: oy.d,
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, QO.jsxs)(Ry, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        by("replaySave")
                      },
                      disabled: !pO,
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, QO.jsxs)(ZL.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gO.gameBridge.send("leaveGame", {
                          reloadPath: (0, Hb.f)()
                        })
                      },
                      disabled: !pO,
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, QO.jsxs)(Ky, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        by("replaySaveAs")
                      },
                      disabled: !pO,
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, QO.jsxs)(ZL.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gO.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !pO || 0 === jO || rO,
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, QO.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, QO.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, QO.jsx)(eh.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, QO.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, QO.jsx)(TO.g, {
                        tooltipInner: (0, QO.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, QO.jsxs)(ZL.X, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === NO,
                          onClick: () => {
                            Dy("recording")
                          },
                          disabled: !pO,
                          children: ["Recorded ", (0, QO.jsx)(uO.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, QO.jsx)(TO.g, {
                        tooltipInner: (0, QO.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, QO.jsxs)(ZL.X, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === NO,
                          onClick: () => {
                            Dy("freecam")
                          },
                          disabled: !pO,
                          children: ["Free ", (0, QO.jsx)(uO.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, QO.jsx)(TO.g, {
                        tooltipInner: (0, QO.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, QO.jsxs)(ZL.X, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === NO,
                          onClick: () => {
                            Dy("keyframe")
                          },
                          disabled: !pO,
                          children: ["Preview ", (0, QO.jsx)(uO.c, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, QO.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, QO.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, QO.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: Uw(qO, lO)
                      }), (0, QO.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, QO.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: Uw(sO, lO)
                      })]
                    }), (0, QO.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", qO, " / ", sO]
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, QO.jsxs)(ZL.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        gy("replaySkipBack")
                      },
                      disabled: !pO,
                      children: [(0, QO.jsxs)("span", {
                        children: [" ", (0, QO.jsx)(uO.c, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, QO.jsx)(eh.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, QO.jsxs)(ZL.j, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        gO.gameBridge.send("setReplayPlaying", !oO)
                      },
                      disabled: !pO,
                      children: [(0, QO.jsxs)("span", {
                        children: [" ", oO ? (0, QO.jsx)(uO.c, {
                          name: "pause"
                        }) : (0, QO.jsx)(uO.c, {
                          name: "play"
                        }), " "]
                      }), (0, QO.jsx)(eh.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, QO.jsxs)(ZL.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        gy("replaySkipForward")
                      },
                      disabled: !pO,
                      children: [(0, QO.jsxs)("span", {
                        children: [" ", (0, QO.jsx)(uO.c, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, QO.jsx)(eh.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, QO.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, QO.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, QO.jsxs)(ZL.j, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        gy("replayRecordKeyframe")
                      },
                      disabled: !pO,
                      children: [(0, QO.jsx)(eh.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, QO.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, QO.jsx)(yb, {
                      disabled: !pO
                    }), YO && (0, QO.jsx)(ZL.X, {
                      className: "ReplayViewerActionButton",
                      onClick: dy,
                      disabled: !pO,
                      children: (0, QO.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, QO.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, QO.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, QO.jsx)(ZL.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          gy("replaySpeedDown")
                        },
                        disabled: !pO || (0, fV.g)(iO),
                        children: (0, QO.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, QO.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [iO, "\xd7"]
                      }), (0, QO.jsx)(ZL.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          gy("replaySpeedUp")
                        },
                        disabled: !pO || (0, fV.e)(iO),
                        children: (0, QO.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, QO.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, QO.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, QO.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, QO.jsxs)(ZL.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          by("replayTimelineZoomOut")
                        },
                        disabled: !pO || UO <= gw[0],
                        children: [(0, QO.jsx)("span", {
                          children: " \u2212 "
                        }), (0, QO.jsx)(eh.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, QO.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: Rw(UO)
                      }), (0, QO.jsxs)(ZL.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          by("replayTimelineZoomIn")
                        },
                        disabled: !pO || UO >= gw[gw.length - 1],
                        children: [(0, QO.jsx)("span", {
                          children: " + "
                        }), (0, QO.jsx)(eh.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, QO.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !pO && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var tb = EO(1611);

    function gb() {
      const [, OO] = (0, LO.useState)(0);
      return (0, BO.g)("replayViewer|uiVisibilityChanged", (() => {
          OO((OO => OO + 1))
        })), (0, BO.g)("replayViewer|replayLoaded", (() => {
          OO((OO => OO + 1))
        })),
        function() {
          if (!(0, tb.f)()) return {};
          const OO = {
              [ew.c]: "true"
            },
            yO = (0, Sw.e)();
          for (const {
              group: EO,
              dataAttr: kO
            }
            of ew.f) kO && !yO[EO] && (OO[kO] = "true");
          return OO
        }()
    }
    var wb = EO(38018),
      bb = EO(11625);
    const Db = new Set(Object.values(PO.o));

    function Ub(OO) {
      gO.gameBridge.send("pressCustomButton", {
        id: OO,
        down: !0
      }), gO.gameBridge.send("pressCustomButton", {
        id: OO,
        down: !1
      })
    }
    var Rb = EO(11609);
    const Kb = (0, LO.memo)((function() {
      var OO, yO, EO;
      const kO = (0, cO.k)("customButtons");
      (0, LO.useEffect)((() => kO ? (gO.gameBridge.send("bindCustomButtonKeys", kO.filter(bb.e).map((OO => {
        let {
          id: yO,
          keycode: EO
        } = OO;
        return {
          id: yO,
          keycode: EO
        }
      }))), () => {
        gO.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [kO]);
      const zO = (0, aO.c)(),
        nO = null !== (OO = null === kO || void 0 === kO ? void 0 : kO.filter((OO => {
          return (0, bb.e)(OO) && !(zO && (yO = OO.id, Db.has(yO)));
          var yO
        }))) && void 0 !== OO ? OO : [],
        dO = (0, Rb.l)(),
        BO = null !== (yO = null === (EO = (0, gE.d)()) || void 0 === EO ? void 0 : EO.hideButtonHints) && void 0 !== yO && yO,
        HO = "customButton" !== (null === dO || void 0 === dO ? void 0 : dO.kind) || BO ? null : dO.id,
        hO = nO.length > 0,
        VO = (0, LO.useRef)(null);
      return (0, LO.useLayoutEffect)((() => {
        if (!hO) return () => {};
        const OO = VO.current,
          yO = OO.closest(".InGameUi"),
          EO = () => {
            yO.style.setProperty("--custom-buttons-top", `${OO.offsetTop}px`)
          };
        EO();
        const kO = new ResizeObserver(EO);
        return kO.observe(OO), kO.observe(OO.parentElement), () => {
          kO.disconnect(), yO.style.removeProperty("--custom-buttons-top")
        }
      }), [hO]), (0, QO.jsx)("div", {
        ref: VO,
        className: "" + ((0, HE.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: nO.map((OO => {
          var yO, EO;
          return (0, QO.jsx)(cb, {
            button: OO,
            padGlyph: OO.id === HO && null !== (yO = null === (EO = (0, ey.h)()) || void 0 === EO ? void 0 : EO.getBoundButton("actionButton")) && void 0 !== yO ? yO : null
          }, OO.id)
        }))
      })
    }));

    function cb(OO) {
      let {
        button: yO,
        padGlyph: EO
      } = OO;
      const kO = (0, LO.useRef)(null),
        zO = () => {
          null !== kO.current && (kO.current = null, gO.gameBridge.send("pressCustomButton", {
            id: yO.id,
            down: !1
          }))
        };
      (0, LO.useEffect)((() => zO), []);
      const nO = (0, Fk.e)(zO, {
          pressesOnPointerDown: !0
        }),
        dO = OO => {
          kO.current === OO.pointerId && zO()
        };
      return (0, QO.jsxs)("div", {
        className: "CustomIcon",
        ...nO,
        onLostPointerCapture: dO,
        children: [(0, QO.jsx)(YO.e, {
          icon: yO.icon,
          keyboardHint: (0, bb.c)(yO.keycode),
          padGlyph: EO,
          onPointerDown: OO => {
            try {
              OO.currentTarget.setPointerCapture(OO.pointerId)
            } catch {
              return
            }
            null === kO.current && gO.gameBridge.send("pressCustomButton", {
              id: yO.id,
              down: !0
            }), kO.current = OO.pointerId
          },
          onPointerUp: dO,
          onPointerCancel: dO,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), yO.description && (0, QO.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: yO.description
        })]
      })
    }
    const Fb = {
        [PO.o.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [PO.o.next]: "sessionBasedGame:spectatorNextPlayer",
        [PO.o.swapView]: "sessionBasedGame:spectatorSwapView",
        [PO.o.flyFree]: "sessionBasedGame:spectatorFreecam",
        [PO.o.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [PO.o.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      fb = new Set([PO.o.previous, PO.o.next, PO.o.swapView]);

    function Gb(OO, yO) {
      return [...document.querySelectorAll(OO)].flatMap((OO => {
        const EO = OO.getBoundingClientRect();
        return EO.width > 0 && yO(EO) && "hidden" !== getComputedStyle(OO).visibility ? [EO] : []
      }))
    }

    function Zb(OO) {
      return null === OO.watching ? "flying" : OO.close ? "close" : "chase"
    }
    const vb = (0, LO.memo)((function() {
        const OO = (0, cO.k)("_spectatorHud"),
          {
            t: yO
          } = (0, fO.B)();
        return OO ? (0, QO.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Zb(OO),
          children: (0, QO.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, QO.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, QO.jsx)(uO.c, {
                name: "eye"
              }), yO("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Jb = (0, LO.memo)((function() {
        const OO = (0, cO.k)("_spectatorHud"),
          yO = (0, cO.k)("customButtons"),
          {
            t: EO
          } = (0, fO.B)();
        if (!OO) return null;
        const kO = (null !== yO && void 0 !== yO ? yO : []).filter((OO => void 0 !== Fb[OO.id]));
        return 0 === kO.length ? null : (0, QO.jsx)(pb, {
          children: kO.map((OO => (0, QO.jsx)(mb, {
            button: OO,
            label: EO(Fb[OO.id])
          }, OO.id)))
        })
      }));

    function pb(OO) {
      let {
        children: yO
      } = OO;
      const EO = (0, LO.useRef)(null),
        {
          isTouchScreen: kO
        } = (0, KO.r)(["isTouchScreen"]),
        zO = (0, LO.useRef)(null);
      return (0, BO.g)(wy.e, (() => {
        var OO;
        null === (OO = zO.current) || void 0 === OO || OO.call(zO)
      })), (0, LO.useLayoutEffect)((() => {
        const OO = EO.current;
        if (!kO || !OO) return;
        const yO = () => {
          OO.style.removeProperty("translate");
          const yO = OO.getBoundingClientRect(),
            EO = Gb(".JoystickBase, .TouchSprintHit", (OO => OO.left < yO.right && OO.right > yO.left && OO.bottom > yO.top)).map((OO => OO.top)),
            kO = (0, wy.o)(yO.left, yO.right, -1 / 0);
          null !== kO && EO.push(kO);
          let LO = 0 === EO.length ? 0 : yO.bottom + 6 - Math.min(...EO);
          for (let OO = 0; LO > 0 && OO < 3; OO++) {
            const OO = yO.top - LO,
              EO = yO.bottom - LO,
              kO = Gb(".Joystick.Resting .JoystickBase, .TouchSprintHit", (kO => kO.left < yO.right && kO.right > yO.left && kO.top < EO + 6 && kO.bottom > OO)).map((OO => OO.top));
            if (0 === kO.length) break;
            LO = yO.bottom + 6 - Math.min(...kO)
          }
          LO > 0 && OO.style.setProperty("translate", `0 ${-Math.ceil(LO)}px`)
        };
        zO.current = yO, yO();
        const LO = new ResizeObserver(yO);
        return LO.observe(OO), LO.observe(OO.parentElement), window.addEventListener("resize", yO), () => {
          zO.current = null, LO.disconnect(), window.removeEventListener("resize", yO), OO.style.removeProperty("translate")
        }
      }), [kO]), (0, QO.jsx)("div", {
        ref: EO,
        className: "SpectatorControlsBar",
        children: yO
      })
    }

    function mb(OO) {
      let {
        button: yO,
        label: EO
      } = OO;
      const kO = yO.id === PO.o.playAgain,
        LO = fb.has(yO.id),
        zO = kO ? ZL.j : ZL.d,
        dO = (0, bb.c)(yO.keycode);
      return (0, QO.jsx)(zO, {
        className: nO()("SpectatorButton", {
          SpectatorIconButton: LO,
          SpectatorPlayAgain: kO
        }),
        onClick: () => {
          Ub(yO.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: LO ? EO : void 0,
        title: LO ? void 0 === dO ? EO : `${EO} (${dO})` : void 0,
        children: (0, QO.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, QO.jsx)(uO.c, {
            name: yO.icon
          }), !LO && (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: EO
            }), (0, QO.jsx)(eh.c, {
              className: "SpectatorButtonKey",
              keyCode: yO.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var jb = EO(41670),
      sb = EO(1069);

    function ob(OO) {
      const yO = KO.e.get("clientEscMenuOptions");
      return "mouse" === OO ? yO.mouseSensitivity : (0, sb.n)(yO)
    }
    const ib = (0, LO.memo)((function() {
      const OO = (0, cO.k)("_spectatorHud");
      return OO && null !== OO.watching ? (0, QO.jsx)(lb, {}) : null
    }));

    function lb() {
      const OO = (0, LO.useRef)(null);
      return (0, LO.useEffect)((() => {
        const yO = OO.current,
          EO = (0, DE.q)(yO);
        let kO = null;
        const LO = OO => {
            if (null !== kO && kO.pointerId !== OO.pointerId) return;
            const EO = 0 === OO.button || 2 === OO.button && "mouse" === OO.pointerType;
            if (kO = EO ? {
                pointerId: OO.pointerId,
                button: OO.button,
                x: OO.clientX,
                y: OO.clientY,
                dragging: !1,
                lastX: OO.clientX,
                lastY: OO.clientY,
                sensitivity: ob(OO.pointerType)
              } : null, null !== kO) try {
              yO.setPointerCapture(OO.pointerId)
            } catch {}
          },
          zO = (OO, yO) => {
            if (OO.dragging)(0, jb.f)(yO.clientX - OO.lastX, yO.clientY - OO.lastY, OO.sensitivity);
            else {
              if (Math.hypot(yO.clientX - OO.x, yO.clientY - OO.y) <= 12) return;
              OO.dragging = !0
            }
            OO.lastX = yO.clientX, OO.lastY = yO.clientY
          },
          nO = OO => {
            var yO;
            (null === (yO = kO) || void 0 === yO ? void 0 : yO.pointerId) === OO.pointerId && zO(kO, OO)
          },
          dO = OO => {
            var yO;
            if ((null === (yO = kO) || void 0 === yO ? void 0 : yO.pointerId) !== OO.pointerId) return;
            const EO = kO;
            kO = null, EO.dragging ? zO(EO, OO) : EO.button === OO.button && Math.hypot(OO.clientX - EO.x, OO.clientY - EO.y) <= 12 && Ub(2 === EO.button ? PO.o.previous : PO.o.view)
          },
          BO = OO => {
            var yO;
            (null === (yO = kO) || void 0 === yO ? void 0 : yO.pointerId) === OO.pointerId && (kO = null)
          };
        return yO.addEventListener("pointerdown", LO), yO.addEventListener("pointermove", nO), yO.addEventListener("pointerup", dO), yO.addEventListener("pointercancel", BO), yO.addEventListener("lostpointercapture", BO), () => {
          EO(), yO.removeEventListener("pointerdown", LO), yO.removeEventListener("pointermove", nO), yO.removeEventListener("pointerup", dO), yO.removeEventListener("pointercancel", BO), yO.removeEventListener("lostpointercapture", BO), (0, jb.j)()
        }
      }), []), (0, QO.jsx)("div", {
        ref: OO,
        className: "SpectatorViewCatcher"
      })
    }
    var Tb = EO(4060);
    const ub = function(OO) {
        const yO = new URLSearchParams(OO).get("prepaint");
        return "zero" === yO || "near" === yO || "off" === yO ? yO : null
      }("undefined" === typeof window ? "" : window.location.search),
      qb = (xb = ub, Nb = yd.c.prepaint_near_v1, "off" === xb ? null : null !== xb && void 0 !== xb ? xb : "near" === Nb ? "near" : null);
    var xb, Nb;

    function Ib(OO) {
      null !== ub && "off" !== ub && console.log(`[prepaint] ${OO} at ${Math.round(performance.now())} ms`)
    }
    var Yb = EO(41679),
      Xb = EO(11716);

    function ab(OO) {
      return function(OO) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return OO("hidden"), () => {};
        let yO, EO = !1;
        const kO = kO => {
            EO || (EO = !0, cancelAnimationFrame(LO), clearTimeout(yO), clearTimeout(zO), OO(kO))
          },
          LO = requestAnimationFrame((() => {
            yO = setTimeout((() => {
              kO("frame")
            }), 0)
          })),
          zO = setTimeout((() => {
            kO("backstop")
          }), 1e3);
        return () => {
          EO = !0, cancelAnimationFrame(LO), clearTimeout(yO), clearTimeout(zO)
        }
      }((yO => {
        Ib(`starting what waited for the show (${yO})`), (0, Od.unstable_batchedUpdates)(OO)
      }))
    }
    const Cb = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const Pb = (0, EO(4234).b)() ? (0, LO.lazy)((() => Promise.all([EO.e(303), EO.e(334), EO.e(281)]).then((() => EO(54411))))) : null,
      rb = (0, LO.memo)((function(OO) {
        let {
          shown: yO
        } = OO;
        const EO = function(OO) {
            const [yO] = (0, LO.useState)((() => new bO.f(OO, null === qb || OO ? null : ab)));
            return (0, LO.useEffect)((() => () => {
              yO.dispose()
            }), [yO]), yO
          }(yO),
          [zO] = (0, LO.useState)((() => yO ? null : new Yb.c(void 0, void 0, (OO => {
            kO.c.noteWorkDuringAdmissionWait(OO)
          }))));
        return (0, LO.useEffect)((() => null === zO ? void 0 : (0, Yb.m)(zO)), [zO]), (0, LO.useLayoutEffect)((() => {
          yO && (null === zO || void 0 === zO || zO.show(), EO.show())
        }), [yO, EO, zO]), (0, QO.jsx)(bO.e.Provider, {
          value: EO,
          children: (0, QO.jsx)(Yb.b.Provider, {
            value: zO,
            children: (0, QO.jsx)(Wb, {})
          })
        })
      })),
      Wb = (0, LO.memo)((function() {
        const {
          isUiHidden: OO,
          isUiHiddenByCamera: yO,
          isUiHiddenByPostMatch: EO,
          isChatFoldedByPostMatch: kO,
          worldPanelHud: zO,
          isTouchScreen: dO
        } = (0, KO.r)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), BO = (0, Gh.c)(), HO = gb(), hO = (0, bO.l)(), VO = (0, LO.useRef)(null), tO = (0, cO.k)("showKillfeed");
        return function() {
            const OO = (0, bO.l)();
            (0, LO.useEffect)((() => OO.whenShown(DO)), [OO])
          }(),
          function() {
            const OO = (0, cO.k)("inventoryColourOverride");
            (0, LO.useEffect)((() => {
              if (!OO) return;
              const {
                panel: yO,
                slot: EO,
                slotSelected: kO,
                slotUnavailable: LO
              } = My(OO), zO = document.documentElement.style;
              return zO.setProperty("--InventoryPanelColour", yO), zO.setProperty("--InventorySlotColour", EO), zO.setProperty("--InventorySlotSelectedColour", kO), zO.setProperty("--InventorySlotUnavailableColour", LO), () => {
                zO.removeProperty("--InventoryPanelColour"), zO.removeProperty("--InventorySlotColour"), zO.removeProperty("--InventorySlotSelectedColour"), zO.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [OO])
          }(), zE(), (0, LO.useLayoutEffect)((() => hO.atShow((() => {
            var OO;
            null === (OO = VO.current) || void 0 === OO || OO.classList.remove("PreMounted")
          }))), [hO]),
          function(OO, yO) {
            const EO = (0, LO.useContext)(Yb.b);
            (0, LO.useEffect)((() => {
              const kO = qb;
              if (null === kO || null === EO || yO.shown) return;
              let LO = !1,
                zO = null;
              const nO = () => {
                  var yO, EO, LO;
                  null === (yO = zO) || void 0 === yO || yO(), zO = null, null === (EO = OO.current) || void 0 === EO || EO.classList.remove(Cb[kO]), null === (LO = OO.current) || void 0 === LO || LO.removeAttribute("inert")
                },
                dO = EO.whenAllMounted((() => {
                  const yO = OO.current;
                  null === yO || KO.e.get("isAppSkipped") ? Ib(null === yO ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (LO = !0, yO.setAttribute("inert", ""), yO.classList.add(Cb[kO]), Ib(`drawing ${kO}`), zO = (0, Xb.g)((() => {
                    zO = null, nO(), Ib("drawn")
                  })))
                })),
                BO = yO.atShow((() => {
                  null !== zO ? (nO(), Ib("cut short as the UI showed")) : LO || Ib("not drawn before the UI showed")
                }));
              return () => {
                dO(), BO(), nO()
              }
            }), [OO, yO, EO])
          }(VO, hO), (0, QO.jsxs)(QO.Fragment, {
            children: [(0, QO.jsxs)("div", {
              ref: VO,
              className: nO()("InGameUi", {
                PreMounted: !hO.shown,
                Hidden: OO,
                HiddenByCamera: yO,
                HiddenByPostMatch: EO,
                ChatFoldedByPostMatch: kO,
                HiddenByWorldPanel: null !== zO,
                WorldPanelTouchControl: "touchControls" === zO
              }),
              ...HO,
              children: [(0, QO.jsxs)(Yb.d, {
                children: [(0, QO.jsx)(ib, {}), (0, QO.jsx)(Fz.c, {}), (0, QO.jsx)(Jz, {})]
              }), (0, QO.jsx)(bO.j, {
                children: (0, QO.jsx)(mz, {})
              }), (0, QO.jsxs)(Yb.d, {
                children: [(0, QO.jsx)(ah, {}), (0, QO.jsx)(Mh, {}), dO && (0, QO.jsx)(yV, {})]
              }), (0, QO.jsxs)(Yb.d, {
                children: [(0, QO.jsx)(wL, {}), (0, QO.jsx)(Sz, {}), (0, QO.jsx)(bn, {}), (0, QO.jsx)(Rn, {}), (0, QO.jsx)(fn, {})]
              }), (0, QO.jsx)(bO.j, {
                children: (0, QO.jsx)(Ez, {
                  children: (0, QO.jsx)(yz, {})
                })
              }), (0, QO.jsx)(bO.j, {
                children: (0, QO.jsx)(wz, {})
              }), (0, QO.jsx)(bO.j, {
                children: (0, QO.jsx)(cz.d, {})
              }), (0, QO.jsxs)(Yb.d, {
                children: [(0, QO.jsx)(Wh.d, {}), (0, QO.jsx)(hb, {})]
              }), null, (0, QO.jsxs)(Yb.d, {
                children: [(0, QO.jsx)(VV.d, {}), (0, QO.jsx)(tV.h, {})]
              }), (0, QO.jsx)(Yb.d, {
                children: (0, QO.jsx)(DL.n, {})
              }), (0, QO.jsx)(Yb.d, {
                children: (0, QO.jsx)(ED, {
                  showChat: BO
                })
              }), (0, QO.jsxs)(Yb.d, {
                children: [(0, QO.jsx)(wV, {}), (0, QO.jsx)(rh, {}), (0, QO.jsx)(vb, {}), (0, QO.jsx)(DL.j, {})]
              }), (0, QO.jsxs)("div", {
                className: nO()("RightElements", {
                  RightElementsTouchscreen: dO
                }),
                "data-camera-keeper-host": "",
                children: [(0, QO.jsxs)("div", {
                  className: uz.s,
                  "data-holds-camera-keeper": "",
                  children: [(0, QO.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, QO.jsx)(Yb.d, {
                      children: (0, QO.jsx)(qh.d, {})
                    }), (0, QO.jsx)(Yb.d, {
                      children: (0, QO.jsx)(qO, {})
                    }), (0, QO.jsxs)("div", {
                      className: uz.t,
                      "data-holds-camera-keeper": "",
                      children: [(0, QO.jsx)(Yb.d, {
                        children: (0, QO.jsx)(In.d, {})
                      }), HE.featureFlags.useSocialFeatures && (0, QO.jsx)(bO.j, {
                        children: (0, QO.jsx)(Yn.b, {
                          placement: "inGame"
                        })
                      })]
                    }), HE.featureFlags.useSocialFeatures && (0, QO.jsx)(bO.j, {
                      children: (0, QO.jsx)(Mn, {})
                    }), HE.featureFlags.useSocialFeatures && (0, QO.jsx)(bO.j, {
                      children: (0, QO.jsx)(Qd, {})
                    }), tO && (0, QO.jsx)(bO.j, {
                      children: (0, QO.jsx)(Cz, {})
                    }), (0, QO.jsx)(Yb.d, {
                      children: (0, QO.jsx)(wb.d, {})
                    })]
                  }), HE.featureFlags.useSocialFeatures && (0, QO.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, QO.jsx)(Yb.d, {
                      children: (0, QO.jsx)(Yh.c, {})
                    })
                  })]
                }), (0, QO.jsxs)(Yb.d, {
                  children: [(0, QO.jsx)(DL.c, {
                    placement: "topRight"
                  }), (0, QO.jsx)(kD, {})]
                })]
              }), Pb && (0, QO.jsx)(LO.Suspense, {
                fallback: null,
                children: (0, QO.jsx)(Pb, {})
              }), (0, QO.jsx)("div", {
                className: "LeftCentre",
                children: (0, QO.jsx)(Yb.d, {
                  children: (0, QO.jsx)(Kb, {})
                })
              }), (0, QO.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": dO ? "" : void 0,
                children: [(0, QO.jsxs)(bO.j, {
                  children: [(0, QO.jsx)(RO.d, {}), (0, QO.jsx)(oO, {})]
                }), (0, QO.jsx)(Yb.d, {
                  children: (0, QO.jsx)(eb, {})
                }), (0, QO.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": dO ? "" : void 0,
                  children: [(0, QO.jsx)("div", {
                    className: nO()("BottomLeftElements", {
                      Touch: dO
                    }),
                    children: (0, QO.jsxs)(Yb.d, {
                      children: [(0, QO.jsx)(wd, {}), !dO && (0, QO.jsx)(Tb.c, {})]
                    })
                  }), (0, QO.jsx)(Yb.d, {
                    children: (0, QO.jsx)(yD, {
                      isTouchScreen: dO
                    })
                  }), (0, QO.jsx)(Yb.d, {
                    children: (0, QO.jsx)(Zn, {
                      isTouchScreen: dO
                    })
                  })]
                })]
              }), (0, QO.jsx)("div", {
                className: "MiddleLeft"
              }), dO && (0, QO.jsx)(Yb.d, {
                children: (0, QO.jsx)(Xk, {})
              }), (0, QO.jsx)("div", {
                className: "CameraFadeHost",
                ref: DE.n
              })]
            }), (0, QO.jsx)(bO.j, {
              children: (0, QO.jsx)(KV.c, {})
            }), (0, QO.jsx)(bO.j, {
              children: (0, QO.jsx)(QV, {})
            }), (0, QO.jsx)(Yb.d, {
              first: !0,
              children: (0, QO.jsx)(fh, {})
            }), (0, QO.jsx)(Yb.d, {
              first: !0,
              children: (0, QO.jsx)(cV.l, {})
            }), (0, QO.jsx)(bO.j, {
              children: (0, QO.jsx)(Ab, {})
            })]
          })
      }));

    function Ab() {
      return (0, LO.useEffect)((() => {
        const OO = setTimeout((() => {
          (0, tO.i)()
        }), 0);
        return () => {
          clearTimeout(OO), tO.l.rD(!1)
        }
      }), []), null
    }
    const eb = (0, LO.memo)((function() {
        const OO = (0, BO.k)("aimingOverlay", "none");
        (0, JO.c)();
        const yO = (0, cO.o)("middleTextUpper"),
          EO = (0, cO.o)("middleTextLower"),
          kO = "sniper" === OO;
        return (0, QO.jsxs)("div", {
          className: "MiddleTextBottom",
          style: kO ? {
            visibility: "hidden"
          } : {},
          children: [(0, QO.jsx)(OD, {
            text: yO,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Sb,
            shown: !kO
          }), (0, QO.jsx)(OD, {
            text: EO,
            className: "MiddleText",
            maxHeightFraction: Mb,
            shown: !kO
          })]
        })
      })),
      Sb = .3,
      Mb = .2;

    function OD(OO) {
      let {
        text: yO,
        className: EO,
        maxHeightFraction: kO,
        shown: zO
      } = OO;
      const nO = (0, LO.useRef)(null),
        dO = (0, LO.useRef)(null);
      return function(OO, yO, EO, kO) {
        (0, LO.useLayoutEffect)((() => {
          const kO = OO.current,
            LO = yO.current;
          if (!kO || !LO) return;
          let zO = -1,
            nO = -1;
          const dO = OO => (LO.style.setProperty("zoom", String(OO)), kO.getBoundingClientRect().height),
            BO = () => {
              const OO = document.documentElement.clientHeight * EO;
              let yO = 1;
              if (dO(1) > OO) {
                let EO = .5,
                  kO = 1;
                for (let yO = 0; yO < 6; yO++) {
                  const yO = (EO + kO) / 2;
                  dO(yO) <= OO ? EO = yO : kO = yO
                }
                yO = EO
              }
              nO = dO(yO), zO = kO.getBoundingClientRect().width
            };
          BO();
          let HO = 0;
          const QO = () => {
              cancelAnimationFrame(HO), HO = requestAnimationFrame(BO)
            },
            hO = new ResizeObserver((() => {
              const {
                width: OO,
                height: yO
              } = kO.getBoundingClientRect();
              OO === zO && yO === nO || QO()
            }));
          return hO.observe(kO), window.addEventListener("resize", QO), () => {
            hO.disconnect(), window.removeEventListener("resize", QO), cancelAnimationFrame(HO), LO.style.removeProperty("zoom")
          }
        }), [OO, yO, EO, kO])
      }(nO, dO, kO, yO.content), (0, dL.e)(zO && yO.hasText, dO, yO.content), (0, QO.jsx)("div", {
        ref: nO,
        className: "MiddleTextFit",
        children: (0, QO.jsx)(gV, {
          ref: dO,
          text: yO,
          className: EO
        })
      })
    }
    const yD = (0, LO.memo)((function(OO) {
        let {
          isTouchScreen: yO
        } = OO;
        const EO = (0, BO.k)("aimingOverlay", "none");
        (0, JO.c)();
        const kO = (0, cO.k)("useInventory"),
          LO = yO ? 1 : Ay.b.scale();
        return (0, QO.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === EO ? "hidden" : void 0,
            zoom: 1 === LO ? void 0 : LO
          },
          children: [(0, QO.jsx)(hO, {}), (0, QO.jsx)(DL.c, {}), (0, QO.jsx)(Jb, {}), (0, QO.jsx)(UL, {}), (0, QO.jsx)(bO.j, {
            children: (0, QO.jsx)(Nh, {})
          }), (0, QO.jsxs)("div", {
            className: "HotBarRow",
            children: [kO ? (0, QO.jsx)(Xy, {}) : (0, QO.jsx)(Cy, {}), (0, QO.jsx)(Sy, {})]
          })]
        })
      })),
      ED = (0, LO.memo)((function(OO) {
        let {
          showChat: yO
        } = OO;
        const {
          t: EO
        } = (0, fO.B)(), {
          clientEscMenuOptions: kO,
          sessionReplayRecording: zO,
          isTouchScreen: dO
        } = (0, KO.r)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, JO.c)();
        const {
          userContext: BO,
          isUserContextUpdating: HO
        } = (0, UO.d)(), hO = (0, cO.k)("hideCoordinates"), {
          lobbyName: tO,
          shownLobbyName: gO
        } = (0, WO.k)("connectedGame"), wO = (0, VO.d)(), [bO, DO] = (0, LO.useState)(null);
        (0, LO.useEffect)((() => {
          HO || Xn.d.getFavouriteLobbies(BO).then((OO => {
            console.log("Got favourite lobbies", OO), DO(OO)
          }))
        }), [HO, BO]);
        const RO = (0, LO.useRef)(null);
        return (0, LO.useLayoutEffect)((() => {
          const OO = RO.current,
            yO = document.documentElement,
            EO = new ResizeObserver((() => {
              yO.style.setProperty("--InGameHeaderRowsHeight", `${OO.offsetHeight}px`)
            }));
          return EO.observe(OO), () => {
            EO.disconnect(), yO.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), Nn(RO), (0, QO.jsxs)(QO.Fragment, {
          children: [(0, QO.jsxs)("div", {
            className: nO()(uz.r, {
              Touchscreen: dO
            }),
            ref: RO,
            children: [(0, QO.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, QO.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: OO => {
                  OO.stopPropagation(), OO.preventDefault()
                },
                onClick: () => {
                  hy.c.toggleFromKey(Vy.z)
                },
                children: [(0, QO.jsx)(vd.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, QO.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, QO.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === wO && (0, QO.jsx)(vd.d, {}), wO]
              }), (0, QO.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, QO.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: gO
              }), (0, EB.z)(tO) && (0, QO.jsx)(TO.g, {
                tooltipInner: (0, QO.jsx)("div", {
                  children: EO(null !== bO && bO.includes(tO) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, QO.jsx)("div", {
                  children: (0, QO.jsx)(ZL.u, {
                    isLiked: null !== bO && bO.includes(tO),
                    onClick: () => {
                      try {
                        if (!bO) return;
                        bO.includes(tO) ? (Xn.d.unfavouriteLobby(BO, tO).catch((OO => {
                          console.error("Failed to favourite lobby", OO)
                        })), DO(bO.filter((OO => OO !== tO)))) : (Xn.d.favouriteLobby(BO, tO).catch((OO => {
                          console.error("Failed to favourite lobby", OO)
                        })), DO([...bO, tO]))
                      } catch (OO) {
                        console.error("Failed to like lobby", OO)
                      }
                    },
                    isLoading: null === bO
                  })
                })
              }), (0, QO.jsx)(RV, {})]
            }), (0, QO.jsx)(oh, {
              show: kO.showFPS,
              asText: zO
            }), !hO && kO.showCoordinates && (0, QO.jsx)(Th, {}), !hO && kO.showChunkCoordinates && (0, QO.jsx)(uh, {}), (0, QO.jsx)(bV, {})]
          }), (0, QO.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, QO.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: yO && (0, QO.jsx)(lE, {})
            })
          })]
        })
      })),
      kD = (0, LO.memo)((function() {
        var OO, yO;
        (0, JO.c)();
        const EO = (0, cO.o)("RightInfoText"),
          kO = null !== (OO = null === (yO = (0, cO.k)("survivalOnboarding")) || void 0 === yO ? void 0 : yO.goals) && void 0 !== OO ? OO : null,
          [zO, dO] = (0, LO.useState)(null);
        (0, wy.q)(zO, ".RightElements");
        const BO = (0, LO.useRef)(null),
          hO = (0, Hz.f)(BO, "y", String(EO.hasText)),
          {
            isTouchScreen: VO
          } = (0, KO.r)(["isTouchScreen"]);
        return EO.hasText || kO ? (0, QO.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, QO.jsxs)("div", {
            ref: dO,
            className: "RightInfoStack",
            children: [kO && (0, QO.jsx)(lO, {
              goals: kO
            }), (0, QO.jsx)(gV, {
              ref: BO,
              text: EO,
              className: nO()("RightInfoDiv", {
                Scrollable: VO && (hO.before || hO.after)
              }),
              children: (0, QO.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, QO.jsx)(HO.b, {
                  text: EO.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  38158: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => gO,
      f: () => QO,
      h: () => hO,
      l: () => HO,
      p: () => wO,
      t: () => tO,
      u: () => VO,
      w: () => bO
    });
    var kO = EO(687),
      LO = EO(709),
      zO = EO(3080),
      nO = EO(38167),
      dO = EO(5993);
    const BO = 420,
      HO = 200,
      QO = .146,
      hO = 16;

    function VO(OO, yO) {
      const EO = (OO - 2 * hO) / dO.b,
        kO = Math.floor(Math.min(yO, BO, EO));
      return kO >= HO ? kO : 0
    }

    function tO(OO, yO) {
      const EO = OO.slice(-kO.c.length),
        LO = new Uint32Array(kO.c.length);
      for (let nO = 0; nO < kO.c.length; nO++) {
        var zO;
        const OO = null !== (zO = EO[nO]) && void 0 !== zO ? zO : null,
          kO = null === OO ? void 0 : yO(OO.name);
        void 0 !== kO && (LO[nO] = kO | DO(OO) << 16)
      }
      return LO
    }
    const gO = 15;

    function wO(OO) {
      return OO.some((OO => OO >>> 16 > 0))
    }

    function bO(OO) {
      return LO.q.some((yO => {
        var EO, kO;
        const LO = OO[yO],
          dO = void 0 === LO || null === (EO = (0, zO.j)(yO, LO)) || void 0 === EO ? void 0 : EO.attachments;
        return null !== (kO = null === dO || void 0 === dO ? void 0 : dO.some((OO => {
          var yO;
          return void 0 !== OO.animation || void 0 !== (0, nO.b)(null !== (yO = OO.texture) && void 0 !== yO ? yO : OO.modelGlb)
        }))) && void 0 !== kO && kO
      }))
    }

    function DO(OO) {
      var yO, EO;
      const kO = null === OO || void 0 === OO || null === (yO = OO.attributes) || void 0 === yO || null === (EO = yO.customAttributes) || void 0 === EO ? void 0 : EO.enchantmentTier,
        LO = "string" === typeof kO ? /^Tier ([1-5])$/.exec(kO) : null;
      return null === LO ? 0 : Number(LO[1])
    }
  },
  41695: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => GO
    });
    var kO = EO(58),
      LO = EO(74),
      zO = EO(1230),
      nO = EO.n(zO),
      dO = EO(21),
      BO = EO(5689),
      HO = EO(24),
      QO = EO(1358),
      hO = EO(41130),
      VO = EO(11718),
      tO = EO(1284),
      gO = EO(4288),
      wO = EO(11675),
      bO = EO(11701),
      DO = EO(41641),
      UO = EO(41233),
      RO = EO(11716),
      KO = EO(4652),
      cO = EO(1527),
      FO = EO(860);
    EO(11729);
    var fO = EO(1265);

    function GO() {
      const {
        t: OO
      } = (0, QO.B)(), {
        userContext: yO
      } = (0, tO.d)(), EO = (0, kO.useMemo)((() => (0, wO.u)((0, gO.u)(yO))), [yO, yO.getOwnedCosmeticPacks(), yO.dailyDrop]), zO = (0, kO.useRef)(EO);
      zO.current = EO;
      const [nO, GO] = (0, kO.useState)(null), [vO, JO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        (0, KO.k)();
        const OO = function() {
          return OO = (0, cO.m)("joinWarm"), yO = FO.c.join_wait_prewarm_v1, "on" === OO ? null : "off" === OO ? "joinWarm=off" : "join_waits" === yO ? null : "control arm";
          var OO, yO
        }();
        if (null !== OO) return void(0, VO.z)(OO);
        const yO = "nearZero" === (0, bO.g)();
        let EO, kO = !1,
          LO = !1,
          nO = () => {},
          QO = null,
          tO = !1,
          gO = "pending",
          fO = null;
        const ZO = () => !kO && (0, hO.i)() && !dO.e.get("isAppSkipped"),
          vO = () => {
            const OO = (0, wO.i)(zO.current),
              yO = OO.join(" ");
            if (null === fO || fO.urls !== yO) {
              const EO = {
                urls: yO,
                decoded: "pending"
              };
              fO = EO, (0, RO.j)(OO, RO.e, {
                lowPriority: !0
              }).then((OO => {
                EO.decoded = OO, jO()
              }))
            }
            return "decoded" === fO.decoded
          },
          pO = () => {
            let OO = !1;
            if (yO) {
              const yO = (0, wO.q)(zO.current),
                kO = yO >= 0 && !(0, KO.m)("emote wheel highlight");
              if (!(0, KO.m)("emote wheel closed") || kO && !tO) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (kO) {
                var EO;
                if (vO()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: yO
                };
                OO = "pending" === (null === (EO = fO) || void 0 === EO ? void 0 : EO.decoded)
              }
            }
            const kO = (0, DO.q)("all");
            if (void 0 !== kO) {
              if ("decoded" === gO) return {
                kind: "line",
                look: (0, KO.d)(DO.n[kO][0]),
                line: kO
              };
              OO = OO || "pending" === gO
            }
            return OO ? "wait" : null
          },
          mO = (OO, yO) => {
            const EO = performance.now(),
              zO = (0, KO.n)(OO.look),
              dO = nO => {
                QO = null, kO || ("line" === OO.kind ? JO(null) : GO({
                  jh: !1,
                  highlightSlotIdx: null
                })), nO && zO(), (0, VO.v)(OO.look, nO ? "drawn" : "cut short as the join's waits closed", performance.now() - EO), yO(), LO = !1
              };
            QO = () => {
              nO(), dO(!1)
            }, "line" === OO.kind ? JO(OO.line) : (tO = !0, GO({
              jh: !0,
              highlightSlotIdx: OO.highlightSlotIdx
            })), nO = (0, RO.g)((() => {
              if ("emote wheel highlight" !== OO.look) return dO(!0), void jO();
              const yO = setTimeout((() => {
                dO(!0), jO()
              }), bO.c);
              nO = () => {
                clearTimeout(yO)
              }
            }))
          };

        function jO() {
          if (LO || !ZO()) return;
          const OO = pO();
          if ("wait" !== OO) {
            if (null === OO) return tO = !1, void GO(null);
            LO = !0, nO = (0, RO.x)(RO.r, (OO => {
              const yO = ZO() ? pO() : null;
              if ("wait" === yO || null === yO) return OO(), LO = !1, void jO();
              mO(yO, OO)
            }))
          }
        }
        const sO = () => {
            null !== QO ? QO() : (nO(), LO = !1)
          },
          oO = () => {
            sO(), tO = !1, GO(null)
          };
        (0, RO.j)(Object.values(UO.b), DO.e, {
          lowPriority: !0
        }).then((OO => {
          gO = OO, jO()
        })), vO();
        const iO = (0, hO.l)((() => {
            clearTimeout(EO), (0, hO.i)() ? jO() : EO = setTimeout((() => {
              (0, hO.i)() || oO()
            }), 0)
          })),
          lO = BO.c.onShownPackChange(KO.k),
          TO = HO.l.subscribe("appManagerUpdated|isAppSkipped", (OO => {
            OO ? oO() : jO()
          }));
        return jO(), () => {
          kO = !0, clearTimeout(EO), iO(), lO(), HO.l.unsubscribe(TO), sO()
        }
      }), []), (0, fO.jsxs)(fO.Fragment, {
        children: [null !== nO && (0, LO.createPortal)((0, fO.jsx)(ZO, {
          slots: EO,
          look: nO,
          centreLabel: (0, wO.l)(EO, nO.highlightSlotIdx, OO)
        }), document.body), null !== vO && (0, fO.jsx)(DO.i, {
          index: vO
        })]
      })
    }

    function ZO(OO) {
      let {
        slots: yO,
        look: EO,
        centreLabel: LO
      } = OO;
      const zO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        var OO;
        null === (OO = zO.current) || void 0 === OO || OO.toggleAttribute("inert", !0)
      }), []), (0, fO.jsx)("div", {
        ref: zO,
        className: nO()((0, wO.m)({
          closed: !0,
          closedDrawing: EO.jh,
          closedHighlight: null !== EO.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, fO.jsx)(wO.e, {
          slots: yO,
          highlightedSlotIdx: EO.highlightSlotIdx,
          centreLabel: LO
        })
      })
    }
  },
  41682: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => ZO
    });
    var kO = EO(58),
      LO = EO(41691),
      zO = EO(2391),
      nO = EO(681),
      dO = EO(24),
      BO = EO(1230),
      HO = EO.n(BO),
      QO = EO(41193),
      hO = EO(4631),
      VO = EO(5167),
      tO = EO(4643),
      gO = EO(4633),
      wO = EO(6135),
      bO = EO(41199),
      DO = EO(21),
      UO = EO(2501),
      RO = EO(4028),
      KO = EO(393),
      cO = EO(7380),
      FO = EO(2498),
      fO = EO(92),
      GO = EO(1265);
    const ZO = (0, kO.memo)((function() {
      const OO = (0, LO.e)(),
        yO = (0, FO.k)("players"),
        EO = (0, FO.k)("lobbyLeaderboardRows"),
        dO = (0, FO.k)("hiddenPlayerNames"),
        BO = (0, kO.useRef)(null),
        [QO, hO] = (0, kO.useReducer)((OO => OO + 1), 0);
      if ((0, kO.useEffect)((() => (0, UO.b)((() => {
          hO()
        }))), []), !OO) return null;
      const tO = [...yO.ids],
        gO = {},
        wO = {};
      for (const kO of tO) {
        var bO, DO;
        gO[kO] = null === (bO = EO[kO]) || void 0 === bO ? void 0 : bO.colour;
        const OO = null === (DO = EO[kO]) || void 0 === DO ? void 0 : DO.values;
        OO && (wO[kO] = {
          ...OO
        })
      }
      const fO = Object.keys(OO);
      fO.sort(((yO, EO) => OO[yO].sortPriority - OO[EO].sortPriority)), tO.sort(((yO, EO) => {
        if (!wO[yO] || !wO[EO]) return 0;
        for (const kO of fO) {
          const LO = wO[yO][kO],
            zO = wO[EO][kO];
          let nO = 0;
          if ("string" == typeof LO && "string" == typeof zO ? nO = LO.localeCompare(zO) : "number" == typeof LO && "number" == typeof zO ? nO = LO - zO : "number" == typeof LO && "string" == typeof zO ? nO = 1 : "string" == typeof LO && "number" == typeof zO && (nO = -1), nO) return nO * ("ascending" === OO[kO].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const kO of tO) {
        var ZO, JO, pO;
        const {
          name: OO,
          ranks: LO,
          cosmetics: zO
        } = yO.byId[kO], dO = [], BO = null !== (ZO = null === (JO = EO[kO]) || void 0 === JO || null === (pO = JO.tags) || void 0 === pO ? void 0 : pO.flatMap((OO => 0 === OO.length ? OO : [...OO, String.fromCharCode(8198)]))) && void 0 !== ZO ? ZO : [];
        dO.push(...BO), dO.push(...(0, KO.r)(LO, OO, (null === zO || void 0 === zO ? void 0 : zO.nameColour) === nO.e || null === zO || void 0 === zO ? void 0 : zO.nameColour)), wO[kO] ??= {}, wO[kO].name = dO
      }

      function mO(OO, EO) {
        if (wO[OO] && void 0 !== wO[OO][EO]) {
          if ("name" === EO) {
            const {
              name: kO,
              cosmetics: LO
            } = yO.byId[OO];
            return (0, GO.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [LO && (0, GO.jsx)(RO.d, {
                cosmetics: LO
              }), " ", (0, GO.jsx)(zO.b, {
                text: wO[OO][EO],
                friendBadgeFor: (0, UO.e)(kO, dO) ? kO : void 0
              })]
            })
          }
          return (0, GO.jsx)(zO.b, {
            text: wO[OO][EO]
          })
        }
        return ""
      }
      const jO = Object.keys(OO).filter((yO => !0 !== OO[yO].hidden)).map((yO => {
        var EO;
        return {
          key: yO,
          header: (0, GO.jsx)("div", {
            className: HO()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === yO
            }),
            children: (0, GO.jsx)(zO.b, {
              text: null !== (EO = OO[yO].displayName) && void 0 !== EO ? EO : ""
            })
          })
        }
      }));
      return (0, GO.jsx)("div", {
        ref: BO,
        className: "LobbyLeaderboard",
        children: (0, GO.jsx)(cO.c, {
          columns: jO,
          rows: tO,
          getRowKey: OO => OO,
          renderRow: EO => {
            const kO = EO !== yO.localId;
            return (0, GO.jsx)(vO, {
              playerId: EO,
              playerName: yO.byId[EO].name,
              isOtherPlayer: kO,
              opensProfileCard: (0, VO.m)(kO, yO.byId[EO].name, dO),
              lobbyLeaderboardInfo: OO,
              getPlayerValue: mO,
              playerColors: gO
            })
          }
        })
      })
    }));

    function vO(OO) {
      let {
        playerId: yO,
        playerName: EO,
        isOtherPlayer: LO,
        opensProfileCard: zO,
        lobbyLeaderboardInfo: nO,
        getPlayerValue: BO,
        playerColors: UO
      } = OO;
      const RO = (0, kO.useRef)(null);
      (0, kO.useEffect)((() => () => {
        hO.b.closeIfOwner(RO)
      }), []);
      const KO = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            dO.l.Bh("OpenReportMenu", {
              playerEId: yO,
              playerName: EO,
              Rd: null,
              serverChatMsgId: null
            })
          }
        },
        cO = () => ({
          ...(0, VO.i)(yO, EO),
          showLocation: !1,
          status: null,
          extraActions: [KO],
          moderationActions: null === EO ? [] : (0, bO.b)(EO),
          friendRequestSource: "leaderboard"
        });
      return (0, GO.jsxs)("tr", {
        ref: RO,
        className: HO()({
          LobbyLeaderboardOwnRow: !LO
        }),
        "data-pad-focusable": zO || void 0,
        [hO.d]: zO || void 0,
        onClick: zO ? () => {
          var OO;
          hO.b.toggle(RO, {
            ...cO(),
            anchor: null !== (OO = RO.current.querySelector(".PlayerPfpAndName")) && void 0 !== OO ? OO : RO.current
          })
        } : void 0,
        onContextMenu: zO ? OO => {
          (0, tO.g)(RO, OO, cO(), DO.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: zO ? OO => {
          (0, gO.e)(OO, (() => (0, VO.i)(yO, EO).playerSocialPreview))
        } : void 0,
        children: [Object.keys(nO).map((OO => !0 === nO[OO].hidden ? null : (0, GO.jsxs)("td", {
          className: HO()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === OO,
            LobbyLeaderboardValueHighlighted: !LO
          }),
          children: [(0, GO.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: BO(yO, OO)
          }), (0, GO.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: UO[yO]
            }
          })]
        }, OO))), LO && !zO && (0, GO.jsx)(QO.c, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: RO,
          options: [{
            icon: KO.icon,
            text: KO.text,
            onPointerDown: KO.onClick
          }, ...null === EO || fO.featureFlags.useSocialFeatures ? [] : (0, wO.b)(null, EO)]
        })]
      })
    }
  },
  41385: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => KO,
      d: () => cO,
      h: () => fO,
      i: () => RO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(2498),
      dO = EO(1674),
      BO = EO(4028),
      HO = EO(2391),
      QO = EO(41379),
      hO = EO(41393),
      VO = EO(7302);
    const tO = 3,
      gO = DO((0, VO.b)("#35436e"));

    function wO(OO) {
      const yO = (0, VO.b)(OO);
      if (bO(yO)) return OO;
      for (let EO = 5; EO < 100; EO += 5) {
        const OO = (0, VO.b)((0, VO.f)(yO.map((OO => OO + (255 - OO) * EO / 100))));
        if (bO(OO)) return (0, VO.f)(OO)
      }
      return "#ffffff"
    }

    function bO(OO) {
      return yO = DO(OO), EO = gO, (Math.max(yO, EO) + .05) / (Math.min(yO, EO) + .05) >= tO;
      var yO, EO
    }

    function DO(OO) {
      const [yO, EO, kO] = OO.map((OO => {
        const yO = OO / 255;
        return yO <= .03928 ? yO / 12.92 : ((yO + .055) / 1.055) ** 2.4
      }));
      return .2126 * yO + .7152 * EO + .0722 * kO
    }
    var UO = EO(1265);

    function RO(OO) {
      var yO;
      let {
        Dh: EO,
        group: kO
      } = OO;
      const LO = null === (yO = EO.teamLabels) || void 0 === yO ? void 0 : yO[kO.team];
      return (0, UO.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === kO.colour ? void 0 : wO(kO.colour)
        },
        children: [void 0 !== LO && (0, UO.jsx)(HO.b, {
          text: LO
        }), void 0 === LO && kO.team]
      })
    }

    function KO(OO) {
      let {
        row: yO
      } = OO;
      const {
        t: EO
      } = (0, zO.B)();
      return yO.isMvp || yO.isSvp ? (0, UO.jsx)("span", {
        className: LO()("PostMatchTag", yO.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: EO(yO.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function cO(OO) {
      let {
        row: yO
      } = OO;
      const {
        t: EO
      } = (0, zO.B)();
      return !0 !== yO.left ? null : (0, UO.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: EO("postMatch:left")
      })
    }
    const FO = 6;

    function fO(OO) {
      let {
        view: yO
      } = OO;
      const EO = yO.groups.flatMap((OO => {
        if (yO.Dh.teams || OO.rows.length <= FO) return [{
          key: OO.team,
          group: OO
        }];
        const EO = Math.ceil(OO.rows.length / 2);
        return [{
          key: `${OO.team}-1`,
          group: {
            ...OO,
            rows: OO.rows.slice(0, EO)
          }
        }, {
          key: `${OO.team}-2`,
          group: {
            ...OO,
            rows: OO.rows.slice(EO)
          }
        }]
      }));
      return (0, UO.jsx)("div", {
        className: LO()("PostMatchScoreboard", {
          SingleTable: 1 === EO.length
        }),
        children: EO.map((OO => (0, UO.jsx)(GO, {
          view: yO,
          group: OO.group
        }, OO.key)))
      })
    }

    function GO(OO) {
      var yO;
      let {
        view: EO,
        group: kO
      } = OO;
      const {
        t: HO
      } = (0, zO.B)(), VO = (0, nO.k)("players"), {
        columns: tO
      } = EO.Dh, gO = !EO.Dh.teams;
      return (0, UO.jsxs)("table", {
        className: LO()("PostMatchTable", {
          Won: kO.won
        }),
        style: {
          "--teamColour": null !== (yO = kO.colour) && void 0 !== yO ? yO : void 0
        },
        children: [(0, UO.jsx)("thead", {
          children: (0, UO.jsxs)("tr", {
            children: [(0, UO.jsxs)("th", {
              className: "PostMatchTableName",
              children: [gO && HO("postMatch:player"), !gO && (0, UO.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, UO.jsx)(RO, {
                  Dh: EO.Dh,
                  group: kO
                }), kO.won && (0, UO.jsx)(dO.c, {
                  name: "trophy"
                })]
              })]
            }), tO.map((OO => (0, UO.jsx)("th", {
              children: (0, UO.jsx)(hO.d, {
                column: OO
              })
            }, OO.key)))]
          })
        }), (0, UO.jsx)("tbody", {
          children: kO.rows.map((OO => {
            const yO = (0, QO.n)(OO, VO.byId);
            return (0, UO.jsxs)("tr", {
              className: LO()({
                IsLocal: OO.isLocal,
                Won: OO.won,
                Left: !0 === OO.left
              }),
              children: [(0, UO.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, UO.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [gO && (0, UO.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === OO.left ? null : (0, QO.j)(OO)
                  }), (0, UO.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: yO && (0, UO.jsx)(BO.d, {
                      cosmetics: yO
                    })
                  }), (0, UO.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: OO.name
                  }), (0, UO.jsx)(KO, {
                    row: OO
                  }), (0, UO.jsx)(cO, {
                    row: OO
                  })]
                })
              }), tO.map((yO => {
                var EO;
                return (0, UO.jsx)("td", {
                  children: null !== (EO = OO.stats[yO.key]) && void 0 !== EO ? EO : 0
                }, yO.key)
              }))]
            }, OO.index)
          }))
        })]
      })
    }
  },
  41393: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO
    });
    var kO = EO(1674),
      LO = EO(2574),
      zO = EO(2391),
      nO = EO(1265);

    function dO(OO) {
      let {
        column: yO
      } = OO;
      const EO = yO.icon;
      return void 0 === EO ? null : "item" in EO ? (0, nO.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, nO.jsx)(LO.c, {
          itemName: EO.item,
          amount: 0
        })
      }) : (0, nO.jsx)(kO.c, {
        className: "PostMatchStatIcon",
        name: EO.icon
      })
    }

    function BO(OO) {
      let {
        column: yO
      } = OO;
      return (0, nO.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, nO.jsx)(dO, {
          column: yO
        }), (0, nO.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, nO.jsx)(zO.b, {
            text: yO.label
          })
        })]
      })
    }
  },
  41379: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      e: () => dO,
      h: () => HO,
      j: () => QO,
      n: () => VO,
      o: () => nO
    });
    var kO = EO(404),
      LO = EO(6697);
    const zO = 4;

    function nO(OO) {
      return Math.min(OO.winners.length, zO)
    }

    function dO(OO, yO) {
      var EO;
      const LO = new Set(OO.winnerIndices),
        zO = new Set(OO.svpIndices),
        nO = OO.players.map(((EO, nO) => {
          var dO;
          return {
            ...EO,
            index: nO,
            isLocal: null !== yO && EO.id === yO,
            won: LO.has(nO),
            isMvp: OO.mvpIndex === nO,
            isSvp: zO.has(nO),
            colour: OO.teams && null !== EO.team && null !== (dO = (0, kO.eb)(EO.team)) && void 0 !== dO ? dO : null
          }
        })),
        dO = null !== (EO = nO.find((OO => OO.isLocal))) && void 0 !== EO ? EO : null,
        HO = OO.teams ? function(OO) {
          const yO = new Map;
          for (const kO of OO) {
            var EO;
            const OO = null !== (EO = kO.team) && void 0 !== EO ? EO : "";
            let LO = yO.get(OO);
            void 0 === LO && (LO = {
              team: OO,
              colour: kO.colour,
              won: !1,
              rows: []
            }, yO.set(OO, LO)), LO.won ||= kO.won, LO.rows.push(kO)
          }
          return [...yO.values()]
        }(nO) : [{
          team: "",
          colour: null,
          won: !1,
          rows: nO
        }];
      return {
        Dh: OO,
        result: BO(OO, dO),
        rows: nO,
        local: dO,
        groups: HO,
        winners: nO.filter((OO => OO.won && !0 !== OO.left)),
        winningGroup: OO.teams ? HO.find((OO => OO.won)) : void 0,
        advanced: tO(OO, nO)
      }
    }

    function BO(OO, yO) {
      switch (OO.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === yO ? "over" : yO.won ? "victory" : "defeat"
      }
    }

    function HO(OO) {
      return OO.players.some((OO => null !== OO.place))
    }

    function QO(OO) {
      var yO;
      return null !== (yO = OO.place) && void 0 !== yO ? yO : OO.index + 1
    }

    function hO(OO, yO) {
      var EO, kO;
      const zO = null === (EO = yO[OO.id]) || void 0 === EO ? void 0 : EO.cosmetics;
      return zO ? Object.entries((0, LO.n)(zO)) : null !== (kO = OO.cosmetics) && void 0 !== kO ? kO : []
    }

    function VO(OO, yO) {
      var EO;
      const kO = null === (EO = yO[OO.id]) || void 0 === EO ? void 0 : EO.cosmetics;
      return kO || (void 0 !== OO.cosmetics ? Object.fromEntries(OO.cosmetics) : void 0)
    }

    function tO(OO, yO) {
      return OO.advanced.map((OO => ({
        ...OO,
        columns: OO.columns.filter((OO => yO.some((yO => {
          var EO;
          return 0 !== (null !== (EO = yO.stats[OO.key]) && void 0 !== EO ? EO : 0)
        }))))
      }))).filter((OO => OO.columns.length > 0))
    }
  },
  41625: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => cO,
      f: () => KO
    });
    var kO = EO(3829),
      LO = EO(1759),
      zO = EO(58),
      nO = EO(8955),
      dO = EO(3789),
      BO = EO(1468),
      HO = EO(2436),
      QO = EO(2391),
      hO = EO(1768),
      VO = EO(1358),
      tO = EO(41631),
      gO = EO(1230),
      wO = EO.n(gO),
      bO = EO(1603),
      DO = EO(1674),
      UO = EO(1443),
      RO = EO(1265);
    const KO = "SleepingOverlay";

    function cO() {
      const {
        t: OO
      } = (0, VO.B)(), [yO, EO] = (0, zO.useState)(!1), [gO, cO] = (0, zO.useState)(null), [fO, GO] = (0, zO.useState)(1), [ZO, vO] = (0, zO.useState)(!1), [JO, pO] = (0, zO.useState)(!1), mO = (0, zO.useRef)(0), jO = (0, zO.useRef)(!1), sO = (0, zO.useRef)(!1), oO = (0, zO.useRef)(), iO = (0, zO.useRef)(null);

      function lO() {
        const OO = null !== gO && void 0 !== gO ? gO : "Rested Speed";
        HO.gameBridge.send("wakeUp", JO ? OO : null), iO.current = null, EO(!1), cO(null), GO(1), vO(!1), pO(!1)
      }

      function TO() {
        return !ZO && (lO(), !0)
      }
      return (0, LO.g)("PlayerPhysicsTypeUpdate", (OO => {
        OO !== iO.current && (iO.current = OO, OO === nO.s.SLEEPING ? (sO.current || (mO.current = HO.gameBridge.lookup("cameraZoom", null), sO.current = !0), jO.current = !0, HO.gameBridge.send("setCameraZoom", 3), EO(!0), GO(function() {
          for (const OO of HO.gameBridge.lookup("blocksStandingOn", null)) {
            if (tO.c.leafBeds.includes(OO)) return console.log(`Found leaf bed: ${OO}`), 1;
            if (tO.c.woolBeds.includes(OO)) return console.log(`Found woold bed: ${OO}`), 2;
            if (tO.c.strongBeds.includes(OO)) return console.log(`Found strong bed ${OO}`), 3
          }
          return 1
        }())) : (sO.current = !1, EO(!1), cO(null), GO(1)))
      })), (0, zO.useEffect)((() => () => {
        (0, BO.y)(KO)
      }), []), (0, zO.useEffect)((() => {
        yO ? (0, BO.C)(KO) : ((0, BO.y)(KO), jO.current && (HO.gameBridge.send("setCameraZoom", mO.current), jO.current = !1))
      }), [yO]), (0, UO.s)("overlay", oO, TO, yO), (0, RO.jsx)(kO.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: yO,
        timeout: 300,
        nodeRef: oO,
        unmountOnExit: !0,
        children: (0, RO.jsx)("div", {
          ref: oO,
          onClick: OO => {
            TO() && OO.stopPropagation()
          },
          children: (0, RO.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, RO.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: dO.j.map((yO => (0, RO.jsxs)(FO, {
                restedEffect: yO,
                nd: gO,
                setChosenRestedEffect: cO,
                children: [(0, RO.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, RO.jsx)(QO.b, {
                    text: [{
                      icon: yO
                    }]
                  }), dO.g[yO].shortName]
                }), (0, RO.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: OO(dO.g[yO].description, {
                    time: dO.g[yO].effectLevelDurations[fO] / 6e4
                  })
                })]
              }, yO)))
            }), (0, RO.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, RO.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, RO.jsxs)(hO.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: OO => {
                  JO ? lO() : (vO(!0), (0, bO.gb)((() => {
                    vO(!1), pO(!0)
                  }), !0)), OO.stopPropagation()
                },
                loading: ZO,
                children: [!JO && (0, RO.jsxs)(RO.Fragment, {
                  children: [(0, RO.jsx)(DO.c, {
                    name: "film"
                  }), " ", OO("classicGame:watchAdToGetRestedPerk")]
                }), JO && OO("classicGame:wakeUp")]
              }), (0, RO.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, RO.jsx)("div", {
                  className: wO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === fO
                  }),
                  children: (0, RO.jsx)(QO.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, RO.jsx)("div", {
                  className: wO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === fO
                  }),
                  children: (0, RO.jsx)(QO.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, RO.jsx)("div", {
                  className: wO()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === fO
                  }),
                  children: (0, RO.jsx)(QO.b, {
                    text: [{
                      icon: "Red Strongbed"
                    }]
                  })
                })]
              })]
            })]
          })
        })
      })
    }
    const FO = (0, zO.memo)((function(OO) {
      let {
        children: yO,
        restedEffect: EO,
        nd: kO,
        setChosenRestedEffect: LO
      } = OO;
      return EO === kO ? (0, RO.jsx)(hO.j, {
        onClick: OO => {
          OO.stopPropagation()
        },
        children: yO
      }) : (0, RO.jsx)(hO.g, {
        onClick: OO => {
          LO(EO), OO.stopPropagation()
        },
        children: yO
      })
    }))
  },
  41353: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      i: () => gO,
      m: () => RO,
      o: () => DO,
      s: () => UO,
      v: () => bO,
      x: () => tO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(41350),
      dO = EO(24),
      BO = EO(4050),
      HO = EO(1434),
      QO = EO(5910),
      hO = EO(41358),
      VO = EO(1265);

    function tO(OO, yO) {
      const EO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => (nO.n.set(OO, EO.current, yO), () => {
        nO.n.set(OO, null)
      })), [OO, yO]), EO
    }
    const gO = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      wO = (0, kO.forwardRef)((function(OO, yO) {
        let {
          slot: EO,
          canvasZone: LO = !1,
          lit: nO = !1,
          label: BO,
          className: HO,
          children: hO,
          ...tO
        } = OO;
        return (0, kO.useEffect)((() => (dO.l.Bh(QO.e), () => {
          dO.l.Bh(QO.e)
        })), []), (0, VO.jsx)("div", {
          ref: yO,
          className: zO()("TouchKeyHit", `TouchSlot${EO}`, HO, {
            CanvasZone: LO
          }),
          ...tO,
          children: (0, VO.jsxs)("div", {
            className: zO()("TouchKey", {
              Lit: nO,
              Labelled: void 0 !== BO
            }),
            children: [hO, void 0 !== BO && (0, VO.jsx)("span", {
              className: "TouchKeyLabel",
              children: BO
            })]
          })
        })
      }));

    function bO(OO, yO) {
      (0, kO.useEffect)((() => () => {
        yO.current && (yO.current = !1, (0, BO.y)(OO, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function DO(OO) {
      const yO = yO => EO => {
        (0, HO.g)(EO.currentTarget, yO), OO(yO, EO.nativeEvent)
      };
      return {
        onPointerDown: yO(!0),
        onPointerUp: yO(!1),
        onPointerCancel: yO(!1)
      }
    }

    function UO(OO, yO) {
      const EO = (0, kO.useRef)(!1);
      bO(OO, EO);
      const LO = (0, kO.useRef)(null),
        zO = (yO, kO) => {
          yO && EO.current && (0, BO.y)(OO, !1, kO), EO.current = yO, (0, BO.y)(OO, yO, kO)
        },
        nO = () => {
          EO.current && (LO.current && (0, HO.g)(LO.current, !1), zO(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kO.useEffect)((() => {
        yO || nO()
      }), [yO]);
      const dO = (0, hO.e)(nO, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: LO,
        handlers: {
          ...dO,
          ...DO(zO)
        }
      }
    }

    function RO(OO, yO) {
      return OO.filter((OO => null !== OO)).slice(0, yO.length).map(((OO, EO) => {
        const LO = yO[EO];
        return (0, VO.jsx)(kO.Fragment, {
          children: OO.render(LO)
        }, `${OO.id}:${LO}`)
      }))
    }
  },
  7380: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1265);

    function dO(OO) {
      let {
        columns: yO,
        rows: EO,
        getRowKey: LO,
        renderRow: dO,
        className: BO
      } = OO;
      return (0, nO.jsxs)("table", {
        className: zO()("Table", BO),
        children: [(0, nO.jsx)("thead", {
          children: (0, nO.jsx)("tr", {
            children: yO.map((OO => (0, nO.jsx)("th", {
              children: OO.header
            }, OO.key)))
          })
        }), (0, nO.jsx)("tbody", {
          children: EO.map(((OO, yO) => (0, nO.jsx)(kO.Fragment, {
            children: dO(OO, yO)
          }, LO(OO))))
        })]
      })
    }
  },
  41166: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => BO,
      e: () => dO,
      g: () => HO
    });
    var kO = EO(58);
    const LO = new Set,
      zO = new Set;

    function nO() {
      for (const OO of zO) OO()
    }

    function dO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kO.useEffect)((() => OO ? function() {
        const OO = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return LO.add(OO), nO(), () => {
          LO.delete(OO) && nO()
        }
      }(yO) : void 0), [OO, yO]), (0, kO.useEffect)((() => {
        OO && nO()
      }), [OO, EO])
    }

    function BO() {
      const OO = [];
      for (const {
          element: EO
        }
        of LO) {
        var yO;
        if (null === EO) return {
          anywhere: !0,
          boxes: []
        };
        const kO = null === (yO = EO.current) || void 0 === yO ? void 0 : yO.getBoundingClientRect();
        kO && kO.width > 0 && OO.push(kO)
      }
      return {
        anywhere: !1,
        boxes: OO
      }
    }

    function HO(OO) {
      return zO.add(OO), () => {
        zO.delete(OO)
      }
    }
  },
  41431: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(11602),
      LO = EO(2498),
      zO = EO(1759);

    function nO(OO) {
      (0, LO.c)("shotDamageToShow", OO);
      const yO = (0, kO.g)(OO);
      (0, zO.g)("yourAttackHit", yO), (0, zO.g)("localGunHitmarker", OO), (0, zO.g)("damagedByOtherPlayer", yO)
    }
  },
  38175: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO
    });
    var kO = EO(699),
      LO = EO(2498),
      zO = EO(4082),
      nO = EO(4023);

    function dO() {
      const {
        requestedGameNameWithVariation: OO,
        gameNameWithVariation: yO,
        lobbyName: EO
      } = (0, LO.k)("connectedGame"), dO = (0, nO.e)(OO, EO, !1), BO = (0, zO.k)("customVariationTitle") || (0, kO.n)(yO || OO || "");
      return null !== dO && BO ? `${dO} ${BO}` : dO
    }
  },
  41358: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(58);
    const LO = new Set;

    function zO(OO) {
      const yO = new Set(Array.from(OO.touches, (OO => OO.identifier)));
      for (const EO of LO) {
        for (const OO of EO.ids) yO.has(OO) || EO.ids.delete(OO);
        if (0 === EO.ids.size) {
          LO.delete(EO);
          EO.pressesOnPointerDown && "touchstart" === OO.type && Array.from(OO.changedTouches).some((OO => OO.target instanceof Node && EO.element.contains(OO.target))) || EO.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const dO of ["touchstart", "touchmove"]) window.addEventListener(dO, zO, {
        capture: !0,
        passive: !0
      });

    function nO(OO) {
      let {
        pressesOnPointerDown: yO = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EO = (0, kO.useRef)(OO);
      EO.current = OO;
      const zO = (0, kO.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: yO,
        release: () => {
          EO.current()
        }
      });
      (0, kO.useEffect)((() => {
        const OO = zO.current;
        return () => {
          LO.delete(OO), OO.ids.clear()
        }
      }), []);
      const nO = OO => {
        const yO = zO.current;
        for (const EO of Array.from(OO.changedTouches)) yO.ids.delete(EO.identifier);
        0 === yO.ids.size && LO.delete(yO)
      };
      return {
        onTouchStart: OO => {
          const yO = zO.current;
          yO.element = OO.currentTarget;
          for (const EO of Array.from(OO.changedTouches)) EO.target instanceof Node && OO.currentTarget.contains(EO.target) && yO.ids.add(EO.identifier);
          yO.ids.size > 0 && LO.add(yO)
        },
        onTouchEnd: nO,
        onTouchCancel: nO
      }
    }
  },
  41397: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      h: () => LO,
      j: () => zO
    });
    var kO = EO(58);

    function LO(OO) {
      return dO(OO, BO)
    }

    function zO(OO) {
      return dO(OO, HO)
    }

    function nO(OO) {
      return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
    }

    function dO(OO, yO) {
      const [, EO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        if (0 === OO) return;
        const kO = window.setInterval((() => {
          const kO = yO(OO);
          EO((yO => (null === yO || void 0 === yO ? void 0 : yO.endsAt) === OO && yO.value === kO ? yO : {
            endsAt: OO,
            value: kO
          }))
        }), 250);
        return () => {
          window.clearInterval(kO)
        }
      }), [OO, yO]), yO(OO)
    }

    function BO(OO) {
      return (OO - performance.now()) / 1e3
    }

    function HO(OO) {
      return Math.max(0, Math.ceil(BO(OO)))
    }
  },
  37654: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      h: () => VO,
      i: () => QO,
      m: () => dO,
      p: () => hO,
      s: () => nO
    });
    var kO = EO(2158);
    let LO = !1;
    const zO = [];

    function nO(OO) {
      if (OO !== LO) {
        LO = OO;
        for (const OO of zO) OO()
      }
    }

    function dO(OO) {
      zO.push(OO)
    }

    function BO() {
      return LO
    }
    const HO = [];

    function QO() {
      for (const OO of HO) OO()
    }

    function hO(OO) {
      HO.push(OO)
    }

    function VO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return LO || (0, kO.isTextEntry)(OO)
    }
  },
  41679: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      c: () => nO,
      d: () => VO,
      g: () => QO,
      i: () => HO,
      m: () => BO
    });
    var kO = EO(58),
      LO = EO(834);
    const zO = {
      frame: OO => {
        const yO = requestAnimationFrame((() => {
          OO()
        }));
        return () => {
          cancelAnimationFrame(yO)
        }
      },
      afterFrame: OO => {
        const yO = setTimeout(OO, 0);
        return () => {
          clearTimeout(yO)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class nO {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO.b,
          yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO,
          EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = OO, this.page = yO, this.onHiddenMount = EO, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (OO(), () => {}) : (yO ? this.waiting.unshift(OO) : this.waiting.push(OO), this.schedule(), () => {
          const yO = this.waiting.indexOf(OO);
          yO >= 0 && (this.waiting.splice(yO, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(OO) {
        this.finishing = !0, this.allMounted.length = 0;
        const yO = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? OO() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(yO))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? yO() : this.page.afterFrame(yO)
      }
      whenAllMounted(OO) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (OO(), () => {}) : (this.allMounted.push(OO), () => {
          const yO = this.allMounted.indexOf(OO);
          yO >= 0 && this.allMounted.splice(yO, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const yO = performance.now();
        for (; this.waiting.length > 0 && OO() && (this.mountNext(), !(performance.now() - yO >= 30)););
      }
      mountWhile(OO) {
        for (; this.waiting.length > 0 && OO();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((OO => {
          this.cancelIdle = null, this.mountForTask((() => OO.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const OO = this.waiting.shift(),
          yO = !this.shown,
          EO = performance.now();
        try {
          OO()
        } finally {
          yO && this.onHiddenMount(performance.now() - EO), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const OO of this.allMounted.splice(0)) OO()
        }
      }
      stop() {
        var OO, yO, EO;
        null === (OO = this.cancelIdle) || void 0 === OO || OO.call(this), this.cancelIdle = null, null === (yO = this.cancelFrame) || void 0 === yO || yO.call(this), this.cancelFrame = null, null === (EO = this.cancelAfterFrame) || void 0 === EO || EO.call(this), this.cancelAfterFrame = null
      }
    }
    let dO = null;

    function BO(OO) {
      return dO = OO, () => {
        dO === OO && (dO = null)
      }
    }

    function HO() {
      var OO;
      null === (OO = dO) || void 0 === OO || OO.hurry()
    }

    function QO(OO) {
      null !== dO ? dO.finish(OO) : OO()
    }
    const hO = (0, kO.createContext)(null);

    function VO(OO) {
      let {
        children: yO,
        first: EO = !1
      } = OO;
      const LO = (0, kO.useContext)(hO),
        [zO, nO] = (0, kO.useState)(null === LO);
      return (0, kO.useEffect)((() => {
        if (!zO && null !== LO) return LO.request((() => {
          nO(!0)
        }), EO)
      }), [EO, zO, LO]), zO ? (0, kO.createElement)(kO.Fragment, null, yO) : null
    }
  },
  41371: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(109),
      LO = EO(21),
      zO = EO(2498),
      nO = EO(1603),
      dO = EO(1829);

    function BO() {
      const OO = (0, dO.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: yO,
          review: EO
        } = (0, zO.k)("connectedGame");
      return () => {
        EO ? (0, dO.navigateToHomePage)() : (0, nO.hb)((() => {
          (0, LO.n)("inGameReplay"), OO((0, kO.b)(yO))
        }), "video_start")
      }
    }
  },
  41428: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    const kO = [{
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

    function LO(OO, yO, EO) {
      const LO = Math.abs(OO - yO),
        zO = Date.now() - EO;
      for (const nO of kO)
        if (OO < nO.maxDist) return LO >= nO.hardUpdateDist || zO > nO.timeBetweenSoftChecks && LO >= nO.softUpdateDist;
      return !1
    }
  },
  41655: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => hO,
      h: () => VO
    });
    var kO = EO(692),
      LO = EO(32),
      zO = EO(11939);
    const nO = "replayFileKeptForReload",
      dO = "replayFileKeptForReloadAt",
      BO = "replayFileKeptForReloadTab",
      HO = 3e5,
      QO = 5e3;
    async function hO(OO, yO) {
      const EO = Date.now(),
        zO = {
          at: EO,
          bytes: OO,
          source: yO
        },
        HO = await Promise.race([(async () => await LO.g.setItem(dO, EO) && LO.g.setItem(nO, zO))(), (0, kO.I)(QO).then((() => !1))]);
      HO || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const hO = {
        at: EO,
        hh: HO
      };
      LO.k.setItem(BO, hO)
    }
    async function VO() {
      var OO;
      const yO = LO.k.getItem(BO);
      null !== yO && LO.k.removeItem(BO);
      const EO = Date.now(),
        kO = await LO.g.getItem(dO),
        QO = null !== yO && EO - yO.at <= HO,
        hO = null !== yO && kO === yO.at;
      let VO = null;
      if (null !== kO && (hO || ("number" !== typeof kO || EO - kO > HO)) && (VO = QO && hO && yO.hh ? await LO.g.getItem(nO) : null, await Promise.all([LO.g.removeItem(dO), LO.g.removeItem(nO)])), !QO) return null;
      if ((null === (OO = VO) || void 0 === OO ? void 0 : OO.at) !== yO.at) throw new Error(zO.c.replayNotKept.text);
      return {
        bytes: VO.bytes,
        source: VO.source
      }
    }
  },
  41651: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => kO,
      e: () => zO,
      f: () => LO
    });
    const kO = [9];

    function LO(OO) {
      return kO.includes(OO)
    }

    function zO(OO) {
      return null !== OO && OO >= 3 && OO < kO[0]
    }
  },
  41645: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      g: () => zO,
      h: () => LO
    });
    const kO = [.25, .5, 1, 2, 4, 8, 16];

    function LO(OO, yO) {
      const EO = kO;
      let LO = EO.indexOf(OO);
      return -1 === LO && (LO = EO.findIndex((yO => yO >= OO)), -1 === LO && (LO = EO.length - 1)), "up" === yO ? EO[Math.min(LO + 1, EO.length - 1)] : EO[Math.max(LO - 1, 0)]
    }

    function zO(OO) {
      return OO <= kO[0]
    }

    function nO(OO) {
      return OO >= kO[kO.length - 1]
    }
  },
  41500: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO,
      h: () => zO
    });
    const kO = new Map;

    function LO(OO) {
      var yO;
      return null === OO ? null : null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : null
    }

    function zO(OO, yO) {
      return kO.set(OO, yO), () => {
        kO.get(OO) === yO && kO.delete(OO)
      }
    }
  },
  41170: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => QO,
      f: () => zO,
      j: () => VO,
      m: () => dO,
      p: () => BO,
      q: () => tO,
      s: () => HO
    });
    var kO = EO(24),
      LO = EO(1611);
    const zO = "clientGameKillfeedChanged";
    let nO = null;

    function dO() {
      return (0, LO.f)() ? null : nO
    }

    function BO() {
      kO.l.Bh(zO)
    }

    function HO(OO) {
      return nO = OO, BO(), () => {
        nO === OO && (nO = null, BO())
      }
    }
    const QO = "clientGameHeldItemLabelChanged";
    let hO = null;

    function VO() {
      return (0, LO.f)() ? null : hO
    }

    function tO(OO) {
      return hO = OO, kO.l.Bh(QO), () => {
        hO === OO && (hO = null, kO.l.Bh(QO))
      }
    }
  },
  41130: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO,
      g: () => nO,
      i: () => BO,
      l: () => HO
    });
    let kO = 0;
    const LO = new Set;

    function zO() {
      for (const OO of [...LO]) OO()
    }

    function nO(OO) {
      let yO = !0;
      kO++, 1 === kO && zO();
      const EO = () => {
        yO && (yO = !1, null === OO || void 0 === OO || OO.removeEventListener("abort", EO), kO--, 0 === kO && zO())
      };
      return null !== OO && void 0 !== OO && OO.aborted ? EO() : null === OO || void 0 === OO || OO.addEventListener("abort", EO, {
        once: !0
      }), EO
    }

    function dO(OO, yO) {
      const EO = nO(yO);
      return OO.then(EO, EO), OO
    }

    function BO() {
      return kO > 0
    }

    function HO(OO) {
      return LO.add(OO), () => {
        LO.delete(OO)
      }
    }
  },
  40989: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => LO,
      f: () => zO
    });
    var kO = EO(58);
    class LO {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(OO) {
        if (OO !== this.value) {
          this.value = OO;
          for (const OO of this.listeners) OO()
        }
      }
      claim(OO) {
        return this.set(OO), () => {
          this.value === OO && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
    }

    function zO(OO) {
      const [yO, EO] = (0, kO.useState)((() => OO.get()));
      return (0, kO.useEffect)((() => (EO(OO.get()), OO.subscribe((() => {
        EO(OO.get())
      })))), [OO]), yO
    }
  },
  40543: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => FO,
      h: () => JO,
      j: () => pO,
      l: () => mO
    });
    var kO = EO(40551),
      LO = EO(9562),
      zO = EO(9632),
      nO = EO(40553),
      dO = EO(40562),
      BO = EO(40568),
      HO = EO(9962),
      QO = EO(10107),
      hO = EO(40575),
      VO = EO(10323),
      tO = EO(9403),
      gO = EO(10582),
      wO = EO(40582),
      bO = EO(40586),
      DO = EO(10607),
      UO = EO(40592),
      RO = EO(40597),
      KO = EO(404);
    const cO = {
        redTeam: zO.f,
        blueTeam: bO.h,
        greenTeam: RO.i,
        yellowTeam: DO.g,
        cyanTeam: BO.e,
        whiteTeam: tO.faPlus,
        pinkTeam: QO.g,
        grayTeam: hO.f,
        blackTeam: wO.h,
        orangeTeam: UO.f,
        lilacTeam: nO.f,
        purpleTeam: VO.e,
        magentaTeam: dO.h,
        brownTeam: kO.h,
        limeTeam: LO.faBolt,
        lightGrayTeam: HO.d,
        lightBlueTeam: gO.g
      },
      FO = Object.fromEntries(Object.values(cO).map((OO => [fO(OO), OO])));

    function fO(OO) {
      return `team-${OO.iconName}`
    }
    const GO = new Map;
    for (const [jO, sO] of Object.entries(cO)) {
      const OO = fO(sO),
        yO = KO.v[jO];
      yO && GO.set(yO.toLowerCase(), {
        icon: OO,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ZO = !1;
    const vO = new Set;

    function JO(OO) {
      if (OO !== ZO) {
        ZO = OO;
        for (const OO of vO) OO()
      }
    }

    function pO(OO) {
      var yO;
      return "string" === typeof OO && ZO && null !== (yO = GO.get(OO.toLowerCase())) && void 0 !== yO ? yO : null
    }

    function mO(OO) {
      return vO.add(OO), () => {
        vO.delete(OO)
      }
    }
  },
  40471: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => RO,
      d: () => VO,
      g: () => bO,
      j: () => gO,
      n: () => tO,
      o: () => KO,
      s: () => DO,
      t: () => UO,
      x: () => wO
    });
    var kO = EO(6672);
    const LO = 30,
      zO = 4;
    let nO = 0,
      dO = [],
      BO = !1,
      HO = !1,
      QO = Number.NEGATIVE_INFINITY,
      hO = [];

    function VO() {
      0 === nO && (BO = !1, HO = !1), nO++;
      let OO = !1;
      return () => {
        OO || (OO = !0, nO--)
      }
    }

    function tO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO;
      nO + dO.length === 0 && (BO = !1);
      const yO = {
        fps: OO
      };
      return dO.push(yO), () => {
        const OO = dO.indexOf(yO);
        OO >= 0 && dO.splice(OO, 1)
      }
    }

    function gO(OO) {
      OO && (HO = !0)
    }

    function wO() {
      return HO
    }

    function bO(OO) {
      BO = OO
    }

    function DO() {
      return nO > 0
    }

    function UO(OO) {
      return (0, kO.b)(OO), !(nO + dO.length > 0 && (BO || OO - QO < 1e3 / Math.min(nO > 0 ? LO : 1 / 0, ...dO.map((OO => OO.fps))) - zO)) && (QO = OO, !0)
    }

    function RO(OO) {
      return hO.push(OO), () => {
        hO = hO.filter((yO => yO !== OO))
      }
    }

    function KO() {
      if (0 === hO.length) return;
      const OO = hO;
      hO = [];
      for (const EO of OO) try {
        EO()
      } catch (yO) {
        console.warn("[bloxd-previews] an after-draw callback threw", yO)
      }
    }
  },
  40883: (OO, yO, EO) => {
    function kO(OO) {
      return "fetch" === OO || "timeout" === OO || "integrity" === OO ? "download" : "browser"
    }
    EO.d(yO, {
      d: () => LO,
      h: () => BO,
      l: () => QO,
      p: () => dO,
      r: () => nO,
      t: () => HO,
      w: () => kO,
      x: () => zO
    });
    const LO = "https://discord.gg/playbloxd";

    function zO(OO, yO) {
      return "download" === OO ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === OO || "noContext" === OO || "graphicsLost" === OO ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${OO}Title`,
        help: `wasmUnsupported:${OO}Help${yO?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: yO ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: yO ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === OO ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function nO(OO, yO) {
      return {
        ...zO(OO, yO),
        help: yO ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${OO}StillHelp`
      }
    }

    function dO(OO) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${OO}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function BO(OO, yO) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: yO ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: OO.code
        },
        discordLink: yO,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function HO() {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:turnstilePageTitle",
        help: "wasmScreens:turnstilePageHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function QO(OO, yO, EO) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: EO ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: OO.reason
        },
        discordLink: null === OO.name,
        confirm: yO ? "general:reconnect" : OO.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  13116: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21125: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23085: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23090: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23095: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23104: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23110: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);