export const id = 140;
export const ids = [87, 140];
export const modules = {
  41988: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => eY,
      d: () => LY,
      e: () => AY,
      g: () => KY,
      i: () => GY
    });
    var lY = bY(64),
      HY = bY(84),
      vY = bY(3937),
      qY = bY(41568),
      BY = bY(11957),
      VY = bY(2547),
      yY = bY(4770),
      pY = bY(1688),
      ZY = bY(16),
      fY = bY(438),
      CY = bY(1406),
      oY = bY(1897),
      FY = bY(11960),
      xY = (bY(41552), bY(1418));
    const KY = Object.entries(vY.f),
      eY = 3e4;

    function DY(YY) {
      if ("all" === YY || VY.gameBridge.latest("connectedGame").replay) return KY.map((YY => {
        let [QY] = YY;
        return QY
      }));
      const QY = VY.gameBridge.latest("players"),
        bY = new Set;
      for (const vY of QY.ids) {
        var lY, HY;
        bY.add(null === (lY = QY.byId[vY]) || void 0 === lY || null === (HY = lY.cosmetics) || void 0 === HY ? void 0 : HY.profileEffect)
      }
      return KY.flatMap((YY => {
        let [QY] = YY;
        return bY.has(QY) ? [QY] : []
      }))
    }

    function GY(YY) {
      var QY;
      const bY = DY(YY).filter((YY => !(0, yY.r)((0, yY.d)(YY)))),
        lY = null !== (QY = bY.find((YY => YY === function(YY) {
          var QY, bY, lY;
          return null === YY.localId ? void 0 : null !== (QY = null === (bY = YY.byId[YY.localId]) || void 0 === bY || null === (lY = bY.cosmetics) || void 0 === lY ? void 0 : lY.profileEffect) && void 0 !== QY ? QY : void 0
        }(VY.gameBridge.latest("players"))))) && void 0 !== QY ? QY : bY[0];
      return void 0 === lY ? void 0 : KY.findIndex((YY => {
        let [QY] = YY;
        return QY === lY
      }))
    }

    function AY() {
      const [YY, QY] = (0, lY.useState)(null), bY = (0, lY.useRef)((() => {})), HY = (0, BY.k)("chat effect", (YY => {
        const lY = "all" === (0, pY.m)("chatWarm") ? "all" : "present",
          HY = (0, BY.i)(Object.values(qY.c), eY, {
            lowPriority: !0
          });
        let vY = "drew",
          VY = null,
          oY = !1,
          xY = !1,
          AY = !1,
          LY = !1,
          mY = !1;
        const PY = () => {
            var YY;
            if (LY) return;
            LY = !0;
            const QY = mY ? vY : 0 === DY(lY).length ? "found no effect worn" : "drew in the join's waits";
            (0, FY.A)("chat effect", QY, performance.now() - (null !== (YY = VY) && void 0 !== YY ? YY : performance.now()))
          },
          rY = () => {
            AY = !1, PY()
          },
          jY = () => {
            const YY = GY(lY);
            if (void 0 !== YY) return {
              index: YY,
              why: "worn"
            };
            const QY = function() {
              const YY = (0, CY.w)(ZY.d.get("menuStack"));
              return YY === fY.n.CUSTOMISATION || YY === fY.n.COSMETIC_SHOP || YY === fY.n.SEASON_PASS
            }() ? function() {
              const YY = KY.findIndex((YY => {
                let [QY] = YY;
                return !(0, yY.r)((0, yY.d)(QY)) && !(0, yY.r)((0, yY.l)(QY))
              }));
              return -1 === YY ? void 0 : YY
            }() : void 0;
            return void 0 === QY ? void 0 : {
              index: QY,
              why: "menu"
            }
          },
          cY = () => {
            void 0 !== jY() ? (AY = !0, YY.whenIdle((bY => {
              const lY = jY();
              if (void 0 === lY) return bY(), void rY();
              const {
                index: HY,
                why: vY
              } = lY;
              "menu" === vY && PY();
              const qY = KY[HY][0],
                BY = performance.now();
              QY(HY);
              const VY = (0, yY.v)((0, yY.d)(qY));
              YY.afterFrames((() => {
                QY(null), VY(), bY(), mY = !0, LY && (0, FY.c)(qY, performance.now() - BY, vY), cY()
              }))
            }))) : rY()
          };
        bY.current = () => {
          !xY || AY || YY.over() || YY.paused() || cY()
        }, YY.whenShown((() => {
          AY = !1, xY = !1, QY(null), VY ??= performance.now(), HY.then((QY => {
            YY.over() || YY.paused() || xY || (oY || (oY = !0, vY = "decoded" === QY ? "drew" : "drew, its pictures timed out", (0, FY.f)(lY, DY("present"))), xY = !0, bY.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, lY.useEffect)((() => VY.gameBridge.subscribe("players", (() => {
        bY.current()
      }))), []), (0, oY.e)("appManagerUpdated|menuStack", (() => {
        bY.current()
      })), HY && null !== YY ? (0, xY.jsx)(LY, {
        index: YY
      }) : null
    }

    function LY(YY) {
      let {
        index: QY
      } = YY;
      const bY = KY[QY];
      if (void 0 === bY) return null;
      const [, lY] = bY;
      return (0, HY.createPortal)((0, xY.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, xY.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, xY.jsx)(lY, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, xY.jsx)("div", {
            className: "TextFromServer",
            children: (0, xY.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41701: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => xY,
      g: () => eY,
      j: () => CY,
      n: () => GY,
      p: () => fY,
      t: () => DY,
      x: () => KY
    });
    var lY = bY(38365),
      HY = bY(4196),
      vY = bY(4204),
      qY = bY(11844),
      BY = bY(1897),
      VY = bY(41315),
      yY = bY(64),
      pY = bY(84),
      ZY = bY(1418);

    function fY() {
      var YY;
      return (0, BY.f)(HY.g, (0, HY.I)()), (0, ZY.jsx)(ZY.Fragment, {
        children: null === (YY = (0, HY.I)()) || void 0 === YY ? void 0 : YY.content
      })
    }

    function CY(YY) {
      var QY;
      let {
        show: bY
      } = YY;
      (0, BY.f)(HY.g, (0, HY.I)());
      const VY = null === (QY = (0, HY.I)()) || void 0 === QY ? void 0 : QY.menu;
      return (0, yY.useEffect)((() => {
        var YY;
        bY || (null === VY || void 0 === VY || null === (YY = VY.onClose) || void 0 === YY || YY.call(VY), (0, vY.l)())
      }), [bY, VY]), (0, yY.useEffect)((() => bY ? (0, qY.f)(vY.v, vY.e) : void 0), [bY]), (0, ZY.jsx)(lY.b, {
        showing: bY,
        globallyUniqueKey: "clientGameMenu",
        children: null === VY || void 0 === VY ? void 0 : VY.content
      })
    }
    const oY = new Map;

    function FY(YY) {
      let QY = oY.get(YY);
      return QY || (QY = new VY.e, oY.set(YY, QY)), QY
    }

    function xY(YY) {
      let {
        placement: QY = "bottom"
      } = YY;
      const bY = (0, yY.useRef)(null);
      return (0, yY.useLayoutEffect)((() => FY(QY).claim(bY.current)), [QY]), (0, ZY.jsx)("div", {
        ref: bY,
        id: `clientGameHud-${QY}`,
        style: {
          display: "contents"
        }
      })
    }

    function KY(YY) {
      return (0, VY.h)(FY(YY))
    }

    function eY(YY) {
      let {
        children: QY,
        placement: bY = "bottom"
      } = YY;
      const lY = KY(bY);
      return lY ? (0, pY.createPortal)(QY, lY) : null
    }
    const DY = new VY.e;

    function GY() {
      const YY = (0, VY.h)(DY);
      return (0, ZY.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === YY ? void 0 : {
          "--top-hud-floor": `${YY}px`
        },
        children: (0, ZY.jsx)(xY, {
          placement: "topCentre"
        })
      })
    }
  },
  41507: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => hY,
      f: () => rY,
      g: () => jY,
      k: () => mY,
      m: () => PY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(4809),
      BY = bY(438),
      VY = bY(4158),
      yY = bY(6116),
      pY = bY(18),
      ZY = bY(2569),
      fY = bY(29),
      CY = bY(2596),
      oY = bY(16),
      FY = bY(2506),
      xY = bY(1843),
      KY = bY(11978),
      eY = bY(2532),
      DY = bY(1517),
      GY = bY(41513),
      AY = bY(1418);
    const LY = 7e3;

    function mY() {
      const {
        loadingOverlayVisible: YY,
        menuStack: QY
      } = (0, oY.o)(["loadingOverlayVisible", "menuStack"]), bY = (0, yY.i)();
      return YY || QY.length > 0 || bY
    }

    function PY(YY, QY, bY) {
      const HY = (0, lY.useRef)(bY);
      HY.current = bY;
      const vY = (0, lY.useRef)({
        card: YY,
        ms: 0
      });
      (0, lY.useEffect)((() => {
        if (QY || null === YY) return;
        vY.current.card !== YY && (vY.current = {
          card: YY,
          ms: 0
        });
        const bY = vY.current,
          lY = performance.now(),
          qY = setTimeout((() => {
            HY.current()
          }), LY - bY.ms);
        return () => {
          clearTimeout(qY), bY.ms += performance.now() - lY
        }
      }), [QY, YY])
    }
    const rY = (0, lY.memo)((function() {
      const {
        isTouchScreen: YY
      } = (0, oY.o)(["isTouchScreen"]), QY = (0, xY.y)();
      (0, qY.c)();
      const bY = (0, VY.k)("showBasicMovementControls"),
        [HY, yY] = (0, lY.useState)("movement"),
        ZY = "movement" === HY,
        CY = QY && !1 !== bY;
      (0, lY.useEffect)((() => {
        "padActions" !== HY || CY || yY("done")
      }), [HY, CY]);
      const FY = mY();
      PY("done" === HY ? null : HY, FY, (() => {
        yY("movement" === HY && (0, xY.k)() ? "padActions" : "done")
      }));
      const KY = fY.k.getItem(BY.Sb) > 2,
        eY = (!YY || QY) && ZY && !1 !== bY,
        DY = "padActions" === HY && CY,
        LY = (0, lY.useRef)(null);
      (0, GY.e)(!KY && !FY && eY, LY), (0, GY.e)(!KY && !FY && DY);
      const rY = !KY && eY;
      return (0, lY.useEffect)((() => {
        rY && !FY && pY.n.Rp("controlsTutorialShown", "movement")
      }), [rY, FY]), KY ? (0, AY.jsx)(wY, {
        showingMovementControls: !1
      }) : (0, AY.jsxs)(AY.Fragment, {
        children: [eY ? (0, AY.jsxs)("div", {
          ref: LY,
          className: vY()("ControlsTutorialDiv", {
            Covered: FY
          }),
          children: [(0, AY.jsx)(jY, {}), (0, AY.jsx)(hY, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, AY.jsx)(hY, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, DY && (0, AY.jsx)(cY, {
          covered: FY
        }), (0, AY.jsx)(wY, {
          showingMovementControls: "done" !== HY
        })]
      })
    }));

    function jY() {
      const YY = (0, xY.y)();
      return (0, AY.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, AY.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), YY && (0, AY.jsx)(FY.b, {
          noaAction: "forward"
        }), !YY && (0, AY.jsxs)(AY.Fragment, {
          children: [(0, AY.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, AY.jsx)(FY.b, {
              noaAction: "forward"
            })
          }), (0, AY.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, AY.jsx)(FY.b, {
              noaAction: "left"
            }), (0, AY.jsx)(FY.b, {
              noaAction: "backward"
            }), (0, AY.jsx)(FY.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function cY(YY) {
      let {
        covered: QY
      } = YY;
      const {
        t: bY
      } = (0, DY.B)(), lY = (0, VY.k)("useInventory");
      return (0, AY.jsxs)("div", {
        className: vY()("ControlsTutorialDiv", {
          Covered: QY
        }),
        children: [(0, AY.jsx)(hY, {
          header: bY("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, AY.jsx)(hY, {
          header: bY("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== lY && (0, AY.jsx)(hY, {
          header: bY("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, AY.jsx)(hY, {
          header: bY("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function hY(YY) {
      let {
        header: QY,
        noaAction: bY
      } = YY;
      return (0, AY.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, AY.jsx)("div", {
          className: "KeyHeader",
          children: QY
        }), (0, AY.jsx)(FY.b, {
          noaAction: bY
        })]
      })
    }

    function wY(YY) {
      let {
        showingMovementControls: QY
      } = YY;
      const {
        isTouchScreen: bY
      } = (0, oY.o)(["isTouchScreen"]), HY = (0, xY.y)(), vY = (0, eY.e)("OpenShop"), [qY, BY] = (0, lY.useState)(!1), yY = `SeenShopControls|${(0,CY.h)("connectedGame",(YY=>YY.gameNameWithVariation))}`, FY = () => (!(0, xY.k)() || null !== (0, KY.b)("OpenShop")) && !fY.k.getItem(yY) && ZY.c.get("shopInfo") && !QY, DY = () => (BY(!0), fY.k.setItem(yY, !0), (0, xY.k)() || pY.n.Rp("showShopTouchTutorial"), setTimeout((() => {
        BY(!1)
      }), 7e3));
      (0, lY.useEffect)((() => {
        let YY;
        const QY = pY.n.subscribe("showShopTutorial", (() => {
          FY() && (YY = DY())
        }));
        return () => {
          clearTimeout(YY), pY.n.unsubscribe(QY)
        }
      }), [QY]);
      const GY = (0, lY.useRef)();
      return (0, VY.h)("currencyAmounts", (YY => {
        if (FY()) {
          let bY = !1;
          const lY = ZY.c.get("shopInfo");
          for (const HY in lY) {
            for (const vY in lY[HY].items) {
              var QY;
              const qY = lY[HY].items[vY];
              if (void 0 !== qY.currency && YY[qY.currency] && qY.cost <= YY[qY.currency].amount && (null === (QY = qY.hidden) || void 0 === QY || !QY)) {
                bY = !0;
                break
              }
            }
            if (bY) break
          }
          bY && (GY.current = DY())
        }
      })), (0, lY.useEffect)((() => () => {
        clearTimeout(GY.current)
      }), [QY]), !qY || HY && !vY ? null : (0, AY.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: bY && !HY ? null : (0, AY.jsx)(hY, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41568: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => rY,
      d: () => jY
    });
    var lY = bY(64);
    const HY = bY.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      vY = bY.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      qY = bY.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      BY = bY.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      VY = bY.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      yY = bY.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      pY = bY.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      ZY = bY.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      fY = bY.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      CY = bY.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      oY = bY.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      FY = bY.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      xY = bY.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      KY = bY.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      eY = bY.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      DY = bY.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      GY = bY.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      AY = bY.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      LY = bY.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var mY = bY(3088),
      PY = bY(6228);
    const rY = {
      "aurora-cyan": HY,
      "aurora-green": vY,
      "aurora-ridge": qY,
      "aurora-violet": BY,
      "bee-comb": VY,
      "candy-cane": yY,
      "halloween-bat-body": pY,
      "halloween-bat-wing": ZY,
      "halloween-bat-wing-right": fY,
      "halloween-hills-far": CY,
      "halloween-hills-near": oY,
      "halloween-manor": FY,
      "halloween-manor-windows": xY,
      "halloween-tree": KY,
      "jingle-bell": eY,
      "jingle-bow": DY,
      "jingle-garland": GY,
      "jingle-mistletoe": AY,
      "snowflakes-crystal": LY
    };

    function jY() {
      (0, lY.useEffect)((() => {
        (0, PY.f)((() => {
          for (const YY of Object.values(rY))(0, mY.h)(YY)
        }))
      }), [])
    }
  },
  41500: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => nx
    });
    bY(41491);
    var lY = bY(2411),
      HY = bY(64),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(3265),
      VY = bY(1897),
      yY = bY(2503),
      pY = bY(1418);

    function ZY() {
      const YY = 2e3,
        [QY, bY] = (0, HY.useState)(null),
        [lY, vY] = (0, HY.useState)(null),
        ZY = (0, HY.useRef)(null);
      (0, VY.e)("showBottomMessage", (QY => {
        let {
          message: bY,
          timeoutLength: lY = YY,
          type: HY
        } = QY;
        vY({
          message: bY,
          type: HY
        }), clearTimeout(ZY.current), ZY.current = setTimeout((() => {
          vY(null)
        }), lY)
      })), (0, VY.e)("hideBottomMessage", (YY => {
        vY((QY => (null === QY || void 0 === QY ? void 0 : QY.message) === YY ? null : QY))
      })), (0, VY.e)("showPermanentBottomMessage", (YY => {
        bY(YY)
      })), (0, HY.useEffect)((() => ((0, BY.c)((() => {
        bY(null)
      })), () => {
        clearTimeout(ZY.current)
      })), []);
      const fY = lY || QY;
      return fY ? (0, pY.jsx)("div", {
        className: qY()("BottomScreenMessage", fY.type),
        children: (0, pY.jsx)(yY.b, {
          text: fY.message
        })
      }) : null
    }
    var fY = bY(38467),
      CY = bY(18),
      oY = bY(2547),
      FY = bY(1968),
      xY = bY(4163);

    function KY() {
      let YY;
      const QY = () => {
          clearTimeout(YY), YY = setTimeout((() => {
            oY.gameBridge.latest("connectedGame").replay || (CY.n.Rp("kickedForAfk"), oY.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, FY.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        bY = () => {
          clearTimeout(YY)
        };
      return window.addEventListener("focus", bY), window.addEventListener("blur", QY), () => {
        window.removeEventListener("blur", QY), window.removeEventListener("focus", bY), clearTimeout(YY)
      }
    }
    var eY = bY(1440),
      DY = bY(41507),
      GY = bY(16),
      AY = bY(4158),
      LY = bY(29),
      mY = bY(1517);
    const PY = "SeenSurvivalTouchArm";

    function rY() {
      return (0, pY.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, pY.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const jY = (0, HY.memo)((function() {
      const {
        t: YY
      } = (0, mY.B)(), QY = (0, DY.k)(), [bY, lY] = (0, HY.useState)((() => !LY.k.getItem(PY))), vY = (0, HY.useRef)(0);
      if ((0, HY.useEffect)((() => {
          if (!bY || QY) return;
          LY.k.setItem(PY, !0);
          const YY = performance.now(),
            HY = setTimeout((() => {
              lY(!1)
            }), 9e3 - vY.current);
          return () => {
            clearTimeout(HY), vY.current += performance.now() - YY
          }
        }), [bY, QY]), !bY) return null;
      const BY = [
        ["Stick", YY("controls:touchCardMove")],
        ["Swipe", YY("controls:touchCardLook")],
        ["Hold", YY("controls:touchCardBreak")],
        ["Jump", YY("controls:touchCardJump")]
      ];
      return (0, pY.jsx)("div", {
        className: qY()("TouchControlsCard", {
          Covered: QY
        }),
        children: BY.map((YY => {
          let [QY, bY] = YY;
          return (0, pY.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, pY.jsxs)("div", {
              className: qY()("TouchCardPicture", QY),
              children: [(0, pY.jsx)("div", {
                className: "TouchCardMark"
              }), (0, pY.jsx)(rY, {})]
            }), (0, pY.jsx)("div", {
              children: bY
            })]
          }, QY)
        }))
      })
    }));
    var cY = bY(4809),
      hY = bY(2297),
      wY = bY(3911);

    function dY() {
      var YY;
      const QY = null === (YY = document.querySelector(".JoystickZone")) || void 0 === YY ? void 0 : YY.getBoundingClientRect();
      return QY && QY.width > 0 ? QY : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const gY = (0, HY.memo)((function() {
        const {
          t: YY
        } = (0, mY.B)(), QY = (0, DY.k)();
        (0, cY.c)();
        const [bY, lY] = (0, HY.useState)((() => LY.k.getItem(PY) ? null : "move")), vY = (0, HY.useRef)({
          step: bY,
          covered: QY
        });
        vY.current = {
          step: bY,
          covered: QY
        };
        const BY = null !== bY;
        (0, HY.useEffect)((() => {
          if (BY) return (0, wY.d)()
        }), [BY]), (0, HY.useEffect)((() => {
          if (!BY) return;
          const YY = new Map,
            QY = new Map,
            bY = bY => {
              if (vY.current.covered) return;
              const HY = dY();
              for (const yY of Array.from(bY.changedTouches)) {
                const bY = (qY = HY, BY = yY.clientX, VY = yY.clientY, BY >= qY.left && BY <= qY.right && VY >= qY.top && VY <= qY.bottom);
                QY.set(yY.identifier, {
                  x: yY.clientX,
                  onStick: bY
                }), "break" !== vY.current.step || bY || YY.set(yY.identifier, setTimeout((() => {
                  lY("done")
                }), 700))
              }
              var qY, BY, VY
            },
            HY = YY => {
              for (const bY of Array.from(YY.changedTouches)) {
                const YY = QY.get(bY.identifier);
                void 0 === YY || vY.current.covered || ("move" === vY.current.step && YY.onStick ? lY("look") : "look" === vY.current.step && !YY.onStick && Math.abs(bY.clientX - YY.x) > 30 && lY("break"))
              }
            },
            qY = bY => {
              for (const lY of Array.from(bY.changedTouches)) clearTimeout(YY.get(lY.identifier)), YY.delete(lY.identifier), QY.delete(lY.identifier)
            };
          return document.addEventListener("touchstart", bY, {
            passive: !0
          }), document.addEventListener("touchmove", HY, {
            passive: !0
          }), document.addEventListener("touchend", qY, {
            passive: !0
          }), document.addEventListener("touchcancel", qY, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", bY), document.removeEventListener("touchmove", HY), document.removeEventListener("touchend", qY), document.removeEventListener("touchcancel", qY);
            for (const QY of YY.values()) clearTimeout(QY)
          }
        }), [BY]), (0, HY.useEffect)((() => {
          BY && !QY && LY.k.setItem(PY, !0)
        }), [BY, QY]);
        const [, VY] = (0, HY.useState)(0);
        if ((0, HY.useEffect)((() => {
            if ("move" !== bY) return;
            const YY = setInterval((() => {
              VY((YY => YY + 1))
            }), 500);
            return () => {
              clearInterval(YY)
            }
          }), [bY]), (0, HY.useEffect)((() => {
            if ("done" !== bY) return;
            const YY = setTimeout((() => {
              lY(null)
            }), 2500);
            return () => {
              clearTimeout(YY)
            }
          }), [bY]), null === bY) return null;
        const yY = {
            move: YY("controls:touchCoachMove"),
            look: YY("controls:touchCoachLook"),
            break: YY("controls:touchCoachBreak"),
            done: YY("controls:touchCoachDone")
          } [bY],
          ZY = "move" === bY ? function() {
            var YY;
            const QY = null === (YY = document.querySelector(".JoystickBase")) || void 0 === YY ? void 0 : YY.getBoundingClientRect(),
              bY = QY && QY.width > 0 ? QY : dY();
            return {
              left: bY.right + 4 * (0, hY.getRemInPx)(),
              top: bY.top + bY.height / 2
            }
          }() : null;
        return (0, pY.jsxs)("div", {
          className: qY()("TouchControlsCoach", `Step-${bY}`, {
            Covered: QY
          }),
          children: ["done" !== bY && (0, pY.jsxs)("div", {
            className: "TouchCoachTarget",
            style: ZY ? {
              left: ZY.left,
              top: ZY.top
            } : void 0,
            children: ["move" !== bY && (0, pY.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, pY.jsx)(rY, {})]
          }), (0, pY.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== bY && (0, pY.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(bY) + 1, "/3"
              ]
            }), yY]
          })]
        })
      })),
      zY = (0, HY.memo)((function() {
        const YY = (0, AY.k)("survivalOnboarding"),
          {
            isTouchScreen: QY
          } = (0, GY.o)(["isTouchScreen"]);
        return YY ? (0, pY.jsxs)(pY.Fragment, {
          children: [QY && "coach" === YY.touch && (0, pY.jsx)(gY, {}), QY && "card" === YY.touch && (0, pY.jsx)(jY, {})]
        }) : null
      }));
    var iY = bY(2676);

    function uY(YY) {
      let {
        goals: QY
      } = YY;
      const {
        t: bY
      } = (0, mY.B)(), {
        steps: lY,
        current: HY
      } = QY, vY = lY.filter((YY => YY.done)).length, BY = lY[HY];
      return (0, pY.jsxs)("div", {
        className: qY()("StarterGoalsCard", {
          AllDone: void 0 === BY
        }),
        children: [(0, pY.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, pY.jsx)("span", {
            children: bY("classicGame:starterGoalsTitle")
          }), (0, pY.jsxs)("span", {
            children: [vY, "/", lY.length]
          })]
        }), BY && (0, pY.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, pY.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, pY.jsx)(iY.d, {
              itemName: BY.icon,
              amount: 0
            })
          }), (0, pY.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, pY.jsx)("div", {
              children: bY(BY.textKey)
            }), (0, pY.jsx)("div", {
              className: "StarterGoalsHint",
              children: bY(BY.hintKey)
            })]
          })]
        }, BY.textKey)]
      })
    }
    var OY = bY(1792),
      WY = bY(1813);
    const tY = (0, HY.memo)((function() {
      return (0, cY.c)(), (0, pY.jsx)(EY, {})
    }));
    class EY extends HY.Component {
      constructor(YY) {
        super(YY), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = CY.n.subscribe("TopRightHelper", (YY => {
          this.showQueue.push(YY), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        CY.n.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(YY, QY) {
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
        let YY, QY, bY, lY, HY, vY = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, YY = "slideIn") : "slideOut" === this.state.currState ? YY = "slideOut" : null === this.currMessage && (vY = !1), this.currMessage) {
          const vY = this.currMessage.color || "rgb(102, 102, 102)";
          QY = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === YY ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, bY = {
            backgroundColor: vY
          }, lY = {
            animation: "2s " + ("slideOut" === YY ? "CloseNotification" : "ExpandNotification")
          }, HY = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === YY ? "textDisappear" : "textAppear")
          }
        }
        return vY ? (0, pY.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...QY
          },
          children: [(0, pY.jsx)("div", {
            className: "LeftSide",
            style: bY,
            children: (0, pY.jsx)(WY.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, pY.jsx)("div", {
            className: "RightSide",
            style: lY,
            children: (0, pY.jsx)("div", {
              className: "HelperText",
              style: HY,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var UY = bY(3865),
      NY = bY(9403),
      IY = bY(2743),
      sY = bY(11995),
      nY = bY(6116),
      MY = bY(446),
      aY = bY(438),
      XY = bY(2679),
      TY = bY(2596);
    const RY = -2;
    var SY = bY(38394),
      JY = bY(1843);
    const kY = (YY, QY) => (null === YY || void 0 === YY ? void 0 : YY.idx) === QY ? YY.amount : null,
      YQ = (YY, QY) => {
        let bY = YY,
          lY = !1;
        for (const HY of QY) null !== HY && (lY = !0, bY > 0 && (bY -= HY));
        return {
          displayedAmt: bY,
          shown: !lY || bY > 0
        }
      };
    const QQ = YY => {
      let {
        idx: QY
      } = YY;
      return (0, JY.y)() ? null : (0, pY.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: QY < 9 ? QY + 1 : 0
      })
    };

    function bQ(YY) {
      let {
        idx: QY,
        draggedInfo: bY,
        specialItemInfo: lY,
        craftFlyHoldbackInfo: HY,
        ...vY
      } = YY;
      const qY = QY === RY ? lY : null;
      return (0, pY.jsx)(lQ, {
        idx: QY,
        draggedHeld: kY(bY, QY),
        specialHeld: kY(lY, QY),
        craftHeld: kY(HY, QY),
        specialName: null === qY || void 0 === qY ? void 0 : qY.name,
        specialAmount: null === qY || void 0 === qY ? void 0 : qY.amount,
        specialAttributes: null === qY || void 0 === qY ? void 0 : qY.attributes,
        ...vY
      })
    }
    const lQ = (0, HY.memo)((function(YY) {
      var QY, bY, lY;
      let {
        idx: HY,
        setHovered: vY,
        pointerDown: BY,
        pointerUp: VY,
        draggedHeld: yY,
        specialHeld: ZY,
        craftHeld: fY,
        specialName: CY,
        specialAmount: FY,
        specialAttributes: xY,
        defaultIconB64: KY = null,
        variation: eY,
        isSelected: DY = !1,
        hotbarHighlighted: GY = !1,
        hoverDisabled: AY = !1,
        showNumber: LY = !1,
        showNewDot: mY = !1
      } = YY;
      const PY = (0, TY.h)("inventory", (YY => HY === RY ? null : (0, SY.l)(YY, HY)));
      let rY, jY, cY, hY;
      if (HY === RY) void 0 !== CY && (rY = CY, cY = FY, hY = xY);
      else if (PY) {
        var wY;
        rY = PY.name, jY = PY.icon, cY = null !== (wY = PY.amount) && void 0 !== wY ? wY : 0, hY = PY.attributes
      }
      const dY = null === (QY = hY) || void 0 === QY || null === (bY = QY.customAttributes) || void 0 === bY ? void 0 : bY.enchantmentTier,
        gY = (0, XY.h)(hY),
        {
          displayedAmt: zY,
          shown: uY
        } = YQ(cY, [yY, ZY, fY]),
        OY = rY && uY,
        WY = void 0 !== eY && function(YY, QY) {
          const {
            enchantable: bY,
            salvageable: lY
          } = oY.gameBridge.latest("stationItems");
          return "Enchanting Table" === YY ? !0 === bY[QY] : "Salvaging Table" === YY && !0 === lY[QY]
        }(eY, rY);
      return (0, pY.jsxs)("div", {
        className: qY()("InvenItem", {
          Highlighted: OY && WY,
          Selected: DY,
          HotbarHighlighted: GY,
          HoverDisabled: AY
        }),
        onPointerEnter: () => {
          null === vY || void 0 === vY || vY(!0)
        },
        onPointerLeave: () => {
          null === vY || void 0 === vY || vY(!1)
        },
        onPointerDown: BY,
        onPointerUp: VY,
        "data-inven-idx": HY,
        children: [OY && (0, pY.jsx)(iY.d, {
          itemName: null !== (lY = jY) && void 0 !== lY ? lY : rY,
          amount: zY,
          enchantmentTier: dY,
          bar: gY
        }), OY && mY && (0, pY.jsx)("div", {
          className: "InvenItemNewDot"
        }), LY && (0, pY.jsx)(QQ, {
          idx: HY
        }), KY && !OY && (0, pY.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${KY})`
          }
        })]
      })
    }));
    var HQ = bY(11818),
      vQ = bY(41519);

    function qQ(YY) {
      var QY, bY, lY, vY;
      let {
        slotIdx: BY
      } = YY;
      const ZY = (0, TY.h)("hotbar", (YY => {
          var QY;
          return null !== (QY = YY.items[BY]) && void 0 !== QY ? QY : null
        })),
        fY = (0, TY.h)("hotbar", (YY => YY.ammo)),
        [CY, oY] = (0, HY.useState)(!1),
        FY = (0, HY.useRef)(null),
        [xY, KY] = (0, HY.useState)(null),
        [eY, DY] = (0, HY.useState)(null),
        GY = (0, AY.f)("maxAuraLevel"),
        LY = (0, nY.i)(),
        mY = (0, UY.c)(),
        PY = (0, HY.useCallback)((() => {
          if (clearTimeout(FY.current), ZY) {
            var YY, QY, bY, lY;
            const BY = ZY.displayName,
              VY = [],
              yY = Array.isArray(BY) ? BY : [BY],
              pY = {
                fontStyle: null !== (YY = ZY.attributes.customAttributes) && void 0 !== YY && YY.author ? "italic" : "normal"
              };
            for (const YY of yY) YY.str ? VY.push(YY) : VY.push({
              str: YY,
              style: pY
            });
            if (null !== (QY = ZY.attributes.customAttributes) && void 0 !== QY && QY.enchantments) {
              VY.push(" ");
              const YY = Object.entries(ZY.attributes.customAttributes.enchantments).sort(((YY, QY) => QY[1] - YY[1])),
                QY = ZY.attributes.customAttributes.enchantmentData;
              for (const [bY, lY] of YY) {
                var HY, vY;
                const YY = null !== (HY = null === QY || void 0 === QY || null === (vY = QY[bY]) || void 0 === vY ? void 0 : vY.icon) && void 0 !== HY ? HY : `${bY} Enchantment`;
                var qY;
                if (lY < 4)
                  for (let QY = 0; QY < lY; QY++) VY.push({
                    icon: YY,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else VY.push({
                  icon: YY,
                  style: {
                    fontSize: "1.5em"
                  }
                }), VY.push(null !== (qY = (0, MY.M)(lY)) && void 0 !== qY ? qY : lY.toString())
              }
            }
            KY(VY), DY(null !== (bY = null === (lY = ZY.attributes.customAttributes) || void 0 === lY ? void 0 : lY.enchantmentTier) && void 0 !== bY ? bY : null)
          } else KY(null), DY(null);
          oY(!0), mY();
          const BY = null === ZY || void 0 === ZY ? void 0 : ZY.attributes.customAttributes;
          void 0 === (null === BY || void 0 === BY ? void 0 : BY.shotsLeft) && (FY.current = setTimeout((() => {
            oY(!1)
          }), 2e3))
        }), [null === ZY || void 0 === ZY ? void 0 : ZY.name, BY, null === ZY || void 0 === ZY ? void 0 : ZY.instance, null === ZY || void 0 === ZY ? void 0 : ZY.displayName]);
      (0, HY.useEffect)((() => (PY(), () => {
        clearTimeout(FY.current), oY(!1)
      })), [null === ZY || void 0 === ZY ? void 0 : ZY.name, BY, null === ZY || void 0 === ZY ? void 0 : ZY.instance, PY]);
      const rY = null === ZY || void 0 === ZY || null === (QY = ZY.attributes.customAttributes) || void 0 === QY ? void 0 : QY.shotsLeft,
        jY = void 0 === rY ? null : (0, pY.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${rY}|${ZY.requiresAmmo?`${fY}x${ZY.clipSize}`:ZY.clipSize}`
        }),
        cY = (0, HQ.o)();
      (0, VY.e)(vQ.e, mY);
      const hY = ZY && null !== (bY = null === (lY = (0, vQ.j)()) || void 0 === lY ? void 0 : lY(ZY)) && void 0 !== bY ? bY : null;
      return (0, pY.jsx)(pY.Fragment, {
        children: CY && ZY && !cY.showing && !LY ? (0, pY.jsxs)("div", {
          className: qY()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === GY,
            Enchanted: null !== eY
          }),
          style: {
            "--enchantmentColour": null !== (vY = MY.mb[eY]) && void 0 !== vY ? vY : MY.mb.None,
            "--duration": eY ? (0, MY.gb)(eY) + "s" : void 0
          },
          children: [hY, null === hY && eY && (0, pY.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, pY.jsx)(yY.b, {
              text: xY
            }), jY]
          }), null === hY && (0, pY.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, pY.jsx)(yY.b, {
              text: xY
            }), jY]
          })]
        }) : null
      })
    }
    let BQ = 0;

    function VQ() {
      return BQ += 1, BQ
    }

    function yQ(YY, QY) {
      let bY = 0;
      for (const lY of YY) "ingredient" !== lY.kind && lY.eq === QY && (bY += lY.amount);
      return bY > 0 ? {
        idx: QY,
        amount: bY
      } : null
    }

    function pQ(YY) {
      var QY, bY;
      let {
        anim: lY,
        onComplete: vY
      } = YY;
      const BY = null !== (QY = lY.delayMs) && void 0 !== QY ? QY : 0,
        VY = null !== (bY = lY.durationMs) && void 0 !== bY ? bY : 350,
        [yY, ZY] = (0, HY.useState)(lY.from),
        [fY, CY] = (0, HY.useState)(0 === BY),
        [oY, FY] = (0, HY.useState)(!1),
        xY = (0, HY.useRef)(!1);
      return (0, HY.useEffect)((() => {
        let YY, QY;
        const bY = () => {
            xY.current = !0, CY(!0), YY = requestAnimationFrame((() => {
              QY = requestAnimationFrame((() => {
                ZY({
                  x: lY.to.x,
                  y: lY.to.y
                }), FY(!0)
              }))
            }))
          },
          HY = xY.current ? 0 : BY;
        let qY;
        HY > 0 ? qY = setTimeout(bY, HY) : bY();
        const yY = setTimeout((() => {
          vY(lY.id)
        }), HY + VY + 50);
        return () => {
          clearTimeout(qY), cancelAnimationFrame(YY), cancelAnimationFrame(QY), clearTimeout(yY)
        }
      }), [lY.id, lY.to.x, lY.to.y, vY, BY, VY]), (0, pY.jsx)("div", {
        className: qY()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === lY.kind,
          Waiting: !fY,
          Arrived: oY
        }),
        style: {
          left: yY.x,
          top: yY.y,
          "--fly-duration": `${VY}ms`
        },
        children: (0, pY.jsx)(iY.d, {
          itemName: lY.itemName,
          amount: lY.amount
        })
      })
    }
    var ZQ = bY(1393),
      fQ = bY(1406),
      CQ = bY(739),
      oQ = bY(6037),
      FQ = bY(6046);
    var xQ = bY(1197),
      KQ = bY(1436),
      eQ = bY(4293),
      DQ = bY(12109);

    function GQ(YY) {
      return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(YY)) >= 0
    }

    function AQ() {
      const YY = document.documentElement.classList;
      return !DQ.j.some((QY => YY.contains(QY))) && GQ("--touch-hotbar-open-ends-spare")
    }
    var LQ = bY(12134),
      mQ = bY(12118),
      PQ = bY(12106);
    const rQ = "--touch-hotbar-moved-keys-reach";

    function jQ(YY) {
      var QY, bY, lY;
      const HY = YY.documentElement,
        vY = HY.classList,
        qY = null === (QY = YY.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === QY ? void 0 : QY.closest(".BottomMiddleElements"),
        BY = YY.querySelector(".EntireInventoryWrapper"),
        VY = null === BY || void 0 === BY ? void 0 : BY.querySelector(".Inventory");
      if (!vY.contains("TouchHotbar") || !vY.contains("TouchHotbarKeysAbove") || !DQ.k.some((YY => vY.contains(YY))) || null === qY || void 0 === qY || !qY.classList.contains("TouchInventoryOpen") || !BY || !VY || !1 !== (null === (bY = YY.defaultView) || void 0 === bY || null === (lY = bY.matchMedia) || void 0 === lY ? void 0 : lY.call(bY, PQ.c).matches)) return void HY.style.removeProperty(rQ);
      const yY = HY.style.getPropertyValue(rQ);
      HY.style.setProperty(rQ, "0px");
      const pY = VY.getBoundingClientRect();
      if (0 === pY.width) return void("" === yY ? HY.style.removeProperty(rQ) : HY.style.setProperty(rQ, yY));
      const ZY = Array.from(qY.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        fY = ZY.filter((YY => YY.hasAttribute("data-pressing"))).map((YY => {
          const QY = YY.style.transform;
          return YY.style.transform = "none", {
            key: YY,
            own: QY
          }
        })),
        CY = ZY.map(mQ.g).filter((YY => null !== YY));
      for (const {
          key: oY,
          own: FY
        }
        of fY) oY.style.transform = FY;
      HY.style.setProperty(rQ, `${function(YY,QY,bY){const lY=YY.filter((YY=>YY.left<QY.right+DQ.d&&YY.right>QY.left-DQ.d));if(0===lY.length)return 0;const HY=Math.min(...lY.map((YY=>YY.top)));return Math.max(0,Math.ceil(bY-HY))}(CY,pY,BY.getBoundingClientRect().bottom)}px`)
    }
    var cQ = bY(1593),
      hQ = bY(38430),
      wQ = bY(38403),
      dQ = bY(4196);
    const gQ = new Set(["inventory", "ironChestPasskeyInput"]);
    var zQ = bY(6310),
      iQ = bY(2762),
      uQ = bY(6646);
    const OQ = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      WQ = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let tQ = null;

    function EQ() {
      var YY, QY;
      return null !== (YY = null === (QY = tQ) || void 0 === QY ? void 0 : QY.state) && void 0 !== YY ? YY : null
    }

    function UQ(YY) {
      if (!(0, uQ.d)()) return void CY.n.Rp("inventoryDraggedItemUpdated", YY);
      const QY = function(YY) {
          return WQ.flatMap((QY => {
            if ("draggedInfo" !== QY && "specialItemInfo" !== QY) return [YY[QY]];
            const bY = YY[QY];
            return [bY, ...OQ.map((YY => null === bY || void 0 === bY ? void 0 : bY[YY]))]
          }))
        }(YY),
        bY = null === tQ || (lY = tQ.key, HY = QY, !lY.every(((YY, QY) => Object.is(YY, HY[QY]))));
      var lY, HY;
      tQ = {
        state: YY,
        key: QY
      }, bY && CY.n.Rp("inventoryDraggedItemUpdated", YY)
    }

    function NQ() {
      tQ = null
    }
    var IQ = bY(6643);
    const sQ = (0, HY.memo)((function() {
        (0, IQ.m)();
        const [YY, QY] = (0, HY.useState)(0), bY = (0, AY.k)("useFullInventory"), lY = (0, AY.f)("highlightedHotbarSlots"), {
          isTouchScreen: vY,
          deathScreenShown: BY
        } = (0, GY.o)(["isTouchScreen", "deathScreenShown"]), yY = (0, ZQ.j)(), ZY = null !== yY && "inventory" !== yY, fY = (0, iQ.b)(), FY = function(YY, QY, bY) {
          return YY && !QY && !bY
        }(BY, fY, (0, zQ.j)()), xY = function(YY) {
          const QY = (0, xQ.n)(((YY, QY) => `${YY}:${(0,KQ.f)(YY,QY)?"portrait":"landscape"}`)),
            [bY, lY] = (0, HY.useState)((() => GQ("--touch-hotbar-ends-spare"))),
            [vY, qY] = (0, HY.useState)(AQ);
          return (0, HY.useLayoutEffect)((() => {
            lY(GQ("--touch-hotbar-ends-spare"))
          }), [QY]), (0, HY.useLayoutEffect)((() => {
            qY(AQ())
          }), [QY, YY]), (0, VY.e)(eQ.f, (() => {
            lY(GQ("--touch-hotbar-ends-spare")), qY(AQ())
          })), bY || YY && vY
        }(fY), KY = vY && !xY;
        ! function(YY, QY, bY) {
          (0, HY.useLayoutEffect)((() => {
            const lY = document.documentElement.classList;
            return YY && (lY.add("TouchHotbar"), lY.toggle("TouchHotbarKeysAbove", QY), lY.toggle("TouchHotbarHasBag", bY)), (0, oQ.h)(), CY.n.Rp(FQ.c), () => {
              lY.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarHasBag"), (0, oQ.h)(), CY.n.Rp(FQ.c)
            }
          }), [YY, QY, bY])
        }(vY, KY, bY);
        const [eY, DY] = (0, NY.b)("changedHotbarUsingNumkeys", !0), LY = (0, TY.h)("hotbar", (YY => YY.selectedSlot)), mY = null !== LY && void 0 !== LY ? LY : YY, PY = (0, nY.q)(), rY = (0, UY.c)(), jY = (0, HY.useRef)((0, uQ.d)() ? EQ() : null), cY = (0, VY.f)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, VY.e)("inventoryDraggedItemUpdated", (YY => {
          jY.current = YY, rY()
        })), (0, HY.useEffect)((() => {
          const YY = (0, uQ.d)() ? EQ() : null;
          YY !== jY.current && (jY.current = YY, rY())
        }), [rY]), (0, TY.c)("hotbarScrolled", (YY => {
          null === LY && wY(YY)
        })), (0, TY.c)("hotbarSlotRequested", (YY => {
          hY(YY), DY(!1)
        })), (0, TY.c)("numberKeyPressed", (() => {
          DY(!1)
        })), (0, TY.c)("hotbarDropRequested", (YY => {
          if (PY) return;
          const QY = oY.gameBridge.latest("hotbar").items[mY];
          if (QY) {
            var bY;
            const lY = YY && null !== (bY = QY.amount) && void 0 !== bY ? bY : 1;
            oY.gameBridge.send("removeInventoryItem", {
              slot: mY,
              amount: lY,
              drop: !0
            })
          }
        }));
        const hY = YY => {
            oY.gameBridge.send("selectHotbarSlot", YY), QY(YY)
          },
          wY = YY => {
            PY || hY((mY + YY + CQ.n) % CQ.n)
          };
        let dY, gY = null,
          zY = null,
          iY = YY => YY => {},
          uY = YY => QY => {
            PY || hY(YY)
          },
          OY = YY => YY => {},
          WY = [];
        if (fY) {
          var tY;
          const YY = jY.current;
          if (null === YY || void 0 === YY || !YY.setHovered) return (0, pY.jsx)("div", {
            className: qY()("HotBarContainer", {
              Touch: vY,
              KeysAbove: KY
            }),
            children: (0, pY.jsx)("div", {
              className: "HotBar"
            })
          });
          gY = YY.draggedInfo, zY = YY.specialItemInfo, iY = YY.setHovered, uY = YY.pointerDown, OY = YY.pointerUp, dY = YY.variation, WY = null !== (tY = YY.craftFlyAnims) && void 0 !== tY ? tY : []
        }
        return (0, pY.jsxs)("div", {
          className: qY()("HotBarContainer", {
            Touch: vY,
            PopupOpen: vY && ZY,
            KeysAbove: KY
          }),
          children: [(0, pY.jsxs)("div", {
            className: qY()("HotBar", {
              HoverDisabled: cY
            }),
            children: [vY && (0, pY.jsx)(nQ, {
              useFullInventory: bY,
              inventoryOpen: fY,
              bagHidden: FY
            }), !vY && (0, pY.jsxs)(pY.Fragment, {
              children: [(0, pY.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, pY.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, pY.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((YY, QY) => (0, pY.jsx)(bQ, {
                idx: QY,
                draggedInfo: gY,
                specialItemInfo: zY,
                craftFlyHoldbackInfo: yQ(WY, QY),
                setHovered: iY(QY),
                pointerDown: uY(QY),
                pointerUp: OY(QY),
                variation: dY,
                isSelected: QY === mY,
                hotbarHighlighted: !0 === (null === lY || void 0 === lY ? void 0 : lY.includes(QY)),
                hoverDisabled: cY,
                showNumber: eY && !vY
              }, QY)))
            }), !vY && (0, pY.jsxs)(pY.Fragment, {
              children: [(0, pY.jsx)("div", {
                className: "HotBarFiller"
              }), (0, pY.jsxs)("div", {
                className: qY()("HotBarBagStack", {
                  NoBag: !bY
                }),
                children: [(0, pY.jsx)(MQ, {
                  holdingItem: null !== gY
                }), (0, pY.jsx)("div", {
                  className: qY()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !bY || FY
                  }),
                  onPointerDown: () => {
                    ZQ.c.toggleDialog("inventory")
                  },
                  children: (0, pY.jsx)(TQ, {})
                })]
              })]
            })]
          }), (0, pY.jsx)(qQ, {
            slotIdx: mY
          })]
        })
      })),
      nQ = (0, HY.memo)((function(YY) {
        let {
          useFullInventory: QY,
          inventoryOpen: bY,
          bagHidden: lY
        } = YY;
        const vY = (0, AY.f)("maxAuraLevel"),
          BY = (0, HY.useRef)(null),
          VY = (0, nY.m)(),
          yY = (0, sY.d)() && !VY;
        return function(YY, QY, bY) {
            (0, HY.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", QY), CY.n.Rp(FQ.c), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [QY]), (0, HY.useLayoutEffect)((() => {
              const QY = YY.current.closest(".BottomMiddleElements");
              return QY.classList.toggle("TouchInventoryOpen", bY), () => {
                QY.classList.remove("TouchInventoryOpen")
              }
            }), [YY, bY])
          }(BY, yY, bY), (0, LQ.g)(BY, yY, bY),
          function(YY, QY) {
            (0, HY.useLayoutEffect)((() => {
              if (!QY || !YY.current) return;
              const bY = new ResizeObserver((() => {
                BY()
              }));
              let lY = null;
              const HY = () => {
                const YY = document.querySelector(".EntireInventoryWrapper .Inventory");
                return YY && YY !== lY && (lY = YY, bY.observe(YY)), null !== YY
              };
              let vY = null,
                qY = 0;
              const BY = () => {
                vY ??= requestAnimationFrame((() => {
                  vY = null;
                  const YY = HY();
                  jQ(document), !YY && ++qY < 60 && BY()
                }))
              };
              HY(), jQ(document), BY(), bY.observe(YY.current), window.addEventListener("resize", BY);
              const VY = [(0, CY.p)(eQ.f, BY), (0, CY.p)(FQ.c, BY)];
              return () => {
                bY.disconnect(), window.removeEventListener("resize", BY);
                for (const YY of VY) YY();
                null !== vY && cancelAnimationFrame(vY), document.documentElement.style.removeProperty(rQ)
              }
            }), [YY, QY])
          }(BY, bY), (0, pY.jsxs)("div", {
            ref: BY,
            className: qY()("TouchInventoryKeys", {
              NoAuraBar: 0 === vY,
              InventoryOpen: bY
            }),
            children: [(0, pY.jsx)(MQ, {
              touchKey: !0
            }), (0, pY.jsx)("div", {
              className: qY()("TouchInventoryKey BagKey", {
                Hidden: !QY,
                HiddenByDeathScreen: lY
              }),
              ...cQ.h,
              children: (0, pY.jsx)(TQ, {
                touchKey: !0
              })
            })]
          })
      })),
      MQ = (0, HY.memo)((function(YY) {
        var QY, bY;
        let {
          touchKey: lY = !1,
          holdingItem: HY = !1
        } = YY;
        const vY = (0, sY.d)(),
          BY = (0, nY.m)(),
          VY = (0, hQ.e)(),
          yY = lY && null !== (QY = null === VY || void 0 === VY ? void 0 : VY.opens) && void 0 !== QY ? QY : null;
        return (0, pY.jsx)("div", {
          className: lY ? qY()("TouchInventoryKey ShopKey", {
            Hidden: !vY || BY,
            ShopKeyGlow: null !== yY
          }) : qY()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !vY
          }),
          ...lY ? cQ.h : {},
          children: (0, pY.jsx)(IY.c, {
            icon: (0, MY.kc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              HY || (null !== yY ? CY.n.Rp(wQ.n, yY) : vY && ZQ.c.openPage(aY.n.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (bY = null === VY || void 0 === VY ? void 0 : VY.goldDot) && void 0 !== bY ? bY : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function aQ(YY) {
      let {
        player: QY
      } = YY;
      return QY.some((YY => null !== YY && MY.Wc.includes(YY.name)))
    }

    function XQ(YY) {
      YY.creative || LY.k.getItem("LogInInventoryRedDotTutorialComplete") || (aQ(YY) ? (CY.n.Rp("RedDotOpenInventoryIcon", !0), CY.n.Rp("TouchTutorialOpenInventoryIcon", !0)) : (CY.n.Rp("RedDotOpenInventoryIcon", !1), CY.n.Rp("TouchTutorialOpenInventoryIcon", !1)))
    }
    const TQ = (0, HY.memo)((function(YY) {
      let {
        touchKey: QY = !1
      } = YY;
      return (0, HY.useEffect)((() => {
        (0, nY.e)() || XQ(oY.gameBridge.latest("inventory"))
      }), []), (0, TY.c)("inventory", (YY => {
        (0, nY.e)() || XQ(YY)
      })), (0, VY.e)("appManagerUpdated|menuStack", (YY => {
        "inventory" === (0, fQ.s)(YY) && !(0, nY.e)() && aQ(oY.gameBridge.latest("inventory")) && (LY.k.setItem("LogInInventoryRedDotTutorialComplete", !0), CY.n.Rp("RedDotOpenInventoryIcon", !1), CY.n.Rp("TouchTutorialOpenInventoryIcon", !1))
      })), QY ? (0, pY.jsx)(IY.c, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          ZQ.c.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, pY.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          ZQ.c.toggleDialog("inventory")
        },
        children: (0, pY.jsx)(IY.c, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: YY => {
            ZQ.c.toggleDialog("inventory"), YY.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var RQ = bY(4296),
      SQ = bY(1853);
    const JQ = (0, SQ.h)((YY => YY.PadSneakChip));

    function kQ(YY) {
      const [QY, bY, lY] = function(YY) {
        const QY = parseInt(YY.substring(1), 16),
          bY = (QY >> 16) / 255,
          lY = (QY >> 8 & 255) / 255,
          HY = (255 & QY) / 255,
          vY = Math.max(bY, lY, HY),
          qY = Math.min(bY, lY, HY),
          BY = (vY + qY) / 2,
          VY = vY - qY;
        if (0 === VY) return [0, 0, BY];
        const yY = VY / (1 - Math.abs(2 * BY - 1));
        let pY;
        pY = vY === bY ? (lY - HY) / VY % 6 : vY === lY ? (HY - bY) / VY + 2 : (bY - lY) / VY + 4;
        return [(60 * pY + 360) % 360, yY, BY]
      }(YY), HY = 0 === bY ? 0 : Math.min(.6, bY + .03), vY = lY > .5 ? -1 : 1, qY = Yb(lY + .09 * vY);
      return {
        panel: YY,
        slot: Qb(QY, HY, qY),
        slotSelected: Qb(QY, HY, Yb(qY + .2 * vY)),
        slotUnavailable: Qb(QY, HY, Yb(lY + -.1 * vY))
      }
    }

    function Yb(YY) {
      return Math.min(1, Math.max(0, YY))
    }

    function Qb(YY, QY, bY) {
      const lY = (1 - Math.abs(2 * bY - 1)) * QY,
        HY = lY * (1 - Math.abs(YY / 60 % 2 - 1)),
        vY = bY - lY / 2;
      let qY;
      return qY = YY < 60 ? [lY, HY, 0] : YY < 120 ? [HY, lY, 0] : YY < 180 ? [0, lY, HY] : YY < 240 ? [0, HY, lY] : YY < 300 ? [HY, 0, lY] : [lY, 0, HY], "#" + qY.map((YY => function(YY) {
        return Math.round(255 * YY).toString(16).padStart(2, "0")
      }(YY + vY))).join("")
    }
    var bb = bY(4171),
      lb = bY(38294),
      Hb = bY(38296);

    function vb() {
      (0, HY.useEffect)((() => function(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          bY = null,
          lY = -1 / 0,
          HY = null;
        const vY = () => {
          HY = null;
          const vY = (0, lb.f)((0, Hb.d)());
          vY !== bY && (bY = vY, lY = QY(), YY(vY))
        };
        vY();
        const qY = (0, Hb.h)((() => {
          null === HY && (HY = setTimeout(vY, Math.max(0, lY + 500 - QY())))
        }));
        return () => {
          qY(), null !== HY && (clearTimeout(HY), HY = null)
        }
      }((YY => {
        oY.gameBridge.send("setServerCookie", {
          key: bb.c,
          value: YY
        })
      }))), [])
    }
    var qb = bY(41521),
      Bb = bY.n(qb),
      Vb = bY(6673),
      yb = bY(105),
      pb = bY(781),
      Zb = bY(2092),
      fb = bY(2220),
      Cb = bY(2528),
      ob = bY(2753),
      Fb = bY(5345),
      xb = bY(41526),
      Kb = bY(41558),
      eb = bY(1929);

    function Db(YY, QY) {
      for (let bY = 0; bY < YY.length; bY++)
        if (YY[bY].identifier === QY) return YY[bY];
      return null
    }

    function Gb(YY, QY) {
      return null !== Db(YY, QY)
    }
    var Ab = bY(6599),
      Lb = bY(1604);
    const mb = ["touchstart", "touchend", "touchcancel"];
    const Pb = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = YY => {
          this.touchesDown = YY.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const YY of mb) window.addEventListener(YY, this.countTouches, {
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
          x: YY,
          y: QY,
          viewportTop: bY,
          viewportLeft: lY
        } = this.saved, HY = window.visualViewport;
        if (window.scrollX === YY && window.scrollY === QY && HY.offsetTop === bY && HY.offsetLeft === lY || window.scrollTo(YY, QY), this.settled) {
          this.saved = null, this.settled = !1;
          for (const YY of mb) window.removeEventListener(YY, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    Ab.d.onRelease((() => {
      Pb.keyboardSettled()
    }));
    var rb = bY(11905),
      jb = bY(11903);

    function cb() {
      const {
        t: YY
      } = (0, mY.B)(), [QY, bY] = (0, HY.useState)(!1), [lY, vY] = (0, HY.useState)(0), [BY, VY] = (0, HY.useState)(null), yY = (0, HY.useRef)(null), ZY = (0, HY.useRef)(null), fY = (0, rb.n)();
      (0, HY.useEffect)((() => {
        if (!QY) return;
        const YY = YY => {
          var QY;
          YY.target instanceof Node && null !== (QY = yY.current) && void 0 !== QY && QY.contains(YY.target) || bY(!1)
        };
        return document.addEventListener("pointerdown", YY, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", YY, {
            capture: !0
          })
        }
      }), [QY]), (0, HY.useEffect)((() => {
        const YY = lY - performance.now();
        if (!QY || YY <= 0) return;
        const bY = setTimeout((() => {
          vY(0)
        }), YY);
        return () => {
          clearTimeout(bY)
        }
      }), [QY, lY]), (0, HY.useLayoutEffect)((() => {
        var YY;
        const bY = ZY.current,
          lY = yY.current;
        if (!QY || !bY || !lY) return void VY(null);
        const HY = () => {
          const YY = lY.getBoundingClientRect(),
            QY = window.innerWidth - 8 - YY.left;
          bY.style.maxWidth = `${QY>=256?QY:window.innerWidth-16}px`;
          const HY = Math.max(8, Math.min(YY.left, window.innerWidth - 8 - bY.offsetWidth));
          VY({
            above: YY.bottom + bY.offsetHeight + 8 > window.innerHeight && YY.top > window.innerHeight - YY.bottom,
            shiftPx: HY - YY.left
          })
        };
        HY();
        const vY = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(HY);
        null === vY || void 0 === vY || vY.observe(null !== (YY = lY.closest(".Chat")) && void 0 !== YY ? YY : lY);
        const qY = (0, xQ.q)(HY);
        return () => {
          null === vY || void 0 === vY || vY.disconnect(), qY()
        }
      }), [QY]);
      const CY = lY > performance.now();
      return (0, pY.jsxs)("div", {
        ref: yY,
        className: "QuickChat",
        children: [(0, pY.jsx)("button", {
          type: "button",
          className: qY()("QuickChatIconWrapper SmallTextLight", {
            Open: QY
          }),
          "aria-label": YY("touchKeys:quickChat"),
          "aria-expanded": QY,
          ...(0, eb.i)((() => {
            bY(!QY), vY(jb.f.nextClaimMs())
          }), "pointerup"),
          children: (0, pY.jsx)(WY.e, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), QY && (0, pY.jsx)("div", {
          ref: ZY,
          className: qY()("QuickChatMenu", {
            Above: null === BY || void 0 === BY ? void 0 : BY.above
          }),
          style: {
            left: (null === BY || void 0 === BY ? void 0 : BY.shiftPx) || void 0
          },
          role: "menu",
          children: fY.map(((YY, QY) => (0, pY.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: qY()("QuickChatPhrase SmallTextLight", {
              Waiting: CY
            }),
            "aria-disabled": CY,
            ...(0, eb.i)((() => {
              var QY;
              jb.f.claim(performance.now()) ? (bY(!1), null === (QY = (0, fb.d)()) || void 0 === QY || QY.sendLine(YY)) : vY(jb.f.nextClaimMs())
            }), "pointerup"),
            children: (0, pY.jsx)("span", {
              className: "QuickChatPhraseText",
              children: YY
            })
          }, jb.e[QY])))
        })]
      })
    }
    var hb = bY(37971),
      wb = bY(41568),
      db = bY(4148);
    const gb = bY(41686),
      zb = ["enter", "t", "/"];

    function ib() {
      var YY, QY;
      (0, ob.d)();
      const bY = null !== (YY = null === (QY = (0, SQ.e)()) || void 0 === QY ? void 0 : QY.getBoundButton("keyboardChannel")) && void 0 !== YY ? YY : null;
      return bY ? (0, pY.jsx)(Cb.b, {
        className: "ChatInputChannelGlyph",
        glyph: bY
      }) : null
    }

    function ub() {
      const {
        t: YY
      } = (0, mY.B)(), {
        isTouchScreen: QY,
        isChatFoldedByPostMatch: bY
      } = (0, GY.o)(["isTouchScreen", "isChatFoldedByPostMatch"]), lY = (0, iQ.b)(), vY = QY && lY, BY = (0, JY.y)(), [ZY, fY] = (0, HY.useState)(!1), CY = (0, HY.useRef)(ZY), FY = (0, HY.useRef)(null), {
        messages: KY,
        reportedPlayers: eY,
        channel: DY
      } = (0, Fb.q)(), AY = (0, HY.useRef)(0), LY = (0, HY.useRef)(""), PY = (0, HY.useRef)(null);
      var rY;
      rY = PY, (0, HY.useEffect)((() => {
        if (!(0, yb.isIOS)()) return;
        const YY = rY.current;
        let QY = null;
        const bY = bY => {
            const lY = bY.changedTouches[0];
            QY = "none" === getComputedStyle(YY).pointerEvents ? {
              id: lY.identifier,
              y: lY.clientY
            } : null
          },
          lY = bY => {
            const lY = QY,
              HY = lY && Db(bY.changedTouches, lY.id);
            HY && (bY.preventDefault(), YY.scrollBy({
              top: lY.y - HY.clientY,
              behavior: "instant"
            }), lY.y = HY.clientY)
          };
        return YY.addEventListener("touchstart", bY, {
          passive: !0
        }), YY.addEventListener("touchmove", lY, {
          passive: !1
        }), () => {
          YY.removeEventListener("touchstart", bY), YY.removeEventListener("touchmove", lY)
        }
      }), [rY]);
      const [jY, cY] = (0, HY.useState)(!1), [wY, dY] = (0, HY.useState)(!1), gY = (0, HY.useRef)(jY), zY = (0, HY.useRef)(null), iY = (0, HY.useRef)(!1), uY = (0, HY.useRef)(null), OY = (0, HY.useRef)(null), tY = (0, HY.useRef)(null), EY = (0, HY.useRef)(sY);
      EY.current = sY;
      const UY = (0, xY.h)();

      function NY() {
        CY.current = !1, fY(!1), OY.current.blur()
      }

      function IY(YY) {
        gY.current = YY, cY(YY)
      }

      function sY() {
        const YY = OY.current.value;
        OY.current.value = "", nY(YY)
      }

      function nY(YY) {
        (0, Fb.m)(YY), (0, hb.f)(), AY.current = 0, IY(!1)
      }

      function aY(YY, QY) {
        0 === AY.current && (LY.current = OY.current.value);
        const bY = (0, Fb.k)(AY.current + YY, QY);
        AY.current = bY.stepsBack, OY.current.value = 0 === bY.stepsBack ? LY.current : bY.text, setTimeout((() => {
          OY.current && OY.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function XY() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        PY.current && (!YY && gY.current || (PY.current.scrollTop = 1e5))
      }
      return (0, Vb.d)(!0, ZY, "ChatComponent", !0), (0, HY.useEffect)((() => ((0, hb.l)(ZY), () => {
          (0, hb.l)(!1)
        })), [ZY]), (0, wb.d)(), (0, VY.e)("appManagerUpdated|menuStack", (() => {
          (0, Zb.x)() && fY(!1)
        })), (0, HY.useEffect)((() => {
          OY.current.addEventListener("blur", (YY => {
            if (null === OY.current) return;
            Array.from(document.querySelectorAll(":hover")).some((YY => YY.classList.contains("ChatInputChannel") || YY.classList.contains("ChatMsgSelectWrapper"))) || ((0, yb.isMobile)() && CY.current && "" !== OY.current.value && EY.current(), fY(!1))
          }));
          const YY = YY => {
            FY.current.contains(YY.target) || (0, fb.o)(YY.target) || fY(!1)
          };
          document.addEventListener("touchstart", YY, {
            capture: !0
          });
          const QY = YY => {
            (0, Kb.m)(YY.target) && (CY.current = !1, fY(!1))
          };
          document.addEventListener("mousedown", QY, {
            capture: !0
          });
          const bY = () => {
              clearTimeout(zY.current), IY(!0)
            },
            lY = () => {
              clearTimeout(zY.current), zY.current = setTimeout((() => {
                IY(!1), XY()
              }), 4e3)
            },
            HY = () => {
              document.pointerLockElement ? (fY(!1), dY(!0), iY.current = !1, IY(!1), XY()) : dY(!1)
            };
          PY.current.addEventListener("pointermove", (YY => {
            "touch" === YY.pointerType || iY.current || document.pointerLockElement || (iY.current = !0, clearTimeout(zY.current))
          })), PY.current.addEventListener("pointerleave", (YY => {
            "touch" !== YY.pointerType && (iY.current = !1, gY.current && lY())
          })), PY.current.addEventListener("pointerdown", (YY => {
            "touch" === YY.pointerType || document.pointerLockElement || (iY.current = !0, bY())
          })), PY.current.addEventListener("wheel", (YY => {
            document.pointerLockElement || YY.deltaY >= 0 && Math.abs(PY.current.scrollTop) < 1 || (bY(), iY.current || (zY.current = setTimeout((() => {
              IY(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), PY.current.addEventListener("touchstart", bY), PY.current.addEventListener("touchend", lY), PY.current.addEventListener("touchcancel", lY), document.addEventListener("pointerlockchange", HY);
          const vY = YY => {
            if (UY.shown && (CY.current || ! function(YY) {
                if ((0, hY.isTypingInInput)()) return !0;
                const QY = document.activeElement;
                return (QY instanceof HTMLButtonElement || "button" === (null === QY || void 0 === QY ? void 0 : QY.getAttribute("role"))) && ["Enter", " "].includes(YY.key)
              }(YY)) && !(0, db.j)(ZQ.c.stack()) && !oY.gameBridge.latest("connectedGame").replay)
              if (CY.current || !(0, Zb.x)()) {
                if (CY.current) {
                  if ("ArrowUp" === YY.code || "ArrowDown" === YY.code) return aY("ArrowUp" === YY.code ? 1 : -1, !1), void YY.stopPropagation();
                  if ("Tab" === YY.code) return Fb.e.selectNextChannel(), YY.stopPropagation(), void YY.preventDefault();
                  if (YY.ctrlKey && Ob.includes(gb[YY.keyCode])) return YY.preventDefault(), void YY.stopPropagation()
                }
                if ([...zb, "esc"].includes(Bb()(YY)))
                  if ("esc" !== Bb()(YY)) {
                    if (!CY.current || "/" !== Bb()(YY)) {
                      if ("t" === Bb()(YY)) {
                        if (CY.current) return void YY.stopPropagation();
                        YY.preventDefault()
                      }
                      CY.current && "" !== OY.current.value && EY.current(), YY.repeat || (CY.current || "/" === Bb()(YY) && (OY.current.value = "/", YY.preventDefault()), fY(!CY.current))
                    }
                  } else CY.current && (fY(!1), YY.stopPropagation());
                else CY.current && YY.stopPropagation()
              } else zb.includes(Bb()(YY)) && !(0, Zb.I)() && (YY.preventDefault(), YY.stopPropagation(), (0, Zb.h)(YY))
          };
          document.addEventListener("keydown", vY, {
            capture: !0
          });
          const qY = PY.current;
          let BY = !1;
          const VY = new ResizeObserver((() => {
              BY && (BY = !1, XY())
            })),
            yY = () => {
              BY = !0, VY.unobserve(qY), VY.observe(qY)
            };
          uY.current = yY;
          const pY = new MutationObserver(yY);
          return pY.observe(qY, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", vY, {
              capture: !0
            }), document.removeEventListener("touchstart", YY, {
              capture: !0
            }), document.removeEventListener("mousedown", QY, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", HY), uY.current = null, pY.disconnect(), VY.disconnect(), clearTimeout(zY.current)
          }
        }), []), (0, fb.w)(OY, {
          open: () => {
            fY(!0)
          },
          close: () => {
            NY()
          },
          submit: () => {
            "" !== OY.current.value && sY(), NY()
          },
          stepHistory: () => {
            aY(1, !0)
          },
          sendLine: YY => {
            nY(YY), NY()
          },
          selectNextChannel: () => {
            Fb.e.selectNextChannel()
          }
        }), (0, HY.useEffect)((() => {
          var YY;
          (CY.current = ZY, OY.current) && (ZY ? (AY.current = 0, OY.current.focus()) : (OY.current.blur(), null === (YY = uY.current) || void 0 === YY || YY.call(uY)))
        }), [ZY]),
        function(YY, QY) {
          (0, HY.useLayoutEffect)((() => {
            if (!QY) return;
            Ab.d.hold(), Pb.keyboardUp();
            const bY = YY.current.closest(".InGameHeaderAndChat"),
              lY = (0, Lb.b)((YY => {
                let {
                  top: QY,
                  height: lY
                } = YY;
                bY.style.setProperty("--keyboard-top", `${QY+lY}px`)
              }));
            return () => {
              lY(), bY.style.removeProperty("--keyboard-top"), Ab.d.release(), Pb.keyboardDown()
            }
          }), [YY, QY])
        }(FY, ZY && QY), (0, pY.jsx)(pY.Fragment, {
          children: (0, pY.jsxs)("div", {
            ref: FY,
            className: qY()("Chat", {
              Chatting: ZY,
              UnderTouchInventory: vY
            }),
            "data-camera-keeper": ZY ? "" : void 0,
            children: [(0, pY.jsx)("div", {
              ref: PY,
              className: qY()("ChatMessages", {
                HideScrollbar: !jY && !ZY,
                NoScrolling: !(0, yb.isMobile)() && wY
              }),
              children: (0, pY.jsx)(xb.d, {
                messages: KY,
                reportedPlayers: eY
              })
            }), (QY || bY) && !ZY && !vY && (0, pY.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, pY.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": YY("general:chat"),
                ...(0, eb.i)((() => {
                  fY(!0), tY.current.style.display = "flex", (0, yb.isIOS)() && OY.current.focus()
                }), "pointerup"),
                children: (0, pY.jsx)(WY.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), QY && (0, pY.jsx)(cb, {})]
            }), (0, pY.jsxs)("div", {
              ref: tY,
              className: "ChatInputWrapper",
              style: {
                display: "" + (ZY ? "flex" : "none")
              },
              children: [DY && (0, pY.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: DY.elementBgColor
                },
                onClick: YY => {
                  Fb.e.selectNextChannel(), OY.current.focus()
                },
                children: (0, pY.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, pY.jsx)(yY.b, {
                    text: DY.elementContent
                  })
                })
              }), DY && BY && (0, pY.jsx)(ib, {}), (0, pY.jsx)("input", {
                className: "ChatInput",
                maxLength: MY._c,
                ref: OY,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": YY("general:chat"),
                placeholder: DY ? `${DY.channelName} Chat${"touchOnly"===(0,pb.c)()||BY?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const Ob = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Wb = bY(4127),
      tb = bY(4133),
      Eb = bY(41691),
      Ub = bY(7484);
    const Nb = "AtFloatingSpot",
      Ib = "--floating-stick-size";

    function sb(YY, QY, bY, lY) {
      YY.style.display = "";
      const HY = YY.offsetWidth,
        vY = YY.offsetHeight,
        qY = Math.min(Math.max((QY.left + QY.right) / 2 - HY / 2, 8), window.innerWidth - 8 - HY);
      let BY = QY.top - bY - vY;
      const VY = [...lY].sort(((YY, QY) => QY.top - YY.top));
      for (const yY of VY) qY < yY.right && qY + HY > yY.left && BY < yY.bottom && BY + vY > yY.top && (BY = yY.top - 8 - vY);
      return BY < 8 ? (YY.style.display = "none", null) : (YY.style.transform = `translate(${qY-QY.left}px, ${BY-QY.top}px)`, {
        left: qY,
        top: BY,
        right: qY + HY,
        bottom: BY + vY
      })
    }

    function nb(YY) {
      const QY = [];
      for (const bY of document.querySelectorAll(YY)) {
        const YY = bY.getBoundingClientRect();
        YY.width > 0 && "visible" === getComputedStyle(bY).visibility && QY.push(YY)
      }
      return QY
    }

    function Mb(YY, QY) {
      return YY.clientX >= QY.left - 8 && YY.clientX <= QY.right + 8 && YY.clientY >= QY.top - 8 && YY.clientY <= QY.bottom + 8
    }
    var ab = bY(12062);
    const Xb = 1e3;
    class Tb {
      constructor(YY) {
        this.deps = YY, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(YY) {
        YY && "armed" === this.phase ? this.setPhase("ready") : YY || "ready" !== this.phase || this.setPhase("armed")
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
      hold(YY, QY) {
        this.suspended || (this.offered ? QY || this.setPhase("idle") : YY && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), Xb)) : YY || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(YY) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const QY = this.phase;
        this.phase = YY, this.deps.onPhase(YY, QY)
      }
    }
    const Rb = 25 * Math.PI / 180,
      Sb = 45 * Math.PI / 180;
    class Jb extends Tb {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(YY, QY, bY) {
        this.speed = bY;
        const lY = Math.hypot(YY, QY),
          HY = lY > 0 ? Math.acos(Math.min(1, -QY / lY)) : Math.PI;
        this.hold(lY >= .8 && HY <= Rb, lY >= .5 && HY <= Sb)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var kb = bY(4217);

    function Yl(YY) {
      return YY.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Ql = (0, HY.forwardRef)((function(YY, QY) {
      let {
        className: bY
      } = YY;
      const lY = "round" === (0, kb.ab)().hudShape;
      return (0, pY.jsx)("svg", {
        className: bY,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, pY.jsx)("rect", {
          ref: QY,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: lY ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var bl = bY(1626);

    function ll(YY, QY) {
      const bY = (0, HY.useRef)(QY);
      bY.current = QY;
      const lY = (0, HY.useRef)(YY);
      lY.current = YY, (0, HY.useEffect)((() => {
        if (!YY) return;
        const QY = YY => {
            bY.current(YY)
          },
          lY = () => {
            "hidden" === document.visibilityState && QY({
              cause: "hidden"
            })
          },
          HY = () => {
            QY({
              cause: "blur"
            })
          };
        let vY = window.innerWidth;
        const qY = () => {
            const YY = window.innerWidth !== vY;
            vY = window.innerWidth, QY({
              cause: "resize",
              widthChanged: YY
            })
          },
          BY = (0, bl.q)((YY => {
            let {
              keepsMovement: bY
            } = YY;
            QY({
              cause: "unlock",
              keepsMovement: bY
            })
          }));
        return document.addEventListener("visibilitychange", lY), window.addEventListener("blur", HY), window.addEventListener("resize", qY), () => {
          BY(), document.removeEventListener("visibilitychange", lY), window.removeEventListener("blur", HY), window.removeEventListener("resize", qY)
        }
      }), [YY]), (0, TY.c)("localPlayerAliveSet", (() => {
        lY.current && bY.current({
          cause: "aliveSet"
        })
      }))
    }

    function Hl(YY, QY) {
      const bY = (0, HY.useRef)(null),
        lY = (0, HY.useRef)(QY);
      return lY.current = QY, (0, HY.useEffect)((() => {
        if (!YY) return;
        const {
          create: QY,
          elementRef: HY,
          ringRef: vY,
          classPrefix: qY
        } = lY.current, BY = {
          charging: `${qY}Charging`,
          armed: `${qY}Armed`,
          ready: `${qY}Ready`,
          locked: `${qY}Locked`
        };
        let VY = null;
        const yY = QY({
          onPhase: (YY, QY) => {
            const bY = HY.current;
            if (null !== bY) {
              for (const [QY, lY] of Object.entries(BY)) bY.classList.toggle(lY, QY === YY);
              if ("charging" === YY) VY = Yl(vY.current);
              else if ("idle" === YY) {
                var qY;
                null === (qY = VY) || void 0 === qY || qY.cancel(), VY = null
              }
              var yY, pY;
              if ("armed" === YY && "charging" === QY && lY.current.onArmed(), "ready" === YY && ab.h.play("lockReady"), "locked" === YY) ab.h.play("lockLocked"), null === (yY = (pY = lY.current).onLocked) || void 0 === yY || yY.call(pY);
              "locked" === QY && lY.current.onUnlocked()
            }
          }
        });
        return bY.current = yY, () => {
          yY.cancel(), bY.current = null
        }
      }), [YY]), ll(YY, (YY => {
        const QY = bY.current;
        if (null === QY) return;
        const {
          keptBehindMovementPanels: HY,
          resizeEnds: vY
        } = lY.current;
        "unlock" === YY.cause && YY.keepsMovement && HY || "resize" === YY.cause && !(vY && YY.widthChanged) ? QY.suspendArming() : QY.suspend()
      })), bY
    }
    const vl = "data-joystick-tap";

    function ql(YY) {
      var QY, bY;
      const lY = null === (QY = (bY = YY).closest) || void 0 === QY ? void 0 : QY.call(bY, `[${vl}]`);
      return lY instanceof HTMLElement ? lY : null
    }
    class Bl {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var YY, QY;
        return null !== (YY = null === (QY = this.tap) || void 0 === QY ? void 0 : QY.id) && void 0 !== YY ? YY : null
      }
      land(YY, QY) {
        null === this.tap && (this.tap = {
          key: YY,
          id: QY.identifier,
          x: QY.clientX,
          y: QY.clientY
        }, (0, cQ.j)(YY, !0))
      }
      slidFrom(YY) {
        const QY = this.tap,
          bY = QY ? YY.find((YY => YY.identifier === QY.id)) : void 0;
        return !bY || Math.hypot(bY.clientX - QY.x, bY.clientY - QY.y) <= 12 ? null : (this.end(!1), {
          identifier: QY.id,
          clientX: QY.x,
          clientY: QY.y
        })
      }
      end(YY) {
        const QY = this.tap;
        QY && (this.tap = null, (0, cQ.j)(QY.key, !1), YY && QY.key.click())
      }
    }
    var Vl = bY(4287);

    function yl(YY, QY, bY) {
      const lY = function(YY, QY, bY) {
        const lY = bY.map((bY => ({
            left: Math.max(0, bY.left),
            top: Math.max(0, bY.top),
            right: Math.min(YY, bY.right),
            bottom: Math.min(QY, bY.bottom)
          }))).filter((YY => YY.right > YY.left && YY.bottom > YY.top)),
          HY = [...new Set([0, QY, ...lY.flatMap((YY => [YY.top, YY.bottom]))])].sort(((YY, QY) => YY - QY)),
          vY = [];
        for (let qY = 0; qY < HY.length - 1; qY++) {
          const QY = HY[qY],
            bY = HY[qY + 1],
            BY = lY.filter((YY => YY.top <= QY && YY.bottom >= bY)).map((YY => [YY.left, YY.right])).sort(((YY, QY) => YY[0] - QY[0]));
          let VY = 0;
          for (const [YY, lY] of BY) YY > VY && vY.push({
            left: VY,
            top: QY,
            right: YY,
            bottom: bY
          }), VY = Math.max(VY, lY);
          VY < YY && vY.push({
            left: VY,
            top: QY,
            right: YY,
            bottom: bY
          })
        }
        return vY
      }(YY, QY, bY);
      if (0 === lY.length) return 'path("M0 0Z")';
      if (1 === lY.length && 0 === lY[0].left && 0 === lY[0].top && lY[0].right === YY && lY[0].bottom === QY) return "";
      const HY = YY => Math.round(10 * YY) / 10;
      return `path("${lY.map((YY=>`M${HY(YY.left)} ${HY(YY.top)}H${HY(YY.right)}V${HY(YY.bottom)}H${HY(YY.left)}Z`)).join("")}")`
    }

    function pl(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const HY = [],
        vY = 2 * bY / lY;
      for (let qY = 0; qY < lY; qY++) {
        const lY = QY - bY + qY * vY,
          BY = lY + vY,
          VY = Math.min(Math.max(QY, lY), BY) - QY,
          yY = Math.sqrt(Math.max(0, bY * bY - VY * VY));
        HY.push({
          left: YY - yY,
          top: lY,
          right: YY + yY,
          bottom: BY
        })
      }
      return HY
    }
    var Zl = bY(12088);

    function fl(YY) {
      const QY = YY.getBoundingClientRect(),
        bY = {
          left: QY.left,
          top: QY.top,
          right: QY.right,
          bottom: QY.bottom
        },
        lY = (0, Eb.j)(YY);
      if (lY.whole) return [bY];
      const HY = function(YY) {
          const QY = YY.right - YY.left,
            bY = YY.bottom - YY.top,
            lY = Math.min(QY, bY) / 2,
            HY = (YY.left + YY.right) / 2,
            vY = (YY.top + YY.bottom) / 2;
          return QY >= bY ? [{
            left: YY.left + lY,
            top: YY.top,
            right: YY.right - lY,
            bottom: YY.bottom
          }, ...pl(YY.left + lY, vY, lY), ...pl(YY.right - lY, vY, lY)] : [{
            left: YY.left,
            top: YY.top + lY,
            right: YY.right,
            bottom: YY.bottom - lY
          }, ...pl(HY, YY.top + lY, lY), ...pl(HY, YY.bottom - lY, lY)]
        }(bY),
        vY = lY.keyBox;
      if (vY) {
        const YY = (bY.left + bY.right) / 2,
          QY = (bY.top + bY.bottom) / 2;
        HY.push({
          left: YY - vY.width / 2,
          top: QY - vY.height / 2,
          right: YY + vY.width / 2,
          bottom: QY + vY.height / 2
        })
      }
      return HY
    }

    function Cl(YY) {
      const QY = YY.getBoundingClientRect();
      return 0 === QY.width && 0 === QY.height || "visible" !== getComputedStyle(YY).visibility ? [] : [(0, Zl.s)(QY, 44)]
    }

    function ol(YY, QY) {
      (0, HY.useEffect)((() => {
        const bY = YY.current;
        if (!QY || !bY) return;
        const lY = () => {
          const YY = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            QY = YY.find((YY => YY.classList.contains("TouchInteractHit")));
          QY !== HY && (HY && vY.unobserve(HY), HY = QY, QY && vY.observe(QY));
          const lY = Array.from(document.querySelectorAll(eQ.b)),
            qY = [...YY.flatMap((YY => fl(YY))), ...lY.flatMap(Cl)],
            BY = function(YY, QY) {
              const bY = QY.map((QY => ({
                left: QY.left - YY.left,
                top: QY.top - YY.top,
                right: QY.right - YY.left,
                bottom: QY.bottom - YY.top
              })));
              return yl(Math.ceil(YY.width), Math.ceil(YY.height), bY)
            }(bY.getBoundingClientRect(), qY);
          bY.style.clipPath !== BY && (bY.style.clipPath = BY)
        };
        let HY;
        const vY = new ResizeObserver((() => {
          lY()
        }));
        lY(), vY.observe(bY);
        const qY = bY.closest(".InGameUi"),
          BY = new MutationObserver(lY);
        qY && BY.observe(qY, {
          attributes: !0,
          attributeFilter: ["class", Kb.k]
        });
        const VY = [(0, CY.p)(FQ.c, lY), (0, CY.p)(eQ.x, lY), (0, CY.p)(eQ.f, lY)];
        return () => {
          vY.disconnect(), BY.disconnect();
          for (const YY of VY) YY();
          bY.style.clipPath = ""
        }
      }), [YY, QY])
    }
    var Fl = bY(6583);

    function xl(YY) {
      let {
        onMove: QY,
        mode: bY,
        speedCurve: lY,
        autorun: vY = !1,
        keys: qY
      } = YY;
      const BY = (0, HY.useRef)(null),
        VY = (0, HY.useRef)(null),
        yY = (0, HY.useRef)(null),
        ZY = (0, HY.useRef)(null),
        fY = (0, HY.useRef)(null),
        FY = (0, HY.useRef)(null),
        xY = (0, HY.useRef)(new Bl).current,
        KY = (0, HY.useRef)(null),
        eY = (0, HY.useRef)(null),
        DY = (0, HY.useRef)(null),
        AY = (0, HY.useRef)(!1),
        LY = (0, HY.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: PY
        } = (0, mY.B)(),
        rY = (0, Fl.q)(bY),
        jY = (0, GY.o)(["notchSize"]).notchSize,
        cY = jY.left,
        hY = (0, HY.useRef)(16),
        wY = (0, Vl.g)(),
        [dY, gY, zY] = "pinned" === bY ? (0, kb.h)("joystick") : (0, kb.z)(wY.hudElements, "joystick"),
        iY = "pinned" === bY ? null : wY.hudSafe,
        uY = Math.max(Fl.m, Fl.o * zY);
      ol(VY, "pinned" !== bY);
      const OY = function(YY, QY, bY, lY, vY) {
        const qY = (0, HY.useRef)(null),
          BY = () => {
            clearInterval(qY.current), qY.current = null
          },
          VY = Hl(YY, {
            create: YY => new Jb(YY),
            elementRef: QY,
            ringRef: bY,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: vY,
            onLocked: () => {
              qY.current = setInterval((() => {
                oY.gameBridge.lookup("dropAhead", null) && (ab.h.play("autorunLedgeStop"), VY.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              BY(), lY()
            }
          });
        return (0, HY.useEffect)((() => BY), []), VY
      }(vY, yY, KY, (() => {
        aY(), MY()
      }), (() => {
        tY(), null === DY.current && OY.current.suspend()
      }));

      function tY() {
        const YY = yY.current.getBoundingClientRect();
        DY.current = sb(eY.current, YY, 80, nb(`.TouchInventoryKey, .TouchSprintKey, ${eQ.b}`)), AY.current = null !== DY.current && Mb(LY.current, DY.current)
      }

      function EY() {
        const {
          innerWidth: YY,
          innerHeight: QY
        } = window, bY = (0, eQ.N)(iY, YY, QY, (0, eQ.R)(jY, YY, QY), hY.current);
        return {
          left: bY[3],
          bottom: bY[2]
        }
      }

      function UY() {
        const {
          innerWidth: YY,
          innerHeight: QY
        } = window, bY = EY(), lY = cY * YY / 100 + bY.left, HY = BY.current.offsetHeight || QY, vY = ((0, KQ.f)(YY, QY) ? Fl.g : Fl.d) + bY.bottom;
        return {
          x: Math.min(YY - uY, Math.max(uY, lY + Fl.j + dY * YY)),
          y: Math.min(HY - uY, Math.max(uY, HY - vY + gY * HY))
        }
      }

      function NY(YY) {
        yY.current.style.transform = `translate(${YY.x-uY}px, ${YY.y-uY}px)`
      }

      function IY(YY) {
        const QY = yY.current;
        QY.classList.add("Resting"), QY.classList.remove("AutorunHome"), QY.classList.toggle("Returning", YY), QY.style.display = "fixed_hidden" === bY ? "none" : "block", NY(UY())
      }

      function sY() {
        var YY;
        if (null !== (YY = OY.current) && void 0 !== YY && YY.locked) {
          const YY = yY.current;
          YY.classList.remove("Resting", "Returning"), YY.classList.add("AutorunHome"), YY.style.display = "block", NY(UY())
        } else IY(!1)
      }
      const nY = (0, HY.useRef)({
        rehomeFixed: sY,
        release: XY
      });

      function MY() {
        rY ? IY("fixed_shown" === bY) : "floating" === bY && (yY.current.style.display = "none"), QY({
          x: 0,
          y: 0
        })
      }

      function aY() {
        FY.current = null, fY.current = null, yY.current.classList.remove("Held"), ZY.current.style.transform = "translate(-50%, -50%)"
      }

      function XY(YY) {
        aY();
        const bY = OY.current;
        YY && null !== bY && void 0 !== bY && bY.lift() ? QY({
          x: 0,
          y: -bY.lockedSpeed
        }) : (null === bY || void 0 === bY || bY.cancel(), MY())
      }

      function TY(YY) {
        var QY;
        if (null === (QY = OY.current) || void 0 === QY || QY.startTouch(), yY.current.classList.add("Held"), yY.current.classList.remove(Nb), "pinned" === bY) {
          const YY = yY.current.getBoundingClientRect();
          fY.current = {
            x: YY.left + YY.width / 2,
            y: YY.top + YY.height / 2
          }
        } else {
          fY.current = {
            x: YY.clientX,
            y: YY.clientY
          }, yY.current.classList.remove("Resting", "Returning", "AutorunHome"), yY.current.style.display = "block";
          const QY = BY.current.getBoundingClientRect();
          NY({
            x: YY.clientX - QY.left,
            y: YY.clientY - QY.top
          }), vY && (LY.current = {
            clientX: YY.clientX,
            clientY: YY.clientY
          }, tY())
        }
      }

      function RY(YY) {
        const bY = xY.slidFrom(Array.from(YY.touches));
        bY && null === FY.current && (FY.current = bY.identifier, TY(bY));
        const HY = Array.from(YY.touches).find((YY => YY.identifier === FY.current));
        if (null === fY.current || null === FY.current || (0, CQ.E)(HY)) return;
        const vY = OY.current,
          qY = HY.clientX - fY.current.x,
          BY = HY.clientY - fY.current.y,
          VY = Math.hypot(qY, BY),
          yY = VY > 0 ? Math.min(1, uY / VY) : 0,
          pY = qY * yY,
          CY = BY * yY,
          oY = Math.hypot(pY, CY) / uY,
          KY = lY && oY > 0 ? lY(oY) / oY : 1;
        ZY.current.style.transform = `translate(calc(-50% + ${pY}px), calc(-50% + ${CY}px))`;
        const eY = pY / uY,
          GY = CY / uY;
        if (QY({
            x: eY * KY,
            y: GY * KY
          }), null !== vY && null !== DY.current) {
          vY.move(eY, GY, oY * KY), LY.current = {
            clientX: HY.clientX,
            clientY: HY.clientY
          };
          const YY = AY.current;
          AY.current = Mb(HY, DY.current), AY.current !== YY && vY.target(AY.current)
        }
      }
      return nY.current = {
          rehomeFixed: sY,
          release: XY
        }, (0, HY.useLayoutEffect)((() => {
          if (!rY) return;
          const YY = () => {
            hY.current = (0, eQ.X)(document)
          };
          YY(), null === FY.current && nY.current.rehomeFixed();
          const QY = () => {
              YY(), null === FY.current && nY.current.rehomeFixed()
            },
            bY = new ResizeObserver(QY);
          bY.observe(BY.current);
          const lY = (0, CY.p)(eQ.f, QY),
            HY = yY.current;
          return () => {
            bY.disconnect(), lY(), HY.classList.remove("Resting", "Returning", "AutorunHome"), null === FY.current && (HY.style.display = "", HY.style.transform = "")
          }
        }), [rY, bY, jY, dY, gY, uY, iY]),
        function(YY, QY, bY) {
          (0, HY.useLayoutEffect)((() => {
            const lY = YY.current;
            if (lY.classList.toggle(Nb, "floating" === QY && "" === lY.style.display), "floating" !== QY) return;
            const HY = document.documentElement.style;
            return HY.setProperty(Ib, 2 * bY + "px"), () => {
              HY.removeProperty(Ib)
            }
          }), [YY, QY, bY])
        }(yY, bY, uY), (0, HY.useEffect)((() => {
          const YY = (YY, QY) => void 0 === QY || null === QY || Array.from(YY.touches).some((YY => YY.identifier === QY)) ? null : {
              lifted: "touchend" === YY.type && Array.from(YY.changedTouches).some((YY => YY.identifier === QY))
            },
            QY = QY => {
              const bY = YY(QY, FY.current);
              bY && nY.current.release(bY.lifted);
              const lY = YY(QY, xY.touchId);
              lY && xY.end(lY.lifted)
            },
            bY = () => {
              null !== FY.current && nY.current.release(!1), xY.end(!1)
            },
            lY = () => {
              "hidden" === document.visibilityState && bY()
            };
          document.addEventListener("touchstart", QY, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", QY, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", QY, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", QY, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", bY), document.addEventListener("visibilitychange", lY);
          const HY = (0, bl.q)((YY => {
            let {
              keepsMovement: QY
            } = YY;
            QY || bY()
          }));
          return () => {
            HY(), document.removeEventListener("touchstart", QY, {
              capture: !0
            }), document.removeEventListener("touchmove", QY, {
              capture: !0
            }), document.removeEventListener("touchend", QY, {
              capture: !0
            }), document.removeEventListener("touchcancel", QY, {
              capture: !0
            }), window.removeEventListener("blur", bY), document.removeEventListener("visibilitychange", lY)
          }
        }), []), (0, HY.useEffect)((() => {
          const YY = BY.current,
            QY = YY => {
              YY.preventDefault()
            };
          return YY.addEventListener("touchstart", QY, {
            passive: !1
          }), () => {
            YY.removeEventListener("touchstart", QY)
          }
        }), []), (0, pY.jsxs)("div", {
          ref: BY,
          className: "JoystickZone",
          style: rY && (dY > 0 || zY > 1 || EY().left > 0) ? {
            width: `max(35vw, calc(${cY+100*dY}vw + ${EY().left+Fl.j+uY+24}px))`
          } : void 0,
          onTouchStart: function(YY) {
            const QY = Array.from(YY.changedTouches).filter((YY => {
              var QY;
              return null === (QY = BY.current) || void 0 === QY ? void 0 : QY.contains(YY.target)
            }));
            for (const lY of QY) {
              const YY = ql(lY.target);
              YY && xY.land(YY, lY)
            }
            const bY = QY.find((YY => null === ql(YY.target)));
            bY && null === FY.current && (FY.current = bY.identifier, TY(bY), RY(YY))
          },
          onTouchMove: RY,
          children: [(0, pY.jsx)("div", {
            ref: VY,
            className: "JoystickTouchLayer"
          }), (0, pY.jsxs)("div", {
            ref: yY,
            className: "Joystick",
            style: {
              width: 2 * uY + "px",
              height: 2 * uY + "px",
              transform: "pinned" === bY ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, pY.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * uY + "px",
                height: 2 * uY + "px"
              }
            }), vY && (0, pY.jsxs)(pY.Fragment, {
              children: [(0, pY.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, pY.jsx)("circle", {
                  ref: KY,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, pY.jsxs)("div", {
                ref: eY,
                className: "AutorunTarget",
                children: [(0, pY.jsx)(WY.e, {
                  name: "lock"
                }), PY("settingsMenu:autoRun")]
              })]
            }), (0, pY.jsx)("div", {
              ref: ZY,
              className: "JoystickKnob",
              style: {
                width: `${uY}px`,
                height: `${uY}px`
              }
            })]
          }), qY]
        })
    }
    const Kl = .35,
      el = .22;

    function Dl(YY) {
      if (YY < .1) return 0;
      if (YY < Kl) {
        const QY = (YY - .1) / (Kl - .1);
        return .06 + .16 * QY * QY
      }
      return YY < .85 ? el + .78 * (YY - Kl) / .5 : 1
    }
    var Gl = bY(41695);
    class Al extends Tb {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(YY, QY) {
        this.start = {
          x: YY,
          y: QY
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(YY, QY, bY) {
        const lY = Math.hypot(YY - this.start.x, QY - this.start.y) <= 12;
        this.moved ||= !lY;
        const HY = null !== bY && QY < this.start.y - 12 && Mb({
          clientX: YY,
          clientY: QY
        }, bY);
        this.hold(!this.moved, lY || HY)
      }
    }
    var Ll = bY(41698);

    function ml(YY, QY) {
      return null === QY ? null : Db(YY.nativeEvent.changedTouches, QY.id)
    }

    function Pl(YY) {
      let {
        lockable: QY
      } = YY;
      const {
        t: bY
      } = (0, mY.B)(), lY = (0, HY.useRef)(!1);
      (0, Gl.s)(Wb.u.Jump, lY);
      const vY = (0, HY.useRef)(null),
        qY = (0, HY.useRef)(null),
        BY = (0, HY.useRef)(null),
        VY = (0, HY.useRef)(null),
        yY = (0, HY.useRef)(null),
        ZY = (0, HY.useRef)(null),
        fY = (0, HY.useRef)(!1),
        CY = (YY, QY) => {
          lY.current = YY, (0, tb.t)(Wb.u.Jump, YY, QY)
        },
        oY = function() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          lY.current && (vY.current && (0, cQ.j)(vY.current, !1), CY(!1, YY))
        },
        FY = Hl(QY, {
          create: YY => new Al(YY),
          elementRef: vY,
          ringRef: qY,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const YY = vY.current.getBoundingClientRect(),
              QY = BY.current.parentElement,
              bY = QY.getBoundingClientRect(),
              lY = {
                left: bY.left + QY.clientLeft,
                top: bY.top + QY.clientTop,
                right: bY.right - QY.clientLeft,
                bottom: bY.bottom - QY.clientTop
              };
            if (yY.current = sb(BY.current, lY, 16, nb(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${eQ.b}`)), null === yY.current) return void FY.current.suspend();
            const HY = yY.current;
            ZY.current = {
              left: Math.min(YY.left, HY.left),
              top: HY.top,
              right: Math.max(YY.right, HY.right),
              bottom: YY.bottom
            }, fY.current = null !== VY.current && Mb({
              clientX: VY.current.x,
              clientY: VY.current.y
            }, HY)
          },
          onUnlocked: () => {
            null === VY.current && oY()
          }
        }),
        xY = YY => {
          var QY;
          VY.current = null, null === (QY = FY.current) || void 0 === QY || QY.cancel(), oY(YY)
        },
        KY = (0, Ll.b)((() => {
          xY()
        })),
        eY = YY => {
          const QY = VY.current;
          var bY;
          return null === QY ? null !== (bY = FY.current) && void 0 !== bY && bY.locked ? null : "lifted" : ml(YY, QY) ? "lifted" : Gb(YY.nativeEvent.touches, QY.id) ? null : "dropped"
        };
      return (0, pY.jsxs)(Gl.e, {
        ref: vY,
        slot: Gl.h.Jump,
        className: "JumpKey",
        onTouchStart: YY => {
          KY.onTouchStart(YY), (0, cQ.j)(YY.currentTarget, !0), null === VY.current || Gb(YY.nativeEvent.touches, VY.current.id) || xY();
          const QY = YY.changedTouches[0];
          var bY;
          null === VY.current && QY && (VY.current = {
            id: QY.identifier,
            x: QY.clientX,
            y: QY.clientY
          }, null === (bY = FY.current) || void 0 === bY || bY.press(QY.clientX, QY.clientY));
          lY.current || CY(!0, YY.nativeEvent)
        },
        onTouchMove: YY => {
          const QY = VY.current,
            bY = ml(YY, QY);
          if (!bY) return;
          const lY = FY.current;
          if (null === lY || void 0 === lY || lY.move(bY.clientX, bY.clientY, ZY.current), null !== lY && void 0 !== lY && lY.offered) {
            const YY = Mb(bY, yY.current);
            YY !== fY.current && (fY.current = YY, lY.target(YY))
          }
          QY.x = bY.clientX, QY.y = bY.clientY
        },
        onTouchEnd: YY => {
          var QY;
          KY.onTouchEnd(YY);
          const bY = eY(YY);
          null !== bY && ("dropped" !== bY ? (VY.current = null, null !== (QY = FY.current) && void 0 !== QY && QY.lift() ? (0, cQ.j)(YY.currentTarget, !1) : oY(YY.nativeEvent)) : xY(YY.nativeEvent))
        },
        onTouchCancel: YY => {
          KY.onTouchCancel(YY), null !== eY(YY) && xY(YY.nativeEvent)
        },
        children: [(0, pY.jsx)(WY.e, {
          name: "arrow-up-from-line"
        }), QY && (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, pY.jsx)(WY.e, {
              name: "lock"
            })
          }), (0, pY.jsx)(Ql, {
            ref: qY,
            className: "JumpLockRing"
          }), (0, pY.jsxs)("div", {
            ref: BY,
            className: "JumpLockTarget",
            children: [(0, pY.jsx)(WY.e, {
              name: "lock"
            }), bY("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var rl = bY(2198);

    function jl(YY) {
      let {
        hidden: QY
      } = YY;
      const {
        t: bY
      } = (0, mY.B)(), lY = (0, AY.k)("useInventory"), vY = (0, HY.useRef)(null), qY = (0, HY.useRef)(null), BY = (0, HY.useRef)(null), VY = () => {
        var YY;
        const QY = BY.current;
        null !== QY && (BY.current = null, clearTimeout(QY.timer), QY.ring.cancel(), QY.stopWatching(), null === (YY = vY.current) || void 0 === YY || YY.classList.remove("DropKeyCharging"))
      }, yY = () => {
        VY(), vY.current && (0, cQ.j)(vY.current, !1)
      }, ZY = YY => {
        null !== BY.current && BY.current.pointerId !== YY.pointerId || yY()
      };
      (0, TY.c)("hotbarSlotRequested", VY), (0, TY.c)("hotbarScrolled", VY);
      const fY = !1 !== lY;
      ll(fY, yY), (0, HY.useEffect)((() => {
        !QY && fY || yY()
      }), [QY, fY]), (0, HY.useEffect)((() => VY), []);
      const CY = (0, Ll.b)(yY, {
        pressesOnPointerDown: !0
      });
      return fY ? (0, pY.jsxs)(Gl.e, {
        ref: vY,
        slot: Gl.h.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": bY("touchKeys:drop"),
        ...CY,
        onPointerDown: YY => {
          (0, cQ.j)(YY.currentTarget, !0), "touch" !== YY.pointerType && (0, rl.c)(YY.currentTarget, YY.pointerId), VY();
          const QY = YY.nativeEvent;
          if (!(0, tb.e)(Wb.u.Drop, QY)) return;
          YY.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: bY
          } = QY, lY = YY => {
            YY.pointerId !== bY && yY()
          };
          window.addEventListener("pointerdown", lY, {
            capture: !0
          });
          let HY = () => {};
          if (null === oY.gameBridge.untilState("hotbar")) {
            const YY = oY.gameBridge.latest("hotbar").selectedSlot;
            HY = oY.gameBridge.subscribe("hotbar", (QY => {
              QY.selectedSlot !== YY && yY()
            }))
          }
          const {
            isTrusted: vY
          } = QY;
          BY.current = {
            pointerId: bY,
            ring: Yl(qY.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", lY, {
                capture: !0
              }), HY()
            },
            timer: setTimeout((() => {
              VY(), (0, tb.e)(Wb.u.DropStack, {
                isTrusted: vY,
                timeStamp: performance.now()
              }) && ab.h.play("lockLocked")
            }), Xb)
          }
        },
        onPointerUp: ZY,
        onPointerCancel: ZY,
        onPointerMove: YY => {
          null !== BY.current && (BY.current.pointerId !== YY.pointerId || Mb(YY, YY.currentTarget.getBoundingClientRect()) || yY())
        },
        children: [(0, pY.jsx)(WY.e, {
          name: "hand-holding-box"
        }), (0, pY.jsx)(Ql, {
          ref: qY,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var cl = bY(12052);

    function hl(YY) {
      let {
        atHome: QY
      } = YY;
      const {
        t: bY
      } = (0, mY.B)(), lY = (0, cl.j)((0, AY.k)("runningSpeed"), (0, AY.k)("walkingSpeed")), vY = (0, kb.o)((0, Vl.g)().hudElements, "sprint"), BY = (0, VY.f)(cl.e, (0, cl.h)()), yY = (0, iQ.b)();
      return (0, HY.useEffect)((() => {
        lY && !vY || (0, cl.i)(!0)
      }), [lY, vY]), (0, HY.useEffect)((() => () => {
        (0, cl.i)(!0)
      }), []), !lY || yY ? null : (0, pY.jsx)("div", {
        className: qY()("TouchSprintHit", {
          AtHome: QY
        }),
        role: "switch",
        "aria-checked": BY,
        "aria-label": bY("touchKeys:sprint"),
        [vl]: "",
        onClick: () => {
          (0, cl.i)(!(0, cl.h)())
        },
        children: (0, pY.jsx)("div", {
          className: qY()("TouchKey TouchSprintKey", {
            Lit: BY
          }),
          children: (0, pY.jsx)(WY.e, {
            name: BY ? "person-running" : "person-walking"
          })
        })
      })
    }
    const wl = new WeakMap;
    class dl {
      constructor(YY) {
        this.zones = YY, this.followed = new Map, this.onStart = YY => {
          if (this.releaseMissing(YY.touches), YY.target instanceof HTMLCanvasElement)
            for (let bY = 0; bY < YY.changedTouches.length; bY++) {
              var QY;
              const {
                identifier: lY,
                clientX: HY,
                clientY: vY
              } = YY.changedTouches[bY];
              this.release(lY);
              const qY = this.zones.hitZone(HY, vY);
              if (!qY) continue;
              const {
                key: BY
              } = qY;
              null === (QY = wl.get(BY)) || void 0 === QY || QY.cancel();
              const VY = {
                hit: qY.element,
                key: BY,
                x: qY.x,
                y: qY.y,
                reach: .6 * qY.radius
              };
              this.followed.set(lY, VY), (0, cQ.j)(qY.element, !0), gl(VY, HY, vY)
            }
        }, this.onMove = YY => {
          this.releaseMissing(YY.touches);
          for (let QY = 0; QY < YY.changedTouches.length; QY++) {
            const {
              identifier: bY,
              clientX: lY,
              clientY: HY
            } = YY.changedTouches[QY], vY = this.followed.get(bY);
            vY && gl(vY, lY, HY)
          }
        }, this.onEnd = YY => {
          for (let QY = 0; QY < YY.changedTouches.length; QY++) this.release(YY.changedTouches[QY].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const YY = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, YY), document.addEventListener("touchmove", this.onMove, YY), document.addEventListener("touchend", this.onEnd, YY), document.addEventListener("touchcancel", this.onEnd, YY), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(YY) {
        for (const QY of [...this.followed.keys()]) Gb(YY, QY) || this.release(QY)
      }
      releaseAll() {
        for (const YY of [...this.followed.keys()]) this.release(YY)
      }
      release(YY) {
        const QY = this.followed.get(YY);
        if (!QY) return;
        this.followed.delete(YY);
        for (const HY of this.followed.values())
          if (HY.key === QY.key) return;
        (0, cQ.j)(QY.hit, !1);
        const {
          key: bY
        } = QY, lY = bY.style.translate;
        bY.style.translate = "", lY && wl.set(bY, bY.animate({
          translate: [lY, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function gl(YY, QY, bY) {
      let {
        key: lY,
        x: HY,
        y: vY,
        reach: qY
      } = YY;
      const BY = QY - HY,
        VY = bY - vY,
        yY = Math.min(1, qY / (Math.hypot(BY, VY) || 1));
      lY.style.translate = `${BY*yY}px ${VY*yY}px`
    }
    var zl = bY(1932),
      il = bY(1776);
    const ul = "threeFingerHintShown",
      Ol = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Wl = 0,
      tl = !1;

    function El() {
      const YY = new Set;
      let QY = -1 / 0,
        bY = -1 / 0,
        lY = null,
        HY = 0;
      const vY = () => {
          YY.clear()
        },
        qY = vY => {
          if (vY.touches.length > 0) return;
          for (let QY = 0; QY < vY.changedTouches.length; QY++) YY.add(vY.changedTouches[QY].identifier);
          const qY = YY.size;
          if (qY < 3 || !(0, bl.x)()) return;
          if (HY = qY, null !== lY) return;
          const BY = performance.now(),
            VY = QY >= BY - 200;
          lY = setTimeout((() => {
            if (lY = null, !(0, bl.x)()) return;
            const YY = bY >= BY - 200 || document.hidden;
            ! function(YY, QY) {
              var bY;
              const lY = (0, yb.getOperatingSystem)();
              Wl < 5 && (Wl++, (0, zl.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === QY ? `${lY}:${YY}` : `${lY}:${YY}:${QY}`
              })), null === QY && (tl || !0 === LY.k.getItem(ul) || (tl = !0, LY.k.setItem(ul, !0), il.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (bY = Ol[lY]) && void 0 !== bY ? bY : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(HY, YY ? "hide" : VY ? "blur" : null)
          }), 500)
        },
        BY = () => {
          bY = performance.now()
        },
        VY = () => {
          QY = performance.now()
        },
        yY = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", vY, yY), document.addEventListener("touchcancel", qY, yY), document.addEventListener("visibilitychange", BY), window.addEventListener("blur", VY), window.addEventListener("resize", BY), window.addEventListener("orientationchange", BY), () => {
        document.removeEventListener("touchstart", vY, yY), document.removeEventListener("touchcancel", qY, yY), document.removeEventListener("visibilitychange", BY), window.removeEventListener("blur", VY), window.removeEventListener("resize", BY), window.removeEventListener("orientationchange", BY), null !== lY && clearTimeout(lY)
      }
    }
    const Ul = () => {
      const YY = (0, zQ.j)(),
        QY = (0, JY.A)(),
        bY = (0, nY.m)();
      return YY || QY || bY
    };

    function Nl(YY) {
      (0, Eb.o)(YY.x, YY.y), 0 === YY.x && 0 === YY.y || CY.n.Rp("stickMoved")
    }
    const Il = (0, HY.memo)((function() {
        const YY = Ul(),
          QY = (0, iQ.b)(),
          {
            joystickMode: bY,
            touchSpeedCurve: lY,
            autorun: vY
          } = (0, GY.o)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, HY.useEffect)((() => ((0, Ub.f)(Wb.x.TouchControls, Wb.x.TouchControls), () => {
          (0, Ub.f)(Wb.x.TouchControls, 0), (0, Eb.o)(0, 0)
        })), []), (0, HY.useEffect)(El, []), (0, pY.jsx)("div", {
          className: qY()("TouchMovementWrapper", {
            Hidden: YY,
            UnderInventory: QY
          }),
          "data-camera-keeper": "",
          children: (0, pY.jsx)(xl, {
            onMove: Nl,
            mode: bY,
            speedCurve: lY ? Dl : void 0,
            autorun: vY,
            keys: (0, pY.jsx)(hl, {
              atHome: !(0, Fl.q)(bY)
            })
          })
        })
      })),
      sl = (0, HY.memo)((function() {
        const YY = Ul(),
          QY = (0, iQ.b)(),
          bY = YY || QY,
          {
            clientEscMenuOptions: lY
          } = (0, GY.o)(["clientEscMenuOptions"]),
          vY = lY.touchActionButtons;
        (0, HY.useEffect)((() => new dl(Eb.m).start()), []), (0, HY.useEffect)((() => {
          CY.n.Rp(FQ.c)
        }), [bY]);
        const BY = (0, HY.useRef)(null),
          VY = (0, mQ.j)(vY, BY);
        return (0, pY.jsxs)("div", {
          ref: BY,
          className: qY()("TouchComponentsButtons", {
            Hidden: bY
          }),
          "data-camera-keeper": "",
          children: [(0, pY.jsx)(Pl, {
            lockable: lY.jumpLock && !bY
          }), (0, pY.jsx)(bH, {
            hidden: bY,
            actionButtons: vY,
            contextSlots: VY
          }), (0, pY.jsx)(nl, {}), (0, pY.jsx)(Ml, {}), (0, pY.jsx)(jl, {
            hidden: bY
          })]
        })
      }));

    function nl() {
      const YY = (0, AY.k)("canCrouch"),
        QY = (0, TY.k)("crouching"),
        {
          keyRef: bY,
          handlers: lY
        } = (0, Gl.r)(Wb.u.Crouch, !1 !== YY);
      return !1 === YY ? null : (0, pY.jsx)(Gl.e, {
        ref: bY,
        slot: Gl.h.Crouch,
        className: "CrouchKey",
        lit: QY,
        ...lY,
        children: (0, pY.jsx)(WY.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function Ml() {
      const {
        t: YY
      } = (0, mY.B)(), QY = (0, AY.k)("canUseZoomKey"), {
        keyRef: bY,
        handlers: lY
      } = (0, Gl.r)(Wb.u.Zoom, !1 !== QY);
      return !1 === QY ? null : (0, pY.jsx)(Gl.e, {
        ref: bY,
        slot: Gl.h.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": YY("touchKeys:zoom"),
        ...lY,
        children: (0, pY.jsx)(WY.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const al = [{
        icon: "arrows-rotate"
      }],
      Xl = [{
        icon: "Arrow"
      }],
      Tl = [{
        icon: "crosshairs"
      }],
      Rl = [{
        icon: "swords"
      }],
      Sl = [{
        icon: "hand-back-point-up"
      }],
      Jl = [{
        icon: "Firecracker"
      }];

    function kl(YY, QY, bY, lY) {
      return {
        id: JSON.stringify(QY),
        render: HY => (0, pY.jsx)(lH, {
          code: YY,
          slot: HY,
          icon: QY,
          label: lY,
          hidden: bY
        })
      }
    }

    function YH(YY, QY) {
      return {
        id: "fly",
        render: bY => (0, pY.jsx)(QH, {
          slot: bY,
          flying: YY,
          label: QY
        })
      }
    }

    function QH(YY) {
      let {
        slot: QY,
        flying: bY,
        label: lY
      } = YY;
      return (0, pY.jsx)(Gl.e, {
        slot: QY,
        className: "FlyKey",
        lit: bY,
        label: lY,
        ...(0, Gl.o)(((YY, QY) => {
          (0, tb.t)(Wb.u.Fly, YY, QY)
        })),
        children: (0, pY.jsx)(WY.e, {
          name: "feather-pointed"
        })
      })
    }

    function bH(YY) {
      var QY, bY, lY, HY, vY, qY;
      let {
        hidden: BY,
        actionButtons: VY,
        contextSlots: yY
      } = YY;
      const {
        t: ZY
      } = (0, mY.B)(), {
        gun: fY,
        aimable: CY,
        chargeName: oY,
        dashName: FY
      } = (0, TY.k)("heldItemAim"), xY = (0, TY.k)("gliderBoostFuel"), {
        canFly: KY,
        flying: eY
      } = (0, TY.k)("flight"), DY = (0, AY.k)("touchscreenActionButton"), GY = (0, kb.o)((0, Vl.g)().hudElements, "extra"), LY = fY ? al : DY, PY = CY ? {
        icon: Xl,
        label: ZY("touchKeys:aim")
      } : null, rY = null !== oY ? {
        icon: [{
          icon: oY
        }]
      } : null, jY = null !== FY ? {
        icon: [{
          icon: FY
        }],
        label: ZY("touchKeys:dash"),
        zone: Eb.e.Use
      } : null, cY = fY && PY ? {
        icon: Rl,
        label: ZY("touchKeys:fire")
      } : null, hY = null !== (QY = null !== (bY = null !== cY && void 0 !== cY ? cY : PY) && void 0 !== bY ? bY : rY) && void 0 !== QY ? QY : jY, wY = null !== (lY = null === (HY = null !== (vY = null !== rY && void 0 !== rY ? rY : PY) && void 0 !== vY ? vY : jY) || void 0 === HY ? void 0 : HY.icon) && void 0 !== lY ? lY : Sl, dY = [!VY && hY ? kl(null !== (qY = hY.zone) && void 0 !== qY ? qY : Eb.e.Action2, hY.icon, BY, hY.label) : null, fY ? kl(Eb.e.Action3, Tl, BY, ZY("touchKeys:scope")) : null, KY ? YH(eY, ZY("touchKeys:fly")) : null];
      return (0, pY.jsxs)(pY.Fragment, {
        children: [LY && (0, pY.jsx)(lH, {
          code: Eb.e.Action1,
          slot: Gl.h.Game,
          icon: LY,
          label: fY ? ZY("touchKeys:reload") : void 0,
          hidden: BY
        }, JSON.stringify(LY)), VY && (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsx)(lH, {
            code: Eb.e.Attack,
            slot: Gl.h.Attack,
            icon: Rl,
            name: ZY("touchKeys:attack"),
            hidden: BY
          }), (!fY || GY) && (0, pY.jsx)(lH, {
            code: Eb.e.Use,
            slot: Gl.h.Use,
            icon: wY,
            name: ZY("touchKeys:use"),
            hidden: BY
          })]
        }), (0, Gl.k)(dY, yY), xY > 0 && (0, pY.jsx)(lH, {
          code: Eb.e.Boost,
          slot: Gl.h.Context,
          className: "BoostKey",
          icon: Jl,
          label: ZY("touchKeys:boost", {
            fuel: xY > 99 ? "99+" : xY
          }),
          hidden: BY
        })]
      })
    }

    function lH(YY) {
      let {
        code: QY,
        slot: bY,
        icon: lY,
        label: HY,
        name: vY,
        hidden: BY,
        className: VY
      } = YY;
      const ZY = (0, Gl.w)(QY, BY);
      return (0, pY.jsx)(Gl.e, {
        ref: ZY,
        slot: bY,
        className: qY()("TouchActionKey", VY),
        canvasZone: !0,
        label: HY,
        role: void 0 !== vY ? "img" : void 0,
        "aria-label": vY,
        children: (0, pY.jsx)(yY.b, {
          text: lY
        })
      })
    }
    var HH = bY(3882),
      vH = bY(1171),
      qH = bY(41513),
      BH = bY(1449),
      VH = bY.n(BH);

    function yH(YY) {
      return "string" === typeof YY ? YY : "str" in YY && "string" === typeof YY.str ? YY.str : null
    }

    function pH(YY) {
      let QY = null,
        bY = !1;
      for (let vY = 0; vY < YY.length; vY++) {
        const qY = yH(YY[vY]);
        if (null === qY) continue;
        const BY = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(qY);
        if (null !== QY || null === BY && /\d/.test(qY)) return null;
        if (null !== BY && (bY || BY[1].includes("+"))) {
          var lY, HY;
          const YY = null !== (lY = null === (HY = BY[3]) || void 0 === HY ? void 0 : HY.length) && void 0 !== lY ? lY : 0;
          QY = {
            part: vY,
            before: BY[1],
            amount: Number(0 === YY ? BY[2] : `${BY[2]}.${BY[3]}`),
            decimals: YY
          }
        }
        bY ||= qY.includes("+")
      }
      return QY
    }

    function ZH(YY) {
      return "string" === typeof YY ? "" : {
        ...YY,
        str: ""
      }
    }

    function fH(YY, QY) {
      const bY = pH(YY),
        lY = pH(QY);
      if (null === bY || null === lY || YY.length !== QY.length || bY.part !== lY.part || bY.before !== lY.before) return null;
      if (!YY.every(((YY, lY) => lY === bY.part ? VH()(ZH(YY), ZH(QY[lY])) : VH()(YY, QY[lY])))) return null;
      const HY = Math.max(bY.decimals, lY.decimals);
      if (HY > 20) return null;
      const vY = (bY.amount + lY.amount).toFixed(HY);
      if (Number(vY) > Number.MAX_SAFE_INTEGER) return null;
      const qY = `${bY.before}${0===HY?vY:vY.replace(/\.?0+$/,"")} XP`;
      return YY.map(((YY, QY) => QY !== bY.part ? YY : "string" === typeof YY ? qY : {
        ...YY,
        str: qY
      }))
    }

    function CH(YY) {
      return null !== pH(YY)
    }
    const oH = (0, HY.memo)((function() {
      (0, cY.c)();
      const YY = (0, HY.useRef)([]),
        QY = (0, UY.c)(),
        bY = (0, HY.useRef)(0),
        lY = (0, HY.useRef)(0),
        vY = (0, HY.useRef)([]),
        qY = (0, HY.useRef)(null);

      function BY(QY) {
        YY.current = YY.current.filter((YY => YY.id !== QY))
      }

      function ZY(bY, lY, HY, vY, qY) {
        if (qY && CH(bY)) {
          const QY = YY.current.filter((YY => YY.isMessage && CH(YY.content)));
          QY.length >= 6 && (clearTimeout(QY[0].removeTimeout), BY(QY[0].id))
        }
        const VY = (0, vH.f)(),
          yY = setTimeout((() => {
            BY(VY), QY()
          }), vY);
        oY.gameBridge.send("recordFlyingMiddleText", {
          content: bY,
          dY: lY,
          angle: HY,
          gY: vY
        }), YY.current.push({
          id: VY,
          content: bY,
          dY: lY,
          gY: vY,
          removeTimeout: yY,
          angle: HY,
          isMessage: qY
        }), QY()
      }
      return (0, TY.c)("shotDamageToShow", (YY => {
        let {
          damage: QY,
          wasCrit: bY,
          distance: lY
        } = YY;
        const HY = -Math.PI / 4 + Math.random() * Math.PI / 2;
        ZY(bY ? [{
          str: QY.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [QY.toString()], lY, HY, 1e3, !1)
      })), (0, VY.e)("flyingMiddleMessage", (YY => {
        let {
          content: QY,
          dY: HY,
          gY: BY
        } = YY, VY = !1;
        for (let bY = vY.current.length - 1; bY >= 0 && !VY; bY--) {
          const YY = vY.current[bY],
            lY = YY.dY === HY && YY.gY === BY ? fH(YY.content, QY) : null;
          null !== lY && (YY.content = lY, VY = !0)
        }
        VY || vY.current.push({
          content: QY,
          dY: HY,
          gY: BY
        });
        const yY = () => {
          const {
            content: YY,
            dY: QY,
            gY: HY
          } = vY.current.shift(), qY = function(YY) {
            const QY = -Math.PI / 4,
              bY = Math.PI / 4,
              lY = bY - QY,
              HY = (1 + Math.sqrt(5)) / 2,
              vY = 2 * Math.PI / (HY * HY);
            let qY = YY + vY;
            for (; qY > bY;) qY -= lY;
            for (; qY < QY;) qY += lY;
            const BY = Math.PI / 6;
            if (Math.abs(qY - YY) < BY) {
              qY = YY + (Math.sign(qY - YY) || 1) * BY, qY > bY && (qY = YY - BY), qY < QY && (qY = YY + BY)
            }
            return qY
          }(lY.current);
          lY.current = qY, bY.current = Date.now(), ZY(YY, QY, qY, HY, !0)
        };
        if (!qY.current) {
          const YY = () => {
            vY.current.length > 0 && yY(), 0 === vY.current.length && (clearInterval(qY.current), qY.current = null)
          };
          qY.current = setInterval(YY, 200), bY.current + 200 < Date.now() && YY()
        }
        for (; vY.current.length > 4;) yY()
      })), (0, VY.e)("forceFlyingMiddleMessage", (YY => {
        let {
          content: QY,
          dY: bY,
          angle: lY,
          gY: HY
        } = YY;
        ZY(QY, bY, lY, HY, !0)
      })), (0, HY.useEffect)((() => () => {
        clearInterval(qY.current), qY.current = null;
        for (const QY of YY.current) clearTimeout(QY.removeTimeout)
      }), []), (0, qH.e)(YY.current.some((YY => YY.isMessage))), (0, pY.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: YY.current.map((YY => {
          const {
            id: QY,
            content: bY,
            dY: lY,
            gY: HY,
            angle: vY
          } = YY;
          return YY.pos || (YY.pos = function(YY, QY) {
            const bY = 50 / (YY ** .7 * .35);
            return {
              x: bY * Math.sin(QY),
              y: -bY * Math.cos(QY)
            }
          }(lY, vY)), (0, pY.jsx)(FH, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: HY,
            enterActiveStyle: {
              transform: `translate(${YY.pos.x}vw, ${YY.pos.y}vh)`,
              transition: `transform ${HY}ms ease-out`
            },
            children: (0, pY.jsx)("div", {
              children: (0, pY.jsx)(yY.b, {
                text: bY
              })
            })
          }, QY)
        }))
      })
    }));

    function FH(YY) {
      let {
        children: QY,
        className: bY,
        classNames: lY,
        timeout: vY,
        enterActiveStyle: qY
      } = YY;
      const [BY, VY] = (0, HY.useState)(!1), [yY, ZY] = (0, HY.useState)(!1), fY = (0, HY.useRef)(null);
      return (0, HY.useEffect)((() => {
        VY(!0)
      }), []), (0, pY.jsx)(HH.d, {
        className: bY,
        classNames: lY || bY,
        in: BY,
        timeout: vY,
        nodeRef: fY,
        onEntering: () => {
          ZY(!0)
        },
        children: (0, HY.cloneElement)(QY, {
          ref: fY,
          style: yY && qY || void 0
        })
      })
    }
    var xH = bY(41701);

    function KH() {
      const YY = (0, TY.k)("health");
      return (0, pY.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, pY.jsx)(xH.c, {
          placement: "statBars"
        }), (0, pY.jsx)(eH, {
          actualValue: YY.shield,
          maxValue: YY.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, pY.jsx)(eH, {
          actualValue: YY.health,
          maxValue: YY.maxHealth,
          icon: "heart",
          className: "HealthBar"
        })]
      })
    }

    function eH(YY) {
      let {
        actualValue: QY,
        maxValue: bY,
        hideAtValue: lY,
        icon: HY,
        className: vY
      } = YY;
      return (0, cY.e)(), null === QY || null === bY || QY === lY || bY === lY ? null : (0, pY.jsx)("div", {
        className: "BottomScreenStatBarWrapper",
        children: (0, pY.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, pY.jsx)("div", {
            className: `BottomScreenStatBar ${vY}`,
            style: {
              transform: `scaleX(${Math.max(QY/bY,0)})`,
              transformOrigin: "left center"
            }
          }), (0, pY.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, pY.jsx)(WY.e, {
              name: HY
            }), ` ${Math.ceil(QY)}/${bY}`]
          })]
        })
      })
    }
    var DH = bY(38365),
      GH = bY(6682),
      AH = bY(124),
      LH = bY(1587),
      mH = bY(5431),
      PH = bY(1900),
      rH = bY(1760),
      jH = bY(6057),
      cH = bY(3286),
      hH = bY(2569),
      wH = bY(2875),
      dH = bY(131),
      gH = bY(6173),
      zH = bY(802);

    function iH(YY, QY) {
      let {
        shownName: bY,
        lifeformType: lY
      } = YY;
      return null !== bY ? bY : null !== lY ? QY(`lifeform:${(0,MY.Ud)(lY)}`) : null
    }
    var uH = bY(5068),
      OH = bY(5085),
      WH = bY(6292),
      tH = bY(4944),
      EH = bY(4960),
      UH = bY(38620),
      NH = bY(4904);

    function IH(YY) {
      let {
        config: QY,
        track: bY,
        xp: lY,
        tileState: HY
      } = YY;
      const {
        t: vY
      } = (0, mY.B)(), BY = (0, eY.c)().userContext.getOwnedCosmeticPacks(), VY = (0, tH.l)(QY, lY), yY = (0, tH.n)(QY, lY), ZY = VY < QY.tierCount ? VY + 1 : null, fY = Math.min(4, QY.tierCount), CY = Math.max(1, Math.min(VY - 1, QY.tierCount - fY + 1)), oY = null !== ZY ? ZY - CY : VY - CY, FY = null !== ZY && ZY > CY ? ZY - CY : oY + 1, xY = yY.xpForNextTier - yY.xpIntoTier, KY = yY.xpForNextTier > 0 ? yY.xpIntoTier / yY.xpForNextTier : 1, DY = {
        "--road-cols": fY,
        "--road-fill": oY,
        "--road-chip": FY
      }, GY = [];
      for (let qY = 0; qY < fY; qY++) GY.push(CY + qY);
      return (0, pY.jsxs)("div", {
        className: "SeasonPassRoad",
        style: DY,
        children: [(0, pY.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, pY.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, pY.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), GY.map((YY => (0, pY.jsxs)("div", {
            className: qY()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: YY === ZY,
              SeasonPassRoadColumnAhead: null !== ZY && YY > ZY
            }),
            children: [(0, pY.jsx)(EH.e, {
              reward: (0, tH.g)(QY, {
                tier: YY,
                track: bY
              }),
              tileState: HY(YY),
              track: bY,
              size: "small",
              ownedSuperGems: (0, NH.h)(QY, {
                tier: YY,
                track: bY
              }, BY)
            }), (0, pY.jsx)(UH.c, {
              tier: YY,
              state: YY === ZY ? "earning" : YY <= VY ? "reached" : "locked",
              progress: KY,
              size: "small"
            })]
          }, YY))), null !== ZY && (0, pY.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: vY("seasonPass:xpToGo", {
              xp: xY
            })
          })]
        }), CY + fY - 1 < QY.tierCount && (0, pY.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", QY.tierCount]
        })]
      })
    }
    var sH = bY(4929);
    const nH = (0, HY.memo)((function() {
      const {
        t: YY
      } = (0, mY.B)(), QY = (0, WH.d)(), bY = (0, OH.f)("listen");
      if (null === QY || QY.seasonPassRoomXp <= 0) return null;
      const lY = "loaded" === bY.status ? bY.view : null,
        HY = lY ? lY.config : (0, sH.d)(),
        vY = OH.d.getProvisionalXp(QY),
        qY = QY.seasonPassLifeXp > 0 ? YY("seasonPass:xpThisLife", {
          xp: QY.seasonPassLifeXp
        }) : YY("seasonPass:xpSinceJoined", {
          xp: QY.seasonPassRoomXp
        }),
        BY = lY ? (0, uH.h)(lY) : null;
      return (0, pY.jsxs)(LH.c, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, pY.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [qY, BY && (0, pY.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, pY.jsx)(WY.e, {
              name: "angles-up"
            }), " ", YY("seasonPass:xpBoostMultiplier", {
              multiplier: BY.multiplier
            })]
          })]
        }), HY && null !== vY && (0, pY.jsx)(MH, {
          config: HY,
          view: lY,
          xp: vY
        })]
      })
    }));

    function MH(YY) {
      var QY;
      let {
        config: bY,
        view: lY,
        xp: HY
      } = YY;
      const vY = null !== lY && void 0 !== lY && lY.state.hasHyperRank ? "hyper" : "free",
        qY = lY ? {
          ...lY.state,
          xp: Math.max(HY, lY.state.xp)
        } : null;
      return (0, pY.jsx)(IH, {
        config: bY,
        track: vY,
        xp: null !== (QY = null === qY || void 0 === qY ? void 0 : qY.xp) && void 0 !== QY ? QY : HY,
        tileState: YY => qY ? (0, uH.j)(bY, qY, {
          tier: YY,
          track: vY
        }) : "locked"
      })
    }
    var aH = bY(6066),
      XH = bY(6072),
      TH = bY(5672),
      RH = bY(6337);

    function SH() {
      const {
        isUiHiddenByPostMatch: YY
      } = (0, GY.o)(["isUiHiddenByPostMatch"]), QY = !0 === (0, RH.g)();
      return YY && QY && (0, TH.o)()
    }
    var JH = bY(41707);
    const kH = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Yv = (0, HY.memo)((function() {
        var YY, QY;
        const bY = (0, cY.c)(),
          lY = (0, FY.useNavigatePreserveSearch)(),
          {
            t: vY
          } = (0, mY.B)(),
          {
            loadingOverlayVisible: BY
          } = (0, GY.o)(["loadingOverlayVisible"]),
          yY = (0, JY.y)(),
          [ZY, fY] = (0, HY.useState)(!1),
          [CY, xY] = (0, HY.useState)(!0),
          [KY, eY] = (0, HY.useState)(null),
          DY = (0, UY.c)();
        (0, VY.e)(dQ.e, DY);
        const LY = (0, dQ.G)(),
          PY = (0, dQ.w)(),
          rY = (0, JH.c)(),
          jY = (0, AY.k)("respawnButtonText"),
          hY = (0, AY.k)("usePlayAgainButton"),
          wY = (0, AY.k)("useRespawnButton"),
          {
            gameNameWithVariation: dY
          } = (0, TY.k)("connectedGame"),
          gY = (0, HY.useRef)(hH.c.get("secsToRespawn")),
          zY = (0, HY.useRef)(oY.gameBridge.latest("localPlayerAlive")),
          iY = (0, HY.useRef)(hH.c.get("secsToRespawn")),
          uY = (0, HY.useRef)(hH.c.get("autoRespawn")),
          OY = (0, HY.useRef)(null);
        (0, HY.useEffect)((() => () => {
          clearInterval(OY.current)
        }), []);
        const tY = (0, HY.useRef)(0),
          EY = (0, HY.useRef)(0),
          [NY, IY] = (0, HY.useState)(!1),
          sY = (0, HY.useRef)(null),
          nY = (0, HY.useRef)(null),
          MY = (0, HY.useRef)(null);
        (0, AY.h)("secsToRespawn", (YY => {
          console.log("Received new secsToRespawn with", YY, "and current canRespawn value of ", uY.current), iY.current = YY, SY()
        })), (0, AY.h)("autoRespawn", (YY => {
          console.log("Received autorespawn", YY, "current canRespawn value of ", gY.current), uY.current = YY, SY()
        }));
        const aY = YY => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", YY), YY || tY.current++, zY.current = YY, SY()
        };
        (0, TY.c)("localPlayerAliveSet", aY), (0, VY.e)(cH.x, (YY => {
          "connected" === YY && !zY.current && uY.current && gY.current <= 0 && (EY.current = 0, kY())
        })), (0, HY.useEffect)((() => {
          const YY = oY.gameBridge.latest("localPlayerAlive");
          YY === zY.current ? (console.log("Updating respawn component from initial mount"), SY()) : aY(YY)
        }), []), (0, HY.useEffect)((() => {
          if (ZY) return GY.d.set({
            deathScreenShown: !0
          }), () => {
            GY.d.set({
              deathScreenShown: !1
            })
          }
        }), [ZY]), (0, HY.useEffect)((() => {
          if (ZY) {
            IY(!1);
            const YY = setTimeout((() => {
              IY(!0)
            }), 600);
            return () => {
              clearTimeout(YY)
            }
          }
          return () => {}
        }), [ZY]);
        (0, TY.c)("kill", (YY => {
          let {
            killer: QY,
            victim: bY,
            withItem: lY
          } = YY;
          if (!bY.local) return;
          const HY = ((YY, QY) => {
            if (YY.local) {
              const YY = kH[QY];
              return YY ? vY(YY) : null
            }
            const bY = iH(YY, vY);
            return bY ? vY("respawnPage:killedBy", {
              name: bY
            }) : null
          })(QY, lY);
          HY && eY({
            text: HY,
            deathCount: zY.current ? tY.current + 1 : tY.current
          })
        }));
        const XY = () => {
            ZY && uY.current && zY.current && NY && fY(!1)
          },
          RY = ZY && uY.current && zY.current && NY && !BY;
        (0, VY.e)("usedKeyboard", (() => {
          XY()
        })), (0, XH.d)("respawn", RY, XY);
        const SY = () => {
            xY(iY.current >= 3 || !uY.current), zY.current ? (clearInterval(OY.current), OY.current = null, uY.current && !(0, dQ.k)() ? DY() : fY(!1)) : (fY(!0), gY.current = iY.current, DY(), console.log("Running respawn stats updated", uY.current, gY.current), uY.current && gY.current <= 0 && kY(), clearInterval(OY.current), gY.current > 0 && (OY.current = setInterval((() => {
              gY.current = Math.max(gY.current - 1, 0), DY(), gY.current <= 0 && (clearInterval(OY.current), OY.current = null, hH.c.get("autoRespawn") && kY())
            }), 1e3)))
          },
          kY = () => {
            if (Date.now() - EY.current > 1e3) {
              const YY = () => {
                oY.gameBridge.send("respawn", null), EY.current = Date.now()
              };
              hH.c.get("autoRespawn") ? YY() : (0, rH.mb)((() => {
                YY()
              }), "video_respawn")
            }
          },
          YQ = (0, HY.useMemo)((() => {
            var YY;
            return null === (YY = (0, dH.o)(dY)) || void 0 === YY ? void 0 : YY.otherGameLinksOnRespawnPage
          }), [dY]),
          QQ = 0 === gY.current,
          bQ = (null === KY || void 0 === KY ? void 0 : KY.deathCount) === tY.current ? KY.text : null,
          lQ = SH(),
          HQ = !1 === (0, RH.g)(),
          vQ = null === (0, AY.k)("postMatchReport"),
          [qQ, BQ] = (0, HY.useState)(!1),
          [VQ, yQ] = (0, HY.useState)(lQ);
        VQ !== lQ ? (yQ(lQ), BQ(!lQ && vQ)) : qQ && ZY && BQ(!1), (0, HY.useEffect)((() => {
          if (!qQ) return;
          const YY = setTimeout((() => {
            BQ(!1)
          }), 3e3);
          return () => {
            clearTimeout(YY)
          }
        }), [qQ]);
        const pQ = lQ || qQ && !ZY,
          ZQ = (ZY && CY || pQ) && !BY,
          fQ = function(YY, QY) {
            const {
              isUiHiddenByPostMatch: bY
            } = (0, GY.o)(["isUiHiddenByPostMatch"]), lY = SH(), [vY, qY] = (0, HY.useState)(!1), [BY, VY] = (0, HY.useState)(!1);
            !vY && YY && lY && qY(!0), !BY || vY && !bY ? vY && BY && !YY && qY(!1) : VY(!1);
            const yY = vY && !bY && !BY && !QY;
            return (0, HY.useEffect)((() => {
              if (!yY) return;
              const YY = setTimeout((() => {
                VY(!0)
              }), 1e4);
              return () => {
                clearTimeout(YY)
              }
            }), [yY]), vY
          }(ZQ, BY),
          CQ = yY && RY && null !== (YY = null === (QY = (0, SQ.e)()) || void 0 === QY ? void 0 : QY.getBoundButton("menuConfirm")) && void 0 !== YY ? YY : null,
          oQ = (YY, QY) => vY("respawnPage:actionInSeconds", {
            action: YY,
            seconds: QY
          }),
          FQ = YY => QQ ? YY : oQ(YY, gY.current),
          xQ = YY => {
            const QY = iY.current;
            return (0, pY.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": QY > 0 ? oQ(YY, QY) : YY,
              children: (0, pY.jsx)("span", {
                children: FQ(YY)
              })
            })
          },
          KQ = (0, pY.jsxs)(pY.Fragment, {
            children: [null === CQ && (zY.current ? vY("respawnPage:pressAnywhereToContinue") : QQ ? vY("respawnPage:respawning") : FQ(vY("general:respawn"))), null !== CQ && (0, pY.jsx)(aH.c, {
              text: vY("controller:screensPressToContinue", {
                button: aH.f
              }),
              glyph: CQ,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, pY.jsx)(DH.b, {
          showing: ZY,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, pY.jsx)(jH.e, {
            show: ZY || pQ,
            className: qY()({
              RespawnFramingPostMatch: pQ,
              RespawnBannerTail: pQ && !lQ,
              RespawnOverGameResults: HQ
            }),
            "data-holds-camera-keeper": "",
            children: (0, pY.jsxs)(GH.c, {
              close: () => {
                fY(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: uY.current || BY ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, zH.is99NightsCrazyGamesBundle)() && (0, pY.jsx)(PH.c, {
                onClick: wH.f,
                children: vY("homePage:backToGames")
              }), (0, pY.jsxs)("div", {
                className: "RespawnContainer",
                onClick: XY,
                children: [(0, pY.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, pY.jsx)("div", {
                    ref: nY,
                    className: "RespawnSideSquareBannerDiv",
                    children: bY[0] > 925 && (0, TH.o)() && (0, pY.jsx)(mH.d, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: nY
                      },
                      showing: ZQ,
                      keepsAd: fQ,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, pY.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, pY.jsxs)(LH.c, {
                      level: 3,
                      surface: "page",
                      className: qY()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: yY
                      }),
                      children: [uY.current && (null === LY || void 0 === LY ? void 0 : LY({
                        secondsLeft: gY.current,
                        totalSeconds: iY.current,
                        alive: zY.current,
                        showing: ZY,
                        status: KQ
                      })), uY.current && !LY && (0, pY.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, pY.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, pY.jsx)(WY.e, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), vY("respawnPage:youDied")]
                        }), (0, pY.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: KQ
                        }), bQ && (0, pY.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: bQ
                        })]
                      }), !uY.current && (eQ = (0, pY.jsxs)(pY.Fragment, {
                        children: [(0, pY.jsxs)("div", {
                          className: qY()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !YQ
                          }),
                          children: [hY && (0, pY.jsx)(PH.n, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: rY,
                            disabled: !QQ || !NY,
                            touchPressOn: "pointerup",
                            children: xQ(vY("respawnPage:playAgain"))
                          }), wY && (0, pY.jsx)(PH.e, {
                            className: "RespawnPageButton",
                            onClick: kY,
                            padDefaultFocus: !hY,
                            padBack: "sessionBasedGame:stayInLobby" === jY,
                            disabled: !QQ || !NY,
                            touchPressOn: "pointerup",
                            children: xQ(vY(jY))
                          }), !(0, zH.is99NightsCrazyGamesBundle)() && (0, pY.jsx)(PH.R, {
                            className: "RespawnPageButton",
                            onClick: wH.f,
                            disabled: !QQ || !NY,
                            touchPressOn: "pointerup",
                            children: xQ(vY("respawnPage:exitGame"))
                          })]
                        }), YQ && (0, pY.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, pY.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: vY("respawnPage:orTry")
                          }), (0, pY.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: YQ.map((YY => (0, pY.jsx)(gH.f, {
                              source: {
                                type: "game",
                                gameNameWithVariation: YY
                              },
                              disabled: !QQ || !NY,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, GY.l)("inGameReplay"), lY((0, AH.b)(YY))
                              }
                            }, YY)))
                          })]
                        })]
                      }), PY ? PY(eQ, ZY) : eQ), ZY && (0, pY.jsx)(nH, {})]
                    })
                  }), (0, pY.jsx)("div", {
                    ref: MY,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, pY.jsx)("div", {
                  ref: sY,
                  className: "RespawnBottom",
                  children: (0, TH.o)() && (0, pY.jsx)(mH.d, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: sY
                    },
                    showing: ZQ,
                    keepsAd: fQ,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var eQ
      }));

    function Qv(YY) {
      let {
        children: QY
      } = YY;
      return (0, TY.h)("connectedGame", (YY => YY.replay)) ? null : (0, HY.createElement)(HY.Fragment, null, QY)
    }
    var bv = bY(38667),
      lv = bY(4723),
      Hv = bY(41710),
      vv = bY(41718),
      qv = bY(4110),
      Bv = bY(41723),
      Vv = bY(6744);

    function yv(YY) {
      let {
        view: QY
      } = YY;
      const bY = (0, TY.k)("players"),
        lY = QY.advanced,
        [vY, BY] = (0, HY.useState)((() => new Set)),
        VY = QY.groups.flatMap((YY => YY.rows)),
        ZY = (0, HY.useRef)(null),
        {
          after: fY
        } = (0, Vv.f)(ZY, "x");
      return (0, pY.jsx)("div", {
        ref: ZY,
        className: qY()("PostMatchAdvanced", {
          MoreRight: fY
        }),
        children: (0, pY.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, pY.jsx)("thead", {
            children: (0, pY.jsxs)("tr", {
              children: [(0, pY.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), VY.map((YY => {
                var QY;
                const lY = (0, Hv.p)(YY, bY.byId);
                return (0, pY.jsxs)("th", {
                  className: qY()("PostMatchAdvancedPlayer", {
                    IsLocal: YY.isLocal,
                    Left: !0 === YY.left
                  }),
                  style: {
                    "--teamColour": null !== (QY = YY.colour) && void 0 !== QY ? QY : void 0
                  },
                  children: [(0, pY.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: lY && (0, pY.jsx)(qv.e, {
                      cosmetics: lY
                    })
                  }), (0, pY.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: YY.name
                  }), (0, pY.jsx)(vv.e, {
                    row: YY
                  }), (0, pY.jsx)(vv.g, {
                    row: YY
                  })]
                }, YY.index)
              }))]
            })
          }), (0, pY.jsx)("tbody", {
            children: lY.map((YY => {
              const QY = vY.has(YY.key);
              return (0, pY.jsxs)(HY.Fragment, {
                children: [(0, pY.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, pY.jsx)("th", {
                    colSpan: VY.length + 1,
                    children: (0, pY.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !QY,
                      onClick: () => {
                        const bY = new Set(vY);
                        QY ? bY.delete(YY.key) : bY.add(YY.key), BY(bY)
                      },
                      children: [(0, pY.jsx)(WY.e, {
                        name: "angle-down",
                        className: qY()("PostMatchAdvancedChevron", {
                          Folded: QY
                        })
                      }), (0, pY.jsx)(yY.b, {
                        text: YY.label
                      })]
                    })
                  })
                }), !QY && YY.columns.map((YY => (0, pY.jsxs)("tr", {
                  children: [(0, pY.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, pY.jsx)(Bv.b, {
                      column: YY
                    })
                  }), VY.map((QY => {
                    var bY;
                    return (0, pY.jsx)("td", {
                      className: qY()({
                        IsLocal: QY.isLocal,
                        Left: !0 === QY.left
                      }),
                      children: (null !== (bY = QY.stats[YY.key]) && void 0 !== bY ? bY : 0).toLocaleString()
                    }, QY.index)
                  }))]
                }, YY.key)))]
              }, YY.key)
            }))
          })]
        })
      })
    }
    var pv = bY(41727),
      Zv = bY(38718);
    const fv = (0, HY.lazy)((() => (0, lv.d)(Promise.all([bY.e(308), bY.e(307)]).then((() => bY(54785))), (YY => YY.PostMatchWinners)))),
      Cv = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      ov = (0, HY.memo)((function() {
        var YY;
        const QY = (0, AY.k)("postMatchReport"),
          bY = (0, bv.c)(),
          lY = !0 === (0, RH.g)() && !bY,
          [vY, qY] = (0, HY.useState)(null),
          {
            isUiHidden: BY
          } = (0, GY.o)(["isUiHidden"]),
          VY = null !== QY && lY && vY !== QY.matchKey && !BY,
          yY = null !== (YY = null === QY || void 0 === QY ? void 0 : QY.matchKey) && void 0 !== YY ? YY : null,
          ZY = (0, HY.useRef)({
            key: null,
            at: 0
          });
        return null !== yY && ZY.current.key !== yY && (ZY.current = {
          key: yY,
          at: performance.now()
        }), (0, HY.useEffect)((() => {
          null === yY ? (0, RH.e)() : (0, RH.d)(yY)
        }), [yY]), (0, Zv.r)(VY), (0, Zv.e)(VY), (0, pY.jsx)(DH.b, {
          showing: VY,
          globallyUniqueKey: "PostMatchScreen",
          children: VY && null !== QY && (0, pY.jsx)(Fv, {
            HZ: QY,
            arrivedAt: ZY.current.at,
            close: () => {
              qY(QY.matchKey)
            }
          }, QY.matchKey)
        })
      }));

    function Fv(YY) {
      let {
        HZ: QY,
        arrivedAt: bY,
        close: lY
      } = YY;
      const vY = (0, TY.k)("players"),
        BY = (0, HY.useMemo)((() => {
          var YY;
          return (0, Hv.g)(QY, null !== (YY = vY.localId) && void 0 !== YY ? YY : null)
        }), [QY, vY.localId]),
        VY = (0, pv.f)(bY + 1e3 * QY.secsUntilLobby),
        [yY] = (0, HY.useState)((() => performance.now())),
        ZY = (0, Zv.o)(yY),
        [fY, CY] = (0, HY.useState)(!1),
        oY = BY.advanced.length > 0,
        FY = SH(),
        xY = function() {
          const [YY] = (0, cY.c)();
          return YY > 925
        }(),
        {
          isTouchScreen: KY
        } = (0, GY.o)(["isTouchScreen"]),
        eY = BY.winners.length > 0 && !fY;
      return (0, pY.jsx)(GH.c, {
        close: lY,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: qY()("PostMatchScreen", `Result-${BY.result}`, {
          WithBanners: FY,
          WithSideBanner: FY && xY,
          TouchScreen: KY
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, pY.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, pY.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, pY.jsx)(Kv, {
              view: BY
            }), eY && (0, pY.jsx)(HY.Suspense, {
              fallback: null,
              children: (0, pY.jsx)(fv, {
                view: BY
              })
            }), (0, pY.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: [(0, pY.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: (0, pY.jsx)(xv, {
                  seconds: VY
                })
              }), (0, pY.jsx)(Dv, {
                enabled: ZY,
                close: lY,
                advancedToggle: oY ? {
                  open: fY,
                  toggle: () => {
                    CY(!fY)
                  }
                } : null
              })]
            })]
          }), (0, pY.jsxs)("div", {
            className: "PostMatchBody",
            children: [fY && (0, pY.jsx)(yv, {
              view: BY
            }), !fY && QY.columns.length > 0 && (0, pY.jsx)(vv.k, {
              view: BY
            })]
          })]
        })
      })
    }

    function xv(YY) {
      let {
        seconds: QY
      } = YY;
      const {
        t: bY
      } = (0, mY.B)();
      return (0, pY.jsx)(pY.Fragment, {
        children: bY("postMatch:nextGameIn", {
          seconds: String(QY)
        })
      })
    }

    function Kv(YY) {
      var QY;
      let {
        view: bY
      } = YY;
      const {
        t: lY
      } = (0, mY.B)(), {
        HZ: HY,
        result: vY
      } = bY, qY = bY.winningGroup;
      return (0, pY.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, pY.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: lY(Cv[vY])
        }), (0, pY.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== HY.headline && (0, pY.jsx)(yY.b, {
            text: HY.headline
          }), null === HY.headline && void 0 !== qY && (0, pY.jsxs)("span", {
            children: [(0, pY.jsx)(vv.l, {
              HZ: HY,
              group: qY
            }), " ", lY(void 0 === (null === (QY = HY.teamLabels) || void 0 === QY ? void 0 : QY[qY.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === HY.headline && void 0 === qY && !HY.teams && (0, pY.jsx)(ev, {
            view: bY
          })]
        })]
      })
    }

    function ev(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY
      } = (0, mY.B)(), {
        local: lY
      } = QY, HY = QY.rows.filter((YY => !0 !== YY.left)), vY = HY.find((YY => YY.won)), qY = HY.filter((YY => !YY.isLocal));
      if (null !== lY && lY.won) {
        var BY, VY;
        if (2 === HY.length) return (0, pY.jsx)("span", {
          children: bY("postMatch:youBeat", {
            name: null !== (BY = null === (VY = qY[0]) || void 0 === VY ? void 0 : VY.name) && void 0 !== BY ? BY : ""
          })
        });
        if (HY.length < 2) return null
      }
      return null !== lY && HY.length > 2 && (0, Hv.i)(QY.HZ) ? (0, pY.jsxs)("span", {
        children: [bY("postMatch:yourPlace", {
          place: String((0, Hv.l)(lY)),
          count: String(QY.rows.length)
        }), !lY.won && void 0 !== vY && ` \xb7 ${bY("postMatch:playerWins",{name:vY.name})}`]
      }) : void 0 !== vY ? (0, pY.jsx)("span", {
        children: bY("postMatch:playerWins", {
          name: vY.name
        })
      }) : null
    }

    function Dv(YY) {
      let {
        enabled: QY,
        close: bY,
        advancedToggle: lY
      } = YY;
      const {
        t: HY
      } = (0, mY.B)(), vY = (0, JH.c)(), qY = (0, AY.k)("usePlayAgainButton");
      return (0, pY.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== lY && (0, pY.jsxs)(PH.g, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: lY.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: lY.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, pY.jsx)(WY.e, {
            name: lY.open ? "arrow-left" : "list"
          }), " ", HY(lY.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), (0, pY.jsx)(PH.e, {
          className: "PostMatchAction",
          onClick: bY,
          analyticsClick: {
            id: "post_match.stay"
          },
          padDefaultFocus: !qY,
          padBack: !0,
          disabled: !QY,
          touchPressOn: "pointerup",
          children: HY("sessionBasedGame:stayInLobby")
        }), qY && (0, pY.jsx)(PH.n, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: {
            id: "post_match.play_again"
          },
          onClick: vY,
          disabled: !QY,
          touchPressOn: "pointerup",
          children: HY("respawnPage:playAgain")
        })]
      })
    }
    var Gv = bY(38665),
      Av = bY(41732);
    const Lv = [{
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
      mv = [{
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
      Pv = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      rv = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      jv = (0, HY.memo)((function() {
        const YY = (0, HY.useRef)(null),
          QY = (0, HY.useRef)(null);

        function bY(bY) {
          var lY;
          let {
            UY: HY,
            screenPos: vY
          } = bY;
          const qY = YY.current;
          null === (lY = QY.current) || void 0 === lY || lY.cancel(), qY.classList.remove("HitmarkerCrit"), vY ? (qY.style.left = `${vY.x}%`, qY.style.top = `${vY.y}%`) : (qY.style.left = "50%", qY.style.top = "50%"), qY.style.rotate = 16 * (Math.random() - .5) + "deg", HY && qY.classList.add("HitmarkerCrit");
          const BY = qY.animate(HY ? mv : Lv, HY ? rv : Pv);
          QY.current = BY, BY.onfinish = () => {
            qY.classList.remove("HitmarkerCrit")
          }
        }
        return (0, VY.e)("localGunHitmarker", (YY => {
          let {
            UY: QY
          } = YY;
          bY({
            UY: QY
          })
        })), (0, VY.e)("yourAttackHit", (YY => {
          let {
            UY: QY,
            screenPos: lY
          } = YY;
          bY({
            UY: QY,
            screenPos: GY.d.get("isTouchScreen") ? lY : void 0
          })
        })), (0, VY.e)("sendHitmarker", (YY => {
          let {
            UY: QY,
            screenPos: lY
          } = YY;
          bY({
            UY: QY,
            screenPos: lY
          })
        })), (0, pY.jsxs)("div", {
          ref: YY,
          className: "Hitmarker",
          children: [(0, pY.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, pY.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, pY.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, pY.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var cv = bY(11855);

    function hv() {
      const YY = (0, HY.useRef)(!0);
      return (0, VY.e)("localBlockMined", (() => {
        ab.h.play("blockMined")
      })), (0, VY.e)("yourAttackHit", (0, cv.h)((() => {
        ab.h.play("hitLanded")
      }))), (0, VY.e)("localGunHitmarker", (() => {
        ab.h.play("hitLanded")
      })), (0, VY.e)("damagedByOtherPlayer", (0, cv.h)((() => {
        ab.h.play("damageTaken")
      }))), (0, TY.c)("localPlayerAliveSet", (QY => {
        !QY && YY.current && ab.h.play("death"), YY.current = QY
      })), null
    }
    var wv = bY(4229),
      dv = bY.n(wv),
      gv = bY(2599),
      zv = bY(2583),
      iv = bY(5916),
      uv = bY(38412),
      Ov = bY(38720);
    const Wv = MY.Hd ? 7e7 : 7e3,
      tv = dv()("#ffffff").alpha(.5).string();

    function Ev(YY) {
      const QY = (0, iv.c)(YY);
      return void 0 !== QY && "Gun" === (0, uv.itemTypeOf)(QY)
    }

    function Uv(YY) {
      if (!YY) return console.error(`Killfeed colour was ${YY}`), null;
      try {
        return dv()(YY)
      } catch {
        return console.warn(`Killfeed colour ${YY} is not a colour`), null
      }
    }

    function Nv(YY) {
      return (0, cv.b)(YY.id, (() => YY.local))
    }
    const Iv = "MeasuringRows",
      sv = "OverTouchKeys";
    const nv = (0, HY.memo)((function() {
      const {
        t: YY
      } = (0, mY.B)(), QY = (0, HY.useRef)([]), bY = (0, UY.c)(), [lY, vY] = (0, HY.useState)(null), BY = function(YY) {
        const [QY, bY] = (0, HY.useState)(0), lY = (0, HY.useCallback)((YY => {
          const QY = () => {
              var QY, lY, HY, vY;
              YY.classList.add(Iv);
              const qY = [...YY.querySelectorAll(":scope > .IndividualKillWrapper")].map((YY => YY.getBoundingClientRect()));
              YY.classList.remove(Iv);
              const BY = null !== (QY = null === (lY = qY[0]) || void 0 === lY ? void 0 : lY.top) && void 0 !== QY ? QY : 0,
                VY = null !== (HY = null === (vY = qY.at(-1)) || void 0 === vY ? void 0 : vY.bottom) && void 0 !== HY ? HY : 0,
                yY = [];
              let pY = 1 / 0,
                ZY = -1 / 0;
              for (let YY = qY.length - 1; YY >= 0; YY--) pY = Math.min(pY, qY[YY].left), ZY = Math.max(ZY, qY[YY].right), yY[YY] = {
                left: pY,
                right: ZY
              };
              let fY = 0;
              for (; fY < qY.length;) {
                const YY = (0, FQ.h)(yY[fY].left, yY[fY].right, BY);
                if (null === YY || VY - (qY[fY].top - BY) <= YY - FQ.e) break;
                fY++
              }
              bY(fY)
            },
            lY = document.querySelector(Ov.h),
            HY = new ResizeObserver(QY);
          return lY && HY.observe(lY), QY(), {
            layout: QY,
            clear: () => {
              HY.disconnect(), bY(0)
            }
          }
        }), []), vY = (0, FQ.p)(YY, lY);
        return (0, HY.useLayoutEffect)((() => {
          vY()
        })), (0, VY.e)(Ov.e, vY), QY
      }(lY);
      (0, VY.e)(vQ.i, bY), (0, TY.c)("kill", (function(lY) {
        var HY, vY, qY, BY, VY, yY, pY, ZY, fY, CY;
        const {
          killer: FY,
          victim: xY,
          withItem: KY,
          killstreak: eY
        } = lY, DY = QY.current;
        if (DY.length >= 3) {
          const YY = DY.shift();
          clearTimeout(YY.timeout)
        }
        const GY = oY.gameBridge.latest("hiddenPlayerNames"),
          AY = (0, vQ.l)(),
          LY = Uv(FY.colour),
          mY = Uv(xY.colour),
          PY = {
            deadName: iH(xY, YY),
            killerName: iH(FY, YY),
            isFriend: {
              killer: (0, gv.d)(FY.realName, GY),
              dead: (0, gv.d)(xY.realName, GY)
            },
            withItem: KY,
            wasHeadshot: null !== FY.id && null !== xY.id && null !== (HY = null === AY || void 0 === AY || null === (vY = AY.headshot) || void 0 === vY ? void 0 : vY.call(AY, FY.id, xY.id)) && void 0 !== HY && HY,
            killstreakLabel: eY >= 2 && null !== (qY = null === AY || void 0 === AY || null === (BY = AY.streakLabel) || void 0 === BY ? void 0 : BY.call(AY, eY)) && void 0 !== qY ? qY : null,
            killstreak: eY,
            isLocal: Nv(FY) || Nv(xY),
            timeout: setTimeout((() => {
              DY.shift(), bY()
            }), Wv),
            reactId: `${null!==(VY=FY.id)&&void 0!==VY?VY:FY.shownName}|${null!==(yY=xY.id)&&void 0!==yY?yY:xY.shownName}|${Date.now()}`,
            kill: lY,
            arrivedAt: performance.now(),
            killerBackground: null !== (pY = null === LY || void 0 === LY ? void 0 : LY.alpha(.5).string()) && void 0 !== pY ? pY : tv,
            deadBackground: null !== (ZY = null === mY || void 0 === mY ? void 0 : mY.alpha(.5).string()) && void 0 !== ZY ? ZY : tv,
            killerColour: null !== (fY = null === LY || void 0 === LY ? void 0 : LY.string()) && void 0 !== fY ? fY : null,
            deadColour: null !== (CY = null === mY || void 0 === mY ? void 0 : mY.string()) && void 0 !== CY ? CY : null
          };
        DY.push(PY), bY()
      })), (0, HY.useEffect)((() => {
        const YY = QY.current;
        return () => {
          for (; YY.length > 0;) {
            const {
              timeout: QY
            } = YY.pop();
            clearTimeout(QY)
          }
        }
      }), []);
      const yY = (0, vQ.l)(),
        ZY = new Set(QY.current.slice(0, BY).map((YY => {
          let {
            reactId: QY
          } = YY;
          return QY
        })));
      return (0, pY.jsx)("div", {
        ref: vY,
        className: "Killfeed",
        children: QY.current.map((YY => {
          var QY, bY, lY;
          let {
            kill: HY,
            arrivedAt: vY,
            deadName: BY,
            killerName: VY,
            withItem: fY,
            wasHeadshot: CY,
            killstreak: oY,
            killstreakLabel: FY,
            isLocal: xY,
            killerBackground: KY,
            deadBackground: eY,
            killerColour: DY,
            deadColour: GY,
            reactId: AY,
            isFriend: LY
          } = YY;
          const mY = null !== (QY = null === yY || void 0 === yY || null === (bY = yY.mark) || void 0 === bY ? void 0 : bY.call(yY, HY, vY)) && void 0 !== QY ? QY : null;
          return (0, pY.jsxs)(LH.c, {
            level: 3,
            className: qY()("IndividualKillWrapper SmallTextLight", null === mY || void 0 === mY ? void 0 : mY.className, {
              Local: xY,
              [sv]: ZY.has(AY)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${KY} calc(100% - 10rem), ${eY} 100%)`,
              "--killfeedKillerColour": null !== DY && void 0 !== DY ? DY : void 0,
              "--killfeedDeadColour": null !== GY && void 0 !== GY ? GY : void 0
            },
            children: [oY >= 2 && null === FY && (0, pY.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, MY.M)(oY)
            }), (0, pY.jsx)("div", {
              className: "KillfeedKillerName",
              children: VY
            }), LY.killer && (0, pY.jsx)(zv.e, {}), null !== FY && (0, pY.jsx)("div", {
              className: "KillfeedKillstreak",
              children: FY
            }), (0, pY.jsx)("div", {
              className: qY()("KillfeedItem", {
                Gun: Ev(fY)
              }),
              children: (0, pY.jsx)(iY.d, {
                itemName: fY,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), CY ? (0, pY.jsx)(WY.e, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === mY || void 0 === mY ? void 0 : mY.tag) && (0, pY.jsx)("div", {
              className: "KillfeedTag",
              children: mY.tag
            }), (0, pY.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (lY = null === mY || void 0 === mY ? void 0 : mY.victimName) && void 0 !== lY ? lY : BY
            }), LY.dead && (0, pY.jsx)(zv.e, {})]
          }, AY)
        }))
      })
    }));
    var Mv = bY(41744);
    const av = [Xv()];

    function Xv() {
      return {
        source: null,
        direction: null,
        RZY: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Tv(YY) {
      return av.find((QY => null !== QY.source && QY.source === YY))
    }

    function Rv(YY) {
      clearTimeout(YY.timeout), YY.source = null, YY.direction = null, YY.writtenAngle = null, YY.RZY && (YY.RZY.style.rotate = "")
    }
    const Sv = (0, HY.memo)((function() {
      const [, YY] = (0, HY.useReducer)((YY => YY + 1), 0);
      return (0, VY.e)("damagedByOtherPlayer", (QY => {
        let {
          xH: bY,
          direction: lY
        } = QY;
        const HY = bY || "nonDirectional",
          vY = function(YY) {
            var QY;
            const bY = null !== (QY = Tv(YY)) && void 0 !== QY ? QY : av.find((YY => null === YY.source));
            if (bY) return bY;
            const lY = {
              source: null,
              direction: null,
              RZY: null,
              timeout: void 0,
              writtenAngle: null
            };
            return av.push(lY), lY
          }(HY);
        clearTimeout(vY.timeout), vY.source = HY, vY.direction = lY, vY.timeout = setTimeout((() => {
          Rv(vY), YY()
        }), 800), YY()
      })), (0, TY.c)("kill", (QY => {
        let {
          killer: bY,
          victim: lY
        } = QY;
        const HY = (0, cv.b)(bY.id, (() => bY.local)) && Tv(lY.id);
        HY && (Rv(HY), YY())
      })), (0, HY.useEffect)((() => {
        const YY = (0, Mv.c)("turnDamageIndicators", Jv);
        return () => {
          YY(), av.forEach(Rv)
        }
      }), []), (0, pY.jsx)("div", {
        className: "DirectionalDamage",
        children: av.map(((YY, QY) => (0, pY.jsx)("div", {
          ref: QY => {
            YY.RZY = QY
          },
          className: qY()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, CQ.E)(YY.direction),
            DamageIndicatorIdle: null === YY.source
          })
        }, QY)))
      })
    }));

    function Jv(YY) {
      for (const QY of av) {
        if (null === QY.source || (0, CQ.E)(QY.direction)) continue;
        const bY = QY.direction - YY;
        bY !== QY.writtenAngle && (QY.writtenAngle = bY, QY.RZY.style.rotate = `${bY}rad`)
      }
    }
    var kv = bY(41752),
      Yq = bY(37873);
    const Qq = 20 * Math.PI / 180,
      bq = new Map,
      lq = 25 * Math.PI / 180,
      Hq = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        RZY: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let vq = null,
      qq = null,
      Bq = [];

    function Vq(YY) {
      const QY = "combat" === YY.kind || "explosion" === YY.kind,
        bY = null !== qq && null !== YY.writtenAngle && function(YY, QY, bY, lY) {
          const HY = QY.width / 3.8,
            vY = (lY ? .7 : .35) * HY + 1,
            qY = (lY ? .175 : .1) * HY + 1,
            BY = QY.width / 2 - qY,
            VY = Math.sin(YY),
            yY = Math.cos(YY),
            pY = QY.left + QY.width / 2 + VY * BY,
            ZY = QY.top + QY.height / 2 - yY * BY,
            fY = Math.abs(yY) * vY + Math.abs(VY) * qY,
            CY = Math.abs(VY) * vY + Math.abs(yY) * qY;
          return bY.some((YY => pY + fY > YY.left - 2 && pY - fY < YY.right + 2 && ZY + CY > YY.top - 2 && ZY - CY < YY.bottom + 2))
        }(YY.writtenAngle, qq, Bq, QY);
      bY !== YY.away && YY.RZY && (YY.away = bY, YY.RZY.classList.toggle("SoundCueAway", bY))
    }
    let yq = 0;

    function pq(YY) {
      var QY;
      clearTimeout(YY.timeout), null === (QY = YY.fade) || void 0 === QY || QY.cancel(), YY.fade = null, YY.kind = null, YY.writtenAngle = null, YY.away = !1, YY.RZY && (YY.RZY.className = "SoundCue SoundCueIdle", YY.RZY.style.rotate = "")
    }

    function Zq(YY, QY) {
      var bY, lY, HY;
      const vY = performance.now();
      if (Math.abs((0, kv.y)(yq, QY)) < Qq || vY - (null !== (bY = bq.get(YY)) && void 0 !== bY ? bY : -1 / 0) < 250) return;
      bq.set(YY, vY), null === (lY = vq) || void 0 === lY || lY();
      const qY = function(YY, QY) {
          const bY = Hq.find((bY => bY.kind === YY && Math.abs((0, kv.y)(bY.direction, QY)) < lq));
          if (bY) return bY;
          return Hq.find((YY => null === YY.kind)) || Hq.reduce(((YY, QY) => QY.shownAt < YY.shownAt ? QY : YY))
        }(YY, QY),
        BY = qY.RZY;
      BY && (clearTimeout(qY.timeout), null === (HY = qY.fade) || void 0 === HY || HY.cancel(), qY.kind = YY, qY.direction = QY, qY.shownAt = vY, BY.className = `SoundCue SoundCue-${YY}`, qY.away = !1, fq(qY, yq), Vq(qY), qY.fade = BY.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), qY.timeout = setTimeout((() => {
        pq(qY)
      }), 1200))
    }

    function fq(YY, QY) {
      const bY = YY.direction - QY;
      bY !== YY.writtenAngle && YY.RZY && (YY.writtenAngle = bY, YY.RZY.style.rotate = `${bY}rad`, Vq(YY))
    }

    function Cq(YY) {
      yq = YY;
      for (const QY of Hq) null !== QY.kind && fq(QY, YY)
    }
    const oq = (0, HY.memo)((function() {
        const YY = (0, HY.useRef)(null);
        return (0, HY.useEffect)((() => {
          const QY = YY.current,
            bY = () => {
              const {
                anywhere: YY,
                boxes: bY
              } = (0, qH.c)();
              QY.classList.toggle("SoundDirectionsHidden", YY), qq = QY.getBoundingClientRect(), Bq = bY;
              for (const QY of Hq) Vq(QY)
            };
          let lY = 0;
          const HY = () => {
            cancelAnimationFrame(lY), lY = requestAnimationFrame((() => {
              lY = requestAnimationFrame(bY)
            }))
          };
          bY(), vq = bY, window.addEventListener("resize", HY);
          const vY = (0, qH.h)(bY),
            qY = new ResizeObserver(bY);
          return qY.observe(QY), () => {
            qY.disconnect(), vY(), window.removeEventListener("resize", HY), cancelAnimationFrame(lY), vq = null, qq = null, Bq = []
          }
        }), []), (0, HY.useEffect)((() => {
          const YY = (0, Mv.c)("turnSoundCues", Cq),
            QY = (0, Yq.e)(Zq);
          return () => {
            QY(), YY(), Hq.forEach(pq), bq.clear()
          }
        }), []), (0, pY.jsx)("div", {
          ref: YY,
          className: "SoundDirections",
          children: Hq.map(((YY, QY) => (0, pY.jsx)("div", {
            ref: QY => {
              YY.RZY = QY
            },
            className: "SoundCue SoundCueIdle"
          }, QY)))
        })
      })),
      Fq = (0, HY.memo)((function() {
        const {
          clientEscMenuOptions: YY
        } = (0, GY.o)(["clientEscMenuOptions"]);
        return YY.showSoundDirections ? (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsx)(oq, {}), (0, pY.jsx)(xq, {})]
        }) : null
      })),
      xq = (0, HY.memo)((function() {
        const [YY, QY] = (0, HY.useState)((() => {
          var YY;
          return null === (YY = oY.gameBridge.latest("localPlayerAlive")) || void 0 === YY || YY
        }));
        return (0, TY.c)("localPlayerAliveSet", QY), (0, qH.e)(!YY), null
      }));
    var Kq = bY(40901);
    const eq = (0, HY.memo)((function() {
      const {
        clientEscMenuOptions: YY
      } = (0, GY.o)(["clientEscMenuOptions"]), QY = YY.showTeamSymbols;
      return (0, HY.useEffect)((() => {
        (0, Kq.f)(QY)
      }), [QY]), null
    }));
    var Dq = bY(41759),
      Gq = bY(1636);
    const Aq = {},
      Lq = (0, HY.memo)((function() {
        const YY = (0, HY.useRef)({}),
          [, QY] = (0, HY.useReducer)((YY => YY + 1), 0);
        (0, VY.e)("setDirectionArrow", (bY => {
          let {
            id: lY,
            position: HY,
            style: vY,
            text: qY,
            CY: BY
          } = bY;
          const VY = YY.current,
            yY = vY || Aq,
            pY = qY,
            ZY = VY[lY];
          if (!ZY) return VY[lY] = {
            position: HY,
            style: yY,
            text: pY,
            shouldShowDistance: BY,
            RZY: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void QY();
          const fY = !VH()(ZY.style, yY) || !VH()(ZY.text, pY) || ZY.shouldShowDistance !== BY;
          ZY.position = HY, ZY.style = yY, ZY.text = pY, ZY.shouldShowDistance = BY, fY && QY()
        })), (0, VY.e)("clearDirectionArrow", (bY => {
          let {
            id: lY
          } = bY;
          const HY = YY.current;
          if (null === lY)
            for (const YY in HY) delete HY[YY];
          else delete HY[lY];
          QY()
        })), (0, HY.useEffect)((() => {
          const QY = YY.current,
            bY = (0, Gq.Q)((() => {
              ! function(YY) {
                const QY = oY.gameBridge.lookup("localPos", null),
                  bY = oQ.b - mq,
                  lY = (0, oQ.j)() - mq;
                for (const HY in YY) {
                  const vY = YY[HY];
                  if (!vY.RZY) continue;
                  const qY = oY.gameBridge.lookup("screenPos", vY.position),
                    BY = qY.x - 50,
                    VY = qY.y - 50;
                  qY.x === vY.lastScreenX && qY.y === vY.lastScreenY || (vY.lastScreenX = qY.x, vY.lastScreenY = qY.y, vY.RZY.style.translate = `${qY.x}vw ${qY.y}vh`, vY.chevronElement && (vY.chevronElement.style.rotate = `${MY.d.fastATan2(VY,BY)}rad`));
                  const yY = Math.abs(BY) < bY && Math.abs(VY) < lY;
                  if (yY !== vY.onScreen && (vY.onScreen = yY, vY.RZY.classList.toggle("DirectionArrowOnScreen", yY)), vY.shouldShowDistance && vY.distanceElement) {
                    const YY = vY.position[0] - QY[0],
                      bY = vY.position[1] - QY[1],
                      lY = vY.position[2] - QY[2],
                      HY = Math.round(Math.sqrt(YY * YY + bY * bY + lY * lY));
                    (-1 === vY.lastRenderedDist || (0, Dq.d)(HY, vY.lastRenderedDist, vY.lastDistUpdateTime)) && (vY.distanceElement.textContent = `${HY}m`, vY.lastRenderedDist = HY, vY.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(QY)
            }));
          return () => {
            bY();
            for (const YY in QY) delete QY[YY]
          }
        }), []);
        const bY = YY.current;
        return (0, pY.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(bY).map((YY => {
            var QY;
            let [lY, HY] = YY;
            const vY = null !== (QY = (0, aY.hc)(HY.style)) && void 0 !== QY ? QY : "#ffffff";
            return (0, pY.jsxs)("div", {
              ref: YY => {
                bY[lY] && (bY[lY].RZY = YY)
              },
              className: "DirectionArrow",
              style: {
                fontSize: HY.style.fontSize,
                opacity: HY.style.opacity
              },
              children: [(0, pY.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: YY => {
                  bY[lY] && (bY[lY].chevronElement = YY)
                },
                children: [(0, pY.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, pY.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, pY.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, pY.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, pY.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: vY
                    }
                  }), (0, pY.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: vY
                    }
                  })]
                })]
              }), (0, pY.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: vY,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${vY}`
                }
              }), HY.text && (0, pY.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: vY,
                  fontWeight: HY.style.fontWeight,
                  fontStyle: HY.style.fontStyle
                },
                children: (0, pY.jsx)(yY.b, {
                  text: HY.text
                })
              }), HY.shouldShowDistance && (0, pY.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: YY => {
                  bY[lY] && (bY[lY].distanceElement = YY)
                },
                style: {
                  color: vY,
                  fontWeight: HY.style.fontWeight,
                  fontStyle: HY.style.fontStyle
                }
              })]
            }, lY)
          }))
        })
      })),
      mq = .5;
    const Pq = (0, HY.memo)((function(YY) {
        let {
          isTouchScreen: QY
        } = YY;
        return (0, pY.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, pY.jsx)(hq, {}), QY && (0, pY.jsx)(sl, {})]
        })
      })),
      rq = {
        readyForNext: 0,
        running: 1
      },
      jq = 50;

    function cq(YY) {
      console.assert(YY.state.current === rq.readyForNext);
      const QY = YY.queue.current,
        bY = YY.foreground.current;
      if (QY.length > 0 && bY) {
        const {
          toFraction: lY,
          toDuration: HY
        } = QY.shift();
        YY.state.current = rq.running, bY.style.transition = `transform ${Math.max(HY-jq,0)}ms linear`, bY.classList.remove("Complete"), YY.timeout.current = setTimeout((() => {
          bY.style.transform = `scaleX(${lY})`, YY.timeout.current = setTimeout((() => {
            1 === lY && bY.classList.add("Complete"), YY.state.current = rq.readyForNext, cq(YY)
          }), Math.max(HY - jq, 0))
        }), jq)
      }
    }

    function hq() {
      const YY = (0, HY.useRef)([]),
        QY = (0, HY.useRef)(rq.readyForNext),
        bY = (0, HY.useRef)(void 0),
        lY = (0, HY.useRef)(null),
        vY = (0, HY.useRef)({
          queue: YY,
          state: QY,
          timeout: bY,
          foreground: lY
        }),
        qY = (0, AY.f)("showProgressBar");
      if ((0, HY.useLayoutEffect)((() => (qY && QY.current === rq.readyForNext && cq(vY.current), () => {
          QY.current = rq.readyForNext, clearTimeout(bY.current), qY && (YY.current.length = 0)
        })), [qY]), (0, HY.useEffect)((() => (0, cv.l)((() => {
          clearTimeout(bY.current), QY.current = rq.readyForNext, YY.current.length = 0;
          const HY = lY.current;
          HY && (HY.style.transition = "none", HY.style.transform = "scaleX(0)", HY.classList.remove("Complete"))
        }))), []), (0, VY.e)("progressBarUpdate", (bY => {
          let {
            toFraction: lY,
            toDuration: HY
          } = bY;
          YY.current.push({
            toFraction: lY,
            toDuration: HY
          }), QY.current === rq.readyForNext && cq(vY.current)
        })), !qY) return null;
      return (0, pY.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, pY.jsx)("div", {
          className: "ProgressBarForeground",
          ref: lY,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var wq = bY(1400),
      dq = bY(4283);
    const gq = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function zq(YY) {
      const QY = document.documentElement;
      return {
        classes: kb.B.map(eQ.I).filter((YY => QY.classList.contains(YY))),
        gone: wq.b ? [] : [...YY.querySelectorAll(`.TopRightTrayToggle.${dq.i}`)]
      }
    }

    function iq(YY) {
      let {
        classes: QY,
        gone: bY
      } = YY;
      return QY.length > 0 || bY.length > 0
    }

    function uq(YY) {
      let {
        classes: QY,
        gone: bY
      } = YY;
      const lY = document.documentElement;
      lY.classList.remove(...QY);
      for (const HY of bY) HY.style.display = "block";
      return () => {
        lY.classList.add(...QY);
        for (const YY of bY) YY.style.display = ""
      }
    }

    function Oq(YY) {
      const {
        isTouchScreen: QY
      } = (0, GY.o)(["isTouchScreen"]);
      (0, HY.useLayoutEffect)((() => {
        if (!QY) return;
        const bY = YY.current,
          lY = document.querySelector(`.${Ov.x}`),
          HY = YY => {
            const QY = () => {
              const QY = YY.querySelector(dq.f),
                lY = zq(YY);
              QY && function(YY, QY) {
                (0, dq.y)(YY, iq(QY), (() => uq(QY)))
              }(QY, lY);
              const HY = `${Math.floor(function(YY,QY,bY){const lY=document.documentElement,HY=lY.classList.contains((0,eQ.M)("menu")),vY=lY.style.getPropertyValue((0,eQ.P)("menu"));if(!HY&&""===vY)return YY.getBoundingClientRect().left;const qY=QY?(0,dq.o)(QY):()=>{},BY=uq(bY);lY.classList.remove((0,eQ.M)("menu")),lY.style.removeProperty((0,eQ.P)("menu"));const VY=YY.getBoundingClientRect().left;return BY(),qY(),HY&&lY.classList.add((0,eQ.M)("menu")),""!==vY&&lY.style.setProperty((0,eQ.P)("menu"),vY),VY}(YY,QY,lY)-bY.getBoundingClientRect().left-4)}px`;
              bY.style.getPropertyValue("--InGameHeaderMaxWidth") !== HY && bY.style.setProperty("--InGameHeaderMaxWidth", HY)
            };
            QY();
            const HY = new ResizeObserver(QY);
            HY.observe(YY), HY.observe(lY), window.addEventListener("resize", QY);
            const vY = () => gq.map((YY => document.documentElement.style.getPropertyValue(YY))).join();
            let qY = vY();
            const BY = new MutationObserver((() => {
              const YY = vY();
              YY !== qY && (qY = YY, QY())
            }));
            BY.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const VY = (0, CY.p)(eQ.f, QY),
              yY = new MutationObserver((() => {
                (function(YY) {
                  if (iq(zq(YY))) return !0;
                  const QY = YY.querySelector(dq.f);
                  return null !== QY && (0, dq.p)(QY)
                })(YY) && QY()
              }));
            return yY.observe(YY, {
              childList: !0,
              subtree: !0
            }), () => {
              HY.disconnect(), BY.disconnect(), yY.disconnect(), VY(), window.removeEventListener("resize", QY);
              const bY = YY.querySelector(dq.f);
              bY && (0, dq.o)(bY)
            }
          },
          vY = () => lY.querySelector(".TopRightIconsContainer"),
          qY = vY();
        let BY;
        if (qY) BY = HY(qY);
        else {
          const YY = new MutationObserver((() => {
            const QY = vY();
            QY && (YY.disconnect(), BY = HY(QY))
          }));
          YY.observe(lY, {
            childList: !0,
            subtree: !0
          }), BY = () => {
            YY.disconnect()
          }
        }
        return () => {
          BY(), bY.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [QY, YY])
    }
    var Wq = bY(3191),
      tq = bY(6308),
      Eq = bY(1956),
      Uq = bY(2107),
      Nq = bY(2116),
      Iq = bY(1447),
      sq = bY(3041),
      nq = bY(1785);
    const Mq = 2e4,
      aq = 6e5,
      Xq = new Set;

    function Tq() {
      const {
        gameEntrySource: YY,
        loadingOverlayVisible: QY
      } = (0, GY.o)(["gameEntrySource", "loadingOverlayVisible"]), bY = (0, TY.h)("connectedGame", (YY => (0, sq.f)(YY) ? YY.lobbyName : null)), lY = (0, TY.k)("localPlayerAlive"), vY = (0, TY.h)("players", (YY => null !== YY.localId && void 0 !== YY.byId[YY.localId])), [qY, BY] = (0, HY.useState)(null);
      return !QY && lY && vY && null !== bY && qY !== bY && BY(bY), (0, HY.useEffect)((() => {
        if (!(0, sq.h)(YY) || null === qY || qY !== bY || Xq.has(qY)) return;
        const QY = setTimeout((() => {
          Xq.add(qY), async function(YY) {
            const QY = await Iq.userContextManager.getCurrentUserContext();
            let bY;
            try {
              bY = (await Eq.c.getWorldOwnerFriendOffer(QY)).owner
            } catch (HY) {
              return void console.warn("Couldn't ask who owns this world", HY)
            }
            if (!bY || (0, sq.n)(bY.name, Date.now())) return;
            const lY = bY;
            ! function(YY, QY) {
              const bY = Date.now() + aq;
              let lY = Date.now(),
                HY = 0;
              const vY = () => {
                const qY = Date.now(),
                  BY = oY.gameBridge.latest("connectedGame");
                BY.lobbyName !== YY || qY > bY || (null === BY.websocketUrl ? lY = 1 / 0 : lY === 1 / 0 && !GY.d.get("loadingOverlayVisible") && oY.gameBridge.latest("localPlayerAlive") && (lY = qY + Mq), HY = qY < lY || !oY.gameBridge.latest("localPlayerAlive") || GY.d.get("isUiHidden") || GY.d.get("isUiHiddenByCamera") || (0, hY.isTypingInInput)() || GY.d.get("loadingOverlayVisible") || (0, Zb.w)() || (0, Wq.g)() || (0, nq.l)() ? 0 : HY + 1, HY >= 2 ? QY() : setTimeout(vY, 500))
              };
              vY()
            }(YY, (() => {
              (0, sq.d)(Uq.b.getSocialState().friends, lY.name) || ((0, sq.l)(lY.name, Date.now()), Nq.j.showWorldOwnerOffer(lY), (0, zl.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(qY).catch((YY => {
            console.error("Failed to offer the world's owner as a friend", YY)
          }))
        }), Mq);
        return () => {
          clearTimeout(QY)
        }
      }), [YY, qY, bY]), null
    }
    bY(3919);
    var Rq = bY(84),
      Sq = bY(978),
      Jq = bY(2806),
      kq = bY(41765),
      YB = bY(4414),
      QB = bY(3174),
      bB = bY(3914),
      lB = bY(6354);
    const HB = "dailyDropInGameAnnounced";

    function vB(YY) {
      const QY = Sq.b.save_prompt_where_v1;
      return YY.signIn && ("hud_chip" === QY || "exit_sheet" === QY) && (0, Jq.c)("signIn")
    }

    function qB() {
      const {
        userContext: YY
      } = (0, eY.c)(), QY = (0, HY.useRef)(YY);
      QY.current = YY;
      const {
        health: bY,
        shield: lY
      } = (0, TY.k)("health");
      BB(bY), BB(lY), (0, kq.c)((() => {
        (0, QB.G)(Date.now())
      })), (0, HY.useEffect)((() => {
        let YY = 0;
        const bY = setInterval((() => {
          const bY = Date.now();
          "inGame" === GY.d.get("gameState") && oY.gameBridge.latest("localPlayerAlive") && !GY.d.get("loadingOverlayVisible") && !document.hidden && (0, QB.b)(1e3);
          const lY = (0, QB.w)();
          lY >= 18e4 && (0, QB.h)() && async function(YY) {
              var QY;
              return {
                signIn: !YY.isLoggedIn() && (0, bB.g)().length > 0 && await (0, Jq.e)(),
                appDownload: null !== (0, Jq.i)(),
                dailyDrop: "ready" === (null === (QY = (0, YB.j)(YY.dailyDrop, Date.now())) || void 0 === QY ? void 0 : QY.kind)
              }
            }(QY.current).then((YY => {
              (0, QB.K)(YY),
              function(YY) {
                vB(YY) || YY.dailyDrop && (0, QB.q)("daily_drop_ingame_v1")
              }(YY)
            }), (YY => {
              console.error("Couldn't read who the in-game prompts may ask", YY)
            })), YY = (0, QB.E)(bY) ? 0 : YY + 1,
            function(YY, QY, bY, lY) {
              var HY;
              const vY = (0, QB.s)();
              if (null === vY || (0, QB.A)()) return;
              const qY = !YY.isLoggedIn(),
                BY = Sq.b.save_prompt_where_v1;
              if (vY.signIn && qY && "hud_chip" === BY && QY >= 3e5 && !(0, QB.c)() && (0, QB.g)("signIn", "hud")) return void(0, QB.L)(!0);
              if (qY && vB(vY)) return;
              if (!bY) return;
              const VY = YY.dailyDrop;
              if (null !== VY && vY.dailyDrop && "toast" === Sq.b.daily_drop_ingame_v1 && QY >= 18e4 && "ready" === (null === (HY = (0, YB.j)(VY, lY)) || void 0 === HY ? void 0 : HY.kind) && LY.k.getItem(HB) !== VY.collected.length && (0, QB.l)()) return LY.k.setItem(HB, VY.collected.length), (0, YB.s)("daily_drop.shown", "toast"), void Nq.j.showInGamePrompt("dailyDrop");
              if (QY < 6e5) return;
              const yY = vY.signIn && qY && (0, Jq.c)("signIn");
              yY && (0, QB.q)("save_prompt_where_v1"), yY && "in_game" === BY && (0, QB.g)("signIn", "in_game") ? Nq.j.showInGamePrompt("signIn") : vY.appDownload && !yY && ((0, QB.q)("app_prompt_ingame_v1"), "in_game" === Sq.b.app_prompt_ingame_v1 && (0, QB.g)("appDownload", "in_game") && Nq.j.showInGamePrompt("appDownload"))
            }(QY.current, lY, YY >= 2, bY)
        }), 1e3);
        return () => {
          clearInterval(bY)
        }
      }), []), (0, HY.useEffect)((() => (0, lB.c)()), []);
      const [vY, qY] = (0, HY.useState)(QB.F);
      return (0, HY.useEffect)((() => (qY((0, QB.F)()), (0, QB.I)((() => {
        qY((0, QB.F)())
      })))), []), !vY || YY.isLoggedIn() ? null : (0, pY.jsx)(VB, {})
    }

    function BB(YY) {
      const QY = (0, HY.useRef)(null),
        bY = !(0, cv.f)();
      (0, HY.useEffect)((() => (0, cv.l)((() => {
        QY.current = null
      }))), []), (0, HY.useEffect)((() => {
        var lY;
        bY && null !== YY && !0 === (null === (lY = QY.current) || void 0 === lY ? void 0 : lY.own) && YY < QY.current.value && (0, QB.G)(Date.now()), QY.current = null === YY ? null : {
          value: YY,
          own: bY
        }
      }), [YY, bY])
    }

    function VB() {
      const {
        t: YY
      } = (0, mY.B)(), {
        menuStack: QY,
        isTouchScreen: bY
      } = (0, GY.o)(["menuStack", "isTouchScreen"]), lY = QY.length > 0;
      if (lY && bY) return null;
      const HY = (0, pY.jsxs)("div", {
        className: lY ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, pY.jsxs)(PH.n, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, QB.m)() && (0, QB.J)("prompt.accept", "hud", "signIn"), (0, bB.l)("hud")
          },
          children: [(0, pY.jsx)(WY.e, {
            name: "shield"
          }), YY("savePrompt:chip")]
        }), (0, pY.jsx)(PH.Y, {
          className: "SaveProgressChipClose",
          ariaLabel: YY("savePrompt:close"),
          onClick: () => {
            (0, QB.J)("prompt.dismiss", "hud", "signIn"), (0, QB.L)(!1)
          },
          children: (0, pY.jsx)(WY.e, {
            name: "xmark"
          })
        })]
      });
      return lY ? (0, Rq.createPortal)(HY, document.body) : HY
    }
    var yB = bY(2663);
    const pB = (0, HY.memo)((function(YY) {
        let {
          durationMs: QY,
          endsAtMs: bY
        } = YY;
        const [, lY] = (0, HY.useReducer)((YY => YY + 1), 0), vY = null === bY ? QY : Math.max(bY - Date.now(), 0);
        return (0, HY.useEffect)((() => {
          if (null === bY || vY <= 0) return;
          const YY = setTimeout(lY, vY - 1e3 * (Math.ceil(vY / 1e3) - 1));
          return () => {
            clearTimeout(YY)
          }
        })), (0, pY.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, MY.eb)(vY)
        })
      })),
      ZB = (0, HY.memo)((function() {
        const YY = (0, TY.k)("localEffects");
        return (0, pY.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(YY).map((YY => {
            let [QY, {
              icon: bY,
              displayName: lY,
              durationMs: HY,
              endsAtMs: vY,
              level: BY
            }] = YY;
            return (0, pY.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, pY.jsx)(yB.b, {
                icon: bY,
                className: "EffectInfoIcon"
              }), (0, pY.jsxs)("div", {
                className: qY()("EffectInfoRightSide", {
                  Untimed: null === HY
                }),
                children: [(0, pY.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, pY.jsx)(yY.b, {
                    text: null !== lY && void 0 !== lY ? lY : QY,
                    className: "EffectInfoName SmallTextBold"
                  }), BY > 1 && (0, pY.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, MY.M)(BY)
                  })]
                }), null !== HY && (0, pY.jsx)(pB, {
                  durationMs: HY,
                  endsAtMs: vY
                })]
              })]
            }, QY)
          })), (0, pY.jsx)(xH.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var fB = bY(2750),
      CB = bY(6691);

    function oB(YY) {
      let {
        className: QY,
        style: bY,
        vw: lY,
        maxPx: HY,
        children: vY
      } = YY;
      console.assert("number" === typeof lY && "number" === typeof HY, "vw and maxPx passed to Text must be numbers");
      const qY = window.innerWidth * (lY / 100) > HY ? `${HY}px` : `${lY}vw`;
      return (0, pY.jsx)("div", {
        className: QY,
        style: {
          ...bY,
          fontSize: qY
        },
        children: vY
      })
    }
    var FB = bY(41772);

    function xB(YY) {
      let {
        tasks: QY,
        lastDisplayedTasks: bY
      } = YY;
      return (0, pY.jsx)(pY.Fragment, {
        children: Object.keys(QY).map((YY => (0, pY.jsx)(KB, {
          task: QY[YY],
          lastDisplayedAs: bY[YY]
        }, QY[YY].text)))
      })
    }

    function KB(YY) {
      let {
        task: QY,
        lastDisplayedAs: bY
      } = YY;
      const [lY, vY] = (0, HY.useState)(null !== bY && void 0 !== bY && bY.progress ? bY.progress / QY.goal : 0), [qY, BY] = (0, HY.useState)(!1), [VY, yY] = (0, HY.useState)(QY.claimed || !1);
      return (0, HY.useEffect)((() => {
        vY(QY.progress / QY.goal)
      }), [QY.progress, QY.goal]), VY ? null : (0, pY.jsxs)("div", {
        className: "Task",
        children: [(0, pY.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, pY.jsx)(oB, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: QY.text
          })
        }), QY.progress < QY.goal ? (0, pY.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== lY ? (0, pY.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * lY + "%"
            }
          }) : null, (0, pY.jsx)("div", {
            className: "TaskProgressText",
            children: `${QY.progress}/${QY.goal}`
          })]
        }) : (0, pY.jsx)(PH.n, {
          className: "ClaimRewardButton",
          onClick: () => {
            BY(!0)
          },
          children: (0, pY.jsx)(oB, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), qY ? (0, pY.jsx)(eB, {
          task: QY,
          close: () => {
            QY.claimed = !0, yY(!0), BY(!1)
          }
        }) : null]
      })
    }

    function eB(YY) {
      let {
        task: QY,
        close: bY
      } = YY;
      const [lY, vY] = (0, HY.useState)({}), [qY, BY] = (0, HY.useState)("closed");
      (0, HY.useEffect)((() => {
        let YY;
        return "animStart" === qY && (YY = setTimeout((() => {
          BY("animEnd")
        }), 700)), () => {
          clearTimeout(YY)
        }
      }), [qY]), (0, FB.e)((() => {
        oY.gameBridge.send("completeTask", QY.text)
      }));
      const VY = (0, AY.k)("currencyAmounts");
      return (0, pY.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === qY)
            if (0 === QY.rewards.length) bY(), oY.gameBridge.send("completeTask", QY.text);
            else {
              const YY = {
                ...hH.c.get("currencyAmounts")
              };
              for (const QY in lY) YY[QY] = {
                ...YY[QY],
                amount: YY[QY].amount + lY[QY]
              };
              hH.c.apply({
                currencyAmounts: YY
              }), BY("closed")
            }
          else "closed" === qY && (vY(QY.rewards.pop()), BY("animStart"))
        },
        children: [(0, pY.jsx)("img", {
          className: "Chest",
          alt: "closed" !== qY ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==qY?"open":"closed"}.png`
        }), (0, pY.jsx)("div", {
          className: "Rewards",
          children: "closed" !== qY ? Object.keys(lY).map((YY => {
            const QY = null === VY || void 0 === VY ? void 0 : VY[YY];
            return !QY || QY.hidden ? null : (0, pY.jsxs)("div", {
              className: "Reward",
              children: [(0, pY.jsx)(WY.e, {
                name: QY.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: QY.iconColour
                }
              }), (0, pY.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === qY ? 0 : lY[YY]
              })]
            }, YY)
          })) : null
        }), "animStart" === qY ? (0, pY.jsx)(DB, {}) : null, (0, pY.jsx)("div", {
          className: "ChestsLeft",
          children: QY.rewards.length
        })]
      })
    }

    function DB() {
      const [YY, QY] = (0, HY.useState)(0);
      (0, HY.useEffect)((() => {
        QY(1)
      }), []);
      return (0, pY.jsx)(pY.Fragment, {
        children: Array.from({
          length: 40
        }).map(((QY, bY) => (0, pY.jsx)(WY.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * YY * Math.cos(bY / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * YY * Math.sin(bY / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === YY ? 1 : 0
          }
        }, bY)))
      })
    }

    function GB() {
      setTimeout((() => {
        const YY = new Image,
          QY = new Image;
        YY.src = "/textures/miscImages/Treasure Chest open.png", QY.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    GY.d.get("requiredLibrariesLoaded") ? GB() : CY.n.subscribe("requiredLibrariesLoaded", GB);
    var AB = bY(5223),
      LB = bY(1914);

    function mB(YY) {
      var QY, bY;
      let {
        byId: lY,
        localId: HY
      } = YY;
      return null === HY ? null : null !== (QY = null === (bY = lY[HY]) || void 0 === bY ? void 0 : bY.name) && void 0 !== QY ? QY : null
    }

    function PB(YY) {
      let {
        lbStats: QY,
        storedState: bY = {}
      } = YY;
      const {
        userContext: lY
      } = (0, eY.c)(), vY = (0, TY.h)("players", mB), [qY, BY] = (0, HY.useState)(bY.selectedCat || (null === QY || void 0 === QY ? void 0 : QY[0]) || null), [ZY, fY] = (0, HY.useState)(bY.selectedTimeframe || "Today"), [CY, FY] = (0, HY.useState)(null);
      (0, HY.useEffect)((() => {
        null === qY && null !== QY && QY.length > 0 && BY(QY[0])
      }), [QY, qY]);
      const [xY, KY] = (0, HY.useState)(bY.seeingTop || !1), [DY, GY] = (0, HY.useState)(!1), AY = (0, HY.useRef)(null), LY = (0, HY.useCallback)((() => {
        null !== qY && null !== ZY && (AY.current = {
          category: qY.value,
          timeframe: ZY,
          seeTop: xY
        }, oY.gameBridge.send("requestLeaderboard", {
          category: qY.value,
          timeframe: ZY,
          seeTop: xY
        }), PY(!0), hY && wY(null))
      }), [qY, ZY, bY, xY]);
      (0, HY.useEffect)((() => {
        LY(), bY.selectedCat = qY, bY.selectedTimeframe = ZY, bY.seeingTop = xY
      }), [qY, ZY, bY, xY, LY]), (0, HY.useEffect)((() => {
        if ((null === CY || void 0 === CY ? void 0 : CY.length) > 0)
          if (xY) xY && GY(null === rY(CY));
          else {
            for (const YY of CY)
              if (1 === YY.place) return void GY(!1);
            GY(!0)
          }
      }), [CY, xY]), (0, VY.e)("leaderboardResponse", (YY => {
        let {
          category: QY,
          timeframe: bY,
          seeTop: lY,
          data: HY
        } = YY;
        const vY = AY.current;
        QY === (null === vY || void 0 === vY ? void 0 : vY.category) && bY === vY.timeframe && lY === vY.seeTop && (FY(HY), PY(!1))
      }));
      const [mY, PY] = (0, HY.useState)(!0);

      function rY(YY) {
        const QY = mB(oY.gameBridge.latest("players"));
        for (let bY = 0; bY < YY.length; bY++)
          if (YY[bY].name === QY) return YY[bY].place;
        return null
      }
      const [jY, cY] = (0, HY.useState)(!1), [hY, wY] = (0, HY.useState)(null);
      (0, HY.useEffect)((() => {
        if (CY && !jY) {
          const YY = rY(CY);
          null !== YY && YY < (bY.lastSeenPlayerPlace || 0) && wY(bY.lastSeenPlayerPlace - YY), cY(!0)
        }
      }), [CY, bY, jY]), (0, HY.useEffect)((() => () => {
        (null === CY || void 0 === CY ? void 0 : CY.length) > 0 && (bY.lastSeenPlayerPlace = rY(CY))
      }), [CY, bY]);
      const dY = (0, HY.useRef)(null),
        [gY, zY] = (0, HY.useState)(void 0);
      return (0, HY.useEffect)((() => {
        var YY, QY;
        gY !== (null === (YY = dY.current) || void 0 === YY ? void 0 : YY.offsetHeight) && zY(null === (QY = dY.current) || void 0 === QY ? void 0 : QY.offsetHeight)
      })), lY.isLoggedIn() ? (0, pY.jsxs)(pY.Fragment, {
        children: [(0, pY.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, pY.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, pY.jsx)(AB.d, {
              options: QY.map((YY => ({
                label: YY.label,
                value: YY.value
              }))),
              value: qY,
              onChange: YY => {
                BY(YY)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, pY.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, pY.jsx)(AB.d, {
              options: MY.Sc.map((YY => ({
                value: YY,
                label: YY,
                className: "LBDropdownMenuItem"
              }))),
              value: ZY,
              onChange: YY => {
                fY(YY.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), DY ? (0, pY.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              KY(!xY)
            },
            children: xY ? "See Yourself" : "See Top"
          }) : null]
        }), (0, pY.jsx)("div", {
          className: "LBTableWrapper",
          children: mY ? (0, pY.jsx)("div", {
            className: "LoaderContainer",
            children: (0, pY.jsx)(LB.d, {})
          }) : null === hY ? (0, pY.jsx)(pY.Fragment, {
            children: (0, pY.jsxs)("table", {
              className: "LBTable",
              children: [(0, pY.jsx)("thead", {
                className: "LBTableTHead",
                ref: dY,
                children: (0, pY.jsxs)("tr", {
                  children: [(0, pY.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, pY.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, pY.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: qY.label.toUpperCase()
                  })]
                })
              }), (0, pY.jsx)("tbody", {
                children: CY.map((YY => (0, pY.jsxs)("tr", {
                  className: "LBTableTR " + (YY.name === vY ? "LBTableTRYou" : ""),
                  children: [(0, pY.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${YY.place}`
                  }), (0, pY.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, pY.jsx)(yY.b, {
                      text: [{
                        entityName: YY.name
                      }]
                    })
                  }), (0, pY.jsx)("td", {
                    className: "LBTableTD",
                    children: YY.stat
                  })]
                }, YY.place)))
              })]
            })
          }) : (0, pY.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              wY(null)
            },
            children: (0, pY.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, pY.jsx)("div", {
                className: "TriangleUp"
              }), (0, pY.jsx)("div", {
                className: "LBIncreaseText",
                children: `${hY} Place${hY>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, pY.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, pY.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, pY.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var rB = bY(4316);
    const jB = (0, HY.memo)((function(YY) {
      let {
        show: QY,
        onClose: bY
      } = YY;
      (0, cY.c)();
      const lY = (0, AY.k)("_tasks"),
        vY = (0, AY.k)("_availableLeaderboards"),
        [qY, BY] = (0, HY.useState)({});
      lY && Object.keys(lY).length > 0 && 0 === Object.keys(qY).length && BY(lY);
      const [VY] = (0, HY.useState)({
        tasks: {},
        leaderboard: {}
      }), yY = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!lY && Object.keys(lY).length > 0,
          content: (0, pY.jsx)(xB, {
            tasks: lY,
            lastDisplayedTasks: qY
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === vY || void 0 === vY ? void 0 : vY.length) > 0,
          content: (0, pY.jsx)(PB, {
            lbStats: vY,
            storedState: VY.leaderboard
          })
        }
      };

      function ZY() {
        for (const YY in yY)
          if (yY[YY].getIsDefined()) return YY;
        return null
      }
      const [fY, CY] = (0, HY.useState)(ZY());

      function oY() {
        BY({
          ...lY
        }), bY()
      }(0, HY.useEffect)((() => {
        fY || CY(ZY())
      }), [ZY()]), (0, CB.b)(!0, fY && QY), (0, HY.useEffect)((() => {
        QY && !fY && (console.log("CLOSE"), oY())
      }), [QY, fY]);
      const [FY, xY] = (0, HY.useState)(!1);
      return (0, HY.useEffect)((() => {
        QY && fY && !FY && xY(!0)
      }), [QY, FY, fY]), (0, HY.useEffect)((() => {
        !FY && lY && "tasks" !== fY && CY("tasks")
      }), [FY, lY, fY]), (0, pY.jsx)(pY.Fragment, {
        children: fY ? (0, pY.jsx)(jH.e, {
          className: "RetentionFeaturesWrapper",
          show: QY,
          children: (0, pY.jsxs)(GH.c, {
            close: oY,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, pY.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, pY.jsx)(hB, {}), (0, pY.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, pY.jsx)(cB, {
                  setCategory: CY,
                  menuCategories: yY,
                  selectedCat: fY
                }), (0, pY.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: yY[fY].content
                })]
              })]
            }), (0, pY.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: yb.featureFlags.useDiscord && (0, pY.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, pY.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, pY.jsx)(wB, {
                    tasks: lY
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function cB(YY) {
      let {
        selectedCat: QY,
        setCategory: bY,
        menuCategories: lY
      } = YY;
      return (0, pY.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(lY).map((YY => lY[YY].getIsDefined() ? (0, pY.jsx)(LH.c, {
          level: 2,
          className: "MenuHeaderCategory " + (YY === QY ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            bY(YY)
          },
          children: lY[YY].Title
        }, YY) : null))
      })
    }

    function hB() {
      const YY = (0, AY.k)("currencyAmounts");
      return (0, pY.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== YY && void 0 !== YY ? YY : {}).map((QY => {
          const bY = YY[QY];
          return bY.hidden ? null : (0, pY.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, pY.jsx)(WY.e, {
              name: bY.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: bY.iconColour
              }
            }), (0, pY.jsx)("div", {
              className: "UiCurrencyAmount",
              children: bY.amount
            })]
          }, QY)
        }))
      })
    }

    function wB(YY) {
      let {
        tasks: QY
      } = YY;
      return (0, pY.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          LY.k.setItem("DiscordPressed", !0), oY.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, rB.c)("discord_visit"), "joinDiscord" in QY && CY.n.Rp("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, pY.jsx)(WY.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, pY.jsx)(fB.c, {})]
      })
    }
    var dB = bY(38144),
      gB = bY(6793),
      zB = bY(720),
      iB = bY(1544),
      uB = bY(5275),
      OB = bY(2919),
      WB = bY(3002),
      tB = bY(2603),
      EB = bY(1574),
      UB = bY(41780),
      NB = bY(41784),
      IB = bY(41792),
      sB = bY(41800),
      nB = bY(41802),
      MB = bY(5141);

    function aB(YY) {
      let {
        playersHere: QY,
        exclude: bY,
        RP: lY
      } = YY;
      const {
        t: vY
      } = (0, mY.B)(), qY = (0, MB.m)(MB.l), [BY, VY] = (0, HY.useState)([]), yY = [], ZY = (YY, QY) => {
        const lY = [...bY, ...yY.map((YY => YY.player.name))];
        yY.length < 3 && !(0, NB.i)(lY, YY.name) && yY.push({
          player: YY,
          status: QY
        })
      };
      for (const HY of QY) ZY((0, nB.d)(HY.name, HY.cosmetics, HY.ranks), vY("worldSocial:inThisWorld"));
      if ("loaded" === qY.state.status)
        for (const HY of qY.state.recentPlayers) HY.preview.name && !HY.preview.isError && ZY({
          ...HY.preview,
          location: {
            status: "offline"
          }
        }, vY("worldSocial:playedWithYou"));
      const fY = YY => {
        VY((QY => [...QY, YY])), lY(YY).finally((() => {
          VY((QY => QY.filter((QY => QY !== YY))))
        }))
      };
      return (0, pY.jsx)(pY.Fragment, {
        children: yY.map(((YY, QY) => {
          let {
            player: bY,
            status: lY
          } = YY;
          return (0, pY.jsx)(nB.c, {
            zIndex: yY.length - QY,
            player: bY,
            status: lY,
            onSendFriendRequest: () => {
              fY(bY.name)
            },
            actions: (0, pY.jsx)(OY.g, {
              tooltipInner: (0, pY.jsx)(pY.Fragment, {
                children: vY("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, pY.jsx)(PH.e, {
                className: "FriendRequestButton",
                disabled: BY.includes(bY.name),
                ariaLabel: `${vY("recentPlayers:addFriend")} ${bY.name}`,
                onClick: () => {
                  fY(bY.name)
                },
                children: (0, pY.jsx)(WY.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${bY.name}`)
        }))
      })
    }
    var XB = bY(41816),
      TB = bY(2932),
      RB = bY(425),
      SB = bY(1951),
      JB = bY(3189),
      kB = bY(6778);
    const YV = ["auto", "auto_existing"];

    function QV(YY) {
      return YV.includes(YY)
    }

    function bV(YY, QY) {
      const bY = (0, RB.jb)(YY);
      return null !== QY && (0, RB.jb)(QY) === bY || (0, kB.c)().some((YY => (0, RB.jb)(YY.name) === bY))
    }
    const lV = new Set;

    function HV(YY) {
      return `worldSocialSeen:${YY}`
    }

    function vV(YY) {
      return !YY || lV.has(YY) || !0 === LY.k.getItem(HV(YY))
    }

    function qV(YY) {
      YY && !lV.has(YY) && (lV.add(YY), LY.k.setItem(HV(YY), !0))
    }
    var BV = bY(4179),
      VV = bY(4186);

    function yV(YY) {
      let {
        show: QY,
        onClose: bY,
        opener: lY
      } = YY;
      const {
        lobbyName: vY,
        shownLobbyName: qY
      } = (0, TY.k)("connectedGame");
      return (0, HY.useEffect)((() => {
        QY && (0, zl.reportAnalyticsClick)({
          id: "world_social.open",
          value: lY
        })
      }), [QY]), (0, pY.jsx)(GH.c, {
        show: QY && null !== vY,
        close: bY,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== lY,
        children: QY && null !== vY && (0, pY.jsx)(pV, {
          lobbyName: vY,
          worldCode: null !== qY && void 0 !== qY ? qY : vY,
          onClose: bY
        }, vY)
      })
    }

    function pV(YY) {
      var QY;
      let {
        lobbyName: bY,
        worldCode: lY,
        onClose: vY
      } = YY;
      const {
        t: qY
      } = (0, mY.B)(), BY = (0, HY.useRef)(null), {
        settings: VY,
        loading: yY,
        answered: ZY,
        change: fY,
        retry: CY
      } = (0, UB.h)(bY), oY = (0, Uq.k)(), FY = (0, TY.k)("players"), xY = (0, TY.k)("hiddenPlayerNames"), [KY, DY] = (0, HY.useState)([]), [GY, AY] = (0, HY.useState)([]), [LY, PY] = (0, HY.useState)(!1), rY = (0, BV.b)(), jY = (0, HY.useMemo)((() => {
        var YY, QY;
        const bY = null === FY.localId ? null : null !== (YY = null === (QY = FY.byId[FY.localId]) || void 0 === QY ? void 0 : QY.name) && void 0 !== YY ? YY : null;
        return FY.ids.flatMap((YY => {
          const QY = FY.byId[YY];
          return null !== QY && void 0 !== QY && QY.name && QY.name !== bY ? [{
            name: QY.name,
            cosmetics: QY.cosmetics,
            ranks: QY.ranks
          }] : []
        }))
      }), [FY]), cY = (0, HY.useMemo)((() => (0, NB.g)(oY.friends, bY, jY.map((YY => YY.name)))), [oY.friends, bY, jY]), hY = yb.featureFlags.canSeeRealPlayerNames ? jY.filter((YY => null === (0, EB.e)(YY.name, xY))) : [], wY = null !== VY && void 0 !== VY && VY.canManage ? VY : null, dY = null !== wY, gY = null !== (QY = null === VY || void 0 === VY ? void 0 : VY.visibility) && void 0 !== QY ? QY : null, zY = "whitelist" === (null === wY || void 0 === wY ? void 0 : wY.visibility), iY = "private" === gY || "whitelist" === gY && !dY, {
        userContext: uY
      } = (0, eY.c)();
      (0, HY.useEffect)((() => {
        dY && bV(bY, uY.getPersonalWorldLobbyName()) && qV(uY.whamm)
      }), [dY, bY, uY]);
      const tY = iY ? qY("whitelist" === gY ? "socialBar:inviteWorldManagersOnly" : dY ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        EY = null === tY;
      (0, HY.useEffect)((() => iY ? void 0 : Nq.j.quietFriendAdded()), [iY]), (0, HY.useEffect)((() => Nq.j.quietFriendRequests()), []);
      const UY = (0, HY.useRef)(!1);
      (0, HY.useEffect)((() => {
        const YY = BY.current,
          QY = !UY.current;
        UY.current = !0;
        const bY = null === document.activeElement || document.activeElement === document.body;
        null !== YY && void 0 !== YY && YY.contains(document.activeElement) || !QY && !bY || (0, hb.e)() || null === YY || void 0 === YY || YY.focus({
          preventScroll: !0
        })
      }), [EY]), (0, HY.useEffect)((() => {
        const YY = YY => {
          "Escape" !== YY.key || null !== document.activeElement && document.activeElement !== document.body || vY()
        };
        return document.addEventListener("keydown", YY), () => {
          document.removeEventListener("keydown", YY)
        }
      }), [vY]);
      const NY = null === VY && !ZY,
        IY = (yY || oY.loading) && 0 === oY.friends.length,
        sY = oY.friends.flatMap((YY => YY.name ? [YY.name] : [])),
        nY = KY.filter((YY => !(0, NB.i)(sY, YY))),
        MY = cY.length + 3,
        aY = nY.length + MY,
        XY = LY ? oY.requests : oY.requests.slice(0, 1),
        RY = async function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const bY of (0, NB.k)(YY, gB.A)) {
            if (!await fY({
                whitelistAdd: bY
              }, (YY => (0, NB.q)(YY, bY, !0)), {
                quiet: QY
              })) return !1
          }
          return !0
        }, SY = YY => {
          if (zY && wY) return {
            on: (0, NB.i)(wY.whitelist, YY),
            onChange: QY => {
              (0, zl.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: QY ? "on" : "off"
              }), fY(QY ? {
                whitelistAdd: [YY]
              } : {
                whitelistRemove: YY
              }, (bY => (0, NB.q)(bY, [YY], QY)))
            }
          }
        }, JY = async (YY, QY) => {
          (0, zl.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: QY
          });
          const bY = await (0, WB.j)(YY, "world_social");
          return (0, WB.c)(bY, YY, {
            announceSent: !1
          }), "failed" !== bY.kind && ("sent" === bY.kind && DY((QY => (0, NB.i)(QY, YY) ? QY : [...QY, YY])), zY && await RY([YY]), !0)
        };
      return (0, pY.jsxs)(LH.c, {
        level: 3,
        surface: "panel",
        ref: BY,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: YY => {
          YY.target === YY.currentTarget && " " === YY.key && YY.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, pY.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, pY.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: qY("worldSocial:title")
          }), (0, pY.jsx)(PH.j, {
            className: "WorldSocialClose",
            onClick: vY
          })]
        }), NY && (0, pY.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, pY.jsx)(LB.d, {})
        }), !NY && (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsx)(IB.d, {
            worldCode: lY,
            message: tY,
            discordInvite: (0, zH.isDiscordClient)()
          }), null === VY && !yY && (0, pY.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: CY,
            children: qY("worldSocial:loadFailed")
          }), dY && null !== gY && (0, pY.jsx)(sB.c, {
            visibility: gY,
            onPick: YY => {
              (async YY => {
                if (YY === gY) return;
                (0, zl.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: YY
                });
                const QY = [...TB.f.getRecentlyInvited(bY), ...GY],
                  lY = "whitelist" === YY && VY ? (0, NB.f)(cY, QY, VY.whitelist) : [];
                await fY({
                  setVisibility: YY
                }, (QY => ({
                  ...QY,
                  visibility: YY
                }))) && await RY(lY)
              })(YY)
            }
          }), oY.requests.length > 0 && (0, pY.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, pY.jsx)(uB.e, {
              label: (0, pY.jsxs)(pY.Fragment, {
                children: [(0, pY.jsx)(WY.e, {
                  name: tB.g
                }), " ", qY("socialBar:requests")]
              }),
              meta: (0, pY.jsxs)(pY.Fragment, {
                children: [oY.requests.length, oY.requests.length === iB.q && (0, pY.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: qY("socialBar:limitReached")
                }), !LY && oY.requests.length > 1 && (0, pY.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    PY(!0)
                  },
                  children: qY("worldSocial:moreRequests", {
                    count: oY.requests.length - 1
                  })
                })]
              })
            }), (0, pY.jsx)("div", {
              className: "PlayerRows",
              children: XY.map(((YY, QY) => (0, pY.jsx)(nB.c, {
                zIndex: XY.length - QY,
                player: YY,
                actions: (0, pY.jsxs)(pY.Fragment, {
                  children: [(0, pY.jsx)(OY.g, {
                    tooltipInner: (0, pY.jsx)(pY.Fragment, {
                      children: qY("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, pY.jsx)(PH.e, {
                      className: "FriendRequestButton",
                      ariaLabel: `${qY("general:accept")} ${YY.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, WB.g)(YY.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, pY.jsx)(WY.e, {
                        name: "check"
                      })
                    })
                  }), (0, pY.jsx)(OY.g, {
                    tooltipInner: (0, pY.jsx)(pY.Fragment, {
                      children: qY("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, pY.jsx)(PH.g, {
                      className: "FriendRequestButton",
                      ariaLabel: `${qY("general:decline")} ${YY.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, WB.g)(YY.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, pY.jsx)(WY.e, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${YY.name}`)))
            })]
          }), (0, pY.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, pY.jsx)(uB.e, {
              label: (0, pY.jsxs)(pY.Fragment, {
                children: [(0, pY.jsx)(WY.e, {
                  name: tB.e
                }), " ", qY("socialBar:friends")]
              }),
              meta: oY.loaded && !iY ? oY.friends.length : void 0
            }), (0, pY.jsx)(XB.e, {
              label: qY("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: qY("worldSocial:addFriendPlaceholder"),
              onSubmit: async YY => await JY(YY, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), IY && (0, pY.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, pY.jsx)(LB.d, {})
            }), !IY && (0, pY.jsxs)(pY.Fragment, {
              children: [(0, pY.jsxs)("div", {
                className: "PlayerRows",
                children: [nY.map(((YY, QY) => (0, pY.jsx)(nB.c, {
                  zIndex: aY - QY,
                  player: (0, nB.d)(YY, null),
                  status: qY("worldSocial:requestSent"),
                  AZ: SY(YY)
                }, `request:${YY}`))), !iY && cY.map(((YY, QY) => (0, pY.jsx)(nB.b, {
                  zIndex: MY - QY,
                  row: YY,
                  AZ: SY(YY.friend.name),
                  canInvite: (0, NB.c)(VY) && "here" !== YY.place,
                  invited: GY.includes(YY.friend.name),
                  onInvite: () => {
                    (async YY => {
                      (0, zl.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const QY = () => {
                        AY((QY => QY.filter((QY => QY !== YY))))
                      };
                      AY((QY => [...QY, YY]));
                      const lY = (0, NB.n)(VY, YY);
                      if ("none" !== lY) {
                        const bY = RY([YY], "quiet" === lY);
                        if ("required" === lY && !await bY) return void QY()
                      }
                      await (0, OB.p)(YY, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (TB.f.record(bY, YY), setTimeout(QY, zB.v)) : QY()
                    })(YY.friend.name)
                  }
                }, YY.friend.name))), oY.loaded && 0 === oY.friends.length && (0, pY.jsx)(aB, {
                  playersHere: hY,
                  exclude: KY,
                  RP: YY => JY(YY, "suggestion")
                })]
              }), zY && oY.loaded && 0 === oY.friends.length && 0 === nY.length && (0, pY.jsx)("div", {
                className: "WorldSocialEmpty",
                children: qY("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), rY && (0, pY.jsxs)(PH.Y, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, VV.g)({
              page: "players",
              source: "invite_popup"
            }), vY()
          },
          children: [(0, pY.jsx)(WY.e, {
            name: "users-gear"
          }), " ", qY("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var ZV = bY(4214);

    function fV(YY) {
      let {
        show: QY,
        onClose: bY,
        option: lY
      } = YY;
      const vY = (0, TY.h)("connectedGame", (YY => (0, ZV.d)(YY) ? YY.lobbyName : null));
      return function(YY) {
        const {
          gameEntrySource: QY,
          loadingOverlayVisible: bY
        } = (0, GY.o)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: lY
        } = (0, eY.c)(), vY = (0, TY.k)("localPlayerAlive"), qY = (0, TY.h)("players", (YY => null !== YY.localId && void 0 !== YY.byId[YY.localId])), BY = (0, xY.h)(), VY = (0, HY.useRef)(null), yY = (0, HY.useRef)(null), pY = "worldCreation" === QY, ZY = lY.whamm, fY = lY.getPersonalWorldLobbyName();
        (0, HY.useEffect)((() => {
          var QY;
          null !== YY && (null === (QY = yY.current) || void 0 === QY ? void 0 : QY.lobbyName) !== YY && null !== xV(YY, pY, ZY, fY) && (yY.current = (0, UB.f)(YY))
        }), [pY, YY, ZY, fY]), (0, HY.useEffect)((() => {
          if (null !== YY && (!bY && vY && qY)) return BY.whenShown((() => {
            var QY;
            const bY = VY.current === YY ? null : xV(YY, pY, ZY, fY);
            if (null === bY) return;
            const lY = (null === (QY = yY.current) || void 0 === QY ? void 0 : QY.lobbyName) === YY ? yY.current : (0, UB.f)(YY);
            yY.current = null, VY.current = YY,
              function(YY, QY, bY, lY) {
                const {
                  lobbyName: HY
                } = YY, vY = () => {
                  ! function(YY, QY) {
                    if (!AV()) return void QY(!0);
                    const bY = performance.now() + DV;
                    let lY = 0;
                    const HY = () => {
                      lY = AV() ? 0 : lY + 1, lY >= 2 ? QY(!0) : !GV(YY) || performance.now() > bY ? QY(!1) : setTimeout(HY, eV)
                    };
                    setTimeout(HY, eV)
                  }(HY, (vY => {
                    var qY;
                    lY();
                    const BY = "auto_existing" === QY && vV(bY);
                    vY && GV(HY) && !oV(HY) && !BY && (KV(YY) ? FV(HY) : (FV(HY), qV(bY), function(YY) {
                      const QY = Sq.b.world_social_popup_v1;
                      return (0, Sq.r)("world_social_popup_v1"), (0, zl.reportAnalyticsClick)({
                        id: "world_social.auto_open",
                        value: `${QY}:${(0,JB.d)()}:${YY}`
                      }), (0, SB.flushClientAnalyticsEvents)(), "auto_open" === QY
                    }(QY) && ((0, UB.c)(YY), ZQ.c.toggleDialog("inviteLink", QY), "inviteLink" !== (null === (qY = ZQ.c.topDialog()) || void 0 === qY ? void 0 : qY.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open"))))
                  }))
                };
                if ("auto" === QY && !KV(YY)) return void vY();
                YY.response.then((YY => {
                  if (!("error" in YY)) return YY.settings.canManage ? void vY() : (FV(HY), void lY());
                  lY()
                }))
              }(lY, bY, ZY, (() => {
                VY.current === YY && (VY.current = null)
              }))
          }))
        }), [BY, pY, bY, YY, vY, qY, ZY, fY])
      }(vY), (0, HY.useEffect)((() => {
        QY && null !== vY && FV(vY)
      }), [QY, vY]), null !== vY ? (0, pY.jsx)(yV, {
        show: QY,
        onClose: bY,
        opener: QV(lY) ? lY : "icon"
      }) : (0, pY.jsx)(dB.e, {
        show: QY,
        onClose: bY
      })
    }
    const CV = new Set;

    function oV(YY) {
      return CV.has(YY) || !!LY.m.getItem(`worldSocialShown:${YY}`)
    }

    function FV(YY) {
      CV.add(YY), LY.m.setItem(`worldSocialShown:${YY}`, !0)
    }

    function xV(YY, QY, bY, lY) {
      return oV(YY) ? null : function(YY) {
        let {
          justMade: QY,
          playerId: bY,
          lobbyName: lY,
          personalWorld: HY
        } = YY;
        return QY ? "auto" : !vV(bY) && bV(lY, HY) ? "auto_existing" : null
      }({
        justMade: QY,
        playerId: bY,
        lobbyName: YY,
        personalWorld: lY
      })
    }

    function KV(YY) {
      let {
        answer: QY
      } = YY;
      return null !== QY && "settings" in QY && !QY.settings.canManage
    }
    const eV = 500,
      DV = 3e4;

    function GV(YY) {
      return "inGame" === GY.d.get("gameState") && oY.gameBridge.latest("connectedGame").lobbyName === YY
    }

    function AV() {
      return (0, hb.e)() || GY.d.get("loadingOverlayVisible") || (0, Zb.w)()
    }
    var LV = bY(40946),
      mV = bY(5805),
      PV = bY(2520),
      rV = bY(5796);

    function jV(YY, QY, bY) {
      return rV.e.overridesTexture(YY) ? rV.e.getTexture(YY, QY).url : bY
    }
    var cV = bY(13352);
    const hV = (YY, QY) => {
        (0, HY.useEffect)((() => {
          setTimeout((() => {
            YY && YY.current && YY.current.focus()
          }), 1)
        }), [QY])
      },
      wV = (0, HY.memo)((function(YY) {
        let {
          isInputActive: QY,
          onClose: bY,
          onChange: lY,
          textAreaRef: HY,
          fontSize: vY,
          lineHeight: qY,
          currText: BY
        } = YY;
        return (0, pY.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, pY.jsx)("img", {
            src: jV("board_full", mV.h.BLOCK, cV),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, pY.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: BY,
            ref: HY,
            style: {
              fontSize: `${vY}rem`,
              lineHeight: `${qY}rem`
            },
            onKeyDown: YY => {
              "Escape" !== YY.key && (YY.stopPropagation(), "Tab" === YY.key && function(YY) {
                YY.preventDefault();
                const QY = YY.target,
                  {
                    value: bY
                  } = QY;
                let lY = QY.selectionStart,
                  HY = QY.selectionEnd,
                  vY = bY.slice(lY, HY);
                if (!vY.includes("\n") && !YY.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; lY > 0 && "\n" !== bY[lY - 1];) lY--;
                const qY = "\n" === bY[HY - 1];
                qY && HY--;
                vY = bY.slice(lY, HY);
                const BY = vY.split("\n").map((QY => YY.shiftKey ? QY.replace(/^\t/, "") : "\t" + QY)).join("\n");
                if (YY.shiftKey && bY.slice(lY, HY) === BY) return;
                let {
                  selectionStart: VY
                } = QY;
                QY.setSelectionRange(lY, HY), VY > lY && (!YY.shiftKey || "\t" === vY[0]) && (VY += YY.shiftKey ? -1 : 1);
                HY = lY + BY.length + (qY ? 1 : 0), document.execCommand("insertText", !1, BY), QY.setSelectionRange(VY, HY)
              }(YY), (0, PV.r)(YY.code) && bY())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: lY
          })]
        })
      }));

    function dV(YY) {
      return 1.3 * YY
    }
    const gV = (0, HY.memo)((function(YY) {
        let {
          show: QY,
          onOpen: bY,
          onClose: lY
        } = YY;
        const [vY, qY] = (0, HY.useState)(null), [BY, VY] = (0, HY.useState)(""), [yY, ZY] = (0, HY.useState)(0), [fY, CY] = (0, HY.useState)(null), [FY, xY] = (0, HY.useState)({
          text: "",
          textSize: 0
        }), KY = (YY, QY) => fY ? (0, LV.n)(YY, QY, fY.width, fY.height) : (0, LV.e)(YY, QY), eY = YY => {
          VY(KY(BY, YY)), ZY(YY), LY.k.setItem("lastBoardTextSize", YY)
        }, DY = () => {
          lY(), fY && BY === FY.text && yY === FY.textSize || oY.gameBridge.send("writeOnBoard", {
            pos: vY,
            text: BY,
            eB: (0, LV.q)(FY.text),
            textSize: yY
          })
        };
        (0, TY.c)("boardEditRequested", (YY => {
          var HY, vY;
          if (!yb.featureFlags.canSeePlayerWrittenText) return;
          if (null === YY) return qY(null), void(QY && lY());
          const {
            pos: BY,
            noticeboardSpan: yY,
            text: pY
          } = YY;
          qY(BY), CY(yY), VY(pY);
          const fY = null !== (HY = null !== (vY = YY.textSize) && void 0 !== vY ? vY : LY.k.getItem("lastBoardTextSize")) && void 0 !== HY ? HY : 0;
          ZY(fY), xY({
            text: pY,
            textSize: fY
          }), LY.k.setItem("lastBoardTextSize", fY), bY()
        }));
        const GY = (0, HY.useRef)(null);
        hV(GY, QY), (0, fb.z)(GY, {
          kind: "sign",
          submit: DY
        });
        const AY = function(YY, QY) {
            const bY = LV.b[YY];
            if (!QY) return bY.uiFontSize;
            const {
              numLines: lY,
              charsPerLine: HY
            } = (0, LV.w)(QY.width, QY.height, YY);
            return bY.uiFontSize * Math.min(bY.charsPerLine / HY, bY.numLines / lY)
          }(yY, fY),
          mY = dV(AY);
        return (0, pY.jsxs)(GH.c, {
          className: "WriteOnBoardBg",
          close: DY,
          escDoesExit: !0,
          show: QY,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, pY.jsx)(wV, {
            isInputActive: () => QY,
            onClose: DY,
            onChange: YY => {
              VY(KY(YY.target.value, yY))
            },
            textAreaRef: GY,
            fontSize: AY,
            lineHeight: mY,
            currText: BY
          }), (0, pY.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, pY.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, pY.jsx)(PH.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                eY(0)
              },
              disabled: 0 === yY,
              children: "Small"
            }), (0, pY.jsx)(PH.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                eY(1)
              },
              disabled: 1 === yY,
              children: "Medium"
            }), (0, pY.jsx)(PH.e, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                eY(2)
              },
              disabled: 2 === yY,
              children: "Large"
            })]
          })]
        })
      })),
      zV = (0, HY.memo)((function(YY) {
        let {
          show: QY,
          onOpen: bY,
          onClose: lY
        } = YY;
        const [vY, qY] = (0, HY.useState)(""), BY = () => {
          lY(), oY.gameBridge.send("writeNameTag", vY)
        };
        (0, VY.e)("EditNameTag", (YY => {
          yb.featureFlags.canSeePlayerWrittenText && null !== YY && (qY(YY), bY())
        }));
        const yY = (0, HY.useRef)(null);
        hV(yY, QY), (0, fb.z)(yY, {
          kind: "nameTag",
          submit: BY
        });
        const ZY = LV.H.nameTag.uiFontSize,
          fY = dV(ZY);
        return (0, pY.jsxs)(GH.c, {
          className: "WriteOnBoardBg",
          close: BY,
          escDoesExit: !0,
          show: QY,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, pY.jsx)("div", {
            className: "NameTagTrim",
            children: (0, pY.jsx)(wV, {
              isInputActive: () => QY,
              onClose: BY,
              onChange: YY => {
                const QY = YY.target.value.replaceAll("\n", "");
                qY((0, LV.p)(QY, "nameTag"))
              },
              textAreaRef: yY,
              fontSize: ZY,
              lineHeight: fY,
              currText: vY
            })
          }), (0, pY.jsx)(PH.e, {
            onClick: BY,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var iV = bY(769),
      uV = bY(21418);

    function OV(YY, QY, bY, lY, HY) {
      const vY = (0, iV.O)(YY);
      return vY[QY] = bY, {
        pages: vY,
        title: lY,
        published: HY
      }
    }
    class WV {
      constructor(YY) {
        this.read = YY, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(YY) {
        this.clearTimer(), this.sentKey = JSON.stringify(YY), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(YY) {
        const QY = this.sentAt + 600 - Date.now();
        QY <= 0 ? this.sendIfChanged(YY) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), QY))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(YY) {
        this.clearTimer();
        const QY = JSON.stringify(YY);
        this.opening || QY === this.sentKey || (this.sentKey = QY, this.sentSinceOpen = !0, this.sentAt = Date.now(), oY.gameBridge.send("writeBook", YY))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const tV = (0, HY.memo)((function(YY) {
      let {
        show: QY,
        onOpen: bY,
        onClose: lY
      } = YY;
      const [vY, qY] = (0, HY.useState)(""), [BY, yY] = (0, HY.useState)(0), [ZY, fY] = (0, HY.useState)(!1), [CY, oY] = (0, HY.useState)((0, iV.O)([])), [FY, xY] = (0, HY.useState)("Title"), [KY, eY] = (0, HY.useState)(!0), DY = () => OV(CY, BY, vY, FY, !KY), GY = (0, HY.useRef)(DY), [AY] = (0, HY.useState)((() => new WV((() => GY.current()))));
      (0, HY.useLayoutEffect)((() => {
        GY.current = DY, AY.rendered()
      })), (0, HY.useEffect)((() => {
        if (!QY) return;
        const YY = () => {
            "hidden" === document.visibilityState && AY.saveNow()
          },
          bY = () => {
            AY.saveNow()
          };
        return document.addEventListener("visibilitychange", YY), window.addEventListener("pagehide", bY), () => {
          document.removeEventListener("visibilitychange", YY), window.removeEventListener("pagehide", bY), AY.saveNow()
        }
      }), [QY, AY]);
      (0, VY.e)("gameConnectionResumed", (() => {
        AY.resumed()
      })), (0, VY.e)("EditBook", (YY => {
        let {
          pages: QY,
          title: lY,
          isPublished: HY
        } = YY;
        var vY, BY;
        yb.featureFlags.canSeePlayerWrittenText && (null !== QY ? (AY.opened(OV(QY, 0, null !== (vY = QY[0]) && void 0 !== vY ? vY : "", lY, HY)), oY(QY), qY(null !== (BY = QY[0]) && void 0 !== BY ? BY : ""), xY(lY), yY(0), fY(!1), eY(!HY), bY()) : oY((0, iV.O)([])))
      }));
      const LY = (0, HY.useRef)(null),
        mY = (0, HY.useRef)(null);
      hV(LY, QY), (0, fb.z)(LY, {
        kind: "book"
      }), (0, fb.z)(mY, {
        kind: "NV"
      });
      const PY = LV.H.book.uiFontSize,
        rY = dV(PY),
        jY = YY => {
          ZY && (CY[BY] = vY, fY(!1)), qY(CY[YY]), yY(YY)
        };
      return (0, pY.jsxs)(GH.c, {
        className: "WriteOnBoardBg",
        close: () => {
          AY.saveNow(), lY()
        },
        escDoesExit: !0,
        show: QY,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, pY.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, pY.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: FY,
            ref: mY,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${rY}rem`
            },
            onKeyDown: YY => {
              KY && YY.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: YY => {
              let QY = YY.target.value;
              QY = (0, LV.p)(QY, "NV"), xY(QY)
            },
            readOnly: !KY
          }), (0, pY.jsx)("img", {
            src: jV("book_page", mV.h.ITEM, uV),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, pY.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, pY.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: vY,
              ref: LY,
              style: {
                fontSize: `${PY}rem`,
                lineHeight: `${rY}rem`
              },
              onKeyDown: YY => {
                KY && YY.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: YY => {
                const QY = YY.target.value;
                qY((0, LV.p)(QY, "book")), fY(!0)
              },
              readOnly: !KY
            })
          })]
        }), (0, pY.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, pY.jsx)(PH.e, {
            disabled: 0 === BY,
            onClick: () => {
              jY(BY - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, pY.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, pY.jsx)(PH.e, {
            disabled: 9 === BY,
            onClick: () => {
              jY(BY + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, pY.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, pY.jsx)(PH.e, {
            onClick: () => {
              eY(!KY), AY.save({
                ...DY(),
                published: KY
              })
            },
            className: "BookNavButton",
            children: KY ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var EV = bY(4204),
      UV = bY(11813);

    function NV(YY) {
      let {
        show: QY,
        buttons: bY
      } = YY;
      const {
        t: lY
      } = (0, mY.B)(), vY = (0, HY.useRef)(null);
      return (0, HY.useEffect)((() => {
        var YY, bY;
        const lY = QY ? (0, EV.z)() : null;
        if (!lY || !(0, JY.k)()) return;
        const HY = (0, EV.i)().findIndex((YY => YY.id === lY));
        (0, UV.p)(null !== (YY = null === (bY = vY.current) || void 0 === bY ? void 0 : bY.children[HY]) && void 0 !== YY ? YY : null)
      }), [QY]), 0 === bY.length ? null : (0, pY.jsx)("div", {
        ref: vY,
        className: "ClientGameInventoryButtons",
        onPointerDown: YY => {
          YY.stopPropagation()
        },
        onPointerUp: YY => {
          YY.stopPropagation()
        },
        children: bY.map((YY => {
          const QY = lY(YY.labelKey);
          return (0, pY.jsxs)(PH.n, {
            className: YY.className,
            disabled: YY.disabled,
            onClick: () => {
              (0, EV.p)(YY)
            },
            ariaLabel: YY.iconOnly ? QY : void 0,
            title: YY.iconOnly ? QY : void 0,
            children: [YY.icon && (0, pY.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === YY.icon.kind && (0, pY.jsx)(iY.d, {
                itemName: YY.icon.name,
                amount: 0
              }), "image" === YY.icon.kind && (0, pY.jsx)("img", {
                src: YY.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === YY.icon.kind && (0, pY.jsx)(WY.e, {
                name: YY.icon.name
              })]
            }), !YY.iconOnly && QY]
          }, YY.id)
        }))
      })
    }
    var IV = bY(38660),
      sV = bY(37820),
      nV = bY(1774);
    let MV = null;
    window.setShowInventoryAdsOverride = YY => {
      MV = YY
    };
    const aV = 24e4;

    function XV(YY) {
      var QY;
      let {
        draggedInfo: {
          name: bY,
          attributes: lY,
          amount: HY
        },
        toAddRef: vY
      } = YY;
      return (0, pY.jsx)("div", {
        className: "DraggedInvenItem",
        ref: vY,
        children: (0, pY.jsx)(iY.d, {
          itemName: bY,
          amount: HY,
          enchantmentTier: null === lY || void 0 === lY || null === (QY = lY.customAttributes) || void 0 === QY ? void 0 : QY.enchantmentTier,
          bar: (0, XY.h)(lY)
        })
      })
    }

    function TV(YY) {
      let {
        className: QY = "",
        displayInfo: bY,
        domRef: lY
      } = YY;
      return (0, pY.jsxs)(LH.c, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${QY}`,
        ref: lY,
        children: [(0, pY.jsx)(yY.b, {
          text: (0, MY.vb)(bY.name, {
            fontStyle: bY.fontStyle
          })
        }), (0, pY.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, pY.jsx)(yY.b, {
            text: bY.desc
          })
        })]
      })
    }

    function RV(YY) {
      let {
        info: QY,
        draggedInfo: bY
      } = YY;
      const lY = (0, HY.useRef)(null);
      return (0, HY.useLayoutEffect)((() => {
        const YY = lY.current,
          {
            left: bY,
            top: HY
          } = function(YY, QY, bY, lY) {
            const HY = lY.left * bY.width / 100 + 4,
              vY = bY.width - lY.right * bY.width / 100 - 4 - QY.width,
              qY = lY.top * bY.height / 100 + 4,
              BY = bY.height - 4 - QY.height;
            return {
              left: Math.max(HY, Math.min(YY.x - QY.width / 2, vY)),
              top: Math.max(qY, Math.min(YY.y - 48 - QY.height, BY))
            }
          }({
            x: QY.initTouchX,
            y: QY.initTouchY
          }, {
            width: YY.offsetWidth,
            height: YY.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, GY.d.get("notchSize"));
        YY.style.left = `${bY}px`, YY.style.top = `${HY}px`
      }), [QY]), (0, pY.jsxs)(LH.c, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: lY,
        children: [(0, pY.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: bY.amount / QY.maxAmount * 100 + "%"
          }
        }), (0, pY.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [bY.amount, "/", QY.maxAmount]
        })]
      })
    }
    var SV = bY(912);
    const JV = (0, HY.memo)((function(YY) {
      let {
        show: QY,
        onOpen: bY,
        onClose: lY
      } = YY;
      const vY = (0, HY.useRef)({
          pos: null
        }),
        [qY, BY] = (0, HY.useState)([0, 0, 0, 0]),
        {
          userContext: VY
        } = (0, eY.c)();
      (0, TY.c)("ironChestOpenRequested", (YY => {
        let {
          pos: QY,
          ownerDbId: lY,
          cachedPasskey: HY
        } = YY;
        if (vY.current.pos = QY, lY !== VY.whamm) return null !== HY ? (BY(HY), void yY(HY)) : void bY();
        yY(qY)
      })), (0, TY.c)("localEffectUpdated", (YY => {
        "Thief" === YY && lY()
      }));
      const yY = YY => {
        const {
          pos: QY
        } = vY.current;
        oY.gameBridge.send("openIronChest", {
          pos: QY,
          LV: YY
        })
      };
      return (0, pY.jsx)(GH.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: lY,
        escDoesExit: !0,
        show: QY,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, pY.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, pY.jsx)(kV, {
            LV: qY,
            onPasskeyUpdated: BY,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              yY(qY)
            }
          })
        })
      })
    }));

    function kV(YY) {
      let {
        className: QY = "",
        LV: bY,
        onPasskeyUpdated: lY,
        confirmText: HY,
        onConfirm: vY
      } = YY;
      const {
        t: qY
      } = (0, mY.B)();
      return (0, pY.jsxs)("div", {
        className: `${QY} IronChestPasskeyInput`,
        children: [(0, pY.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: qY("ironChest:passkeyInputTitle")
        }), (0, pY.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(SV.f.ironChestPasskeyLength).fill(0).map(((YY, QY) => (0, pY.jsx)(Yy, {
            digit: bY[QY],
            onPasskeyDigitUpdated: YY => {
              const HY = [...bY];
              HY[QY] = YY, lY(HY)
            }
          }, QY)))
        }), (0, pY.jsx)(PH.n, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: vY,
          children: qY(HY)
        })]
      })
    }

    function Yy(YY) {
      let {
        digit: QY,
        onPasskeyDigitUpdated: bY
      } = YY;
      return (0, pY.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, pY.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, pY.jsx)(PH.n, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              bY(MY.d.mod(QY + 1, 10))
            },
            children: (0, pY.jsx)(WY.e, {
              name: "angle-up"
            })
          }), (0, pY.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: QY
          }), (0, pY.jsx)(PH.n, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              bY(MY.d.mod(QY - 1, 10))
            },
            children: (0, pY.jsx)(WY.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function Qy(YY, QY) {
      return function(YY) {
        return "number" === typeof YY && Number.isFinite(YY) && YY > 0
      }(QY) ? Math.floor((null !== YY && void 0 !== YY ? YY : 0) / QY) : null
    }

    function by(YY, QY, bY) {
      const lY = Qy(YY, QY);
      return null === lY ? 0 : lY === bY ? 100 : (null !== YY && void 0 !== YY ? YY : 0) % QY / QY * 100
    }
    var ly = bY(38385),
      Hy = bY(41818);

    function vy(YY) {
      let {
        specialItemInfo: QY,
        setHovered: bY,
        pointerDown: lY,
        pointerUp: vY,
        enchantingTablePosition: qY,
        enchantingTableBlockName: BY
      } = YY;
      const {
        t: VY
      } = (0, mY.B)(), [yY, ZY] = (0, HY.useState)(null), [fY, CY] = (0, HY.useState)(null), FY = (0, AY.k)("auraPerLevel"), xY = Qy((0, TY.k)("aura"), FY);
      (0, HY.useEffect)((() => {
        if (!QY) return void ZY(null);
        let YY = !0;
        return oY.gameBridge.query("enchantingOffer", {
          slot: QY.idx,
          name: QY.name,
          blockName: BY
        }).then((bY => {
          var lY, HY;
          let {
            perks: vY,
            options: qY
          } = bY;
          if (!YY) return;
          const BY = {
            isEnchantable: vY.length > 0,
            possibleEnchantments: vY,
            options: qY.map((YY => {
              let {
                level: QY,
                odds: bY
              } = YY;
              return {
                level: QY,
                possibilities: Object.fromEntries(bY.map(((YY, QY) => [`Tier ${QY+1}`, YY])))
              }
            })),
            isAlreadyEnchanted: vY.length > 0 && void 0 !== (null === (lY = QY.attributes) || void 0 === lY || null === (HY = lY.customAttributes) || void 0 === HY ? void 0 : HY.enchantmentTier)
          };
          ZY(BY), (YY => {
            const QY = YY.options.map((YY => Object.entries(YY.possibilities).map((YY => {
              let [QY, bY] = YY;
              return {
                str: `${QY}: ${bY>0?bY<.01?bY.toPrecision(1):bY.toFixed(2):0}%\n`,
                style: {
                  color: MY.mb[QY]
                }
              }
            }))));
            CY(QY)
          })(BY)
        })), () => {
          YY = !1
        }
      }), [QY, qY, BY]);
      const KY = [];
      for (let HY = 0; HY < Hy.g; HY++) {
        const YY = null === yY || void 0 === yY ? void 0 : yY.options[HY],
          lY = !YY || null === xY || YY.level > xY;
        KY.push((0, pY.jsx)(PH.e, {
          className: "EnchantmentButton",
          onPointerEnter: YY ? YY => null === bY || void 0 === bY ? void 0 : bY()(!0, {
            name: "",
            desc: fY[HY]
          }, YY) : void 0,
          onPointerLeave: YY ? () => null === bY || void 0 === bY ? void 0 : bY()(!1) : void 0,
          onClick: lY ? void 0 : () => {
            oY.gameBridge.send("enchantItem", {
              slot: QY.idx,
              level: YY.level,
              tablePos: qY
            }), ZY(null)
          },
          disabled: lY,
          children: YY ? (0, pY.jsxs)(pY.Fragment, {
            children: [(0, pY.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [(0, pY.jsxs)("span", {
                className: "EnchantmentLevelsCost",
                children: [VY("enchantments:cost"), ": "]
              }), " ", VY("enchantments:levels", {
                level: YY.level
              })]
            }), (0, pY.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, pY.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, pY.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: VY("enchantments:tier")
                }), Object.entries(YY.possibilities).map((YY => {
                  let [QY, bY] = YY;
                  return 0 === bY ? null : (0, pY.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: MY.mb[QY]
                    },
                    children: QY
                  }, QY)
                }))]
              }), (0, pY.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, pY.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: VY("enchantments:odds")
                }), Object.entries(YY.possibilities).map((YY => {
                  let [QY, bY] = YY;
                  return 0 === bY ? null : (0, pY.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: MY.mb[QY]
                    },
                    children: [bY > 0 && bY < .1 ? "<0.1" : bY.toFixed(0 < bY && bY < .95 ? 1 : 0), "%"]
                  }, QY)
                }))]
              })]
            })]
          }) : !1 === (null === yY || void 0 === yY ? void 0 : yY.isEnchantable) ? (0, pY.jsx)("h1", {
            className: "EnchantmentLevels",
            children: VY("enchantments:notEnchantable")
          }) : (0, pY.jsx)("h1", {
            className: "EnchantmentLevels",
            children: VY("enchantments:enterItem")
          })
        }, HY))
      }
      return (0, pY.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, pY.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: BY
        }), (0, pY.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, pY.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, pY.jsx)(bQ, {
              idx: RY,
              setHovered: YY => {
                null === bY || void 0 === bY || bY(RY)(YY)
              },
              pointerDown: lY,
              pointerUp: vY,
              draggedInfo: null,
              specialItemInfo: QY,
              variation: "Enchanting Table"
            }), yY && yY.possibleEnchantments.length > 0 && (0, pY.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, pY.jsx)("h2", {
                children: "Possible Perks:"
              }), yY.possibleEnchantments.map((YY => (0, pY.jsxs)(HY.Fragment, {
                children: [(0, pY.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, pY.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, pY.jsx)(iY.d, {
                      itemName: `${YY} Enchantment`,
                      amount: 1
                    })
                  }), (0, pY.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: YY
                  })]
                }), (0, pY.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: VY((0, ly.i)(YY).translationKey)
                })]
              }, YY)))]
            })]
          }), (0, pY.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [yY && yY.isAlreadyEnchanted && (0, pY.jsx)(LH.c, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: VY("enchantments:alreadyEnchanted")
            }), KY]
          })]
        })]
      })
    }
    var qy = bY(41825);

    function By(YY) {
      var QY;
      let {
        specialItemInfo: bY,
        setSpecialItemInfo: lY,
        setHovered: vY,
        pointerDown: qY,
        pointerUp: BY
      } = YY;
      const {
        t: VY
      } = (0, mY.B)(), yY = (0, TY.h)("inventory", (YY => YY.freeSlots)), [ZY, fY] = (0, HY.useState)(null);
      (0, HY.useEffect)((() => {
        if (bY) {
          const YY = (0, qy.b)(bY.name, bY.amount);
          fY({
            salvageable: !!YY,
            produces: YY
          })
        } else fY(null)
      }), [bY, null === bY || void 0 === bY ? void 0 : bY.name, null === bY || void 0 === bY ? void 0 : bY.amount]);
      const CY = !!bY && !(null === ZY || void 0 === ZY || !ZY.salvageable) && !(null !== (QY = ZY.produces) && void 0 !== QY && QY.some((YY => {
        let {
          amt: QY
        } = YY;
        return QY < 1
      })));
      return (0, pY.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, pY.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: VY("item:salvagingTable")
        }), (0, pY.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, pY.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, pY.jsx)(bQ, {
              idx: RY,
              setHovered: YY => {
                null === vY || void 0 === vY || vY(RY)(YY)
              },
              pointerDown: qY,
              pointerUp: BY,
              draggedInfo: null,
              specialItemInfo: bY,
              variation: "Salvaging Table"
            })
          }), (0, pY.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, pY.jsx)(PH.e, {
              className: "SalvageButton",
              onClick: CY ? () => {
                const {
                  idx: YY,
                  name: QY,
                  amount: HY
                } = bY;
                oY.gameBridge.send("salvageItem", {
                  slot: YY,
                  name: QY,
                  amount: HY
                }) && (fY(null), lY(null))
              } : void 0,
              disabled: !CY,
              children: ZY ? ZY.salvageable ? ZY.produces.some((YY => {
                let {
                  amt: QY
                } = YY;
                return QY < 1
              })) ? (0, pY.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, pY.jsx)("div", {
                  className: "SalvageText Error",
                  children: VY("salvagingTable:notEnoughResources")
                })
              }) : yY < ZY.produces.length ? (0, pY.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, pY.jsx)("div", {
                  className: "SalvageText Error",
                  children: VY("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, pY.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, pY.jsx)("div", {
                  className: "SalvageText",
                  children: VY("salvagingTable:salvage")
                }), (0, pY.jsx)("div", {
                  className: "SalvageIcons",
                  children: ZY.produces.map(((YY, QY) => {
                    let {
                      item: bY,
                      amt: lY
                    } = YY;
                    return (0, pY.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: bY,
                        amount: Math.floor(lY)
                      })
                    }, QY)
                  }))
                })]
              }) : (0, pY.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, pY.jsx)("div", {
                  className: "SalvageText Error",
                  children: VY("salvagingTable:unsalvageable")
                })
              }) : (0, pY.jsx)(pY.Fragment, {})
            })
          })]
        })]
      })
    }
    var Vy = bY(139),
      yy = bY(12541),
      py = bY(5267),
      Zy = bY(2213),
      fy = bY(11822),
      Cy = bY(2193);

    function oy(YY, QY) {
      const bY = YY.map((YY => {
          let {
            items: QY
          } = YY;
          return function(YY) {
            return JSON.stringify([...new Set(YY)].sort())
          }(QY)
        })),
        lY = new Map;
      for (const qY of bY) {
        var HY;
        lY.set(qY, (null !== (HY = lY.get(qY)) && void 0 !== HY ? HY : 0) + 1)
      }
      const vY = new Map;
      return YY.map(((YY, HY) => {
        let {
          items: qY,
          amt: BY
        } = YY, VY = 0;
        const yY = [];
        for (const bY of new Set(qY)) {
          const YY = QY(bY);
          VY += YY, YY > 0 && yY.push(bY)
        }
        0 === yY.length && yY.push(qY[0]);
        const pY = bY[HY];
        let ZY = VY;
        if (lY.get(pY) > 1) {
          var fY;
          const YY = null !== (fY = vY.get(pY)) && void 0 !== fY ? fY : VY;
          ZY = Math.max(Math.min(BY, YY), 0), vY.set(pY, YY - ZY)
        }
        return {
          shownItems: yY,
          need: BY,
          have: ZY,
          missing: Math.max(BY - ZY, 0)
        }
      }))
    }

    function Fy(YY, QY, bY) {
      const lY = YY.trim().toLowerCase();
      if ("" === lY) return 0;
      let HY = null;
      for (const vY of QY) {
        const YY = vY.toLowerCase().indexOf(lY);
        if (0 === YY) return 0;
        YY > 0 && (HY = 1)
      }
      if (null !== HY) return HY;
      for (const vY of bY)
        if (vY.toLowerCase().includes(lY)) return 2;
      return null
    }

    function xy(YY) {
      return YY.map((YY => {
        var QY;
        return YY ? {
          name: YY.name,
          amount: null !== (QY = YY.amount) && void 0 !== QY ? QY : 1
        } : null
      }))
    }

    function Ky(YY) {
      return YY < 1e3 ? `${YY}` : YY < 1e4 ? Math.floor(YY / 100) / 10 + "k" : `${Math.floor(YY/1e3)}k`
    }
    var ey = bY(41834),
      Dy = bY(4630);
    const Gy = PH.e,
      Ay = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      Ly = () => {
        const YY = (0, SQ.e)();
        return YY ? YY.getPadRepeatTiming(Ay) : Ay
      };

    function my(YY, QY, bY) {
      var lY, HY;
      const vY = (0, SY.z)(QY, YY);
      let qY = null === (lY = QY[YY]) || void 0 === lY ? void 0 : lY.description;
      if (bY && (null === (HY = (0, ey.f)().get(YY)) || void 0 === HY || !HY.hideIngredients)) {
        qY ? (qY = (0, MY.vb)(qY), qY.push({
          str: "\n"
        })) : qY = [], qY.push({
          str: "\n"
        }), qY.push({
          str: "Can be crafted from:\n"
        });
        for (const YY of bY) "string" === typeof YY && (qY.push({
          icon: YY,
          style: {
            fontSize: "1.5em"
          }
        }), qY.push({
          str: " "
        }), qY.push(...(0, MY.vb)((0, SY.z)(QY, YY))), qY.push({
          str: "\n"
        }))
      }
      return {
        name: vY,
        desc: qY
      }
    }

    function Py(YY) {
      let {
        name: QY,
        cB: bY
      } = YY;
      return `${QY}_${bY}`
    }

    function ry(YY) {
      var QY;
      let {
        onClick: bY,
        itemName: lY,
        recipeId: vY,
        isSelected: BY,
        haveIngredients: VY,
        craftable: ZY,
        setHovered: fY,
        padActions: CY,
        marked: oY,
        lock: FY,
        itemInfo: xY
      } = YY;
      const KY = (0, HY.useRef)(null);
      return (0, fy.e)(KY, {
        press: YY => !VY || "secondary" === YY && !ZY ? (CY.refuse(), !1) : "primary" === YY ? (CY.choose(), !0) : CY.craft(),
        release: CY.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, pY.jsxs)("div", {
        ref: KY,
        className: qY()("InvenItem", {
          CraftableItemNotEnoughIngredients: !VY && !FY,
          CraftableItemMarked: oY,
          CraftableItemLocked: void 0 !== FY,
          CraftableItemLockedFar: (null !== (QY = null === FY || void 0 === FY ? void 0 : FY.stepsAway) && void 0 !== QY ? QY : 1) > 1
        }),
        "data-recipe-key": vY,
        "data-pad-inventory-default": BY ? "" : void 0,
        onClick: bY,
        style: {
          cursor: BY ? null : "pointer"
        },
        onPointerEnter: YY => {
          null === fY || void 0 === fY || fY(!0, my(lY, xY)), !BY && (0, Cy.k)(YY.nativeEvent) && (0, HQ.l)() && bY()
        },
        onPointerLeave: () => {
          null === fY || void 0 === fY || fY(!1)
        },
        children: [(0, pY.jsx)(iY.d, {
          itemName: lY,
          amount: 1
        }), oY && (0, pY.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), FY && (0, pY.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, pY.jsx)(WY.e, {
            name: "lock"
          }), (0, pY.jsx)(yY.b, {
            text: FY.tag
          })]
        })]
      })
    }

    function jy(YY) {
      let {
        idx: QY,
        status: bY,
        shownItem: lY,
        dim: vY,
        onHoverStart: BY,
        onHoverEnd: VY,
        onPadBack: yY
      } = YY;
      const ZY = (0, HY.useRef)(null);
      (0, fy.e)(ZY, {
        press: () => !1,
        back: yY,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const fY = bY.need > 0 ? Math.min(bY.have / bY.need, 1) : 1;
      return (0, pY.jsxs)("div", {
        ref: ZY,
        className: qY()("CupTile", {
          Short: bY.missing > 0
        }),
        style: {
          width: vY,
          height: vY
        },
        "data-craft-ingredient": QY,
        onPointerEnter: BY,
        onPointerLeave: VY,
        children: [(0, pY.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${fY})`
          }
        }), (0, pY.jsx)(iY.d, {
          itemName: lY,
          amount: 0
        }), (0, pY.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [Ky(bY.have), "/", Ky(bY.need)]
        })]
      })
    }

    function cy(YY) {
      var QY, bY, lY, vY, BY;
      let {
        show: VY,
        recipeItem: {
          name: ZY,
          cB: fY,
          requires: CY,
          produces: FY,
          haveIngredients: xY
        },
        detail: KY,
        onCraft: eY,
        setHovered: DY,
        craftButtonRef: GY,
        onPadBack: AY,
        showPadShortcut: LY,
        refusedCount: PY,
        lock: rY,
        itemInfo: jY
      } = YY;
      const {
        t: cY
      } = (0, mY.B)(), hY = null !== KY && !KY.roomForOne, wY = null !== (QY = null === KY || void 0 === KY ? void 0 : KY.craftAllTimes) && void 0 !== QY ? QY : 0, dY = oy(CY, (YY => {
        var QY;
        return null !== (QY = null === KY || void 0 === KY ? void 0 : KY.amounts[YY]) && void 0 !== QY ? QY : 0
      }));
      let gY = "4rem",
        zY = 4;
      3 === CY.length || 4 === CY.length ? gY = "3.75rem" : CY.length >= 5 && (gY = "3rem"), 4 === CY.length ? zY = 2 : CY.length <= 6 && (zY = 3);
      const uY = `calc(${zY} * ${gY} + ${zY-1} * 0.4rem + 1px)`,
        OY = (0, HY.useRef)(null),
        WY = (0, HY.useRef)(null);
      (0, HY.useLayoutEffect)((() => {
        OY.current.scrollTop = 0
      }), [ZY, fY]);
      const tY = (0, HY.useRef)(PY);
      (0, HY.useEffect)((() => {
        if (PY === tY.current) return;
        tY.current = PY;
        const YY = (0, Dy.e)() ? [{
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
        for (const lY of null !== (QY = null === (bY = OY.current) || void 0 === bY ? void 0 : bY.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== QY ? QY : []) {
          var QY, bY;
          lY.animate(YY, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [PY]);
      const EY = (YY, QY, bY) => {
          var lY;
          if ((0, ey.f)().has(ZY)) return void(bY && clearInterval(UY.current));
          const HY = null !== (lY = null === KY || void 0 === KY ? void 0 : KY.resultStackable) && void 0 !== lY && lY,
            vY = xy(oY.gameBridge.latest("inventory").player),
            {
              hB: qY,
              eq: BY,
              amountAddedToSlot: VY
            } = oY.gameBridge.send("craftRecipe", {
              name: ZY,
              cB: fY,
              times: QY || YY && HY ? null : 1
            });
          if (qY > 0) {
            const QY = [],
              lY = new Set(CY.flatMap((YY => {
                let {
                  items: QY
                } = YY;
                return QY
              }))),
              qY = function(YY, QY, bY) {
                const lY = [];
                for (let HY = 0; HY < YY.length; HY++) {
                  const vY = YY[HY];
                  if (!vY || !bY.has(vY.name)) continue;
                  const qY = QY[HY],
                    BY = (null === qY || void 0 === qY ? void 0 : qY.name) === vY.name ? qY.amount : 0;
                  BY < vY.amount && lY.push({
                    idx: HY,
                    itemName: vY.name,
                    amount: vY.amount - BY
                  })
                }
                return lY
              }(vY, xy(oY.gameBridge.latest("inventory").player), lY).slice(0, 12),
              pY = bY ? 0 : Math.min(50, 400 / qY.length),
              fY = bY ? 220 : 320;
            for (const YY of qY) {
              var yY;
              const bY = CY.findIndex((QY => {
                  let {
                    items: bY
                  } = QY;
                  return bY.includes(YY.itemName)
                })),
                lY = null === (yY = OY.current) || void 0 === yY ? void 0 : yY.querySelector(`[data-craft-ingredient="${bY}"]`),
                HY = (0, SY.f)(YY.idx);
              lY && HY && QY.push({
                kind: "ingredient",
                itemName: YY.itemName,
                amount: YY.amount,
                eq: YY.idx,
                from: HY,
                to: (0, SY.f)(lY),
                delayMs: Math.round(QY.length * pY),
                durationMs: fY
              })
            }
            let FY;
            if (null !== BY && VY > 0 && WY.current) {
              const YY = QY.length > 0 ? QY[QY.length - 1].delayMs + .6 * fY : 0;
              FY = {
                itemName: ZY,
                amount: VY,
                eq: BY,
                from: (0, SY.f)(WY.current),
                delayMs: Math.round(YY)
              }
            }
            eY(FY, YY && !HY ? BY : null, QY), sV.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        UY = (0, HY.useRef)(null);
      (0, HY.useEffect)((() => () => {
        clearInterval(UY.current)
      }), []);
      const NY = (YY, QY) => {
          EY(YY, !1, !1), clearInterval(UY.current), QY && (UY.current = setTimeout((() => {
            UY.current = setInterval((() => {
              EY(YY, !1, !0)
            }), QY.intervalMs)
          }), QY.initialDelayMs))
        },
        IY = () => {
          clearInterval(UY.current)
        },
        sY = !xY || hY || Boolean(rY),
        nY = (0, HY.useRef)(null),
        MY = null !== (bY = null === (lY = (0, ob.d)()) || void 0 === lY ? void 0 : lY.hideButtonHints) && void 0 !== bY && bY,
        aY = null !== (vY = null === (BY = (0, SQ.e)()) || void 0 === BY ? void 0 : BY.getBoundButton("inventorySecondary")) && void 0 !== vY ? vY : null,
        XY = () => !sY && (EY(!1, !0, !1), !0);
      (0, fy.e)(GY, {
        press: YY => "secondary" === YY ? XY() : !sY && (NY(!1, Ly()), !0),
        release: IY,
        back: AY,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, fy.e)(nY, {
        press: XY,
        back: AY,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [TY, RY] = (0, HY.useState)(0), [JY, kY] = (0, HY.useState)(null);
      (0, HY.useEffect)((() => {
        if (!0 === VY) {
          RY(0);
          const YY = setInterval((() => {
            RY((YY => YY + 1))
          }), 1e3);
          return () => {
            clearInterval(YY)
          }
        }
        return () => {}
      }), [VY]);
      const YQ = null === KY || void 0 === KY ? void 0 : KY.ingredientsCraftedFrom,
        QQ = (0, HY.useRef)(DY);
      (0, HY.useEffect)((() => {
        QQ.current = DY
      }), [DY]);
      const bQ = !(null === rY || void 0 === rY || !rY.hideIngredients);
      (0, HY.useEffect)((() => {
        var YY, QY;
        if (!JY) return;
        if (bQ) return kY(null), void(null === (QY = QQ.current) || void 0 === QY || QY.call(QQ, !1));
        const bY = JY[TY % JY.length];
        null === (YY = QQ.current) || void 0 === YY || YY.call(QQ, !0, my(bY, jY, null === YQ || void 0 === YQ ? void 0 : YQ[bY]))
      }), [JY, TY, jY, YQ, bQ]);
      const lQ = !!rY,
        HQ = (0, HY.useRef)(!1);
      (0, HY.useEffect)((() => {
        var YY;
        lQ && (clearInterval(UY.current), bQ && HQ.current && (HQ.current = !1, null === (YY = QQ.current) || void 0 === YY || YY.call(QQ, !1)))
      }), [lQ, bQ]);
      const vQ = (0, SY.z)(jY, ZY);
      return (0, pY.jsxs)("div", {
        ref: OY,
        className: "CraftableInfo SmallTextBold",
        children: [(0, pY.jsx)("div", {
          className: "CraftableHeader",
          children: (0, pY.jsx)(yY.b, {
            text: vQ
          })
        }), !bQ && (0, pY.jsx)("div", {
          className: qY()("CraftableIngredients", {
            Compact: CY.length >= 5
          }),
          style: {
            maxWidth: uY
          },
          children: dY.map(((YY, QY) => {
            const bY = YY.shownItems[TY % YY.shownItems.length];
            return (0, pY.jsx)(jy, {
              idx: QY,
              status: YY,
              shownItem: bY,
              dim: gY,
              onHoverStart: () => {
                kY(YY.shownItems)
              },
              onHoverEnd: () => {
                kY(null), null === DY || void 0 === DY || DY(!1)
              },
              onPadBack: AY
            }, QY)
          }))
        }), rY && (0, pY.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, pY.jsx)(yY.b, {
            text: rY.reason
          })
        }), !rY && (!xY || hY) && (0, pY.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!xY && "Missing ingredients", (0, pY.jsx)("br", {}), hY && "Inventory is full"]
        }), !bQ && (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsxs)(Gy, {
            ref: GY,
            className: "DoCraftButton",
            onPointerDown: YY => {
              NY((0, SY.D)(YY), (0, Cy.k)(YY.nativeEvent) ? Ly() : Ay)
            },
            onPointerUp: IY,
            onPointerLeave: IY,
            disabled: sY,
            children: [LY && aY && !sY && !MY && (0, pY.jsx)(Cb.b, {
              className: "CraftShortcutGlyph",
              glyph: aY
            }), (0, pY.jsx)("div", {
              ref: WY,
              className: "DoCraftItem",
              onPointerEnter: () => {
                HQ.current = !0, null === DY || void 0 === DY || DY(!0, my(ZY, jY))
              },
              onPointerLeave: () => {
                HQ.current = !1, null === DY || void 0 === DY || DY(!1)
              },
              children: (0, pY.jsx)(iY.d, {
                itemName: ZY,
                amount: FY
              })
            })]
          }), (0, pY.jsxs)(Gy, {
            ref: nY,
            className: "DoCraftAllButton",
            onPointerDown: YY => {
              EY((0, SY.D)(YY), !0, !1)
            },
            disabled: sY,
            children: [(0, pY.jsx)("span", {
              className: "CraftAllLabel",
              children: cY("general:craftAll")
            }), wY > 0 && (0, pY.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", Ky(wY)]
            })]
          })]
        })]
      })
    }

    function hy(YY) {
      let {
        selectedIdx: QY,
        hidden: bY
      } = YY;
      const lY = (0, JY.y)(),
        vY = (0, HY.useRef)(null);
      return (0, HY.useLayoutEffect)((() => {
        const YY = vY.current,
          lY = null === YY || void 0 === YY ? void 0 : YY.parentElement;
        if (!lY || !YY) return;
        const HY = lY.querySelector(".CraftableItems"),
          qY = () => {
            var vY, qY;
            if (bY) return void(YY.style.opacity = "0");
            const BY = null === HY || void 0 === HY ? void 0 : HY.children[QY],
              VY = null === (vY = null !== (qY = null === BY || void 0 === BY ? void 0 : BY.querySelector(".InvenItem")) && void 0 !== qY ? qY : BY) || void 0 === vY ? void 0 : vY.getBoundingClientRect();
            if (!VY || 0 === VY.width) return void(YY.style.opacity = "0");
            const yY = lY.getBoundingClientRect();
            YY.style.opacity = "1", YY.style.width = `${VY.width}px`, YY.style.height = `${VY.height}px`, YY.style.transform = `translate(${VY.left-yY.left+lY.scrollLeft}px, ${VY.top-yY.top+lY.scrollTop}px)`
          };
        qY();
        const BY = new MutationObserver(qY),
          VY = new ResizeObserver(qY);
        return VY.observe(lY), HY && (BY.observe(HY, {
          childList: !0,
          subtree: !0
        }), VY.observe(HY)), () => {
          BY.disconnect(), VY.disconnect()
        }
      }), [QY, bY]), (0, pY.jsx)("div", {
        ref: vY,
        className: qY()("SelectionReticle", {
          Secondary: lY
        })
      })
    }

    function wy(YY, QY, bY) {
      return YY ? (0, Vy.e)(yy.f, YY) ? dy(YY, QY, bY) : YY : bY("classicGame:handCrafting")
    }

    function dy(YY, QY, bY) {
      var lY;
      const HY = null === (lY = QY[YY]) || void 0 === lY ? void 0 : lY.displayName;
      if ("string" === typeof HY) return bY(HY);
      const vY = oY.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(HY) ? HY.map((YY => {
        if ("string" === typeof YY) return YY;
        if ("translationKey" in YY) return bY(YY.translationKey, (0, mY.q)(YY.params, vY));
        if ("str" in YY) {
          if ("string" === typeof YY.str) return YY.str;
          if ("translationKey" in YY.str) return bY(YY.str.translationKey, (0, mY.q)(YY.str.params, vY))
        }
        return ""
      })).join("") : HY && "translationKey" in HY ? bY(HY.translationKey, (0, mY.q)(HY.params, vY)) : YY
    }

    function gy(YY, QY) {
      return YY === QY || null !== YY && null !== QY && YY.name === QY.name && YY.cB === QY.cB
    }

    function zy(YY) {
      var QY, bY, lY;
      let {
        show: vY,
        onCraft: qY,
        dispatchSelectedCraftable: BY,
        selectedCraftable: VY,
        craftingStation: yY,
        setHovered: ZY
      } = YY;
      const {
        t: fY
      } = (0, mY.B)(), [CY, FY] = (0, HY.useState)(""), [xY, KY] = (0, HY.useState)(0);
      (0, HY.useEffect)((() => {
        vY || (FY(""), KY((YY => YY + 1)))
      }), [vY]);
      const [eY, DY] = (0, HY.useState)(yY);
      eY !== yY && (DY(yY), "" !== CY && (FY(""), KY((YY => YY + 1))));
      const GY = (0, HY.useRef)(null),
        AY = (0, HY.useRef)(null),
        LY = (0, HQ.o)(),
        PY = LY.showing && "recipe" === LY.kind,
        [rY, jY] = (0, HY.useState)(0),
        cY = null !== yY && void 0 !== yY ? yY : null,
        hY = (0, HY.useRef)(null),
        wY = YY => {
          return !((QY = hY.current) === (bY = YY) || null !== QY && null !== bY && QY.station === bY.station && gy(QY.recipe, bY.recipe)) && (hY.current = YY, oY.gameBridge.send("focusCrafting", YY), !0);
          var QY, bY
        };
      wY(vY ? {
        station: cY,
        recipe: (null === (QY = hY.current) || void 0 === QY ? void 0 : QY.station) === cY ? hY.current.recipe : null
      } : null);
      let dY = oY.gameBridge.latest("crafting");
      const gY = (0, TY.k)("itemInfo"),
        zY = "" !== CY.trim(),
        iY = (0, ey.E)(),
        uY = (0, ey.B)(),
        OY = (0, ey.I)(),
        WY = function(YY, QY) {
          const [bY, lY] = (0, HY.useState)(!1);
          (0, HY.useEffect)((() => {
            if (!YY) return void lY(!1);
            const QY = setTimeout((() => {
              lY(!0)
            }), 0);
            return () => {
              clearTimeout(QY)
            }
          }), [YY]);
          const vY = YY && bY,
            qY = (0, HY.useRef)({
              station: QY,
              at: new Map
            });
          return (qY.current.station !== QY || !vY && qY.current.at.size > 0) && (qY.current = {
            station: QY,
            at: new Map
          }), vY ? qY.current.at : null
        }(vY, yY);
      let tY = dY.recipes.filter((YY => {
        let {
          listed: QY
        } = YY;
        return QY
      }));
      if (zY) {
        const YY = [];
        for (const QY of dY.recipes) {
          var EY;
          const bY = null !== (EY = uY.get(QY.name)) && void 0 !== EY && EY.hideIngredients ? [] : QY.requires.flatMap((YY => {
              let {
                items: QY
              } = YY;
              return QY.flatMap((YY => [YY, dy(YY, gY, fY)]))
            })),
            lY = Fy(CY, [QY.name, dy(QY.name, gY, fY)], bY);
          null !== lY && YY.push({
            item: QY,
            rank: lY
          })
        }
        YY.sort(((YY, QY) => YY.rank - QY.rank)), tY = YY.map((YY => {
          let {
            item: QY
          } = YY;
          return QY
        }))
      } else {
        if (WY && WY.size > 0) {
          const YY = dY.recipes.filter((YY => !YY.listed && WY.has(Py(YY))));
          tY = tY.concat(YY)
        }
        tY = (0, ey.l)(tY, iY, uY, OY), WY && (tY = (0, ey.h)(tY, WY, Py))
      }
      const UY = YY => tY.find((QY => Py(QY) === YY)),
        NY = `${yY}|${CY}`,
        [IY, sY] = (0, HY.useState)(null),
        nY = (null === IY || void 0 === IY ? void 0 : IY.context) === NY ? IY.key : null,
        MY = VY ? Py(VY) : null,
        aY = null !== (bY = null !== (lY = UY(MY)) && void 0 !== lY ? lY : UY(nY)) && void 0 !== bY ? bY : tY[0],
        XY = aY ? Py(aY) : null,
        RY = aY ? {
          name: aY.name,
          cB: aY.cB
        } : null;
      vY && wY({
        station: cY,
        recipe: RY
      }) && (dY = oY.gameBridge.latest("crafting")), XY !== MY && XY !== nY && sY(XY ? {
        context: NY,
        key: XY
      } : null), (0, HY.useEffect)((() => () => {
        hY.current = null, oY.gameBridge.send("focusCrafting", null)
      }), []);
      const SY = gy(dY.detail, RY) ? dY.detail : null,
        JY = null !== SY && !SY.roomForOne,
        kY = tY.findIndex((YY => Py(YY) === Py(aY))),
        YQ = () => AY.current ? (0, fy.c)(AY.current) : null,
        QQ = (0, HY.useRef)(null),
        bQ = (0, HY.useRef)(0);
      bQ.current++;
      const lQ = bQ.current;
      (0, HY.useEffect)((() => {
        const YY = QQ.current;
        if (!YY || lQ <= YY.afterRender) return;
        if (QQ.current = null, YY.key !== XY) return;
        const QY = YQ();
        var bY;
        null !== QY && void 0 !== QY && QY.press("primary") && !YY.held && (null === (bY = QY.release) || void 0 === bY || bY.call(QY))
      }));
      const vQ = YY => {
          const QY = {
            name: YY.name,
            cB: YY.cB
          };
          return {
            choose: () => {
              BY(QY), (0, UV.p)(AY.current)
            },
            craft: () => {
              var YY, bY;
              return BY(QY), Py(QY) !== Py(aY) ? (QQ.current = {
                key: Py(QY),
                held: !0,
                afterRender: bQ.current
              }, !0) : null !== (YY = null === (bY = YQ()) || void 0 === bY ? void 0 : bY.press("primary")) && void 0 !== YY && YY
            },
            stopCraft: () => {
              var YY, QY;
              QQ.current ? QQ.current.held = !1 : null === (YY = YQ()) || void 0 === YY || null === (QY = YY.release) || void 0 === QY || QY.call(YY)
            },
            refuse: () => {
              Py(QY) !== Py(aY) && BY(QY), jY((YY => YY + 1))
            }
          }
        },
        qQ = () => {
          var YY, QY, bY;
          (0, UV.p)(null !== (YY = null === (QY = GY.current) || void 0 === QY || null === (bY = QY.querySelector(".CraftableItems")) || void 0 === bY ? void 0 : bY.children[kY]) && void 0 !== YY ? YY : null)
        },
        BQ = tY.map(Py).join("|"),
        VQ = (0, HY.useRef)(BQ);
      return (0, HY.useEffect)((() => {
        VQ.current !== BQ && (VQ.current = BQ, PY && kY >= 0 && (0, HQ.l)() && qQ())
      })), (0, pY.jsxs)("div", {
        className: "Craftables",
        children: [(0, pY.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: wy(yY, gY, fY)
        }), (0, pY.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, pY.jsx)(Zy.b, {
            className: "CraftingSearch",
            placeholderText: fY("general:searchRecipes"),
            defaultValue: CY,
            maxLength: 100,
            onValueChange: YY => {
              FY(YY)
            },
            blurOnEnter: !0
          }, xY), 0 === tY.length && zY && (0, pY.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: fY("general:noRecipesMatchSearch")
          }), tY.length > 0 && (0, pY.jsxs)(pY.Fragment, {
            children: [(0, pY.jsxs)("div", {
              ref: GY,
              className: "CraftablesLeftSide",
              children: [(0, pY.jsx)(py.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(tY.map((YY => {
                  let {
                    name: QY,
                    cB: bY,
                    haveIngredients: lY
                  } = YY;
                  return {
                    name: QY,
                    cB: bY,
                    haveIngredients: lY
                  }
                })))],
                observing: vY,
                children: tY.map((YY => {
                  const {
                    name: QY,
                    cB: bY,
                    haveIngredients: lY
                  } = YY, HY = Py(YY);
                  return (0, pY.jsx)(ry, {
                    recipeId: HY,
                    itemName: QY,
                    onClick: () => {
                      BY({
                        name: QY,
                        cB: bY
                      })
                    },
                    isSelected: Py(aY) === HY,
                    haveIngredients: lY,
                    craftable: lY && !uY.has(QY) && !(Py(aY) === HY && JY),
                    setHovered: ZY,
                    padActions: vQ(YY),
                    marked: iY.has(QY),
                    lock: uY.get(QY),
                    itemInfo: gY
                  }, HY)
                }))
              }), (0, pY.jsx)(hy, {
                selectedIdx: kY,
                hidden: PY && LY.steppingSlots
              })]
            }), (0, pY.jsx)(cy, {
              show: vY,
              recipeItem: aY,
              detail: SY,
              onCraft: qY,
              setHovered: ZY,
              craftButtonRef: AY,
              onPadBack: qQ,
              showPadShortcut: PY,
              refusedCount: rY,
              lock: uY.get(aY.name),
              itemInfo: gY
            })]
          })]
        })]
      })
    }
    var iy = bY(2793),
      uy = bY(11806);
    class Oy {
      constructor(YY, QY, bY) {
        this.commit = YY, this.delayMs = QY, this.defers = bY, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const YY = this.pending;
          null !== YY && (this.pending = null, this.commit(YY))
        }
      }
      type(YY) {
        this.pending = YY, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(YY) {
        var QY;
        return null !== (QY = this.pending) && void 0 !== QY ? QY : YY
      }
      isHeld() {
        return this.held
      }
      setHeld(YY) {
        this.held = YY, YY || this.flush()
      }
    }

    function Wy(YY, QY) {
      for (let bY = YY.indexOf(QY); - 1 !== bY; bY = YY.indexOf(QY, bY + 1))
        if (0 === bY || !/[\p{L}\p{N}]/u.test(YY[bY - 1])) return !0;
      return !1
    }

    function ty(YY) {
      return null === YY ? "creativeInventory:all" : `creativeInventory:${YY}`
    }

    function Ey(YY) {
      let {
        category: QY
      } = YY;
      return null === QY ? (0, pY.jsx)(WY.e, {
        name: "layer-group"
      }) : (0, pY.jsx)(iY.d, {
        itemName: uv.creativeItemCategoryIcons[QY],
        amount: 0
      })
    }

    function Uy(YY) {
      let {
        labelKey: QY,
        isSelected: bY,
        onSelect: lY,
        setHovered: HY,
        children: vY
      } = YY;
      return (0, pY.jsx)("div", {
        className: qY()("CreativeCategoryTab", {
          Selected: bY
        }),
        onClick: lY,
        onPointerEnter: YY => {
          (0, SY.v)(YY) || HY(!0, {
            name: {
              translationKey: QY
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          HY(!1)
        },
        children: vY
      })
    }

    function Ny(YY) {
      let {
        categories: QY,
        selectedCategory: bY,
        onSelect: lY
      } = YY;
      const {
        t: vY
      } = (0, mY.B)(), [BY, VY] = (0, HY.useState)(!1), yY = (0, HY.useRef)(null), ZY = (0, HY.useCallback)((() => {
        VY(!1)
      }), []);
      return (0, iy.e)(yY, ZY), (0, pY.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: yY,
        children: [(0, pY.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            VY(!BY)
          },
          children: [(0, pY.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, pY.jsx)(Ey, {
              category: bY
            })
          }), (0, pY.jsx)("span", {
            children: vY(ty(bY))
          }), (0, pY.jsx)(WY.e, {
            name: BY ? "caret-up" : "caret-down"
          })]
        }), BY && (0, pY.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: QY.map((YY => (0, pY.jsxs)("div", {
            className: qY()("CreativeCategoryDropdownOption", {
              Selected: bY === YY
            }),
            onClick: () => {
              lY(YY), VY(!1)
            },
            children: [(0, pY.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, pY.jsx)(Ey, {
                category: YY
              })
            }), (0, pY.jsx)("span", {
              children: vY(ty(YY))
            })]
          }, null !== YY && void 0 !== YY ? YY : "all")))
        })]
      })
    }
    const Iy = (0, HY.memo)((function(YY) {
      let {
        creativeScrollDiv: QY,
        playerInvenNumSlots: bY,
        getSetHoveringForIdx: lY,
        getPointerDownForIdx: vY,
        getPointerUpForIdx: BY,
        creativeSearchVal: yY,
        setCreativeSearchVal: ZY,
        creativeCategory: fY,
        setCreativeCategory: CY,
        show: FY
      } = YY;
      const {
        t: xY
      } = (0, mY.B)(), KY = (0, TY.k)("creativeVisibility"), {
        userContext: DY
      } = (0, eY.c)(), LY = (0, AY.k)("canUseDevCreativeItems"), PY = DY.playerHasRank("developer") || !!LY, rY = (0, HY.useMemo)((() => ny("", KY, PY)), [KY, PY]);
      (0, HY.useEffect)((() => {
        const YY = (0, uv.creativeItemIds)();
        oY.gameBridge.send("prewarmCreativeIcons", rY.filter((QY => !(0, uv.showOnlyInCreativeCategory)(YY[QY]))).slice(0, 63).map((QY => String(YY[QY]))))
      }), [rY]);
      const jY = (0, HY.useMemo)((() => {
          const YY = (0, uv.creativeItemIds)(),
            QY = new Set(rY.map((QY => (0, uv.creativeCategoryOf)(YY[QY]))));
          return uv.creativeItemCategories.filter((YY => QY.has(YY)))
        }), [rY]),
        cY = null !== fY && jY.includes(fY) ? fY : null,
        hY = (0, HY.useMemo)((() => "" === yY ? rY : ny(yY, KY, PY)), [rY, yY, KY, PY]),
        wY = (0, HY.useMemo)((() => {
          const YY = (0, uv.creativeItemIds)();
          return null !== cY ? hY.filter((QY => (0, uv.creativeCategoryOf)(YY[QY]) === cY)) : "" === yY ? hY.filter((QY => !(0, uv.showOnlyInCreativeCategory)(YY[QY]))) : hY
        }), [hY, cY, yY]),
        dY = lY();

      function gY(YY) {
        CY(YY), QY.current.scrollTop = 0
      }
      const zY = [null, ...jY],
        {
          isTouchScreen: iY
        } = (0, GY.o)(["isTouchScreen"]),
        uY = !iY,
        OY = (0, HY.useRef)(null),
        [tY, EY] = (0, HY.useState)(0);
      (0, HY.useEffect)((() => {
        const YY = OY.current;
        if (!YY) return;
        const QY = new ResizeObserver((YY => {
          EY(YY[0].contentRect.height)
        }));
        return QY.observe(YY), () => {
          QY.disconnect()
        }
      }), [uY]);
      const UY = (0, HY.useRef)(null),
        NY = (0, HY.useCallback)((function YY() {
          "up" === UY.current ? QY.current.scrollTop -= 10 : "down" === UY.current && (QY.current.scrollTop += 10), UY.current && requestAnimationFrame(YY)
        }), [QY]),
        IY = (0, HY.useCallback)((function(YY) {
          UY.current || (UY.current = YY, NY())
        }), [NY]);

      function sY() {
        UY.current = null
      }
      const nY = (0, HY.useRef)({
        creativeSearchVal: yY,
        setCreativeSearchVal: ZY
      });
      nY.current = {
        creativeSearchVal: yY,
        setCreativeSearchVal: ZY
      };
      const [MY] = (0, HY.useState)((() => new Oy((YY => {
        nY.current.setCreativeSearchVal(YY)
      }), 250, JY.k))), aY = YY => {
        var bY;
        null === (bY = QY.current) || void 0 === bY || bY.classList.toggle("CreativeItemSlotsStale", YY)
      };
      (0, VY.e)(uy.e, (YY => {
        MY.setHeld(YY), YY || aY(!1)
      })), (0, HY.useEffect)((() => MY.flush), [MY]);
      const XY = (0, pY.jsx)(Zy.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: yY,
          maxLength: 1e4,
          onValueChange: (YY, QY) => {
            "" === MY.getTyped(nY.current.creativeSearchVal) && "" !== YY && CY(null), MY.type(YY), aY(MY.isHeld())
          },
          onEnter: MY.flush,
          blurOnEnter: !0
        }),
        RY = (0, pY.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [iY && (0, pY.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, pY.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                IY("up")
              },
              onPointerLeave: sY,
              onPointerUp: sY,
              children: (0, pY.jsx)(WY.e, {
                name: "arrow-up"
              })
            }), (0, pY.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                IY("down")
              },
              onPointerLeave: sY,
              onPointerUp: sY,
              children: (0, pY.jsx)(WY.e, {
                name: "arrow-up"
              })
            })]
          }), (0, pY.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: QY,
            children: [0 === wY.length && "" !== yY && (0, pY.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: xY("general:noResults")
            }), (0, pY.jsx)(py.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [yY, cY],
              observerRoot: "CreativeItemSlots",
              observing: FY,
              children: wY.map((YY => {
                const QY = bY + YY;
                return (0, pY.jsx)(bQ, {
                  idx: QY,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: lY(QY),
                  pointerDown: vY(QY),
                  pointerUp: BY(QY)
                }, QY)
              }))
            })]
          })]
        });
      return (0, pY.jsxs)("div", {
        className: qY()("CreativeItemSlotsWrapper", uY ? "WithRail" : "WithDropdown"),
        children: [uY && (0, pY.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: OY,
          style: {
            "--rail-height": tY > 0 ? `${tY}px` : void 0,
            "--tab-rows": Math.ceil(zY.length / 2)
          },
          children: zY.map((YY => (0, pY.jsx)(Uy, {
            labelKey: ty(YY),
            isSelected: cY === YY,
            onSelect: () => {
              gY(YY)
            },
            setHovered: dY,
            children: (0, pY.jsx)(Ey, {
              category: YY
            })
          }, null !== YY && void 0 !== YY ? YY : "all")))
        }), (0, pY.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, pY.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [XY, !uY && (0, pY.jsx)(Ny, {
              categories: zY,
              selectedCategory: cY,
              onSelect: gY
            })]
          }), RY]
        })]
      })
    }));

    function sy(YY) {
      var QY;
      return null !== (QY = (0, iv.g)(YY)) && void 0 !== QY ? QY : ""
    }

    function ny(YY, QY, bY) {
      let {
        publicLobby: lY,
        shownInGame: HY
      } = QY;
      const vY = YY.toLowerCase(),
        qY = (0, uv.creativeItemIds)(),
        BY = YY => {
          var QY;
          const vY = qY[YY];
          return !(0, uv.itemIsDisabled)(vY, lY, null === (QY = HY[sy(vY)]) || void 0 === QY || QY, bY)
        };
      if ("" === vY) return qY.map(((YY, QY) => QY)).filter((YY => !(0, uv.showOnlyInCreativeSearch)(qY[YY]))).filter(BY);
      const VY = function(YY, QY) {
        const bY = [],
          lY = [],
          HY = [];
        for (const [vY, qY] of YY.entries()) qY === QY ? bY.push(vY) : Wy(qY, QY) ? lY.push(vY) : qY.includes(QY) && HY.push(vY);
        return [...bY, ...lY, ...HY]
      }(qY.map((YY => sy(YY).toLowerCase())), vY);
      for (const [yY, pY] of(0, uv.creativeAltNames)())
        for (const YY of pY)
          if (YY.toLowerCase().includes(vY)) {
            const YY = qY.indexOf(yY);
            VY.includes(YY) || VY.push(YY)
          } return VY.filter(BY)
    }
    var My = bY(41852);

    function ay(YY) {
      return YY > CQ.j
    }

    function Xy(YY) {
      const QY = YY / 2,
        bY = [];
      for (let lY = 0; lY < QY / 6; lY++)
        for (let YY = 0; YY < 12; YY++) {
          const HY = YY < 6 ? 0 : QY;
          bY.push(HY + 6 * lY + YY % 6)
        }
      return bY
    }

    function Ty(YY) {
      let {
        numSlots: QY,
        renderSlot: bY
      } = YY;
      const {
        t: lY
      } = (0, mY.B)(), vY = (0, HY.useRef)(null);
      var qY;
      return qY = vY, (0, HY.useLayoutEffect)((() => {
        var YY;
        const QY = null === (YY = qY.current) || void 0 === YY ? void 0 : YY.closest(".InvenBody");
        if (!QY) return;
        const bY = () => {
          QY.style.zoom = "";
          const YY = parseFloat(getComputedStyle(document.documentElement).fontSize),
            bY = window.innerWidth - 2 * YY,
            lY = QY.getBoundingClientRect().width;
          lY > bY && (QY.style.zoom = "" + bY / lY)
        };
        return bY(), window.addEventListener("resize", bY), () => {
          window.removeEventListener("resize", bY), QY.style.zoom = ""
        }
      }), [qY]), (0, pY.jsxs)("div", {
        ref: vY,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, pY.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: lY("doubleChest:title")
        }), (0, pY.jsx)("div", {
          className: "GridItemSlots",
          children: Xy(QY).map((YY => bY(YY)))
        })]
      })
    }

    function Ry(YY) {
      let {
        Cb: QY,
        initialPasskey: bY
      } = YY;
      const {
        t: lY
      } = (0, mY.B)(), [vY, qY] = (0, HY.useState)(bY), [BY, VY] = (0, HY.useState)(bY);
      (0, HY.useEffect)((() => {
        qY(bY), VY(bY)
      }), [...QY]);
      return (0, pY.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, pY.jsx)("div", {
          className: "SmallTextBold",
          children: lY("ironChest:currentPasskey", {
            currentPasskey: vY.join("")
          })
        }), (0, pY.jsx)(kV, {
          className: "IronChestPasskeyEditor",
          LV: BY,
          onPasskeyUpdated: VY,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            oY.gameBridge.send("changeIronChestPasskey", {
              pos: [...QY],
              LV: [...BY]
            }), qY([...BY])
          }
        })]
      })
    }

    function Sy(YY, QY) {
      return "Iron" === YY.type && YY.ironChest.ownerDbId === QY
    }

    function Jy(YY) {
      let {
        variation: QY,
        canCraft: bY,
        show: lY,
        creativeMounted: HY,
        specialItemRef: vY,
        draggedInfo: BY,
        getSetHovering: VY,
        getPointerDownForIdx: yY,
        getPointerUpForIdx: ZY,
        enchantingTablePosition: fY,
        enchantingTableBlockName: CY,
        selectedCraftable: oY,
        dispatchSelectedCraftable: FY,
        creativeScrollDiv: xY,
        creativeSearchVal: KY,
        setCreativeSearchVal: DY,
        creativeCategory: GY,
        setCreativeCategory: AY,
        onCraft: LY
      } = YY;
      const {
        userContext: PY
      } = (0, eY.c)(), {
        t: rY
      } = (0, mY.B)(), jY = (0, TY.h)("inventory", (YY => YY.chest)), cY = (0, TY.h)("inventory", (YY => YY.player.length)), hY = (0, TY.h)("inventory", (YY => YY.creative));
      if (0 === cY) return null;
      let wY, dY;
      const gY = YY => {
          const QY = cY + YY;
          return (0, pY.jsx)(bQ, {
            idx: QY,
            draggedInfo: BY,
            specialItemInfo: vY.current,
            setHovered: VY(QY),
            pointerDown: yY(QY),
            pointerUp: ZY(QY)
          }, QY)
        },
        zY = jY ? (0, My.c)(jY.type) : null;
      if (zY) wY = qY()("InvenLeftSideChestCustom", zY.className), dY = (0, pY.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: zY.render({
          Cb: jY.pos,
          renderSlot: gY
        })
      });
      else if (jY) {
        const YY = jY.pos,
          QY = "Iron" === jY.type || "Moonstone" === jY.type ? jY.type : "Standard";
        wY = `InvenLeftSideChest${QY}`;
        const bY = ay(jY.numSlots);
        dY = (0, pY.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [Sy(jY, PY.whamm) && (0, pY.jsx)(Ry, {
            Cb: YY,
            initialPasskey: jY.ironChest.LV
          }), bY && (0, pY.jsx)(Ty, {
            numSlots: jY.numSlots,
            renderSlot: gY
          }), !bY && (0, pY.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, pY.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: rY("Moonstone" === QY ? "item:moonstoneChest" : "Iron" === QY ? "item:ironChest" : "item:chest")
            }), (0, pY.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(jY.numSlots).fill(0).map(((YY, QY) => gY(QY)))
            })]
          })]
        })
      } else if (!hY || QY && bY)
        if (bY && "Enchanting Table" === QY) wY = `InvenLeftSide${(null!==CY&&void 0!==CY?CY:"").replace(/ /gi,"")}`, dY = (0, pY.jsx)(vy, {
          specialItemInfo: vY.current,
          setHovered: VY,
          pointerDown: yY(RY),
          pointerUp: ZY(RY),
          enchantingTablePosition: fY,
          enchantingTableBlockName: CY
        });
        else if (bY && "Salvaging Table" === QY) wY = "InvenLeftSideSalvagingTable", dY = (0, pY.jsx)(By, {
        specialItemInfo: vY.current,
        setSpecialItemInfo: YY => {
          vY.current = YY
        },
        setHovered: VY,
        pointerDown: yY(RY),
        pointerUp: ZY(RY)
      });
      else {
        if (!bY) return null;
        wY = `InvenLeftSide${(null!==QY&&void 0!==QY?QY:"HandCrafting").replace(/ /gi,"")}`, dY = (0, pY.jsx)(zy, {
          show: lY,
          onCraft: LY,
          craftingStation: QY,
          selectedCraftable: oY,
          dispatchSelectedCraftable: FY,
          setHovered: VY()
        })
      } else wY = "InvenLeftSideCreative", dY = HY ? (0, pY.jsx)(Iy, {
        creativeScrollDiv: xY,
        playerInvenNumSlots: cY,
        getSetHoveringForIdx: VY,
        getPointerDownForIdx: yY,
        getPointerUpForIdx: ZY,
        creativeSearchVal: KY,
        setCreativeSearchVal: DY,
        creativeCategory: GY,
        setCreativeCategory: AY,
        show: lY
      }) : null;
      const iY = !!jY || bY && !!QY;
      return (0, pY.jsx)(LH.c, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${wY}`,
        "data-pad-inventory-start": iY ? "" : void 0,
        children: dY
      })
    }
    var ky = bY(722),
      Yp = bY(23370),
      Qp = bY(23379),
      bp = bY(23384);
    const lp = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: bY(23387)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: Qp
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: bp
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: bY(23396)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: Yp
      }
    };

    function Hp(YY) {
      const {
        sprite: QY,
        image: bY
      } = lp[YY];
      return jV(QY, mV.h.ITEM, bY)
    }

    function vp(YY) {
      let {
        draggedInfo: QY,
        specialItemInfo: bY,
        craftFlyAnims: lY,
        getSetHovering: HY,
        getPointerDownForIdx: vY,
        getPointerUpForIdx: qY,
        variation: BY,
        canCraft: VY,
        isNewSlot: yY
      } = YY;
      const ZY = (0, TY.h)("inventory", (YY => YY.player.length));
      return 0 === ZY ? null : (0, pY.jsxs)(LH.c, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, pY.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(ky.b.length).fill(0).map(((YY, fY) => {
            const CY = ZY - ky.b.length + fY;
            return (0, pY.jsx)(bQ, {
              idx: CY,
              draggedInfo: QY,
              specialItemInfo: bY,
              craftFlyHoldbackInfo: yQ(lY, CY),
              setHovered: HY(CY),
              pointerDown: vY(CY),
              pointerUp: qY(CY),
              defaultIconB64: Hp(ky.b[fY]),
              variation: VY ? BY : void 0,
              showNewDot: yY(CY)
            }, CY)
          }))
        }), (0, pY.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(ZY - 10 - ky.b.length).fill(0).map(((YY, fY) => {
            const CY = ZY - ky.b.length - fY - 1;
            return (0, pY.jsx)(bQ, {
              idx: CY,
              draggedInfo: QY,
              specialItemInfo: bY,
              craftFlyHoldbackInfo: yQ(lY, CY),
              setHovered: HY(CY),
              pointerDown: vY(CY),
              pointerUp: qY(CY),
              variation: VY ? BY : void 0,
              showNewDot: yY(CY)
            }, CY)
          }))
        })]
      })
    }
    var qp = bY(3213),
      Bp = bY(3200),
      Vp = bY(5628);
    const yp = ["Unable to create vertex buffer"];
    let pp = {};
    (0, Bp.onGameReset)((() => {
      pp = {}
    }));
    var Zp = bY(41859);

    function fp(YY) {
      const {
        e: QY,
        idx: bY
      } = YY, lY = (0, SY.l)(YY.readInventory(), bY), HY = (0, SY.s)(QY); - 1 === bY ? function(YY, QY) {
        const {
          draggedInfoRef: bY,
          removeItem: lY,
          removeDraggedInfoRef: HY,
          close: vY
        } = YY;
        if (bY.current) {
          const YY = QY && bY.current.amount || 1;
          lY(bY.current.idx, YY, !0) && (bY.current.amount -= YY, bY.current.amount <= 0 && HY())
        } else QY && vY()
      }(YY, HY) : bY === RY ? function(YY, QY) {
        const {
          e: bY,
          draggedInfoRef: lY,
          specialItemRef: HY,
          moveAmtIntoSlot: vY,
          removeDraggedInfoRef: qY
        } = YY;
        if ((0, SY.D)(bY) && HY.current) HY.current = null;
        else if (lY.current && HY.current && (lY.current.idx === HY.current.idx || (0, Zp.e)(lY.current, HY.current)) && lY.current.amount > 0 && HY.current.amount > 0 && HY.current.amount < SV.f.maxItemStackSize)
          if (lY.current.idx === HY.current.idx) {
            if (QY) {
              const YY = Math.min(lY.current.amount, SV.f.maxItemStackSize - HY.current.amount);
              HY.current.amount += YY, lY.current.amount -= YY
            } else lY.current.amount--, HY.current.amount++;
            lY.current.amount <= 0 && qY()
          } else if (QY) {
          const YY = Math.min(lY.current.amount, SV.f.maxItemStackSize - HY.current.amount);
          vY(HY.current.idx, YY) && (HY.current.amount += YY)
        } else {
          vY(HY.current.idx, 1) && HY.current.amount++
        } else if (lY.current && !HY.current && !QY && lY.current.amount > 0) lY.current.amount--, HY.current = {
          idx: lY.current.idx,
          name: lY.current.name,
          attributes: lY.current.attributes,
          amount: 1
        }, lY.current.amount <= 0 && qY();
        else {
          const YY = lY.current;
          lY.current = HY.current, HY.current = YY
        }
      }(YY, HY) : (0, SY.D)(QY) ? function(YY, QY) {
        var bY, lY;
        const {
          idx: HY,
          draggedInfoRef: vY,
          specialItemRef: qY,
          canCraft: BY,
          variation: VY,
          swapSlots: yY,
          moveIntoSlots: pY
        } = YY;
        if (!QY) return;
        let ZY = QY.amount;
        HY === (null === (bY = vY.current) || void 0 === bY ? void 0 : bY.idx) && (ZY = vY.current.amount <= 0 ? 0 : QY.amount - vY.current.amount);
        HY === (null === (lY = qY.current) || void 0 === lY ? void 0 : lY.idx) && (ZY = qY.current.amount <= 0 ? 0 : QY.amount - qY.current.amount);
        if (0 === ZY) return;
        const fY = YY.readInventory(),
          CY = fY.player.length,
          oY = fY.chest,
          FY = CY - ky.b.length,
          xY = () => {
            if (!(0, JY.k)()) return void pY(10, FY, HY, ZY);
            const YY = YY => {
              const bY = (0, SY.l)(fY, YY);
              return bY ? {
                amount: bY.amount,
                stacksWithMoved: (0, Zp.e)(bY, QY)
              } : null
            };
            for (const QY of ((YY, QY, bY, lY, HY) => {
                const vY = [];
                let qY = lY;
                if (null !== lY) {
                  let BY = 0;
                  for (let lY = QY; lY < bY; lY++) {
                    const QY = YY(lY);
                    null !== QY && void 0 !== QY && QY.stacksWithMoved && null !== QY.amount && QY.amount > 0 && (BY += Math.max(0, HY - QY.amount))
                  }
                  const VY = Math.min(lY, BY);
                  if (VY > 0 && (vY.push({
                      start: QY,
                      end: bY,
                      amount: VY
                    }), qY = lY - VY), qY <= 0) return vY
                }
                for (let BY = bY - 1; BY >= QY; BY--)
                  if (null === YY(BY)) {
                    vY.push({
                      start: BY,
                      end: BY + 1,
                      amount: qY
                    });
                    break
                  } return vY
              })(YY, 10, FY, ZY, SV.f.maxItemStackSize)) pY(QY.start, QY.end, HY, QY.amount)
          };
        if (!BY || "Enchanting Table" !== VY && "Salvaging Table" !== VY) {
          const bY = (0, MY.Cb)(QY.name),
            lY = bY ? (0, MY.yb)(bY) : null;
          if (!ky.b.includes(bY) || HY !== lY && (0, SY.o)(fY, YY.itemInfo, lY, HY))
            if (oY)
              if (HY < CY) {
                var KY, eY;
                const [YY, QY] = null !== (KY = null === (eY = (0, My.c)(oY.type)) || void 0 === eY ? void 0 : eY.quickMoveRange) && void 0 !== KY ? KY : [0, oY.numSlots];
                pY(CY + YY, CY + QY, HY, ZY)
              } else pY(0, CY - ky.b.length, HY, ZY);
          else fY.creative ? HY < 10 ? xY() : HY < CY ? pY(0, 10, HY, ZY) : pY(0, CY - ky.b.length, HY, null !== QY.amount ? SV.f.maxItemStackSize : null) : HY < 10 ? xY() : pY(0, 10, HY, ZY);
          else HY < CY - ky.b.length || HY >= CY ? yY(lY, HY) : (pY(0, CY - ky.b.length, lY, ZY), sV.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else qY.current = {
          idx: HY,
          name: QY.name,
          attributes: QY.attributes,
          amount: null !== QY.amount ? ZY : 0
        }
      }(YY, lY) : YY.draggedInfoRef.current ? function(YY, QY, bY, lY) {
        const {
          draggedInfoRef: HY,
          specialItemRef: vY,
          moveAmtIntoSlot: qY,
          swapSlots: BY,
          removeItem: VY,
          removeDraggedInfoRef: yY
        } = YY, pY = YY.readInventory(), ZY = HY.current.idx;
        if (bY && (QY === ZY || (0, Zp.e)(HY.current, bY)) && HY.current.amount > 0 && (0, SY.e)(bY) > 0 && (bY.amount < SV.f.maxItemStackSize || QY === ZY)) lY ? bY.amount + HY.current.amount <= SV.f.maxItemStackSize || QY === ZY ? qY(QY, HY.current.amount) : qY(QY, SV.f.maxItemStackSize - bY.amount) : qY(QY, 1);
        else if (HY.current.amount > 0 && !bY) qY(QY, lY ? HY.current.amount : 1);
        else if (lY || bY || 0 === HY.current.amount)
          if (pY.creative && !pY.chest && QY >= pY.player.length) {
            const YY = 0 === HY.current.amount ? 1 : HY.current.amount;
            VY(HY.current.idx, YY, !1) && yY()
          } else {
            var fY;
            const bY = (null === (fY = vY.current) || void 0 === fY ? void 0 : fY.idx) === QY;
            if (BY(QY, HY.current.idx)) {
              const lY = YY.readInventory(),
                qY = (0, SY.l)(lY, ZY),
                BY = !lY.chest && lY.creative && HY.current.idx >= lY.player.length;
              if (qY && HY.current.idx !== QY && !BY) {
                let YY = (0, SY.e)(qY);
                bY && (YY -= vY.current.amount), HY.current = bY && 0 === YY ? null : {
                  idx: HY.current.idx,
                  name: qY.name,
                  attributes: qY.attributes,
                  amount: YY
                }
              } else yY()
            }
          }
        else qY(QY, 1)
      }(YY, bY, lY, HY) : function(YY, QY, bY, lY) {
        var HY;
        const {
          draggedInfoRef: vY,
          specialItemRef: qY
        } = YY;
        if (!bY) return;
        let BY = (0, SY.e)(bY);
        const VY = (null === (HY = qY.current) || void 0 === HY ? void 0 : HY.idx) === QY;
        VY && (BY -= qY.current.amount);
        lY || (BY = Math.ceil(BY / 2));
        vY.current = VY && 0 === BY ? null : {
          idx: QY,
          name: bY.name,
          attributes: bY.attributes,
          amount: BY
        }
      }(YY, bY, lY, HY)
    }

    function Cp(YY, QY, bY) {
      return Math.round((QY + YY) * bY) / bY - QY
    }
    const op = new WeakMap;

    function Fp(YY) {
      const QY = window.devicePixelRatio || 1,
        bY = op.get(YY);
      if (bY && bY.pixelRatio === QY && bY.width === window.innerWidth && bY.height === window.innerHeight) return bY;
      let lY = 0,
        HY = 0;
      const vY = YY.offsetParent;
      if (vY) {
        const YY = vY.getBoundingClientRect();
        lY = YY.left + vY.clientLeft, HY = YY.top + vY.clientTop
      }
      const qY = {
        left: lY,
        top: HY,
        pixelRatio: QY,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, eQ.X)(document)
      };
      return op.set(YY, qY), qY
    }

    function xp(YY, QY, bY) {
      const {
        left: lY,
        top: HY,
        pixelRatio: vY
      } = Fp(YY);
      return `translate(${Cp(QY,lY,vY)}px, ${Cp(bY,HY,vY)}px)`
    }

    function Kp(YY) {
      const {
        halfRem: QY
      } = Fp(YY);
      return xp(YY, QY, QY)
    }

    function ep(YY, QY) {
      return !!QY && QY.name === YY.name
    }

    function Dp(YY) {
      return (0, HY.useMemo)((() => {
        const QY = new Map;
        return function() {
          if (!(0, uQ.d)()) return YY(...arguments);
          let bY = QY.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === bY && (bY = YY(...arguments), QY.set(arguments.length <= 0 ? void 0 : arguments[0], bY)), bY
        }
      }), [YY])
    }

    function Gp() {
      return oY.gameBridge.latest("inventory")
    }

    function Ap(YY, QY, bY) {
      return oY.gameBridge.send("removeInventoryItem", {
        slot: YY,
        amount: QY,
        drop: bY
      })
    }

    function Lp(YY) {
      return (0, SY.h)(YY, oY.gameBridge.latest("itemInfo"), oY.gameBridge.latest("stationItems").enchantable)
    }

    function mp(YY) {
      let {
        show: QY,
        close: bY,
        canCraft: lY,
        variation: vY,
        inventoryItemsMoveable: qY,
        setCraftFlyAnims: BY
      } = YY;
      (0, TY.k)("itemInfo");
      const [VY, yY] = (0, HY.useState)(null), [pY, ZY] = (0, HY.useState)(null), [fY, CY] = (0, HY.useState)(!1), FY = (0, HY.useRef)(null), xY = (0, HY.useRef)(null), KY = (0, HY.useRef)(null), eY = (0, HY.useRef)(null), [DY, GY] = (0, HY.useReducer)((YY => YY + 1), 0), AY = (0, HY.useCallback)((() => {
        QY && GY()
      }), [QY, GY]), LY = (0, HY.useCallback)((() => {
        xY.current = null, iY.current = null, AY()
      }), [AY]), mY = (0, HY.useCallback)(((YY, QY) => {
        BY((bY => bY.map((bY => "ingredient" === bY.kind ? bY : bY.eq === YY ? {
          ...bY,
          eq: QY,
          to: (0, SY.f)(QY)
        } : bY.eq === QY ? {
          ...bY,
          eq: YY,
          to: (0, SY.f)(YY)
        } : bY))))
      }), [BY]), PY = (0, HY.useCallback)(((YY, QY) => {
        const bY = WY.current;
        if (bY.x = YY, bY.y = QY, FY.current) !tY.current.isTouch || tY.current.itemBeingDragged && !iY.current ? (FY.current.style.transform = xp(FY.current, bY.x, bY.y), CY(tY.current.isTouch && !iY.current)) : (FY.current.style.transform = Kp(FY.current), CY(!0));
        else if (eY.current) {
          const bY = eY.current;
          let lY = YY + 10,
            HY = QY + 10;
          const vY = bY.offsetWidth,
            qY = bY.offsetHeight;
          lY + vY > window.innerWidth && (lY = YY - vY - 10), HY + qY > window.innerHeight && (HY = QY - qY - 10), lY < 0 && (lY = 0), HY < 0 && (HY = 0), eY.current.style.transform = `translate(${lY}px, ${HY}px)`
        }
      }), []), rY = (0, HY.useCallback)((YY => (QY, bY, lY) => {
        if (yY(QY && void 0 !== YY ? YY : null), QY) {
          if (void 0 === YY && !bY) return void
          function(YY, QY) {
            const bY = new Date;
            console.error(`${bY.getUTCHours()}:${bY.getUTCMinutes()}:${bY.getUTCSeconds()}`, YY, QY, null === QY || void 0 === QY ? void 0 : QY.stack), yp.includes(null === QY || void 0 === QY ? void 0 : QY.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, qp.c)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${QY.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, Vp.logError)("warning", `${YY}\n ${QY} "\n" ${null===QY||void 0===QY?void 0:QY.stack}`);
            const lY = YY + QY + (null === QY || void 0 === QY ? void 0 : QY.stack);
            lY in pp || ((0, Vp.logError)("error", `${YY}\n ${QY} "\n" ${null===QY||void 0===QY?void 0:QY.stack}`), pp[lY] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== YY) {
            var HY;
            const QY = Gp();
            let bY;
            if (bY = YY === RY ? KY.current ? (0, SY.l)(QY, KY.current.idx) : null : (0, SY.l)(QY, YY), !bY) return void ZY(null);
            if ((null === (HY = KY.current) || void 0 === HY ? void 0 : HY.idx) === YY) {
              if (0 === (0, SY.e)(bY) - KY.current.amount) return void ZY(null)
            }
            ZY(Lp(bY))
          } else ZY({
            name: bY.name,
            desc: bY.desc,
            fontStyle: "normal"
          })
        } else ZY(null);
        lY && setTimeout((() => {
          PY(lY.pageX, lY.pageY)
        }), 0)
      }), [PY]), jY = Dp(rY), cY = (0, HY.useCallback)(((YY, QY) => {
        const bY = oY.gameBridge.send("moveInventoryItem", {
          from: xY.current.idx,
          to: YY,
          amount: QY
        });
        return bY ? (xY.current.amount -= QY, xY.current.amount <= 0 && LY()) : console.error("moveInventoryItem failed"), bY
      }), [LY]), hY = (0, HY.useCallback)(((YY, QY) => {
        const bY = KY.current,
          lY = null === bY || void 0 === bY ? void 0 : bY.idx;
        bY && (bY.idx = function(YY, QY, bY) {
          return YY === QY ? bY : YY === bY ? QY : YY
        }(lY, YY, QY));
        const HY = oY.gameBridge.send("swapInventorySlots", {
          a: YY,
          b: QY
        });
        return HY ? mY(YY, QY) : bY && (bY.idx = lY), HY
      }), [mY]), wY = (0, HY.useCallback)(((YY, QY, bY, lY) => {
        const HY = oY.gameBridge.send("quickMoveInventoryItem", {
          slot: bY,
          start: YY,
          end: QY,
          amount: lY
        });
        null !== HY && mY(bY, HY)
      }), [mY]), dY = (0, HY.useCallback)(((YY, QY) => {
        var HY;
        ((YY, QY, bY) => {
          const lY = YY - (bY - ky.b.length);
          return !(!QY || lY < 0 || lY >= ky.b.length) && (0, MY.Cb)(QY) !== ky.b[lY]
        })(QY, null === (HY = xY.current) || void 0 === HY ? void 0 : HY.name, Gp().player.length) || (fp({
          e: YY,
          idx: QY,
          readInventory: Gp,
          itemInfo: oY.gameBridge.latest("itemInfo"),
          draggedInfoRef: xY,
          specialItemRef: KY,
          moveAmtIntoSlot: cY,
          swapSlots: hY,
          moveIntoSlots: wY,
          removeItem: Ap,
          removeDraggedInfoRef: LY,
          close: bY,
          canCraft: lY,
          variation: vY
        }), AY())
      }), [lY, bY, cY, wY, LY, hY, vY, AY]), gY = (0, HY.useRef)(0), zY = (0, HY.useRef)(null), iY = (0, HY.useRef)(null), uY = (0, HY.useRef)(null), OY = (0, HY.useRef)(new Set), WY = (0, HY.useRef)({
        x: 0,
        y: 0
      }), tY = (0, HY.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), EY = (0, HY.useCallback)((() => (uY.current = null, tY.current.itemBeingDragged = !1, clearTimeout(zY.current), !!iY.current && (iY.current = null, AY(), !0))), [AY]);
      (0, HY.useEffect)((() => {
        EY(), OY.current.clear()
      }), [QY]);
      const UY = YY => void 0 !== YY && (OY.current.has(YY) || null !== uY.current && YY !== uY.current),
        NY = YY => {
          tY.current.isTouch = (0, SY.v)(YY)
        },
        IY = Dp((0, HY.useCallback)((YY => QY => {
          const lY = (0, SY.v)(QY);
          if (lY || PY(QY.pageX, QY.pageY), qY)
            if (UY(QY.pointerId)) void 0 !== QY.pointerId && OY.current.add(QY.pointerId);
            else {
              if (NY(QY), lY) {
                gY.current = QY.timeStamp, tY.current.itemBeingDragged = !0, uY.current = QY.pointerId;
                const bY = (0, SY.l)(Gp(), YY);
                if (bY && bY.amount && bY.amount > 0) {
                  const bY = QY.pageX,
                    lY = QY.pageY,
                    HY = WY.current.x,
                    vY = WY.current.y;
                  clearTimeout(zY.current), zY.current = setTimeout((() => {
                    if (xY.current && xY.current.idx === YY && (Math.abs(bY - WY.current.x) < 20 && Math.abs(lY - WY.current.y) < 20 || HY === WY.current.x && vY === WY.current.y) && tY.current.itemBeingDragged) {
                      const YY = Gp(),
                        bY = YY.creative && !YY.chest && xY.current.idx >= SV.f.numInvenSlots && null !== (0, SY.l)(YY, xY.current.idx).amount ? SV.f.maxItemStackSize : xY.current.amount;
                      iY.current = {
                        initTouchX: QY.pageX,
                        initTouchY: QY.pageY,
                        maxAmount: bY
                      }, xY.current.amount = Math.ceil(xY.current.amount / 2), FY.current.style.transform = Kp(FY.current), CY(!0), AY()
                    }
                  }), 500)
                }
              }
              dY(QY, YY)
            }
          else - 1 === YY && (0, SY.s)(QY) && bY()
        }), [PY, dY, qY, bY, AY])),
        sY = Dp((0, HY.useCallback)((YY => YY => {
          if (UY(YY.pointerId)) return;
          const QY = (0, SY.v)(YY);
          if (NY(YY), !EY()) {
            if (QY && qY && xY.current && YY.timeStamp - gY.current > 150) {
              const QY = document.elementFromPoint(YY.clientX, YY.clientY);
              if (null !== QY) {
                const bY = QY.getAttribute("data-inven-idx");
                null !== bY ? dY(YY, parseInt(bY)) : QY.classList.contains("InventoryBackgroundScreen") && dY(YY, -1)
              }
            }
            PY(YY.pageX, YY.pageY)
          }
        }), [PY, dY, EY, qY]));
      (0, HY.useEffect)((() => {
        let YY;
        const bY = ["pointerup", "pointercancel"],
          lY = YY => {
            OY.current.has(YY.pointerId) ? setTimeout((() => {
              OY.current.delete(YY.pointerId)
            }), 0) : YY.pointerId === uY.current && setTimeout((() => {
              uY.current === YY.pointerId && EY()
            }), 0)
          };
        if (QY) {
          for (const YY of bY) document.addEventListener(YY, lY, !0);
          if (!tY.current.isTouch) {
            const YY = WY.current;
            PY(YY.x, YY.y)
          }
          YY = YY => {
            YY.preventDefault(), UY(YY.pointerId) || ((0, IQ.f)(YY.pointerType), NY(YY), PY(YY.pageX, YY.pageY), iY.current && YY.pointerId === uY.current && (YY => {
              if (!xY.current) return iY.current = null, void AY();
              const {
                initTouchX: QY,
                maxAmount: bY
              } = iY.current, lY = (YY.pageX - QY) * iY.current.maxAmount / 160, HY = Math.ceil(bY / 2) + Math.ceil(lY);
              xY.current.amount = Math.min(bY, Math.max(1, HY)), AY()
            })(YY))
          }, document.addEventListener("pointermove", YY, !0)
        }
        return () => {
          document.removeEventListener("pointermove", YY, !0);
          for (const YY of bY) document.removeEventListener(YY, lY, !0)
        }
      }));
      const nY = (0, HY.useCallback)((() => {
          if (xY.current) {
            const YY = (0, SY.l)(Gp(), xY.current.idx);
            (!ep(xY.current, YY) || YY.amount < xY.current.amount) && LY()
          }
        }), [LY]),
        aY = (0, HY.useCallback)((() => {
          const YY = xY.current;
          if (YY) {
            const QY = (0, SY.l)(Gp(), YY.idx);
            ep(YY, QY) && (YY.attributes = QY.attributes)
          }
        }), []);
      return {
        draggedDomRef: FY,
        draggedInfoRef: xY,
        specialItemRef: KY,
        hoverInfoDomRef: eY,
        longHoldSplitInfoRef: iY,
        currHoveredIdx: VY,
        currHoveredDisplayInfo: pY,
        displayDraggedItemName: fY,
        forceRerenderIfVisible: AY,
        removeDraggedInfoRef: LY,
        checkDraggedItemConsistencyWithInven: nY,
        refreshDraggedAttributes: aY,
        swapSlots: hY,
        getPointerDownForIdx: IY,
        getPointerUpForIdx: sY,
        getSetHovering: jY,
        setCurrHoveredDisplayInfo: ZY,
        moveFollowerTo: PY
      }
    }
    class Pp {
      constructor(YY) {
        this.snapshot = [], this.newSlots = new Set, this.update(YY, !1)
      }
      update(YY, QY) {
        const bY = YY.map((YY => {
          var QY;
          return YY ? {
            name: YY.name,
            amount: null !== (QY = YY.amount) && void 0 !== QY ? QY : 1
          } : null
        }));
        bY.forEach(((YY, bY) => {
          const lY = this.snapshot[bY],
            HY = (null === YY || void 0 === YY ? void 0 : YY.name) !== (null === lY || void 0 === lY ? void 0 : lY.name);
          (!YY || HY || YY.amount < lY.amount) && this.newSlots.delete(bY), QY && YY && (HY || YY.amount > lY.amount) && this.newSlots.add(bY)
        })), this.snapshot = bY
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(YY) {
        return this.newSlots.has(YY)
      }
    }
    const rp = (YY, QY, bY) => ({
        button: QY,
        shiftKey: bY,
        pageX: YY.clientX,
        pageY: YY.clientY,
        clientX: YY.clientX,
        clientY: YY.clientY,
        pointerType: "mouse"
      }),
      jp = YY => {
        const QY = (0, HY.useRef)(YY);
        QY.current = YY, (0, HY.useEffect)((() => {
          if (!YY.show) return;
          const bY = (YY, bY, lY, HY) => {
              const {
                getPointerDownForIdx: vY,
                getPointerUpForIdx: qY
              } = QY.current;
              vY(YY)(rp(bY, lY, HY)), qY(YY)(rp(bY, lY, HY))
            },
            lY = {
              primary: (YY, QY) => {
                bY(YY, QY, 0, !1)
              },
              secondary: (YY, QY) => {
                bY(YY, QY, 2, !1)
              },
              quickMove: (YY, QY) => {
                bY(YY, QY, 0, !0)
              },
              dropHeld: (YY, bY) => {
                QY.current.getPointerDownForIdx(-1)(rp(bY, YY ? 0 : 2, !1))
              },
              dropSlot: (YY, bY) => {
                QY.current.dropFromIdx(YY, bY)
              },
              swapWithHotbar: (YY, bY) => {
                QY.current.swapWithHotbar(YY, bY)
              },
              cancel: () => {
                QY.current.removeDraggedInfoRef()
              },
              isHolding: () => !!QY.current.draggedInfoRef.current,
              hasItemAt: YY => {
                const {
                  draggedInfoRef: bY,
                  specialItemRef: lY
                } = QY.current;
                if (YY === RY) return !!lY.current;
                const HY = (0, SY.l)(oY.gameBridge.latest("inventory"), YY);
                return !!HY && ((YY, QY, bY) => YQ(QY, bY.map((QY => kY(QY, YY)))))(YY, (0, SY.e)(HY), [bY.current, lY.current]).shown
              },
              hover: (YY, bY) => {
                const {
                  moveFollowerTo: lY,
                  getSetHovering: HY
                } = QY.current;
                lY(bY.clientX, bY.clientY), HY(null !== YY && void 0 !== YY ? YY : void 0)(null !== YY, void 0, {
                  pageX: bY.clientX,
                  pageY: bY.clientY
                })
              },
              moveTo: YY => {
                QY.current.moveFollowerTo(YY.clientX, YY.clientY)
              },
              close: () => {
                QY.current.close()
              }
            };
          return (0, UV.l)(lY)
        }), [YY.show])
      };

    function cp(YY) {
      const [QY, bY] = (0, HY.useState)(YY);
      return YY && !QY && bY(!0), (0, HY.useEffect)((() => {
        if (QY) return;
        let YY = !0;
        const lY = () => {
            YY && (YY = !1, bY(!0))
          },
          HY = "function" === typeof window.requestIdleCallback,
          vY = HY ? window.requestIdleCallback(lY, {
            timeout: 2e3
          }) : void 0,
          qY = setTimeout(lY, HY ? 2e3 : 1e3);
        return () => {
          YY = !1, clearTimeout(qY), void 0 !== vY && window.cancelIdleCallback(vY)
        }
      }), [QY]), QY
    }
    var hp = bY(4447),
      wp = bY(38514),
      dp = bY(40842),
      gp = bY(6121),
      zp = bY(38457);
    new URLSearchParams(window.location.search);
    const ip = {
      wear: {},
      armour: null,
      fps: null
    };
    const Op = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${eQ.b}`,
      Wp = ".EffectInfosWrapper, .ChatIcons",
      tp = {
        height: 0,
        top: 0
      };

    function Ep(YY) {
      let {
        show: QY
      } = YY;
      const bY = (0, HY.useRef)(null),
        {
          isTouchScreen: lY
        } = (0, GY.o)(["isTouchScreen"]),
        {
          height: vY,
          top: BY
        } = function(YY, QY, bY) {
          const [lY, vY] = (0, HY.useState)(tp), qY = (0, HY.useCallback)((YY => {
            (0, Rq.flushSync)((() => {
              vY((QY => QY.height === YY.height && QY.top === YY.top ? QY : YY))
            }))
          }), []);
          return (0, HY.useLayoutEffect)((() => {
            var lY;
            const HY = null === (lY = YY.current) || void 0 === lY ? void 0 : lY.parentElement,
              vY = null === HY || void 0 === HY ? void 0 : HY.querySelector(".InvenBody"),
              BY = null === HY || void 0 === HY ? void 0 : HY.closest(".EntireInventoryWrapper");
            if (!HY || !(vY instanceof HTMLElement) || !(BY instanceof HTMLElement)) return;
            const VY = matchMedia(PQ.c),
              yY = () => {
                if (VY.matches) return void qY(tp);
                const YY = HY.getBoundingClientRect().left,
                  QY = vY.getBoundingClientRect(),
                  lY = BY.getBoundingClientRect().left + (parseFloat(getComputedStyle(BY).paddingLeft) || 0),
                  yY = bY ? function() {
                    const YY = document.querySelector(".InGameHeaderAndChat");
                    if (!(YY instanceof HTMLElement) || null === YY.querySelector(".Chat")) return null;
                    const QY = YY.getBoundingClientRect();
                    if (0 === QY.width) return null;
                    const bY = parseFloat(getComputedStyle(YY).maxHeight),
                      lY = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      HY = Number.isFinite(bY) ? bY : Math.min(22 * lY, .4 * window.innerHeight);
                    return {
                      floor: QY.top + HY,
                      right: QY.right
                    }
                  }() : null,
                  pY = HY.getBoundingClientRect().top,
                  ZY = bY => {
                    const lY = YY - zp.i - bY * gp.b,
                      HY = null !== yY && yY.right > lY ? yY.floor : -1 / 0,
                      vY = Math.ceil(Math.max(QY.top + (QY.height - bY * (1 - zp.h)) / 2, HY) - pY);
                    return {
                      top: vY,
                      height: Math.min(bY, Math.floor((QY.bottom - pY - vY) / (1 - zp.h)))
                    }
                  },
                  fY = (0, zp.u)(YY - lY, QY.height);
                if (0 === fY) return void qY(tp);
                const CY = QY.top + (QY.height - fY * (1 - zp.h)) / 2,
                  oY = null !== yY && yY.floor > CY ? QY.bottom : CY + fY * (1 - zp.h);
                let FY = lY;
                for (const bY of document.querySelectorAll(Op)) {
                  const QY = bY.getBoundingClientRect();
                  QY.width > 0 && QY.height > 0 && QY.left < YY && QY.top < oY && QY.bottom > CY && "visible" === getComputedStyle(bY).visibility && (FY = Math.max(FY, QY.right))
                }
                const xY = (0, zp.u)(YY - FY, QY.height);
                let KY = ZY(xY);
                if (null !== yY) {
                  const QY = ZY(Math.min(xY, Math.floor((YY - zp.i - yY.right) / gp.b)));
                  KY = QY.height >= KY.height ? QY : KY
                }
                qY(KY.height < zp.j ? tp : KY)
              },
              pY = new ResizeObserver(yY);
            pY.observe(HY), pY.observe(vY), pY.observe(BY);
            for (const YY of document.querySelectorAll(Wp)) pY.observe(YY);
            const ZY = document.querySelector(".TopLeftElements");
            QY && bY && null !== ZY && pY.observe(ZY);
            const fY = new MutationObserver(yY),
              CY = document.querySelector(".InGameUi");
            return null !== CY && fY.observe(CY, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              pY.disconnect(), fY.disconnect()
            }
          }), [YY, QY, bY, qY]), lY
        }(bY, QY, !lY),
        VY = vY > 0,
        yY = QY && VY,
        [ZY, fY] = (0, HY.useState)((() => (0, zp.n)(Up(oY.gameBridge.latest("inventory").player)))),
        CY = function(YY, QY, bY, lY) {
          var vY;
          const qY = (0, HY.useRef)(null),
            [BY, VY] = (0, HY.useState)(!1),
            [yY, pY] = (0, HY.useState)(!1),
            ZY = (0, xY.h)(),
            {
              userContext: fY
            } = (0, eY.c)(),
            CY = (0, TY.h)("players", (YY => {
              var QY, bY;
              const lY = null === YY.localId ? null : null !== (QY = null === (bY = YY.byId[YY.localId]) || void 0 === bY ? void 0 : bY.cosmetics) && void 0 !== QY ? QY : null;
              return null === lY ? null : JSON.stringify(lY)
            })),
            FY = (0, HY.useMemo)((() => ({
              ...null === CY ? fY.getPlayerCosmetics() : JSON.parse(CY),
              ...ip.wear
            })), [CY, fY]),
            KY = (0, HY.useRef)(FY),
            DY = (0, HY.useRef)(new Map),
            GY = (0, HY.useCallback)((() => {
              const YY = qY.current;
              if (null !== YY)
                for (const bY of iV.q) {
                  var QY;
                  const lY = null !== (QY = KY.current[bY]) && void 0 !== QY ? QY : (0, hp.e)(bY);
                  DY.current.get(bY) !== lY && (DY.current.set(bY, lY), YY.setCosmetic(bY, lY))
                }
            }), []);
          (0, HY.useEffect)((() => {
            if (!yY && bY) {
              if (!QY) return ZY.whenShown((() => {
                const YY = setTimeout((() => {
                  pY(!0)
                }), 6e3);
                return () => {
                  clearTimeout(YY)
                }
              }));
              pY(!0)
            }
          }), [yY, bY, QY, ZY]), (0, HY.useEffect)((() => {
            const QY = YY.current;
            if (!yY || null === QY) return;
            const bY = wp.f.openCharacter(QY, "player");
            qY.current = bY, bY.setStill(!0), DY.current.clear(), GY(), bY.setArmour(Up(oY.gameBridge.latest("inventory").player));
            const lY = (0, dp.l)();
            let HY = !1;
            const vY = bY.ready.then((() => {
              if (!HY) return Promise.all(iV.q.map((YY => bY.untilDrawn(YY))))
            }));
            let BY;
            const pY = new Promise((YY => {
              BY = setTimeout(YY, 1e4)
            }));
            return Promise.race([vY, pY]).catch((YY => {
              console.warn("[inventory-character] the character couldn't draw", YY)
            })).finally((() => {
              lY(), HY || VY(!0)
            })), () => {
              HY = !0, clearTimeout(BY), lY(), qY.current = null, bY.close()
            }
          }), [yY, YY, GY]), (0, HY.useEffect)((() => {
            KY.current = FY;
            const YY = qY.current;
            if (null === YY) return;
            if (GY(), !QY) return void YY.setParked(BY);
            let bY = requestAnimationFrame((() => {
              bY = requestAnimationFrame((() => {
                YY.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(bY)
            }
          }), [QY, BY, FY, GY]);
          const AY = null !== (vY = ip.fps) && void 0 !== vY ? vY : zp.d,
            LY = "still" === AY ? null : AY,
            mY = null !== LY && (lY || (0, zp.x)(FY));
          return (0, HY.useEffect)((() => {
            const YY = qY.current;
            if (!yY || null === YY || !mY || null === LY) return;
            YY.setStill(!1);
            const bY = QY && LY > 0 ? (0, dp.l)(LY) : void 0;
            return () => {
              null === bY || void 0 === bY || bY(), YY.setStill(!0)
            }
          }), [yY, QY, mY, LY]), (0, HY.useEffect)((() => {
            const QY = YY.current;
            if (!yY || null === QY) return;
            const bY = new ResizeObserver((YY => {
              let [QY] = YY;
              const {
                width: bY,
                height: lY
              } = QY.contentRect;
              var HY;
              bY > 0 && lY > 0 && (null === (HY = qY.current) || void 0 === HY || HY.resize(bY, lY))
            }));
            return bY.observe(QY), () => {
              bY.disconnect()
            }
          }), [yY, YY]), qY
        }(bY, yY, VY, ZY);
      (0, TY.c)("inventory", (YY => {
        var QY;
        let {
          player: bY
        } = YY;
        const lY = Up(bY);
        null === (QY = CY.current) || void 0 === QY || QY.setArmour(lY), fY((0, zp.n)(lY))
      }));
      const FY = Math.round(vY * gp.b);
      return (0, pY.jsx)("div", {
        ref: bY,
        className: qY()("InventoryCharacter", {
          InventoryCharacterHidden: !yY
        }),
        style: {
          height: vY,
          width: FY,
          right: `calc(100% + ${zp.i}px)`,
          top: BY
        },
        "aria-hidden": !0
      })
    }

    function Up(YY) {
      var QY;
      return null !== (QY = function(YY) {
        const QY = ip.armour;
        return null === QY ? null : Uint32Array.from(ky.b, (bY => {
          const lY = YY(`${QY.material} ${bY}`);
          return void 0 === lY ? 0 : lY | QY.tier << 16
        }))
      }(iv.c)) && void 0 !== QY ? QY : (0, zp.q)(YY, iv.c)
    }
    const Np = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      Ip = Np || "beside" === Sq.b.inventory_character_v1;
    const sp = (0, HY.memo)((function(YY) {
      var QY;
      let {
        show: bY,
        onOpen: lY,
        onClose: vY,
        variation: BY
      } = YY;
      (0, IQ.m)(), (0, IQ.l)(bY);
      const yY = (0, HY.useRef)(null),
        ZY = (0, HY.useRef)(null),
        fY = function(YY) {
          const [QY, bY] = (0, HY.useState)(!0), [lY, vY] = (0, HY.useState)(!1), qY = (0, HY.useRef)(null), BY = (0, HY.useRef)(null), VY = (0, AY.k)("_shield"), yY = (0, HY.useRef)(null), pY = (0, AY.k)("_health"), ZY = (0, HY.useRef)(null);

          function fY(YY) {
            const QY = Date.now() + YY;
            QY < BY.current || (bY(!1), clearTimeout(qY.current), BY.current = QY, qY.current = setTimeout((() => {
              bY(!0)
            }), YY))
          }
          return (0, HY.useEffect)((() => {
            fY(aV);
            const YY = nV.b.subscribe("requestingPlayVideoAd", (() => {
              fY(aV)
            }));
            return () => {
              clearTimeout(qY.current), nV.b.unsubscribe(YY)
            }
          }), []), (0, HY.useEffect)((() => {
            (yY.current > VY || ZY.current > pY) && fY(6e4), yY.current = VY, ZY.current = pY
          }), [VY, pY]), (0, HY.useEffect)((() => {
            let QY = null;
            return YY ? QY = setTimeout((() => {
              vY(!0)
            }), 250) : vY(!1), () => {
              clearTimeout(QY)
            }
          }), [YY]), QY && lY
        }(bY);
      (0, VY.f)(EV.b, null);
      const CY = (0, EV.i)(),
        FY = CY.some((YY => YY.panel)),
        {
          userContext: KY
        } = (0, eY.c)(),
        DY = (0, TY.h)("inventory", (YY => {
          const QY = YY.chest;
          return null !== QY && (ay(QY.numSlots) || Sy(QY, KY.whamm))
        })),
        LY = cp(bY),
        mY = (0, IV.d)(bY && LY),
        PY = cp(bY);
      (0, HY.useEffect)((() => {
        bY && (Np || (0, Sq.r)("inventory_character_v1"), (0, uQ.h)())
      }), [bY]);
      const [rY, jY] = (0, HY.useState)([]), cY = (0, HY.useCallback)((YY => {
        jY((QY => QY.filter((QY => QY.id !== YY))))
      }), []), hY = (0, HY.useRef)(null), wY = (0, HY.useRef)(0), dY = (0, HY.useCallback)((() => {
        hY.current && (wY.current = hY.current.scrollTop), vY()
      }), [vY]), gY = (0, nY.q)(), zY = (0, AY.k)("inventoryItemsMoveable") && !gY, iY = (0, AY.k)("canCraft"), {
        clientEscMenuOptions: uY
      } = (0, GY.o)(["clientEscMenuOptions"]), OY = (0, HY.useRef)(null);
      OY.current || (OY.current = new Pp(oY.gameBridge.latest("inventory").player));
      const WY = OY.current,
        {
          draggedDomRef: tY,
          draggedInfoRef: EY,
          specialItemRef: UY,
          hoverInfoDomRef: NY,
          longHoldSplitInfoRef: IY,
          currHoveredIdx: sY,
          currHoveredDisplayInfo: aY,
          displayDraggedItemName: XY,
          forceRerenderIfVisible: JY,
          removeDraggedInfoRef: kY,
          checkDraggedItemConsistencyWithInven: YQ,
          refreshDraggedAttributes: QQ,
          swapSlots: bQ,
          getPointerDownForIdx: lQ,
          getPointerUpForIdx: HQ,
          getSetHovering: vQ,
          setCurrHoveredDisplayInfo: qQ,
          moveFollowerTo: BQ
        } = mp({
          show: bY,
          close: dY,
          canCraft: iY,
          variation: BY,
          inventoryItemsMoveable: zY,
          setCraftFlyAnims: jY
        });
      (0, HY.useEffect)((() => {
        const YY = !bY && null !== oY.gameBridge.latest("inventory").chest;
        if (YY && oY.gameBridge.send("closeChest", null), bY || (WY.clearMarks(), vQ(null)(!1)), YY) {
          sV.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [bY]), (0, TY.c)("chestToggled", (YY => {
        if (YY ? lY() : bY && dY(), YY) {
          sV.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const yQ = (0, xY.h)(),
        ZQ = (0, HY.useRef)(!1);
      (0, TY.c)("inventory", (YY => {
        let {
          player: QY
        } = YY;
        const lY = (0, nY.e)();
        var HY, vY, qY;
        (lY && !ZQ.current && WY.clearMarks(), WY.update(QY, !bY && yQ.shown && !lY && !ZQ.current), ZQ.current = lY, UY.current) && (UY.current = (vY = UY.current, qY = null !== (HY = QY[UY.current.idx]) && void 0 !== HY ? HY : null, ep(vY, qY) ? (vY.attributes = qY.attributes, null !== qY.amount && vY.amount > qY.amount && (vY.amount = qY.amount), vY) : null));
        QQ(), null !== sY && vQ(sY)(!0), JY()
      })), (0, HY.useEffect)((() => (oY.gameBridge.send("setInventoryOpen", bY), () => {
        oY.gameBridge.send("setInventoryOpen", !1)
      })), [bY]);
      const fQ = (YY, QY) => {
        if (gY) return;
        if (YY === RY) return void(YY => {
          const QY = UY.current;
          if (!QY || null === (0, SY.l)(oY.gameBridge.latest("inventory"), QY.idx)) return;
          const bY = YY ? Math.max(QY.amount, 1) : 1,
            lY = QY.amount - bY;
          if (!oY.gameBridge.send("removeInventoryItem", {
              slot: QY.idx,
              amount: bY,
              drop: !0
            })) return;
          const HY = UY.current;
          HY && (HY.amount = Math.min(HY.amount, lY), HY.amount <= 0 && (UY.current = null)), JY()
        })(QY);
        const bY = null === YY ? null : (0, SY.l)(oY.gameBridge.latest("inventory"), YY);
        if (null !== bY) {
          var lY, HY, vY;
          const qY = QY && null !== (lY = bY.amount) && void 0 !== lY ? lY : 1;
          oY.gameBridge.send("removeInventoryItem", {
            slot: YY,
            amount: qY,
            drop: !0
          }), YY === (null === (HY = EY.current) || void 0 === HY ? void 0 : HY.idx) && (EY.current.amount -= qY, EY.current.amount <= 0 && kY(), JY()), YY === (null === (vY = UY.current) || void 0 === vY ? void 0 : vY.idx) && (UY.current = null, JY())
        }
      };
      (0, TY.c)("inventoryDropRequested", (YY => {
        bY && sY !== RY && fQ(sY, YY)
      }));
      const CQ = (YY, QY) => {
        if (!zY) return;
        let bY = QY;
        if (QY === RY) {
          if (!UY.current) return;
          bY = UY.current.idx
        }
        const lY = bQ(YY, bY);
        if (lY && EY.current && (EY.current.idx === bY ? EY.current.idx = YY : EY.current.idx === YY && (EY.current.idx = bY)), lY && QY === RY) {
          const YY = (0, SY.l)(oY.gameBridge.latest("inventory"), bY);
          UY.current = YY ? {
            idx: bY,
            name: YY.name,
            attributes: YY.attributes,
            amount: (0, SY.e)(YY)
          } : null
        }
        JY()
      };
      (0, TY.c)("numberKeyPressed", (YY => {
        null !== sY && bY && CQ(YY - 1, sY)
      })), (0, HY.useEffect)((() => {
        bY || (UY.current = null, kY(), qQ(null))
      }), [bY, kY, qQ, UY]), (0, HY.useEffect)((() => {
        gY && (UY.current = null, kY())
      }), [gY, kY, UY]);
      const oQ = UY.current;
      (0, HY.useEffect)((() => {
        sY === RY && vQ(RY)(!0)
      }), [oQ, sY, vQ]);
      const FQ = () => {
        YQ(), QQ(), JY()
      };
      (0, TY.c)("chestRefreshed", FQ), (0, TY.c)("inventorySynced", FQ);
      const [xQ, KQ] = (0, HY.useState)(new Map), eQ = null !== (QY = xQ.get(BY)) && void 0 !== QY ? QY : null, DQ = (YY, QY) => {
        KQ((bY => {
          const lY = bY.get(YY);
          return lY && lY.name === QY.name && lY.cB === QY.cB ? bY : new Map(bY).set(YY, QY)
        }))
      };
      (0, VY.e)("craftingRecipesEdited", (() => {
        JY()
      })), (0, VY.e)(ey.b, (YY => {
        let {
          variation: QY,
          itemName: bY
        } = YY;
        DQ(QY, {
          name: bY,
          cB: 0
        })
      }));
      const [GQ, AQ] = (0, HY.useState)(null), [LQ, mQ] = (0, HY.useState)(null);
      (0, TY.c)("enchantingTableOpened", (YY => {
        let {
          position: QY,
          blockName: bY
        } = YY;
        AQ(QY), mQ(bY)
      }));
      const [PQ, rQ] = (0, HY.useState)(""), [jQ, cQ] = (0, HY.useState)(null);
      (0, HY.useEffect)((() => {
        bY && hY.current && (hY.current.scrollTop = wY.current)
      }), [bY]);
      return jp({
        show: bY,
        close: dY,
        draggedInfoRef: EY,
        specialItemRef: UY,
        getPointerDownForIdx: lQ,
        getPointerUpForIdx: HQ,
        getSetHovering: vQ,
        moveFollowerTo: BQ,
        removeDraggedInfoRef: kY,
        dropFromIdx: fQ,
        swapWithHotbar: CQ
      }), (0, HY.useEffect)((() => {
        UQ({
          draggedInfo: EY.current,
          specialItemInfo: UY.current,
          setHovered: vQ,
          pointerDown: lQ,
          pointerUp: HQ,
          variation: iY ? BY : void 0,
          craftFlyAnims: rY
        })
      })), (0, HY.useEffect)((() => NQ), []), (0, pY.jsxs)(jH.e, {
        show: bY,
        style: {
          touchAction: bY ? "none" : void 0
        },
        children: [EY.current && (0, pY.jsx)(XV, {
          draggedInfo: EY.current,
          toAddRef: tY
        }), EY.current && XY && (0, pY.jsx)(TV, {
          className: "DraggedInvenItemName",
          displayInfo: Lp(EY.current),
          domRef: null
        }), !EY.current && aY && (0, pY.jsx)(TV, {
          displayInfo: aY,
          domRef: NY
        }), IY.current && EY.current && (0, pY.jsx)(RV, {
          info: IY.current,
          draggedInfo: EY.current
        }), rY.map((YY => (0, pY.jsx)(pQ, {
          anim: YY,
          onComplete: cY
        }, YY.id))), (0, pY.jsx)(GH.c, {
          show: bY,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: dY,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: lQ(-1),
          pointerUp: HQ(-1),
          doGameplayStartStopOnShow: !0
        }), LY && (0, pY.jsxs)("div", {
          ref: mY,
          className: "EntireInventoryWrapper",
          children: [(0, pY.jsx)("div", {
            ref: yY,
            className: "InventoryAdOuter",
            children: (0, TH.o)() && (0, pY.jsx)(mH.d, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: yY
              },
              verticalAlign: "start",
              showing: bY && fY,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, pY.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, pY.jsxs)("div", {
              className: qY()("Inventory", {
                WithGameButtons: CY.length > 0,
                WithPanelButtons: FY,
                WideChestOpen: DY
              }),
              children: [(0, pY.jsx)("div", {
                className: "InventoryFiller"
              }), (0, pY.jsx)(NV, {
                show: bY,
                buttons: CY
              }), (0, pY.jsxs)("div", {
                className: "InvenBody",
                children: [(0, pY.jsx)(Jy, {
                  variation: BY,
                  canCraft: iY,
                  show: bY,
                  creativeMounted: PY,
                  specialItemRef: UY,
                  draggedInfo: EY.current,
                  getSetHovering: vQ,
                  getPointerDownForIdx: lQ,
                  getPointerUpForIdx: HQ,
                  enchantingTablePosition: GQ,
                  enchantingTableBlockName: LQ,
                  selectedCraftable: eQ,
                  dispatchSelectedCraftable: YY => {
                    DQ(BY, YY)
                  },
                  creativeScrollDiv: hY,
                  creativeSearchVal: PQ,
                  setCreativeSearchVal: rQ,
                  creativeCategory: jQ,
                  setCreativeCategory: cQ,
                  onCraft: function(YY, QY) {
                    let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (YQ(), (YY || bY.length > 0) && jY((QY => {
                        const lY = [...QY],
                          HY = QY.filter((YY => "ingredient" === YY.kind)).length;
                        for (const YY of bY.slice(0, Math.max(0, 24 - HY))) lY.push({
                          id: VQ(),
                          ...YY,
                          to: YY.to
                        });
                        return YY && lY.push({
                          id: VQ(),
                          ...YY,
                          to: (0, SY.f)(YY.eq)
                        }), lY
                      })), null !== QY && zY) {
                      var lY;
                      const YY = oY.gameBridge.latest("inventory");
                      (0, MY.Cb)(null === (lY = (0, SY.l)(YY, QY)) || void 0 === lY ? void 0 : lY.name) ? lQ(QY)({
                        button: 0,
                        shiftKey: !0
                      }): bQ(QY, YY.selectedSlot)
                    }
                  }
                }), (0, pY.jsx)(vp, {
                  draggedInfo: EY.current,
                  specialItemInfo: UY.current,
                  craftFlyAnims: rY,
                  getSetHovering: vQ,
                  getPointerDownForIdx: lQ,
                  getPointerUpForIdx: HQ,
                  variation: BY,
                  canCraft: iY,
                  isNewSlot: YY => uY.showNewItemIndicator && WY.isNew(YY)
                })]
              }), Ip && (0, pY.jsx)(Ep, {
                show: bY && !gY
              })]
            }), (0, pY.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, pY.jsx)("div", {
                ref: ZY,
                className: "InventoryAd",
                children: (0, pY.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var np = bY(1882);
    const Mp = (0, HY.memo)((function(YY) {
      let {
        show: QY,
        onOpen: bY,
        onClose: lY
      } = YY;
      const vY = (0, HY.useRef)(0),
        qY = () => (0, np.i)() && !(0, np.u)() && vY.current <= 2;
      QY = qY() && QY;
      const BY = () => {
        vY.current++, lY()
      };
      (0, VY.e)("ctrlCrouchWithoutFullscreen", (() => {
        qY() && bY()
      })), (0, VY.e)("displaymodeFullscreenChange", (YY => {
        QY && YY && BY()
      }));
      const yY = "crazygames" === zH.siteUsed;
      return (0, pY.jsx)(GH.c, {
        close: BY,
        escDoesExit: !0,
        show: QY,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, pY.jsxs)(LH.c, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, pY.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), yY && (0, pY.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, pY.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, pY.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!yY && (0, pY.jsx)(PH.n, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, np.w)(), BY()
              },
              children: (0, pY.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, pY.jsx)(PH.R, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                BY()
              },
              children: (0, pY.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var ap = bY(5325),
      Xp = bY(5337),
      Tp = bY(5133),
      Rp = bY(5279),
      Sp = bY(6281),
      Jp = bY(6284);

    function kp(YY, QY) {
      return (0, Rp.j)(!0, YY, QY) ? () => {
        !async function(YY) {
          await Tp.e.refresh();
          const {
            data: QY,
            failed: bY
          } = Tp.e.getState();
          if (null === QY || bY) return;
          const lY = Tp.e.getExclusion(YY);
          if ("blocked" === lY) return;
          const HY = null === lY;
          il.NotificationProvider.showCustomPopup({
            body: QY => {
              const bY = bY => ({
                text: Sp.j[bY].text,
                onClick: () => {
                  QY(), (0, Jp.g)(bY, YY, null)
                }
              });
              return (0, pY.jsx)(nq.h, {
                title: HY ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: YY
                  }
                },
                secondary: HY ? bY("ignore") : void 0,
                confirm: bY("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: QY
                },
                destructive: !0
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(YY)
      } : null
    }
    bY(5335);
    const YZ = (0, HY.memo)((function(YY) {
      let {
        show: QY,
        onOpen: bY,
        onClose: lY
      } = YY;
      const [vY, qY] = (0, HY.useState)(""), [BY, yY] = (0, HY.useState)(""), [ZY, fY] = (0, HY.useState)(null), [CY, FY] = (0, HY.useState)(null), xY = (0, TY.k)("hiddenPlayerNames"), KY = {
        kind: "worldCodeLine",
        onSubmit: (YY, QY) => {
          lY(), oY.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: CY,
            policy: YY,
            details: QY
          })
        }
      }, eY = {
        kind: "player",
        shownPlayerName: (0, EB.g)(vY, xY),
        onSubmit: (YY, QY) => {
          lY(), (0, Xp.b)({
            playerId: BY,
            playerName: vY,
            chatMsgId: CY,
            policyId: YY,
            details: QY,
            onAccepted: kp(vY, xY)
          })
        }
      };
      return (0, VY.e)("OpenReportMenu", (YY => {
        let {
          playerEId: QY,
          playerName: lY,
          vB: HY,
          serverChatMsgId: vY
        } = YY;
        yY(QY), qY(lY), fY(HY), FY(vY), bY()
      })), (0, pY.jsx)(GH.c, {
        show: QY,
        close: lY,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, pY.jsx)(LH.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: QY && (0, pY.jsx)(ap.e, {
            reported: null === BY ? KY : eY,
            chatMessage: ZY,
            inGame: !0,
            onCancel: lY
          })
        })
      })
    }));
    var QZ = bY(41211),
      bZ = bY(5330);
    const lZ = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      HZ = (0, HY.memo)((function(YY) {
        var QY, bY;
        let {
          show: lY,
          onOpen: vY,
          onClose: qY
        } = YY;
        const {
          t: BY
        } = (0, mY.B)(), [yY, ZY] = (0, HY.useState)(null), [fY, CY] = (0, HY.useState)(0);
        (0, VY.e)("OpenDiscordReportBox", (YY => {
          oY.gameBridge.send("requestDiscordReportKey", YY), ZY(null), CY(0), vY()
        })), (0, VY.e)("setDiscordReportKey", ZY);
        const FY = lY && null === yY;
        (0, HY.useEffect)((() => {
          if (!FY) return;
          const YY = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), ZY({
              wQ: null,
              dQ: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(YY)
          }
        }), [FY]);
        const xY = null !== (QY = null === yY || void 0 === yY ? void 0 : yY.wQ) && void 0 !== QY ? QY : null,
          KY = null !== (bY = null === yY || void 0 === yY ? void 0 : yY.dQ) && void 0 !== bY ? bY : null;
        return (0, pY.jsx)(GH.c, {
          show: lY,
          close: qY,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, pY.jsx)(LH.c, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, pY.jsxs)(nq.h, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === KY ? "report:discordReportDescription" : void 0,
              confirm: null === KY ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(QZ.e, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === KY ? "general:cancel" : "general:ok",
                onClick: qY
              },
              padStartsOn: "cancel",
              children: [null !== KY && (0, pY.jsx)(bZ.e, {
                children: BY(lZ[KY])
              }), null === KY && (0, pY.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, pY.jsx)(LH.c, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== xY && void 0 !== xY ? xY : BY("report:loadingReportKey")
                }), (0, pY.jsx)(PH.e, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(xY).catch((YY => {
                      console.error("Failed to copy report key:", YY)
                    })), CY(Date.now())
                  },
                  disabled: Date.now() - fY < 1e3 || !xY,
                  children: Date.now() - fY < 1e3 ? BY("general:copied") : BY("general:copy")
                })]
              })]
            })
          })
        })
      })),
      vZ = {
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
      qZ = (0, HY.memo)((function(YY) {
        let {
          show: QY,
          onOpen: bY,
          onClose: lY
        } = YY;
        const [vY, qY] = (0, HY.useState)(null), BY = (0, HY.useRef)(0), yY = (0, HY.useRef)(null), {
          t: ZY
        } = (0, mY.B)();
        (0, VY.e)("EditCustomLobbyBlock", (YY => {
          let {
            pos: QY
          } = YY;
          qY(QY), null !== QY && bY(), yY.current.scrollTo(0, BY.current)
        }));
        const fY = YY => {
          oY.gameBridge.send("setCustomLobbyBlock", {
            pos: vY,
            blockName: YY
          }), lY()
        };
        return (0, pY.jsx)(GH.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: lY,
          escDoesExit: !0,
          show: QY,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, pY.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: yY,
            onScroll: () => {
              BY.current = yY.current.scrollTop
            },
            children: (0, pY.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(vZ).map((YY => {
                let [QY, bY] = YY;
                return (0, pY.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, pY.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: ZY(QY)
                  }), (0, pY.jsx)(LH.c, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(bY).map((YY => {
                      let [QY, {
                        tooltip: bY,
                        blocks: lY
                      }] = YY;
                      return (0, pY.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, pY.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [ZY(QY), (0, pY.jsx)(OY.d, {
                            hoverInfo: ZY(bY),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, pY.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: lY.map((YY => (0, pY.jsx)(BZ, {
                            blockName: YY,
                            selectBlock: fY
                          }, YY)))
                        })]
                      }, QY)
                    }))
                  })]
                }, QY)
              }))
            })
          })
        })
      })),
      BZ = (0, HY.memo)((function(YY) {
        var QY;
        let {
          blockName: bY,
          selectBlock: lY
        } = YY;
        const HY = (0, iv.c)(bY),
          vY = null !== (QY = void 0 === HY ? void 0 : (0, uv.displayNameOf)(HY)) && void 0 !== QY ? QY : bY,
          qY = void 0 === HY ? void 0 : (0, uv.descriptionOf)(HY);
        return (0, pY.jsx)(OY.g, {
          tooltipInner: (0, pY.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, pY.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, pY.jsx)(yY.b, {
                text: vY
              })
            }), qY && (0, pY.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, pY.jsx)(yY.b, {
                text: qY
              })
            })]
          }),
          children: (0, pY.jsx)(LH.c, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => lY(bY),
            children: (0, pY.jsx)(iY.d, {
              itemName: bY,
              amount: 1
            })
          })
        }, bY)
      }));
    var VZ = bY(3840);

    function yZ() {
      const YY = (0, TY.k)("itemInfo");
      return (0, HY.useMemo)((() => function(YY) {
        return {
          getDefaultItemStat(QY, bY) {
            var lY;
            const HY = YY[QY];
            return "description" === bY ? null === HY || void 0 === HY ? void 0 : HY.description : null !== (lY = null === HY || void 0 === HY ? void 0 : HY.displayName) && void 0 !== lY ? lY : QY
          }
        }
      }(YY)), [YY])
    }
    const pZ = (0, HY.memo)((function(YY) {
        var QY, bY, lY, vY, BY, yY, ZY, fY, CY, oY, FY, xY, KY, eY, DY, GY, AY, LY, PY, rY, jY, cY, hY;
        let {
          togglePointerLock: wY,
          show: dY,
          onOpen: gY,
          onClose: zY
        } = YY;
        const {
          t: uY
        } = (0, mY.B)(), tY = yZ(), EY = (0, HY.useRef)(null), NY = (0, HY.useRef)(VZ.b.MobHungerLevel.Hungry), IY = (0, HY.useRef)(null), sY = (0, UY.c)(), nY = (0, HY.useRef)(null), MY = (0, HY.useRef)(null), aY = EY.current;
        (0, HY.useEffect)((() => {
          if (!dY) return;
          const YY = wp.f.openPet(nY.current);
          return MY.current = YY, () => {
            YY.close(), MY.current = null
          }
        }), [dY]), (0, HY.useEffect)((() => {
          dY && aY && MY.current.show(function(YY) {
            var QY;
            let {
              mobType: bY,
              mobSettings: lY
            } = YY;
            return {
              mobType: bY,
              variation: null !== (QY = lY.variation) && void 0 !== QY ? QY : "default",
              metaInfo: lY.metaInfo,
              tamed: !(0, CQ.E)(lY.ownerDbId)
            }
          }(aY))
        }), [dY, aY]), (0, HY.useEffect)((() => {
          const YY = () => {
            var YY;
            const QY = VZ.b.getMobHungerLevel(null === (YY = EY.current) || void 0 === YY ? void 0 : YY.mobSettings.petInfo.lastFedAt);
            if (QY !== NY.current && (NY.current = QY, sY()), IY.current) {
              var bY;
              const YY = Date.now(),
                QY = VZ.b.getNextStateAt(null === (bY = EY.current) || void 0 === bY ? void 0 : bY.mobSettings.petInfo.lastFedAt);
              let lY = Math.floor((QY - YY) / 1e3),
                HY = "";
              if (lY > 3600) {
                HY += Math.floor(lY / 60 / 60).toString().padStart(2, "0"), HY += ":", lY %= 3600
              }
              const vY = lY % 60;
              HY += Math.floor(lY / 60).toString().padStart(2, "0"), HY += ":", HY += vY.toString().padStart(2, "0"), IY.current.textContent = HY
            }
          };
          YY();
          const QY = setInterval(YY, 250);
          return () => {
            clearInterval(QY)
          }
        }), [aY, sY]), (0, VY.e)("showPetUi", (YY => {
          let {
            mobType: QY,
            mobSettings: bY
          } = YY;
          EY.current = {
            mobType: QY,
            mobSettings: bY
          }, dY || gY()
        }));
        const XY = null === (QY = EY.current) || void 0 === QY ? void 0 : QY.mobSettings.health,
          TY = null === (bY = EY.current) || void 0 === bY ? void 0 : bY.mobSettings.maxHealth,
          RY = VZ.b.getFriendshipLevelInfo(null !== (lY = null === (vY = EY.current) || void 0 === vY ? void 0 : vY.mobSettings.petInfo.friendshipPoints) && void 0 !== lY ? lY : 0);
        return (0, pY.jsx)(GH.c, {
          className: "PetUIOuter",
          close: zY,
          escDoesExit: !0,
          show: dY,
          togglePointerLock: wY,
          forcePointerUnlock: dY,
          globallyUniqueKey: "PetUI",
          children: (0, pY.jsx)("div", {
            className: "PetUI",
            children: (0, pY.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, pY.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, pY.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (BY = null === (yY = EY.current) || void 0 === yY ? void 0 : yY.mobSettings.name) && void 0 !== BY ? BY : "Your Pet"
                }), (0, pY.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: nY
                })]
              }), (0, pY.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, CQ.E)(null === (ZY = EY.current) || void 0 === ZY ? void 0 : ZY.mobSettings.petInfo.friendshipPoints) && (0, pY.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, pY.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: uY("mobAiPlugin:friendshipTitle")
                  }), (0, pY.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: VZ.b.getIconsFromFriendshipPoints(null !== (fY = EY.current.mobSettings.petInfo.friendshipPoints) && void 0 !== fY ? fY : 0).map(((YY, QY) => (0, pY.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: YY,
                        amount: 1
                      })
                    }, QY)))
                  }), (0, pY.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, pY.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, pY.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${RY.totalPointsForNextLevel>0?Math.max(RY.pointsIntoCurrentLevel/RY.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, pY.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: VZ.b.getFriendshipBarText(RY)
                      })]
                    })
                  })]
                }), (0, pY.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, pY.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: uY("mobAiPlugin:hungerTitle")
                  }), (0, pY.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: VZ.b.hungerLevelIcons[NY.current].map(((YY, QY) => (0, pY.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: YY,
                        amount: 1
                      })
                    }, QY)))
                  }), (0, pY.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [uY(VZ.b.hungerLevelTranslations[NY.current].translationKey), NY.current !== VZ.b.MobHungerLevel.Starving && !(0, CQ.E)(null === (CY = EY.current) || void 0 === CY ? void 0 : CY.mobSettings.petInfo.lastFedAt) && (0, pY.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [uY("mobAiPlugin:nextFeedIn", {
                        state: uY(VZ.b.hungerLevelTranslations[NY.current + 1].translationKey)
                      }), ":", " ", (0, pY.jsx)("span", {
                        ref: IY
                      })]
                    })]
                  })]
                }), (0, pY.jsx)(OY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pY.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uY("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, pY.jsxs)("div", {
                    className: qY()("PetUIQuickStatsItem", {
                      Disabled: (0, CQ.E)(XY) || (0, CQ.E)(TY)
                    }),
                    children: [(0, pY.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, pY.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, CQ.E)(XY) || (0, CQ.E)(TY) ? "" : (0, pY.jsxs)(pY.Fragment, {
                        children: [Math.ceil(XY), (0, pY.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(TY)]
                        })]
                      })
                    })]
                  })
                }), (0, pY.jsx)(OY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pY.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uY("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, pY.jsxs)("div", {
                    className: qY()("PetUIQuickStatsItem", {
                      Disabled: (0, CQ.E)(null === (oY = EY.current) || void 0 === oY ? void 0 : oY.mobSettings.attackDamage) || EY.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, pY.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, pY.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (FY = EY.current) || void 0 === FY ? void 0 : FY.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, pY.jsx)(OY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pY.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uY("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, pY.jsxs)("div", {
                    className: qY()("PetUIQuickStatsItem", {
                      Disabled: (0, CQ.E)(null === (xY = EY.current) || void 0 === xY ? void 0 : xY.mobSettings.secondaryAttackDamage) || EY.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, pY.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, pY.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (KY = EY.current) || void 0 === KY ? void 0 : KY.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, pY.jsx)(OY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pY.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uY("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, pY.jsxs)("div", {
                    className: qY()("PetUIQuickStatsItem", {
                      Disabled: (0, CQ.E)(null === (eY = EY.current) || void 0 === eY ? void 0 : eY.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, pY.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, pY.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (DY = null === (GY = EY.current) || void 0 === GY || null === (AY = GY.mobSettings.baseRunningSpeed) || void 0 === AY ? void 0 : AY.toFixed(2)) && void 0 !== DY ? DY : ""
                    })]
                  })
                }), (0, pY.jsx)(OY.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, pY.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: uY("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, pY.jsxs)("div", {
                    className: qY()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (LY = EY.current) || void 0 === LY ? void 0 : LY.mobSettings.metaInfo)
                    }),
                    children: [(0, pY.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, pY.jsx)(iY.d, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, pY.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (PY = EY.current) || void 0 === PY ? void 0 : PY.mobSettings.metaInfo) ? (0, pY.jsx)(WY.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, CQ.E)(null === (rY = EY.current) || void 0 === rY ? void 0 : rY.mobSettings.tameInfo) && (0, pY.jsxs)(pY.Fragment, {
                  children: [(0, pY.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, pY.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pY.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pY.jsx)(fZ, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: VZ.b.feedTextColours[VZ.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pY.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, pY.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: EY.current.mobSettings.petInfo.superlikedFoodKnown ? (0, pY.jsx)(ZZ, {
                            food: EY.current.mobSettings.petInfo.superlikedFood
                          }) : (0, pY.jsx)(fZ, {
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
                    }), (0, pY.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pY.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pY.jsx)(fZ, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: VZ.b.feedTextColours[VZ.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pY.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (jY = EY.current.mobSettings.tameInfo.likedFoods) || void 0 === jY ? void 0 : jY.filter((YY => !EY.current.mobSettings.petInfo.superlikedFoodKnown || YY !== EY.current.mobSettings.petInfo.superlikedFood)).map((YY => (0, pY.jsx)(ZZ, {
                          food: YY
                        }, YY)))
                      })]
                    }), (0, pY.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pY.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pY.jsx)(fZ, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: VZ.b.feedTextColours[VZ.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pY.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (cY = EY.current.mobSettings.tameInfo.neutralFoods) || void 0 === cY ? void 0 : cY.map((YY => (0, pY.jsx)(ZZ, {
                          food: YY
                        }, YY)))
                      })]
                    }), (0, pY.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, pY.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, pY.jsx)(fZ, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: VZ.b.feedTextColours[VZ.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, pY.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (hY = EY.current.mobSettings.tameInfo.dislikedFoods) || void 0 === hY ? void 0 : hY.map((YY => (0, pY.jsx)(ZZ, {
                          food: YY
                        }, YY)))
                      })]
                    })]
                  }), EY.current.mobSettings.tameInfo.levelUpBonuses && (0, pY.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: VZ.b.MAX_LEVEL + 1
                    }).map(((YY, QY) => {
                      const bY = QY;
                      if (0 === bY) return null;
                      const lY = EY.current.mobSettings.tameInfo.levelUpBonuses[bY],
                        HY = VZ.b.getBonusDisplayInfo(tY, EY.current.mobSettings, EY.current.mobType, lY);
                      return (0, pY.jsxs)("div", {
                        className: qY()("PetUIFeedDropContainer", {
                          Selected: bY === VZ.b.getFriendshipLevelInfo(EY.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, pY.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: bY
                          }).map(((YY, QY) => (0, pY.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, pY.jsx)(iY.d, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${bY}-${QY}`)))
                        }), (0, pY.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: HY && (0, pY.jsx)(fZ, {
                            icon: HY.icon,
                            displayName: HY.displayName,
                            description: HY.description
                          })
                        })]
                      }, bY)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      ZZ = (0, HY.memo)((function(YY) {
        let {
          food: QY,
          includeDescription: bY = !1
        } = YY;
        const lY = yZ(),
          HY = lY.getDefaultItemStat(QY, "displayName"),
          vY = lY.getDefaultItemStat(QY, "description");
        return (0, pY.jsx)(fZ, {
          icon: QY,
          displayName: HY,
          description: bY ? vY : null
        })
      })),
      fZ = (0, HY.memo)((function(YY) {
        let {
          icon: QY,
          displayName: bY,
          description: lY,
          tintColor: HY,
          className: vY = "PetUIFoodItem"
        } = YY;
        return (0, pY.jsx)(OY.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, pY.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, pY.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, pY.jsx)(yY.b, {
                text: bY
              })
            }), lY && (0, pY.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, pY.jsx)(yY.b, {
                text: lY
              })
            })]
          }),
          children: (0, pY.jsx)("div", {
            className: vY,
            children: (0, pY.jsx)(iY.d, {
              itemName: QY,
              amount: 1,
              tintColor: HY
            })
          })
        })
      }));
    var CZ = bY(41867);

    function oZ(YY) {
      return "inventory" === YY
    }

    function FZ(YY) {
      return () => {
        ZQ.c.toggleDialog(YY)
      }
    }

    function xZ() {
      ZQ.c.closeDialog()
    }
    const KZ = {
        cantCrouchIfNotFullscreen: FZ("cantCrouchIfNotFullscreen"),
        makeReport: FZ("makeReport"),
        makeDiscordReport: FZ("makeDiscordReport"),
        editBook: FZ("editBook"),
        editNameTag: FZ("editNameTag"),
        inventory: () => {
          if (!oY.gameBridge.latest("localPlayerAlive")) return void oY.gameBridge.send("closeChest", null);
          const YY = ZQ.c.topDialog();
          "inventory" === (null === YY || void 0 === YY ? void 0 : YY.menu) && null === YY.opt || ZQ.c.toggleDialog("inventory")
        },
        writeOnBoard: FZ("writeOnBoard"),
        codeEditor: FZ("codeEditor"),
        lobbyCodeEditor: FZ("lobbyCodeEditor"),
        customLobbyBlockEditor: FZ("customLobbyBlockEditor"),
        ironChestPasskeyInput: FZ("ironChestPasskeyInput"),
        petUi: FZ("petUi")
      },
      eZ = (0, HY.memo)((function() {
        var YY, QY;
        const bY = (0, ZQ.m)(),
          lY = null !== (YY = null === bY || void 0 === bY ? void 0 : bY.menu) && void 0 !== YY ? YY : null,
          vY = null !== (QY = null === bY || void 0 === bY ? void 0 : bY.opt) && void 0 !== QY ? QY : null,
          qY = (0, TY.k)("fullInventory"),
          BY = (0, xY.h)();
        return (0, HY.useEffect)((() => BY.whenShown((() => ZQ.c.registerDialogGate((YY => ! function(YY, QY) {
          return YY && "ironChestPasskeyInput" === QY
        }(!oY.gameBridge.latest("localPlayerAlive"), YY)))))), [BY]), (0, VY.e)("appManagerUpdated|menuStack", (YY => {
          const QY = (0, fQ.C)(YY);
          null !== QY && (0, bl.v)(bl.h, {
            keepsMovement: oZ(QY.menu)
          })
        })), (0, HY.useEffect)((() => {
          null === lY && (0, bl.u)(bl.h)
        }), [lY]), (0, TY.c)("localPlayerAliveSet", (YY => {
          YY || function() {
            (0, dQ.n)();
            const YY = ZQ.c.topDialog();
            null !== YY && gQ.has(YY.menu) && ZQ.c.closeDialog()
          }()
        })), (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsx)(xH.j, {
            show: "clientGame" === lY
          }), (0, pY.jsx)(Mp, {
            show: "cantCrouchIfNotFullscreen" === lY,
            onOpen: KZ.cantCrouchIfNotFullscreen,
            onClose: xZ
          }), (0, pY.jsx)(YZ, {
            show: "makeReport" === lY,
            onOpen: KZ.makeReport,
            onClose: xZ
          }), (0, pY.jsx)(HZ, {
            show: "makeDiscordReport" === lY,
            onOpen: KZ.makeDiscordReport,
            onClose: xZ
          }), (0, pY.jsx)(tV, {
            show: "editBook" === lY,
            onOpen: KZ.editBook,
            onClose: xZ
          }), (0, pY.jsx)(zV, {
            show: "editNameTag" === lY,
            onOpen: KZ.editNameTag,
            onClose: xZ
          }), qY && (0, pY.jsx)(sp, {
            show: "inventory" === lY,
            onOpen: KZ.inventory,
            onClose: xZ,
            variation: "inventory" === lY ? vY : null
          }), (0, pY.jsx)(fV, {
            show: "inviteLink" === lY,
            onClose: xZ,
            option: "inviteLink" === lY ? vY : null
          }), (0, pY.jsx)(jB, {
            show: "retentionFeatures" === lY,
            onClose: xZ
          }), (0, pY.jsx)(gV, {
            show: "writeOnBoard" === lY,
            onOpen: KZ.writeOnBoard,
            onClose: xZ
          }), !wq.b && (0, pY.jsx)(CZ.CodeEditor, {
            show: "lobbyCodeEditor" === lY,
            onOpen: KZ.lobbyCodeEditor,
            onClose: xZ,
            isLobbyCode: !0
          }), (0, pY.jsx)(CZ.CodeEditor, {
            show: "codeEditor" === lY,
            onOpen: KZ.codeEditor,
            onClose: xZ,
            isLobbyCode: !1
          }), (0, pY.jsx)(qZ, {
            show: "customLobbyBlockEditor" === lY,
            onOpen: KZ.customLobbyBlockEditor,
            onClose: xZ
          }), (0, pY.jsx)(JV, {
            show: "ironChestPasskeyInput" === lY,
            onOpen: KZ.ironChestPasskeyInput,
            onClose: xZ
          }), (0, pY.jsx)(pZ, {
            togglePointerLock: !0,
            show: "petUi" === lY,
            onOpen: KZ.petUi,
            onClose: xZ
          })]
        })
      }));
    var DZ = bY(41963),
      GZ = bY(5453);
    var AZ = bY(5652);

    function LZ(YY, QY) {
      (0, HY.useLayoutEffect)((() => {
        let QY, bY;
        const lY = requestAnimationFrame((() => {
          bY = setTimeout((() => {
            bY = void 0;
            const lY = YY();
            QY = "function" === typeof lY ? lY : void 0
          }), 0)
        }));
        return () => {
          var YY;
          cancelAnimationFrame(lY), clearTimeout(bY), null === (YY = QY) || void 0 === YY || YY()
        }
      }), QY)
    }
    const mZ = [5, 5, 5],
      PZ = [7, 4, 4, 4];

    function rZ(YY) {
      return YY.reduce(((YY, QY) => YY + QY), 0)
    }

    function jZ(YY, QY, bY, lY, HY) {
      const vY = YY.getContext("2d");
      if (!vY) return null;
      const qY = QY.color,
        BY = `${QY.fontWeight} ${HY}px ${QY.fontFamily}`,
        VY = () => {
          YY.width = bY, YY.height = lY, vY.fillStyle = qY, vY.textAlign = "center", vY.textBaseline = "middle", vY.font = BY
        };
      return VY(), {
        ctx: vY,
        reset: VY
      }
    }
    const cZ = (0, HY.memo)((function(YY) {
      let {
        show: QY,
        asText: bY
      } = YY;
      const lY = (0, HY.useRef)(null),
        vY = (0, HY.useRef)(null),
        qY = (0, HY.useRef)(null),
        BY = (0, HY.useRef)(null),
        VY = (0, xY.h)();
      return (0, HY.useEffect)((() => VY.whenShown((() => {
        let YY = 0,
          QY = 0,
          bY = performance.now(),
          lY = 0;
        const HY = (0, Gq.Q)((() => {
          var HY, vY, VY;
          YY++, QY++;
          const yY = performance.now();
          if (yY - bY < 1e3) return;
          const pY = Math.round(YY / (yY - bY) * 1e3);
          if (qY.current = pY, null === (HY = BY.current) || void 0 === HY || HY.call(BY, pY), YY = 0, bY = yY, pY >= 55) return void(lY = 0);
          if (lY += 1, lY < 15) return;
          const ZY = null !== (vY = LY.k.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== vY ? vY : 0,
            [fY, FY] = hH.c.get("minChunkAddDist");
          if (function(YY, QY) {
              const bY = oY.gameBridge.lookup("lG", null);
              return null !== bY && (bY.horizontal > YY || bY.vertical > QY)
            }(fY, FY) && (null !== (VY = LY.k.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== VY ? VY : 0) + 432e5 < Date.now() && ZY < 3) {
            LY.k.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            il.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((YY => {
              "notificationTornDown" !== YY && (YY ? (oY.gameBridge.send("setChunkAddDistance", {
                horizontal: fY,
                vertical: FY
              }), LY.k.setItem("chunkHorizAddDist", fY), LY.k.setItem("chunkVertAddDist", FY), CY.n.Rp("updatedChunkLoadDist"), LY.k.setItem("decreaseLoadDistPromptDeniedCount", 0)) : LY.k.setItem("decreaseLoadDistPromptDeniedCount", ZY + 1))
            }))
          }
        }));
        let vY = performance.now();
        QY = 0;
        let VY = null,
          yY = !document.hidden,
          pY = !1;

        function ZY() {
          const YY = performance.now() - vY,
            bY = 1e3 * QY / YY;
          yY && !pY && (null === VY && (VY = bY), GZ.e.setFps(bY, VY)), QY = 0, vY = performance.now()
        }
        let fY = setInterval(ZY, AZ.d);

        function FY() {
          QY = 0, vY = performance.now(), clearInterval(fY), fY = setInterval(ZY, AZ.d)
        }

        function xY() {
          const YY = yY;
          yY = !document.hidden, !YY && yY && FY()
        }
        document.addEventListener("visibilitychange", xY);
        const KY = (0, CY.p)(cH.x, (YY => {
          const QY = pY;
          pY = (0, cH.D)(YY), QY && !pY && FY()
        }));
        return () => {
          HY(), document.removeEventListener("visibilitychange", xY), KY(), clearInterval(fY)
        }
      }))), [VY]), LZ((() => {
        var YY;
        if (bY) {
          const YY = document.createTextNode("");
          vY.current.appendChild(YY);
          const QY = function(YY) {
            return QY => {
              const bY = QY.toString();
              YY.data !== bY && (YY.data = bY)
            }
          }(YY);
          return BY.current = QY, null !== qY.current && QY(qY.current), () => {
            YY.remove(), BY.current = null
          }
        }
        if (!QY || BY.current) return;
        const HY = lY.current,
          VY = window.getComputedStyle(HY.parentElement),
          yY = null !== (YY = window.devicePixelRatio) && void 0 !== YY ? YY : 1,
          pY = parseFloat(VY.fontSize) * yY,
          ZY = Math.round(3 * pY),
          fY = Math.round(pY),
          CY = jZ(HY, VY, ZY, fY, pY);
        if (!CY) return;
        const {
          ctx: oY,
          reset: FY
        } = CY, xY = YY => {
          FY(), oY.fillText(YY.toString(), HY.width / 2, HY.height / 2)
        };
        BY.current = xY, null !== qY.current && xY(qY.current)
      }), [QY, bY]), (0, pY.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: QY ? "flex" : "none"
        },
        children: [(0, pY.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), bY && (0, pY.jsx)("span", {
          className: "FpsText",
          ref: vY
        }), !bY && (0, pY.jsx)("canvas", {
          className: "FpsCanvas",
          ref: lY,
          width: 48,
          height: 16
        })]
      })
    }));

    function hZ(YY) {
      return Math.sign(YY) * Math.round(100 * Math.abs(YY))
    }

    function wZ(YY) {
      let {
        getCoordinates: QY,
        showChunkCoords: bY,
        columns: lY
      } = YY;
      const vY = (0, HY.useRef)(null);
      return LZ((() => {
        var YY;
        const HY = vY.current,
          qY = window.getComputedStyle(HY.parentElement),
          BY = null !== (YY = window.devicePixelRatio) && void 0 !== YY ? YY : 1,
          VY = parseFloat(qY.fontSize) * BY,
          yY = Math.round(VY * rZ(lY)),
          pY = Math.round(VY),
          ZY = jZ(HY, qY, yY, pY, VY);
        if (!ZY) return;
        const {
          ctx: fY,
          reset: CY
        } = ZY;
        let FY = !0,
          xY = 0,
          KY = 0,
          eY = 0,
          DY = 0,
          GY = 0,
          AY = 0;
        const LY = () => {
          FY = !0
        };
        document.fonts.load(fY.font).then(LY, LY);
        const mY = () => {
          CY(), LY()
        };
        HY.addEventListener("contextrestored", mY);
        let PY = performance.now();
        const rY = (0, Gq.V)((() => {
          var YY, vY, qY, BY, yY, pY;
          const ZY = performance.now();
          ZY - PY >= 1e3 && (PY = ZY, CY(), LY());
          const [mY, rY, jY] = QY(), cY = hZ(mY), hY = hZ(rY), wY = hZ(jY);
          let dY = null;
          if (bY) {
            const YY = oY.gameBridge.lookup("localPos", null);
            dY = (0, CQ.W)(YY[0], YY[1], YY[2])
          }
          const gY = null !== (YY = null === (vY = dY) || void 0 === vY ? void 0 : vY[0]) && void 0 !== YY ? YY : 0,
            zY = null !== (qY = null === (BY = dY) || void 0 === BY ? void 0 : BY[1]) && void 0 !== qY ? qY : 0,
            iY = null !== (yY = null === (pY = dY) || void 0 === pY ? void 0 : pY[2]) && void 0 !== yY ? yY : 0;
          if (!FY && cY === xY && hY === KY && wY === eY && gY === DY && zY === GY && iY === AY) return;
          FY = !1, xY = cY, KY = hY, eY = wY, DY = gY, GY = zY, AY = iY;
          const uY = [(cY / 100).toFixed(2), (hY / 100).toFixed(2), (wY / 100).toFixed(2)];
          dY && uY.unshift(`${gY} ${zY} ${iY}`), fY.clearRect(0, 0, HY.width, HY.height);
          const OY = HY.height / 2;
          let WY = 0;
          for (let QY = 0; QY < uY.length; QY++) {
            const YY = VY * lY[QY];
            fY.fillText(uY[QY], WY + YY / 2, OY, YY), WY += YY
          }
        }));
        return () => {
          rY(), HY.removeEventListener("contextrestored", mY)
        }
      }), [QY, bY, lY]), (0, pY.jsx)("div", {
        className: "CoordinateUI",
        children: (0, pY.jsx)("canvas", {
          ref: vY,
          className: "CoordinateCanvas",
          width: 16 * rZ(lY),
          height: 16
        })
      })
    }
    const dZ = (0, HY.memo)((function() {
        const YY = (0, HY.useCallback)((() => {
          const YY = oY.gameBridge.lookup("localPos", null);
          return [YY[0], YY[1], YY[2]]
        }), []);
        return (0, pY.jsx)(wZ, {
          getCoordinates: YY,
          showChunkCoords: !1,
          columns: mZ
        })
      })),
      gZ = (0, HY.memo)((function() {
        const YY = (0, HY.useCallback)((() => {
          const YY = oY.gameBridge.lookup("localPos", null),
            QY = SV.f.ZZ;
          let bY = YY[0] % QY,
            lY = YY[1] % QY,
            HY = YY[2] % QY;
          return bY < 0 && (bY += QY), lY < 0 && (lY += QY), HY < 0 && (HY += QY), [bY, lY, HY]
        }), []);
        return (0, pY.jsx)(wZ, {
          getCoordinates: YY,
          showChunkCoords: !0,
          columns: PZ
        })
      }));
    var zZ = bY(2734),
      iZ = bY(1905);
    const uZ = (0, HY.memo)((function() {
      const YY = (0, AY.f)("maxAuraLevel");
      return 0 === YY ? null : (0, pY.jsx)(OZ, {
        maxLevel: YY
      })
    }));

    function OZ(YY) {
      let {
        maxLevel: QY
      } = YY;
      const bY = (0, AY.f)("auraPerLevel"),
        lY = (0, HY.useRef)(bY);
      lY.current = bY;
      const [vY, qY] = (0, HY.useState)((() => {
        var YY;
        return null !== (YY = oY.gameBridge.latest("aura")) && void 0 !== YY ? YY : void 0
      })), [BY, VY] = (0, HY.useState)((() => by(vY, bY, QY))), [yY, ZY] = (0, HY.useReducer)((YY => YY + 1), 0), fY = (0, HY.useRef)(null), CY = (0, HY.useRef)([]), FY = (0, HY.useRef)({
        width: 0,
        level: 0
      }), xY = (0, HY.useRef)(null), KY = (0, HY.useRef)(null), eY = (0, HY.useRef)(!1);

      function DY() {
        clearTimeout(KY.current), clearTimeout(xY.current), KY.current = null, xY.current = null, CY.current = [], FY.current = {
          width: 0,
          level: 0
        }, eY.current = !0, qY(void 0), VY(0)
      }

      function GY(YY) {
        KY.current && clearTimeout(KY.current), KY.current = setTimeout((() => {
          const bY = eY.current ? void 0 : vY;
          eY.current = !1;
          const HY = lY.current,
            BY = Qy(YY, HY);
          if (null === BY) return KY.current = null, void qY(YY);
          const VY = Math.floor(bY / HY),
            yY = by(YY, HY, QY);
          YY > bY && sV.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), BY > VY ? (BY % 5 === 0 && sV.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), ZY(), CY.current.push({
            width: 100,
            level: VY
          })) : BY < VY && CY.current.push({
            width: 0,
            level: VY
          }), YY === bY && BY === VY || CY.current.push({
            width: yY,
            level: BY
          }), qY(YY), mY()
        }), 50)
      }(0, HY.useEffect)((() => () => {
        PY(), clearTimeout(KY.current), KY.current = null
      }), []), (0, TY.c)("aura", (YY => {
        null !== YY ? GY(YY) : DY()
      }));
      const LY = (0, HY.useRef)(GY);

      function mY() {
        if (null !== xY.current) return;
        if (0 === CY.current.length) return;
        const {
          width: YY,
          level: QY
        } = CY.current.shift();
        let bY;
        if (QY !== FY.current.level && QY > FY.current.level !== YY > FY.current.width) {
          const lY = QY > FY.current.level;
          bY = lY ? YY : 100 - YY, fY.current.style.transition = "none", fY.current.style.width = lY ? "0%" : "100%", fY.current.offsetWidth
        } else bY = Math.abs(YY - FY.current.width);
        const lY = 100 * bY / 20;
        fY.current.style.transition = `width ${lY}ms linear`, VY(YY), FY.current = {
          width: YY,
          level: QY
        }, CY.current.length > 0 && (xY.current = setTimeout((() => {
          xY.current = null, mY()
        }), lY))
      }

      function PY() {
        clearTimeout(xY.current), xY.current = null, CY.current = []
      }
      LY.current = GY, (0, HY.useEffect)((() => (0, cv.l)((() => {
        DY();
        const YY = oY.gameBridge.latest("aura");
        null !== YY && LY.current(YY)
      }))), []);
      const rY = Qy(vY, bY),
        jY = null !== rY;
      return (0, HY.useLayoutEffect)((() => {
        if (PY(), !jY) return;
        const YY = by(vY, bY, QY);
        FY.current = {
          width: YY,
          level: rY
        }, VY(YY)
      }), [jY]), (0, cY.e)(), jY ? (0, pY.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, pY.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, pY.jsx)(iZ.c, {
            showSignal: yY,
            particleElement: (0, pY.jsx)("img", {
              src: (0, rV.f)("glint"),
              alt: ""
            })
          }), (0, pY.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, rV.f)("glint"),
            alt: "aura"
          }), (0, pY.jsx)("div", {
            className: "AuraBarLabelText",
            children: rY
          })]
        }), (0, pY.jsx)(LH.c, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, pY.jsx)("div", {
            ref: fY,
            className: "AuraBarBackground",
            style: {
              width: `${BY}%`
            }
          })
        })]
      }) : null
    }
    var WZ = bY(5090);

    function tZ(YY) {
      YY.timed && (YY.endedAnimation = YY.timed.animation, YY.timed = null)
    }
    const EZ = (0, HY.memo)((function() {
      const YY = (0, HY.useRef)(null),
        QY = (0, HY.useRef)(null),
        bY = (0, HY.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, VY.e)("middleScreenBarInitiate", (YY => {
        var lY;
        let {
          duration: HY,
          vQ: vY,
          horizBarRemOffset: qY
        } = YY;
        const BY = bY.current;
        tZ(BY);
        const VY = QY.current;
        if (!(HY >= 0) || !VY) return;
        null === (lY = BY.endedAnimation) || void 0 === lY || lY.cancel(), BY.endedAnimation = null;
        const yY = VY.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: HY,
          fill: "forwards"
        });
        BY.timed = {
          vQ: vY,
          horizBarRemOffset: qY,
          animation: yY
        }
      })), (0, VY.e)("middleScreenBarRemove", (() => {
        tZ(bY.current)
      })), (0, HY.useEffect)((() => {
        const lY = bY.current;
        let HY = Number.NaN,
          vY = Number.NaN,
          qY = Number.NaN;
        return (0, Gq.O)((() => {
          var bY, BY, VY, yY;
          const pY = YY.current,
            ZY = QY.current;
          if (!pY || !ZY) return;
          null !== (bY = lY.timed) && void 0 !== bY && bY.vQ && "finished" === lY.timed.animation.playState && tZ(lY), null === (BY = lY.endedAnimation) || void 0 === BY || BY.cancel(), lY.endedAnimation = null;
          let fY = lY.timed ? 1 : 0;
          if (!lY.timed) {
            const YY = oY.gameBridge.lookup("momentumFrac", null);
            fY = YY > 0 ? 1 : 0, YY !== qY && (qY = YY, ZY.style.transform = `scaleX(${YY})`)
          }
          const CY = null !== (VY = null === (yY = lY.timed) || void 0 === yY ? void 0 : yY.horizBarRemOffset) && void 0 !== VY ? VY : 0;
          CY === HY && fY === vY || (HY = CY, vY = fY, pY.style.transform = `translateX(calc(-50% + ${CY}rem)) scaleX(${fY})`)
        }))
      }), []), (0, pY.jsx)("div", {
        className: "MiddleScreenBar",
        ref: YY,
        children: (0, pY.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: QY
        })
      })
    }));
    var UZ = bY(7015),
      NZ = bY(5426);

    function IZ() {
      const {
        t: YY
      } = (0, mY.B)(), QY = (0, VY.f)("serverUpdating", null), bY = (0, NZ.d)(250, null !== QY);
      return null === QY || bY - QY > 3e4 ? null : (0, pY.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, pY.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: YY("updateWaiting:updatingIn", {
            countdown: (0, UZ.l)(QY - bY)
          })
        }), (0, pY.jsx)("div", {
          children: YY("updateWaiting:bringYouBack")
        })]
      })
    }
    var sZ = bY(41971),
      nZ = bY(2532),
      MZ = bY(2506);
    const aZ = [{
        translationKey: "general:interact"
      }],
      XZ = (0, HY.memo)((function() {
        var YY;
        const QY = (0, AY.f)("crosshairText"),
          {
            interactPrompt: bY,
            blockText: lY,
            neededTool: vY
          } = (0, TY.k)("crosshairTarget"),
          {
            isTouchScreen: qY
          } = (0, GY.o)(["isTouchScreen"]),
          BY = (0, JY.y)(),
          ZY = (0, nZ.e)("alt-fire");
        (0, HY.useEffect)((() => {
          oY.gameBridge.send("setCrosshairInteractPrompt", !qY || BY ? "key" : "touch")
        }), [qY, BY]);
        const [fY, CY] = (0, HY.useReducer)((YY => YY + 1), 0);
        (0, VY.e)("customBindingsChanged", CY);
        const FY = null !== bY && (BY && null !== ZY || !qY && null !== (0, PV.o)("alt-fire"));
        let xY = null;
        null !== lY ? xY = lY : null !== QY && "" !== QY ? xY = QY : null !== vY && (xY = [{
          icon: vY,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const KY = (0, HY.useRef)(null),
          eY = JSON.stringify(FY ? null !== (YY = bY.label) && void 0 !== YY ? YY : aZ : xY);
        var DY;
        return (0, qH.e)(FY || !!xY, KY, eY), FY ? (0, pY.jsxs)("div", {
          ref: KY,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, pY.jsx)(MZ.b, {
            noaAction: "alt-fire"
          }), (0, pY.jsx)(yY.b, {
            text: null !== (DY = bY.label) && void 0 !== DY ? DY : aZ
          })]
        }) : xY ? (0, pY.jsx)("div", {
          ref: KY,
          className: "CrosshairText SmallTextBold",
          children: (0, pY.jsx)(yY.b, {
            text: xY
          })
        }) : null
      }));
    var TZ = bY(5098);
    const RZ = (0, HY.memo)((function() {
      var YY;
      const {
        interactPrompt: QY
      } = (0, TY.k)("crosshairTarget"), {
        menuStack: bY
      } = (0, GY.o)(["menuStack"]), lY = (0, VY.f)("aimingOverlay", "none"), HY = (0, zQ.j)(), vY = (0, TZ.b)();
      return null === QY || bY.length > 0 || "sniper" === lY || HY || vY ? null : (0, pY.jsx)(SZ, {
        label: null !== (YY = QY.label) && void 0 !== YY ? YY : aZ
      })
    }));

    function SZ(YY) {
      let {
        label: QY
      } = YY;
      const bY = (0, Gl.w)(Eb.e.Interact, !1);
      return (0, HY.useEffect)((() => (CY.n.Rp(eQ.x), () => {
        CY.n.Rp(eQ.x)
      })), []), (0, pY.jsx)("div", {
        ref: bY,
        className: "TouchInteractHit",
        children: (0, pY.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, pY.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, pY.jsx)(WY.e, {
              name: "hand-back-point-up"
            })
          }), (0, pY.jsx)(yY.b, {
            text: QY
          })]
        })
      })
    }
    var JZ = bY(38157),
      kZ = bY(2310),
      Yf = bY(38169);
    const Qf = "ScreenshotMode";
    let bf = [];
    const lf = new Set;

    function Hf(YY) {
      bf = YY;
      for (const QY of lf) QY(YY)
    }
    const vf = (0, HY.memo)((function() {
      const {
        screenshotMode: YY,
        isTouchScreen: QY,
        menuStack: bY
      } = (0, GY.o)(["screenshotMode", "isTouchScreen", "menuStack"]), lY = bY.length > 0, vY = (0, TY.k)("localPlayerAlive");
      return (0, HY.useEffect)((() => {
        !YY || !lY && QY && vY || (0, JZ.i)()
      }), [YY, lY, QY, vY]), (0, HY.useEffect)((() => JZ.i), []), (0, HY.useEffect)((() => {
        if (YY) return document.documentElement.classList.add(Qf), (0, Ub.f)(Wb.x.ScreenshotMode, Wb.x.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(Qf), (0, Ub.f)(Wb.x.ScreenshotMode, 0, "screenshotMode")
        }
      }), [YY]), YY ? (0, Rq.createPortal)((0, pY.jsx)(qf, {}), document.body) : null
    }));

    function qf() {
      const {
        t: YY
      } = (0, mY.B)(), [QY, bY] = (0, HY.useState)(!1), [lY, vY] = (0, HY.useState)(0), [qY, BY] = (0, HY.useState)(null), VY = function() {
        const [YY, QY] = (0, HY.useState)(bf);
        return (0, HY.useEffect)((() => (lf.add(QY), QY(bf), () => {
          lf.delete(QY)
        })), []), YY
      }(), yY = (0, HY.useRef)(), ZY = (0, HY.useRef)(!1);
      (0, HY.useEffect)((() => () => {
        clearTimeout(yY.current)
      }), []);
      const fY = YY => {
          clearTimeout(yY.current), BY(YY), YY && (yY.current = setTimeout((() => {
            BY(null)
          }), 2e3))
        },
        CY = (QY, bY) => {
          switch (QY) {
            case "saved":
              fY(YY("screenshotMode:saved"));
              break;
            case "denied":
              fY(YY("screenshotMode:denied"));
              break;
            case "needsTap":
              bf.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), fY(YY("screenshotMode:saveWaitingFirst"))) : Hf([...bf, bY])
          }
        },
        oY = QY => {
          console.error("Screenshot mode: the photo wasn't saved", QY), fY(YY(QY instanceof JZ.e ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, pY.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, pY.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, pY.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), lY > 0 && (0, pY.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, lY), (0, pY.jsx)(LH.c, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": YY("screenshotMode:back"),
          onClick: JZ.i,
          children: (0, pY.jsx)(WY.e, {
            name: "arrow-left"
          })
        }), (0, pY.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": YY("screenshotMode:takePhoto"),
          "aria-busy": QY,
          onClick: () => {
            (async () => {
              if (!QY) {
                bY(!0), fY(null);
                try {
                  const YY = await (0, JZ.j)();
                  vY((YY => YY + 1)), CY(await (0, Yf.i)(YY), YY)
                } catch (YY) {
                  oY(YY)
                } finally {
                  bY(!1)
                }
              }
            })()
          },
          children: (0, pY.jsx)(WY.e, {
            name: "camera-alt"
          })
        }), null !== qY ? (0, pY.jsx)(LH.c, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: qY
        }) : VY.length > 0 && (0, pY.jsxs)(LH.c, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (ZY.current) return;
            ZY.current = !0;
            const [YY] = bf;
            Hf(bf.slice(1));
            const QY = QY => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", QY), (0, kZ.b)(YY, YY.name), CY("saved", YY)
            };
            (0, Yf.l)(YY).then((bY => {
              "needsTap" === bY ? QY(bY) : CY(bY, YY)
            }), QY).catch(oY).finally((() => {
              ZY.current = !1
            }))
          },
          children: [(0, pY.jsx)(WY.e, {
            name: "image"
          }), YY("screenshotMode:savePhoto"), VY.length > 1 && ` (${VY.length})`]
        })]
      })
    }
    var Bf = bY(7435),
      Vf = bY(7507);
    const yf = (0, HY.forwardRef)((function(YY, QY) {
        let {
          text: bY,
          className: lY,
          children: HY
        } = YY;
        return bY.hasText ? (0, pY.jsx)("div", {
          ref: QY,
          className: qY()("HudTextPanel", lY, {
            NoBackground: !bY.showBackground
          }),
          children: null !== HY && void 0 !== HY ? HY : (0, pY.jsx)(yY.b, {
            text: bY.content
          })
        }) : null
      })),
      pf = (0, HY.memo)((function() {
        const YY = (0, AY.m)("middleTextTop"),
          [QY, bY] = (0, HY.useState)(null),
          lY = (0, Ov.J)(QY);
        return YY.hasText ? (0, pY.jsx)("div", {
          className: qY()("MiddleTextTopContainer", {
            MiddleTextTopBelow: lY
          }),
          children: (0, pY.jsx)(yf, {
            ref: bY,
            className: "MiddleTextTop",
            text: YY
          })
        }) : null
      })),
      Zf = (0, HY.memo)((function() {
        const YY = (0, AY.d)();
        return (0, pY.jsx)(pY.Fragment, {
          children: YY.map(((YY, QY) => (0, pY.jsx)(yf, {
            className: "HeaderChip",
            text: YY
          }, QY)))
        })
      }));
    var ff = bY(753),
      Cf = bY(6770);
    const of = (0, HY.memo)((function() {
      const {
        t: YY
      } = (0, mY.B)(), [QY, bY] = (0, HY.useState)(!1), lY = (0, HY.useRef)(!1), vY = function(YY) {
        let {
          gameNameWithVariation: QY,
          lobbyName: bY
        } = YY;
        if ((0, ff.m)(QY)) return "customGame";
        if ((0, RB.x)(bY)) return "lobby";
        return null
      }((0, TY.k)("connectedGame"));
      if (!vY || QY) return null;
      const qY = Cf.b[vY];
      return (0, pY.jsx)(OY.g, {
        tooltipInner: (0, pY.jsx)("div", {
          children: YY(qY.reportButtonTooltip)
        }),
        children: (0, pY.jsx)("div", {
          children: (0, pY.jsx)(PH.V, {
            onClick: () => {
              lY.current || (lY.current = !0, (0, Cf.d)(qY).then((YY => {
                null !== YY && void 0 !== YY && YY.selectedPolicyId && (oY.gameBridge.send("reportLobbyOrGame", {
                  target: vY,
                  policy: YY.selectedPolicyId,
                  details: YY.uB
                }), bY(!0))
              })).finally((() => {
                lY.current = !1
              })))
            }
          })
        })
      })
    }));
    var Ff = bY(11907),
      xf = bY(41988),
      Kf = bY(38686),
      ef = bY(41990),
      Df = bY(38313),
      Gf = bY(3848),
      Af = bY(3267),
      Lf = bY(3310),
      mf = bY.n(Lf);
    const Pf = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      rf = "EV_boolean",
      jf = "EV_double",
      hf = "EV_string",
      wf = "EV_doubleArr",
      df = "EV_armour",
      gf = "EV_other",
      zf = "EV_cosmetics",
      uf = "OEV_boolean",
      Of = "OEV_int",
      Wf = "OEV_double",
      tf = "OEV_string",
      Ef = "OEV_stringArr",
      Uf = "OEV_meshScaling",
      Nf = "IV_int",
      If = "IV_string",
      sf = "IV_doubleArr",
      nf = "IV_double",
      Mf = "HV_int",
      af = "HV_slots",
      Xf = "EnvV_string",
      Tf = "EnvV_double",
      Rf = "EnvV_doubleArr",
      Sf = "EnvV_boolean",
      Jf = {
        type: hf,
        name: hf,
        position: wf,
        rotation: wf,
        scale: jf,
        speed: jf,
        jumping: rf,
        crouching: rf,
        cameraPitch: jf,
        armSwinging: rf,
        heldItemName: hf,
        heldItemEnchantmentTier: hf,
        pose: hf,
        followingEId: hf,
        ridingVehicleEId: hf,
        leaderboardTop: hf,
        meshKind: hf,
        meshOpts: hf,
        followingOffset: wf,
        shouldMatchFollowingEntityRotation: rf,
        meshOffset: wf,
        baseRenderHeading: jf,
        armour: df,
        JZ: gf,
        playerCustomisations: zf,
        variation: hf,
        metaInfo: hf,
        soundName: hf,
        volume: jf,
        refDistance: jf,
        maxHearDist: jf,
        rate: jf,
        aiState: hf,
        meshAttachments: hf,
        meshParticleSystems: hf
      },
      kf = {
        opacity: Wf,
        zIndex: Of,
        overlayColour: tf,
        canSee: uf,
        meshScaling: Uf,
        nameTagInfo: tf,
        multilineTextBox: tf,
        hasPriorityNametag: uf,
        ranks: Ef,
        nameColour: tf,
        _isAlive: uf,
        _invisibleEffect: uf,
        _invincible: uf,
        killfeedColour: tf,
        hideNameSeed: Of,
        _glowingEffect: uf,
        lockHeadToBody: uf
      },
      YC = {
        itemName: If,
        amount: Nf,
        position: sf,
        size: nf,
        attributes: If
      },
      QC = {
        skyBox: Xf,
        fogColourOverride: Xf,
        fogChunkDistanceOverride: Tf,
        cameraTint: Rf,
        fogOnSkybox: Sf,
        fogBlockDistanceOverride: Tf
      },
      bC = {
        type: "array",
        items: "double"
      },
      lC = {
        type: "array",
        items: "int"
      },
      HC = {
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
      vC = {
        type: "map",
        values: bC
      };

    function qC(YY, QY) {
      return {
        type: "record",
        name: YY,
        fields: [{
          name: "x",
          type: QY
        }]
      }
    }
    const BC = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", qC(uf, "boolean"), qC(Of, "int"), qC(Wf, "double"), qC(tf, "string"), qC(Ef, {
              type: "array",
              items: "string"
            }), qC(Uf, vC)]
          }]
        }
      },
      VC = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", qC(rf, "boolean"), qC(jf, "double"), qC(hf, "string"), qC(wf, bC), qC(df, HC), qC(gf, BC), qC(zf, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      yC = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", qC(Nf, "int"), qC(If, "string"), qC(nf, "double"), qC(sf, bC)]
          }]
        }
      },
      pC = {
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
      ZC = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", qC(Mf, "int"), qC(af, pC)]
        }]
      },
      fC = {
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
      CC = {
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
      oC = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", qC(Xf, "string"), qC(Tf, "double"), qC(Rf, bC), qC(Sf, "boolean")]
          }]
        }
      },
      FC = [{
        name: "kZ",
        type: "record",
        fields: [{
          name: "pos",
          type: lC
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
          type: lC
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
      xC = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "zY",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "OY",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "WY",
              type: ["null", "string", bC],
              default: null
            }, {
              name: "tY",
              type: ["null", "double"],
              default: null
            }, {
              name: "EY",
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
          name: "wv",
          type: "string"
        }, {
          name: "dv",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "gv",
          type: "double"
        }, {
          name: "zv",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "xH",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: bC
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "kH",
          type: "string"
        }, {
          name: "CH",
          type: ["null", "double"],
          default: null
        }, {
          name: "oH",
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
          name: "dY",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "gY",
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
      KC = [{
        name: "position",
        type: bC
      }, {
        name: "direction",
        type: bC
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

    function eC() {
      const YY = [{
        name: "entities",
        type: {
          type: "map",
          values: VC
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: yC
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: KC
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
              items: ZC
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", fC],
        default: null
      }];
      return YY.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "kH",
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
      }), YY.push({
        name: "uiElements",
        type: CC
      }, {
        name: "environment",
        type: oC
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: FC
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: xC
        }
      }), YY
    }
    const DC = {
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
                name: "AZ",
                type: "int"
              }, {
                name: "position",
                type: bC
              }, {
                name: "direction",
                type: bC
              }, {
                name: "easing",
                type: bC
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
    let GC;

    function AC(YY) {
      if (9 === YY) return GC ??= (QY = [{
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
            name: "Yf",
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
              type: lC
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
            fields: eC()
          }
        }
      }, DC], mf().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: QY
      }, {
        qZ: Object.create(null)
      })), GC;
      var QY
    }
    var LC = bY(5593);
    let mC, PC, rC, jC;
    const cC = 12;
    var hC, wC;
    const dC = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, !1, null, 18, 3, 127, 128, 2, 16, 134, 4, !0, 135, 136, 15, 10, 5, 11, 9, void 0];

    function gC(YY) {
      return typeof hC[YY] === dC[5] ? hC[YY] = function(YY) {
        var QY, bY, lY, HY, vY, qY, BY;
        for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
          var VY = 'd`2:4)x;apztmK|+oLW<>8uf5$F^gUTOi76=@D9J3?1h~(G#l.vbQV!}s]rCqB_E0&Pc/*"N{yS[jwnAR%,HXZekYIM'.indexOf(QY[BY]);
          if (VY !== -dC[1])
            if (qY < dC[0]) qY = VY;
            else {
              uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
              do {
                uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
              } while (vY > dC[9]);
              qY = -dC[1]
            }
        }
        return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
      }(wC[YY]) : hC[YY]
    }

    function zC(YY) {
      return typeof Uo !== dC[5] && Uo ? (new Uo).decode(new No(YY)) : typeof Io !== dC[5] && Io ? Io.from(YY).toString("utf-8") : Mo(YY)
    }

    function iC() {}

    function uC() {
      uC = function() {}
    }
    var OC, WC;
    uC(hC = {}, wC = ["7DXVv[bUiqi*${KJ+m!}1[+<v!hCR+:LJ>Oy7Q_G1L|^T)", "+]Hi:{2@qs;xl#2WP(R!qXA;urWK6$/L=p:", '~FCw:ACfnEbg^9%3Xb%i5H"5W<K/oo!6}(E!m', "Jp~z(wL;~|xpaHU=Z&Mw=[:%~|EGF)}U.mJpdqu@~CTOj:6fuFA4MyC`", "eyN.p*xW=pTr3H=TC|6{_Xr3er_Q<2{9q!zb**:?7Wd7>:L^)!ciL", '>qR.`lyU?_<:XH9DRb~}!wz"S|Pstvx', "@lEQmve6U8bOj^iLc_%a5]+<)", "mGJg;_nG0p1;a:TUz._;#r65TWzbO||", ',|}jb"O;7+Q*v$MglFu}jjQrSL!RYqaFkg(S%7#Z~a', '&/Jp"%drPpO>Bq$gV(0boSd', "M_8;2Vg55K", ".(4v)AsG{>={=|Qg>>fp", "*D1i`X32W+vjWvV=+]T;<_l3H<|DJ|)<`4fg4eM_=pxKIqm<*gG4:l{Go8", "1f4v$NoQwC&.<,A^@!Hi4_vTX!sRT9BUI(}xx{sex", "N1XS;_Q0~|h87{1F4+`[~/nWFLe`)qMU8xE4K}<V/<", "qp*FMH@@Ba3y*5e3t43TG.l3m&}|I5l6`mpnAjs2Lm)6D4]g8Gf!W97]>p", "Axri,7NKc<IaH|/W{D:{?BD#=<", "u3%!dGk*5>L/$Ds1i!*g$]E`", "[snpWjL?;03j&4if", ']&*vW%Qe.+z[soY?,"5x', "`WeN[vPmr_GCTDgTGpNQa6YmLqk%iHTLR(=SYC>5:0t[c,K", "G/w;7N_roPByK%Wgy(4wYNK;I|}Ri^3<+huQ%@t`gCSuJrNOJ&MbdrBK~thL`", 'pWfp2@#K%q^b;9ELq357EJ6@!0CsN9TTFFn;%HKVI|=52%"Wyt[i^HurNK', '4+k4bw{G~L(_k|X^j/GO3RE`MLI]N"@5cy@SfNg2(_gO3^*OpE2', "v3nO!,d", "um0pn}Nb,moA`", "HO(;tlR5a>h||Bf=!mp[26m2y>5", "{sjOR_#ZlWP|F)iU?S>zJEW@I|L*`Da9", '+]NjrVL;(sJ:+|"OMJwSQsc`X<>[HNdh[LHwdl^=4', "|+@wn]W5k>/i3NGF&3px", "Sb#.9#|e]L.jf,.JL!Y.K}rr)0KAOFqU3xn;", "v!*gW]l0h&p[TF^UfS}yjjnW6+Rt?4", "3l);de*U6+_svB&OSCIa^=c`", '*b6i_q"mrL46m^`DHbDz8', "=fz{[S/Gopq", "S//w+_LVKCXu3:s1(>0!,@.<~t!Q`", "=:NQJ!aG^|/y?lNWi3!;@!]=y>I]Z@`LvF:", "/!zbgC*K&]*VJ2", "kgbi&X<;4", "tisp!sM5(Pq.[9Yui]:Uh[6W[s)&P.@9/gqUErReK8UrS.mFk_*49Rd", "E&jNEJbKhs/w2BdWZ6;QBbimm_Y0f|?OkCfp|lIU++aBw50T", "Yg:iT3erx", 'iqvwP%eQq|N4A|"5ub4))VPxpL', "g3qUgR%;R]vyP|BfUpp^QXxT/KW{5:=5s&`", "^FyxR%6WVKW_3^3O=]O!XHL#WqO5q^&5#p2i#wEK|Cww!B@5+x5x", 'l]y!/6>@W<P$]@aO"!epA*4@RE]yu|g=^FZv(B3rtCL^.o^?E3#jW*)*4', 'Lh=iH_lrd8r.S.V=#!fy9#=U%m_Qe$xD;U[)gN55Eq`bPKPL"y*O6=O%WqLD`', "@]KOo_*fLmz>]5qfhN>;xS#?(W", "StEQ>_I=_aQy[:z<Y_T.xV_r)", "fNi[IneQbm_W({!64i2", ';]dbylZ`l8wGO9i5h65T4V(]oWr.B@n37xxO:la"VK9O{Hdhu&(47RI`', ".]jSeQNUg_Tza:&O}&>;v.Wrl+T_V4rflmqwVE&U;", "@b)OH(i57+/Wn%*5MVkg!{j5$r,G3CUfId", "cL&b&lSG`WNw@#OT,O)}4@_x4<", '0lo!b"h#3Ll5E|~<Jf9};@3T>KE.m^euTq6i#Jd1~C]tj^T5l>"NSl.`', "#h:UPGw;WqG|@NY1&!riJE_xD!d/g^FU}fXv$Ct?J0YS+9#J/d", '3xD;/{2rAam}R:eoIbLn@C3Gq&%sf,`f+]cVNv"GkKJ;sC*DRs4vVrLKrt', "xh9;1[P58K", "Z|@S#bVfP<N=_KyO}]Li$3E#4", 'R"ra3/);Btg68{2T', "x=0yu*3Qy&>jn${W>`", "*>#47QO=zLpr7lw<}]bS=#KETP^", "q/nyg=R6[L{RTvx5TG?{{l&]M>H+c9oF|GEyS%C?(VL:I4+", '!(5[^C{GNr,EO,g=V]Wi6!UEiW^{6|B=%"F^A}R3]&hO/:', '8Uejin"QQ]$}N|RFMsG.ov4a"05', "i!4S1y8#hL4p4:", "p]5!)@<V+moxO995cDhUsrkA%pZsPKdTDl=StH>e5r={tH|", "k6*So@d", '.(MU2G7;t_22:"]=[sjN~EwblVT|g#Wg!/3pnv2WzL', "+xwFQXH=,!CC<|)OR:^{)AT@nEl8b|@DgNugalp?=<J", "oN|j(D<?}r?", ")UzbpAmr2!7:{^T=%d", "G/$T8N9raKd/;+aDT3spW", "GhQU(b;*dPtrO|49M:57F", "__9p9/kURW", "2pan%_U]b!8z9BP@rF$!2{t%`pO|`", "^6)}sXc])", "S/w4URh]r&3|Q^Iueb}j$Ce6BaTA055=/(,aPV*f;}5{RlWgq|QV:_HU*!V", "mGzb~[aeCt+_YHBLkg:)N_s29K*y6BBLNpbUwl]`", '{!O4@!]#++YmYNCf?/GQn("m7W/i3:', "+p}.F38<GC7L.qW3_6|OQ,b=~&z[&{SFE|#jXv?Kb!2xd:_=DLWiUCU]0+v_`", ')!NgV,Sr^>A"c|0fWmQz(=]`|E~jilW>', 'R".xRNU;yrWl9$v3gU!OIyd', "CDri}ANE++tlWBN9q>Pb^ZU;l+C.!K%3|`", '4PSw?Bz"H]`bzDa<2hc)N6xr?&c"aHOf^UbwmS@2', '2mR.m_rr:!VyN"m<x/7^Wv/x$|E;E"<?=UmSvsxaC|m[T,OU1fOjC{HK;', "Q6!gi3/rM_|f^|lJg+tw(.~5OE;bY#z>KNKj+%6Tx", "WGW{1,@r;r,c8DzF", "KNJpX*L`r&>lR^05,lLiPqE=<]~Qb,2LQN(z7ywb&pw`~H4W&l0.>", "&f#yrGkUQ]afg^dL;G[UaAW@M|", "n$Yy5H+?`P&yr|)OC3:U.J7]t>{gO,5=O`", "r!jVe*$=Pq..i:I6^FCaW", "{OlxE6Rx><K>xD`LoG]igH+<(PAcpD$fP(lpcV[U(VI)(o0f]NL!2%<**K", "Qx_;|v;`", "i!U;2l+?e<J", 'd+egVJ?<6m;>8o)5rNbzPl"WAa@', "M(pxZClGU_5^$o.F;Fz^3y{mjs^zgH:W", "7]i!]qE#;0UO~N)O~64SkQxQ?L!EaN%3@D57pld", "XlTpA}1Ge09L[FC1w_%idSx17q@g(o*O~/Ln/loahL8}_K*WGb~}fC>2", "@DSbN_U*dW]yr|x5LENy#.ZZEEYSKo]USf1[>*Zfiq[iTB/5%&p{fH7;:", 'ox[VUQbU$>RG:"OU?>Pa<', 'KmK;*AEb"rzBw{}UQlF{?/0r]rgKY:', ":FhwJ/G0!r5", "EgEQx*&?c<1*d", "pN|O*q5T,m/R8@m<4.[a", "E!G;!{oe&]OC!$(JKi}Q8ZK?RVO*d", "bxZNLQ%*Z<jG)oi@y/{p`}M6PEeU@:&O", "s_9O[%?;>!X+crT59/lx0S//6qYw+:", '3f<{ejt<nWU*"rx$"15Tj90xrt', ')i_O>CY3*rM"]o8^}_vVV[yb&W?', ">Gly]wd", "G]}yfH!3yLKBC9)Ds_qw)*S6]LIG:vBU]d", 'vm.b?#f<iPPyU)/Wa4A4?=yE"0Cs7o7T"poTKjt%js(CJFI=WD>U{l(</p', "&b.xden680Eyb^C1LiG4pqV`pr9LAFGFIbA4+N41qCp&AF`LA||;", 'tD2{3[ua5Kx&!D059xL^E}Fa>Kci.4v^p//}UN"x4!bEaNif]d', "IgDzBry?urz{~lz$g!:S5]g5x<2DBl_T!FSb_qbK#P1zTB]fixtU#bg2d8", "QxW{7B8VjV:oY#1Ff&QO4q?](V35B4", "b6d!L_max<PWTBTLV>cUaq?KtC9", "s:L!lX|2", ")5On^DX6", "l[/_/Hx6", "Jajy9p7B", "tS#4p]!2", "f}<@f5je", "$|b,VwOe", '~LF",', ":d!rGEb~", "H/yg5.$3", '""D8B', ";}d|rd@e", "JFvoR3?Z", "WOSrozDe", "Jzx@.`ne", "&0Q#C", "*@P}", "m@fk5i|c", "W0!M", "KHe0%Fuc", "?@6nO<pc", "0Hbc", "Q!qay)J2", 'vUm"&.y8', "HtS/DITz", "Iw)b>Oe#:g&9D@[ETaWBZZ86/|Lx=R[E/v{N/TI_;Hx7l,TwRwmUB", "d?p$ur<9LlyAf=5:vsR/66a4P)J7(!5:A}qjVVQgvuyYINf#oG", "t)Vy/j1s8%", "DR.5~r5G6E", "BJ!6c.kzo!", "02{yLP[@", "Q;cw", ",s^p", "qHV/#=s2", ",C(Sy|2M"]), uC(Eo = function() {
      var YY, QY, bY, lY = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      uC(YY = void 0, QY = []);
      try {
        uC(YY = Object, QY[dC[11]]("".__proto__.constructor.name))
      } catch (No) {}
      YY: for (bY = dC[0]; bY < lY[dC[4]]; bY++) try {
        var HY;
        for (YY = lY[bY](), HY = dC[0]; HY < QY[dC[4]]; HY++)
          if (typeof YY[QY[HY]] === dC[5]) continue YY;
        return YY
      } catch (No) {}
      return YY || this
    }() || {}, Uo = Eo.TextDecoder, No = Eo.Uint8Array, Io = Eo.Sp, so = Eo.String || String, no = Eo.Array || Array, Mo = function() {
      var YY, QY, bY = new no(dC[22]);
      return uC(YY = so[dC[8]] || so.fromCharCode, QY = []),
        function(lY) {
          var HY, vY, qY, BY;
          for (uC(vY = void 0, qY = lY[dC[4]], QY[dC[4]] = dC[0]), BY = dC[0]; BY < qY;) uC(vY = lY[BY++], vY <= dC[21] ? HY = vY : vY <= 223 ? HY = (31 & vY) << dC[7] | lY[BY++] & dC[6] : vY <= 239 ? HY = (vY & dC[30]) << dC[10] | (lY[BY++] & dC[6]) << dC[7] | lY[BY++] & dC[6] : so[dC[8]] ? HY = (vY & dC[9]) << dC[19] | (lY[BY++] & dC[6]) << dC[10] | (lY[BY++] & dC[6]) << dC[7] | lY[BY++] & dC[6] : (HY = dC[6], BY += dC[20]), QY[dC[11]](bY[HY] || (bY[HY] = YY(HY))));
          return QY.join("")
        }
    }()), gC(118) in iC && function() {
      function YY(YY) {
        var QY, bY, lY, HY, vY, qY, BY, VY = 'K6B~ARnS7j>urbFC:kh%dq")O!VEf(8c]?[T`v,NUXIl@aYxGtHy*.9D$=poigZw+1L#;e^3&zP_0J2Qm/|Ms<}{54W';
        for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
          var yY = VY.indexOf(QY[BY]);
          if (yY !== -dC[1])
            if (qY < dC[0]) qY = yY;
            else {
              uC(qY += yY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
              do {
                uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
              } while (vY > dC[9]);
              qY = -dC[1]
            }
        }
        return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
      }

      function QY(QY) {
        return typeof hC[QY] === dC[5] ? hC[QY] = YY(wC[QY]) : hC[QY]
      }

      function bY(YY) {
        const QY = {};
        for (let bY of YY.replace(/[^w]/g, "").toLowerCase()) QY[bY] = QY[bY] + dC[1] || dC[1];
        return QY
      }

      function lY(YY, QY) {
        const bY = buildCharMap(YY),
          lY = buildCharMap(QY);
        for (let HY in bY)
          if (bY[HY] !== lY[HY]) return dC[17];
        return Object.keys(bY).length !== Object.keys(lY).length ? dC[17] : dC[27]
      }

      function HY(YY) {
        return vY(YY) !== 1 / 0
      }

      function vY(YY) {
        if (!YY) return -dC[1];
        const QY = vY(YY.left),
          bY = vY(YY.right),
          lY = Math.abs(QY - bY);
        if (QY === 1 / 0 || bY === 1 / 0 || lY > dC[1]) return 1 / 0;
        return Math.max(QY, bY) + dC[1]
      }
      window[QY(119) + QY(120) + QY(121) + "_"] = {
        buildCharacterMap: bY,
        isAnagrams: lY,
        isBalanced: HY,
        getHeightBalanced: vY
      }
    }(), (() => {
      function YY(YY) {
        return typeof hC[YY] === dC[5] ? hC[YY] = function(YY) {
          var QY, bY, lY, HY, vY, qY, BY;
          for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
            var VY = 'CSeaVUpRiHZEMGWLcKjlQInPs;,uo?v~@Fd<kJ)BY{3/qhD#N:T8m|r`gf*AO_Xt64!x}w"z7$^1.5&]+2yb0(>[9%='.indexOf(QY[BY]);
            if (VY !== -dC[1])
              if (qY < dC[0]) qY = VY;
              else {
                uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                do {
                  uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                } while (vY > dC[9]);
                qY = -dC[1]
              }
          }
          return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
        }(wC[YY]) : hC[YY]
      }
      gC(122);
      const QY = dC[24],
        bY = YY(123) + YY(124) + YY(125),
        lY = [dC[0], dC[1], dC[23], dC[20]].map((YY => {
          function QY(YY) {
            return typeof hC[YY] === dC[5] ? hC[YY] = function(YY) {
              var QY, bY, lY, HY, vY, qY, BY;
              for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
                var VY = 'V~38M47],_;sWLGxow!AzT*/)6[rUjZk(Ddh"&{5$f>cB|C.=q1NygHI0E^RQ?ib2#:vOPKl@u9<}mF`+%paJneSXYt'.indexOf(QY[BY]);
                if (VY !== -dC[1])
                  if (qY < dC[0]) qY = VY;
                  else {
                    uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                    do {
                      uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                    } while (vY > dC[9]);
                    qY = -dC[1]
                  }
              }
              return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
            }(wC[YY]) : hC[YY]
          }
          QY(126) + "w" in iC && function() {
            var YY = function(YY) {
              var QY, bY, lY, HY, vY, qY, BY = dC[0];
              for (uC(QY = {}, bY = dC[0], lY = dC[0], HY = dC[0], vY = YY.length), qY = dC[0]; qY < vY; qY++) {
                var VY;
                for (uC(QY = {}, bY = dC[0], lY = dC[1]), VY = qY + dC[1]; VY < vY; VY++) YY[qY].x !== YY[VY].x || YY[qY].y !== YY[VY].y ? (QY[HY = YY[qY].y === YY[VY].y ? Number.MAX_SAFE_INTEGER : (YY[qY].x - YY[VY].x) / (YY[qY].y - YY[VY].y)] || (QY[HY] = dC[0]), uC(QY[HY]++, bY = Math.max(bY, QY[HY]))) : lY++;
                uC(bY += lY, BY = Math.max(BY, bY))
              }
              return BY
            };
            console.log(YY)
          }();
          let lY = dC[0];
          for (let HY = dC[20]; HY >= dC[0]; HY--) {
            function vY(YY) {
              var QY, bY, lY, HY, vY, qY, BY;
              for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
                var VY = 'uvz`#8)wyH~0&1_"2PsmqlCicM[7]BpRYV<$}Wja*(/hK%Qr|OUbgt{^S3n>ef!A:TLJDFN5;kZG=dE6I49,.ox+?X@'.indexOf(QY[BY]);
                if (VY !== -dC[1])
                  if (qY < dC[0]) qY = VY;
                  else {
                    uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                    do {
                      uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                    } while (vY > dC[9]);
                    qY = -dC[1]
                  }
              }
              return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
            }

            function qY(YY) {
              return typeof hC[YY] === dC[5] ? hC[YY] = vY(wC[YY]) : hC[YY]
            }
            lY = lY << dC[2] | bY[QY(dC[21]) + qY(dC[22])](YY * dC[26] + HY)
          }
          return lY >>> dC[0]
        })),
        HY = (QY, bY) => (YY(129) in iC && function() {
          var YY = function(YY) {
            var QY, bY, lY, HY, vY = YY.length;
            for (uC(QY = [], bY = dC[0]), lY = dC[0]; lY < vY; lY++) QY.push(lY !== dC[0] && YY[lY] > YY[lY - dC[1]] ? QY[lY - dC[1]] + dC[1] : dC[1]);
            for (HY = vY - dC[1]; HY >= dC[0]; HY--) HY !== vY - dC[1] && YY[HY] > YY[HY + dC[1]] && (QY[HY] = Math.max(QY[HY], QY[HY + dC[1]] + dC[1])), bY += QY[HY];
            return bY
          };
          console.log(YY)
        }(), QY << bY | QY >>> 32 - bY),
        vY = (YY, QY, bY, lY, vY) => {
          (function(YY) {
            return typeof hC[YY] === dC[5] ? hC[YY] = function(YY) {
              var QY, bY, lY, HY, vY, qY, BY;
              for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
                var VY = 'rZAYw8y[+oMsQ/<^TtbXpIh",.%c9e&qB>#E(1;SU{=7~}2VFi:_5!|4uW)a]KzLfnCk0Ovx6*3Gd@m`RJl?PDgNHj$'.indexOf(QY[BY]);
                if (VY !== -dC[1])
                  if (qY < dC[0]) qY = VY;
                  else {
                    uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                    do {
                      uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                    } while (vY > dC[9]);
                    qY = -dC[1]
                  }
              }
              return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
            }(wC[YY]) : hC[YY]
          })(130) in iC && function() {
            var YY = function(YY) {
              var QY, bY, lY, HY, vY, qY, BY, VY, yY, pY, ZY = YY.length;
              if (ZY < dC[23]) return dC[0];
              if (uC(QY = Math.max(...YY), bY = Math.min(...YY)), QY === bY) return dC[0];
              for (uC(lY = Array(ZY - dC[1]).fill(Number.MAX_SAFE_INTEGER), HY = Array(ZY - dC[1]).fill(Number.MIN_SAFE_INTEGER), vY = Math.ceil((QY - bY) / (ZY - dC[1])), qY = dC[0]), BY = dC[0]; BY < ZY; BY++) YY[BY] !== bY && YY[BY] !== QY && uC(qY = Math.floor((YY[BY] - bY) / vY), lY[qY] = Math.min(lY[qY], YY[BY]), HY[qY] = Math.max(HY[qY], YY[BY]));
              for (uC(VY = Number.MIN_SAFE_INTEGER, yY = bY), pY = dC[0]; pY < ZY - dC[1]; pY++) lY[pY] === Number.MAX_SAFE_INTEGER && HY[pY] === Number.MIN_SAFE_INTEGER || uC(VY = Math.max(VY, lY[pY] - yY), yY = HY[pY]);
              return VY = Math.max(VY, QY - yY)
            };
            console.log(YY)
          }(), uC(YY[QY] += YY[bY], YY[vY] = HY(YY[vY] ^ YY[QY], dC[24]), YY[lY] += YY[vY], YY[bY] = HY(YY[bY] ^ YY[lY], dC[10]), YY[QY] += YY[bY], YY[vY] = HY(YY[vY] ^ YY[QY], dC[2]), YY[lY] += YY[vY], YY[bY] = HY(YY[bY] ^ YY[lY], dC[9]))
        };
      jC = (bY, HY, qY, BY) => {
        function VY(YY) {
          return typeof hC[YY] === dC[5] ? hC[YY] = function(YY) {
            var QY, bY, lY, HY, vY, qY, BY;
            for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
              var VY = '1ecNMl]5#3}tXhK@o4mZ6P[?D/px%C*9k7($2!|_)TI^`vuy"z+d&w0>={jYHgSrJbWfBERFVGiUqnO:;<8Q~ALs,.a'.indexOf(QY[BY]);
              if (VY !== -dC[1])
                if (qY < dC[0]) qY = VY;
                else {
                  uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                  do {
                    uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                  } while (vY > dC[9]);
                  qY = -dC[1]
                }
            }
            return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
          }(wC[YY]) : hC[YY]
        }
        const yY = new DataView(HY[YY(131)], HY[YY(132) + VY(133)], cC),
          pY = new Uint32Array(QY);
        uC(pY[VY(dC[25])](lY), pY[VY(dC[25])](bY, dC[26]), pY[dC[15]] = yY[VY(dC[28]) + VY(dC[29])](dC[0], dC[27]), pY[dC[16]] = yY[VY(dC[28]) + VY(dC[29])](dC[26], dC[27]), pY[dC[30]] = yY[VY(dC[28]) + VY(dC[29])](dC[2], dC[27]));
        const ZY = new Uint32Array(QY),
          fY = new Uint8Array(ZY[VY(137)]);
        for (let CY = dC[0], oY = qY; CY < BY[VY(138)]; CY += QY * dC[26], oY++) {
          function FY(YY) {
            var QY, bY, lY, HY, vY, qY, BY;
            for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
              var VY = 'u825%>?"[pc;T]KHAoQ+Vb@qO~sR1$0LNa.4id}{w*:_Phm,gy6GJf9t|jDx!<ZI^UXrC&)vFnMEY/#`W=7Bl(kzeS3'.indexOf(QY[BY]);
              if (VY !== -dC[1])
                if (qY < dC[0]) qY = VY;
                else {
                  uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                  do {
                    uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                  } while (vY > dC[9]);
                  qY = -dC[1]
                }
            }
            return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
          }

          function xY(YY) {
            return typeof hC[YY] === dC[5] ? hC[YY] = FY(wC[YY]) : hC[YY]
          }
          uC(pY[dC[10]] = oY, ZY[xY(139)](pY));
          for (let eY = dC[0]; eY < dC[31]; eY++) {
            xY(140), uC(vY(ZY, dC[0], dC[26], dC[2], dC[10]), vY(ZY, dC[1], dC[32], dC[34], dC[15]), vY(ZY, dC[23], dC[7], dC[31], dC[16]), vY(ZY, dC[20], dC[9], dC[33], dC[30]), vY(ZY, dC[0], dC[32], dC[31], dC[30]), vY(ZY, dC[1], dC[7], dC[33], dC[10]), vY(ZY, dC[23], dC[9], dC[2], dC[15]), vY(ZY, dC[20], dC[26], dC[34], dC[16]))
          }
          for (let DY = dC[0]; DY < QY; DY++) {
            xY(141), ZY[DY] += pY[DY]
          }
          const KY = Math[xY(150)](QY * dC[26], BY[xY(151)] - CY);
          for (let GY = dC[0]; GY < KY; GY++) {
            function AY(YY) {
              var QY, bY, lY, HY, vY, qY, BY;
              for (uC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = dC[0], vY = dC[0], qY = -dC[1]), BY = dC[0]; BY < bY; BY++) {
                var VY = 'g$MCQu7~tkA&E@9D)1`BmV(ocqJH"h+sXrUn^x}>{W!YFd2[pewjz#8Sv5y_0L3RK:I.PGZ4=i/6TO]?;%<N|bf*al,'.indexOf(QY[BY]);
                if (VY !== -dC[1])
                  if (qY < dC[0]) qY = VY;
                  else {
                    uC(qY += VY * dC[12], HY |= qY << vY, vY += (qY & dC[13]) > dC[14] ? dC[15] : dC[16]);
                    do {
                      uC(lY.push(HY & dC[3]), HY >>= dC[2], vY -= dC[2])
                    } while (vY > dC[9]);
                    qY = -dC[1]
                  }
              }
              return qY > -dC[1] && lY.push((HY | qY << vY) & dC[3]), zC(lY)
            }

            function LY(YY) {
              return typeof hC[YY] === dC[5] ? hC[YY] = AY(wC[YY]) : hC[YY]
            }
            LY(152), BY[CY + GY] ^= fY[GY]
          }
        }
      }
    })();
    const tC = ["b", 0, 1, 8, 3, "a", 9, 7, "e", 108, 4, 255, "length", "c", "d", 87, "undefined", void 0, 197, 70, 63, 6, "fromCodePoint", 12, "push", 2, 91, 8191, 88, 13, 14, 243, 82, "g", "f", 207, "h", 201, 154, 216, 185, 165, "i", 241, 5, 192, 171, 125, 127, 128, 105, 58, 61, 80, 222, 28, 147, !1, !0, 178, 235, 116, null, 17, 182, 90, 169, 143, 109, 54, 176, 138, 16, 41, 256, 65537, 131, 100, 30, 146];

    function EC(...YY) {
      return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = function(...YY) {
        for (IC(YY[tC[12]] = tC[2], YY[tC[5]] = '>NxFTYZ^=SG(6l#C:of@ry5/B+h]bKgDaR4sUcd{!n)3eQ?I<JW2P81Mp7"0.q9zuvmO,Xi~kVj}$*;[&Ew%_`A|HLt', YY[tC[0]] = "" + (YY[tC[1]] || ""), YY[tC[4]] = YY[tC[0]].length, YY[tC[10]] = [], YY[tC[8]] = tC[1], YY[tC[9]] = tC[1], YY[tC[7]] = -tC[2]), YY[tC[3]] = tC[1]; YY[tC[3]] < YY[tC[4]]; YY[tC[3]]++)
          if (YY[tC[6]] = YY[tC[5]].indexOf(YY[tC[0]][YY[tC[3]]]), YY[tC[6]] !== -tC[2])
            if (YY[tC[7]] < tC[1]) YY[tC[7]] = YY[tC[6]];
            else {
              IC(YY[tC[7]] += YY[tC[6]] * tC[26], YY[tC[8]] |= YY[tC[7]] << YY[tC[9]], YY[tC[9]] += (YY[tC[7]] & tC[27]) > tC[28] ? tC[29] : tC[30]);
              do {
                IC(YY[tC[10]].push(YY[tC[8]] & tC[11]), YY[tC[8]] >>= tC[3], YY[tC[9]] -= tC[3])
              } while (YY[tC[9]] > tC[7]);
              YY[tC[7]] = -tC[2]
            } return YY[tC[7]] > -tC[2] && YY[tC[10]].push((YY[tC[8]] | YY[tC[7]] << YY[tC[9]]) & tC[11]), UC(YY[tC[10]])
      }(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
    }

    function UC(...YY) {
      return YY[tC[12]] = tC[2], typeof Uo !== tC[16] && Uo ? (new Uo).decode(new No(YY[tC[1]])) : typeof Io !== tC[16] && Io ? Io.from(YY[tC[1]]).toString("utf-8") : Mo(YY[tC[1]])
    }

    function NC() {}

    function IC() {
      IC = function() {}
    }
    IC(OC = {}, WC = ["p4g^t$]@81wzB%LKg/:g{1$P81ifiJmoZTQDT4,gdl<THIZ+{SOY@E*N", 'Q!C$g;DKPl;(1JQ](fi^$j:x:7;E"lbgD?[bIzNlgm3^$0Z', 'f25Rmj_".vXi=ULsr?{gpzdfo.?V@]No(/bKV<2/aC,mb~{fIv_D?"3N', "|ipVq[`oHl`W9J>/<DF", 'R2OW.*"ge#3ML<tU:!o1RV]Xw.Xm!]]n!3^$$W!xtoE?E.W!]4KG', '!r;$R;>f>7DvU~7s+a.jA~T=@1Gq3"*{', 'H)OY8w/NmS+"{#l', ',c#^nsBPv1=2hEufIvLZfP&"*p1J5ETB|4^S6W|`c@W', "RFDV]IG=,l=}PF^ce~W2bI>", "d2C1YU.A;f(r8Tagyhx", "{vPMX8V28@", "PD^PHR5AnvSgAX0/Sc[VcVg6#C.s)+Xg|>", "#6|P+PGB*p_p@W:4J2uSK", '"#<17zJIg0(MQkbg7v=ST8ynNfqPPFzgC?FY5`R7?8]]B%ND1#4k.k!x', 'Tm{ZT?pf]0~aFhFo"9L2hPY^Kf(c<]6hh,<1t;/8F66"lU}d;odD&9gx', '",<Z&UWxe89bb]+sz4EZJJGBV#aMN', '_r@a=.+8c"ECeFW]dSa1R;TU>zAiFiMnFJASY8S+}=K]~d9KhvmaR~>', '#.Mb=[$6q#"V}he+41WkaVj!*8lk7qKU=/$Kr', 'MQxK;M_PAuHiN:)d$0t=SMO23rAiT_Rcs.v1`R(}gm"f~hC', ",VlMv[aAv76/BFbKdczT", "f.WK5dtBpl1$xE;h>Jd^,kLN", "^,nZ*W0lMuP&OFf!r7^1xjTB?0yvfYf{Gc!ga,CX)#", 'H){$%9)gJ.dV$<8!@Z)a)sP?V"^q7BFcn~N', "iQf}BI#?Q(jVxYYf<r^$6U?g(vIXM]Bs7>", ";4~SW}p!F", "W15b8_rU@uL86{Tdsh!V[U9fUuB2N", '}/42sVj!#yS1hEfbk<yDN[_"WC{[ilxcX<va+d{sNCe0N', "SapVKVUgazWV]Isfk<BgB!}n:m(FHI7sl?YDz.@sV#R08kDoC?{$w%>", '(3$*0{eBO1mVs#|5"91MPkE^@7IoU]a)%2Na*QEn[=r}[x>c7QgMER>', "Vv9SS74xxSFw}#AnC7pVY4xuRS!$Q:>fM>", 'cS?bX.=fm.^/DxS@z/r*&7#iu6.z"EZ', 'pSN2Jz8s$9p&~#Oo<vog*Q="LoKXNE=fI2TY18LN%..p:FvDM1x', "Czc$yWW!s7*CS<}{mVXM2*P?h#9fLT", "t#`W,88/Al", "}/M$KV7s4S|fM#|:F6pZ),_A}(k&U%Og^a!ZYk|/_7Z:!0J][#$KM8ZioSW", "2FyGIwV^Jm}O3w=f/hZ$;9`K.8e9)c7/[9]jRV>", '2vdbl$Gg1"v&WlVh1<ngSAx&{lvi)q/K6fzSP{S}f6CkN+5b0SuSK&yIT', ".,2j*<Y+P@a9X<>3YK9Ms;@sAla#Ix", "R2~Tu?3N", '$QbjY46"j9UX2](', "c.|$oXhBv6!<.0^Dg?X^YMYzKy_6il+slhTjV.~2^", '=hIPewY+!"**ZhLK:1(KsJ/Ipok5s"TfFh,*i9QN', 'U1n232x"^u(}~%T3}cx', "E2Ja9.pfe9dDyk`s:N", 'P~EawRHP98r[P]v/OQ,KxE="3ooFHF', "y1Y$!s}ND6ui,01!|iN", '{hk1Jz[2J1{^N<_]V0l^9[^l[z)<Fi3{PQsK9_!"+vS<U0mU120=%dhjNS4DN', 'CfW]7_#"oS:[|Fwbtr9^U&Bx`"Z,[#TfK!2=?"%Kk"J&mXtn7~Sa]!ZBR1P', "k0g$E%$jpryD!Iaf(f<V3pPfU7GFH~~dT7bDW2:A?=uf:0RBm2OaTjY8=ln", "d<:2P}&4^uhlsWGr*(XWQ&NnW.2s`TQ]~vq^r~]@w6", 'B2.KU}1gJf+"3wBsa4`DK~}^t#kNmcE!_0%h$j>', 'n7E=Ld8sK9@4o.+bBa2K2c#x9z#c8<L//!$K9jIz>m`j~%}+q0R}qkP"Qy', "*cG}*Et6h0f2eIO+AF;T31zzt#^[!kvoXb]kKPDnY", '&(>Sq_"Bq=va|##r&iS1>kaB}p?9+<nDNj<1g', "g.L=a,|7^u%=bFb)po6Kb%v/e#x}F~mfh1~b5d]Ifz#Gb0t:?,S2x4>", 'S/ejq"xflyj(6]khV(Z^z{LX{lU$N.qU5S1P:jR^1@62&0{d%ita>A>', "o?1D)V/KY", 'wcuZ<"X^w79(V<E{c/9^t%4U?m6cPCifgS4}NEHPR6HupCLbXS9Dgq`N', "J7K$H;_B5u@DM#Tf.!1P+~fu:m1D`T,fFT2as&6x", '5~1b`0k"_1(:r]|ssK*^[X^Nv1H5dJZf/,5DA$%X9f/9|iccD!ng#EiAh#RXN', "jv|J0*#?;Cx}T~7bLrOaFE2^kvcP/h}d>!V2+", "sZKM,ME^joTcc:?hg.1D5", "^jI$D~L^$#p&l_6", '~FlG~U>"uzgDT]YB;vNg7.#U{u0&l_cBRj=1z[8N', 'Vr:R}M#?A"yX(]tbLQ.G%EVny"eXQc0s9/.GM"#x', '(3#$8"#U[C#M;Jynl7H1%7xi?f&86FW!A0xk]`1j:m5r&FRB#~N', "Aij8?&MsRzp([d,d)o>SwP!f`@W&]0P]>.HJZ9<xS9Sq%#x/63E1e}~nKy4", '_ik2SUlnuC$&thb)!h+Ze2D^W1(4k]HsCZ?ba0X^o7ns{h")CzN', "_)Y^#MgU2uc", ";9x}%9gP7vCk.]NB&ruZ", "~QdPiXGU]#6/9X])@2O=tR>", "!cCR$$5UO6.*OdaB1Zhk<J{^>Cov{x", "I1S2HPu?,SU4N", "SJ>16M>", "?3$K7zdfEC(c.%Z+c/o;?czIOuU4>C(hP!qDZAKn}o[TN", "_Q|1|%w4Srg$GxpK$c*~<2Tg+#62ETS", '/v9bQchBX1(,!~I{$,DJ!&A"f1yZY<K/FKc^jdUUo66gHF', "hrlD22TuX@E+m+Z", 'DS&JJ}5?e=`Od"`]*9L2[$j?Hr{$C#").172_d0Xt#', '90{b"?>B<8?XSqN3>?a1_W`nT1Yc>F]b3!qDoUe!Z', "EQoab0MsVvF10du/*+U*yW&42uoX$UZ", "+jnZL%QIay2(RT", "6~5M:%x)zpB<:CDBR<@ji[SN=M9Vh#>cohN}1_Flx.C]/wZ+C7F", "hv!JI,_!}o|O.%`!{c1Mz*,fIfv&[hW4;(>Z", '!<QTT4aU_l6le~=dV0"2ukkZI6', "!h%Yz[(8F6jV2#J]Ev1^i[OKf6;*n:@!O49$wE(n@7eTN", ",2`D{qnlD6H+]W:{,Z?MJJiBf1Zr)+X+cFkSy!aPIC", "],]*SApgKm59LTb)A0=S)V(^P@[.N", "+1ljr%4fT@PbJ<#r.vHZep*N", "?ozV1{(@,u1bswV+g!l^9*?&e9D[{x3d(3oZ", "zo&S*$%`*(/$.kNDwv1S|;F+xC0&Sk!fg.#SvU@N", 'Yf$j,Mxf|r,8_sS{Sf3a/%:"U7Dr0i9UG~_K=WHPpoN,uTQ{//0a^ANXW.1+N', "}c2aB77zXll4y.J!M~2Gk.pA:m]r|hsDH4+gl", '79"*hV9g79jJ[xtUCzOYjX%laC<V}iKo', "{o&18w@@FS*(&FcD2DA^5!@IJ7]MaIl@nKTG", '7/$WQzTB:SS/R<kfcZXjkM?"^', "K19JR`VlUuh", ".94*%Qbj<m5M`T", "X24a[dF@nrD[WcTf", 'WQ*b(XS+?pmf:CQdSh#$fd9ZN7~5+<6@"Fxkcc]Xb9/[R+4g', "fC$hsI%NSrnP0w8n17=Za~L^^G=/a0N/#z]K3ckPG9rFKk!h2>", 'Pr6G"*tj%SEOk<:]21MVmE{^vfiV<kPb!rdD3wq/af', 'U3/$q"/K5u^"gJ<hq~!S', '%2KP>.igWz+]I#=cH)s*[WTA0(W$Gce@"hBS*<wP.v|E7k+K@N', '_Z|TS9Tfk"n0FwgK|4g^ZjY^q9b[WwzoEcCRg', "WZ6j08@N)vOsLBOU0!*^", "K/TK78:x", "0/IPTOax", "QO9w#k)D", "q2`Cr.!heO/#UX4icJfP++}0$xkEt14i$%zF$cq83[EgVSc212]?P", "fX)be+@h(j8?NDMAVd~P//$7]#r4n0MA?W|K::9qVe86I,NcRS", "n!9w:AWD", "H`9ro`_D", "K/S&]e.;", "_/$N)eDf", "k@^J2Oif", "w>l;", "ZP5k%X*R", ">.6kLfF7", "!vp)LK;R", "L*5kB~3R", "+C|!vA1R", "AHyc!)7", "WPFJ1_8.gv6]3g", "FOYxc3mQuNK)3g", 'u}cl81"mgv=51R', "cH7kephjC#H/9g", "6oJ$?1Tt5kEo2R", "*0XfJ_s,zN6", "Q+PS<+=s", "ewIl/mrs", "9k3v/!7s", "[fQ4wuB9", "%wxAl#6s", "G*(reeQ`1Fo", "*.:FwkMz", "j(~!3X1R", 'ib!Z"mFu', "w~+D", "~~N.BmAu", "mq7Gk", "n~zwHGN", "n~r=1v5u", "_~HD", "IhW0?,ko", "d<HtmHja", "!{E!4H;|!Y", "G4MJBfZo", "gTqc", "u{.ck", "fx7c", "q4s!^nM", "$h1&SKZo"]), IC(Eo = function(...YY) {
      IC(YY[tC[12]] = tC[1], YY[-tC[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], YY[tC[0]] = tC[17], YY[tC[13]] = []);
      try {
        IC(YY[tC[0]] = Object, YY[tC[13]][tC[24]]("".__proto__.constructor.name))
      } catch (WC) {}
      YY: for (YY[tC[14]] = tC[1]; YY[tC[14]] < YY[-tC[15]][tC[12]]; YY[tC[14]]++) try {
        for (YY[tC[0]] = YY[-tC[15]][YY[tC[14]]](), YY[tC[10]] = tC[1]; YY[tC[10]] < YY[tC[13]][tC[12]]; YY[tC[10]]++)
          if (typeof YY[tC[0]][YY[tC[13]][YY[tC[10]]]] === tC[16]) continue YY;
        return YY[tC[0]]
      } catch (WC) {}
      return YY[tC[0]] || this
    }() || {}, Uo = Eo.TextDecoder, No = Eo.Uint8Array, Io = Eo.Sp, so = Eo.String || String, no = Eo.Array || Array, Mo = function(...YY) {
      return IC(YY[tC[12]] = tC[1], YY[tC[13]] = new no(tC[49]), YY[tC[14]] = so[tC[22]] || so.fromCharCode, YY[tC[8]] = []),
        function(...QY) {
          for (IC(QY[tC[12]] = tC[2], QY[tC[2]] = tC[17], QY[tC[19]] = tC[17], QY[tC[13]] = QY[tC[1]][tC[12]], YY[tC[8]][tC[12]] = tC[1]), QY[-tC[18]] = tC[1]; QY[-tC[18]] < QY[tC[13]];) IC(QY[tC[19]] = QY[tC[1]][QY[-tC[18]]++], QY[tC[19]] <= tC[48] ? QY[tC[2]] = QY[tC[19]] : QY[tC[19]] <= 223 ? QY[tC[2]] = (31 & QY[tC[19]]) << tC[21] | QY[tC[1]][QY[-tC[18]]++] & tC[20] : QY[tC[19]] <= 239 ? QY[tC[2]] = (15 & QY[tC[19]]) << tC[23] | (QY[tC[1]][QY[-tC[18]]++] & tC[20]) << tC[21] | QY[tC[1]][QY[-tC[18]]++] & tC[20] : so[tC[22]] ? QY[tC[2]] = (QY[tC[19]] & tC[7]) << 18 | (QY[tC[1]][QY[-tC[18]]++] & tC[20]) << tC[23] | (QY[tC[1]][QY[-tC[18]]++] & tC[20]) << tC[21] | QY[tC[1]][QY[-tC[18]]++] & tC[20] : (QY[tC[2]] = tC[20], QY[-tC[18]] += tC[4]), YY[tC[8]][tC[24]](YY[tC[13]][QY[tC[2]]] || (YY[tC[13]][QY[tC[2]]] = YY[tC[14]](QY[tC[2]]))));
          return YY[tC[8]].join("")
        }
    }()), EC(106) + "5" in NC && function(...YY) {
      YY[tC[12]] = tC[1];
      const QY = require("big-integer");
      IC(YY[tC[5]] = class {
        static randomPrime(...YY) {
          YY[tC[12]] = tC[2];
          const bY = QY.one.shiftLeft(YY[tC[1]] - tC[2]),
            lY = QY.one.shiftLeft(YY[tC[1]]).prev();
          for (; tC[58];) {
            let YY = QY.randBetween(bY, lY);
            if (YY.isProbablePrime(tC[74])) return YY
          }
        }
        static generate(...YY) {
          YY[tC[12]] = tC[2];
          const bY = QY(tC[75]);
          let lY, HY;
          YY[tC[2]] = tC[17];
          do {
            IC(lY = this.randomPrime(YY[tC[1]] / tC[25]), HY = this.randomPrime(YY[tC[1]] / tC[25]), YY[tC[2]] = QY.lcm(lY.prev(), HY.prev()))
          } while (QY.gcd(bY, YY[tC[2]]).notEquals(tC[2]) || lY.minus(HY).abs().shiftRight(YY[tC[1]] / tC[25] - tC[77]).isZero());
          return {
            e: bY,
            n: lY.multiply(HY),
            d: bY.modInv(YY[tC[2]])
          }
        }
        static encrypt(YY, bY, lY) {
          return QY(YY).modPow(lY, bY)
        }
        static decrypt(...YY) {
          return YY[tC[12]] = tC[4], QY(YY[tC[1]]).modPow(YY[tC[2]], YY[tC[25]])
        }
        static encode(...YY) {
          YY[tC[12]] = tC[2];
          const bY = YY[tC[1]].split("").map((YY => YY.charCodeAt())).join("");
          return QY(bY)
        }
        static decode(...YY) {
          YY[tC[12]] = tC[2];
          const QY = YY[tC[1]].toString();
          YY[tC[2]] = "";
          for (let bY = tC[1]; bY < QY.length; bY += tC[25]) {
            let lY = Number(QY.substr(bY, tC[25]));
            lY <= tC[78] ? (YY[tC[2]] += String.fromCharCode(Number(QY.substr(bY, tC[4]))), bY++) : YY[tC[2]] += String.fromCharCode(lY)
          }
          return YY[tC[2]]
        }
      }, module.exports = YY[tC[5]])
    }(), (() => {
      function YY(...YY) {
        return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = function(YY) {
          var QY, bY, lY, HY, vY, qY, BY;
          for (IC(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = tC[1], vY = tC[1], qY = -tC[2]), BY = tC[1]; BY < bY; BY++) {
            var VY = '7CRHgdOT$kM?hQP(E.jt|>~+6qxl{&LGcp,m9_123zwa=i;%UJ@oD`v!4:W0*bN#F}nyX^)f]u<Br[K/5eA"SYs8ZVI'.indexOf(QY[BY]);
            if (VY !== -tC[2])
              if (qY < tC[1]) qY = VY;
              else {
                IC(qY += VY * tC[26], HY |= qY << vY, vY += (qY & tC[27]) > tC[28] ? tC[29] : tC[30]);
                do {
                  IC(lY.push(HY & tC[11]), HY >>= tC[3], vY -= tC[3])
                } while (vY > tC[7]);
                qY = -tC[2]
              }
          }
          return qY > -tC[2] && lY.push((HY | qY << vY) & tC[11]), UC(lY)
        }(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
      } [][tC[12]] = tC[1], EC(107) + "Y" in NC && function(...YY) {
        YY[tC[12]] = tC[1]
      }();
      const QY = tC[6],
        bY = YY(117) + YY(118) + YY(119) + YY(120) + YY(121) + YY(122),
        lY = {
          [tC[6]]: YY(123) + YY(124) + YY(tC[47]) + YY(126) + YY(tC[48]) + YY(tC[49])
        },
        HY = (...QY) => {
          QY[tC[12]] = tC[2];
          const bY = lY[QY[tC[1]]];
          if (!bY) {
            function HY(...YY) {
              for (IC(YY[tC[12]] = tC[2], YY[tC[2]] = '9fsUkeSiYHv<_My"^(t57Ob`J>1F0%[/A,Z2]E|Vaprw:Qgl@n6x$K=C&+*)G3oDBLq.#NhmjWT!4XIPuzR8};?{~cd', YY[-tC[50]] = "" + (YY[tC[1]] || ""), YY[tC[4]] = YY[-tC[50]].length, YY[tC[10]] = [], YY[tC[44]] = tC[1], YY[tC[21]] = tC[1], YY[tC[51]] = -tC[2]), YY[tC[3]] = tC[1]; YY[tC[3]] < YY[tC[4]]; YY[tC[3]]++)
                if (YY[tC[6]] = YY[tC[2]].indexOf(YY[-tC[50]][YY[tC[3]]]), YY[tC[6]] !== -tC[2])
                  if (YY[tC[51]] < tC[1]) YY[tC[51]] = YY[tC[6]];
                  else {
                    IC(YY[tC[51]] += YY[tC[6]] * tC[26], YY[tC[44]] |= YY[tC[51]] << YY[tC[21]], YY[tC[21]] += (YY[tC[51]] & tC[27]) > tC[28] ? tC[29] : tC[30]);
                    do {
                      IC(YY[tC[10]].push(YY[tC[44]] & tC[11]), YY[tC[44]] >>= tC[3], YY[tC[21]] -= tC[3])
                    } while (YY[tC[21]] > tC[7]);
                    YY[tC[51]] = -tC[2]
                  } return YY[tC[51]] > -tC[2] && YY[tC[10]].push((YY[tC[44]] | YY[tC[51]] << YY[tC[21]]) & tC[11]), UC(YY[tC[10]])
            }

            function vY(...YY) {
              return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = HY(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
            }

            function qY(...YY) {
              IC(YY[tC[12]] = tC[1], YY[-tC[21]] = function(...QY) {
                return IC(QY[tC[12]] = tC[2], QY[tC[2]] = []), (QY[tC[1]] === tC[2] || QY[tC[1]] >= tC[10]) && YY[tC[2]](QY[tC[2]], [], QY[tC[1]], tC[1]), QY[tC[2]]
              }, YY[tC[2]] = function(...QY) {
                for (QY[tC[12]] = tC[10], QY[tC[10]] = QY[tC[4]]; QY[tC[10]] < QY[tC[25]]; QY[tC[10]]++) {
                  if (QY[tC[2]].length !== QY[tC[10]]) return;
                  for (QY[-tC[52]] = tC[1]; QY[-tC[52]] < QY[tC[25]]; QY[-tC[52]]++) YY[tC[14]](QY[tC[2]], [QY[tC[10]], QY[-tC[52]]]) && (IC(QY[tC[2]].push([QY[tC[10]], QY[-tC[52]]]), YY[tC[2]](QY[tC[1]], QY[tC[2]], QY[tC[25]], QY[tC[10]] + tC[2])), QY[tC[2]].length === QY[tC[25]] && QY[tC[1]].push(YY[tC[8]](QY[tC[2]])), QY[tC[2]].pop())
                }
              }, YY[tC[8]] = function(...YY) {
                for (IC(YY[tC[12]] = tC[2], YY[tC[2]] = [], YY[-tC[54]] = YY[tC[1]].length), YY[-tC[53]] = tC[1]; YY[-tC[53]] < YY[-tC[54]]; YY[-tC[53]]++)
                  for (YY[tC[2]][YY[-tC[53]]] = "", YY[-tC[55]] = tC[1]; YY[-tC[55]] < YY[-tC[54]]; YY[-tC[55]]++) YY[tC[2]][YY[-tC[53]]] += YY[tC[1]][YY[-tC[53]]][tC[2]] === YY[-tC[55]] ? "Q" : ".";
                return YY[tC[2]]
              }, YY[tC[14]] = function(...YY) {
                for (IC(YY[tC[12]] = tC[25], YY[tC[25]] = YY[tC[1]].length), YY[-tC[56]] = tC[1]; YY[-tC[56]] < YY[tC[25]]; YY[-tC[56]]++) {
                  if (YY[tC[1]][YY[-tC[56]]][tC[1]] === YY[tC[2]][tC[1]] || YY[tC[1]][YY[-tC[56]]][tC[2]] === YY[tC[2]][tC[2]]) return tC[57];
                  if (Math.abs((YY[tC[1]][YY[-tC[56]]][tC[1]] - YY[tC[2]][tC[1]]) / (YY[tC[1]][YY[-tC[56]]][tC[2]] - YY[tC[2]][tC[2]])) === tC[2]) return tC[57]
                }
                return tC[58]
              }, console.log(YY[-tC[21]]))
            }
            throw vY(129) in NC && qY(), new Error(vY(130) + vY(tC[76]) + vY(132) + vY(133) + " v" + QY[tC[1]])
          }
          return [tC[1], tC[2], tC[25], tC[4], tC[10], tC[44], tC[21], tC[7]].map(((...QY) => (QY[tC[12]] = tC[2], parseInt(bY[YY(134)](QY[tC[1]] * tC[3], QY[tC[1]] * tC[3] + tC[3]), tC[72]))))
        };
      IC(mC = YY => (function(...YY) {
        return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = function(...YY) {
          for (IC(YY[tC[12]] = tC[2], YY[tC[5]] = '^z=PStfWH*oM"Q[LAmeYB8rGa{TgR1$KOh<2jU]@(7ly4X.JNu3;b%,:9E!&~sZcvwDin5}xq)06F#+|IkVd/_>`?Cp', YY[tC[25]] = "" + (YY[tC[1]] || ""), YY[-tC[59]] = YY[tC[25]].length, YY[tC[10]] = [], YY[tC[8]] = tC[1], YY[tC[34]] = tC[1], YY[tC[33]] = -tC[2]), YY[tC[36]] = tC[1]; YY[tC[36]] < YY[-tC[59]]; YY[tC[36]]++)
            if (YY[-tC[60]] = YY[tC[5]].indexOf(YY[tC[25]][YY[tC[36]]]), YY[-tC[60]] !== -tC[2])
              if (YY[tC[33]] < tC[1]) YY[tC[33]] = YY[-tC[60]];
              else {
                IC(YY[tC[33]] += YY[-tC[60]] * tC[26], YY[tC[8]] |= YY[tC[33]] << YY[tC[34]], YY[tC[34]] += (YY[tC[33]] & tC[27]) > tC[28] ? tC[29] : tC[30]);
                do {
                  IC(YY[tC[10]].push(YY[tC[8]] & tC[11]), YY[tC[8]] >>= tC[3], YY[tC[34]] -= tC[3])
                } while (YY[tC[34]] > tC[7]);
                YY[tC[33]] = -tC[2]
              } return YY[tC[33]] > -tC[2] && YY[tC[10]].push((YY[tC[8]] | YY[tC[33]] << YY[tC[34]]) & tC[11]), UC(YY[tC[10]])
        }(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
      }(135) in NC && function(...YY) {
        IC(YY[tC[12]] = tC[1], YY[tC[63]] = function(...QY) {
          return IC(QY[tC[12]] = tC[25], QY[tC[61]] = [], QY[-tC[28]] = QY[tC[1]].length, QY[tC[1]].sort(((YY, QY) => YY - QY)), YY[tC[0]](QY[tC[61]], [], tC[1], QY[-tC[28]], QY[tC[1]], QY[tC[2]])), QY[tC[61]]
        }, YY[tC[0]] = function(...QY) {
          if (IC(QY[tC[12]] = tC[21], QY[tC[5]] = tC[62]), !(QY[tC[44]] < tC[1])) {
            if (QY[tC[44]] === tC[1]) return QY[tC[1]].push(QY[tC[2]]);
            for (QY[tC[0]] = QY[tC[25]]; QY[tC[0]] < QY[tC[4]] && !(QY[tC[10]][QY[tC[0]]] > QY[tC[44]]); QY[tC[0]]++) QY[tC[0]] > QY[tC[25]] && QY[tC[10]][QY[tC[0]]] === QY[tC[10]][QY[tC[0]] - tC[2]] || IC(QY[tC[5]] = Array.from(QY[tC[2]]), QY[tC[5]].push(QY[tC[10]][QY[tC[0]]]), YY[tC[0]](QY[tC[1]], QY[tC[5]], QY[tC[0]] + tC[2], QY[tC[4]], QY[tC[10]], QY[tC[44]] - QY[tC[10]][QY[tC[0]]]))
          }
        }, console.log(YY[tC[63]]))
      }(), YY >= QY), PC = (...QY) => {
        function bY(...YY) {
          return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = function(...YY) {
            for (IC(YY[tC[12]] = tC[2], YY[tC[5]] = 'N0u3%,72;.Det+E~J/QUrHCnKI5iXk_Tw(F}Yh]L9"6bcS&BlaAqV8Z[P!Wyg?`O<>{*ms^foj4dG=1M)v|z$R:x@p#', YY[tC[64]] = "" + (YY[tC[1]] || ""), YY[tC[4]] = YY[tC[64]].length, YY[tC[10]] = [], YY[tC[8]] = tC[1], YY[-tC[66]] = tC[1], YY[tC[59]] = -tC[2]), YY[tC[65]] = tC[1]; YY[tC[65]] < YY[tC[4]]; YY[tC[65]]++)
              if (YY[tC[6]] = YY[tC[5]].indexOf(YY[tC[64]][YY[tC[65]]]), YY[tC[6]] !== -tC[2])
                if (YY[tC[59]] < tC[1]) YY[tC[59]] = YY[tC[6]];
                else {
                  IC(YY[tC[59]] += YY[tC[6]] * tC[26], YY[tC[8]] |= YY[tC[59]] << YY[-tC[66]], YY[-tC[66]] += (YY[tC[59]] & tC[27]) > tC[28] ? tC[29] : tC[30]);
                  do {
                    IC(YY[tC[10]].push(YY[tC[8]] & tC[11]), YY[tC[8]] >>= tC[3], YY[-tC[66]] -= tC[3])
                  } while (YY[-tC[66]] > tC[7]);
                  YY[tC[59]] = -tC[2]
                } return YY[tC[59]] > -tC[2] && YY[tC[10]].push((YY[tC[8]] | YY[tC[59]] << YY[-tC[66]]) & tC[11]), UC(YY[tC[10]])
          }(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
        }
        QY[tC[12]] = tC[25];
        const lY = crypto[YY(136) + bY(137) + bY(tC[71])](new Uint8Array(cC)),
          vY = LC[tC[14]][bY(139) + bY(140)](QY[tC[2]], {
            [bY(141)]: tC[2]
          });
        jC(HY(QY[tC[1]]), lY, tC[2], vY);
        const qY = new Uint8Array(cC + vY[bY(142)]);
        return IC(qY[bY(tC[67])](lY), qY[bY(tC[67])](vY, cC)), qY
      }, rC = (...YY) => {
        function QY(...YY) {
          return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = function(...YY) {
            for (IC(YY[tC[12]] = tC[2], YY[-tC[69]] = 'MFoCT7g8|Jcr;.EhlGtUWY*I%Skbu$s!&pz<w6Ri4d`)aq_B]XZx/j#^9Ve1{D~}2Qv:fynmN>APK0?LH,[+3@5"(O=', YY[tC[0]] = "" + (YY[tC[1]] || ""), YY[tC[4]] = YY[tC[0]].length, YY[tC[68]] = [], YY[tC[8]] = tC[1], YY[-tC[70]] = tC[1], YY[tC[33]] = -tC[2]), YY[tC[3]] = tC[1]; YY[tC[3]] < YY[tC[4]]; YY[tC[3]]++)
              if (YY[tC[6]] = YY[-tC[69]].indexOf(YY[tC[0]][YY[tC[3]]]), YY[tC[6]] !== -tC[2])
                if (YY[tC[33]] < tC[1]) YY[tC[33]] = YY[tC[6]];
                else {
                  IC(YY[tC[33]] += YY[tC[6]] * tC[26], YY[tC[8]] |= YY[tC[33]] << YY[-tC[70]], YY[-tC[70]] += (YY[tC[33]] & tC[27]) > tC[28] ? tC[29] : tC[30]);
                  do {
                    IC(YY[tC[68]].push(YY[tC[8]] & tC[11]), YY[tC[8]] >>= tC[3], YY[-tC[70]] -= tC[3])
                  } while (YY[-tC[70]] > tC[7]);
                  YY[tC[33]] = -tC[2]
                } return YY[tC[33]] > -tC[2] && YY[tC[68]].push((YY[tC[8]] | YY[tC[33]] << YY[-tC[70]]) & tC[11]), UC(YY[tC[68]])
          }(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
        }
        if (YY[tC[12]] = tC[25], YY[tC[2]][QY(144)] < cC) {
          function qY(...YY) {
            for (IC(YY[tC[12]] = tC[2], YY[tC[5]] = '8arcbDtZXKCBL9p*mQ+j!~xl.qs,`[Ah;w&)e=Pn%$v_?T4G@1}WJo]Hg>yu02<i#IFO:z3Mk|{5NUV"E^f6RY7(dS/', YY[-tC[37]] = "" + (YY[tC[1]] || ""), YY[tC[13]] = YY[-tC[37]].length, YY[tC[14]] = [], YY[tC[44]] = tC[1], YY[tC[71]] = tC[1], YY[tC[73]] = -tC[2]), YY[tC[3]] = tC[1]; YY[tC[3]] < YY[tC[13]]; YY[tC[3]]++)
              if (YY[-tC[72]] = YY[tC[5]].indexOf(YY[-tC[37]][YY[tC[3]]]), YY[-tC[72]] !== -tC[2])
                if (YY[tC[73]] < tC[1]) YY[tC[73]] = YY[-tC[72]];
                else {
                  IC(YY[tC[73]] += YY[-tC[72]] * tC[26], YY[tC[44]] |= YY[tC[73]] << YY[tC[71]], YY[tC[71]] += (YY[tC[73]] & tC[27]) > tC[28] ? tC[29] : tC[30]);
                  do {
                    IC(YY[tC[14]].push(YY[tC[44]] & tC[11]), YY[tC[44]] >>= tC[3], YY[tC[71]] -= tC[3])
                  } while (YY[tC[71]] > tC[7]);
                  YY[tC[73]] = -tC[2]
                } return YY[tC[73]] > -tC[2] && YY[tC[14]].push((YY[tC[44]] | YY[tC[73]] << YY[tC[71]]) & tC[11]), UC(YY[tC[14]])
          }

          function BY(...YY) {
            return YY[tC[12]] = tC[2], typeof OC[YY[tC[1]]] === tC[16] ? OC[YY[tC[1]]] = qY(WC[YY[tC[1]]]) : OC[YY[tC[1]]]
          }

          function VY(...YY) {
            YY[tC[12]] = tC[1];
            const QY = require("big-integer");
            IC(YY[tC[0]] = class {
              static randomPrime(...YY) {
                YY[tC[12]] = tC[2];
                const bY = QY.one.shiftLeft(YY[tC[1]] - tC[2]),
                  lY = QY.one.shiftLeft(YY[tC[1]]).prev();
                for (; tC[58];) {
                  let YY = QY.randBetween(bY, lY);
                  if (YY.isProbablePrime(tC[74])) return YY
                }
              }
              static generate(...YY) {
                YY[tC[12]] = tC[2];
                const bY = QY(tC[75]);
                let lY, HY;
                YY[tC[76]] = tC[17];
                do {
                  IC(lY = this.randomPrime(YY[tC[1]] / tC[25]), HY = this.randomPrime(YY[tC[1]] / tC[25]), YY[tC[76]] = QY.lcm(lY.prev(), HY.prev()))
                } while (QY.gcd(bY, YY[tC[76]]).notEquals(tC[2]) || lY.minus(HY).abs().shiftRight(YY[tC[1]] / tC[25] - tC[77]).isZero());
                return {
                  e: bY,
                  n: lY.multiply(HY),
                  d: bY.modInv(YY[tC[76]])
                }
              }
              static encrypt(...YY) {
                return YY[tC[12]] = tC[4], QY(YY[tC[1]]).modPow(YY[tC[25]], YY[tC[2]])
              }
              static decrypt(...YY) {
                return YY[tC[12]] = tC[4], QY(YY[tC[1]]).modPow(YY[tC[2]], YY[tC[25]])
              }
              static encode(...YY) {
                YY[tC[12]] = tC[2];
                const bY = YY[tC[1]].split("").map((YY => YY.charCodeAt())).join("");
                return QY(bY)
              }
              static decode(...YY) {
                YY[tC[12]] = tC[2];
                const QY = YY[tC[1]].toString();
                YY[tC[5]] = "";
                for (let bY = tC[1]; bY < QY.length; bY += tC[25]) {
                  let lY = Number(QY.substr(bY, tC[25]));
                  lY <= tC[78] ? (YY[tC[5]] += String.fromCharCode(Number(QY.substr(bY, tC[4]))), bY++) : YY[tC[5]] += String.fromCharCode(lY)
                }
                return YY[tC[5]]
              }
            }, module.exports = YY[tC[0]])
          }
          throw BY(145) + "P" in NC && VY(), new Error(bY)
        }
        const lY = new Uint8Array(YY[tC[2]][QY(tC[79])](cC));
        jC(HY(YY[tC[1]]), YY[tC[2]][QY(tC[79])](tC[1], cC), tC[2], lY);
        const vY = new(LC[tC[14]][QY(tC[56]) + tC[8]])({
          [QY(148)]: tC[58]
        });
        if (vY[QY(149)](lY), vY[QY(150)] || !vY[QY(151)]) throw new Error(bY);
        return vY[QY(152)]
      })
    })();
    var sC = bY(41999);
    let nC;
    var MC, aC;
    const XC = [1, 2, 0, 154, 3, "i", 229, "e", 217, 4, 8, 255, "length", 68, 6, "a", "undefined", void 0, "d", 204, 63, "fromCodePoint", 7, 12, "push", "b", "c", 87, 144, 233, 9, 91, "f", 8191, 88, 13, 14, "Sp", 107, 108, null, 168, 92, 216, 61, "g", 5, 103, 104, 105, 106, 111, "version"];

    function TC(...YY) {
      return YY[XC[12]] = XC[0], typeof MC[YY[XC[2]]] === XC[16] ? MC[YY[XC[2]]] = function(...YY) {
        for (JC(YY[XC[12]] = XC[0], YY[XC[0]] = '5SlEFPGNmaYVRZtJhy_D`]~@2TU4{cun3/o6<!ig+[Kbe=p?Xv#O1)^x$78"9>krz(QsIABCw*0&Lf}W%HjM,.q;:|d', YY[XC[1]] = "" + (YY[XC[2]] || ""), YY[XC[4]] = YY[XC[1]].length, YY[XC[9]] = [], YY[XC[7]] = XC[2], YY[-XC[8]] = XC[2], YY[-XC[6]] = -XC[0]), YY[XC[3]] = XC[2]; YY[XC[3]] < YY[XC[4]]; YY[XC[3]]++)
          if (YY[XC[5]] = YY[XC[0]].indexOf(YY[XC[1]][YY[XC[3]]]), YY[XC[5]] !== -XC[0])
            if (YY[-XC[6]] < XC[2]) YY[-XC[6]] = YY[XC[5]];
            else {
              JC(YY[-XC[6]] += YY[XC[5]] * XC[31], YY[XC[7]] |= YY[-XC[6]] << YY[-XC[8]], YY[-XC[8]] += (YY[-XC[6]] & XC[33]) > XC[34] ? XC[35] : XC[36]);
              do {
                JC(YY[XC[9]].push(YY[XC[7]] & XC[11]), YY[XC[7]] >>= XC[10], YY[-XC[8]] -= XC[10])
              } while (YY[-XC[8]] > XC[22]);
              YY[-XC[6]] = -XC[0]
            } return YY[-XC[6]] > -XC[0] && YY[XC[9]].push((YY[XC[7]] | YY[-XC[6]] << YY[-XC[8]]) & XC[11]), RC(YY[XC[9]])
      }(aC[YY[XC[2]]]) : MC[YY[XC[2]]]
    }

    function RC(YY) {
      return typeof Uo !== XC[16] && Uo ? (new Uo).decode(new No(YY)) : typeof Io !== XC[16] && Io ? Io.from(YY).toString("utf-8") : Mo(YY)
    }

    function SC() {}

    function JC() {
      JC = function() {}
    }

    function kC(YY) {
      const QY = [];
      for (const bY of Object.keys(YY)) {
        const lY = YY[bY];
        for (const YY of Object.keys(lY)) QY.push({
          kH: bY,
          name: YY,
          ...lY[YY]
        })
      }
      return QY
    }
    JC(MC = {}, aC = ["$C[^yAil", ':(ef|.j11Dz]>w^{8(4Y<.2%4"ztE#n@t3l', '+C1YZLwu39X2JU[n=7w*w<r?rr3AqTW4oc{c~CAN8"v', "2@&P[*9ulJ(_(X3K[OWvQwK1:`A{Shm", "+0.#O8`mJr~ZqvBT.5", "6Xh4~7doN", ";O?GhLN)PZw63Mqh|En{rpp%9tw%2h9KRva4brq0Uk}~GP.4h^cF", '({2/3CQ%a(s"H2U<w"Z0h10p+y0s,E', "}OtNj/]DXaS}plt", "TIsmK&M[Wr~Ws4pUBGqFZ<;@7k&m*2V", '/RcxpriRb`#"Pwu2^O{N', '^78f<"58X9oo}Aegu9}Nl9C[K()6qH1+|)x{yxt2P', "g(;GX8|WtQ_w:2D+#X>L%7&[gz#nL4bD", "#`/GbO%8rmh`%Jl<i9,fJ#R2>m!LS9U{Rr1cw#u%G", "Da?vQw~p&`dT(<z2QyY47wi1BD+", "[@a}6.G8QJ&fEg>c^O(G/6=Dn9QBolVUAOE", 'CO.NmW.6&y/AV#<ik"NaYX2m67Zw5', 'K(#4CWANi8)n6lD{$CcNWx~<"m0*!h|6kIOY', "LouLPoF<9$bnpT!!RR%v8wN;oRDoEjY", ",=uL#&vDh_p1,?T6b7~LBohl|8H_PXt", 'A^83Vx+_Qr4o#!VTR7tnl9c)37%r"jnKByEP', "7a5axg#pFD!", 'PIJaN<Umc"Y`S', "WkU3<I~mBZ!Af<q~tUJ1YXF_vRB~OBfgE9$O(,8IPD1NiZEbqo10Hkk_(a", "Vc4fOB0os^vv?BYU4c[O(XqodV&fzX][#U83!$vD1DAJ4to2a7cnU", '56auDH%2.Z6]+48[tp>N)wg?L$nw2"HgwECF', '?``0&MYu"`j~72<!jO2466vZX]!A,<lupo030HhlT8A_kvu<fGB{ijUl', '7O"YF0t2*k;rPwtU."2uB)$q%991(FV`*(2&:Mn76D=NWlucDpE', "56SGN<0Grr|fJJ+nt7McT", 'fV@/2}=7eVV&.vn!ME)NXrlm2Zo21MLi|"Ine6W[krk$bl', "iXWFG9V[Faxnf2j{mFDw_M08AD5(HF", "oc>Nu>SDz7H~y<*D67^axWPDv^44`M{<1^J}v,JNJQNIS", "B!lw/v5", "T@vG2M!ZN", "v!CvG)nc}$^", 'ZU"f_k=?`^(%bj2KFITGOv5uW_O', "yUD3?fkuT`]A9F7o)Rm^q/++P", 'nE5^c%WNu"8Ff<o<P6SO!?KlE9F`?Bt`paBC=rs@K(AJt>wigGf0v!5', "XG.NK^p8N", "4+GL}HbNyauZ&iG", "!bxaa<<RmxRWriFibbwGo}l_6D", "LkCv98cc3rTXoP", 'X`@{[&Bue)]WSP`[IX@^IXul"tiNO8mU^aZN/CY2P^cWTP', "BO(^D#1+Kk}Bxt(!", "~pOce>H6)8eLc!ETzo@vxrx?pm=F<En23^~/~+z0FznoJUKU/7,0Ofg?%RO", 'X7*m#v|y_DEo4tETuI73O&v6"mtwkBUcNU$^c*Klx86wL25b', '2(?^w<Qp&m327wncNCVYSp>S9y[%X?.{U3"3]', "r+>0qAy6Ea9FtP}gPv8cdi$I:8`xUvvg", 'I=rFqC5u0k|f.2(KYpXGC0MSR"[E[hmiD3EfPXouc_+XY>^+AK/^ax5', "mU5ue>wR6^[Yah:[Zv$*q#$l", "zk5aP<:+&y4", "=nZx$9XuGZz6ywmDBy03=v!A5Q>_[h!u/buxh0kG#7K", '1CaGN<m228yw;JX40"|^u+RpJJV4mgu2)=S47O;S^ZL3lP', '29J^T+I2C8s"aXOokX{NHC_z<^_Wi>eD!ENLW7HNGZ44S', "#`*Gz0PSGDqs=h/<L$~n%Mn6JJGj2CdKA!rL0AMSE", 'D7fUYAt8<aPO+4o!5^Z02"{<WRq_mCT[]75aB)I8DR7va<t', 'CXTuE0MZ>_5CmC$oQXy^{+lu"VyX4l', "NR#O~CETE", '""i{n6,R?rXAJ?R`;"2uGHKl', ")EfnqA7?&`UGGP", ";oi{b$)@2(ck)wQ!|y1cwkU1CZDW*T%UCV+^#&CZFZ6W8>?U", "kXFfijF<8`n4p>Nn", "^=bfh7D)h77", '^a|G}<oR3JcA;MFnZ3;vb$N[""Z8:J?+O7,fo>F8%9Nu3?Sy', "RJ<Yd^wp(^mwRE", "1Ui1u.%Rb$Zy:J0ih_Gnr81p(_v6{CX+p(S", "dg7G%0B_Vk+y&US2", "O(Ycl<|c}$+y/FU<q=5^_", "~pAUe>8l?m>]S", "~`OmLi0_}VVX:C(!<GJ1Yq/N3amE3Ml<40JL_#5", 'dgjmaq_<;8EOawaD;"YcxpgHM7?{S,Cn<72}(HT&c"@GVi~oxGQO*A_8@z9', '+R.N"8Y2#Je%;E6<s=^N%C0oe"mhP<(2oJzG', '?(^x`M"S', "F3_O*Wu<IagW/!h+HB#O<>aN~zpFzEZ", 'l^n{>wI2?)yoA2wTarDfRA5BS793DU<25^o4qCVrVyYG$"Yi/Jd30X4?Wro', 'd=Xv>wAc?_hE`"Yix(T},MHWF', "G6%aZM#+Yt<LeFwi`GSG8ph2&(uLpthg)Xl", "H{3aIkq00tg*LC4Kxkl", '=!I)Kvt1#aF^$"LUt_6c|.~z?]~X"iEuqTE', 'Ta"3BHgD`ab2S</<JpUO9g4[WRt&0A!!j=hGi%$q="$FN#gT]cl', "aRqCijZr[yfSbl&ihREP^wHNTt", 'HBLU0X}1L$"3KTuy}BL)IxQ2H9$"`E', "{cCF5qi8*8U8st>K7k?1Rx22yrkr3El<xU~N", "sOuF5W02x8OQ<4tg6XnG`AK1tJg", ';OP0Z<PSf_g*"E', 'j"o3Hx0G$Z,~9MHg', '}Gk1^o>SR"v', "~RfNdLQ8L(9_=h(<byeca9[S6z06FJV", "Nv2vKjaAy7[", "BOT&{%?D*(GGRCnc]^3&AoY8?]f32?y`8aaGc>5", "r{@{/IT)S7HP>2uc@aY&IxmuiDff(F<yx5", '!bFc>WG_kV^rUHv4{b;vU+JZ_D8B[h;hHXUwhi?rRk[k6l/<>"hG', "5bL).=<2=m", '$XBa{"5', "CIk{Mkc6O^AfN4s<0(eni*BGF", "3OO0c190(aQB6l3KFJ>Ny", "OCTw8ou2#^Ru5gq~L5", ".G}{2+/7Cz5GBZt", 'n^aGtL<Ri8k]/hmTb+FYd*=D"t`4oP', "OCZxprY_+Z", "Yb]YVM>Z0yq)RJxo}{;{mH<2y_{Yl>76#Ck1.C5", "n+y}j/?Zh_]WFMVU$a~Ff=_<|8X%Z>ygwX;FSXnAm`]Wah&g](l", "GCFxNxtl", "/)EYE", "%MA4qN2P", "tNlY1Z5P", "o4[!L", "tNlYja9P", "b9VQ|", "LK)!gMZA", 'c("daa3A', "&MHsDz2P", "NJ6f", "&M%&#Hw!&V", "&K{!", "J<oiF2MP", "&K_Q"]), JC(Eo = function(...YY) {
      JC(YY[XC[12]] = XC[2], YY[XC[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], YY[XC[13]] = XC[17], YY[XC[14]] = []);
      try {
        JC(YY[XC[13]] = Object, YY[XC[14]][XC[24]]("".__proto__.constructor.name))
      } catch (aC) {}
      YY: for (YY[XC[4]] = XC[2]; YY[XC[4]] < YY[XC[15]][XC[12]]; YY[XC[4]]++) try {
        for (YY[XC[13]] = YY[XC[15]][YY[XC[4]]](), YY[XC[7]] = XC[2]; YY[XC[7]] < YY[XC[14]][XC[12]]; YY[XC[7]]++)
          if (typeof YY[XC[13]][YY[XC[14]][YY[XC[7]]]] === XC[16]) continue YY;
        return YY[XC[13]]
      } catch (aC) {}
      return YY[XC[13]] || this
    }() || {}, Uo = Eo.TextDecoder, No = Eo.Uint8Array, Io = Eo[XC[37]], so = Eo.String || String, no = Eo.Array || Array, Mo = function(...YY) {
      return JC(YY[XC[12]] = XC[2], YY[XC[25]] = new no(128), YY[XC[26]] = so[XC[21]] || so.fromCharCode, YY[XC[1]] = []),
        function(...QY) {
          for (JC(QY[XC[12]] = XC[0], QY[-XC[19]] = XC[17], QY[XC[1]] = XC[17], QY[XC[4]] = QY[XC[2]][XC[12]], YY[XC[1]][XC[12]] = XC[2]), QY[XC[18]] = XC[2]; QY[XC[18]] < QY[XC[4]];) JC(QY[XC[1]] = QY[XC[2]][QY[XC[18]]++], QY[XC[1]] <= 127 ? QY[-XC[19]] = QY[XC[1]] : QY[XC[1]] <= 223 ? QY[-XC[19]] = (31 & QY[XC[1]]) << XC[14] | QY[XC[2]][QY[XC[18]]++] & XC[20] : QY[XC[1]] <= 239 ? QY[-XC[19]] = (15 & QY[XC[1]]) << XC[23] | (QY[XC[2]][QY[XC[18]]++] & XC[20]) << XC[14] | QY[XC[2]][QY[XC[18]]++] & XC[20] : so[XC[21]] ? QY[-XC[19]] = (QY[XC[1]] & XC[22]) << 18 | (QY[XC[2]][QY[XC[18]]++] & XC[20]) << XC[23] | (QY[XC[2]][QY[XC[18]]++] & XC[20]) << XC[14] | QY[XC[2]][QY[XC[18]]++] & XC[20] : (QY[-XC[19]] = XC[20], QY[XC[18]] += XC[4]), YY[XC[1]][XC[24]](YY[XC[25]][QY[-XC[19]]] || (YY[XC[25]][QY[-XC[19]]] = YY[XC[26]](QY[-XC[19]]))));
          return YY[XC[1]].join("")
        }
    }()), TC(102) in SC && function(...YY) {
      JC(YY[XC[12]] = XC[2], YY[XC[10]] = function(...QY) {
        return JC(QY[XC[12]] = XC[1], QY[XC[1]] = [], QY[XC[25]] = QY[XC[2]].length, QY[XC[2]].sort(((YY, QY) => YY - QY)), YY[-XC[27]](QY[XC[1]], [], XC[2], QY[XC[25]], QY[XC[2]], QY[XC[0]])), QY[XC[1]]
      }, YY[-XC[27]] = function(QY, bY, lY, HY, vY, qY) {
        var BY, VY = XC[40];
        if (!(qY < XC[2])) {
          if (qY === XC[2]) return QY.push(bY);
          for (BY = lY; BY < HY && !(vY[BY] > qY); BY++) BY > lY && vY[BY] === vY[BY - XC[0]] || JC(VY = Array.from(bY), VY.push(vY[BY]), YY[-XC[27]](QY, VY, BY + XC[0], HY, vY, qY - vY[BY]))
        }
      }, console.log(YY[XC[10]]))
    }(), nC = (...YY) => {
      function QY(...YY) {
        return YY[XC[12]] = XC[0], typeof MC[YY[XC[2]]] === XC[16] ? MC[YY[XC[2]]] = function(...YY) {
          for (JC(YY[XC[12]] = XC[0], YY[XC[0]] = '@APG8g>v!sQSw_%K^0+r9V5e`n|EqL,&YhDTkt?B#*Uc]m23"d6)oa4ZI(R$M.<C7Fjlu/yNXp:{1iz;HOb[=xfJ~W}', YY[XC[25]] = "" + (YY[XC[2]] || ""), YY[XC[29]] = YY[XC[25]].length, YY[XC[9]] = [], YY[XC[7]] = XC[2], YY[XC[32]] = XC[2], YY[-XC[4]] = -XC[0]), YY[-XC[28]] = XC[2]; YY[-XC[28]] < YY[XC[29]]; YY[-XC[28]]++)
            if (YY[XC[30]] = YY[XC[0]].indexOf(YY[XC[25]][YY[-XC[28]]]), YY[XC[30]] !== -XC[0])
              if (YY[-XC[4]] < XC[2]) YY[-XC[4]] = YY[XC[30]];
              else {
                JC(YY[-XC[4]] += YY[XC[30]] * XC[31], YY[XC[7]] |= YY[-XC[4]] << YY[XC[32]], YY[XC[32]] += (YY[-XC[4]] & XC[33]) > XC[34] ? XC[35] : XC[36]);
                do {
                  JC(YY[XC[9]].push(YY[XC[7]] & XC[11]), YY[XC[7]] >>= XC[10], YY[XC[32]] -= XC[10])
                } while (YY[XC[32]] > XC[22]);
                YY[-XC[4]] = -XC[0]
              } return YY[-XC[4]] > -XC[0] && YY[XC[9]].push((YY[XC[7]] | YY[-XC[4]] << YY[XC[32]]) & XC[11]), RC(YY[XC[9]])
        }(aC[YY[XC[2]]]) : MC[YY[XC[2]]]
      }
      YY[XC[12]] = XC[0];
      const bY = Af[XC[37]][QY(XC[47])](YY[XC[2]][QY(XC[48])], YY[XC[2]][QY(XC[49]) + QY(XC[50])], YY[XC[2]][QY(XC[38]) + QY(XC[39])]),
        lY = bY[QY(XC[38]) + QY(XC[39])] >= XC[9] ? bY[QY(109) + QY(110)](XC[2]) : XC[40];
      if (lY === XC[40] || !(0, sC.j)(lY)) {
        function BY(...YY) {
          for (JC(YY[XC[12]] = XC[0], YY[XC[44]] = 'uw`*5!3<fOr{FB[JoD1XxL%.=/P8pMnNdvj0T&|mg;V]9Uy$#?qcH_^AY4K+2b"k7>ZECiI@Qz:6W(h~Ge}RSl,sat)', YY[XC[41]] = "" + (YY[XC[2]] || ""), YY[XC[43]] = YY[XC[41]].length, YY[XC[18]] = [], YY[XC[46]] = XC[2], YY[XC[32]] = XC[2], YY[XC[45]] = -XC[0]), YY[XC[42]] = XC[2]; YY[XC[42]] < YY[XC[43]]; YY[XC[42]]++)
            if (YY[XC[20]] = YY[XC[44]].indexOf(YY[XC[41]][YY[XC[42]]]), YY[XC[20]] !== -XC[0])
              if (YY[XC[45]] < XC[2]) YY[XC[45]] = YY[XC[20]];
              else {
                JC(YY[XC[45]] += YY[XC[20]] * XC[31], YY[XC[46]] |= YY[XC[45]] << YY[XC[32]], YY[XC[32]] += (YY[XC[45]] & XC[33]) > XC[34] ? XC[35] : XC[36]);
                do {
                  JC(YY[XC[18]].push(YY[XC[46]] & XC[11]), YY[XC[46]] >>= XC[10], YY[XC[32]] -= XC[10])
                } while (YY[XC[32]] > XC[22]);
                YY[XC[45]] = -XC[0]
              } return YY[XC[45]] > -XC[0] && YY[XC[18]].push((YY[XC[46]] | YY[XC[45]] << YY[XC[32]]) & XC[11]), RC(YY[XC[18]])
        }

        function VY(...YY) {
          return YY[XC[12]] = XC[0], typeof MC[YY[XC[2]]] === XC[16] ? MC[YY[XC[2]]] = BY(aC[YY[XC[2]]]) : MC[YY[XC[2]]]
        }
        return {
          [QY(XC[51]) + VY(112)]: !1,
          [XC[52]]: lY
        }
      }
      const HY = bY[QY(113)](XC[9]),
        vY = mC(lY) ? rC(lY, HY) : HY,
        qY = Af[XC[37]][QY(XC[47])](vY[QY(XC[48])], vY[QY(XC[49]) + QY(XC[50])], vY[QY(XC[38]) + QY(XC[39])]);
      return {
        [QY(XC[51]) + QY(114)]: !0,
        [XC[52]]: lY,
        [QY(115) + QY(116)]: qY
      }
    };
    class Yo extends Error {
      constructor(YY) {
        super(`Unsupported recording format: header ${null!==YY&&void 0!==YY?YY:"missing"}, reading v${sC.d.join(", v")}`), this.older = void 0, this.older = (0, sC.f)(YY)
      }
    }
    const Qo = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      bo = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Ho = ["itemName", "amount", "position", "size", "attributes"],
      vo = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      qo = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "JZ", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      Bo = ["selectedSlotIndex", "slots"],
      Vo = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function yo(YY) {
      return Af.Sp.from(Uint8Array.from(YY))
    }

    function po(YY) {
      return Array.from(YY)
    }

    function Zo(YY, QY) {
      return {
        [YY]: {
          x: QY
        }
      }
    }

    function fo(YY) {
      if (null === YY || "object" !== typeof YY || Array.isArray(YY)) return YY;
      const QY = Object.keys(YY);
      if (1 !== QY.length) return YY;
      const bY = YY[QY[0]];
      return null !== bY && "object" === typeof bY && !Array.isArray(bY) && "x" in bY ? bY.x : YY
    }

    function Co(YY, QY) {
      return void 0 === QY ? null : Pf.has(YY) ? null === QY ? null : JSON.stringify(QY) : QY
    }

    function oo(YY, QY) {
      return null === QY && Pf.has(YY) ? null : "string" === typeof QY && Pf.has(YY) ? JSON.parse(QY) : QY
    }

    function Fo(YY, QY, bY) {
      return (0, CQ.E)(bY) ? null : Zo(YY, Co(QY, bY))
    }

    function xo(YY, QY) {
      return (0, CQ.E)(QY) ? null : oo(YY, fo(QY))
    }

    function Ko(YY) {
      const QY = {};
      for (const bY in YY) {
        const lY = YY[bY];
        QY[bY] = void 0 === lY ? null : lY
      }
      return QY
    }

    function eo(YY) {
      const QY = {};
      for (const bY in YY) {
        const lY = YY[bY];
        null !== lY && void 0 !== lY && (QY[bY] = lY)
      }
      return QY
    }

    function Do(YY, QY) {
      return Object.prototype.hasOwnProperty.call(YY, QY)
    }

    function Go(YY, QY) {
      const bY = {};
      for (const lY in YY) {
        const HY = YY[lY];
        bY[lY] = QY(HY)
      }
      return bY
    }

    function Ao(YY, QY, bY) {
      const lY = [];
      for (let HY = 0; HY < QY.length; HY++) {
        const vY = QY[HY];
        Do(YY, vY) && lY.push({
          i: HY,
          v: bY(vY, YY[vY])
        })
      }
      return lY
    }

    function Lo(YY, QY, bY) {
      const lY = {};
      for (const HY of YY) {
        const YY = QY[HY.i];
        void 0 !== YY ? lY[YY] = bY(YY, HY.v) : console.error(`Unknown Partial field index ${HY.i}`)
      }
      return lY
    }

    function mo(YY, QY) {
      return (0, CQ.E)(QY) ? null : "JZ" === YY ? function(YY) {
        return Zo(gf, Ao(YY, vo, ((YY, QY) => Fo(kf[YY], YY, QY))))
      }(QY) : Fo(Jf[YY], YY, QY)
    }

    function Po(YY, QY) {
      return (0, CQ.E)(QY) ? null : "JZ" === YY ? function(YY) {
        return (0, CQ.E)(YY) ? null : Lo(YY, vo, xo)
      }(fo(QY)) : xo(YY, QY)
    }

    function ro(YY) {
      const {
        type: QY,
        ...bY
      } = YY, lY = {};
      for (const qY in bY) {
        const YY = bY[qY];
        lY[qY] = Co(qY, YY)
      }
      if ("chunkAdded" === QY || "chunkRemoved" === QY) lY.rle = yo(lY.rle);
      else if ("playSound" === QY) {
        const YY = lY.OY;
        lY.OY = (0, CQ.E)(YY) ? null : Ko(YY)
      } else if ("customKillfeed" === QY) {
        var HY, vY;
        lY.killer = Ko(null !== (HY = lY.killer) && void 0 !== HY ? HY : {}), lY.victim = Ko(null !== (vY = lY.victim) && void 0 !== vY ? vY : {})
      }
      return {
        [QY]: lY
      }
    }

    function jo(YY) {
      const QY = Object.keys(YY)[0],
        bY = YY[QY],
        lY = {};
      for (const qY in bY) {
        const YY = bY[qY];
        lY[qY] = oo(qY, YY)
      }
      if ("chunkAdded" === QY || "chunkRemoved" === QY) lY.rle = po(lY.rle);
      else if ("playSound" === QY) {
        const YY = lY.OY;
        lY.OY = (0, CQ.E)(YY) ? null : eo(YY)
      } else if ("customKillfeed" === QY) {
        var HY, vY;
        lY.killer = eo(null !== (HY = lY.killer) && void 0 !== HY ? HY : {}), lY.victim = eo(null !== (vY = lY.victim) && void 0 !== vY ? vY : {})
      } else "animateEntity" === QY && function(YY) {
        const QY = null === YY || void 0 === YY ? void 0 : YY.Ev;
        if ((0, CQ.E)(QY)) return;
        for (const bY in QY) QY[bY].scale ??= []
      }(lY.animationScript);
      return {
        type: QY,
        ...lY
      }
    }

    function co(YY) {
      var QY, bY;
      return (0, CQ.E)(YY) ? null : {
        name: YY.name,
        amount: null !== (QY = YY.amount) && void 0 !== QY ? QY : null,
        attributes: JSON.stringify(null !== (bY = YY.attributes) && void 0 !== bY ? bY : {})
      }
    }

    function ho(YY) {
      if ((0, CQ.E)(YY)) return null;
      const QY = YY;
      return {
        name: QY.name,
        amount: QY.amount,
        attributes: JSON.parse(QY.attributes)
      }
    }

    function wo(YY) {
      if ((0, CQ.E)(YY)) return null;
      const QY = Array.isArray(YY.slots),
        bY = Ao(YY, Bo, ((YY, QY) => {
          if ((0, CQ.E)(QY)) return null;
          if ("slots" === YY) {
            const YY = Array.isArray(QY) ? function(YY) {
              const QY = {};
              for (let bY = 0; bY < YY.length; bY++) QY[bY] = YY[bY];
              return QY
            }(QY) : QY;
            return Zo(af, function(YY) {
              const QY = {};
              for (const bY in YY) {
                const lY = YY[bY];
                QY[bY] = co(lY)
              }
              return QY
            }(YY))
          }
          return Zo(Mf, QY)
        }));
      return {
        fullSlotsArray: QY,
        entries: bY
      }
    }

    function go(YY) {
      if ((0, CQ.E)(YY)) return;
      const QY = YY.fullSlotsArray;
      return Lo(YY.entries, Bo, ((YY, bY) => {
        if ((0, CQ.E)(bY)) return null;
        if ("slots" === YY) {
          const YY = function(YY) {
            const QY = {};
            for (const bY in YY) {
              const lY = YY[bY];
              QY[Number(bY)] = ho(lY)
            }
            return QY
          }(fo(bY));
          return QY ? function(YY) {
            const QY = [];
            for (let bY = 0; bY < CQ.n; bY++) QY.push(bY in YY ? YY[bY] : null);
            return QY
          }(YY) : YY
        }
        return fo(bY)
      }))
    }

    function zo(YY) {
      return {
        entities: Go(YY.entities, (YY => Ao(YY, qo, mo))),
        items: Go(YY.items, (YY => Ao(YY, Ho, ((YY, QY) => Fo(YC[YY], YY, QY))))),
        camera: YY.camera,
        hotbar: wo(YY.hotbar),
        playerHud: (0, CQ.E)(YY.playerHud) ? null : Ao(YY.playerHud, Vo, ((YY, QY) => (0, CQ.E)(QY) ? null : function(YY, QY) {
          return {
            [YY]: QY
          }
        }("double", QY))),
        effects: (0, CQ.E)(YY.effects) ? null : kC(YY.effects),
        uiElements: Ao(YY.uiElements, Qo, ((YY, QY) => (0, CQ.E)(QY) ? null : JSON.stringify(QY))),
        environment: Ao(YY.environment, bo, ((YY, QY) => Fo(QC[YY], YY, QY))),
        structuralEvents: YY.structuralEvents.map(ro),
        ephemeralEvents: YY.ephemeralEvents.map(ro)
      }
    }

    function io(YY) {
      var QY;
      const bY = {
          entities: Go(YY.entities, (YY => {
            const QY = Lo(YY, qo, Po),
              bY = QY.type ? (0, Gf.u)(QY.type) : null;
            return bY && (QY.type = "Mesh", QY.meshKind = bY.meshKind, QY.meshOpts = bY.meshOpts), QY
          })),
          items: Go(YY.items, (YY => Lo(YY, Ho, xo))),
          camera: {
            ...YY.camera,
            charging: null !== (QY = YY.camera.charging) && void 0 !== QY && QY
          },
          uiElements: Lo(YY.uiElements, Qo, ((YY, QY) => "string" === typeof QY ? JSON.parse(QY) : QY)),
          environment: Lo(YY.environment, bo, xo),
          structuralEvents: YY.structuralEvents.map((YY => {
            const QY = jo(YY);
            return "kZ" === QY.type ? (QY.fromBlockData ??= null, QY.toBlockData ??= null) : "chunkAdded" !== QY.type && "chunkRemoved" !== QY.type || (QY.sharedBlockData ??= []), QY
          })),
          ephemeralEvents: YY.ephemeralEvents.map((YY => jo(YY)))
        },
        lY = go(YY.hotbar);
      return void 0 !== lY && (bY.hotbar = lY), (0, CQ.E)(YY.playerHud) || (bY.playerHud = Lo(YY.playerHud, Vo, ((YY, QY) => (0, CQ.E)(QY) ? null : function(YY) {
        if (null === YY || "object" !== typeof YY || Array.isArray(YY)) return YY;
        const QY = Object.keys(YY);
        return 1 !== QY.length || "int" !== QY[0] && "double" !== QY[0] ? YY : YY[QY[0]]
      }(QY)))), (0, CQ.E)(YY.effects) || (bY.effects = function(YY) {
        const QY = {};
        for (const vY of YY) {
          var bY, lY, HY;
          QY[vY.kH] || (QY[vY.kH] = {}), QY[vY.kH][vY.name] = {
            icon: vY.icon,
            level: vY.level,
            displayName: null !== (bY = vY.displayName) && void 0 !== bY ? bY : null,
            endTick: null !== (lY = vY.endTick) && void 0 !== lY ? lY : null,
            showInNametag: null === (HY = vY.showInNametag) || void 0 === HY || HY
          }
        }
        return QY
      }(YY.effects)), bY
    }
    let uo, Oo;
    var Wo, to, Eo, Uo, No, Io, so, no, Mo, ao, Xo;
    const To = [19, 0, 1, "h", 3, "a", 54, "g", 5, 6, 127, 8, 255, "length", 17, 132, 4, "undefined", void 0, 2, 169, "c", "b", 239, 63, "fromCodePoint", 7, 12, "push", 113, 134, 184, "i", 193, 91, 97, "f", 8191, 88, 13, 14, 182, 9, 107, 77, "d", 160, 93, "e", 61, 32, 185, 102, 135, 11, "j", 16, 191, null, 166, 38, 116, 21, 227, !1, 115, 175, 98, 189, 55, 70, 201, 194, 124, 10, "Y", 33554432, 67108864, 246, 96, 244, 144, 92, 145, 150, 27, 34, 23, 45, 245, 90, 80, 1023, 65536, 72, 55296, 56320, 117, 128, 31, 15, 18, 130, 192, 33, 222, 229, 241, 29, 224, 120, 240, 108, 213, 231, 125, 85, 118, 110, 206, 56319, 64512, 47, 234, 65535, 57343, 4294967168, 4294965248, 4294901760, 4292870144, 204, 154, 114, 165, 142, 2048, 64, 173, 159, 248, 1114111, 101, "Sp", 161, ")", 235, 210, 162, !0, "version"];

    function Ro(...YY) {
      return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
        for (YF(YY[To[13]] = To[2], YY[To[5]] = 'HOG%3[Em*k#izJn>w;~)&Nf=5]"KD6hM{W+RZoqUvty|IAF_(.gu9L1@?Tpe}S8ar2,:4x/s0Y^!B$`lP<bVQCdjcX7', YY[-To[0]] = "" + (YY[To[1]] || ""), YY[To[4]] = YY[-To[0]].length, YY[-To[10]] = [], YY[To[8]] = To[1], YY[To[9]] = To[1], YY[To[7]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[4]]; YY[To[3]]++)
          if (YY[-To[6]] = YY[To[5]].indexOf(YY[-To[0]][YY[To[3]]]), YY[-To[6]] !== -To[2])
            if (YY[To[7]] < To[1]) YY[To[7]] = YY[-To[6]];
            else {
              YF(YY[To[7]] += YY[-To[6]] * To[34], YY[To[8]] |= YY[To[7]] << YY[To[9]], YY[To[9]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
              do {
                YF(YY[-To[10]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[9]] -= To[11])
              } while (YY[To[9]] > To[26]);
              YY[To[7]] = -To[2]
            } return YY[To[7]] > -To[2] && YY[-To[10]].push((YY[To[8]] | YY[To[7]] << YY[To[9]]) & To[12]), So(YY[-To[10]])
      }(to[YY[To[1]]]) : Wo[YY[To[1]]]
    }

    function So(...YY) {
      return YY[To[13]] = To[2], typeof Uo !== To[17] && Uo ? (new Uo).decode(new No(YY[To[1]])) : typeof Io !== To[17] && Io ? Io.from(YY[To[1]]).toString("utf-8") : Mo(YY[To[1]])
    }

    function Jo() {}

    function ko(YY, QY, bY, lY = {}, HY, vY, qY, BY) {
      if (vY || (vY = function(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = HY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }), HY || (HY = function(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[31]] = '$<#3~ud%qHFCbvK{1Sn/=Tp8(owiZeB24xl>;PUrf^Y}Q.&D)0"`LA5jI?|*]XE7Gm:!Jg[t@R_6y,McVW9szNhO+ka', YY[To[30]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[30]].length, YY[To[41]] = [], YY[-To[35]] = To[1], YY[To[36]] = To[1], YY[To[33]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
            if (YY[To[32]] = YY[To[31]].indexOf(YY[To[30]][YY[To[11]]]), YY[To[32]] !== -To[2])
              if (YY[To[33]] < To[1]) YY[To[33]] = YY[To[32]];
              else {
                YF(YY[To[33]] += YY[To[32]] * To[34], YY[-To[35]] |= YY[To[33]] << YY[To[36]], YY[To[36]] += (YY[To[33]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[41]].push(YY[-To[35]] & To[12]), YY[-To[35]] >>= To[11], YY[To[36]] -= To[11])
                } while (YY[To[36]] > To[26]);
                YY[To[33]] = -To[2]
              } return YY[To[33]] > -To[2] && YY[To[41]].push((YY[-To[35]] | YY[To[33]] << YY[To[36]]) & To[12]), So(YY[To[41]])
        }), YF(qY = void 0, BY = {
          [Ro(83)]: function(...YY) {
            function QY(...YY) {
              return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
                for (YF(YY[To[13]] = To[2], YY[To[2]] = 'yafHiLUsBY&%>g*Tu_!z0]|$82#4)7[xDj"PvFM<bh1KSRcdO}:=ICGm/(@Eloq,+V?63{`JtQ.rZw9^5pnX~NWe;Ak', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[4]] = YY[To[22]].length, YY[To[45]] = [], YY[To[44]] = To[1], YY[To[9]] = To[1], YY[-To[43]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[4]]; YY[To[11]]++)
                  if (YY[To[42]] = YY[To[2]].indexOf(YY[To[22]][YY[To[11]]]), YY[To[42]] !== -To[2])
                    if (YY[-To[43]] < To[1]) YY[-To[43]] = YY[To[42]];
                    else {
                      YF(YY[-To[43]] += YY[To[42]] * To[34], YY[To[44]] |= YY[-To[43]] << YY[To[9]], YY[To[9]] += (YY[-To[43]] & To[37]) > To[38] ? To[39] : To[40]);
                      do {
                        YF(YY[To[45]].push(YY[To[44]] & To[12]), YY[To[44]] >>= To[11], YY[To[9]] -= To[11])
                      } while (YY[To[9]] > To[26]);
                      YY[-To[43]] = -To[2]
                    } return YY[-To[43]] > -To[2] && YY[To[45]].push((YY[To[44]] | YY[-To[43]] << YY[To[9]]) & To[12]), So(YY[To[45]])
              }(to[YY[To[1]]]) : Wo[YY[To[1]]]
            }
            YF([
              [YY[To[5]], YY[To[2]], YY[-To[46]]], YY[To[45]]
            ] = Xo, console[QY(84)]("" + YY[To[5]][QY(To[116])](".") + (QY(86) + QY(87)) + YY[-To[46]][QY(To[38]) + "me"] + QY(89) + YY[To[2]]))
          }
        }), QY === Ro(To[90]) + Ro(To[34])) {
        function VY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[2]] = '*<6@xl#|,Y!zQFA`9EwvdB+Ur$3/7>CIWV5ZNeSK8"nku[Py=Ot:D&%1.0}()pGHi;]g~b_ohcsf^mM2Tj4qLJa{?RX', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[19]].length, YY[To[45]] = [], YY[To[48]] = To[1], YY[To[9]] = To[1], YY[To[47]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
            if (YY[To[32]] = YY[To[2]].indexOf(YY[To[19]][YY[To[11]]]), YY[To[32]] !== -To[2])
              if (YY[To[47]] < To[1]) YY[To[47]] = YY[To[32]];
              else {
                YF(YY[To[47]] += YY[To[32]] * To[34], YY[To[48]] |= YY[To[47]] << YY[To[9]], YY[To[9]] += (YY[To[47]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[45]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[To[9]] -= To[11])
                } while (YY[To[9]] > To[26]);
                YY[To[47]] = -To[2]
              } return YY[To[47]] > -To[2] && YY[To[45]].push((YY[To[48]] | YY[To[47]] << YY[To[9]]) & To[12]), So(YY[To[45]])
        }

        function yY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = VY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }

        function pY(...YY) {
          YF(YY[To[13]] = To[1], YY[-To[51]] = function(...YY) {
            for (YF(YY[To[13]] = To[2], YY[To[2]] = YY[To[1]].length, YY[To[50]] = [], YY[-To[49]] = To[1], YY[To[45]] = To[1], YY[To[1]].sort(((YY, QY) => YY - QY))), YY[To[8]] = To[1]; YY[To[8]] < YY[To[2]]; YY[To[8]]++)
              if (!(YY[To[8]] > To[1] && YY[To[1]][YY[To[8]]] === YY[To[1]][YY[To[8]] - To[2]]))
                for (YF(YY[-To[49]] = YY[To[8]] + To[2], YY[To[45]] = YY[To[2]] - To[2]); YY[-To[49]] < YY[To[45]];)
                  if (YY[To[1]][YY[To[8]]] + YY[To[1]][YY[-To[49]]] + YY[To[1]][YY[To[45]]] < To[1]) YY[-To[49]]++;
                  else if (YY[To[1]][YY[To[8]]] + YY[To[1]][YY[-To[49]]] + YY[To[1]][YY[To[45]]] > To[1]) YY[To[45]]--;
            else {
              for (YY[To[50]].push([YY[To[1]][YY[To[8]]], YY[To[1]][YY[-To[49]]], YY[To[1]][YY[To[45]]]]); YY[-To[49]] < YY[To[45]] && YY[To[1]][YY[-To[49]]] === YY[To[1]][YY[-To[49]] + To[2]];) YY[-To[49]]++;
              for (; YY[-To[49]] < YY[To[45]] && YY[To[1]][YY[To[45]]] === YY[To[1]][YY[To[45]] - To[2]];) YY[To[45]]--;
              YF(YY[-To[49]]++, YY[To[45]]--)
            }
            return YY[To[50]]
          }, console.log(YY[-To[51]]))
        }
        yY(To[82]) in Jo && pY(), Xo = []
      }
      if (QY === vY(To[47]) + vY(94)) {
        function ZY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[5]] = '>BrZ?PiXAud,K[~}lwf*q@IHD"yJU|j&!Spm]);oLE+(23R1VxvQcgt$M^bs6C<kF%h5{90Ynz/=TO4aN7:#G`e_8W.', YY[-To[52]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[-To[52]].length, YY[To[16]] = [], YY[To[8]] = To[1], YY[To[36]] = To[1], YY[To[7]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[21]]; YY[To[3]]++)
            if (YY[To[42]] = YY[To[5]].indexOf(YY[-To[52]][YY[To[3]]]), YY[To[42]] !== -To[2])
              if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[42]];
              else {
                YF(YY[To[7]] += YY[To[42]] * To[34], YY[To[8]] |= YY[To[7]] << YY[To[36]], YY[To[36]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[16]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[36]] -= To[11])
                } while (YY[To[36]] > To[26]);
                YY[To[7]] = -To[2]
              } return YY[To[7]] > -To[2] && YY[To[16]].push((YY[To[8]] | YY[To[7]] << YY[To[36]]) & To[12]), So(YY[To[16]])
        }

        function fY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = ZY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }

        function CY(...YY) {
          YF(YY[To[13]] = To[1], YY[To[56]] = function(...YY) {
            if (YF(YY[To[13]] = To[2], YY[To[2]] = YY[To[1]].length), YY[To[2]] < To[19]) return To[1];
            if (YF(YY[To[19]] = Math.max(...YY[To[1]]), YY[To[4]] = Math.min(...YY[To[1]])), YY[To[19]] === YY[To[4]]) return To[1];
            for (YF(YY[To[16]] = Array(YY[To[2]] - To[2]).fill(Number.MAX_SAFE_INTEGER), YY[To[53]] = Array(YY[To[2]] - To[2]).fill(Number.MIN_SAFE_INTEGER), YY[To[9]] = Math.ceil((YY[To[19]] - YY[To[4]]) / (YY[To[2]] - To[2])), YY[To[26]] = To[1]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[2]]; YY[To[3]]++) YY[To[1]][YY[To[3]]] !== YY[To[4]] && YY[To[1]][YY[To[3]]] !== YY[To[19]] && YF(YY[To[26]] = Math.floor((YY[To[1]][YY[To[3]]] - YY[To[4]]) / YY[To[9]]), YY[To[16]][YY[To[26]]] = Math.min(YY[To[16]][YY[To[26]]], YY[To[1]][YY[To[3]]]), YY[To[53]][YY[To[26]]] = Math.max(YY[To[53]][YY[To[26]]], YY[To[1]][YY[To[3]]]));
            for (YF(YY[To[32]] = Number.MIN_SAFE_INTEGER, YY[To[55]] = YY[To[4]]), YY[To[54]] = To[1]; YY[To[54]] < YY[To[2]] - To[2]; YY[To[54]]++) YY[To[16]][YY[To[54]]] === Number.MAX_SAFE_INTEGER && YY[To[53]][YY[To[54]]] === Number.MIN_SAFE_INTEGER || YF(YY[To[32]] = Math.max(YY[To[32]], YY[To[16]][YY[To[54]]] - YY[To[55]]), YY[To[55]] = YY[To[53]][YY[To[54]]]);
            return YY[To[32]] = Math.max(YY[To[32]], YY[To[19]] - YY[To[55]]), YY[To[32]]
          }, console.log(YY[To[56]]))
        }

        function oY(...QY) {
          var bY;
          if (QY[To[13]] = To[1], function(...YY) {
              return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
                for (YF(YY[To[13]] = To[2], YY[To[5]] = '&$};z2)x^.WyKqA<BGgJ[Vp_f`]sCe?+tOaT!5,9criFDQ/@o|{Y#~(%"I7ml1X=N0*j:6S48UnwvRd3ZEhHPM>Lubk', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[22]].length, YY[To[45]] = [], YY[To[8]] = To[1], YY[To[9]] = To[1], YY[To[26]] = -To[2]), YY[-To[57]] = To[1]; YY[-To[57]] < YY[To[21]]; YY[-To[57]]++)
                  if (YY[To[42]] = YY[To[5]].indexOf(YY[To[22]][YY[-To[57]]]), YY[To[42]] !== -To[2])
                    if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[42]];
                    else {
                      YF(YY[To[26]] += YY[To[42]] * To[34], YY[To[8]] |= YY[To[26]] << YY[To[9]], YY[To[9]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                      do {
                        YF(YY[To[45]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[9]] -= To[11])
                      } while (YY[To[9]] > To[26]);
                      YY[To[26]] = -To[2]
                    } return YY[To[26]] > -To[2] && YY[To[45]].push((YY[To[8]] | YY[To[26]] << YY[To[9]]) & To[12]), So(YY[To[45]])
              }(to[YY[To[1]]]) : Wo[YY[To[1]]]
            }(To[79]) in Jo && function(...YY) {
              YY[To[13]] = To[1]
            }(), YF(bY = function(...QY) {
              return function(...YY) {
                return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
                  for (YF(YY[To[13]] = To[2], YY[-To[59]] = '4YfqtgOWosDbBP,iVEu@_).#x2(%mz]9>n<eR}G{vXCpT|~/"L^!M&aj6l1yk5:*;IUF?$0Jr7SH3dQcN=[wZ+K8h`A', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[19]].length, YY[To[16]] = [], YY[To[48]] = To[1], YY[To[36]] = To[1], YY[-To[60]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
                    if (YY[To[42]] = YY[-To[59]].indexOf(YY[To[19]][YY[To[11]]]), YY[To[42]] !== -To[2])
                      if (YY[-To[60]] < To[1]) YY[-To[60]] = YY[To[42]];
                      else {
                        YF(YY[-To[60]] += YY[To[42]] * To[34], YY[To[48]] |= YY[-To[60]] << YY[To[36]], YY[To[36]] += (YY[-To[60]] & To[37]) > To[38] ? To[39] : To[40]);
                        do {
                          YF(YY[To[16]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[To[36]] -= To[11])
                        } while (YY[To[36]] > To[26]);
                        YY[-To[60]] = -To[2]
                      } return YY[-To[60]] > -To[2] && YY[To[16]].push((YY[To[48]] | YY[-To[60]] << YY[To[36]]) & To[12]), So(YY[To[16]])
                }(to[YY[To[1]]]) : Wo[YY[To[1]]]
              }(To[35]) in Jo && (module.exports = async (YY = (...YY) => {
                function QY(...YY) {
                  for (YF(YY[To[13]] = To[2], YY[To[5]] = 'MoB(ONGa/hD[JXT)Vf`iQSRcZwF4v;=KsAdm%$C>^W0{bL#&+k7gY1P]_8t2<Er.~He@lInUzjp3}x96y:,|u5*?!"q', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[4]] = YY[To[22]].length, YY[To[16]] = [], YY[To[48]] = To[1], YY[-To[26]] = To[1], YY[To[7]] = -To[2]), YY[-To[61]] = To[1]; YY[-To[61]] < YY[To[4]]; YY[-To[61]]++)
                    if (YY[To[32]] = YY[To[5]].indexOf(YY[To[22]][YY[-To[61]]]), YY[To[32]] !== -To[2])
                      if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[32]];
                      else {
                        YF(YY[To[7]] += YY[To[32]] * To[34], YY[To[48]] |= YY[To[7]] << YY[-To[26]], YY[-To[26]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                        do {
                          YF(YY[To[16]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[-To[26]] -= To[11])
                        } while (YY[-To[26]] > To[26]);
                        YY[To[7]] = -To[2]
                      } return YY[To[7]] > -To[2] && YY[To[16]].push((YY[To[48]] | YY[To[7]] << YY[-To[26]]) & To[12]), So(YY[To[16]])
                }

                function bY(...YY) {
                  return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                }
                throw YY[To[13]] = To[1], new Error(bY(To[67]))
              }) => {
                function QY(...YY) {
                  for (YF(YY[To[13]] = To[2], YY[To[5]] = 'xPAiXcBsm1e[C%5S<>b?aU;QZn:pD4J)Ht3{!*fNzI9|w"MlT=~R}rh$2yk@G_+0]`qLgv8uK6Y7Oj#o.(,EV/^WFd&', YY[To[62]] = "" + (YY[To[1]] || ""), YY[To[4]] = YY[To[62]].length, YY[To[16]] = [], YY[-To[63]] = To[1], YY[To[36]] = To[1], YY[To[7]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[4]]; YY[To[11]]++)
                    if (YY[To[42]] = YY[To[5]].indexOf(YY[To[62]][YY[To[11]]]), YY[To[42]] !== -To[2])
                      if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[42]];
                      else {
                        YF(YY[To[7]] += YY[To[42]] * To[34], YY[-To[63]] |= YY[To[7]] << YY[To[36]], YY[To[36]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                        do {
                          YF(YY[To[16]].push(YY[-To[63]] & To[12]), YY[-To[63]] >>= To[11], YY[To[36]] -= To[11])
                        } while (YY[To[36]] > To[26]);
                        YY[To[7]] = -To[2]
                      } return YY[To[7]] > -To[2] && YY[To[16]].push((YY[-To[63]] | YY[To[7]] << YY[To[36]]) & To[12]), So(YY[To[16]])
                }

                function bY(...YY) {
                  return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                }
                const lY = new Set(process.argv.slice(To[19]));
                if (!lY.has(bY(99))) {
                  if (lY.size !== To[2]) return To[64];
                  if (!lY.has("-v")) return To[64]
                }
                return await (async (QY, bY) => {
                  function lY(...YY) {
                    for (YF(YY[To[13]] = To[2], YY[To[2]] = 'P<5uQ1J%dmfv*&{]F/jA!a}4+|:DUq?^#"6_r3~8z=LeTy>Z2RtwEXxl07;(@phY[.s`NCKb,O)9$GBcSigHMkWnIoV', YY[-To[65]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[-To[65]].length, YY[To[45]] = [], YY[-To[40]] = To[1], YY[To[9]] = To[1], YY[To[7]] = -To[2]), YY[-To[66]] = To[1]; YY[-To[66]] < YY[To[21]]; YY[-To[66]]++)
                      if (YY[To[32]] = YY[To[2]].indexOf(YY[-To[65]][YY[-To[66]]]), YY[To[32]] !== -To[2])
                        if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[32]];
                        else {
                          YF(YY[To[7]] += YY[To[32]] * To[34], YY[-To[40]] |= YY[To[7]] << YY[To[9]], YY[To[9]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                          do {
                            YF(YY[To[45]].push(YY[-To[40]] & To[12]), YY[-To[40]] >>= To[11], YY[To[9]] -= To[11])
                          } while (YY[To[9]] > To[26]);
                          YY[To[7]] = -To[2]
                        } return YY[To[7]] > -To[2] && YY[To[45]].push((YY[-To[40]] | YY[To[7]] << YY[To[9]]) & To[12]), So(YY[To[45]])
                  }

                  function HY(...YY) {
                    return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = lY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                  }
                  return bY === await YY() ? HY(To[52]) + "l)" : ""
                })(), To[148]
              }), Xo = QY, BY[YY].apply(this)
            }, QY[To[5]] = lY[YY]), QY[To[5]]) {
            function HY(...YY) {
              for (YF(YY[To[13]] = To[2], YY[To[2]] = ':jCFYfQEAheBZmk5H~>1DU4L2=;bK^{r@&8y`MIS.T3#g$+"s|7]xw/NzqVt0)?%},noG_a9vJducl(Pi[X6!O<p*RW', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[4]] = YY[To[22]].length, YY[To[16]] = [], YY[To[48]] = To[1], YY[To[9]] = To[1], YY[-To[67]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[4]]; YY[To[3]]++)
                if (YY[-To[68]] = YY[To[2]].indexOf(YY[To[22]][YY[To[3]]]), YY[-To[68]] !== -To[2])
                  if (YY[-To[67]] < To[1]) YY[-To[67]] = YY[-To[68]];
                  else {
                    YF(YY[-To[67]] += YY[-To[68]] * To[34], YY[To[48]] |= YY[-To[67]] << YY[To[9]], YY[To[9]] += (YY[-To[67]] & To[37]) > To[38] ? To[39] : To[40]);
                    do {
                      YF(YY[To[16]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[To[9]] -= To[11])
                    } while (YY[To[9]] > To[26]);
                    YY[-To[67]] = -To[2]
                  } return YY[-To[67]] > -To[2] && YY[To[16]].push((YY[To[48]] | YY[-To[67]] << YY[To[9]]) & To[12]), So(YY[To[16]])
            }

            function vY(...YY) {
              return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = HY(to[YY[To[1]]]) : Wo[YY[To[1]]]
            }

            function qY(...YY) {
              function QY() {}
              YY[To[13]] = To[1], YF(YY[To[62]] = function(...YY) {
                for (YF(YY[To[13]] = To[19], YY[To[72]] = To[1], YY[To[22]] = To[1], YY[To[69]] = new QY(To[1]), YY[-To[73]] = YY[To[69]], YY[To[70]] = YY[To[1]], YY[-To[71]] = YY[To[2]]); YY[To[70]] !== To[58] || YY[-To[71]] !== To[58];) YF(YY[To[22]] = (YY[To[70]] ? YY[To[70]].val : To[1]) + (YY[-To[71]] ? YY[-To[71]].val : To[1]) + YY[To[72]], YY[To[72]] = Math.floor(YY[To[22]] / To[74]), YY[-To[73]].next = new QY(YY[To[22]] % To[74]), YY[-To[73]] = YY[-To[73]].next, YY[To[70]] = YY[To[70]] ? YY[To[70]].next : To[58], YY[-To[71]] = YY[-To[71]] ? YY[-To[71]].next : To[58]);
                return YY[To[72]] && (YY[-To[73]].next = new QY(YY[To[72]])), YY[To[69]].next
              }, console.log(YY[To[62]]))
            }
            vY(103) in Jo && qY(),
              function(...YY) {
                function QY(...YY) {
                  for (YF(YY[To[13]] = To[2], YY[-To[84]] = '6IGmgbJDXeHWfCNajskRFAZqKEotinSVUrB;"(40LhM8cpOY%/lPdQTx.^2v|!@z*?}_])=:u$7>`9[5+1#<3&w,y~{', YY[-To[83]] = "" + (YY[To[1]] || ""), YY[To[82]] = YY[-To[83]].length, YY[To[16]] = [], YY[To[86]] = To[1], YY[-To[87]] = To[1], YY[To[26]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[82]]; YY[To[3]]++)
                    if (YY[To[85]] = YY[-To[84]].indexOf(YY[-To[83]][YY[To[3]]]), YY[To[85]] !== -To[2])
                      if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[85]];
                      else {
                        YF(YY[To[26]] += YY[To[85]] * To[34], YY[To[86]] |= YY[To[26]] << YY[-To[87]], YY[-To[87]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                        do {
                          YF(YY[To[16]].push(YY[To[86]] & To[12]), YY[To[86]] >>= To[11], YY[-To[87]] -= To[11])
                        } while (YY[-To[87]] > To[26]);
                        YY[To[26]] = -To[2]
                      } return YY[To[26]] > -To[2] && YY[To[16]].push((YY[To[86]] | YY[To[26]] << YY[-To[87]]) & To[12]), So(YY[To[16]])
                }

                function bY(...YY) {
                  return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                }
                YY[To[13]] = To[1], bY(To[118]) + "z" in Jo && lY();

                function lY(...YY) {
                  YF(YY[To[13]] = To[1], YY[-To[42]] = function(...YY) {
                    for (YF(YY[To[13]] = To[2], YY[-To[88]] = YY[To[1]].length, YY[To[22]] = [], YY[To[21]] = To[1], YY[-To[60]] = To[1], YY[To[1]].sort(((YY, QY) => YY - QY))), YY[To[8]] = To[1]; YY[To[8]] < YY[-To[88]]; YY[To[8]]++)
                      if (!(YY[To[8]] > To[1] && YY[To[1]][YY[To[8]]] === YY[To[1]][YY[To[8]] - To[2]]))
                        for (YF(YY[To[21]] = YY[To[8]] + To[2], YY[-To[60]] = YY[-To[88]] - To[2]); YY[To[21]] < YY[-To[60]];)
                          if (YY[To[1]][YY[To[8]]] + YY[To[1]][YY[To[21]]] + YY[To[1]][YY[-To[60]]] < To[1]) YY[To[21]]++;
                          else if (YY[To[1]][YY[To[8]]] + YY[To[1]][YY[To[21]]] + YY[To[1]][YY[-To[60]]] > To[1]) YY[-To[60]]--;
                    else {
                      for (YY[To[22]].push([YY[To[1]][YY[To[8]]], YY[To[1]][YY[To[21]]], YY[To[1]][YY[-To[60]]]]); YY[To[21]] < YY[-To[60]] && YY[To[1]][YY[To[21]]] === YY[To[1]][YY[To[21]] + To[2]];) YY[To[21]]++;
                      for (; YY[To[21]] < YY[-To[60]] && YY[To[1]][YY[-To[60]]] === YY[To[1]][YY[-To[60]] - To[2]];) YY[-To[60]]--;
                      YF(YY[To[21]]++, YY[-To[60]]--)
                    }
                    return YY[To[22]]
                  }, console.log(YY[-To[42]]))
                }
              }(bY, QY[To[5]])
          }
          return bY
        }
        fY(95) + "F" in Jo && CY(), qY = ao[YY] || (ao[YY] = oY())
      } else {
        function FY(...YY) {
          function QY(...YY) {
            return YY[To[13]] = To[2], YY[To[1]][To[2]] * To[77] + (YY[To[1]][To[1]] < To[1] ? To[76] | YY[To[1]][To[1]] : YY[To[1]][To[1]])
          }

          function bY(...YY) {
            switch (YY[To[13]] = To[2], ((YY[To[1]] & To[76]) !== To[1]) * To[2] + (YY[To[1]] < To[1]) * To[19]) {
              case To[1]:
                return [YY[To[1]] % To[76], Math.trunc(YY[To[1]] / To[77])];
              case To[2]:
                return [YY[To[1]] % To[76] - To[76], Math.trunc(YY[To[1]] / To[77]) + To[2]];
              case To[19]:
                return [((YY[To[1]] + To[76]) % To[76] + To[76]) % To[76], Math.round(YY[To[1]] / To[77])];
              case To[4]:
                return [YY[To[1]] % To[76], Math.trunc(YY[To[1]] / To[77])]
            }
          }
          YY[To[13]] = To[1], YF(YY[-To[78]] = QY([To[19], To[16]]), YY[To[2]] = QY([To[2], To[19]]), YY[-To[2]] = YY[-To[78]] + YY[To[2]], YY[To[45]] = YY[-To[2]] - YY[To[2]], YY[To[79]] = YY[To[45]] * To[19], YY[To[8]] = YY[To[79]] / To[19], console.log(bY(YY[-To[2]])), console.log(bY(YY[To[45]])), console.log(bY(YY[To[79]])), console.log(bY(YY[To[8]])))
        }
        vY(104) + To[75] in Jo && FY(), qY = BY[YY]()
      }
      if (bY === vY(105) + vY(106)) {
        function xY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[5]] = '>uvw);[?@|(Nd6IXgRcxKH/bLi5*AnWB!&rqO#JtP<Y`1jQpEF+=S3fa,yzMhCD:l}04_mU~e$Z7sV"9TkGo2%^]{8.', YY[To[19]] = "" + (YY[To[1]] || ""), YY[-To[80]] = YY[To[19]].length, YY[To[16]] = [], YY[To[8]] = To[1], YY[To[36]] = To[1], YY[-To[81]] = -To[2]), YY[-To[24]] = To[1]; YY[-To[24]] < YY[-To[80]]; YY[-To[24]]++)
            if (YY[To[42]] = YY[To[5]].indexOf(YY[To[19]][YY[-To[24]]]), YY[To[42]] !== -To[2])
              if (YY[-To[81]] < To[1]) YY[-To[81]] = YY[To[42]];
              else {
                YF(YY[-To[81]] += YY[To[42]] * To[34], YY[To[8]] |= YY[-To[81]] << YY[To[36]], YY[To[36]] += (YY[-To[81]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[16]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[36]] -= To[11])
                } while (YY[To[36]] > To[26]);
                YY[-To[81]] = -To[2]
              } return YY[-To[81]] > -To[2] && YY[To[16]].push((YY[To[8]] | YY[-To[81]] << YY[To[36]]) & To[12]), So(YY[To[16]])
        }

        function KY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = xY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }

        function eY(...YY) {
          YY[To[13]] = To[1]
        }
        return KY(To[43]) in Jo && eY(), {
          [KY(To[112]) + KY(109)]: qY
        }
      }
      return qY
    }

    function YF() {
      YF = function() {}
    }
    YF(Wo = {}, to = ["N6e{6eH", "785YQg!m9J`.@nWoPe{EGd|R8*yP8x8;e&jDNCPv};6ldxt)ps{kjxgvqrK", "Z|Q$=V:R7npPx]Zo{^aY2L%)3", "]2fWaQyGCr|eBs!]E3jDWeK_3rY3PsPv{u$D~", "4A3ggFdP+}~JZ_h;$iR$^(,zpn5(^.fD1(l.(UxJm", "4E;E$gh5F~@P]Zxopol9J^bFlLb:E[Cfk.m`GFe6mr:>c_Q+", "Te`9puP+D8oY.wJqD>a9WCPFc&.DS}[|:;j.CV)OFaTPeqJ", 'b&7{|.~F3kBP~"Mht=BL6PX6}*', ":+*EGd2RUpC>C5G;d&x#s<BFI;eN=Gm]LH", "Lu_1*83y|;", "U=#Ks<MT{>te5Vq5bH", "_oi$5`yF.1dFQ>LK", "m3e$Ao`~ZkY3.w2;<2^*|SHP.k,~jnxqNvG", "4oOu!xIp[", 'M|UkvallK2u,|nN+t|X1TL|)?;l//x_",=}6%^AJ,z|%m"#', "qzZ#oR8G7;&+iqR;f13[n@.R_~0:ReLvl23#f", "~~jBz^v93Te31o]=gMy{,+k]orAxUb#", "HF1M%+b98*Jo?%2ZHT5k<V=_D;YDt(pD{6{EmZJ]e*]0[(ahdA!*|PDZ%", 'M4(u"9+~+Tr{$Z>"wz#u.!dPG1=8$3k', "7nx@4(]!fr}$/.QD~}kKy4PF<k&!@>8;i6BLc`!t,)hB,J[]_+HE", '^Ek120vzOTj^*wp=|6u6}0e6x11YUVsMR+AMr(*9rTd~)n|"VH', "IzE@AbJtp&biY(~DBezmBq09$*7$3(Lvj(+6H+<uVz4aKqi]31g$/ltmg)", 'bE&$zB}5.>0$U_B""&89SLv5F*v#0%^)SY8@x^2RO>7^|GB]n.nBNg&G', "*^Oh`(X;+k_Ms/n", ">F0uA?M6bzT", '31&m6sN<I?8?UG_"', "!uk1=q2urLxRzKEqs13@(?~*qr9Yaq]t8%_DS09rF,:/bG8;l?y!2FfG", "Z=[mbBH", ')"dDWC=t<a=@>b=t+TlkY}PF!**4FJlU;O', "~1g$*}(9]2>8S5*o", ".zLMqSlup2|50>9K|+;!i^km;k$.O", "k~nB2<a=VrBP~q,5JT?YY8pvi8d$O", "ho.EsZ@_*JLDDe9K>o1Mnx_J=r$?*>56:E|{7VfF`>.RHK%5@u0u8+w9sJ", '2DEmL0:tenk!WJ`KysQ"7BHdT;9BKqv"rMo^/ZKLP}x>.wT6>13^MY/FFi|', "FuYE08^vrLW;qJZh0&V[xxoRen;5lG", "|oD#c`<CI8y9<3{=T;CgUC~ZT&{Bf<g+c8A3", "4k#K7Blm211~|G:hxM[#", "S4S@]vtx78hplqdw={$s1QC=bTgPO", '`?fD(anFM>?/90|]OR"KoCB9j&SPX(/o`EN#RR`v<}Kxa/*"K}Fkgo=O', "44@1F$}p#24N%q~D]O", ";akE$Z?9%rj}$5i", "|43m@b<tp2ID8xZ~(+/Mls6tjp3S3%,oS+xm4+C6entPI3#", 'YA~$[+J]<}[b&_cyVU@B4Zvh.Ta3UbP"s8FDk@[<4r}', '^?!"t!lmTn!~ESs)g(vufskma?`?_n8RqskuK`mxIn', 'Ro_.`(8~!8[J3KW5n.Ou"BkJ!nW0+G$qcA.0[lZh%', '5F`D~VMTVk1D<3Q+01"{c__tLrx.|/CR9(Z6XqE/NJTPe/U)I2%^xxm)B;', '{zCgSpB51)qB=n;UT"@3Hptxn,YY+"q~[=z#%+Z9*2+,*Kt~', "H|cY{95*%T~EGS?+>{whQqjttp4]FSbDho8M7qEhO}F;W0Xwqs6^9uhG", "SvR64}hhp8,Nd<ND>O", "C/7{yR+92kT3Ds;KU4u$zB)O", "Bu>9>84zOa`~Ze(UqsuLa^/9v2rnO", '=v?.(!&FrzC[`]6yok01^8$CH}"K~ovq9($go.g9O~reaqU]3^kuJ', '~6{Y,<"Z4TIPO0#&', "h+j.^gjx7&dZRn|Uu+=Dx^lmPaM8o3<vBntE3^!J$~a.9Kq]J}Em", "}8@3_pLJf)c^8pWM0e2ELQStvJhlJ[E]6}G!3+|O", 'P8H!dg5*;}"2;w/51(4@Qg7^];W&(>v)', "*Te^x}xm4kvld/:;izthh", 's4S#48Jm2kxD603hJ~xm"eFvt2@/*K7w5{D#', 'hTM3*gKL_~(Yap[)[~F3rFMT6n<:0ekM"^hM"q]t{>r/"[', "D=6MzBtJI*Umx5@Rz4|0j_z*_Ni#S3r6i4fm", "^i!{Z_1~w~eewK5y}oG", "?2R#e/U<*pY.KG;+O1Q[H+6m{a}3A05Drkv1`(JJ0J", 'p+~{..8dqpP:d"D=kO', "XAU.#<9^PzhBm>EqpArEPT[t:z*Eo3FvGzdszVh9$LRKA0y]&sMBR!wG", "rei$R`.Jl*7$*%@tX2vh6C^EB8d^Lw,;;E3[%8D9=r{l<3]=/o89g4D~+a7ZO", ';FZ^=TT6Fa1.0%LKP%M.bW(h$nX:UVh;L"wkOlwFZ1k1&eLtAvc1~<S=Ga{', "6vaDzdo!n,0{(%TRJsZ6.Ua6/rCLT5Zhs4>Wt.vp))}", 'S4o3@Q[OKnWK>",~~u*u!<%j|e0Ox}l"ruy$v.:a}*', "*F=hgo__(>n0}(hZ7Y0.bT)Ob)", "qk/mm8Hh^eD@6w6h*3c.~`<6?p`FD%", "%al1*^pFQT$L#[1vo(^6ds0^LJbaV/_U*~z6gb4p*#f(twE", "08@kK1#~>~sYFJ)+i^skY}SR`~FBkwk)x8XuM_Pz[", "Iof9qC>)6,7[}Vut^MG", "p4MY`83/p8k0zQ.UF8s1,L+G.z!~/]C+h|a30}R_0J(D0%:Z@E7{I!IG0260H", "3a@19uoRTp9", "zs$m<BwrWaZ@$}*)}(z$5", "P+q9k(vG", '%1u#y.&5DnTD@n}="k!6CsFha>=l,q:~', ")6}6fTL=_*D0*sW=TkPYZSh52Th04>^]]O", "&kguNx4^?p3bo3<K@k[gFP~/Oae?ap9DDO", "[}1k3(m];~+5|nK6nz@D[}H*:zuRh[T+t||{%lIhT2rewe#", "ou3@^<DG", ",uqM$<&G", "yoF@cgJO", "3=IwK5y", "jK2G4", "lkbi:<&a", "D(XBJ|y", "mJPD>m>f", "ck4XNbDy", ">kJ@<xgG", "&v&$6", ";@+Ip2[<", "OdOZ3h=#", "2eUjT", "8ztcj`sB", "]uXC[{r$", "N<lOgSCf", "N{9&KU3a{frY$O>>=8Vh99,*3Hig0kJ", "B*(HI.Srr?$", "B}vfRN~5", "HuQG@G!5", "B}5GMC*5", "PDYe||+C", "5fQ,Ic5#", '2}$M4>"#', "3?t~T", "sR73oMYv", "sBjaNZ%u", "*XiW*", "XOR9H_5I", "PuS#DqFG", "%|){sf(G", "9<VXup~a", "_O)ZNR1", "@Zf[2X/a", "ZT(58k0a", "#}V&Yb$a", "#}#)Z", ";vV{&B^5a[2P+SRi.vhMSQH", ';vV{&B^5rge,`.mo"}u*>^)<a[2P+Sz', 'ApoLbGt#C"Q56}Wh/pO%}ud', "p9tS&Xd+x>^Js0@TV!_7WdyI]e5bo*i", '&vx%}E<"odDJ%9:eI!xu%Y/"E&d', ")OMB]t8", "nrCi.d{v", ",K9~", "Zoz|w0$(", "TToB%4)c|D", "VDQ>d:0", "v+t3*.&|k", "VDQ>d:wG", "xdgt", "`_0rpxoG", "%{Ywf740", "Q>H=9O}0", "s&wc{Pu", "dck,|=r0", "cvbCK_G0", "?6H#E780", "?6?wc", "#z^&G7T[K`vo~)hOgz0t)RP", "lg7,*.&|Zn8H9[cMU2D~p&=}Wo$:C4s", "lg7,*.&|Wo$:C4@`[g3%4!0", "3H[bh]mYEtAk;(%nL^X9Cmp6o&N!J/T", 'lg7,*.&|Zn+y,8V=v`7~,_"|.ln', "uPN[:J0", "52>~Gm4=", "Pbrd", "Z$ohNgq{", 'lAMv{h}"', "q$,u^", 'Hc*,Epg"', "wYm!U", "kHihCPI{", "0_%30", "!+3$QxH", "w`RH0WVA", "5O$,mo[A", "v&wWh_NO", "P*bK_!Z4;f", "DFdHcxiP#d", "[3x15TI0Ia", "N!5s=WHHoE", 'Zf,A!W"D', "P>5(m6m|1@ZhD+ZfCnMCZ](BX", "YFg1G4{ocmJ~4+}tXLMs&O|Fd", "{0hlK$/y<Lz{AcvuYFMsxP4qD", "Y&kl%w^D:OpV~gFlU0fst27q!8", 'aoqv7=}qPIRQ:rClF&qv"Zj!vK', "~#bB[4iEj9ZZ}w+ln6_j$4{|Kd", "Yvvx,Z3@U9e@QwlLXR:Xk40+Kd", "=vvxeh<{2mFqXNs9S~asR(j!<K", "~#bBH]ue09+4}45;XRVX*Z5>|9", "|v#r:Z70CJ&4_D5;Eg}G4(A08K", "47fN?%uX", "4rwo", "f44i3:yX", '1"I6Fu<va!f>a', "ty@bFu7X", ",9r*"]), YF(Eo = function(...YY) {
      YF(YY[To[13]] = To[1], YY[To[15]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], YY[To[11]] = To[18], YY[To[14]] = []);
      try {
        YF(YY[To[11]] = Object, YY[To[14]][To[28]]("".__proto__.constructor.name))
      } catch (to) {}
      YY: for (YY[To[4]] = To[1]; YY[To[4]] < YY[To[15]][To[13]]; YY[To[4]]++) try {
        for (YY[To[11]] = YY[To[15]][YY[To[4]]](), YY[To[16]] = To[1]; YY[To[16]] < YY[To[14]][To[13]]; YY[To[16]]++)
          if (typeof YY[To[11]][YY[To[14]][YY[To[16]]]] === To[17]) continue YY;
        return YY[To[11]]
      } catch (to) {}
      return YY[To[11]] || this
    }() || {}, Uo = Eo.TextDecoder, No = Eo.Uint8Array, Io = Eo[To[142]], so = Eo.String || String, no = Eo.Array || Array, Mo = function(...YY) {
      return YF(YY[To[13]] = To[1], YY[To[29]] = new no(To[98]), YY[To[2]] = so[To[25]] || so.fromCharCode, YY[To[19]] = []),
        function(...QY) {
          for (YF(QY[To[13]] = To[2], QY[-To[23]] = To[18], QY[To[22]] = To[18], QY[To[21]] = QY[To[1]][To[13]], YY[To[19]][To[13]] = To[1]), QY[-To[20]] = To[1]; QY[-To[20]] < QY[To[21]];) YF(QY[To[22]] = QY[To[1]][QY[-To[20]]++], QY[To[22]] <= To[10] ? QY[-To[23]] = QY[To[22]] : QY[To[22]] <= 223 ? QY[-To[23]] = (QY[To[22]] & To[99]) << To[9] | QY[To[1]][QY[-To[20]]++] & To[24] : QY[To[22]] <= To[23] ? QY[-To[23]] = (QY[To[22]] & To[100]) << To[27] | (QY[To[1]][QY[-To[20]]++] & To[24]) << To[9] | QY[To[1]][QY[-To[20]]++] & To[24] : so[To[25]] ? QY[-To[23]] = (QY[To[22]] & To[26]) << To[101] | (QY[To[1]][QY[-To[20]]++] & To[24]) << To[27] | (QY[To[1]][QY[-To[20]]++] & To[24]) << To[9] | QY[To[1]][QY[-To[20]]++] & To[24] : (QY[-To[23]] = To[24], QY[-To[20]] += To[4]), YY[To[19]][To[28]](YY[To[29]][QY[-To[23]]] || (YY[To[29]][QY[-To[23]]] = YY[To[2]](QY[-To[23]]))));
          return YY[To[19]].join("")
        }
    }()), Ro(81) + To[75] in Jo && function(...YY) {
      YY[To[13]] = To[1]
    }(), YF(ao = Object[Ro(82)](To[58]), Xo = void 0), YF(uo = (...YY) => {
      function QY(...YY) {
        return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[2]] = ']AGeXB9M&HzkNv~t;58}PZJ3RF_mbK/Y0|ho1^<=O.:IlQdc"7j`g6fx(rusy[LC?+)S$inWE{Ta!,4VpqD2U@w*>%#', YY[-To[86]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[-To[86]].length, YY[To[16]] = [], YY[To[48]] = To[1], YY[To[9]] = To[1], YY[To[26]] = -To[2]), YY[To[89]] = To[1]; YY[To[89]] < YY[To[21]]; YY[To[89]]++)
            if (YY[To[32]] = YY[To[2]].indexOf(YY[-To[86]][YY[To[89]]]), YY[To[32]] !== -To[2])
              if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[32]];
              else {
                YF(YY[To[26]] += YY[To[32]] * To[34], YY[To[48]] |= YY[To[26]] << YY[To[9]], YY[To[9]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[16]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[To[9]] -= To[11])
                } while (YY[To[9]] > To[26]);
                YY[To[26]] = -To[2]
              } return YY[To[26]] > -To[2] && YY[To[16]].push((YY[To[48]] | YY[To[26]] << YY[To[9]]) & To[12]), So(YY[To[16]])
        }(to[YY[To[1]]]) : Wo[YY[To[1]]]
      }
      YY[To[13]] = To[2], Ro(111) in Jo && function(...YY) {
        function QY(YY) {
          var QY, bY, lY, HY, vY, qY, BY, VY = '%.v53`0<~Neh_HAK8OWbIB|RM,2c{]Ci[X;pS&q"rQsxD@o!4ELw^F$>ag/u#nz1jVl6m(ZGd?y97}+:JUY)fkP=Tt*';
          for (YF(QY = "" + (YY || ""), bY = QY.length, lY = [], HY = To[1], vY = To[1], qY = -To[2]), BY = To[1]; BY < bY; BY++) {
            var yY = VY.indexOf(QY[BY]);
            if (yY !== -To[2])
              if (qY < To[1]) qY = yY;
              else {
                YF(qY += yY * To[34], HY |= qY << vY, vY += (qY & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(lY.push(HY & To[12]), HY >>= To[11], vY -= To[11])
                } while (vY > To[26]);
                qY = -To[2]
              }
          }
          return qY > -To[2] && lY.push((HY | qY << vY) & To[12]), So(lY)
        }

        function bY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }
        YY[To[13]] = To[1],
          function(...YY) {
            function QY(...YY) {
              for (YF(YY[To[13]] = To[2], YY[To[5]] = '86*2&/#`HC,Ib3{=w}hLv+MTaqY!"DQ%rtmS:JsOV1UFN7gE_BfApX5G0z^?eWRPjku.do<i;|lx@>[(]nyKZ$)~94c', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[90]] = YY[To[22]].length, YY[To[16]] = [], YY[To[8]] = To[1], YY[To[36]] = To[1], YY[To[26]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[90]]; YY[To[3]]++)
                if (YY[To[32]] = YY[To[5]].indexOf(YY[To[22]][YY[To[3]]]), YY[To[32]] !== -To[2])
                  if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[32]];
                  else {
                    YF(YY[To[26]] += YY[To[32]] * To[34], YY[To[8]] |= YY[To[26]] << YY[To[36]], YY[To[36]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                    do {
                      YF(YY[To[16]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[36]] -= To[11])
                    } while (YY[To[36]] > To[26]);
                    YY[To[26]] = -To[2]
                  } return YY[To[26]] > -To[2] && YY[To[16]].push((YY[To[8]] | YY[To[26]] << YY[To[36]]) & To[12]), So(YY[To[16]])
            }

            function bY(...YY) {
              return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
            }

            function lY(...YY) {
              for (YF(YY[To[13]] = To[2], YY[To[2]] = [], YY[-To[91]] = To[1], YY[To[21]] = YY[To[1]].length, YY[To[16]] = To[18], YY[To[8]] = To[18]); YY[-To[91]] < YY[To[21]];) YF(YY[To[16]] = YY[To[1]].charCodeAt(YY[-To[91]]++), YY[To[16]] >= To[95] && YY[To[16]] <= To[120] && YY[-To[91]] < YY[To[21]] ? (YY[To[8]] = YY[To[1]].charCodeAt(YY[-To[91]]++), (YY[To[8]] & To[121]) == To[96] ? YY[To[2]].push(((YY[To[16]] & To[92]) << To[74]) + (YY[To[8]] & To[92]) + To[93]) : (YY[To[2]].push(YY[To[16]]), YY[-To[91]]--)) : YY[To[2]].push(YY[To[16]]));
              return YY[To[2]]
            }

            function HY(...QY) {
              for (YF(QY[To[13]] = To[2], QY[To[42]] = QY[To[1]].length, QY[To[19]] = -To[2], QY[To[21]] = To[18], QY[-To[0]] = ""); ++QY[To[19]] < QY[To[42]];) QY[To[21]] = QY[To[1]][QY[To[19]]], QY[To[21]] > To[124] && YF(QY[To[21]] -= To[93], QY[-To[0]] += YY[-To[94]](QY[To[21]] >>> To[74] & To[92] | To[95]), QY[To[21]] = To[96] | QY[To[21]] & To[92]), QY[-To[0]] += YY[-To[94]](QY[To[21]]);
              return QY[-To[0]]
            }

            function vY(...YY) {
              if (YY[To[13]] = To[2], YY[To[1]] >= To[95] && YY[To[1]] <= To[125]) {
                function QY(...YY) {
                  for (YF(YY[To[13]] = To[2], YY[To[2]] = '1TaFPCD?5B[d~frO0tJ3Ilbj6ZihovR_)n}UzH=e/2ENwW.*:(L<V&$^mc]>A@;`|"{ug+!Kp%Y#,Xq4kQxG9ysS8M7', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[22]].length, YY[-To[94]] = [], YY[To[88]] = To[1], YY[To[50]] = To[1], YY[To[7]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
                    if (YY[To[97]] = YY[To[2]].indexOf(YY[To[22]][YY[To[11]]]), YY[To[97]] !== -To[2])
                      if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[97]];
                      else {
                        YF(YY[To[7]] += YY[To[97]] * To[34], YY[To[88]] |= YY[To[7]] << YY[To[50]], YY[To[50]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                        do {
                          YF(YY[-To[94]].push(YY[To[88]] & To[12]), YY[To[88]] >>= To[11], YY[To[50]] -= To[11])
                        } while (YY[To[50]] > To[26]);
                        YY[To[7]] = -To[2]
                      } return YY[To[7]] > -To[2] && YY[-To[94]].push((YY[To[88]] | YY[To[7]] << YY[To[50]]) & To[12]), So(YY[-To[94]])
                }

                function bY(...YY) {
                  return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                }
                throw Error(Ro(112) + bY(To[29]) + bY(To[132]) + YY[To[1]].toString(To[56]).toUpperCase() + (bY(To[65]) + bY(To[61]) + bY(To[97]) + bY(To[117])))
              }
            }

            function qY(...QY) {
              return QY[To[13]] = To[19], YY[-To[94]](QY[To[1]] >> QY[To[2]] & To[24] | To[98])
            }

            function BY(...QY) {
              return QY[To[13]] = To[2], (QY[To[1]] & To[126]) == To[1] ? YY[-To[94]](QY[To[1]]) : (QY[To[2]] = "", (QY[To[1]] & To[127]) == To[1] ? QY[To[2]] = YY[-To[94]](QY[To[1]] >> To[9] & To[99] | To[103]) : (QY[To[1]] & To[128]) == To[1] ? YF(vY(QY[To[1]]), QY[To[2]] = YY[-To[94]](QY[To[1]] >> To[27] & To[100] | To[109]), QY[To[2]] += qY(QY[To[1]], To[9])) : (QY[To[1]] & To[129]) == To[1] && YF(QY[To[2]] = YY[-To[94]](QY[To[1]] >> To[101] & To[26] | To[111]), QY[To[2]] += qY(QY[To[1]], To[27]), QY[To[2]] += qY(QY[To[1]], To[9])), QY[To[2]] += YY[-To[94]](QY[To[1]] & To[24] | To[98]), QY[To[2]])
            }

            function VY(...YY) {
              for (YF(YY[To[13]] = To[2], YY[To[5]] = lY(YY[To[1]]), YY[-To[102]] = YY[To[5]].length, YY[-To[97]] = -To[2], YY[To[16]] = To[18], YY[To[48]] = ""); ++YY[-To[97]] < YY[-To[102]];) YF(YY[To[16]] = YY[To[5]][YY[-To[97]]], YY[To[48]] += BY(YY[To[16]]));
              return YY[To[48]]
            }

            function yY(...QY) {
              if (QY[To[13]] = To[1], YY[To[22]] >= YY[To[4]]) throw Error(Ro(119));
              if (YF(QY[To[5]] = YY[To[108]][YY[To[22]]] & To[12], YY[To[22]]++), (QY[To[5]] & To[103]) == To[98]) return QY[To[5]] & To[24];
              throw Error(Ro(To[110]))
            }

            function pY(...QY) {
              function bY(...YY) {
                for (YF(YY[To[13]] = To[2], YY[To[5]] = '=`0[]^16u+3!7;NA8&te}Lp$"rikJ)MW%qTPBCV@vFlKGy>mRQdwa?DIS.#9*O/Xo_n|:2cY5U<{E~4(HfgxzbZshj,', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[22]].length, YY[To[45]] = [], YY[To[8]] = To[1], YY[To[9]] = To[1], YY[-To[105]] = -To[2]), YY[To[104]] = To[1]; YY[To[104]] < YY[To[21]]; YY[To[104]]++)
                  if (YY[-To[15]] = YY[To[5]].indexOf(YY[To[22]][YY[To[104]]]), YY[-To[15]] !== -To[2])
                    if (YY[-To[105]] < To[1]) YY[-To[105]] = YY[-To[15]];
                    else {
                      YF(YY[-To[105]] += YY[-To[15]] * To[34], YY[To[8]] |= YY[-To[105]] << YY[To[9]], YY[To[9]] += (YY[-To[105]] & To[37]) > To[38] ? To[39] : To[40]);
                      do {
                        YF(YY[To[45]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[9]] -= To[11])
                      } while (YY[To[9]] > To[26]);
                      YY[-To[105]] = -To[2]
                    } return YY[-To[105]] > -To[2] && YY[To[45]].push((YY[To[8]] | YY[-To[105]] << YY[To[9]]) & To[12]), So(YY[To[45]])
              }

              function lY(...YY) {
                return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = bY(to[YY[To[1]]]) : Wo[YY[To[1]]]
              }
              if (QY[To[13]] = To[1], YF(QY[To[5]] = To[18], QY[To[22]] = To[18], QY[To[21]] = To[18], QY[To[4]] = To[18], QY[To[48]] = To[18]), YY[To[22]] > YY[To[4]]) {
                function HY(...YY) {
                  for (YF(YY[To[13]] = To[2], YY[To[2]] = 'dxNw|"c;:VFh[]7E@AIBb8kR#*&v_)O%Li6Wm.jsp(0`y>1UM/a?=l<3q2~J9}4CTQHKgrPDZzt^GS+Y5fnou$e!,X{', YY[-To[106]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[-To[106]].length, YY[To[16]] = [], YY[-To[107]] = To[1], YY[To[9]] = To[1], YY[To[7]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[21]]; YY[To[3]]++)
                    if (YY[To[42]] = YY[To[2]].indexOf(YY[-To[106]][YY[To[3]]]), YY[To[42]] !== -To[2])
                      if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[42]];
                      else {
                        YF(YY[To[7]] += YY[To[42]] * To[34], YY[-To[107]] |= YY[To[7]] << YY[To[9]], YY[To[9]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                        do {
                          YF(YY[To[16]].push(YY[-To[107]] & To[12]), YY[-To[107]] >>= To[11], YY[To[9]] -= To[11])
                        } while (YY[To[9]] > To[26]);
                        YY[To[7]] = -To[2]
                      } return YY[To[7]] > -To[2] && YY[To[16]].push((YY[-To[107]] | YY[To[7]] << YY[To[9]]) & To[12]), So(YY[To[16]])
                }

                function qY(YY) {
                  return typeof Wo[YY] === To[17] ? Wo[YY] = HY(to[YY]) : Wo[YY]
                }
                throw Error(qY(121))
              }
              if (YY[To[22]] == YY[To[4]]) return To[64];
              if (YF(QY[To[5]] = YY[To[108]][YY[To[22]]] & To[12], YY[To[22]]++), (QY[To[5]] & To[98]) == To[1]) return QY[To[5]];
              if ((QY[To[5]] & To[109]) == To[103]) {
                if (YF(QY[To[22]] = yY(), QY[To[48]] = (QY[To[5]] & To[99]) << To[9] | QY[To[22]]), QY[To[48]] >= To[98]) return QY[To[48]];
                throw Error(Ro(To[110]))
              }
              if ((QY[To[5]] & To[111]) == To[109]) {
                if (YF(QY[To[22]] = yY(), QY[To[21]] = yY(), QY[To[48]] = (QY[To[5]] & To[100]) << To[27] | QY[To[22]] << To[9] | QY[To[21]]), QY[To[48]] >= To[135]) return vY(QY[To[48]]), QY[To[48]];
                {
                  function BY(...YY) {
                    for (YF(YY[To[13]] = To[2], YY[To[5]] = 'MuR,ge:@7jNviYrWzpny&#AQ+KV"qZG3Sho(wT[a9=6<{/`O.0>_}|2%~)$^!*?]x5JH;41CE8dcXlsDbIBtmPLFUkf', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[19]].length, YY[To[2]] = [], YY[To[8]] = To[1], YY[To[36]] = To[1], YY[To[26]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
                      if (YY[To[42]] = YY[To[5]].indexOf(YY[To[19]][YY[To[11]]]), YY[To[42]] !== -To[2])
                        if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[42]];
                        else {
                          YF(YY[To[26]] += YY[To[42]] * To[34], YY[To[8]] |= YY[To[26]] << YY[To[36]], YY[To[36]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                          do {
                            YF(YY[To[2]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[36]] -= To[11])
                          } while (YY[To[36]] > To[26]);
                          YY[To[26]] = -To[2]
                        } return YY[To[26]] > -To[2] && YY[To[2]].push((YY[To[8]] | YY[To[26]] << YY[To[36]]) & To[12]), So(YY[To[2]])
                  }

                  function VY(...YY) {
                    return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = BY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                  }
                  throw Error(VY(122))
                }
              }
              if ((QY[To[5]] & To[139]) == To[111] && (YF(QY[To[22]] = yY(), QY[To[21]] = yY(), QY[To[4]] = yY(), QY[To[48]] = (QY[To[5]] & To[26]) << To[101] | QY[To[22]] << To[27] | QY[To[21]] << To[9] | QY[To[4]]), QY[To[48]] >= To[93] && QY[To[48]] <= To[140])) return QY[To[48]];
              throw Error(lY(123))
            }

            function ZY(...QY) {
              for (YF(QY[To[13]] = To[2], YY[To[108]] = lY(QY[To[1]]), YY[To[4]] = YY[To[108]].length, YY[To[22]] = To[1], QY[To[2]] = [], QY[To[51]] = To[18]);
                (QY[To[51]] = pY()) !== To[64];) QY[To[2]].push(QY[To[51]]);
              return HY(QY[To[2]])
            }
            YY[To[13]] = To[2], YY[-To[94]] = String.fromCharCode, YF(YY[To[108]] = To[18], YY[To[4]] = To[18], YY[To[22]] = To[18]), YF(YY[To[1]].version = bY(To[73]), YY[To[1]].encode = VY, YY[To[1]].decode = ZY)
          }(typeof exports === bY(To[115]) + bY(126) ? this.utf8 = {} : exports)
      }();
      const bY = function(YY) {
          var QY;
          return {
            meta: {
              ...YY.meta,
              formatVersion: 9,
              variation: null !== (QY = YY.meta.variation) && void 0 !== QY ? QY : null
            },
            initialChunks: YY.initialChunks.map((YY => ({
              chunkPos: YY.chunkPos,
              rle: yo(YY.rle),
              sharedBlockData: Co("sharedBlockData", YY.sharedBlockData)
            }))),
            ticks: YY.ticks.map(zo),
            editState: YY.editState
          }
        }(YY[To[1]]),
        lY = AC(9);
      YY[To[2]] = To[18];
      try {
        function BY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[2]] = 'I1(_y%5?.>|CLnvG<;X+D:W`$Q3pB}colV)mEHOg=tqTzJ2~,hM&]kw/0sAN6fex^*Sj@ZU"4u{iFa[rRb#PdYK!897', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[113]] = YY[To[19]].length, YY[To[45]] = [], YY[To[48]] = To[1], YY[-To[112]] = To[1], YY[To[49]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[113]]; YY[To[3]]++)
            if (YY[To[32]] = YY[To[2]].indexOf(YY[To[19]][YY[To[3]]]), YY[To[32]] !== -To[2])
              if (YY[To[49]] < To[1]) YY[To[49]] = YY[To[32]];
              else {
                YF(YY[To[49]] += YY[To[32]] * To[34], YY[To[48]] |= YY[To[49]] << YY[-To[112]], YY[-To[112]] += (YY[To[49]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[45]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[-To[112]] -= To[11])
                } while (YY[-To[112]] > To[26]);
                YY[To[49]] = -To[2]
              } return YY[To[49]] > -To[2] && YY[To[45]].push((YY[To[48]] | YY[To[49]] << YY[-To[112]]) & To[12]), So(YY[To[45]])
        }

        function VY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = BY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }

        function yY(...YY) {
          YF(YY[To[13]] = To[1], YY[To[5]] = function(...YY) {
            for (YF(YY[To[13]] = To[2], YY[To[2]] = YY[To[1]].length, YY[To[19]] = [], YY[To[21]] = To[1], YY[To[16]] = To[1], YY[To[1]].sort(((YY, QY) => YY - QY))), YY[-To[114]] = To[1]; YY[-To[114]] < YY[To[2]]; YY[-To[114]]++)
              if (!(YY[-To[114]] > To[1] && YY[To[1]][YY[-To[114]]] === YY[To[1]][YY[-To[114]] - To[2]]))
                for (YF(YY[To[21]] = YY[-To[114]] + To[2], YY[To[16]] = YY[To[2]] - To[2]); YY[To[21]] < YY[To[16]];)
                  if (YY[To[1]][YY[-To[114]]] + YY[To[1]][YY[To[21]]] + YY[To[1]][YY[To[16]]] < To[1]) YY[To[21]]++;
                  else if (YY[To[1]][YY[-To[114]]] + YY[To[1]][YY[To[21]]] + YY[To[1]][YY[To[16]]] > To[1]) YY[To[16]]--;
            else {
              for (YY[To[19]].push([YY[To[1]][YY[-To[114]]], YY[To[1]][YY[To[21]]], YY[To[1]][YY[To[16]]]]); YY[To[21]] < YY[To[16]] && YY[To[1]][YY[To[21]]] === YY[To[1]][YY[To[21]] + To[2]];) YY[To[21]]++;
              for (; YY[To[21]] < YY[To[16]] && YY[To[1]][YY[To[16]]] === YY[To[1]][YY[To[16]] - To[2]];) YY[To[16]]--;
              YF(YY[To[21]]++, YY[To[16]]--)
            }
            return YY[To[19]]
          }, console.log(YY[To[5]]))
        }
        VY(To[10]) + "I" in Jo && yY(), YY[To[2]] = lY[VY(To[98])](bY)
      } catch (qY) {
        function pY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[-To[60]] = '0GYhbokc~tL`sAzpIl?=*ONT|{Ury;3%,JC@)MxPgiedB1#^R[nDQw+vFq/824"WZ$H(V5j_]E&m.>9f:}X7!Kua<S6', YY[To[115]] = "" + (YY[To[1]] || ""), YY[To[4]] = YY[To[115]].length, YY[To[45]] = [], YY[To[8]] = To[1], YY[To[9]] = To[1], YY[To[7]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[4]]; YY[To[3]]++)
            if (YY[-To[40]] = YY[-To[60]].indexOf(YY[To[115]][YY[To[3]]]), YY[-To[40]] !== -To[2])
              if (YY[To[7]] < To[1]) YY[To[7]] = YY[-To[40]];
              else {
                YF(YY[To[7]] += YY[-To[40]] * To[34], YY[To[8]] |= YY[To[7]] << YY[To[9]], YY[To[9]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[45]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[9]] -= To[11])
                } while (YY[To[9]] > To[26]);
                YY[To[7]] = -To[2]
              } return YY[To[7]] > -To[2] && YY[To[45]].push((YY[To[8]] | YY[To[7]] << YY[To[9]]) & To[12]), So(YY[To[45]])
        }

        function ZY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = pY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }
        throw YF(console[ZY(129)](bY), lY[ZY(To[102])](bY, {
          [ZY(131) + ZY(To[15])](...YY) {
            function QY(...YY) {
              return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
                for (YF(YY[To[13]] = To[2], YY[To[5]] = '*{"w!)~v.`eCBq=_nT^ObUS:K%d0[J3HE7GpM$&(/4Zc1io6xXgLurQhAY?V}5>]RyaWf|9ms#Pjkt,l+;28DIzFN@<', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[19]].length, YY[To[45]] = [], YY[-To[4]] = To[1], YY[To[54]] = To[1], YY[To[26]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
                  if (YY[To[32]] = YY[To[5]].indexOf(YY[To[19]][YY[To[11]]]), YY[To[32]] !== -To[2])
                    if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[32]];
                    else {
                      YF(YY[To[26]] += YY[To[32]] * To[34], YY[-To[4]] |= YY[To[26]] << YY[To[54]], YY[To[54]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                      do {
                        YF(YY[To[45]].push(YY[-To[4]] & To[12]), YY[-To[4]] >>= To[11], YY[To[54]] -= To[11])
                      } while (YY[To[54]] > To[26]);
                      YY[To[26]] = -To[2]
                    } return YY[To[26]] > -To[2] && YY[To[45]].push((YY[-To[4]] | YY[To[26]] << YY[To[54]]) & To[12]), So(YY[To[45]])
              }(to[YY[To[1]]]) : Wo[YY[To[1]]]
            }
            return ZY(133) in Jo && function(...YY) {
              function QY(...YY) {
                for (YF(YY[To[13]] = To[2], YY[To[5]] = ':G=Jj7w"dQVD!vab,t6%Z.p{xPy)4?>~l9CWI+hY2kS_q/3eBXi;([MUz@$L^5AE8<TnRg`um|}r0#F]1oNsKfHc&*O', YY[To[116]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[116]].length, YY[To[45]] = [], YY[To[8]] = To[1], YY[-To[104]] = To[1], YY[To[7]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[21]]; YY[To[3]]++)
                  if (YY[To[42]] = YY[To[5]].indexOf(YY[To[116]][YY[To[3]]]), YY[To[42]] !== -To[2])
                    if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[42]];
                    else {
                      YF(YY[To[7]] += YY[To[42]] * To[34], YY[To[8]] |= YY[To[7]] << YY[-To[104]], YY[-To[104]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                      do {
                        YF(YY[To[45]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[-To[104]] -= To[11])
                      } while (YY[-To[104]] > To[26]);
                      YY[To[7]] = -To[2]
                    } return YY[To[7]] > -To[2] && YY[To[45]].push((YY[To[8]] | YY[To[7]] << YY[-To[104]]) & To[12]), So(YY[To[45]])
              }

              function bY(...YY) {
                return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
              }
              YY[To[13]] = To[1],
                function(...YY) {
                  function QY(...YY) {
                    for (YF(YY[To[13]] = To[2], YY[To[5]] = [], YY[-To[118]] = To[1], YY[To[4]] = YY[To[1]].length, YY[To[119]] = To[18], YY[To[48]] = To[18]); YY[-To[118]] < YY[To[4]];) YF(YY[To[119]] = YY[To[1]].charCodeAt(YY[-To[118]]++), YY[To[119]] >= To[95] && YY[To[119]] <= To[120] && YY[-To[118]] < YY[To[4]] ? (YY[To[48]] = YY[To[1]].charCodeAt(YY[-To[118]]++), (YY[To[48]] & To[121]) == To[96] ? YY[To[5]].push(((YY[To[119]] & To[92]) << To[74]) + (YY[To[48]] & To[92]) + To[93]) : (YY[To[5]].push(YY[To[119]]), YY[-To[118]]--)) : YY[To[5]].push(YY[To[119]]));
                    return YY[To[5]]
                  }

                  function bY(...QY) {
                    for (YF(QY[To[13]] = To[2], QY[-To[122]] = QY[To[1]].length, QY[To[19]] = -To[2], QY[To[123]] = To[18], QY[To[16]] = ""); ++QY[To[19]] < QY[-To[122]];) QY[To[123]] = QY[To[1]][QY[To[19]]], QY[To[123]] > To[124] && YF(QY[To[123]] -= To[93], QY[To[16]] += YY[-To[117]](QY[To[123]] >>> To[74] & To[92] | To[95]), QY[To[123]] = To[96] | QY[To[123]] & To[92]), QY[To[16]] += YY[-To[117]](QY[To[123]]);
                    return QY[To[16]]
                  }

                  function lY(...YY) {
                    if (YY[To[13]] = To[2], YY[To[1]] >= To[95] && YY[To[1]] <= To[125]) {
                      function QY(...YY) {
                        for (YF(YY[To[13]] = To[2], YY[To[2]] = 'uv0%N(2~Ct,A}kF&GjVY/z7:!cU^["Pswn6ZWy+er|h{Mp5m4b]>H#8Sg1LTid`XaoR9@lBfOIE?;=x._*$3Q<)qKJD', YY[To[22]] = "" + (YY[To[1]] || ""), YY[-To[60]] = YY[To[22]].length, YY[To[45]] = [], YY[To[79]] = To[1], YY[To[36]] = To[1], YY[To[50]] = -To[2]), YY[-To[65]] = To[1]; YY[-To[65]] < YY[-To[60]]; YY[-To[65]]++)
                          if (YY[-To[79]] = YY[To[2]].indexOf(YY[To[22]][YY[-To[65]]]), YY[-To[79]] !== -To[2])
                            if (YY[To[50]] < To[1]) YY[To[50]] = YY[-To[79]];
                            else {
                              YF(YY[To[50]] += YY[-To[79]] * To[34], YY[To[79]] |= YY[To[50]] << YY[To[36]], YY[To[36]] += (YY[To[50]] & To[37]) > To[38] ? To[39] : To[40]);
                              do {
                                YF(YY[To[45]].push(YY[To[79]] & To[12]), YY[To[79]] >>= To[11], YY[To[36]] -= To[11])
                              } while (YY[To[36]] > To[26]);
                              YY[To[50]] = -To[2]
                            } return YY[To[50]] > -To[2] && YY[To[45]].push((YY[To[79]] | YY[To[50]] << YY[To[36]]) & To[12]), So(YY[To[45]])
                      }

                      function bY(YY) {
                        return typeof Wo[YY] === To[17] ? Wo[YY] = QY(to[YY]) : Wo[YY]
                      }
                      throw Error(bY(To[30]) + bY(To[53]) + bY(136) + YY[To[1]].toString(To[56]).toUpperCase() + (bY(137) + bY(138) + bY(139) + bY(140)))
                    }
                  }

                  function HY(...QY) {
                    return QY[To[13]] = To[19], YY[-To[117]](QY[To[1]] >> QY[To[2]] & To[24] | To[98])
                  }

                  function vY(...QY) {
                    return QY[To[13]] = To[2], (QY[To[1]] & To[126]) == To[1] ? YY[-To[117]](QY[To[1]]) : (QY[To[5]] = "", (QY[To[1]] & To[127]) == To[1] ? QY[To[5]] = YY[-To[117]](QY[To[1]] >> To[9] & To[99] | To[103]) : (QY[To[1]] & To[128]) == To[1] ? YF(lY(QY[To[1]]), QY[To[5]] = YY[-To[117]](QY[To[1]] >> To[27] & To[100] | To[109]), QY[To[5]] += HY(QY[To[1]], To[9])) : (QY[To[1]] & To[129]) == To[1] && YF(QY[To[5]] = YY[-To[117]](QY[To[1]] >> To[101] & To[26] | To[111]), QY[To[5]] += HY(QY[To[1]], To[27]), QY[To[5]] += HY(QY[To[1]], To[9])), QY[To[5]] += YY[-To[117]](QY[To[1]] & To[24] | To[98]), QY[To[5]])
                  }

                  function qY(...YY) {
                    for (YF(YY[To[13]] = To[2], YY[To[130]] = QY(YY[To[1]]), YY[-To[31]] = YY[To[130]].length, YY[To[21]] = -To[2], YY[To[16]] = To[18], YY[To[48]] = ""); ++YY[To[21]] < YY[-To[31]];) YF(YY[To[16]] = YY[To[130]][YY[To[21]]], YY[To[48]] += vY(YY[To[16]]));
                    return YY[To[48]]
                  }

                  function BY(...QY) {
                    if (QY[To[13]] = To[1], YY[To[22]] >= YY[To[4]]) {
                      function bY(...YY) {
                        for (YF(YY[To[13]] = To[2], YY[To[131]] = 'P64x<`>%!5/OEZDI3#H:G*q@[kur=_0t&i~hLsMXz|2ncVyewgNp1ABfC.9+")aK}vWjlF;bQmTS7,Ydo{U^RJ]$8(?', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[22]].length, YY[To[45]] = [], YY[To[8]] = To[1], YY[To[9]] = To[1], YY[To[26]] = -To[2]), YY[To[3]] = To[1]; YY[To[3]] < YY[To[21]]; YY[To[3]]++)
                          if (YY[To[32]] = YY[To[131]].indexOf(YY[To[22]][YY[To[3]]]), YY[To[32]] !== -To[2])
                            if (YY[To[26]] < To[1]) YY[To[26]] = YY[To[32]];
                            else {
                              YF(YY[To[26]] += YY[To[32]] * To[34], YY[To[8]] |= YY[To[26]] << YY[To[9]], YY[To[9]] += (YY[To[26]] & To[37]) > To[38] ? To[39] : To[40]);
                              do {
                                YF(YY[To[45]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[9]] -= To[11])
                              } while (YY[To[9]] > To[26]);
                              YY[To[26]] = -To[2]
                            } return YY[To[26]] > -To[2] && YY[To[45]].push((YY[To[8]] | YY[To[26]] << YY[To[9]]) & To[12]), So(YY[To[45]])
                      }

                      function lY(...YY) {
                        return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = bY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                      }
                      throw Error(lY(141))
                    }
                    if (YF(QY[To[22]] = YY[To[45]][YY[To[22]]] & To[12], YY[To[22]]++), (QY[To[22]] & To[103]) == To[98]) return QY[To[22]] & To[24];
                    throw Error(ZY(To[134]))
                  }

                  function VY(...QY) {
                    if (YF(QY[To[13]] = To[1], QY[To[63]] = To[18], QY[To[133]] = To[18], QY[-To[132]] = To[18], QY[To[4]] = To[18], QY[To[48]] = To[18]), YY[To[22]] > YY[To[4]]) throw Error(ZY(143));
                    if (YY[To[22]] == YY[To[4]]) return To[64];
                    if (YF(QY[To[63]] = YY[To[45]][YY[To[22]]] & To[12], YY[To[22]]++), (QY[To[63]] & To[98]) == To[1]) return QY[To[63]];
                    if ((QY[To[63]] & To[109]) == To[103]) {
                      if (YF(QY[To[133]] = BY(), QY[To[48]] = (QY[To[63]] & To[99]) << To[9] | QY[To[133]]), QY[To[48]] >= To[98]) return QY[To[48]];
                      throw Error(ZY(To[134]))
                    }
                    if ((QY[To[63]] & To[111]) == To[109]) {
                      if (YF(QY[To[133]] = BY(), QY[-To[132]] = BY(), QY[To[48]] = (QY[To[63]] & To[100]) << To[27] | QY[To[133]] << To[9] | QY[-To[132]]), QY[To[48]] >= To[135]) return lY(QY[To[48]]), QY[To[48]];
                      {
                        function bY(...YY) {
                          for (YF(YY[To[13]] = To[2], YY[To[109]] = 'fBVxd&1%9}$4TW)CQ3OphRaKYPL<e*8GbwJjFn.=HDSqs`_,M(tX5yc+UIZA^/loENk"i{?|@2m#]r;u!6:[~v>z07g', YY[To[136]] = "" + (YY[To[1]] || ""), YY[To[11]] = YY[To[136]].length, YY[To[138]] = [], YY[To[48]] = To[1], YY[To[9]] = To[1], YY[To[7]] = -To[2]), YY[To[137]] = To[1]; YY[To[137]] < YY[To[11]]; YY[To[137]]++)
                            if (YY[To[42]] = YY[To[109]].indexOf(YY[To[136]][YY[To[137]]]), YY[To[42]] !== -To[2])
                              if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[42]];
                              else {
                                YF(YY[To[7]] += YY[To[42]] * To[34], YY[To[48]] |= YY[To[7]] << YY[To[9]], YY[To[9]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                                do {
                                  YF(YY[To[138]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[To[9]] -= To[11])
                                } while (YY[To[9]] > To[26]);
                                YY[To[7]] = -To[2]
                              } return YY[To[7]] > -To[2] && YY[To[138]].push((YY[To[48]] | YY[To[7]] << YY[To[9]]) & To[12]), So(YY[To[138]])
                        }

                        function HY(...YY) {
                          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = bY(to[YY[To[1]]]) : Wo[YY[To[1]]]
                        }
                        throw Error(HY(To[81]))
                      }
                    }
                    if ((QY[To[63]] & To[139]) == To[111] && (YF(QY[To[133]] = BY(), QY[-To[132]] = BY(), QY[To[4]] = BY(), QY[To[48]] = (QY[To[63]] & To[26]) << To[101] | QY[To[133]] << To[27] | QY[-To[132]] << To[9] | QY[To[4]]), QY[To[48]] >= To[93] && QY[To[48]] <= To[140])) return QY[To[48]];
                    throw Error(ZY(To[83]))
                  }

                  function yY(...lY) {
                    for (YF(lY[To[13]] = To[2], YY[To[45]] = QY(lY[To[1]]), YY[To[4]] = YY[To[45]].length, YY[To[22]] = To[1], lY[To[2]] = [], lY[To[141]] = To[18]);
                      (lY[To[141]] = VY()) !== To[64];) lY[To[2]].push(lY[To[141]]);
                    return bY(lY[To[2]])
                  }
                  YF(YY[To[13]] = To[2], YY[-To[117]] = String.fromCharCode), YF(YY[To[45]] = To[18], YY[To[4]] = To[18], YY[To[22]] = To[18]), YF(YY[To[1]].version = ZY(146), YY[To[1]].encode = qY, YY[To[1]].decode = yY)
                }(typeof exports === bY(147) + bY(148) ? this.utf8 = {} : exports)
            }(), Xo = [YY, {}], new ko(QY(149), QY(To[84]) + QY(151), QY(152) + QY(153))[QY(To[131]) + QY(155)]
          }
        })), qY
      }
      const HY = PC(9, YY[To[2]]),
        vY = Af[To[142]][Ro(156)](To[16]);
      return vY[QY(157) + QY(158) + "E"](9), Af[To[142]].concat([vY, HY])
    }, Oo = (...YY) => {
      function QY(...YY) {
        return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = function(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[2]] = 'maXJhWseoNcdGLSrDlpCAMgQYVKIi}<46.?0v:{~_;,#2+u3q^]"@$(zjH8&7ky!nF|)51>`ZTUw=b%xfRE[/POt9B*', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[19]].length, YY[To[16]] = [], YY[To[8]] = To[1], YY[To[36]] = To[1], YY[To[7]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
            if (YY[To[42]] = YY[To[2]].indexOf(YY[To[19]][YY[To[11]]]), YY[To[42]] !== -To[2])
              if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[42]];
              else {
                YF(YY[To[7]] += YY[To[42]] * To[34], YY[To[8]] |= YY[To[7]] << YY[To[36]], YY[To[36]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[16]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[36]] -= To[11])
                } while (YY[To[36]] > To[26]);
                YY[To[7]] = -To[2]
              } return YY[To[7]] > -To[2] && YY[To[16]].push((YY[To[8]] | YY[To[7]] << YY[To[36]]) & To[12]), So(YY[To[16]])
        }(to[YY[To[1]]]) : Wo[YY[To[1]]]
      }
      YY[To[13]] = To[2], Ro(To[138]) + "8" in Jo && function(...YY) {
        function QY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[2]] = '<iDXnModGKCaF+;&89LEtu_0|#sxZYH(l=!P"g^T2`)f5%{evV1qJAzU/.NOcIm@bhpk]4~[r}>Bj6W$w7R?Q3yS*:,', YY[To[22]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[22]].length, YY[To[115]] = [], YY[To[8]] = To[1], YY[To[36]] = To[1], YY[-To[74]] = -To[2]), YY[To[143]] = To[1]; YY[To[143]] < YY[To[21]]; YY[To[143]]++)
            if (YY[To[32]] = YY[To[2]].indexOf(YY[To[22]][YY[To[143]]]), YY[To[32]] !== -To[2])
              if (YY[-To[74]] < To[1]) YY[-To[74]] = YY[To[32]];
              else {
                YF(YY[-To[74]] += YY[To[32]] * To[34], YY[To[8]] |= YY[-To[74]] << YY[To[36]], YY[To[36]] += (YY[-To[74]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[115]].push(YY[To[8]] & To[12]), YY[To[8]] >>= To[11], YY[To[36]] -= To[11])
                } while (YY[To[36]] > To[26]);
                YY[-To[74]] = -To[2]
              } return YY[-To[74]] > -To[2] && YY[To[115]].push((YY[To[8]] | YY[-To[74]] << YY[To[36]]) & To[12]), So(YY[To[115]])
        }

        function bY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = QY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }
        YY[To[13]] = To[1], YF(YY[To[5]] = Ro(To[46]) + bY(To[143]) + bY(To[147]) + bY(163) + bY(164), YY[-To[145]] = bY(To[133]) + bY(To[59]) + bY(167) + "?", YY[To[59]] = bY(168) + bY(To[20]) + bY(170) + bY(171) + bY(172) + bY(To[137]) + bY(174) + To[144], YY[To[5]].match(YY[-To[145]] + YY[To[59]]))
      }();
      const bY = nC(YY[To[1]]);
      if (bY[QY(To[66]) + QY(176)]) {
        function lY(...YY) {
          for (YF(YY[To[13]] = To[2], YY[To[5]] = '(7%ixBP@X5*[:rg9~eQ#A<2]LMw!.vS,$?84")qbnIU>s/W0kt}&`TjV^=ZyRFuf|1+zKm6JaE3DYhco{p_HOCGlNd;', YY[To[19]] = "" + (YY[To[1]] || ""), YY[To[21]] = YY[To[19]].length, YY[To[16]] = [], YY[To[48]] = To[1], YY[To[146]] = To[1], YY[To[7]] = -To[2]), YY[To[11]] = To[1]; YY[To[11]] < YY[To[21]]; YY[To[11]]++)
            if (YY[To[32]] = YY[To[5]].indexOf(YY[To[19]][YY[To[11]]]), YY[To[32]] !== -To[2])
              if (YY[To[7]] < To[1]) YY[To[7]] = YY[To[32]];
              else {
                YF(YY[To[7]] += YY[To[32]] * To[34], YY[To[48]] |= YY[To[7]] << YY[To[146]], YY[To[146]] += (YY[To[7]] & To[37]) > To[38] ? To[39] : To[40]);
                do {
                  YF(YY[To[16]].push(YY[To[48]] & To[12]), YY[To[48]] >>= To[11], YY[To[146]] -= To[11])
                } while (YY[To[146]] > To[26]);
                YY[To[7]] = -To[2]
              } return YY[To[7]] > -To[2] && YY[To[16]].push((YY[To[48]] | YY[To[7]] << YY[To[146]]) & To[12]), So(YY[To[16]])
        }

        function HY(...YY) {
          return YY[To[13]] = To[2], typeof Wo[YY[To[1]]] === To[17] ? Wo[YY[To[1]]] = lY(to[YY[To[1]]]) : Wo[YY[To[1]]]
        }

        function vY(...YY) {
          YF(YY[To[13]] = To[1], YY[To[85]] = function(...QY) {
            return YF(QY[To[13]] = To[4], QY[-To[147]] = {}), QY[To[19]].length !== QY[To[1]].length + QY[To[2]].length ? To[64] : YY[To[2]](QY[To[1]], QY[To[2]], QY[To[19]], To[1], To[1], To[1], QY[-To[147]])
          }, YY[To[2]] = function(...QY) {
            return YF(QY[To[13]] = To[26], QY[To[5]] = To[64]), QY[To[8]] >= QY[To[19]].length ? To[148] : QY[To[9]]["" + QY[To[4]] + QY[To[16]] + QY[To[8]]] !== To[18] ? QY[To[9]]["" + QY[To[4]] + QY[To[16]] + QY[To[8]]] : (QY[To[19]][QY[To[8]]] === QY[To[1]][QY[To[4]]] && QY[To[19]][QY[To[8]]] === QY[To[2]][QY[To[16]]] ? QY[To[5]] = YY[To[2]](QY[To[1]], QY[To[2]], QY[To[19]], QY[To[4]] + To[2], QY[To[16]], QY[To[8]] + To[2], QY[To[9]]) || YY[To[2]](QY[To[1]], QY[To[2]], QY[To[19]], QY[To[4]], QY[To[16]] + To[2], QY[To[8]] + To[2], QY[To[9]]) : QY[To[19]][QY[To[8]]] === QY[To[1]][QY[To[4]]] ? QY[To[5]] = YY[To[2]](QY[To[1]], QY[To[2]], QY[To[19]], QY[To[4]] + To[2], QY[To[16]], QY[To[8]] + To[2], QY[To[9]]) : QY[To[19]][QY[To[8]]] === QY[To[2]][QY[To[16]]] && (QY[To[5]] = YY[To[2]](QY[To[1]], QY[To[2]], QY[To[19]], QY[To[4]], QY[To[16]] + To[2], QY[To[8]] + To[2], QY[To[9]])), QY[To[9]]["" + QY[To[4]] + QY[To[16]] + QY[To[8]]] = QY[To[5]], QY[To[5]])
          }, console.log(YY[To[85]]))
        }
        return QY(177) in Jo && vY(),
          function(YY) {
            var QY, bY, lY, HY, vY;
            const qY = null === (QY = YY.meta) || void 0 === QY ? void 0 : QY.formatVersion;
            if (!(0, sC.j)(qY)) throw new Error(`Unsupported recording format version: ${qY}`);
            if (!Array.isArray(YY.initialChunks) || !Array.isArray(YY.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const VY of YY.ticks)
              if (!Array.isArray(VY.structuralEvents) || !Array.isArray(VY.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const BY = {
              ...YY.meta
            };
            return BY.formatVersion = 9, (0, CQ.E)(BY.variation) && delete BY.variation, {
              meta: BY,
              initialChunks: YY.initialChunks.map((YY => {
                var QY;
                return {
                  chunkPos: YY.chunkPos,
                  rle: po(YY.rle),
                  sharedBlockData: null !== (QY = oo("sharedBlockData", YY.sharedBlockData)) && void 0 !== QY ? QY : []
                }
              })),
              ticks: YY.ticks.map(io),
              editState: {
                cameraKeyframes: null !== (bY = null === (lY = YY.editState) || void 0 === lY ? void 0 : lY.cameraKeyframes) && void 0 !== bY ? bY : [],
                playbackMark: null !== (HY = null === (vY = YY.editState) || void 0 === vY ? void 0 : vY.playbackMark) && void 0 !== HY ? HY : null
              }
            }
          }(AC(bY[To[149]])[QY(178)](bY[QY(179) + HY(180)]))
      }
      throw new Yo(bY[To[149]])
    });
    var QF = bY(845);
    const bF = {
      description: "Bloxd Replay",
      accept: {
        [Df.f]: Df.e
      }
    };

    function lF() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, QF.e)()
    }

    function HF(YY) {
      return YY instanceof DOMException && "AbortError" === YY.name
    }
    async function vF(YY) {
      if (YY && await async function(YY) {
          const QY = {
            mode: "readwrite"
          };
          return "granted" === await YY.queryPermission(QY) || "granted" === await YY.requestPermission(QY)
        }(YY)) return YY;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, Df.q)(),
          types: [bF]
        })
      } catch (QY) {
        if (HF(QY)) return null;
        throw QY
      }
    }
    async function qF(YY, QY) {
      const bY = await YY.createWritable();
      await bY.write(new Blob([QY], {
        type: Df.f
      })), await bY.close()
    }
    var BF = bY(12191);
    let VF = !1;
    async function yF(YY, QY) {
      var bY, lY;
      const {
        files: HY
      } = QY, vY = HY.replayKey();
      if (null === vY) return "none";
      if (VF) throw new Error(BF.e.saveBusy.text);
      const qY = null !== (bY = null === (lY = HY.saveRefusal) || void 0 === lY ? void 0 : lY.call(HY)) && void 0 !== bY ? bY : null;
      if (null !== qY) throw new Error(qY);
      if (!QY.pickerSupported() && !QY.downloadSupported()) throw new Error(BF.e.appCantSave.text);
      VF = !0;
      try {
        return await async function(YY, QY, bY) {
          const {
            files: lY
          } = QY, HY = () => lY.replayKey() === bY, vY = (YY, QY) => {
            HY() && lY.markSaved(YY, QY)
          };
          let qY = null;
          if (QY.pickerSupported()) {
            try {
              if (qY = await QY.chooseFile(YY ? null : lY.fileHandle()), null === qY) return "iQ"
            } catch (VY) {
              QY.onFallback(VY)
            }
            if (!HY()) throw new Error(BF.e.saveClosed.text)
          }
          const BY = await lY.encode();
          if (null === BY) {
            if (null !== qY) throw new Error(BF.e.saveClosed.text);
            return "none"
          }
          if (null !== qY) try {
            return await QY.write(qY, BY), vY(qY), "written"
          } catch (VY) {
            QY.onFallback(VY)
          }
          return vY(null, QY.download(BY)), "downloaded"
        }(YY, QY, vY)
      } finally {
        VF = !1
      }
    }
    var pF = bY(42007),
      ZF = bY(12185);
    const fF = [1, 2, 4, 8, 16, 32, 64];

    function CF(YY, QY) {
      return Math.max(0, Math.min(YY, QY))
    }

    function oF(YY, QY, bY) {
      return bY <= QY ? 0 : (YY - QY) / (bY - QY) * 100
    }

    function FF(YY, QY, bY) {
      const lY = bY - QY;
      return Math.round(QY + YY / 100 * lY)
    }

    function xF(YY, QY) {
      const bY = Math.floor(YY / QY / 60),
        lY = Math.floor(YY / QY % 60),
        HY = YY % QY;
      return `${bY.toString().padStart(2,"0")}:${lY.toString().padStart(2,"0")}:${HY.toString().padStart(2,"0")}`
    }

    function KF(YY) {
      return Number.isInteger(YY) || fF.includes(YY) ? `${Math.round(YY)}\xd7` : `${YY.toFixed(1)}\xd7`
    }

    function eF(YY, QY) {
      const bY = fF.indexOf(YY);
      if (-1 !== bY) return "in" === QY ? fF[Math.min(bY + 1, fF.length - 1)] : fF[Math.max(bY - 1, 0)];
      if ("in" === QY) {
        for (const QY of fF)
          if (QY >= YY) return QY;
        return YY
      }
      for (let lY = fF.length - 1; lY >= 0; lY--)
        if (fF[lY] <= YY) return fF[lY];
      return fF[0]
    }

    function DF(YY, QY) {
      const bY = QY.getBoundingClientRect();
      if (bY.width <= 0) return 0;
      const lY = (YY - bY.left) / bY.width * 100;
      return Math.max(0, Math.min(100, lY))
    }

    function GF(YY, QY) {
      return QY <= 0 ? 0 : YY / QY * 100
    }

    function AF(YY, QY, bY) {
      const lY = [];
      let HY = Math.ceil(YY / bY) * bY;
      for (; HY <= QY;) lY.push(HY), HY += bY;
      return lY
    }
    var LF = bY(42016);
    const mF = [{
        label: "Linear",
        easing: LF.h
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: LF.f
      }, {
        label: "Ease Out",
        easing: LF.g
      }, {
        label: "Ease In Out",
        easing: LF.d
      }],
      PF = 200,
      rF = 150;

    function jF(YY) {
      const QY = YY => Number(YY.toFixed(3)).toString();
      return `cubic-bezier(${QY(YY[0])}, ${QY(YY[1])}, ${QY(YY[2])}, ${QY(YY[3])})`
    }

    function cF(YY, QY) {
      return {
        cx: 25 + YY * rF,
        cy: 25 + (1 - QY) * rF
      }
    }

    function hF(YY, QY, bY) {
      const lY = YY - bY.left,
        HY = QY - bY.top;
      return {
        x: MY.d.clamp((lY - 25) / rF, 0, 1),
        y: MY.d.clamp(1 - (HY - 25) / rF, -1, 2)
      }
    }

    function wF(YY, QY, bY, lY, HY) {
      return {
        x: (0, LF.s)(YY, bY, HY),
        y: (0, LF.s)(QY, lY, HY)
      }
    }
    const dF = (0, HY.memo)((function(YY) {
        let {
          value: QY,
          onChange: bY
        } = YY;
        const lY = (0, HY.useRef)(null),
          vY = (0, HY.useRef)(null),
          [qY, BY] = (0, HY.useState)(null),
          VY = (0, HY.useCallback)((() => {
            const YY = lY.current;
            if (!YY) return;
            const bY = YY.getContext("2d");
            if (!bY) return;
            const HY = window.devicePixelRatio || 1;
            YY.width = PF * HY, YY.height = PF * HY, bY.setTransform(HY, 0, 0, HY, 0, 0), bY.clearRect(0, 0, PF, PF), bY.fillStyle = "rgba(38, 52, 93, 0.85)", bY.fillRect(0, 0, PF, PF), bY.beginPath();
            const vY = cF(0, 0),
              BY = cF(1, 1);
            bY.moveTo(vY.cx, vY.cy), bY.lineTo(BY.cx, BY.cy), bY.strokeStyle = "rgba(164, 164, 164, 0.35)", bY.setLineDash([3, 3]), bY.stroke(), bY.setLineDash([]);
            const [VY, yY, pY, ZY] = QY, fY = cF(VY, yY), CY = cF(pY, ZY);
            bY.strokeStyle = "rgba(252, 211, 115, 0.55)", bY.lineWidth = 1.5, bY.beginPath(), bY.moveTo(vY.cx, vY.cy), bY.lineTo(fY.cx, fY.cy), bY.moveTo(BY.cx, BY.cy), bY.lineTo(CY.cx, CY.cy), bY.stroke(), bY.strokeStyle = "#fcd373", bY.lineWidth = 2, bY.beginPath();
            for (let QY = 0; QY <= 50; QY++) {
              const YY = wF(VY, yY, pY, ZY, QY / 50),
                lY = cF(YY.x, YY.y);
              0 === QY ? bY.moveTo(lY.cx, lY.cy) : bY.lineTo(lY.cx, lY.cy)
            }
            bY.stroke();
            const oY = (YY, QY, lY) => {
              bY.beginPath(), bY.arc(YY, QY, lY ? 6 : 5, 0, 2 * Math.PI), bY.fillStyle = lY ? "#ffb914" : "#fcd373", bY.fill(), bY.strokeStyle = "#1a1f2e", bY.lineWidth = 1.5, bY.stroke()
            };
            oY(fY.cx, fY.cy, "p1" === qY), oY(CY.cx, CY.cy, "p2" === qY)
          }), [qY, QY]);
        (0, HY.useEffect)((() => {
          VY()
        }), [VY]);
        const yY = (0, HY.useCallback)(((YY, HY) => {
            const qY = lY.current,
              BY = vY.current;
            if (!qY || !BY) return;
            const VY = qY.getBoundingClientRect(),
              {
                x: yY,
                y: pY
              } = hF(YY, HY, VY);
            bY("p1" === BY ? [yY, pY, QY[2], QY[3]] : [QY[0], QY[1], yY, pY])
          }), [bY, QY]),
          ZY = (0, HY.useCallback)((YY => {
            const bY = lY.current;
            if (!bY) return;
            const HY = bY.getBoundingClientRect();
            let {
              x: qY,
              y: VY
            } = hF(YY.clientX, YY.clientY, HY);
            qY = MY.d.clamp(qY, 0, 1), VY = MY.d.clamp(VY, 0, 1);
            const [pY, ZY, fY, CY] = QY.map((YY => MY.d.clamp(YY, 0, 1))), oY = Math.hypot(qY - pY, VY - ZY), FY = Math.hypot(qY - fY, VY - CY), xY = oY <= FY ? "p1" : "p2";
            ("p1" === xY ? oY : FY) > .12 || (vY.current = xY, BY(xY), bY.setPointerCapture(YY.pointerId), yY(YY.clientX, YY.clientY))
          }), [yY, QY]),
          fY = (0, HY.useCallback)((YY => {
            vY.current && yY(YY.clientX, YY.clientY)
          }), [yY]),
          CY = (0, HY.useCallback)((YY => {
            vY.current = null, BY(null), YY.currentTarget.hasPointerCapture(YY.pointerId) && YY.currentTarget.releasePointerCapture(YY.pointerId)
          }), []);
        return (0, pY.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, pY.jsx)("canvas", {
            ref: lY,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: PF,
              height: PF
            },
            onPointerDown: ZY,
            onPointerMove: fY,
            onPointerUp: CY,
            onPointerCancel: CY
          }), (0, pY.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: jF(QY)
          })]
        })
      })),
      gF = 12;

    function zF(YY) {
      return {
        left: YY.left + YY.width / 2,
        top: YY.top - 8
      }
    }

    function iF(YY, QY) {
      const [bY, lY] = (0, HY.useState)(null);
      return (0, HY.useLayoutEffect)((() => {
        const bY = YY.current;
        if (!bY) return;
        const {
          width: HY,
          height: vY
        } = bY.getBoundingClientRect();
        lY(function(YY, QY, bY) {
          const lY = window.innerWidth,
            HY = window.innerHeight,
            vY = QY / 2;
          let qY = YY.left + YY.width / 2;
          qY = Math.max(gF + vY, Math.min(qY, lY - gF - vY));
          const BY = YY.top - 8 - gF,
            VY = HY - YY.bottom - 8 - gF,
            yY = BY < bY && VY >= BY;
          let pY;
          yY ? (pY = YY.bottom + 8, pY + bY > HY - gF && (pY = HY - gF - bY), pY = Math.max(gF, pY)) : (pY = YY.top - 8, pY - bY < gF && (pY = gF + bY));
          return {
            left: qY,
            top: pY,
            placeBelow: yY
          }
        }(QY, HY, vY))
      }), [QY, YY]), bY
    }

    function uF(YY, QY, bY) {
      (0, HY.useEffect)((() => (0, Cy.b)("pointerdown", (lY => {
        var HY, vY;
        const qY = lY.target;
        qY instanceof Node && (null !== (HY = YY.current) && void 0 !== HY && HY.contains(qY) || null !== bY && void 0 !== bY && null !== (vY = bY.current) && void 0 !== vY && vY.contains(qY) || (0, fb.o)(qY) || QY())
      }))), [bY, QY, YY])
    }

    function OF(YY) {
      let {
        label: QY,
        value: bY,
        onChange: lY
      } = YY;
      return (0, pY.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, pY.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: QY
        }), (0, pY.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((YY, QY) => (0, pY.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, pY.jsx)("span", {
              children: YY
            }), (0, pY.jsx)("input", {
              type: "number",
              step: "any",
              value: bY[QY],
              onChange: YY => {
                const HY = Number.parseFloat(YY.target.value);
                if (Number.isNaN(HY)) return;
                const vY = [bY[0], bY[1], bY[2]];
                vY[QY] = HY, lY(vY)
              }
            })]
          }, YY)))
        })]
      })
    }
    const WF = (0, HY.memo)((function(YY) {
        var QY, bY, lY;
        let {
          keyframe: vY,
          anchor: BY,
          hasOutgoingSegment: VY,
          onClose: yY,
          onApply: ZY,
          onDelete: fY,
          onUseCurrentCamera: CY
        } = YY;
        const oY = (0, HY.useRef)(null),
          FY = iF(oY, BY.rect),
          [xY, KY] = (0, HY.useState)((() => [vY.position[0], vY.position[1], vY.position[2]])),
          [eY, DY] = (0, HY.useState)((() => [vY.direction[0], vY.direction[1], vY.direction[2]])),
          [GY, AY] = (0, HY.useState)((() => vY.easing));
        (0, HY.useEffect)((() => {
          KY([vY.position[0], vY.position[1], vY.position[2]]), DY([vY.direction[0], vY.direction[1], vY.direction[2]]), AY(vY.easing)
        }), [vY]), uF(oY, yY);
        const LY = (0, HY.useCallback)((() => {
            ZY({
              AZ: vY.AZ,
              position: xY,
              direction: eY,
              easing: GY
            }), yY()
          }), [eY, GY, vY.AZ, ZY, yY, xY]),
          mY = (0, HY.useCallback)((() => {
            fY(vY.AZ), yY()
          }), [vY.AZ, fY, yY]),
          PY = (0, HY.useCallback)((() => {
            const YY = CY();
            YY && (KY([YY.position[0], YY.position[1], YY.position[2]]), DY([YY.direction[0], YY.direction[1], YY.direction[2]]))
          }), [CY]),
          rY = zF(BY.rect);
        return (0, pY.jsxs)(LH.c, {
          level: 3,
          ref: oY,
          className: qY()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (QY = null === FY || void 0 === FY ? void 0 : FY.placeBelow) && void 0 !== QY && QY,
            Positioned: null !== FY
          }),
          style: {
            left: `${null!==(bY=null===FY||void 0===FY?void 0:FY.left)&&void 0!==bY?bY:rY.left}px`,
            top: `${null!==(lY=null===FY||void 0===FY?void 0:FY.top)&&void 0!==lY?lY:rY.top}px`
          },
          onPointerDown: YY => {
            YY.stopPropagation()
          },
          children: [(0, pY.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, pY.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, pY.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", BY.AZ]
            })]
          }), (0, pY.jsx)(OF, {
            label: "Position",
            value: xY,
            onChange: KY
          }), (0, pY.jsx)(OF, {
            label: "Direction",
            value: eY,
            onChange: DY
          }), VY && (0, pY.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, pY.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, pY.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: mF.map((YY => {
                const QY = (bY = GY, lY = YY.easing, bY[0] === lY[0] && bY[1] === lY[1] && bY[2] === lY[2] && bY[3] === lY[3]);
                var bY, lY;
                return (0, pY.jsx)(PH.Y, {
                  className: qY()("ReplayKeyframePopoverPreset", {
                    Active: QY
                  }),
                  onClick: () => {
                    AY(YY.easing)
                  },
                  children: YY.label
                }, YY.label)
              }))
            }), (0, pY.jsx)(dF, {
              value: GY,
              onChange: AY
            })]
          }), (0, pY.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, pY.jsx)(PH.e, {
              className: "ReplayViewerCompactButton",
              onClick: PY,
              children: "Use current view"
            }), (0, pY.jsx)(PH.n, {
              className: "ReplayViewerCompactButton",
              onClick: LY,
              children: "Apply"
            }), (0, pY.jsx)(PH.R, {
              className: "ReplayViewerCompactButton",
              onClick: mY,
              children: "Delete"
            })]
          })]
        })
      })),
      tF = (0, HY.memo)((function(YY) {
        var QY, bY, lY;
        let {
          anchor: vY,
          hasPlaybackMark: BY,
          onClose: VY,
          onMark: yY,
          onZoom: ZY,
          onCrop: fY,
          onDeleteKeyframes: CY,
          onClearMark: oY
        } = YY;
        const FY = (0, HY.useRef)(null),
          xY = iF(FY, vY.rect),
          KY = zF(vY.rect),
          eY = {
            startTick: vY.startTick,
            endTick: vY.endTick
          },
          DY = vY.endTick > vY.startTick;
        return uF(FY, VY), (0, pY.jsx)(LH.c, {
          level: 3,
          ref: FY,
          className: qY()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (QY = null === xY || void 0 === xY ? void 0 : xY.placeBelow) && void 0 !== QY && QY,
            Positioned: null !== xY
          }),
          style: {
            left: `${null!==(bY=null===xY||void 0===xY?void 0:xY.left)&&void 0!==bY?bY:KY.left}px`,
            top: `${null!==(lY=null===xY||void 0===xY?void 0:xY.top)&&void 0!==lY?lY:KY.top}px`
          },
          onPointerDown: YY => {
            YY.stopPropagation()
          },
          children: (0, pY.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, pY.jsx)(PH.n, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                yY(eY)
              },
              disabled: !DY,
              children: (0, pY.jsx)("span", {
                children: " Play range "
              })
            }), (0, pY.jsx)(PH.e, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                ZY(eY)
              },
              children: (0, pY.jsx)("span", {
                children: " Zoom "
              })
            }), (0, pY.jsx)(PH.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                fY(eY)
              },
              disabled: !DY,
              children: (0, pY.jsx)("span", {
                children: " Crop "
              })
            }), (0, pY.jsx)(PH.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                CY(eY)
              },
              children: (0, pY.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), BY && (0, pY.jsx)(PH.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                oY()
              },
              children: (0, pY.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var EF = bY(4846);

    function UF(YY) {
      YY.stopPropagation()
    }

    function NF(YY) {
      let {
        cluster: QY,
        Yf: bY,
        onSeek: lY
      } = YY;
      const [HY] = QY.markers, vY = QY.markers.length, qY = QY.markers.every((YY => YY.tone === HY.tone));
      return (0, pY.jsx)(OY.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, pY.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: QY.markers.map(((YY, QY) => (0, pY.jsxs)("div", {
            children: [(0, pY.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: xF(YY.AZ, bY)
            }), " ", YY.label]
          }, QY)))
        }),
        children: (0, pY.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": qY ? HY.tone : "neutral",
          style: {
            left: `${QY.left}%`
          },
          onPointerDown: UF,
          onClick: () => {
            lY(HY.AZ)
          },
          "aria-label": 1 === vY ? HY.label : `${vY} moments, the first: ${HY.label}`,
          children: 1 === vY ? (0, pY.jsx)(WY.e, {
            name: HY.icon
          }) : vY
        })
      })
    }
    const IF = (0, HY.memo)((function(YY) {
        let {
          moments: QY,
          viewStart: bY,
          viewEnd: lY,
          Yf: vY,
          onSeekMoment: qY
        } = YY;
        const BY = (0, HY.useRef)(null),
          [VY, yY] = (0, HY.useState)({
            track: 0,
            marker: 0
          });
        (0, HY.useEffect)((() => {
          const YY = BY.current,
            QY = () => {
              yY({
                track: YY.clientWidth,
                marker: parseFloat(getComputedStyle(YY).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            bY = new ResizeObserver(QY);
          bY.observe(YY), window.addEventListener("resize", QY);
          const lY = window.matchMedia("(pointer: coarse)");
          return lY.addEventListener("change", QY), () => {
            bY.disconnect(), window.removeEventListener("resize", QY), lY.removeEventListener("change", QY)
          }
        }), []);
        const ZY = (0, HY.useMemo)((() => VY.track > 0 ? function(YY, QY, bY, lY, HY) {
          const vY = [];
          for (const qY of YY) {
            const YY = oF(qY.AZ, QY, bY),
              BY = vY[vY.length - 1];
            void 0 !== BY && (YY - BY.left) / 100 * lY < HY ? BY.markers.push(qY) : vY.push({
              left: YY,
              markers: [qY]
            })
          }
          return vY.flatMap((YY => {
            const lY = YY.markers.filter((YY => YY.AZ >= QY)),
              HY = 0 === lY.length ? -1 : oF(lY[0].AZ, QY, bY);
            return HY >= 0 && HY <= 100 ? [{
              left: HY,
              markers: lY
            }] : []
          }))
        }(QY.markers, bY, lY, VY.track, VY.marker) : []), [QY.markers, lY, bY, VY]);
        return (0, pY.jsx)("div", {
          ref: BY,
          className: "ReplayTimelineMoments",
          children: ZY.map((YY => (0, pY.jsx)(NF, {
            cluster: YY,
            Yf: vY,
            onSeek: qY
          }, YY.markers[0].AZ)))
        })
      })),
      sF = (0, HY.memo)((function(YY) {
        let {
          moments: QY
        } = YY;
        return null === QY.followed ? null : (0, pY.jsx)(EF.e, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, pY.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: QY.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: QY.scope,
          onChange: QY.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      nF = (0, HY.memo)((function(YY) {
        var QY, bY;
        let {
          maxTick: lY,
          displayTick: vY,
          Yf: BY,
          cameraKeyframes: VY,
          playbackMark: yY,
          moments: ZY,
          onSeek: fY,
          onPause: CY,
          onScrubTickChange: oY,
          onMoveCameraKeyframe: FY,
          onUpdateCameraKeyframe: xY,
          onDeleteCameraKeyframe: KY,
          onUseCurrentCamera: eY,
          onMarkRange: DY,
          onCropRange: GY,
          onDeleteKeyframesInRange: AY,
          onClearMark: LY,
          zoomLevel: mY,
          onZoomLevelChange: PY
        } = YY;
        const rY = (0, HY.useRef)(null),
          jY = (0, HY.useRef)(null),
          cY = (0, HY.useRef)(!1),
          hY = (0, HY.useRef)(!1),
          wY = (0, HY.useRef)(mY),
          dY = (0, HY.useRef)(null),
          gY = (0, HY.useRef)(null),
          zY = (0, HY.useRef)(null),
          iY = (0, HY.useRef)(null),
          [uY, OY] = (0, HY.useState)(null),
          [WY, tY] = (0, HY.useState)(vY),
          [EY, UY] = (0, HY.useState)(null),
          [NY, IY] = (0, HY.useState)(null),
          [sY, nY] = (0, HY.useState)(null),
          [MY, aY] = (0, HY.useState)(null),
          XY = (0, HY.useMemo)((() => VY.map((YY => YY.AZ))), [VY]),
          TY = null !== uY && void 0 !== uY ? uY : vY,
          {
            viewStart: RY,
            viewEnd: SY
          } = (0, HY.useMemo)((() => function(YY) {
            const QY = YY.maxTick + 1,
              bY = Math.max(1, Math.ceil(QY / YY.zoomLevel)),
              lY = Math.floor(bY / 2);
            let HY = YY.centerTick - lY;
            return HY = Math.max(0, Math.min(HY, YY.maxTick - bY + 1)), {
              viewStart: HY,
              viewEnd: Math.min(YY.maxTick, HY + bY - 1)
            }
          }({
            maxTick: lY,
            zoomLevel: mY,
            centerTick: WY
          })), [lY, mY, WY]);
        (0, HY.useEffect)((() => {
          if (null !== uY || null !== gY.current || null !== zY.current || null !== iY.current) return;
          if (cY.current) return void(cY.current = !1);
          if (hY.current) return void(hY.current = !1);
          const YY = wY.current !== mY;
          wY.current = mY, YY && tY(vY)
        }), [mY, vY, uY]);
        const JY = (0, HY.useCallback)((YY => {
            let QY = CF(YY, lY);
            return yY && (QY = Math.max(yY.inTick, Math.min(QY, yY.outTick))), QY
          }), [lY, yY]),
          kY = (0, HY.useCallback)((YY => {
            var QY;
            const bY = function(YY, QY, bY, lY) {
              const HY = null !== bY && (YY < bY.inTick || YY > bY.outTick),
                vY = null !== bY && null !== lY && bY.inTick === lY.inTick && bY.outTick === lY.outTick;
              return {
                AZ: Math.max(0, YY - 3 * QY),
                clearMark: HY && vY,
                pastMark: HY && !vY
              }
            }(YY, BY, yY, null !== (QY = null === ZY || void 0 === ZY ? void 0 : ZY.gameMark) && void 0 !== QY ? QY : null);
            bY.clearMark && LY(), bY.pastMark ? (CY(), fY(bY.AZ, {
              ignorePlaybackMark: !0
            })) : fY(bY.AZ)
          }), [null === ZY || void 0 === ZY ? void 0 : ZY.gameMark, LY, CY, fY, yY, BY]),
          YQ = (0, HY.useCallback)(((YY, QY) => {
            const bY = JY(YY);
            fY(bY), QY && tY(bY)
          }), [JY, fY]),
          QQ = (0, HY.useCallback)(((YY, QY) => {
            const bY = JY(YY);
            OY(bY), oY(bY), YQ(bY, QY)
          }), [JY, YQ, oY]),
          bQ = (0, HY.useCallback)((() => {
            OY((YY => (null !== YY && tY(YY), null))), oY(null)
          }), [oY]),
          lQ = (0, HY.useCallback)((() => {
            nY(null), aY(null)
          }), []),
          HQ = (0, HY.useCallback)((YY => {
            const QY = rY.current;
            if (!QY) return 0;
            return CF(FF(DF(YY, QY), RY, SY), lY)
          }), [lY, SY, RY]),
          vQ = (0, HY.useCallback)((YY => {
            const QY = jY.current;
            if (!QY) return 0;
            return CF(FF(DF(YY, QY), 0, lY), lY)
          }), [lY]),
          qQ = (0, HY.useMemo)((() => {
            if (!EY) return [...XY];
            const YY = XY.filter((YY => YY !== EY.fromTick));
            return YY.push(EY.previewTick), YY.sort(((YY, QY) => YY - QY)), YY
          }), [XY, EY]),
          BQ = (0, HY.useMemo)((() => {
            var YY;
            return NY && null !== (YY = VY.find((YY => YY.AZ === NY.AZ))) && void 0 !== YY ? YY : null
          }), [VY, NY]),
          VQ = (0, HY.useMemo)((() => !!BQ && VY.some((YY => YY.AZ > BQ.AZ))), [VY, BQ]);
        (0, HY.useEffect)((() => {
          NY && !BQ && IY(null)
        }), [NY, BQ]), (0, HY.useEffect)((() => {
          if (!MY) return () => {};
          const YY = YY => {
            "Escape" === YY.key && lQ()
          };
          return window.addEventListener("keydown", YY), () => {
            window.removeEventListener("keydown", YY)
          }
        }), [lQ, MY]);
        const yQ = (0, HY.useCallback)(((YY, QY) => {
            lQ(), CY(), fY(YY, {
              ignorePlaybackMark: !0
            }), IY({
              AZ: YY,
              rect: QY.getBoundingClientRect()
            })
          }), [lQ, CY, fY]),
          pQ = (0, HY.useCallback)(((YY, QY) => bY => {
            0 === bY.button && (bY.stopPropagation(), IY(null), lQ(), CY(), dY.current = {
              fromTick: YY,
              startX: bY.clientX,
              startY: bY.clientY,
              didDrag: !1,
              track: QY
            }, UY({
              fromTick: YY,
              previewTick: YY,
              track: QY
            }), bY.currentTarget.setPointerCapture(bY.pointerId))
          }), [lQ, CY]),
          ZQ = (0, HY.useCallback)((YY => {
            if (!EY) return;
            YY.stopPropagation();
            const QY = dY.current;
            if (QY && !QY.didDrag) {
              const bY = YY.clientX - QY.startX,
                lY = YY.clientY - QY.startY;
              Math.hypot(bY, lY) > 5 && (QY.didDrag = !0)
            }
            const bY = "detail" === EY.track ? HQ(YY.clientX) : vQ(YY.clientX);
            bY !== EY.previewTick && UY({
              ...EY,
              previewTick: bY
            })
          }), [EY, HQ, vQ]),
          fQ = (0, HY.useCallback)((YY => {
            if (!EY) return;
            YY.stopPropagation();
            const QY = dY.current,
              bY = "detail" === EY.track ? HQ(YY.clientX) : vQ(YY.clientX);
            QY && !QY.didDrag ? yQ(QY.fromTick, YY.currentTarget) : bY !== EY.fromTick && FY(EY.fromTick, bY), UY(null), dY.current = null, YY.currentTarget.releasePointerCapture(YY.pointerId)
          }), [EY, FY, yQ, HQ, vQ]),
          CQ = (0, HY.useCallback)((YY => {
            if (0 !== YY.button) return;
            IY(null), CY();
            const QY = HQ(YY.clientX);
            gY.current = {
              pointerId: YY.pointerId,
              startX: YY.clientX,
              startY: YY.clientY,
              startTick: QY,
              currentTick: QY,
              didSelect: !1
            }, nY(null), aY(null), YY.currentTarget.setPointerCapture(YY.pointerId)
          }), [CY, HQ]),
          oQ = (0, HY.useCallback)((YY => {
            const QY = gY.current;
            if (!QY || QY.pointerId !== YY.pointerId) return;
            const bY = HQ(YY.clientX);
            if (QY.currentTick = bY, !QY.didSelect) {
              const bY = YY.clientX - QY.startX,
                lY = YY.clientY - QY.startY;
              if (Math.hypot(bY, lY) <= 5) return;
              QY.didSelect = !0
            }
            const lY = Math.min(QY.startTick, bY),
              HY = Math.max(QY.startTick, bY);
            nY({
              startTick: lY,
              endTick: HY
            })
          }), [HQ]),
          FQ = (0, HY.useCallback)((YY => {
            const QY = gY.current;
            if (!QY || QY.pointerId !== YY.pointerId) return;
            if (gY.current = null, YY.currentTarget.releasePointerCapture(YY.pointerId), !QY.didSelect) return lQ(), void YQ(QY.startTick, !0);
            const bY = HQ(YY.clientX),
              lY = Math.min(QY.startTick, bY),
              HY = Math.max(QY.startTick, bY),
              vY = {
                startTick: lY,
                endTick: HY
              };
            nY(vY);
            const qY = rY.current;
            if (!qY) return;
            const BY = qY.getBoundingClientRect(),
              VY = oF(lY, RY, SY) / 100,
              yY = oF(HY, RY, SY) / 100,
              pY = BY.left + VY * BY.width,
              ZY = BY.left + yY * BY.width;
            aY({
              ...vY,
              rect: new DOMRect(pY, BY.top, Math.max(ZY - pY, 1), BY.height)
            })
          }), [lQ, YQ, HQ, SY, RY]),
          xQ = (0, HY.useCallback)((YY => QY => {
            if (0 !== QY.button) return;
            QY.stopPropagation(), IY(null), lQ(), CY(), zY.current = {
              pointerId: QY.pointerId,
              track: YY
            }, QY.currentTarget.setPointerCapture(QY.pointerId);
            const bY = "detail" === YY ? HQ(QY.clientX) : vQ(QY.clientX);
            QQ(bY, !1)
          }), [lQ, CY, QQ, HQ, vQ]),
          KQ = (0, HY.useCallback)((YY => {
            const QY = zY.current;
            if (!QY || QY.pointerId !== YY.pointerId) return;
            YY.stopPropagation();
            const bY = "detail" === QY.track ? HQ(YY.clientX) : vQ(YY.clientX);
            QQ(bY, !1)
          }), [QQ, HQ, vQ]),
          eQ = (0, HY.useCallback)((YY => {
            const QY = zY.current;
            QY && QY.pointerId === YY.pointerId && (YY.stopPropagation(), zY.current = null, YY.currentTarget.releasePointerCapture(YY.pointerId), bQ())
          }), [bQ]),
          DQ = (0, HY.useCallback)((YY => {
            0 === YY.button && (lQ(), CY(), iY.current = {
              pointerId: YY.pointerId
            }, YY.currentTarget.setPointerCapture(YY.pointerId), QQ(vQ(YY.clientX), !0))
          }), [lQ, CY, QQ, vQ]),
          GQ = (0, HY.useCallback)((YY => {
            const QY = iY.current;
            QY && QY.pointerId === YY.pointerId && QQ(vQ(YY.clientX), !0)
          }), [QQ, vQ]),
          AQ = (0, HY.useCallback)((YY => {
            const QY = iY.current;
            QY && QY.pointerId === YY.pointerId && (iY.current = null, YY.currentTarget.releasePointerCapture(YY.pointerId), bQ())
          }), [bQ]),
          LQ = (0, HY.useCallback)((YY => {
            const QY = Math.max(1, YY.endTick - YY.startTick + 1),
              bY = lY + 1,
              HY = bY / QY,
              vY = Math.max(1, Math.ceil(bY / HY)),
              qY = YY.startTick + Math.floor((vY - 1) / 2);
            hY.current = !0, wY.current = HY, tY(CF(qY, lY)), PY(HY), lQ()
          }), [lQ, lY, PY]),
          mQ = (0, HY.useCallback)((YY => {
            DY(YY), lQ()
          }), [lQ, DY]),
          PQ = (0, HY.useCallback)((YY => {
            GY(YY), lQ()
          }), [lQ, GY]),
          rQ = (0, HY.useCallback)((YY => {
            AY(YY), lQ()
          }), [lQ, AY]),
          jQ = (0, HY.useCallback)((() => {
            LY(), lQ()
          }), [lQ, LY]);
        (0, HY.useEffect)((() => {
          const YY = rY.current;
          if (!YY) return () => {};
          const QY = QY => {
            QY.preventDefault();
            const bY = CF(FF(DF(QY.clientX, YY), RY, SY), lY),
              HY = QY.deltaY < 0 ? "in" : "out",
              vY = eF(mY, HY);
            vY !== mY && (cY.current = !0, tY(bY), PY(vY))
          };
          return YY.addEventListener("wheel", QY, {
            passive: !1
          }), () => {
            YY.removeEventListener("wheel", QY)
          }
        }), [lY, PY, SY, RY, mY]);
        const cQ = oF(TY, RY, SY),
          hQ = GF(TY, lY),
          wQ = GF(RY, lY),
          dQ = lY > 0 ? GF(SY, lY) : 100,
          gQ = null !== yY,
          zQ = null !== (QY = null === yY || void 0 === yY ? void 0 : yY.inTick) && void 0 !== QY ? QY : 0,
          iQ = null !== (bY = null === yY || void 0 === yY ? void 0 : yY.outTick) && void 0 !== bY ? bY : lY,
          uQ = GF(zQ, lY),
          OQ = Math.max(GF(iQ, lY) - uQ, 0),
          WQ = oF(Math.max(zQ, RY), RY, SY),
          tQ = oF(Math.min(iQ, SY), RY, SY),
          EQ = Math.max(tQ - WQ, 0),
          UQ = gQ && iQ >= RY && zQ <= SY,
          NQ = oF(zQ, RY, SY),
          IQ = oF(iQ, RY, SY),
          sQ = gQ && zQ >= RY && zQ <= SY,
          nQ = gQ && iQ >= RY && iQ <= SY,
          MQ = GF(zQ, lY),
          aQ = GF(iQ, lY),
          XQ = null !== sY && void 0 !== sY ? sY : MY ? {
            startTick: MY.startTick,
            endTick: MY.endTick
          } : null,
          TQ = XQ ? oF(Math.max(XQ.startTick, RY), RY, SY) : 0,
          RQ = XQ ? oF(Math.min(XQ.endTick, SY), RY, SY) : 0,
          SQ = Math.max(RQ - TQ, 0),
          JQ = null !== XQ && XQ.endTick >= RY && XQ.startTick <= SY,
          kQ = (0, HY.useMemo)((() => AF(0, lY, BY)), [lY, BY]),
          Yb = (0, HY.useMemo)((() => AF(RY, SY, BY)), [RY, SY, BY]),
          Qb = (0, HY.useMemo)((() => qQ.filter((YY => YY >= RY && YY <= SY))), [qQ, SY, RY]),
          bb = (0, HY.useCallback)(((YY, QY, bY) => {
            const HY = "detail" === QY ? oF(YY, RY, SY) : GF(YY, lY),
              vY = null !== EY && bY === EY.fromTick,
              BY = null !== NY && NY.AZ === bY;
            return (0, pY.jsx)("button", {
              type: "button",
              className: qY()("ReplayTimelineCameraKeyframeMarker", "detail" === QY ? "Detail" : "Overview", {
                Dragging: vY,
                Selected: BY
              }),
              style: {
                left: `${HY}%`
              },
              onPointerDown: pQ(bY, QY),
              onPointerMove: ZQ,
              onPointerUp: fQ,
              onPointerCancel: fQ,
              "aria-label": `Camera keyframe at tick ${bY}`
            }, `cam-${QY}-${bY}`)
          }), [pQ, NY, fQ, EY, lY, ZQ, SY, RY]),
          lb = (0, HY.useCallback)((YY => EY && YY === EY.previewTick ? EY.fromTick : YY), [EY]);
        return lY <= 0 ? null : (0, pY.jsxs)("div", {
          className: "ReplayTimeline",
          children: [NY && BQ && (0, Rq.createPortal)((0, pY.jsx)(WF, {
            keyframe: BQ,
            anchor: NY,
            hasOutgoingSegment: VQ,
            onClose: () => {
              IY(null)
            },
            onApply: xY,
            onDelete: KY,
            onUseCurrentCamera: eY
          }), document.body), MY && (0, Rq.createPortal)((0, pY.jsx)(tF, {
            anchor: MY,
            hasPlaybackMark: gQ,
            onClose: lQ,
            onMark: mQ,
            onZoom: LQ,
            onCrop: PQ,
            onDeleteKeyframes: rQ,
            onClearMark: jQ
          }), document.body), (0, pY.jsxs)("div", {
            className: qY()("ReplayTimelineOverviewSection", {
              Hidden: mY <= 1
            }),
            children: [(0, pY.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, pY.jsxs)("div", {
              ref: jY,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: DQ,
              onPointerMove: GQ,
              onPointerUp: AQ,
              onPointerCancel: AQ,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": lY,
              "aria-valuenow": TY,
              tabIndex: 0,
              children: [kQ.map((YY => {
                const QY = GF(YY, lY);
                return (0, pY.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${QY}%`
                  }
                }, YY)
              })), gQ && (0, pY.jsxs)(pY.Fragment, {
                children: [(0, pY.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${uQ}%`,
                    width: `${OQ}%`
                  }
                }), (0, pY.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${MQ}%`
                  },
                  "aria-hidden": !0
                }), (0, pY.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${aQ}%`
                  },
                  "aria-hidden": !0
                })]
              }), qQ.map((YY => bb(YY, "overview", lb(YY)))), (0, pY.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${wQ}%`,
                  width: `${Math.max(dQ-wQ,.5)}%`
                }
              }), (0, pY.jsx)("button", {
                type: "button",
                className: qY()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== uY
                }),
                style: {
                  left: `${hQ}%`
                },
                onPointerDown: xQ("overview"),
                onPointerMove: KQ,
                onPointerUp: eQ,
                onPointerCancel: eQ,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, pY.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, pY.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, pY.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), ZY && (0, pY.jsx)(sF, {
                moments: ZY
              }), (0, pY.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [xF(RY, BY), " \u2013 ", xF(SY, BY), mY > 1 && (0, pY.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: KF(mY)
                })]
              })]
            }), (0, pY.jsxs)("div", {
              ref: rY,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: CQ,
              onPointerMove: oQ,
              onPointerUp: FQ,
              onPointerCancel: FQ,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": RY,
              "aria-valuemax": SY,
              "aria-valuenow": TY,
              tabIndex: 0,
              children: [Yb.map((YY => {
                const QY = oF(YY, RY, SY);
                return (0, pY.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${QY}%`
                  }
                }, YY)
              })), UQ && (0, pY.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${WQ}%`,
                  width: `${EQ}%`
                }
              }), sQ && (0, pY.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${NQ}%`
                },
                "aria-label": `Play range start at tick ${zQ}`
              }), nQ && (0, pY.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${IQ}%`
                },
                "aria-label": `Play range end at tick ${iQ}`
              }), JQ && XQ && (0, pY.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${TQ}%`,
                  width: `${SQ}%`
                }
              }), ZY && (0, pY.jsx)(IF, {
                moments: ZY,
                viewStart: RY,
                viewEnd: SY,
                Yf: BY,
                onSeekMoment: kY
              }), Qb.map((YY => bb(YY, "detail", lb(YY)))), (0, pY.jsx)("button", {
                type: "button",
                className: qY()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== uY
                }),
                style: {
                  left: `${cQ}%`
                },
                onPointerDown: xQ("detail"),
                onPointerMove: KQ,
                onPointerUp: eQ,
                onPointerCancel: eQ,
                "aria-label": "Scrub playhead"
              })]
            }), (0, pY.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, pY.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var MF = bY(38678);
    const aF = (0, HY.memo)((function(YY) {
      let {
        enabled: QY
      } = YY;
      const bY = (0, HY.useRef)(!1),
        lY = (0, HY.useRef)(null),
        [vY, BY] = (0, HY.useState)(!1),
        VY = (0, HY.useCallback)((YY => {
          QY && 0 === YY.button && (bY.current = !0, BY(!0), lY.current = {
            x: YY.clientX,
            y: YY.clientY
          }, YY.currentTarget.setPointerCapture(YY.pointerId))
        }), [QY]),
        yY = (0, HY.useCallback)((YY => {
          if (!QY || !bY.current || !lY.current) return;
          const HY = YY.clientX - lY.current.x,
            vY = YY.clientY - lY.current.y;
          lY.current = {
            x: YY.clientX,
            y: YY.clientY
          }, oY.gameBridge.send("dragReplayCamera", {
            dx: HY,
            dy: vY
          })
        }), [QY]),
        ZY = (0, HY.useCallback)((YY => {
          bY.current && (bY.current = !1, BY(!1), lY.current = null, YY.currentTarget.releasePointerCapture(YY.pointerId))
        }), []);
      return QY ? (0, pY.jsx)("div", {
        className: qY()("ReplayViewerCameraDragSurface", {
          Dragging: vY
        }),
        onPointerDown: VY,
        onPointerMove: yY,
        onPointerUp: ZY,
        onPointerCancel: ZY,
        "aria-hidden": !0
      }) : null
    }));
    var XF = bY(6928),
      TF = bY(6922),
      RF = bY(6488);
    const SF = (0, HY.memo)((function(YY) {
        var QY, bY, lY;
        let {
          anchorRect: vY,
          anchorRef: BY,
          onClose: yY
        } = YY;
        const ZY = (0, HY.useRef)(null),
          fY = iF(ZY, vY),
          [CY, oY] = (0, HY.useState)(TF.b),
          FY = (0, HY.useMemo)((() => Object.values(CY).every((YY => YY))), [CY]);
        (0, VY.e)("replayViewer|uiVisibilityChanged", (() => {
          oY((0, TF.b)())
        })), uF(ZY, yY, BY);
        const xY = (0, HY.useCallback)(((YY, QY) => {
            (0, TF.d)(YY, QY), oY((0, TF.b)())
          }), []),
          KY = (0, HY.useCallback)((YY => {
            for (const {
                group: QY
              }
              of XF.i)(0, TF.d)(QY, YY);
            oY((0, TF.b)())
          }), []),
          eY = zF(vY);
        return (0, Rq.createPortal)((0, pY.jsxs)(LH.c, {
          level: 3,
          ref: ZY,
          className: qY()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (QY = null === fY || void 0 === fY ? void 0 : fY.placeBelow) && void 0 !== QY && QY,
            Positioned: null !== fY
          }),
          style: {
            left: `${null!==(bY=null===fY||void 0===fY?void 0:fY.left)&&void 0!==bY?bY:eY.left}px`,
            top: `${null!==(lY=null===fY||void 0===fY?void 0:fY.top)&&void 0!==lY?lY:eY.top}px`
          },
          onPointerDown: YY => {
            YY.stopPropagation()
          },
          children: [(0, pY.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, pY.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, pY.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, pY.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, pY.jsx)(RF.c, {
                checked: FY,
                onChange: YY => {
                  KY(YY.target.checked)
                }
              }), (0, pY.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), XF.i.map((YY => {
              let {
                group: QY,
                label: bY
              } = YY;
              return (0, pY.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, pY.jsx)(RF.c, {
                  checked: CY[QY],
                  onChange: YY => {
                    xY(QY, YY.target.checked)
                  }
                }), (0, pY.jsx)("span", {
                  children: bY
                })]
              }, QY)
            }))]
          })]
        }), document.body)
      })),
      JF = (0, HY.memo)((function(YY) {
        let {
          disabled: QY
        } = YY;
        const bY = (0, HY.useRef)(null),
          [lY, vY] = (0, HY.useState)(!1),
          [qY, BY] = (0, HY.useState)(null),
          VY = (0, HY.useCallback)((() => {
            bY.current && (BY(bY.current.getBoundingClientRect()), vY((YY => !YY)))
          }), []),
          yY = (0, HY.useCallback)((() => {
            vY(!1)
          }), []);
        return (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsx)("div", {
            ref: bY,
            children: (0, pY.jsx)(PH.e, {
              className: "ReplayViewerActionButton",
              onClick: VY,
              disabled: QY,
              children: (0, pY.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), lY && qY && (0, pY.jsx)(SF, {
            anchorRect: qY,
            anchorRef: bY,
            onClose: yY
          })]
        })
      })),
      kF = ["freeCamUp", "freeCamDown"];

    function Yx(YY, QY) {
      oY.gameBridge.send("holdReplayFreecamVertical", {
        action: YY,
        held: QY
      })
    }
    const Qx = (0, HY.memo)((function() {
      (0, HY.useEffect)((() => () => {
        ! function() {
          oY.gameBridge.send("moveReplayFreecam", null);
          for (const YY of kF) Yx(YY, !1)
        }()
      }), []);
      const YY = (0, HY.useCallback)((YY => {
          oY.gameBridge.send("moveReplayFreecam", YY)
        }), []),
        QY = (0, HY.useCallback)((YY => ({
          onTouchStart: QY => {
            QY.preventDefault(), QY.stopPropagation(), Yx(YY, !0)
          },
          onTouchEnd: QY => {
            QY.preventDefault(), QY.stopPropagation(), Yx(YY, !1)
          },
          onTouchCancel: QY => {
            QY.preventDefault(), QY.stopPropagation(), Yx(YY, !1)
          }
        })), []);
      return (0, pY.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, pY.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, pY.jsx)(xl, {
            onMove: YY,
            mode: "pinned"
          })
        }), (0, pY.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, pY.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...QY("freeCamUp"),
            children: (0, pY.jsx)(WY.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, pY.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...QY("freeCamDown"),
            children: (0, pY.jsx)(WY.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var bx = bY(5767),
      lx = bY(38713),
      Hx = bY(38673),
      vx = bY(38690),
      qx = bY(38704);
    const Bx = [],
      Vx = (0, HY.memo)((function() {
        const YY = (0, zQ.j)(),
          {
            gameState: QY
          } = (0, GY.o)(["gameState"]),
          bY = "inGame" === QY;
        return (0, TY.c)("replayViewerRequested", (YY => {
          (0, zQ.h)("toggle" === YY ? !(0, zQ.e)() : "open" === YY)
        })), (0, HY.useEffect)((() => {
          if (!bY) return;
          const YY = (0, ZF.j)();
          (0, pF.h)().then((QY => null !== QY ? ((0, zQ.h)(!0), (0, MF.e)(QY.bytes, QY.source)) : null === YY ? void 0 : (0, Hx.h)(YY))).catch((YY => {
            (0, zQ.h)(!0), (0, lx.d)(YY)
          }))
        }), [bY]), YY ? (0, pY.jsx)(yx, {}) : null
      })),
      yx = (0, HY.memo)((function() {
        var YY, QY, bY, lY, vY, BY, VY, yY, ZY, fY, CY, FY, xY;
        const KY = HY.useRef(null),
          [eY, DY] = (0, HY.useState)(1),
          [AY, LY] = (0, HY.useState)(null),
          [mY, PY] = (0, HY.useState)(!1),
          {
            isTouchScreen: rY
          } = (0, GY.o)(["isTouchScreen"]),
          jY = (0, TY.k)("replay"),
          cY = (0, TY.k)("replayEdits"),
          hY = null !== jY,
          wY = null !== (YY = null === jY || void 0 === jY ? void 0 : jY.AZ) && void 0 !== YY ? YY : 0,
          dY = null !== (QY = null === jY || void 0 === jY ? void 0 : jY.totalTicks) && void 0 !== QY ? QY : 0,
          gY = Math.max(0, dY - 1),
          zY = null !== (bY = null === jY || void 0 === jY ? void 0 : jY.playing) && void 0 !== bY && bY,
          iY = null !== (lY = null === jY || void 0 === jY ? void 0 : jY.speed) && void 0 !== lY ? lY : 1,
          uY = null !== (vY = null === jY || void 0 === jY ? void 0 : jY.Yf) && void 0 !== vY ? vY : 20,
          tY = null !== AY && void 0 !== AY ? AY : wY,
          EY = null !== (BY = null === jY || void 0 === jY ? void 0 : jY.freecam) && void 0 !== BY && BY,
          UY = null !== (VY = null === jY || void 0 === jY ? void 0 : jY.cameraMode) && void 0 !== VY ? VY : "recording",
          NY = null !== (yY = null === cY || void 0 === cY ? void 0 : cY.cameraKeyframes) && void 0 !== yY ? yY : Bx,
          IY = null !== (ZY = null === cY || void 0 === cY ? void 0 : cY.playbackMark) && void 0 !== ZY ? ZY : null,
          sY = (0, MF.f)(null !== (fY = null === jY || void 0 === jY ? void 0 : jY.id) && void 0 !== fY ? fY : null),
          nY = null !== (CY = null === cY || void 0 === cY ? void 0 : cY.fileName) && void 0 !== CY ? CY : null,
          MY = null !== (FY = null === cY || void 0 === cY ? void 0 : cY.unsavedChanges) && void 0 !== FY && FY,
          aY = null !== (xY = null === cY || void 0 === cY ? void 0 : cY.suggestSaveAs) && void 0 !== xY && xY,
          XY = (0, TY.k)("replayVideoExporting"),
          RY = !XY && hY && ("freecam" === UY || ("recording" === UY || "keyframe" === UY) && !zY),
          SY = rY && hY && "freecam" === UY && !XY && !mY;
        (0, Vb.d)(!0, !0, "ReplayViewerOverlay"), (0, HY.useEffect)((() => {
          oY.gameBridge.send("syncReplayCameraMode", null)
        }), [EY]);
        const JY = (0, HY.useCallback)(((YY, QY) => {
            oY.gameBridge.send("seekReplay", {
              AZ: YY,
              ignorePlaybackMark: null === QY || void 0 === QY ? void 0 : QY.ignorePlaybackMark
            })
          }), []),
          kY = (0, HY.useCallback)((() => {
            oY.gameBridge.send("setReplayPlaying", !1)
          }), []),
          YQ = (0, HY.useCallback)(((YY, QY) => {
            oY.gameBridge.send("moveReplayCameraKeyframe", {
              from: YY,
              to: QY
            })
          }), []),
          QQ = (0, HY.useCallback)((YY => {
            oY.gameBridge.send("setReplayCameraKeyframe", YY)
          }), []),
          bQ = (0, HY.useCallback)((YY => {
            oY.gameBridge.send("deleteReplayCameraKeyframes", {
              start: YY,
              end: YY
            })
          }), []),
          lQ = (0, HY.useCallback)((YY => {
            oY.gameBridge.send("deleteReplayCameraKeyframes", {
              start: YY.startTick,
              end: YY.endTick
            })
          }), []),
          HQ = (0, HY.useCallback)((() => oY.gameBridge.lookup("replayCamera", null)), []),
          vQ = (0, HY.useCallback)((YY => {
            LY(YY)
          }), []),
          qQ = (0, HY.useCallback)((YY => {
            oY.gameBridge.send("setReplayPlaybackMark", {
              inTick: YY.startTick,
              outTick: YY.endTick
            })
          }), []),
          BQ = (0, HY.useCallback)((() => {
            oY.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          VQ = (0, HY.useCallback)((YY => {
            const QY = oY.gameBridge.latest("replay");
            if (null === QY || YY.endTick <= YY.startTick) return;
            const bY = YY.startTick,
              lY = YY.endTick;
            il.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              destructive: !0,
              cancelText: "Cancel"
            }).getResult().then((YY => {
              var HY;
              if (!0 !== YY) return;
              if ((null === (HY = oY.gameBridge.latest("replay")) || void 0 === HY ? void 0 : HY.id) !== QY.id) return;
              oY.gameBridge.send("cropReplay", {
                start: bY,
                end: lY
              }) && ((0, MF.d)(QY.id, bY, lY), LY(null), DY(1))
            }))
          }), []),
          yQ = (0, HY.useCallback)(((YY, QY) => {
            DY(1), LY(null), (0, MF.e)(YY, QY).catch(lx.d)
          }), []),
          pQ = (0, HY.useCallback)(((YY, QY) => {
            (0, vx.b)().then((bY => {
              bY && yQ(YY, QY)
            }))
          }), [yQ]),
          ZQ = (0, HY.useCallback)((YY => {
            var QY;
            const bY = null === (QY = YY.target.files) || void 0 === QY ? void 0 : QY[0];
            if (YY.target.value = "", !bY) return;
            const lY = new FileReader;
            lY.onload = () => {
              pQ(new Uint8Array(lY.result), {
                fileName: bY.name
              })
            }, lY.onerror = () => {
              (0, lx.d)(lY.error)
            }, lY.readAsArrayBuffer(bY)
          }), [pQ]),
          fQ = (0, HY.useCallback)((() => {
            const YY = () => {
              null !== KY.current && (0, bx.e)(KY.current)
            };
            lF() ? async function() {
              try {
                const [YY] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [bF]
                }), QY = await YY.getFile();
                return {
                  handle: YY,
                  bytes: new Uint8Array(await QY.arrayBuffer())
                }
              } catch (YY) {
                if (HF(YY)) return null;
                throw YY
              }
            }().then((YY => {
              YY && pQ(YY.bytes, {
                fileHandle: YY.handle
              })
            })).catch((QY => {
              console.error(QY), il.NotificationProvider.showPromptPopup({
                title: lx.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((QY => {
                !0 === QY && YY()
              }))
            })): YY()
          }), [pQ]),
          CQ = (0, HY.useCallback)((async function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let QY;
            try {
              QY = await yF(YY, {
                files: (0, Kf.e)(),
                pickerSupported: lF,
                chooseFile: vF,
                write: qF,
                downloadSupported: Df.j,
                download: Df.n,
                onFallback: console.error
              })
            } catch (bY) {
              return void(0, lx.f)("Failed to save recording", bY)
            }
            "written" !== QY && "downloaded" !== QY || (() => {
              const YY = il.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                YY.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          oQ = (0, HY.useCallback)((YY => {
            oY.gameBridge.send("replayAction", YY)
          }), []),
          FQ = (0, HY.useCallback)((YY => {
            DY((QY => eF(QY, YY)))
          }), []),
          xQ = (0, HY.useCallback)((YY => {
            if (!oY.gameBridge.latest("replayVideoExporting")) switch (YY) {
              case "replayLoad":
                fQ();
                break;
              case "replaySave":
                CQ(!1);
                break;
              case "replaySaveAs":
                CQ(!0);
                break;
              case "replayTimelineZoomIn":
                FQ("in");
                break;
              case "replayTimelineZoomOut":
                FQ("out")
            }
          }), [fQ, CQ, FQ]);
        (0, TY.c)("replayUiActionRequested", xQ);
        const KQ = (0, HY.useCallback)((YY => {
            oY.gameBridge.send("setReplayCameraMode", YY)
          }), []),
          eQ = hY ? PH.e : PH.n,
          DQ = MY && !aY ? PH.n : PH.e,
          GQ = MY && aY ? PH.n : PH.e;
        return (0, pY.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, pY.jsx)(aF, {
            enabled: RY
          }), SY && (0, pY.jsx)(Qx, {}), (0, pY.jsx)("input", {
            ref: KY,
            type: "file",
            accept: Df.e,
            className: "ReplayViewerFileInput",
            onChange: ZQ
          }), (0, pY.jsxs)("div", {
            className: qY()("ReplayViewerBar", {
              Collapsed: mY
            }),
            children: [(0, pY.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                mY ? PY(!1) : hY ? PY(!0) : (0, zQ.d)()
              },
              "aria-expanded": !mY,
              "aria-label": mY ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, pY.jsx)(WY.e, {
                name: mY ? "angle-up" : "angle-down"
              })
            }), !mY && (0, pY.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [hY && dY > 0 && (0, pY.jsx)(nF, {
                maxTick: gY,
                displayTick: tY,
                Yf: uY,
                cameraKeyframes: NY,
                playbackMark: IY,
                moments: sY,
                onSeek: JY,
                onPause: kY,
                onScrubTickChange: vQ,
                onMoveCameraKeyframe: YQ,
                onUpdateCameraKeyframe: QQ,
                onDeleteCameraKeyframe: bQ,
                onUseCurrentCamera: HQ,
                onMarkRange: qQ,
                onCropRange: VQ,
                onDeleteKeyframesInRange: lQ,
                onClearMark: BQ,
                zoomLevel: eY,
                onZoomLevelChange: DY
              }, gY), (0, pY.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, pY.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, pY.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [hY && (0, pY.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== nY && void 0 !== nY ? nY : "Unsaved recording", MY ? " *" : ""]
                    }), (0, pY.jsxs)(eQ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xQ("replayLoad")
                      },
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, pY.jsxs)(PH.e, {
                      className: "ReplayViewerActionButton",
                      onClick: zQ.d,
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, pY.jsxs)(DQ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xQ("replaySave")
                      },
                      disabled: !hY,
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, pY.jsxs)(PH.e, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        oY.gameBridge.send("leaveGame", {
                          reloadPath: (0, qx.g)()
                        })
                      },
                      disabled: !hY,
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, pY.jsxs)(GQ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xQ("replaySaveAs")
                      },
                      disabled: !hY,
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, pY.jsxs)(PH.e, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        oY.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !hY || 0 === dY || XY,
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, pY.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, pY.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, pY.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, pY.jsx)(MZ.b, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, pY.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, pY.jsx)(OY.g, {
                        tooltipInner: (0, pY.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, pY.jsxs)(PH.Y, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === UY,
                          onClick: () => {
                            KQ("recording")
                          },
                          disabled: !hY,
                          children: ["Recorded ", (0, pY.jsx)(WY.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, pY.jsx)(OY.g, {
                        tooltipInner: (0, pY.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, pY.jsxs)(PH.Y, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === UY,
                          onClick: () => {
                            KQ("freecam")
                          },
                          disabled: !hY,
                          children: ["Free ", (0, pY.jsx)(WY.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, pY.jsx)(OY.g, {
                        tooltipInner: (0, pY.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, pY.jsxs)(PH.Y, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === UY,
                          onClick: () => {
                            KQ("keyframe")
                          },
                          disabled: !hY,
                          children: ["Preview ", (0, pY.jsx)(WY.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, pY.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, pY.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, pY.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, pY.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: xF(tY, uY)
                      }), (0, pY.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, pY.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: xF(gY, uY)
                      })]
                    }), (0, pY.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", tY, " / ", gY]
                    })]
                  }), (0, pY.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, pY.jsxs)(PH.e, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        oQ("replaySkipBack")
                      },
                      disabled: !hY,
                      children: [(0, pY.jsxs)("span", {
                        children: [" ", (0, pY.jsx)(WY.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, pY.jsx)(MZ.b, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, pY.jsxs)(PH.n, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        oY.gameBridge.send("setReplayPlaying", !zY)
                      },
                      disabled: !hY,
                      children: [(0, pY.jsxs)("span", {
                        children: [" ", zY ? (0, pY.jsx)(WY.e, {
                          name: "pause"
                        }) : (0, pY.jsx)(WY.e, {
                          name: "play"
                        }), " "]
                      }), (0, pY.jsx)(MZ.b, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, pY.jsxs)(PH.e, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        oQ("replaySkipForward")
                      },
                      disabled: !hY,
                      children: [(0, pY.jsxs)("span", {
                        children: [" ", (0, pY.jsx)(WY.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, pY.jsx)(MZ.b, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, pY.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, pY.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, pY.jsxs)(PH.n, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        oQ("replayRecordKeyframe")
                      },
                      disabled: !hY,
                      children: [(0, pY.jsx)(MZ.b, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, pY.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, pY.jsx)(JF, {
                      disabled: !hY
                    }), IY && (0, pY.jsx)(PH.Y, {
                      className: "ReplayViewerActionButton",
                      onClick: BQ,
                      disabled: !hY,
                      children: (0, pY.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, pY.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, pY.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, pY.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, pY.jsx)(PH.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          oQ("replaySpeedDown")
                        },
                        disabled: !hY || (0, ef.g)(iY),
                        children: (0, pY.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, pY.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [iY, "\xd7"]
                      }), (0, pY.jsx)(PH.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          oQ("replaySpeedUp")
                        },
                        disabled: !hY || (0, ef.c)(iY),
                        children: (0, pY.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, pY.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, pY.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, pY.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, pY.jsxs)(PH.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          xQ("replayTimelineZoomOut")
                        },
                        disabled: !hY || eY <= fF[0],
                        children: [(0, pY.jsx)("span", {
                          children: " \u2212 "
                        }), (0, pY.jsx)(MZ.b, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, pY.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: KF(eY)
                      }), (0, pY.jsxs)(PH.e, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          xQ("replayTimelineZoomIn")
                        },
                        disabled: !hY || eY >= fF[fF.length - 1],
                        children: [(0, pY.jsx)("span", {
                          children: " + "
                        }), (0, pY.jsx)(MZ.b, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, pY.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !hY && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var px = bY(1765);

    function Zx() {
      const [, YY] = (0, HY.useState)(0);
      return (0, VY.e)("replayViewer|uiVisibilityChanged", (() => {
          YY((YY => YY + 1))
        })), (0, VY.e)("replayViewer|replayLoaded", (() => {
          YY((YY => YY + 1))
        })),
        function() {
          if (!(0, px.g)()) return {};
          const YY = {
              [XF.e]: "true"
            },
            QY = (0, TF.b)();
          for (const {
              group: bY,
              dataAttr: lY
            }
            of XF.i) lY && !QY[bY] && (YY[lY] = "true");
          return YY
        }()
    }
    var fx = bY(38307),
      Cx = bY(11876);
    const ox = new Set(Object.values(aY.q));

    function Fx(YY) {
      oY.gameBridge.send("pressCustomButton", {
        id: YY,
        down: !0
      }), oY.gameBridge.send("pressCustomButton", {
        id: YY,
        down: !1
      })
    }
    var xx = bY(11866);
    const Kx = (0, HY.memo)((function() {
      var YY, QY, bY;
      const lY = (0, AY.k)("customButtons");
      (0, HY.useEffect)((() => lY ? (oY.gameBridge.send("bindCustomButtonKeys", lY.filter(Cx.g).map((YY => {
        let {
          id: QY,
          keycode: bY
        } = YY;
        return {
          id: QY,
          keycode: bY
        }
      }))), () => {
        oY.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [lY]);
      const vY = (0, nY.i)(),
        qY = null !== (YY = null === lY || void 0 === lY ? void 0 : lY.filter((YY => {
          return (0, Cx.g)(YY) && !(vY && (QY = YY.id, ox.has(QY)));
          var QY
        }))) && void 0 !== YY ? YY : [],
        BY = (0, xx.k)(),
        VY = null !== (QY = null === (bY = (0, ob.d)()) || void 0 === bY ? void 0 : bY.hideButtonHints) && void 0 !== QY && QY,
        yY = "customButton" !== (null === BY || void 0 === BY ? void 0 : BY.kind) || VY ? null : BY.id,
        ZY = qY.length > 0,
        fY = (0, HY.useRef)(null);
      return (0, HY.useLayoutEffect)((() => {
        if (!ZY) return () => {};
        const YY = fY.current,
          QY = YY.closest(".InGameUi"),
          bY = () => {
            QY.style.setProperty("--custom-buttons-top", `${YY.offsetTop}px`)
          };
        bY();
        const lY = new ResizeObserver(bY);
        return lY.observe(YY), lY.observe(YY.parentElement), () => {
          lY.disconnect(), QY.style.removeProperty("--custom-buttons-top")
        }
      }), [ZY]), (0, pY.jsx)("div", {
        ref: fY,
        className: "" + ((0, yb.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: qY.map((YY => {
          var QY, bY;
          return (0, pY.jsx)(ex, {
            button: YY,
            padGlyph: YY.id === yY && null !== (QY = null === (bY = (0, SQ.e)()) || void 0 === bY ? void 0 : bY.getBoundButton("actionButton")) && void 0 !== QY ? QY : null
          }, YY.id)
        }))
      })
    }));

    function ex(YY) {
      let {
        button: QY,
        padGlyph: bY
      } = YY;
      const lY = (0, HY.useRef)(null),
        vY = () => {
          null !== lY.current && (lY.current = null, oY.gameBridge.send("pressCustomButton", {
            id: QY.id,
            down: !1
          }))
        };
      (0, HY.useEffect)((() => vY), []);
      const qY = (0, Ll.b)(vY, {
          pressesOnPointerDown: !0
        }),
        BY = YY => {
          lY.current === YY.pointerId && vY()
        };
      return (0, pY.jsxs)("div", {
        className: "CustomIcon",
        ...qY,
        onLostPointerCapture: BY,
        children: [(0, pY.jsx)(IY.c, {
          icon: QY.icon,
          keyboardHint: (0, Cx.e)(QY.keycode),
          padGlyph: bY,
          onPointerDown: YY => {
            try {
              YY.currentTarget.setPointerCapture(YY.pointerId)
            } catch {
              return
            }
            null === lY.current && oY.gameBridge.send("pressCustomButton", {
              id: QY.id,
              down: !0
            }), lY.current = YY.pointerId
          },
          onPointerUp: BY,
          onPointerCancel: BY,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), QY.description && (0, pY.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: QY.description
        })]
      })
    }
    const Dx = {
        [aY.q.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [aY.q.next]: "sessionBasedGame:spectatorNextPlayer",
        [aY.q.swapView]: "sessionBasedGame:spectatorSwapView",
        [aY.q.flyFree]: "sessionBasedGame:spectatorFreecam",
        [aY.q.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [aY.q.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Gx = new Set([aY.q.previous, aY.q.next, aY.q.swapView]);

    function Ax(YY, QY) {
      return [...document.querySelectorAll(YY)].flatMap((YY => {
        const bY = YY.getBoundingClientRect();
        return bY.width > 0 && QY(bY) && "hidden" !== getComputedStyle(YY).visibility ? [bY] : []
      }))
    }

    function Lx(YY) {
      return null === YY.watching ? "flying" : YY.close ? "close" : "chase"
    }
    const mx = (0, HY.memo)((function() {
        const YY = (0, AY.k)("_spectatorHud"),
          {
            t: QY
          } = (0, mY.B)();
        return YY ? (0, pY.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Lx(YY),
          children: (0, pY.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, pY.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, pY.jsx)(WY.e, {
                name: "eye"
              }), QY("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Px = (0, HY.memo)((function() {
        const YY = (0, AY.k)("_spectatorHud"),
          QY = (0, AY.k)("customButtons"),
          {
            t: bY
          } = (0, mY.B)();
        if (!YY) return null;
        const lY = (null !== QY && void 0 !== QY ? QY : []).filter((YY => void 0 !== Dx[YY.id]));
        return 0 === lY.length ? null : (0, pY.jsx)(rx, {
          children: lY.map((YY => (0, pY.jsx)(jx, {
            button: YY,
            label: bY(Dx[YY.id])
          }, YY.id)))
        })
      }));

    function rx(YY) {
      let {
        children: QY
      } = YY;
      const bY = (0, HY.useRef)(null),
        {
          isTouchScreen: lY
        } = (0, GY.o)(["isTouchScreen"]),
        vY = (0, HY.useRef)(null);
      return (0, VY.e)(FQ.c, (() => {
        var YY;
        null === (YY = vY.current) || void 0 === YY || YY.call(vY)
      })), (0, HY.useLayoutEffect)((() => {
        const YY = bY.current;
        if (!lY || !YY) return;
        const QY = () => {
          YY.style.removeProperty("translate");
          const QY = YY.getBoundingClientRect(),
            bY = Ax(".JoystickBase, .TouchSprintHit", (YY => YY.left < QY.right && YY.right > QY.left && YY.bottom > QY.top)).map((YY => YY.top)),
            lY = (0, FQ.l)(QY.left, QY.right, -1 / 0);
          null !== lY && bY.push(lY);
          let HY = 0 === bY.length ? 0 : QY.bottom + 6 - Math.min(...bY);
          for (let YY = 0; HY > 0 && YY < 3; YY++) {
            const YY = QY.top - HY,
              bY = QY.bottom - HY,
              lY = Ax(".Joystick.Resting .JoystickBase, .TouchSprintHit", (lY => lY.left < QY.right && lY.right > QY.left && lY.top < bY + 6 && lY.bottom > YY)).map((YY => YY.top));
            if (0 === lY.length) break;
            HY = QY.bottom + 6 - Math.min(...lY)
          }
          HY > 0 && YY.style.setProperty("translate", `0 ${-Math.ceil(HY)}px`)
        };
        vY.current = QY, QY();
        const HY = new ResizeObserver(QY);
        return HY.observe(YY), HY.observe(YY.parentElement), window.addEventListener("resize", QY), () => {
          vY.current = null, HY.disconnect(), window.removeEventListener("resize", QY), YY.style.removeProperty("translate")
        }
      }), [lY]), (0, pY.jsx)("div", {
        ref: bY,
        className: "SpectatorControlsBar",
        children: QY
      })
    }

    function jx(YY) {
      let {
        button: QY,
        label: bY
      } = YY;
      const lY = QY.id === aY.q.playAgain,
        HY = Gx.has(QY.id),
        vY = lY ? PH.n : PH.e,
        BY = (0, Cx.e)(QY.keycode);
      return (0, pY.jsx)(vY, {
        className: qY()("SpectatorButton", {
          SpectatorIconButton: HY,
          SpectatorPlayAgain: lY
        }),
        onClick: () => {
          Fx(QY.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: HY ? bY : void 0,
        title: HY ? void 0 === BY ? bY : `${bY} (${BY})` : void 0,
        children: (0, pY.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, pY.jsx)(WY.e, {
            name: QY.icon
          }), !HY && (0, pY.jsxs)(pY.Fragment, {
            children: [(0, pY.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: bY
            }), (0, pY.jsx)(MZ.b, {
              className: "SpectatorButtonKey",
              keyCode: QY.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var cx = bY(42019),
      hx = bY(1192);

    function wx(YY) {
      const QY = GY.d.get("clientEscMenuOptions");
      return "mouse" === YY ? QY.mouseSensitivity : (0, hx.v)(QY)
    }
    const dx = (0, HY.memo)((function() {
      const YY = (0, AY.k)("_spectatorHud");
      return YY && null !== YY.watching ? (0, pY.jsx)(gx, {}) : null
    }));

    function gx() {
      const YY = (0, HY.useRef)(null);
      return (0, HY.useEffect)((() => {
        const QY = YY.current,
          bY = (0, Kb.s)(QY);
        let lY = null;
        const HY = YY => {
            if (null !== lY && lY.pointerId !== YY.pointerId) return;
            const bY = 0 === YY.button || 2 === YY.button && "mouse" === YY.pointerType;
            if (lY = bY ? {
                pointerId: YY.pointerId,
                button: YY.button,
                x: YY.clientX,
                y: YY.clientY,
                dragging: !1,
                lastX: YY.clientX,
                lastY: YY.clientY,
                sensitivity: wx(YY.pointerType)
              } : null, null !== lY) try {
              QY.setPointerCapture(YY.pointerId)
            } catch {}
          },
          vY = (YY, QY) => {
            if (YY.dragging)(0, cx.f)(QY.clientX - YY.lastX, QY.clientY - YY.lastY, YY.sensitivity);
            else {
              if (Math.hypot(QY.clientX - YY.x, QY.clientY - YY.y) <= 12) return;
              YY.dragging = !0
            }
            YY.lastX = QY.clientX, YY.lastY = QY.clientY
          },
          qY = YY => {
            var QY;
            (null === (QY = lY) || void 0 === QY ? void 0 : QY.pointerId) === YY.pointerId && vY(lY, YY)
          },
          BY = YY => {
            var QY;
            if ((null === (QY = lY) || void 0 === QY ? void 0 : QY.pointerId) !== YY.pointerId) return;
            const bY = lY;
            lY = null, bY.dragging ? vY(bY, YY) : bY.button === YY.button && Math.hypot(YY.clientX - bY.x, YY.clientY - bY.y) <= 12 && Fx(2 === bY.button ? aY.q.previous : aY.q.view)
          },
          VY = YY => {
            var QY;
            (null === (QY = lY) || void 0 === QY ? void 0 : QY.pointerId) === YY.pointerId && (lY = null)
          };
        return QY.addEventListener("pointerdown", HY), QY.addEventListener("pointermove", qY), QY.addEventListener("pointerup", BY), QY.addEventListener("pointercancel", VY), QY.addEventListener("lostpointercapture", VY), () => {
          bY(), QY.removeEventListener("pointerdown", HY), QY.removeEventListener("pointermove", qY), QY.removeEventListener("pointerup", BY), QY.removeEventListener("pointercancel", VY), QY.removeEventListener("lostpointercapture", VY), (0, cx.i)()
        }
      }), []), (0, pY.jsx)("div", {
        ref: YY,
        className: "SpectatorViewCatcher"
      })
    }
    var zx = bY(4141);
    const ix = function(YY) {
        const QY = new URLSearchParams(YY).get("prepaint");
        return "zero" === QY || "near" === QY || "off" === QY ? QY : null
      }("undefined" === typeof window ? "" : window.location.search),
      ux = (Ox = ix, Wx = Sq.b.prepaint_near_v1, "off" === Ox ? null : null !== Ox && void 0 !== Ox ? Ox : "near" === Wx ? "near" : null);
    var Ox, Wx;

    function tx(YY) {
      null !== ix && "off" !== ix && console.log(`[prepaint] ${YY} at ${Math.round(performance.now())} ms`)
    }
    var Ex = bY(42023),
      Ux = bY(11957);

    function Nx(YY) {
      return function(YY) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return YY("hidden"), () => {};
        let QY, bY = !1;
        const lY = lY => {
            bY || (bY = !0, cancelAnimationFrame(HY), clearTimeout(QY), clearTimeout(vY), YY(lY))
          },
          HY = requestAnimationFrame((() => {
            QY = setTimeout((() => {
              lY("frame")
            }), 0)
          })),
          vY = setTimeout((() => {
            lY("backstop")
          }), 1e3);
        return () => {
          bY = !0, cancelAnimationFrame(HY), clearTimeout(QY), clearTimeout(vY)
        }
      }((QY => {
        tx(`starting what waited for the show (${QY})`), (0, Rq.unstable_batchedUpdates)(YY)
      }))
    }
    const Ix = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const sx = (0, bY(4347).c)() ? (0, HY.lazy)((() => Promise.all([bY.e(303), bY.e(334), bY.e(281)]).then((() => bY(54777))))) : null,
      nx = (0, HY.memo)((function(YY) {
        let {
          shown: QY
        } = YY;
        const bY = function(YY) {
            const [QY] = (0, HY.useState)((() => new xY.d(YY, null === ux || YY ? null : Nx)));
            return (0, HY.useEffect)((() => () => {
              QY.dispose()
            }), [QY]), QY
          }(QY),
          [vY] = (0, HY.useState)((() => QY ? null : new Ex.f(void 0, void 0, (YY => {
            lY.b.noteWorkDuringAdmissionWait(YY)
          }))));
        return (0, HY.useEffect)((() => null === vY ? void 0 : (0, Ex.p)(vY)), [vY]), (0, HY.useLayoutEffect)((() => {
          QY && (null === vY || void 0 === vY || vY.show(), bY.show())
        }), [QY, bY, vY]), (0, pY.jsx)(xY.c.Provider, {
          value: bY,
          children: (0, pY.jsx)(Ex.d.Provider, {
            value: vY,
            children: (0, pY.jsx)(Mx, {})
          })
        })
      })),
      Mx = (0, HY.memo)((function() {
        const {
          isUiHidden: YY,
          isUiHiddenByCamera: QY,
          isUiHiddenByPostMatch: bY,
          isChatFoldedByPostMatch: lY,
          worldPanelHud: vY,
          isTouchScreen: BY
        } = (0, GY.o)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), VY = (0, DZ.d)(), yY = Zx(), ZY = (0, xY.h)(), fY = (0, HY.useRef)(null), CY = (0, AY.k)("showKillfeed");
        return function() {
            const YY = (0, xY.h)();
            (0, HY.useEffect)((() => YY.whenShown(KY)), [YY])
          }(),
          function() {
            const YY = (0, AY.k)("inventoryColourOverride");
            (0, HY.useEffect)((() => {
              if (!YY) return;
              const {
                panel: QY,
                slot: bY,
                slotSelected: lY,
                slotUnavailable: HY
              } = kQ(YY), vY = document.documentElement.style;
              return vY.setProperty("--InventoryPanelColour", QY), vY.setProperty("--InventorySlotColour", bY), vY.setProperty("--InventorySlotSelectedColour", lY), vY.setProperty("--InventorySlotUnavailableColour", HY), () => {
                vY.removeProperty("--InventoryPanelColour"), vY.removeProperty("--InventorySlotColour"), vY.removeProperty("--InventorySlotSelectedColour"), vY.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [YY])
          }(), vb(), (0, HY.useLayoutEffect)((() => ZY.atShow((() => {
            var YY;
            null === (YY = fY.current) || void 0 === YY || YY.classList.remove("PreMounted")
          }))), [ZY]),
          function(YY, QY) {
            const bY = (0, HY.useContext)(Ex.d);
            (0, HY.useEffect)((() => {
              const lY = ux;
              if (null === lY || null === bY || QY.shown) return;
              let HY = !1,
                vY = null;
              const qY = () => {
                  var QY, bY, HY;
                  null === (QY = vY) || void 0 === QY || QY(), vY = null, null === (bY = YY.current) || void 0 === bY || bY.classList.remove(Ix[lY]), null === (HY = YY.current) || void 0 === HY || HY.removeAttribute("inert")
                },
                BY = bY.whenAllMounted((() => {
                  const QY = YY.current;
                  null === QY || GY.d.get("isAppSkipped") ? tx(null === QY ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (HY = !0, QY.setAttribute("inert", ""), QY.classList.add(Ix[lY]), tx(`drawing ${lY}`), vY = (0, Ux.h)((() => {
                    vY = null, qY(), tx("drawn")
                  })))
                })),
                VY = QY.atShow((() => {
                  null !== vY ? (qY(), tx("cut short as the UI showed")) : HY || tx("not drawn before the UI showed")
                }));
              return () => {
                BY(), VY(), qY()
              }
            }), [YY, QY, bY])
          }(fY, ZY), (0, pY.jsxs)(pY.Fragment, {
            children: [(0, pY.jsxs)("div", {
              ref: fY,
              className: qY()("InGameUi", {
                PreMounted: !ZY.shown,
                Hidden: YY,
                HiddenByCamera: QY,
                HiddenByPostMatch: bY,
                ChatFoldedByPostMatch: lY,
                HiddenByWorldPanel: null !== vY,
                WorldPanelTouchControl: "touchControls" === vY
              }),
              ...yY,
              children: [(0, pY.jsxs)(Ex.h, {
                children: [(0, pY.jsx)(dx, {}), (0, pY.jsx)(Av.b, {}), (0, pY.jsx)(jv, {})]
              }), (0, pY.jsx)(xY.g, {
                children: (0, pY.jsx)(hv, {})
              }), (0, pY.jsxs)(Ex.h, {
                children: [(0, pY.jsx)(EZ, {}), (0, pY.jsx)(XZ, {}), BY && (0, pY.jsx)(RZ, {})]
              }), (0, pY.jsxs)(Ex.h, {
                children: [(0, pY.jsx)(oH, {}), (0, pY.jsx)(Sv, {}), (0, pY.jsx)(Fq, {}), (0, pY.jsx)(eq, {}), (0, pY.jsx)(Lq, {})]
              }), (0, pY.jsx)(xY.g, {
                children: (0, pY.jsx)(Qv, {
                  children: (0, pY.jsx)(Yv, {})
                })
              }), (0, pY.jsx)(xY.g, {
                children: (0, pY.jsx)(ov, {})
              }), (0, pY.jsx)(xY.g, {
                children: (0, pY.jsx)(Gv.d, {})
              }), (0, pY.jsxs)(Ex.h, {
                children: [(0, pY.jsx)(sZ.c, {}), (0, pY.jsx)(Vx, {})]
              }), null, (0, pY.jsxs)(Ex.h, {
                children: [(0, pY.jsx)(Bf.h, {}), (0, pY.jsx)(Vf.d, {})]
              }), (0, pY.jsx)(Ex.h, {
                children: (0, pY.jsx)(xH.p, {})
              }), (0, pY.jsx)(Ex.h, {
                children: (0, pY.jsx)(kx, {
                  showChat: VY
                })
              }), (0, pY.jsxs)(Ex.h, {
                children: [(0, pY.jsx)(pf, {}), (0, pY.jsx)(IZ, {}), (0, pY.jsx)(mx, {}), (0, pY.jsx)(xH.n, {})]
              }), (0, pY.jsxs)("div", {
                className: qY()("RightElements", {
                  RightElementsTouchscreen: BY
                }),
                "data-camera-keeper-host": "",
                children: [(0, pY.jsxs)("div", {
                  className: Ov.x,
                  "data-holds-camera-keeper": "",
                  children: [(0, pY.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, pY.jsx)(Ex.h, {
                      children: (0, pY.jsx)(zZ.c, {})
                    }), (0, pY.jsx)(Ex.h, {
                      children: (0, pY.jsx)(tY, {})
                    }), (0, pY.jsxs)("div", {
                      className: Ov.y,
                      "data-holds-camera-keeper": "",
                      children: [(0, pY.jsx)(Ex.h, {
                        children: (0, pY.jsx)(Wq.c, {})
                      }), yb.featureFlags.useSocialFeatures && (0, pY.jsx)(xY.g, {
                        children: (0, pY.jsx)(tq.e, {
                          placement: "inGame"
                        })
                      })]
                    }), yb.featureFlags.useSocialFeatures && (0, pY.jsx)(xY.g, {
                      children: (0, pY.jsx)(Tq, {})
                    }), yb.featureFlags.useSocialFeatures && (0, pY.jsx)(xY.g, {
                      children: (0, pY.jsx)(qB, {})
                    }), CY && (0, pY.jsx)(xY.g, {
                      children: (0, pY.jsx)(nv, {})
                    }), (0, pY.jsx)(Ex.h, {
                      children: (0, pY.jsx)(fx.d, {})
                    })]
                  }), yb.featureFlags.useSocialFeatures && (0, pY.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, pY.jsx)(Ex.h, {
                      children: (0, pY.jsx)(WZ.e, {})
                    })
                  })]
                }), (0, pY.jsxs)(Ex.h, {
                  children: [(0, pY.jsx)(xH.c, {
                    placement: "topRight"
                  }), (0, pY.jsx)(YK, {})]
                })]
              }), sx && (0, pY.jsx)(HY.Suspense, {
                fallback: null,
                children: (0, pY.jsx)(sx, {})
              }), (0, pY.jsx)("div", {
                className: "LeftCentre",
                children: (0, pY.jsx)(Ex.h, {
                  children: (0, pY.jsx)(Kx, {})
                })
              }), (0, pY.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": BY ? "" : void 0,
                children: [(0, pY.jsxs)(xY.g, {
                  children: [(0, pY.jsx)(DY.f, {}), (0, pY.jsx)(zY, {})]
                }), (0, pY.jsx)(Ex.h, {
                  children: (0, pY.jsx)(Xx, {})
                }), (0, pY.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": BY ? "" : void 0,
                  children: [(0, pY.jsx)("div", {
                    className: qY()("BottomLeftElements", {
                      Touch: BY
                    }),
                    children: (0, pY.jsxs)(Ex.h, {
                      children: [(0, pY.jsx)(ZB, {}), !BY && (0, pY.jsx)(zx.c, {})]
                    })
                  }), (0, pY.jsx)(Ex.h, {
                    children: (0, pY.jsx)(Jx, {
                      isTouchScreen: BY
                    })
                  }), (0, pY.jsx)(Ex.h, {
                    children: (0, pY.jsx)(Pq, {
                      isTouchScreen: BY
                    })
                  })]
                })]
              }), (0, pY.jsx)("div", {
                className: "MiddleLeft"
              }), BY && (0, pY.jsx)(Ex.h, {
                children: (0, pY.jsx)(Il, {})
              }), (0, pY.jsx)("div", {
                className: "CameraFadeHost",
                ref: Kb.p
              })]
            }), (0, pY.jsx)(xY.g, {
              children: (0, pY.jsx)(Ff.d, {})
            }), (0, pY.jsx)(xY.g, {
              children: (0, pY.jsx)(vf, {})
            }), (0, pY.jsx)(Ex.h, {
              first: !0,
              children: (0, pY.jsx)(eZ, {})
            }), (0, pY.jsx)(Ex.h, {
              first: !0,
              children: (0, pY.jsx)(xf.e, {})
            }), (0, pY.jsx)(xY.g, {
              children: (0, pY.jsx)(ax, {})
            })]
          })
      }));

    function ax() {
      return (0, HY.useEffect)((() => {
        const YY = setTimeout((() => {
          (0, CY.j)()
        }), 0);
        return () => {
          clearTimeout(YY), CY.n.Ix(!1)
        }
      }), []), null
    }
    const Xx = (0, HY.memo)((function() {
        const YY = (0, VY.f)("aimingOverlay", "none");
        (0, cY.c)();
        const QY = (0, AY.m)("middleTextUpper"),
          bY = (0, AY.m)("middleTextLower"),
          lY = "sniper" === YY;
        return (0, pY.jsxs)("div", {
          className: "MiddleTextBottom",
          style: lY ? {
            visibility: "hidden"
          } : {},
          children: [(0, pY.jsx)(Sx, {
            text: QY,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Tx,
            shown: !lY
          }), (0, pY.jsx)(Sx, {
            text: bY,
            className: "MiddleText",
            maxHeightFraction: Rx,
            shown: !lY
          })]
        })
      })),
      Tx = .3,
      Rx = .2;

    function Sx(YY) {
      let {
        text: QY,
        className: bY,
        maxHeightFraction: lY,
        shown: vY
      } = YY;
      const qY = (0, HY.useRef)(null),
        BY = (0, HY.useRef)(null);
      return function(YY, QY, bY, lY) {
        (0, HY.useLayoutEffect)((() => {
          const lY = YY.current,
            HY = QY.current;
          if (!lY || !HY) return;
          let vY = -1,
            qY = -1;
          const BY = YY => (HY.style.setProperty("zoom", String(YY)), lY.getBoundingClientRect().height),
            VY = () => {
              const YY = document.documentElement.clientHeight * bY;
              let QY = 1;
              if (BY(1) > YY) {
                let bY = .5,
                  lY = 1;
                for (let QY = 0; QY < 6; QY++) {
                  const QY = (bY + lY) / 2;
                  BY(QY) <= YY ? bY = QY : lY = QY
                }
                QY = bY
              }
              qY = BY(QY), vY = lY.getBoundingClientRect().width
            };
          VY();
          let yY = 0;
          const pY = () => {
              cancelAnimationFrame(yY), yY = requestAnimationFrame(VY)
            },
            ZY = new ResizeObserver((() => {
              const {
                width: YY,
                height: QY
              } = lY.getBoundingClientRect();
              YY === vY && QY === qY || pY()
            }));
          return ZY.observe(lY), window.addEventListener("resize", pY), () => {
            ZY.disconnect(), window.removeEventListener("resize", pY), cancelAnimationFrame(yY), HY.style.removeProperty("zoom")
          }
        }), [YY, QY, bY, lY])
      }(qY, BY, lY, QY.content), (0, qH.e)(vY && QY.hasText, BY, QY.content), (0, pY.jsx)("div", {
        ref: qY,
        className: "MiddleTextFit",
        children: (0, pY.jsx)(yf, {
          ref: BY,
          text: QY,
          className: bY
        })
      })
    }
    const Jx = (0, HY.memo)((function(YY) {
        let {
          isTouchScreen: QY
        } = YY;
        const bY = (0, VY.f)("aimingOverlay", "none");
        (0, cY.c)();
        const lY = (0, AY.k)("useInventory"),
          HY = QY ? 1 : RQ.b.scale();
        return (0, pY.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === bY ? "hidden" : void 0,
            zoom: 1 === HY ? void 0 : HY
          },
          children: [(0, pY.jsx)(ZY, {}), (0, pY.jsx)(xH.c, {}), (0, pY.jsx)(Px, {}), (0, pY.jsx)(KH, {}), (0, pY.jsx)(xY.g, {
            children: (0, pY.jsx)(uZ, {})
          }), (0, pY.jsxs)("div", {
            className: "HotBarRow",
            children: [lY ? (0, pY.jsx)(sQ, {}) : (0, pY.jsx)(MQ, {}), (0, pY.jsx)(JQ, {})]
          })]
        })
      })),
      kx = (0, HY.memo)((function(YY) {
        let {
          showChat: QY
        } = YY;
        const {
          t: bY
        } = (0, mY.B)(), {
          clientEscMenuOptions: lY,
          sessionReplayRecording: vY,
          isTouchScreen: BY
        } = (0, GY.o)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, cY.c)();
        const {
          userContext: VY,
          isUserContextUpdating: yY
        } = (0, eY.c)(), ZY = (0, AY.k)("hideCoordinates"), {
          lobbyName: CY,
          shownLobbyName: oY
        } = (0, TY.k)("connectedGame"), FY = (0, fY.e)(), [xY, KY] = (0, HY.useState)(null);
        (0, HY.useEffect)((() => {
          yY || Eq.c.getFavouriteLobbies(VY).then((YY => {
            console.log("Got favourite lobbies", YY), KY(YY)
          }))
        }), [yY, VY]);
        const DY = (0, HY.useRef)(null);
        return (0, HY.useLayoutEffect)((() => {
          const YY = DY.current,
            QY = document.documentElement,
            bY = new ResizeObserver((() => {
              QY.style.setProperty("--InGameHeaderRowsHeight", `${YY.offsetHeight}px`)
            }));
          return bY.observe(YY), () => {
            bY.disconnect(), QY.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), Oq(DY), (0, pY.jsxs)(pY.Fragment, {
          children: [(0, pY.jsxs)("div", {
            className: qY()(Ov.t, {
              Touchscreen: BY
            }),
            ref: DY,
            children: [(0, pY.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, pY.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: YY => {
                  YY.stopPropagation(), YY.preventDefault()
                },
                onClick: () => {
                  ZQ.c.toggleFromKey(fQ.B)
                },
                children: [(0, pY.jsx)(LB.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, pY.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, pY.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === FY && (0, pY.jsx)(LB.d, {}), FY]
              }), (0, pY.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, pY.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: oY
              }), (0, RB.x)(CY) && (0, pY.jsx)(OY.g, {
                tooltipInner: (0, pY.jsx)("div", {
                  children: bY(null !== xY && xY.includes(CY) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, pY.jsx)("div", {
                  children: (0, pY.jsx)(PH.B, {
                    isLiked: null !== xY && xY.includes(CY),
                    onClick: () => {
                      try {
                        if (!xY) return;
                        xY.includes(CY) ? (Eq.c.unfavouriteLobby(VY, CY).catch((YY => {
                          console.error("Failed to favourite lobby", YY)
                        })), KY(xY.filter((YY => YY !== CY)))) : (Eq.c.favouriteLobby(VY, CY).catch((YY => {
                          console.error("Failed to favourite lobby", YY)
                        })), KY([...xY, CY]))
                      } catch (YY) {
                        console.error("Failed to like lobby", YY)
                      }
                    },
                    isLoading: null === xY
                  })
                })
              }), (0, pY.jsx)(of, {})]
            }), (0, pY.jsx)(cZ, {
              show: lY.showFPS,
              asText: vY
            }), !ZY && lY.showCoordinates && (0, pY.jsx)(dZ, {}), !ZY && lY.showChunkCoordinates && (0, pY.jsx)(gZ, {}), (0, pY.jsx)(Zf, {})]
          }), (0, pY.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, pY.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: QY && (0, pY.jsx)(ub, {})
            })
          })]
        })
      })),
      YK = (0, HY.memo)((function() {
        var YY, QY;
        (0, cY.c)();
        const bY = (0, AY.m)("RightInfoText"),
          lY = null !== (YY = null === (QY = (0, AY.k)("survivalOnboarding")) || void 0 === QY ? void 0 : QY.goals) && void 0 !== YY ? YY : null,
          [vY, BY] = (0, HY.useState)(null);
        (0, FQ.o)(vY, ".RightElements");
        const VY = (0, HY.useRef)(null),
          ZY = (0, Vv.f)(VY, "y", String(bY.hasText)),
          {
            isTouchScreen: fY
          } = (0, GY.o)(["isTouchScreen"]);
        return bY.hasText || lY ? (0, pY.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, pY.jsxs)("div", {
            ref: BY,
            className: "RightInfoStack",
            children: [lY && (0, pY.jsx)(uY, {
              goals: lY
            }), (0, pY.jsx)(yf, {
              ref: VY,
              text: bY,
              className: qY()("RightInfoDiv", {
                Scrollable: fY && (ZY.before || ZY.after)
              }),
              children: (0, pY.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, pY.jsx)(yY.b, {
                  text: bY.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  38457: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY,
      h: () => pY,
      i: () => ZY,
      j: () => yY,
      n: () => FY,
      q: () => CY,
      u: () => fY,
      x: () => xY
    });
    var lY = bY(722),
      HY = bY(769),
      vY = bY(3148),
      qY = bY(38465),
      BY = bY(6121);
    const VY = 420,
      yY = 200,
      pY = .146,
      ZY = 16;

    function fY(YY, QY) {
      const bY = (YY - 2 * ZY) / BY.b,
        lY = Math.floor(Math.min(QY, VY, bY));
      return lY >= yY ? lY : 0
    }

    function CY(YY, QY) {
      const bY = YY.slice(-lY.b.length),
        HY = new Uint32Array(lY.b.length);
      for (let qY = 0; qY < lY.b.length; qY++) {
        var vY;
        const YY = null !== (vY = bY[qY]) && void 0 !== vY ? vY : null,
          lY = null === YY ? void 0 : QY(YY.name);
        void 0 !== lY && (HY[qY] = lY | KY(YY) << 16)
      }
      return HY
    }
    const oY = 15;

    function FY(YY) {
      return YY.some((YY => YY >>> 16 > 0))
    }

    function xY(YY) {
      return HY.q.some((QY => {
        var bY, lY;
        const HY = YY[QY],
          BY = void 0 === HY || null === (bY = (0, vY.k)(QY, HY)) || void 0 === bY ? void 0 : bY.attachments;
        return null !== (lY = null === BY || void 0 === BY ? void 0 : BY.some((YY => {
          var QY;
          return void 0 !== YY.animation || void 0 !== (0, qY.b)(null !== (QY = YY.texture) && void 0 !== QY ? QY : YY.modelGlb)
        }))) && void 0 !== lY && lY
      }))
    }

    function KY(YY) {
      var QY, bY;
      const lY = null === YY || void 0 === YY || null === (QY = YY.attributes) || void 0 === QY || null === (bY = QY.customAttributes) || void 0 === bY ? void 0 : bY.enchantmentTier,
        HY = "string" === typeof lY ? /^Tier ([1-5])$/.exec(lY) : null;
      return null === HY ? 0 : Number(HY[1])
    }
  },
  42038: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => PY
    });
    var lY = bY(64),
      HY = bY(84),
      vY = bY(1391),
      qY = bY.n(vY),
      BY = bY(16),
      VY = bY(5796),
      yY = bY(18),
      pY = bY(1517),
      ZY = bY(41461),
      fY = bY(11960),
      CY = bY(1440),
      oY = bY(4419),
      FY = bY(11913),
      xY = bY(11945),
      KY = bY(41988),
      eY = bY(41568),
      DY = bY(11957),
      GY = bY(4770),
      AY = bY(1688),
      LY = bY(978);
    bY(11976);
    var mY = bY(1418);

    function PY() {
      const {
        t: YY
      } = (0, pY.B)(), {
        userContext: QY
      } = (0, CY.c)(), bY = (0, lY.useMemo)((() => (0, FY.o)((0, oY.z)(QY))), [QY, QY.getOwnedCosmeticPacks(), QY.dailyDrop]), vY = (0, lY.useRef)(bY);
      vY.current = bY;
      const [qY, PY] = (0, lY.useState)(null), [jY, cY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        (0, GY.o)();
        const YY = function() {
          return YY = (0, AY.m)("joinWarm"), QY = LY.b.join_wait_prewarm_v1, "on" === YY ? null : "off" === YY ? "joinWarm=off" : "join_waits" === QY ? null : "control arm";
          var YY, QY
        }();
        if (null !== YY) return void(0, fY.x)(YY);
        const QY = "nearZero" === (0, xY.g)();
        let bY, lY = !1,
          HY = !1,
          qY = () => {},
          pY = null,
          CY = !1,
          oY = "pending",
          mY = null;
        const rY = () => !lY && (0, ZY.i)() && !BY.d.get("isAppSkipped"),
          jY = () => {
            const YY = (0, FY.f)(vY.current),
              QY = YY.join(" ");
            if (null === mY || mY.urls !== QY) {
              const bY = {
                urls: QY,
                decoded: "pending"
              };
              mY = bY, (0, DY.i)(YY, DY.e, {
                lowPriority: !0
              }).then((YY => {
                bY.decoded = YY, dY()
              }))
            }
            return "decoded" === mY.decoded
          },
          hY = () => {
            let YY = !1;
            if (QY) {
              const QY = (0, FY.n)(vY.current),
                lY = QY >= 0 && !(0, GY.r)("emote wheel highlight");
              if (!(0, GY.r)("emote wheel closed") || lY && !CY) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (lY) {
                var bY;
                if (jY()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: QY
                };
                YY = "pending" === (null === (bY = mY) || void 0 === bY ? void 0 : bY.decoded)
              }
            }
            const lY = (0, KY.i)("all");
            if (void 0 !== lY) {
              if ("decoded" === oY) return {
                kind: "line",
                look: (0, GY.d)(KY.g[lY][0]),
                line: lY
              };
              YY = YY || "pending" === oY
            }
            return YY ? "wait" : null
          },
          wY = (YY, QY) => {
            const bY = performance.now(),
              vY = (0, GY.v)(YY.look),
              BY = qY => {
                pY = null, lY || ("line" === YY.kind ? cY(null) : PY({
                  FZ: !1,
                  highlightSlotIdx: null
                })), qY && vY(), (0, fY.w)(YY.look, qY ? "drawn" : "cut short as the join's waits closed", performance.now() - bY), QY(), HY = !1
              };
            pY = () => {
              qY(), BY(!1)
            }, "line" === YY.kind ? cY(YY.line) : (CY = !0, PY({
              FZ: !0,
              highlightSlotIdx: YY.highlightSlotIdx
            })), qY = (0, DY.h)((() => {
              if ("emote wheel highlight" !== YY.look) return BY(!0), void dY();
              const QY = setTimeout((() => {
                BY(!0), dY()
              }), xY.d);
              qY = () => {
                clearTimeout(QY)
              }
            }))
          };

        function dY() {
          if (HY || !rY()) return;
          const YY = hY();
          if ("wait" !== YY) {
            if (null === YY) return CY = !1, void PY(null);
            HY = !0, qY = (0, DY.o)(DY.l, (YY => {
              const QY = rY() ? hY() : null;
              if ("wait" === QY || null === QY) return YY(), HY = !1, void dY();
              wY(QY, YY)
            }))
          }
        }
        const gY = () => {
            null !== pY ? pY() : (qY(), HY = !1)
          },
          zY = () => {
            gY(), CY = !1, PY(null)
          };
        (0, DY.i)(Object.values(eY.c), KY.c, {
          lowPriority: !0
        }).then((YY => {
          oY = YY, dY()
        })), jY();
        const iY = (0, ZY.m)((() => {
            clearTimeout(bY), (0, ZY.i)() ? dY() : bY = setTimeout((() => {
              (0, ZY.i)() || zY()
            }), 0)
          })),
          uY = VY.e.onShownPackChange(GY.o),
          OY = yY.n.subscribe("appManagerUpdated|isAppSkipped", (YY => {
            YY ? zY() : dY()
          }));
        return dY(), () => {
          lY = !0, clearTimeout(bY), iY(), uY(), yY.n.unsubscribe(OY), gY()
        }
      }), []), (0, mY.jsxs)(mY.Fragment, {
        children: [null !== qY && (0, HY.createPortal)((0, mY.jsx)(rY, {
          slots: bY,
          look: qY,
          centreLabel: (0, FY.j)(bY, qY.highlightSlotIdx, YY)
        }), document.body), null !== jY && (0, mY.jsx)(KY.d, {
          index: jY
        })]
      })
    }

    function rY(YY) {
      let {
        slots: QY,
        look: bY,
        centreLabel: HY
      } = YY;
      const vY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        var YY;
        null === (YY = vY.current) || void 0 === YY || YY.toggleAttribute("inert", !0)
      }), []), (0, mY.jsx)("div", {
        ref: vY,
        className: qY()((0, FY.m)({
          closed: !0,
          closedDrawing: bY.FZ,
          closedHighlight: null !== bY.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, mY.jsx)(FY.b, {
          slots: QY,
          highlightedSlotIdx: bY.highlightSlotIdx,
          centreLabel: HY
        })
      })
    }
  },
  42030: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => rY
    });
    var lY = bY(64),
      HY = bY(42036),
      vY = bY(2503),
      qY = bY(717),
      BY = bY(18),
      VY = bY(1391),
      yY = bY.n(VY),
      pY = bY(41535),
      ZY = bY(4742),
      fY = bY(5279),
      CY = bY(4764),
      oY = bY(4749),
      FY = bY(6284),
      xY = bY(41537),
      KY = bY(16),
      eY = bY(2599),
      DY = bY(4110),
      GY = bY(425),
      AY = bY(7577),
      LY = bY(2596),
      mY = bY(105),
      PY = bY(1418);
    const rY = (0, lY.memo)((function() {
      const YY = (0, HY.e)(),
        QY = (0, LY.k)("players"),
        bY = (0, LY.k)("lobbyLeaderboardRows"),
        BY = (0, LY.k)("hiddenPlayerNames"),
        VY = (0, lY.useRef)(null),
        [pY, ZY] = (0, lY.useReducer)((YY => YY + 1), 0);
      if ((0, lY.useEffect)((() => (0, eY.b)((() => {
          ZY()
        }))), []), !YY) return null;
      const CY = [...QY.ids],
        oY = {},
        FY = {};
      for (const lY of CY) {
        var xY, KY;
        oY[lY] = null === (xY = bY[lY]) || void 0 === xY ? void 0 : xY.colour;
        const YY = null === (KY = bY[lY]) || void 0 === KY ? void 0 : KY.values;
        YY && (FY[lY] = {
          ...YY
        })
      }
      const mY = Object.keys(YY);
      mY.sort(((QY, bY) => YY[QY].sortPriority - YY[bY].sortPriority)), CY.sort(((QY, bY) => {
        if (!FY[QY] || !FY[bY]) return 0;
        for (const lY of mY) {
          const HY = FY[QY][lY],
            vY = FY[bY][lY];
          let qY = 0;
          if ("string" == typeof HY && "string" == typeof vY ? qY = HY.localeCompare(vY) : "number" == typeof HY && "number" == typeof vY ? qY = HY - vY : "number" == typeof HY && "string" == typeof vY ? qY = 1 : "string" == typeof HY && "number" == typeof vY && (qY = -1), qY) return qY * ("ascending" === YY[lY].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const lY of CY) {
        var rY, cY, hY;
        const {
          name: YY,
          ranks: HY,
          cosmetics: vY
        } = QY.byId[lY], BY = [], VY = null !== (rY = null === (cY = bY[lY]) || void 0 === cY || null === (hY = cY.tags) || void 0 === hY ? void 0 : hY.flatMap((YY => 0 === YY.length ? YY : [...YY, String.fromCharCode(8198)]))) && void 0 !== rY ? rY : [];
        BY.push(...VY), BY.push(...(0, GY.o)(HY, YY, (null === vY || void 0 === vY ? void 0 : vY.nameColour) === qY.e || null === vY || void 0 === vY ? void 0 : vY.nameColour)), FY[lY] ??= {}, FY[lY].name = BY
      }

      function wY(YY, bY) {
        if (FY[YY] && void 0 !== FY[YY][bY]) {
          if ("name" === bY) {
            const {
              name: lY,
              cosmetics: HY
            } = QY.byId[YY];
            return (0, PY.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [HY && (0, PY.jsx)(DY.e, {
                cosmetics: HY
              }), " ", (0, PY.jsx)(vY.b, {
                text: FY[YY][bY],
                friendBadgeFor: (0, eY.d)(lY, BY) ? lY : void 0
              })]
            })
          }
          return (0, PY.jsx)(vY.b, {
            text: FY[YY][bY]
          })
        }
        return ""
      }
      const dY = Object.keys(YY).filter((QY => !0 !== YY[QY].hidden)).map((QY => {
        var bY;
        return {
          key: QY,
          header: (0, PY.jsx)("div", {
            className: yY()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === QY
            }),
            children: (0, PY.jsx)(vY.b, {
              text: null !== (bY = YY[QY].displayName) && void 0 !== bY ? bY : ""
            })
          })
        }
      }));
      return (0, PY.jsx)("div", {
        ref: VY,
        className: "LobbyLeaderboard",
        children: (0, PY.jsx)(AY.e, {
          columns: dY,
          rows: CY,
          getRowKey: YY => YY,
          renderRow: bY => {
            const lY = bY !== QY.localId;
            return (0, PY.jsx)(jY, {
              playerId: bY,
              playerName: QY.byId[bY].name,
              isOtherPlayer: lY,
              opensProfileCard: (0, fY.j)(lY, QY.byId[bY].name, BY),
              lobbyLeaderboardInfo: YY,
              getPlayerValue: wY,
              playerColors: oY
            })
          }
        })
      })
    }));

    function jY(YY) {
      let {
        playerId: QY,
        playerName: bY,
        isOtherPlayer: HY,
        opensProfileCard: vY,
        lobbyLeaderboardInfo: qY,
        getPlayerValue: VY,
        playerColors: eY
      } = YY;
      const DY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => () => {
        ZY.e.closeIfOwner(DY)
      }), []);
      const GY = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            BY.n.Rp("OpenReportMenu", {
              playerEId: QY,
              playerName: bY,
              vB: null,
              serverChatMsgId: null
            })
          }
        },
        AY = () => ({
          ...(0, fY.f)(QY, bY),
          showLocation: !1,
          status: null,
          extraActions: [GY],
          moderationActions: null === bY ? [] : (0, xY.d)(bY),
          friendRequestSource: "leaderboard"
        });
      return (0, PY.jsxs)("tr", {
        ref: DY,
        className: yY()({
          LobbyLeaderboardOwnRow: !HY
        }),
        "data-pad-focusable": vY || void 0,
        [ZY.h]: vY || void 0,
        onClick: vY ? () => {
          var YY;
          ZY.e.toggle(DY, {
            ...AY(),
            anchor: null !== (YY = DY.current.querySelector(".PlayerPfpAndName")) && void 0 !== YY ? YY : DY.current
          })
        } : void 0,
        onContextMenu: vY ? YY => {
          (0, CY.f)(DY, YY, AY(), KY.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: vY ? YY => {
          (0, oY.b)(YY, (() => (0, fY.f)(QY, bY).playerSocialPreview))
        } : void 0,
        children: [Object.keys(qY).map((YY => !0 === qY[YY].hidden ? null : (0, PY.jsxs)("td", {
          className: yY()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === YY,
            LobbyLeaderboardValueHighlighted: !HY
          }),
          children: [(0, PY.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: VY(QY, YY)
          }), (0, PY.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: eY[QY]
            }
          })]
        }, YY))), HY && !vY && (0, PY.jsx)(pY.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: DY,
          options: [{
            icon: GY.icon,
            text: GY.text,
            onPointerDown: GY.onClick
          }, ...null === bY || mY.featureFlags.useSocialFeatures ? [] : (0, FY.c)(null, bY)]
        })]
      })
    }
  },
  41718: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => GY,
      g: () => AY,
      k: () => mY,
      l: () => DY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(2596),
      BY = bY(1813),
      VY = bY(4110),
      yY = bY(2503),
      pY = bY(41710),
      ZY = bY(41723),
      fY = bY(7498);
    const CY = 3,
      oY = KY((0, fY.c)("#35436e"));

    function FY(YY) {
      const QY = (0, fY.c)(YY);
      if (xY(QY)) return YY;
      for (let bY = 5; bY < 100; bY += 5) {
        const YY = (0, fY.c)((0, fY.g)(QY.map((YY => YY + (255 - YY) * bY / 100))));
        if (xY(YY)) return (0, fY.g)(YY)
      }
      return "#ffffff"
    }

    function xY(YY) {
      return QY = KY(YY), bY = oY, (Math.max(QY, bY) + .05) / (Math.min(QY, bY) + .05) >= CY;
      var QY, bY
    }

    function KY(YY) {
      const [QY, bY, lY] = YY.map((YY => {
        const QY = YY / 255;
        return QY <= .03928 ? QY / 12.92 : ((QY + .055) / 1.055) ** 2.4
      }));
      return .2126 * QY + .7152 * bY + .0722 * lY
    }
    var eY = bY(1418);

    function DY(YY) {
      var QY;
      let {
        HZ: bY,
        group: lY
      } = YY;
      const HY = null === (QY = bY.teamLabels) || void 0 === QY ? void 0 : QY[lY.team];
      return (0, eY.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === lY.colour ? void 0 : FY(lY.colour)
        },
        children: [void 0 !== HY && (0, eY.jsx)(yY.b, {
          text: HY
        }), void 0 === HY && lY.team]
      })
    }

    function GY(YY) {
      let {
        row: QY
      } = YY;
      const {
        t: bY
      } = (0, vY.B)();
      return QY.isMvp || QY.isSvp ? (0, eY.jsx)("span", {
        className: HY()("PostMatchTag", QY.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: bY(QY.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function AY(YY) {
      let {
        row: QY
      } = YY;
      const {
        t: bY
      } = (0, vY.B)();
      return !0 !== QY.left ? null : (0, eY.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: bY("postMatch:left")
      })
    }
    const LY = 6;

    function mY(YY) {
      let {
        view: QY
      } = YY;
      const bY = QY.groups.flatMap((YY => {
        if (QY.HZ.teams || YY.rows.length <= LY) return [{
          key: YY.team,
          group: YY
        }];
        const bY = Math.ceil(YY.rows.length / 2);
        return [{
          key: `${YY.team}-1`,
          group: {
            ...YY,
            rows: YY.rows.slice(0, bY)
          }
        }, {
          key: `${YY.team}-2`,
          group: {
            ...YY,
            rows: YY.rows.slice(bY)
          }
        }]
      }));
      return (0, eY.jsx)("div", {
        className: HY()("PostMatchScoreboard", {
          SingleTable: 1 === bY.length
        }),
        children: bY.map((YY => (0, eY.jsx)(PY, {
          view: QY,
          group: YY.group
        }, YY.key)))
      })
    }

    function PY(YY) {
      var QY;
      let {
        view: bY,
        group: lY
      } = YY;
      const {
        t: yY
      } = (0, vY.B)(), fY = (0, qY.k)("players"), {
        columns: CY
      } = bY.HZ, oY = !bY.HZ.teams;
      return (0, eY.jsxs)("table", {
        className: HY()("PostMatchTable", {
          Won: lY.won
        }),
        style: {
          "--teamColour": null !== (QY = lY.colour) && void 0 !== QY ? QY : void 0
        },
        children: [(0, eY.jsx)("thead", {
          children: (0, eY.jsxs)("tr", {
            children: [(0, eY.jsxs)("th", {
              className: "PostMatchTableName",
              children: [oY && yY("postMatch:player"), !oY && (0, eY.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, eY.jsx)(DY, {
                  HZ: bY.HZ,
                  group: lY
                }), lY.won && (0, eY.jsx)(BY.e, {
                  name: "trophy"
                })]
              })]
            }), CY.map((YY => (0, eY.jsx)("th", {
              children: (0, eY.jsx)(ZY.b, {
                column: YY
              })
            }, YY.key)))]
          })
        }), (0, eY.jsx)("tbody", {
          children: lY.rows.map((YY => {
            const QY = (0, pY.p)(YY, fY.byId);
            return (0, eY.jsxs)("tr", {
              className: HY()({
                IsLocal: YY.isLocal,
                Won: YY.won,
                Left: !0 === YY.left
              }),
              children: [(0, eY.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, eY.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [oY && (0, eY.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === YY.left ? null : (0, pY.l)(YY)
                  }), (0, eY.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: QY && (0, eY.jsx)(VY.e, {
                      cosmetics: QY
                    })
                  }), (0, eY.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: YY.name
                  }), (0, eY.jsx)(GY, {
                    row: YY
                  }), (0, eY.jsx)(AY, {
                    row: YY
                  })]
                })
              }), CY.map((QY => {
                var bY;
                return (0, eY.jsx)("td", {
                  children: null !== (bY = YY.stats[QY.key]) && void 0 !== bY ? bY : 0
                }, QY.key)
              }))]
            }, YY.index)
          }))
        })]
      })
    }
  },
  41723: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY
    });
    var lY = bY(1813),
      HY = bY(2676),
      vY = bY(2503),
      qY = bY(1418);

    function BY(YY) {
      let {
        column: QY
      } = YY;
      const bY = QY.icon;
      return void 0 === bY ? null : "item" in bY ? (0, qY.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, qY.jsx)(HY.d, {
          itemName: bY.item,
          amount: 0
        })
      }) : (0, qY.jsx)(lY.e, {
        className: "PostMatchStatIcon",
        name: bY.icon
      })
    }

    function VY(YY) {
      let {
        column: QY
      } = YY;
      return (0, qY.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, qY.jsx)(BY, {
          column: QY
        }), (0, qY.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, qY.jsx)(vY.b, {
            text: QY.label
          })
        })]
      })
    }
  },
  41710: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      g: () => BY,
      i: () => yY,
      l: () => pY,
      p: () => fY,
      r: () => qY
    });
    var lY = bY(446),
      HY = bY(6898);
    const vY = 4;

    function qY(YY) {
      return Math.min(YY.winners.length, vY)
    }

    function BY(YY, QY) {
      var bY;
      const HY = new Set(YY.winnerIndices),
        vY = new Set(YY.svpIndices),
        qY = YY.players.map(((bY, qY) => {
          var BY;
          return {
            ...bY,
            index: qY,
            isLocal: null !== QY && bY.id === QY,
            won: HY.has(qY),
            isMvp: YY.mvpIndex === qY,
            isSvp: vY.has(qY),
            colour: YY.teams && null !== bY.team && null !== (BY = (0, lY.qb)(bY.team)) && void 0 !== BY ? BY : null
          }
        })),
        BY = null !== (bY = qY.find((YY => YY.isLocal))) && void 0 !== bY ? bY : null,
        yY = YY.teams ? function(YY) {
          const QY = new Map;
          for (const lY of YY) {
            var bY;
            const YY = null !== (bY = lY.team) && void 0 !== bY ? bY : "";
            let HY = QY.get(YY);
            void 0 === HY && (HY = {
              team: YY,
              colour: lY.colour,
              won: !1,
              rows: []
            }, QY.set(YY, HY)), HY.won ||= lY.won, HY.rows.push(lY)
          }
          return [...QY.values()]
        }(qY) : [{
          team: "",
          colour: null,
          won: !1,
          rows: qY
        }];
      return {
        HZ: YY,
        result: VY(YY, BY),
        rows: qY,
        local: BY,
        groups: yY,
        winners: qY.filter((YY => YY.won && !0 !== YY.left)),
        winningGroup: YY.teams ? yY.find((YY => YY.won)) : void 0,
        advanced: CY(YY, qY)
      }
    }

    function VY(YY, QY) {
      switch (YY.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === QY ? "over" : QY.won ? "victory" : "defeat"
      }
    }

    function yY(YY) {
      return YY.players.some((YY => null !== YY.place))
    }

    function pY(YY) {
      var QY;
      return null !== (QY = YY.place) && void 0 !== QY ? QY : YY.index + 1
    }

    function ZY(YY, QY) {
      var bY, lY;
      const vY = null === (bY = QY[YY.id]) || void 0 === bY ? void 0 : bY.cosmetics;
      return vY ? Object.entries((0, HY.i)(vY)) : null !== (lY = YY.cosmetics) && void 0 !== lY ? lY : []
    }

    function fY(YY, QY) {
      var bY;
      const lY = null === (bY = QY[YY.id]) || void 0 === bY ? void 0 : bY.cosmetics;
      return lY || (void 0 !== YY.cosmetics ? Object.fromEntries(YY.cosmetics) : void 0)
    }

    function CY(YY, QY) {
      return YY.advanced.map((YY => ({
        ...YY,
        columns: YY.columns.filter((YY => QY.some((QY => {
          var bY;
          return 0 !== (null !== (bY = QY.stats[YY.key]) && void 0 !== bY ? bY : 0)
        }))))
      }))).filter((YY => YY.columns.length > 0))
    }
  },
  41971: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => AY,
      g: () => GY
    });
    var lY = bY(3882),
      HY = bY(1897),
      vY = bY(64),
      qY = bY(9232),
      BY = bY(3850),
      VY = bY(1626),
      yY = bY(2547),
      pY = bY(2503),
      ZY = bY(1900),
      fY = bY(1517),
      CY = bY(41974),
      oY = bY(1391),
      FY = bY.n(oY),
      xY = bY(1760),
      KY = bY(1813),
      eY = bY(1598),
      DY = bY(1418);
    const GY = "SleepingOverlay";

    function AY() {
      const {
        t: YY
      } = (0, fY.B)(), [QY, bY] = (0, vY.useState)(!1), [oY, AY] = (0, vY.useState)(null), [mY, PY] = (0, vY.useState)(1), [rY, jY] = (0, vY.useState)(!1), [cY, hY] = (0, vY.useState)(!1), wY = (0, vY.useRef)(0), dY = (0, vY.useRef)(!1), gY = (0, vY.useRef)(!1), zY = (0, vY.useRef)(), iY = (0, vY.useRef)(null);

      function uY() {
        const YY = null !== oY && void 0 !== oY ? oY : "Rested Speed";
        yY.gameBridge.send("wakeUp", cY ? YY : null), iY.current = null, bY(!1), AY(null), PY(1), jY(!1), hY(!1)
      }

      function OY() {
        return !rY && (uY(), !0)
      }
      return (0, HY.e)("PlayerPhysicsTypeUpdate", (YY => {
        YY !== iY.current && (iY.current = YY, YY === qY.r.SLEEPING ? (gY.current || (wY.current = yY.gameBridge.lookup("cameraZoom", null), gY.current = !0), dY.current = !0, yY.gameBridge.send("setCameraZoom", 3), bY(!0), PY(function() {
          for (const YY of yY.gameBridge.lookup("blocksStandingOn", null)) {
            if (CY.c.leafBeds.includes(YY)) return console.log(`Found leaf bed: ${YY}`), 1;
            if (CY.c.woolBeds.includes(YY)) return console.log(`Found woold bed: ${YY}`), 2;
            if (CY.c.strongBeds.includes(YY)) return console.log(`Found strong bed ${YY}`), 3
          }
          return 1
        }())) : (gY.current = !1, bY(!1), AY(null), PY(1)))
      })), (0, vY.useEffect)((() => () => {
        (0, VY.u)(GY)
      }), []), (0, vY.useEffect)((() => {
        QY ? (0, VY.v)(GY) : ((0, VY.u)(GY), dY.current && (yY.gameBridge.send("setCameraZoom", wY.current), dY.current = !1))
      }), [QY]), (0, eY.s)("overlay", zY, OY, QY), (0, DY.jsx)(lY.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: QY,
        timeout: 300,
        nodeRef: zY,
        unmountOnExit: !0,
        children: (0, DY.jsx)("div", {
          ref: zY,
          onClick: YY => {
            OY() && YY.stopPropagation()
          },
          children: (0, DY.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, DY.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: BY.k.map((QY => (0, DY.jsxs)(LY, {
                restedEffect: QY,
                aq: oY,
                setChosenRestedEffect: AY,
                children: [(0, DY.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, DY.jsx)(pY.b, {
                    text: [{
                      icon: QY
                    }]
                  }), BY.g[QY].shortName]
                }), (0, DY.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: YY(BY.g[QY].description, {
                    time: BY.g[QY].effectLevelDurations[mY] / 6e4
                  })
                })]
              }, QY)))
            }), (0, DY.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, DY.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, DY.jsxs)(ZY.e, {
                className: "SleepingOverlayWakeUpButton",
                onClick: YY => {
                  cY ? uY() : (jY(!0), (0, xY.jb)((() => {
                    jY(!1), hY(!0)
                  }), !0)), YY.stopPropagation()
                },
                loading: rY,
                children: [!cY && (0, DY.jsxs)(DY.Fragment, {
                  children: [(0, DY.jsx)(KY.e, {
                    name: "film"
                  }), " ", YY("classicGame:watchAdToGetRestedPerk")]
                }), cY && YY("classicGame:wakeUp")]
              }), (0, DY.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, DY.jsx)("div", {
                  className: FY()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === mY
                  }),
                  children: (0, DY.jsx)(pY.b, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, DY.jsx)("div", {
                  className: FY()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === mY
                  }),
                  children: (0, DY.jsx)(pY.b, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, DY.jsx)("div", {
                  className: FY()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === mY
                  }),
                  children: (0, DY.jsx)(pY.b, {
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
    const LY = (0, vY.memo)((function(YY) {
      let {
        children: QY,
        restedEffect: bY,
        aq: lY,
        setChosenRestedEffect: HY
      } = YY;
      return bY === lY ? (0, DY.jsx)(ZY.n, {
        onClick: YY => {
          YY.stopPropagation()
        },
        children: QY
      }) : (0, DY.jsx)(ZY.g, {
        onClick: YY => {
          HY(bY), YY.stopPropagation()
        },
        children: QY
      })
    }))
  },
  41695: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      h: () => oY,
      k: () => DY,
      o: () => KY,
      r: () => eY,
      s: () => xY,
      w: () => CY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(41691),
      BY = bY(18),
      VY = bY(4133),
      yY = bY(1593),
      pY = bY(6046),
      ZY = bY(41698),
      fY = bY(1418);

    function CY(YY, QY) {
      const bY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => (qY.m.set(YY, bY.current, QY), () => {
        qY.m.set(YY, null)
      })), [YY, QY]), bY
    }
    const oY = {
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
      FY = (0, lY.forwardRef)((function(YY, QY) {
        let {
          slot: bY,
          canvasZone: HY = !1,
          lit: qY = !1,
          label: VY,
          className: yY,
          children: ZY,
          ...CY
        } = YY;
        return (0, lY.useEffect)((() => (BY.n.Rp(pY.c), () => {
          BY.n.Rp(pY.c)
        })), []), (0, fY.jsx)("div", {
          ref: QY,
          className: vY()("TouchKeyHit", `TouchSlot${bY}`, yY, {
            CanvasZone: HY
          }),
          ...CY,
          children: (0, fY.jsxs)("div", {
            className: vY()("TouchKey", {
              Lit: qY,
              Labelled: void 0 !== VY
            }),
            children: [ZY, void 0 !== VY && (0, fY.jsx)("span", {
              className: "TouchKeyLabel",
              children: VY
            })]
          })
        })
      }));

    function xY(YY, QY) {
      (0, lY.useEffect)((() => () => {
        QY.current && (QY.current = !1, (0, VY.t)(YY, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function KY(YY) {
      const QY = QY => bY => {
        (0, yY.j)(bY.currentTarget, QY), YY(QY, bY.nativeEvent)
      };
      return {
        onPointerDown: QY(!0),
        onPointerUp: QY(!1),
        onPointerCancel: QY(!1)
      }
    }

    function eY(YY, QY) {
      const bY = (0, lY.useRef)(!1);
      xY(YY, bY);
      const HY = (0, lY.useRef)(null),
        vY = (QY, lY) => {
          QY && bY.current && (0, VY.t)(YY, !1, lY), bY.current = QY, (0, VY.t)(YY, QY, lY)
        },
        qY = () => {
          bY.current && (HY.current && (0, yY.j)(HY.current, !1), vY(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, lY.useEffect)((() => {
        QY || qY()
      }), [QY]);
      const BY = (0, ZY.b)(qY, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: HY,
        handlers: {
          ...BY,
          ...KY(vY)
        }
      }
    }

    function DY(YY, QY) {
      return YY.filter((YY => null !== YY)).slice(0, QY.length).map(((YY, bY) => {
        const HY = QY[bY];
        return (0, fY.jsx)(lY.Fragment, {
          children: YY.render(HY)
        }, `${YY.id}:${HY}`)
      }))
    }
  },
  7577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1418);

    function BY(YY) {
      let {
        columns: QY,
        rows: bY,
        getRowKey: HY,
        renderRow: BY,
        className: VY
      } = YY;
      return (0, qY.jsxs)("table", {
        className: vY()("Table", VY),
        children: [(0, qY.jsx)("thead", {
          children: (0, qY.jsx)("tr", {
            children: QY.map((YY => (0, qY.jsx)("th", {
              children: YY.header
            }, YY.key)))
          })
        }), (0, qY.jsx)("tbody", {
          children: bY.map(((YY, QY) => (0, qY.jsx)(lY.Fragment, {
            children: BY(YY, QY)
          }, HY(YY))))
        })]
      })
    }
  },
  41513: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      e: () => BY,
      h: () => yY
    });
    var lY = bY(64);
    const HY = new Set,
      vY = new Set;

    function qY() {
      for (const YY of vY) YY()
    }

    function BY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, lY.useEffect)((() => YY ? function() {
        const YY = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return HY.add(YY), qY(), () => {
          HY.delete(YY) && qY()
        }
      }(QY) : void 0), [YY, QY]), (0, lY.useEffect)((() => {
        YY && qY()
      }), [YY, bY])
    }

    function VY() {
      const YY = [];
      for (const {
          element: bY
        }
        of HY) {
        var QY;
        if (null === bY) return {
          anywhere: !0,
          boxes: []
        };
        const lY = null === (QY = bY.current) || void 0 === QY ? void 0 : QY.getBoundingClientRect();
        lY && lY.width > 0 && YY.push(lY)
      }
      return {
        anywhere: !1,
        boxes: YY
      }
    }

    function yY(YY) {
      return vY.add(YY), () => {
        vY.delete(YY)
      }
    }
  },
  41765: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(11855),
      HY = bY(2596),
      vY = bY(1897);

    function qY(YY) {
      (0, HY.c)("shotDamageToShow", YY);
      const QY = (0, lY.h)(YY);
      (0, vY.e)("yourAttackHit", QY), (0, vY.e)("localGunHitmarker", YY), (0, vY.e)("damagedByOtherPlayer", QY)
    }
  },
  38467: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY
    });
    var lY = bY(753),
      HY = bY(2596),
      vY = bY(4158),
      qY = bY(4103);

    function BY() {
      const {
        requestedGameNameWithVariation: YY,
        gameNameWithVariation: QY,
        lobbyName: bY
      } = (0, HY.k)("connectedGame"), BY = (0, qY.e)(YY, bY, !1), VY = (0, vY.k)("customVariationTitle") || (0, lY.w)(QY || YY || "");
      return null !== BY && VY ? `${BY} ${VY}` : BY
    }
  },
  41698: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(64);
    const HY = new Set;

    function vY(YY) {
      const QY = new Set(Array.from(YY.touches, (YY => YY.identifier)));
      for (const bY of HY) {
        for (const YY of bY.ids) QY.has(YY) || bY.ids.delete(YY);
        if (0 === bY.ids.size) {
          HY.delete(bY);
          bY.pressesOnPointerDown && "touchstart" === YY.type && Array.from(YY.changedTouches).some((YY => YY.target instanceof Node && bY.element.contains(YY.target))) || bY.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const BY of ["touchstart", "touchmove"]) window.addEventListener(BY, vY, {
        capture: !0,
        passive: !0
      });

    function qY(YY) {
      let {
        pressesOnPointerDown: QY = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bY = (0, lY.useRef)(YY);
      bY.current = YY;
      const vY = (0, lY.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: QY,
        release: () => {
          bY.current()
        }
      });
      (0, lY.useEffect)((() => {
        const YY = vY.current;
        return () => {
          HY.delete(YY), YY.ids.clear()
        }
      }), []);
      const qY = YY => {
        const QY = vY.current;
        for (const bY of Array.from(YY.changedTouches)) QY.ids.delete(bY.identifier);
        0 === QY.ids.size && HY.delete(QY)
      };
      return {
        onTouchStart: YY => {
          const QY = vY.current;
          QY.element = YY.currentTarget;
          for (const bY of Array.from(YY.changedTouches)) bY.target instanceof Node && YY.currentTarget.contains(bY.target) && QY.ids.add(bY.identifier);
          QY.ids.size > 0 && HY.add(QY)
        },
        onTouchEnd: qY,
        onTouchCancel: qY
      }
    }
  },
  41727: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      e: () => HY,
      f: () => vY
    });
    var lY = bY(64);

    function HY(YY) {
      return BY(YY, VY)
    }

    function vY(YY) {
      return BY(YY, yY)
    }

    function qY(YY) {
      return `${Math.floor(YY/60)}:${String(YY%60).padStart(2,"0")}`
    }

    function BY(YY, QY) {
      const [, bY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        if (0 === YY) return;
        const lY = window.setInterval((() => {
          const lY = QY(YY);
          bY((QY => (null === QY || void 0 === QY ? void 0 : QY.endsAt) === YY && QY.value === lY ? QY : {
            endsAt: YY,
            value: lY
          }))
        }), 250);
        return () => {
          window.clearInterval(lY)
        }
      }), [YY, QY]), QY(YY)
    }

    function VY(YY) {
      return (YY - performance.now()) / 1e3
    }

    function yY(YY) {
      return Math.max(0, Math.ceil(VY(YY)))
    }
  },
  37971: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      e: () => fY,
      f: () => pY,
      i: () => BY,
      j: () => ZY,
      l: () => qY
    });
    var lY = bY(2297);
    let HY = !1;
    const vY = [];

    function qY(YY) {
      if (YY !== HY) {
        HY = YY;
        for (const YY of vY) YY()
      }
    }

    function BY(YY) {
      vY.push(YY)
    }

    function VY() {
      return HY
    }
    const yY = [];

    function pY() {
      for (const YY of yY) YY()
    }

    function ZY(YY) {
      yY.push(YY)
    }

    function fY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return HY || (0, lY.isTextEntry)(YY)
    }
  },
  42023: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      f: () => qY,
      h: () => fY,
      k: () => pY,
      m: () => yY,
      p: () => VY
    });
    var lY = bY(64),
      HY = bY(945);
    const vY = {
      frame: YY => {
        const QY = requestAnimationFrame((() => {
          YY()
        }));
        return () => {
          cancelAnimationFrame(QY)
        }
      },
      afterFrame: YY => {
        const QY = setTimeout(YY, 0);
        return () => {
          clearTimeout(QY)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class qY {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY.d,
          QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY,
          bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = YY, this.page = QY, this.onHiddenMount = bY, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (YY(), () => {}) : (QY ? this.waiting.unshift(YY) : this.waiting.push(YY), this.schedule(), () => {
          const QY = this.waiting.indexOf(YY);
          QY >= 0 && (this.waiting.splice(QY, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(YY) {
        this.finishing = !0, this.allMounted.length = 0;
        const QY = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? YY() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(QY))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? QY() : this.page.afterFrame(QY)
      }
      whenAllMounted(YY) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (YY(), () => {}) : (this.allMounted.push(YY), () => {
          const QY = this.allMounted.indexOf(YY);
          QY >= 0 && this.allMounted.splice(QY, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const QY = performance.now();
        for (; this.waiting.length > 0 && YY() && (this.mountNext(), !(performance.now() - QY >= 30)););
      }
      mountWhile(YY) {
        for (; this.waiting.length > 0 && YY();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((YY => {
          this.cancelIdle = null, this.mountForTask((() => YY.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const YY = this.waiting.shift(),
          QY = !this.shown,
          bY = performance.now();
        try {
          YY()
        } finally {
          QY && this.onHiddenMount(performance.now() - bY), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const YY of this.allMounted.splice(0)) YY()
        }
      }
      stop() {
        var YY, QY, bY;
        null === (YY = this.cancelIdle) || void 0 === YY || YY.call(this), this.cancelIdle = null, null === (QY = this.cancelFrame) || void 0 === QY || QY.call(this), this.cancelFrame = null, null === (bY = this.cancelAfterFrame) || void 0 === bY || bY.call(this), this.cancelAfterFrame = null
      }
    }
    let BY = null;

    function VY(YY) {
      return BY = YY, () => {
        BY === YY && (BY = null)
      }
    }

    function yY() {
      var YY;
      null === (YY = BY) || void 0 === YY || YY.hurry()
    }

    function pY(YY) {
      null !== BY ? BY.finish(YY) : YY()
    }
    const ZY = (0, lY.createContext)(null);

    function fY(YY) {
      let {
        children: QY,
        first: bY = !1
      } = YY;
      const HY = (0, lY.useContext)(ZY),
        [vY, qY] = (0, lY.useState)(null === HY);
      return (0, lY.useEffect)((() => {
        if (!vY && null !== HY) return HY.request((() => {
          qY(!0)
        }), bY)
      }), [bY, vY, HY]), vY ? (0, lY.createElement)(lY.Fragment, null, QY) : null
    }
  },
  41707: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(124),
      HY = bY(16),
      vY = bY(2596),
      qY = bY(1760),
      BY = bY(1968);

    function VY() {
      const YY = (0, BY.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: QY,
          review: bY
        } = (0, vY.k)("connectedGame");
      return () => {
        bY ? (0, BY.navigateToHomePage)() : (0, qY.mb)((() => {
          (0, HY.l)("inGameReplay"), YY((0, lY.b)(QY))
        }), "video_start")
      }
    }
  },
  41759: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    const lY = [{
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

    function HY(YY, QY, bY) {
      const HY = Math.abs(YY - QY),
        vY = Date.now() - bY;
      for (const qY of lY)
        if (YY < qY.maxDist) return HY >= qY.hardUpdateDist || vY > qY.timeBetweenSoftChecks && HY >= qY.softUpdateDist;
      return !1
    }
  },
  42007: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => ZY,
      h: () => fY
    });
    var lY = bY(739),
      HY = bY(29),
      vY = bY(12191);
    const qY = "replayFileKeptForReload",
      BY = "replayFileKeptForReloadAt",
      VY = "replayFileKeptForReloadTab",
      yY = 3e5,
      pY = 5e3;
    async function ZY(YY, QY) {
      const bY = Date.now(),
        vY = {
          at: bY,
          bytes: YY,
          source: QY
        },
        yY = await Promise.race([(async () => await HY.h.setItem(BY, bY) && HY.h.setItem(qY, vY))(), (0, lY.M)(pY).then((() => !1))]);
      yY || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const ZY = {
        at: bY,
        kp: yY
      };
      HY.m.setItem(VY, ZY)
    }
    async function fY() {
      var YY;
      const QY = HY.m.getItem(VY);
      null !== QY && HY.m.removeItem(VY);
      const bY = Date.now(),
        lY = await HY.h.getItem(BY),
        pY = null !== QY && bY - QY.at <= yY,
        ZY = null !== QY && lY === QY.at;
      let fY = null;
      if (null !== lY && (ZY || ("number" !== typeof lY || bY - lY > yY)) && (fY = pY && ZY && QY.kp ? await HY.h.getItem(qY) : null, await Promise.all([HY.h.removeItem(BY), HY.h.removeItem(qY)])), !pY) return null;
      if ((null === (YY = fY) || void 0 === YY ? void 0 : YY.at) !== QY.at) throw new Error(vY.e.replayNotKept.text);
      return {
        bytes: fY.bytes,
        source: fY.source
      }
    }
  },
  41999: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY,
      f: () => vY,
      j: () => HY
    });
    const lY = [9];

    function HY(YY) {
      return lY.includes(YY)
    }

    function vY(YY) {
      return null !== YY && YY >= 3 && YY < lY[0]
    }
  },
  41990: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY,
      g: () => vY,
      i: () => HY
    });
    const lY = [.25, .5, 1, 2, 4, 8, 16];

    function HY(YY, QY) {
      const bY = lY;
      let HY = bY.indexOf(YY);
      return -1 === HY && (HY = bY.findIndex((QY => QY >= YY)), -1 === HY && (HY = bY.length - 1)), "up" === QY ? bY[Math.min(HY + 1, bY.length - 1)] : bY[Math.max(HY - 1, 0)]
    }

    function vY(YY) {
      return YY <= lY[0]
    }

    function qY(YY) {
      return YY >= lY[lY.length - 1]
    }
  },
  41852: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => vY
    });
    const lY = new Map;

    function HY(YY) {
      var QY;
      return null === YY ? null : null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : null
    }

    function vY(YY, QY) {
      return lY.set(YY, QY), () => {
        lY.get(YY) === QY && lY.delete(YY)
      }
    }
  },
  41519: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => pY,
      i: () => vY,
      j: () => fY,
      l: () => BY,
      m: () => VY,
      p: () => CY,
      s: () => yY
    });
    var lY = bY(18),
      HY = bY(1765);
    const vY = "clientGameKillfeedChanged";
    let qY = null;

    function BY() {
      return (0, HY.g)() ? null : qY
    }

    function VY() {
      lY.n.Rp(vY)
    }

    function yY(YY) {
      return qY = YY, VY(), () => {
        qY === YY && (qY = null, VY())
      }
    }
    const pY = "clientGameHeldItemLabelChanged";
    let ZY = null;

    function fY() {
      return (0, HY.g)() ? null : ZY
    }

    function CY(YY) {
      return ZY = YY, lY.n.Rp(pY), () => {
        ZY === YY && (ZY = null, lY.n.Rp(pY))
      }
    }
  },
  41461: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      g: () => qY,
      i: () => VY,
      m: () => yY
    });
    let lY = 0;
    const HY = new Set;

    function vY() {
      for (const YY of [...HY]) YY()
    }

    function qY(YY) {
      let QY = !0;
      lY++, 1 === lY && vY();
      const bY = () => {
        QY && (QY = !1, null === YY || void 0 === YY || YY.removeEventListener("abort", bY), lY--, 0 === lY && vY())
      };
      return null !== YY && void 0 !== YY && YY.aborted ? bY() : null === YY || void 0 === YY || YY.addEventListener("abort", bY, {
        once: !0
      }), bY
    }

    function BY(YY, QY) {
      const bY = qY(QY);
      return YY.then(bY, bY), YY
    }

    function VY() {
      return lY > 0
    }

    function yY(YY) {
      return HY.add(YY), () => {
        HY.delete(YY)
      }
    }
  },
  41315: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      h: () => vY
    });
    var lY = bY(64);
    class HY {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(YY) {
        if (YY !== this.value) {
          this.value = YY;
          for (const YY of this.listeners) YY()
        }
      }
      claim(YY) {
        return this.set(YY), () => {
          this.value === YY && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function vY(YY) {
      const [QY, bY] = (0, lY.useState)((() => YY.get()));
      return (0, lY.useEffect)((() => (bY(YY.get()), YY.subscribe((() => {
        bY(YY.get())
      })))), [YY]), QY
    }
  },
  40901: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => LY,
      f: () => cY,
      j: () => hY,
      m: () => wY
    });
    var lY = bY(40905),
      HY = bY(9798),
      vY = bY(9886),
      qY = bY(40909),
      BY = bY(40913),
      VY = bY(40919),
      yY = bY(10204),
      pY = bY(10319),
      ZY = bY(40923),
      fY = bY(10540),
      CY = bY(9655),
      oY = bY(10803),
      FY = bY(40928),
      xY = bY(40930),
      KY = bY(10838),
      eY = bY(40935),
      DY = bY(40937),
      GY = bY(446);
    const AY = {
        redTeam: vY.d,
        blueTeam: xY.e,
        greenTeam: DY.g,
        yellowTeam: KY.h,
        cyanTeam: VY.c,
        whiteTeam: CY.faPlus,
        pinkTeam: pY.g,
        grayTeam: ZY.g,
        blackTeam: FY.g,
        orangeTeam: eY.i,
        lilacTeam: qY.f,
        purpleTeam: fY.f,
        magentaTeam: BY.f,
        brownTeam: lY.e,
        limeTeam: HY.faBolt,
        lightGrayTeam: yY.e,
        lightBlueTeam: oY.c
      },
      LY = Object.fromEntries(Object.values(AY).map((YY => [mY(YY), YY])));

    function mY(YY) {
      return `team-${YY.iconName}`
    }
    const PY = new Map;
    for (const [dY, gY] of Object.entries(AY)) {
      const YY = mY(gY),
        QY = GY.C[dY];
      QY && PY.set(QY.toLowerCase(), {
        icon: YY,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let rY = !1;
    const jY = new Set;

    function cY(YY) {
      if (YY !== rY) {
        rY = YY;
        for (const YY of jY) YY()
      }
    }

    function hY(YY) {
      var QY;
      return "string" === typeof YY && rY && null !== (QY = PY.get(YY.toLowerCase())) && void 0 !== QY ? QY : null
    }

    function wY(YY) {
      return jY.add(YY), () => {
        jY.delete(YY)
      }
    }
  },
  40842: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => DY,
      f: () => fY,
      h: () => xY,
      j: () => oY,
      l: () => CY,
      p: () => GY,
      r: () => KY,
      v: () => eY,
      z: () => FY
    });
    var lY = bY(6861);
    const HY = 30,
      vY = 4;
    let qY = 0,
      BY = [],
      VY = !1,
      yY = !1,
      pY = Number.NEGATIVE_INFINITY,
      ZY = [];

    function fY() {
      0 === qY && (VY = !1, yY = !1), qY++;
      let YY = !1;
      return () => {
        YY || (YY = !0, qY--)
      }
    }

    function CY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY;
      qY + BY.length === 0 && (VY = !1);
      const QY = {
        fps: YY
      };
      return BY.push(QY), () => {
        const YY = BY.indexOf(QY);
        YY >= 0 && BY.splice(YY, 1)
      }
    }

    function oY(YY) {
      YY && (yY = !0)
    }

    function FY() {
      return yY
    }

    function xY(YY) {
      VY = YY
    }

    function KY() {
      return qY > 0
    }

    function eY(YY) {
      return (0, lY.e)(YY), !(qY + BY.length > 0 && (VY || YY - pY < 1e3 / Math.min(qY > 0 ? HY : 1 / 0, ...BY.map((YY => YY.fps))) - vY)) && (pY = YY, !0)
    }

    function DY(YY) {
      return ZY.push(YY), () => {
        ZY = ZY.filter((QY => QY !== YY))
      }
    }

    function GY() {
      if (0 === ZY.length) return;
      const YY = ZY;
      ZY = [];
      for (const bY of YY) try {
        bY()
      } catch (QY) {
        console.warn("[bloxd-previews] an after-draw callback threw", QY)
      }
    }
  },
  41211: (YY, QY, bY) => {
    function lY(YY) {
      return "fetch" === YY || "timeout" === YY || "integrity" === YY ? "download" : "browser"
    }
    bY.d(QY, {
      e: () => HY,
      i: () => VY,
      j: () => pY,
      k: () => BY,
      n: () => qY,
      q: () => yY,
      s: () => lY,
      u: () => vY
    });
    const HY = "https://discord.gg/playbloxd";

    function vY(YY, QY) {
      return "download" === YY ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === YY || "noContext" === YY || "graphicsLost" === YY ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${YY}Title`,
        help: `wasmUnsupported:${YY}Help${QY?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: QY ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: QY ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === YY ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function qY(YY, QY) {
      return {
        ...vY(YY, QY),
        help: QY ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${YY}StillHelp`
      }
    }

    function BY(YY) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${YY}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function VY(YY, QY) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: QY ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: YY.code
        },
        discordLink: QY,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function yY() {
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

    function pY(YY, QY, bY) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: bY ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: YY.reason
        },
        discordLink: null === YY.name,
        confirm: QY ? "general:reconnect" : YY.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  13352: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21418: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23370: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23379: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23384: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23387: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23396: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);