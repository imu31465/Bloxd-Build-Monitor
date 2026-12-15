export const id = 147;
export const ids = [90, 147];
export const modules = {
  42408: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => BD,
      d: () => qD,
      e: () => nD,
      f: () => GD,
      j: () => fD
    });
    var kD = FD(66),
      sD = FD(84),
      UD = FD(3945),
      xD = FD(41990),
      dD = FD(12054),
      uD = FD(2711),
      pD = FD(4764),
      zD = FD(1633),
      jD = FD(18),
      tD = FD(414),
      eD = FD(1334),
      yD = FD(1855),
      hD = FD(12062),
      rD = (FD(41968), FD(1349));
    const GD = Object.entries(UD.h),
      BD = 3e4;

    function LD() {
      return null === uD.gameBridge.untilState("players") ? uD.gameBridge.latest("players") : null
    }

    function SD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD();
      if ("all" === DD || uD.gameBridge.latest("connectedGame").replay) return GD.map((DD => {
        let [JD] = DD;
        return JD
      }));
      if (null === JD) return [];
      const FD = new Set;
      for (const UD of JD.ids) {
        var kD, sD;
        FD.add(null === (kD = JD.byId[UD]) || void 0 === kD || null === (sD = kD.cosmetics) || void 0 === sD ? void 0 : sD.profileEffect)
      }
      return GD.flatMap((DD => {
        let [JD] = DD;
        return FD.has(JD) ? [JD] : []
      }))
    }

    function fD(DD) {
      var JD;
      const FD = LD(),
        kD = SD(DD, FD).filter((DD => !(0, pD.i)((0, pD.b)(DD)))),
        sD = null === FD ? void 0 : function(DD) {
          var JD, FD, kD;
          return null === DD.localId ? void 0 : null !== (JD = null === (FD = DD.byId[DD.localId]) || void 0 === FD || null === (kD = FD.cosmetics) || void 0 === kD ? void 0 : kD.profileEffect) && void 0 !== JD ? JD : void 0
        }(FD),
        UD = null !== (JD = kD.find((DD => DD === sD))) && void 0 !== JD ? JD : kD[0];
      return void 0 === UD ? void 0 : GD.findIndex((DD => {
        let [JD] = DD;
        return JD === UD
      }))
    }

    function nD() {
      const [DD, JD] = (0, kD.useState)(null), FD = (0, kD.useRef)((() => {})), sD = (0, dD.l)("chat effect", (DD => {
        const kD = "all" === (0, zD.j)("chatWarm") ? "all" : "present",
          sD = (0, dD.h)(Object.values(xD.c), BD, {
            lowPriority: !0
          });
        let UD = "drew",
          uD = null,
          yD = !1,
          rD = !1,
          LD = !1,
          nD = !1,
          qD = !1;
        const ID = () => {
            var DD;
            if (nD) return;
            nD = !0;
            const JD = qD ? UD : 0 === SD(kD).length ? "found no effect worn" : "drew in the join's waits";
            (0, hD.D)("chat effect", JD, performance.now() - (null !== (DD = uD) && void 0 !== DD ? DD : performance.now()))
          },
          cD = () => {
            LD = !1, ID()
          },
          CD = () => {
            const DD = fD(kD);
            if (void 0 !== DD) return {
              index: DD,
              why: "worn"
            };
            const JD = function() {
              const DD = (0, eD.y)(jD.e.get("menuStack"));
              return DD === tD.n.CUSTOMISATION || DD === tD.n.COSMETIC_SHOP || DD === tD.n.SEASON_PASS
            }() ? function() {
              const DD = GD.findIndex((DD => {
                let [JD] = DD;
                return !(0, pD.i)((0, pD.b)(JD)) && !(0, pD.i)((0, pD.e)(JD))
              }));
              return -1 === DD ? void 0 : DD
            }() : void 0;
            return void 0 === JD ? void 0 : {
              index: JD,
              why: "menu"
            }
          },
          ZD = () => {
            void 0 !== CD() ? (LD = !0, DD.whenIdle((FD => {
              const kD = CD();
              if (void 0 === kD) return FD(), void cD();
              const {
                index: sD,
                why: UD
              } = kD;
              "menu" === UD && ID();
              const xD = GD[sD][0],
                dD = performance.now();
              JD(sD);
              const uD = (0, pD.k)((0, pD.b)(xD));
              DD.afterFrames((() => {
                JD(null), uD(), FD(), qD = !0, nD && (0, hD.c)(xD, performance.now() - dD, UD), ZD()
              }))
            }))) : cD()
          };
        FD.current = () => {
          !rD || LD || DD.over() || DD.paused() || ZD()
        }, DD.whenShown((() => {
          LD = !1, rD = !1, JD(null), uD ??= performance.now(), sD.then((JD => {
            DD.over() || DD.paused() || rD || (yD || (yD = !0, UD = "decoded" === JD ? "drew" : "drew, its pictures timed out", (0, hD.e)(kD, SD("present"))), rD = !0, FD.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, kD.useEffect)((() => uD.gameBridge.subscribe("players", (() => {
        FD.current()
      }))), []), (0, yD.f)("appManagerUpdated|menuStack", (() => {
        FD.current()
      })), sD && null !== DD ? (0, rD.jsx)(qD, {
        index: DD
      }) : null
    }

    function qD(DD) {
      let {
        index: JD
      } = DD;
      const FD = GD[JD];
      if (void 0 === FD) return null;
      const [, kD] = FD;
      return (0, sD.createPortal)((0, rD.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, rD.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, rD.jsx)(kD, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, rD.jsx)("div", {
            className: "TextFromServer",
            children: (0, rD.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  42121: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => rD,
      c: () => BD,
      g: () => eD,
      k: () => SD,
      o: () => tD,
      r: () => LD,
      s: () => GD
    });
    var kD = FD(38704),
      sD = FD(4181),
      UD = FD(4184),
      xD = FD(11924),
      dD = FD(1855),
      uD = FD(41707),
      pD = FD(66),
      zD = FD(84),
      jD = FD(1349);

    function tD() {
      var DD;
      return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
        children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
      })
    }

    function eD(DD) {
      var JD;
      let {
        show: FD
      } = DD;
      (0, dD.i)(sD.e, (0, sD.y)());
      const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
      return (0, pD.useEffect)((() => {
        var DD;
        FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
      }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
        showing: FD,
        globallyUniqueKey: "clientGameMenu",
        children: null === uD || void 0 === uD ? void 0 : uD.content
      })
    }
    const yD = new Map;

    function hD(DD) {
      let JD = yD.get(DD);
      return JD || (JD = new uD.c, yD.set(DD, JD)), JD
    }

    function rD(DD) {
      let {
        placement: JD = "bottom"
      } = DD;
      const FD = (0, pD.useRef)(null);
      return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
        ref: FD,
        id: `clientGameHud-${JD}`,
        style: {
          display: "contents"
        }
      })
    }

    function GD(DD) {
      return (0, uD.e)(hD(DD))
    }

    function BD(DD) {
      let {
        children: JD,
        placement: FD = "bottom"
      } = DD;
      const kD = GD(FD);
      return kD ? (0, zD.createPortal)(JD, kD) : null
    }
    const LD = new uD.c;

    function SD() {
      const DD = (0, uD.e)(LD);
      return (0, jD.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === DD ? void 0 : {
          "--top-hud-floor": `${DD}px`
        },
        children: (0, jD.jsx)(rD, {
          placement: "topCentre"
        })
      })
    }
  },
  41901: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => VD,
      g: () => cD,
      h: () => CD,
      l: () => qD,
      p: () => ID
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(4812),
      dD = FD(414),
      uD = FD(4150),
      pD = FD(6215),
      zD = FD(22),
      jD = FD(2742),
      tD = FD(27),
      eD = FD(2772),
      yD = FD(18),
      hD = FD(2679),
      rD = FD(1812),
      GD = FD(12082),
      BD = FD(2698),
      LD = FD(1447),
      SD = FD(41906),
      fD = FD(1349);
    const nD = 7e3;

    function qD() {
      const {
        loadingOverlayVisible: DD,
        menuStack: JD
      } = (0, yD.p)(["loadingOverlayVisible", "menuStack"]), FD = (0, pD.f)();
      return DD || JD.length > 0 || FD
    }

    function ID(DD, JD, FD) {
      const sD = (0, kD.useRef)(FD);
      sD.current = FD;
      const UD = (0, kD.useRef)({
        card: DD,
        ms: 0
      });
      (0, kD.useEffect)((() => {
        if (JD || null === DD) return;
        UD.current.card !== DD && (UD.current = {
          card: DD,
          ms: 0
        });
        const FD = UD.current,
          kD = performance.now(),
          xD = setTimeout((() => {
            sD.current()
          }), nD - FD.ms);
        return () => {
          clearTimeout(xD), FD.ms += performance.now() - kD
        }
      }), [JD, DD])
    }
    const cD = (0, kD.memo)((function() {
      const {
        isTouchScreen: DD
      } = (0, yD.p)(["isTouchScreen"]), JD = (0, rD.w)();
      (0, xD.b)();
      const FD = (0, uD.n)("showBasicMovementControls"),
        [sD, pD] = (0, kD.useState)("movement"),
        jD = "movement" === sD,
        eD = JD && !1 !== FD;
      (0, kD.useEffect)((() => {
        "padActions" !== sD || eD || pD("done")
      }), [sD, eD]);
      const hD = qD();
      ID("done" === sD ? null : sD, hD, (() => {
        pD("movement" === sD && (0, rD.j)() ? "padActions" : "done")
      }));
      const GD = tD.h.getItem(dD.Nb) > 2,
        BD = (!DD || JD) && jD && !1 !== FD,
        LD = "padActions" === sD && eD,
        nD = (0, kD.useRef)(null);
      (0, SD.e)(!GD && !hD && BD, nD), (0, SD.e)(!GD && !hD && LD);
      const cD = !GD && BD;
      return (0, kD.useEffect)((() => {
        cD && !hD && zD.h.zj("controlsTutorialShown", "movement")
      }), [cD, hD]), GD ? (0, fD.jsx)(bD, {
        showingMovementControls: !1
      }) : (0, fD.jsxs)(fD.Fragment, {
        children: [BD ? (0, fD.jsxs)("div", {
          ref: nD,
          className: UD()("ControlsTutorialDiv", {
            Covered: hD
          }),
          children: [(0, fD.jsx)(CD, {}), (0, fD.jsx)(VD, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, fD.jsx)(VD, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, LD && (0, fD.jsx)(ZD, {
          covered: hD
        }), (0, fD.jsx)(bD, {
          showingMovementControls: "done" !== sD
        })]
      })
    }));

    function CD() {
      const DD = (0, rD.w)();
      return (0, fD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, fD.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), DD && (0, fD.jsx)(hD.c, {
          noaAction: "forward"
        }), !DD && (0, fD.jsxs)(fD.Fragment, {
          children: [(0, fD.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, fD.jsx)(hD.c, {
              noaAction: "forward"
            })
          }), (0, fD.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, fD.jsx)(hD.c, {
              noaAction: "left"
            }), (0, fD.jsx)(hD.c, {
              noaAction: "backward"
            }), (0, fD.jsx)(hD.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function ZD(DD) {
      let {
        covered: JD
      } = DD;
      const {
        t: FD
      } = (0, LD.I)(), kD = (0, uD.n)("useInventory");
      return (0, fD.jsxs)("div", {
        className: UD()("ControlsTutorialDiv", {
          Covered: JD
        }),
        children: [(0, fD.jsx)(VD, {
          header: FD("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, fD.jsx)(VD, {
          header: FD("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== kD && (0, fD.jsx)(VD, {
          header: FD("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, fD.jsx)(VD, {
          header: FD("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function VD(DD) {
      let {
        header: JD,
        noaAction: FD
      } = DD;
      return (0, fD.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, fD.jsx)("div", {
          className: "KeyHeader",
          children: JD
        }), (0, fD.jsx)(hD.c, {
          noaAction: FD
        })]
      })
    }

    function bD(DD) {
      let {
        showingMovementControls: JD
      } = DD;
      const {
        isTouchScreen: FD
      } = (0, yD.p)(["isTouchScreen"]), sD = (0, rD.w)(), UD = (0, BD.c)("OpenShop"), [xD, dD] = (0, kD.useState)(!1), pD = `SeenShopControls|${(0,eD.h)("connectedGame",(DD=>DD.gameNameWithVariation))}`, hD = () => (!(0, rD.j)() || null !== (0, GD.e)("OpenShop")) && !tD.h.getItem(pD) && jD.e.get("shopInfo") && !JD, LD = () => (dD(!0), tD.h.setItem(pD, !0), (0, rD.j)() || zD.h.zj("showShopTouchTutorial"), setTimeout((() => {
        dD(!1)
      }), 7e3));
      (0, kD.useEffect)((() => {
        let DD;
        const JD = zD.h.subscribe("showShopTutorial", (() => {
          hD() && (DD = LD())
        }));
        return () => {
          clearTimeout(DD), zD.h.unsubscribe(JD)
        }
      }), [JD]);
      const SD = (0, kD.useRef)();
      return (0, uD.j)("currencyAmounts", (DD => {
        if (hD()) {
          let FD = !1;
          const kD = jD.e.get("shopInfo");
          for (const sD in kD) {
            for (const UD in kD[sD].items) {
              var JD;
              const xD = kD[sD].items[UD];
              if (void 0 !== xD.currency && DD[xD.currency] && xD.cost <= DD[xD.currency].amount && (null === (JD = xD.hidden) || void 0 === JD || !JD)) {
                FD = !0;
                break
              }
            }
            if (FD) break
          }
          FD && (SD.current = LD())
        }
      })), (0, kD.useEffect)((() => () => {
        clearTimeout(SD.current)
      }), [JD]), !xD || sD && !UD ? null : (0, fD.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: FD && !sD ? null : (0, fD.jsx)(VD, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41990: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => cD,
      g: () => CD
    });
    var kD = FD(66);
    const sD = FD.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      UD = FD.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      xD = FD.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      dD = FD.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      uD = FD.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      pD = FD.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      zD = FD.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      jD = FD.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      tD = FD.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      eD = FD.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      yD = FD.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      hD = FD.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      rD = FD.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      GD = FD.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      BD = FD.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      LD = FD.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      SD = FD.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      fD = FD.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      nD = FD.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var qD = FD(2374),
      ID = FD(6320);
    const cD = {
      "aurora-cyan": sD,
      "aurora-green": UD,
      "aurora-ridge": xD,
      "aurora-violet": dD,
      "bee-comb": uD,
      "candy-cane": pD,
      "halloween-bat-body": zD,
      "halloween-bat-wing": jD,
      "halloween-bat-wing-right": tD,
      "halloween-hills-far": eD,
      "halloween-hills-near": yD,
      "halloween-manor": hD,
      "halloween-manor-windows": rD,
      "halloween-tree": GD,
      "jingle-bell": BD,
      "jingle-bow": LD,
      "jingle-garland": SD,
      "jingle-mistletoe": fD,
      "snowflakes-crystal": nD
    };

    function CD() {
      (0, kD.useEffect)((() => {
        (0, ID.f)((() => {
          for (const DD of Object.values(cD))(0, qD.f)(DD)
        }))
      }), [])
    }
  },
  41894: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sG
    });
    FD(41887);
    var kD = FD(2599),
      sD = FD(66),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(3331),
      uD = FD(1855),
      pD = FD(2677),
      zD = FD(1349);

    function jD() {
      const DD = 2e3,
        [JD, FD] = (0, sD.useState)(null),
        [kD, UD] = (0, sD.useState)(null),
        jD = (0, sD.useRef)(null);
      (0, uD.f)("showBottomMessage", (JD => {
        let {
          message: FD,
          timeoutLength: kD = DD,
          type: sD
        } = JD;
        UD({
          message: FD,
          type: sD
        }), clearTimeout(jD.current), jD.current = setTimeout((() => {
          UD(null)
        }), kD)
      })), (0, uD.f)("hideBottomMessage", (DD => {
        UD((JD => (null === JD || void 0 === JD ? void 0 : JD.message) === DD ? null : JD))
      })), (0, uD.f)("showPermanentBottomMessage", (DD => {
        FD(DD)
      })), (0, sD.useEffect)((() => ((0, dD.e)((() => {
        FD(null)
      })), () => {
        clearTimeout(jD.current)
      })), []);
      const tD = kD || JD;
      return tD ? (0, zD.jsx)("div", {
        className: xD()("BottomScreenMessage", tD.type),
        children: (0, zD.jsx)(pD.d, {
          text: tD.message
        })
      }) : null
    }
    var tD = FD(38813),
      eD = FD(22),
      yD = FD(2711),
      hD = FD(1942),
      rD = FD(4157);

    function GD() {
      let DD;
      const JD = () => {
          clearTimeout(DD), DD = setTimeout((() => {
            yD.gameBridge.latest("connectedGame").replay || (eD.h.zj("kickedForAfk"), yD.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, hD.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        FD = () => {
          clearTimeout(DD)
        };
      return window.addEventListener("focus", FD), window.addEventListener("blur", JD), () => {
        window.removeEventListener("blur", JD), window.removeEventListener("focus", FD), clearTimeout(DD)
      }
    }
    var BD = FD(1385),
      LD = FD(41901),
      SD = FD(18),
      fD = FD(4150),
      nD = FD(27),
      qD = FD(1447);
    const ID = "SeenSurvivalTouchArm";

    function cD() {
      return (0, zD.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, zD.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const CD = (0, sD.memo)((function() {
      const {
        t: DD
      } = (0, qD.I)(), JD = (0, LD.l)(), [FD, kD] = (0, sD.useState)((() => !nD.h.getItem(ID))), UD = (0, sD.useRef)(0);
      if ((0, sD.useEffect)((() => {
          if (!FD || JD) return;
          nD.h.setItem(ID, !0);
          const DD = performance.now(),
            sD = setTimeout((() => {
              kD(!1)
            }), 9e3 - UD.current);
          return () => {
            clearTimeout(sD), UD.current += performance.now() - DD
          }
        }), [FD, JD]), !FD) return null;
      const dD = [
        ["Stick", DD("controls:touchCardMove")],
        ["Swipe", DD("controls:touchCardLook")],
        ["Hold", DD("controls:touchCardBreak")],
        ["Jump", DD("controls:touchCardJump")]
      ];
      return (0, zD.jsx)("div", {
        className: xD()("TouchControlsCard", {
          Covered: JD
        }),
        children: dD.map((DD => {
          let [JD, FD] = DD;
          return (0, zD.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, zD.jsxs)("div", {
              className: xD()("TouchCardPicture", JD),
              children: [(0, zD.jsx)("div", {
                className: "TouchCardMark"
              }), (0, zD.jsx)(cD, {})]
            }), (0, zD.jsx)("div", {
              children: FD
            })]
          }, JD)
        }))
      })
    }));
    var ZD = FD(4812),
      VD = FD(2481),
      bD = FD(3917);

    function TD() {
      var DD;
      const JD = null === (DD = document.querySelector(".JoystickZone")) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
      return JD && JD.width > 0 ? JD : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const iD = (0, sD.memo)((function() {
        const {
          t: DD
        } = (0, qD.I)(), JD = (0, LD.l)();
        (0, ZD.b)();
        const [FD, kD] = (0, sD.useState)((() => nD.h.getItem(ID) ? null : "move")), UD = (0, sD.useRef)({
          step: FD,
          covered: JD
        });
        UD.current = {
          step: FD,
          covered: JD
        };
        const dD = null !== FD;
        (0, sD.useEffect)((() => {
          if (dD) return (0, bD.e)()
        }), [dD]), (0, sD.useEffect)((() => {
          if (!dD) return;
          const DD = new Map,
            JD = new Map,
            FD = FD => {
              if (UD.current.covered) return;
              const sD = TD();
              for (const pD of Array.from(FD.changedTouches)) {
                const FD = (xD = sD, dD = pD.clientX, uD = pD.clientY, dD >= xD.left && dD <= xD.right && uD >= xD.top && uD <= xD.bottom);
                JD.set(pD.identifier, {
                  x: pD.clientX,
                  onStick: FD
                }), "break" !== UD.current.step || FD || DD.set(pD.identifier, setTimeout((() => {
                  kD("done")
                }), 700))
              }
              var xD, dD, uD
            },
            sD = DD => {
              for (const FD of Array.from(DD.changedTouches)) {
                const DD = JD.get(FD.identifier);
                void 0 === DD || UD.current.covered || ("move" === UD.current.step && DD.onStick ? kD("look") : "look" === UD.current.step && !DD.onStick && Math.abs(FD.clientX - DD.x) > 30 && kD("break"))
              }
            },
            xD = FD => {
              for (const kD of Array.from(FD.changedTouches)) clearTimeout(DD.get(kD.identifier)), DD.delete(kD.identifier), JD.delete(kD.identifier)
            };
          return document.addEventListener("touchstart", FD, {
            passive: !0
          }), document.addEventListener("touchmove", sD, {
            passive: !0
          }), document.addEventListener("touchend", xD, {
            passive: !0
          }), document.addEventListener("touchcancel", xD, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", FD), document.removeEventListener("touchmove", sD), document.removeEventListener("touchend", xD), document.removeEventListener("touchcancel", xD);
            for (const JD of DD.values()) clearTimeout(JD)
          }
        }), [dD]), (0, sD.useEffect)((() => {
          dD && !JD && nD.h.setItem(ID, !0)
        }), [dD, JD]);
        const [, uD] = (0, sD.useState)(0);
        if ((0, sD.useEffect)((() => {
            if ("move" !== FD) return;
            const DD = setInterval((() => {
              uD((DD => DD + 1))
            }), 500);
            return () => {
              clearInterval(DD)
            }
          }), [FD]), (0, sD.useEffect)((() => {
            if ("done" !== FD) return;
            const DD = setTimeout((() => {
              kD(null)
            }), 2500);
            return () => {
              clearTimeout(DD)
            }
          }), [FD]), null === FD) return null;
        const pD = {
            move: DD("controls:touchCoachMove"),
            look: DD("controls:touchCoachLook"),
            break: DD("controls:touchCoachBreak"),
            done: DD("controls:touchCoachDone")
          } [FD],
          jD = "move" === FD ? function() {
            var DD;
            const JD = null === (DD = document.querySelector(".JoystickBase")) || void 0 === DD ? void 0 : DD.getBoundingClientRect(),
              FD = JD && JD.width > 0 ? JD : TD();
            return {
              left: FD.right + 4 * (0, VD.getRemInPx)(),
              top: FD.top + FD.height / 2
            }
          }() : null;
        return (0, zD.jsxs)("div", {
          className: xD()("TouchControlsCoach", `Step-${FD}`, {
            Covered: JD
          }),
          children: ["done" !== FD && (0, zD.jsxs)("div", {
            className: "TouchCoachTarget",
            style: jD ? {
              left: jD.left,
              top: jD.top
            } : void 0,
            children: ["move" !== FD && (0, zD.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, zD.jsx)(cD, {})]
          }), (0, zD.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== FD && (0, zD.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(FD) + 1, "/3"
              ]
            }), pD]
          })]
        })
      })),
      mD = (0, sD.memo)((function() {
        const DD = (0, fD.n)("survivalOnboarding"),
          {
            isTouchScreen: JD
          } = (0, SD.p)(["isTouchScreen"]);
        return DD ? (0, zD.jsxs)(zD.Fragment, {
          children: [JD && "coach" === DD.touch && (0, zD.jsx)(iD, {}), JD && "card" === DD.touch && (0, zD.jsx)(CD, {})]
        }) : null
      }));
    var KD = FD(2822);

    function ED(DD) {
      let {
        goals: JD
      } = DD;
      const {
        t: FD
      } = (0, qD.I)(), {
        steps: kD,
        current: sD
      } = JD, UD = kD.filter((DD => DD.done)).length, dD = kD[sD];
      return (0, zD.jsxs)("div", {
        className: xD()("StarterGoalsCard", {
          AllDone: void 0 === dD
        }),
        children: [(0, zD.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, zD.jsx)("span", {
            children: FD("classicGame:starterGoalsTitle")
          }), (0, zD.jsxs)("span", {
            children: [UD, "/", kD.length]
          })]
        }), dD && (0, zD.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, zD.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, zD.jsx)(KD.c, {
              itemName: dD.icon,
              amount: 0
            })
          }), (0, zD.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, zD.jsx)("div", {
              children: FD(dD.textKey)
            }), (0, zD.jsx)("div", {
              className: "StarterGoalsHint",
              children: FD(dD.hintKey)
            })]
          })]
        }, dD.textKey)]
      })
    }
    var YD = FD(1761),
      MD = FD(1788);
    const ND = (0, sD.memo)((function() {
      return (0, ZD.b)(), (0, zD.jsx)(aD, {})
    }));
    class aD extends sD.Component {
      constructor(DD) {
        super(DD), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = eD.h.subscribe("TopRightHelper", (DD => {
          this.showQueue.push(DD), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        eD.h.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(DD, JD) {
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
        let DD, JD, FD, kD, sD, UD = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, DD = "slideIn") : "slideOut" === this.state.currState ? DD = "slideOut" : null === this.currMessage && (UD = !1), this.currMessage) {
          const UD = this.currMessage.color || "rgb(102, 102, 102)";
          JD = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === DD ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, FD = {
            backgroundColor: UD
          }, kD = {
            animation: "2s " + ("slideOut" === DD ? "CloseNotification" : "ExpandNotification")
          }, sD = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === DD ? "textDisappear" : "textAppear")
          }
        }
        return UD ? (0, zD.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...JD
          },
          children: [(0, zD.jsx)("div", {
            className: "LeftSide",
            style: FD,
            children: (0, zD.jsx)(MD.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, zD.jsx)("div", {
            className: "RightSide",
            style: kD,
            children: (0, zD.jsx)("div", {
              className: "HelperText",
              style: sD,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var RD = FD(3876),
      HD = FD(9440),
      oD = FD(2888),
      gD = FD(12094),
      vD = FD(6215),
      PD = FD(424),
      lD = FD(414),
      OD = FD(2825),
      QD = FD(2772);
    const XD = -2;
    var wD = FD(38723),
      WD = FD(1812);
    const AD = (DD, JD) => (null === DD || void 0 === DD ? void 0 : DD.idx) === JD ? DD.amount : null,
      DJ = (DD, JD) => {
        let FD = DD,
          kD = !1;
        for (const sD of JD) null !== sD && (kD = !0, FD > 0 && (FD -= sD));
        return {
          displayedAmt: FD,
          shown: !kD || FD > 0
        }
      };
    const JJ = DD => {
      let {
        idx: JD
      } = DD;
      return (0, WD.w)() ? null : (0, zD.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: JD < 9 ? JD + 1 : 0
      })
    };

    function FJ(DD) {
      let {
        idx: JD,
        draggedInfo: FD,
        specialItemInfo: kD,
        craftFlyHoldbackInfo: sD,
        ...UD
      } = DD;
      const xD = JD === XD ? kD : null;
      return (0, zD.jsx)(kJ, {
        idx: JD,
        draggedHeld: AD(FD, JD),
        specialHeld: AD(kD, JD),
        craftHeld: AD(sD, JD),
        specialName: null === xD || void 0 === xD ? void 0 : xD.name,
        specialAmount: null === xD || void 0 === xD ? void 0 : xD.amount,
        specialAttributes: null === xD || void 0 === xD ? void 0 : xD.attributes,
        ...UD
      })
    }
    const kJ = (0, sD.memo)((function(DD) {
      var JD, FD, kD;
      let {
        idx: sD,
        setHovered: UD,
        pointerDown: dD,
        pointerUp: uD,
        draggedHeld: pD,
        specialHeld: jD,
        craftHeld: tD,
        specialName: eD,
        specialAmount: hD,
        specialAttributes: rD,
        defaultIconB64: GD = null,
        variation: BD,
        isSelected: LD = !1,
        hotbarHighlighted: SD = !1,
        hoverDisabled: fD = !1,
        showNumber: nD = !1,
        showNewDot: qD = !1
      } = DD;
      const ID = (0, QD.h)("inventory", (DD => sD === XD ? null : (0, wD.k)(DD, sD)));
      let cD, CD, ZD, VD;
      if (sD === XD) void 0 !== eD && (cD = eD, ZD = hD, VD = rD);
      else if (ID) {
        var bD;
        cD = ID.name, CD = ID.icon, ZD = null !== (bD = ID.amount) && void 0 !== bD ? bD : 0, VD = ID.attributes
      }
      const TD = null === (JD = VD) || void 0 === JD || null === (FD = JD.customAttributes) || void 0 === FD ? void 0 : FD.enchantmentTier,
        iD = (0, OD.f)(VD),
        {
          displayedAmt: mD,
          shown: ED
        } = DJ(ZD, [pD, jD, tD]),
        YD = cD && ED,
        MD = void 0 !== BD && function(DD, JD) {
          const {
            enchantable: FD,
            salvageable: kD
          } = yD.gameBridge.latest("stationItems");
          return "Enchanting Table" === DD ? !0 === FD[JD] : "Salvaging Table" === DD && !0 === kD[JD]
        }(BD, cD);
      return (0, zD.jsxs)("div", {
        className: xD()("InvenItem", {
          Highlighted: YD && MD,
          Selected: LD,
          HotbarHighlighted: SD,
          HoverDisabled: fD
        }),
        onPointerEnter: () => {
          null === UD || void 0 === UD || UD(!0)
        },
        onPointerLeave: () => {
          null === UD || void 0 === UD || UD(!1)
        },
        onPointerDown: dD,
        onPointerUp: uD,
        "data-inven-idx": sD,
        children: [YD && (0, zD.jsx)(KD.c, {
          itemName: null !== (kD = CD) && void 0 !== kD ? kD : cD,
          amount: mD,
          enchantmentTier: TD,
          bar: iD
        }), YD && qD && (0, zD.jsx)("div", {
          className: "InvenItemNewDot"
        }), nD && (0, zD.jsx)(JJ, {
          idx: sD
        }), GD && !YD && (0, zD.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${GD})`
          }
        })]
      })
    }));
    var sJ = FD(11879),
      UJ = FD(41912);

    function xJ(DD) {
      var JD, FD, kD, UD;
      let {
        slotIdx: dD
      } = DD;
      const jD = (0, QD.h)("hotbar", (DD => {
          var JD;
          return null !== (JD = DD.items[dD]) && void 0 !== JD ? JD : null
        })),
        tD = (0, QD.h)("hotbar", (DD => DD.ammo)),
        [eD, yD] = (0, sD.useState)(!1),
        hD = (0, sD.useRef)(null),
        [rD, GD] = (0, sD.useState)(null),
        [BD, LD] = (0, sD.useState)(null),
        SD = (0, fD.i)("maxAuraLevel"),
        nD = (0, vD.f)(),
        qD = (0, RD.d)(),
        ID = (0, sD.useCallback)((() => {
          if (clearTimeout(hD.current), jD) {
            var DD, JD, FD, kD;
            const dD = jD.displayName,
              uD = [],
              pD = Array.isArray(dD) ? dD : [dD],
              zD = {
                fontStyle: null !== (DD = jD.attributes.customAttributes) && void 0 !== DD && DD.author ? "italic" : "normal"
              };
            for (const DD of pD) DD.str ? uD.push(DD) : uD.push({
              str: DD,
              style: zD
            });
            if (null !== (JD = jD.attributes.customAttributes) && void 0 !== JD && JD.enchantments) {
              uD.push(" ");
              const DD = Object.entries(jD.attributes.customAttributes.enchantments).sort(((DD, JD) => JD[1] - DD[1])),
                JD = jD.attributes.customAttributes.enchantmentData;
              for (const [FD, kD] of DD) {
                var sD, UD;
                const DD = null !== (sD = null === JD || void 0 === JD || null === (UD = JD[FD]) || void 0 === UD ? void 0 : UD.icon) && void 0 !== sD ? sD : `${FD} Enchantment`;
                var xD;
                if (kD < 4)
                  for (let JD = 0; JD < kD; JD++) uD.push({
                    icon: DD,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else uD.push({
                  icon: DD,
                  style: {
                    fontSize: "1.5em"
                  }
                }), uD.push(null !== (xD = (0, PD.O)(kD)) && void 0 !== xD ? xD : kD.toString())
              }
            }
            GD(uD), LD(null !== (FD = null === (kD = jD.attributes.customAttributes) || void 0 === kD ? void 0 : kD.enchantmentTier) && void 0 !== FD ? FD : null)
          } else GD(null), LD(null);
          yD(!0), qD();
          const dD = null === jD || void 0 === jD ? void 0 : jD.attributes.customAttributes;
          void 0 === (null === dD || void 0 === dD ? void 0 : dD.shotsLeft) && (hD.current = setTimeout((() => {
            yD(!1)
          }), 2e3))
        }), [null === jD || void 0 === jD ? void 0 : jD.name, dD, null === jD || void 0 === jD ? void 0 : jD.instance, null === jD || void 0 === jD ? void 0 : jD.displayName]);
      (0, sD.useEffect)((() => (ID(), () => {
        clearTimeout(hD.current), yD(!1)
      })), [null === jD || void 0 === jD ? void 0 : jD.name, dD, null === jD || void 0 === jD ? void 0 : jD.instance, ID]);
      const cD = null === jD || void 0 === jD || null === (JD = jD.attributes.customAttributes) || void 0 === JD ? void 0 : JD.shotsLeft,
        CD = void 0 === cD ? null : (0, zD.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${cD}|${jD.requiresAmmo?`${tD}x${jD.clipSize}`:jD.clipSize}`
        }),
        ZD = (0, sJ.k)();
      (0, uD.f)(UJ.d, qD);
      const VD = jD && null !== (FD = null === (kD = (0, UJ.i)()) || void 0 === kD ? void 0 : kD(jD)) && void 0 !== FD ? FD : null;
      return (0, zD.jsx)(zD.Fragment, {
        children: eD && jD && !ZD.showing && !nD ? (0, zD.jsxs)("div", {
          className: xD()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === SD,
            Enchanted: null !== BD
          }),
          style: {
            "--enchantmentColour": null !== (UD = PD.xb[BD]) && void 0 !== UD ? UD : PD.xb.None,
            "--duration": BD ? (0, PD.qb)(BD) + "s" : void 0
          },
          children: [VD, null === VD && BD && (0, zD.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, zD.jsx)(pD.d, {
              text: rD
            }), CD]
          }), null === VD && (0, zD.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, zD.jsx)(pD.d, {
              text: rD
            }), CD]
          })]
        }) : null
      })
    }
    let dJ = 0;

    function uJ() {
      return dJ += 1, dJ
    }

    function pJ(DD, JD) {
      let FD = 0;
      for (const kD of DD) "ingredient" !== kD.kind && kD.Bz === JD && (FD += kD.amount);
      return FD > 0 ? {
        idx: JD,
        amount: FD
      } : null
    }

    function zJ(DD) {
      var JD, FD;
      let {
        anim: kD,
        onComplete: UD
      } = DD;
      const dD = null !== (JD = kD.delayMs) && void 0 !== JD ? JD : 0,
        uD = null !== (FD = kD.durationMs) && void 0 !== FD ? FD : 350,
        [pD, jD] = (0, sD.useState)(kD.from),
        [tD, eD] = (0, sD.useState)(0 === dD),
        [yD, hD] = (0, sD.useState)(!1),
        rD = (0, sD.useRef)(!1);
      return (0, sD.useEffect)((() => {
        let DD, JD;
        const FD = () => {
            rD.current = !0, eD(!0), DD = requestAnimationFrame((() => {
              JD = requestAnimationFrame((() => {
                jD({
                  x: kD.to.x,
                  y: kD.to.y
                }), hD(!0)
              }))
            }))
          },
          sD = rD.current ? 0 : dD;
        let xD;
        sD > 0 ? xD = setTimeout(FD, sD) : FD();
        const pD = setTimeout((() => {
          UD(kD.id)
        }), sD + uD + 50);
        return () => {
          clearTimeout(xD), cancelAnimationFrame(DD), cancelAnimationFrame(JD), clearTimeout(pD)
        }
      }), [kD.id, kD.to.x, kD.to.y, UD, dD, uD]), (0, zD.jsx)("div", {
        className: xD()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === kD.kind,
          Waiting: !tD,
          Arrived: yD
        }),
        style: {
          left: pD.x,
          top: pD.y,
          "--fly-duration": `${uD}ms`
        },
        children: (0, zD.jsx)(KD.c, {
          itemName: kD.itemName,
          amount: kD.amount
        })
      })
    }
    var jJ = FD(1324),
      tJ = FD(1334),
      eJ = FD(723),
      yJ = FD(6144),
      hJ = FD(6152);
    var rJ = FD(1127),
      GJ = FD(1377),
      BJ = FD(4261),
      LJ = FD(12217);

    function SJ(DD) {
      return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(DD)) >= 0
    }

    function fJ() {
      const DD = document.documentElement.classList;
      return !LJ.k.some((JD => DD.contains(JD))) && SJ("--touch-hotbar-open-ends-spare")
    }
    var nJ = FD(12233),
      qJ = FD(12225),
      IJ = FD(12212);
    const cJ = "--touch-hotbar-moved-keys-reach";

    function CJ(DD) {
      var JD, FD, kD;
      const sD = DD.documentElement,
        UD = sD.classList,
        xD = null === (JD = DD.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === JD ? void 0 : JD.closest(".BottomMiddleElements"),
        dD = DD.querySelector(".EntireInventoryWrapper"),
        uD = null === dD || void 0 === dD ? void 0 : dD.querySelector(".Inventory");
      if (!UD.contains("TouchHotbar") || !UD.contains("TouchHotbarKeysAbove") || !LJ.l.some((DD => UD.contains(DD))) || null === xD || void 0 === xD || !xD.classList.contains("TouchInventoryOpen") || !dD || !uD || !1 !== (null === (FD = DD.defaultView) || void 0 === FD || null === (kD = FD.matchMedia) || void 0 === kD ? void 0 : kD.call(FD, IJ.c).matches)) return void sD.style.removeProperty(cJ);
      const pD = sD.style.getPropertyValue(cJ);
      sD.style.setProperty(cJ, "0px");
      const zD = uD.getBoundingClientRect();
      if (0 === zD.width) return void("" === pD ? sD.style.removeProperty(cJ) : sD.style.setProperty(cJ, pD));
      const jD = Array.from(xD.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        tD = jD.filter((DD => DD.hasAttribute("data-pressing"))).map((DD => {
          const JD = DD.style.transform;
          return DD.style.transform = "none", {
            key: DD,
            own: JD
          }
        })),
        eD = jD.map(qJ.e).filter((DD => null !== DD));
      for (const {
          key: yD,
          own: hD
        }
        of tD) yD.style.transform = hD;
      sD.style.setProperty(cJ, `${function(DD,JD,FD){const kD=DD.filter((DD=>DD.left<JD.right+LJ.e&&DD.right>JD.left-LJ.e));if(0===kD.length)return 0;const sD=Math.min(...kD.map((DD=>DD.top)));return Math.max(0,Math.ceil(FD-sD))}(eD,zD,dD.getBoundingClientRect().bottom)}px`)
    }
    var ZJ = FD(1534),
      VJ = FD(38767),
      bJ = FD(38736),
      TJ = FD(4181);
    const iJ = new Set(["inventory", "ironChestPasskeyInput"]);
    var mJ = FD(6402),
      KJ = FD(2911),
      EJ = FD(6722);
    const YJ = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      MJ = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let NJ = null;

    function aJ() {
      var DD, JD;
      return null !== (DD = null === (JD = NJ) || void 0 === JD ? void 0 : JD.state) && void 0 !== DD ? DD : null
    }

    function RJ(DD) {
      if (!(0, EJ.d)()) return void eD.h.zj("inventoryDraggedItemUpdated", DD);
      const JD = function(DD) {
          return MJ.flatMap((JD => {
            if ("draggedInfo" !== JD && "specialItemInfo" !== JD) return [DD[JD]];
            const FD = DD[JD];
            return [FD, ...YJ.map((DD => null === FD || void 0 === FD ? void 0 : FD[DD]))]
          }))
        }(DD),
        FD = null === NJ || (kD = NJ.key, sD = JD, !kD.every(((DD, JD) => Object.is(DD, sD[JD]))));
      var kD, sD;
      NJ = {
        state: DD,
        key: JD
      }, FD && eD.h.zj("inventoryDraggedItemUpdated", DD)
    }

    function HJ() {
      NJ = null
    }
    var oJ = FD(6717);
    const gJ = (0, sD.memo)((function() {
        (0, oJ.i)();
        const [DD, JD] = (0, sD.useState)(0), FD = (0, fD.n)("useFullInventory"), kD = (0, fD.i)("highlightedHotbarSlots"), {
          isTouchScreen: UD,
          deathScreenShown: dD
        } = (0, SD.p)(["isTouchScreen", "deathScreenShown"]), pD = (0, jJ.l)(), jD = null !== pD && "inventory" !== pD, tD = (0, KJ.b)(), hD = function(DD, JD, FD) {
          return DD && !JD && !FD
        }(dD, tD, (0, mJ.n)()), rD = function(DD) {
          const JD = (0, rJ.n)(((DD, JD) => `${DD}:${(0,GJ.c)(DD,JD)?"portrait":"landscape"}`)),
            [FD, kD] = (0, sD.useState)((() => SJ("--touch-hotbar-ends-spare"))),
            [UD, xD] = (0, sD.useState)(fJ);
          return (0, sD.useLayoutEffect)((() => {
            kD(SJ("--touch-hotbar-ends-spare"))
          }), [JD]), (0, sD.useLayoutEffect)((() => {
            xD(fJ())
          }), [JD, DD]), (0, uD.f)(BJ.e, (() => {
            kD(SJ("--touch-hotbar-ends-spare")), xD(fJ())
          })), FD || DD && UD
        }(tD), GD = UD && !rD;
        ! function(DD, JD, FD) {
          (0, sD.useLayoutEffect)((() => {
            const kD = document.documentElement.classList;
            return DD && (kD.add("TouchHotbar"), kD.toggle("TouchHotbarKeysAbove", JD), kD.toggle("TouchHotbarHasBag", FD)), (0, yJ.k)(), eD.h.zj(hJ.d), () => {
              kD.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarHasBag"), (0, yJ.k)(), eD.h.zj(hJ.d)
            }
          }), [DD, JD, FD])
        }(UD, GD, FD);
        const [BD, LD] = (0, HD.c)("changedHotbarUsingNumkeys", !0), nD = (0, QD.h)("hotbar", (DD => DD.selectedSlot)), qD = null !== nD && void 0 !== nD ? nD : DD, ID = (0, vD.n)(), cD = (0, RD.d)(), CD = (0, sD.useRef)((0, EJ.d)() ? aJ() : null), ZD = (0, uD.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, uD.f)("inventoryDraggedItemUpdated", (DD => {
          CD.current = DD, cD()
        })), (0, sD.useEffect)((() => {
          const DD = (0, EJ.d)() ? aJ() : null;
          DD !== CD.current && (CD.current = DD, cD())
        }), [cD]), (0, QD.e)("hotbarScrolled", (DD => {
          null === nD && bD(DD)
        })), (0, QD.e)("hotbarSlotRequested", (DD => {
          VD(DD), LD(!1)
        })), (0, QD.e)("numberKeyPressed", (() => {
          LD(!1)
        })), (0, QD.e)("hotbarDropRequested", (DD => {
          if (ID) return;
          const JD = yD.gameBridge.latest("hotbar").items[qD];
          if (JD) {
            var FD;
            const kD = DD && null !== (FD = JD.amount) && void 0 !== FD ? FD : 1;
            yD.gameBridge.send("removeInventoryItem", {
              slot: qD,
              amount: kD,
              drop: !0
            })
          }
        }));
        const VD = DD => {
            yD.gameBridge.send("selectHotbarSlot", DD), JD(DD)
          },
          bD = DD => {
            ID || VD((qD + DD + eJ.k) % eJ.k)
          };
        let TD, iD = null,
          mD = null,
          KD = DD => DD => {},
          ED = DD => JD => {
            ID || VD(DD)
          },
          YD = DD => DD => {},
          MD = [];
        if (tD) {
          var ND;
          const DD = CD.current;
          if (null === DD || void 0 === DD || !DD.setHovered) return (0, zD.jsx)("div", {
            className: xD()("HotBarContainer", {
              Touch: UD,
              KeysAbove: GD
            }),
            children: (0, zD.jsx)("div", {
              className: "HotBar"
            })
          });
          iD = DD.draggedInfo, mD = DD.specialItemInfo, KD = DD.setHovered, ED = DD.pointerDown, YD = DD.pointerUp, TD = DD.variation, MD = null !== (ND = DD.craftFlyAnims) && void 0 !== ND ? ND : []
        }
        return (0, zD.jsxs)("div", {
          className: xD()("HotBarContainer", {
            Touch: UD,
            PopupOpen: UD && jD,
            KeysAbove: GD
          }),
          children: [(0, zD.jsxs)("div", {
            className: xD()("HotBar", {
              HoverDisabled: ZD
            }),
            children: [UD && (0, zD.jsx)(vJ, {
              useFullInventory: FD,
              inventoryOpen: tD,
              bagHidden: hD
            }), !UD && (0, zD.jsxs)(zD.Fragment, {
              children: [(0, zD.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, zD.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, zD.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((DD, JD) => (0, zD.jsx)(FJ, {
                idx: JD,
                draggedInfo: iD,
                specialItemInfo: mD,
                craftFlyHoldbackInfo: pJ(MD, JD),
                setHovered: KD(JD),
                pointerDown: ED(JD),
                pointerUp: YD(JD),
                variation: TD,
                isSelected: JD === qD,
                hotbarHighlighted: !0 === (null === kD || void 0 === kD ? void 0 : kD.includes(JD)),
                hoverDisabled: ZD,
                showNumber: BD && !UD
              }, JD)))
            }), !UD && (0, zD.jsxs)(zD.Fragment, {
              children: [(0, zD.jsx)("div", {
                className: "HotBarFiller"
              }), (0, zD.jsxs)("div", {
                className: xD()("HotBarBagStack", {
                  NoBag: !FD
                }),
                children: [(0, zD.jsx)(PJ, {
                  holdingItem: null !== iD
                }), (0, zD.jsx)("div", {
                  className: xD()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !FD || hD
                  }),
                  onPointerDown: () => {
                    jJ.d.toggleDialog("inventory")
                  },
                  children: (0, zD.jsx)(QJ, {})
                })]
              })]
            })]
          }), (0, zD.jsx)(xJ, {
            slotIdx: qD
          })]
        })
      })),
      vJ = (0, sD.memo)((function(DD) {
        let {
          useFullInventory: JD,
          inventoryOpen: FD,
          bagHidden: kD
        } = DD;
        const UD = (0, fD.i)("maxAuraLevel"),
          dD = (0, sD.useRef)(null),
          uD = (0, vD.j)(),
          pD = (0, gD.c)() && !uD;
        return function(DD, JD, FD) {
            (0, sD.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", JD), eD.h.zj(hJ.d), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [JD]), (0, sD.useLayoutEffect)((() => {
              const JD = DD.current.closest(".BottomMiddleElements");
              return JD.classList.toggle("TouchInventoryOpen", FD), () => {
                JD.classList.remove("TouchInventoryOpen")
              }
            }), [DD, FD])
          }(dD, pD, FD), (0, nJ.f)(dD, pD, FD),
          function(DD, JD) {
            (0, sD.useLayoutEffect)((() => {
              if (!JD || !DD.current) return;
              const FD = new ResizeObserver((() => {
                dD()
              }));
              let kD = null;
              const sD = () => {
                const DD = document.querySelector(".EntireInventoryWrapper .Inventory");
                return DD && DD !== kD && (kD = DD, FD.observe(DD)), null !== DD
              };
              let UD = null,
                xD = 0;
              const dD = () => {
                UD ??= requestAnimationFrame((() => {
                  UD = null;
                  const DD = sD();
                  CJ(document), !DD && ++xD < 60 && dD()
                }))
              };
              sD(), CJ(document), dD(), FD.observe(DD.current), window.addEventListener("resize", dD);
              const uD = [(0, eD.j)(BJ.e, dD), (0, eD.j)(hJ.d, dD)];
              return () => {
                FD.disconnect(), window.removeEventListener("resize", dD);
                for (const DD of uD) DD();
                null !== UD && cancelAnimationFrame(UD), document.documentElement.style.removeProperty(cJ)
              }
            }), [DD, JD])
          }(dD, FD), (0, zD.jsxs)("div", {
            ref: dD,
            className: xD()("TouchInventoryKeys", {
              NoAuraBar: 0 === UD,
              InventoryOpen: FD
            }),
            children: [(0, zD.jsx)(PJ, {
              touchKey: !0
            }), (0, zD.jsx)("div", {
              className: xD()("TouchInventoryKey BagKey", {
                Hidden: !JD,
                HiddenByDeathScreen: kD
              }),
              ...ZJ.g,
              children: (0, zD.jsx)(QJ, {
                touchKey: !0
              })
            })]
          })
      })),
      PJ = (0, sD.memo)((function(DD) {
        var JD, FD;
        let {
          touchKey: kD = !1,
          holdingItem: sD = !1
        } = DD;
        const UD = (0, gD.c)(),
          dD = (0, vD.j)(),
          uD = (0, VJ.h)(),
          pD = kD && null !== (JD = null === uD || void 0 === uD ? void 0 : uD.opens) && void 0 !== JD ? JD : null;
        return (0, zD.jsx)("div", {
          className: kD ? xD()("TouchInventoryKey ShopKey", {
            Hidden: !UD || dD,
            ShopKeyGlow: null !== pD
          }) : xD()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !UD
          }),
          ...kD ? ZJ.g : {},
          children: (0, zD.jsx)(oD.d, {
            icon: (0, PD.wc)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              sD || (null !== pD ? eD.h.zj(bJ.k, pD) : UD && jJ.d.openPage(lD.n.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (FD = null === uD || void 0 === uD ? void 0 : uD.goldDot) && void 0 !== FD ? FD : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function lJ(DD) {
      let {
        player: JD
      } = DD;
      return JD.some((DD => null !== DD && PD.ed.includes(DD.name)))
    }

    function OJ(DD) {
      DD.creative || nD.h.getItem("LogInInventoryRedDotTutorialComplete") || (lJ(DD) ? (eD.h.zj("RedDotOpenInventoryIcon", !0), eD.h.zj("TouchTutorialOpenInventoryIcon", !0)) : (eD.h.zj("RedDotOpenInventoryIcon", !1), eD.h.zj("TouchTutorialOpenInventoryIcon", !1)))
    }
    const QJ = (0, sD.memo)((function(DD) {
      let {
        touchKey: JD = !1
      } = DD;
      return (0, sD.useEffect)((() => {
        (0, vD.e)() || OJ(yD.gameBridge.latest("inventory"))
      }), []), (0, QD.e)("inventory", (DD => {
        (0, vD.e)() || OJ(DD)
      })), (0, uD.f)("appManagerUpdated|menuStack", (DD => {
        "inventory" === (0, tJ.v)(DD) && !(0, vD.e)() && lJ(yD.gameBridge.latest("inventory")) && (nD.h.setItem("LogInInventoryRedDotTutorialComplete", !0), eD.h.zj("RedDotOpenInventoryIcon", !1), eD.h.zj("TouchTutorialOpenInventoryIcon", !1))
      })), JD ? (0, zD.jsx)(oD.d, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          jJ.d.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, zD.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          jJ.d.toggleDialog("inventory")
        },
        children: (0, zD.jsx)(oD.d, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: DD => {
            jJ.d.toggleDialog("inventory"), DD.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var XJ = FD(4267),
      wJ = FD(1825);
    const WJ = (0, wJ.i)((DD => DD.PadSneakChip));

    function AJ(DD) {
      const [JD, FD, kD] = function(DD) {
        const JD = parseInt(DD.substring(1), 16),
          FD = (JD >> 16) / 255,
          kD = (JD >> 8 & 255) / 255,
          sD = (255 & JD) / 255,
          UD = Math.max(FD, kD, sD),
          xD = Math.min(FD, kD, sD),
          dD = (UD + xD) / 2,
          uD = UD - xD;
        if (0 === uD) return [0, 0, dD];
        const pD = uD / (1 - Math.abs(2 * dD - 1));
        let zD;
        zD = UD === FD ? (kD - sD) / uD % 6 : UD === kD ? (sD - FD) / uD + 2 : (FD - kD) / uD + 4;
        return [(60 * zD + 360) % 360, pD, dD]
      }(DD), sD = 0 === FD ? 0 : Math.min(.6, FD + .03), UD = kD > .5 ? -1 : 1, xD = DF(kD + .09 * UD);
      return {
        panel: DD,
        slot: JF(JD, sD, xD),
        slotSelected: JF(JD, sD, DF(xD + .2 * UD)),
        slotUnavailable: JF(JD, sD, DF(kD + -.1 * UD))
      }
    }

    function DF(DD) {
      return Math.min(1, Math.max(0, DD))
    }

    function JF(DD, JD, FD) {
      const kD = (1 - Math.abs(2 * FD - 1)) * JD,
        sD = kD * (1 - Math.abs(DD / 60 % 2 - 1)),
        UD = FD - kD / 2;
      let xD;
      return xD = DD < 60 ? [kD, sD, 0] : DD < 120 ? [sD, kD, 0] : DD < 180 ? [0, kD, sD] : DD < 240 ? [0, sD, kD] : DD < 300 ? [sD, 0, kD] : [kD, 0, sD], "#" + xD.map((DD => function(DD) {
        return Math.round(255 * DD).toString(16).padStart(2, "0")
      }(DD + UD))).join("")
    }
    var FF = FD(4161),
      kF = FD(38644),
      sF = FD(38652);

    function UF() {
      (0, sD.useEffect)((() => function(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          FD = null,
          kD = -1 / 0,
          sD = null;
        const UD = () => {
          sD = null;
          const UD = (0, kF.g)((0, sF.d)());
          UD !== FD && (FD = UD, kD = JD(), DD(UD))
        };
        UD();
        const xD = (0, sF.g)((() => {
          null === sD && (sD = setTimeout(UD, Math.max(0, kD + 500 - JD())))
        }));
        return () => {
          xD(), null !== sD && (clearTimeout(sD), sD = null)
        }
      }((DD => {
        yD.gameBridge.send("setServerCookie", {
          key: FF.d,
          value: DD
        })
      }))), [])
    }
    var xF = FD(41918),
      dF = FD.n(xF),
      uF = FD(6733),
      pF = FD(105),
      zF = FD(770),
      jF = FD(2088),
      tF = FD(2211),
      eF = FD(2696),
      yF = FD(2899),
      hF = FD(5427),
      rF = FD(41927),
      GF = FD(41976),
      BF = FD(1896);

    function LF(DD, JD) {
      for (let FD = 0; FD < DD.length; FD++)
        if (DD[FD].identifier === JD) return DD[FD];
      return null
    }

    function SF(DD, JD) {
      return null !== LF(DD, JD)
    }
    var fF = FD(6674),
      nF = FD(1545);
    const qF = ["touchstart", "touchend", "touchcancel"];
    const IF = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = DD => {
          this.touchesDown = DD.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const DD of qF) window.addEventListener(DD, this.countTouches, {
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
          x: DD,
          y: JD,
          viewportTop: FD,
          viewportLeft: kD
        } = this.saved, sD = window.visualViewport;
        if (window.scrollX === DD && window.scrollY === JD && sD.offsetTop === FD && sD.offsetLeft === kD || window.scrollTo(DD, JD), this.settled) {
          this.saved = null, this.settled = !1;
          for (const DD of qF) window.removeEventListener(DD, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    fF.e.onRelease((() => {
      IF.keyboardSettled()
    }));
    var cF = FD(12006),
      CF = FD(11999);

    function ZF() {
      const {
        t: DD
      } = (0, qD.I)(), [JD, FD] = (0, sD.useState)(!1), [kD, UD] = (0, sD.useState)(0), [dD, uD] = (0, sD.useState)(null), pD = (0, sD.useRef)(null), jD = (0, sD.useRef)(null), tD = (0, cF.s)(), eD = (0, cF.o)();
      (0, sD.useEffect)((() => {
        if (!JD) return;
        const DD = DD => {
          var JD;
          DD.target instanceof Node && null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || FD(!1)
        };
        return document.addEventListener("pointerdown", DD, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", DD, {
            capture: !0
          })
        }
      }), [JD]), (0, sD.useEffect)((() => {
        const DD = kD - performance.now();
        if (!JD || DD <= 0) return;
        const FD = setTimeout((() => {
          UD(0)
        }), DD);
        return () => {
          clearTimeout(FD)
        }
      }), [JD, kD]), (0, sD.useLayoutEffect)((() => {
        var DD;
        const FD = jD.current,
          kD = pD.current;
        if (!JD || !FD || !kD) return void uD(null);
        const sD = () => {
          const DD = kD.getBoundingClientRect(),
            JD = window.innerWidth - 8 - DD.left;
          FD.style.maxWidth = `${JD>=256?JD:window.innerWidth-16}px`;
          const sD = Math.max(8, Math.min(DD.left, window.innerWidth - 8 - FD.offsetWidth));
          uD({
            above: DD.bottom + FD.offsetHeight + 8 > window.innerHeight && DD.top > window.innerHeight - DD.bottom,
            shiftPx: sD - DD.left
          })
        };
        sD();
        const UD = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(sD);
        null === UD || void 0 === UD || UD.observe(null !== (DD = kD.closest(".Chat")) && void 0 !== DD ? DD : kD);
        const xD = (0, rJ.r)(sD);
        return () => {
          null === UD || void 0 === UD || UD.disconnect(), xD()
        }
      }), [JD]);
      const yD = kD > performance.now();
      return (0, zD.jsxs)("div", {
        ref: pD,
        className: "QuickChat",
        children: [(0, zD.jsx)("button", {
          type: "button",
          className: xD()("QuickChatIconWrapper SmallTextLight", {
            Open: JD
          }),
          "aria-label": DD("touchKeys:quickChat"),
          "aria-expanded": JD,
          ...(0, BF.g)((() => {
            FD(!JD), UD(CF.k.nextClaimMs())
          }), "pointerup"),
          children: (0, zD.jsx)(MD.e, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), JD && (0, zD.jsx)("div", {
          ref: jD,
          className: xD()("QuickChatMenu", {
            Above: null === dD || void 0 === dD ? void 0 : dD.above
          }),
          style: {
            left: (null === dD || void 0 === dD ? void 0 : dD.shiftPx) || void 0
          },
          role: "menu",
          children: tD.map(((DD, JD) => (0, zD.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: xD()("QuickChatPhrase SmallTextLight", {
              Waiting: yD
            }),
            "data-replay-mask-text": void 0 !== eD[CF.g[JD]] || void 0,
            "aria-disabled": yD,
            ...(0, BF.g)((() => {
              var JD;
              CF.k.claim(performance.now()) ? (FD(!1), null === (JD = (0, tF.d)()) || void 0 === JD || JD.sendLine(DD)) : UD(CF.k.nextClaimMs())
            }), "pointerup"),
            children: (0, zD.jsx)("span", {
              className: "QuickChatPhraseText",
              children: DD
            })
          }, CF.g[JD])))
        })]
      })
    }
    var VF = FD(38193),
      bF = FD(41990),
      TF = FD(4144);
    const iF = FD(42104),
      mF = ["enter", "t", "/"];

    function KF() {
      var DD, JD;
      (0, yF.b)();
      const FD = null !== (DD = null === (JD = (0, wJ.g)()) || void 0 === JD ? void 0 : JD.getBoundButton("keyboardChannel")) && void 0 !== DD ? DD : null;
      return FD ? (0, zD.jsx)(eF.e, {
        className: "ChatInputChannelGlyph",
        glyph: FD
      }) : null
    }

    function EF() {
      const {
        t: DD
      } = (0, qD.I)(), {
        isTouchScreen: JD,
        isChatFoldedByPostMatch: FD
      } = (0, SD.p)(["isTouchScreen", "isChatFoldedByPostMatch"]), kD = (0, KJ.b)(), UD = JD && kD, dD = (0, WD.w)(), [jD, tD] = (0, sD.useState)(!1), eD = (0, sD.useRef)(jD), hD = (0, sD.useRef)(null), {
        messages: GD,
        reportedPlayers: BD,
        channel: LD
      } = (0, hF.t)(), fD = (0, sD.useRef)(0), nD = (0, sD.useRef)(""), ID = (0, sD.useRef)(null);
      var cD;
      cD = ID, (0, sD.useEffect)((() => {
        if (!(0, pF.isIOS)()) return;
        const DD = cD.current;
        let JD = null;
        const FD = FD => {
            const kD = FD.changedTouches[0];
            JD = "none" === getComputedStyle(DD).pointerEvents ? {
              id: kD.identifier,
              y: kD.clientY
            } : null
          },
          kD = FD => {
            const kD = JD,
              sD = kD && LF(FD.changedTouches, kD.id);
            sD && (FD.preventDefault(), DD.scrollBy({
              top: kD.y - sD.clientY,
              behavior: "instant"
            }), kD.y = sD.clientY)
          };
        return DD.addEventListener("touchstart", FD, {
          passive: !0
        }), DD.addEventListener("touchmove", kD, {
          passive: !1
        }), () => {
          DD.removeEventListener("touchstart", FD), DD.removeEventListener("touchmove", kD)
        }
      }), [cD]);
      const [CD, ZD] = (0, sD.useState)(!1), [bD, TD] = (0, sD.useState)(!1), iD = (0, sD.useRef)(CD), mD = (0, sD.useRef)(null), KD = (0, sD.useRef)(!1), ED = (0, sD.useRef)(null), YD = (0, sD.useRef)(null), ND = (0, sD.useRef)(null), aD = (0, sD.useRef)(gD);
      aD.current = gD;
      const RD = (0, rD.o)();

      function HD() {
        eD.current = !1, tD(!1), YD.current.blur()
      }

      function oD(DD) {
        iD.current = DD, ZD(DD)
      }

      function gD() {
        const DD = YD.current.value;
        YD.current.value = "", vD(DD)
      }

      function vD(DD) {
        (0, hF.p)(DD), (0, VF.i)(), fD.current = 0, oD(!1)
      }

      function lD(DD, JD) {
        0 === fD.current && (nD.current = YD.current.value);
        const FD = (0, hF.l)(fD.current + DD, JD);
        fD.current = FD.stepsBack, YD.current.value = 0 === FD.stepsBack ? nD.current : FD.text, setTimeout((() => {
          YD.current && YD.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function OD() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        ID.current && (!DD && iD.current || (ID.current.scrollTop = 1e5))
      }
      return (0, uF.b)(!0, jD, "ChatComponent", !0), (0, sD.useEffect)((() => ((0, VF.r)(jD), () => {
          (0, VF.r)(!1)
        })), [jD]), (0, bF.g)(), (0, uD.f)("appManagerUpdated|menuStack", (() => {
          (0, jF.x)() && tD(!1)
        })), (0, sD.useEffect)((() => {
          YD.current.addEventListener("blur", (DD => {
            if (null === YD.current) return;
            Array.from(document.querySelectorAll(":hover")).some((DD => DD.classList.contains("ChatInputChannel") || DD.classList.contains("ChatMsgSelectWrapper"))) || ((0, pF.isMobile)() && eD.current && "" !== YD.current.value && aD.current(), tD(!1))
          }));
          const DD = DD => {
            hD.current.contains(DD.target) || (0, tF.h)(DD.target) || tD(!1)
          };
          document.addEventListener("touchstart", DD, {
            capture: !0
          });
          const JD = DD => {
            (0, GF.l)(DD.target) && (eD.current = !1, tD(!1))
          };
          document.addEventListener("mousedown", JD, {
            capture: !0
          });
          const FD = () => {
              clearTimeout(mD.current), oD(!0)
            },
            kD = () => {
              clearTimeout(mD.current), mD.current = setTimeout((() => {
                oD(!1), OD()
              }), 4e3)
            },
            sD = () => {
              document.pointerLockElement ? (tD(!1), TD(!0), KD.current = !1, oD(!1), OD()) : TD(!1)
            };
          ID.current.addEventListener("pointermove", (DD => {
            "touch" === DD.pointerType || KD.current || document.pointerLockElement || (KD.current = !0, clearTimeout(mD.current))
          })), ID.current.addEventListener("pointerleave", (DD => {
            "touch" !== DD.pointerType && (KD.current = !1, iD.current && kD())
          })), ID.current.addEventListener("pointerdown", (DD => {
            "touch" === DD.pointerType || document.pointerLockElement || (KD.current = !0, FD())
          })), ID.current.addEventListener("wheel", (DD => {
            document.pointerLockElement || DD.deltaY >= 0 && Math.abs(ID.current.scrollTop) < 1 || (FD(), KD.current || (mD.current = setTimeout((() => {
              oD(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), ID.current.addEventListener("touchstart", FD), ID.current.addEventListener("touchend", kD), ID.current.addEventListener("touchcancel", kD), document.addEventListener("pointerlockchange", sD);
          const UD = DD => {
            if (RD.shown && (eD.current || ! function(DD) {
                if ((0, VD.isTypingInInput)()) return !0;
                const JD = document.activeElement;
                return (JD instanceof HTMLButtonElement || "button" === (null === JD || void 0 === JD ? void 0 : JD.getAttribute("role"))) && ["Enter", " "].includes(DD.key)
              }(DD)) && !(0, TF.k)(jJ.d.stack()) && !yD.gameBridge.latest("connectedGame").replay)
              if (eD.current || !(0, jF.x)()) {
                if (eD.current) {
                  if ("ArrowUp" === DD.code || "ArrowDown" === DD.code) return lD("ArrowUp" === DD.code ? 1 : -1, !1), void DD.stopPropagation();
                  if ("Tab" === DD.code) return hF.e.selectNextChannel(), DD.stopPropagation(), void DD.preventDefault();
                  if (DD.ctrlKey && YF.includes(iF[DD.keyCode])) return DD.preventDefault(), void DD.stopPropagation()
                }
                if ([...mF, "esc"].includes(dF()(DD)))
                  if ("esc" !== dF()(DD)) {
                    if (!eD.current || "/" !== dF()(DD)) {
                      if ("t" === dF()(DD)) {
                        if (eD.current) return void DD.stopPropagation();
                        DD.preventDefault()
                      }
                      eD.current && "" !== YD.current.value && aD.current(), DD.repeat || (eD.current || "/" === dF()(DD) && (YD.current.value = "/", DD.preventDefault()), tD(!eD.current))
                    }
                  } else eD.current && (tD(!1), DD.stopPropagation());
                else eD.current && DD.stopPropagation()
              } else mF.includes(dF()(DD)) && !(0, jF.I)() && (DD.preventDefault(), DD.stopPropagation(), (0, jF.h)(DD))
          };
          document.addEventListener("keydown", UD, {
            capture: !0
          });
          const xD = ID.current;
          let dD = !1;
          const uD = new ResizeObserver((() => {
              dD && (dD = !1, OD())
            })),
            pD = () => {
              dD = !0, uD.unobserve(xD), uD.observe(xD)
            };
          ED.current = pD;
          const zD = new MutationObserver(pD);
          return zD.observe(xD, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", UD, {
              capture: !0
            }), document.removeEventListener("touchstart", DD, {
              capture: !0
            }), document.removeEventListener("mousedown", JD, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", sD), ED.current = null, zD.disconnect(), uD.disconnect(), clearTimeout(mD.current)
          }
        }), []), (0, tF.n)(YD, {
          open: () => {
            tD(!0)
          },
          close: () => {
            HD()
          },
          submit: () => {
            "" !== YD.current.value && gD(), HD()
          },
          stepHistory: () => {
            lD(1, !0)
          },
          sendLine: DD => {
            vD(DD), HD()
          },
          selectNextChannel: () => {
            hF.e.selectNextChannel()
          }
        }), (0, sD.useEffect)((() => {
          var DD;
          (eD.current = jD, YD.current) && (jD ? (fD.current = 0, YD.current.focus()) : (YD.current.blur(), null === (DD = ED.current) || void 0 === DD || DD.call(ED)))
        }), [jD]),
        function(DD, JD) {
          (0, sD.useLayoutEffect)((() => {
            if (!JD) return;
            fF.e.hold(), IF.keyboardUp();
            const FD = DD.current.closest(".InGameHeaderAndChat"),
              kD = (0, nF.c)((DD => {
                let {
                  top: JD,
                  height: kD
                } = DD;
                FD.style.setProperty("--keyboard-top", `${JD+kD}px`)
              }));
            return () => {
              kD(), FD.style.removeProperty("--keyboard-top"), fF.e.release(), IF.keyboardDown()
            }
          }), [DD, JD])
        }(hD, jD && JD), (0, zD.jsx)(zD.Fragment, {
          children: (0, zD.jsxs)("div", {
            ref: hD,
            className: xD()("Chat", {
              Chatting: jD,
              UnderTouchInventory: UD
            }),
            "data-camera-keeper": jD ? "" : void 0,
            children: [(0, zD.jsx)("div", {
              ref: ID,
              className: xD()("ChatMessages", {
                HideScrollbar: !CD && !jD,
                NoScrolling: !(0, pF.isMobile)() && bD
              }),
              children: (0, zD.jsx)(rF.c, {
                messages: GD,
                reportedPlayers: BD
              })
            }), (JD || FD) && !jD && !UD && (0, zD.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, zD.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": DD("general:chat"),
                ...(0, BF.g)((() => {
                  tD(!0), ND.current.style.display = "flex", (0, pF.isIOS)() && YD.current.focus()
                }), "pointerup"),
                children: (0, zD.jsx)(MD.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), JD && (0, zD.jsx)(ZF, {})]
            }), (0, zD.jsxs)("div", {
              ref: ND,
              className: "ChatInputWrapper",
              style: {
                display: "" + (jD ? "flex" : "none")
              },
              children: [LD && (0, zD.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: LD.elementBgColor
                },
                onClick: DD => {
                  hF.e.selectNextChannel(), YD.current.focus()
                },
                children: (0, zD.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, zD.jsx)(pD.d, {
                    text: LD.elementContent
                  })
                })
              }), LD && dD && (0, zD.jsx)(KF, {}), (0, zD.jsx)("input", {
                className: "ChatInput",
                maxLength: PD.fd,
                ref: YD,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": DD("general:chat"),
                placeholder: LD ? `${LD.channelName} Chat${"touchOnly"===(0,zF.b)()||dD?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const YF = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var MF = FD(4121),
      NF = FD(4129),
      aF = FD(42108),
      RF = FD(7563);
    const HF = "AtFloatingSpot",
      oF = "--floating-stick-size";

    function gF(DD, JD, FD, kD) {
      DD.style.display = "";
      const sD = DD.offsetWidth,
        UD = DD.offsetHeight,
        xD = Math.min(Math.max((JD.left + JD.right) / 2 - sD / 2, 8), window.innerWidth - 8 - sD);
      let dD = JD.top - FD - UD;
      const uD = [...kD].sort(((DD, JD) => JD.top - DD.top));
      for (const pD of uD) xD < pD.right && xD + sD > pD.left && dD < pD.bottom && dD + UD > pD.top && (dD = pD.top - 8 - UD);
      return dD < 8 ? (DD.style.display = "none", null) : (DD.style.transform = `translate(${xD-JD.left}px, ${dD-JD.top}px)`, {
        left: xD,
        top: dD,
        right: xD + sD,
        bottom: dD + UD
      })
    }

    function vF(DD) {
      const JD = [];
      for (const FD of document.querySelectorAll(DD)) {
        const DD = FD.getBoundingClientRect();
        DD.width > 0 && "visible" === getComputedStyle(FD).visibility && JD.push(DD)
      }
      return JD
    }

    function PF(DD, JD) {
      return DD.clientX >= JD.left - 8 && DD.clientX <= JD.right + 8 && DD.clientY >= JD.top - 8 && DD.clientY <= JD.bottom + 8
    }
    var lF = FD(12164);
    const OF = 1e3;
    class QF {
      constructor(DD) {
        this.deps = DD, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(DD) {
        DD && "armed" === this.phase ? this.setPhase("ready") : DD || "ready" !== this.phase || this.setPhase("armed")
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
      hold(DD, JD) {
        this.suspended || (this.offered ? JD || this.setPhase("idle") : DD && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), OF)) : DD || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(DD) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const JD = this.phase;
        this.phase = DD, this.deps.onPhase(DD, JD)
      }
    }
    const XF = 25 * Math.PI / 180,
      wF = 45 * Math.PI / 180;
    class WF extends QF {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(DD, JD, FD) {
        this.speed = FD;
        const kD = Math.hypot(DD, JD),
          sD = kD > 0 ? Math.acos(Math.min(1, -JD / kD)) : Math.PI;
        this.hold(kD >= .8 && sD <= XF, kD >= .5 && sD <= wF)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var AF = FD(4203);

    function Dk(DD) {
      return DD.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const Jk = (0, sD.forwardRef)((function(DD, JD) {
      let {
        className: FD
      } = DD;
      const kD = "round" === (0, AF.fb)().hudShape;
      return (0, zD.jsx)("svg", {
        className: FD,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, zD.jsx)("rect", {
          ref: JD,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: kD ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var Fk = FD(1564);

    function kk(DD, JD) {
      const FD = (0, sD.useRef)(JD);
      FD.current = JD;
      const kD = (0, sD.useRef)(DD);
      kD.current = DD, (0, sD.useEffect)((() => {
        if (!DD) return;
        const JD = DD => {
            FD.current(DD)
          },
          kD = () => {
            "hidden" === document.visibilityState && JD({
              cause: "hidden"
            })
          },
          sD = () => {
            JD({
              cause: "blur"
            })
          };
        let UD = window.innerWidth;
        const xD = () => {
            const DD = window.innerWidth !== UD;
            UD = window.innerWidth, JD({
              cause: "resize",
              widthChanged: DD
            })
          },
          dD = (0, Fk.t)((DD => {
            let {
              keepsMovement: FD
            } = DD;
            JD({
              cause: "unlock",
              keepsMovement: FD
            })
          }));
        return document.addEventListener("visibilitychange", kD), window.addEventListener("blur", sD), window.addEventListener("resize", xD), () => {
          dD(), document.removeEventListener("visibilitychange", kD), window.removeEventListener("blur", sD), window.removeEventListener("resize", xD)
        }
      }), [DD]), (0, QD.e)("localPlayerAliveSet", (() => {
        kD.current && FD.current({
          cause: "aliveSet"
        })
      }))
    }

    function sk(DD, JD) {
      const FD = (0, sD.useRef)(null),
        kD = (0, sD.useRef)(JD);
      return kD.current = JD, (0, sD.useEffect)((() => {
        if (!DD) return;
        const {
          create: JD,
          elementRef: sD,
          ringRef: UD,
          classPrefix: xD
        } = kD.current, dD = {
          charging: `${xD}Charging`,
          armed: `${xD}Armed`,
          ready: `${xD}Ready`,
          locked: `${xD}Locked`
        };
        let uD = null;
        const pD = JD({
          onPhase: (DD, JD) => {
            const FD = sD.current;
            if (null !== FD) {
              for (const [JD, kD] of Object.entries(dD)) FD.classList.toggle(kD, JD === DD);
              if ("charging" === DD) uD = Dk(UD.current);
              else if ("idle" === DD) {
                var xD;
                null === (xD = uD) || void 0 === xD || xD.cancel(), uD = null
              }
              var pD, zD;
              if ("armed" === DD && "charging" === JD && kD.current.onArmed(), "ready" === DD && lF.f.play("lockReady"), "locked" === DD) lF.f.play("lockLocked"), null === (pD = (zD = kD.current).onLocked) || void 0 === pD || pD.call(zD);
              "locked" === JD && kD.current.onUnlocked()
            }
          }
        });
        return FD.current = pD, () => {
          pD.cancel(), FD.current = null
        }
      }), [DD]), kk(DD, (DD => {
        const JD = FD.current;
        if (null === JD) return;
        const {
          keptBehindMovementPanels: sD,
          resizeEnds: UD
        } = kD.current;
        "unlock" === DD.cause && DD.keepsMovement && sD || "resize" === DD.cause && !(UD && DD.widthChanged) ? JD.suspendArming() : JD.suspend()
      })), FD
    }
    const Uk = "data-joystick-tap";

    function xk(DD) {
      var JD, FD;
      const kD = null === (JD = (FD = DD).closest) || void 0 === JD ? void 0 : JD.call(FD, `[${Uk}]`);
      return kD instanceof HTMLElement ? kD : null
    }
    class dk {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var DD, JD;
        return null !== (DD = null === (JD = this.tap) || void 0 === JD ? void 0 : JD.id) && void 0 !== DD ? DD : null
      }
      land(DD, JD) {
        null === this.tap && (this.tap = {
          key: DD,
          id: JD.identifier,
          x: JD.clientX,
          y: JD.clientY
        }, (0, ZJ.k)(DD, !0))
      }
      slidFrom(DD) {
        const JD = this.tap,
          FD = JD ? DD.find((DD => DD.identifier === JD.id)) : void 0;
        return !FD || Math.hypot(FD.clientX - JD.x, FD.clientY - JD.y) <= 12 ? null : (this.end(!1), {
          identifier: JD.id,
          clientX: JD.x,
          clientY: JD.y
        })
      }
      end(DD) {
        const JD = this.tap;
        JD && (this.tap = null, (0, ZJ.k)(JD.key, !1), DD && JD.key.click())
      }
    }
    var uk = FD(4255);

    function pk(DD, JD, FD) {
      const kD = function(DD, JD, FD) {
        const kD = FD.map((FD => ({
            left: Math.max(0, FD.left),
            top: Math.max(0, FD.top),
            right: Math.min(DD, FD.right),
            bottom: Math.min(JD, FD.bottom)
          }))).filter((DD => DD.right > DD.left && DD.bottom > DD.top)),
          sD = [...new Set([0, JD, ...kD.flatMap((DD => [DD.top, DD.bottom]))])].sort(((DD, JD) => DD - JD)),
          UD = [];
        for (let xD = 0; xD < sD.length - 1; xD++) {
          const JD = sD[xD],
            FD = sD[xD + 1],
            dD = kD.filter((DD => DD.top <= JD && DD.bottom >= FD)).map((DD => [DD.left, DD.right])).sort(((DD, JD) => DD[0] - JD[0]));
          let uD = 0;
          for (const [DD, kD] of dD) DD > uD && UD.push({
            left: uD,
            top: JD,
            right: DD,
            bottom: FD
          }), uD = Math.max(uD, kD);
          uD < DD && UD.push({
            left: uD,
            top: JD,
            right: DD,
            bottom: FD
          })
        }
        return UD
      }(DD, JD, FD);
      if (0 === kD.length) return 'path("M0 0Z")';
      if (1 === kD.length && 0 === kD[0].left && 0 === kD[0].top && kD[0].right === DD && kD[0].bottom === JD) return "";
      const sD = DD => Math.round(10 * DD) / 10;
      return `path("${kD.map((DD=>`M${sD(DD.left)} ${sD(DD.top)}H${sD(DD.right)}V${sD(DD.bottom)}H${sD(DD.left)}Z`)).join("")}")`
    }

    function zk(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const sD = [],
        UD = 2 * FD / kD;
      for (let xD = 0; xD < kD; xD++) {
        const kD = JD - FD + xD * UD,
          dD = kD + UD,
          uD = Math.min(Math.max(JD, kD), dD) - JD,
          pD = Math.sqrt(Math.max(0, FD * FD - uD * uD));
        sD.push({
          left: DD - pD,
          top: kD,
          right: DD + pD,
          bottom: dD
        })
      }
      return sD
    }
    var jk = FD(12192);

    function tk(DD) {
      const JD = DD.getBoundingClientRect(),
        FD = {
          left: JD.left,
          top: JD.top,
          right: JD.right,
          bottom: JD.bottom
        },
        kD = (0, aF.j)(DD);
      if (kD.whole) return [FD];
      const sD = function(DD) {
          const JD = DD.right - DD.left,
            FD = DD.bottom - DD.top,
            kD = Math.min(JD, FD) / 2,
            sD = (DD.left + DD.right) / 2,
            UD = (DD.top + DD.bottom) / 2;
          return JD >= FD ? [{
            left: DD.left + kD,
            top: DD.top,
            right: DD.right - kD,
            bottom: DD.bottom
          }, ...zk(DD.left + kD, UD, kD), ...zk(DD.right - kD, UD, kD)] : [{
            left: DD.left,
            top: DD.top + kD,
            right: DD.right,
            bottom: DD.bottom - kD
          }, ...zk(sD, DD.top + kD, kD), ...zk(sD, DD.bottom - kD, kD)]
        }(FD),
        UD = kD.keyBox;
      if (UD) {
        const DD = (FD.left + FD.right) / 2,
          JD = (FD.top + FD.bottom) / 2;
        sD.push({
          left: DD - UD.width / 2,
          top: JD - UD.height / 2,
          right: DD + UD.width / 2,
          bottom: JD + UD.height / 2
        })
      }
      return sD
    }

    function ek(DD) {
      const JD = DD.getBoundingClientRect();
      return 0 === JD.width && 0 === JD.height || "visible" !== getComputedStyle(DD).visibility ? [] : [(0, jk.q)(JD, 44)]
    }

    function yk(DD, JD) {
      (0, sD.useEffect)((() => {
        const FD = DD.current;
        if (!JD || !FD) return;
        const kD = () => {
          const DD = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            JD = DD.find((DD => DD.classList.contains("TouchInteractHit")));
          JD !== sD && (sD && UD.unobserve(sD), sD = JD, JD && UD.observe(JD));
          const kD = Array.from(document.querySelectorAll(BJ.b)),
            xD = [...DD.flatMap((DD => tk(DD))), ...kD.flatMap(ek)],
            dD = function(DD, JD) {
              const FD = JD.map((JD => ({
                left: JD.left - DD.left,
                top: JD.top - DD.top,
                right: JD.right - DD.left,
                bottom: JD.bottom - DD.top
              })));
              return pk(Math.ceil(DD.width), Math.ceil(DD.height), FD)
            }(FD.getBoundingClientRect(), xD);
          FD.style.clipPath !== dD && (FD.style.clipPath = dD)
        };
        let sD;
        const UD = new ResizeObserver((() => {
          kD()
        }));
        kD(), UD.observe(FD);
        const xD = FD.closest(".InGameUi"),
          dD = new MutationObserver(kD);
        xD && dD.observe(xD, {
          attributes: !0,
          attributeFilter: ["class", GF.h]
        });
        const uD = [(0, eD.j)(hJ.d, kD), (0, eD.j)(BJ.u, kD), (0, eD.j)(BJ.e, kD)];
        return () => {
          UD.disconnect(), dD.disconnect();
          for (const DD of uD) DD();
          FD.style.clipPath = ""
        }
      }), [DD, JD])
    }
    var hk = FD(6656);

    function rk(DD) {
      let {
        onMove: JD,
        mode: FD,
        speedCurve: kD,
        autorun: UD = !1,
        keys: xD
      } = DD;
      const dD = (0, sD.useRef)(null),
        uD = (0, sD.useRef)(null),
        pD = (0, sD.useRef)(null),
        jD = (0, sD.useRef)(null),
        tD = (0, sD.useRef)(null),
        hD = (0, sD.useRef)(null),
        rD = (0, sD.useRef)(new dk).current,
        GD = (0, sD.useRef)(null),
        BD = (0, sD.useRef)(null),
        LD = (0, sD.useRef)(null),
        fD = (0, sD.useRef)(!1),
        nD = (0, sD.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: ID
        } = (0, qD.I)(),
        cD = (0, hk.q)(FD),
        CD = (0, SD.p)(["notchSize"]).notchSize,
        ZD = CD.left,
        VD = (0, sD.useRef)(16),
        bD = (0, uk.d)(),
        [TD, iD, mD] = "pinned" === FD ? (0, AF.j)("joystick") : (0, AF.x)(bD.hudElements, "joystick"),
        KD = "pinned" === FD ? null : bD.hudSafe,
        ED = Math.max(hk.k, hk.n * mD);
      yk(uD, "pinned" !== FD);
      const YD = function(DD, JD, FD, kD, UD) {
        const xD = (0, sD.useRef)(null),
          dD = () => {
            clearInterval(xD.current), xD.current = null
          },
          uD = sk(DD, {
            create: DD => new WF(DD),
            elementRef: JD,
            ringRef: FD,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: UD,
            onLocked: () => {
              xD.current = setInterval((() => {
                yD.gameBridge.lookup("dropAhead", null) && (lF.f.play("autorunLedgeStop"), uD.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              dD(), kD()
            }
          });
        return (0, sD.useEffect)((() => dD), []), uD
      }(UD, pD, GD, (() => {
        lD(), PD()
      }), (() => {
        ND(), null === LD.current && YD.current.suspend()
      }));

      function ND() {
        const DD = pD.current.getBoundingClientRect();
        LD.current = gF(BD.current, DD, 80, vF(`.TouchInventoryKey, .TouchSprintKey, ${BJ.b}`)), fD.current = null !== LD.current && PF(nD.current, LD.current)
      }

      function aD() {
        const {
          innerWidth: DD,
          innerHeight: JD
        } = window, FD = (0, BJ.M)(KD, DD, JD, (0, BJ.U)(CD, DD, JD), VD.current);
        return {
          left: FD[3],
          bottom: FD[2]
        }
      }

      function RD() {
        const {
          innerWidth: DD,
          innerHeight: JD
        } = window, FD = aD(), kD = ZD * DD / 100 + FD.left, sD = dD.current.offsetHeight || JD, UD = ((0, GJ.c)(DD, JD) ? hk.e : hk.c) + FD.bottom;
        return {
          x: Math.min(DD - ED, Math.max(ED, kD + hk.h + TD * DD)),
          y: Math.min(sD - ED, Math.max(ED, sD - UD + iD * sD))
        }
      }

      function HD(DD) {
        pD.current.style.transform = `translate(${DD.x-ED}px, ${DD.y-ED}px)`
      }

      function oD(DD) {
        const JD = pD.current;
        JD.classList.add("Resting"), JD.classList.remove("AutorunHome"), JD.classList.toggle("Returning", DD), JD.style.display = "fixed_hidden" === FD ? "none" : "block", HD(RD())
      }

      function gD() {
        var DD;
        if (null !== (DD = YD.current) && void 0 !== DD && DD.locked) {
          const DD = pD.current;
          DD.classList.remove("Resting", "Returning"), DD.classList.add("AutorunHome"), DD.style.display = "block", HD(RD())
        } else oD(!1)
      }
      const vD = (0, sD.useRef)({
        rehomeFixed: gD,
        release: OD
      });

      function PD() {
        cD ? oD("fixed_shown" === FD) : "floating" === FD && (pD.current.style.display = "none"), JD({
          x: 0,
          y: 0
        })
      }

      function lD() {
        hD.current = null, tD.current = null, pD.current.classList.remove("Held"), jD.current.style.transform = "translate(-50%, -50%)"
      }

      function OD(DD) {
        lD();
        const FD = YD.current;
        DD && null !== FD && void 0 !== FD && FD.lift() ? JD({
          x: 0,
          y: -FD.lockedSpeed
        }) : (null === FD || void 0 === FD || FD.cancel(), PD())
      }

      function QD(DD) {
        var JD;
        if (null === (JD = YD.current) || void 0 === JD || JD.startTouch(), pD.current.classList.add("Held"), pD.current.classList.remove(HF), "pinned" === FD) {
          const DD = pD.current.getBoundingClientRect();
          tD.current = {
            x: DD.left + DD.width / 2,
            y: DD.top + DD.height / 2
          }
        } else {
          tD.current = {
            x: DD.clientX,
            y: DD.clientY
          }, pD.current.classList.remove("Resting", "Returning", "AutorunHome"), pD.current.style.display = "block";
          const JD = dD.current.getBoundingClientRect();
          HD({
            x: DD.clientX - JD.left,
            y: DD.clientY - JD.top
          }), UD && (nD.current = {
            clientX: DD.clientX,
            clientY: DD.clientY
          }, ND())
        }
      }

      function XD(DD) {
        const FD = rD.slidFrom(Array.from(DD.touches));
        FD && null === hD.current && (hD.current = FD.identifier, QD(FD));
        const sD = Array.from(DD.touches).find((DD => DD.identifier === hD.current));
        if (null === tD.current || null === hD.current || (0, eJ.B)(sD)) return;
        const UD = YD.current,
          xD = sD.clientX - tD.current.x,
          dD = sD.clientY - tD.current.y,
          uD = Math.hypot(xD, dD),
          pD = uD > 0 ? Math.min(1, ED / uD) : 0,
          zD = xD * pD,
          eD = dD * pD,
          yD = Math.hypot(zD, eD) / ED,
          GD = kD && yD > 0 ? kD(yD) / yD : 1;
        jD.current.style.transform = `translate(calc(-50% + ${zD}px), calc(-50% + ${eD}px))`;
        const BD = zD / ED,
          SD = eD / ED;
        if (JD({
            x: BD * GD,
            y: SD * GD
          }), null !== UD && null !== LD.current) {
          UD.move(BD, SD, yD * GD), nD.current = {
            clientX: sD.clientX,
            clientY: sD.clientY
          };
          const DD = fD.current;
          fD.current = PF(sD, LD.current), fD.current !== DD && UD.target(fD.current)
        }
      }
      return vD.current = {
          rehomeFixed: gD,
          release: OD
        }, (0, sD.useLayoutEffect)((() => {
          if (!cD) return;
          const DD = () => {
            VD.current = (0, BJ.Z)(document)
          };
          DD(), null === hD.current && vD.current.rehomeFixed();
          const JD = () => {
              DD(), null === hD.current && vD.current.rehomeFixed()
            },
            FD = new ResizeObserver(JD);
          FD.observe(dD.current);
          const kD = (0, eD.j)(BJ.e, JD),
            sD = pD.current;
          return () => {
            FD.disconnect(), kD(), sD.classList.remove("Resting", "Returning", "AutorunHome"), null === hD.current && (sD.style.display = "", sD.style.transform = "")
          }
        }), [cD, FD, CD, TD, iD, ED, KD]),
        function(DD, JD, FD) {
          (0, sD.useLayoutEffect)((() => {
            const kD = DD.current;
            if (kD.classList.toggle(HF, "floating" === JD && "" === kD.style.display), "floating" !== JD) return;
            const sD = document.documentElement.style;
            return sD.setProperty(oF, 2 * FD + "px"), () => {
              sD.removeProperty(oF)
            }
          }), [DD, JD, FD])
        }(pD, FD, ED), (0, sD.useEffect)((() => {
          const DD = (DD, JD) => void 0 === JD || null === JD || Array.from(DD.touches).some((DD => DD.identifier === JD)) ? null : {
              lifted: "touchend" === DD.type && Array.from(DD.changedTouches).some((DD => DD.identifier === JD))
            },
            JD = JD => {
              const FD = DD(JD, hD.current);
              FD && vD.current.release(FD.lifted);
              const kD = DD(JD, rD.touchId);
              kD && rD.end(kD.lifted)
            },
            FD = () => {
              null !== hD.current && vD.current.release(!1), rD.end(!1)
            },
            kD = () => {
              "hidden" === document.visibilityState && FD()
            };
          document.addEventListener("touchstart", JD, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", JD, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", JD, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", JD, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", FD), document.addEventListener("visibilitychange", kD);
          const sD = (0, Fk.t)((DD => {
            let {
              keepsMovement: JD
            } = DD;
            JD || FD()
          }));
          return () => {
            sD(), document.removeEventListener("touchstart", JD, {
              capture: !0
            }), document.removeEventListener("touchmove", JD, {
              capture: !0
            }), document.removeEventListener("touchend", JD, {
              capture: !0
            }), document.removeEventListener("touchcancel", JD, {
              capture: !0
            }), window.removeEventListener("blur", FD), document.removeEventListener("visibilitychange", kD)
          }
        }), []), (0, sD.useEffect)((() => {
          const DD = dD.current,
            JD = DD => {
              DD.preventDefault()
            };
          return DD.addEventListener("touchstart", JD, {
            passive: !1
          }), () => {
            DD.removeEventListener("touchstart", JD)
          }
        }), []), (0, zD.jsxs)("div", {
          ref: dD,
          className: "JoystickZone",
          style: cD && (TD > 0 || mD > 1 || aD().left > 0) ? {
            width: `max(35vw, calc(${ZD+100*TD}vw + ${aD().left+hk.h+ED+24}px))`
          } : void 0,
          onTouchStart: function(DD) {
            const JD = Array.from(DD.changedTouches).filter((DD => {
              var JD;
              return null === (JD = dD.current) || void 0 === JD ? void 0 : JD.contains(DD.target)
            }));
            for (const kD of JD) {
              const DD = xk(kD.target);
              DD && rD.land(DD, kD)
            }
            const FD = JD.find((DD => null === xk(DD.target)));
            FD && null === hD.current && (hD.current = FD.identifier, QD(FD), XD(DD))
          },
          onTouchMove: XD,
          children: [(0, zD.jsx)("div", {
            ref: uD,
            className: "JoystickTouchLayer"
          }), (0, zD.jsxs)("div", {
            ref: pD,
            className: "Joystick",
            style: {
              width: 2 * ED + "px",
              height: 2 * ED + "px",
              transform: "pinned" === FD ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, zD.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * ED + "px",
                height: 2 * ED + "px"
              }
            }), UD && (0, zD.jsxs)(zD.Fragment, {
              children: [(0, zD.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, zD.jsx)("circle", {
                  ref: GD,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, zD.jsxs)("div", {
                ref: BD,
                className: "AutorunTarget",
                children: [(0, zD.jsx)(MD.e, {
                  name: "lock"
                }), ID("settingsMenu:autoRun")]
              })]
            }), (0, zD.jsx)("div", {
              ref: jD,
              className: "JoystickKnob",
              style: {
                width: `${ED}px`,
                height: `${ED}px`
              }
            })]
          }), xD]
        })
    }
    const Gk = .35,
      Bk = .22;

    function Lk(DD) {
      if (DD < .1) return 0;
      if (DD < Gk) {
        const JD = (DD - .1) / (Gk - .1);
        return .06 + .16 * JD * JD
      }
      return DD < .85 ? Bk + .78 * (DD - Gk) / .5 : 1
    }
    var Sk = FD(42116);
    class fk extends QF {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(DD, JD) {
        this.start = {
          x: DD,
          y: JD
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(DD, JD, FD) {
        const kD = Math.hypot(DD - this.start.x, JD - this.start.y) <= 12;
        this.moved ||= !kD;
        const sD = null !== FD && JD < this.start.y - 12 && PF({
          clientX: DD,
          clientY: JD
        }, FD);
        this.hold(!this.moved, kD || sD)
      }
    }
    var nk = FD(42118);

    function qk(DD, JD) {
      return null === JD ? null : LF(DD.nativeEvent.changedTouches, JD.id)
    }

    function Ik(DD) {
      let {
        lockable: JD
      } = DD;
      const {
        t: FD
      } = (0, qD.I)(), kD = (0, sD.useRef)(!1);
      (0, Sk.p)(MF.s.Jump, kD);
      const UD = (0, sD.useRef)(null),
        xD = (0, sD.useRef)(null),
        dD = (0, sD.useRef)(null),
        uD = (0, sD.useRef)(null),
        pD = (0, sD.useRef)(null),
        jD = (0, sD.useRef)(null),
        tD = (0, sD.useRef)(!1),
        eD = (DD, JD) => {
          kD.current = DD, (0, NF.t)(MF.s.Jump, DD, JD)
        },
        yD = function() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          kD.current && (UD.current && (0, ZJ.k)(UD.current, !1), eD(!1, DD))
        },
        hD = sk(JD, {
          create: DD => new fk(DD),
          elementRef: UD,
          ringRef: xD,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const DD = UD.current.getBoundingClientRect(),
              JD = dD.current.parentElement,
              FD = JD.getBoundingClientRect(),
              kD = {
                left: FD.left + JD.clientLeft,
                top: FD.top + JD.clientTop,
                right: FD.right - JD.clientLeft,
                bottom: FD.bottom - JD.clientTop
              };
            if (pD.current = gF(dD.current, kD, 16, vF(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${BJ.b}`)), null === pD.current) return void hD.current.suspend();
            const sD = pD.current;
            jD.current = {
              left: Math.min(DD.left, sD.left),
              top: sD.top,
              right: Math.max(DD.right, sD.right),
              bottom: DD.bottom
            }, tD.current = null !== uD.current && PF({
              clientX: uD.current.x,
              clientY: uD.current.y
            }, sD)
          },
          onUnlocked: () => {
            null === uD.current && yD()
          }
        }),
        rD = DD => {
          var JD;
          uD.current = null, null === (JD = hD.current) || void 0 === JD || JD.cancel(), yD(DD)
        },
        GD = (0, nk.d)((() => {
          rD()
        })),
        BD = DD => {
          const JD = uD.current;
          var FD;
          return null === JD ? null !== (FD = hD.current) && void 0 !== FD && FD.locked ? null : "lifted" : qk(DD, JD) ? "lifted" : SF(DD.nativeEvent.touches, JD.id) ? null : "dropped"
        };
      return (0, zD.jsxs)(Sk.c, {
        ref: UD,
        slot: Sk.g.Jump,
        className: "JumpKey",
        onTouchStart: DD => {
          GD.onTouchStart(DD), (0, ZJ.k)(DD.currentTarget, !0), null === uD.current || SF(DD.nativeEvent.touches, uD.current.id) || rD();
          const JD = DD.changedTouches[0];
          var FD;
          null === uD.current && JD && (uD.current = {
            id: JD.identifier,
            x: JD.clientX,
            y: JD.clientY
          }, null === (FD = hD.current) || void 0 === FD || FD.press(JD.clientX, JD.clientY));
          kD.current || eD(!0, DD.nativeEvent)
        },
        onTouchMove: DD => {
          const JD = uD.current,
            FD = qk(DD, JD);
          if (!FD) return;
          const kD = hD.current;
          if (null === kD || void 0 === kD || kD.move(FD.clientX, FD.clientY, jD.current), null !== kD && void 0 !== kD && kD.offered) {
            const DD = PF(FD, pD.current);
            DD !== tD.current && (tD.current = DD, kD.target(DD))
          }
          JD.x = FD.clientX, JD.y = FD.clientY
        },
        onTouchEnd: DD => {
          var JD;
          GD.onTouchEnd(DD);
          const FD = BD(DD);
          null !== FD && ("dropped" !== FD ? (uD.current = null, null !== (JD = hD.current) && void 0 !== JD && JD.lift() ? (0, ZJ.k)(DD.currentTarget, !1) : yD(DD.nativeEvent)) : rD(DD.nativeEvent))
        },
        onTouchCancel: DD => {
          GD.onTouchCancel(DD), null !== BD(DD) && rD(DD.nativeEvent)
        },
        children: [(0, zD.jsx)(MD.e, {
          name: "arrow-up-from-line"
        }), JD && (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, zD.jsx)(MD.e, {
              name: "lock"
            })
          }), (0, zD.jsx)(Jk, {
            ref: xD,
            className: "JumpLockRing"
          }), (0, zD.jsxs)("div", {
            ref: dD,
            className: "JumpLockTarget",
            children: [(0, zD.jsx)(MD.e, {
              name: "lock"
            }), FD("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var ck = FD(2194);

    function Ck(DD) {
      let {
        hidden: JD
      } = DD;
      const {
        t: FD
      } = (0, qD.I)(), kD = (0, fD.n)("useInventory"), UD = (0, sD.useRef)(null), xD = (0, sD.useRef)(null), dD = (0, sD.useRef)(null), uD = () => {
        var DD;
        const JD = dD.current;
        null !== JD && (dD.current = null, clearTimeout(JD.timer), JD.ring.cancel(), JD.stopWatching(), null === (DD = UD.current) || void 0 === DD || DD.classList.remove("DropKeyCharging"))
      }, pD = () => {
        uD(), UD.current && (0, ZJ.k)(UD.current, !1)
      }, jD = DD => {
        null !== dD.current && dD.current.pointerId !== DD.pointerId || pD()
      };
      (0, QD.e)("hotbarSlotRequested", uD), (0, QD.e)("hotbarScrolled", uD);
      const tD = !1 !== kD;
      kk(tD, pD), (0, sD.useEffect)((() => {
        !JD && tD || pD()
      }), [JD, tD]), (0, sD.useEffect)((() => uD), []);
      const eD = (0, nk.d)(pD, {
        pressesOnPointerDown: !0
      });
      return tD ? (0, zD.jsxs)(Sk.c, {
        ref: UD,
        slot: Sk.g.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": FD("touchKeys:drop"),
        ...eD,
        onPointerDown: DD => {
          (0, ZJ.k)(DD.currentTarget, !0), "touch" !== DD.pointerType && (0, ck.d)(DD.currentTarget, DD.pointerId), uD();
          const JD = DD.nativeEvent;
          if (!(0, NF.g)(MF.s.Drop, JD)) return;
          DD.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: FD
          } = JD, kD = DD => {
            DD.pointerId !== FD && pD()
          };
          window.addEventListener("pointerdown", kD, {
            capture: !0
          });
          let sD = () => {};
          if (null === yD.gameBridge.untilState("hotbar")) {
            const DD = yD.gameBridge.latest("hotbar").selectedSlot;
            sD = yD.gameBridge.subscribe("hotbar", (JD => {
              JD.selectedSlot !== DD && pD()
            }))
          }
          const {
            isTrusted: UD
          } = JD;
          dD.current = {
            pointerId: FD,
            ring: Dk(xD.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", kD, {
                capture: !0
              }), sD()
            },
            timer: setTimeout((() => {
              uD(), (0, NF.g)(MF.s.DropStack, {
                isTrusted: UD,
                timeStamp: performance.now()
              }) && lF.f.play("lockLocked")
            }), OF)
          }
        },
        onPointerUp: jD,
        onPointerCancel: jD,
        onPointerMove: DD => {
          null !== dD.current && (dD.current.pointerId !== DD.pointerId || PF(DD, DD.currentTarget.getBoundingClientRect()) || pD())
        },
        children: [(0, zD.jsx)(MD.e, {
          name: "hand-holding-box"
        }), (0, zD.jsx)(Jk, {
          ref: xD,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var Zk = FD(12156);

    function Vk(DD) {
      let {
        atHome: JD
      } = DD;
      const {
        t: FD
      } = (0, qD.I)(), kD = (0, Zk.k)((0, fD.n)("runningSpeed"), (0, fD.n)("walkingSpeed")), UD = (0, AF.p)((0, uk.d)().hudElements, "sprint"), dD = (0, uD.i)(Zk.d, (0, Zk.f)()), pD = (0, KJ.b)();
      return (0, sD.useEffect)((() => {
        kD && !UD || (0, Zk.g)(!0)
      }), [kD, UD]), (0, sD.useEffect)((() => () => {
        (0, Zk.g)(!0)
      }), []), !kD || pD ? null : (0, zD.jsx)("div", {
        className: xD()("TouchSprintHit", {
          AtHome: JD
        }),
        role: "switch",
        "aria-checked": dD,
        "aria-label": FD("touchKeys:sprint"),
        [Uk]: "",
        onClick: () => {
          (0, Zk.g)(!(0, Zk.f)())
        },
        children: (0, zD.jsx)("div", {
          className: xD()("TouchKey TouchSprintKey", {
            Lit: dD
          }),
          children: (0, zD.jsx)(MD.e, {
            name: dD ? "person-running" : "person-walking"
          })
        })
      })
    }
    const bk = new WeakMap;
    class Tk {
      constructor(DD) {
        this.zones = DD, this.followed = new Map, this.onStart = DD => {
          if (this.releaseMissing(DD.touches), DD.target instanceof HTMLCanvasElement)
            for (let FD = 0; FD < DD.changedTouches.length; FD++) {
              var JD;
              const {
                identifier: kD,
                clientX: sD,
                clientY: UD
              } = DD.changedTouches[FD];
              this.release(kD);
              const xD = this.zones.hitZone(sD, UD);
              if (!xD) continue;
              const {
                key: dD
              } = xD;
              null === (JD = bk.get(dD)) || void 0 === JD || JD.cancel();
              const uD = {
                hit: xD.element,
                key: dD,
                x: xD.x,
                y: xD.y,
                reach: .6 * xD.radius
              };
              this.followed.set(kD, uD), (0, ZJ.k)(xD.element, !0), ik(uD, sD, UD)
            }
        }, this.onMove = DD => {
          this.releaseMissing(DD.touches);
          for (let JD = 0; JD < DD.changedTouches.length; JD++) {
            const {
              identifier: FD,
              clientX: kD,
              clientY: sD
            } = DD.changedTouches[JD], UD = this.followed.get(FD);
            UD && ik(UD, kD, sD)
          }
        }, this.onEnd = DD => {
          for (let JD = 0; JD < DD.changedTouches.length; JD++) this.release(DD.changedTouches[JD].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const DD = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, DD), document.addEventListener("touchmove", this.onMove, DD), document.addEventListener("touchend", this.onEnd, DD), document.addEventListener("touchcancel", this.onEnd, DD), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(DD) {
        for (const JD of [...this.followed.keys()]) SF(DD, JD) || this.release(JD)
      }
      releaseAll() {
        for (const DD of [...this.followed.keys()]) this.release(DD)
      }
      release(DD) {
        const JD = this.followed.get(DD);
        if (!JD) return;
        this.followed.delete(DD);
        for (const sD of this.followed.values())
          if (sD.key === JD.key) return;
        (0, ZJ.k)(JD.hit, !1);
        const {
          key: FD
        } = JD, kD = FD.style.translate;
        FD.style.translate = "", kD && bk.set(FD, FD.animate({
          translate: [kD, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function ik(DD, JD, FD) {
      let {
        key: kD,
        x: sD,
        y: UD,
        reach: xD
      } = DD;
      const dD = JD - sD,
        uD = FD - UD,
        pD = Math.min(1, xD / (Math.hypot(dD, uD) || 1));
      kD.style.translate = `${dD*pD}px ${uD*pD}px`
    }
    var mk = FD(1902),
      Kk = FD(1748);
    const Ek = "threeFingerHintShown",
      Yk = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let Mk = 0,
      Nk = !1;

    function ak() {
      const DD = new Set;
      let JD = -1 / 0,
        FD = -1 / 0,
        kD = null,
        sD = 0;
      const UD = () => {
          DD.clear()
        },
        xD = UD => {
          if (UD.touches.length > 0) return;
          for (let JD = 0; JD < UD.changedTouches.length; JD++) DD.add(UD.changedTouches[JD].identifier);
          const xD = DD.size;
          if (xD < 3 || !(0, Fk.B)()) return;
          if (sD = xD, null !== kD) return;
          const dD = performance.now(),
            uD = JD >= dD - 200;
          kD = setTimeout((() => {
            if (kD = null, !(0, Fk.B)()) return;
            const DD = FD >= dD - 200 || document.hidden;
            ! function(DD, JD) {
              var FD;
              const kD = (0, pF.getOperatingSystem)();
              Mk < 5 && (Mk++, (0, mk.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === JD ? `${kD}:${DD}` : `${kD}:${DD}:${JD}`
              })), null === JD && (Nk || !0 === nD.h.getItem(Ek) || (Nk = !0, nD.h.setItem(Ek, !0), Kk.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (FD = Yk[kD]) && void 0 !== FD ? FD : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(sD, DD ? "hide" : uD ? "blur" : null)
          }), 500)
        },
        dD = () => {
          FD = performance.now()
        },
        uD = () => {
          JD = performance.now()
        },
        pD = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", UD, pD), document.addEventListener("touchcancel", xD, pD), document.addEventListener("visibilitychange", dD), window.addEventListener("blur", uD), window.addEventListener("resize", dD), window.addEventListener("orientationchange", dD), () => {
        document.removeEventListener("touchstart", UD, pD), document.removeEventListener("touchcancel", xD, pD), document.removeEventListener("visibilitychange", dD), window.removeEventListener("blur", uD), window.removeEventListener("resize", dD), window.removeEventListener("orientationchange", dD), null !== kD && clearTimeout(kD)
      }
    }
    const Rk = () => {
      const DD = (0, mJ.n)(),
        JD = (0, WD.A)(),
        FD = (0, vD.j)();
      return DD || JD || FD
    };

    function Hk(DD) {
      (0, aF.o)(DD.x, DD.y), 0 === DD.x && 0 === DD.y || eD.h.zj("stickMoved")
    }
    const gk = (0, sD.memo)((function() {
        const DD = Rk(),
          JD = (0, KJ.b)(),
          {
            joystickMode: FD,
            touchSpeedCurve: kD,
            autorun: UD
          } = (0, SD.p)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, sD.useEffect)((() => ((0, RF.h)(MF.w.TouchControls, MF.w.TouchControls), () => {
          (0, RF.h)(MF.w.TouchControls, 0), (0, aF.o)(0, 0)
        })), []), (0, sD.useEffect)(ak, []), (0, zD.jsx)("div", {
          className: xD()("TouchMovementWrapper", {
            Hidden: DD,
            UnderInventory: JD
          }),
          "data-camera-keeper": "",
          children: (0, zD.jsx)(rk, {
            onMove: Hk,
            mode: FD,
            speedCurve: kD ? Lk : void 0,
            autorun: UD,
            keys: (0, zD.jsx)(Vk, {
              atHome: !(0, hk.q)(FD)
            })
          })
        })
      })),
      vk = (0, sD.memo)((function() {
        const DD = Rk(),
          JD = (0, KJ.b)(),
          FD = DD || JD,
          {
            clientEscMenuOptions: kD
          } = (0, SD.p)(["clientEscMenuOptions"]),
          UD = kD.touchActionButtons;
        (0, sD.useEffect)((() => new Tk(aF.m).start()), []), (0, sD.useEffect)((() => {
          eD.h.zj(hJ.d)
        }), [FD]);
        const dD = (0, sD.useRef)(null),
          uD = (0, qJ.i)(UD, dD);
        return (0, zD.jsxs)("div", {
          ref: dD,
          className: xD()("TouchComponentsButtons", {
            Hidden: FD
          }),
          "data-camera-keeper": "",
          children: [(0, zD.jsx)(Ik, {
            lockable: kD.jumpLock && !FD
          }), (0, zD.jsx)(ss, {
            hidden: FD,
            actionButtons: UD,
            contextSlots: uD
          }), (0, zD.jsx)(Pk, {}), (0, zD.jsx)(lk, {}), (0, zD.jsx)(Ck, {
            hidden: FD
          })]
        })
      }));

    function Pk() {
      const DD = (0, fD.n)("canCrouch"),
        JD = (0, QD.l)("crouching"),
        {
          keyRef: FD,
          handlers: kD
        } = (0, Sk.o)(MF.s.Crouch, !1 !== DD);
      return !1 === DD ? null : (0, zD.jsx)(Sk.c, {
        ref: FD,
        slot: Sk.g.Crouch,
        className: "CrouchKey",
        lit: JD,
        ...kD,
        children: (0, zD.jsx)(MD.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function lk() {
      const {
        t: DD
      } = (0, qD.I)(), JD = (0, fD.n)("canUseZoomKey"), {
        keyRef: FD,
        handlers: kD
      } = (0, Sk.o)(MF.s.Zoom, !1 !== JD);
      return !1 === JD ? null : (0, zD.jsx)(Sk.c, {
        ref: FD,
        slot: Sk.g.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": DD("touchKeys:zoom"),
        ...kD,
        children: (0, zD.jsx)(MD.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const Ok = [{
        icon: "arrows-rotate"
      }],
      Qk = [{
        icon: "Arrow"
      }],
      Xk = [{
        icon: "crosshairs"
      }],
      wk = [{
        icon: "swords"
      }],
      Wk = [{
        icon: "hand-back-point-up"
      }],
      Ak = [{
        icon: "Firecracker"
      }];

    function Ds(DD, JD, FD, kD) {
      return {
        id: JSON.stringify(JD),
        render: sD => (0, zD.jsx)(Us, {
          code: DD,
          slot: sD,
          icon: JD,
          label: kD,
          hidden: FD
        })
      }
    }

    function Fs(DD, JD) {
      return {
        id: "fly",
        render: FD => (0, zD.jsx)(ks, {
          slot: FD,
          flying: DD,
          label: JD
        })
      }
    }

    function ks(DD) {
      let {
        slot: JD,
        flying: FD,
        label: kD
      } = DD;
      return (0, zD.jsx)(Sk.c, {
        slot: JD,
        className: "FlyKey",
        lit: FD,
        label: kD,
        ...(0, Sk.n)(((DD, JD) => {
          (0, NF.t)(MF.s.Fly, DD, JD)
        })),
        children: (0, zD.jsx)(MD.e, {
          name: "feather-pointed"
        })
      })
    }

    function ss(DD) {
      var JD, FD, kD, sD, UD, xD;
      let {
        hidden: dD,
        actionButtons: uD,
        contextSlots: pD
      } = DD;
      const {
        t: jD
      } = (0, qD.I)(), {
        gun: tD,
        aimable: eD,
        chargeName: yD,
        dashName: hD
      } = (0, QD.l)("heldItemAim"), rD = (0, QD.l)("gliderBoostFuel"), {
        canFly: GD,
        flying: BD
      } = (0, QD.l)("flight"), LD = (0, fD.n)("touchscreenActionButton"), SD = (0, AF.p)((0, uk.d)().hudElements, "extra"), nD = tD ? Ok : LD, ID = eD ? {
        icon: Qk,
        label: jD("touchKeys:aim")
      } : null, cD = null !== yD ? {
        icon: [{
          icon: yD
        }]
      } : null, CD = null !== hD ? {
        icon: [{
          icon: hD
        }],
        label: jD("touchKeys:dash"),
        zone: aF.e.Use
      } : null, ZD = tD && ID ? {
        icon: wk,
        label: jD("touchKeys:fire")
      } : null, VD = null !== (JD = null !== (FD = null !== ZD && void 0 !== ZD ? ZD : ID) && void 0 !== FD ? FD : cD) && void 0 !== JD ? JD : CD, bD = null !== (kD = null === (sD = null !== (UD = null !== cD && void 0 !== cD ? cD : ID) && void 0 !== UD ? UD : CD) || void 0 === sD ? void 0 : sD.icon) && void 0 !== kD ? kD : Wk, TD = [!uD && VD ? Ds(null !== (xD = VD.zone) && void 0 !== xD ? xD : aF.e.Action2, VD.icon, dD, VD.label) : null, tD ? Ds(aF.e.Action3, Xk, dD, jD("touchKeys:scope")) : null, GD ? Fs(BD, jD("touchKeys:fly")) : null];
      return (0, zD.jsxs)(zD.Fragment, {
        children: [nD && (0, zD.jsx)(Us, {
          code: aF.e.Action1,
          slot: Sk.g.Game,
          icon: nD,
          label: tD ? jD("touchKeys:reload") : void 0,
          hidden: dD
        }, JSON.stringify(nD)), uD && (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)(Us, {
            code: aF.e.Attack,
            slot: Sk.g.Attack,
            icon: wk,
            name: jD("touchKeys:attack"),
            hidden: dD
          }), (!tD || SD) && (0, zD.jsx)(Us, {
            code: aF.e.Use,
            slot: Sk.g.Use,
            icon: bD,
            name: jD("touchKeys:use"),
            hidden: dD
          })]
        }), (0, Sk.j)(TD, pD), rD > 0 && (0, zD.jsx)(Us, {
          code: aF.e.Boost,
          slot: Sk.g.Context,
          className: "BoostKey",
          icon: Ak,
          label: jD("touchKeys:boost", {
            fuel: rD > 99 ? "99+" : rD
          }),
          hidden: dD
        })]
      })
    }

    function Us(DD) {
      let {
        code: JD,
        slot: FD,
        icon: kD,
        label: sD,
        name: UD,
        hidden: dD,
        className: uD
      } = DD;
      const jD = (0, Sk.r)(JD, dD);
      return (0, zD.jsx)(Sk.c, {
        ref: jD,
        slot: FD,
        className: xD()("TouchActionKey", uD),
        canvasZone: !0,
        label: sD,
        role: void 0 !== UD ? "img" : void 0,
        "aria-label": UD,
        children: (0, zD.jsx)(pD.d, {
          text: kD
        })
      })
    }
    var xs = FD(3897),
      ds = FD(1098),
      us = FD(41906),
      ps = FD(1397),
      zs = FD.n(ps);

    function ts(DD) {
      return "string" === typeof DD ? DD : "str" in DD && "string" === typeof DD.str ? DD.str : null
    }

    function es(DD) {
      let JD = null,
        FD = !1;
      for (let UD = 0; UD < DD.length; UD++) {
        const xD = ts(DD[UD]);
        if (null === xD) continue;
        const dD = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(xD);
        if (null !== JD || null === dD && /\d/.test(xD)) return null;
        if (null !== dD && (FD || dD[1].includes("+"))) {
          var kD, sD;
          const DD = null !== (kD = null === (sD = dD[3]) || void 0 === sD ? void 0 : sD.length) && void 0 !== kD ? kD : 0;
          JD = {
            part: UD,
            before: dD[1],
            amount: Number(0 === DD ? dD[2] : `${dD[2]}.${dD[3]}`),
            decimals: DD
          }
        }
        FD ||= xD.includes("+")
      }
      return JD
    }

    function ys(DD) {
      return "string" === typeof DD ? "" : {
        ...DD,
        str: ""
      }
    }

    function hs(DD, JD) {
      const FD = es(DD),
        kD = es(JD);
      if (null === FD || null === kD || DD.length !== JD.length || FD.part !== kD.part || FD.before !== kD.before) return null;
      if (!DD.every(((DD, kD) => kD === FD.part ? zs()(ys(DD), ys(JD[kD])) : zs()(DD, JD[kD])))) return null;
      const sD = Math.max(FD.decimals, kD.decimals);
      if (sD > 20) return null;
      const UD = (FD.amount + kD.amount).toFixed(sD);
      if (Number(UD) > Number.MAX_SAFE_INTEGER) return null;
      const xD = `${FD.before}${0===sD?UD:UD.replace(/\.?0+$/,"")} XP`;
      return DD.map(((DD, JD) => JD !== FD.part ? DD : "string" === typeof DD ? xD : {
        ...DD,
        str: xD
      }))
    }

    function rs(DD) {
      return null !== es(DD)
    }
    const Gs = (0, sD.memo)((function() {
      (0, ZD.b)();
      const DD = (0, sD.useRef)([]),
        JD = (0, RD.d)(),
        FD = (0, sD.useRef)(0),
        kD = (0, sD.useRef)(0),
        UD = (0, sD.useRef)([]),
        xD = (0, sD.useRef)(null);

      function dD(JD) {
        DD.current = DD.current.filter((DD => DD.id !== JD))
      }

      function jD(FD, kD, sD, UD, xD) {
        if (xD && rs(FD)) {
          const JD = DD.current.filter((DD => DD.isMessage && rs(DD.content)));
          JD.length >= 6 && (clearTimeout(JD[0].removeTimeout), dD(JD[0].id))
        }
        const uD = (0, ds.e)(),
          pD = setTimeout((() => {
            dD(uD), JD()
          }), UD);
        yD.gameBridge.send("recordFlyingMiddleText", {
          content: FD,
          lk: kD,
          angle: sD,
          Ok: UD
        }), DD.current.push({
          id: uD,
          content: FD,
          lk: kD,
          Ok: UD,
          removeTimeout: pD,
          angle: sD,
          isMessage: xD
        }), JD()
      }
      return (0, QD.e)("shotDamageToShow", (DD => {
        let {
          damage: JD,
          wasCrit: FD,
          distance: kD
        } = DD;
        const sD = -Math.PI / 4 + Math.random() * Math.PI / 2;
        jD(FD ? [{
          str: JD.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [JD.toString()], kD, sD, 1e3, !1)
      })), (0, uD.f)("flyingMiddleMessage", (DD => {
        let {
          content: JD,
          lk: sD,
          Ok: dD
        } = DD, uD = !1;
        for (let FD = UD.current.length - 1; FD >= 0 && !uD; FD--) {
          const DD = UD.current[FD],
            kD = DD.lk === sD && DD.Ok === dD ? hs(DD.content, JD) : null;
          null !== kD && (DD.content = kD, uD = !0)
        }
        uD || UD.current.push({
          content: JD,
          lk: sD,
          Ok: dD
        });
        const pD = () => {
          const {
            content: DD,
            lk: JD,
            Ok: sD
          } = UD.current.shift(), xD = function(DD) {
            const JD = -Math.PI / 4,
              FD = Math.PI / 4,
              kD = FD - JD,
              sD = (1 + Math.sqrt(5)) / 2,
              UD = 2 * Math.PI / (sD * sD);
            let xD = DD + UD;
            for (; xD > FD;) xD -= kD;
            for (; xD < JD;) xD += kD;
            const dD = Math.PI / 6;
            if (Math.abs(xD - DD) < dD) {
              xD = DD + (Math.sign(xD - DD) || 1) * dD, xD > FD && (xD = DD - dD), xD < JD && (xD = DD + dD)
            }
            return xD
          }(kD.current);
          kD.current = xD, FD.current = Date.now(), jD(DD, JD, xD, sD, !0)
        };
        if (!xD.current) {
          const DD = () => {
            UD.current.length > 0 && pD(), 0 === UD.current.length && (clearInterval(xD.current), xD.current = null)
          };
          xD.current = setInterval(DD, 200), FD.current + 200 < Date.now() && DD()
        }
        for (; UD.current.length > 4;) pD()
      })), (0, uD.f)("forceFlyingMiddleMessage", (DD => {
        let {
          content: JD,
          lk: FD,
          angle: kD,
          Ok: sD
        } = DD;
        jD(JD, FD, kD, sD, !0)
      })), (0, sD.useEffect)((() => () => {
        clearInterval(xD.current), xD.current = null;
        for (const JD of DD.current) clearTimeout(JD.removeTimeout)
      }), []), (0, us.e)(DD.current.some((DD => DD.isMessage))), (0, zD.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: DD.current.map((DD => {
          const {
            id: JD,
            content: FD,
            lk: kD,
            Ok: sD,
            angle: UD
          } = DD;
          return DD.pos || (DD.pos = function(DD, JD) {
            const FD = 50 / (DD ** .7 * .35);
            return {
              x: FD * Math.sin(JD),
              y: -FD * Math.cos(JD)
            }
          }(kD, UD)), (0, zD.jsx)(Bs, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: sD,
            enterActiveStyle: {
              transform: `translate(${DD.pos.x}vw, ${DD.pos.y}vh)`,
              transition: `transform ${sD}ms ease-out`
            },
            children: (0, zD.jsx)("div", {
              children: (0, zD.jsx)(pD.d, {
                text: FD
              })
            })
          }, JD)
        }))
      })
    }));

    function Bs(DD) {
      let {
        children: JD,
        className: FD,
        classNames: kD,
        timeout: UD,
        enterActiveStyle: xD
      } = DD;
      const [dD, uD] = (0, sD.useState)(!1), [pD, jD] = (0, sD.useState)(!1), tD = (0, sD.useRef)(null);
      return (0, sD.useEffect)((() => {
        uD(!0)
      }), []), (0, zD.jsx)(xs.c, {
        className: FD,
        classNames: kD || FD,
        in: dD,
        timeout: UD,
        nodeRef: tD,
        onEntering: () => {
          jD(!0)
        },
        children: (0, sD.cloneElement)(JD, {
          ref: tD,
          style: pD && xD || void 0
        })
      })
    }
    var Ls = FD(42121);

    function Ss() {
      var DD, JD;
      const FD = (0, QD.l)("health"),
        kD = null !== (DD = null === (JD = (0, fD.n)("_spectatorHud")) || void 0 === JD ? void 0 : JD.watchingId) && void 0 !== DD ? DD : null;
      return (0, zD.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, zD.jsx)(Ls.b, {
          placement: "statBars"
        }), (0, zD.jsx)(fs, {
          actualValue: FD.shield,
          maxValue: FD.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, zD.jsx)(fs, {
          actualValue: FD.health,
          maxValue: FD.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (sD = FD.health, UD = FD.maxHealth, null !== sD && null !== UD && UD > 0 && sD > 0 && Math.ceil(sD) < .2 * UD && (0, zD.jsx)(ns, {
            health: FD.health
          }, null !== kD && void 0 !== kD ? kD : ""))
        })]
      });
      var sD, UD
    }

    function fs(DD) {
      let {
        actualValue: JD,
        maxValue: FD,
        hideAtValue: kD,
        icon: sD,
        className: UD,
        outline: xD
      } = DD;
      return (0, ZD.d)(), null === JD || null === FD || JD === kD || FD === kD ? null : (0, zD.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, zD.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, zD.jsx)("div", {
            className: `BottomScreenStatBar ${UD}`,
            style: {
              transform: `scaleX(${Math.max(JD/FD,0)})`,
              transformOrigin: "left center"
            }
          }), (0, zD.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, zD.jsx)(MD.e, {
              name: sD
            }), ` ${Math.ceil(JD)}/${FD}`]
          })]
        }), xD]
      })
    }

    function ns(DD) {
      let {
        health: JD
      } = DD;
      const [FD, kD] = (0, sD.useState)({
        health: JD,
        hits: 0
      });
      return JD !== FD.health && kD({
        health: JD,
        hits: JD < FD.health ? FD.hits + 1 : FD.hits
      }), (0, zD.jsx)("div", {
        className: "LowHealthOutline"
      }, FD.hits)
    }
    var qs = FD(38704),
      Is = FD(6738),
      cs = FD(123),
      Cs = FD(1530),
      Zs = FD(5509),
      Vs = FD(1862),
      bs = FD(1710),
      Ts = FD(6159),
      is = FD(3352),
      ms = FD(2742),
      Ks = FD(3031),
      Es = FD(128),
      Ys = FD(6275),
      Ms = FD(791);

    function Ns(DD, JD) {
      let {
        shownName: FD,
        lifeformType: kD
      } = DD;
      return null !== FD ? FD : null !== kD ? JD(`lifeform:${(0,PD.Qd)(kD)}`) : null
    }
    var as = FD(5123),
      Rs = FD(5147),
      Hs = FD(6382),
      os = FD(4956),
      gs = FD(4975),
      vs = FD(38975),
      Ps = FD(4915);

    function ls(DD) {
      let {
        config: JD,
        track: FD,
        xp: kD,
        tileState: sD
      } = DD;
      const {
        t: UD
      } = (0, qD.I)(), dD = (0, BD.b)().userContext.getOwnedCosmeticPacks(), uD = (0, os.k)(JD, kD), pD = (0, os.l)(JD, kD), jD = uD < JD.tierCount ? uD + 1 : null, tD = Math.min(4, JD.tierCount), eD = Math.max(1, Math.min(uD - 1, JD.tierCount - tD + 1)), yD = null !== jD ? jD - eD : uD - eD, hD = null !== jD && jD > eD ? jD - eD : yD + 1, rD = pD.xpForNextTier - pD.xpIntoTier, GD = pD.xpForNextTier > 0 ? pD.xpIntoTier / pD.xpForNextTier : 1, LD = {
        "--road-cols": tD,
        "--road-fill": yD,
        "--road-chip": hD
      }, SD = [];
      for (let xD = 0; xD < tD; xD++) SD.push(eD + xD);
      return (0, zD.jsxs)("div", {
        className: "SeasonPassRoad",
        style: LD,
        children: [(0, zD.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, zD.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, zD.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), SD.map((DD => (0, zD.jsxs)("div", {
            className: xD()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: DD === jD,
              SeasonPassRoadColumnAhead: null !== jD && DD > jD
            }),
            children: [(0, zD.jsx)(gs.f, {
              reward: (0, os.g)(JD, {
                tier: DD,
                track: FD
              }),
              tileState: sD(DD),
              track: FD,
              size: "small",
              ownedSuperGems: (0, Ps.h)(JD, {
                tier: DD,
                track: FD
              }, dD)
            }), (0, zD.jsx)(vs.e, {
              tier: DD,
              state: DD === jD ? "earning" : DD <= uD ? "reached" : "locked",
              progress: GD,
              size: "small"
            })]
          }, DD))), null !== jD && (0, zD.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: UD("seasonPass:xpToGo", {
              xp: rD
            })
          })]
        }), eD + tD - 1 < JD.tierCount && (0, zD.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", JD.tierCount]
        })]
      })
    }
    var Os = FD(4941);
    const Qs = (0, sD.memo)((function() {
      const {
        t: DD
      } = (0, qD.I)(), JD = (0, Hs.d)(), FD = (0, Rs.d)("listen");
      if (null === JD || JD.seasonPassRoomXp <= 0) return null;
      const kD = "loaded" === FD.status ? FD.view : null,
        sD = kD ? kD.config : (0, Os.c)(),
        UD = Rs.b.getProvisionalXp(JD),
        xD = JD.seasonPassLifeXp > 0 ? DD("seasonPass:xpThisLife", {
          xp: JD.seasonPassLifeXp
        }) : DD("seasonPass:xpSinceJoined", {
          xp: JD.seasonPassRoomXp
        }),
        dD = kD ? (0, as.h)(kD) : null;
      return (0, zD.jsxs)(Cs.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, zD.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [xD, dD && (0, zD.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, zD.jsx)(MD.e, {
              name: "angles-up"
            }), " ", DD("seasonPass:xpBoostMultiplier", {
              multiplier: dD.multiplier
            })]
          })]
        }), sD && null !== UD && (0, zD.jsx)(Xs, {
          config: sD,
          view: kD,
          xp: UD
        })]
      })
    }));

    function Xs(DD) {
      var JD;
      let {
        config: FD,
        view: kD,
        xp: sD
      } = DD;
      const UD = null !== kD && void 0 !== kD && kD.state.hasHyperRank ? "hyper" : "free",
        xD = kD ? {
          ...kD.state,
          xp: Math.max(sD, kD.state.xp)
        } : null;
      return (0, zD.jsx)(ls, {
        config: FD,
        track: UD,
        xp: null !== (JD = null === xD || void 0 === xD ? void 0 : xD.xp) && void 0 !== JD ? JD : sD,
        tileState: DD => xD ? (0, as.k)(FD, xD, {
          tier: DD,
          track: UD
        }) : "locked"
      })
    }
    var ws = FD(6174),
      Ws = FD(6179),
      As = FD(5755),
      DU = FD(6437);

    function JU() {
      const {
        isUiHiddenByPostMatch: DD
      } = (0, SD.p)(["isUiHiddenByPostMatch"]), JD = !0 === (0, DU.g)();
      return DD && JD && (0, As.k)()
    }
    var FU = FD(42128);
    const kU = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      sU = (0, sD.memo)((function() {
        var DD, JD;
        const FD = (0, ZD.b)(),
          kD = (0, hD.useNavigatePreserveSearch)(),
          {
            t: UD
          } = (0, qD.I)(),
          {
            loadingOverlayVisible: dD
          } = (0, SD.p)(["loadingOverlayVisible"]),
          pD = (0, WD.w)(),
          [jD, tD] = (0, sD.useState)(!1),
          [eD, rD] = (0, sD.useState)(!0),
          [GD, BD] = (0, sD.useState)(null),
          LD = (0, RD.d)();
        (0, uD.f)(TJ.c, LD);
        const nD = (0, TJ.w)(),
          ID = (0, TJ.n)(),
          cD = (0, FU.e)(),
          CD = (0, fD.n)("respawnButtonText"),
          VD = (0, fD.n)("usePlayAgainButton"),
          bD = (0, fD.n)("useRespawnButton"),
          {
            gameNameWithVariation: TD
          } = (0, QD.l)("connectedGame"),
          iD = (0, sD.useRef)(ms.e.get("secsToRespawn")),
          mD = (0, sD.useRef)(yD.gameBridge.latest("localPlayerAlive")),
          KD = (0, sD.useRef)(ms.e.get("secsToRespawn")),
          ED = (0, sD.useRef)(ms.e.get("autoRespawn")),
          YD = (0, sD.useRef)(null);
        (0, sD.useEffect)((() => () => {
          clearInterval(YD.current)
        }), []);
        const ND = (0, sD.useRef)(0),
          aD = (0, sD.useRef)(0),
          [HD, oD] = (0, sD.useState)(!1),
          gD = (0, sD.useRef)(null),
          vD = (0, sD.useRef)(null),
          PD = (0, sD.useRef)(null);
        (0, fD.j)("secsToRespawn", (DD => {
          console.log("Received new secsToRespawn with", DD, "and current canRespawn value of ", ED.current), KD.current = DD, wD()
        })), (0, fD.j)("autoRespawn", (DD => {
          console.log("Received autorespawn", DD, "current canRespawn value of ", iD.current), ED.current = DD, wD()
        }));
        const lD = DD => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", DD), DD || ND.current++, mD.current = DD, wD()
        };
        (0, QD.e)("localPlayerAliveSet", lD), (0, uD.f)(is.B, (DD => {
          "connected" === DD && !mD.current && ED.current && iD.current <= 0 && (aD.current = 0, AD())
        })), (0, sD.useEffect)((() => {
          const DD = yD.gameBridge.latest("localPlayerAlive");
          DD === mD.current ? (console.log("Updating respawn component from initial mount"), wD()) : lD(DD)
        }), []), (0, sD.useEffect)((() => {
          if (jD) return SD.e.set({
            deathScreenShown: !0
          }), () => {
            SD.e.set({
              deathScreenShown: !1
            })
          }
        }), [jD]), (0, sD.useEffect)((() => {
          if (jD) {
            oD(!1);
            const DD = setTimeout((() => {
              oD(!0)
            }), 600);
            return () => {
              clearTimeout(DD)
            }
          }
          return () => {}
        }), [jD]);
        (0, QD.e)("kill", (DD => {
          let {
            killer: JD,
            victim: FD,
            withItem: kD
          } = DD;
          if (!FD.local) return;
          const sD = ((DD, JD) => {
            if (DD.local) {
              const DD = kU[JD];
              return DD ? UD(DD) : null
            }
            const FD = Ns(DD, UD);
            return FD ? UD("respawnPage:killedBy", {
              name: FD
            }) : null
          })(JD, kD);
          sD && BD({
            text: sD,
            deathCount: mD.current ? ND.current + 1 : ND.current
          })
        }));
        const OD = () => {
            jD && ED.current && mD.current && HD && tD(!1)
          },
          XD = jD && ED.current && mD.current && HD && !dD;
        (0, uD.f)("usedKeyboard", (() => {
          OD()
        })), (0, Ws.b)("respawn", XD, OD);
        const wD = () => {
            rD(KD.current >= 3 || !ED.current), mD.current ? (clearInterval(YD.current), YD.current = null, ED.current && !(0, TJ.g)() ? LD() : tD(!1)) : (tD(!0), iD.current = KD.current, LD(), console.log("Running respawn stats updated", ED.current, iD.current), ED.current && iD.current <= 0 && AD(), clearInterval(YD.current), iD.current > 0 && (YD.current = setInterval((() => {
              iD.current = Math.max(iD.current - 1, 0), LD(), iD.current <= 0 && (clearInterval(YD.current), YD.current = null, ms.e.get("autoRespawn") && AD())
            }), 1e3)))
          },
          AD = () => {
            if (Date.now() - aD.current > 1e3) {
              const DD = () => {
                yD.gameBridge.send("respawn", null), aD.current = Date.now()
              };
              ms.e.get("autoRespawn") ? DD() : (0, bs.ab)((() => {
                DD()
              }), "video_respawn")
            }
          },
          DJ = (0, sD.useMemo)((() => {
            var DD;
            return null === (DD = (0, Es.m)(TD)) || void 0 === DD ? void 0 : DD.otherGameLinksOnRespawnPage
          }), [TD]),
          JJ = 0 === iD.current,
          FJ = (null === GD || void 0 === GD ? void 0 : GD.deathCount) === ND.current ? GD.text : null,
          kJ = JU(),
          sJ = !1 === (0, DU.g)(),
          UJ = null === (0, fD.n)("postMatchReport"),
          [xJ, dJ] = (0, sD.useState)(!1),
          [uJ, pJ] = (0, sD.useState)(kJ);
        uJ !== kJ ? (pJ(kJ), dJ(!kJ && UJ)) : xJ && jD && dJ(!1), (0, sD.useEffect)((() => {
          if (!xJ) return;
          const DD = setTimeout((() => {
            dJ(!1)
          }), 3e3);
          return () => {
            clearTimeout(DD)
          }
        }), [xJ]);
        const zJ = kJ || xJ && !jD,
          jJ = (jD && eD || zJ) && !dD,
          tJ = function(DD, JD) {
            const {
              isUiHiddenByPostMatch: FD
            } = (0, SD.p)(["isUiHiddenByPostMatch"]), kD = JU(), [UD, xD] = (0, sD.useState)(!1), [dD, uD] = (0, sD.useState)(!1);
            !UD && DD && kD && xD(!0), !dD || UD && !FD ? UD && dD && !DD && xD(!1) : uD(!1);
            const pD = UD && !FD && !dD && !JD;
            return (0, sD.useEffect)((() => {
              if (!pD) return;
              const DD = setTimeout((() => {
                uD(!0)
              }), 1e4);
              return () => {
                clearTimeout(DD)
              }
            }), [pD]), UD
          }(jJ, dD),
          eJ = pD && XD && null !== (DD = null === (JD = (0, wJ.g)()) || void 0 === JD ? void 0 : JD.getBoundButton("menuConfirm")) && void 0 !== DD ? DD : null,
          yJ = (DD, JD) => UD("respawnPage:actionInSeconds", {
            action: DD,
            seconds: JD
          }),
          hJ = DD => JJ ? DD : yJ(DD, iD.current),
          rJ = DD => {
            const JD = KD.current;
            return (0, zD.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": JD > 0 ? yJ(DD, JD) : DD,
              children: (0, zD.jsx)("span", {
                children: hJ(DD)
              })
            })
          },
          GJ = (0, zD.jsxs)(zD.Fragment, {
            children: [null === eJ && (mD.current ? UD("respawnPage:pressAnywhereToContinue") : JJ ? UD("respawnPage:respawning") : hJ(UD("general:respawn"))), null !== eJ && (0, zD.jsx)(ws.b, {
              text: UD("controller:screensPressToContinue", {
                button: ws.d
              }),
              glyph: eJ,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, zD.jsx)(qs.d, {
          showing: jD,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, zD.jsx)(Ts.c, {
            show: jD || zJ,
            className: xD()({
              RespawnFramingPostMatch: zJ,
              RespawnBannerTail: zJ && !kJ,
              RespawnOverGameResults: sJ
            }),
            "data-holds-camera-keeper": "",
            children: (0, zD.jsxs)(Is.d, {
              close: () => {
                tD(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: ED.current || dD ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, Ms.is99NightsCrazyGamesBundle)() && (0, zD.jsx)(Vs.e, {
                onClick: Ks.h,
                children: UD("homePage:backToGames")
              }), (0, zD.jsxs)("div", {
                className: "RespawnContainer",
                onClick: OD,
                children: [(0, zD.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, zD.jsx)("div", {
                    ref: vD,
                    className: "RespawnSideSquareBannerDiv",
                    children: FD[0] > 925 && (0, As.k)() && (0, zD.jsx)(Zs.c, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: vD
                      },
                      showing: jJ,
                      keepsAd: tJ,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, zD.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, zD.jsxs)(Cs.e, {
                      level: 3,
                      surface: "page",
                      className: xD()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: pD
                      }),
                      children: [ED.current && (null === nD || void 0 === nD ? void 0 : nD({
                        secondsLeft: iD.current,
                        totalSeconds: KD.current,
                        alive: mD.current,
                        showing: jD,
                        status: GJ
                      })), ED.current && !nD && (0, zD.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, zD.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, zD.jsx)(MD.e, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), UD("respawnPage:youDied")]
                        }), (0, zD.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: GJ
                        }), FJ && (0, zD.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: FJ
                        })]
                      }), !ED.current && (BJ = (0, zD.jsxs)(zD.Fragment, {
                        children: [(0, zD.jsxs)("div", {
                          className: xD()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !DJ
                          }),
                          children: [VD && (0, zD.jsx)(Vs.q, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: cD,
                            disabled: !JJ || !HD,
                            touchPressOn: "pointerup",
                            children: rJ(UD("respawnPage:playAgain"))
                          }), bD && (0, zD.jsx)(Vs.h, {
                            className: "RespawnPageButton",
                            onClick: AD,
                            padDefaultFocus: !VD,
                            padBack: "sessionBasedGame:stayInLobby" === CD,
                            disabled: !JJ || !HD,
                            touchPressOn: "pointerup",
                            children: rJ(UD(CD))
                          }), !(0, Ms.is99NightsCrazyGamesBundle)() && (0, zD.jsx)(Vs.S, {
                            className: "RespawnPageButton",
                            onClick: Ks.h,
                            disabled: !JJ || !HD,
                            touchPressOn: "pointerup",
                            children: rJ(UD("respawnPage:exitGame"))
                          })]
                        }), DJ && (0, zD.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, zD.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: UD("respawnPage:orTry")
                          }), (0, zD.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: DJ.map((DD => (0, zD.jsx)(Ys.h, {
                              source: {
                                type: "game",
                                gameNameWithVariation: DD
                              },
                              disabled: !JJ || !HD,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, SD.m)("inGameReplay"), kD((0, cs.c)(DD))
                              }
                            }, DD)))
                          })]
                        })]
                      }), ID ? ID(BJ, jD) : BJ), jD && (0, zD.jsx)(Qs, {})]
                    })
                  }), (0, zD.jsx)("div", {
                    ref: PD,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, zD.jsx)("div", {
                  ref: gD,
                  className: "RespawnBottom",
                  children: (0, As.k)() && (0, zD.jsx)(Zs.c, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: gD
                    },
                    showing: jJ,
                    keepsAd: tJ,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var BJ
      }));

    function UU(DD) {
      let {
        children: JD
      } = DD;
      return (0, QD.h)("connectedGame", (DD => DD.replay)) ? null : (0, sD.createElement)(sD.Fragment, null, JD)
    }
    var xU = FD(39018),
      dU = FD(4693),
      uU = FD(42131),
      pU = FD(42138),
      zU = FD(4108),
      jU = FD(42140),
      tU = FD(6797);

    function eU(DD) {
      let {
        view: JD
      } = DD;
      const FD = (0, QD.l)("players"),
        kD = JD.advanced,
        [UD, dD] = (0, sD.useState)((() => new Set)),
        uD = JD.groups.flatMap((DD => DD.rows)),
        jD = (0, sD.useRef)(null),
        {
          after: tD
        } = (0, tU.f)(jD, "x");
      return (0, zD.jsx)("div", {
        ref: jD,
        className: xD()("PostMatchAdvanced", {
          MoreRight: tD
        }),
        children: (0, zD.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, zD.jsx)("thead", {
            children: (0, zD.jsxs)("tr", {
              children: [(0, zD.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), uD.map((DD => {
                var JD;
                const kD = (0, uU.m)(DD, FD.byId);
                return (0, zD.jsxs)("th", {
                  className: xD()("PostMatchAdvancedPlayer", {
                    IsLocal: DD.isLocal,
                    Left: !0 === DD.left
                  }),
                  style: {
                    "--teamColour": null !== (JD = DD.colour) && void 0 !== JD ? JD : void 0
                  },
                  children: [(0, zD.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: kD && (0, zD.jsx)(zU.b, {
                      cosmetics: kD
                    })
                  }), (0, zD.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: DD.name
                  }), (0, zD.jsx)(pU.d, {
                    row: DD
                  }), (0, zD.jsx)(pU.h, {
                    row: DD
                  })]
                }, DD.index)
              }))]
            })
          }), (0, zD.jsx)("tbody", {
            children: kD.map((DD => {
              const JD = UD.has(DD.key);
              return (0, zD.jsxs)(sD.Fragment, {
                children: [(0, zD.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, zD.jsx)("th", {
                    colSpan: uD.length + 1,
                    children: (0, zD.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !JD,
                      onClick: () => {
                        const FD = new Set(UD);
                        JD ? FD.delete(DD.key) : FD.add(DD.key), dD(FD)
                      },
                      children: [(0, zD.jsx)(MD.e, {
                        name: "angle-down",
                        className: xD()("PostMatchAdvancedChevron", {
                          Folded: JD
                        })
                      }), (0, zD.jsx)(pD.d, {
                        text: DD.label
                      })]
                    })
                  })
                }), !JD && DD.columns.map((DD => (0, zD.jsxs)("tr", {
                  children: [(0, zD.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, zD.jsx)(jU.e, {
                      column: DD
                    })
                  }), uD.map((JD => {
                    var FD;
                    return (0, zD.jsx)("td", {
                      className: xD()({
                        IsLocal: JD.isLocal,
                        Left: !0 === JD.left
                      }),
                      children: (null !== (FD = JD.stats[DD.key]) && void 0 !== FD ? FD : 0).toLocaleString()
                    }, JD.index)
                  }))]
                }, DD.key)))]
              }, DD.key)
            }))
          })]
        })
      })
    }
    var yU = FD(42142),
      hU = FD(39064);
    const rU = (0, sD.lazy)((() => (0, dU.b)(Promise.all([FD.e(319), FD.e(318)]).then((() => FD(55410))), (DD => DD.PostMatchWinners)))),
      GU = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      BU = (0, sD.memo)((function() {
        var DD;
        const JD = (0, fD.n)("postMatchReport"),
          FD = (0, xU.b)(),
          kD = !0 === (0, DU.g)() && !FD,
          [UD, xD] = (0, sD.useState)(null),
          {
            isUiHidden: dD
          } = (0, SD.p)(["isUiHidden"]),
          uD = null !== JD && kD && UD !== JD.matchKey && !dD,
          pD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.matchKey) && void 0 !== DD ? DD : null,
          jD = (0, sD.useRef)({
            key: null,
            at: 0
          });
        return null !== pD && jD.current.key !== pD && (jD.current = {
          key: pD,
          at: performance.now()
        }), (0, sD.useEffect)((() => {
          null === pD ? (0, DU.f)() : (0, DU.d)(pD)
        }), [pD]), (0, hU.l)(uD), (0, hU.c)(uD), (0, zD.jsx)(qs.d, {
          showing: uD,
          globallyUniqueKey: "PostMatchScreen",
          children: uD && null !== JD && (0, zD.jsx)(LU, {
            Bj: JD,
            arrivedAt: jD.current.at,
            close: () => {
              xD(JD.matchKey)
            }
          }, JD.matchKey)
        })
      }));

    function LU(DD) {
      let {
        Bj: JD,
        arrivedAt: FD,
        close: kD
      } = DD;
      const UD = (0, QD.l)("players"),
        dD = (0, sD.useMemo)((() => {
          var DD;
          return (0, uU.f)(JD, null !== (DD = UD.localId) && void 0 !== DD ? DD : null)
        }), [JD, UD.localId]),
        uD = (0, yU.f)(FD + 1e3 * JD.secsUntilLobby),
        [pD] = (0, sD.useState)((() => performance.now())),
        jD = (0, hU.j)(pD),
        [tD, eD] = (0, sD.useState)(!1),
        yD = dD.advanced.length > 0,
        hD = JU(),
        rD = function() {
          const [DD] = (0, ZD.b)();
          return DD > 925
        }(),
        {
          isTouchScreen: GD
        } = (0, SD.p)(["isTouchScreen"]),
        BD = dD.winners.length > 0 && !tD;
      return (0, zD.jsx)(Is.d, {
        close: kD,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: xD()("PostMatchScreen", `Result-${dD.result}`, {
          WithBanners: hD,
          WithSideBanner: hD && rD,
          TouchScreen: GD
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, zD.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, zD.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, zD.jsx)(fU, {
              view: dD
            }), BD && (0, zD.jsx)(sD.Suspense, {
              fallback: null,
              children: (0, zD.jsx)(rU, {
                view: dD
              })
            }), (0, zD.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: [(0, zD.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: (0, zD.jsx)(SU, {
                  seconds: uD
                })
              }), (0, zD.jsx)(qU, {
                enabled: jD,
                close: kD,
                advancedToggle: yD ? {
                  open: tD,
                  toggle: () => {
                    eD(!tD)
                  }
                } : null
              })]
            })]
          }), (0, zD.jsxs)("div", {
            className: "PostMatchBody",
            children: [tD && (0, zD.jsx)(eU, {
              view: dD
            }), !tD && JD.columns.length > 0 && (0, zD.jsx)(pU.j, {
              view: dD
            })]
          })]
        })
      })
    }

    function SU(DD) {
      let {
        seconds: JD
      } = DD;
      const {
        t: FD
      } = (0, qD.I)();
      return (0, zD.jsx)(zD.Fragment, {
        children: FD("postMatch:nextGameIn", {
          seconds: String(JD)
        })
      })
    }

    function fU(DD) {
      var JD;
      let {
        view: FD
      } = DD;
      const {
        t: kD
      } = (0, qD.I)(), {
        Bj: sD,
        result: UD
      } = FD, xD = FD.winningGroup;
      return (0, zD.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, zD.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: kD(GU[UD])
        }), (0, zD.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== sD.headline && (0, zD.jsx)(pD.d, {
            text: sD.headline
          }), null === sD.headline && void 0 !== xD && (0, zD.jsxs)("span", {
            children: [(0, zD.jsx)(pU.k, {
              Bj: sD,
              group: xD
            }), " ", kD(void 0 === (null === (JD = sD.teamLabels) || void 0 === JD ? void 0 : JD[xD.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === sD.headline && void 0 === xD && !sD.teams && (0, zD.jsx)(nU, {
            view: FD
          })]
        })]
      })
    }

    function nU(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD
      } = (0, qD.I)(), {
        local: kD
      } = JD, sD = JD.rows.filter((DD => !0 !== DD.left)), UD = sD.find((DD => DD.won)), xD = sD.filter((DD => !DD.isLocal));
      if (null !== kD && kD.won) {
        var dD, uD;
        if (2 === sD.length) return (0, zD.jsx)("span", {
          children: FD("postMatch:youBeat", {
            name: null !== (dD = null === (uD = xD[0]) || void 0 === uD ? void 0 : uD.name) && void 0 !== dD ? dD : ""
          })
        });
        if (sD.length < 2) return null
      }
      return null !== kD && sD.length > 2 && (0, uU.j)(JD.Bj) ? (0, zD.jsxs)("span", {
        children: [FD("postMatch:yourPlace", {
          place: String((0, uU.k)(kD)),
          count: String(JD.rows.length)
        }), !kD.won && void 0 !== UD && ` \xb7 ${FD("postMatch:playerWins",{name:UD.name})}`]
      }) : void 0 !== UD ? (0, zD.jsx)("span", {
        children: FD("postMatch:playerWins", {
          name: UD.name
        })
      }) : null
    }

    function qU(DD) {
      let {
        enabled: JD,
        close: FD,
        advancedToggle: kD
      } = DD;
      const {
        t: sD
      } = (0, qD.I)(), UD = (0, FU.e)(), xD = (0, fD.n)("usePlayAgainButton");
      return (0, zD.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== kD && (0, zD.jsxs)(Vs.l, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: kD.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: kD.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, zD.jsx)(MD.e, {
            name: kD.open ? "arrow-left" : "list"
          }), " ", sD(kD.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), (0, zD.jsx)(Vs.h, {
          className: "PostMatchAction",
          onClick: FD,
          analyticsClick: {
            id: "post_match.stay"
          },
          padDefaultFocus: !xD,
          padBack: !0,
          disabled: !JD,
          touchPressOn: "pointerup",
          children: sD("sessionBasedGame:stayInLobby")
        }), xD && (0, zD.jsx)(Vs.q, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: {
            id: "post_match.play_again"
          },
          onClick: UD,
          disabled: !JD,
          touchPressOn: "pointerup",
          children: sD("respawnPage:playAgain")
        })]
      })
    }
    var IU = FD(39011),
      cU = FD(42150);
    const CU = [{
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
      ZU = [{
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
      VU = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      bU = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      TU = (0, sD.memo)((function() {
        const DD = (0, sD.useRef)(null),
          JD = (0, sD.useRef)(null);

        function FD(FD) {
          var kD;
          let {
            cF: sD,
            screenPos: UD
          } = FD;
          const xD = DD.current;
          null === (kD = JD.current) || void 0 === kD || kD.cancel(), xD.classList.remove("HitmarkerCrit"), UD ? (xD.style.left = `${UD.x}%`, xD.style.top = `${UD.y}%`) : (xD.style.left = "50%", xD.style.top = "50%"), xD.style.rotate = 16 * (Math.random() - .5) + "deg", sD && xD.classList.add("HitmarkerCrit");
          const dD = xD.animate(sD ? ZU : CU, sD ? bU : VU);
          JD.current = dD, dD.onfinish = () => {
            xD.classList.remove("HitmarkerCrit")
          }
        }
        return (0, uD.f)("localGunHitmarker", (DD => {
          let {
            cF: JD
          } = DD;
          FD({
            cF: JD
          })
        })), (0, uD.f)("yourAttackHit", (DD => {
          let {
            cF: JD,
            screenPos: kD
          } = DD;
          FD({
            cF: JD,
            screenPos: SD.e.get("isTouchScreen") ? kD : void 0
          })
        })), (0, uD.f)("sendHitmarker", (DD => {
          let {
            cF: JD,
            screenPos: kD
          } = DD;
          FD({
            cF: JD,
            screenPos: kD
          })
        })), (0, zD.jsxs)("div", {
          ref: DD,
          className: "Hitmarker",
          children: [(0, zD.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, zD.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, zD.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, zD.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var iU = FD(11944);

    function mU() {
      const DD = (0, sD.useRef)(!0);
      return (0, uD.f)("localBlockMined", (() => {
        lF.f.play("blockMined")
      })), (0, uD.f)("yourAttackHit", (0, iU.l)((() => {
        lF.f.play("hitLanded")
      }))), (0, uD.f)("localGunHitmarker", (() => {
        lF.f.play("hitLanded")
      })), (0, uD.f)("damagedByOtherPlayer", (0, iU.l)((() => {
        lF.f.play("damageTaken")
      }))), (0, QD.e)("localPlayerAliveSet", (JD => {
        !JD && DD.current && lF.f.play("death"), DD.current = JD
      })), null
    }
    var KU = FD(4208),
      EU = FD.n(KU),
      YU = FD(2779),
      MU = FD(2765),
      NU = FD(6027),
      aU = FD(38742),
      RU = FD(39071);
    const HU = PD.Ld ? 7e7 : 7e3,
      oU = EU()("#ffffff").alpha(.5).string();

    function gU(DD) {
      const JD = (0, NU.e)(DD);
      return void 0 !== JD && "Gun" === (0, aU.itemTypeOf)(JD)
    }

    function vU(DD) {
      if (!DD) return console.error(`Killfeed colour was ${DD}`), null;
      try {
        return EU()(DD)
      } catch {
        return console.warn(`Killfeed colour ${DD} is not a colour`), null
      }
    }

    function PU(DD) {
      return (0, iU.e)(DD.id, (() => DD.local))
    }
    const lU = "MeasuringRows",
      OU = "OverTouchKeys";
    const QU = (0, sD.memo)((function() {
      const {
        t: DD
      } = (0, qD.I)(), JD = (0, sD.useRef)([]), FD = (0, RD.d)(), [kD, UD] = (0, sD.useState)(null), dD = function(DD) {
        const [JD, FD] = (0, sD.useState)(0), kD = (0, sD.useCallback)((DD => {
          const JD = () => {
              var JD, kD, sD, UD;
              DD.classList.add(lU);
              const xD = [...DD.querySelectorAll(":scope > .IndividualKillWrapper")].map((DD => DD.getBoundingClientRect()));
              DD.classList.remove(lU);
              const dD = null !== (JD = null === (kD = xD[0]) || void 0 === kD ? void 0 : kD.top) && void 0 !== JD ? JD : 0,
                uD = null !== (sD = null === (UD = xD.at(-1)) || void 0 === UD ? void 0 : UD.bottom) && void 0 !== sD ? sD : 0,
                pD = [];
              let zD = 1 / 0,
                jD = -1 / 0;
              for (let DD = xD.length - 1; DD >= 0; DD--) zD = Math.min(zD, xD[DD].left), jD = Math.max(jD, xD[DD].right), pD[DD] = {
                left: zD,
                right: jD
              };
              let tD = 0;
              for (; tD < xD.length;) {
                const DD = (0, hJ.m)(pD[tD].left, pD[tD].right, dD);
                if (null === DD || uD - (xD[tD].top - dD) <= DD - hJ.h) break;
                tD++
              }
              FD(tD)
            },
            kD = document.querySelector(RU.f),
            sD = new ResizeObserver(JD);
          return kD && sD.observe(kD), JD(), {
            layout: JD,
            clear: () => {
              sD.disconnect(), FD(0)
            }
          }
        }), []), UD = (0, hJ.t)(DD, kD);
        return (0, sD.useLayoutEffect)((() => {
          UD()
        })), (0, uD.f)(RU.e, UD), JD
      }(kD);
      (0, uD.f)(UJ.h, FD), (0, QD.e)("kill", (function(kD) {
        var sD, UD, xD, dD, uD, pD, zD, jD, tD, eD;
        const {
          killer: hD,
          victim: rD,
          withItem: GD,
          killstreak: BD
        } = kD, LD = JD.current;
        if (LD.length >= 3) {
          const DD = LD.shift();
          clearTimeout(DD.timeout)
        }
        const SD = yD.gameBridge.latest("hiddenPlayerNames"),
          fD = (0, UJ.l)(),
          nD = vU(hD.colour),
          qD = vU(rD.colour),
          ID = {
            deadName: Ns(rD, DD),
            killerName: Ns(hD, DD),
            isFriend: {
              killer: (0, YU.g)(hD.realName, SD),
              dead: (0, YU.g)(rD.realName, SD)
            },
            withItem: GD,
            wasHeadshot: null !== hD.id && null !== rD.id && null !== (sD = null === fD || void 0 === fD || null === (UD = fD.headshot) || void 0 === UD ? void 0 : UD.call(fD, hD.id, rD.id)) && void 0 !== sD && sD,
            killstreakLabel: BD >= 2 && null !== (xD = null === fD || void 0 === fD || null === (dD = fD.streakLabel) || void 0 === dD ? void 0 : dD.call(fD, BD)) && void 0 !== xD ? xD : null,
            killstreak: BD,
            isLocal: PU(hD) || PU(rD),
            timeout: setTimeout((() => {
              LD.shift(), FD()
            }), HU),
            reactId: `${null!==(uD=hD.id)&&void 0!==uD?uD:hD.shownName}|${null!==(pD=rD.id)&&void 0!==pD?pD:rD.shownName}|${Date.now()}`,
            kill: kD,
            arrivedAt: performance.now(),
            killerBackground: null !== (zD = null === nD || void 0 === nD ? void 0 : nD.alpha(.5).string()) && void 0 !== zD ? zD : oU,
            deadBackground: null !== (jD = null === qD || void 0 === qD ? void 0 : qD.alpha(.5).string()) && void 0 !== jD ? jD : oU,
            killerColour: null !== (tD = null === nD || void 0 === nD ? void 0 : nD.string()) && void 0 !== tD ? tD : null,
            deadColour: null !== (eD = null === qD || void 0 === qD ? void 0 : qD.string()) && void 0 !== eD ? eD : null
          };
        LD.push(ID), FD()
      })), (0, sD.useEffect)((() => {
        const DD = JD.current;
        return () => {
          for (; DD.length > 0;) {
            const {
              timeout: JD
            } = DD.pop();
            clearTimeout(JD)
          }
        }
      }), []);
      const pD = (0, UJ.l)(),
        jD = new Set(JD.current.slice(0, dD).map((DD => {
          let {
            reactId: JD
          } = DD;
          return JD
        })));
      return (0, zD.jsx)("div", {
        ref: UD,
        className: "Killfeed",
        children: JD.current.map((DD => {
          var JD, FD, kD;
          let {
            kill: sD,
            arrivedAt: UD,
            deadName: dD,
            killerName: uD,
            withItem: tD,
            wasHeadshot: eD,
            killstreak: yD,
            killstreakLabel: hD,
            isLocal: rD,
            killerBackground: GD,
            deadBackground: BD,
            killerColour: LD,
            deadColour: SD,
            reactId: fD,
            isFriend: nD
          } = DD;
          const qD = null !== (JD = null === pD || void 0 === pD || null === (FD = pD.mark) || void 0 === FD ? void 0 : FD.call(pD, sD, UD)) && void 0 !== JD ? JD : null;
          return (0, zD.jsxs)(Cs.e, {
            level: 3,
            className: xD()("IndividualKillWrapper SmallTextLight", null === qD || void 0 === qD ? void 0 : qD.className, {
              Local: rD,
              [OU]: jD.has(fD)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${GD} calc(100% - 10rem), ${BD} 100%)`,
              "--killfeedKillerColour": null !== LD && void 0 !== LD ? LD : void 0,
              "--killfeedDeadColour": null !== SD && void 0 !== SD ? SD : void 0
            },
            children: [yD >= 2 && null === hD && (0, zD.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, PD.O)(yD)
            }), (0, zD.jsx)("div", {
              className: "KillfeedKillerName",
              children: uD
            }), nD.killer && (0, zD.jsx)(MU.e, {}), null !== hD && (0, zD.jsx)("div", {
              className: "KillfeedKillstreak",
              children: hD
            }), (0, zD.jsx)("div", {
              className: xD()("KillfeedItem", {
                Gun: gU(tD)
              }),
              children: (0, zD.jsx)(KD.c, {
                itemName: tD,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), eD ? (0, zD.jsx)(MD.e, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === qD || void 0 === qD ? void 0 : qD.tag) && (0, zD.jsx)("div", {
              className: "KillfeedTag",
              children: qD.tag
            }), (0, zD.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (kD = null === qD || void 0 === qD ? void 0 : qD.victimName) && void 0 !== kD ? kD : dD
            }), nD.dead && (0, zD.jsx)(MU.e, {})]
          }, fD)
        }))
      })
    }));
    var XU = FD(42159);
    const wU = [WU()];

    function WU() {
      return {
        source: null,
        direction: null,
        QjD: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function AU(DD) {
      return wU.find((JD => null !== JD.source && JD.source === DD))
    }

    function Dx(DD) {
      clearTimeout(DD.timeout), DD.source = null, DD.direction = null, DD.writtenAngle = null, DD.QjD && (DD.QjD.style.rotate = "")
    }
    const Jx = (0, sD.memo)((function() {
      const [, DD] = (0, sD.useReducer)((DD => DD + 1), 0);
      return (0, uD.f)("damagedByOtherPlayer", (JD => {
        let {
          UD: FD,
          direction: kD
        } = JD;
        const sD = FD || "nonDirectional",
          UD = function(DD) {
            var JD;
            const FD = null !== (JD = AU(DD)) && void 0 !== JD ? JD : wU.find((DD => null === DD.source));
            if (FD) return FD;
            const kD = {
              source: null,
              direction: null,
              QjD: null,
              timeout: void 0,
              writtenAngle: null
            };
            return wU.push(kD), kD
          }(sD);
        clearTimeout(UD.timeout), UD.source = sD, UD.direction = kD, UD.timeout = setTimeout((() => {
          Dx(UD), DD()
        }), 800), DD()
      })), (0, QD.e)("kill", (JD => {
        let {
          killer: FD,
          victim: kD
        } = JD;
        const sD = (0, iU.e)(FD.id, (() => FD.local)) && AU(kD.id);
        sD && (Dx(sD), DD())
      })), (0, sD.useEffect)((() => {
        const DD = (0, XU.d)("turnDamageIndicators", Fx);
        return () => {
          DD(), wU.forEach(Dx)
        }
      }), []), (0, zD.jsx)("div", {
        className: "DirectionalDamage",
        children: wU.map(((DD, JD) => (0, zD.jsx)("div", {
          ref: JD => {
            DD.QjD = JD
          },
          className: xD()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, eJ.B)(DD.direction),
            DamageIndicatorIdle: null === DD.source
          })
        }, JD)))
      })
    }));

    function Fx(DD) {
      for (const JD of wU) {
        if (null === JD.source || (0, eJ.B)(JD.direction)) continue;
        const FD = JD.direction - DD;
        FD !== JD.writtenAngle && (JD.writtenAngle = FD, JD.QjD.style.rotate = `${FD}rad`)
      }
    }
    var kx = FD(42161),
      sx = FD(38077);
    const Ux = 20 * Math.PI / 180,
      xx = new Map,
      dx = 25 * Math.PI / 180,
      ux = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        QjD: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let px = null,
      zx = null,
      jx = [];

    function tx(DD) {
      const JD = "combat" === DD.kind || "explosion" === DD.kind,
        FD = null !== zx && null !== DD.writtenAngle && function(DD, JD, FD, kD) {
          const sD = JD.width / 3.8,
            UD = (kD ? .7 : .35) * sD + 1,
            xD = (kD ? .175 : .1) * sD + 1,
            dD = JD.width / 2 - xD,
            uD = Math.sin(DD),
            pD = Math.cos(DD),
            zD = JD.left + JD.width / 2 + uD * dD,
            jD = JD.top + JD.height / 2 - pD * dD,
            tD = Math.abs(pD) * UD + Math.abs(uD) * xD,
            eD = Math.abs(uD) * UD + Math.abs(pD) * xD;
          return FD.some((DD => zD + tD > DD.left - 2 && zD - tD < DD.right + 2 && jD + eD > DD.top - 2 && jD - eD < DD.bottom + 2))
        }(DD.writtenAngle, zx, jx, JD);
      FD !== DD.away && DD.QjD && (DD.away = FD, DD.QjD.classList.toggle("SoundCueAway", FD))
    }
    let ex = 0;

    function yx(DD) {
      var JD;
      clearTimeout(DD.timeout), null === (JD = DD.fade) || void 0 === JD || JD.cancel(), DD.fade = null, DD.kind = null, DD.writtenAngle = null, DD.away = !1, DD.QjD && (DD.QjD.className = "SoundCue SoundCueIdle", DD.QjD.style.rotate = "")
    }

    function hx(DD, JD) {
      var FD, kD, sD;
      const UD = performance.now();
      if (Math.abs((0, kx.t)(ex, JD)) < Ux || UD - (null !== (FD = xx.get(DD)) && void 0 !== FD ? FD : -1 / 0) < 250) return;
      xx.set(DD, UD), null === (kD = px) || void 0 === kD || kD();
      const xD = function(DD, JD) {
          const FD = ux.find((FD => FD.kind === DD && Math.abs((0, kx.t)(FD.direction, JD)) < dx));
          if (FD) return FD;
          return ux.find((DD => null === DD.kind)) || ux.reduce(((DD, JD) => JD.shownAt < DD.shownAt ? JD : DD))
        }(DD, JD),
        dD = xD.QjD;
      dD && (clearTimeout(xD.timeout), null === (sD = xD.fade) || void 0 === sD || sD.cancel(), xD.kind = DD, xD.direction = JD, xD.shownAt = UD, dD.className = `SoundCue SoundCue-${DD}`, xD.away = !1, rx(xD, ex), tx(xD), xD.fade = dD.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), xD.timeout = setTimeout((() => {
        yx(xD)
      }), 1200))
    }

    function rx(DD, JD) {
      const FD = DD.direction - JD;
      FD !== DD.writtenAngle && DD.QjD && (DD.writtenAngle = FD, DD.QjD.style.rotate = `${FD}rad`, tx(DD))
    }

    function Gx(DD) {
      ex = DD;
      for (const JD of ux) null !== JD.kind && rx(JD, DD)
    }
    const Bx = (0, sD.memo)((function() {
        const DD = (0, sD.useRef)(null);
        return (0, sD.useEffect)((() => {
          const JD = DD.current,
            FD = () => {
              const {
                anywhere: DD,
                boxes: FD
              } = (0, us.d)();
              JD.classList.toggle("SoundDirectionsHidden", DD), zx = JD.getBoundingClientRect(), jx = FD;
              for (const JD of ux) tx(JD)
            };
          let kD = 0;
          const sD = () => {
            cancelAnimationFrame(kD), kD = requestAnimationFrame((() => {
              kD = requestAnimationFrame(FD)
            }))
          };
          FD(), px = FD, window.addEventListener("resize", sD);
          const UD = (0, us.h)(FD),
            xD = new ResizeObserver(FD);
          return xD.observe(JD), () => {
            xD.disconnect(), UD(), window.removeEventListener("resize", sD), cancelAnimationFrame(kD), px = null, zx = null, jx = []
          }
        }), []), (0, sD.useEffect)((() => {
          const DD = (0, XU.d)("turnSoundCues", Gx),
            JD = (0, sx.d)(hx);
          return () => {
            JD(), DD(), ux.forEach(yx), xx.clear()
          }
        }), []), (0, zD.jsx)("div", {
          ref: DD,
          className: "SoundDirections",
          children: ux.map(((DD, JD) => (0, zD.jsx)("div", {
            ref: JD => {
              DD.QjD = JD
            },
            className: "SoundCue SoundCueIdle"
          }, JD)))
        })
      })),
      Lx = (0, sD.memo)((function() {
        const {
          clientEscMenuOptions: DD
        } = (0, SD.p)(["clientEscMenuOptions"]);
        return DD.showSoundDirections ? (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)(Bx, {}), (0, zD.jsx)(Sx, {})]
        }) : null
      })),
      Sx = (0, sD.memo)((function() {
        const [DD, JD] = (0, sD.useState)((() => {
          var DD;
          return null === (DD = yD.gameBridge.latest("localPlayerAlive")) || void 0 === DD || DD
        }));
        return (0, QD.e)("localPlayerAliveSet", JD), (0, us.e)(!DD), null
      }));
    var fx = FD(41267);
    const nx = (0, sD.memo)((function() {
      const {
        clientEscMenuOptions: DD
      } = (0, SD.p)(["clientEscMenuOptions"]), JD = DD.showTeamSymbols;
      return (0, sD.useEffect)((() => {
        (0, fx.c)(JD)
      }), [JD]), null
    }));
    var qx = FD(42170),
      Ix = FD(1578);
    const cx = {},
      Cx = (0, sD.memo)((function() {
        const DD = (0, sD.useRef)({}),
          [, JD] = (0, sD.useReducer)((DD => DD + 1), 0);
        (0, uD.f)("setDirectionArrow", (FD => {
          let {
            id: kD,
            position: sD,
            style: UD,
            text: xD,
            ZD: dD
          } = FD;
          const uD = DD.current,
            pD = UD || cx,
            zD = xD,
            jD = uD[kD];
          if (!jD) return uD[kD] = {
            position: sD,
            style: pD,
            text: zD,
            shouldShowDistance: dD,
            QjD: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void JD();
          const tD = !zs()(jD.style, pD) || !zs()(jD.text, zD) || jD.shouldShowDistance !== dD;
          jD.position = sD, jD.style = pD, jD.text = zD, jD.shouldShowDistance = dD, tD && JD()
        })), (0, uD.f)("clearDirectionArrow", (FD => {
          let {
            id: kD
          } = FD;
          const sD = DD.current;
          if (null === kD)
            for (const DD in sD) delete sD[DD];
          else delete sD[kD];
          JD()
        })), (0, sD.useEffect)((() => {
          const JD = DD.current,
            FD = (0, Ix.R)((() => {
              ! function(DD) {
                const JD = yD.gameBridge.lookup("localPos", null),
                  FD = yJ.e - Zx,
                  kD = (0, yJ.o)() - Zx;
                for (const sD in DD) {
                  const UD = DD[sD];
                  if (!UD.QjD) continue;
                  const xD = yD.gameBridge.lookup("screenPos", UD.position),
                    dD = xD.x - 50,
                    uD = xD.y - 50;
                  xD.x === UD.lastScreenX && xD.y === UD.lastScreenY || (UD.lastScreenX = xD.x, UD.lastScreenY = xD.y, UD.QjD.style.translate = `${xD.x}vw ${xD.y}vh`, UD.chevronElement && (UD.chevronElement.style.rotate = `${PD.d.fastATan2(uD,dD)}rad`));
                  const pD = Math.abs(dD) < FD && Math.abs(uD) < kD;
                  if (pD !== UD.onScreen && (UD.onScreen = pD, UD.QjD.classList.toggle("DirectionArrowOnScreen", pD)), UD.shouldShowDistance && UD.distanceElement) {
                    const DD = UD.position[0] - JD[0],
                      FD = UD.position[1] - JD[1],
                      kD = UD.position[2] - JD[2],
                      sD = Math.round(Math.sqrt(DD * DD + FD * FD + kD * kD));
                    (-1 === UD.lastRenderedDist || (0, qx.d)(sD, UD.lastRenderedDist, UD.lastDistUpdateTime)) && (UD.distanceElement.textContent = `${sD}m`, UD.lastRenderedDist = sD, UD.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(JD)
            }));
          return () => {
            FD();
            for (const DD in JD) delete JD[DD]
          }
        }), []);
        const FD = DD.current;
        return (0, zD.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(FD).map((DD => {
            var JD;
            let [kD, sD] = DD;
            const UD = null !== (JD = (0, lD.ec)(sD.style)) && void 0 !== JD ? JD : "#ffffff";
            return (0, zD.jsxs)("div", {
              ref: DD => {
                FD[kD] && (FD[kD].QjD = DD)
              },
              className: "DirectionArrow",
              style: {
                fontSize: sD.style.fontSize,
                opacity: sD.style.opacity
              },
              children: [(0, zD.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: DD => {
                  FD[kD] && (FD[kD].chevronElement = DD)
                },
                children: [(0, zD.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, zD.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, zD.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, zD.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, zD.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: UD
                    }
                  }), (0, zD.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: UD
                    }
                  })]
                })]
              }), (0, zD.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: UD,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${UD}`
                }
              }), sD.text && (0, zD.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: UD,
                  fontWeight: sD.style.fontWeight,
                  fontStyle: sD.style.fontStyle
                },
                children: (0, zD.jsx)(pD.d, {
                  text: sD.text
                })
              }), sD.shouldShowDistance && (0, zD.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: DD => {
                  FD[kD] && (FD[kD].distanceElement = DD)
                },
                style: {
                  color: UD,
                  fontWeight: sD.style.fontWeight,
                  fontStyle: sD.style.fontStyle
                }
              })]
            }, kD)
          }))
        })
      })),
      Zx = .5;
    const Vx = (0, sD.memo)((function(DD) {
        let {
          isTouchScreen: JD
        } = DD;
        return (0, zD.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, zD.jsx)(mx, {}), JD && (0, zD.jsx)(vk, {})]
        })
      })),
      bx = {
        readyForNext: 0,
        running: 1
      },
      Tx = 50;

    function ix(DD) {
      console.assert(DD.state.current === bx.readyForNext);
      const JD = DD.queue.current,
        FD = DD.foreground.current;
      if (JD.length > 0 && FD) {
        const {
          toFraction: kD,
          toDuration: sD
        } = JD.shift();
        DD.state.current = bx.running, FD.style.transition = `transform ${Math.max(sD-Tx,0)}ms linear`, FD.classList.remove("Complete"), DD.timeout.current = setTimeout((() => {
          FD.style.transform = `scaleX(${kD})`, DD.timeout.current = setTimeout((() => {
            1 === kD && FD.classList.add("Complete"), DD.state.current = bx.readyForNext, ix(DD)
          }), Math.max(sD - Tx, 0))
        }), Tx)
      }
    }

    function mx() {
      const DD = (0, sD.useRef)([]),
        JD = (0, sD.useRef)(bx.readyForNext),
        FD = (0, sD.useRef)(void 0),
        kD = (0, sD.useRef)(null),
        UD = (0, sD.useRef)({
          queue: DD,
          state: JD,
          timeout: FD,
          foreground: kD
        }),
        xD = (0, fD.i)("showProgressBar");
      if ((0, sD.useLayoutEffect)((() => (xD && JD.current === bx.readyForNext && ix(UD.current), () => {
          JD.current = bx.readyForNext, clearTimeout(FD.current), xD && (DD.current.length = 0)
        })), [xD]), (0, sD.useEffect)((() => (0, iU.n)((() => {
          clearTimeout(FD.current), JD.current = bx.readyForNext, DD.current.length = 0;
          const sD = kD.current;
          sD && (sD.style.transition = "none", sD.style.transform = "scaleX(0)", sD.classList.remove("Complete"))
        }))), []), (0, uD.f)("progressBarUpdate", (FD => {
          let {
            toFraction: kD,
            toDuration: sD
          } = FD;
          DD.current.push({
            toFraction: kD,
            toDuration: sD
          }), JD.current === bx.readyForNext && ix(UD.current)
        })), !xD) return null;
      return (0, zD.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, zD.jsx)("div", {
          className: "ProgressBarForeground",
          ref: kD,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var Kx = FD(1331),
      Ex = FD(4252);
    const Yx = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Mx(DD) {
      const JD = document.documentElement;
      return {
        classes: AF.A.map(BJ.C).filter((DD => JD.classList.contains(DD))),
        gone: Kx.b ? [] : [...DD.querySelectorAll(`.TopRightTrayToggle.${Ex.k}`)]
      }
    }

    function Nx(DD) {
      let {
        classes: JD,
        gone: FD
      } = DD;
      return JD.length > 0 || FD.length > 0
    }

    function ax(DD) {
      let {
        classes: JD,
        gone: FD
      } = DD;
      const kD = document.documentElement;
      kD.classList.remove(...JD);
      for (const sD of FD) sD.style.display = "block";
      return () => {
        kD.classList.add(...JD);
        for (const DD of FD) DD.style.display = ""
      }
    }

    function Rx(DD) {
      const {
        isTouchScreen: JD
      } = (0, SD.p)(["isTouchScreen"]);
      (0, sD.useLayoutEffect)((() => {
        if (!JD) return;
        const FD = DD.current,
          kD = document.querySelector(`.${RU.q}`),
          sD = DD => {
            const JD = () => {
              const JD = DD.querySelector(Ex.g),
                kD = Mx(DD);
              JD && function(DD, JD) {
                (0, Ex.I)(DD, Nx(JD), (() => ax(JD)))
              }(JD, kD);
              const sD = `${Math.floor(function(DD,JD,FD){const kD=document.documentElement,sD=kD.classList.contains((0,BJ.I)("menu")),UD=kD.style.getPropertyValue((0,BJ.Q)("menu"));if(!sD&&""===UD)return DD.getBoundingClientRect().left;const xD=JD?(0,Ex.r)(JD):()=>{},dD=ax(FD);kD.classList.remove((0,BJ.I)("menu")),kD.style.removeProperty((0,BJ.Q)("menu"));const uD=DD.getBoundingClientRect().left;return dD(),xD(),sD&&kD.classList.add((0,BJ.I)("menu")),""!==UD&&kD.style.setProperty((0,BJ.Q)("menu"),UD),uD}(DD,JD,kD)-FD.getBoundingClientRect().left-4)}px`;
              FD.style.getPropertyValue("--InGameHeaderMaxWidth") !== sD && FD.style.setProperty("--InGameHeaderMaxWidth", sD)
            };
            JD();
            const sD = new ResizeObserver(JD);
            sD.observe(DD), sD.observe(kD), window.addEventListener("resize", JD);
            const UD = () => Yx.map((DD => document.documentElement.style.getPropertyValue(DD))).join();
            let xD = UD();
            const dD = new MutationObserver((() => {
              const DD = UD();
              DD !== xD && (xD = DD, JD())
            }));
            dD.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const uD = (0, eD.j)(BJ.e, JD),
              pD = new MutationObserver((() => {
                (function(DD) {
                  if (Nx(Mx(DD))) return !0;
                  const JD = DD.querySelector(Ex.g);
                  return null !== JD && (0, Ex.v)(JD)
                })(DD) && JD()
              }));
            return pD.observe(DD, {
              childList: !0,
              subtree: !0
            }), () => {
              sD.disconnect(), dD.disconnect(), pD.disconnect(), uD(), window.removeEventListener("resize", JD);
              const FD = DD.querySelector(Ex.g);
              FD && (0, Ex.r)(FD)
            }
          },
          UD = () => kD.querySelector(".TopRightIconsContainer"),
          xD = UD();
        let dD;
        if (xD) dD = sD(xD);
        else {
          const DD = new MutationObserver((() => {
            const JD = UD();
            JD && (DD.disconnect(), dD = sD(JD))
          }));
          DD.observe(kD, {
            childList: !0,
            subtree: !0
          }), dD = () => {
            DD.disconnect()
          }
        }
        return () => {
          dD(), FD.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [JD, DD])
    }
    var Hx = FD(3255),
      ox = FD(6397),
      gx = FD(1927),
      vx = FD(2100),
      Px = FD(2114),
      lx = FD(1393),
      Ox = FD(3213),
      Qx = FD(1755);
    const Xx = 2e4,
      wx = 6e5,
      Wx = new Set;

    function Ax() {
      const {
        gameEntrySource: DD,
        loadingOverlayVisible: JD
      } = (0, SD.p)(["gameEntrySource", "loadingOverlayVisible"]), FD = (0, QD.h)("connectedGame", (DD => (0, Ox.d)(DD) ? DD.lobbyName : null)), kD = (0, QD.l)("localPlayerAlive"), UD = (0, QD.h)("players", (DD => null !== DD.localId && void 0 !== DD.byId[DD.localId])), [xD, dD] = (0, sD.useState)(null);
      return !JD && kD && UD && null !== FD && xD !== FD && dD(FD), (0, sD.useEffect)((() => {
        if (!(0, Ox.f)(DD) || null === xD || xD !== FD || Wx.has(xD)) return;
        const JD = setTimeout((() => {
          Wx.add(xD), async function(DD) {
            const JD = await lx.userContextManager.getCurrentUserContext();
            let FD;
            try {
              FD = (await gx.b.getWorldOwnerFriendOffer(JD)).owner
            } catch (sD) {
              return void console.warn("Couldn't ask who owns this world", sD)
            }
            if (!FD || (0, Ox.k)(FD.name, Date.now())) return;
            const kD = FD;
            ! function(DD, JD) {
              const FD = Date.now() + wx;
              let kD = Date.now(),
                sD = 0;
              const UD = () => {
                const xD = Date.now(),
                  dD = yD.gameBridge.latest("connectedGame");
                dD.lobbyName !== DD || xD > FD || (null === dD.websocketUrl ? kD = 1 / 0 : kD === 1 / 0 && !SD.e.get("loadingOverlayVisible") && yD.gameBridge.latest("localPlayerAlive") && (kD = xD + Xx), sD = xD < kD || !yD.gameBridge.latest("localPlayerAlive") || SD.e.get("isUiHidden") || SD.e.get("isUiHiddenByCamera") || (0, VD.isTypingInInput)() || SD.e.get("loadingOverlayVisible") || (0, jF.t)() || (0, Hx.i)() || (0, Qx.i)() ? 0 : sD + 1, sD >= 2 ? JD() : setTimeout(UD, 500))
              };
              UD()
            }(DD, (() => {
              (0, Ox.c)(vx.c.getSocialState().friends, kD.name) || ((0, Ox.j)(kD.name, Date.now()), Px.h.showWorldOwnerOffer(kD), (0, mk.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(xD).catch((DD => {
            console.error("Failed to offer the world's owner as a friend", DD)
          }))
        }), Xx);
        return () => {
          clearTimeout(JD)
        }
      }), [DD, xD, FD]), null
    }
    FD(3929);
    var Dd = FD(84),
      Jd = FD(916),
      Fd = FD(2961),
      kd = FD(42173),
      sd = FD(4398),
      Ud = FD(3234),
      xd = FD(3926),
      dd = FD(6455);
    const ud = "dailyDropInGameAnnounced";

    function pd(DD) {
      const JD = Jd.e.save_prompt_where_v1;
      return DD.signIn && ("hud_chip" === JD || "exit_sheet" === JD) && (0, Fd.e)("signIn")
    }

    function zd() {
      const {
        userContext: DD
      } = (0, BD.b)(), JD = (0, sD.useRef)(DD);
      JD.current = DD;
      const {
        health: FD,
        shield: kD
      } = (0, QD.l)("health");
      jd(FD), jd(kD), (0, kd.c)((() => {
        (0, Ud.M)(Date.now())
      })), (0, sD.useEffect)((() => {
        let DD = 0;
        const FD = setInterval((() => {
          const FD = Date.now();
          "inGame" === SD.e.get("gameState") && yD.gameBridge.latest("localPlayerAlive") && !SD.e.get("loadingOverlayVisible") && !document.hidden && (0, Ud.e)(1e3);
          const kD = (0, Ud.y)();
          kD >= 18e4 && (0, Ud.o)() && async function(DD) {
              var JD;
              return {
                signIn: !DD.isLoggedIn() && (0, xd.f)().length > 0 && await (0, Fd.i)(),
                appDownload: null !== (0, Fd.k)(),
                dailyDrop: "ready" === (null === (JD = (0, sd.k)(DD.dailyDrop, Date.now())) || void 0 === JD ? void 0 : JD.kind)
              }
            }(JD.current).then((DD => {
              (0, Ud.R)(DD),
              function(DD) {
                pd(DD) || DD.dailyDrop && (0, Ud.w)("daily_drop_ingame_v1")
              }(DD)
            }), (DD => {
              console.error("Couldn't read who the in-game prompts may ask", DD)
            })), DD = (0, Ud.G)(FD) ? 0 : DD + 1,
            function(DD, JD, FD, kD) {
              var sD;
              const UD = (0, Ud.x)();
              if (null === UD || (0, Ud.C)()) return;
              const xD = !DD.isLoggedIn(),
                dD = Jd.e.save_prompt_where_v1;
              if (UD.signIn && xD && "hud_chip" === dD && JD >= 3e5 && !(0, Ud.i)() && (0, Ud.l)("signIn", "hud")) return void(0, Ud.U)(!0);
              if (xD && pd(UD)) return;
              if (!FD) return;
              const uD = DD.dailyDrop;
              if (null !== uD && UD.dailyDrop && "toast" === Jd.e.daily_drop_ingame_v1 && JD >= 18e4 && "ready" === (null === (sD = (0, sd.k)(uD, kD)) || void 0 === sD ? void 0 : sD.kind) && nD.h.getItem(ud) !== uD.collected.length && (0, Ud.q)()) return nD.h.setItem(ud, uD.collected.length), (0, sd.t)("daily_drop.shown", "toast"), void Px.h.showInGamePrompt("dailyDrop");
              if (JD < 6e5) return;
              const pD = UD.signIn && xD && (0, Fd.e)("signIn");
              pD && (0, Ud.w)("save_prompt_where_v1"), pD && "in_game" === dD && (0, Ud.l)("signIn", "in_game") ? Px.h.showInGamePrompt("signIn") : UD.appDownload && !pD && ((0, Ud.w)("app_prompt_ingame_v1"), "in_game" === Jd.e.app_prompt_ingame_v1 && (0, Ud.l)("appDownload", "in_game") && Px.h.showInGamePrompt("appDownload"))
            }(JD.current, kD, DD >= 2, FD)
        }), 1e3);
        return () => {
          clearInterval(FD)
        }
      }), []), (0, sD.useEffect)((() => (0, dd.d)()), []);
      const [UD, xD] = (0, sD.useState)(Ud.K);
      return (0, sD.useEffect)((() => (xD((0, Ud.K)()), (0, Ud.N)((() => {
        xD((0, Ud.K)())
      })))), []), !UD || DD.isLoggedIn() ? null : (0, zD.jsx)(td, {})
    }

    function jd(DD) {
      const JD = (0, sD.useRef)(null),
        FD = !(0, iU.h)();
      (0, sD.useEffect)((() => (0, iU.n)((() => {
        JD.current = null
      }))), []), (0, sD.useEffect)((() => {
        var kD;
        FD && null !== DD && !0 === (null === (kD = JD.current) || void 0 === kD ? void 0 : kD.own) && DD < JD.current.value && (0, Ud.M)(Date.now()), JD.current = null === DD ? null : {
          value: DD,
          own: FD
        }
      }), [DD, FD])
    }

    function td() {
      const {
        t: DD
      } = (0, qD.I)(), {
        menuStack: JD,
        isTouchScreen: FD
      } = (0, SD.p)(["menuStack", "isTouchScreen"]), kD = JD.length > 0;
      if (kD && FD) return null;
      const sD = (0, zD.jsxs)("div", {
        className: kD ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, zD.jsxs)(Vs.q, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, Ud.u)() && (0, Ud.O)("prompt.accept", "hud", "signIn"), (0, xd.l)("hud")
          },
          children: [(0, zD.jsx)(MD.e, {
            name: "shield"
          }), DD("savePrompt:chip")]
        }), (0, zD.jsx)(Vs.X, {
          className: "SaveProgressChipClose",
          ariaLabel: DD("savePrompt:close"),
          onClick: () => {
            (0, Ud.O)("prompt.dismiss", "hud", "signIn"), (0, Ud.U)(!1)
          },
          children: (0, zD.jsx)(MD.e, {
            name: "xmark"
          })
        })]
      });
      return kD ? (0, Dd.createPortal)(sD, document.body) : sD
    }
    var ed = FD(2813);
    const yd = (0, sD.memo)((function(DD) {
        let {
          durationMs: JD,
          endsAtMs: FD
        } = DD;
        const [, kD] = (0, sD.useReducer)((DD => DD + 1), 0), UD = null === FD ? JD : Math.max(FD - Date.now(), 0);
        return (0, sD.useEffect)((() => {
          if (null === FD || UD <= 0) return;
          const DD = setTimeout(kD, UD - 1e3 * (Math.ceil(UD / 1e3) - 1));
          return () => {
            clearTimeout(DD)
          }
        })), (0, zD.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, PD.kb)(UD)
        })
      })),
      hd = (0, sD.memo)((function() {
        const DD = (0, QD.l)("localEffects");
        return (0, zD.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(DD).map((DD => {
            let [JD, {
              icon: FD,
              displayName: kD,
              durationMs: sD,
              endsAtMs: UD,
              level: dD
            }] = DD;
            return (0, zD.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, zD.jsx)(ed.d, {
                icon: FD,
                className: "EffectInfoIcon"
              }), (0, zD.jsxs)("div", {
                className: xD()("EffectInfoRightSide", {
                  Untimed: null === sD
                }),
                children: [(0, zD.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, zD.jsx)(pD.d, {
                    text: null !== kD && void 0 !== kD ? kD : JD,
                    className: "EffectInfoName SmallTextBold"
                  }), dD > 1 && (0, zD.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, PD.O)(dD)
                  })]
                }), null !== sD && (0, zD.jsx)(yd, {
                  durationMs: sD,
                  endsAtMs: UD
                })]
              })]
            }, JD)
          })), (0, zD.jsx)(Ls.b, {
            placement: "bottomLeft"
          })]
        })
      }));
    var rd = FD(2894),
      Gd = FD(6745);

    function Bd(DD) {
      let {
        className: JD,
        style: FD,
        vw: kD,
        maxPx: sD,
        children: UD
      } = DD;
      console.assert("number" === typeof kD && "number" === typeof sD, "vw and maxPx passed to Text must be numbers");
      const xD = window.innerWidth * (kD / 100) > sD ? `${sD}px` : `${kD}vw`;
      return (0, zD.jsx)("div", {
        className: JD,
        style: {
          ...FD,
          fontSize: xD
        },
        children: UD
      })
    }
    var Ld = FD(42176);

    function Sd(DD) {
      let {
        tasks: JD,
        lastDisplayedTasks: FD
      } = DD;
      return (0, zD.jsx)(zD.Fragment, {
        children: Object.keys(JD).map((DD => (0, zD.jsx)(fd, {
          task: JD[DD],
          lastDisplayedAs: FD[DD]
        }, JD[DD].text)))
      })
    }

    function fd(DD) {
      let {
        task: JD,
        lastDisplayedAs: FD
      } = DD;
      const [kD, UD] = (0, sD.useState)(null !== FD && void 0 !== FD && FD.progress ? FD.progress / JD.goal : 0), [xD, dD] = (0, sD.useState)(!1), [uD, pD] = (0, sD.useState)(JD.claimed || !1);
      return (0, sD.useEffect)((() => {
        UD(JD.progress / JD.goal)
      }), [JD.progress, JD.goal]), uD ? null : (0, zD.jsxs)("div", {
        className: "Task",
        children: [(0, zD.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, zD.jsx)(Bd, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: JD.text
          })
        }), JD.progress < JD.goal ? (0, zD.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== kD ? (0, zD.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * kD + "%"
            }
          }) : null, (0, zD.jsx)("div", {
            className: "TaskProgressText",
            children: `${JD.progress}/${JD.goal}`
          })]
        }) : (0, zD.jsx)(Vs.q, {
          className: "ClaimRewardButton",
          onClick: () => {
            dD(!0)
          },
          children: (0, zD.jsx)(Bd, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), xD ? (0, zD.jsx)(nd, {
          task: JD,
          close: () => {
            JD.claimed = !0, pD(!0), dD(!1)
          }
        }) : null]
      })
    }

    function nd(DD) {
      let {
        task: JD,
        close: FD
      } = DD;
      const [kD, UD] = (0, sD.useState)({}), [xD, dD] = (0, sD.useState)("closed");
      (0, sD.useEffect)((() => {
        let DD;
        return "animStart" === xD && (DD = setTimeout((() => {
          dD("animEnd")
        }), 700)), () => {
          clearTimeout(DD)
        }
      }), [xD]), (0, Ld.c)((() => {
        yD.gameBridge.send("completeTask", JD.text)
      }));
      const uD = (0, fD.n)("currencyAmounts");
      return (0, zD.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === xD)
            if (0 === JD.rewards.length) FD(), yD.gameBridge.send("completeTask", JD.text);
            else {
              const DD = {
                ...ms.e.get("currencyAmounts")
              };
              for (const JD in kD) DD[JD] = {
                ...DD[JD],
                amount: DD[JD].amount + kD[JD]
              };
              ms.e.apply({
                currencyAmounts: DD
              }), dD("closed")
            }
          else "closed" === xD && (UD(JD.rewards.pop()), dD("animStart"))
        },
        children: [(0, zD.jsx)("img", {
          className: "Chest",
          alt: "closed" !== xD ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==xD?"open":"closed"}.png`
        }), (0, zD.jsx)("div", {
          className: "Rewards",
          children: "closed" !== xD ? Object.keys(kD).map((DD => {
            const JD = null === uD || void 0 === uD ? void 0 : uD[DD];
            return !JD || JD.hidden ? null : (0, zD.jsxs)("div", {
              className: "Reward",
              children: [(0, zD.jsx)(MD.e, {
                name: JD.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: JD.iconColour
                }
              }), (0, zD.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === xD ? 0 : kD[DD]
              })]
            }, DD)
          })) : null
        }), "animStart" === xD ? (0, zD.jsx)(qd, {}) : null, (0, zD.jsx)("div", {
          className: "ChestsLeft",
          children: JD.rewards.length
        })]
      })
    }

    function qd() {
      const [DD, JD] = (0, sD.useState)(0);
      (0, sD.useEffect)((() => {
        JD(1)
      }), []);
      return (0, zD.jsx)(zD.Fragment, {
        children: Array.from({
          length: 40
        }).map(((JD, FD) => (0, zD.jsx)(MD.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * DD * Math.cos(FD / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * DD * Math.sin(FD / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === DD ? 1 : 0
          }
        }, FD)))
      })
    }

    function Id() {
      setTimeout((() => {
        const DD = new Image,
          JD = new Image;
        DD.src = "/textures/miscImages/Treasure Chest open.png", JD.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    SD.e.get("requiredLibrariesLoaded") ? Id() : eD.h.subscribe("requiredLibrariesLoaded", Id);
    var cd = FD(5051),
      Cd = FD(1875);

    function Zd(DD) {
      var JD, FD;
      let {
        byId: kD,
        localId: sD
      } = DD;
      return null === sD ? null : null !== (JD = null === (FD = kD[sD]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null
    }

    function Vd(DD) {
      let {
        lbStats: JD,
        storedState: FD = {}
      } = DD;
      const {
        userContext: kD
      } = (0, BD.b)(), UD = (0, QD.h)("players", Zd), [xD, dD] = (0, sD.useState)(FD.selectedCat || (null === JD || void 0 === JD ? void 0 : JD[0]) || null), [jD, tD] = (0, sD.useState)(FD.selectedTimeframe || "Today"), [eD, hD] = (0, sD.useState)(null);
      (0, sD.useEffect)((() => {
        null === xD && null !== JD && JD.length > 0 && dD(JD[0])
      }), [JD, xD]);
      const [rD, GD] = (0, sD.useState)(FD.seeingTop || !1), [LD, SD] = (0, sD.useState)(!1), fD = (0, sD.useRef)(null), nD = (0, sD.useCallback)((() => {
        null !== xD && null !== jD && (fD.current = {
          category: xD.value,
          timeframe: jD,
          seeTop: rD
        }, yD.gameBridge.send("requestLeaderboard", {
          category: xD.value,
          timeframe: jD,
          seeTop: rD
        }), ID(!0), VD && bD(null))
      }), [xD, jD, FD, rD]);
      (0, sD.useEffect)((() => {
        nD(), FD.selectedCat = xD, FD.selectedTimeframe = jD, FD.seeingTop = rD
      }), [xD, jD, FD, rD, nD]), (0, sD.useEffect)((() => {
        if ((null === eD || void 0 === eD ? void 0 : eD.length) > 0)
          if (rD) rD && SD(null === cD(eD));
          else {
            for (const DD of eD)
              if (1 === DD.place) return void SD(!1);
            SD(!0)
          }
      }), [eD, rD]), (0, uD.f)("leaderboardResponse", (DD => {
        let {
          category: JD,
          timeframe: FD,
          seeTop: kD,
          data: sD
        } = DD;
        const UD = fD.current;
        JD === (null === UD || void 0 === UD ? void 0 : UD.category) && FD === UD.timeframe && kD === UD.seeTop && (hD(sD), ID(!1))
      }));
      const [qD, ID] = (0, sD.useState)(!0);

      function cD(DD) {
        const JD = Zd(yD.gameBridge.latest("players"));
        for (let FD = 0; FD < DD.length; FD++)
          if (DD[FD].name === JD) return DD[FD].place;
        return null
      }
      const [CD, ZD] = (0, sD.useState)(!1), [VD, bD] = (0, sD.useState)(null);
      (0, sD.useEffect)((() => {
        if (eD && !CD) {
          const DD = cD(eD);
          null !== DD && DD < (FD.lastSeenPlayerPlace || 0) && bD(FD.lastSeenPlayerPlace - DD), ZD(!0)
        }
      }), [eD, FD, CD]), (0, sD.useEffect)((() => () => {
        (null === eD || void 0 === eD ? void 0 : eD.length) > 0 && (FD.lastSeenPlayerPlace = cD(eD))
      }), [eD, FD]);
      const TD = (0, sD.useRef)(null),
        [iD, mD] = (0, sD.useState)(void 0);
      return (0, sD.useEffect)((() => {
        var DD, JD;
        iD !== (null === (DD = TD.current) || void 0 === DD ? void 0 : DD.offsetHeight) && mD(null === (JD = TD.current) || void 0 === JD ? void 0 : JD.offsetHeight)
      })), kD.isLoggedIn() ? (0, zD.jsxs)(zD.Fragment, {
        children: [(0, zD.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, zD.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, zD.jsx)(cd.e, {
              options: JD.map((DD => ({
                label: DD.label,
                value: DD.value
              }))),
              value: xD,
              onChange: DD => {
                dD(DD)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, zD.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, zD.jsx)(cd.e, {
              options: PD.Zc.map((DD => ({
                value: DD,
                label: DD,
                className: "LBDropdownMenuItem"
              }))),
              value: jD,
              onChange: DD => {
                tD(DD.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), LD ? (0, zD.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              GD(!rD)
            },
            children: rD ? "See Yourself" : "See Top"
          }) : null]
        }), (0, zD.jsx)("div", {
          className: "LBTableWrapper",
          children: qD ? (0, zD.jsx)("div", {
            className: "LoaderContainer",
            children: (0, zD.jsx)(Cd.c, {})
          }) : null === VD ? (0, zD.jsx)(zD.Fragment, {
            children: (0, zD.jsxs)("table", {
              className: "LBTable",
              children: [(0, zD.jsx)("thead", {
                className: "LBTableTHead",
                ref: TD,
                children: (0, zD.jsxs)("tr", {
                  children: [(0, zD.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, zD.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, zD.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: xD.label.toUpperCase()
                  })]
                })
              }), (0, zD.jsx)("tbody", {
                children: eD.map((DD => (0, zD.jsxs)("tr", {
                  className: "LBTableTR " + (DD.name === UD ? "LBTableTRYou" : ""),
                  children: [(0, zD.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${DD.place}`
                  }), (0, zD.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, zD.jsx)(pD.d, {
                      text: [{
                        entityName: DD.name
                      }]
                    })
                  }), (0, zD.jsx)("td", {
                    className: "LBTableTD",
                    children: DD.stat
                  })]
                }, DD.place)))
              })]
            })
          }) : (0, zD.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              bD(null)
            },
            children: (0, zD.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, zD.jsx)("div", {
                className: "TriangleUp"
              }), (0, zD.jsx)("div", {
                className: "LBIncreaseText",
                children: `${VD} Place${VD>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, zD.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, zD.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, zD.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var bd = FD(4297);
    const Td = (0, sD.memo)((function(DD) {
      let {
        show: JD,
        onClose: FD
      } = DD;
      (0, ZD.b)();
      const kD = (0, fD.n)("_tasks"),
        UD = (0, fD.n)("_availableLeaderboards"),
        [xD, dD] = (0, sD.useState)({});
      kD && Object.keys(kD).length > 0 && 0 === Object.keys(xD).length && dD(kD);
      const [uD] = (0, sD.useState)({
        tasks: {},
        leaderboard: {}
      }), pD = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!kD && Object.keys(kD).length > 0,
          content: (0, zD.jsx)(Sd, {
            tasks: kD,
            lastDisplayedTasks: xD
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === UD || void 0 === UD ? void 0 : UD.length) > 0,
          content: (0, zD.jsx)(Vd, {
            lbStats: UD,
            storedState: uD.leaderboard
          })
        }
      };

      function jD() {
        for (const DD in pD)
          if (pD[DD].getIsDefined()) return DD;
        return null
      }
      const [tD, eD] = (0, sD.useState)(jD());

      function yD() {
        dD({
          ...kD
        }), FD()
      }(0, sD.useEffect)((() => {
        tD || eD(jD())
      }), [jD()]), (0, Gd.b)(!0, tD && JD), (0, sD.useEffect)((() => {
        JD && !tD && (console.log("CLOSE"), yD())
      }), [JD, tD]);
      const [hD, rD] = (0, sD.useState)(!1);
      return (0, sD.useEffect)((() => {
        JD && tD && !hD && rD(!0)
      }), [JD, hD, tD]), (0, sD.useEffect)((() => {
        !hD && kD && "tasks" !== tD && eD("tasks")
      }), [hD, kD, tD]), (0, zD.jsx)(zD.Fragment, {
        children: tD ? (0, zD.jsx)(Ts.c, {
          className: "RetentionFeaturesWrapper",
          show: JD,
          children: (0, zD.jsxs)(Is.d, {
            close: yD,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, zD.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, zD.jsx)(Kd, {}), (0, zD.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, zD.jsx)(md, {
                  setCategory: eD,
                  menuCategories: pD,
                  selectedCat: tD
                }), (0, zD.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: pD[tD].content
                })]
              })]
            }), (0, zD.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: pF.featureFlags.useDiscord && (0, zD.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, zD.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, zD.jsx)(Ed, {
                    tasks: kD
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function md(DD) {
      let {
        selectedCat: JD,
        setCategory: FD,
        menuCategories: kD
      } = DD;
      return (0, zD.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(kD).map((DD => kD[DD].getIsDefined() ? (0, zD.jsx)(Cs.e, {
          level: 2,
          className: "MenuHeaderCategory " + (DD === JD ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            FD(DD)
          },
          children: kD[DD].Title
        }, DD) : null))
      })
    }

    function Kd() {
      const DD = (0, fD.n)("currencyAmounts");
      return (0, zD.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== DD && void 0 !== DD ? DD : {}).map((JD => {
          const FD = DD[JD];
          return FD.hidden ? null : (0, zD.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, zD.jsx)(MD.e, {
              name: FD.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: FD.iconColour
              }
            }), (0, zD.jsx)("div", {
              className: "UiCurrencyAmount",
              children: FD.amount
            })]
          }, JD)
        }))
      })
    }

    function Ed(DD) {
      let {
        tasks: JD
      } = DD;
      return (0, zD.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          nD.h.setItem("DiscordPressed", !0), yD.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, bd.d)("discord_visit"), "joinDiscord" in JD && eD.h.zj("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, zD.jsx)(MD.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, zD.jsx)(rd.d, {})]
      })
    }
    var Yd = FD(38470),
      Md = FD(6837),
      Nd = FD(708),
      Rd = FD(1477),
      Hd = FD(5340),
      od = FD(3069),
      gd = FD(3170),
      vd = FD(2782),
      Pd = FD(1508),
      ld = FD(42180),
      Od = FD(42186),
      Qd = FD(42191),
      Xd = FD(42193),
      wd = FD(42200),
      Wd = FD(5213);

    function Ad(DD) {
      let {
        playersHere: JD,
        exclude: FD,
        uZ: kD
      } = DD;
      const {
        t: UD
      } = (0, qD.I)(), xD = (0, Wd.l)(Wd.j), [dD, uD] = (0, sD.useState)([]), pD = [], jD = (DD, JD) => {
        const kD = [...FD, ...pD.map((DD => DD.player.name))];
        pD.length < 3 && !(0, Od.l)(kD, DD.name) && pD.push({
          player: DD,
          status: JD
        })
      };
      for (const sD of JD) jD((0, wd.e)(sD.name, sD.cosmetics, sD.ranks), UD("worldSocial:inThisWorld"));
      if ("loaded" === xD.state.status)
        for (const sD of xD.state.recentPlayers) sD.preview.name && !sD.preview.isError && jD({
          ...sD.preview,
          location: {
            status: "offline"
          }
        }, UD("worldSocial:playedWithYou"));
      const tD = DD => {
        uD((JD => [...JD, DD])), kD(DD).finally((() => {
          uD((JD => JD.filter((JD => JD !== DD))))
        }))
      };
      return (0, zD.jsx)(zD.Fragment, {
        children: pD.map(((DD, JD) => {
          let {
            player: FD,
            status: kD
          } = DD;
          return (0, zD.jsx)(wd.d, {
            zIndex: pD.length - JD,
            player: FD,
            status: kD,
            onSendFriendRequest: () => {
              tD(FD.name)
            },
            actions: (0, zD.jsx)(YD.f, {
              tooltipInner: (0, zD.jsx)(zD.Fragment, {
                children: UD("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, zD.jsx)(Vs.h, {
                className: "FriendRequestButton",
                disabled: dD.includes(FD.name),
                ariaLabel: `${UD("recentPlayers:addFriend")} ${FD.name}`,
                onClick: () => {
                  tD(FD.name)
                },
                children: (0, zD.jsx)(MD.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${FD.name}`)
        }))
      })
    }
    var Du = FD(42211),
      Ju = FD(3082),
      Fu = FD(409),
      ku = FD(1921),
      su = FD(3249),
      Uu = FD(6824);
    const xu = ["auto", "auto_existing"];

    function du(DD) {
      return xu.includes(DD)
    }

    function uu(DD, JD) {
      const FD = (0, Fu.jb)(DD);
      return null !== JD && (0, Fu.jb)(JD) === FD || (0, Uu.e)().some((DD => (0, Fu.jb)(DD.name) === FD))
    }
    const pu = new Set;

    function zu(DD) {
      return `worldSocialSeen:${DD}`
    }

    function ju(DD) {
      return !DD || pu.has(DD) || !0 === nD.h.getItem(zu(DD))
    }

    function tu(DD) {
      DD && !pu.has(DD) && (pu.add(DD), nD.h.setItem(zu(DD), !0))
    }
    var eu = FD(4168),
      yu = FD(4173);

    function hu(DD) {
      let {
        show: JD,
        onClose: FD,
        opener: kD
      } = DD;
      const {
        lobbyName: UD,
        shownLobbyName: xD
      } = (0, QD.l)("connectedGame");
      return (0, sD.useEffect)((() => {
        JD && (0, mk.reportAnalyticsClick)({
          id: "world_social.open",
          value: kD
        })
      }), [JD]), (0, zD.jsx)(Is.d, {
        show: JD && null !== UD,
        close: FD,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== kD,
        children: JD && null !== UD && (0, zD.jsx)(ru, {
          lobbyName: UD,
          worldCode: null !== xD && void 0 !== xD ? xD : UD,
          onClose: FD
        }, UD)
      })
    }

    function ru(DD) {
      var JD;
      let {
        lobbyName: FD,
        worldCode: kD,
        onClose: UD
      } = DD;
      const {
        t: xD
      } = (0, qD.I)(), dD = (0, sD.useRef)(null), {
        settings: uD,
        loading: pD,
        answered: jD,
        change: tD,
        retry: eD
      } = (0, ld.i)(FD), yD = (0, vx.j)(), hD = (0, QD.l)("players"), rD = (0, QD.l)("hiddenPlayerNames"), [GD, LD] = (0, sD.useState)([]), [SD, fD] = (0, sD.useState)([]), [nD, ID] = (0, sD.useState)(!1), cD = (0, eu.e)(), CD = (0, sD.useMemo)((() => {
        var DD, JD;
        const FD = null === hD.localId ? null : null !== (DD = null === (JD = hD.byId[hD.localId]) || void 0 === JD ? void 0 : JD.name) && void 0 !== DD ? DD : null;
        return hD.ids.flatMap((DD => {
          const JD = hD.byId[DD];
          return null !== JD && void 0 !== JD && JD.name && JD.name !== FD ? [{
            name: JD.name,
            cosmetics: JD.cosmetics,
            ranks: JD.ranks
          }] : []
        }))
      }), [hD]), ZD = (0, sD.useMemo)((() => (0, Od.k)(yD.friends, FD, CD.map((DD => DD.name)))), [yD.friends, FD, CD]), VD = pF.featureFlags.canSeeRealPlayerNames ? CD.filter((DD => null === (0, Pd.d)(DD.name, rD))) : [], bD = null !== uD && void 0 !== uD && uD.canManage ? uD : null, TD = null !== bD, iD = null !== (JD = null === uD || void 0 === uD ? void 0 : uD.visibility) && void 0 !== JD ? JD : null, mD = "whitelist" === (null === bD || void 0 === bD ? void 0 : bD.visibility), KD = "private" === iD || "whitelist" === iD && !TD, {
        userContext: ED
      } = (0, BD.b)();
      (0, sD.useEffect)((() => {
        TD && uu(FD, ED.getPersonalWorldLobbyName()) && tu(ED.whamm)
      }), [TD, FD, ED]);
      const ND = KD ? xD("whitelist" === iD ? "socialBar:inviteWorldManagersOnly" : TD ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        aD = null === ND;
      (0, sD.useEffect)((() => KD ? void 0 : Px.h.quietFriendAdded()), [KD]), (0, sD.useEffect)((() => Px.h.quietFriendRequests()), []);
      const RD = (0, sD.useRef)(!1);
      (0, sD.useEffect)((() => {
        const DD = dD.current,
          JD = !RD.current;
        RD.current = !0;
        const FD = null === document.activeElement || document.activeElement === document.body;
        null !== DD && void 0 !== DD && DD.contains(document.activeElement) || !JD && !FD || (0, VF.e)() || null === DD || void 0 === DD || DD.focus({
          preventScroll: !0
        })
      }), [aD]), (0, sD.useEffect)((() => {
        const DD = DD => {
          "Escape" !== DD.key || null !== document.activeElement && document.activeElement !== document.body || UD()
        };
        return document.addEventListener("keydown", DD), () => {
          document.removeEventListener("keydown", DD)
        }
      }), [UD]);
      const HD = null === uD && !jD,
        oD = (pD || yD.loading) && 0 === yD.friends.length,
        gD = yD.friends.flatMap((DD => DD.name ? [DD.name] : [])),
        vD = GD.filter((DD => !(0, Od.l)(gD, DD))),
        PD = ZD.length + 3,
        lD = vD.length + PD,
        OD = nD ? yD.requests : yD.requests.slice(0, 1),
        XD = async function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const FD of (0, Od.n)(DD, Md.C)) {
            if (!await tD({
                whitelistAdd: FD
              }, (DD => (0, Od.t)(DD, FD, !0)), {
                quiet: JD
              })) return !1
          }
          return !0
        }, wD = DD => {
          if (mD && bD) return {
            on: (0, Od.l)(bD.whitelist, DD),
            onChange: JD => {
              (0, mk.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: JD ? "on" : "off"
              }), tD(JD ? {
                whitelistAdd: [DD]
              } : {
                whitelistRemove: DD
              }, (FD => (0, Od.t)(FD, [DD], JD)))
            }
          }
        }, WD = async (DD, JD) => {
          (0, mk.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: JD
          });
          const FD = await (0, gd.h)(DD, "world_social");
          return (0, gd.d)(FD, DD, {
            announceSent: !1
          }), "failed" !== FD.kind && ("sent" === FD.kind && LD((JD => (0, Od.l)(JD, DD) ? JD : [...JD, DD])), mD && await XD([DD]), !0)
        };
      return (0, zD.jsxs)(Cs.e, {
        level: 3,
        surface: "panel",
        ref: dD,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: DD => {
          DD.target === DD.currentTarget && " " === DD.key && DD.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, zD.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, zD.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: xD("worldSocial:title")
          }), (0, zD.jsx)(Vs.m, {
            className: "WorldSocialClose",
            onClick: UD
          })]
        }), HD && (0, zD.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, zD.jsx)(Cd.c, {})
        }), !HD && (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)(Qd.b, {
            worldCode: kD,
            message: ND,
            discordInvite: (0, Ms.isDiscordClient)()
          }), null === uD && !pD && (0, zD.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: eD,
            children: xD("worldSocial:loadFailed")
          }), TD && null !== iD && (0, zD.jsx)(Xd.c, {
            visibility: iD,
            onPick: DD => {
              (async DD => {
                if (DD === iD) return;
                (0, mk.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: DD
                });
                const JD = [...Ju.e.getRecentlyInvited(FD), ...SD],
                  kD = "whitelist" === DD && uD ? (0, Od.h)(ZD, JD, uD.whitelist) : [];
                await tD({
                  setVisibility: DD
                }, (JD => ({
                  ...JD,
                  visibility: DD
                }))) && await XD(kD)
              })(DD)
            }
          }), yD.requests.length > 0 && (0, zD.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, zD.jsx)(Hd.e, {
              label: (0, zD.jsxs)(zD.Fragment, {
                children: [(0, zD.jsx)(MD.e, {
                  name: vd.h
                }), " ", xD("socialBar:requests")]
              }),
              meta: (0, zD.jsxs)(zD.Fragment, {
                children: [yD.requests.length, yD.requests.length === Rd.r && (0, zD.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: xD("socialBar:limitReached")
                }), !nD && yD.requests.length > 1 && (0, zD.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    ID(!0)
                  },
                  children: xD("worldSocial:moreRequests", {
                    count: yD.requests.length - 1
                  })
                })]
              })
            }), (0, zD.jsx)("div", {
              className: "PlayerRows",
              children: OD.map(((DD, JD) => (0, zD.jsx)(wd.d, {
                zIndex: OD.length - JD,
                player: DD,
                actions: (0, zD.jsxs)(zD.Fragment, {
                  children: [(0, zD.jsx)(YD.f, {
                    tooltipInner: (0, zD.jsx)(zD.Fragment, {
                      children: xD("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, zD.jsx)(Vs.h, {
                      className: "FriendRequestButton",
                      ariaLabel: `${xD("general:accept")} ${DD.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, gd.e)(DD.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, zD.jsx)(MD.e, {
                        name: "check"
                      })
                    })
                  }), (0, zD.jsx)(YD.f, {
                    tooltipInner: (0, zD.jsx)(zD.Fragment, {
                      children: xD("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, zD.jsx)(Vs.l, {
                      className: "FriendRequestButton",
                      ariaLabel: `${xD("general:decline")} ${DD.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, gd.e)(DD.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, zD.jsx)(MD.e, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${DD.name}`)))
            })]
          }), (0, zD.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, zD.jsx)(Hd.e, {
              label: (0, zD.jsxs)(zD.Fragment, {
                children: [(0, zD.jsx)(MD.e, {
                  name: vd.d
                }), " ", xD("socialBar:friends")]
              }),
              meta: yD.loaded && !KD ? yD.friends.length : void 0
            }), (0, zD.jsx)(Du.c, {
              label: xD("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: xD("worldSocial:addFriendPlaceholder"),
              onSubmit: async DD => await WD(DD, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), oD && (0, zD.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, zD.jsx)(Cd.c, {})
            }), !oD && (0, zD.jsxs)(zD.Fragment, {
              children: [(0, zD.jsxs)("div", {
                className: "PlayerRows",
                children: [vD.map(((DD, JD) => (0, zD.jsx)(wd.d, {
                  zIndex: lD - JD,
                  player: (0, wd.e)(DD, null),
                  status: xD("worldSocial:requestSent"),
                  Yj: wD(DD)
                }, `request:${DD}`))), !KD && ZD.map(((DD, JD) => (0, zD.jsx)(wd.c, {
                  zIndex: PD - JD,
                  row: DD,
                  Yj: wD(DD.friend.name),
                  canInvite: (0, Od.d)(uD) && "here" !== DD.place,
                  invited: SD.includes(DD.friend.name),
                  onInvite: () => {
                    (async DD => {
                      (0, mk.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const JD = () => {
                        fD((JD => JD.filter((JD => JD !== DD))))
                      };
                      fD((JD => [...JD, DD]));
                      const kD = (0, Od.p)(uD, DD);
                      if ("none" !== kD) {
                        const FD = XD([DD], "quiet" === kD);
                        if ("required" === kD && !await FD) return void JD()
                      }
                      await (0, od.p)(DD, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (Ju.e.record(FD, DD), setTimeout(JD, Nd.r)) : JD()
                    })(DD.friend.name)
                  }
                }, DD.friend.name))), yD.loaded && 0 === yD.friends.length && (0, zD.jsx)(Ad, {
                  playersHere: VD,
                  exclude: GD,
                  uZ: DD => WD(DD, "suggestion")
                })]
              }), mD && yD.loaded && 0 === yD.friends.length && 0 === vD.length && (0, zD.jsx)("div", {
                className: "WorldSocialEmpty",
                children: xD("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), cD && (0, zD.jsxs)(Vs.X, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, yu.f)({
              page: "players",
              source: "invite_popup"
            }), UD()
          },
          children: [(0, zD.jsx)(MD.e, {
            name: "users-gear"
          }), " ", xD("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var Gu = FD(4199);

    function Bu(DD) {
      let {
        show: JD,
        onClose: FD,
        option: kD
      } = DD;
      const UD = (0, QD.h)("connectedGame", (DD => (0, Gu.c)(DD) ? DD.lobbyName : null));
      return function(DD) {
        const {
          gameEntrySource: JD,
          loadingOverlayVisible: FD
        } = (0, SD.p)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: kD
        } = (0, BD.b)(), UD = (0, QD.l)("localPlayerAlive"), xD = (0, QD.h)("players", (DD => null !== DD.localId && void 0 !== DD.byId[DD.localId])), dD = (0, rD.o)(), uD = (0, sD.useRef)(null), pD = (0, sD.useRef)(null), zD = "worldCreation" === JD, jD = kD.whamm, tD = kD.getPersonalWorldLobbyName();
        (0, sD.useEffect)((() => {
          var JD;
          null !== DD && (null === (JD = pD.current) || void 0 === JD ? void 0 : JD.lobbyName) !== DD && null !== nu(DD, zD, jD, tD) && (pD.current = (0, ld.g)(DD))
        }), [zD, DD, jD, tD]), (0, sD.useEffect)((() => {
          if (null !== DD && (!FD && UD && xD)) return dD.whenShown((() => {
            var JD;
            const FD = uD.current === DD ? null : nu(DD, zD, jD, tD);
            if (null === FD) return;
            const kD = (null === (JD = pD.current) || void 0 === JD ? void 0 : JD.lobbyName) === DD ? pD.current : (0, ld.g)(DD);
            pD.current = null, uD.current = DD,
              function(DD, JD, FD, kD) {
                const {
                  lobbyName: sD
                } = DD, UD = () => {
                  ! function(DD, JD) {
                    if (!Zu()) return void JD(!0);
                    const FD = performance.now() + cu;
                    let kD = 0;
                    const sD = () => {
                      kD = Zu() ? 0 : kD + 1, kD >= 2 ? JD(!0) : !Cu(DD) || performance.now() > FD ? JD(!1) : setTimeout(sD, Iu)
                    };
                    setTimeout(sD, Iu)
                  }(sD, (UD => {
                    var xD;
                    kD();
                    const dD = "auto_existing" === JD && ju(FD);
                    UD && Cu(sD) && !Su(sD) && !dD && (qu(DD) ? fu(sD) : (fu(sD), tu(FD), function(DD) {
                      const JD = Jd.e.world_social_popup_v1;
                      return (0, Jd.n)("world_social_popup_v1"), (0, mk.reportAnalyticsClick)({
                        id: "world_social.auto_open",
                        value: `${JD}:${(0,su.b)()}:${DD}`
                      }), (0, ku.flushClientAnalyticsEvents)(), "auto_open" === JD
                    }(JD) && ((0, ld.c)(DD), jJ.d.toggleDialog("inviteLink", JD), "inviteLink" !== (null === (xD = jJ.d.topDialog()) || void 0 === xD ? void 0 : xD.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open"))))
                  }))
                };
                if ("auto" === JD && !qu(DD)) return void UD();
                DD.response.then((DD => {
                  if (!("error" in DD)) return DD.settings.canManage ? void UD() : (fu(sD), void kD());
                  kD()
                }))
              }(kD, FD, jD, (() => {
                uD.current === DD && (uD.current = null)
              }))
          }))
        }), [dD, zD, FD, DD, UD, xD, jD, tD])
      }(UD), (0, sD.useEffect)((() => {
        JD && null !== UD && fu(UD)
      }), [JD, UD]), null !== UD ? (0, zD.jsx)(hu, {
        show: JD,
        onClose: FD,
        opener: du(kD) ? kD : "icon"
      }) : (0, zD.jsx)(Yd.b, {
        show: JD,
        onClose: FD
      })
    }
    const Lu = new Set;

    function Su(DD) {
      return Lu.has(DD) || !!nD.l.getItem(`worldSocialShown:${DD}`)
    }

    function fu(DD) {
      Lu.add(DD), nD.l.setItem(`worldSocialShown:${DD}`, !0)
    }

    function nu(DD, JD, FD, kD) {
      return Su(DD) ? null : function(DD) {
        let {
          justMade: JD,
          playerId: FD,
          lobbyName: kD,
          personalWorld: sD
        } = DD;
        return JD ? "auto" : !ju(FD) && uu(kD, sD) ? "auto_existing" : null
      }({
        justMade: JD,
        playerId: FD,
        lobbyName: DD,
        personalWorld: kD
      })
    }

    function qu(DD) {
      let {
        answer: JD
      } = DD;
      return null !== JD && "settings" in JD && !JD.settings.canManage
    }
    const Iu = 500,
      cu = 3e4;

    function Cu(DD) {
      return "inGame" === SD.e.get("gameState") && yD.gameBridge.latest("connectedGame").lobbyName === DD
    }

    function Zu() {
      return (0, VF.e)() || SD.e.get("loadingOverlayVisible") || (0, jF.t)()
    }
    var Vu = FD(41328),
      bu = FD(5916),
      Tu = FD(2686),
      iu = FD(5913);

    function mu(DD, JD, FD) {
      return iu.c.overridesTexture(DD) ? iu.c.getTexture(DD, JD).url : FD
    }
    var Ku = FD(13478);
    const Eu = (DD, JD) => {
        (0, sD.useEffect)((() => {
          setTimeout((() => {
            DD && DD.current && DD.current.focus()
          }), 1)
        }), [JD])
      },
      Yu = (0, sD.memo)((function(DD) {
        let {
          isInputActive: JD,
          onClose: FD,
          onChange: kD,
          textAreaRef: sD,
          fontSize: UD,
          lineHeight: xD,
          currText: dD
        } = DD;
        return (0, zD.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, zD.jsx)("img", {
            src: mu("board_full", bu.f.BLOCK, Ku),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, zD.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: dD,
            ref: sD,
            style: {
              fontSize: `${UD}rem`,
              lineHeight: `${xD}rem`
            },
            onKeyDown: DD => {
              "Escape" !== DD.key && (DD.stopPropagation(), "Tab" === DD.key && function(DD) {
                DD.preventDefault();
                const JD = DD.target,
                  {
                    value: FD
                  } = JD;
                let kD = JD.selectionStart,
                  sD = JD.selectionEnd,
                  UD = FD.slice(kD, sD);
                if (!UD.includes("\n") && !DD.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; kD > 0 && "\n" !== FD[kD - 1];) kD--;
                const xD = "\n" === FD[sD - 1];
                xD && sD--;
                UD = FD.slice(kD, sD);
                const dD = UD.split("\n").map((JD => DD.shiftKey ? JD.replace(/^\t/, "") : "\t" + JD)).join("\n");
                if (DD.shiftKey && FD.slice(kD, sD) === dD) return;
                let {
                  selectionStart: uD
                } = JD;
                JD.setSelectionRange(kD, sD), uD > kD && (!DD.shiftKey || "\t" === UD[0]) && (uD += DD.shiftKey ? -1 : 1);
                sD = kD + dD.length + (xD ? 1 : 0), document.execCommand("insertText", !1, dD), JD.setSelectionRange(uD, sD)
              }(DD), (0, Tu.r)(DD.code) && FD())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kD
          })]
        })
      }));

    function Mu(DD) {
      return 1.3 * DD
    }
    const Nu = (0, sD.memo)((function(DD) {
        let {
          show: JD,
          onOpen: FD,
          onClose: kD
        } = DD;
        const [UD, xD] = (0, sD.useState)(null), [dD, uD] = (0, sD.useState)(""), [pD, jD] = (0, sD.useState)(0), [tD, eD] = (0, sD.useState)(null), [hD, rD] = (0, sD.useState)({
          text: "",
          textSize: 0
        }), GD = (DD, JD) => tD ? (0, Vu.r)(DD, JD, tD.width, tD.height) : (0, Vu.g)(DD, JD), BD = DD => {
          uD(GD(dD, DD)), jD(DD), nD.h.setItem("lastBoardTextSize", DD)
        }, LD = () => {
          kD(), tD && dD === hD.text && pD === hD.textSize || yD.gameBridge.send("writeOnBoard", {
            pos: UD,
            text: dD,
            pz: (0, Vu.w)(hD.text),
            textSize: pD
          })
        };
        (0, QD.e)("boardEditRequested", (DD => {
          var sD, UD;
          if (!pF.featureFlags.canSeePlayerWrittenText) return;
          if (null === DD) return xD(null), void(JD && kD());
          const {
            pos: dD,
            noticeboardSpan: pD,
            text: zD
          } = DD;
          xD(dD), eD(pD), uD(zD);
          const tD = null !== (sD = null !== (UD = DD.textSize) && void 0 !== UD ? UD : nD.h.getItem("lastBoardTextSize")) && void 0 !== sD ? sD : 0;
          jD(tD), rD({
            text: zD,
            textSize: tD
          }), nD.h.setItem("lastBoardTextSize", tD), FD()
        }));
        const SD = (0, sD.useRef)(null);
        Eu(SD, JD), (0, tF.p)(SD, {
          kind: "sign",
          submit: LD
        });
        const fD = function(DD, JD) {
            const FD = Vu.b[DD];
            if (!JD) return FD.uiFontSize;
            const {
              numLines: kD,
              charsPerLine: sD
            } = (0, Vu.B)(JD.width, JD.height, DD);
            return FD.uiFontSize * Math.min(FD.charsPerLine / sD, FD.numLines / kD)
          }(pD, tD),
          qD = Mu(fD);
        return (0, zD.jsxs)(Is.d, {
          className: "WriteOnBoardBg",
          close: LD,
          escDoesExit: !0,
          show: JD,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, zD.jsx)(Yu, {
            isInputActive: () => JD,
            onClose: LD,
            onChange: DD => {
              uD(GD(DD.target.value, pD))
            },
            textAreaRef: SD,
            fontSize: fD,
            lineHeight: qD,
            currText: dD
          }), (0, zD.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, zD.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, zD.jsx)(Vs.h, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                BD(0)
              },
              disabled: 0 === pD,
              children: "Small"
            }), (0, zD.jsx)(Vs.h, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                BD(1)
              },
              disabled: 1 === pD,
              children: "Medium"
            }), (0, zD.jsx)(Vs.h, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                BD(2)
              },
              disabled: 2 === pD,
              children: "Large"
            })]
          })]
        })
      })),
      au = (0, sD.memo)((function(DD) {
        let {
          show: JD,
          onOpen: FD,
          onClose: kD
        } = DD;
        const [UD, xD] = (0, sD.useState)(""), dD = () => {
          kD(), yD.gameBridge.send("writeNameTag", UD)
        };
        (0, uD.f)("EditNameTag", (DD => {
          pF.featureFlags.canSeePlayerWrittenText && null !== DD && (xD(DD), FD())
        }));
        const pD = (0, sD.useRef)(null);
        Eu(pD, JD), (0, tF.p)(pD, {
          kind: "nameTag",
          submit: dD
        });
        const jD = Vu.P.nameTag.uiFontSize,
          tD = Mu(jD);
        return (0, zD.jsxs)(Is.d, {
          className: "WriteOnBoardBg",
          close: dD,
          escDoesExit: !0,
          show: JD,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, zD.jsx)("div", {
            className: "NameTagTrim",
            children: (0, zD.jsx)(Yu, {
              isInputActive: () => JD,
              onClose: dD,
              onChange: DD => {
                const JD = DD.target.value.replaceAll("\n", "");
                xD((0, Vu.v)(JD, "nameTag"))
              },
              textAreaRef: pD,
              fontSize: jD,
              lineHeight: tD,
              currText: UD
            })
          }), (0, zD.jsx)(Vs.h, {
            onClick: dD,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var Ru = FD(757),
      Hu = FD(21429);

    function ou(DD, JD, FD, kD, sD) {
      const UD = (0, Ru.Y)(DD);
      return UD[JD] = FD, {
        pages: UD,
        title: kD,
        published: sD
      }
    }
    class gu {
      constructor(DD) {
        this.read = DD, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(DD) {
        this.clearTimer(), this.sentKey = JSON.stringify(DD), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(DD) {
        const JD = this.sentAt + 600 - Date.now();
        JD <= 0 ? this.sendIfChanged(DD) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), JD))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(DD) {
        this.clearTimer();
        const JD = JSON.stringify(DD);
        this.opening || JD === this.sentKey || (this.sentKey = JD, this.sentSinceOpen = !0, this.sentAt = Date.now(), yD.gameBridge.send("writeBook", DD))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const vu = (0, sD.memo)((function(DD) {
      let {
        show: JD,
        onOpen: FD,
        onClose: kD
      } = DD;
      const [UD, xD] = (0, sD.useState)(""), [dD, pD] = (0, sD.useState)(0), [jD, tD] = (0, sD.useState)(!1), [eD, yD] = (0, sD.useState)((0, Ru.Y)([])), [hD, rD] = (0, sD.useState)("Title"), [GD, BD] = (0, sD.useState)(!0), LD = () => ou(eD, dD, UD, hD, !GD), SD = (0, sD.useRef)(LD), [fD] = (0, sD.useState)((() => new gu((() => SD.current()))));
      (0, sD.useLayoutEffect)((() => {
        SD.current = LD, fD.rendered()
      })), (0, sD.useEffect)((() => {
        if (!JD) return;
        const DD = () => {
            "hidden" === document.visibilityState && fD.saveNow()
          },
          FD = () => {
            fD.saveNow()
          };
        return document.addEventListener("visibilitychange", DD), window.addEventListener("pagehide", FD), () => {
          document.removeEventListener("visibilitychange", DD), window.removeEventListener("pagehide", FD), fD.saveNow()
        }
      }), [JD, fD]);
      (0, uD.f)("gameConnectionResumed", (() => {
        fD.resumed()
      })), (0, uD.f)("EditBook", (DD => {
        let {
          pages: JD,
          title: kD,
          isPublished: sD
        } = DD;
        var UD, dD;
        pF.featureFlags.canSeePlayerWrittenText && (null !== JD ? (fD.opened(ou(JD, 0, null !== (UD = JD[0]) && void 0 !== UD ? UD : "", kD, sD)), yD(JD), xD(null !== (dD = JD[0]) && void 0 !== dD ? dD : ""), rD(kD), pD(0), tD(!1), BD(!sD), FD()) : yD((0, Ru.Y)([])))
      }));
      const nD = (0, sD.useRef)(null),
        qD = (0, sD.useRef)(null);
      Eu(nD, JD), (0, tF.p)(nD, {
        kind: "book"
      }), (0, tF.p)(qD, {
        kind: "wp"
      });
      const ID = Vu.P.book.uiFontSize,
        cD = Mu(ID),
        CD = DD => {
          jD && (eD[dD] = UD, tD(!1)), xD(eD[DD]), pD(DD)
        };
      return (0, zD.jsxs)(Is.d, {
        className: "WriteOnBoardBg",
        close: () => {
          fD.saveNow(), kD()
        },
        escDoesExit: !0,
        show: JD,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, zD.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, zD.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: hD,
            ref: qD,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${cD}rem`
            },
            onKeyDown: DD => {
              GD && DD.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: DD => {
              let JD = DD.target.value;
              JD = (0, Vu.v)(JD, "wp"), rD(JD)
            },
            readOnly: !GD
          }), (0, zD.jsx)("img", {
            src: mu("book_page", bu.f.ITEM, Hu),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, zD.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, zD.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: UD,
              ref: nD,
              style: {
                fontSize: `${ID}rem`,
                lineHeight: `${cD}rem`
              },
              onKeyDown: DD => {
                GD && DD.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: DD => {
                const JD = DD.target.value;
                xD((0, Vu.v)(JD, "book")), tD(!0)
              },
              readOnly: !GD
            })
          })]
        }), (0, zD.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, zD.jsx)(Vs.h, {
            disabled: 0 === dD,
            onClick: () => {
              CD(dD - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, zD.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, zD.jsx)(Vs.h, {
            disabled: 9 === dD,
            onClick: () => {
              CD(dD + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, zD.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, zD.jsx)(Vs.h, {
            onClick: () => {
              BD(!GD), fD.save({
                ...LD(),
                published: GD
              })
            },
            className: "BookNavButton",
            children: GD ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var Pu = FD(4184),
      lu = FD(11870);

    function Ou(DD) {
      let {
        show: JD,
        buttons: FD
      } = DD;
      const {
        t: kD
      } = (0, qD.I)(), UD = (0, sD.useRef)(null);
      return (0, sD.useEffect)((() => {
        var DD, FD;
        const kD = JD ? (0, Pu.A)() : null;
        if (!kD || !(0, WD.j)()) return;
        const sD = (0, Pu.k)().findIndex((DD => DD.id === kD));
        (0, lu.s)(null !== (DD = null === (FD = UD.current) || void 0 === FD ? void 0 : FD.children[sD]) && void 0 !== DD ? DD : null)
      }), [JD]), 0 === FD.length ? null : (0, zD.jsx)("div", {
        ref: UD,
        className: "ClientGameInventoryButtons",
        onPointerDown: DD => {
          DD.stopPropagation()
        },
        onPointerUp: DD => {
          DD.stopPropagation()
        },
        children: FD.map((DD => {
          const JD = kD(DD.labelKey);
          return (0, zD.jsxs)(Vs.q, {
            className: DD.className,
            disabled: DD.disabled,
            onClick: () => {
              (0, Pu.r)(DD)
            },
            ariaLabel: DD.iconOnly ? JD : void 0,
            title: DD.iconOnly ? JD : void 0,
            children: [DD.icon && (0, zD.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === DD.icon.kind && (0, zD.jsx)(KD.c, {
                itemName: DD.icon.name,
                amount: 0
              }), "image" === DD.icon.kind && (0, zD.jsx)("img", {
                src: DD.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === DD.icon.kind && (0, zD.jsx)(MD.e, {
                name: DD.icon.name
              })]
            }), !DD.iconOnly && JD]
          }, DD.id)
        }))
      })
    }
    var Qu = FD(39006),
      Xu = FD(38034),
      wu = FD(1739);
    let Wu = null;
    window.setShowInventoryAdsOverride = DD => {
      Wu = DD
    };
    const Au = 24e4;

    function Dp(DD) {
      var JD;
      let {
        draggedInfo: {
          name: FD,
          attributes: kD,
          amount: sD
        },
        toAddRef: UD
      } = DD;
      return (0, zD.jsx)("div", {
        className: "DraggedInvenItem",
        ref: UD,
        children: (0, zD.jsx)(KD.c, {
          itemName: FD,
          amount: sD,
          enchantmentTier: null === kD || void 0 === kD || null === (JD = kD.customAttributes) || void 0 === JD ? void 0 : JD.enchantmentTier,
          bar: (0, OD.f)(kD)
        })
      })
    }

    function Jp(DD) {
      let {
        className: JD = "",
        displayInfo: FD,
        domRef: kD
      } = DD;
      return (0, zD.jsxs)(Cs.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${JD}`,
        ref: kD,
        children: [(0, zD.jsx)(pD.d, {
          text: (0, PD.Cb)(FD.name, {
            fontStyle: FD.fontStyle
          })
        }), (0, zD.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, zD.jsx)(pD.d, {
            text: FD.desc
          })
        })]
      })
    }

    function Fp(DD) {
      let {
        info: JD,
        draggedInfo: FD
      } = DD;
      const kD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => {
        const DD = kD.current,
          {
            left: FD,
            top: sD
          } = function(DD, JD, FD, kD) {
            const sD = kD.left * FD.width / 100 + 4,
              UD = FD.width - kD.right * FD.width / 100 - 4 - JD.width,
              xD = kD.top * FD.height / 100 + 4,
              dD = FD.height - 4 - JD.height;
            return {
              left: Math.max(sD, Math.min(DD.x - JD.width / 2, UD)),
              top: Math.max(xD, Math.min(DD.y - 48 - JD.height, dD))
            }
          }({
            x: JD.initTouchX,
            y: JD.initTouchY
          }, {
            width: DD.offsetWidth,
            height: DD.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, SD.e.get("notchSize"));
        DD.style.left = `${FD}px`, DD.style.top = `${sD}px`
      }), [JD]), (0, zD.jsxs)(Cs.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: kD,
        children: [(0, zD.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: FD.amount / JD.maxAmount * 100 + "%"
          }
        }), (0, zD.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [FD.amount, "/", JD.maxAmount]
        })]
      })
    }
    var kp = FD(870);
    const sp = (0, sD.memo)((function(DD) {
      let {
        show: JD,
        onOpen: FD,
        onClose: kD
      } = DD;
      const UD = (0, sD.useRef)({
          pos: null
        }),
        [xD, dD] = (0, sD.useState)([0, 0, 0, 0]),
        {
          userContext: uD
        } = (0, BD.b)();
      (0, QD.e)("ironChestOpenRequested", (DD => {
        let {
          pos: JD,
          ownerDbId: kD,
          cachedPasskey: sD
        } = DD;
        if (UD.current.pos = JD, kD !== uD.whamm) return null !== sD ? (dD(sD), void pD(sD)) : void FD();
        pD(xD)
      })), (0, QD.e)("localEffectUpdated", (DD => {
        "Thief" === DD && kD()
      }));
      const pD = DD => {
        const {
          pos: JD
        } = UD.current;
        yD.gameBridge.send("openIronChest", {
          pos: JD,
          mu: DD
        })
      };
      return (0, zD.jsx)(Is.d, {
        className: "IronChestPasskeyInputScreenOuter",
        close: kD,
        escDoesExit: !0,
        show: JD,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, zD.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, zD.jsx)(Up, {
            mu: xD,
            onPasskeyUpdated: dD,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              pD(xD)
            }
          })
        })
      })
    }));

    function Up(DD) {
      let {
        className: JD = "",
        mu: FD,
        onPasskeyUpdated: kD,
        confirmText: sD,
        onConfirm: UD
      } = DD;
      const {
        t: xD
      } = (0, qD.I)();
      return (0, zD.jsxs)("div", {
        className: `${JD} IronChestPasskeyInput`,
        children: [(0, zD.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: xD("ironChest:passkeyInputTitle")
        }), (0, zD.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(kp.g.ironChestPasskeyLength).fill(0).map(((DD, JD) => (0, zD.jsx)(xp, {
            digit: FD[JD],
            onPasskeyDigitUpdated: DD => {
              const sD = [...FD];
              sD[JD] = DD, kD(sD)
            }
          }, JD)))
        }), (0, zD.jsx)(Vs.q, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: UD,
          children: xD(sD)
        })]
      })
    }

    function xp(DD) {
      let {
        digit: JD,
        onPasskeyDigitUpdated: FD
      } = DD;
      return (0, zD.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, zD.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, zD.jsx)(Vs.q, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              FD(PD.d.mod(JD + 1, 10))
            },
            children: (0, zD.jsx)(MD.e, {
              name: "angle-up"
            })
          }), (0, zD.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: JD
          }), (0, zD.jsx)(Vs.q, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              FD(PD.d.mod(JD - 1, 10))
            },
            children: (0, zD.jsx)(MD.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function dp(DD, JD) {
      return function(DD) {
        return "number" === typeof DD && Number.isFinite(DD) && DD > 0
      }(JD) ? Math.floor((null !== DD && void 0 !== DD ? DD : 0) / JD) : null
    }

    function pp(DD, JD, FD) {
      const kD = dp(DD, JD);
      return null === kD ? 0 : kD === FD ? 100 : (null !== DD && void 0 !== DD ? DD : 0) % JD / JD * 100
    }
    var zp = FD(38720),
      jp = FD(42215);

    function tp(DD) {
      let {
        specialItemInfo: JD,
        setHovered: FD,
        pointerDown: kD,
        pointerUp: UD,
        enchantingTablePosition: xD,
        enchantingTableBlockName: dD
      } = DD;
      const {
        t: uD
      } = (0, qD.I)(), [pD, jD] = (0, sD.useState)(null), [tD, eD] = (0, sD.useState)(null), hD = (0, fD.n)("auraPerLevel"), rD = dp((0, QD.l)("aura"), hD);
      (0, sD.useEffect)((() => {
        if (!JD) return void jD(null);
        let DD = !0;
        return yD.gameBridge.query("enchantingOffer", {
          slot: JD.idx,
          name: JD.name,
          blockName: dD
        }).then((FD => {
          var kD, sD;
          let {
            perks: UD,
            options: xD
          } = FD;
          if (!DD) return;
          const dD = {
            isEnchantable: UD.length > 0,
            possibleEnchantments: UD,
            options: xD.map((DD => {
              let {
                level: JD,
                odds: FD
              } = DD;
              return {
                level: JD,
                possibilities: Object.fromEntries(FD.map(((DD, JD) => [`Tier ${JD+1}`, DD])))
              }
            })),
            isAlreadyEnchanted: UD.length > 0 && void 0 !== (null === (kD = JD.attributes) || void 0 === kD || null === (sD = kD.customAttributes) || void 0 === sD ? void 0 : sD.enchantmentTier)
          };
          jD(dD), (DD => {
            const JD = DD.options.map((DD => Object.entries(DD.possibilities).map((DD => {
              let [JD, FD] = DD;
              return {
                str: `${JD}: ${FD>0?FD<.01?FD.toPrecision(1):FD.toFixed(2):0}%\n`,
                style: {
                  color: PD.xb[JD]
                }
              }
            }))));
            eD(JD)
          })(dD)
        })), () => {
          DD = !1
        }
      }), [JD, xD, dD]);
      const GD = [];
      for (let sD = 0; sD < jp.g; sD++) {
        const DD = null === pD || void 0 === pD ? void 0 : pD.options[sD],
          kD = !DD || null === rD || DD.level > rD;
        GD.push((0, zD.jsx)(Vs.h, {
          className: "EnchantmentButton",
          onPointerEnter: DD ? DD => null === FD || void 0 === FD ? void 0 : FD()(!0, {
            name: "",
            desc: tD[sD]
          }, DD) : void 0,
          onPointerLeave: DD ? () => null === FD || void 0 === FD ? void 0 : FD()(!1) : void 0,
          onClick: kD ? void 0 : () => {
            yD.gameBridge.send("enchantItem", {
              slot: JD.idx,
              level: DD.level,
              tablePos: xD
            }), jD(null)
          },
          disabled: kD,
          children: DD ? (0, zD.jsxs)(zD.Fragment, {
            children: [(0, zD.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [(0, zD.jsxs)("span", {
                className: "EnchantmentLevelsCost",
                children: [uD("enchantments:cost"), ": "]
              }), " ", uD("enchantments:levels", {
                level: DD.level
              })]
            }), (0, zD.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, zD.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, zD.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: uD("enchantments:tier")
                }), Object.entries(DD.possibilities).map((DD => {
                  let [JD, FD] = DD;
                  return 0 === FD ? null : (0, zD.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: PD.xb[JD]
                    },
                    children: JD
                  }, JD)
                }))]
              }), (0, zD.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, zD.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: uD("enchantments:odds")
                }), Object.entries(DD.possibilities).map((DD => {
                  let [JD, FD] = DD;
                  return 0 === FD ? null : (0, zD.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: PD.xb[JD]
                    },
                    children: [FD > 0 && FD < .1 ? "<0.1" : FD.toFixed(0 < FD && FD < .95 ? 1 : 0), "%"]
                  }, JD)
                }))]
              })]
            })]
          }) : !1 === (null === pD || void 0 === pD ? void 0 : pD.isEnchantable) ? (0, zD.jsx)("h1", {
            className: "EnchantmentLevels",
            children: uD("enchantments:notEnchantable")
          }) : (0, zD.jsx)("h1", {
            className: "EnchantmentLevels",
            children: uD("enchantments:enterItem")
          })
        }, sD))
      }
      return (0, zD.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, zD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: dD
        }), (0, zD.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, zD.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, zD.jsx)(FJ, {
              idx: XD,
              setHovered: DD => {
                null === FD || void 0 === FD || FD(XD)(DD)
              },
              pointerDown: kD,
              pointerUp: UD,
              draggedInfo: null,
              specialItemInfo: JD,
              variation: "Enchanting Table"
            }), pD && pD.possibleEnchantments.length > 0 && (0, zD.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, zD.jsx)("h2", {
                children: "Possible Perks:"
              }), pD.possibleEnchantments.map((DD => (0, zD.jsxs)(sD.Fragment, {
                children: [(0, zD.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, zD.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, zD.jsx)(KD.c, {
                      itemName: `${DD} Enchantment`,
                      amount: 1
                    })
                  }), (0, zD.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: DD
                  })]
                }), (0, zD.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: uD((0, zp.f)(DD).translationKey)
                })]
              }, DD)))]
            })]
          }), (0, zD.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [pD && pD.isAlreadyEnchanted && (0, zD.jsx)(Cs.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: uD("enchantments:alreadyEnchanted")
            }), GD]
          })]
        })]
      })
    }
    var ep = FD(42221);

    function yp(DD) {
      var JD;
      let {
        specialItemInfo: FD,
        setSpecialItemInfo: kD,
        setHovered: UD,
        pointerDown: xD,
        pointerUp: dD
      } = DD;
      const {
        t: uD
      } = (0, qD.I)(), pD = (0, QD.h)("inventory", (DD => DD.freeSlots)), [jD, tD] = (0, sD.useState)(null);
      (0, sD.useEffect)((() => {
        if (FD) {
          const DD = (0, ep.e)(FD.name, FD.amount);
          tD({
            salvageable: !!DD,
            produces: DD
          })
        } else tD(null)
      }), [FD, null === FD || void 0 === FD ? void 0 : FD.name, null === FD || void 0 === FD ? void 0 : FD.amount]);
      const eD = !!FD && !(null === jD || void 0 === jD || !jD.salvageable) && !(null !== (JD = jD.produces) && void 0 !== JD && JD.some((DD => {
        let {
          amt: JD
        } = DD;
        return JD < 1
      })));
      return (0, zD.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, zD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: uD("item:salvagingTable")
        }), (0, zD.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, zD.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, zD.jsx)(FJ, {
              idx: XD,
              setHovered: DD => {
                null === UD || void 0 === UD || UD(XD)(DD)
              },
              pointerDown: xD,
              pointerUp: dD,
              draggedInfo: null,
              specialItemInfo: FD,
              variation: "Salvaging Table"
            })
          }), (0, zD.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, zD.jsx)(Vs.h, {
              className: "SalvageButton",
              onClick: eD ? () => {
                const {
                  idx: DD,
                  name: JD,
                  amount: sD
                } = FD;
                yD.gameBridge.send("salvageItem", {
                  slot: DD,
                  name: JD,
                  amount: sD
                }) && (tD(null), kD(null))
              } : void 0,
              disabled: !eD,
              children: jD ? jD.salvageable ? jD.produces.some((DD => {
                let {
                  amt: JD
                } = DD;
                return JD < 1
              })) ? (0, zD.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, zD.jsx)("div", {
                  className: "SalvageText Error",
                  children: uD("salvagingTable:notEnoughResources")
                })
              }) : pD < jD.produces.length ? (0, zD.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, zD.jsx)("div", {
                  className: "SalvageText Error",
                  children: uD("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, zD.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, zD.jsx)("div", {
                  className: "SalvageText",
                  children: uD("salvagingTable:salvage")
                }), (0, zD.jsx)("div", {
                  className: "SalvageIcons",
                  children: jD.produces.map(((DD, JD) => {
                    let {
                      item: FD,
                      amt: kD
                    } = DD;
                    return (0, zD.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: FD,
                        amount: Math.floor(kD)
                      })
                    }, JD)
                  }))
                })]
              }) : (0, zD.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, zD.jsx)("div", {
                  className: "SalvageText Error",
                  children: uD("salvagingTable:unsalvageable")
                })
              }) : (0, zD.jsx)(zD.Fragment, {})
            })
          })]
        })]
      })
    }
    var hp = FD(132),
      rp = FD(12684),
      Gp = FD(5333),
      Bp = FD(2204),
      Lp = FD(11887),
      Sp = FD(2192);

    function fp(DD, JD) {
      const FD = DD.map((DD => {
          let {
            items: JD
          } = DD;
          return function(DD) {
            return JSON.stringify([...new Set(DD)].sort())
          }(JD)
        })),
        kD = new Map;
      for (const xD of FD) {
        var sD;
        kD.set(xD, (null !== (sD = kD.get(xD)) && void 0 !== sD ? sD : 0) + 1)
      }
      const UD = new Map;
      return DD.map(((DD, sD) => {
        let {
          items: xD,
          amt: dD
        } = DD, uD = 0;
        const pD = [];
        for (const FD of new Set(xD)) {
          const DD = JD(FD);
          uD += DD, DD > 0 && pD.push(FD)
        }
        0 === pD.length && pD.push(xD[0]);
        const zD = FD[sD];
        let jD = uD;
        if (kD.get(zD) > 1) {
          var tD;
          const DD = null !== (tD = UD.get(zD)) && void 0 !== tD ? tD : uD;
          jD = Math.max(Math.min(dD, DD), 0), UD.set(zD, DD - jD)
        }
        return {
          shownItems: pD,
          need: dD,
          have: jD,
          missing: Math.max(dD - jD, 0)
        }
      }))
    }

    function np(DD, JD, FD) {
      const kD = DD.trim().toLowerCase();
      if ("" === kD) return 0;
      let sD = null;
      for (const UD of JD) {
        const DD = UD.toLowerCase().indexOf(kD);
        if (0 === DD) return 0;
        DD > 0 && (sD = 1)
      }
      if (null !== sD) return sD;
      for (const UD of FD)
        if (UD.toLowerCase().includes(kD)) return 2;
      return null
    }

    function qp(DD) {
      return DD.map((DD => {
        var JD;
        return DD ? {
          name: DD.name,
          amount: null !== (JD = DD.amount) && void 0 !== JD ? JD : 1
        } : null
      }))
    }

    function Ip(DD) {
      return DD < 1e3 ? `${DD}` : DD < 1e4 ? Math.floor(DD / 100) / 10 + "k" : `${Math.floor(DD/1e3)}k`
    }
    var cp = FD(42225),
      Cp = FD(4575);
    const Zp = Vs.h,
      Vp = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      bp = () => {
        const DD = (0, wJ.g)();
        return DD ? DD.getPadRepeatTiming(Vp) : Vp
      };

    function Tp(DD, JD, FD) {
      var kD, sD;
      const UD = (0, wD.u)(JD, DD);
      let xD = null === (kD = JD[DD]) || void 0 === kD ? void 0 : kD.description;
      if (FD && (null === (sD = (0, cp.d)().get(DD)) || void 0 === sD || !sD.hideIngredients)) {
        xD ? (xD = (0, PD.Cb)(xD), xD.push({
          str: "\n"
        })) : xD = [], xD.push({
          str: "\n"
        }), xD.push({
          str: "Can be crafted from:\n"
        });
        for (const DD of FD) "string" === typeof DD && (xD.push({
          icon: DD,
          style: {
            fontSize: "1.5em"
          }
        }), xD.push({
          str: " "
        }), xD.push(...(0, PD.Cb)((0, wD.u)(JD, DD))), xD.push({
          str: "\n"
        }))
      }
      return {
        name: UD,
        desc: xD
      }
    }

    function ip(DD) {
      let {
        name: JD,
        Up: FD
      } = DD;
      return `${JD}_${FD}`
    }

    function mp(DD) {
      var JD;
      let {
        onClick: FD,
        itemName: kD,
        recipeId: UD,
        isSelected: dD,
        haveIngredients: uD,
        craftable: jD,
        setHovered: tD,
        padActions: eD,
        marked: yD,
        lock: hD,
        itemInfo: rD
      } = DD;
      const GD = (0, sD.useRef)(null);
      return (0, Lp.f)(GD, {
        press: DD => !uD || "secondary" === DD && !jD ? (eD.refuse(), !1) : "primary" === DD ? (eD.choose(), !0) : eD.craft(),
        release: eD.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, zD.jsxs)("div", {
        ref: GD,
        className: xD()("InvenItem", {
          CraftableItemNotEnoughIngredients: !uD && !hD,
          CraftableItemMarked: yD,
          CraftableItemLocked: void 0 !== hD,
          CraftableItemLockedFar: (null !== (JD = null === hD || void 0 === hD ? void 0 : hD.stepsAway) && void 0 !== JD ? JD : 1) > 1
        }),
        "data-recipe-key": UD,
        "data-pad-inventory-default": dD ? "" : void 0,
        onClick: FD,
        style: {
          cursor: dD ? null : "pointer"
        },
        onPointerEnter: DD => {
          null === tD || void 0 === tD || tD(!0, Tp(kD, rD)), !dD && (0, Sp.n)(DD.nativeEvent) && (0, sJ.h)() && FD()
        },
        onPointerLeave: () => {
          null === tD || void 0 === tD || tD(!1)
        },
        children: [(0, zD.jsx)(KD.c, {
          itemName: kD,
          amount: 1
        }), yD && (0, zD.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), hD && (0, zD.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, zD.jsx)(MD.e, {
            name: "lock"
          }), (0, zD.jsx)(pD.d, {
            text: hD.tag
          })]
        })]
      })
    }

    function Kp(DD) {
      let {
        idx: JD,
        status: FD,
        shownItem: kD,
        dim: UD,
        onHoverStart: dD,
        onHoverEnd: uD,
        onPadBack: pD
      } = DD;
      const jD = (0, sD.useRef)(null);
      (0, Lp.f)(jD, {
        press: () => !1,
        back: pD,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const tD = FD.need > 0 ? Math.min(FD.have / FD.need, 1) : 1;
      return (0, zD.jsxs)("div", {
        ref: jD,
        className: xD()("CupTile", {
          Short: FD.missing > 0
        }),
        style: {
          width: UD,
          height: UD
        },
        "data-craft-ingredient": JD,
        onPointerEnter: dD,
        onPointerLeave: uD,
        children: [(0, zD.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${tD})`
          }
        }), (0, zD.jsx)(KD.c, {
          itemName: kD,
          amount: 0
        }), (0, zD.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [Ip(FD.have), "/", Ip(FD.need)]
        })]
      })
    }

    function Ep(DD) {
      var JD, FD, kD, UD, dD;
      let {
        show: uD,
        recipeItem: {
          name: jD,
          Up: tD,
          requires: eD,
          produces: hD,
          haveIngredients: rD
        },
        detail: GD,
        onCraft: BD,
        setHovered: LD,
        craftButtonRef: SD,
        onPadBack: fD,
        showPadShortcut: nD,
        refusedCount: ID,
        lock: cD,
        itemInfo: CD
      } = DD;
      const {
        t: ZD
      } = (0, qD.I)(), VD = null !== GD && !GD.roomForOne, bD = null !== (JD = null === GD || void 0 === GD ? void 0 : GD.craftAllTimes) && void 0 !== JD ? JD : 0, TD = fp(eD, (DD => {
        var JD;
        return null !== (JD = null === GD || void 0 === GD ? void 0 : GD.amounts[DD]) && void 0 !== JD ? JD : 0
      }));
      let iD = "4rem",
        mD = 4;
      3 === eD.length || 4 === eD.length ? iD = "3.75rem" : eD.length >= 5 && (iD = "3rem"), 4 === eD.length ? mD = 2 : eD.length <= 6 && (mD = 3);
      const ED = `calc(${mD} * ${iD} + ${mD-1} * 0.4rem + 1px)`,
        YD = (0, sD.useRef)(null),
        MD = (0, sD.useRef)(null);
      (0, sD.useLayoutEffect)((() => {
        YD.current.scrollTop = 0
      }), [jD, tD]);
      const ND = (0, sD.useRef)(ID);
      (0, sD.useEffect)((() => {
        if (ID === ND.current) return;
        ND.current = ID;
        const DD = (0, Cp.b)() ? [{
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
        for (const kD of null !== (JD = null === (FD = YD.current) || void 0 === FD ? void 0 : FD.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== JD ? JD : []) {
          var JD, FD;
          kD.animate(DD, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [ID]);
      const aD = (DD, JD, FD) => {
          var kD;
          if ((0, cp.d)().has(jD)) return void(FD && clearInterval(RD.current));
          const sD = null !== (kD = null === GD || void 0 === GD ? void 0 : GD.resultStackable) && void 0 !== kD && kD,
            UD = qp(yD.gameBridge.latest("inventory").player),
            {
              xp: xD,
              Bz: dD,
              amountAddedToSlot: uD
            } = yD.gameBridge.send("craftRecipe", {
              name: jD,
              Up: tD,
              times: JD || DD && sD ? null : 1
            });
          if (xD > 0) {
            const JD = [],
              kD = new Set(eD.flatMap((DD => {
                let {
                  items: JD
                } = DD;
                return JD
              }))),
              xD = function(DD, JD, FD) {
                const kD = [];
                for (let sD = 0; sD < DD.length; sD++) {
                  const UD = DD[sD];
                  if (!UD || !FD.has(UD.name)) continue;
                  const xD = JD[sD],
                    dD = (null === xD || void 0 === xD ? void 0 : xD.name) === UD.name ? xD.amount : 0;
                  dD < UD.amount && kD.push({
                    idx: sD,
                    itemName: UD.name,
                    amount: UD.amount - dD
                  })
                }
                return kD
              }(UD, qp(yD.gameBridge.latest("inventory").player), kD).slice(0, 12),
              zD = FD ? 0 : Math.min(50, 400 / xD.length),
              tD = FD ? 220 : 320;
            for (const DD of xD) {
              var pD;
              const FD = eD.findIndex((JD => {
                  let {
                    items: FD
                  } = JD;
                  return FD.includes(DD.itemName)
                })),
                kD = null === (pD = YD.current) || void 0 === pD ? void 0 : pD.querySelector(`[data-craft-ingredient="${FD}"]`),
                sD = (0, wD.g)(DD.idx);
              kD && sD && JD.push({
                kind: "ingredient",
                itemName: DD.itemName,
                amount: DD.amount,
                Bz: DD.idx,
                from: sD,
                to: (0, wD.g)(kD),
                delayMs: Math.round(JD.length * zD),
                durationMs: tD
              })
            }
            let hD;
            if (null !== dD && uD > 0 && MD.current) {
              const DD = JD.length > 0 ? JD[JD.length - 1].delayMs + .6 * tD : 0;
              hD = {
                itemName: jD,
                amount: uD,
                Bz: dD,
                from: (0, wD.g)(MD.current),
                delayMs: Math.round(DD)
              }
            }
            BD(hD, DD && !sD ? dD : null, JD), Xu.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        RD = (0, sD.useRef)(null);
      (0, sD.useEffect)((() => () => {
        clearInterval(RD.current)
      }), []);
      const HD = (DD, JD) => {
          aD(DD, !1, !1), clearInterval(RD.current), JD && (RD.current = setTimeout((() => {
            RD.current = setInterval((() => {
              aD(DD, !1, !0)
            }), JD.intervalMs)
          }), JD.initialDelayMs))
        },
        oD = () => {
          clearInterval(RD.current)
        },
        gD = !rD || VD || Boolean(cD),
        vD = (0, sD.useRef)(null),
        PD = null !== (FD = null === (kD = (0, yF.b)()) || void 0 === kD ? void 0 : kD.hideButtonHints) && void 0 !== FD && FD,
        lD = null !== (UD = null === (dD = (0, wJ.g)()) || void 0 === dD ? void 0 : dD.getBoundButton("inventorySecondary")) && void 0 !== UD ? UD : null,
        OD = () => !gD && (aD(!1, !0, !1), !0);
      (0, Lp.f)(SD, {
        press: DD => "secondary" === DD ? OD() : !gD && (HD(!1, bp()), !0),
        release: oD,
        back: fD,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, Lp.f)(vD, {
        press: OD,
        back: fD,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [QD, XD] = (0, sD.useState)(0), [WD, AD] = (0, sD.useState)(null);
      (0, sD.useEffect)((() => {
        if (!0 === uD) {
          XD(0);
          const DD = setInterval((() => {
            XD((DD => DD + 1))
          }), 1e3);
          return () => {
            clearInterval(DD)
          }
        }
        return () => {}
      }), [uD]);
      const DJ = null === GD || void 0 === GD ? void 0 : GD.ingredientsCraftedFrom,
        JJ = (0, sD.useRef)(LD);
      (0, sD.useEffect)((() => {
        JJ.current = LD
      }), [LD]);
      const FJ = !(null === cD || void 0 === cD || !cD.hideIngredients);
      (0, sD.useEffect)((() => {
        var DD, JD;
        if (!WD) return;
        if (FJ) return AD(null), void(null === (JD = JJ.current) || void 0 === JD || JD.call(JJ, !1));
        const FD = WD[QD % WD.length];
        null === (DD = JJ.current) || void 0 === DD || DD.call(JJ, !0, Tp(FD, CD, null === DJ || void 0 === DJ ? void 0 : DJ[FD]))
      }), [WD, QD, CD, DJ, FJ]);
      const kJ = !!cD,
        sJ = (0, sD.useRef)(!1);
      (0, sD.useEffect)((() => {
        var DD;
        kJ && (clearInterval(RD.current), FJ && sJ.current && (sJ.current = !1, null === (DD = JJ.current) || void 0 === DD || DD.call(JJ, !1)))
      }), [kJ, FJ]);
      const UJ = (0, wD.u)(CD, jD);
      return (0, zD.jsxs)("div", {
        ref: YD,
        className: "CraftableInfo SmallTextBold",
        children: [(0, zD.jsx)("div", {
          className: "CraftableHeader",
          children: (0, zD.jsx)(pD.d, {
            text: UJ
          })
        }), !FJ && (0, zD.jsx)("div", {
          className: xD()("CraftableIngredients", {
            Compact: eD.length >= 5
          }),
          style: {
            maxWidth: ED
          },
          children: TD.map(((DD, JD) => {
            const FD = DD.shownItems[QD % DD.shownItems.length];
            return (0, zD.jsx)(Kp, {
              idx: JD,
              status: DD,
              shownItem: FD,
              dim: iD,
              onHoverStart: () => {
                AD(DD.shownItems)
              },
              onHoverEnd: () => {
                AD(null), null === LD || void 0 === LD || LD(!1)
              },
              onPadBack: fD
            }, JD)
          }))
        }), cD && (0, zD.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, zD.jsx)(pD.d, {
            text: cD.reason
          })
        }), !cD && (!rD || VD) && (0, zD.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!rD && "Missing ingredients", (0, zD.jsx)("br", {}), VD && "Inventory is full"]
        }), !FJ && (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsxs)(Zp, {
            ref: SD,
            className: "DoCraftButton",
            onPointerDown: DD => {
              HD((0, wD.w)(DD), (0, Sp.n)(DD.nativeEvent) ? bp() : Vp)
            },
            onPointerUp: oD,
            onPointerLeave: oD,
            disabled: gD,
            children: [nD && lD && !gD && !PD && (0, zD.jsx)(eF.e, {
              className: "CraftShortcutGlyph",
              glyph: lD
            }), (0, zD.jsx)("div", {
              ref: MD,
              className: "DoCraftItem",
              onPointerEnter: () => {
                sJ.current = !0, null === LD || void 0 === LD || LD(!0, Tp(jD, CD))
              },
              onPointerLeave: () => {
                sJ.current = !1, null === LD || void 0 === LD || LD(!1)
              },
              children: (0, zD.jsx)(KD.c, {
                itemName: jD,
                amount: hD
              })
            })]
          }), (0, zD.jsxs)(Zp, {
            ref: vD,
            className: "DoCraftAllButton",
            onPointerDown: DD => {
              aD((0, wD.w)(DD), !0, !1)
            },
            disabled: gD,
            children: [(0, zD.jsx)("span", {
              className: "CraftAllLabel",
              children: ZD("general:craftAll")
            }), bD > 0 && (0, zD.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", Ip(bD)]
            })]
          })]
        })]
      })
    }

    function Yp(DD) {
      let {
        selectedIdx: JD,
        hidden: FD
      } = DD;
      const kD = (0, WD.w)(),
        UD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => {
        const DD = UD.current,
          kD = null === DD || void 0 === DD ? void 0 : DD.parentElement;
        if (!kD || !DD) return;
        const sD = kD.querySelector(".CraftableItems"),
          xD = () => {
            var UD, xD;
            if (FD) return void(DD.style.opacity = "0");
            const dD = null === sD || void 0 === sD ? void 0 : sD.children[JD],
              uD = null === (UD = null !== (xD = null === dD || void 0 === dD ? void 0 : dD.querySelector(".InvenItem")) && void 0 !== xD ? xD : dD) || void 0 === UD ? void 0 : UD.getBoundingClientRect();
            if (!uD || 0 === uD.width) return void(DD.style.opacity = "0");
            const pD = kD.getBoundingClientRect();
            DD.style.opacity = "1", DD.style.width = `${uD.width}px`, DD.style.height = `${uD.height}px`, DD.style.transform = `translate(${uD.left-pD.left+kD.scrollLeft}px, ${uD.top-pD.top+kD.scrollTop}px)`
          };
        xD();
        const dD = new MutationObserver(xD),
          uD = new ResizeObserver(xD);
        return uD.observe(kD), sD && (dD.observe(sD, {
          childList: !0,
          subtree: !0
        }), uD.observe(sD)), () => {
          dD.disconnect(), uD.disconnect()
        }
      }), [JD, FD]), (0, zD.jsx)("div", {
        ref: UD,
        className: xD()("SelectionReticle", {
          Secondary: kD
        })
      })
    }

    function Mp(DD, JD, FD) {
      return DD ? (0, hp.b)(rp.h, DD) ? Np(DD, JD, FD) : DD : FD("classicGame:handCrafting")
    }

    function Np(DD, JD, FD) {
      var kD;
      const sD = null === (kD = JD[DD]) || void 0 === kD ? void 0 : kD.displayName;
      if ("string" === typeof sD) return FD(sD);
      const UD = yD.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(sD) ? sD.map((DD => {
        if ("string" === typeof DD) return DD;
        if ("translationKey" in DD) return FD(DD.translationKey, (0, qD.u)(DD.params, UD));
        if ("str" in DD) {
          if ("string" === typeof DD.str) return DD.str;
          if ("translationKey" in DD.str) return FD(DD.str.translationKey, (0, qD.u)(DD.str.params, UD))
        }
        return ""
      })).join("") : sD && "translationKey" in sD ? FD(sD.translationKey, (0, qD.u)(sD.params, UD)) : DD
    }

    function ap(DD, JD) {
      return DD === JD || null !== DD && null !== JD && DD.name === JD.name && DD.Up === JD.Up
    }

    function Rp(DD) {
      var JD, FD, kD;
      let {
        show: UD,
        onCraft: xD,
        dispatchSelectedCraftable: dD,
        selectedCraftable: uD,
        craftingStation: pD,
        setHovered: jD
      } = DD;
      const {
        t: tD
      } = (0, qD.I)(), [eD, hD] = (0, sD.useState)(""), [rD, GD] = (0, sD.useState)(0);
      (0, sD.useEffect)((() => {
        UD || (hD(""), GD((DD => DD + 1)))
      }), [UD]);
      const [BD, LD] = (0, sD.useState)(pD);
      BD !== pD && (LD(pD), "" !== eD && (hD(""), GD((DD => DD + 1))));
      const SD = (0, sD.useRef)(null),
        fD = (0, sD.useRef)(null),
        nD = (0, sJ.k)(),
        ID = nD.showing && "recipe" === nD.kind,
        [cD, CD] = (0, sD.useState)(0),
        ZD = null !== pD && void 0 !== pD ? pD : null,
        VD = (0, sD.useRef)(null),
        bD = DD => {
          return !((JD = VD.current) === (FD = DD) || null !== JD && null !== FD && JD.station === FD.station && ap(JD.recipe, FD.recipe)) && (VD.current = DD, yD.gameBridge.send("focusCrafting", DD), !0);
          var JD, FD
        };
      bD(UD ? {
        station: ZD,
        recipe: (null === (JD = VD.current) || void 0 === JD ? void 0 : JD.station) === ZD ? VD.current.recipe : null
      } : null);
      let TD = yD.gameBridge.latest("crafting");
      const iD = (0, QD.l)("itemInfo"),
        mD = "" !== eD.trim(),
        KD = (0, cp.B)(),
        ED = (0, cp.x)(),
        YD = (0, cp.C)(),
        MD = function(DD, JD) {
          const [FD, kD] = (0, sD.useState)(!1);
          (0, sD.useEffect)((() => {
            if (!DD) return void kD(!1);
            const JD = setTimeout((() => {
              kD(!0)
            }), 0);
            return () => {
              clearTimeout(JD)
            }
          }), [DD]);
          const UD = DD && FD,
            xD = (0, sD.useRef)({
              station: JD,
              at: new Map
            });
          return (xD.current.station !== JD || !UD && xD.current.at.size > 0) && (xD.current = {
            station: JD,
            at: new Map
          }), UD ? xD.current.at : null
        }(UD, pD);
      let ND = TD.recipes.filter((DD => {
        let {
          listed: JD
        } = DD;
        return JD
      }));
      if (mD) {
        const DD = [];
        for (const JD of TD.recipes) {
          var aD;
          const FD = null !== (aD = ED.get(JD.name)) && void 0 !== aD && aD.hideIngredients ? [] : JD.requires.flatMap((DD => {
              let {
                items: JD
              } = DD;
              return JD.flatMap((DD => [DD, Np(DD, iD, tD)]))
            })),
            kD = np(eD, [JD.name, Np(JD.name, iD, tD)], FD);
          null !== kD && DD.push({
            item: JD,
            rank: kD
          })
        }
        DD.sort(((DD, JD) => DD.rank - JD.rank)), ND = DD.map((DD => {
          let {
            item: JD
          } = DD;
          return JD
        }))
      } else {
        if (MD && MD.size > 0) {
          const DD = TD.recipes.filter((DD => !DD.listed && MD.has(ip(DD))));
          ND = ND.concat(DD)
        }
        ND = (0, cp.h)(ND, KD, ED, YD), MD && (ND = (0, cp.g)(ND, MD, ip))
      }
      const RD = DD => ND.find((JD => ip(JD) === DD)),
        HD = `${pD}|${eD}`,
        [oD, gD] = (0, sD.useState)(null),
        vD = (null === oD || void 0 === oD ? void 0 : oD.context) === HD ? oD.key : null,
        PD = uD ? ip(uD) : null,
        lD = null !== (FD = null !== (kD = RD(PD)) && void 0 !== kD ? kD : RD(vD)) && void 0 !== FD ? FD : ND[0],
        OD = lD ? ip(lD) : null,
        XD = lD ? {
          name: lD.name,
          Up: lD.Up
        } : null;
      UD && bD({
        station: ZD,
        recipe: XD
      }) && (TD = yD.gameBridge.latest("crafting")), OD !== PD && OD !== vD && gD(OD ? {
        context: HD,
        key: OD
      } : null), (0, sD.useEffect)((() => () => {
        VD.current = null, yD.gameBridge.send("focusCrafting", null)
      }), []);
      const wD = ap(TD.detail, XD) ? TD.detail : null,
        WD = null !== wD && !wD.roomForOne,
        AD = ND.findIndex((DD => ip(DD) === ip(lD))),
        DJ = () => fD.current ? (0, Lp.d)(fD.current) : null,
        JJ = (0, sD.useRef)(null),
        FJ = (0, sD.useRef)(0);
      FJ.current++;
      const kJ = FJ.current;
      (0, sD.useEffect)((() => {
        const DD = JJ.current;
        if (!DD || kJ <= DD.afterRender) return;
        if (JJ.current = null, DD.key !== OD) return;
        const JD = DJ();
        var FD;
        null !== JD && void 0 !== JD && JD.press("primary") && !DD.held && (null === (FD = JD.release) || void 0 === FD || FD.call(JD))
      }));
      const UJ = DD => {
          const JD = {
            name: DD.name,
            Up: DD.Up
          };
          return {
            choose: () => {
              dD(JD), (0, lu.s)(fD.current)
            },
            craft: () => {
              var DD, FD;
              return dD(JD), ip(JD) !== ip(lD) ? (JJ.current = {
                key: ip(JD),
                held: !0,
                afterRender: FJ.current
              }, !0) : null !== (DD = null === (FD = DJ()) || void 0 === FD ? void 0 : FD.press("primary")) && void 0 !== DD && DD
            },
            stopCraft: () => {
              var DD, JD;
              JJ.current ? JJ.current.held = !1 : null === (DD = DJ()) || void 0 === DD || null === (JD = DD.release) || void 0 === JD || JD.call(DD)
            },
            refuse: () => {
              ip(JD) !== ip(lD) && dD(JD), CD((DD => DD + 1))
            }
          }
        },
        xJ = () => {
          var DD, JD, FD;
          (0, lu.s)(null !== (DD = null === (JD = SD.current) || void 0 === JD || null === (FD = JD.querySelector(".CraftableItems")) || void 0 === FD ? void 0 : FD.children[AD]) && void 0 !== DD ? DD : null)
        },
        dJ = ND.map(ip).join("|"),
        uJ = (0, sD.useRef)(dJ);
      return (0, sD.useEffect)((() => {
        uJ.current !== dJ && (uJ.current = dJ, ID && AD >= 0 && (0, sJ.h)() && xJ())
      })), (0, zD.jsxs)("div", {
        className: "Craftables",
        children: [(0, zD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Mp(pD, iD, tD)
        }), (0, zD.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, zD.jsx)(Bp.b, {
            className: "CraftingSearch",
            placeholderText: tD("general:searchRecipes"),
            defaultValue: eD,
            maxLength: 100,
            onValueChange: DD => {
              hD(DD)
            },
            blurOnEnter: !0
          }, rD), 0 === ND.length && mD && (0, zD.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: tD("general:noRecipesMatchSearch")
          }), ND.length > 0 && (0, zD.jsxs)(zD.Fragment, {
            children: [(0, zD.jsxs)("div", {
              ref: SD,
              className: "CraftablesLeftSide",
              children: [(0, zD.jsx)(Gp.e, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(ND.map((DD => {
                  let {
                    name: JD,
                    Up: FD,
                    haveIngredients: kD
                  } = DD;
                  return {
                    name: JD,
                    Up: FD,
                    haveIngredients: kD
                  }
                })))],
                observing: UD,
                children: ND.map((DD => {
                  const {
                    name: JD,
                    Up: FD,
                    haveIngredients: kD
                  } = DD, sD = ip(DD);
                  return (0, zD.jsx)(mp, {
                    recipeId: sD,
                    itemName: JD,
                    onClick: () => {
                      dD({
                        name: JD,
                        Up: FD
                      })
                    },
                    isSelected: ip(lD) === sD,
                    haveIngredients: kD,
                    craftable: kD && !ED.has(JD) && !(ip(lD) === sD && WD),
                    setHovered: jD,
                    padActions: UJ(DD),
                    marked: KD.has(JD),
                    lock: ED.get(JD),
                    itemInfo: iD
                  }, sD)
                }))
              }), (0, zD.jsx)(Yp, {
                selectedIdx: AD,
                hidden: ID && nD.steppingSlots
              })]
            }), (0, zD.jsx)(Ep, {
              show: UD,
              recipeItem: lD,
              detail: wD,
              onCraft: xD,
              setHovered: jD,
              craftButtonRef: fD,
              onPadBack: xJ,
              showPadShortcut: ID,
              refusedCount: cD,
              lock: ED.get(lD.name),
              itemInfo: iD
            })]
          })]
        })]
      })
    }
    var Hp = FD(2942),
      op = FD(11854);
    class gp {
      constructor(DD, JD, FD) {
        this.commit = DD, this.delayMs = JD, this.defers = FD, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const DD = this.pending;
          null !== DD && (this.pending = null, this.commit(DD))
        }
      }
      type(DD) {
        this.pending = DD, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(DD) {
        var JD;
        return null !== (JD = this.pending) && void 0 !== JD ? JD : DD
      }
      isHeld() {
        return this.held
      }
      setHeld(DD) {
        this.held = DD, DD || this.flush()
      }
    }

    function vp(DD, JD) {
      for (let FD = DD.indexOf(JD); - 1 !== FD; FD = DD.indexOf(JD, FD + 1))
        if (0 === FD || !/[\p{L}\p{N}]/u.test(DD[FD - 1])) return !0;
      return !1
    }

    function Pp(DD) {
      return null === DD ? "creativeInventory:all" : `creativeInventory:${DD}`
    }

    function lp(DD) {
      let {
        category: JD
      } = DD;
      return null === JD ? (0, zD.jsx)(MD.e, {
        name: "layer-group"
      }) : (0, zD.jsx)(KD.c, {
        itemName: aU.creativeItemCategoryIcons[JD],
        amount: 0
      })
    }

    function Op(DD) {
      let {
        labelKey: JD,
        isSelected: FD,
        onSelect: kD,
        setHovered: sD,
        children: UD
      } = DD;
      return (0, zD.jsx)("div", {
        className: xD()("CreativeCategoryTab", {
          Selected: FD
        }),
        onClick: kD,
        onPointerEnter: DD => {
          (0, wD.t)(DD) || sD(!0, {
            name: {
              translationKey: JD
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          sD(!1)
        },
        children: UD
      })
    }

    function Qp(DD) {
      let {
        categories: JD,
        selectedCategory: FD,
        onSelect: kD
      } = DD;
      const {
        t: UD
      } = (0, qD.I)(), [dD, uD] = (0, sD.useState)(!1), pD = (0, sD.useRef)(null), jD = (0, sD.useCallback)((() => {
        uD(!1)
      }), []);
      return (0, Hp.c)(pD, jD), (0, zD.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: pD,
        children: [(0, zD.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            uD(!dD)
          },
          children: [(0, zD.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, zD.jsx)(lp, {
              category: FD
            })
          }), (0, zD.jsx)("span", {
            children: UD(Pp(FD))
          }), (0, zD.jsx)(MD.e, {
            name: dD ? "caret-up" : "caret-down"
          })]
        }), dD && (0, zD.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: JD.map((DD => (0, zD.jsxs)("div", {
            className: xD()("CreativeCategoryDropdownOption", {
              Selected: FD === DD
            }),
            onClick: () => {
              kD(DD), uD(!1)
            },
            children: [(0, zD.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, zD.jsx)(lp, {
                category: DD
              })
            }), (0, zD.jsx)("span", {
              children: UD(Pp(DD))
            })]
          }, null !== DD && void 0 !== DD ? DD : "all")))
        })]
      })
    }
    const Xp = (0, sD.memo)((function(DD) {
      let {
        creativeScrollDiv: JD,
        playerInvenNumSlots: FD,
        getSetHoveringForIdx: kD,
        getPointerDownForIdx: UD,
        getPointerUpForIdx: dD,
        creativeSearchVal: pD,
        setCreativeSearchVal: jD,
        creativeCategory: tD,
        setCreativeCategory: eD,
        show: hD
      } = DD;
      const {
        t: rD
      } = (0, qD.I)(), GD = (0, QD.l)("creativeVisibility"), {
        userContext: LD
      } = (0, BD.b)(), nD = (0, fD.n)("canUseDevCreativeItems"), ID = LD.playerHasRank("developer") || !!nD, cD = (0, sD.useMemo)((() => Wp("", GD, ID)), [GD, ID]);
      (0, sD.useEffect)((() => {
        const DD = (0, aU.creativeItemIds)();
        yD.gameBridge.send("prewarmCreativeIcons", cD.filter((JD => !(0, aU.showOnlyInCreativeCategory)(DD[JD]))).slice(0, 63).map((JD => String(DD[JD]))))
      }), [cD]);
      const CD = (0, sD.useMemo)((() => {
          const DD = (0, aU.creativeItemIds)(),
            JD = new Set(cD.map((JD => (0, aU.creativeCategoryOf)(DD[JD]))));
          return aU.creativeItemCategories.filter((DD => JD.has(DD)))
        }), [cD]),
        ZD = null !== tD && CD.includes(tD) ? tD : null,
        VD = (0, sD.useMemo)((() => "" === pD ? cD : Wp(pD, GD, ID)), [cD, pD, GD, ID]),
        bD = (0, sD.useMemo)((() => {
          const DD = (0, aU.creativeItemIds)();
          return null !== ZD ? VD.filter((JD => (0, aU.creativeCategoryOf)(DD[JD]) === ZD)) : "" === pD ? VD.filter((JD => !(0, aU.showOnlyInCreativeCategory)(DD[JD]))) : VD
        }), [VD, ZD, pD]),
        TD = kD();

      function iD(DD) {
        eD(DD), JD.current.scrollTop = 0
      }
      const mD = [null, ...CD],
        {
          isTouchScreen: KD
        } = (0, SD.p)(["isTouchScreen"]),
        ED = !KD,
        YD = (0, sD.useRef)(null),
        [ND, aD] = (0, sD.useState)(0);
      (0, sD.useEffect)((() => {
        const DD = YD.current;
        if (!DD) return;
        const JD = new ResizeObserver((DD => {
          aD(DD[0].contentRect.height)
        }));
        return JD.observe(DD), () => {
          JD.disconnect()
        }
      }), [ED]);
      const RD = (0, sD.useRef)(null),
        HD = (0, sD.useCallback)((function DD() {
          "up" === RD.current ? JD.current.scrollTop -= 10 : "down" === RD.current && (JD.current.scrollTop += 10), RD.current && requestAnimationFrame(DD)
        }), [JD]),
        oD = (0, sD.useCallback)((function(DD) {
          RD.current || (RD.current = DD, HD())
        }), [HD]);

      function gD() {
        RD.current = null
      }
      const vD = (0, sD.useRef)({
        creativeSearchVal: pD,
        setCreativeSearchVal: jD
      });
      vD.current = {
        creativeSearchVal: pD,
        setCreativeSearchVal: jD
      };
      const [PD] = (0, sD.useState)((() => new gp((DD => {
        vD.current.setCreativeSearchVal(DD)
      }), 250, WD.j))), lD = DD => {
        var FD;
        null === (FD = JD.current) || void 0 === FD || FD.classList.toggle("CreativeItemSlotsStale", DD)
      };
      (0, uD.f)(op.d, (DD => {
        PD.setHeld(DD), DD || lD(!1)
      })), (0, sD.useEffect)((() => PD.flush), [PD]);
      const OD = (0, zD.jsx)(Bp.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: pD,
          maxLength: 1e4,
          onValueChange: (DD, JD) => {
            "" === PD.getTyped(vD.current.creativeSearchVal) && "" !== DD && eD(null), PD.type(DD), lD(PD.isHeld())
          },
          onEnter: PD.flush,
          blurOnEnter: !0
        }),
        XD = (0, zD.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [KD && (0, zD.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, zD.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                oD("up")
              },
              onPointerLeave: gD,
              onPointerUp: gD,
              children: (0, zD.jsx)(MD.e, {
                name: "arrow-up"
              })
            }), (0, zD.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                oD("down")
              },
              onPointerLeave: gD,
              onPointerUp: gD,
              children: (0, zD.jsx)(MD.e, {
                name: "arrow-up"
              })
            })]
          }), (0, zD.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: JD,
            children: [0 === bD.length && "" !== pD && (0, zD.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: rD("general:noResults")
            }), (0, zD.jsx)(Gp.e, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [pD, ZD],
              observerRoot: "CreativeItemSlots",
              observing: hD,
              children: bD.map((DD => {
                const JD = FD + DD;
                return (0, zD.jsx)(FJ, {
                  idx: JD,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: kD(JD),
                  pointerDown: UD(JD),
                  pointerUp: dD(JD)
                }, JD)
              }))
            })]
          })]
        });
      return (0, zD.jsxs)("div", {
        className: xD()("CreativeItemSlotsWrapper", ED ? "WithRail" : "WithDropdown"),
        children: [ED && (0, zD.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: YD,
          style: {
            "--rail-height": ND > 0 ? `${ND}px` : void 0,
            "--tab-rows": Math.ceil(mD.length / 2)
          },
          children: mD.map((DD => (0, zD.jsx)(Op, {
            labelKey: Pp(DD),
            isSelected: ZD === DD,
            onSelect: () => {
              iD(DD)
            },
            setHovered: TD,
            children: (0, zD.jsx)(lp, {
              category: DD
            })
          }, null !== DD && void 0 !== DD ? DD : "all")))
        }), (0, zD.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, zD.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [OD, !ED && (0, zD.jsx)(Qp, {
              categories: mD,
              selectedCategory: ZD,
              onSelect: iD
            })]
          }), XD]
        })]
      })
    }));

    function wp(DD) {
      var JD;
      return null !== (JD = (0, NU.g)(DD)) && void 0 !== JD ? JD : ""
    }

    function Wp(DD, JD, FD) {
      let {
        publicLobby: kD,
        shownInGame: sD
      } = JD;
      const UD = DD.toLowerCase(),
        xD = (0, aU.creativeItemIds)(),
        dD = DD => {
          var JD;
          const UD = xD[DD];
          return !(0, aU.itemIsDisabled)(UD, kD, null === (JD = sD[wp(UD)]) || void 0 === JD || JD, FD)
        };
      if ("" === UD) return xD.map(((DD, JD) => JD)).filter((DD => !(0, aU.showOnlyInCreativeSearch)(xD[DD]))).filter(dD);
      const uD = function(DD, JD) {
        const FD = [],
          kD = [],
          sD = [];
        for (const [UD, xD] of DD.entries()) xD === JD ? FD.push(UD) : vp(xD, JD) ? kD.push(UD) : xD.includes(JD) && sD.push(UD);
        return [...FD, ...kD, ...sD]
      }(xD.map((DD => wp(DD).toLowerCase())), UD);
      for (const [pD, zD] of(0, aU.creativeAltNames)())
        for (const DD of zD)
          if (DD.toLowerCase().includes(UD)) {
            const DD = xD.indexOf(pD);
            uD.includes(DD) || uD.push(DD)
          } return uD.filter(dD)
    }
    var Ap = FD(42230);

    function Dz(DD) {
      return DD > eJ.j
    }

    function Jz(DD) {
      const JD = DD / 2,
        FD = [];
      for (let kD = 0; kD < JD / 6; kD++)
        for (let DD = 0; DD < 12; DD++) {
          const sD = DD < 6 ? 0 : JD;
          FD.push(sD + 6 * kD + DD % 6)
        }
      return FD
    }

    function Fz(DD) {
      let {
        numSlots: JD,
        renderSlot: FD
      } = DD;
      const {
        t: kD
      } = (0, qD.I)(), UD = (0, sD.useRef)(null);
      var xD;
      return xD = UD, (0, sD.useLayoutEffect)((() => {
        var DD;
        const JD = null === (DD = xD.current) || void 0 === DD ? void 0 : DD.closest(".InvenBody");
        if (!JD) return;
        const FD = () => {
          JD.style.zoom = "";
          const DD = parseFloat(getComputedStyle(document.documentElement).fontSize),
            FD = window.innerWidth - 2 * DD,
            kD = JD.getBoundingClientRect().width;
          kD > FD && (JD.style.zoom = "" + FD / kD)
        };
        return FD(), window.addEventListener("resize", FD), () => {
          window.removeEventListener("resize", FD), JD.style.zoom = ""
        }
      }), [xD]), (0, zD.jsxs)("div", {
        ref: UD,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, zD.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: kD("doubleChest:title")
        }), (0, zD.jsx)("div", {
          className: "GridItemSlots",
          children: Jz(JD).map((DD => FD(DD)))
        })]
      })
    }

    function kz(DD) {
      let {
        Ys: JD,
        initialPasskey: FD
      } = DD;
      const {
        t: kD
      } = (0, qD.I)(), [UD, xD] = (0, sD.useState)(FD), [dD, uD] = (0, sD.useState)(FD);
      (0, sD.useEffect)((() => {
        xD(FD), uD(FD)
      }), [...JD]);
      return (0, zD.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, zD.jsx)("div", {
          className: "SmallTextBold",
          children: kD("ironChest:currentPasskey", {
            currentPasskey: UD.join("")
          })
        }), (0, zD.jsx)(Up, {
          className: "IronChestPasskeyEditor",
          mu: dD,
          onPasskeyUpdated: uD,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            yD.gameBridge.send("changeIronChestPasskey", {
              pos: [...JD],
              mu: [...dD]
            }), xD([...dD])
          }
        })]
      })
    }

    function sz(DD, JD) {
      return "Iron" === DD.type && DD.ironChest.ownerDbId === JD
    }

    function Uz(DD) {
      let {
        variation: JD,
        canCraft: FD,
        show: kD,
        creativeMounted: sD,
        specialItemRef: UD,
        draggedInfo: dD,
        getSetHovering: uD,
        getPointerDownForIdx: pD,
        getPointerUpForIdx: jD,
        enchantingTablePosition: tD,
        enchantingTableBlockName: eD,
        selectedCraftable: yD,
        dispatchSelectedCraftable: hD,
        creativeScrollDiv: rD,
        creativeSearchVal: GD,
        setCreativeSearchVal: LD,
        creativeCategory: SD,
        setCreativeCategory: fD,
        onCraft: nD
      } = DD;
      const {
        userContext: ID
      } = (0, BD.b)(), {
        t: cD
      } = (0, qD.I)(), CD = (0, QD.h)("inventory", (DD => DD.chest)), ZD = (0, QD.h)("inventory", (DD => DD.player.length)), VD = (0, QD.h)("inventory", (DD => DD.creative));
      if (0 === ZD) return null;
      let bD, TD;
      const iD = DD => {
          const JD = ZD + DD;
          return (0, zD.jsx)(FJ, {
            idx: JD,
            draggedInfo: dD,
            specialItemInfo: UD.current,
            setHovered: uD(JD),
            pointerDown: pD(JD),
            pointerUp: jD(JD)
          }, JD)
        },
        mD = CD ? (0, Ap.c)(CD.type) : null;
      if (mD) bD = xD()("InvenLeftSideChestCustom", mD.className), TD = (0, zD.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: mD.render({
          Ys: CD.pos,
          renderSlot: iD
        })
      });
      else if (CD) {
        const DD = CD.pos,
          JD = "Iron" === CD.type || "Moonstone" === CD.type ? CD.type : "Standard";
        bD = `InvenLeftSideChest${JD}`;
        const FD = Dz(CD.numSlots);
        TD = (0, zD.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [sz(CD, ID.whamm) && (0, zD.jsx)(kz, {
            Ys: DD,
            initialPasskey: CD.ironChest.mu
          }), FD && (0, zD.jsx)(Fz, {
            numSlots: CD.numSlots,
            renderSlot: iD
          }), !FD && (0, zD.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, zD.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: cD("Moonstone" === JD ? "item:moonstoneChest" : "Iron" === JD ? "item:ironChest" : "item:chest")
            }), (0, zD.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(CD.numSlots).fill(0).map(((DD, JD) => iD(JD)))
            })]
          })]
        })
      } else if (!VD || JD && FD)
        if (FD && "Enchanting Table" === JD) bD = `InvenLeftSide${(null!==eD&&void 0!==eD?eD:"").replace(/ /gi,"")}`, TD = (0, zD.jsx)(tp, {
          specialItemInfo: UD.current,
          setHovered: uD,
          pointerDown: pD(XD),
          pointerUp: jD(XD),
          enchantingTablePosition: tD,
          enchantingTableBlockName: eD
        });
        else if (FD && "Salvaging Table" === JD) bD = "InvenLeftSideSalvagingTable", TD = (0, zD.jsx)(yp, {
        specialItemInfo: UD.current,
        setSpecialItemInfo: DD => {
          UD.current = DD
        },
        setHovered: uD,
        pointerDown: pD(XD),
        pointerUp: jD(XD)
      });
      else {
        if (!FD) return null;
        bD = `InvenLeftSide${(null!==JD&&void 0!==JD?JD:"HandCrafting").replace(/ /gi,"")}`, TD = (0, zD.jsx)(Rp, {
          show: kD,
          onCraft: nD,
          craftingStation: JD,
          selectedCraftable: yD,
          dispatchSelectedCraftable: hD,
          setHovered: uD()
        })
      } else bD = "InvenLeftSideCreative", TD = sD ? (0, zD.jsx)(Xp, {
        creativeScrollDiv: rD,
        playerInvenNumSlots: ZD,
        getSetHoveringForIdx: uD,
        getPointerDownForIdx: pD,
        getPointerUpForIdx: jD,
        creativeSearchVal: GD,
        setCreativeSearchVal: LD,
        creativeCategory: SD,
        setCreativeCategory: fD,
        show: kD
      }) : null;
      const KD = !!CD || FD && !!JD;
      return (0, zD.jsx)(Cs.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${bD}`,
        "data-pad-inventory-start": KD ? "" : void 0,
        children: TD
      })
    }
    var xz = FD(715),
      dz = FD(23374),
      uz = FD(23380),
      pz = FD(23389);
    const zz = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: FD(23393)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: uz
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: pz
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: FD(23401)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: dz
      }
    };

    function jz(DD) {
      const {
        sprite: JD,
        image: FD
      } = zz[DD];
      return mu(JD, bu.f.ITEM, FD)
    }

    function tz(DD) {
      let {
        draggedInfo: JD,
        specialItemInfo: FD,
        craftFlyAnims: kD,
        getSetHovering: sD,
        getPointerDownForIdx: UD,
        getPointerUpForIdx: xD,
        variation: dD,
        canCraft: uD,
        isNewSlot: pD
      } = DD;
      const jD = (0, QD.h)("inventory", (DD => DD.player.length));
      return 0 === jD ? null : (0, zD.jsxs)(Cs.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, zD.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(xz.b.length).fill(0).map(((DD, tD) => {
            const eD = jD - xz.b.length + tD;
            return (0, zD.jsx)(FJ, {
              idx: eD,
              draggedInfo: JD,
              specialItemInfo: FD,
              craftFlyHoldbackInfo: pJ(kD, eD),
              setHovered: sD(eD),
              pointerDown: UD(eD),
              pointerUp: xD(eD),
              defaultIconB64: jz(xz.b[tD]),
              variation: uD ? dD : void 0,
              showNewDot: pD(eD)
            }, eD)
          }))
        }), (0, zD.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(jD - 10 - xz.b.length).fill(0).map(((DD, tD) => {
            const eD = jD - xz.b.length - tD - 1;
            return (0, zD.jsx)(FJ, {
              idx: eD,
              draggedInfo: JD,
              specialItemInfo: FD,
              craftFlyHoldbackInfo: pJ(kD, eD),
              setHovered: sD(eD),
              pointerDown: UD(eD),
              pointerUp: xD(eD),
              variation: uD ? dD : void 0,
              showNewDot: pD(eD)
            }, eD)
          }))
        })]
      })
    }
    var ez = FD(3278),
      yz = FD(3261),
      hz = FD(5698);
    const rz = ["Unable to create vertex buffer"];
    let Gz = {};
    (0, yz.onGameReset)((() => {
      Gz = {}
    }));
    var Bz = FD(42235);

    function Lz(DD) {
      const {
        e: JD,
        idx: FD
      } = DD, kD = (0, wD.k)(DD.readInventory(), FD), sD = (0, wD.q)(JD); - 1 === FD ? function(DD, JD) {
        const {
          draggedInfoRef: FD,
          removeItem: kD,
          removeDraggedInfoRef: sD,
          close: UD
        } = DD;
        if (FD.current) {
          const DD = JD && FD.current.amount || 1;
          kD(FD.current.idx, DD, !0) && (FD.current.amount -= DD, FD.current.amount <= 0 && sD())
        } else JD && UD()
      }(DD, sD) : FD === XD ? function(DD, JD) {
        const {
          e: FD,
          draggedInfoRef: kD,
          specialItemRef: sD,
          moveAmtIntoSlot: UD,
          removeDraggedInfoRef: xD
        } = DD;
        if ((0, wD.w)(FD) && sD.current) sD.current = null;
        else if (kD.current && sD.current && (kD.current.idx === sD.current.idx || (0, Bz.e)(kD.current, sD.current)) && kD.current.amount > 0 && sD.current.amount > 0 && sD.current.amount < kp.g.maxItemStackSize)
          if (kD.current.idx === sD.current.idx) {
            if (JD) {
              const DD = Math.min(kD.current.amount, kp.g.maxItemStackSize - sD.current.amount);
              sD.current.amount += DD, kD.current.amount -= DD
            } else kD.current.amount--, sD.current.amount++;
            kD.current.amount <= 0 && xD()
          } else if (JD) {
          const DD = Math.min(kD.current.amount, kp.g.maxItemStackSize - sD.current.amount);
          UD(sD.current.idx, DD) && (sD.current.amount += DD)
        } else {
          UD(sD.current.idx, 1) && sD.current.amount++
        } else if (kD.current && !sD.current && !JD && kD.current.amount > 0) kD.current.amount--, sD.current = {
          idx: kD.current.idx,
          name: kD.current.name,
          attributes: kD.current.attributes,
          amount: 1
        }, kD.current.amount <= 0 && xD();
        else {
          const DD = kD.current;
          kD.current = sD.current, sD.current = DD
        }
      }(DD, sD) : (0, wD.w)(JD) ? function(DD, JD) {
        var FD, kD;
        const {
          idx: sD,
          draggedInfoRef: UD,
          specialItemRef: xD,
          canCraft: dD,
          variation: uD,
          swapSlots: pD,
          moveIntoSlots: zD
        } = DD;
        if (!JD) return;
        let jD = JD.amount;
        sD === (null === (FD = UD.current) || void 0 === FD ? void 0 : FD.idx) && (jD = UD.current.amount <= 0 ? 0 : JD.amount - UD.current.amount);
        sD === (null === (kD = xD.current) || void 0 === kD ? void 0 : kD.idx) && (jD = xD.current.amount <= 0 ? 0 : JD.amount - xD.current.amount);
        if (0 === jD) return;
        const tD = DD.readInventory(),
          eD = tD.player.length,
          yD = tD.chest,
          hD = eD - xz.b.length,
          rD = () => {
            if (!(0, WD.j)()) return void zD(10, hD, sD, jD);
            const DD = DD => {
              const FD = (0, wD.k)(tD, DD);
              return FD ? {
                amount: FD.amount,
                stacksWithMoved: (0, Bz.e)(FD, JD)
              } : null
            };
            for (const JD of ((DD, JD, FD, kD, sD) => {
                const UD = [];
                let xD = kD;
                if (null !== kD) {
                  let dD = 0;
                  for (let kD = JD; kD < FD; kD++) {
                    const JD = DD(kD);
                    null !== JD && void 0 !== JD && JD.stacksWithMoved && null !== JD.amount && JD.amount > 0 && (dD += Math.max(0, sD - JD.amount))
                  }
                  const uD = Math.min(kD, dD);
                  if (uD > 0 && (UD.push({
                      start: JD,
                      end: FD,
                      amount: uD
                    }), xD = kD - uD), xD <= 0) return UD
                }
                for (let dD = FD - 1; dD >= JD; dD--)
                  if (null === DD(dD)) {
                    UD.push({
                      start: dD,
                      end: dD + 1,
                      amount: xD
                    });
                    break
                  } return UD
              })(DD, 10, hD, jD, kp.g.maxItemStackSize)) zD(JD.start, JD.end, sD, JD.amount)
          };
        if (!dD || "Enchanting Table" !== uD && "Salvaging Table" !== uD) {
          const FD = (0, PD.Hb)(JD.name),
            kD = FD ? (0, PD.Db)(FD) : null;
          if (!xz.b.includes(FD) || sD !== kD && (0, wD.m)(tD, DD.itemInfo, kD, sD))
            if (yD)
              if (sD < eD) {
                var GD, BD;
                const [DD, JD] = null !== (GD = null === (BD = (0, Ap.c)(yD.type)) || void 0 === BD ? void 0 : BD.quickMoveRange) && void 0 !== GD ? GD : [0, yD.numSlots];
                zD(eD + DD, eD + JD, sD, jD)
              } else zD(0, eD - xz.b.length, sD, jD);
          else tD.creative ? sD < 10 ? rD() : sD < eD ? zD(0, 10, sD, jD) : zD(0, eD - xz.b.length, sD, null !== JD.amount ? kp.g.maxItemStackSize : null) : sD < 10 ? rD() : zD(0, 10, sD, jD);
          else sD < eD - xz.b.length || sD >= eD ? pD(kD, sD) : (zD(0, eD - xz.b.length, kD, jD), Xu.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else xD.current = {
          idx: sD,
          name: JD.name,
          attributes: JD.attributes,
          amount: null !== JD.amount ? jD : 0
        }
      }(DD, kD) : DD.draggedInfoRef.current ? function(DD, JD, FD, kD) {
        const {
          draggedInfoRef: sD,
          specialItemRef: UD,
          moveAmtIntoSlot: xD,
          swapSlots: dD,
          removeItem: uD,
          removeDraggedInfoRef: pD
        } = DD, zD = DD.readInventory(), jD = sD.current.idx;
        if (FD && (JD === jD || (0, Bz.e)(sD.current, FD)) && sD.current.amount > 0 && (0, wD.e)(FD) > 0 && (FD.amount < kp.g.maxItemStackSize || JD === jD)) kD ? FD.amount + sD.current.amount <= kp.g.maxItemStackSize || JD === jD ? xD(JD, sD.current.amount) : xD(JD, kp.g.maxItemStackSize - FD.amount) : xD(JD, 1);
        else if (sD.current.amount > 0 && !FD) xD(JD, kD ? sD.current.amount : 1);
        else if (kD || FD || 0 === sD.current.amount)
          if (zD.creative && !zD.chest && JD >= zD.player.length) {
            const DD = 0 === sD.current.amount ? 1 : sD.current.amount;
            uD(sD.current.idx, DD, !1) && pD()
          } else {
            var tD;
            const FD = (null === (tD = UD.current) || void 0 === tD ? void 0 : tD.idx) === JD;
            if (dD(JD, sD.current.idx)) {
              const kD = DD.readInventory(),
                xD = (0, wD.k)(kD, jD),
                dD = !kD.chest && kD.creative && sD.current.idx >= kD.player.length;
              if (xD && sD.current.idx !== JD && !dD) {
                let DD = (0, wD.e)(xD);
                FD && (DD -= UD.current.amount), sD.current = FD && 0 === DD ? null : {
                  idx: sD.current.idx,
                  name: xD.name,
                  attributes: xD.attributes,
                  amount: DD
                }
              } else pD()
            }
          }
        else xD(JD, 1)
      }(DD, FD, kD, sD) : function(DD, JD, FD, kD) {
        var sD;
        const {
          draggedInfoRef: UD,
          specialItemRef: xD
        } = DD;
        if (!FD) return;
        let dD = (0, wD.e)(FD);
        const uD = (null === (sD = xD.current) || void 0 === sD ? void 0 : sD.idx) === JD;
        uD && (dD -= xD.current.amount);
        kD || (dD = Math.ceil(dD / 2));
        UD.current = uD && 0 === dD ? null : {
          idx: JD,
          name: FD.name,
          attributes: FD.attributes,
          amount: dD
        }
      }(DD, FD, kD, sD)
    }

    function Sz(DD, JD, FD) {
      return Math.round((JD + DD) * FD) / FD - JD
    }
    const fz = new WeakMap;

    function nz(DD) {
      const JD = window.devicePixelRatio || 1,
        FD = fz.get(DD);
      if (FD && FD.pixelRatio === JD && FD.width === window.innerWidth && FD.height === window.innerHeight) return FD;
      let kD = 0,
        sD = 0;
      const UD = DD.offsetParent;
      if (UD) {
        const DD = UD.getBoundingClientRect();
        kD = DD.left + UD.clientLeft, sD = DD.top + UD.clientTop
      }
      const xD = {
        left: kD,
        top: sD,
        pixelRatio: JD,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, BJ.Z)(document)
      };
      return fz.set(DD, xD), xD
    }

    function qz(DD, JD, FD) {
      const {
        left: kD,
        top: sD,
        pixelRatio: UD
      } = nz(DD);
      return `translate(${Sz(JD,kD,UD)}px, ${Sz(FD,sD,UD)}px)`
    }

    function Iz(DD) {
      const {
        halfRem: JD
      } = nz(DD);
      return qz(DD, JD, JD)
    }

    function cz(DD, JD) {
      return !!JD && JD.name === DD.name
    }

    function Cz(DD) {
      return (0, sD.useMemo)((() => {
        const JD = new Map;
        return function() {
          if (!(0, EJ.d)()) return DD(...arguments);
          let FD = JD.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === FD && (FD = DD(...arguments), JD.set(arguments.length <= 0 ? void 0 : arguments[0], FD)), FD
        }
      }), [DD])
    }

    function Zz(DD, JD) {
      const FD = DD.player.length;
      return !(JD < 0) && (JD < FD ? JD < FD - xz.b.length : !!DD.chest && JD < FD + DD.chest.numSlots)
    }

    function Vz(DD, JD, FD) {
      var kD, sD;
      const UD = (0, wD.k)(DD, JD.idx);
      if (!UD || null === UD.amount || JD.amount <= 0 || !Zz(DD, JD.idx)) return null;
      const xD = DD.player.length,
        dD = JD.idx >= xD,
        uD = !!(0, Ap.c)(null !== (kD = null === (sD = DD.chest) || void 0 === sD ? void 0 : sD.type) && void 0 !== kD ? kD : null);
      if (dD && uD) return null;
      let pD = kp.g.maxItemStackSize - UD.amount;
      const zD = function(DD) {
          var JD, FD;
          const kD = [],
            sD = DD.player.length + (null !== (JD = null === (FD = DD.chest) || void 0 === FD ? void 0 : FD.numSlots) && void 0 !== JD ? JD : 0);
          for (let UD = 0; UD < sD; UD++) Zz(DD, UD) && kD.push(UD);
          return kD
        }(DD).flatMap((kD => {
          const sD = (0, wD.k)(DD, kD),
            pD = kD >= xD;
          return kD !== JD.idx && kD !== (null === FD || void 0 === FD ? void 0 : FD.idx) && !(uD && pD) && (!dD || pD) && !!sD && null !== sD.amount && sD.amount > 0 && (0, Bz.e)(sD, UD) ? [{
            idx: kD,
            amount: sD.amount
          }] : []
        })),
        jD = DD => DD >= kp.g.maxItemStackSize ? 1 : 0;
      zD.sort(((DD, JD) => jD(DD.amount) - jD(JD.amount)));
      const tD = [];
      for (const yD of zD) {
        if (pD <= 0) break;
        const DD = Math.min(yD.amount, pD);
        tD.push({
          from: yD.idx,
          amount: DD
        }), pD -= DD
      }
      if (0 === tD.length) return null;
      const eD = (null === FD || void 0 === FD ? void 0 : FD.idx) === JD.idx ? FD.amount : 0;
      return {
        moves: tD,
        heldBase: UD.amount - eD
      }
    }

    function bz(DD, JD, FD, kD) {
      if (JD.amount <= 0 || FD === (null === kD || void 0 === kD ? void 0 : kD.idx) || !Zz(DD, FD) || function(DD, JD) {
          return DD.creative && !DD.chest && JD >= DD.player.length
        }(DD, JD.idx)) return null;
      const sD = (0, wD.k)(DD, FD);
      var UD;
      if (FD === JD.idx) return kp.g.maxItemStackSize - (sD ? (null !== (UD = sD.amount) && void 0 !== UD ? UD : 0) - JD.amount : 0);
      if (!sD) return kp.g.maxItemStackSize;
      if (null === sD.amount || !(0, Bz.e)(sD, JD)) return null;
      const xD = kp.g.maxItemStackSize - sD.amount;
      return xD > 0 ? xD : null
    }
    const Tz = "data-spread-amount";

    function iz() {
      return yD.gameBridge.latest("inventory")
    }
    const mz = new WeakSet;

    function Kz(DD, JD, FD) {
      if (!cz(DD, JD)) return null;
      const kD = JD.amount - ((null === FD || void 0 === FD ? void 0 : FD.idx) === DD.idx ? FD.amount : 0);
      return function(DD) {
        return mz.has(DD)
      }(DD) && kD < DD.amount ? kD > 0 ? kD : null : JD.amount < DD.amount ? null : DD.amount
    }

    function Ez(DD) {
      return document.querySelectorAll(`[data-inven-idx="${DD}"]`)
    }

    function Yz(DD) {
      for (const JD of DD) Ez(JD).forEach((DD => {
        DD.removeAttribute(Tz)
      }))
    }

    function Mz(DD) {
      const {
        show: JD
      } = DD, FD = (0, sD.useRef)(DD);
      FD.current = DD;
      const kD = (0, sD.useRef)(null),
        UD = (0, sD.useRef)(null),
        xD = (0, sD.useRef)(null),
        dD = (0, sD.useRef)([]),
        uD = (DD, JD) => function(DD, JD, FD, kD, sD) {
          if (0 === FD.length) return [];
          const UD = "even" === kD ? Math.floor(JD.amount / FD.length) : 1;
          return FD.map((FD => {
            var kD;
            return {
              idx: FD,
              amount: Math.min(UD, null !== (kD = bz(DD, JD, FD, sD)) && void 0 !== kD ? kD : 0)
            }
          })).filter((DD => DD.amount > 0))
        }(iz(), JD, DD.slots, DD.mode, FD.current.specialItemRef.current),
        pD = (0, sD.useCallback)((() => {
          var DD;
          const JD = UD.current;
          return UD.current = null, null === (DD = xD.current) || void 0 === DD || DD.remove(), xD.current = null, Yz(dD.current), dD.current = [], JD
        }), []),
        zD = () => {
          const DD = pD(),
            {
              draggedInfoRef: JD,
              click: kD,
              itemsMoveable: sD,
              moveAmtIntoSlot: UD,
              rerender: xD
            } = FD.current,
            dD = JD.current;
          if (!DD || !dD || !sD) return;
          if (1 === DD.slots.length) return void kD(DD.press, DD.slots[0]);
          const zD = uD(DD, dD).sort(((DD, JD) => Number(DD.idx === dD.idx) - Number(JD.idx === dD.idx)));
          for (const FD of zD) JD.current && UD(FD.idx, FD.amount);
          xD()
        },
        jD = DD => {
          UD.current = DD;
          const JD = DD => {
              var JD;
              const kD = UD.current;
              if (!kD || DD.pointerId !== kD.pointerId || (0, Sp.n)(DD)) return;
              if (0 === (DD.buttons & (0 === kD.button ? 1 : 2))) return void zD();
              const {
                draggedInfoRef: sD,
                specialItemRef: xD
              } = FD.current, pD = sD.current, jD = null === (JD = document.elementFromPoint(DD.clientX, DD.clientY)) || void 0 === JD ? void 0 : JD.closest("[data-inven-idx]"), tD = jD ? parseInt(jD.getAttribute("data-inven-idx")) : NaN;
              pD && !Number.isNaN(tD) && function(DD, JD, FD, kD, sD) {
                return !FD.includes(kD) && FD.length < JD.amount && null !== bz(DD, JD, kD, sD)
              }(iz(), pD, kD.slots, tD, xD.current) && (kD.slots.push(tD), (DD => {
                Yz(dD.current);
                const JD = FD.current.draggedInfoRef.current,
                  kD = JD && DD.slots.length >= 2 ? uD(DD, JD) : [];
                for (const FD of kD) Ez(FD.idx).forEach((DD => {
                  DD.setAttribute(Tz, String(FD.amount))
                }));
                dD.current = kD.map((DD => DD.idx))
              })(kD))
            },
            kD = DD => {
              var JD;
              DD.pointerId === (null === (JD = UD.current) || void 0 === JD ? void 0 : JD.pointerId) && zD()
            },
            sD = () => {
              zD()
            },
            pD = DD => {
              DD.preventDefault()
            };
          document.addEventListener("pointermove", JD, !0), document.addEventListener("pointerup", kD, !0), document.addEventListener("pointercancel", kD, !0), document.addEventListener("dragstart", pD, !0), window.addEventListener("blur", sD), xD.current = {
            remove: () => {
              document.removeEventListener("pointermove", JD, !0), document.removeEventListener("pointerup", kD, !0), document.removeEventListener("pointercancel", kD, !0), document.removeEventListener("dragstart", pD, !0), window.removeEventListener("blur", sD)
            }
          }
        },
        tD = (DD, JD) => {
          var sD;
          const {
            draggedInfoRef: xD,
            specialItemRef: dD,
            click: uD
          } = FD.current;
          if (! function(DD) {
              return "mouse" === DD.pointerType && void 0 !== DD.pointerId && !(0, wD.w)(DD)
            }(DD) || JD < 0 || UD.current) return kD.current = null, void uD(DD, JD);
          const pD = kD.current;
          if (kD.current = null, 0 === DD.button && (null === pD || void 0 === pD ? void 0 : pD.idx) === JD && DD.timeStamp - pD.timeStamp <= 500 && (DD => {
              const {
                draggedInfoRef: JD,
                specialItemRef: kD,
                rerender: sD
              } = FD.current, UD = JD.current;
              if (!UD || UD.idx !== DD) return !1;
              const xD = Vz(iz(), UD, kD.current);
              if (!xD) return !1;
              let dD = 0;
              for (const FD of xD.moves) uD = DD, pD = FD.from, zD = FD.amount, yD.gameBridge.send("moveInventoryItem", {
                from: pD,
                to: uD,
                amount: zD
              }) && (dD += FD.amount);
              var uD, pD, zD;
              return 0 !== dD && (UD.amount = xD.heldBase + dD, mz.add(UD), sD(), !0)
            })(JD)) return;
          const zD = xD.current;
          !zD || 0 !== DD.button && 2 !== DD.button || null === bz(iz(), zD, JD, dD.current) ? (uD(DD, JD), zD || 0 !== DD.button || (null === (sD = xD.current) || void 0 === sD ? void 0 : sD.idx) !== JD || (kD.current = {
            idx: JD,
            timeStamp: DD.timeStamp
          })) : jD({
            pointerId: DD.pointerId,
            button: DD.button,
            mode: 0 === DD.button ? "even" : "one",
            slots: [JD],
            press: DD
          })
        },
        eD = (0, sD.useRef)(tD);
      eD.current = tD;
      const hD = (0, sD.useCallback)(((DD, JD) => {
        eD.current(DD, JD)
      }), []);
      return (0, sD.useEffect)((() => (JD || (pD(), kD.current = null), () => {
        pD()
      })), [JD, pD]), {
        slotPress: hD
      }
    }

    function Nz() {
      return yD.gameBridge.latest("inventory")
    }

    function az(DD, JD, FD) {
      return yD.gameBridge.send("removeInventoryItem", {
        slot: DD,
        amount: JD,
        drop: FD
      })
    }

    function Rz(DD) {
      return (0, wD.i)(DD, yD.gameBridge.latest("itemInfo"), yD.gameBridge.latest("stationItems").enchantable)
    }

    function Hz(DD) {
      let {
        show: JD,
        close: FD,
        canCraft: kD,
        variation: UD,
        inventoryItemsMoveable: xD,
        setCraftFlyAnims: dD
      } = DD;
      (0, QD.l)("itemInfo");
      const [uD, pD] = (0, sD.useState)(null), [zD, jD] = (0, sD.useState)(null), [tD, eD] = (0, sD.useState)(!1), hD = (0, sD.useRef)(null), rD = (0, sD.useRef)(null), GD = (0, sD.useRef)(null), BD = (0, sD.useRef)(null), [LD, SD] = (0, sD.useReducer)((DD => DD + 1), 0), fD = (0, sD.useCallback)((() => {
        JD && SD()
      }), [JD, SD]), nD = (0, sD.useCallback)((() => {
        rD.current = null, YD.current = null, fD()
      }), [fD]), qD = (0, sD.useCallback)(((DD, JD) => {
        dD((FD => FD.map((FD => "ingredient" === FD.kind ? FD : FD.Bz === DD ? {
          ...FD,
          Bz: JD,
          to: (0, wD.g)(JD)
        } : FD.Bz === JD ? {
          ...FD,
          Bz: DD,
          to: (0, wD.g)(DD)
        } : FD))))
      }), [dD]), ID = (0, sD.useCallback)(((DD, JD) => {
        const FD = aD.current;
        if (FD.x = DD, FD.y = JD, hD.current) !RD.current.isTouch || RD.current.itemBeingDragged && !YD.current ? (hD.current.style.transform = qz(hD.current, FD.x, FD.y), eD(RD.current.isTouch && !YD.current)) : (hD.current.style.transform = Iz(hD.current), eD(!0));
        else if (BD.current) {
          const FD = BD.current;
          let kD = DD + 10,
            sD = JD + 10;
          const UD = FD.offsetWidth,
            xD = FD.offsetHeight;
          kD + UD > window.innerWidth && (kD = DD - UD - 10), sD + xD > window.innerHeight && (sD = JD - xD - 10), kD < 0 && (kD = 0), sD < 0 && (sD = 0), BD.current.style.transform = `translate(${kD}px, ${sD}px)`
        }
      }), []), cD = (0, sD.useCallback)((DD => (JD, FD, kD) => {
        if (pD(JD && void 0 !== DD ? DD : null), JD) {
          if (void 0 === DD && !FD) return void
          function(DD, JD) {
            const FD = new Date;
            console.error(`${FD.getUTCHours()}:${FD.getUTCMinutes()}:${FD.getUTCSeconds()}`, DD, JD, null === JD || void 0 === JD ? void 0 : JD.stack), rz.includes(null === JD || void 0 === JD ? void 0 : JD.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, ez.d)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${JD.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, hz.logError)("warning", `${DD}\n ${JD} "\n" ${null===JD||void 0===JD?void 0:JD.stack}`);
            const kD = DD + JD + (null === JD || void 0 === JD ? void 0 : JD.stack);
            kD in Gz || ((0, hz.logError)("error", `${DD}\n ${JD} "\n" ${null===JD||void 0===JD?void 0:JD.stack}`), Gz[kD] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== DD) {
            var sD;
            const JD = Nz();
            let FD;
            if (FD = DD === XD ? GD.current ? (0, wD.k)(JD, GD.current.idx) : null : (0, wD.k)(JD, DD), !FD) return void jD(null);
            if ((null === (sD = GD.current) || void 0 === sD ? void 0 : sD.idx) === DD) {
              if (0 === (0, wD.e)(FD) - GD.current.amount) return void jD(null)
            }
            jD(Rz(FD))
          } else jD({
            name: FD.name,
            desc: FD.desc,
            fontStyle: "normal"
          })
        } else jD(null);
        kD && setTimeout((() => {
          ID(kD.pageX, kD.pageY)
        }), 0)
      }), [ID]), CD = Cz(cD), ZD = (0, sD.useCallback)(((DD, JD) => {
        const FD = yD.gameBridge.send("moveInventoryItem", {
          from: rD.current.idx,
          to: DD,
          amount: JD
        });
        return FD ? (rD.current.amount -= JD, rD.current.amount <= 0 && nD()) : console.error("moveInventoryItem failed"), FD
      }), [nD]), VD = (0, sD.useCallback)(((DD, JD) => {
        const FD = GD.current,
          kD = null === FD || void 0 === FD ? void 0 : FD.idx;
        FD && (FD.idx = function(DD, JD, FD) {
          return DD === JD ? FD : DD === FD ? JD : DD
        }(kD, DD, JD));
        const sD = yD.gameBridge.send("swapInventorySlots", {
          a: DD,
          b: JD
        });
        return sD ? qD(DD, JD) : FD && (FD.idx = kD), sD
      }), [qD]), bD = (0, sD.useCallback)(((DD, JD, FD, kD) => {
        const sD = yD.gameBridge.send("quickMoveInventoryItem", {
          slot: FD,
          start: DD,
          end: JD,
          amount: kD
        });
        null !== sD && qD(FD, sD)
      }), [qD]), TD = (0, sD.useCallback)(((DD, JD) => {
        var sD;
        ((DD, JD, FD) => {
          const kD = DD - (FD - xz.b.length);
          return !(!JD || kD < 0 || kD >= xz.b.length) && (0, PD.Hb)(JD) !== xz.b[kD]
        })(JD, null === (sD = rD.current) || void 0 === sD ? void 0 : sD.name, Nz().player.length) || (Lz({
          e: DD,
          idx: JD,
          readInventory: Nz,
          itemInfo: yD.gameBridge.latest("itemInfo"),
          draggedInfoRef: rD,
          specialItemRef: GD,
          moveAmtIntoSlot: ZD,
          swapSlots: VD,
          moveIntoSlots: bD,
          removeItem: az,
          removeDraggedInfoRef: nD,
          close: FD,
          canCraft: kD,
          variation: UD
        }), fD())
      }), [kD, FD, ZD, bD, nD, VD, UD, fD]), iD = {
        show: JD,
        draggedInfoRef: rD,
        specialItemRef: GD,
        click: TD,
        itemsMoveable: xD,
        moveAmtIntoSlot: ZD
      }, {
        slotPress: mD
      } = Mz({
        ...iD,
        rerender: fD
      }), KD = (0, sD.useRef)(0), ED = (0, sD.useRef)(null), YD = (0, sD.useRef)(null), MD = (0, sD.useRef)(null), ND = (0, sD.useRef)(new Set), aD = (0, sD.useRef)({
        x: 0,
        y: 0
      }), RD = (0, sD.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), HD = (0, sD.useCallback)((() => (MD.current = null, RD.current.itemBeingDragged = !1, clearTimeout(ED.current), !!YD.current && (YD.current = null, fD(), !0))), [fD]);
      (0, sD.useEffect)((() => {
        HD(), ND.current.clear()
      }), [JD]);
      const oD = DD => void 0 !== DD && (ND.current.has(DD) || null !== MD.current && DD !== MD.current),
        gD = DD => {
          RD.current.isTouch = (0, wD.t)(DD)
        },
        vD = Cz((0, sD.useCallback)((DD => JD => {
          const kD = (0, wD.t)(JD);
          if (kD || ID(JD.pageX, JD.pageY), xD)
            if (oD(JD.pointerId)) void 0 !== JD.pointerId && ND.current.add(JD.pointerId);
            else {
              if (gD(JD), kD) {
                KD.current = JD.timeStamp, RD.current.itemBeingDragged = !0, MD.current = JD.pointerId;
                const FD = (0, wD.k)(Nz(), DD);
                if (FD && FD.amount && FD.amount > 0) {
                  const FD = JD.pageX,
                    kD = JD.pageY,
                    sD = aD.current.x,
                    UD = aD.current.y;
                  clearTimeout(ED.current), ED.current = setTimeout((() => {
                    if (rD.current && rD.current.idx === DD && (Math.abs(FD - aD.current.x) < 20 && Math.abs(kD - aD.current.y) < 20 || sD === aD.current.x && UD === aD.current.y) && RD.current.itemBeingDragged) {
                      const DD = Nz(),
                        FD = DD.creative && !DD.chest && rD.current.idx >= kp.g.numInvenSlots && null !== (0, wD.k)(DD, rD.current.idx).amount ? kp.g.maxItemStackSize : rD.current.amount;
                      YD.current = {
                        initTouchX: JD.pageX,
                        initTouchY: JD.pageY,
                        maxAmount: FD
                      }, rD.current.amount = Math.ceil(rD.current.amount / 2), hD.current.style.transform = Iz(hD.current), eD(!0), fD()
                    }
                  }), 500)
                }
              }
              mD(JD, DD)
            }
          else - 1 === DD && (0, wD.q)(JD) && FD()
        }), [ID, TD, mD, xD, FD, fD])),
        lD = Cz((0, sD.useCallback)((DD => DD => {
          if (oD(DD.pointerId)) return;
          const JD = (0, wD.t)(DD);
          if (gD(DD), !HD()) {
            if (JD && xD && rD.current && DD.timeStamp - KD.current > 150) {
              const JD = document.elementFromPoint(DD.clientX, DD.clientY);
              if (null !== JD) {
                const FD = JD.getAttribute("data-inven-idx");
                null !== FD ? TD(DD, parseInt(FD)) : JD.classList.contains("InventoryBackgroundScreen") && TD(DD, -1)
              }
            }
            ID(DD.pageX, DD.pageY)
          }
        }), [ID, TD, HD, xD]));
      (0, sD.useEffect)((() => {
        let DD;
        const FD = ["pointerup", "pointercancel"],
          kD = DD => {
            ND.current.has(DD.pointerId) ? setTimeout((() => {
              ND.current.delete(DD.pointerId)
            }), 0) : DD.pointerId === MD.current && setTimeout((() => {
              MD.current === DD.pointerId && HD()
            }), 0)
          };
        if (JD) {
          for (const DD of FD) document.addEventListener(DD, kD, !0);
          if (!RD.current.isTouch) {
            const DD = aD.current;
            ID(DD.x, DD.y)
          }
          DD = DD => {
            DD.preventDefault(), oD(DD.pointerId) || ((0, oJ.e)(DD.pointerType), gD(DD), ID(DD.pageX, DD.pageY), YD.current && DD.pointerId === MD.current && (DD => {
              if (!rD.current) return YD.current = null, void fD();
              const {
                initTouchX: JD,
                maxAmount: FD
              } = YD.current, kD = (DD.pageX - JD) * YD.current.maxAmount / 160, sD = Math.ceil(FD / 2) + Math.ceil(kD);
              rD.current.amount = Math.min(FD, Math.max(1, sD)), fD()
            })(DD))
          }, document.addEventListener("pointermove", DD, !0)
        }
        return () => {
          document.removeEventListener("pointermove", DD, !0);
          for (const DD of FD) document.removeEventListener(DD, kD, !0)
        }
      }));
      const OD = (0, sD.useCallback)((() => {
          const DD = rD.current;
          if (DD) {
            const JD = Kz(DD, (0, wD.k)(Nz(), DD.idx), GD.current);
            null === JD ? nD() : DD.amount = JD
          }
        }), [nD]),
        WD = (0, sD.useCallback)((() => {
          const DD = rD.current;
          if (DD) {
            const JD = (0, wD.k)(Nz(), DD.idx);
            cz(DD, JD) && (DD.attributes = JD.attributes)
          }
        }), []);
      return {
        draggedDomRef: hD,
        draggedInfoRef: rD,
        specialItemRef: GD,
        hoverInfoDomRef: BD,
        longHoldSplitInfoRef: YD,
        currHoveredIdx: uD,
        currHoveredDisplayInfo: zD,
        displayDraggedItemName: tD,
        forceRerenderIfVisible: fD,
        removeDraggedInfoRef: nD,
        checkDraggedItemConsistencyWithInven: OD,
        refreshDraggedAttributes: WD,
        swapSlots: VD,
        getPointerDownForIdx: vD,
        getPointerUpForIdx: lD,
        getSetHovering: CD,
        setCurrHoveredDisplayInfo: jD,
        moveFollowerTo: ID
      }
    }
    class oz {
      constructor(DD) {
        this.snapshot = [], this.newSlots = new Set, this.update(DD, !1)
      }
      update(DD, JD) {
        const FD = DD.map((DD => {
          var JD;
          return DD ? {
            name: DD.name,
            amount: null !== (JD = DD.amount) && void 0 !== JD ? JD : 1
          } : null
        }));
        FD.forEach(((DD, FD) => {
          const kD = this.snapshot[FD],
            sD = (null === DD || void 0 === DD ? void 0 : DD.name) !== (null === kD || void 0 === kD ? void 0 : kD.name);
          (!DD || sD || DD.amount < kD.amount) && this.newSlots.delete(FD), JD && DD && (sD || DD.amount > kD.amount) && this.newSlots.add(FD)
        })), this.snapshot = FD
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(DD) {
        return this.newSlots.has(DD)
      }
    }
    const gz = (DD, JD, FD) => ({
        button: JD,
        shiftKey: FD,
        pageX: DD.clientX,
        pageY: DD.clientY,
        clientX: DD.clientX,
        clientY: DD.clientY,
        pointerType: "mouse"
      }),
      vz = DD => {
        const JD = (0, sD.useRef)(DD);
        JD.current = DD, (0, sD.useEffect)((() => {
          if (!DD.show) return;
          const FD = (DD, FD, kD, sD) => {
              const {
                getPointerDownForIdx: UD,
                getPointerUpForIdx: xD
              } = JD.current;
              UD(DD)(gz(FD, kD, sD)), xD(DD)(gz(FD, kD, sD))
            },
            kD = {
              primary: (DD, JD) => {
                FD(DD, JD, 0, !1)
              },
              secondary: (DD, JD) => {
                FD(DD, JD, 2, !1)
              },
              quickMove: (DD, JD) => {
                FD(DD, JD, 0, !0)
              },
              dropHeld: (DD, FD) => {
                JD.current.getPointerDownForIdx(-1)(gz(FD, DD ? 0 : 2, !1))
              },
              dropSlot: (DD, FD) => {
                JD.current.dropFromIdx(DD, FD)
              },
              swapWithHotbar: (DD, FD) => {
                JD.current.swapWithHotbar(DD, FD)
              },
              cancel: () => {
                JD.current.removeDraggedInfoRef()
              },
              isHolding: () => !!JD.current.draggedInfoRef.current,
              hasItemAt: DD => {
                const {
                  draggedInfoRef: FD,
                  specialItemRef: kD
                } = JD.current;
                if (DD === XD) return !!kD.current;
                const sD = (0, wD.k)(yD.gameBridge.latest("inventory"), DD);
                return !!sD && ((DD, JD, FD) => DJ(JD, FD.map((JD => AD(JD, DD)))))(DD, (0, wD.e)(sD), [FD.current, kD.current]).shown
              },
              hover: (DD, FD) => {
                const {
                  moveFollowerTo: kD,
                  getSetHovering: sD
                } = JD.current;
                kD(FD.clientX, FD.clientY), sD(null !== DD && void 0 !== DD ? DD : void 0)(null !== DD, void 0, {
                  pageX: FD.clientX,
                  pageY: FD.clientY
                })
              },
              moveTo: DD => {
                JD.current.moveFollowerTo(DD.clientX, DD.clientY)
              },
              close: () => {
                JD.current.close()
              }
            };
          return (0, lu.o)(kD)
        }), [DD.show])
      };

    function Pz(DD) {
      const [JD, FD] = (0, sD.useState)(DD);
      return DD && !JD && FD(!0), (0, sD.useEffect)((() => {
        if (JD) return;
        let DD = !0;
        const kD = () => {
            DD && (DD = !1, FD(!0))
          },
          sD = "function" === typeof window.requestIdleCallback,
          UD = sD ? window.requestIdleCallback(kD, {
            timeout: 2e3
          }) : void 0,
          xD = setTimeout(kD, sD ? 2e3 : 1e3);
        return () => {
          DD = !1, clearTimeout(xD), void 0 !== UD && window.cancelIdleCallback(UD)
        }
      }), [JD]), JD
    }
    var lz = FD(4429),
      Oz = FD(38865),
      Qz = FD(41196),
      Xz = FD(6220),
      wz = FD(38802);
    new URLSearchParams(window.location.search);
    const Wz = {
      wear: {},
      armour: null,
      fps: null
    };
    var Az = FD(42244);
    const Dj = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${BJ.b}`,
      Jj = ".EffectInfosWrapper, .ChatIcons",
      Fj = {
        height: 0,
        top: 0
      };

    function kj(DD) {
      let {
        show: JD
      } = DD;
      const FD = (0, sD.useRef)(null),
        {
          isTouchScreen: kD
        } = (0, SD.p)(["isTouchScreen"]),
        {
          height: UD,
          top: dD
        } = function(DD, JD, FD) {
          const [kD, UD] = (0, sD.useState)(Fj), xD = (0, sD.useCallback)((DD => {
            (0, Dd.flushSync)((() => {
              UD((JD => JD.height === DD.height && JD.top === DD.top ? JD : DD))
            }))
          }), []);
          return (0, sD.useLayoutEffect)((() => {
            var kD;
            const sD = null === (kD = DD.current) || void 0 === kD ? void 0 : kD.parentElement,
              UD = null === sD || void 0 === sD ? void 0 : sD.querySelector(".InvenBody"),
              dD = null === sD || void 0 === sD ? void 0 : sD.closest(".EntireInventoryWrapper");
            if (!sD || !(UD instanceof HTMLElement) || !(dD instanceof HTMLElement)) return;
            const uD = () => {
                if ("column" === getComputedStyle(UD).flexDirection) return void xD(Fj);
                const DD = sD.getBoundingClientRect().left,
                  JD = UD.getBoundingClientRect(),
                  kD = dD.getBoundingClientRect().left + (parseFloat(getComputedStyle(dD).paddingLeft) || 0),
                  uD = FD ? function() {
                    const DD = document.querySelector(".InGameHeaderAndChat");
                    if (!(DD instanceof HTMLElement) || null === DD.querySelector(".Chat")) return null;
                    const JD = DD.getBoundingClientRect();
                    if (0 === JD.width) return null;
                    const FD = parseFloat(getComputedStyle(DD).maxHeight),
                      kD = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      sD = Number.isFinite(FD) ? FD : Math.min(22 * kD, .4 * window.innerHeight);
                    return {
                      floor: JD.top + sD,
                      right: JD.right
                    }
                  }() : null,
                  pD = sD.getBoundingClientRect().top,
                  zD = FD => {
                    const kD = DD - wz.h - FD * Xz.d,
                      sD = null !== uD && uD.right > kD ? uD.floor : -1 / 0,
                      UD = Math.ceil(Math.max(JD.top + (JD.height - FD * (1 - wz.d)) / 2, sD) - pD);
                    return {
                      top: UD,
                      height: Math.min(FD, Math.floor((JD.bottom - pD - UD) / (1 - wz.d)))
                    }
                  },
                  jD = (0, wz.q)(DD - kD, JD.height);
                if (0 === jD) return void xD(Fj);
                const tD = JD.top + (JD.height - jD * (1 - wz.d)) / 2,
                  eD = null !== uD && uD.floor > tD ? JD.bottom : tD + jD * (1 - wz.d);
                let yD = kD;
                for (const FD of document.querySelectorAll(Dj)) {
                  const JD = FD.getBoundingClientRect();
                  JD.width > 0 && JD.height > 0 && JD.left < DD && JD.top < eD && JD.bottom > tD && "visible" === getComputedStyle(FD).visibility && (yD = Math.max(yD, JD.right))
                }
                const hD = (0, wz.q)(DD - yD, JD.height);
                let rD = zD(hD);
                if (null !== uD) {
                  const JD = zD(Math.min(hD, Math.floor((DD - wz.h - uD.right) / Xz.d)));
                  rD = JD.height >= rD.height ? JD : rD
                }
                xD(rD.height < wz.l ? Fj : rD)
              },
              pD = new ResizeObserver(uD);
            pD.observe(sD), pD.observe(UD), pD.observe(dD);
            for (const DD of document.querySelectorAll(Jj)) pD.observe(DD);
            const zD = document.querySelector(".TopLeftElements");
            JD && FD && null !== zD && pD.observe(zD);
            const jD = new MutationObserver(uD),
              tD = document.querySelector(".InGameUi");
            return null !== tD && jD.observe(tD, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              pD.disconnect(), jD.disconnect()
            }
          }), [DD, JD, FD, xD]), kD
        }(FD, JD, !kD),
        uD = UD > 0,
        pD = JD && uD,
        [jD, tD] = (0, sD.useState)((() => (0, wz.n)(sj(yD.gameBridge.latest("inventory").player)))),
        eD = function(DD, JD, FD, kD) {
          var UD;
          const xD = (0, sD.useRef)(null),
            [dD, uD] = (0, sD.useState)(!1),
            [pD, zD] = (0, sD.useState)(!1),
            jD = (0, rD.o)(),
            {
              userContext: tD
            } = (0, BD.b)(),
            eD = (0, QD.h)("players", (DD => {
              var JD, FD;
              const kD = null === DD.localId ? null : null !== (JD = null === (FD = DD.byId[DD.localId]) || void 0 === FD ? void 0 : FD.cosmetics) && void 0 !== JD ? JD : null;
              return null === kD ? null : JSON.stringify(kD)
            })),
            hD = (0, sD.useMemo)((() => ({
              ...null === eD ? tD.getPlayerCosmetics() : JSON.parse(eD),
              ...Wz.wear
            })), [eD, tD]),
            GD = (0, sD.useRef)(hD),
            LD = (0, sD.useRef)(new Map),
            SD = (0, sD.useCallback)((() => {
              const DD = xD.current;
              if (null !== DD)
                for (const FD of Ru.s) {
                  var JD;
                  const kD = null !== (JD = GD.current[FD]) && void 0 !== JD ? JD : (0, lz.b)(FD);
                  LD.current.get(FD) !== kD && (LD.current.set(FD, kD), DD.setCosmetic(FD, kD))
                }
            }), []);
          (0, sD.useEffect)((() => {
            if (!pD && FD) {
              if (!JD) return jD.whenShown((() => function(DD) {
                let JD, FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Az.d,
                  kD = 0,
                  sD = 0;
                const UD = () => {
                  const xD = FD();
                  null !== xD ? (sD ||= performance.now() + 9e4, kD = xD ? kD + 1 : 0, kD >= 4 || performance.now() >= sD ? DD() : JD = setTimeout(UD, 500)) : 0 === sD && DD()
                };
                return JD = setTimeout(UD, 6e3), () => {
                  clearTimeout(JD)
                }
              }((() => {
                zD(!0)
              }))));
              zD(!0)
            }
          }), [pD, FD, JD, jD]), (0, sD.useEffect)((() => {
            const JD = DD.current;
            if (!pD || null === JD) return;
            const FD = Oz.j.openCharacter(JD, "player");
            xD.current = FD, FD.setStill(!0), LD.current.clear(), SD(), FD.setArmour(sj(yD.gameBridge.latest("inventory").player));
            const kD = (0, Qz.r)();
            let sD = !1;
            const UD = FD.ready.then((() => {
              if (!sD) return Promise.all(Ru.s.map((DD => FD.untilDrawn(DD))))
            }));
            let dD;
            const zD = new Promise((DD => {
              dD = setTimeout(DD, 1e4)
            }));
            return Promise.race([UD, zD]).catch((DD => {
              console.warn("[inventory-character] the character couldn't draw", DD)
            })).finally((() => {
              kD(), sD || uD(!0)
            })), () => {
              sD = !0, clearTimeout(dD), kD(), xD.current = null, FD.close()
            }
          }), [pD, DD, SD]), (0, sD.useEffect)((() => {
            GD.current = hD;
            const DD = xD.current;
            if (null === DD) return;
            if (SD(), !JD) return void DD.setParked(dD);
            let FD = requestAnimationFrame((() => {
              FD = requestAnimationFrame((() => {
                DD.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(FD)
            }
          }), [JD, dD, hD, SD]);
          const fD = null !== (UD = Wz.fps) && void 0 !== UD ? UD : wz.c,
            nD = "still" === fD ? null : fD,
            qD = null !== nD && (kD || (0, wz.t)(hD));
          return (0, sD.useEffect)((() => {
            const DD = xD.current;
            if (!pD || null === DD || !qD || null === nD) return;
            DD.setStill(!1);
            const FD = JD && nD > 0 ? (0, Qz.r)(nD) : void 0;
            return () => {
              null === FD || void 0 === FD || FD(), DD.setStill(!0)
            }
          }), [pD, JD, qD, nD]), (0, sD.useEffect)((() => {
            const JD = DD.current;
            if (!pD || null === JD) return;
            const FD = new ResizeObserver((DD => {
              let [JD] = DD;
              const {
                width: FD,
                height: kD
              } = JD.contentRect;
              var sD;
              FD > 0 && kD > 0 && (null === (sD = xD.current) || void 0 === sD || sD.resize(FD, kD))
            }));
            return FD.observe(JD), () => {
              FD.disconnect()
            }
          }), [pD, DD]), xD
        }(FD, pD, uD, jD);
      (0, QD.e)("inventory", (DD => {
        var JD;
        let {
          player: FD
        } = DD;
        const kD = sj(FD);
        null === (JD = eD.current) || void 0 === JD || JD.setArmour(kD), tD((0, wz.n)(kD))
      }));
      const hD = Math.round(UD * Xz.d);
      return (0, zD.jsx)("div", {
        ref: FD,
        className: xD()("InventoryCharacter", {
          InventoryCharacterHidden: !pD
        }),
        style: {
          height: UD,
          width: hD,
          right: `calc(100% + ${wz.h}px)`,
          top: dD
        },
        "aria-hidden": !0
      })
    }

    function sj(DD) {
      var JD;
      return null !== (JD = function(DD) {
        const JD = Wz.armour;
        return null === JD ? null : Uint32Array.from(xz.b, (FD => {
          const kD = DD(`${JD.material} ${FD}`);
          return void 0 === kD ? 0 : kD | JD.tier << 16
        }))
      }(NU.e)) && void 0 !== JD ? JD : (0, wz.p)(DD, NU.e)
    }
    const Uj = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      xj = Uj || "beside" === Jd.e.inventory_character_v1;
    const dj = (0, sD.memo)((function(DD) {
      var JD;
      let {
        show: FD,
        onOpen: kD,
        onClose: UD,
        variation: dD
      } = DD;
      (0, oJ.i)(), (0, oJ.g)(FD);
      const pD = (0, sD.useRef)(null),
        jD = (0, sD.useRef)(null),
        tD = function(DD) {
          const [JD, FD] = (0, sD.useState)(!0), [kD, UD] = (0, sD.useState)(!1), xD = (0, sD.useRef)(null), dD = (0, sD.useRef)(null), uD = (0, fD.n)("_shield"), pD = (0, sD.useRef)(null), zD = (0, fD.n)("_health"), jD = (0, sD.useRef)(null);

          function tD(DD) {
            const JD = Date.now() + DD;
            JD < dD.current || (FD(!1), clearTimeout(xD.current), dD.current = JD, xD.current = setTimeout((() => {
              FD(!0)
            }), DD))
          }
          return (0, sD.useEffect)((() => {
            tD(Au);
            const DD = wu.e.subscribe("requestingPlayVideoAd", (() => {
              tD(Au)
            }));
            return () => {
              clearTimeout(xD.current), wu.e.unsubscribe(DD)
            }
          }), []), (0, sD.useEffect)((() => {
            (pD.current > uD || jD.current > zD) && tD(6e4), pD.current = uD, jD.current = zD
          }), [uD, zD]), (0, sD.useEffect)((() => {
            let JD = null;
            return DD ? JD = setTimeout((() => {
              UD(!0)
            }), 250) : UD(!1), () => {
              clearTimeout(JD)
            }
          }), [DD]), JD && kD
        }(FD);
      (0, uD.i)(Pu.b, null);
      const eD = (0, Pu.k)(),
        hD = eD.some((DD => DD.panel)),
        {
          userContext: GD
        } = (0, BD.b)(),
        LD = (0, QD.h)("inventory", (DD => {
          const JD = DD.chest;
          return null !== JD && (Dz(JD.numSlots) || sz(JD, GD.whamm))
        })),
        nD = Pz(FD),
        qD = (0, Qu.b)(FD && nD),
        ID = Pz(FD);
      (0, sD.useEffect)((() => {
        FD && (Uj || (0, Jd.n)("inventory_character_v1"), (0, EJ.e)())
      }), [FD]);
      const [cD, CD] = (0, sD.useState)([]), ZD = (0, sD.useCallback)((DD => {
        CD((JD => JD.filter((JD => JD.id !== DD))))
      }), []), VD = (0, sD.useRef)(null), bD = (0, sD.useRef)(0), TD = (0, sD.useCallback)((() => {
        VD.current && (bD.current = VD.current.scrollTop), UD()
      }), [UD]), iD = (0, vD.n)(), mD = (0, fD.n)("inventoryItemsMoveable") && !iD, KD = (0, fD.n)("canCraft"), {
        clientEscMenuOptions: ED
      } = (0, SD.p)(["clientEscMenuOptions"]), YD = (0, sD.useRef)(null);
      YD.current || (YD.current = new oz(yD.gameBridge.latest("inventory").player));
      const MD = YD.current,
        {
          draggedDomRef: ND,
          draggedInfoRef: aD,
          specialItemRef: RD,
          hoverInfoDomRef: HD,
          longHoldSplitInfoRef: oD,
          currHoveredIdx: gD,
          currHoveredDisplayInfo: lD,
          displayDraggedItemName: OD,
          forceRerenderIfVisible: WD,
          removeDraggedInfoRef: AD,
          checkDraggedItemConsistencyWithInven: DJ,
          refreshDraggedAttributes: JJ,
          swapSlots: FJ,
          getPointerDownForIdx: kJ,
          getPointerUpForIdx: sJ,
          getSetHovering: UJ,
          setCurrHoveredDisplayInfo: xJ,
          moveFollowerTo: dJ
        } = Hz({
          show: FD,
          close: TD,
          canCraft: KD,
          variation: dD,
          inventoryItemsMoveable: mD,
          setCraftFlyAnims: CD
        });
      (0, sD.useEffect)((() => {
        const DD = !FD && null !== yD.gameBridge.latest("inventory").chest;
        if (DD && yD.gameBridge.send("closeChest", null), FD || (MD.clearMarks(), UJ(null)(!1)), DD) {
          Xu.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [FD]), (0, QD.e)("chestToggled", (DD => {
        if (DD ? kD() : FD && TD(), DD) {
          Xu.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const pJ = (0, rD.o)(),
        jJ = (0, sD.useRef)(!1);
      (0, QD.e)("inventory", (DD => {
        let {
          player: JD
        } = DD;
        const kD = (0, vD.e)();
        var sD, UD, xD;
        (kD && !jJ.current && MD.clearMarks(), MD.update(JD, !FD && pJ.shown && !kD && !jJ.current), jJ.current = kD, RD.current) && (RD.current = (UD = RD.current, xD = null !== (sD = JD[RD.current.idx]) && void 0 !== sD ? sD : null, cz(UD, xD) ? (UD.attributes = xD.attributes, null !== xD.amount && UD.amount > xD.amount && (UD.amount = xD.amount), UD) : null));
        JJ(), null !== gD && UJ(gD)(!0), WD()
      })), (0, sD.useEffect)((() => (yD.gameBridge.send("setInventoryOpen", FD), () => {
        yD.gameBridge.send("setInventoryOpen", !1)
      })), [FD]);
      const tJ = (DD, JD) => {
        if (iD) return;
        if (DD === XD) return void(DD => {
          const JD = RD.current;
          if (!JD || null === (0, wD.k)(yD.gameBridge.latest("inventory"), JD.idx)) return;
          const FD = DD ? Math.max(JD.amount, 1) : 1,
            kD = JD.amount - FD;
          if (!yD.gameBridge.send("removeInventoryItem", {
              slot: JD.idx,
              amount: FD,
              drop: !0
            })) return;
          const sD = RD.current;
          sD && (sD.amount = Math.min(sD.amount, kD), sD.amount <= 0 && (RD.current = null)), WD()
        })(JD);
        const FD = null === DD ? null : (0, wD.k)(yD.gameBridge.latest("inventory"), DD);
        if (null !== FD) {
          var kD, sD, UD;
          const xD = JD && null !== (kD = FD.amount) && void 0 !== kD ? kD : 1;
          yD.gameBridge.send("removeInventoryItem", {
            slot: DD,
            amount: xD,
            drop: !0
          }), DD === (null === (sD = aD.current) || void 0 === sD ? void 0 : sD.idx) && (aD.current.amount -= xD, aD.current.amount <= 0 && AD(), WD()), DD === (null === (UD = RD.current) || void 0 === UD ? void 0 : UD.idx) && (RD.current = null, WD())
        }
      };
      (0, QD.e)("inventoryDropRequested", (DD => {
        FD && gD !== XD && tJ(gD, DD)
      }));
      const eJ = (DD, JD) => {
        if (!mD) return;
        let FD = JD;
        if (JD === XD) {
          if (!RD.current) return;
          FD = RD.current.idx
        }
        const kD = FJ(DD, FD);
        if (kD && aD.current && (aD.current.idx === FD ? aD.current.idx = DD : aD.current.idx === DD && (aD.current.idx = FD)), kD && JD === XD) {
          const DD = (0, wD.k)(yD.gameBridge.latest("inventory"), FD);
          RD.current = DD ? {
            idx: FD,
            name: DD.name,
            attributes: DD.attributes,
            amount: (0, wD.e)(DD)
          } : null
        }
        WD()
      };
      (0, QD.e)("numberKeyPressed", (DD => {
        null !== gD && FD && eJ(DD - 1, gD)
      })), (0, sD.useEffect)((() => {
        FD || (RD.current = null, AD(), xJ(null))
      }), [FD, AD, xJ, RD]), (0, sD.useEffect)((() => {
        iD && (RD.current = null, AD())
      }), [iD, AD, RD]);
      const yJ = RD.current;
      (0, sD.useEffect)((() => {
        gD === XD && UJ(XD)(!0)
      }), [yJ, gD, UJ]);
      const hJ = () => {
        DJ(), JJ(), WD()
      };
      (0, QD.e)("chestRefreshed", hJ), (0, QD.e)("inventorySynced", hJ);
      const [rJ, GJ] = (0, sD.useState)(new Map), BJ = null !== (JD = rJ.get(dD)) && void 0 !== JD ? JD : null, LJ = (DD, JD) => {
        GJ((FD => {
          const kD = FD.get(DD);
          return kD && kD.name === JD.name && kD.Up === JD.Up ? FD : new Map(FD).set(DD, JD)
        }))
      };
      (0, uD.f)("craftingRecipesEdited", (() => {
        WD()
      })), (0, uD.f)(cp.c, (DD => {
        let {
          variation: JD,
          itemName: FD
        } = DD;
        LJ(JD, {
          name: FD,
          Up: 0
        })
      }));
      const [SJ, fJ] = (0, sD.useState)(null), [nJ, qJ] = (0, sD.useState)(null);
      (0, QD.e)("enchantingTableOpened", (DD => {
        let {
          position: JD,
          blockName: FD
        } = DD;
        fJ(JD), qJ(FD)
      }));
      const [IJ, cJ] = (0, sD.useState)(""), [CJ, ZJ] = (0, sD.useState)(null);
      (0, sD.useEffect)((() => {
        FD && VD.current && (VD.current.scrollTop = bD.current)
      }), [FD]);
      return vz({
        show: FD,
        close: TD,
        draggedInfoRef: aD,
        specialItemRef: RD,
        getPointerDownForIdx: kJ,
        getPointerUpForIdx: sJ,
        getSetHovering: UJ,
        moveFollowerTo: dJ,
        removeDraggedInfoRef: AD,
        dropFromIdx: tJ,
        swapWithHotbar: eJ
      }), (0, sD.useEffect)((() => {
        RJ({
          draggedInfo: aD.current,
          specialItemInfo: RD.current,
          setHovered: UJ,
          pointerDown: kJ,
          pointerUp: sJ,
          variation: KD ? dD : void 0,
          craftFlyAnims: cD
        })
      })), (0, sD.useEffect)((() => HJ), []), (0, zD.jsxs)(Ts.c, {
        show: FD,
        style: {
          touchAction: FD ? "none" : void 0
        },
        children: [aD.current && (0, zD.jsx)(Dp, {
          draggedInfo: aD.current,
          toAddRef: ND
        }), aD.current && OD && (0, zD.jsx)(Jp, {
          className: "DraggedInvenItemName",
          displayInfo: Rz(aD.current),
          domRef: null
        }), !aD.current && lD && (0, zD.jsx)(Jp, {
          displayInfo: lD,
          domRef: HD
        }), oD.current && aD.current && (0, zD.jsx)(Fp, {
          info: oD.current,
          draggedInfo: aD.current
        }), cD.map((DD => (0, zD.jsx)(zJ, {
          anim: DD,
          onComplete: ZD
        }, DD.id))), (0, zD.jsx)(Is.d, {
          show: FD,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: TD,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: kJ(-1),
          pointerUp: sJ(-1),
          doGameplayStartStopOnShow: !0
        }), nD && (0, zD.jsxs)("div", {
          ref: qD,
          className: "EntireInventoryWrapper",
          children: [(0, zD.jsx)("div", {
            ref: pD,
            className: "InventoryAdOuter",
            children: (0, As.k)() && (0, zD.jsx)(Zs.c, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: pD
              },
              verticalAlign: "start",
              showing: FD && tD,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, zD.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, zD.jsxs)("div", {
              className: xD()("Inventory", {
                WithGameButtons: eD.length > 0,
                WithPanelButtons: hD,
                WideChestOpen: LD
              }),
              children: [(0, zD.jsx)("div", {
                className: "InventoryFiller"
              }), (0, zD.jsx)(Ou, {
                show: FD,
                buttons: eD
              }), (0, zD.jsxs)("div", {
                className: "InvenBody",
                children: [(0, zD.jsx)(Uz, {
                  variation: dD,
                  canCraft: KD,
                  show: FD,
                  creativeMounted: ID,
                  specialItemRef: RD,
                  draggedInfo: aD.current,
                  getSetHovering: UJ,
                  getPointerDownForIdx: kJ,
                  getPointerUpForIdx: sJ,
                  enchantingTablePosition: SJ,
                  enchantingTableBlockName: nJ,
                  selectedCraftable: BJ,
                  dispatchSelectedCraftable: DD => {
                    LJ(dD, DD)
                  },
                  creativeScrollDiv: VD,
                  creativeSearchVal: IJ,
                  setCreativeSearchVal: cJ,
                  creativeCategory: CJ,
                  setCreativeCategory: ZJ,
                  onCraft: function(DD, JD) {
                    let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (DJ(), (DD || FD.length > 0) && CD((JD => {
                        const kD = [...JD],
                          sD = JD.filter((DD => "ingredient" === DD.kind)).length;
                        for (const DD of FD.slice(0, Math.max(0, 24 - sD))) kD.push({
                          id: uJ(),
                          ...DD,
                          to: DD.to
                        });
                        return DD && kD.push({
                          id: uJ(),
                          ...DD,
                          to: (0, wD.g)(DD.Bz)
                        }), kD
                      })), null !== JD && mD) {
                      var kD;
                      const DD = yD.gameBridge.latest("inventory");
                      (0, PD.Hb)(null === (kD = (0, wD.k)(DD, JD)) || void 0 === kD ? void 0 : kD.name) ? kJ(JD)({
                        button: 0,
                        shiftKey: !0
                      }): FJ(JD, DD.selectedSlot)
                    }
                  }
                }), (0, zD.jsx)(tz, {
                  draggedInfo: aD.current,
                  specialItemInfo: RD.current,
                  craftFlyAnims: cD,
                  getSetHovering: UJ,
                  getPointerDownForIdx: kJ,
                  getPointerUpForIdx: sJ,
                  variation: dD,
                  canCraft: KD,
                  isNewSlot: DD => ED.showNewItemIndicator && MD.isNew(DD)
                })]
              }), xj && (0, zD.jsx)(kj, {
                show: FD && !iD
              })]
            }), (0, zD.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, zD.jsx)("div", {
                ref: jD,
                className: "InventoryAd",
                children: (0, zD.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var uj = FD(1851);
    const pj = (0, sD.memo)((function(DD) {
      let {
        show: JD,
        onOpen: FD,
        onClose: kD
      } = DD;
      const UD = (0, sD.useRef)(0),
        xD = () => (0, uj.i)() && !(0, uj.p)() && UD.current <= 2;
      JD = xD() && JD;
      const dD = () => {
        UD.current++, kD()
      };
      (0, uD.f)("ctrlCrouchWithoutFullscreen", (() => {
        xD() && FD()
      })), (0, uD.f)("displaymodeFullscreenChange", (DD => {
        JD && DD && dD()
      }));
      const pD = "crazygames" === Ms.siteUsed;
      return (0, zD.jsx)(Is.d, {
        close: dD,
        escDoesExit: !0,
        show: JD,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, zD.jsxs)(Cs.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, zD.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), pD && (0, zD.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, zD.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, zD.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!pD && (0, zD.jsx)(Vs.q, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, uj.r)(), dD()
              },
              children: (0, zD.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, zD.jsx)(Vs.S, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                dD()
              },
              children: (0, zD.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var zj = FD(5400),
      jj = FD(5421),
      tj = FD(5205),
      ej = FD(5348),
      yj = FD(6366),
      hj = FD(6373);

    function rj(DD, JD) {
      return (0, ej.g)(!0, DD, JD) ? () => {
        !async function(DD) {
          await tj.e.refresh();
          const {
            data: JD,
            failed: FD
          } = tj.e.getState();
          if (null === JD || FD) return;
          const kD = tj.e.getExclusion(DD);
          if ("blocked" === kD) return;
          const sD = null === kD;
          Kk.NotificationProvider.showCustomPopup({
            body: JD => {
              const FD = FD => ({
                text: yj.i[FD].text,
                onClick: () => {
                  JD(), (0, hj.d)(FD, DD, null)
                }
              });
              return (0, zD.jsx)(Qx.g, {
                title: sD ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: DD
                  }
                },
                secondary: sD ? FD("ignore") : void 0,
                confirm: FD("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: JD
                },
                destructive: !0
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(DD)
      } : null
    }
    FD(5413);
    const Gj = (0, sD.memo)((function(DD) {
      let {
        show: JD,
        onOpen: FD,
        onClose: kD
      } = DD;
      const [UD, xD] = (0, sD.useState)(""), [dD, pD] = (0, sD.useState)(""), [jD, tD] = (0, sD.useState)(null), [eD, hD] = (0, sD.useState)(null), rD = (0, QD.l)("hiddenPlayerNames"), GD = {
        kind: "worldCodeLine",
        onSubmit: (DD, JD) => {
          kD(), yD.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: eD,
            policy: DD,
            details: JD
          })
        }
      }, BD = {
        kind: "player",
        shownPlayerName: (0, Pd.f)(UD, rD),
        onSubmit: (DD, JD) => {
          kD(), (0, jj.c)({
            playerId: dD,
            playerName: UD,
            chatMsgId: eD,
            policyId: DD,
            details: JD,
            onAccepted: rj(UD, rD)
          })
        }
      };
      return (0, uD.f)("OpenReportMenu", (DD => {
        let {
          playerEId: JD,
          playerName: kD,
          au: sD,
          serverChatMsgId: UD
        } = DD;
        pD(JD), xD(kD), tD(sD), hD(UD), FD()
      })), (0, zD.jsx)(Is.d, {
        show: JD,
        close: kD,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, zD.jsx)(Cs.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: JD && (0, zD.jsx)(zj.b, {
            reported: null === dD ? GD : BD,
            chatMessage: jD,
            inGame: !0,
            onCancel: kD
          })
        })
      })
    }));
    var Bj = FD(41618),
      Lj = FD(5405);
    const Sj = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      fj = (0, sD.memo)((function(DD) {
        var JD, FD;
        let {
          show: kD,
          onOpen: UD,
          onClose: xD
        } = DD;
        const {
          t: dD
        } = (0, qD.I)(), [pD, jD] = (0, sD.useState)(null), [tD, eD] = (0, sD.useState)(0);
        (0, uD.f)("OpenDiscordReportBox", (DD => {
          yD.gameBridge.send("requestDiscordReportKey", DD), jD(null), eD(0), UD()
        })), (0, uD.f)("setDiscordReportKey", jD);
        const hD = kD && null === pD;
        (0, sD.useEffect)((() => {
          if (!hD) return;
          const DD = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), jD({
              QJ: null,
              XJ: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(DD)
          }
        }), [hD]);
        const rD = null !== (JD = null === pD || void 0 === pD ? void 0 : pD.QJ) && void 0 !== JD ? JD : null,
          GD = null !== (FD = null === pD || void 0 === pD ? void 0 : pD.XJ) && void 0 !== FD ? FD : null;
        return (0, zD.jsx)(Is.d, {
          show: kD,
          close: xD,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, zD.jsx)(Cs.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, zD.jsxs)(Qx.g, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === GD ? "report:discordReportDescription" : void 0,
              confirm: null === GD ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Bj.e, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === GD ? "general:cancel" : "general:ok",
                onClick: xD
              },
              padStartsOn: "cancel",
              children: [null !== GD && (0, zD.jsx)(Lj.d, {
                children: dD(Sj[GD])
              }), null === GD && (0, zD.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, zD.jsx)(Cs.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== rD && void 0 !== rD ? rD : dD("report:loadingReportKey")
                }), (0, zD.jsx)(Vs.h, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(rD).catch((DD => {
                      console.error("Failed to copy report key:", DD)
                    })), eD(Date.now())
                  },
                  disabled: Date.now() - tD < 1e3 || !rD,
                  children: Date.now() - tD < 1e3 ? dD("general:copied") : dD("general:copy")
                })]
              })]
            })
          })
        })
      })),
      nj = {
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
      qj = (0, sD.memo)((function(DD) {
        let {
          show: JD,
          onOpen: FD,
          onClose: kD
        } = DD;
        const [UD, xD] = (0, sD.useState)(null), dD = (0, sD.useRef)(0), pD = (0, sD.useRef)(null), {
          t: jD
        } = (0, qD.I)();
        (0, uD.f)("EditCustomLobbyBlock", (DD => {
          let {
            pos: JD
          } = DD;
          xD(JD), null !== JD && FD(), pD.current.scrollTo(0, dD.current)
        }));
        const tD = DD => {
          yD.gameBridge.send("setCustomLobbyBlock", {
            pos: UD,
            blockName: DD
          }), kD()
        };
        return (0, zD.jsx)(Is.d, {
          className: "CustomLobbyBlockEditorOuter",
          close: kD,
          escDoesExit: !0,
          show: JD,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, zD.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: pD,
            onScroll: () => {
              dD.current = pD.current.scrollTop
            },
            children: (0, zD.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(nj).map((DD => {
                let [JD, FD] = DD;
                return (0, zD.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, zD.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: jD(JD)
                  }), (0, zD.jsx)(Cs.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(FD).map((DD => {
                      let [JD, {
                        tooltip: FD,
                        blocks: kD
                      }] = DD;
                      return (0, zD.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, zD.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [jD(JD), (0, zD.jsx)(YD.c, {
                            hoverInfo: jD(FD),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, zD.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: kD.map((DD => (0, zD.jsx)(Ij, {
                            blockName: DD,
                            selectBlock: tD
                          }, DD)))
                        })]
                      }, JD)
                    }))
                  })]
                }, JD)
              }))
            })
          })
        })
      })),
      Ij = (0, sD.memo)((function(DD) {
        var JD;
        let {
          blockName: FD,
          selectBlock: kD
        } = DD;
        const sD = (0, NU.e)(FD),
          UD = null !== (JD = void 0 === sD ? void 0 : (0, aU.displayNameOf)(sD)) && void 0 !== JD ? JD : FD,
          xD = void 0 === sD ? void 0 : (0, aU.descriptionOf)(sD);
        return (0, zD.jsx)(YD.f, {
          tooltipInner: (0, zD.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, zD.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, zD.jsx)(pD.d, {
                text: UD
              })
            }), xD && (0, zD.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, zD.jsx)(pD.d, {
                text: xD
              })
            })]
          }),
          children: (0, zD.jsx)(Cs.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => kD(FD),
            children: (0, zD.jsx)(KD.c, {
              itemName: FD,
              amount: 1
            })
          })
        }, FD)
      }));
    var cj = FD(3840);

    function Cj() {
      const DD = (0, QD.l)("itemInfo");
      return (0, sD.useMemo)((() => function(DD) {
        return {
          getDefaultItemStat(JD, FD) {
            var kD;
            const sD = DD[JD];
            return "description" === FD ? null === sD || void 0 === sD ? void 0 : sD.description : null !== (kD = null === sD || void 0 === sD ? void 0 : sD.displayName) && void 0 !== kD ? kD : JD
          }
        }
      }(DD)), [DD])
    }
    const Zj = (0, sD.memo)((function(DD) {
        var JD, FD, kD, UD, dD, pD, jD, tD, eD, yD, hD, rD, GD, BD, LD, SD, fD, nD, ID, cD, CD, ZD, VD;
        let {
          togglePointerLock: bD,
          show: TD,
          onOpen: iD,
          onClose: mD
        } = DD;
        const {
          t: ED
        } = (0, qD.I)(), ND = Cj(), aD = (0, sD.useRef)(null), HD = (0, sD.useRef)(cj.e.MobHungerLevel.Hungry), oD = (0, sD.useRef)(null), gD = (0, RD.d)(), vD = (0, sD.useRef)(null), PD = (0, sD.useRef)(null), lD = aD.current;
        (0, sD.useEffect)((() => {
          if (!TD) return;
          const DD = Oz.j.openPet(vD.current);
          return PD.current = DD, () => {
            DD.close(), PD.current = null
          }
        }), [TD]), (0, sD.useEffect)((() => {
          TD && lD && PD.current.show(function(DD) {
            var JD;
            let {
              mobType: FD,
              mobSettings: kD
            } = DD;
            return {
              mobType: FD,
              variation: null !== (JD = kD.variation) && void 0 !== JD ? JD : "default",
              metaInfo: kD.metaInfo,
              tamed: !(0, eJ.B)(kD.ownerDbId)
            }
          }(lD))
        }), [TD, lD]), (0, sD.useEffect)((() => {
          const DD = () => {
            var DD;
            const JD = cj.e.getMobHungerLevel(null === (DD = aD.current) || void 0 === DD ? void 0 : DD.mobSettings.petInfo.lastFedAt);
            if (JD !== HD.current && (HD.current = JD, gD()), oD.current) {
              var FD;
              const DD = Date.now(),
                JD = cj.e.getNextStateAt(null === (FD = aD.current) || void 0 === FD ? void 0 : FD.mobSettings.petInfo.lastFedAt);
              let kD = Math.floor((JD - DD) / 1e3),
                sD = "";
              if (kD > 3600) {
                sD += Math.floor(kD / 60 / 60).toString().padStart(2, "0"), sD += ":", kD %= 3600
              }
              const UD = kD % 60;
              sD += Math.floor(kD / 60).toString().padStart(2, "0"), sD += ":", sD += UD.toString().padStart(2, "0"), oD.current.textContent = sD
            }
          };
          DD();
          const JD = setInterval(DD, 250);
          return () => {
            clearInterval(JD)
          }
        }), [lD, gD]), (0, uD.f)("showPetUi", (DD => {
          let {
            mobType: JD,
            mobSettings: FD
          } = DD;
          aD.current = {
            mobType: JD,
            mobSettings: FD
          }, TD || iD()
        }));
        const OD = null === (JD = aD.current) || void 0 === JD ? void 0 : JD.mobSettings.health,
          QD = null === (FD = aD.current) || void 0 === FD ? void 0 : FD.mobSettings.maxHealth,
          XD = cj.e.getFriendshipLevelInfo(null !== (kD = null === (UD = aD.current) || void 0 === UD ? void 0 : UD.mobSettings.petInfo.friendshipPoints) && void 0 !== kD ? kD : 0);
        return (0, zD.jsx)(Is.d, {
          className: "PetUIOuter",
          close: mD,
          escDoesExit: !0,
          show: TD,
          togglePointerLock: bD,
          forcePointerUnlock: TD,
          globallyUniqueKey: "PetUI",
          children: (0, zD.jsx)("div", {
            className: "PetUI",
            children: (0, zD.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, zD.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, zD.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (dD = null === (pD = aD.current) || void 0 === pD ? void 0 : pD.mobSettings.name) && void 0 !== dD ? dD : "Your Pet"
                }), (0, zD.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: vD
                })]
              }), (0, zD.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, eJ.B)(null === (jD = aD.current) || void 0 === jD ? void 0 : jD.mobSettings.petInfo.friendshipPoints) && (0, zD.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, zD.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: ED("mobAiPlugin:friendshipTitle")
                  }), (0, zD.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: cj.e.getIconsFromFriendshipPoints(null !== (tD = aD.current.mobSettings.petInfo.friendshipPoints) && void 0 !== tD ? tD : 0).map(((DD, JD) => (0, zD.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: DD,
                        amount: 1
                      })
                    }, JD)))
                  }), (0, zD.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, zD.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, zD.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${XD.totalPointsForNextLevel>0?Math.max(XD.pointsIntoCurrentLevel/XD.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, zD.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: cj.e.getFriendshipBarText(XD)
                      })]
                    })
                  })]
                }), (0, zD.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, zD.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: ED("mobAiPlugin:hungerTitle")
                  }), (0, zD.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: cj.e.hungerLevelIcons[HD.current].map(((DD, JD) => (0, zD.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: DD,
                        amount: 1
                      })
                    }, JD)))
                  }), (0, zD.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [ED(cj.e.hungerLevelTranslations[HD.current].translationKey), HD.current !== cj.e.MobHungerLevel.Starving && !(0, eJ.B)(null === (eD = aD.current) || void 0 === eD ? void 0 : eD.mobSettings.petInfo.lastFedAt) && (0, zD.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [ED("mobAiPlugin:nextFeedIn", {
                        state: ED(cj.e.hungerLevelTranslations[HD.current + 1].translationKey)
                      }), ":", " ", (0, zD.jsx)("span", {
                        ref: oD
                      })]
                    })]
                  })]
                }), (0, zD.jsx)(YD.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, zD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ED("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, zD.jsxs)("div", {
                    className: xD()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.B)(OD) || (0, eJ.B)(QD)
                    }),
                    children: [(0, zD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, zD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, eJ.B)(OD) || (0, eJ.B)(QD) ? "" : (0, zD.jsxs)(zD.Fragment, {
                        children: [Math.ceil(OD), (0, zD.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(QD)]
                        })]
                      })
                    })]
                  })
                }), (0, zD.jsx)(YD.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, zD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ED("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, zD.jsxs)("div", {
                    className: xD()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.B)(null === (yD = aD.current) || void 0 === yD ? void 0 : yD.mobSettings.attackDamage) || aD.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, zD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, zD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (hD = aD.current) || void 0 === hD ? void 0 : hD.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, zD.jsx)(YD.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, zD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ED("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, zD.jsxs)("div", {
                    className: xD()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.B)(null === (rD = aD.current) || void 0 === rD ? void 0 : rD.mobSettings.secondaryAttackDamage) || aD.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, zD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, zD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (GD = aD.current) || void 0 === GD ? void 0 : GD.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, zD.jsx)(YD.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, zD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ED("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, zD.jsxs)("div", {
                    className: xD()("PetUIQuickStatsItem", {
                      Disabled: (0, eJ.B)(null === (BD = aD.current) || void 0 === BD ? void 0 : BD.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, zD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, zD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (LD = null === (SD = aD.current) || void 0 === SD || null === (fD = SD.mobSettings.baseRunningSpeed) || void 0 === fD ? void 0 : fD.toFixed(2)) && void 0 !== LD ? LD : ""
                    })]
                  })
                }), (0, zD.jsx)(YD.f, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, zD.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: ED("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, zD.jsxs)("div", {
                    className: xD()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (nD = aD.current) || void 0 === nD ? void 0 : nD.mobSettings.metaInfo)
                    }),
                    children: [(0, zD.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, zD.jsx)(KD.c, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, zD.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (ID = aD.current) || void 0 === ID ? void 0 : ID.mobSettings.metaInfo) ? (0, zD.jsx)(MD.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, eJ.B)(null === (cD = aD.current) || void 0 === cD ? void 0 : cD.mobSettings.tameInfo) && (0, zD.jsxs)(zD.Fragment, {
                  children: [(0, zD.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, zD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, zD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, zD.jsx)(bj, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: cj.e.feedTextColours[cj.e.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, zD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, zD.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: aD.current.mobSettings.petInfo.superlikedFoodKnown ? (0, zD.jsx)(Vj, {
                            food: aD.current.mobSettings.petInfo.superlikedFood
                          }) : (0, zD.jsx)(bj, {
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
                    }), (0, zD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, zD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, zD.jsx)(bj, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: cj.e.feedTextColours[cj.e.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, zD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (CD = aD.current.mobSettings.tameInfo.likedFoods) || void 0 === CD ? void 0 : CD.filter((DD => !aD.current.mobSettings.petInfo.superlikedFoodKnown || DD !== aD.current.mobSettings.petInfo.superlikedFood)).map((DD => (0, zD.jsx)(Vj, {
                          food: DD
                        }, DD)))
                      })]
                    }), (0, zD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, zD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, zD.jsx)(bj, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: cj.e.feedTextColours[cj.e.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, zD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ZD = aD.current.mobSettings.tameInfo.neutralFoods) || void 0 === ZD ? void 0 : ZD.map((DD => (0, zD.jsx)(Vj, {
                          food: DD
                        }, DD)))
                      })]
                    }), (0, zD.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, zD.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, zD.jsx)(bj, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: cj.e.feedTextColours[cj.e.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, zD.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (VD = aD.current.mobSettings.tameInfo.dislikedFoods) || void 0 === VD ? void 0 : VD.map((DD => (0, zD.jsx)(Vj, {
                          food: DD
                        }, DD)))
                      })]
                    })]
                  }), aD.current.mobSettings.tameInfo.levelUpBonuses && (0, zD.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: cj.e.MAX_LEVEL + 1
                    }).map(((DD, JD) => {
                      const FD = JD;
                      if (0 === FD) return null;
                      const kD = aD.current.mobSettings.tameInfo.levelUpBonuses[FD],
                        sD = cj.e.getBonusDisplayInfo(ND, aD.current.mobSettings, aD.current.mobType, kD);
                      return (0, zD.jsxs)("div", {
                        className: xD()("PetUIFeedDropContainer", {
                          Selected: FD === cj.e.getFriendshipLevelInfo(aD.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, zD.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: FD
                          }).map(((DD, JD) => (0, zD.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, zD.jsx)(KD.c, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${FD}-${JD}`)))
                        }), (0, zD.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: sD && (0, zD.jsx)(bj, {
                            icon: sD.icon,
                            displayName: sD.displayName,
                            description: sD.description
                          })
                        })]
                      }, FD)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Vj = (0, sD.memo)((function(DD) {
        let {
          food: JD,
          includeDescription: FD = !1
        } = DD;
        const kD = Cj(),
          sD = kD.getDefaultItemStat(JD, "displayName"),
          UD = kD.getDefaultItemStat(JD, "description");
        return (0, zD.jsx)(bj, {
          icon: JD,
          displayName: sD,
          description: FD ? UD : null
        })
      })),
      bj = (0, sD.memo)((function(DD) {
        let {
          icon: JD,
          displayName: FD,
          description: kD,
          tintColor: sD,
          className: UD = "PetUIFoodItem"
        } = DD;
        return (0, zD.jsx)(YD.f, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, zD.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, zD.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, zD.jsx)(pD.d, {
                text: FD
              })
            }), kD && (0, zD.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, zD.jsx)(pD.d, {
                text: kD
              })
            })]
          }),
          children: (0, zD.jsx)("div", {
            className: UD,
            children: (0, zD.jsx)(KD.c, {
              itemName: JD,
              amount: 1,
              tintColor: sD
            })
          })
        })
      }));
    var Tj = FD(42252);

    function ij(DD) {
      return "inventory" === DD
    }

    function mj(DD) {
      return () => {
        jJ.d.toggleDialog(DD)
      }
    }

    function Kj() {
      jJ.d.closeDialog()
    }
    const Ej = {
        cantCrouchIfNotFullscreen: mj("cantCrouchIfNotFullscreen"),
        makeReport: mj("makeReport"),
        makeDiscordReport: mj("makeDiscordReport"),
        editBook: mj("editBook"),
        editNameTag: mj("editNameTag"),
        inventory: () => {
          if (!yD.gameBridge.latest("localPlayerAlive")) return void yD.gameBridge.send("closeChest", null);
          const DD = jJ.d.topDialog();
          "inventory" === (null === DD || void 0 === DD ? void 0 : DD.menu) && null === DD.opt || jJ.d.toggleDialog("inventory")
        },
        writeOnBoard: mj("writeOnBoard"),
        codeEditor: mj("codeEditor"),
        lobbyCodeEditor: mj("lobbyCodeEditor"),
        customLobbyBlockEditor: mj("customLobbyBlockEditor"),
        ironChestPasskeyInput: mj("ironChestPasskeyInput"),
        petUi: mj("petUi")
      },
      Yj = (0, sD.memo)((function() {
        var DD, JD;
        const FD = (0, jJ.q)(),
          kD = null !== (DD = null === FD || void 0 === FD ? void 0 : FD.menu) && void 0 !== DD ? DD : null,
          UD = null !== (JD = null === FD || void 0 === FD ? void 0 : FD.opt) && void 0 !== JD ? JD : null,
          xD = (0, QD.l)("fullInventory"),
          dD = (0, rD.o)();
        return (0, sD.useEffect)((() => dD.whenShown((() => jJ.d.registerDialogGate((DD => ! function(DD, JD) {
          return DD && "ironChestPasskeyInput" === JD
        }(!yD.gameBridge.latest("localPlayerAlive"), DD)))))), [dD]), (0, uD.f)("appManagerUpdated|menuStack", (DD => {
          const JD = (0, tJ.E)(DD);
          null !== JD && (0, Fk.A)(Fk.g, {
            keepsMovement: ij(JD.menu)
          })
        })), (0, sD.useEffect)((() => {
          null === kD && (0, Fk.z)(Fk.g)
        }), [kD]), (0, QD.e)("localPlayerAliveSet", (DD => {
          DD || function() {
            (0, TJ.i)();
            const DD = jJ.d.topDialog();
            null !== DD && iJ.has(DD.menu) && jJ.d.closeDialog()
          }()
        })), (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)(Ls.g, {
            show: "clientGame" === kD
          }), (0, zD.jsx)(pj, {
            show: "cantCrouchIfNotFullscreen" === kD,
            onOpen: Ej.cantCrouchIfNotFullscreen,
            onClose: Kj
          }), (0, zD.jsx)(Gj, {
            show: "makeReport" === kD,
            onOpen: Ej.makeReport,
            onClose: Kj
          }), (0, zD.jsx)(fj, {
            show: "makeDiscordReport" === kD,
            onOpen: Ej.makeDiscordReport,
            onClose: Kj
          }), (0, zD.jsx)(vu, {
            show: "editBook" === kD,
            onOpen: Ej.editBook,
            onClose: Kj
          }), (0, zD.jsx)(au, {
            show: "editNameTag" === kD,
            onOpen: Ej.editNameTag,
            onClose: Kj
          }), xD && (0, zD.jsx)(dj, {
            show: "inventory" === kD,
            onOpen: Ej.inventory,
            onClose: Kj,
            variation: "inventory" === kD ? UD : null
          }), (0, zD.jsx)(Bu, {
            show: "inviteLink" === kD,
            onClose: Kj,
            option: "inviteLink" === kD ? UD : null
          }), (0, zD.jsx)(Td, {
            show: "retentionFeatures" === kD,
            onClose: Kj
          }), (0, zD.jsx)(Nu, {
            show: "writeOnBoard" === kD,
            onOpen: Ej.writeOnBoard,
            onClose: Kj
          }), !Kx.b && (0, zD.jsx)(Tj.CodeEditor, {
            show: "lobbyCodeEditor" === kD,
            onOpen: Ej.lobbyCodeEditor,
            onClose: Kj,
            isLobbyCode: !0
          }), (0, zD.jsx)(Tj.CodeEditor, {
            show: "codeEditor" === kD,
            onOpen: Ej.codeEditor,
            onClose: Kj,
            isLobbyCode: !1
          }), (0, zD.jsx)(qj, {
            show: "customLobbyBlockEditor" === kD,
            onOpen: Ej.customLobbyBlockEditor,
            onClose: Kj
          }), (0, zD.jsx)(sp, {
            show: "ironChestPasskeyInput" === kD,
            onOpen: Ej.ironChestPasskeyInput,
            onClose: Kj
          }), (0, zD.jsx)(Zj, {
            togglePointerLock: !0,
            show: "petUi" === kD,
            onOpen: Ej.petUi,
            onClose: Kj
          })]
        })
      }));
    var Mj = FD(38486),
      Nj = FD(5536);
    var aj = FD(5727);

    function Rj(DD, JD) {
      (0, sD.useLayoutEffect)((() => {
        let JD, FD;
        const kD = requestAnimationFrame((() => {
          FD = setTimeout((() => {
            FD = void 0;
            const kD = DD();
            JD = "function" === typeof kD ? kD : void 0
          }), 0)
        }));
        return () => {
          var DD;
          cancelAnimationFrame(kD), clearTimeout(FD), null === (DD = JD) || void 0 === DD || DD()
        }
      }), JD)
    }
    const Hj = [5, 5, 5],
      oj = [7, 4, 4, 4];

    function gj(DD) {
      return DD.reduce(((DD, JD) => DD + JD), 0)
    }

    function vj(DD, JD, FD, kD, sD) {
      const UD = DD.getContext("2d");
      if (!UD) return null;
      const xD = JD.color,
        dD = `${JD.fontWeight} ${sD}px ${JD.fontFamily}`,
        uD = () => {
          DD.width = FD, DD.height = kD, UD.fillStyle = xD, UD.textAlign = "center", UD.textBaseline = "middle", UD.font = dD
        };
      return uD(), {
        ctx: UD,
        reset: uD
      }
    }
    const Pj = (0, sD.memo)((function(DD) {
      let {
        show: JD,
        asText: FD
      } = DD;
      const kD = (0, sD.useRef)(null),
        UD = (0, sD.useRef)(null),
        xD = (0, sD.useRef)(null),
        dD = (0, sD.useRef)(null),
        uD = (0, rD.o)();
      return (0, sD.useEffect)((() => uD.whenShown((() => {
        let DD = 0,
          JD = 0,
          FD = performance.now(),
          kD = 0;
        const sD = (0, Ix.R)((() => {
          var sD, UD, uD;
          DD++, JD++;
          const pD = performance.now();
          if (pD - FD < 1e3) return;
          const zD = Math.round(DD / (pD - FD) * 1e3);
          if (xD.current = zD, null === (sD = dD.current) || void 0 === sD || sD.call(dD, zD), DD = 0, FD = pD, zD >= 55) return void(kD = 0);
          if (kD += 1, kD < 15) return;
          const jD = null !== (UD = nD.h.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== UD ? UD : 0,
            [tD, hD] = ms.e.get("minChunkAddDist");
          if (function(DD, JD) {
              const FD = yD.gameBridge.lookup("RL", null);
              return null !== FD && (FD.horizontal > DD || FD.vertical > JD)
            }(tD, hD) && (null !== (uD = nD.h.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== uD ? uD : 0) + 432e5 < Date.now() && jD < 3) {
            nD.h.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            Kk.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((DD => {
              "notificationTornDown" !== DD && (DD ? (yD.gameBridge.send("setChunkAddDistance", {
                horizontal: tD,
                vertical: hD
              }), nD.h.setItem("chunkHorizAddDist", tD), nD.h.setItem("chunkVertAddDist", hD), eD.h.zj("updatedChunkLoadDist"), nD.h.setItem("decreaseLoadDistPromptDeniedCount", 0)) : nD.h.setItem("decreaseLoadDistPromptDeniedCount", jD + 1))
            }))
          }
        }));
        let UD = performance.now();
        JD = 0;
        let uD = null,
          pD = !document.hidden,
          zD = !1;

        function jD() {
          const DD = performance.now() - UD,
            FD = 1e3 * JD / DD;
          pD && !zD && (null === uD && (uD = FD), Nj.d.setFps(FD, uD)), JD = 0, UD = performance.now()
        }
        let tD = setInterval(jD, aj.b);

        function hD() {
          JD = 0, UD = performance.now(), clearInterval(tD), tD = setInterval(jD, aj.b)
        }

        function rD() {
          const DD = pD;
          pD = !document.hidden, !DD && pD && hD()
        }
        document.addEventListener("visibilitychange", rD);
        const GD = (0, eD.j)(is.B, (DD => {
          const JD = zD;
          zD = (0, is.E)(DD), JD && !zD && hD()
        }));
        return () => {
          sD(), document.removeEventListener("visibilitychange", rD), GD(), clearInterval(tD)
        }
      }))), [uD]), Rj((() => {
        var DD;
        if (FD) {
          const DD = document.createTextNode("");
          UD.current.appendChild(DD);
          const JD = function(DD) {
            return JD => {
              const FD = JD.toString();
              DD.data !== FD && (DD.data = FD)
            }
          }(DD);
          return dD.current = JD, null !== xD.current && JD(xD.current), () => {
            DD.remove(), dD.current = null
          }
        }
        if (!JD || dD.current) return;
        const sD = kD.current,
          uD = window.getComputedStyle(sD.parentElement),
          pD = null !== (DD = window.devicePixelRatio) && void 0 !== DD ? DD : 1,
          zD = parseFloat(uD.fontSize) * pD,
          jD = Math.round(3 * zD),
          tD = Math.round(zD),
          eD = vj(sD, uD, jD, tD, zD);
        if (!eD) return;
        const {
          ctx: yD,
          reset: hD
        } = eD, rD = DD => {
          hD(), yD.fillText(DD.toString(), sD.width / 2, sD.height / 2)
        };
        dD.current = rD, null !== xD.current && rD(xD.current)
      }), [JD, FD]), (0, zD.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: JD ? "flex" : "none"
        },
        children: [(0, zD.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), FD && (0, zD.jsx)("span", {
          className: "FpsText",
          ref: UD
        }), !FD && (0, zD.jsx)("canvas", {
          className: "FpsCanvas",
          ref: kD,
          width: 48,
          height: 16
        })]
      })
    }));

    function lj(DD) {
      return Math.sign(DD) * Math.round(100 * Math.abs(DD))
    }

    function Oj(DD) {
      let {
        getCoordinates: JD,
        showChunkCoords: FD,
        columns: kD
      } = DD;
      const UD = (0, sD.useRef)(null);
      return Rj((() => {
        var DD;
        const sD = UD.current,
          xD = window.getComputedStyle(sD.parentElement),
          dD = null !== (DD = window.devicePixelRatio) && void 0 !== DD ? DD : 1,
          uD = parseFloat(xD.fontSize) * dD,
          pD = Math.round(uD * gj(kD)),
          zD = Math.round(uD),
          jD = vj(sD, xD, pD, zD, uD);
        if (!jD) return;
        const {
          ctx: tD,
          reset: eD
        } = jD;
        let hD = !0,
          rD = 0,
          GD = 0,
          BD = 0,
          LD = 0,
          SD = 0,
          fD = 0;
        const nD = () => {
          hD = !0
        };
        document.fonts.load(tD.font).then(nD, nD);
        const qD = () => {
          eD(), nD()
        };
        sD.addEventListener("contextrestored", qD);
        let ID = performance.now();
        const cD = (0, Ix.V)((() => {
          var DD, UD, xD, dD, pD, zD;
          const jD = performance.now();
          jD - ID >= 1e3 && (ID = jD, eD(), nD());
          const [qD, cD, CD] = JD(), ZD = lj(qD), VD = lj(cD), bD = lj(CD);
          let TD = null;
          if (FD) {
            const DD = yD.gameBridge.lookup("localPos", null);
            TD = (0, eJ.S)(DD[0], DD[1], DD[2])
          }
          const iD = null !== (DD = null === (UD = TD) || void 0 === UD ? void 0 : UD[0]) && void 0 !== DD ? DD : 0,
            mD = null !== (xD = null === (dD = TD) || void 0 === dD ? void 0 : dD[1]) && void 0 !== xD ? xD : 0,
            KD = null !== (pD = null === (zD = TD) || void 0 === zD ? void 0 : zD[2]) && void 0 !== pD ? pD : 0;
          if (!hD && ZD === rD && VD === GD && bD === BD && iD === LD && mD === SD && KD === fD) return;
          hD = !1, rD = ZD, GD = VD, BD = bD, LD = iD, SD = mD, fD = KD;
          const ED = [(ZD / 100).toFixed(2), (VD / 100).toFixed(2), (bD / 100).toFixed(2)];
          TD && ED.unshift(`${iD} ${mD} ${KD}`), tD.clearRect(0, 0, sD.width, sD.height);
          const YD = sD.height / 2;
          let MD = 0;
          for (let JD = 0; JD < ED.length; JD++) {
            const DD = uD * kD[JD];
            tD.fillText(ED[JD], MD + DD / 2, YD, DD), MD += DD
          }
        }));
        return () => {
          cD(), sD.removeEventListener("contextrestored", qD)
        }
      }), [JD, FD, kD]), (0, zD.jsx)("div", {
        className: "CoordinateUI",
        children: (0, zD.jsx)("canvas", {
          ref: UD,
          className: "CoordinateCanvas",
          width: 16 * gj(kD),
          height: 16
        })
      })
    }
    const Qj = (0, sD.memo)((function() {
        const DD = (0, sD.useCallback)((() => {
          const DD = yD.gameBridge.lookup("localPos", null);
          return [DD[0], DD[1], DD[2]]
        }), []);
        return (0, zD.jsx)(Oj, {
          getCoordinates: DD,
          showChunkCoords: !1,
          columns: Hj
        })
      })),
      Xj = (0, sD.memo)((function() {
        const DD = (0, sD.useCallback)((() => {
          const DD = yD.gameBridge.lookup("localPos", null),
            JD = kp.g.cj;
          let FD = DD[0] % JD,
            kD = DD[1] % JD,
            sD = DD[2] % JD;
          return FD < 0 && (FD += JD), kD < 0 && (kD += JD), sD < 0 && (sD += JD), [FD, kD, sD]
        }), []);
        return (0, zD.jsx)(Oj, {
          getCoordinates: DD,
          showChunkCoords: !0,
          columns: oj
        })
      }));
    var wj = FD(2883),
      Wj = FD(1870);
    const Aj = (0, sD.memo)((function() {
      const DD = (0, fD.i)("maxAuraLevel");
      return 0 === DD ? null : (0, zD.jsx)(Dt, {
        maxLevel: DD
      })
    }));

    function Dt(DD) {
      let {
        maxLevel: JD
      } = DD;
      const FD = (0, fD.i)("auraPerLevel"),
        kD = (0, sD.useRef)(FD);
      kD.current = FD;
      const [UD, xD] = (0, sD.useState)((() => {
        var DD;
        return null !== (DD = yD.gameBridge.latest("aura")) && void 0 !== DD ? DD : void 0
      })), [dD, uD] = (0, sD.useState)((() => pp(UD, FD, JD))), [pD, jD] = (0, sD.useReducer)((DD => DD + 1), 0), tD = (0, sD.useRef)(null), eD = (0, sD.useRef)([]), hD = (0, sD.useRef)({
        width: 0,
        level: 0
      }), rD = (0, sD.useRef)(null), GD = (0, sD.useRef)(null), BD = (0, sD.useRef)(!1);

      function LD() {
        clearTimeout(GD.current), clearTimeout(rD.current), GD.current = null, rD.current = null, eD.current = [], hD.current = {
          width: 0,
          level: 0
        }, BD.current = !0, xD(void 0), uD(0)
      }

      function SD(DD) {
        GD.current && clearTimeout(GD.current), GD.current = setTimeout((() => {
          const FD = BD.current ? void 0 : UD;
          BD.current = !1;
          const sD = kD.current,
            dD = dp(DD, sD);
          if (null === dD) return GD.current = null, void xD(DD);
          const uD = Math.floor(FD / sD),
            pD = pp(DD, sD, JD);
          DD > FD && Xu.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), dD > uD ? (dD % 5 === 0 && Xu.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), jD(), eD.current.push({
            width: 100,
            level: uD
          })) : dD < uD && eD.current.push({
            width: 0,
            level: uD
          }), DD === FD && dD === uD || eD.current.push({
            width: pD,
            level: dD
          }), xD(DD), qD()
        }), 50)
      }(0, sD.useEffect)((() => () => {
        ID(), clearTimeout(GD.current), GD.current = null
      }), []), (0, QD.e)("aura", (DD => {
        null !== DD ? SD(DD) : LD()
      }));
      const nD = (0, sD.useRef)(SD);

      function qD() {
        if (null !== rD.current) return;
        if (0 === eD.current.length) return;
        const {
          width: DD,
          level: JD
        } = eD.current.shift();
        let FD;
        if (JD !== hD.current.level && JD > hD.current.level !== DD > hD.current.width) {
          const kD = JD > hD.current.level;
          FD = kD ? DD : 100 - DD, tD.current.style.transition = "none", tD.current.style.width = kD ? "0%" : "100%", tD.current.offsetWidth
        } else FD = Math.abs(DD - hD.current.width);
        const kD = 100 * FD / 20;
        tD.current.style.transition = `width ${kD}ms linear`, uD(DD), hD.current = {
          width: DD,
          level: JD
        }, eD.current.length > 0 && (rD.current = setTimeout((() => {
          rD.current = null, qD()
        }), kD))
      }

      function ID() {
        clearTimeout(rD.current), rD.current = null, eD.current = []
      }
      nD.current = SD, (0, sD.useEffect)((() => (0, iU.n)((() => {
        LD();
        const DD = yD.gameBridge.latest("aura");
        null !== DD && nD.current(DD)
      }))), []);
      const cD = dp(UD, FD),
        CD = null !== cD;
      return (0, sD.useLayoutEffect)((() => {
        if (ID(), !CD) return;
        const DD = pp(UD, FD, JD);
        hD.current = {
          width: DD,
          level: cD
        }, uD(DD)
      }), [CD]), (0, ZD.d)(), CD ? (0, zD.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, zD.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, zD.jsx)(Wj.c, {
            showSignal: pD,
            particleElement: (0, zD.jsx)("img", {
              src: (0, iu.e)("glint"),
              alt: ""
            })
          }), (0, zD.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, iu.e)("glint"),
            alt: "aura"
          }), (0, zD.jsx)("div", {
            className: "AuraBarLabelText",
            children: cD
          })]
        }), (0, zD.jsx)(Cs.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, zD.jsx)("div", {
            ref: tD,
            className: "AuraBarBackground",
            style: {
              width: `${dD}%`
            }
          })
        })]
      }) : null
    }
    var Jt = FD(5155);

    function Ft(DD) {
      DD.timed && (DD.endedAnimation = DD.timed.animation, DD.timed = null)
    }
    const kt = (0, sD.memo)((function() {
      const DD = (0, sD.useRef)(null),
        JD = (0, sD.useRef)(null),
        FD = (0, sD.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, uD.f)("middleScreenBarInitiate", (DD => {
        var kD;
        let {
          duration: sD,
          kx: UD,
          horizBarRemOffset: xD
        } = DD;
        const dD = FD.current;
        Ft(dD);
        const uD = JD.current;
        if (!(sD >= 0) || !uD) return;
        null === (kD = dD.endedAnimation) || void 0 === kD || kD.cancel(), dD.endedAnimation = null;
        const pD = uD.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: sD,
          fill: "forwards"
        });
        dD.timed = {
          kx: UD,
          horizBarRemOffset: xD,
          animation: pD
        }
      })), (0, uD.f)("middleScreenBarRemove", (() => {
        Ft(FD.current)
      })), (0, sD.useEffect)((() => {
        const kD = FD.current;
        let sD = Number.NaN,
          UD = Number.NaN,
          xD = Number.NaN;
        return (0, Ix.Q)((() => {
          var FD, dD, uD, pD;
          const zD = DD.current,
            jD = JD.current;
          if (!zD || !jD) return;
          null !== (FD = kD.timed) && void 0 !== FD && FD.kx && "finished" === kD.timed.animation.playState && Ft(kD), null === (dD = kD.endedAnimation) || void 0 === dD || dD.cancel(), kD.endedAnimation = null;
          let tD = kD.timed ? 1 : 0;
          if (!kD.timed) {
            const DD = yD.gameBridge.lookup("momentumFrac", null);
            tD = DD > 0 ? 1 : 0, DD !== xD && (xD = DD, jD.style.transform = `scaleX(${DD})`)
          }
          const eD = null !== (uD = null === (pD = kD.timed) || void 0 === pD ? void 0 : pD.horizBarRemOffset) && void 0 !== uD ? uD : 0;
          eD === sD && tD === UD || (sD = eD, UD = tD, zD.style.transform = `translateX(calc(-50% + ${eD}rem)) scaleX(${tD})`)
        }))
      }), []), (0, zD.jsx)("div", {
        className: "MiddleScreenBar",
        ref: DD,
        children: (0, zD.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: JD
        })
      })
    }));
    var st = FD(7044),
      Ut = FD(5500);

    function xt() {
      const {
        t: DD
      } = (0, qD.I)(), JD = (0, uD.i)("serverUpdating", null), FD = (0, Ut.d)(250, null !== JD);
      return null === JD || FD - JD > 3e4 ? null : (0, zD.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, zD.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: DD("updateWaiting:updatingIn", {
            countdown: (0, st.o)(JD - FD)
          })
        }), (0, zD.jsx)("div", {
          children: DD("updateWaiting:bringYouBack")
        })]
      })
    }
    var dt = FD(42390),
      ut = FD(2698),
      pt = FD(2679);
    const zt = [{
        translationKey: "general:interact"
      }],
      jt = (0, sD.memo)((function() {
        var DD;
        const JD = (0, fD.i)("crosshairText"),
          {
            interactPrompt: FD,
            blockText: kD,
            neededTool: UD
          } = (0, QD.l)("crosshairTarget"),
          {
            isTouchScreen: xD
          } = (0, SD.p)(["isTouchScreen"]),
          dD = (0, WD.w)(),
          jD = (0, ut.c)("alt-fire");
        (0, sD.useEffect)((() => {
          yD.gameBridge.send("setCrosshairInteractPrompt", !xD || dD ? "key" : "touch")
        }), [xD, dD]);
        const [tD, eD] = (0, sD.useReducer)((DD => DD + 1), 0);
        (0, uD.f)("customBindingsChanged", eD);
        const hD = null !== FD && (dD && null !== jD || !xD && null !== (0, Tu.l)("alt-fire"));
        let rD = null;
        null !== kD ? rD = kD : null !== JD && "" !== JD ? rD = JD : null !== UD && (rD = [{
          icon: UD,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const GD = (0, sD.useRef)(null),
          BD = JSON.stringify(hD ? null !== (DD = FD.label) && void 0 !== DD ? DD : zt : rD);
        var LD;
        return (0, us.e)(hD || !!rD, GD, BD), hD ? (0, zD.jsxs)("div", {
          ref: GD,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, zD.jsx)(pt.c, {
            noaAction: "alt-fire"
          }), (0, zD.jsx)(pD.d, {
            text: null !== (LD = FD.label) && void 0 !== LD ? LD : zt
          })]
        }) : rD ? (0, zD.jsx)("div", {
          ref: GD,
          className: "CrosshairText SmallTextBold",
          children: (0, zD.jsx)(pD.d, {
            text: rD
          })
        }) : null
      }));
    var tt = FD(5163);
    const et = (0, sD.memo)((function() {
      var DD;
      const {
        interactPrompt: JD
      } = (0, QD.l)("crosshairTarget"), {
        menuStack: FD
      } = (0, SD.p)(["menuStack"]), kD = (0, uD.i)("aimingOverlay", "none"), sD = (0, mJ.n)(), UD = (0, tt.b)();
      return null === JD || FD.length > 0 || "sniper" === kD || sD || UD ? null : (0, zD.jsx)(yt, {
        label: null !== (DD = JD.label) && void 0 !== DD ? DD : zt
      })
    }));

    function yt(DD) {
      let {
        label: JD
      } = DD;
      const FD = (0, Sk.r)(aF.e.Interact, !1);
      return (0, sD.useEffect)((() => (eD.h.zj(BJ.u), () => {
        eD.h.zj(BJ.u)
      })), []), (0, zD.jsx)("div", {
        ref: FD,
        className: "TouchInteractHit",
        children: (0, zD.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, zD.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, zD.jsx)(MD.e, {
              name: "hand-back-point-up"
            })
          }), (0, zD.jsx)(pD.d, {
            text: JD
          })]
        })
      })
    }
    var ht = FD(38497),
      rt = FD(2493),
      Gt = FD(38511);
    const Bt = "ScreenshotMode";
    let Lt = [];
    const St = new Set;

    function ft(DD) {
      Lt = DD;
      for (const JD of St) JD(DD)
    }
    const nt = (0, sD.memo)((function() {
      const {
        screenshotMode: DD,
        isTouchScreen: JD,
        menuStack: FD
      } = (0, SD.p)(["screenshotMode", "isTouchScreen", "menuStack"]), kD = FD.length > 0, UD = (0, QD.l)("localPlayerAlive");
      return (0, sD.useEffect)((() => {
        !DD || !kD && JD && UD || (0, ht.j)()
      }), [DD, kD, JD, UD]), (0, sD.useEffect)((() => ht.j), []), (0, sD.useEffect)((() => {
        if (DD) return document.documentElement.classList.add(Bt), (0, RF.h)(MF.w.ScreenshotMode, MF.w.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(Bt), (0, RF.h)(MF.w.ScreenshotMode, 0, "screenshotMode")
        }
      }), [DD]), DD ? (0, Dd.createPortal)((0, zD.jsx)(qt, {}), document.body) : null
    }));

    function qt() {
      const {
        t: DD
      } = (0, qD.I)(), [JD, FD] = (0, sD.useState)(!1), [kD, UD] = (0, sD.useState)(0), [xD, dD] = (0, sD.useState)(null), uD = function() {
        const [DD, JD] = (0, sD.useState)(Lt);
        return (0, sD.useEffect)((() => (St.add(JD), JD(Lt), () => {
          St.delete(JD)
        })), []), DD
      }(), pD = (0, sD.useRef)(), jD = (0, sD.useRef)(!1);
      (0, sD.useEffect)((() => () => {
        clearTimeout(pD.current)
      }), []);
      const tD = DD => {
          clearTimeout(pD.current), dD(DD), DD && (pD.current = setTimeout((() => {
            dD(null)
          }), 2e3))
        },
        eD = (JD, FD) => {
          switch (JD) {
            case "saved":
              tD(DD("screenshotMode:saved"));
              break;
            case "denied":
              tD(DD("screenshotMode:denied"));
              break;
            case "needsTap":
              Lt.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), tD(DD("screenshotMode:saveWaitingFirst"))) : ft([...Lt, FD])
          }
        },
        yD = JD => {
          console.error("Screenshot mode: the photo wasn't saved", JD), tD(DD(JD instanceof ht.e ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, zD.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, zD.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, zD.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), kD > 0 && (0, zD.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, kD), (0, zD.jsx)(Cs.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": DD("screenshotMode:back"),
          onClick: ht.j,
          children: (0, zD.jsx)(MD.e, {
            name: "arrow-left"
          })
        }), (0, zD.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": DD("screenshotMode:takePhoto"),
          "aria-busy": JD,
          onClick: () => {
            (async () => {
              if (!JD) {
                FD(!0), tD(null);
                try {
                  const DD = await (0, ht.m)();
                  UD((DD => DD + 1)), eD(await (0, Gt.e)(DD), DD)
                } catch (DD) {
                  yD(DD)
                } finally {
                  FD(!1)
                }
              }
            })()
          },
          children: (0, zD.jsx)(MD.e, {
            name: "camera-alt"
          })
        }), null !== xD ? (0, zD.jsx)(Cs.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: xD
        }) : uD.length > 0 && (0, zD.jsxs)(Cs.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (jD.current) return;
            jD.current = !0;
            const [DD] = Lt;
            ft(Lt.slice(1));
            const JD = JD => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", JD), (0, rt.c)(DD, DD.name), eD("saved", DD)
            };
            (0, Gt.i)(DD).then((FD => {
              "needsTap" === FD ? JD(FD) : eD(FD, DD)
            }), JD).catch(yD).finally((() => {
              jD.current = !1
            }))
          },
          children: [(0, zD.jsx)(MD.e, {
            name: "image"
          }), DD("screenshotMode:savePhoto"), uD.length > 1 && ` (${uD.length})`]
        })]
      })
    }
    var It = FD(7518),
      ct = FD(7589);
    const Ct = (0, sD.forwardRef)((function(DD, JD) {
        let {
          text: FD,
          className: kD,
          children: sD
        } = DD;
        return FD.hasText ? (0, zD.jsx)("div", {
          ref: JD,
          className: xD()("HudTextPanel", kD, {
            NoBackground: !FD.showBackground
          }),
          children: null !== sD && void 0 !== sD ? sD : (0, zD.jsx)(pD.d, {
            text: FD.content
          })
        }) : null
      })),
      Zt = (0, sD.memo)((function() {
        const DD = (0, fD.p)("middleTextTop"),
          [JD, FD] = (0, sD.useState)(null),
          kD = (0, RU.F)(JD);
        return DD.hasText ? (0, zD.jsx)("div", {
          className: xD()("MiddleTextTopContainer", {
            MiddleTextTopBelow: kD
          }),
          children: (0, zD.jsx)(Ct, {
            ref: FD,
            className: "MiddleTextTop",
            text: DD
          })
        }) : null
      })),
      Vt = (0, sD.memo)((function() {
        const DD = (0, fD.e)();
        return (0, zD.jsx)(zD.Fragment, {
          children: DD.map(((DD, JD) => (0, zD.jsx)(Ct, {
            className: "HeaderChip",
            text: DD
          }, JD)))
        })
      }));
    var bt = FD(734),
      Tt = FD(6819);
    const it = (0, sD.memo)((function() {
      const {
        t: DD
      } = (0, qD.I)(), [JD, FD] = (0, sD.useState)(!1), kD = (0, sD.useRef)(!1), UD = function(DD) {
        let {
          gameNameWithVariation: JD,
          lobbyName: FD
        } = DD;
        if ((0, bt.n)(JD)) return "customGame";
        if ((0, Fu.z)(FD)) return "lobby";
        return null
      }((0, QD.l)("connectedGame"));
      if (!UD || JD) return null;
      const xD = Tt.b[UD];
      return (0, zD.jsx)(YD.f, {
        tooltipInner: (0, zD.jsx)("div", {
          children: DD(xD.reportButtonTooltip)
        }),
        children: (0, zD.jsx)("div", {
          children: (0, zD.jsx)(Vs.U, {
            onClick: () => {
              kD.current || (kD.current = !0, (0, Tt.f)(xD).then((DD => {
                null !== DD && void 0 !== DD && DD.selectedPolicyId && (yD.gameBridge.send("reportLobbyOrGame", {
                  target: UD,
                  policy: DD.selectedPolicyId,
                  details: DD.Vz
                }), FD(!0))
              })).finally((() => {
                kD.current = !1
              })))
            }
          })
        })
      })
    }));
    var mt = FD(12013),
      Kt = FD(42408),
      Et = FD(39038),
      Yt = FD(42415),
      Mt = FD(38665),
      Nt = FD(3853),
      Rt = FD(3335),
      Ht = FD(3376),
      ot = FD.n(Ht);
    const gt = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      vt = "EV_boolean",
      Pt = "EV_double",
      lt = "EV_string",
      Ot = "EV_doubleArr",
      Qt = "EV_armour",
      Xt = "EV_other",
      wt = "EV_cosmetics",
      Wt = "OEV_boolean",
      At = "OEV_int",
      De = "OEV_double",
      Je = "OEV_string",
      Fe = "OEV_stringArr",
      ke = "OEV_meshScaling",
      se = "IV_int",
      Ue = "IV_string",
      xe = "IV_doubleArr",
      de = "IV_double",
      ue = "HV_int",
      pe = "HV_slots",
      ze = "EnvV_string",
      je = "EnvV_double",
      te = "EnvV_doubleArr",
      ee = "EnvV_boolean",
      ye = {
        type: lt,
        name: lt,
        position: Ot,
        rotation: Ot,
        scale: Pt,
        speed: Pt,
        jumping: vt,
        crouching: vt,
        cameraPitch: Pt,
        armSwinging: vt,
        heldItemName: lt,
        heldItemEnchantmentTier: lt,
        pose: lt,
        followingEId: lt,
        ridingVehicleEId: lt,
        leaderboardTop: lt,
        meshKind: lt,
        meshOpts: lt,
        followingOffset: Ot,
        shouldMatchFollowingEntityRotation: vt,
        meshOffset: Ot,
        baseRenderHeading: Pt,
        armour: Qt,
        zt: Xt,
        playerCustomisations: wt,
        variation: lt,
        metaInfo: lt,
        soundName: lt,
        volume: Pt,
        refDistance: Pt,
        maxHearDist: Pt,
        rate: Pt,
        aiState: lt,
        meshAttachments: lt,
        meshParticleSystems: lt
      },
      he = {
        opacity: De,
        zIndex: At,
        overlayColour: Je,
        canSee: Wt,
        meshScaling: ke,
        nameTagInfo: Je,
        multilineTextBox: Je,
        hasPriorityNametag: Wt,
        ranks: Fe,
        nameColour: Je,
        _isAlive: Wt,
        _invisibleEffect: Wt,
        _invincible: Wt,
        killfeedColour: Je,
        hideNameSeed: At,
        _glowingEffect: Wt,
        lockHeadToBody: Wt
      },
      re = {
        itemName: Ue,
        amount: se,
        position: xe,
        size: de,
        attributes: Ue
      },
      Ge = {
        skyBox: ze,
        fogColourOverride: ze,
        fogChunkDistanceOverride: je,
        cameraTint: te,
        fogOnSkybox: ee,
        fogBlockDistanceOverride: je
      },
      Be = {
        type: "array",
        items: "double"
      },
      Le = {
        type: "array",
        items: "int"
      },
      Se = {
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
      fe = {
        type: "map",
        values: Be
      };

    function ne(DD, JD) {
      return {
        type: "record",
        name: DD,
        fields: [{
          name: "x",
          type: JD
        }]
      }
    }
    const qe = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ne(Wt, "boolean"), ne(At, "int"), ne(De, "double"), ne(Je, "string"), ne(Fe, {
              type: "array",
              items: "string"
            }), ne(ke, fe)]
          }]
        }
      },
      Ie = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ne(vt, "boolean"), ne(Pt, "double"), ne(lt, "string"), ne(Ot, Be), ne(Qt, Se), ne(Xt, qe), ne(wt, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      ce = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ne(se, "int"), ne(Ue, "string"), ne(de, "double"), ne(xe, Be)]
          }]
        }
      },
      Ce = {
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
      Ze = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", ne(ue, "int"), ne(pe, Ce)]
        }]
      },
      Ve = {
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
      be = {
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
      Te = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", ne(ze, "string"), ne(je, "double"), ne(te, Be), ne(ee, "boolean")]
          }]
        }
      },
      ie = [{
        name: "jt",
        type: "record",
        fields: [{
          name: "pos",
          type: Le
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
          type: Le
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
      me = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "Ak",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "ks",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "ss",
              type: ["null", "string", Be],
              default: null
            }, {
              name: "Us",
              type: ["null", "double"],
              default: null
            }, {
              name: "xs",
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
          name: "bJ",
          type: "string"
        }, {
          name: "TJ",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "iJ",
          type: "double"
        }, {
          name: "mJ",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "UD",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: Be
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "kk",
          type: "string"
        }, {
          name: "AJ",
          type: ["null", "double"],
          default: null
        }, {
          name: "DF",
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
          name: "lk",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Ok",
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
      Ke = [{
        name: "position",
        type: Be
      }, {
        name: "direction",
        type: Be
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

    function Ee() {
      const DD = [{
        name: "entities",
        type: {
          type: "map",
          values: Ie
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: ce
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Ke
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
              items: Ze
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", Ve],
        default: null
      }];
      return DD.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "kk",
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
      }), DD.push({
        name: "uiElements",
        type: be
      }, {
        name: "environment",
        type: Te
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: ie
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: me
        }
      }), DD
    }
    const Ye = {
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
                name: "Yj",
                type: "int"
              }, {
                name: "position",
                type: Be
              }, {
                name: "direction",
                type: Be
              }, {
                name: "easing",
                type: Be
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
    let Me;

    function Ne(DD) {
      if (9 === DD) return Me ??= (JD = [{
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
            name: "tt",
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
              type: Le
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
            fields: Ee()
          }
        }
      }, Ye], ot().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: JD
      }, {
        Sj: Object.create(null)
      })), Me;
      var JD
    }
    var ae = FD(5652);
    let Re, He, oe, ge;
    const ve = 12;
    var Pe, le;
    const Oe = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", !1, 91, 8191, 88, 13, 14, 3, null, 127, 128, 16, 141, 4, !0, 142, 143, 15, 138, 2, 10, 5, 11, 9, void 0];

    function Qe(DD) {
      return typeof Dh !== Oe[5] && Dh ? (new Dh).decode(new Jh(DD)) : typeof Fh !== Oe[5] && Fh ? Fh.from(DD).toString("utf-8") : Uh(DD)
    }

    function Xe() {}

    function we() {
      we = function() {}
    }
    var We, Ae;
    we(Pe = {}, le = ["(49uhQE#B!>e&+2)k+4|F_zMfMv9u4rog(^VgnmV?.SA[Re=kY/pm4:", "A@SkhQ5lSR^MEH3CQfNpXE`LDYt5J>!co^P", "&6PQNS4UJLCr4ZMX[h|D{J{^L00ii1/67|,kFFpUw+S(3lH1QfB", "MD[7sJTl/8pc*H=C3;WV%4:deL[,YK&u]hvrm4Cq0.Q=b>wfoj/VNSX6;9", "TQI[VzpU^;M7_Hl)XYNO0`re!M.@mZZ}O!Y&F!sL:!H]:`LCSb%Q0", "t/6jv,F!K;=[9Kd=7h#&SiXlEqVua{}=gK#f5nw=b+9BA", 'l)V_R>Z^PKies{"t@/i/;[P,4Lwr5`0I#b8/t56=/Un(b40IoKZ/`K:', ")W=&RFjuYpVL^LYXrvMHsya(1U7kGE:lnczO=", "K|5fo+0(wsc|!l#Ui]rQX4XWro??3d0D,]Qeb!9L_R&|;+M)n+P", ".+OyLySS`LY?{PcI64w39Fo.g8#3sCb", "<XQei!:u=RE7@4CI8x/D]*_)Bpo.f7kU0K/O1N:", '1MyqJ]%6dL"&8RHl6Y~|77<xQU.(khdlY/A', '0R"pd+gqhW&|d`k}txnpx]z]%/>G$1E):7?5}#d,Db', "cjmyYq4#Up$as%uXIWT`95LN8q,AZN;]", "`s?D3J1lk9^9xFtD!bk/LJY#+YTy@>Huf&}OZ", "zBD3@hVV^+/", '^!jpF%5.#bg4|{/]QQ|O>14V7KGnq[8=jv^nk!"^l.!', '}WI/pz2cAK{t:ROI":', 'ZK^kVMgAjU}kIGvG}o?H,MwOhWODa.&u1v4|>mel@/"eA', "yhdyb5A$.bsxnRN6Omw3&/*9K+K3OR>62hGuoJgU_W", "^9MV]TRU{S>73hKu4ot5MqJcs+5eOF;(=Sp&Tm|VHp6", "fR3`R!sG{pP[_H;)w!=Cv#:", "}WyeZ>%OwY7;^GqI6fJn%;S)Q!DhD`&lu4B", ",mpC[KiVm;,K~NBuQ|9jsM[^~Lj]$fwU:p%[H[=Pcoz%A", "<kzOE].lj8A#hCM9>+QrZM:.9KrBrEQ][Qyg+[|U1.`aZRr", "+Mg%91>I3;0JpKvfLHDyyJ:.&K@@0[Nf>BepVMpV4UNsrgLU6fP", "%Y_##nnAV", "sc{&{MBLh0Q|JhBu*|l_j%xj=U#H*lf(eA", "(ps&%xZ^&px?dC(9bj`kb>flBUK,QB0]N`!&R>JLRKl", "vYx`SKJSBUdiyfRf}/0O0O=^#o$ddB<cT:", '2oP#"N_VYpd[kJKchB(&u6EI6o;GdCW}lpnH', 'H/x3m48uuRp.ghdl;oO3cNez5Mo[{?fXY6)|"1y6.MfJ*Gg=;MA', 'uKv)S]RI69W{c1u)+xpQ"5cNh=0iHKc]$oFeFMKu2oZo7ZJl2BP', "k;wyG5.uTspjo+/I]WGC@h{,3+,ePgKuHSj5^{EI;od", "j/?kKiB$=/{3)Z1429qy]+.lgLrC{G2)#o$7]T{]!Y;kxB*]", "Ih/pgqSNo!$&mH6U#jR_M[J!?LF^KB#1JktV", "TM?pKQ*!@R*W|1Sc_/wr05(N&!A_}?hC<9En<*1P|@E@:B", '_R+qrJ*L{W)YBf<IOpI#73n(NR">sfW', "P7G/P^BLve@bbg)cis0VUJfl1.1i:Bh}dpR5~5^=(/w", 'Z^d|WJT6_/%DA~P=dyTH3dHz3s"^f4Sc_vun(#"MKeK=iP', "w]TOQ.eu5;#yKBmClK`k:K}!?U).xB", "&xPCl!qLveAu?JT6B0N5c1yui;2avBA|h!nD<!acc.~g`.CX", "Mc6j>FQc^+ui5h1l4QUr{d>A", "84C&R1Wea!Pu]g>]b&~%h~4J:=Z#:", "i;WVl1`V;Lu9wC!)t/pTwx1=L0", "Hcf&;^}UaWb40h?=dfl_[]kS#s<gT75UoKAu~F3!XYH.#19CE/I/</[l,!ZlA", "XyVpD`)Nw9gx{7MlOcU3d*fd,!vVxB", "B/p[[n4S!9", "SkB33>fO8W&owB$to^w3Bi1P", 'svcOsJ$V"oqSPGmf6olpO;EI+YUL#?;X1pf[M3NNyYn?c`&dTGF)TM:', "0Rw3WdXl?8BQJH.dbj~3lT#A", '*}tDk5RN"LQ|HC9f*:', "A/J%n]FA|=%siPfd7fnku/gA", "hQN/mSh^b=?3CN?=Z!+qeidd5Ygj!dO6rSH%yy&PdpmJKH", "aD:_/~fOjnYeGhef{DtOJ]cV|0_]Fbq]{+B", ">+SHW%kQOU=Jtg2t0fC[f64V_pAT#fX|MYMpD", "69mnV>X86.*=Cfk=qc:_3FxjX+&|A", "[QTVpnu,L0dhUP.DOf=[)Oo^|WPEe`|X(f|ph#bl9RQ5zb_9eSiH6((>VL", "~b8krM[WQK)iA41l>?7j#1=^H", "{jAjD6}UqL`?#`@=&Rr&T>?z=KEO!Z/(19X[S.9A|@@qA", ":0tOWzn*7RMVsP!DR7|jMqn)PSz?WZ<c", ";cX&}NPe%!|nqH", "i]uVpzbe^s;kfEKX*+)|l5v(w0~y:", '7])|ydtOrofnGZ_lN|2jgy6=?.")]g|4t6z|o+dd<MVxBBHG', "~+X3v;,yh=~;fg", 'YkQ3uTiI{/siJ>?1cK1k|(6W1.oi0E"DMo{Q*OMut.QSvP', "!]JyHdZd_S]bmZe", "#;7&6xol?8}O7h6UY9i7?hkLB", "yos[2TS)N0WcDBn]&xP", "Mob5N{g$ZWj{;FE(XW&7c%ZOUp(BA", "&6~%_/`Q@p_MH}UI!p_jIScqlo*g*hWoG/cu:nO=.o}iZF`UIh]&T!Dl`.%", "cc~3K~_JASU{FbG(:@4O=MMj3;@?DNWoWA", "ec}DLF:", 'I`.q3!d=ieHE"Rrovf2/I#A(ybWxxh&X~]ZT?]FiNq|[lF}4[;ZC_+!)*L8eA', "~h3%..9qaW:#@.D(<YmyB^n)mbe#WFE)Bpc_l6te*Ud", "Y/~|Ty=.fozK:B3UaDK3bnw^mbNJ3>p", "0^uk,MuW&S2g(.q(R`G[uOQLrMrrg[Z6zhm|S~A(^=G", 'nQz|a]$*YRth;C}U3x"/UJ`Lq/J=JK8u54e_5hKxTe^lRf?l`:', "zk+33yv!xpwHZF2D?hwnE[=O@SJ3LhS9V(o)D,^P", "@/|jl5_V<YrjUfe4<M`7FmCq%RrYLd=6=^Z/C1I(WbSAA", "N!1k+q6,%/`kG>|92]MVG`v!_@kAb4XfqYlj", "*}cH9F(!x8;b.4Ml$9H)9`uP", "zk;k>m,^!91Jo`8XRK$pv,w68K<3E[_c19pC,O3*j.p[}P[GzDGT*O5]Go", "CxK|FMnLm=CV[R{CFGZuxyzOuRmVA", "Ec87q4q(O8=43hgU+xP&Hnace9(BWCqC(peT{Jl^E=)|}.&uU6?V", "m9$Oy%X8AR#=Cb~t8DgnIE4#6o*aW[e|]B,j/3QVe.QDEdpUo)B)Z", "No{ef6gU,pDV&+s}_BtnK[$!@/WixHX|fc3yf!@=)b", "H7)O$`!(@SuiG7M9gKeQ[ngq1L:YcbV4m|^5PM`I%U<?{G[4[biH", ':7"jO3j84LR[SF96e7B', "TGF&X;|!z.a(Cbo6wMqV&`t.sY=r^GR", "`c5)c%$cpMU]ug/I<9Qe]OsqQ!vMCby1[/G/U!i!1.O@IHS4VA", "]]r&oM=dtLpcQ{o]tQ6/4;uP", ".`v3M^yyiS?7?JsGhYB&A>v(O!vJA", "ZWl/l5v#7Sp/`.)cUQRTJdVL5s%=XL11^!TO4(U)PWX", "p!ik6NWlVnwlqH", "?|~q$168B!u.(bA4Uyt|$+~.>=4", 'e)Au:.FLUp5(2Kvfu/m|GT3Q~pa0?J"]', '^x"jy!jO.+rBqKUCJh67FMVI%p?kZKQ]bS/HaMULY!">A', '#YQ3J>/^"o.&8FYd8pfQt`CUrb5&EhvUx9>jq#sA', "Kxf#Q4|VNSQ,/7I|K/Bginq(gLuJ..:=!h:_o%;,:=1", "?m+&3nfdwe}ivF96@xnDpM<lAW.k:`CcJj3`C+mU~/d[f4rofA", 'A/s&#hiQ8py)^Gx|N`"/1kBL2b7,m4ODM4&jQ.((Up', "Gc7C^;7U7/mb%GZC!pATjnH.9W6|JhB=$j`OedLIH", "RQv[8[nV`oTA;CRo34lpnq*9{UX,sFgv?mfQN?gL@WS;x+|)pSY/U", '"hNkHK+Ig', "dR4r<+CqN0NVfE(=eA", "H/F)`],Oe98kLE@9UR`HWn4V.9Fy8l96OhxV)OKz~/?&EK%6lywy~5hP", "[bnp>>^6FK`&AZvG6W~)_`EL_KO(.LW}Hy/D*%4U_=vO8B4uvo0y=1iAFW", "6!,/d/Q)RWUCtE@4^jAj", "Wfik3n$I6LbCS{oCs`@gDN:", "dyjV(EX.{Wj{DCuX?4X[i1,Wm;a(,Cr", ")W`H[KjefYx3RRTC;m&k=1?OASy&GZ?|oKxr", ";jyeC+)N;LMk{1e", "%m]&v/yjZST;k[:d4x{q77k)`LCh%7pG$X*%jy}VhW^n9huuWA", "xhwy+qbeE;808CTUEDFq#%#L.MY?:", "ecT|LdKuZ=$!TJWfb=3`HysIPWe/2Kp}R^.3l!:", "9f:_1;fP", "ZizqY6#d", "Q;*0QM8d", "^6k]jn/d", "7RDE]", "}oQUOb$H", "kKi41Dbw", "$$+V}", "PIf^=fyd", "PtLs)HPu", "Z,x8JShz", "bI@Q>m6z", "+xXw2I^z", "sY@e6aj<", "(9.%a1?<", "9]@Q3T3$n}BD</B2l(ZlBFQd4", "cPyn7b?8S3OIb/!C4jZeV#$P~", "?MDoEhpN*jW?JSv0cPZew9b|<", 'cV[ok{`<"#>+IyPo5M2eCXH|9r8v&$N_A&}fKg@=8rOOIz', "JMf+q`+|9rn+4`r9ppJ1w:8:23>+<+j)cvvwuB,}5x;})<", 'hpqeAQbx8_!py/lC4A"4[b?$lOVbb/k)Wyf+z=+|9r#?^(', "88Ze:=d|UOIp6/?0w8Zel`T|Eq]p0/*jT&pw^I<]s7.!!z", "dc=nQ+9^", 'J+q"Ofo^', "}nl[>", "hz5U", '8zq"WID^', "<nJ1", "?zg,Le(^", "GU+cS6ym", "soO73Q{W", '*<nZ$s>,Cq.#_dk[]PLl44"^DKzFjUk[DuaED]*/|OFwt@]<U<B7l', "TPlQn[=R,e(!%.t4M9^v336fsi/<*:t4!HNbcc2JMn(~5d%Ek&", 'nA"$SQtE', 'd{"2.{9E', "|`V#Z69E", "D`fN86+*", ")~5$=u@*", "1aPE", "|RF2", "`mO/{iL$h", "n#,ufOmQ", "oGH9", "BR4x6$G<", "M;*4%4oj"]), we(Ay = function() {
        var DD, JD, FD, kD = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        we(DD = void 0, JD = []);
        try {
          we(DD = Object, JD[Oe[11]]("".__proto__.constructor.name))
        } catch (Jh) {}
        DD: for (FD = Oe[0]; FD < kD[Oe[4]]; FD++) try {
          var sD;
          for (DD = kD[FD](), sD = Oe[0]; sD < JD[Oe[4]]; sD++)
            if (typeof DD[JD[sD]] === Oe[5]) continue DD;
          return DD
        } catch (Jh) {}
        return DD || this
      }() || {}, Dh = Ay.TextDecoder, Jh = Ay.Uint8Array, Fh = Ay.jj, kh = Ay.String || String, sh = Ay.Array || Array, Uh = function() {
        var DD, JD, FD = new sh(Oe[21]);
        return we(DD = kh[Oe[8]] || kh.fromCharCode, JD = []),
          function(kD) {
            var sD, UD, xD, dD;
            for (we(UD = void 0, xD = kD[Oe[4]], JD[Oe[4]] = Oe[0]), dD = Oe[0]; dD < xD;) we(UD = kD[dD++], UD <= Oe[20] ? sD = UD : UD <= 223 ? sD = (31 & UD) << Oe[7] | kD[dD++] & Oe[6] : UD <= 239 ? sD = (UD & Oe[28]) << Oe[10] | (kD[dD++] & Oe[6]) << Oe[7] | kD[dD++] & Oe[6] : kh[Oe[8]] ? sD = (UD & Oe[9]) << 18 | (kD[dD++] & Oe[6]) << Oe[10] | (kD[dD++] & Oe[6]) << Oe[7] | kD[dD++] & Oe[6] : (sD = Oe[6], dD += Oe[18]), JD[Oe[11]](FD[sD] || (FD[sD] = DD(sD))));
            return JD.join("")
          }
      }()),
      function(DD) {
        return typeof Pe[DD] === Oe[5] ? Pe[DD] = function(DD) {
          var JD, FD, kD, sD, UD, xD, dD;
          for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
            var uD = ':APBHgjVeprsWLbRZ9=Uo0tclGfCD)u|&_](d41}6IXvwm^Nh7%QOq/n;!.+KEMS8Y@axJ?`[ky#53Ti,>{F~*z$"2<'.indexOf(JD[dD]);
            if (uD !== -Oe[1])
              if (xD < Oe[0]) xD = uD;
              else {
                we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                do {
                  we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                } while (UD > Oe[9]);
                xD = -Oe[1]
              }
          }
          return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
        }(le[DD]) : Pe[DD]
      }(116) + "K" in Xe && function() {
        var DD, JD = function(JD, FD, kD) {
          var sD = {};
          return kD.length !== JD.length + FD.length ? Oe[12] : DD(JD, FD, kD, Oe[0], Oe[0], Oe[0], sD)
        };
        we(DD = function(JD, FD, kD, sD, UD, xD, dD) {
          var uD = Oe[12];
          return xD >= kD.length ? Oe[25] : dD["" + sD + UD + xD] !== Oe[35] ? dD["" + sD + UD + xD] : (kD[xD] === JD[sD] && kD[xD] === FD[UD] ? uD = DD(JD, FD, kD, sD + Oe[1], UD, xD + Oe[1], dD) || DD(JD, FD, kD, sD, UD + Oe[1], xD + Oe[1], dD) : kD[xD] === JD[sD] ? uD = DD(JD, FD, kD, sD + Oe[1], UD, xD + Oe[1], dD) : kD[xD] === FD[UD] && (uD = DD(JD, FD, kD, sD, UD + Oe[1], xD + Oe[1], dD)), dD["" + sD + UD + xD] = uD, uD)
        }, console.log(JD))
      }(), (() => {
        function DD(DD) {
          return typeof Pe[DD] === Oe[5] ? Pe[DD] = function(DD) {
            var JD, FD, kD, sD, UD, xD, dD;
            for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
              var uD = 'uAdijBVgtUFShclRm<8KO3bp4X]sI%o70DG*2}#C>"eWv9~)y_.{q6Y+=Q!?/:wfJ@|r;nEzZ^aH(MT,P$Lk[1&`N5x'.indexOf(JD[dD]);
              if (uD !== -Oe[1])
                if (xD < Oe[0]) xD = uD;
                else {
                  we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                  do {
                    we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                  } while (UD > Oe[9]);
                  xD = -Oe[1]
                }
            }
            return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
          }(le[DD]) : Pe[DD]
        }
        DD(117) + "j" in Xe && function() {
          var DD, JD = function(JD, FD) {
            var kD, sD = [];
            return we(kD = JD.length, JD.sort(((DD, JD) => DD - JD)), DD(sD, [], Oe[0], kD, JD, FD)), sD
          };
          we(DD = function(JD, FD, kD, sD, UD, xD) {
            var dD, uD = Oe[19];
            if (!(xD < Oe[0])) {
              if (xD === Oe[0]) return JD.push(FD);
              for (dD = kD; dD < sD && !(UD[dD] > xD); dD++) dD > kD && UD[dD] === UD[dD - Oe[1]] || we(uD = Array.from(FD), uD.push(UD[dD]), DD(JD, uD, dD + Oe[1], sD, UD, xD - UD[dD]))
            }
          }, console.log(JD))
        }();
        const JD = Oe[22],
          FD = DD(118) + DD(119) + DD(120),
          kD = [Oe[0], Oe[1], Oe[30], Oe[18]].map((DD => {
            let JD = Oe[0];
            for (let kD = Oe[18]; kD >= Oe[0]; kD--) {
              function sD(DD) {
                var JD, FD, kD, sD, UD, xD, dD;
                for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                  var uD = 'BHwXeVUqvSN2rgA$F!%_?(OK,{x"]})T9<c8uJP1b>L3@dfDnEIZi4k5Q[:CGRja6WY=+yho.tMsml|7z0`&;~^#/*p'.indexOf(JD[dD]);
                  if (uD !== -Oe[1])
                    if (xD < Oe[0]) xD = uD;
                    else {
                      we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                      do {
                        we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                      } while (UD > Oe[9]);
                      xD = -Oe[1]
                    }
                }
                return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
              }

              function UD(DD) {
                return typeof Pe[DD] === Oe[5] ? Pe[DD] = sD(le[DD]) : Pe[DD]
              }

              function xD() {
                var DD = function(DD) {
                  we(this.capacity = DD, this.length = Oe[0], this.map = {}, this.head = Oe[19], this.tail = Oe[19])
                };
                we(DD.prototype.get = function(DD) {
                  var JD = this.map[DD];
                  return JD ? (this.remove(JD), this.insert(JD.key, JD.val), JD.val) : -Oe[1]
                }, DD.prototype.put = function(DD, JD) {
                  this.map[DD] ? (this.remove(this.map[DD]), this.insert(DD, JD)) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD, JD)) : (this.insert(DD, JD), this.length++)
                }, DD.prototype.remove = function(DD) {
                  var JD, FD = DD.prev;
                  (JD = DD.next) && (JD.prev = FD), FD && (FD.next = JD), this.head === DD && (this.head = JD), this.tail === DD && (this.tail = FD), delete this.map[DD.key]
                }, DD.prototype.insert = function(DD, JD) {
                  var FD = new List(DD, JD);
                  we(this.tail ? (this.tail.next = FD, FD.prev = this.tail, this.tail = FD) : (this.tail = FD, this.head = FD), this.map[DD] = FD)
                }, console.log(DD))
              }
              UD(121) in Xe && xD(), JD = JD << Oe[2] | FD[UD(122) + UD(123)](DD * Oe[24] + kD)
            }
            return JD >>> Oe[0]
          })),
          sD = (JD, FD) => (DD(124) in Xe && function() {
            var JD, FD, kD;

            function sD(DD) {
              var JD, FD, kD, sD, UD, xD, dD, uD = '*z<4(Z8~7ElqP/)V_xjtC0UM$&ewBcfQo6Y9=y`.X^K2@k?;v+n|OJW5pis#Sr3}:D>[FbI1R!]d%Tah{HALG,Ngm"u';
              for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                var pD = uD.indexOf(JD[dD]);
                if (pD !== -Oe[1])
                  if (xD < Oe[0]) xD = pD;
                  else {
                    we(xD += pD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                    do {
                      we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                    } while (UD > Oe[9]);
                    xD = -Oe[1]
                  }
              }
              return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
            }

            function UD(DD) {
              return typeof Pe[DD] === Oe[5] ? Pe[DD] = sD(le[DD]) : Pe[DD]
            }
            we(JD = DD(125) + UD(126) + UD(Oe[20]) + UD(Oe[21]) + UD(129) + UD(130) + "om", FD = UD(131) + UD(132) + UD(133) + "?", kD = UD(134) + UD(135) + UD(136) + UD(137), JD.match(FD + kD))
          }(), JD << FD | JD >>> 32 - FD),
          UD = (DD, JD, FD, kD, UD) => {
            we(DD[JD] += DD[FD], DD[UD] = sD(DD[UD] ^ DD[JD], Oe[22]), DD[kD] += DD[UD], DD[FD] = sD(DD[FD] ^ DD[kD], Oe[10]), DD[JD] += DD[FD], DD[UD] = sD(DD[UD] ^ DD[JD], Oe[2]), DD[kD] += DD[UD], DD[FD] = sD(DD[FD] ^ DD[kD], Oe[9]))
          };
        ge = (DD, FD, sD, xD) => {
          function dD(DD) {
            return typeof Pe[DD] === Oe[5] ? Pe[DD] = function(DD) {
              var JD, FD, kD, sD, UD, xD, dD;
              for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                var uD = '*=^k1y$W[%UYiBdz;]8ug5o?PT(vQ>h)"~ab|JD6@GmFE&9X2!R:}rnfSAw/cxsNpK<qC3#+t0I_O,LZje{lHV7M4.`'.indexOf(JD[dD]);
                if (uD !== -Oe[1])
                  if (xD < Oe[0]) xD = uD;
                  else {
                    we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                    do {
                      we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                    } while (UD > Oe[9]);
                    xD = -Oe[1]
                  }
              }
              return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
            }(le[DD]) : Pe[DD]
          }
          const uD = new DataView(FD[dD(Oe[29])], FD[dD(139) + dD(140)], ve),
            pD = new Uint32Array(JD);
          we(pD[dD(Oe[23])](kD), pD[dD(Oe[23])](DD, Oe[24]), pD[Oe[16]] = uD[dD(Oe[26]) + dD(Oe[27])](Oe[0], Oe[25]), pD[Oe[17]] = uD[dD(Oe[26]) + dD(Oe[27])](Oe[24], Oe[25]), pD[Oe[28]] = uD[dD(Oe[26]) + dD(Oe[27])](Oe[2], Oe[25]));
          const zD = new Uint32Array(JD),
            jD = new Uint8Array(zD[dD(Oe[29])]);
          for (let tD = Oe[0], eD = sD; tD < xD[dD(144)]; tD += JD * Oe[24], eD++) {
            function yD(DD) {
              var JD, FD, kD, sD, UD, xD, dD;
              for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                var uD = 'Xm<lgt7`r92@OzJR(%hf4FNBaTG_*u|0"v5ZAU)EdyV^:CIoei&np#bcjMYLK;+kH}~[W/>?sQPqDx6],$8w.3=1{!S'.indexOf(JD[dD]);
                if (uD !== -Oe[1])
                  if (xD < Oe[0]) xD = uD;
                  else {
                    we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                    do {
                      we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                    } while (UD > Oe[9]);
                    xD = -Oe[1]
                  }
              }
              return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
            }

            function hD(DD) {
              return typeof Pe[DD] === Oe[5] ? Pe[DD] = yD(le[DD]) : Pe[DD]
            }
            hD(145), we(pD[Oe[10]] = eD, zD[hD(155)](pD));
            for (let GD = Oe[0]; GD < Oe[31]; GD++) {
              function BD(DD) {
                var JD, FD, kD, sD, UD, xD, dD;
                for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                  var uD = 'M8gpJ6he[t]Sc<ZX"LF$0UAm`2^+qRV1.9_Br|Naf;Q*wCv%(/@PI})o,k~DGjnW?{l:5>KO7=Hb&4#us!yEiTdz3Yx'.indexOf(JD[dD]);
                  if (uD !== -Oe[1])
                    if (xD < Oe[0]) xD = uD;
                    else {
                      we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                      do {
                        we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                      } while (UD > Oe[9]);
                      xD = -Oe[1]
                    }
                }
                return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
              }

              function LD(DD) {
                return typeof Pe[DD] === Oe[5] ? Pe[DD] = BD(le[DD]) : Pe[DD]
              }

              function SD() {
                var DD;
                we(DD = function(JD, FD, kD, sD, UD, xD) {
                  var dD, uD = Oe[19];
                  if (!(xD < Oe[0])) {
                    if (xD === Oe[0]) return JD.push(FD);
                    for (dD = kD; dD < sD && !(UD[dD] > xD); dD++) dD > kD && UD[dD] === UD[dD - Oe[1]] || we(uD = Array.from(FD), uD.push(UD[dD]), DD(JD, uD, dD + Oe[1], sD, UD, xD - UD[dD]))
                  }
                }, console.log((function(JD, FD) {
                  var kD, sD = [];
                  return we(kD = JD.length, JD.sort(((DD, JD) => DD - JD)), DD(sD, [], Oe[0], kD, JD, FD)), sD
                })))
              }
              LD(156) in Xe && SD(), we(UD(zD, Oe[0], Oe[24], Oe[2], Oe[10]), UD(zD, Oe[1], Oe[32], Oe[34], Oe[16]), UD(zD, Oe[30], Oe[7], Oe[31], Oe[17]), UD(zD, Oe[18], Oe[9], Oe[33], Oe[28]), UD(zD, Oe[0], Oe[32], Oe[31], Oe[28]), UD(zD, Oe[1], Oe[7], Oe[33], Oe[10]), UD(zD, Oe[30], Oe[9], Oe[2], Oe[16]), UD(zD, Oe[18], Oe[24], Oe[34], Oe[17]))
            }
            for (let fD = Oe[0]; fD < JD; fD++) {
              function nD(DD) {
                var JD, FD, kD, sD, UD, xD, dD;
                for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                  var uD = 'H"Qk8au;W^*0eZ3Fz}Si`Xq1@6M!d>+=wUVjKom/&:C9~%bsc?_N2B#f.{t(lG|ny,hETpIAv$P[ROD4<]7LJgrY5)x'.indexOf(JD[dD]);
                  if (uD !== -Oe[1])
                    if (xD < Oe[0]) xD = uD;
                    else {
                      we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                      do {
                        we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                      } while (UD > Oe[9]);
                      xD = -Oe[1]
                    }
                }
                return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
              }

              function qD(DD) {
                return typeof Pe[DD] === Oe[5] ? Pe[DD] = nD(le[DD]) : Pe[DD]
              }

              function ID() {
                var DD = function(DD) {
                  we(this.capacity = DD, this.length = Oe[0], this.map = {}, this.head = Oe[19], this.tail = Oe[19])
                };
                we(DD.prototype.get = function(DD) {
                  var JD = this.map[DD];
                  return JD ? (this.remove(JD), this.insert(JD.key, JD.val), JD.val) : -Oe[1]
                }, DD.prototype.put = function(DD, JD) {
                  this.map[DD] ? (this.remove(this.map[DD]), this.insert(DD, JD)) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD, JD)) : (this.insert(DD, JD), this.length++)
                }, DD.prototype.remove = function(DD) {
                  var JD, FD = DD.prev;
                  (JD = DD.next) && (JD.prev = FD), FD && (FD.next = JD), this.head === DD && (this.head = JD), this.tail === DD && (this.tail = FD), delete this.map[DD.key]
                }, DD.prototype.insert = function(DD, JD) {
                  var FD = new List(DD, JD);
                  we(this.tail ? (this.tail.next = FD, FD.prev = this.tail, this.tail = FD) : (this.tail = FD, this.head = FD), this.map[DD] = FD)
                }, console.log(DD))
              }
              qD(157) in Xe && ID(), zD[fD] += pD[fD]
            }
            const rD = Math[hD(158)](JD * Oe[24], xD[hD(159)] - tD);
            for (let cD = Oe[0]; cD < rD; cD++) {
              function CD(DD) {
                var JD, FD, kD, sD, UD, xD, dD;
                for (we(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = Oe[0], UD = Oe[0], xD = -Oe[1]), dD = Oe[0]; dD < FD; dD++) {
                  var uD = 'CjOBLTXfSFnRNdHbcEMlkJZgVeahriAKYG.Du*Ivp?to}1>98q=mP2,!Q|sW[6#(~507"&$;_{+^4):<y@w/3xz`%]U'.indexOf(JD[dD]);
                  if (uD !== -Oe[1])
                    if (xD < Oe[0]) xD = uD;
                    else {
                      we(xD += uD * Oe[13], sD |= xD << UD, UD += (xD & Oe[14]) > Oe[15] ? Oe[16] : Oe[17]);
                      do {
                        we(kD.push(sD & Oe[3]), sD >>= Oe[2], UD -= Oe[2])
                      } while (UD > Oe[9]);
                      xD = -Oe[1]
                    }
                }
                return xD > -Oe[1] && kD.push((sD | xD << UD) & Oe[3]), Qe(kD)
              }

              function ZD(DD) {
                return typeof Pe[DD] === Oe[5] ? Pe[DD] = CD(le[DD]) : Pe[DD]
              }

              function VD() {
                var DD;
                we(DD = function(JD, FD, kD, sD, UD, xD, dD) {
                  var uD = Oe[12];
                  return xD >= kD.length ? Oe[25] : dD["" + sD + UD + xD] !== Oe[35] ? dD["" + sD + UD + xD] : (kD[xD] === JD[sD] && kD[xD] === FD[UD] ? uD = DD(JD, FD, kD, sD + Oe[1], UD, xD + Oe[1], dD) || DD(JD, FD, kD, sD, UD + Oe[1], xD + Oe[1], dD) : kD[xD] === JD[sD] ? uD = DD(JD, FD, kD, sD + Oe[1], UD, xD + Oe[1], dD) : kD[xD] === FD[UD] && (uD = DD(JD, FD, kD, sD, UD + Oe[1], xD + Oe[1], dD)), dD["" + sD + UD + xD] = uD, uD)
                }, console.log((function(JD, FD, kD) {
                  return kD.length !== JD.length + FD.length ? Oe[12] : DD(JD, FD, kD, Oe[0], Oe[0], Oe[0], {})
                })))
              }
              ZD(160) in Xe && VD(), xD[tD + cD] ^= jD[cD]
            }
          }
        }
      })();
    const Dy = [1, 2, 0, 8, 237, "i", "g", "e", "f", 167, 255, "length", "b", 193, "a", "undefined", void 0, 170, "d", 3, 63, 6, "fromCodePoint", 7, 12, "push", 47, "c", 91, 8191, 88, 13, 14, 9, 5, 129, 60, 206, 53, 25, 165, 68, 221, 133, 4, "h", 123, 191, 169, 241, 75, 245, 24, 1e3, "s=", "=", ";", "/", 93, 127, 107, 163, 70, 128, 124, 99, 40, 83, 137, 41, 196, 140];

    function Jy(DD) {
      return typeof We[DD] === Dy[15] ? We[DD] = function(...DD) {
        for (sy(DD[Dy[11]] = Dy[0], DD[Dy[0]] = 'f%{um_`:6Zv7V(lH;MX&P54cD|w*O<nC2]>}gsN)FW@i^0oxTQ=[UyBkeLb.~"3zRIrSY+EjJ9!1h,$aG8/?t#pdqAK', DD[Dy[1]] = "" + (DD[Dy[2]] || ""), DD[-Dy[4]] = DD[Dy[1]].length, DD[Dy[9]] = [], DD[Dy[7]] = Dy[2], DD[Dy[8]] = Dy[2], DD[Dy[6]] = -Dy[0]), DD[Dy[3]] = Dy[2]; DD[Dy[3]] < DD[-Dy[4]]; DD[Dy[3]]++)
          if (DD[Dy[5]] = DD[Dy[0]].indexOf(DD[Dy[1]][DD[Dy[3]]]), DD[Dy[5]] !== -Dy[0])
            if (DD[Dy[6]] < Dy[2]) DD[Dy[6]] = DD[Dy[5]];
            else {
              sy(DD[Dy[6]] += DD[Dy[5]] * Dy[28], DD[Dy[7]] |= DD[Dy[6]] << DD[Dy[8]], DD[Dy[8]] += (DD[Dy[6]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
              do {
                sy(DD[Dy[9]].push(DD[Dy[7]] & Dy[10]), DD[Dy[7]] >>= Dy[3], DD[Dy[8]] -= Dy[3])
              } while (DD[Dy[8]] > Dy[23]);
              DD[Dy[6]] = -Dy[0]
            } return DD[Dy[6]] > -Dy[0] && DD[Dy[9]].push((DD[Dy[7]] | DD[Dy[6]] << DD[Dy[8]]) & Dy[10]), Fy(DD[Dy[9]])
      }(Ae[DD]) : We[DD]
    }

    function Fy(...DD) {
      return DD[Dy[11]] = Dy[0], typeof Dh !== Dy[15] && Dh ? (new Dh).decode(new Jh(DD[Dy[2]])) : typeof Fh !== Dy[15] && Fh ? Fh.from(DD[Dy[2]]).toString("utf-8") : Uh(DD[Dy[2]])
    }

    function ky() {}

    function sy() {
      sy = function() {}
    }
    sy(We = {}, Ae = ['pMv[YoI%fZe:H=d}#03Oeb7yp(n+X".WBP[2z!f', ",`Dnu!qGT~_Yws:&nF![Gj@{", "|w+=g}UoYB%;jlFC_B*2D", '"OAB,T8}TXX+7?yWc<?2oz~D$7qH_;ncF[9`zk9[Eb&vkb7|', "D<Wnah7zTVm1&wsnEZW[%TG>1M}+98Lc>izZn#~DMV", 'h7[2@s&<T~!}e.@N"PZnP=#:(llPWTNDNZVvIo`nNR3Om*mC.I*v', "[uxU?jEUhMR9+Q4WXZ3mG!wD^MW}&lYnTBoOGURVO.[", ">i!2a?DgY(qgg.~nm~{JTeoVUR09Z;ugcjokWYVg%V.m;x3nDF4OSyj%", "cB,C`Jf", "Nj^v~b}}kR(s~HA}AP1yeJC:c(cP,D@|yf", 'sY,wlkl673pLbsvN$s>1QQ"}%Z/E0J=O33y:0,BYZkBm[N?Wc%', "9[xhTt.%)R.G=(ngQIl]zaf", ",0x9Iy}<s(tyO.)N;jj9:p^FUZKw%;kW[IxU4#AcMXUDIga*J@m=fkf", "Sc|[A.C1eP", 'o[<U@1f@#(P>QT;F:Y3U9kGDQX|M[/OnFT"O&', '~CDQ&?p>zz!o$8^wjZzQG=l{^MRXf){sKO2`o"7:/H~zC=H*', '4Pfn)YEVYZ*D}{k>+TnZ4LO63."XP*i&O~.vn', ")BjQHkJDiM", "^cY=`p+[H5B5T?W)1Ytjs#UXx~HJ%TCn<Z`k;8OUy({*PxK@?OjZE=AW2ZnM%", "qO?ySTtDp(_c}EC@WF>*UE$F+Bu1DTYne3{", "gcDQztrYCH[.xEd}1M#=^eUUW3eU_;8>yY%", "4PWBmp<yBb39Rm(P5`%nOGpbfz8eCN^&ef", "FLok7?W#nX#e!Qwg!Y;*4", 'TZ`hz!x%fZfI3()C#.;ZT/`D!PFC4"Es:j`Uq]~b2zz9}/j|A9Cmd=~o]rj4%', "CZ|`d]x:SBq|K+3gG>K[KN}:..T", "EIbyez;{%BCkNQfn_X`Cup&xxH(P{8Vw.IlU|.l{>Hgv7lX)js8`", "4Ppj]$n!zyW3_t%cU>u", "JM{1;k%($eQlPH6sRF+!D", '<cEC)B4g#bsh=/]slmd9`y@b".>TdNunD%', "u2Y,UJ!DV5^3E(RMzIEZ", '$Og<J>"W7M/=WTJN)jpOJ~JU16ZJ0".M4cEOJ><x*l?_cl]njf', "ROy:Mg>UVM`cOjTFa`L`8kmXHV616;h&ZcNkXL&+UB9GC{ug}L2ZxboX?Z=", "B[VCsG[&:", "Yu^<U/q3=~_Z8Dc<tT$Oh3vnhM~U2*d}lo%$Sks(6k>", "Ae!<ky!b^6wD)/V&J02Zz))LAInIQJ`", ']cBO_aW(3z~7^u2c0P"C6>7yGX(M7w%@EYnkkbgb6k{>WmyF,I%2|', "{m@J+gTb2~MTV?SX6w?,<j3`oeh%Pu)s", '{Q@2QQi#"7|[#Dt>', "GuW`p=kcnr&Jj.}n9f", "~Y6]p+W}_", 'fo[J">cxzV"U%', '^[aOcNGbGHK8dlTwhP>[O.TnPRXT>"i|E`zU5+,<fLQGobCM&`%nj!]:$H', "C!]n/L<y$6y|Dx6", 'DYdQ3ycyz~W9}*}nNs{2#?Z|zz"7w83nuz{<Mjn{', "~P#w88f", "k0M$^eUF5&9SeD|W5[7!4N!D~.OhoE>DLf", "9uYy+k&WP(LG$l*<hY!,LJ[&Gz(1M8%i][h_2jrbfzXT/8fili{", '.l0CRaSLO.hm?l.csL?2n"_(lX', "9edZe>)}wM`aL8%C5wNmGkk%HXte[NhN]FMn1=Po4(y+#D(NGCom/0i&*.[e%", "Vi0:vh0(gL&u6u", "Y`][Vkj<.I!!H?7).I{[H+d}ZbwM1lnciMY=Lz.#i.h~9m", "BT;Z6a^XY&Vaqj=>", "9@y!O}f", "r>CZ~>5W(5:(c/G*mc$jchf", "_i#:~aI+;V6;c{pWs~s!q?i%vkU96~CMwi.<H8`p%Ll/T*`X0Lnhj8f", 'iP$:=E1#~3BzeH?OZwjZ}G/b8Xm"1l9X&BQ2y[+<kR:*$|K@HQ[<`kf', "l`TBYkEVYBsO%", '5INC",!nDPR7}{|>su)m!N3DRznPeu=OY[u,GL5y:', ".B$jwNeFw._`x{Hw?.iJ80>XmBkE)?Ns}[!6%)RX:", ";o,=}xfnh35hl_1N=[X[f>on93QCRHs&m}w2|", "6XZ1G?5Wt&VT%", "z3Q2K]@FuB{xKQ,*|HEjIg{@WI~UH=B>Y3~CiGf", 'lHEO+TBF]XomG.FCfZ]*a=`UFb<a="L}JMvJjg4{', "W3Yk^/k1rV=9z/Ss)wz9P", 'ql$h,L.+oXE%m?IMO~"k2jRn2~a8~HL@9c}<K$eX]HWv[/Z', "(z)hSTbo`(CIWJ}sDIBU/N,:!P=XmHa)Ae]J<j^D*ITQx/K;C~{", 'RC)Q4#"%', "C~6B~tL(!l@}=|>c%~*<FYlUl5_B3(j|%zF*CUC}frZPoQ`", "$7nC>YHy..r}|TEXwiDZYaf", "CL[2p+Ypvl?E@N)NKeQ[@E@F,X", "h7r2=EoX$HpE%", ">TEjJTkx|lGSq?X>pu3h<G6E0ylb%", "6<ch1=$X@l39LJuM)IIBbyf", "C`16qUScJIUGo|f@#f", 'Yc|`e~ngzX;MsmZN">X1[)?:heVPzNPF@wh,V', "}H.2+yG!*MU9}=,)HFY=TQ[xzzkGt?NN~IEmT1Dg*.=G,~!w", '}LcZ+!6nX~(a#g;Fq9,wNBBX!ItSXw+D0LkZ9h3X^6WUl"ED!C72mo%&u', "J3UCZgPU[VA4<TZCEf", "`}u,3)j(fH", "dE{2`kf", "R[yh`+M&RySHLgzM[T#C]GH|o7shj.)|k[W*i9FF$H", "6!)UO$Q&7.Yr,~6&.Yphj>EDJIY9VH2D@i5k!=e!VlVs#mmN7Q%", "YuhwXNh>gZjXf)lwIOcOq$|&SBmsDxNsJ@?6vNG>APskjE:C", "HzUk%oM%", 'A@r[)9JUQ~i."mM>oC9[$LO{`&f`|Jzsg!jOn"3n"y&1GGfc', "7LHZT)OU.P", "oC&2os_8`", "7V(v9h6oMX]au)9)ns]`HL8#m", "CZ,=QzVg+(GQZTT*8s?6#U}z(5Iy5TRXa[+wfk=pZMchf", 'YOjO`a1WpRJSMg^)3MJ`sG<yW3A|,Dn}^PZ`Jh!X(312"DcO:LEkZT[%!.*', "IC;$~TrX?Baz38[WZ%", "Zo/6_J&W2Vrl$8A<r@.,pL_(n5Dvdl]c:}Pvf)!F*M4hmT4Ol2<:", 'l~nmrJ?<QV[9"(v)@Vn:>GYp%zXT&=U>', "2`I``!uW`", "UVBmy)ALe(jHuEbOGEHUH+TbV3nb!Qq@pIf[O", "t0=<Mj*WQV5+Xl:D[>kOcNxz_(nI?{jXBf", "m}ABvp`ggZ^:#m", "@`0:3!obyRy9<TnMUf", "fX&2f>z<wMub>__&10#hFz6gqbu;+~6&$l@*Q,hbYB}:mH>syTlkO}P673oh%", '![16L~GbJP"eV.TFX<r6AL!!LMP1j?q;.j5OLyQ%Wl', "%~2Qq.:|^5gat.H)J396ktfXGHM3];!N$CCO7p^Udbjo%", "1sS,Yg|&XBX+TH7&W`xQ|NnD3X2D%J>MurT[V", "}T/6VT!bp&^k)lKO", "/lyCt$8:_", "urR[ktIL{zdgn_~@gTv<GL`XO5srH=lF", "g~5k+yB{)b]h~*M*XHb6P", "ni#!.[qF6IF", "|=L*79LO", ":i$NCr,]", "M9E5C0Q!", "Rsv[It&%", "qlGZxY~{q3U", "C#0%#J6B6$g", "x<oW{^EP[Ac", "x<hOQ8>x/B", "c9[)wa~B?yr,:zy|!}?A", "[D*s;MRr8ysZ2rV*JU3A", ";]f6}|EDIBQn4ijh!}_?", 'OLi?ln61!y"tb<A$}Ws?', "A4(is@enu", "*@!U5@<33", "QsH.G={$C", "ER1.CNW", "yh:ln*|3", "v3lif%&b", "uzLhfn@t", "Y%:mppXMP?U", "Q}V1dfSZ", "`)s/g,L=", "n^CDU$44", "oI7>ea3;", 'g"pyZaK;', "*IJu", "IIbmja&;", "aD|G_", "4If*^Gb", "4I6+qcn;", "[I^u", "GK/2;(rb", "iBR^[]hb", "zcZzI3fOzm", "PI)q0/?b", "KUFS", "xcTSh", "/HQS", 'FICz"7)', "1B>wn&?b"]), sy(Ay = function(...DD) {
      sy(DD[Dy[11]] = Dy[2], DD[Dy[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], DD[Dy[12]] = Dy[16], DD[Dy[1]] = []);
      try {
        sy(DD[Dy[12]] = Object, DD[Dy[1]][Dy[25]]("".__proto__.constructor.name))
      } catch (Ae) {}
      DD: for (DD[-Dy[13]] = Dy[2]; DD[-Dy[13]] < DD[Dy[14]][Dy[11]]; DD[-Dy[13]]++) try {
        for (DD[Dy[12]] = DD[Dy[14]][DD[-Dy[13]]](), DD[Dy[7]] = Dy[2]; DD[Dy[7]] < DD[Dy[1]][Dy[11]]; DD[Dy[7]]++)
          if (typeof DD[Dy[12]][DD[Dy[1]][DD[Dy[7]]]] === Dy[15]) continue DD;
        return DD[Dy[12]]
      } catch (Ae) {}
      return DD[Dy[12]] || this
    }() || {}, Dh = Ay.TextDecoder, Jh = Ay.Uint8Array, Fh = Ay.jj, kh = Ay.String || String, sh = Ay.Array || Array, Uh = function(...DD) {
      return sy(DD[Dy[11]] = Dy[2], DD[-Dy[26]] = new sh(Dy[63]), DD[Dy[27]] = kh[Dy[22]] || kh.fromCharCode, DD[Dy[17]] = []),
        function(...JD) {
          for (sy(JD[Dy[11]] = Dy[0], JD[Dy[14]] = Dy[16], JD[Dy[12]] = Dy[16], JD[Dy[19]] = JD[Dy[2]][Dy[11]], DD[Dy[17]][Dy[11]] = Dy[2]), JD[Dy[18]] = Dy[2]; JD[Dy[18]] < JD[Dy[19]];) sy(JD[Dy[12]] = JD[Dy[2]][JD[Dy[18]]++], JD[Dy[12]] <= Dy[59] ? JD[Dy[14]] = JD[Dy[12]] : JD[Dy[12]] <= 223 ? JD[Dy[14]] = (31 & JD[Dy[12]]) << Dy[21] | JD[Dy[2]][JD[Dy[18]]++] & Dy[20] : JD[Dy[12]] <= 239 ? JD[Dy[14]] = (15 & JD[Dy[12]]) << Dy[24] | (JD[Dy[2]][JD[Dy[18]]++] & Dy[20]) << Dy[21] | JD[Dy[2]][JD[Dy[18]]++] & Dy[20] : kh[Dy[22]] ? JD[Dy[14]] = (JD[Dy[12]] & Dy[23]) << 18 | (JD[Dy[2]][JD[Dy[18]]++] & Dy[20]) << Dy[24] | (JD[Dy[2]][JD[Dy[18]]++] & Dy[20]) << Dy[21] | JD[Dy[2]][JD[Dy[18]]++] & Dy[20] : (JD[Dy[14]] = Dy[20], JD[Dy[18]] += Dy[19]), DD[Dy[17]][Dy[25]](DD[-Dy[26]][JD[Dy[14]]] || (DD[-Dy[26]][JD[Dy[14]]] = DD[Dy[27]](JD[Dy[14]]))));
          return DD[Dy[17]].join("")
        }
    }()), (() => {
      function DD(...DD) {
        return DD[Dy[11]] = Dy[0], typeof We[DD[Dy[2]]] === Dy[15] ? We[DD[Dy[2]]] = function(...DD) {
          for (sy(DD[Dy[11]] = Dy[0], DD[Dy[14]] = 'V+3}?AulHWYL`P9#jB&$hv^Cr%zN75xs0!|M*aw;I1=4QSmi])fDZ6y_bgc/<k>E[.Rt8nU@,"F{qO(GoJKTd2:~peX', DD[Dy[1]] = "" + (DD[Dy[2]] || ""), DD[Dy[27]] = DD[Dy[1]].length, DD[Dy[18]] = [], DD[Dy[7]] = Dy[2], DD[-Dy[28]] = Dy[2], DD[-Dy[39]] = -Dy[0]), DD[-Dy[37]] = Dy[2]; DD[-Dy[37]] < DD[Dy[27]]; DD[-Dy[37]]++)
            if (DD[Dy[38]] = DD[Dy[14]].indexOf(DD[Dy[1]][DD[-Dy[37]]]), DD[Dy[38]] !== -Dy[0])
              if (DD[-Dy[39]] < Dy[2]) DD[-Dy[39]] = DD[Dy[38]];
              else {
                sy(DD[-Dy[39]] += DD[Dy[38]] * Dy[28], DD[Dy[7]] |= DD[-Dy[39]] << DD[-Dy[28]], DD[-Dy[28]] += (DD[-Dy[39]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                do {
                  sy(DD[Dy[18]].push(DD[Dy[7]] & Dy[10]), DD[Dy[7]] >>= Dy[3], DD[-Dy[28]] -= Dy[3])
                } while (DD[-Dy[28]] > Dy[23]);
                DD[-Dy[39]] = -Dy[0]
              } return DD[-Dy[39]] > -Dy[0] && DD[Dy[18]].push((DD[Dy[7]] | DD[-Dy[39]] << DD[-Dy[28]]) & Dy[10]), Fy(DD[Dy[18]])
        }(Ae[DD[Dy[2]]]) : We[DD[Dy[2]]]
      } [][Dy[11]] = Dy[2], Jy(110) in ky && function(...DD) {
        sy(DD[Dy[11]] = Dy[2], DD[Dy[40]] = function(DD) {
          var JD, FD, kD, sD, UD = DD.length;
          for (sy(JD = [], FD = Dy[2], kD = Dy[2], DD.sort(((DD, JD) => DD - JD))), sD = Dy[2]; sD < UD; sD++)
            if (!(sD > Dy[2] && DD[sD] === DD[sD - Dy[0]]))
              for (sy(FD = sD + Dy[0], kD = UD - Dy[0]); FD < kD;)
                if (DD[sD] + DD[FD] + DD[kD] < Dy[2]) FD++;
                else if (DD[sD] + DD[FD] + DD[kD] > Dy[2]) kD--;
          else {
            for (JD.push([DD[sD], DD[FD], DD[kD]]); FD < kD && DD[FD] === DD[FD + Dy[0]];) FD++;
            for (; FD < kD && DD[kD] === DD[kD - Dy[0]];) kD--;
            sy(FD++, kD--)
          }
          return JD
        }, console.log(DD[Dy[40]]))
      }();
      const JD = Dy[33],
        FD = Jy(111) + DD(112) + DD(113) + DD(114),
        kD = {
          [Dy[33]]: DD(115) + DD(116) + DD(117) + DD(118)
        },
        sD = (...JD) => {
          JD[Dy[11]] = Dy[0];
          const FD = kD[JD[Dy[2]]];
          if (!FD) {
            function sD(...DD) {
              for (sy(DD[Dy[11]] = Dy[0], DD[Dy[42]] = 'WEqiRH+CSg.F!$5mr<%~o1BX?;&T4QLl}w7atYv(*>`sDn,UcyPA^]JfM9d3/Z"{jp0bxeO=8:6G|VI)@[KN2k_#uzh', DD[Dy[12]] = "" + (DD[Dy[2]] || ""), DD[Dy[27]] = DD[Dy[12]].length, DD[Dy[44]] = [], DD[Dy[7]] = Dy[2], DD[Dy[21]] = Dy[2], DD[-Dy[43]] = -Dy[0]), DD[-Dy[41]] = Dy[2]; DD[-Dy[41]] < DD[Dy[27]]; DD[-Dy[41]]++)
                if (DD[Dy[33]] = DD[Dy[42]].indexOf(DD[Dy[12]][DD[-Dy[41]]]), DD[Dy[33]] !== -Dy[0])
                  if (DD[-Dy[43]] < Dy[2]) DD[-Dy[43]] = DD[Dy[33]];
                  else {
                    sy(DD[-Dy[43]] += DD[Dy[33]] * Dy[28], DD[Dy[7]] |= DD[-Dy[43]] << DD[Dy[21]], DD[Dy[21]] += (DD[-Dy[43]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                    do {
                      sy(DD[Dy[44]].push(DD[Dy[7]] & Dy[10]), DD[Dy[7]] >>= Dy[3], DD[Dy[21]] -= Dy[3])
                    } while (DD[Dy[21]] > Dy[23]);
                    DD[-Dy[43]] = -Dy[0]
                  } return DD[-Dy[43]] > -Dy[0] && DD[Dy[44]].push((DD[Dy[7]] | DD[-Dy[43]] << DD[Dy[21]]) & Dy[10]), Fy(DD[Dy[44]])
            }

            function UD(...DD) {
              return DD[Dy[11]] = Dy[0], typeof We[DD[Dy[2]]] === Dy[15] ? We[DD[Dy[2]]] = sD(Ae[DD[Dy[2]]]) : We[DD[Dy[2]]]
            }
            throw new Error(DD(119) + DD(120) + UD(121) + UD(122) + JD[Dy[2]])
          }
          return [Dy[2], Dy[0], Dy[1], Dy[19], Dy[44], Dy[34], Dy[21], Dy[23]].map(((...JD) => (JD[Dy[11]] = Dy[0], DD(Dy[46]) + "_" in ky && function(...DD) {
            DD[Dy[11]] = Dy[2]
          }(), parseInt(FD[function(...DD) {
            return DD[Dy[11]] = Dy[0], typeof We[DD[Dy[2]]] === Dy[15] ? We[DD[Dy[2]]] = function(...DD) {
              for (sy(DD[Dy[11]] = Dy[0], DD[Dy[4]] = '~aGjRenWqsLDiXS:k^JB}zx*,d7Zu@yY!3)$<.PIv6t{9oT&1["UAMcVEQf;%lFK?H(h825NwC_>m#O=`p/0|rg+]4b', DD[Dy[12]] = "" + (DD[Dy[2]] || ""), DD[Dy[27]] = DD[Dy[12]].length, DD[Dy[44]] = [], DD[Dy[46]] = Dy[2], DD[-Dy[47]] = Dy[2], DD[Dy[23]] = -Dy[0]), DD[Dy[45]] = Dy[2]; DD[Dy[45]] < DD[Dy[27]]; DD[Dy[45]]++)
                if (DD[Dy[5]] = DD[Dy[4]].indexOf(DD[Dy[12]][DD[Dy[45]]]), DD[Dy[5]] !== -Dy[0])
                  if (DD[Dy[23]] < Dy[2]) DD[Dy[23]] = DD[Dy[5]];
                  else {
                    sy(DD[Dy[23]] += DD[Dy[5]] * Dy[28], DD[Dy[46]] |= DD[Dy[23]] << DD[-Dy[47]], DD[-Dy[47]] += (DD[Dy[23]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                    do {
                      sy(DD[Dy[44]].push(DD[Dy[46]] & Dy[10]), DD[Dy[46]] >>= Dy[3], DD[-Dy[47]] -= Dy[3])
                    } while (DD[-Dy[47]] > Dy[23]);
                    DD[Dy[23]] = -Dy[0]
                  } return DD[Dy[23]] > -Dy[0] && DD[Dy[44]].push((DD[Dy[46]] | DD[Dy[23]] << DD[-Dy[47]]) & Dy[10]), Fy(DD[Dy[44]])
            }(Ae[DD[Dy[2]]]) : We[DD[Dy[2]]]
          }(126)](JD[Dy[2]] * Dy[3], JD[Dy[2]] * Dy[3] + Dy[3]), 16))))
        };
      sy(Re = (...DD) => (DD[Dy[11]] = Dy[0], function(...DD) {
        return DD[Dy[11]] = Dy[0], typeof We[DD[Dy[2]]] === Dy[15] ? We[DD[Dy[2]]] = function(...DD) {
          for (sy(DD[Dy[11]] = Dy[0], DD[Dy[14]] = '3ZBrHNbSODnm+w$&jT~!FJ5ei?@/0RkdV%o_2X9W`p=v84[.u1"tfa#|GE*s]^7Qy>g;}KLxz6)P,AM(YIC{lcUh:<q', DD[Dy[1]] = "" + (DD[Dy[2]] || ""), DD[Dy[19]] = DD[Dy[1]].length, DD[Dy[18]] = [], DD[Dy[34]] = Dy[2], DD[Dy[8]] = Dy[2], DD[Dy[23]] = -Dy[0]), DD[-Dy[58]] = Dy[2]; DD[-Dy[58]] < DD[Dy[19]]; DD[-Dy[58]]++)
            if (DD[Dy[33]] = DD[Dy[14]].indexOf(DD[Dy[1]][DD[-Dy[58]]]), DD[Dy[33]] !== -Dy[0])
              if (DD[Dy[23]] < Dy[2]) DD[Dy[23]] = DD[Dy[33]];
              else {
                sy(DD[Dy[23]] += DD[Dy[33]] * Dy[28], DD[Dy[34]] |= DD[Dy[23]] << DD[Dy[8]], DD[Dy[8]] += (DD[Dy[23]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                do {
                  sy(DD[Dy[18]].push(DD[Dy[34]] & Dy[10]), DD[Dy[34]] >>= Dy[3], DD[Dy[8]] -= Dy[3])
                } while (DD[Dy[8]] > Dy[23]);
                DD[Dy[23]] = -Dy[0]
              } return DD[Dy[23]] > -Dy[0] && DD[Dy[18]].push((DD[Dy[34]] | DD[Dy[23]] << DD[Dy[8]]) & Dy[10]), Fy(DD[Dy[18]])
        }(Ae[DD[Dy[2]]]) : We[DD[Dy[2]]]
      }(Dy[59]) + "j" in ky && function(...DD) {
        function JD(...DD) {
          for (sy(DD[Dy[11]] = Dy[0], DD[Dy[0]] = 'A4=u*15>t^SeM;svZGL8Kow@YlX+d6ygD:(OzjJ)}V2"|xnTm/?%pc!UaH&B{q3_f.hCi0$,IrRP9]7N#`<[FWQk~Eb', DD[Dy[12]] = "" + (DD[Dy[2]] || ""), DD[Dy[27]] = DD[Dy[12]].length, DD[Dy[44]] = [], DD[Dy[7]] = Dy[2], DD[-Dy[62]] = Dy[2], DD[-Dy[60]] = -Dy[0]), DD[Dy[52]] = Dy[2]; DD[Dy[52]] < DD[Dy[27]]; DD[Dy[52]]++)
            if (DD[Dy[61]] = DD[Dy[0]].indexOf(DD[Dy[12]][DD[Dy[52]]]), DD[Dy[61]] !== -Dy[0])
              if (DD[-Dy[60]] < Dy[2]) DD[-Dy[60]] = DD[Dy[61]];
              else {
                sy(DD[-Dy[60]] += DD[Dy[61]] * Dy[28], DD[Dy[7]] |= DD[-Dy[60]] << DD[-Dy[62]], DD[-Dy[62]] += (DD[-Dy[60]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                do {
                  sy(DD[Dy[44]].push(DD[Dy[7]] & Dy[10]), DD[Dy[7]] >>= Dy[3], DD[-Dy[62]] -= Dy[3])
                } while (DD[-Dy[62]] > Dy[23]);
                DD[-Dy[60]] = -Dy[0]
              } return DD[-Dy[60]] > -Dy[0] && DD[Dy[44]].push((DD[Dy[7]] | DD[-Dy[60]] << DD[-Dy[62]]) & Dy[10]), Fy(DD[Dy[44]])
        }

        function FD(DD) {
          return typeof We[DD] === Dy[15] ? We[DD] = JD(Ae[DD]) : We[DD]
        }
        DD[Dy[11]] = Dy[2];
        const kD = require("path"),
          {
            version: sD
          } = require("../../package"),
          {
            version: UD
          } = require("@redacted/enterprise-plugin/package"),
          {
            version: xD
          } = require("@redacted/components/package"),
          {
            sdkVersion: dD
          } = require("@redacted/enterprise-plugin");
        require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), kD.resolve(__dirname, FD(Dy[63]) + FD(Dy[35]) + "js")
      }(), DD[Dy[2]] >= JD), He = (...DD) => {
        function JD(...DD) {
          return DD[Dy[11]] = Dy[0], typeof We[DD[Dy[2]]] === Dy[15] ? We[DD[Dy[2]]] = function(...DD) {
            for (sy(DD[Dy[11]] = Dy[0], DD[Dy[65]] = 'b@;9w1|HBmuWCJhIlVo!6^74Lsng,_[.*YKP$O38eZN"Q?RjF5&D]ky>Tp/d=ix{2~}Ea`zX0#%AG+qUScrf(vM:)t<', DD[Dy[1]] = "" + (DD[Dy[2]] || ""), DD[Dy[27]] = DD[Dy[1]].length, DD[Dy[44]] = [], DD[-Dy[67]] = Dy[2], DD[Dy[8]] = Dy[2], DD[-Dy[66]] = -Dy[0]), DD[-Dy[64]] = Dy[2]; DD[-Dy[64]] < DD[Dy[27]]; DD[-Dy[64]]++)
              if (DD[Dy[33]] = DD[Dy[65]].indexOf(DD[Dy[1]][DD[-Dy[64]]]), DD[Dy[33]] !== -Dy[0])
                if (DD[-Dy[66]] < Dy[2]) DD[-Dy[66]] = DD[Dy[33]];
                else {
                  sy(DD[-Dy[66]] += DD[Dy[33]] * Dy[28], DD[-Dy[67]] |= DD[-Dy[66]] << DD[Dy[8]], DD[Dy[8]] += (DD[-Dy[66]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                  do {
                    sy(DD[Dy[44]].push(DD[-Dy[67]] & Dy[10]), DD[-Dy[67]] >>= Dy[3], DD[Dy[8]] -= Dy[3])
                  } while (DD[Dy[8]] > Dy[23]);
                  DD[-Dy[66]] = -Dy[0]
                } return DD[-Dy[66]] > -Dy[0] && DD[Dy[44]].push((DD[-Dy[67]] | DD[-Dy[66]] << DD[Dy[8]]) & Dy[10]), Fy(DD[Dy[44]])
          }(Ae[DD[Dy[2]]]) : We[DD[Dy[2]]]
        }
        DD[Dy[11]] = Dy[1];
        const FD = crypto[JD(130) + JD(131) + JD(132)](new Uint8Array(ve)),
          kD = ae[Dy[7]][JD(Dy[43]) + JD(134)](DD[Dy[0]], {
            [JD(135)]: Dy[0]
          });
        ge(sD(DD[Dy[2]]), FD, Dy[0], kD);
        const UD = new Uint8Array(ve + kD[JD(136)]);
        return sy(UD[JD(Dy[68])](FD), UD[JD(Dy[68])](kD, ve)), UD
      }, oe = (DD, JD) => {
        function kD(...DD) {
          return DD[Dy[11]] = Dy[0], typeof We[DD[Dy[2]]] === Dy[15] ? We[DD[Dy[2]]] = function(...DD) {
            for (sy(DD[Dy[11]] = Dy[0], DD[Dy[0]] = ')VbgUQKNOqSAfTZBrPXMRmkidnhax1Czwp*LEl(JI8s<|F50o#?H!}@"Y94>c_DtW`vG/y7je~2$&^[=3]+;%{.u6,:', DD[Dy[1]] = "" + (DD[Dy[2]] || ""), DD[Dy[27]] = DD[Dy[1]].length, DD[Dy[44]] = [], DD[Dy[7]] = Dy[2], DD[-Dy[39]] = Dy[2], DD[-Dy[69]] = -Dy[0]), DD[Dy[45]] = Dy[2]; DD[Dy[45]] < DD[Dy[27]]; DD[Dy[45]]++)
              if (DD[Dy[33]] = DD[Dy[0]].indexOf(DD[Dy[1]][DD[Dy[45]]]), DD[Dy[33]] !== -Dy[0])
                if (DD[-Dy[69]] < Dy[2]) DD[-Dy[69]] = DD[Dy[33]];
                else {
                  sy(DD[-Dy[69]] += DD[Dy[33]] * Dy[28], DD[Dy[7]] |= DD[-Dy[69]] << DD[-Dy[39]], DD[-Dy[39]] += (DD[-Dy[69]] & Dy[29]) > Dy[30] ? Dy[31] : Dy[32]);
                  do {
                    sy(DD[Dy[44]].push(DD[Dy[7]] & Dy[10]), DD[Dy[7]] >>= Dy[3], DD[-Dy[39]] -= Dy[3])
                  } while (DD[-Dy[39]] > Dy[23]);
                  DD[-Dy[69]] = -Dy[0]
                } return DD[-Dy[69]] > -Dy[0] && DD[Dy[44]].push((DD[Dy[7]] | DD[-Dy[69]] << DD[-Dy[39]]) & Dy[10]), Fy(DD[Dy[44]])
          }(Ae[DD[Dy[2]]]) : We[DD[Dy[2]]]
        }
        if (kD(138) + "J" in ky && function(...DD) {
            sy(DD[Dy[11]] = Dy[2], DD[Dy[40]] = function(...DD) {
              for (sy(DD[Dy[11]] = Dy[0], DD[Dy[0]] = Dy[2], DD[Dy[1]] = {}, DD[Dy[19]] = Dy[2], DD[Dy[70]] = Dy[2], DD[Dy[34]] = Dy[2], DD[Dy[21]] = DD[Dy[2]].length), DD[-Dy[60]] = Dy[2]; DD[-Dy[60]] < DD[Dy[21]]; DD[-Dy[60]]++) {
                for (sy(DD[Dy[1]] = {}, DD[Dy[19]] = Dy[2], DD[Dy[70]] = Dy[0]), DD[Dy[45]] = DD[-Dy[60]] + Dy[0]; DD[Dy[45]] < DD[Dy[21]]; DD[Dy[45]]++) DD[Dy[2]][DD[-Dy[60]]].x !== DD[Dy[2]][DD[Dy[45]]].x || DD[Dy[2]][DD[-Dy[60]]].y !== DD[Dy[2]][DD[Dy[45]]].y ? (DD[Dy[2]][DD[-Dy[60]]].y === DD[Dy[2]][DD[Dy[45]]].y ? DD[Dy[34]] = Number.MAX_SAFE_INTEGER : DD[Dy[34]] = (DD[Dy[2]][DD[-Dy[60]]].x - DD[Dy[2]][DD[Dy[45]]].x) / (DD[Dy[2]][DD[-Dy[60]]].y - DD[Dy[2]][DD[Dy[45]]].y), DD[Dy[1]][DD[Dy[34]]] || (DD[Dy[1]][DD[Dy[34]]] = Dy[2]), sy(DD[Dy[1]][DD[Dy[34]]]++, DD[Dy[19]] = Math.max(DD[Dy[19]], DD[Dy[1]][DD[Dy[34]]]))) : DD[Dy[70]]++;
                sy(DD[Dy[19]] += DD[Dy[70]], DD[Dy[0]] = Math.max(DD[Dy[0]], DD[Dy[19]]))
              }
              return DD[Dy[0]]
            }, console.log(DD[Dy[40]]))
          }(), JD[kD(139)] < ve) throw new Error(FD);
        const UD = new Uint8Array(JD[kD(Dy[71])](ve));
        ge(sD(DD), JD[kD(Dy[71])](Dy[2], ve), Dy[0], UD);
        const xD = new(ae[Dy[7]][kD(141) + Dy[7]])({
          [kD(142)]: !0
        });
        if (xD[kD(143)](UD), xD[kD(144)] || !xD[kD(145)]) throw new Error(FD);
        return xD[kD(146)]
      })
    })();
    var Uy = FD(42420);
    let xy;
    var dy, uy;
    const py = [0, 1, 8, 255, "length", 139, 2, 201, 73, "h", "undefined", 88, void 0, "c", "d", 119, 234, 63, 6, "fromCodePoint", 7, 12, "push", 231, "a", 60, 91, 5, "f", 8191, 13, 14, 4, 3, "b", 229, 198, 82, "k", "i", 250, 61, 66, 164, 197, 30, 16, "e", "jj", 96, 97, null, 195, "g", 216, 171, 11, "j", 147, 92, 93, 94, 95, "version"];

    function zy(...DD) {
      return DD[py[4]] = py[1], typeof dy[DD[py[0]]] === py[10] ? dy[DD[py[0]]] = function(DD) {
        var JD, FD, kD, sD, UD, xD, dD;
        for (ey(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = py[0], UD = py[0], xD = -py[1]), dD = py[0]; dD < FD; dD++) {
          var uD = '0$!%`y#4~fM]Xa&|8dCWqUInL>F}+v5zZgwBxp)uT=KR1bAhN"ks(6cQH@/imo;_G,[^tYSP7:?*JDl2OEe3{.9Vjr<'.indexOf(JD[dD]);
          if (uD !== -py[1])
            if (xD < py[0]) xD = uD;
            else {
              ey(xD += uD * py[26], sD |= xD << UD, UD += (xD & py[29]) > py[11] ? py[30] : py[31]);
              do {
                ey(kD.push(sD & py[3]), sD >>= py[2], UD -= py[2])
              } while (UD > py[20]);
              xD = -py[1]
            }
        }
        return xD > -py[1] && kD.push((sD | xD << UD) & py[3]), jy(kD)
      }(uy[DD[py[0]]]) : dy[DD[py[0]]]
    }

    function jy(...DD) {
      return DD[py[4]] = py[1], typeof Dh !== py[10] && Dh ? (new Dh).decode(new Jh(DD[py[0]])) : typeof Fh !== py[10] && Fh ? Fh.from(DD[py[0]]).toString("utf-8") : Uh(DD[py[0]])
    }

    function ty() {}

    function ey() {
      ey = function() {}
    }

    function yy(DD) {
      const JD = [];
      for (const FD of Object.keys(DD)) {
        const kD = DD[FD];
        for (const DD of Object.keys(kD)) JD.push({
          kk: FD,
          name: DD,
          ...kD[DD]
        })
      }
      return JD
    }
    ey(dy = {}, uy = ['D]"s$7}6$[<^;"Y>Az*DbeN(},u;L%pC&|IQg"z@J~#pcaup:;&gEJ0', "5A*y$E*sL/Iw@8vndR~ccw%6N6M,{P%d30", "AsCvh/eAEX5d$", "_fd5!;i*%@:O8N<xYsT}C;LLE@FYZi^>ct1zl@Y4KdM*a7fWMAbQF3q!%", 'xs+D_{%=fQ,6@N,pZw7:;AIGYa(OaxN}Unb4kt4*vUG"$', "Atq4H_xLa&,Z>8<v]_8g!mq!BXRBH3B>XR2f", "8@Q`tw~LvC", '7,iZ"Sc!?]', '|F]Z,xBB)G9^3S5vCX/~*3VnZm9^@"*ucnDPQu@n%cZJ3BBdVbB?yEqG{c<E$', 'TFO"s_f6+,<^Ckr+(bI4!E0', ')#k~xTm/],5z?E_n<qK7UTmCWcJ|"8Hw=?%', "8TF}I@4>t@q29F*uKd[Z,{)X(f", 'wR#J3;N5dXP"l>uz/tYzj()/`W+QP&@n2s`DglZ5X;H', "JbXM~xDvfddL0}#Lu,gcOk|aC@nsfNsw4c*kyY4=N_f7mL{}?b$*htP=?&", "Xp7:Ato$C|", "1;|57?0", "opi6$7U6kXf5{i$pzRng!7c!aC", "Y%ykO?y>X&oUcpup5Aw7jhLLG_!8BS5d@s$", '}f2f{PM("_m_F")L:,cf8;t#hm{k1PqT"R5QlNwCo]ft]!_xQbFZ%;0', "sXf5pi|aaiw2bo1FHtb+}", ",;}M7x$=&_Cp+3@=c%85Ik]4iHESax<+/%7c+PEsUcTBUm`zOz}Z6D]a`", '=T?sNs(CYc5J~|3}wcg*JY.vZC8t<>xLa@)(Sk"=5Uev9>#R8T{ywBy6Md=', '3,#f{;5CVG"[*)5vr,1M', "U,C}&Jt#`fs;3)fW0@M}U", 'fR"}Q6NA/]W7}e%>E,Iz}co="m"[Fy5xc0', "Sq+D&Y/!~QUe/o!x?nI+8QhB},0l4%@nj,WvSYF9ACQOO%p5y_$", "lH^Df@m/z_!h$", "qTY4vhRW9GiDoNOFkp:cRHx?#", "`f+D2?V=J6J]t}Lwc0", "Jd[sNeh$", "xpVJr@|6Z[D`O}xpR#YF$6KGr,!*$", "5p%D<:<X.a", "4nI`<(JXF;f}8hkT", ">A)`lxD@.W8s{|U}XC?s!EQhmd5dYxzdQt*y", "As(QQe=hg[,:qi}=IcRZEY`xL/Wa+}lTTq+DX", "y`LglN$WxW", 'B?h+?)V@pWDm;"*>KvzJ%2g=`f0g4)8q7s?v%9A!', "0?&J498L/iv4Mprvlzv?#x7(?;Y:hiGLaZ8#B*sn>/@", "6bS(ekQh@&KM@L[5vT7#t2y6j/6>2F,Lf_&foNnW,|zidm<8tNi6U", ';z!ZH2ivdX]#/YDWGNB7l?B@=,/"m}UB]@CDqkg*5[Y`1}OF`vTf', '>A85QAZx#/VAFpOw"s9f~2"aidvQ$', '2:2:T"(CUaJCz&nTq_9`q', 'UAT:lJzWZC^~jP/xK;"ZoN<T264tB!', "9w36ms#~f,tmTiO}Tp%", ']">#fE?A)Wyol>98Cv/sS7&xXd|t7L.Bd$', "T,L:hsq!", '/TZ"#E*@1H,OO7Vw,+bzgcX/=/Mal>zvEN&zfJlT|_FaZiC+li$ZiSUhUc8,$', ".:Q(U((?X;f*~NgpO]5z2J]6A[]5@`luTNV+lJk/f,VZYxa", "nZhf4?`~f,S`=8IBQfazr)*.K&$g$", '#"U`k{VniikLVFiKcT=5Q6^Y$|%#7}TF?,[ZD@kC@q', "8T]DEg>=Z|v(T%UT6fP:O3Ixm;!c4kY>CP$", "=PJ4q;$Wvi|Q/YwL,p*ZNu_@Hq;$:L4WX|m?4E#5D&Fqr`=Wtz4(Zh0", "!fQ+83ph;]4as&mx", "Owk7bDN!", '1t/ZIJaYL/aep7xz)nZ"N{e/S/UJJis}Bf(v*EzBqaE_pNf', "Js!vu_22em!w1hvdgnR7!77Al6O]RFp5$|I`Vb(Tm~", "HsD+F(@nUGE$@xB5Uc3v#;E4?,L}0%@BG:mM1HgW5C=4B/HKZT!", "7;ks,mT!", '"NxQ<iK/|[SB~uHK:tN:#xWB$mIs@7yz20', "FF;4:Q[/{f5zaxGx", 'S;c(r.rve_vaox,zsPB7]?:=0@P"qiwdUs.ki/YssfV^qPuz}?Esaxg*emg', '{w9zYEM(ZCIaSaN}1;z+cDKXg_,_L%cTa"n`jkOXz|Mq["_v%@<y', '&"S:#?SC(f??nF:>+$', "Z?+Dy?IL0C%*Pi|F)#UQXY|>#azqkaf", '/p54Cx1AWX7m]!6BFw6QGQ:=A|AJIyGn9,u(mSya_C@"oLwnBFN">', "UcE~(sUE},}7V&@v5n2(cSewc/jxKaZC", "IA^~0QLA*i5Y2|8FAX!s~;T/<&!g2S%CVdMZqPO9i,YCMyoxH#;`", "7,~5b*!9Bf", "^+SzpH[/8[P^<E}=4`=*8)pE}dVA@NduPtJFBo<(:&8Lm%", "S#AQZcH5&|WNa8=W@c~gW", "kP{?Lhda.c]7A>EF+A14#xg=Uc!aZh(+@b~*]NV=D]X/L%6+^0", "#P.z%N*v`W=J~8ATr]E#Q/,B+,v2hSYWr6qz1e9OUa", "szB7c/wGlH]7_%GC(%8cl?P*Ua", 'zfG"#6^sO_!l?F*uZX!', "GzA4@7vvRqLJqiy>1;v`M;]aZm3|(i%p3>pMc/C/tGFMB)r8Fpq?u:U$", "*!1Z&*.1", "^d2`ywC!", '0u/"&@4h', '=N0"LG>P9KO_x', "O%eazr{,s]rIx", "ikQI:FQQR[K_o", "Cj)$`r038|", "jQ+.ngnpJi*@O1*/]CH", 'yo&Nf/!pE]2VO1"j?_o', '3a["OETbEXI(oCg:.TH', '*/xu*P"G(D2_O1k9=ao', "d2AW6=hOsk}&(l?WDy/c~:z_j{bVapb", "Dk5c%@K(|%tTMCL<pV(&s*CQ:DeT#{?", 'FFIr"[b[/n}&O&RXdVV"m*ZiD9LiU=b', "zai#y*b[c91wl16X;lCrp[|L3q:=w1B", ";l#&o>&_j{kTMCL<pV;&s*CQNSZv3!S", 'Iy#&Gh"ZF9Litj3f;Y4Hl*Fbfuevx', "oxM(M", "Z.hc7/<J", "s/r(RF^J", "tcT?P", "s/r(UwGJ", "VGpES", "P6x?:.Fh", "fY!dww`h", '"IzVS?q2', "rl{f4`Ih", "rK+y", "z.Zz#Lq?zp", 'z.L"kn<J', "z60?", "Ojt|e<.J", "z6,E"]), ey(Ay = function(...DD) {
      ey(DD[py[4]] = py[0], DD[py[8]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], DD[py[5]] = py[12], DD[py[6]] = []);
      try {
        ey(DD[py[5]] = Object, DD[py[6]][py[22]]("".__proto__.constructor.name))
      } catch (uy) {}
      DD: for (DD[-py[7]] = py[0]; DD[-py[7]] < DD[py[8]][py[4]]; DD[-py[7]]++) try {
        for (DD[py[5]] = DD[py[8]][DD[-py[7]]](), DD[py[9]] = py[0]; DD[py[9]] < DD[py[6]][py[4]]; DD[py[9]]++)
          if (typeof DD[py[5]][DD[py[6]][DD[py[9]]]] === py[10]) continue DD;
        return DD[py[5]]
      } catch (uy) {}
      return DD[py[5]] || this
    }() || {}, Dh = Ay.TextDecoder, Jh = Ay.Uint8Array, Fh = Ay[py[48]], kh = Ay.String || String, sh = Ay.Array || Array, Uh = function(...DD) {
      return ey(DD[py[4]] = py[0], DD[-py[23]] = new sh(128), DD[py[11]] = kh[py[19]] || kh.fromCharCode, DD[py[13]] = []),
        function(...JD) {
          for (ey(JD[py[4]] = py[1], JD[py[1]] = py[12], JD[py[16]] = py[12], JD[-py[15]] = JD[py[0]][py[4]], DD[py[13]][py[4]] = py[0]), JD[py[14]] = py[0]; JD[py[14]] < JD[-py[15]];) ey(JD[py[16]] = JD[py[0]][JD[py[14]]++], JD[py[16]] <= 127 ? JD[py[1]] = JD[py[16]] : JD[py[16]] <= 223 ? JD[py[1]] = (31 & JD[py[16]]) << py[18] | JD[py[0]][JD[py[14]]++] & py[17] : JD[py[16]] <= 239 ? JD[py[1]] = (15 & JD[py[16]]) << py[21] | (JD[py[0]][JD[py[14]]++] & py[17]) << py[18] | JD[py[0]][JD[py[14]]++] & py[17] : kh[py[19]] ? JD[py[1]] = (JD[py[16]] & py[20]) << 18 | (JD[py[0]][JD[py[14]]++] & py[17]) << py[21] | (JD[py[0]][JD[py[14]]++] & py[17]) << py[18] | JD[py[0]][JD[py[14]]++] & py[17] : (JD[py[1]] = py[17], JD[py[14]] += py[33]), DD[py[13]][py[22]](DD[-py[23]][JD[py[1]]] || (DD[-py[23]][JD[py[1]]] = DD[py[11]](JD[py[1]]))));
          return DD[py[13]].join("")
        }
    }()), zy(76) + "Q" in ty && function(...DD) {
      ey(DD[py[4]] = py[0], DD[py[24]] = function(...DD) {
        if (ey(DD[py[4]] = py[1], DD[py[24]] = DD[py[0]].length), DD[py[24]] < py[6]) return py[0];
        if (ey(DD[py[34]] = Math.max(...DD[py[0]]), DD[py[35]] = Math.min(...DD[py[0]])), DD[py[34]] === DD[py[35]]) return py[0];
        for (ey(DD[-py[37]] = Array(DD[py[24]] - py[1]).fill(Number.MAX_SAFE_INTEGER), DD[py[31]] = Array(DD[py[24]] - py[1]).fill(Number.MIN_SAFE_INTEGER), DD[py[18]] = Math.ceil((DD[py[34]] - DD[py[35]]) / (DD[py[24]] - py[1])), DD[-py[36]] = py[0]), DD[py[2]] = py[0]; DD[py[2]] < DD[py[24]]; DD[py[2]]++) DD[py[0]][DD[py[2]]] !== DD[py[35]] && DD[py[0]][DD[py[2]]] !== DD[py[34]] && ey(DD[-py[36]] = Math.floor((DD[py[0]][DD[py[2]]] - DD[py[35]]) / DD[py[18]]), DD[-py[37]][DD[-py[36]]] = Math.min(DD[-py[37]][DD[-py[36]]], DD[py[0]][DD[py[2]]]), DD[py[31]][DD[-py[36]]] = Math.max(DD[py[31]][DD[-py[36]]], DD[py[0]][DD[py[2]]]));
        for (ey(DD[py[39]] = Number.MIN_SAFE_INTEGER, DD[-py[40]] = DD[py[35]]), DD[py[38]] = py[0]; DD[py[38]] < DD[py[24]] - py[1]; DD[py[38]]++) DD[-py[37]][DD[py[38]]] === Number.MAX_SAFE_INTEGER && DD[py[31]][DD[py[38]]] === Number.MIN_SAFE_INTEGER || ey(DD[py[39]] = Math.max(DD[py[39]], DD[-py[37]][DD[py[38]]] - DD[-py[40]]), DD[-py[40]] = DD[py[31]][DD[py[38]]]);
        return DD[py[39]] = Math.max(DD[py[39]], DD[py[34]] - DD[-py[40]]), DD[py[39]]
      }, console.log(DD[py[24]]))
    }(), xy = (...DD) => {
      function JD(...DD) {
        return DD[py[4]] = py[1], typeof dy[DD[py[0]]] === py[10] ? dy[DD[py[0]]] = function(...DD) {
          for (ey(DD[py[4]] = py[1], DD[py[1]] = 'AhJ)m:u1?"E2q,Z6WBavGp^i8+SM7P~z(9k[=s$]#>KfyC<`!dIxtwcF3YQg.;jD%eUr&ob/H5l0R|n@L4VTN}*OX{_', DD[py[34]] = "" + (DD[py[0]] || ""), DD[py[33]] = DD[py[34]].length, DD[py[42]] = [], DD[-py[26]] = py[0], DD[py[18]] = py[0], DD[-py[41]] = -py[1]), DD[py[9]] = py[0]; DD[py[9]] < DD[py[33]]; DD[py[9]]++)
            if (DD[py[39]] = DD[py[1]].indexOf(DD[py[34]][DD[py[9]]]), DD[py[39]] !== -py[1])
              if (DD[-py[41]] < py[0]) DD[-py[41]] = DD[py[39]];
              else {
                ey(DD[-py[41]] += DD[py[39]] * py[26], DD[-py[26]] |= DD[-py[41]] << DD[py[18]], DD[py[18]] += (DD[-py[41]] & py[29]) > py[11] ? py[30] : py[31]);
                do {
                  ey(DD[py[42]].push(DD[-py[26]] & py[3]), DD[-py[26]] >>= py[2], DD[py[18]] -= py[2])
                } while (DD[py[18]] > py[20]);
                DD[-py[41]] = -py[1]
              } return DD[-py[41]] > -py[1] && DD[py[42]].push((DD[-py[26]] | DD[-py[41]] << DD[py[18]]) & py[3]), jy(DD[py[42]])
        }(uy[DD[py[0]]]) : dy[DD[py[0]]]
      }
      DD[py[4]] = py[1], JD(77) + "O" in ty && function(...DD) {
        function JD(...DD) {
          for (ey(DD[py[4]] = py[1], DD[py[43]] = 'xoOHCBbSNu]5?1X2f9R|~8Kypac"*d#.W7<j>lh):M^/+6TLV&J_qI;DFv!k%{ni[@}APw(rEYQG$g`,=z0tUZ3e4sm', DD[py[6]] = "" + (DD[py[0]] || ""), DD[py[21]] = DD[py[6]].length, DD[py[32]] = [], DD[py[45]] = py[0], DD[py[28]] = py[0], DD[-py[44]] = -py[1]), DD[py[2]] = py[0]; DD[py[2]] < DD[py[21]]; DD[py[2]]++)
            if (DD[py[39]] = DD[py[43]].indexOf(DD[py[6]][DD[py[2]]]), DD[py[39]] !== -py[1])
              if (DD[-py[44]] < py[0]) DD[-py[44]] = DD[py[39]];
              else {
                ey(DD[-py[44]] += DD[py[39]] * py[26], DD[py[45]] |= DD[-py[44]] << DD[py[28]], DD[py[28]] += (DD[-py[44]] & py[29]) > py[11] ? py[30] : py[31]);
                do {
                  ey(DD[py[32]].push(DD[py[45]] & py[3]), DD[py[45]] >>= py[2], DD[py[28]] -= py[2])
                } while (DD[py[28]] > py[20]);
                DD[-py[44]] = -py[1]
              } return DD[-py[44]] > -py[1] && DD[py[32]].push((DD[py[45]] | DD[-py[44]] << DD[py[28]]) & py[3]), jy(DD[py[32]])
        }

        function FD(...DD) {
          return DD[py[4]] = py[1], typeof dy[DD[py[0]]] === py[10] ? dy[DD[py[0]]] = JD(uy[DD[py[0]]]) : dy[DD[py[0]]]
        }
        DD[py[4]] = py[0], ey(DD[-py[46]] = FD(78) + FD(79) + FD(80) + FD(81), DD[py[14]] = FD(py[37]) + FD(83) + FD(84) + FD(85) + "?", DD[py[47]] = FD(86) + FD(87) + FD(py[11]) + FD(89) + FD(90) + FD(py[26]), DD[-py[46]].match(DD[py[14]] + DD[py[47]]))
      }();
      const FD = Rt[py[48]][JD(py[59])](DD[py[0]][JD(py[60])], DD[py[0]][JD(py[61]) + JD(py[62])], DD[py[0]][JD(py[49]) + JD(py[50])]),
        kD = FD[JD(py[49]) + JD(py[50])] >= py[32] ? FD[JD(98) + JD(99)](py[0]) : py[51];
      if (kD === py[51] || !(0, Uy[py[39]])(kD)) {
        function dD(...DD) {
          for (ey(DD[py[4]] = py[1], DD[py[1]] = 'M2h}#A$gyfutWqGK~S8"Ckven.1x=LYr7(4X;cPsZQpJFUIioTdjDHVERbaOl[NzB%6_|?:95w@+)<`/{,0&!3]^>*m', DD[py[34]] = "" + (DD[py[0]] || ""), DD[py[33]] = DD[py[34]].length, DD[py[32]] = [], DD[py[47]] = py[0], DD[py[28]] = py[0], DD[py[20]] = -py[1]), DD[py[2]] = py[0]; DD[py[2]] < DD[py[33]]; DD[py[2]]++)
            if (DD[py[52]] = DD[py[1]].indexOf(DD[py[34]][DD[py[2]]]), DD[py[52]] !== -py[1])
              if (DD[py[20]] < py[0]) DD[py[20]] = DD[py[52]];
              else {
                ey(DD[py[20]] += DD[py[52]] * py[26], DD[py[47]] |= DD[py[20]] << DD[py[28]], DD[py[28]] += (DD[py[20]] & py[29]) > py[11] ? py[30] : py[31]);
                do {
                  ey(DD[py[32]].push(DD[py[47]] & py[3]), DD[py[47]] >>= py[2], DD[py[28]] -= py[2])
                } while (DD[py[28]] > py[20]);
                DD[py[20]] = -py[1]
              } return DD[py[20]] > -py[1] && DD[py[32]].push((DD[py[47]] | DD[py[20]] << DD[py[28]]) & py[3]), jy(DD[py[32]])
        }

        function uD(...DD) {
          return DD[py[4]] = py[1], typeof dy[DD[py[0]]] === py[10] ? dy[DD[py[0]]] = dD(uy[DD[py[0]]]) : dy[DD[py[0]]]
        }

        function pD(...DD) {
          ey(DD[py[4]] = py[0], DD[py[58]] = function(...DD) {
            if (ey(DD[py[4]] = py[1], DD[py[1]] = DD[py[0]].length), DD[py[1]] < py[6]) return py[0];
            if (ey(DD[py[6]] = Math.max(...DD[py[0]]), DD[py[33]] = Math.min(...DD[py[0]])), DD[py[6]] === DD[py[33]]) return py[0];
            for (ey(DD[py[14]] = Array(DD[py[1]] - py[1]).fill(Number.MAX_SAFE_INTEGER), DD[py[55]] = Array(DD[py[1]] - py[1]).fill(Number.MIN_SAFE_INTEGER), DD[py[54]] = Math.ceil((DD[py[6]] - DD[py[33]]) / (DD[py[1]] - py[1])), DD[py[53]] = py[0]), DD[py[2]] = py[0]; DD[py[2]] < DD[py[1]]; DD[py[2]]++) DD[py[0]][DD[py[2]]] !== DD[py[33]] && DD[py[0]][DD[py[2]]] !== DD[py[6]] && ey(DD[py[53]] = Math.floor((DD[py[0]][DD[py[2]]] - DD[py[33]]) / DD[py[54]]), DD[py[14]][DD[py[53]]] = Math.min(DD[py[14]][DD[py[53]]], DD[py[0]][DD[py[2]]]), DD[py[55]][DD[py[53]]] = Math.max(DD[py[55]][DD[py[53]]], DD[py[0]][DD[py[2]]]));
            for (ey(DD[py[39]] = Number.MIN_SAFE_INTEGER, DD[py[57]] = DD[py[33]]), DD[py[56]] = py[0]; DD[py[56]] < DD[py[1]] - py[1]; DD[py[56]]++) DD[py[14]][DD[py[56]]] === Number.MAX_SAFE_INTEGER && DD[py[55]][DD[py[56]]] === Number.MIN_SAFE_INTEGER || ey(DD[py[39]] = Math.max(DD[py[39]], DD[py[14]][DD[py[56]]] - DD[py[57]]), DD[py[57]] = DD[py[55]][DD[py[56]]]);
            return DD[py[39]] = Math.max(DD[py[39]], DD[py[6]] - DD[py[57]]), DD[py[39]]
          }, console.log(DD[py[58]]))
        }
        return uD(100) in ty && pD(), {
          [uD(101) + uD(102)]: !1,
          [py[63]]: kD
        }
      }
      const sD = FD[JD(103)](py[32]),
        UD = Re(kD) ? oe(kD, sD) : sD,
        xD = Rt[py[48]][JD(py[59])](UD[JD(py[60])], UD[JD(py[61]) + JD(py[62])], UD[JD(py[49]) + JD(py[50])]);
      return {
        [JD(104) + JD(105)]: !0,
        [py[63]]: kD,
        [JD(106) + JD(107)]: xD
      }
    };
    class hy extends Error {
      constructor(DD) {
        super(`Unsupported recording format: header ${null!==DD&&void 0!==DD?DD:"missing"}, reading v${Uy.d.join(", v")}`), this.older = void 0, this.older = (0, Uy.e)(DD)
      }
    }
    const ry = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      Gy = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      By = ["itemName", "amount", "position", "size", "attributes"],
      Ly = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      Sy = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "zt", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      fy = ["selectedSlotIndex", "slots"],
      ny = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function qy(DD) {
      return Rt.jj.from(Uint8Array.from(DD))
    }

    function Iy(DD) {
      return Array.from(DD)
    }

    function cy(DD, JD) {
      return {
        [DD]: {
          x: JD
        }
      }
    }

    function Cy(DD) {
      if (null === DD || "object" !== typeof DD || Array.isArray(DD)) return DD;
      const JD = Object.keys(DD);
      if (1 !== JD.length) return DD;
      const FD = DD[JD[0]];
      return null !== FD && "object" === typeof FD && !Array.isArray(FD) && "x" in FD ? FD.x : DD
    }

    function Zy(DD, JD) {
      return void 0 === JD ? null : gt.has(DD) ? null === JD ? null : JSON.stringify(JD) : JD
    }

    function Vy(DD, JD) {
      return null === JD && gt.has(DD) ? null : "string" === typeof JD && gt.has(DD) ? JSON.parse(JD) : JD
    }

    function by(DD, JD, FD) {
      return (0, eJ.B)(FD) ? null : cy(DD, Zy(JD, FD))
    }

    function Ty(DD, JD) {
      return (0, eJ.B)(JD) ? null : Vy(DD, Cy(JD))
    }

    function iy(DD) {
      const JD = {};
      for (const FD in DD) {
        const kD = DD[FD];
        JD[FD] = void 0 === kD ? null : kD
      }
      return JD
    }

    function my(DD) {
      const JD = {};
      for (const FD in DD) {
        const kD = DD[FD];
        null !== kD && void 0 !== kD && (JD[FD] = kD)
      }
      return JD
    }

    function Ky(DD, JD) {
      return Object.prototype.hasOwnProperty.call(DD, JD)
    }

    function Ey(DD, JD) {
      const FD = {};
      for (const kD in DD) {
        const sD = DD[kD];
        FD[kD] = JD(sD)
      }
      return FD
    }

    function Yy(DD, JD, FD) {
      const kD = [];
      for (let sD = 0; sD < JD.length; sD++) {
        const UD = JD[sD];
        Ky(DD, UD) && kD.push({
          i: sD,
          v: FD(UD, DD[UD])
        })
      }
      return kD
    }

    function My(DD, JD, FD) {
      const kD = {};
      for (const sD of DD) {
        const DD = JD[sD.i];
        void 0 !== DD ? kD[DD] = FD(DD, sD.v) : console.error(`Unknown Partial field index ${sD.i}`)
      }
      return kD
    }

    function Ny(DD, JD) {
      return (0, eJ.B)(JD) ? null : "zt" === DD ? function(DD) {
        return cy(Xt, Yy(DD, Ly, ((DD, JD) => by(he[DD], DD, JD))))
      }(JD) : by(ye[DD], DD, JD)
    }

    function ay(DD, JD) {
      return (0, eJ.B)(JD) ? null : "zt" === DD ? function(DD) {
        return (0, eJ.B)(DD) ? null : My(DD, Ly, Ty)
      }(Cy(JD)) : Ty(DD, JD)
    }

    function Ry(DD) {
      const {
        type: JD,
        ...FD
      } = DD, kD = {};
      for (const xD in FD) {
        const DD = FD[xD];
        kD[xD] = Zy(xD, DD)
      }
      if ("chunkAdded" === JD || "chunkRemoved" === JD) kD.rle = qy(kD.rle);
      else if ("playSound" === JD) {
        const DD = kD.ks;
        kD.ks = (0, eJ.B)(DD) ? null : iy(DD)
      } else if ("customKillfeed" === JD) {
        var sD, UD;
        kD.killer = iy(null !== (sD = kD.killer) && void 0 !== sD ? sD : {}), kD.victim = iy(null !== (UD = kD.victim) && void 0 !== UD ? UD : {})
      }
      return {
        [JD]: kD
      }
    }

    function Hy(DD) {
      const JD = Object.keys(DD)[0],
        FD = DD[JD],
        kD = {};
      for (const xD in FD) {
        const DD = FD[xD];
        kD[xD] = Vy(xD, DD)
      }
      if ("chunkAdded" === JD || "chunkRemoved" === JD) kD.rle = Iy(kD.rle);
      else if ("playSound" === JD) {
        const DD = kD.ks;
        kD.ks = (0, eJ.B)(DD) ? null : my(DD)
      } else if ("customKillfeed" === JD) {
        var sD, UD;
        kD.killer = my(null !== (sD = kD.killer) && void 0 !== sD ? sD : {}), kD.victim = my(null !== (UD = kD.victim) && void 0 !== UD ? UD : {})
      } else "animateEntity" === JD && function(DD) {
        const JD = null === DD || void 0 === DD ? void 0 : DD.aJ;
        if ((0, eJ.B)(JD)) return;
        for (const FD in JD) JD[FD].scale ??= []
      }(kD.animationScript);
      return {
        type: JD,
        ...kD
      }
    }

    function oy(DD) {
      var JD, FD;
      return (0, eJ.B)(DD) ? null : {
        name: DD.name,
        amount: null !== (JD = DD.amount) && void 0 !== JD ? JD : null,
        attributes: JSON.stringify(null !== (FD = DD.attributes) && void 0 !== FD ? FD : {})
      }
    }

    function gy(DD) {
      if ((0, eJ.B)(DD)) return null;
      const JD = DD;
      return {
        name: JD.name,
        amount: JD.amount,
        attributes: JSON.parse(JD.attributes)
      }
    }

    function vy(DD) {
      if ((0, eJ.B)(DD)) return null;
      const JD = Array.isArray(DD.slots),
        FD = Yy(DD, fy, ((DD, JD) => {
          if ((0, eJ.B)(JD)) return null;
          if ("slots" === DD) {
            const DD = Array.isArray(JD) ? function(DD) {
              const JD = {};
              for (let FD = 0; FD < DD.length; FD++) JD[FD] = DD[FD];
              return JD
            }(JD) : JD;
            return cy(pe, function(DD) {
              const JD = {};
              for (const FD in DD) {
                const kD = DD[FD];
                JD[FD] = oy(kD)
              }
              return JD
            }(DD))
          }
          return cy(ue, JD)
        }));
      return {
        fullSlotsArray: JD,
        entries: FD
      }
    }

    function Py(DD) {
      if ((0, eJ.B)(DD)) return;
      const JD = DD.fullSlotsArray;
      return My(DD.entries, fy, ((DD, FD) => {
        if ((0, eJ.B)(FD)) return null;
        if ("slots" === DD) {
          const DD = function(DD) {
            const JD = {};
            for (const FD in DD) {
              const kD = DD[FD];
              JD[Number(FD)] = gy(kD)
            }
            return JD
          }(Cy(FD));
          return JD ? function(DD) {
            const JD = [];
            for (let FD = 0; FD < eJ.k; FD++) JD.push(FD in DD ? DD[FD] : null);
            return JD
          }(DD) : DD
        }
        return Cy(FD)
      }))
    }

    function ly(DD) {
      return {
        entities: Ey(DD.entities, (DD => Yy(DD, Sy, Ny))),
        items: Ey(DD.items, (DD => Yy(DD, By, ((DD, JD) => by(re[DD], DD, JD))))),
        camera: DD.camera,
        hotbar: vy(DD.hotbar),
        playerHud: (0, eJ.B)(DD.playerHud) ? null : Yy(DD.playerHud, ny, ((DD, JD) => (0, eJ.B)(JD) ? null : function(DD, JD) {
          return {
            [DD]: JD
          }
        }("double", JD))),
        effects: (0, eJ.B)(DD.effects) ? null : yy(DD.effects),
        uiElements: Yy(DD.uiElements, ry, ((DD, JD) => (0, eJ.B)(JD) ? null : JSON.stringify(JD))),
        environment: Yy(DD.environment, Gy, ((DD, JD) => by(Ge[DD], DD, JD))),
        structuralEvents: DD.structuralEvents.map(Ry),
        ephemeralEvents: DD.ephemeralEvents.map(Ry)
      }
    }

    function Oy(DD) {
      var JD;
      const FD = {
          entities: Ey(DD.entities, (DD => {
            const JD = My(DD, Sy, ay),
              FD = JD.type ? (0, Nt.v)(JD.type) : null;
            return FD && (JD.type = "Mesh", JD.meshKind = FD.meshKind, JD.meshOpts = FD.meshOpts), JD
          })),
          items: Ey(DD.items, (DD => My(DD, By, Ty))),
          camera: {
            ...DD.camera,
            charging: null !== (JD = DD.camera.charging) && void 0 !== JD && JD
          },
          uiElements: My(DD.uiElements, ry, ((DD, JD) => "string" === typeof JD ? JSON.parse(JD) : JD)),
          environment: My(DD.environment, Gy, Ty),
          structuralEvents: DD.structuralEvents.map((DD => {
            const JD = Hy(DD);
            return "jt" === JD.type ? (JD.fromBlockData ??= null, JD.toBlockData ??= null) : "chunkAdded" !== JD.type && "chunkRemoved" !== JD.type || (JD.sharedBlockData ??= []), JD
          })),
          ephemeralEvents: DD.ephemeralEvents.map((DD => Hy(DD)))
        },
        kD = Py(DD.hotbar);
      return void 0 !== kD && (FD.hotbar = kD), (0, eJ.B)(DD.playerHud) || (FD.playerHud = My(DD.playerHud, ny, ((DD, JD) => (0, eJ.B)(JD) ? null : function(DD) {
        if (null === DD || "object" !== typeof DD || Array.isArray(DD)) return DD;
        const JD = Object.keys(DD);
        return 1 !== JD.length || "int" !== JD[0] && "double" !== JD[0] ? DD : DD[JD[0]]
      }(JD)))), (0, eJ.B)(DD.effects) || (FD.effects = function(DD) {
        const JD = {};
        for (const UD of DD) {
          var FD, kD, sD;
          JD[UD.kk] || (JD[UD.kk] = {}), JD[UD.kk][UD.name] = {
            icon: UD.icon,
            level: UD.level,
            displayName: null !== (FD = UD.displayName) && void 0 !== FD ? FD : null,
            endTick: null !== (kD = UD.endTick) && void 0 !== kD ? kD : null,
            showInNametag: null === (sD = UD.showInNametag) || void 0 === sD || sD
          }
        }
        return JD
      }(DD.effects)), FD
    }
    let Qy, Xy;
    var wy, Wy, Ay, Dh, Jh, Fh, kh, sh, Uh, xh, dh;
    const uh = [179, 0, 1, 198, 3, "a", 143, 202, 5, "f", "d", 8, 255, "length", "undefined", void 0, "c", 91, 79, 63, 6, "fromCodePoint", 7, 12, "push", 26, 126, 123, 9, "e", 8191, 88, 13, 14, 2, 205, 173, 37, !1, "b", 215, "i", "g", 138, !0, 4, 163, 169, 86, 189, 39, 84, "j", 1023, 68, 57, 65536, 10, 55296, 56320, 107, "h", 227, 226, 70, 128, 31, 15, 18, 112, 250, 97, 93, 149, 192, 224, 186, 171, 75, 30, 132, 48, 240, 119, 162, 181, null, 133, 127, ".", 103, 69, 207, 222, 89, 49, 121, 99, 11, 25, 95, 235, 56319, 64512, 170, 65535, 57343, 190, 109, 34, 78, 16, 4294967168, 4294965248, 4294901760, 4292870144, 20, 77, 50, 246, 120, 2048, 248, 217, 1114111, 134, 83, 62, 65, 231, "H", 80, 122, "Q", 108, 203, 46, 100, 111, 51, 164, 200, "jj", 24, 157, 47, 229, 92, 67, ")", "version"];

    function ph(...DD) {
      return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
        for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = 'Rusi7cgOh*("v4JPW~!TU[<DNfM:l@^qH}8rGZeSn02&tFXL,CbkY6oK5VE3j>p+I$_a]d1|AQwm;./y?z9#){`%x=B', DD[uh[0]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[uh[0]].length, DD[uh[10]] = [], DD[uh[8]] = uh[1], DD[uh[9]] = uh[1], DD[uh[7]] = -uh[2]), DD[uh[3]] = uh[1]; DD[uh[3]] < DD[uh[4]]; DD[uh[3]]++)
          if (DD[-uh[6]] = DD[uh[5]].indexOf(DD[uh[0]][DD[uh[3]]]), DD[-uh[6]] !== -uh[2])
            if (DD[uh[7]] < uh[1]) DD[uh[7]] = DD[-uh[6]];
            else {
              eh(DD[uh[7]] += DD[-uh[6]] * uh[17], DD[uh[8]] |= DD[uh[7]] << DD[uh[9]], DD[uh[9]] += (DD[uh[7]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
              do {
                eh(DD[uh[10]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[9]] -= uh[11])
              } while (DD[uh[9]] > uh[22]);
              DD[uh[7]] = -uh[2]
            } return DD[uh[7]] > -uh[2] && DD[uh[10]].push((DD[uh[8]] | DD[uh[7]] << DD[uh[9]]) & uh[12]), zh(DD[uh[10]])
      }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
    }

    function zh(...DD) {
      return DD[uh[13]] = uh[2], typeof Dh !== uh[14] && Dh ? (new Dh).decode(new Jh(DD[uh[1]])) : typeof Fh !== uh[14] && Fh ? Fh.from(DD[uh[1]]).toString("utf-8") : Uh(DD[uh[1]])
    }

    function jh() {}

    function th(DD, JD, FD, kD = {}, sD, UD, xD, dD, uD) {
      if (xD || (xD = function(...DD) {
          function JD(...DD) {
            return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
              for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = 'yeFHlpCNacIBxf#5<k.P>jO3&w%)$Y{XWrE!7~4J}=:nd?+bDAi6*UTZm`1[Kzh/MSv^Gu;q90_Q"gVL@,Rt2(o|s]8', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[36]] = DD[uh[34]].length, DD[uh[10]] = [], DD[-uh[37]] = uh[1], DD[uh[9]] = uh[1], DD[uh[22]] = -uh[2]), DD[uh[35]] = uh[1]; DD[uh[35]] < DD[uh[36]]; DD[uh[35]]++)
                if (DD[uh[28]] = DD[uh[5]].indexOf(DD[uh[34]][DD[uh[35]]]), DD[uh[28]] !== -uh[2])
                  if (DD[uh[22]] < uh[1]) DD[uh[22]] = DD[uh[28]];
                  else {
                    eh(DD[uh[22]] += DD[uh[28]] * uh[17], DD[-uh[37]] |= DD[uh[22]] << DD[uh[9]], DD[uh[9]] += (DD[uh[22]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                    do {
                      eh(DD[uh[10]].push(DD[-uh[37]] & uh[12]), DD[-uh[37]] >>= uh[11], DD[uh[9]] -= uh[11])
                    } while (DD[uh[9]] > uh[22]);
                    DD[uh[22]] = -uh[2]
                  } return DD[uh[22]] > -uh[2] && DD[uh[10]].push((DD[-uh[37]] | DD[uh[22]] << DD[uh[9]]) & uh[12]), zh(DD[uh[10]])
            }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
          }

          function FD(...DD) {
            if (DD[uh[13]] = uh[2], !DD[uh[1]]) return -uh[2];
            const JD = FD(DD[uh[1]].left),
              kD = FD(DD[uh[1]].right),
              sD = Math.abs(JD - kD);
            if (JD === 1 / 0 || kD === 1 / 0 || sD > uh[2]) return 1 / 0;
            return Math.max(JD, kD) + uh[2]
          }
          DD[uh[13]] = uh[1], window[JD(uh[100]) + JD(96) + JD(uh[71]) + "_"] = {
            buildCharacterMap: function(DD) {
              const JD = {};
              for (let FD of DD.replace(/[^w]/g, "").toLowerCase()) JD[FD] = JD[FD] + uh[2] || uh[2];
              return JD
            },
            isAnagrams: function(...DD) {
              DD[uh[13]] = uh[34];
              const JD = buildCharMap(DD[uh[1]]),
                FD = buildCharMap(DD[uh[2]]);
              for (let kD in JD)
                if (JD[kD] !== FD[kD]) return uh[38];
              return Object.keys(JD).length !== Object.keys(FD).length ? uh[38] : uh[44]
            },
            isBalanced: function(...DD) {
              return DD[uh[13]] = uh[2], FD(DD[uh[1]]) !== 1 / 0
            },
            getHeightBalanced: FD
          }
        }), UD || (UD = function(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = sD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }), sD || (sD = function(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[-uh[27]] = '0(+*$DHz,S%93Ky)ikLXaA^CBYq`4Qp2E]cl:;FMgINd~6[s#7n@W>to?|GZRx.Oew_<5m"1rPh}uU=v{JVb!8fj&/T', DD[-uh[26]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[-uh[26]].length, DD[uh[10]] = [], DD[uh[29]] = uh[1], DD[uh[9]] = uh[1], DD[uh[22]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[4]]; DD[uh[11]]++)
            if (DD[uh[28]] = DD[-uh[27]].indexOf(DD[-uh[26]][DD[uh[11]]]), DD[uh[28]] !== -uh[2])
              if (DD[uh[22]] < uh[1]) DD[uh[22]] = DD[uh[28]];
              else {
                eh(DD[uh[22]] += DD[uh[28]] * uh[17], DD[uh[29]] |= DD[uh[22]] << DD[uh[9]], DD[uh[9]] += (DD[uh[22]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[10]].push(DD[uh[29]] & uh[12]), DD[uh[29]] >>= uh[11], DD[uh[9]] -= uh[11])
                } while (DD[uh[9]] > uh[22]);
                DD[uh[22]] = -uh[2]
              } return DD[uh[22]] > -uh[2] && DD[uh[10]].push((DD[uh[29]] | DD[uh[22]] << DD[uh[9]]) & uh[12]), zh(DD[uh[10]])
        }), ph(94) in jh && xD(), eh(dD = void 0, uD = {
          [ph(98)]: function(...DD) {
            function JD(...DD) {
              return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = '8PEsCLnRfWoBDkbTpVcXHOtilgMeF_|Iuh;0%~`>N@dz)x}#^"YU2?va+,<4.SAr7jqJZG:*K5/mQ9{(]y13&w[=!$6', DD[uh[39]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[uh[39]].length, DD[-uh[27]] = [], DD[uh[8]] = uh[1], DD[uh[43]] = uh[1], DD[uh[42]] = -uh[2]), DD[-uh[40]] = uh[1]; DD[-uh[40]] < DD[uh[4]]; DD[-uh[40]]++)
                  if (DD[uh[41]] = DD[uh[5]].indexOf(DD[uh[39]][DD[-uh[40]]]), DD[uh[41]] !== -uh[2])
                    if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[41]];
                    else {
                      eh(DD[uh[42]] += DD[uh[41]] * uh[17], DD[uh[8]] |= DD[uh[42]] << DD[uh[43]], DD[uh[43]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                      do {
                        eh(DD[-uh[27]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[43]] -= uh[11])
                      } while (DD[uh[43]] > uh[22]);
                      DD[uh[42]] = -uh[2]
                    } return DD[uh[42]] > -uh[2] && DD[-uh[27]].push((DD[uh[8]] | DD[uh[42]] << DD[uh[43]]) & uh[12]), zh(DD[-uh[27]])
              }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
            }
            JD(uh[97]) + "R" in jh && function(...DD) {
              eh(DD[uh[13]] = uh[1], DD[uh[5]] = function(...JD) {
                return JD[uh[13]] = uh[34], DD[uh[39]]({}, JD[uh[1]], JD[uh[2]])
              }, DD[uh[39]] = function(...JD) {
                if (eh(JD[uh[13]] = uh[4], JD[uh[5]] = {}), JD[uh[1]][JD[uh[2]] + JD[uh[34]]] !== uh[15]) return JD[uh[1]][JD[uh[2]] + JD[uh[34]]];
                if (JD[uh[2]] === JD[uh[34]]) return uh[44];
                for (JD[uh[45]] = uh[1]; JD[uh[45]] < JD[uh[2]].length; JD[uh[45]]++) JD[uh[5]][JD[uh[2]][JD[uh[45]]]] === uh[15] && (JD[uh[5]][JD[uh[2]][JD[uh[45]]]] = uh[1]), JD[uh[5]][JD[uh[34]][JD[uh[45]]]] === uh[15] && (JD[uh[5]][JD[uh[34]][JD[uh[45]]]] = uh[1]), eh(JD[uh[5]][JD[uh[2]][JD[uh[45]]]]++, JD[uh[5]][JD[uh[34]][JD[uh[45]]]]--);
                for (JD[uh[8]] in JD[uh[5]])
                  if (JD[uh[5]][JD[uh[8]]] !== uh[1]) return JD[uh[1]][JD[uh[2]] + JD[uh[34]]] = uh[38], uh[38];
                for (JD[uh[20]] = uh[2]; JD[uh[20]] < JD[uh[2]].length; JD[uh[20]]++)
                  if (DD[uh[39]](JD[uh[1]], JD[uh[2]].substr(uh[1], JD[uh[20]]), JD[uh[34]].substr(uh[1], JD[uh[20]])) && DD[uh[39]](JD[uh[1]], JD[uh[2]].substr(JD[uh[20]]), JD[uh[34]].substr(JD[uh[20]])) || DD[uh[39]](JD[uh[1]], JD[uh[2]].substr(uh[1], JD[uh[20]]), JD[uh[34]].substr(JD[uh[34]].length - JD[uh[20]])) && DD[uh[39]](JD[uh[1]], JD[uh[2]].substr(JD[uh[20]]), JD[uh[34]].substr(uh[1], JD[uh[34]].length - JD[uh[20]]))) return JD[uh[1]][JD[uh[2]] + JD[uh[34]]] = uh[44], uh[44];
                return JD[uh[1]][JD[uh[2]] + JD[uh[34]]] = uh[38], uh[38]
              }, console.log(DD[uh[5]]))
            }(), eh([
              [DD[uh[46]], DD[uh[2]], DD[uh[34]]], DD[uh[10]]
            ] = dh, console[JD(uh[137])]("" + DD[uh[46]][JD(101)](uh[89]) + (JD(102) + JD(uh[90])) + DD[uh[34]][JD(104) + "me"] + JD(105) + DD[uh[2]]))
          }
        }), JD === UD(106) + UD(uh[60])) {
        function pD(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = ':OJpV3~enWB1!*"GZb#Ly^Pd0|rm.8@AC[fEHghcs?IwjlzaRvSo<}/U]_qux&T6)t%4kM>2,9Q;NX+`FiK(=$DY5{7', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[-uh[47]] = DD[uh[34]].length, DD[uh[10]] = [], DD[uh[8]] = uh[1], DD[-uh[49]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[-uh[47]]; DD[uh[11]]++)
            if (DD[-uh[48]] = DD[uh[2]].indexOf(DD[uh[34]][DD[uh[11]]]), DD[-uh[48]] !== -uh[2])
              if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[-uh[48]];
              else {
                eh(DD[uh[42]] += DD[-uh[48]] * uh[17], DD[uh[8]] |= DD[uh[42]] << DD[-uh[49]], DD[-uh[49]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[10]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[-uh[49]] -= uh[11])
                } while (DD[-uh[49]] > uh[22]);
                DD[uh[42]] = -uh[2]
              } return DD[uh[42]] > -uh[2] && DD[uh[10]].push((DD[uh[8]] | DD[uh[42]] << DD[-uh[49]]) & uh[12]), zh(DD[uh[10]])
        }

        function zD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = pD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }

        function jD(...DD) {
          DD[uh[13]] = uh[1],
            function(...DD) {
              function JD(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = [], DD[uh[39]] = uh[1], DD[uh[16]] = DD[uh[1]].length, DD[uh[10]] = uh[15], DD[uh[8]] = uh[15]); DD[uh[39]] < DD[uh[16]];) eh(DD[uh[10]] = DD[uh[1]].charCodeAt(DD[uh[39]]++), DD[uh[10]] >= uh[58] && DD[uh[10]] <= uh[102] && DD[uh[39]] < DD[uh[16]] ? (DD[uh[8]] = DD[uh[1]].charCodeAt(DD[uh[39]]++), (DD[uh[8]] & uh[103]) == uh[59] ? DD[uh[5]].push(((DD[uh[10]] & uh[53]) << uh[57]) + (DD[uh[8]] & uh[53]) + uh[56]) : (DD[uh[5]].push(DD[uh[10]]), DD[uh[39]]--)) : DD[uh[5]].push(DD[uh[10]]));
                return DD[uh[5]]
              }

              function FD(DD) {
                if (DD >= uh[58] && DD <= uh[106]) {
                  function JD(...DD) {
                    for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = '7EBnUtJoqfkraFs/jzRP%p1@)MV;wX~$mlY_!x3SH<uO":cDi&yA5T.+]g2ZQ*?IC(`d4>98evN[G,0^hb{6KL|#=}W', DD[uh[60]] = "" + (DD[uh[1]] || ""), DD[-uh[62]] = DD[uh[60]].length, DD[uh[10]] = [], DD[uh[8]] = uh[1], DD[-uh[64]] = uh[1], DD[uh[22]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[-uh[62]]; DD[uh[61]]++)
                      if (DD[uh[63]] = DD[uh[2]].indexOf(DD[uh[60]][DD[uh[61]]]), DD[uh[63]] !== -uh[2])
                        if (DD[uh[22]] < uh[1]) DD[uh[22]] = DD[uh[63]];
                        else {
                          eh(DD[uh[22]] += DD[uh[63]] * uh[17], DD[uh[8]] |= DD[uh[22]] << DD[-uh[64]], DD[-uh[64]] += (DD[uh[22]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(DD[uh[10]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[-uh[64]] -= uh[11])
                          } while (DD[-uh[64]] > uh[22]);
                          DD[uh[22]] = -uh[2]
                        } return DD[uh[22]] > -uh[2] && DD[uh[10]].push((DD[uh[8]] | DD[uh[22]] << DD[-uh[64]]) & uh[12]), zh(DD[uh[10]])
                  }

                  function FD(...DD) {
                    return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = JD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
                  }
                  throw Error(FD(uh[108]) + FD(110) + FD(uh[138]) + DD.toString(uh[111]).toUpperCase() + (FD(uh[69]) + FD(113) + FD(114) + FD(115)))
                }
              }

              function kD(...JD) {
                return JD[uh[13]] = uh[34], DD[uh[2]](JD[uh[1]] >> JD[uh[2]] & uh[19] | uh[65])
              }

              function sD(...JD) {
                return JD[uh[13]] = uh[2], (JD[uh[1]] & uh[112]) == uh[1] ? DD[uh[2]](JD[uh[1]]) : (JD[uh[2]] = "", (JD[uh[1]] & uh[113]) == uh[1] ? JD[uh[2]] = DD[uh[2]](JD[uh[1]] >> uh[20] & uh[66] | uh[74]) : (JD[uh[1]] & uh[114]) == uh[1] ? eh(FD(JD[uh[1]]), JD[uh[2]] = DD[uh[2]](JD[uh[1]] >> uh[23] & uh[67] | uh[75]), JD[uh[2]] += kD(JD[uh[1]], uh[20])) : (JD[uh[1]] & uh[115]) == uh[1] && eh(JD[uh[2]] = DD[uh[2]](JD[uh[1]] >> uh[68] & uh[22] | uh[82]), JD[uh[2]] += kD(JD[uh[1]], uh[23]), JD[uh[2]] += kD(JD[uh[1]], uh[20])), JD[uh[2]] += DD[uh[2]](JD[uh[1]] & uh[19] | uh[65]), JD[uh[2]])
              }

              function UD(...JD) {
                if (JD[uh[13]] = uh[1], DD[uh[34]] >= DD[uh[16]]) {
                  function FD(...DD) {
                    for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = 'pAMTmSsNHFbqlVJIdRXuWv5`zknawPo{49O/yh:^Lcxif,8U6BeY2E&0"@G!;K3|j=}+#[?1gZC(Qt_r%>)<~*$7.]D', DD[uh[46]] = "" + (DD[uh[1]] || ""), DD[uh[66]] = DD[uh[46]].length, DD[-uh[73]] = [], DD[uh[8]] = uh[1], DD[uh[9]] = uh[1], DD[uh[71]] = -uh[2]), DD[-uh[72]] = uh[1]; DD[-uh[72]] < DD[uh[66]]; DD[-uh[72]]++)
                      if (DD[uh[28]] = DD[uh[2]].indexOf(DD[uh[46]][DD[-uh[72]]]), DD[uh[28]] !== -uh[2])
                        if (DD[uh[71]] < uh[1]) DD[uh[71]] = DD[uh[28]];
                        else {
                          eh(DD[uh[71]] += DD[uh[28]] * uh[17], DD[uh[8]] |= DD[uh[71]] << DD[uh[9]], DD[uh[9]] += (DD[uh[71]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(DD[-uh[73]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[9]] -= uh[11])
                          } while (DD[uh[9]] > uh[22]);
                          DD[uh[71]] = -uh[2]
                        } return DD[uh[71]] > -uh[2] && DD[-uh[73]].push((DD[uh[8]] | DD[uh[71]] << DD[uh[9]]) & uh[12]), zh(DD[-uh[73]])
                  }

                  function kD(DD) {
                    return typeof wy[DD] === uh[14] ? wy[DD] = FD(Wy[DD]) : wy[DD]
                  }
                  throw Error(kD(116))
                }
                if (eh(JD[uh[5]] = DD[uh[45]][DD[uh[34]]] & uh[12], DD[uh[34]]++), (JD[uh[5]] & uh[74]) == uh[65]) return JD[uh[5]] & uh[19];
                throw Error(function(...DD) {
                  return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                    for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = '+oJkjMdHSAqF8Yx^,:#/!OlT(|)VXG%L~[$*BKEz?Z@b{h`UagwDy&;Wt=_3.]vesiRc}Q6C4>I0PNmp5n"rf<u7129', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[34]].length, DD[uh[25]] = [], DD[-uh[2]] = uh[1], DD[uh[9]] = uh[1], DD[-uh[70]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[16]]; DD[uh[61]]++)
                      if (DD[uh[41]] = DD[uh[2]].indexOf(DD[uh[34]][DD[uh[61]]]), DD[uh[41]] !== -uh[2])
                        if (DD[-uh[70]] < uh[1]) DD[-uh[70]] = DD[uh[41]];
                        else {
                          eh(DD[-uh[70]] += DD[uh[41]] * uh[17], DD[-uh[2]] |= DD[-uh[70]] << DD[uh[9]], DD[uh[9]] += (DD[-uh[70]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(DD[uh[25]].push(DD[-uh[2]] & uh[12]), DD[-uh[2]] >>= uh[11], DD[uh[9]] -= uh[11])
                          } while (DD[uh[9]] > uh[22]);
                          DD[-uh[70]] = -uh[2]
                        } return DD[-uh[70]] > -uh[2] && DD[uh[25]].push((DD[-uh[2]] | DD[-uh[70]] << DD[uh[9]]) & uh[12]), zh(DD[uh[25]])
                  }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
                }(117))
              }

              function xD(...JD) {
                if (eh(JD[uh[13]] = uh[1], JD[uh[5]] = uh[15], JD[uh[39]] = uh[15], JD[uh[75]] = uh[15], JD[uh[4]] = uh[15], JD[-uh[81]] = uh[15]), DD[uh[34]] > DD[uh[16]]) {
                  function kD(...DD) {
                    for (eh(DD[uh[13]] = uh[2], DD[uh[27]] = ':bAOSUQMIq,*~vG"0&xJ.e_[%yuY4f@d;6pBV<g$FnzLrD2ijwNT8#3|+C/o]^h=mH9ElaWP?7ckK{sX>1ZR}t!5)`(', DD[uh[76]] = "" + (DD[uh[1]] || ""), DD[-uh[78]] = DD[uh[76]].length, DD[uh[22]] = [], DD[-uh[80]] = uh[1], DD[uh[20]] = uh[1], DD[uh[7]] = -uh[2]), DD[uh[77]] = uh[1]; DD[uh[77]] < DD[-uh[78]]; DD[uh[77]]++)
                      if (DD[-uh[79]] = DD[uh[27]].indexOf(DD[uh[76]][DD[uh[77]]]), DD[-uh[79]] !== -uh[2])
                        if (DD[uh[7]] < uh[1]) DD[uh[7]] = DD[-uh[79]];
                        else {
                          eh(DD[uh[7]] += DD[-uh[79]] * uh[17], DD[-uh[80]] |= DD[uh[7]] << DD[uh[20]], DD[uh[20]] += (DD[uh[7]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(DD[uh[22]].push(DD[-uh[80]] & uh[12]), DD[-uh[80]] >>= uh[11], DD[uh[20]] -= uh[11])
                          } while (DD[uh[20]] > uh[22]);
                          DD[uh[7]] = -uh[2]
                        } return DD[uh[7]] > -uh[2] && DD[uh[22]].push((DD[-uh[80]] | DD[uh[7]] << DD[uh[20]]) & uh[12]), zh(DD[uh[22]])
                  }

                  function sD(...DD) {
                    return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = kD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
                  }
                  throw Error(sD(118))
                }
                if (DD[uh[34]] == DD[uh[16]]) return uh[38];
                if (eh(JD[uh[5]] = DD[uh[45]][DD[uh[34]]] & uh[12], DD[uh[34]]++), (JD[uh[5]] & uh[65]) == uh[1]) return JD[uh[5]];
                if ((JD[uh[5]] & uh[75]) == uh[74]) {
                  if (eh(JD[uh[39]] = UD(), JD[-uh[81]] = (JD[uh[5]] & uh[66]) << uh[20] | JD[uh[39]]), JD[-uh[81]] >= uh[65]) return JD[-uh[81]];
                  throw Error(zD(uh[83]))
                }
                if ((JD[uh[5]] & uh[82]) == uh[75]) {
                  if (eh(JD[uh[39]] = UD(), JD[uh[75]] = UD(), JD[-uh[81]] = (JD[uh[5]] & uh[67]) << uh[23] | JD[uh[39]] << uh[20] | JD[uh[75]]), JD[-uh[81]] >= uh[121]) return FD(JD[-uh[81]]), JD[-uh[81]];
                  throw Error(zD(uh[83]))
                }
                if ((JD[uh[5]] & uh[122]) == uh[82] && (eh(JD[uh[39]] = UD(), JD[uh[75]] = UD(), JD[uh[4]] = UD(), JD[-uh[81]] = (JD[uh[5]] & uh[22]) << uh[68] | JD[uh[39]] << uh[23] | JD[uh[75]] << uh[20] | JD[uh[4]]), JD[-uh[81]] >= uh[56] && JD[-uh[81]] <= uh[124])) return JD[-uh[81]];
                throw Error(zD(uh[120]))
              }
              DD[uh[13]] = uh[2], DD[uh[2]] = String.fromCharCode, eh(DD[uh[45]] = uh[15], DD[uh[16]] = uh[15], DD[uh[34]] = uh[15]), eh(DD[uh[1]].version = function(...DD) {
                return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(DD) {
                  var JD, FD, kD, sD, UD, xD, dD;
                  for (eh(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = uh[1], UD = uh[1], xD = -uh[2]), dD = uh[1]; dD < FD; dD++) {
                    var uD = 'xqcHDK$@Mw<Y/h85,#SGC&4ev.}2]s1LmW^B:VoZpyatj_uETiU>AlnP{b+f=3%Q9zN!`?I)[R|6JrO0X(7*;~"Fkdg'.indexOf(JD[dD]);
                    if (uD !== -uh[2])
                      if (xD < uh[1]) xD = uD;
                      else {
                        eh(xD += uD * uh[17], sD |= xD << UD, UD += (xD & uh[30]) > uh[31] ? uh[32] : uh[33]);
                        do {
                          eh(kD.push(sD & uh[12]), sD >>= uh[11], UD -= uh[11])
                        } while (UD > uh[22]);
                        xD = -uh[2]
                      }
                  }
                  return xD > -uh[2] && kD.push((sD | xD << UD) & uh[12]), zh(kD)
                }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
              }(uh[96]), DD[uh[1]].encode = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = JD(DD[uh[1]]), DD[uh[39]] = DD[uh[5]].length, DD[uh[16]] = -uh[2], DD[uh[69]] = uh[15], DD[uh[8]] = ""); ++DD[uh[16]] < DD[uh[39]];) eh(DD[uh[69]] = DD[uh[5]][DD[uh[16]]], DD[uh[8]] += sD(DD[uh[69]]));
                return DD[uh[8]]
              }, DD[uh[1]].decode = function(...FD) {
                for (eh(FD[uh[13]] = uh[2], DD[uh[45]] = JD(FD[uh[1]]), DD[uh[16]] = DD[uh[45]].length, DD[uh[34]] = uh[1], FD[uh[5]] = [], FD[uh[39]] = uh[15]);
                  (FD[uh[39]] = xD()) !== uh[38];) FD[uh[5]].push(FD[uh[39]]);
                return function(...JD) {
                  for (eh(JD[uh[13]] = uh[2], JD[uh[54]] = JD[uh[1]].length, JD[uh[39]] = -uh[2], JD[-uh[55]] = uh[15], JD[uh[10]] = ""); ++JD[uh[39]] < JD[uh[54]];) JD[-uh[55]] = JD[uh[1]][JD[uh[39]]], JD[-uh[55]] > uh[105] && eh(JD[-uh[55]] -= uh[56], JD[uh[10]] += DD[uh[2]](JD[-uh[55]] >>> uh[57] & uh[53] | uh[58]), JD[-uh[55]] = uh[59] | JD[-uh[55]] & uh[53]), JD[uh[10]] += DD[uh[2]](JD[-uh[55]]);
                  return JD[uh[10]]
                }(FD[uh[5]])
              })
            }(typeof exports === zD(uh[132]) + function(...DD) {
              return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[-uh[51]] = '31:&7%~#@|xw?od>GeXqAPObDYmZz+hp_9(n8M/QJtyF`6Kv<lV^W]f=5!TSBug[,Hs2$*ai.)0{ck"4N}CIrE;jURL', DD[uh[50]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[50]].length, DD[uh[45]] = [], DD[uh[8]] = uh[1], DD[uh[20]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[16]]; DD[uh[11]]++)
                  if (DD[uh[52]] = DD[-uh[51]].indexOf(DD[uh[50]][DD[uh[11]]]), DD[uh[52]] !== -uh[2])
                    if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[52]];
                    else {
                      eh(DD[uh[42]] += DD[uh[52]] * uh[17], DD[uh[8]] |= DD[uh[42]] << DD[uh[20]], DD[uh[20]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                      do {
                        eh(DD[uh[45]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[20]] -= uh[11])
                      } while (DD[uh[20]] > uh[22]);
                      DD[uh[42]] = -uh[2]
                    } return DD[uh[42]] > -uh[2] && DD[uh[45]].push((DD[uh[8]] | DD[uh[42]] << DD[uh[20]]) & uh[12]), zh(DD[uh[45]])
              }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
            }(uh[27]) ? this.utf8 = {} : exports)
        }
        zD(uh[134]) in jh && jD(), dh = []
      }
      if (JD === UD(124) + UD(125)) {
        function tD(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[uh[84]] = 'u4|5+er&y%<K`X;q.1TDjfE?pWi^/=!]SmbUJ2QAPv(tVdsLlM~#w:63IG0@$O>k*{z[hgHBoxaC)9FZ,_Y8cN"}7nR', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[uh[34]].length, DD[uh[45]] = [], DD[uh[8]] = uh[1], DD[uh[9]] = uh[1], DD[uh[85]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[4]]; DD[uh[61]]++)
            if (DD[-uh[3]] = DD[uh[84]].indexOf(DD[uh[34]][DD[uh[61]]]), DD[-uh[3]] !== -uh[2])
              if (DD[uh[85]] < uh[1]) DD[uh[85]] = DD[-uh[3]];
              else {
                eh(DD[uh[85]] += DD[-uh[3]] * uh[17], DD[uh[8]] |= DD[uh[85]] << DD[uh[9]], DD[uh[9]] += (DD[uh[85]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[45]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[9]] -= uh[11])
                } while (DD[uh[9]] > uh[22]);
                DD[uh[85]] = -uh[2]
              } return DD[uh[85]] > -uh[2] && DD[uh[45]].push((DD[uh[8]] | DD[uh[85]] << DD[uh[9]]) & uh[12]), zh(DD[uh[45]])
        }

        function eD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = tD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }

        function yD(...DD) {
          var JD;
          eh(DD[uh[13]] = uh[1], JD = function(DD) {
            eh(this.capacity = DD, this.length = uh[1], this.map = {}, this.head = uh[86], this.tail = uh[86])
          }, JD.prototype.get = function(DD) {
            var JD = this.map[DD];
            return JD ? (this.remove(JD), this.insert(JD.key, JD.val), JD.val) : -uh[2]
          }, JD.prototype.put = function(...DD) {
            eh(DD[uh[13]] = uh[34], this.map[DD[uh[1]]] ? (this.remove(this.map[DD[uh[1]]]), this.insert(DD[uh[1]], DD[uh[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(DD[uh[1]], DD[uh[2]])) : (this.insert(DD[uh[1]], DD[uh[2]]), this.length++))
          }, JD.prototype.remove = function(...DD) {
            eh(DD[uh[13]] = uh[2], DD[uh[2]] = DD[uh[1]].prev, DD[uh[0]] = DD[uh[1]].next), DD[uh[0]] && (DD[uh[0]].prev = DD[uh[2]]), DD[uh[2]] && (DD[uh[2]].next = DD[uh[0]]), this.head === DD[uh[1]] && (this.head = DD[uh[0]]), this.tail === DD[uh[1]] && (this.tail = DD[uh[2]]), delete this.map[DD[uh[1]].key]
          }, JD.prototype.insert = function(DD, JD) {
            var FD = new List(DD, JD);
            eh(this.tail ? (this.tail.next = FD, FD.prev = this.tail, this.tail = FD) : (this.tail = FD, this.head = FD), this.map[DD] = FD)
          }, console.log(JD))
        }

        function hD(...JD) {
          var FD;

          function sD(DD) {
            return typeof wy[DD] === uh[14] ? wy[DD] = function(...DD) {
              for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = 'k&nSiXPhq*D.r31pYROQgoLKTB[|I~6y_@:?<"V42/vA]7$!d;mj),lzWMCEaFHJ8Gus^f`UtZ}+{>#ebNw59x0(=%c', DD[uh[39]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[39]].length, DD[uh[45]] = [], DD[uh[29]] = uh[1], DD[-uh[87]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[16]]; DD[uh[11]]++)
                if (DD[uh[28]] = DD[uh[2]].indexOf(DD[uh[39]][DD[uh[11]]]), DD[uh[28]] !== -uh[2])
                  if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[28]];
                  else {
                    eh(DD[uh[42]] += DD[uh[28]] * uh[17], DD[uh[29]] |= DD[uh[42]] << DD[-uh[87]], DD[-uh[87]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                    do {
                      eh(DD[uh[45]].push(DD[uh[29]] & uh[12]), DD[uh[29]] >>= uh[11], DD[-uh[87]] -= uh[11])
                    } while (DD[-uh[87]] > uh[22]);
                    DD[uh[42]] = -uh[2]
                  } return DD[uh[42]] > -uh[2] && DD[uh[45]].push((DD[uh[29]] | DD[uh[42]] << DD[-uh[87]]) & uh[12]), zh(DD[uh[45]])
            }(Wy[DD]) : wy[DD]
          }
          if (JD[uh[13]] = uh[1], sD(uh[88]) + uh[130] in jh && function(...DD) {
              eh(DD[uh[13]] = uh[1], DD[uh[5]] = function(...JD) {
                return eh(JD[uh[13]] = uh[2], JD[uh[2]] = []), (JD[uh[1]] === uh[2] || JD[uh[1]] >= uh[45]) && DD[uh[39]](JD[uh[2]], [], JD[uh[1]], uh[1]), JD[uh[2]]
              }, DD[uh[39]] = function(...JD) {
                for (JD[uh[13]] = uh[45], JD[uh[45]] = JD[uh[4]]; JD[uh[45]] < JD[uh[34]]; JD[uh[45]]++) {
                  if (JD[uh[2]].length !== JD[uh[45]]) return;
                  for (JD[uh[39]] = uh[1]; JD[uh[39]] < JD[uh[34]]; JD[uh[39]]++) DD[uh[16]](JD[uh[2]], [JD[uh[45]], JD[uh[39]]]) && (eh(JD[uh[2]].push([JD[uh[45]], JD[uh[39]]]), DD[uh[39]](JD[uh[1]], JD[uh[2]], JD[uh[34]], JD[uh[45]] + uh[2])), JD[uh[2]].length === JD[uh[34]] && JD[uh[1]].push(DD[uh[4]](JD[uh[2]])), JD[uh[2]].pop())
                }
              }, DD[uh[4]] = function(DD) {
                var JD, FD, kD = [];
                for (JD = DD.length, FD = uh[1]; FD < JD; FD++) {
                  var sD;
                  for (kD[FD] = "", sD = uh[1]; sD < JD; sD++) kD[FD] += DD[FD][uh[2]] === sD ? uh[133] : uh[89]
                }
                return kD
              }, DD[uh[16]] = function(...DD) {
                for (eh(DD[uh[13]] = uh[34], DD[uh[34]] = DD[uh[1]].length), DD[uh[39]] = uh[1]; DD[uh[39]] < DD[uh[34]]; DD[uh[39]]++) {
                  if (DD[uh[1]][DD[uh[39]]][uh[1]] === DD[uh[2]][uh[1]] || DD[uh[1]][DD[uh[39]]][uh[2]] === DD[uh[2]][uh[2]]) return uh[38];
                  if (Math.abs((DD[uh[1]][DD[uh[39]]][uh[1]] - DD[uh[2]][uh[1]]) / (DD[uh[1]][DD[uh[39]]][uh[2]] - DD[uh[2]][uh[2]])) === uh[2]) return uh[38]
                }
                return uh[44]
              }, console.log(DD[uh[5]]))
            }(), eh(FD = function(...JD) {
              return function(...DD) {
                return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                  for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = 'w:z#|x{Kb3jf~m%/VFT,i4G$cl*DeQvY>6d=Ck[oOaIr;tqUZN_@M<"RB^7!PnAXu91.hysp&}02HJ5`(EWg)8S]+L?', DD[-uh[64]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[-uh[64]].length, DD[uh[45]] = [], DD[uh[8]] = uh[1], DD[uh[20]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[4]]; DD[uh[61]]++)
                    if (DD[uh[28]] = DD[uh[5]].indexOf(DD[-uh[64]][DD[uh[61]]]), DD[uh[28]] !== -uh[2])
                      if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[28]];
                      else {
                        eh(DD[uh[42]] += DD[uh[28]] * uh[17], DD[uh[8]] |= DD[uh[42]] << DD[uh[20]], DD[uh[20]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                        do {
                          eh(DD[uh[45]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[20]] -= uh[11])
                        } while (DD[uh[20]] > uh[22]);
                        DD[uh[42]] = -uh[2]
                      } return DD[uh[42]] > -uh[2] && DD[uh[45]].push((DD[uh[8]] | DD[uh[42]] << DD[uh[20]]) & uh[12]), zh(DD[uh[45]])
                }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
              }(uh[65]) + "C" in jh && function(...DD) {
                eh(DD[uh[13]] = uh[1], DD[uh[5]] = function(...JD) {
                  return JD[uh[13]] = uh[34], DD[uh[2]]({}, JD[uh[1]], JD[uh[2]])
                }, DD[uh[2]] = function(...JD) {
                  if (eh(JD[uh[13]] = uh[4], JD[uh[4]] = {}), JD[uh[1]][JD[uh[2]] + JD[uh[34]]] !== uh[15]) return JD[uh[1]][JD[uh[2]] + JD[uh[34]]];
                  if (JD[uh[2]] === JD[uh[34]]) return uh[44];
                  for (JD[-uh[90]] = uh[1]; JD[-uh[90]] < JD[uh[2]].length; JD[-uh[90]]++) JD[uh[4]][JD[uh[2]][JD[-uh[90]]]] === uh[15] && (JD[uh[4]][JD[uh[2]][JD[-uh[90]]]] = uh[1]), JD[uh[4]][JD[uh[34]][JD[-uh[90]]]] === uh[15] && (JD[uh[4]][JD[uh[34]][JD[-uh[90]]]] = uh[1]), eh(JD[uh[4]][JD[uh[2]][JD[-uh[90]]]]++, JD[uh[4]][JD[uh[34]][JD[-uh[90]]]]--);
                  for (JD[-uh[7]] in JD[uh[4]])
                    if (JD[uh[4]][JD[-uh[7]]] !== uh[1]) return JD[uh[1]][JD[uh[2]] + JD[uh[34]]] = uh[38], uh[38];
                  for (JD[uh[10]] = uh[2]; JD[uh[10]] < JD[uh[2]].length; JD[uh[10]]++)
                    if (DD[uh[2]](JD[uh[1]], JD[uh[2]].substr(uh[1], JD[uh[10]]), JD[uh[34]].substr(uh[1], JD[uh[10]])) && DD[uh[2]](JD[uh[1]], JD[uh[2]].substr(JD[uh[10]]), JD[uh[34]].substr(JD[uh[10]])) || DD[uh[2]](JD[uh[1]], JD[uh[2]].substr(uh[1], JD[uh[10]]), JD[uh[34]].substr(JD[uh[34]].length - JD[uh[10]])) && DD[uh[2]](JD[uh[1]], JD[uh[2]].substr(JD[uh[10]]), JD[uh[34]].substr(uh[1], JD[uh[34]].length - JD[uh[10]]))) return JD[uh[1]][JD[uh[2]] + JD[uh[34]]] = uh[44], uh[44];
                  return JD[uh[1]][JD[uh[2]] + JD[uh[34]]] = uh[38], uh[38]
                }, console.log(DD[uh[5]]))
              }(), dh = JD, uD[DD].apply(this)
            }, JD[uh[5]] = kD[DD]), JD[uh[5]]) {
            function UD(...DD) {
              DD[uh[13]] = uh[1]
            }
            sD(129) in jh && UD(),
              function(...DD) {
                DD[uh[13]] = uh[1], ph(151) in jh && JD();

                function JD(...DD) {
                  DD[uh[13]] = uh[1]
                }
              }(FD, JD[uh[5]])
          }
          return FD
        }
        eD(uh[26]) + "J" in jh && yD(), dD = xh[DD] || (xh[DD] = hD())
      } else {
        function rD(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = ';gelcVjFuNnxO17"#XPv<.hoy36W]U&DR25C(Tak@QsbHr}E8~|I+Bw/S)^m$,90ztAJ?:qfd_%LY!`Z=G*p4KM[>{i', DD[-uh[60]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[-uh[60]].length, DD[uh[10]] = [], DD[-uh[91]] = uh[1], DD[uh[9]] = uh[1], DD[uh[22]] = -uh[2]), DD[-uh[48]] = uh[1]; DD[-uh[48]] < DD[uh[16]]; DD[-uh[48]]++)
            if (DD[uh[28]] = DD[uh[2]].indexOf(DD[-uh[60]][DD[-uh[48]]]), DD[uh[28]] !== -uh[2])
              if (DD[uh[22]] < uh[1]) DD[uh[22]] = DD[uh[28]];
              else {
                eh(DD[uh[22]] += DD[uh[28]] * uh[17], DD[-uh[91]] |= DD[uh[22]] << DD[uh[9]], DD[uh[9]] += (DD[uh[22]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[10]].push(DD[-uh[91]] & uh[12]), DD[-uh[91]] >>= uh[11], DD[uh[9]] -= uh[11])
                } while (DD[uh[9]] > uh[22]);
                DD[uh[22]] = -uh[2]
              } return DD[uh[22]] > -uh[2] && DD[uh[10]].push((DD[-uh[91]] | DD[uh[22]] << DD[uh[9]]) & uh[12]), zh(DD[uh[10]])
        }

        function GD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = rD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }

        function BD(...DD) {
          eh(DD[uh[13]] = uh[1], DD[uh[20]] = function(DD) {
            var JD, FD, kD, sD, UD = DD.length;
            for (eh(JD = [], FD = uh[1]), kD = uh[1]; kD < UD; kD++) JD.push(kD !== uh[1] && DD[kD] > DD[kD - uh[2]] ? JD[kD - uh[2]] + uh[2] : uh[2]);
            for (sD = UD - uh[2]; sD >= uh[1]; sD--) sD !== UD - uh[2] && DD[sD] > DD[sD + uh[2]] && (JD[sD] = Math.max(JD[sD], JD[sD + uh[2]] + uh[2])), FD += JD[sD];
            return FD
          }, console.log(DD[uh[20]]))
        }
        GD(130) + "D" in jh && BD(), dD = uD[DD]()
      }
      if (FD === UD(131) + UD(uh[80])) {
        function LD(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[-uh[93]] = 'D)OC,f#{oe9jJ}t7+qu8(|"GWv3k$!h`gL^m>niMa[.wK:*xV6y<&;lBpSH?NX~F2Ubr_RAcz104%@]QTIEsdZP5=/Y', DD[-uh[92]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[-uh[92]].length, DD[uh[10]] = [], DD[uh[8]] = uh[1], DD[uh[69]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[4]]; DD[uh[11]]++)
            if (DD[uh[28]] = DD[-uh[93]].indexOf(DD[-uh[92]][DD[uh[11]]]), DD[uh[28]] !== -uh[2])
              if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[28]];
              else {
                eh(DD[uh[42]] += DD[uh[28]] * uh[17], DD[uh[8]] |= DD[uh[42]] << DD[uh[69]], DD[uh[69]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[10]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[69]] -= uh[11])
                } while (DD[uh[69]] > uh[22]);
                DD[uh[42]] = -uh[2]
              } return DD[uh[42]] > -uh[2] && DD[uh[10]].push((DD[uh[8]] | DD[uh[42]] << DD[uh[69]]) & uh[12]), zh(DD[uh[10]])
        }

        function SD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = LD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }
        return {
          [UD(uh[87]) + SD(uh[125])]: dD
        }
      } {
        function fD(...DD) {
          DD[uh[13]] = uh[1],
            function(DD) {
              var JD, FD, kD, sD;

              function xD(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[104]] = [], DD[uh[34]] = uh[1], DD[uh[100]] = DD[uh[1]].length, DD[uh[101]] = uh[15], DD[uh[8]] = uh[15]); DD[uh[34]] < DD[uh[100]];) eh(DD[uh[101]] = DD[uh[1]].charCodeAt(DD[uh[34]]++), DD[uh[101]] >= uh[58] && DD[uh[101]] <= uh[102] && DD[uh[34]] < DD[uh[100]] ? (DD[uh[8]] = DD[uh[1]].charCodeAt(DD[uh[34]]++), (DD[uh[8]] & uh[103]) == uh[59] ? DD[uh[104]].push(((DD[uh[101]] & uh[53]) << uh[57]) + (DD[uh[8]] & uh[53]) + uh[56]) : (DD[uh[104]].push(DD[uh[101]]), DD[uh[34]]--)) : DD[uh[104]].push(DD[uh[101]]));
                return DD[uh[104]]
              }

              function dD(...DD) {
                if (DD[uh[13]] = uh[2], DD[uh[1]] >= uh[58] && DD[uh[1]] <= uh[106]) {
                  function JD(...DD) {
                    for (eh(DD[uh[13]] = uh[2], DD[uh[109]] = 'Uv([3SA8QaT$5/Ntw~lfbd20GR=rh+xquKBIz6}X#:c",{!7LgY?;mjE>W<1`Zy%&^|.C)_]n4@F9HDeJMkOP*Vipos', DD[-uh[107]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[-uh[107]].length, DD[uh[10]] = [], DD[uh[8]] = uh[1], DD[uh[110]] = uh[1], DD[-uh[108]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[16]]; DD[uh[11]]++)
                      if (DD[uh[28]] = DD[uh[109]].indexOf(DD[-uh[107]][DD[uh[11]]]), DD[uh[28]] !== -uh[2])
                        if (DD[-uh[108]] < uh[1]) DD[-uh[108]] = DD[uh[28]];
                        else {
                          eh(DD[-uh[108]] += DD[uh[28]] * uh[17], DD[uh[8]] |= DD[-uh[108]] << DD[uh[110]], DD[uh[110]] += (DD[-uh[108]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(DD[uh[10]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[110]] -= uh[11])
                          } while (DD[uh[110]] > uh[22]);
                          DD[-uh[108]] = -uh[2]
                        } return DD[-uh[108]] > -uh[2] && DD[uh[10]].push((DD[uh[8]] | DD[-uh[108]] << DD[uh[110]]) & uh[12]), zh(DD[uh[10]])
                  }

                  function FD(DD) {
                    return typeof wy[DD] === uh[14] ? wy[DD] = JD(Wy[DD]) : wy[DD]
                  }
                  throw Error(FD(136) + FD(137) + FD(uh[43]) + DD[uh[1]].toString(uh[111]).toUpperCase() + (FD(139) + FD(140) + FD(141) + uh[29]))
                }
              }

              function uD(...DD) {
                return DD[uh[13]] = uh[34], JD(DD[uh[1]] >> DD[uh[2]] & uh[19] | uh[65])
              }

              function pD(...DD) {
                return DD[uh[13]] = uh[2], (DD[uh[1]] & uh[112]) == uh[1] ? JD(DD[uh[1]]) : (DD[uh[2]] = "", (DD[uh[1]] & uh[113]) == uh[1] ? DD[uh[2]] = JD(DD[uh[1]] >> uh[20] & uh[66] | uh[74]) : (DD[uh[1]] & uh[114]) == uh[1] ? eh(dD(DD[uh[1]]), DD[uh[2]] = JD(DD[uh[1]] >> uh[23] & uh[67] | uh[75]), DD[uh[2]] += uD(DD[uh[1]], uh[20])) : (DD[uh[1]] & uh[115]) == uh[1] && eh(DD[uh[2]] = JD(DD[uh[1]] >> uh[68] & uh[22] | uh[82]), DD[uh[2]] += uD(DD[uh[1]], uh[23]), DD[uh[2]] += uD(DD[uh[1]], uh[20])), DD[uh[2]] += JD(DD[uh[1]] & uh[19] | uh[65]), DD[uh[2]])
              }

              function zD(...DD) {
                if (DD[uh[13]] = uh[1], sD >= kD) {
                  function JD(...DD) {
                    for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = 'VNi&O)wZ#3;q9UR=|QDoe?u$Gm4Ih(1tXJaS^n%[EL_jlCB0Adc/szKb{r2v.F]}TPWY5k:Hgp`M~"*!8<>+y67x@f,', DD[uh[43]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[43]].length, DD[uh[119]] = [], DD[uh[8]] = uh[1], DD[uh[9]] = uh[1], DD[-uh[118]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[16]]; DD[uh[61]]++)
                      if (DD[uh[28]] = DD[uh[5]].indexOf(DD[uh[43]][DD[uh[61]]]), DD[uh[28]] !== -uh[2])
                        if (DD[-uh[118]] < uh[1]) DD[-uh[118]] = DD[uh[28]];
                        else {
                          eh(DD[-uh[118]] += DD[uh[28]] * uh[17], DD[uh[8]] |= DD[-uh[118]] << DD[uh[9]], DD[uh[9]] += (DD[-uh[118]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(DD[uh[119]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[9]] -= uh[11])
                          } while (DD[uh[9]] > uh[22]);
                          DD[-uh[118]] = -uh[2]
                        } return DD[-uh[118]] > -uh[2] && DD[uh[119]].push((DD[uh[8]] | DD[-uh[118]] << DD[uh[9]]) & uh[12]), zh(DD[uh[119]])
                  }

                  function UD(...DD) {
                    return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = JD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
                  }
                  throw Error(UD(142))
                }
                if (eh(DD[uh[5]] = FD[sD] & uh[12], sD++), (DD[uh[5]] & uh[74]) == uh[65]) return DD[uh[5]] & uh[19];
                throw Error(function(DD) {
                  return typeof wy[DD] === uh[14] ? wy[DD] = function(DD) {
                    var JD, FD, kD, sD, UD, xD, dD;
                    for (eh(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = uh[1], UD = uh[1], xD = -uh[2]), dD = uh[1]; dD < FD; dD++) {
                      var uD = '_GZKR8uNq5a~)pw<.Sc2mz*>?[XO1byH%Th4oLCxfIj+Y"P=U7]nV|}E0(d:$#@FDk{sv,ABQeJ&rliWtM^g`;639!/'.indexOf(JD[dD]);
                      if (uD !== -uh[2])
                        if (xD < uh[1]) xD = uD;
                        else {
                          eh(xD += uD * uh[17], sD |= xD << UD, UD += (xD & uh[30]) > uh[31] ? uh[32] : uh[33]);
                          do {
                            eh(kD.push(sD & uh[12]), sD >>= uh[11], UD -= uh[11])
                          } while (UD > uh[22]);
                          xD = -uh[2]
                        }
                    }
                    return xD > -uh[2] && kD.push((sD | xD << UD) & uh[12]), zh(kD)
                  }(Wy[DD]) : wy[DD]
                }(uh[6]))
              }

              function jD(...DD) {
                if (eh(DD[uh[13]] = uh[1], DD[uh[39]] = uh[15], DD[-uh[36]] = uh[15], DD[uh[10]] = uh[15], DD[uh[123]] = uh[15], DD[-uh[120]] = uh[15]), sD > kD) throw Error(UD(144));
                if (sD == kD) return uh[38];
                if (eh(DD[uh[39]] = FD[sD] & uh[12], sD++), (DD[uh[39]] & uh[65]) == uh[1]) return DD[uh[39]];
                if ((DD[uh[39]] & uh[75]) == uh[74]) {
                  if (eh(DD[-uh[36]] = zD(), DD[-uh[120]] = (DD[uh[39]] & uh[66]) << uh[20] | DD[-uh[36]]), DD[-uh[120]] >= uh[65]) return DD[-uh[120]];
                  {
                    function JD(DD) {
                      var JD, FD, kD, sD, UD, xD, dD;
                      for (eh(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = uh[1], UD = uh[1], xD = -uh[2]), dD = uh[1]; dD < FD; dD++) {
                        var uD = 'CieLkWyhBUK&#IJMQ~xrj@to;l$5s*+9za[}XwuZfFqEd]N"/:?V2vGS,gAm{YPnO|3%Tb)HRDpc=!1`.>0_^4(876<'.indexOf(JD[dD]);
                        if (uD !== -uh[2])
                          if (xD < uh[1]) xD = uD;
                          else {
                            eh(xD += uD * uh[17], sD |= xD << UD, UD += (xD & uh[30]) > uh[31] ? uh[32] : uh[33]);
                            do {
                              eh(kD.push(sD & uh[12]), sD >>= uh[11], UD -= uh[11])
                            } while (UD > uh[22]);
                            xD = -uh[2]
                          }
                      }
                      return xD > -uh[2] && kD.push((sD | xD << UD) & uh[12]), zh(kD)
                    }

                    function xD(...DD) {
                      return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = JD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
                    }
                    throw Error(xD(145))
                  }
                }
                if ((DD[uh[39]] & uh[82]) == uh[75]) {
                  if (eh(DD[-uh[36]] = zD(), DD[uh[10]] = zD(), DD[-uh[120]] = (DD[uh[39]] & uh[67]) << uh[23] | DD[-uh[36]] << uh[20] | DD[uh[10]]), DD[-uh[120]] >= uh[121]) return dD(DD[-uh[120]]), DD[-uh[120]];
                  throw Error(UD(146))
                }
                if ((DD[uh[39]] & uh[122]) == uh[82] && (eh(DD[-uh[36]] = zD(), DD[uh[10]] = zD(), DD[uh[123]] = zD(), DD[-uh[120]] = (DD[uh[39]] & uh[22]) << uh[68] | DD[-uh[36]] << uh[23] | DD[uh[10]] << uh[20] | DD[uh[123]]), DD[-uh[120]] >= uh[56] && DD[-uh[120]] <= uh[124])) return DD[-uh[120]];
                throw Error(UD(147))
              }
              JD = String.fromCharCode, eh(FD = void 0, kD = void 0, sD = void 0), eh(DD.version = function(...DD) {
                return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                  for (eh(DD[uh[13]] = uh[2], DD[-uh[98]] = '|OhleaGYFspQ*K}bLgSy9MjfBEnWD8{0.v:#V3?P1dkJ6Z7irXozc;[T/@x>N]_q(&ACtH!m=4~UI)`R%5<^2u$w+,"', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[-uh[96]] = DD[uh[34]].length, DD[uh[10]] = [], DD[-uh[85]] = uh[1], DD[uh[20]] = uh[1], DD[-uh[99]] = -uh[2]), DD[-uh[97]] = uh[1]; DD[-uh[97]] < DD[-uh[96]]; DD[-uh[97]]++)
                    if (DD[uh[28]] = DD[-uh[98]].indexOf(DD[uh[34]][DD[-uh[97]]]), DD[uh[28]] !== -uh[2])
                      if (DD[-uh[99]] < uh[1]) DD[-uh[99]] = DD[uh[28]];
                      else {
                        eh(DD[-uh[99]] += DD[uh[28]] * uh[17], DD[-uh[85]] |= DD[-uh[99]] << DD[uh[20]], DD[uh[20]] += (DD[-uh[99]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                        do {
                          eh(DD[uh[10]].push(DD[-uh[85]] & uh[12]), DD[-uh[85]] >>= uh[11], DD[uh[20]] -= uh[11])
                        } while (DD[uh[20]] > uh[22]);
                        DD[-uh[99]] = -uh[2]
                      } return DD[-uh[99]] > -uh[2] && DD[uh[10]].push((DD[-uh[85]] | DD[-uh[99]] << DD[uh[20]]) & uh[12]), zh(DD[uh[10]])
                }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
              }(148), DD.encode = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = xD(DD[uh[1]]), DD[-uh[62]] = DD[uh[2]].length, DD[uh[4]] = -uh[2], DD[-uh[116]] = uh[15], DD[uh[117]] = ""); ++DD[uh[4]] < DD[-uh[62]];) eh(DD[-uh[116]] = DD[uh[2]][DD[uh[4]]], DD[uh[117]] += pD(DD[-uh[116]]));
                return DD[uh[117]]
              }, DD.decode = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], FD = xD(DD[uh[1]]), kD = FD.length, sD = uh[1], DD[uh[5]] = [], DD[uh[34]] = uh[15]);
                  (DD[uh[34]] = jD()) !== uh[38];) DD[uh[5]].push(DD[uh[34]]);
                return function(DD) {
                  var FD, kD, sD, UD = DD.length;
                  for (eh(FD = -uh[2], kD = void 0, sD = ""); ++FD < UD;)(kD = DD[FD]) > uh[105] && eh(kD -= uh[56], sD += JD(kD >>> uh[57] & uh[53] | uh[58]), kD = uh[59] | kD & uh[53]), sD += JD(kD);
                  return sD
                }(DD[uh[5]])
              })
            }(typeof exports === UD(uh[73]) + function(DD) {
              return typeof wy[DD] === uh[14] ? wy[DD] = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = 'W7}`)M:n/>3;Jy@=&U[iZuO<GL6jR5^{_v"?fYCtIq(s]we2,.8NHBQ*P9ETXarzx1h#o+|Kk~%mpDlVgb!c$AS4Fd0', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[34]].length, DD[uh[17]] = [], DD[-uh[95]] = uh[1], DD[uh[9]] = uh[1], DD[uh[94]] = -uh[2]), DD[-uh[26]] = uh[1]; DD[-uh[26]] < DD[uh[16]]; DD[-uh[26]]++)
                  if (DD[uh[28]] = DD[uh[2]].indexOf(DD[uh[34]][DD[-uh[26]]]), DD[uh[28]] !== -uh[2])
                    if (DD[uh[94]] < uh[1]) DD[uh[94]] = DD[uh[28]];
                    else {
                      eh(DD[uh[94]] += DD[uh[28]] * uh[17], DD[-uh[95]] |= DD[uh[94]] << DD[uh[9]], DD[uh[9]] += (DD[uh[94]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                      do {
                        eh(DD[uh[17]].push(DD[-uh[95]] & uh[12]), DD[-uh[95]] >>= uh[11], DD[uh[9]] -= uh[11])
                      } while (DD[uh[9]] > uh[22]);
                      DD[uh[94]] = -uh[2]
                    } return DD[uh[94]] > -uh[2] && DD[uh[17]].push((DD[-uh[95]] | DD[uh[94]] << DD[uh[9]]) & uh[12]), zh(DD[uh[17]])
              }(Wy[DD]) : wy[DD]
            }(150) ? this.utf8 = {} : exports)
        }
        return UD(135) + "7" in jh && fD(), dD
      }
    }

    function eh() {
      eh = function() {}
    }
    eh(wy = {}, Wy = ["qw2kjj1^=$g>Ss", "Zvt.<e[r64Oka1%<~jKo7KL0:~&YdNzSR+KQO8OuO", "d,8.l|wXc", "oie7R`)X?PZ_z,%8!X6;cz%O]**]a#Krf];b7yk@U4+u<c", '#UKQEE[@&JD(a1pN68ACIj;n"JY5!>vep,smnL:zrV+1u', "S]j(EjS+*$Z[VN>Gf|]|LSy@&J#cu", "i_=g;#$k0E*]BCneOu", "+$n:4;os", 'z8"H]yDrw~9P[Gp2CFHQ<;ZO*K0NG3`<BhacwdCTY*3"?3<n=5N}W', "S,=hfejX43[d57(SF8>Kb9L+,!kdh:mevVi", "@Z~/f/HGb+Y;n|blV~).U|f6L!`P.,zS^j/|$AFVX_1Q/evUJ|Ig", 'FkU(Me60x~Q"Db>@xFzh#}1`y+8Nd,F::P&H|67!9v?uu', "{kwhLZUs", "eo>wvwonr*/XcG{rIZ~:L.AYx4ey1zr~Rvf:h8/E7", "hV>q5yXY&hr:mJ1!E,<K29?gP_T,h:7!S,*oK1i4Xh/hWiSNI,l.WpQu", 'w~[qJeb!#IZ~^>HGNwIgLZo]i*<()#"eR@7b]Gl?wUf:5:W8', "rVGq4bQOTvN;?:_N>noKRG9E]TPy{C~nwk4qdG/Yko<$*WRNTw<O", 'G,@qC5[r]o"Aa::~koYK"z"ux$yfhi(UX*@(', "3J+Y*zAXM~", "XV]Mrr?Y|Eh*(c~:S${qCkrL7*N$7Pu~&8i", "f@<qj.FuHVg4QjZZ[$N:CZn?a*&Ju", 'yU^l?Y4+rV;"jiR@Gki(4d@r|IA.FZI^=R', '3,nk/;jX;~6NzAs^WV.l:rQOrTpQTPR2~+v@Mn>@!vZKbfZ^"XAg', "okmH@rZ+$*HAW,r~X$g}d8GY@[%@yeJ", "B$e;l3Om@[{GDJ6rwJi", "AD#Hx}R", "Kpu/+)KLGIKQysxr!Hd|D/+V5U`+@7FeUDlwoZ0L%423=7", "dopQJV30F[{@]:4eHk(.V1fO;J{v)iAfLk*k]KvhYTFdS|98>pEk#V<s", "),oY;#BNfE.6McRZJ&,Qgw+4j3ar.,on&va.6)YXc(`ju", "DwXKcy@VGI6", "ZoxQJ;{V_PkdDiE0hC?QCkH!7In;;GnM_,NCpE/Y)IHUk9_^8@q*", "),Vk2m.uCoT8Cj4:qVs", "BU$kwbDT43TAiiifqv!mBFare4hE_dSq$Qac", 'mFBc>y={43(WtL)lc|KCjkVm)IpY&1B06k9@ZC"O~Vv]%s{n0$t(', "+,`|j6NY7Ib?l:KrsC5Q$j^wuP@K+e!8Wku", '(Hple5=r}V"^Ts~8Dk#h*y.dbj)cP9WnWjZ7NLlG%EE1WPAMcCs.]A2s', "EFm@Qjx?so1C;i", "NP%7ObhNb*W:~,UlKgr@CZ)v23iLxLf@+3;cR){0w~", '~Zm.i65^."j+VN98Q~/OqLFV~j$"X>p@goXQ3.Uhc', '*]YKIE4fLvBa;,fry"MHb1"6`T#HyJvfF8#67XLLbv@UofMl', "eij6~Ykr=~Gypfv", "Wg#cAj&+7o}qmJ^Nag&HFrvYJ_ni.7a^DkK7vplhU*0NJZne_obHf", "6|R}V)w8U*t(#McZ|FE6@>gh/+QamJ@2&pNoF?Z4=p]l)3:DbF}:}Y4u", "=3d|`Fykc4{Vo4VDK]b:/;]!43`ufW/MkR", "l$el*zD0QpBuVGu~", "z$ug7,Avv3CpkE7NtZBHvK[4=J", '[]&(YSqrbPz"Se]!C&y*', "!v*/k1]^JPeqPMqDC$`qX.4+8jCNzG_!wqVkAKc0q_1HAPc^WoR}?#:d6T", "Tj@(83tY.!D;xNNlfu", "bq]6Mo^sc", "Aksky;,^mh!Zb4{:+ZOYN", ";D2kh;~@h4DUv:<l#Q|7N|R", "&p:.F+w^m5fpMz;SAo)@Ub:r.6?6$,IN4&@(6Ak+Yougj3h", 'P+}ko+gYp"2[yshMVFAg7psE8v4AqL`0(|R::#`nkVj?:i', "T@ac?KGGaTG", "^j$k,)nny!c]*)SZ:|>qr{lGh4C;QG{rO+2.Y)&V~+n3:s", 'Lk)6LZ|krjTd&i|e_i#6K1"6]IY', "qP~kKSsGlJ?!.AN8BQ/li,CTgIS~dN;f", "c&bAL9&TroqO{?hTijh^Y9OTv[H;sMFSTPgqV.vYJ!R:g>qZUPYw8{Du", '_8Hg/de?"$v4u', "!n2A#df6i", "E]{Y.w,^eT", '!kT@IEXnRj^8F7;Mo,c;&5@L.!D9l#rqS$YKAGKOC!J9i16n6ny;:#ifj"t', "UM{bQVgI9o|<Z,B<iVBk}n.u+vRA[GY8>ZsmBQkOzvE", "=pd|eL#{9v)Hcj%0L$q^4,R", "{8NCt]&ro4~UdAIDpoWo&ZFLJ3h,re2e?UngT", "6g[KWehNi*/P7#(f!k*kRAZrX[ny07heNnP;pwR", "*|C:#/;g7Ij?MeW8En1|[d~@nU3JTsK@9q3.OztXp3<4?i", "]k1QVjc6{T=.TP2fH*^qJe{V>Jxuu", 'L&9k",Js;"f:v3blvHy;j)cO5U9C4AO!xk6;660TP!', "gDg;y;.d7oX;CCve?l)b0>6LI6n", "cDl(/,wgvpJ:Ds=8LkLQ_pz0N$@~6WqGX$4YIAGGWv?6RP]eAR", "YiDCY+.ybj#bVjnT6n<KjknsGV:", "W|p;[|kL{4F_Ke32[DLQ:#]vcE`a!s*!;R", "LgO;MVi0;hK+`Cee>oN:uzXYEJHd7Sf@@|+lZmk+kVvUVNhebgOYg`r+$V|Hu", 'Wj<q}nWE(U$HCW:0l]b@n]Ag,_d62f>2wF;q}{"0Go0?;#sN`R', "qVo;]6vE~Pum<JSN68;MRXimV$n;yrrZ)l?g", "#Z<KwjCO!*;6&E*T:Xq^<", "*+}klrQ@2JS;8bbnz,zg*,lNiIeQSLGqn]rw.bi43~#j:9INbipK;,kmh(@Uu", "e,4wujmk(UA?n:sG6ktwN/<Nu+za/zZqoi|Q;dfOKEWkEfT0", "bo(Hhz;N4[J:.,blQJ%CApos", "C$~HD#p!$+11`1qZRV~AW|/nc", ']kacyw|mEp8y?:pNsoyC#eqd"$5Y*)@~o8&A18osbTcsu,M0crcO~#zu', "|,yQcKa@($PkiM98r@2:g,~u", "rk67w,w8iT2(ys{8[]~AJp#Of~0,)|x8BR", "fPv(;dowq+QHPb!l+iO*MnP4qv", "$D^q@r=V0$_!z?o8j]^l3XVLWV%V/d]!~u", "#8J;36rVl3*$A37^o|%QLCCTGTP9q9@@:U^7Y9[@Ij^A&sSZ/gW}?;kLg", 'no1Y0L7EUT9usZKrPg[O|y`?#T`u[jx22p,opAKr"~Md8MNl4|S^X+=@/5;Gu', "|,Y(~#xwL[EQ[WflS&ukcG_^eEA?D:D@Jju", "^oE6gw_^L_/1:bWS7j;.u63+Rv", "/~gY7Kg!R[N~}77&*D`7f", "Y|8.Rj}z7", "_keq.zUs", ")$YKaKXs", "3s&C;Z=e", "nE,Q,ibe", "g?c6T1aF", ";3;w>yyu", "R!f|u2NE", "ZU29z]8", "hzgve", ".6NCY>oP", "u,3f*t8", "a*0uDaDE", "}6e3wNu8", "Q;F4oG1(", "Z1|H3", "p^8UMHTJ", "nOPm81iB", "KA5,deaB", "$/mMO~7", "*MFk<,HB", "ME&q=hjB", "[Y5TN1.B", "[Y[mM", "RL<4WQCz|S=%OK/qBLo{K~p", ":?r~!PI(sw3RmgHK).DS^I/neMi5$]8", "&FR;.Kc%=UH>p^B*wF@d^}:", "bs(CyNQ0)Su%+vegrxonGQLi63tFf&!", "bs(CyNQ0)S/.CukLU1(nC2T0NbS", '"Z4iXWx', "&s@AO,.J", "Y>{@", "Chc@EgR+", ".t$2A", "hha=lYl|", "S~K{@x]n", "!Z=b3Z/:", "3A/+qH.&", ".}`~Iq7e", "qcbQ`|>(", "{csPY", "^wTQ`88(", "*e.g!", "4R!>.vt+", '["fu]2L(', "P?;H.n5(", 'qtuR"xU', "ZR/T:HVG8", "t[K_*)1)A", "&?D7gC!x8", "QE+Xe~`G})P8aFSqdE1tFyV", "Sfg%mrJ?D]:{i7NLX$nq<J2MF8kth#)", "kgbEauhBODw{cxl97gp2x!0", "~f_zj=p;O?m31:hw${VBMpr>nW|.[Y#", "kgbEauhBenZ_=7z;qR@,)hXJODw{cx3", "kgbEauhBent4EZ5Xo9b,E1.Bukn", "$PjX%v|", "xgp2(r4+", "L=m/", "s7_hypGs", ",VkH3.Ns", "pv{tYajm,h<^AE%OWn;FJJ_>ruL72/%Or)BZrWp=x(7$U.Wv/v:cF", '~n#HU;wN+cxX}Wr"<P>(//9`m$Tk2Cr"XJ5*zzjs<Ux14A}G0R', "XVtJqTcb", "#9tSP9Ob", "WAz{:!Ob", "/A~Y@!o|", ")msJ?}$|", "D&jb", "[jzmMocu", "|F)6%3Xs", '=yc"wYRW', "==]S0M,!T6", "4gcG,2e", "%;DCh@J5P", "4gcG,2N>", "*,uD", "4)9&J.LM", "Q+o_:]jUcn", ">?7AS_we*7", "4F_gsRI5I!", "WLs|v/AA}B", "xku.L/j>", "e(s$YMYtgCq", "d5?4~9e0dgr", "Yoi+[kT?16r", "I)9|uxFfN%8", "PT7ixXe5m^T", "xkN<xU_]2qr", "q5AiNj_F`", "~{amZQH>GDVi2)?mq5k|8&pfeI}r*t@[o*CA;bsj}I66*t%zRYt_@xFC=Ytyw", "1w)6c/Q%7I:H!H|ew)]|n&#(T7(T^0)Bp*CA5x}X|c0K)0ZzJ)#4tXB:@6&QN", "@*CA.L}%56w=z0De}}3|Xj]fn62Tv0h^_}3|1HMf<!(T^0N%M*T_=2>(W+R,N", "Z}ZH7QQ:", "m87.)dR", "`kN*H|yu", "QeZa=3xB", "Wl3x;@Tb", "WLZr", 'kQsC"_Ay', "(2Ao}tW%2v>aMeyy`nh)AA8_W3V$F,P", '1rjCM}^""[T', "{1yJN8AH", "tohx6x?H", "{1Hx&QRH", "892Cgm&ty%}.y", "4IzFgmox", ":^Hq"]), eh(Ay = function() {
      var DD, JD, FD, kD = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      eh(DD = void 0, JD = []);
      try {
        eh(DD = Object, JD[uh[24]]("".__proto__.constructor.name))
      } catch (Jh) {}
      DD: for (FD = uh[1]; FD < kD[uh[13]]; FD++) try {
        var sD;
        for (DD = kD[FD](), sD = uh[1]; sD < JD[uh[13]]; sD++)
          if (typeof DD[JD[sD]] === uh[14]) continue DD;
        return DD
      } catch (Jh) {}
      return DD || this
    }() || {}, Dh = Ay.TextDecoder, Jh = Ay.Uint8Array, Fh = Ay[uh[142]], kh = Ay.String || String, sh = Ay.Array || Array, Uh = function(...DD) {
      return eh(DD[uh[13]] = uh[1], DD[uh[25]] = new sh(uh[65]), DD[uh[2]] = kh[uh[21]] || kh.fromCharCode, DD[uh[16]] = []),
        function(...JD) {
          for (eh(JD[uh[13]] = uh[2], JD[uh[5]] = uh[15], JD[uh[18]] = uh[15], JD[uh[16]] = JD[uh[1]][uh[13]], DD[uh[16]][uh[13]] = uh[1]), JD[-uh[17]] = uh[1]; JD[-uh[17]] < JD[uh[16]];) eh(JD[uh[18]] = JD[uh[1]][JD[-uh[17]]++], JD[uh[18]] <= uh[88] ? JD[uh[5]] = JD[uh[18]] : JD[uh[18]] <= 223 ? JD[uh[5]] = (JD[uh[18]] & uh[66]) << uh[20] | JD[uh[1]][JD[-uh[17]]++] & uh[19] : JD[uh[18]] <= 239 ? JD[uh[5]] = (JD[uh[18]] & uh[67]) << uh[23] | (JD[uh[1]][JD[-uh[17]]++] & uh[19]) << uh[20] | JD[uh[1]][JD[-uh[17]]++] & uh[19] : kh[uh[21]] ? JD[uh[5]] = (JD[uh[18]] & uh[22]) << uh[68] | (JD[uh[1]][JD[-uh[17]]++] & uh[19]) << uh[23] | (JD[uh[1]][JD[-uh[17]]++] & uh[19]) << uh[20] | JD[uh[1]][JD[-uh[17]]++] & uh[19] : (JD[uh[5]] = uh[19], JD[-uh[17]] += uh[4]), DD[uh[16]][uh[24]](DD[uh[25]][JD[uh[5]]] || (DD[uh[25]][JD[uh[5]]] = DD[uh[2]](JD[uh[5]]))));
          return DD[uh[16]].join("")
        }
    }()), eh(xh = Object[ph(uh[72])](uh[86]), dh = void 0), [][uh[13]] = uh[1], ph(161) + uh[130] in jh && function(...DD) {
      eh(DD[uh[13]] = uh[1], DD[-uh[60]] = function(JD) {
        var FD = [];
        return (JD === uh[2] || JD >= uh[45]) && DD[uh[39]](FD, [], JD, uh[1]), FD
      }, DD[uh[39]] = function(...JD) {
        for (JD[uh[13]] = uh[45], JD[-uh[43]] = JD[uh[4]]; JD[-uh[43]] < JD[uh[34]]; JD[-uh[43]]++) {
          if (JD[uh[2]].length !== JD[-uh[43]]) return;
          for (JD[uh[8]] = uh[1]; JD[uh[8]] < JD[uh[34]]; JD[uh[8]]++) DD[-uh[96]](JD[uh[2]], [JD[-uh[43]], JD[uh[8]]]) && (eh(JD[uh[2]].push([JD[-uh[43]], JD[uh[8]]]), DD[uh[39]](JD[uh[1]], JD[uh[2]], JD[uh[34]], JD[-uh[43]] + uh[2])), JD[uh[2]].length === JD[uh[34]] && JD[uh[1]].push(DD[uh[131]](JD[uh[2]])), JD[uh[2]].pop())
        }
      }, DD[uh[131]] = function(...DD) {
        for (eh(DD[uh[13]] = uh[2], DD[-uh[132]] = [], DD[uh[34]] = DD[uh[1]].length), DD[uh[4]] = uh[1]; DD[uh[4]] < DD[uh[34]]; DD[uh[4]]++)
          for (DD[-uh[132]][DD[uh[4]]] = "", DD[uh[45]] = uh[1]; DD[uh[45]] < DD[uh[34]]; DD[uh[45]]++) DD[-uh[132]][DD[uh[4]]] += DD[uh[1]][DD[uh[4]]][uh[2]] === DD[uh[45]] ? uh[133] : uh[89];
        return DD[-uh[132]]
      }, DD[-uh[96]] = function(...DD) {
        for (eh(DD[uh[13]] = uh[34], DD[-uh[134]] = DD[uh[1]].length), DD[uh[22]] = uh[1]; DD[uh[22]] < DD[-uh[134]]; DD[uh[22]]++) {
          if (DD[uh[1]][DD[uh[22]]][uh[1]] === DD[uh[2]][uh[1]] || DD[uh[1]][DD[uh[22]]][uh[2]] === DD[uh[2]][uh[2]]) return uh[38];
          if (Math.abs((DD[uh[1]][DD[uh[22]]][uh[1]] - DD[uh[2]][uh[1]]) / (DD[uh[1]][DD[uh[22]]][uh[2]] - DD[uh[2]][uh[2]])) === uh[2]) return uh[38]
        }
        return uh[44]
      }, console.log(DD[-uh[60]]))
    }(), eh(Qy = (...DD) => {
      DD[uh[13]] = uh[2], ph(uh[84]) + "x" in jh && function(...DD) {
        DD[uh[13]] = uh[1];
        const JD = require("big-integer");
        eh(DD[-uh[63]] = class {
          static randomPrime(...DD) {
            DD[uh[13]] = uh[2];
            const FD = JD.one.shiftLeft(DD[uh[1]] - uh[2]),
              kD = JD.one.shiftLeft(DD[uh[1]]).prev();
            for (; uh[44];) {
              let DD = JD.randBetween(FD, kD);
              if (DD.isProbablePrime(256)) return DD
            }
          }
          static generate(...DD) {
            DD[uh[13]] = uh[2];
            const FD = JD(65537);
            let kD, sD;
            DD[uh[5]] = uh[15];
            do {
              eh(kD = this.randomPrime(DD[uh[1]] / uh[34]), sD = this.randomPrime(DD[uh[1]] / uh[34]), DD[uh[5]] = JD.lcm(kD.prev(), sD.prev()))
            } while (JD.gcd(FD, DD[uh[5]]).notEquals(uh[2]) || kD.minus(sD).abs().shiftRight(DD[uh[1]] / uh[34] - uh[137]).isZero());
            return {
              e: FD,
              n: kD.multiply(sD),
              d: FD.modInv(DD[uh[5]])
            }
          }
          static encrypt(...DD) {
            return DD[uh[13]] = uh[4], JD(DD[uh[1]]).modPow(DD[uh[34]], DD[uh[2]])
          }
          static decrypt(...DD) {
            return DD[uh[13]] = uh[4], JD(DD[uh[1]]).modPow(DD[uh[2]], DD[uh[34]])
          }
          static encode(...DD) {
            DD[uh[13]] = uh[2];
            const FD = DD[uh[1]].split("").map((DD => DD.charCodeAt())).join("");
            return JD(FD)
          }
          static decode(...DD) {
            DD[uh[13]] = uh[2];
            const JD = DD[uh[1]].toString();
            DD[uh[138]] = "";
            for (let FD = uh[1]; FD < JD.length; FD += uh[34]) {
              let kD = Number(JD.substr(FD, uh[34]));
              kD <= uh[79] ? (DD[uh[138]] += String.fromCharCode(Number(JD.substr(FD, uh[4]))), FD++) : DD[uh[138]] += String.fromCharCode(kD)
            }
            return DD[uh[138]]
          }
        }, module.exports = DD[-uh[63]])
      }();
      const JD = function(DD) {
          var JD;
          return {
            meta: {
              ...DD.meta,
              formatVersion: 9,
              variation: null !== (JD = DD.meta.variation) && void 0 !== JD ? JD : null
            },
            initialChunks: DD.initialChunks.map((DD => ({
              chunkPos: DD.chunkPos,
              rle: qy(DD.rle),
              sharedBlockData: Zy("sharedBlockData", DD.sharedBlockData)
            }))),
            ticks: DD.ticks.map(ly),
            editState: DD.editState
          }
        }(DD[uh[1]]),
        FD = Ne(9);
      DD[uh[5]] = uh[15];
      try {
        function xD(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[-uh[139]] = 'eWX#`0OfD?T@Cz<PkJou6h+)aiy;Sb!]Bt,GH_*p}$3=~Y5:NF{L8lc"VRr4QInA|EZ(m.>7MKv1/&[Ugq^xs%dj29w', DD[uh[39]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[39]].length, DD[-uh[135]] = [], DD[uh[8]] = uh[1], DD[uh[9]] = uh[1], DD[uh[140]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[16]]; DD[uh[61]]++)
            if (DD[uh[41]] = DD[-uh[139]].indexOf(DD[uh[39]][DD[uh[61]]]), DD[uh[41]] !== -uh[2])
              if (DD[uh[140]] < uh[1]) DD[uh[140]] = DD[uh[41]];
              else {
                eh(DD[uh[140]] += DD[uh[41]] * uh[17], DD[uh[8]] |= DD[uh[140]] << DD[uh[9]], DD[uh[9]] += (DD[uh[140]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[-uh[135]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[9]] -= uh[11])
                } while (DD[uh[9]] > uh[22]);
                DD[uh[140]] = -uh[2]
              } return DD[uh[140]] > -uh[2] && DD[-uh[135]].push((DD[uh[8]] | DD[uh[140]] << DD[uh[9]]) & uh[12]), zh(DD[-uh[135]])
        }

        function dD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = xD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }

        function uD(...DD) {
          DD[uh[13]] = uh[1]
        }
        dD(uh[46]) + "0" in jh && uD(), DD[uh[5]] = FD[dD(uh[140])](JD)
      } catch (UD) {
        function pD(DD) {
          var JD, FD, kD, sD, UD, xD, dD;
          for (eh(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = uh[1], UD = uh[1], xD = -uh[2]), dD = uh[1]; dD < FD; dD++) {
            var uD = 'e>MbQEPSoDXm/}0rL39!h[s~5in&fYC1Zq]R?l*#u=v,O)VKpa+gcN;%tB"w|HIkAdj`46xTy{JF@G_U2.<:z$7(8W^'.indexOf(JD[dD]);
            if (uD !== -uh[2])
              if (xD < uh[1]) xD = uD;
              else {
                eh(xD += uD * uh[17], sD |= xD << UD, UD += (xD & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(kD.push(sD & uh[12]), sD >>= uh[11], UD -= uh[11])
                } while (UD > uh[22]);
                xD = -uh[2]
              }
          }
          return xD > -uh[2] && kD.push((sD | xD << UD) & uh[12]), zh(kD)
        }

        function zD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = pD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }
        throw eh(console[zD(165)](JD), FD[zD(166)](JD, {
          [zD(167) + zD(168)]: (...DD) => (zD(uh[47]) in jh && function(...DD) {
            function JD(...DD) {
              for (eh(DD[uh[13]] = uh[2], DD[-uh[55]] = 'Nw>`#3}7+<1!?0z{[c%B8^n5t*|_x~A$mvLej)HR&=;ksZh:rigf6.JqTPWDSIYCXdVaUK24y,(]"M/EQpo9OF@blGu', DD[uh[39]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[39]].length, DD[uh[45]] = [], DD[uh[29]] = uh[1], DD[uh[60]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[16]]; DD[uh[11]]++)
                if (DD[-uh[141]] = DD[-uh[55]].indexOf(DD[uh[39]][DD[uh[11]]]), DD[-uh[141]] !== -uh[2])
                  if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[-uh[141]];
                  else {
                    eh(DD[uh[42]] += DD[-uh[141]] * uh[17], DD[uh[29]] |= DD[uh[42]] << DD[uh[60]], DD[uh[60]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                    do {
                      eh(DD[uh[45]].push(DD[uh[29]] & uh[12]), DD[uh[29]] >>= uh[11], DD[uh[60]] -= uh[11])
                    } while (DD[uh[60]] > uh[22]);
                    DD[uh[42]] = -uh[2]
                  } return DD[uh[42]] > -uh[2] && DD[uh[45]].push((DD[uh[29]] | DD[uh[42]] << DD[uh[60]]) & uh[12]), zh(DD[uh[45]])
            }

            function FD(...DD) {
              return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = JD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
            }
            DD[uh[13]] = uh[1], eh(DD[uh[5]] = FD(uh[104]) + FD(uh[77]) + FD(172) + FD(uh[36]) + FD(174), DD[uh[39]] = FD(175) + FD(176) + FD(177) + FD(178) + FD(uh[0]) + FD(180) + FD(uh[85]), DD[uh[16]] = FD(182) + FD(183) + FD(184) + uh[149], DD[uh[5]].match(DD[uh[39]] + DD[uh[16]]))
          }(), dh = [DD, {}], th(function(DD) {
            return typeof wy[DD] === uh[14] ? wy[DD] = function(DD) {
              var JD, FD, kD, sD, UD, xD, dD;
              for (eh(JD = "" + (DD || ""), FD = JD.length, kD = [], sD = uh[1], UD = uh[1], xD = -uh[2]), dD = uh[1]; dD < FD; dD++) {
                var uD = '*:e1ocsB%fG,hSA#qE2Jg&N<wLx3Rt{8pM`V(rmXC?9@U)5Od=]nW~yl"Kk}[74z>FD!iIY^$;H/Zj.Q|vT+Pua_6b0'.indexOf(JD[dD]);
                if (uD !== -uh[2])
                  if (xD < uh[1]) xD = uD;
                  else {
                    eh(xD += uD * uh[17], sD |= xD << UD, UD += (xD & uh[30]) > uh[31] ? uh[32] : uh[33]);
                    do {
                      eh(kD.push(sD & uh[12]), sD >>= uh[11], UD -= uh[11])
                    } while (UD > uh[22]);
                    xD = -uh[2]
                  }
              }
              return xD > -uh[2] && kD.push((sD | xD << UD) & uh[12]), zh(kD)
            }(Wy[DD]) : wy[DD]
          }(185)))
        })), UD
      }
      const kD = He(9, DD[uh[5]]),
        sD = Rt[uh[142]][ph(uh[76])](uh[45]);
      return sD[ph(187) + function(...DD) {
        return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = ';BYpOcJHqXGCwzn)[Qm~vg}5_Do=`2jIhy"3?bP>e%u(i<EfF$!/WSK9A1+l]x&Uk^s0Zt6.*N#4VadM7LT{8|:,R@r', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[uh[34]].length, DD[uh[45]] = [], DD[-uh[135]] = uh[1], DD[uh[136]] = uh[1], DD[uh[22]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[4]]; DD[uh[61]]++)
            if (DD[uh[41]] = DD[uh[2]].indexOf(DD[uh[34]][DD[uh[61]]]), DD[uh[41]] !== -uh[2])
              if (DD[uh[22]] < uh[1]) DD[uh[22]] = DD[uh[41]];
              else {
                eh(DD[uh[22]] += DD[uh[41]] * uh[17], DD[-uh[135]] |= DD[uh[22]] << DD[uh[136]], DD[uh[136]] += (DD[uh[22]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[45]].push(DD[-uh[135]] & uh[12]), DD[-uh[135]] >>= uh[11], DD[uh[136]] -= uh[11])
                } while (DD[uh[136]] > uh[22]);
                DD[uh[22]] = -uh[2]
              } return DD[uh[22]] > -uh[2] && DD[uh[45]].push((DD[-uh[135]] | DD[uh[22]] << DD[uh[136]]) & uh[12]), zh(DD[uh[45]])
        }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
      }(188) + "E"](9), Rt[uh[142]].concat([sD, kD])
    }, Xy = (...DD) => {
      function JD(...DD) {
        return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = ')Dbn%ci2rx4?1NILsq9G5C<pd0tQP|kW,j;f~`#}!(mJ["T>.&wh*vS8K6X=lEOu:{BYH7U_y]$Zog@V3AF/zRe^+Ma', DD[uh[143]] = "" + (DD[uh[1]] || ""), DD[uh[16]] = DD[uh[143]].length, DD[uh[10]] = [], DD[uh[8]] = uh[1], DD[uh[94]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[61]] = uh[1]; DD[uh[61]] < DD[uh[16]]; DD[uh[61]]++)
            if (DD[uh[28]] = DD[uh[2]].indexOf(DD[uh[143]][DD[uh[61]]]), DD[uh[28]] !== -uh[2])
              if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[28]];
              else {
                eh(DD[uh[42]] += DD[uh[28]] * uh[17], DD[uh[8]] |= DD[uh[42]] << DD[uh[94]], DD[uh[94]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[10]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[uh[94]] -= uh[11])
                } while (DD[uh[94]] > uh[22]);
                DD[uh[42]] = -uh[2]
              } return DD[uh[42]] > -uh[2] && DD[uh[10]].push((DD[uh[8]] | DD[uh[42]] << DD[uh[94]]) & uh[12]), zh(DD[uh[10]])
        }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
      }
      DD[uh[13]] = uh[2];
      const FD = xy(DD[uh[1]]);
      if (FD[JD(uh[49]) + JD(uh[107])]) {
        function kD(...DD) {
          for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = ';yx()+1|*JqsQHS^bfv[{u75>n02`L&:CeEDtrVpNM@kX<maYld9z"6Thc=3o/I%BgU,G8.O]$PAwF!?}j_KWZR4i~#', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[144]] = DD[uh[34]].length, DD[uh[10]] = [], DD[-uh[145]] = uh[1], DD[uh[146]] = uh[1], DD[uh[22]] = -uh[2]), DD[-uh[40]] = uh[1]; DD[-uh[40]] < DD[uh[144]]; DD[-uh[40]]++)
            if (DD[-uh[96]] = DD[uh[5]].indexOf(DD[uh[34]][DD[-uh[40]]]), DD[-uh[96]] !== -uh[2])
              if (DD[uh[22]] < uh[1]) DD[uh[22]] = DD[-uh[96]];
              else {
                eh(DD[uh[22]] += DD[-uh[96]] * uh[17], DD[-uh[145]] |= DD[uh[22]] << DD[uh[146]], DD[uh[146]] += (DD[uh[22]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                do {
                  eh(DD[uh[10]].push(DD[-uh[145]] & uh[12]), DD[-uh[145]] >>= uh[11], DD[uh[146]] -= uh[11])
                } while (DD[uh[146]] > uh[22]);
                DD[uh[22]] = -uh[2]
              } return DD[uh[22]] > -uh[2] && DD[uh[10]].push((DD[-uh[145]] | DD[uh[22]] << DD[uh[146]]) & uh[12]), zh(DD[uh[10]])
        }

        function sD(...DD) {
          return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = kD(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
        }

        function UD() {
          module.exports = async (DD = (...DD) => {
            throw DD[uh[13]] = uh[1], new Error(function(...DD) {
              return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                for (eh(DD[uh[13]] = uh[2], DD[uh[2]] = 'D*zJe(i%C)d6P:s?hvBVbYug5^4qN|`}/7Hw9MEylkF2GRUoS,#$a][+@n.QfI>0&3rmXKLt~"pW=!AOxT81Z;_jc{<', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[uh[34]].length, DD[uh[45]] = [], DD[uh[8]] = uh[1], DD[-uh[147]] = uh[1], DD[-uh[67]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[4]]; DD[uh[11]]++)
                  if (DD[uh[146]] = DD[uh[2]].indexOf(DD[uh[34]][DD[uh[11]]]), DD[uh[146]] !== -uh[2])
                    if (DD[-uh[67]] < uh[1]) DD[-uh[67]] = DD[uh[146]];
                    else {
                      eh(DD[-uh[67]] += DD[uh[146]] * uh[17], DD[uh[8]] |= DD[-uh[67]] << DD[-uh[147]], DD[-uh[147]] += (DD[-uh[67]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                      do {
                        eh(DD[uh[45]].push(DD[uh[8]] & uh[12]), DD[uh[8]] >>= uh[11], DD[-uh[147]] -= uh[11])
                      } while (DD[-uh[147]] > uh[22]);
                      DD[-uh[67]] = -uh[2]
                    } return DD[-uh[67]] > -uh[2] && DD[uh[45]].push((DD[uh[8]] | DD[-uh[67]] << DD[-uh[147]]) & uh[12]), zh(DD[uh[45]])
              }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
            }(uh[74]))
          }) => {
            const JD = new Set(process.argv.slice(uh[34]));
            if (!JD.has(sD(193))) {
              if (JD.size !== uh[2]) return uh[38];
              if (!JD.has("-v")) return uh[38]
            }
            return await (async () => {
              function JD(...DD) {
                return DD[uh[13]] = uh[2], typeof wy[DD[uh[1]]] === uh[14] ? wy[DD[uh[1]]] = function(...DD) {
                  for (eh(DD[uh[13]] = uh[2], DD[uh[5]] = 'FwHoheVkv@JyR_^psj"4?P1m;cz$E*5KLMaDrXABgG)IZ3Y:CN=|uq+}(n.>6iO<~#bl8Qd/U]072x{T%,ft&!W9[S`', DD[uh[34]] = "" + (DD[uh[1]] || ""), DD[uh[4]] = DD[uh[34]].length, DD[-uh[148]] = [], DD[uh[29]] = uh[1], DD[uh[20]] = uh[1], DD[uh[42]] = -uh[2]), DD[uh[11]] = uh[1]; DD[uh[11]] < DD[uh[4]]; DD[uh[11]]++)
                    if (DD[uh[97]] = DD[uh[5]].indexOf(DD[uh[34]][DD[uh[11]]]), DD[uh[97]] !== -uh[2])
                      if (DD[uh[42]] < uh[1]) DD[uh[42]] = DD[uh[97]];
                      else {
                        eh(DD[uh[42]] += DD[uh[97]] * uh[17], DD[uh[29]] |= DD[uh[42]] << DD[uh[20]], DD[uh[20]] += (DD[uh[42]] & uh[30]) > uh[31] ? uh[32] : uh[33]);
                        do {
                          eh(DD[-uh[148]].push(DD[uh[29]] & uh[12]), DD[uh[29]] >>= uh[11], DD[uh[20]] -= uh[11])
                        } while (DD[uh[20]] > uh[22]);
                        DD[uh[42]] = -uh[2]
                      } return DD[uh[42]] > -uh[2] && DD[-uh[148]].push((DD[uh[29]] | DD[uh[42]] << DD[uh[20]]) & uh[12]), zh(DD[-uh[148]])
                }(Wy[DD[uh[1]]]) : wy[DD[uh[1]]]
              }
              return void 0 === await DD() ? JD(196) + "l)" : ""
            })(), uh[44]
          }
        }
        return sD(191) + "4" in jh && UD(),
          function(DD) {
            var JD, FD, kD, sD, UD;
            const xD = null === (JD = DD.meta) || void 0 === JD ? void 0 : JD.formatVersion;
            if (!(0, Uy.i)(xD)) throw new Error(`Unsupported recording format version: ${xD}`);
            if (!Array.isArray(DD.initialChunks) || !Array.isArray(DD.ticks)) throw new Error("Recording is missing initialChunks or ticks");
            for (const uD of DD.ticks)
              if (!Array.isArray(uD.structuralEvents) || !Array.isArray(uD.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
            const dD = {
              ...DD.meta
            };
            return dD.formatVersion = 9, (0, eJ.B)(dD.variation) && delete dD.variation, {
              meta: dD,
              initialChunks: DD.initialChunks.map((DD => {
                var JD;
                return {
                  chunkPos: DD.chunkPos,
                  rle: Iy(DD.rle),
                  sharedBlockData: null !== (JD = Vy("sharedBlockData", DD.sharedBlockData)) && void 0 !== JD ? JD : []
                }
              })),
              ticks: DD.ticks.map(Oy),
              editState: {
                cameraKeyframes: null !== (FD = null === (kD = DD.editState) || void 0 === kD ? void 0 : kD.cameraKeyframes) && void 0 !== FD ? FD : [],
                playbackMark: null !== (sD = null === (UD = DD.editState) || void 0 === UD ? void 0 : UD.playbackMark) && void 0 !== sD ? sD : null
              }
            }
          }(Ne(FD[uh[150]])[sD(197)](FD[sD(uh[3]) + sD(199)]))
      }
      throw new hy(FD[uh[150]])
    });
    var yh = FD(828);
    const hh = {
      description: "Bloxd Replay",
      accept: {
        [Mt.i]: Mt.e
      }
    };

    function rh() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, yh.b)()
    }

    function Gh(DD) {
      return DD instanceof DOMException && "AbortError" === DD.name
    }
    async function Bh(DD) {
      if (DD && await async function(DD) {
          const JD = {
            mode: "readwrite"
          };
          return "granted" === await DD.queryPermission(JD) || "granted" === await DD.requestPermission(JD)
        }(DD)) return DD;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, Mt.r)(),
          types: [hh]
        })
      } catch (JD) {
        if (Gh(JD)) return null;
        throw JD
      }
    }
    async function Lh(DD, JD) {
      const FD = await DD.createWritable();
      await FD.write(new Blob([JD], {
        type: Mt.i
      })), await FD.close()
    }
    var Sh = FD(12289);
    let fh = !1;
    async function nh(DD, JD) {
      var FD, kD;
      const {
        files: sD
      } = JD, UD = sD.replayKey();
      if (null === UD) return "none";
      if (fh) throw new Error(Sh.e.saveBusy.text);
      const xD = null !== (FD = null === (kD = sD.saveRefusal) || void 0 === kD ? void 0 : kD.call(sD)) && void 0 !== FD ? FD : null;
      if (null !== xD) throw new Error(xD);
      if (!JD.pickerSupported() && !JD.downloadSupported()) throw new Error(Sh.e.appCantSave.text);
      fh = !0;
      try {
        return await async function(DD, JD, FD) {
          const {
            files: kD
          } = JD, sD = () => kD.replayKey() === FD, UD = (DD, JD) => {
            sD() && kD.markSaved(DD, JD)
          };
          let xD = null;
          if (JD.pickerSupported()) {
            try {
              if (xD = await JD.chooseFile(DD ? null : kD.fileHandle()), null === xD) return "yD"
            } catch (uD) {
              JD.onFallback(uD)
            }
            if (!sD()) throw new Error(Sh.e.saveClosed.text)
          }
          const dD = await kD.encode();
          if (null === dD) {
            if (null !== xD) throw new Error(Sh.e.saveClosed.text);
            return "none"
          }
          if (null !== xD) try {
            return await JD.write(xD, dD), UD(xD), "written"
          } catch (uD) {
            JD.onFallback(uD)
          }
          return UD(null, JD.download(dD)), "downloaded"
        }(DD, JD, UD)
      } finally {
        fh = !1
      }
    }
    var qh = FD(42428),
      Ih = FD(12284);
    const ch = [1, 2, 4, 8, 16, 32, 64];

    function Ch(DD, JD) {
      return Math.max(0, Math.min(DD, JD))
    }

    function Zh(DD, JD, FD) {
      return FD <= JD ? 0 : (DD - JD) / (FD - JD) * 100
    }

    function Vh(DD, JD, FD) {
      const kD = FD - JD;
      return Math.round(JD + DD / 100 * kD)
    }

    function bh(DD, JD) {
      const FD = Math.floor(DD / JD / 60),
        kD = Math.floor(DD / JD % 60),
        sD = DD % JD;
      return `${FD.toString().padStart(2,"0")}:${kD.toString().padStart(2,"0")}:${sD.toString().padStart(2,"0")}`
    }

    function Th(DD) {
      return Number.isInteger(DD) || ch.includes(DD) ? `${Math.round(DD)}\xd7` : `${DD.toFixed(1)}\xd7`
    }

    function ih(DD, JD) {
      const FD = ch.indexOf(DD);
      if (-1 !== FD) return "in" === JD ? ch[Math.min(FD + 1, ch.length - 1)] : ch[Math.max(FD - 1, 0)];
      if ("in" === JD) {
        for (const JD of ch)
          if (JD >= DD) return JD;
        return DD
      }
      for (let kD = ch.length - 1; kD >= 0; kD--)
        if (ch[kD] <= DD) return ch[kD];
      return ch[0]
    }

    function mh(DD, JD) {
      const FD = JD.getBoundingClientRect();
      if (FD.width <= 0) return 0;
      const kD = (DD - FD.left) / FD.width * 100;
      return Math.max(0, Math.min(100, kD))
    }

    function Kh(DD, JD) {
      return JD <= 0 ? 0 : DD / JD * 100
    }

    function Eh(DD, JD, FD) {
      const kD = [];
      let sD = Math.ceil(DD / FD) * FD;
      for (; sD <= JD;) kD.push(sD), sD += FD;
      return kD
    }
    var Yh = FD(42430);
    const Mh = [{
        label: "Linear",
        easing: Yh.j
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: Yh.d
      }, {
        label: "Ease Out",
        easing: Yh.f
      }, {
        label: "Ease In Out",
        easing: Yh.c
      }],
      Nh = 200,
      ah = 150;

    function Rh(DD) {
      const JD = DD => Number(DD.toFixed(3)).toString();
      return `cubic-bezier(${JD(DD[0])}, ${JD(DD[1])}, ${JD(DD[2])}, ${JD(DD[3])})`
    }

    function Hh(DD, JD) {
      return {
        cx: 25 + DD * ah,
        cy: 25 + (1 - JD) * ah
      }
    }

    function oh(DD, JD, FD) {
      const kD = DD - FD.left,
        sD = JD - FD.top;
      return {
        x: PD.d.clamp((kD - 25) / ah, 0, 1),
        y: PD.d.clamp(1 - (sD - 25) / ah, -1, 2)
      }
    }

    function gh(DD, JD, FD, kD, sD) {
      return {
        x: (0, Yh.s)(DD, FD, sD),
        y: (0, Yh.s)(JD, kD, sD)
      }
    }
    const vh = (0, sD.memo)((function(DD) {
        let {
          value: JD,
          onChange: FD
        } = DD;
        const kD = (0, sD.useRef)(null),
          UD = (0, sD.useRef)(null),
          [xD, dD] = (0, sD.useState)(null),
          uD = (0, sD.useCallback)((() => {
            const DD = kD.current;
            if (!DD) return;
            const FD = DD.getContext("2d");
            if (!FD) return;
            const sD = window.devicePixelRatio || 1;
            DD.width = Nh * sD, DD.height = Nh * sD, FD.setTransform(sD, 0, 0, sD, 0, 0), FD.clearRect(0, 0, Nh, Nh), FD.fillStyle = "rgba(38, 52, 93, 0.85)", FD.fillRect(0, 0, Nh, Nh), FD.beginPath();
            const UD = Hh(0, 0),
              dD = Hh(1, 1);
            FD.moveTo(UD.cx, UD.cy), FD.lineTo(dD.cx, dD.cy), FD.strokeStyle = "rgba(164, 164, 164, 0.35)", FD.setLineDash([3, 3]), FD.stroke(), FD.setLineDash([]);
            const [uD, pD, zD, jD] = JD, tD = Hh(uD, pD), eD = Hh(zD, jD);
            FD.strokeStyle = "rgba(252, 211, 115, 0.55)", FD.lineWidth = 1.5, FD.beginPath(), FD.moveTo(UD.cx, UD.cy), FD.lineTo(tD.cx, tD.cy), FD.moveTo(dD.cx, dD.cy), FD.lineTo(eD.cx, eD.cy), FD.stroke(), FD.strokeStyle = "#fcd373", FD.lineWidth = 2, FD.beginPath();
            for (let JD = 0; JD <= 50; JD++) {
              const DD = gh(uD, pD, zD, jD, JD / 50),
                kD = Hh(DD.x, DD.y);
              0 === JD ? FD.moveTo(kD.cx, kD.cy) : FD.lineTo(kD.cx, kD.cy)
            }
            FD.stroke();
            const yD = (DD, JD, kD) => {
              FD.beginPath(), FD.arc(DD, JD, kD ? 6 : 5, 0, 2 * Math.PI), FD.fillStyle = kD ? "#ffb914" : "#fcd373", FD.fill(), FD.strokeStyle = "#1a1f2e", FD.lineWidth = 1.5, FD.stroke()
            };
            yD(tD.cx, tD.cy, "p1" === xD), yD(eD.cx, eD.cy, "p2" === xD)
          }), [xD, JD]);
        (0, sD.useEffect)((() => {
          uD()
        }), [uD]);
        const pD = (0, sD.useCallback)(((DD, sD) => {
            const xD = kD.current,
              dD = UD.current;
            if (!xD || !dD) return;
            const uD = xD.getBoundingClientRect(),
              {
                x: pD,
                y: zD
              } = oh(DD, sD, uD);
            FD("p1" === dD ? [pD, zD, JD[2], JD[3]] : [JD[0], JD[1], pD, zD])
          }), [FD, JD]),
          jD = (0, sD.useCallback)((DD => {
            const FD = kD.current;
            if (!FD) return;
            const sD = FD.getBoundingClientRect();
            let {
              x: xD,
              y: uD
            } = oh(DD.clientX, DD.clientY, sD);
            xD = PD.d.clamp(xD, 0, 1), uD = PD.d.clamp(uD, 0, 1);
            const [zD, jD, tD, eD] = JD.map((DD => PD.d.clamp(DD, 0, 1))), yD = Math.hypot(xD - zD, uD - jD), hD = Math.hypot(xD - tD, uD - eD), rD = yD <= hD ? "p1" : "p2";
            ("p1" === rD ? yD : hD) > .12 || (UD.current = rD, dD(rD), FD.setPointerCapture(DD.pointerId), pD(DD.clientX, DD.clientY))
          }), [pD, JD]),
          tD = (0, sD.useCallback)((DD => {
            UD.current && pD(DD.clientX, DD.clientY)
          }), [pD]),
          eD = (0, sD.useCallback)((DD => {
            UD.current = null, dD(null), DD.currentTarget.hasPointerCapture(DD.pointerId) && DD.currentTarget.releasePointerCapture(DD.pointerId)
          }), []);
        return (0, zD.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, zD.jsx)("canvas", {
            ref: kD,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: Nh,
              height: Nh
            },
            onPointerDown: jD,
            onPointerMove: tD,
            onPointerUp: eD,
            onPointerCancel: eD
          }), (0, zD.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: Rh(JD)
          })]
        })
      })),
      Ph = 12;

    function lh(DD) {
      return {
        left: DD.left + DD.width / 2,
        top: DD.top - 8
      }
    }

    function Oh(DD, JD) {
      const [FD, kD] = (0, sD.useState)(null);
      return (0, sD.useLayoutEffect)((() => {
        const FD = DD.current;
        if (!FD) return;
        const {
          width: sD,
          height: UD
        } = FD.getBoundingClientRect();
        kD(function(DD, JD, FD) {
          const kD = window.innerWidth,
            sD = window.innerHeight,
            UD = JD / 2;
          let xD = DD.left + DD.width / 2;
          xD = Math.max(Ph + UD, Math.min(xD, kD - Ph - UD));
          const dD = DD.top - 8 - Ph,
            uD = sD - DD.bottom - 8 - Ph,
            pD = dD < FD && uD >= dD;
          let zD;
          pD ? (zD = DD.bottom + 8, zD + FD > sD - Ph && (zD = sD - Ph - FD), zD = Math.max(Ph, zD)) : (zD = DD.top - 8, zD - FD < Ph && (zD = Ph + FD));
          return {
            left: xD,
            top: zD,
            placeBelow: pD
          }
        }(JD, sD, UD))
      }), [JD, DD]), FD
    }

    function Qh(DD, JD, FD) {
      (0, sD.useEffect)((() => (0, Sp.e)("pointerdown", (kD => {
        var sD, UD;
        const xD = kD.target;
        xD instanceof Node && (null !== (sD = DD.current) && void 0 !== sD && sD.contains(xD) || null !== FD && void 0 !== FD && null !== (UD = FD.current) && void 0 !== UD && UD.contains(xD) || (0, tF.h)(xD) || JD())
      }))), [FD, JD, DD])
    }

    function Xh(DD) {
      let {
        label: JD,
        value: FD,
        onChange: kD
      } = DD;
      return (0, zD.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, zD.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: JD
        }), (0, zD.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((DD, JD) => (0, zD.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, zD.jsx)("span", {
              children: DD
            }), (0, zD.jsx)("input", {
              type: "number",
              step: "any",
              value: FD[JD],
              onChange: DD => {
                const sD = Number.parseFloat(DD.target.value);
                if (Number.isNaN(sD)) return;
                const UD = [FD[0], FD[1], FD[2]];
                UD[JD] = sD, kD(UD)
              }
            })]
          }, DD)))
        })]
      })
    }
    const wh = (0, sD.memo)((function(DD) {
        var JD, FD, kD;
        let {
          keyframe: UD,
          anchor: dD,
          hasOutgoingSegment: uD,
          onClose: pD,
          onApply: jD,
          onDelete: tD,
          onUseCurrentCamera: eD
        } = DD;
        const yD = (0, sD.useRef)(null),
          hD = Oh(yD, dD.rect),
          [rD, GD] = (0, sD.useState)((() => [UD.position[0], UD.position[1], UD.position[2]])),
          [BD, LD] = (0, sD.useState)((() => [UD.direction[0], UD.direction[1], UD.direction[2]])),
          [SD, fD] = (0, sD.useState)((() => UD.easing));
        (0, sD.useEffect)((() => {
          GD([UD.position[0], UD.position[1], UD.position[2]]), LD([UD.direction[0], UD.direction[1], UD.direction[2]]), fD(UD.easing)
        }), [UD]), Qh(yD, pD);
        const nD = (0, sD.useCallback)((() => {
            jD({
              Yj: UD.Yj,
              position: rD,
              direction: BD,
              easing: SD
            }), pD()
          }), [BD, SD, UD.Yj, jD, pD, rD]),
          qD = (0, sD.useCallback)((() => {
            tD(UD.Yj), pD()
          }), [UD.Yj, tD, pD]),
          ID = (0, sD.useCallback)((() => {
            const DD = eD();
            DD && (GD([DD.position[0], DD.position[1], DD.position[2]]), LD([DD.direction[0], DD.direction[1], DD.direction[2]]))
          }), [eD]),
          cD = lh(dD.rect);
        return (0, zD.jsxs)(Cs.e, {
          level: 3,
          ref: yD,
          className: xD()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (JD = null === hD || void 0 === hD ? void 0 : hD.placeBelow) && void 0 !== JD && JD,
            Positioned: null !== hD
          }),
          style: {
            left: `${null!==(FD=null===hD||void 0===hD?void 0:hD.left)&&void 0!==FD?FD:cD.left}px`,
            top: `${null!==(kD=null===hD||void 0===hD?void 0:hD.top)&&void 0!==kD?kD:cD.top}px`
          },
          onPointerDown: DD => {
            DD.stopPropagation()
          },
          children: [(0, zD.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, zD.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, zD.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", dD.Yj]
            })]
          }), (0, zD.jsx)(Xh, {
            label: "Position",
            value: rD,
            onChange: GD
          }), (0, zD.jsx)(Xh, {
            label: "Direction",
            value: BD,
            onChange: LD
          }), uD && (0, zD.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, zD.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, zD.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: Mh.map((DD => {
                const JD = (FD = SD, kD = DD.easing, FD[0] === kD[0] && FD[1] === kD[1] && FD[2] === kD[2] && FD[3] === kD[3]);
                var FD, kD;
                return (0, zD.jsx)(Vs.X, {
                  className: xD()("ReplayKeyframePopoverPreset", {
                    Active: JD
                  }),
                  onClick: () => {
                    fD(DD.easing)
                  },
                  children: DD.label
                }, DD.label)
              }))
            }), (0, zD.jsx)(vh, {
              value: SD,
              onChange: fD
            })]
          }), (0, zD.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, zD.jsx)(Vs.h, {
              className: "ReplayViewerCompactButton",
              onClick: ID,
              children: "Use current view"
            }), (0, zD.jsx)(Vs.q, {
              className: "ReplayViewerCompactButton",
              onClick: nD,
              children: "Apply"
            }), (0, zD.jsx)(Vs.S, {
              className: "ReplayViewerCompactButton",
              onClick: qD,
              children: "Delete"
            })]
          })]
        })
      })),
      Wh = (0, sD.memo)((function(DD) {
        var JD, FD, kD;
        let {
          anchor: UD,
          hasPlaybackMark: dD,
          onClose: uD,
          onMark: pD,
          onZoom: jD,
          onCrop: tD,
          onDeleteKeyframes: eD,
          onClearMark: yD
        } = DD;
        const hD = (0, sD.useRef)(null),
          rD = Oh(hD, UD.rect),
          GD = lh(UD.rect),
          BD = {
            startTick: UD.startTick,
            endTick: UD.endTick
          },
          LD = UD.endTick > UD.startTick;
        return Qh(hD, uD), (0, zD.jsx)(Cs.e, {
          level: 3,
          ref: hD,
          className: xD()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (JD = null === rD || void 0 === rD ? void 0 : rD.placeBelow) && void 0 !== JD && JD,
            Positioned: null !== rD
          }),
          style: {
            left: `${null!==(FD=null===rD||void 0===rD?void 0:rD.left)&&void 0!==FD?FD:GD.left}px`,
            top: `${null!==(kD=null===rD||void 0===rD?void 0:rD.top)&&void 0!==kD?kD:GD.top}px`
          },
          onPointerDown: DD => {
            DD.stopPropagation()
          },
          children: (0, zD.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, zD.jsx)(Vs.q, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                pD(BD)
              },
              disabled: !LD,
              children: (0, zD.jsx)("span", {
                children: " Play range "
              })
            }), (0, zD.jsx)(Vs.h, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                jD(BD)
              },
              children: (0, zD.jsx)("span", {
                children: " Zoom "
              })
            }), (0, zD.jsx)(Vs.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                tD(BD)
              },
              disabled: !LD,
              children: (0, zD.jsx)("span", {
                children: " Crop "
              })
            }), (0, zD.jsx)(Vs.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                eD(BD)
              },
              children: (0, zD.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), dD && (0, zD.jsx)(Vs.X, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                yD()
              },
              children: (0, zD.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var Ah = FD(4850);

    function Dr(DD) {
      DD.stopPropagation()
    }

    function Jr(DD) {
      let {
        cluster: JD,
        tt: FD,
        onSeek: kD
      } = DD;
      const [sD] = JD.markers, UD = JD.markers.length, xD = JD.markers.every((DD => DD.tone === sD.tone));
      return (0, zD.jsx)(YD.f, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, zD.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: JD.markers.map(((DD, JD) => (0, zD.jsxs)("div", {
            children: [(0, zD.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: bh(DD.Yj, FD)
            }), " ", DD.label]
          }, JD)))
        }),
        children: (0, zD.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": xD ? sD.tone : "neutral",
          style: {
            left: `${JD.left}%`
          },
          onPointerDown: Dr,
          onClick: () => {
            kD(sD.Yj)
          },
          "aria-label": 1 === UD ? sD.label : `${UD} moments, the first: ${sD.label}`,
          children: 1 === UD ? (0, zD.jsx)(MD.e, {
            name: sD.icon
          }) : UD
        })
      })
    }
    const Fr = (0, sD.memo)((function(DD) {
        let {
          moments: JD,
          viewStart: FD,
          viewEnd: kD,
          tt: UD,
          onSeekMoment: xD
        } = DD;
        const dD = (0, sD.useRef)(null),
          [uD, pD] = (0, sD.useState)({
            track: 0,
            marker: 0
          });
        (0, sD.useEffect)((() => {
          const DD = dD.current,
            JD = () => {
              pD({
                track: DD.clientWidth,
                marker: parseFloat(getComputedStyle(DD).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            FD = new ResizeObserver(JD);
          FD.observe(DD), window.addEventListener("resize", JD);
          const kD = window.matchMedia("(pointer: coarse)");
          return kD.addEventListener("change", JD), () => {
            FD.disconnect(), window.removeEventListener("resize", JD), kD.removeEventListener("change", JD)
          }
        }), []);
        const jD = (0, sD.useMemo)((() => uD.track > 0 ? function(DD, JD, FD, kD, sD) {
          const UD = [];
          for (const xD of DD) {
            const DD = Zh(xD.Yj, JD, FD),
              dD = UD[UD.length - 1];
            void 0 !== dD && (DD - dD.left) / 100 * kD < sD ? dD.markers.push(xD) : UD.push({
              left: DD,
              markers: [xD]
            })
          }
          return UD.flatMap((DD => {
            const kD = DD.markers.filter((DD => DD.Yj >= JD)),
              sD = 0 === kD.length ? -1 : Zh(kD[0].Yj, JD, FD);
            return sD >= 0 && sD <= 100 ? [{
              left: sD,
              markers: kD
            }] : []
          }))
        }(JD.markers, FD, kD, uD.track, uD.marker) : []), [JD.markers, kD, FD, uD]);
        return (0, zD.jsx)("div", {
          ref: dD,
          className: "ReplayTimelineMoments",
          children: jD.map((DD => (0, zD.jsx)(Jr, {
            cluster: DD,
            tt: UD,
            onSeek: xD
          }, DD.markers[0].Yj)))
        })
      })),
      kr = (0, sD.memo)((function(DD) {
        let {
          moments: JD
        } = DD;
        return null === JD.followed ? null : (0, zD.jsx)(Ah.c, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, zD.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: JD.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: JD.scope,
          onChange: JD.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      sr = (0, sD.memo)((function(DD) {
        var JD, FD;
        let {
          maxTick: kD,
          displayTick: UD,
          tt: dD,
          cameraKeyframes: uD,
          playbackMark: pD,
          moments: jD,
          onSeek: tD,
          onPause: eD,
          onScrubTickChange: yD,
          onMoveCameraKeyframe: hD,
          onUpdateCameraKeyframe: rD,
          onDeleteCameraKeyframe: GD,
          onUseCurrentCamera: BD,
          onMarkRange: LD,
          onCropRange: SD,
          onDeleteKeyframesInRange: fD,
          onClearMark: nD,
          zoomLevel: qD,
          onZoomLevelChange: ID
        } = DD;
        const cD = (0, sD.useRef)(null),
          CD = (0, sD.useRef)(null),
          ZD = (0, sD.useRef)(!1),
          VD = (0, sD.useRef)(!1),
          bD = (0, sD.useRef)(qD),
          TD = (0, sD.useRef)(null),
          iD = (0, sD.useRef)(null),
          mD = (0, sD.useRef)(null),
          KD = (0, sD.useRef)(null),
          [ED, YD] = (0, sD.useState)(null),
          [MD, ND] = (0, sD.useState)(UD),
          [aD, RD] = (0, sD.useState)(null),
          [HD, oD] = (0, sD.useState)(null),
          [gD, vD] = (0, sD.useState)(null),
          [PD, lD] = (0, sD.useState)(null),
          OD = (0, sD.useMemo)((() => uD.map((DD => DD.Yj))), [uD]),
          QD = null !== ED && void 0 !== ED ? ED : UD,
          {
            viewStart: XD,
            viewEnd: wD
          } = (0, sD.useMemo)((() => function(DD) {
            const JD = DD.maxTick + 1,
              FD = Math.max(1, Math.ceil(JD / DD.zoomLevel)),
              kD = Math.floor(FD / 2);
            let sD = DD.centerTick - kD;
            return sD = Math.max(0, Math.min(sD, DD.maxTick - FD + 1)), {
              viewStart: sD,
              viewEnd: Math.min(DD.maxTick, sD + FD - 1)
            }
          }({
            maxTick: kD,
            zoomLevel: qD,
            centerTick: MD
          })), [kD, qD, MD]);
        (0, sD.useEffect)((() => {
          if (null !== ED || null !== iD.current || null !== mD.current || null !== KD.current) return;
          if (ZD.current) return void(ZD.current = !1);
          if (VD.current) return void(VD.current = !1);
          const DD = bD.current !== qD;
          bD.current = qD, DD && ND(UD)
        }), [qD, UD, ED]);
        const WD = (0, sD.useCallback)((DD => {
            let JD = Ch(DD, kD);
            return pD && (JD = Math.max(pD.inTick, Math.min(JD, pD.outTick))), JD
          }), [kD, pD]),
          AD = (0, sD.useCallback)((DD => {
            var JD;
            const FD = function(DD, JD, FD, kD) {
              const sD = null !== FD && (DD < FD.inTick || DD > FD.outTick),
                UD = null !== FD && null !== kD && FD.inTick === kD.inTick && FD.outTick === kD.outTick;
              return {
                Yj: Math.max(0, DD - 3 * JD),
                clearMark: sD && UD,
                pastMark: sD && !UD
              }
            }(DD, dD, pD, null !== (JD = null === jD || void 0 === jD ? void 0 : jD.gameMark) && void 0 !== JD ? JD : null);
            FD.clearMark && nD(), FD.pastMark ? (eD(), tD(FD.Yj, {
              ignorePlaybackMark: !0
            })) : tD(FD.Yj)
          }), [null === jD || void 0 === jD ? void 0 : jD.gameMark, nD, eD, tD, pD, dD]),
          DJ = (0, sD.useCallback)(((DD, JD) => {
            const FD = WD(DD);
            tD(FD), JD && ND(FD)
          }), [WD, tD]),
          JJ = (0, sD.useCallback)(((DD, JD) => {
            const FD = WD(DD);
            YD(FD), yD(FD), DJ(FD, JD)
          }), [WD, DJ, yD]),
          FJ = (0, sD.useCallback)((() => {
            YD((DD => (null !== DD && ND(DD), null))), yD(null)
          }), [yD]),
          kJ = (0, sD.useCallback)((() => {
            vD(null), lD(null)
          }), []),
          sJ = (0, sD.useCallback)((DD => {
            const JD = cD.current;
            if (!JD) return 0;
            return Ch(Vh(mh(DD, JD), XD, wD), kD)
          }), [kD, wD, XD]),
          UJ = (0, sD.useCallback)((DD => {
            const JD = CD.current;
            if (!JD) return 0;
            return Ch(Vh(mh(DD, JD), 0, kD), kD)
          }), [kD]),
          xJ = (0, sD.useMemo)((() => {
            if (!aD) return [...OD];
            const DD = OD.filter((DD => DD !== aD.fromTick));
            return DD.push(aD.previewTick), DD.sort(((DD, JD) => DD - JD)), DD
          }), [OD, aD]),
          dJ = (0, sD.useMemo)((() => {
            var DD;
            return HD && null !== (DD = uD.find((DD => DD.Yj === HD.Yj))) && void 0 !== DD ? DD : null
          }), [uD, HD]),
          uJ = (0, sD.useMemo)((() => !!dJ && uD.some((DD => DD.Yj > dJ.Yj))), [uD, dJ]);
        (0, sD.useEffect)((() => {
          HD && !dJ && oD(null)
        }), [HD, dJ]), (0, sD.useEffect)((() => {
          if (!PD) return () => {};
          const DD = DD => {
            "Escape" === DD.key && kJ()
          };
          return window.addEventListener("keydown", DD), () => {
            window.removeEventListener("keydown", DD)
          }
        }), [kJ, PD]);
        const pJ = (0, sD.useCallback)(((DD, JD) => {
            kJ(), eD(), tD(DD, {
              ignorePlaybackMark: !0
            }), oD({
              Yj: DD,
              rect: JD.getBoundingClientRect()
            })
          }), [kJ, eD, tD]),
          zJ = (0, sD.useCallback)(((DD, JD) => FD => {
            0 === FD.button && (FD.stopPropagation(), oD(null), kJ(), eD(), TD.current = {
              fromTick: DD,
              startX: FD.clientX,
              startY: FD.clientY,
              didDrag: !1,
              track: JD
            }, RD({
              fromTick: DD,
              previewTick: DD,
              track: JD
            }), FD.currentTarget.setPointerCapture(FD.pointerId))
          }), [kJ, eD]),
          jJ = (0, sD.useCallback)((DD => {
            if (!aD) return;
            DD.stopPropagation();
            const JD = TD.current;
            if (JD && !JD.didDrag) {
              const FD = DD.clientX - JD.startX,
                kD = DD.clientY - JD.startY;
              Math.hypot(FD, kD) > 5 && (JD.didDrag = !0)
            }
            const FD = "detail" === aD.track ? sJ(DD.clientX) : UJ(DD.clientX);
            FD !== aD.previewTick && RD({
              ...aD,
              previewTick: FD
            })
          }), [aD, sJ, UJ]),
          tJ = (0, sD.useCallback)((DD => {
            if (!aD) return;
            DD.stopPropagation();
            const JD = TD.current,
              FD = "detail" === aD.track ? sJ(DD.clientX) : UJ(DD.clientX);
            JD && !JD.didDrag ? pJ(JD.fromTick, DD.currentTarget) : FD !== aD.fromTick && hD(aD.fromTick, FD), RD(null), TD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId)
          }), [aD, hD, pJ, sJ, UJ]),
          eJ = (0, sD.useCallback)((DD => {
            if (0 !== DD.button) return;
            oD(null), eD();
            const JD = sJ(DD.clientX);
            iD.current = {
              pointerId: DD.pointerId,
              startX: DD.clientX,
              startY: DD.clientY,
              startTick: JD,
              currentTick: JD,
              didSelect: !1
            }, vD(null), lD(null), DD.currentTarget.setPointerCapture(DD.pointerId)
          }), [eD, sJ]),
          yJ = (0, sD.useCallback)((DD => {
            const JD = iD.current;
            if (!JD || JD.pointerId !== DD.pointerId) return;
            const FD = sJ(DD.clientX);
            if (JD.currentTick = FD, !JD.didSelect) {
              const FD = DD.clientX - JD.startX,
                kD = DD.clientY - JD.startY;
              if (Math.hypot(FD, kD) <= 5) return;
              JD.didSelect = !0
            }
            const kD = Math.min(JD.startTick, FD),
              sD = Math.max(JD.startTick, FD);
            vD({
              startTick: kD,
              endTick: sD
            })
          }), [sJ]),
          hJ = (0, sD.useCallback)((DD => {
            const JD = iD.current;
            if (!JD || JD.pointerId !== DD.pointerId) return;
            if (iD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId), !JD.didSelect) return kJ(), void DJ(JD.startTick, !0);
            const FD = sJ(DD.clientX),
              kD = Math.min(JD.startTick, FD),
              sD = Math.max(JD.startTick, FD),
              UD = {
                startTick: kD,
                endTick: sD
              };
            vD(UD);
            const xD = cD.current;
            if (!xD) return;
            const dD = xD.getBoundingClientRect(),
              uD = Zh(kD, XD, wD) / 100,
              pD = Zh(sD, XD, wD) / 100,
              zD = dD.left + uD * dD.width,
              jD = dD.left + pD * dD.width;
            lD({
              ...UD,
              rect: new DOMRect(zD, dD.top, Math.max(jD - zD, 1), dD.height)
            })
          }), [kJ, DJ, sJ, wD, XD]),
          rJ = (0, sD.useCallback)((DD => JD => {
            if (0 !== JD.button) return;
            JD.stopPropagation(), oD(null), kJ(), eD(), mD.current = {
              pointerId: JD.pointerId,
              track: DD
            }, JD.currentTarget.setPointerCapture(JD.pointerId);
            const FD = "detail" === DD ? sJ(JD.clientX) : UJ(JD.clientX);
            JJ(FD, !1)
          }), [kJ, eD, JJ, sJ, UJ]),
          GJ = (0, sD.useCallback)((DD => {
            const JD = mD.current;
            if (!JD || JD.pointerId !== DD.pointerId) return;
            DD.stopPropagation();
            const FD = "detail" === JD.track ? sJ(DD.clientX) : UJ(DD.clientX);
            JJ(FD, !1)
          }), [JJ, sJ, UJ]),
          BJ = (0, sD.useCallback)((DD => {
            const JD = mD.current;
            JD && JD.pointerId === DD.pointerId && (DD.stopPropagation(), mD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId), FJ())
          }), [FJ]),
          LJ = (0, sD.useCallback)((DD => {
            0 === DD.button && (kJ(), eD(), KD.current = {
              pointerId: DD.pointerId
            }, DD.currentTarget.setPointerCapture(DD.pointerId), JJ(UJ(DD.clientX), !0))
          }), [kJ, eD, JJ, UJ]),
          SJ = (0, sD.useCallback)((DD => {
            const JD = KD.current;
            JD && JD.pointerId === DD.pointerId && JJ(UJ(DD.clientX), !0)
          }), [JJ, UJ]),
          fJ = (0, sD.useCallback)((DD => {
            const JD = KD.current;
            JD && JD.pointerId === DD.pointerId && (KD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId), FJ())
          }), [FJ]),
          nJ = (0, sD.useCallback)((DD => {
            const JD = Math.max(1, DD.endTick - DD.startTick + 1),
              FD = kD + 1,
              sD = FD / JD,
              UD = Math.max(1, Math.ceil(FD / sD)),
              xD = DD.startTick + Math.floor((UD - 1) / 2);
            VD.current = !0, bD.current = sD, ND(Ch(xD, kD)), ID(sD), kJ()
          }), [kJ, kD, ID]),
          qJ = (0, sD.useCallback)((DD => {
            LD(DD), kJ()
          }), [kJ, LD]),
          IJ = (0, sD.useCallback)((DD => {
            SD(DD), kJ()
          }), [kJ, SD]),
          cJ = (0, sD.useCallback)((DD => {
            fD(DD), kJ()
          }), [kJ, fD]),
          CJ = (0, sD.useCallback)((() => {
            nD(), kJ()
          }), [kJ, nD]);
        (0, sD.useEffect)((() => {
          const DD = cD.current;
          if (!DD) return () => {};
          const JD = JD => {
            JD.preventDefault();
            const FD = Ch(Vh(mh(JD.clientX, DD), XD, wD), kD),
              sD = JD.deltaY < 0 ? "in" : "out",
              UD = ih(qD, sD);
            UD !== qD && (ZD.current = !0, ND(FD), ID(UD))
          };
          return DD.addEventListener("wheel", JD, {
            passive: !1
          }), () => {
            DD.removeEventListener("wheel", JD)
          }
        }), [kD, ID, wD, XD, qD]);
        const ZJ = Zh(QD, XD, wD),
          VJ = Kh(QD, kD),
          bJ = Kh(XD, kD),
          TJ = kD > 0 ? Kh(wD, kD) : 100,
          iJ = null !== pD,
          mJ = null !== (JD = null === pD || void 0 === pD ? void 0 : pD.inTick) && void 0 !== JD ? JD : 0,
          KJ = null !== (FD = null === pD || void 0 === pD ? void 0 : pD.outTick) && void 0 !== FD ? FD : kD,
          EJ = Kh(mJ, kD),
          YJ = Math.max(Kh(KJ, kD) - EJ, 0),
          MJ = Zh(Math.max(mJ, XD), XD, wD),
          NJ = Zh(Math.min(KJ, wD), XD, wD),
          aJ = Math.max(NJ - MJ, 0),
          RJ = iJ && KJ >= XD && mJ <= wD,
          HJ = Zh(mJ, XD, wD),
          oJ = Zh(KJ, XD, wD),
          gJ = iJ && mJ >= XD && mJ <= wD,
          vJ = iJ && KJ >= XD && KJ <= wD,
          PJ = Kh(mJ, kD),
          lJ = Kh(KJ, kD),
          OJ = null !== gD && void 0 !== gD ? gD : PD ? {
            startTick: PD.startTick,
            endTick: PD.endTick
          } : null,
          QJ = OJ ? Zh(Math.max(OJ.startTick, XD), XD, wD) : 0,
          XJ = OJ ? Zh(Math.min(OJ.endTick, wD), XD, wD) : 0,
          wJ = Math.max(XJ - QJ, 0),
          WJ = null !== OJ && OJ.endTick >= XD && OJ.startTick <= wD,
          AJ = (0, sD.useMemo)((() => Eh(0, kD, dD)), [kD, dD]),
          DF = (0, sD.useMemo)((() => Eh(XD, wD, dD)), [XD, wD, dD]),
          JF = (0, sD.useMemo)((() => xJ.filter((DD => DD >= XD && DD <= wD))), [xJ, wD, XD]),
          FF = (0, sD.useCallback)(((DD, JD, FD) => {
            const sD = "detail" === JD ? Zh(DD, XD, wD) : Kh(DD, kD),
              UD = null !== aD && FD === aD.fromTick,
              dD = null !== HD && HD.Yj === FD;
            return (0, zD.jsx)("button", {
              type: "button",
              className: xD()("ReplayTimelineCameraKeyframeMarker", "detail" === JD ? "Detail" : "Overview", {
                Dragging: UD,
                Selected: dD
              }),
              style: {
                left: `${sD}%`
              },
              onPointerDown: zJ(FD, JD),
              onPointerMove: jJ,
              onPointerUp: tJ,
              onPointerCancel: tJ,
              "aria-label": `Camera keyframe at tick ${FD}`
            }, `cam-${JD}-${FD}`)
          }), [zJ, HD, tJ, aD, kD, jJ, wD, XD]),
          kF = (0, sD.useCallback)((DD => aD && DD === aD.previewTick ? aD.fromTick : DD), [aD]);
        return kD <= 0 ? null : (0, zD.jsxs)("div", {
          className: "ReplayTimeline",
          children: [HD && dJ && (0, Dd.createPortal)((0, zD.jsx)(wh, {
            keyframe: dJ,
            anchor: HD,
            hasOutgoingSegment: uJ,
            onClose: () => {
              oD(null)
            },
            onApply: rD,
            onDelete: GD,
            onUseCurrentCamera: BD
          }), document.body), PD && (0, Dd.createPortal)((0, zD.jsx)(Wh, {
            anchor: PD,
            hasPlaybackMark: iJ,
            onClose: kJ,
            onMark: qJ,
            onZoom: nJ,
            onCrop: IJ,
            onDeleteKeyframes: cJ,
            onClearMark: CJ
          }), document.body), (0, zD.jsxs)("div", {
            className: xD()("ReplayTimelineOverviewSection", {
              Hidden: qD <= 1
            }),
            children: [(0, zD.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, zD.jsxs)("div", {
              ref: CD,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: LJ,
              onPointerMove: SJ,
              onPointerUp: fJ,
              onPointerCancel: fJ,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": kD,
              "aria-valuenow": QD,
              tabIndex: 0,
              children: [AJ.map((DD => {
                const JD = Kh(DD, kD);
                return (0, zD.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${JD}%`
                  }
                }, DD)
              })), iJ && (0, zD.jsxs)(zD.Fragment, {
                children: [(0, zD.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${EJ}%`,
                    width: `${YJ}%`
                  }
                }), (0, zD.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${PJ}%`
                  },
                  "aria-hidden": !0
                }), (0, zD.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${lJ}%`
                  },
                  "aria-hidden": !0
                })]
              }), xJ.map((DD => FF(DD, "overview", kF(DD)))), (0, zD.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${bJ}%`,
                  width: `${Math.max(TJ-bJ,.5)}%`
                }
              }), (0, zD.jsx)("button", {
                type: "button",
                className: xD()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== ED
                }),
                style: {
                  left: `${VJ}%`
                },
                onPointerDown: rJ("overview"),
                onPointerMove: GJ,
                onPointerUp: BJ,
                onPointerCancel: BJ,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, zD.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, zD.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, zD.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), jD && (0, zD.jsx)(kr, {
                moments: jD
              }), (0, zD.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [bh(XD, dD), " \u2013 ", bh(wD, dD), qD > 1 && (0, zD.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: Th(qD)
                })]
              })]
            }), (0, zD.jsxs)("div", {
              ref: cD,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: eJ,
              onPointerMove: yJ,
              onPointerUp: hJ,
              onPointerCancel: hJ,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": XD,
              "aria-valuemax": wD,
              "aria-valuenow": QD,
              tabIndex: 0,
              children: [DF.map((DD => {
                const JD = Zh(DD, XD, wD);
                return (0, zD.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${JD}%`
                  }
                }, DD)
              })), RJ && (0, zD.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${MJ}%`,
                  width: `${aJ}%`
                }
              }), gJ && (0, zD.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${HJ}%`
                },
                "aria-label": `Play range start at tick ${mJ}`
              }), vJ && (0, zD.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${oJ}%`
                },
                "aria-label": `Play range end at tick ${KJ}`
              }), WJ && OJ && (0, zD.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${QJ}%`,
                  width: `${wJ}%`
                }
              }), jD && (0, zD.jsx)(Fr, {
                moments: jD,
                viewStart: XD,
                viewEnd: wD,
                tt: dD,
                onSeekMoment: AD
              }), JF.map((DD => FF(DD, "detail", kF(DD)))), (0, zD.jsx)("button", {
                type: "button",
                className: xD()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== ED
                }),
                style: {
                  left: `${ZJ}%`
                },
                onPointerDown: rJ("detail"),
                onPointerMove: GJ,
                onPointerUp: BJ,
                onPointerCancel: BJ,
                "aria-label": "Scrub playhead"
              })]
            }), (0, zD.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, zD.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var Ur = FD(39029);
    const xr = (0, sD.memo)((function(DD) {
      let {
        enabled: JD
      } = DD;
      const FD = (0, sD.useRef)(!1),
        kD = (0, sD.useRef)(null),
        [UD, dD] = (0, sD.useState)(!1),
        uD = (0, sD.useCallback)((DD => {
          JD && 0 === DD.button && (FD.current = !0, dD(!0), kD.current = {
            x: DD.clientX,
            y: DD.clientY
          }, DD.currentTarget.setPointerCapture(DD.pointerId))
        }), [JD]),
        pD = (0, sD.useCallback)((DD => {
          if (!JD || !FD.current || !kD.current) return;
          const sD = DD.clientX - kD.current.x,
            UD = DD.clientY - kD.current.y;
          kD.current = {
            x: DD.clientX,
            y: DD.clientY
          }, yD.gameBridge.send("dragReplayCamera", {
            dx: sD,
            dy: UD
          })
        }), [JD]),
        jD = (0, sD.useCallback)((DD => {
          FD.current && (FD.current = !1, dD(!1), kD.current = null, DD.currentTarget.releasePointerCapture(DD.pointerId))
        }), []);
      return JD ? (0, zD.jsx)("div", {
        className: xD()("ReplayViewerCameraDragSurface", {
          Dragging: UD
        }),
        onPointerDown: uD,
        onPointerMove: pD,
        onPointerUp: jD,
        onPointerCancel: jD,
        "aria-hidden": !0
      }) : null
    }));
    var dr = FD(6956),
      ur = FD(6951),
      pr = FD(6565);
    const zr = (0, sD.memo)((function(DD) {
        var JD, FD, kD;
        let {
          anchorRect: UD,
          anchorRef: dD,
          onClose: pD
        } = DD;
        const jD = (0, sD.useRef)(null),
          tD = Oh(jD, UD),
          [eD, yD] = (0, sD.useState)(ur.c),
          hD = (0, sD.useMemo)((() => Object.values(eD).every((DD => DD))), [eD]);
        (0, uD.f)("replayViewer|uiVisibilityChanged", (() => {
          yD((0, ur.c)())
        })), Qh(jD, pD, dD);
        const rD = (0, sD.useCallback)(((DD, JD) => {
            (0, ur.f)(DD, JD), yD((0, ur.c)())
          }), []),
          GD = (0, sD.useCallback)((DD => {
            for (const {
                group: JD
              }
              of dr.f)(0, ur.f)(JD, DD);
            yD((0, ur.c)())
          }), []),
          BD = lh(UD);
        return (0, Dd.createPortal)((0, zD.jsxs)(Cs.e, {
          level: 3,
          ref: jD,
          className: xD()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (JD = null === tD || void 0 === tD ? void 0 : tD.placeBelow) && void 0 !== JD && JD,
            Positioned: null !== tD
          }),
          style: {
            left: `${null!==(FD=null===tD||void 0===tD?void 0:tD.left)&&void 0!==FD?FD:BD.left}px`,
            top: `${null!==(kD=null===tD||void 0===tD?void 0:tD.top)&&void 0!==kD?kD:BD.top}px`
          },
          onPointerDown: DD => {
            DD.stopPropagation()
          },
          children: [(0, zD.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, zD.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, zD.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, zD.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, zD.jsx)(pr.d, {
                checked: hD,
                onChange: DD => {
                  GD(DD.target.checked)
                }
              }), (0, zD.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), dr.f.map((DD => {
              let {
                group: JD,
                label: FD
              } = DD;
              return (0, zD.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, zD.jsx)(pr.d, {
                  checked: eD[JD],
                  onChange: DD => {
                    rD(JD, DD.target.checked)
                  }
                }), (0, zD.jsx)("span", {
                  children: FD
                })]
              }, JD)
            }))]
          })]
        }), document.body)
      })),
      jr = (0, sD.memo)((function(DD) {
        let {
          disabled: JD
        } = DD;
        const FD = (0, sD.useRef)(null),
          [kD, UD] = (0, sD.useState)(!1),
          [xD, dD] = (0, sD.useState)(null),
          uD = (0, sD.useCallback)((() => {
            FD.current && (dD(FD.current.getBoundingClientRect()), UD((DD => !DD)))
          }), []),
          pD = (0, sD.useCallback)((() => {
            UD(!1)
          }), []);
        return (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsx)("div", {
            ref: FD,
            children: (0, zD.jsx)(Vs.h, {
              className: "ReplayViewerActionButton",
              onClick: uD,
              disabled: JD,
              children: (0, zD.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), kD && xD && (0, zD.jsx)(zr, {
            anchorRect: xD,
            anchorRef: FD,
            onClose: pD
          })]
        })
      })),
      tr = ["freeCamUp", "freeCamDown"];

    function er(DD, JD) {
      yD.gameBridge.send("holdReplayFreecamVertical", {
        action: DD,
        held: JD
      })
    }
    const yr = (0, sD.memo)((function() {
      (0, sD.useEffect)((() => () => {
        ! function() {
          yD.gameBridge.send("moveReplayFreecam", null);
          for (const DD of tr) er(DD, !1)
        }()
      }), []);
      const DD = (0, sD.useCallback)((DD => {
          yD.gameBridge.send("moveReplayFreecam", DD)
        }), []),
        JD = (0, sD.useCallback)((DD => ({
          onTouchStart: JD => {
            JD.preventDefault(), JD.stopPropagation(), er(DD, !0)
          },
          onTouchEnd: JD => {
            JD.preventDefault(), JD.stopPropagation(), er(DD, !1)
          },
          onTouchCancel: JD => {
            JD.preventDefault(), JD.stopPropagation(), er(DD, !1)
          }
        })), []);
      return (0, zD.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, zD.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, zD.jsx)(rk, {
            onMove: DD,
            mode: "pinned"
          })
        }), (0, zD.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, zD.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...JD("freeCamUp"),
            children: (0, zD.jsx)(MD.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, zD.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...JD("freeCamDown"),
            children: (0, zD.jsx)(MD.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var hr = FD(5864),
      rr = FD(39057),
      Gr = FD(39026),
      Br = FD(39040),
      Lr = FD(39050);
    const Sr = [],
      fr = (0, sD.memo)((function() {
        const DD = (0, mJ.n)(),
          {
            gameState: JD
          } = (0, SD.p)(["gameState"]),
          FD = "inGame" === JD;
        return (0, QD.e)("replayViewerRequested", (DD => {
          (0, mJ.j)("toggle" === DD ? !(0, mJ.f)() : "open" === DD)
        })), (0, sD.useEffect)((() => {
          if (!FD) return;
          const DD = (0, Ih.l)();
          (0, qh.h)().then((JD => null !== JD ? ((0, mJ.j)(!0), (0, Ur.e)(JD.bytes, JD.source)) : null === DD ? void 0 : (0, Gr.g)(DD))).catch((DD => {
            (0, mJ.j)(!0), (0, rr.h)(DD)
          }))
        }), [FD]), DD ? (0, zD.jsx)(nr, {}) : null
      })),
      nr = (0, sD.memo)((function() {
        var DD, JD, FD, kD, UD, dD, uD, pD, jD, tD, eD, hD, rD;
        const GD = sD.useRef(null),
          [BD, LD] = (0, sD.useState)(1),
          [fD, nD] = (0, sD.useState)(null),
          [qD, ID] = (0, sD.useState)(!1),
          {
            isTouchScreen: cD
          } = (0, SD.p)(["isTouchScreen"]),
          CD = (0, QD.l)("replay"),
          ZD = (0, QD.l)("replayEdits"),
          VD = null !== CD,
          bD = null !== (DD = null === CD || void 0 === CD ? void 0 : CD.Yj) && void 0 !== DD ? DD : 0,
          TD = null !== (JD = null === CD || void 0 === CD ? void 0 : CD.totalTicks) && void 0 !== JD ? JD : 0,
          iD = Math.max(0, TD - 1),
          mD = null !== (FD = null === CD || void 0 === CD ? void 0 : CD.playing) && void 0 !== FD && FD,
          KD = null !== (kD = null === CD || void 0 === CD ? void 0 : CD.speed) && void 0 !== kD ? kD : 1,
          ED = null !== (UD = null === CD || void 0 === CD ? void 0 : CD.tt) && void 0 !== UD ? UD : 20,
          ND = null !== fD && void 0 !== fD ? fD : bD,
          aD = null !== (dD = null === CD || void 0 === CD ? void 0 : CD.freecam) && void 0 !== dD && dD,
          RD = null !== (uD = null === CD || void 0 === CD ? void 0 : CD.cameraMode) && void 0 !== uD ? uD : "recording",
          HD = null !== (pD = null === ZD || void 0 === ZD ? void 0 : ZD.cameraKeyframes) && void 0 !== pD ? pD : Sr,
          oD = null !== (jD = null === ZD || void 0 === ZD ? void 0 : ZD.playbackMark) && void 0 !== jD ? jD : null,
          gD = (0, Ur.i)(null !== (tD = null === CD || void 0 === CD ? void 0 : CD.id) && void 0 !== tD ? tD : null),
          vD = null !== (eD = null === ZD || void 0 === ZD ? void 0 : ZD.fileName) && void 0 !== eD ? eD : null,
          PD = null !== (hD = null === ZD || void 0 === ZD ? void 0 : ZD.unsavedChanges) && void 0 !== hD && hD,
          lD = null !== (rD = null === ZD || void 0 === ZD ? void 0 : ZD.suggestSaveAs) && void 0 !== rD && rD,
          OD = (0, QD.l)("replayVideoExporting"),
          XD = !OD && VD && ("freecam" === RD || ("recording" === RD || "keyframe" === RD) && !mD),
          wD = cD && VD && "freecam" === RD && !OD && !qD;
        (0, uF.b)(!0, !0, "ReplayViewerOverlay"), (0, sD.useEffect)((() => {
          yD.gameBridge.send("syncReplayCameraMode", null)
        }), [aD]);
        const WD = (0, sD.useCallback)(((DD, JD) => {
            yD.gameBridge.send("seekReplay", {
              Yj: DD,
              ignorePlaybackMark: null === JD || void 0 === JD ? void 0 : JD.ignorePlaybackMark
            })
          }), []),
          AD = (0, sD.useCallback)((() => {
            yD.gameBridge.send("setReplayPlaying", !1)
          }), []),
          DJ = (0, sD.useCallback)(((DD, JD) => {
            yD.gameBridge.send("moveReplayCameraKeyframe", {
              from: DD,
              to: JD
            })
          }), []),
          JJ = (0, sD.useCallback)((DD => {
            yD.gameBridge.send("setReplayCameraKeyframe", DD)
          }), []),
          FJ = (0, sD.useCallback)((DD => {
            yD.gameBridge.send("deleteReplayCameraKeyframes", {
              start: DD,
              end: DD
            })
          }), []),
          kJ = (0, sD.useCallback)((DD => {
            yD.gameBridge.send("deleteReplayCameraKeyframes", {
              start: DD.startTick,
              end: DD.endTick
            })
          }), []),
          sJ = (0, sD.useCallback)((() => yD.gameBridge.lookup("replayCamera", null)), []),
          UJ = (0, sD.useCallback)((DD => {
            nD(DD)
          }), []),
          xJ = (0, sD.useCallback)((DD => {
            yD.gameBridge.send("setReplayPlaybackMark", {
              inTick: DD.startTick,
              outTick: DD.endTick
            })
          }), []),
          dJ = (0, sD.useCallback)((() => {
            yD.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          uJ = (0, sD.useCallback)((DD => {
            const JD = yD.gameBridge.latest("replay");
            if (null === JD || DD.endTick <= DD.startTick) return;
            const FD = DD.startTick,
              kD = DD.endTick;
            Kk.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              destructive: !0,
              cancelText: "Cancel"
            }).getResult().then((DD => {
              var sD;
              if (!0 !== DD) return;
              if ((null === (sD = yD.gameBridge.latest("replay")) || void 0 === sD ? void 0 : sD.id) !== JD.id) return;
              yD.gameBridge.send("cropReplay", {
                start: FD,
                end: kD
              }) && ((0, Ur.c)(JD.id, FD, kD), nD(null), LD(1))
            }))
          }), []),
          pJ = (0, sD.useCallback)(((DD, JD) => {
            LD(1), nD(null), (0, Ur.e)(DD, JD).catch(rr.h)
          }), []),
          zJ = (0, sD.useCallback)(((DD, JD) => {
            (0, Br.d)().then((FD => {
              FD && pJ(DD, JD)
            }))
          }), [pJ]),
          jJ = (0, sD.useCallback)((DD => {
            var JD;
            const FD = null === (JD = DD.target.files) || void 0 === JD ? void 0 : JD[0];
            if (DD.target.value = "", !FD) return;
            const kD = new FileReader;
            kD.onload = () => {
              zJ(new Uint8Array(kD.result), {
                fileName: FD.name
              })
            }, kD.onerror = () => {
              (0, rr.h)(kD.error)
            }, kD.readAsArrayBuffer(FD)
          }), [zJ]),
          tJ = (0, sD.useCallback)((() => {
            const DD = () => {
              null !== GD.current && (0, hr.e)(GD.current)
            };
            rh() ? async function() {
              try {
                const [DD] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [hh]
                }), JD = await DD.getFile();
                return {
                  handle: DD,
                  bytes: new Uint8Array(await JD.arrayBuffer())
                }
              } catch (DD) {
                if (Gh(DD)) return null;
                throw DD
              }
            }().then((DD => {
              DD && zJ(DD.bytes, {
                fileHandle: DD.handle
              })
            })).catch((JD => {
              console.error(JD), Kk.NotificationProvider.showPromptPopup({
                title: rr.e,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((JD => {
                !0 === JD && DD()
              }))
            })): DD()
          }), [zJ]),
          eJ = (0, sD.useCallback)((async function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let JD;
            try {
              JD = await nh(DD, {
                files: (0, Et.c)(),
                pickerSupported: rh,
                chooseFile: Bh,
                write: Lh,
                downloadSupported: Mt.m,
                download: Mt.n,
                onFallback: console.error
              })
            } catch (FD) {
              return void(0, rr.i)("Failed to save recording", FD)
            }
            "written" !== JD && "downloaded" !== JD || (() => {
              const DD = Kk.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                DD.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          yJ = (0, sD.useCallback)((DD => {
            yD.gameBridge.send("replayAction", DD)
          }), []),
          hJ = (0, sD.useCallback)((DD => {
            LD((JD => ih(JD, DD)))
          }), []),
          rJ = (0, sD.useCallback)((DD => {
            if (!yD.gameBridge.latest("replayVideoExporting")) switch (DD) {
              case "replayLoad":
                tJ();
                break;
              case "replaySave":
                eJ(!1);
                break;
              case "replaySaveAs":
                eJ(!0);
                break;
              case "replayTimelineZoomIn":
                hJ("in");
                break;
              case "replayTimelineZoomOut":
                hJ("out")
            }
          }), [tJ, eJ, hJ]);
        (0, QD.e)("replayUiActionRequested", rJ);
        const GJ = (0, sD.useCallback)((DD => {
            yD.gameBridge.send("setReplayCameraMode", DD)
          }), []),
          BJ = VD ? Vs.h : Vs.q,
          LJ = PD && !lD ? Vs.q : Vs.h,
          SJ = PD && lD ? Vs.q : Vs.h;
        return (0, zD.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, zD.jsx)(xr, {
            enabled: XD
          }), wD && (0, zD.jsx)(yr, {}), (0, zD.jsx)("input", {
            ref: GD,
            type: "file",
            accept: Mt.e,
            className: "ReplayViewerFileInput",
            onChange: jJ
          }), (0, zD.jsxs)("div", {
            className: xD()("ReplayViewerBar", {
              Collapsed: qD
            }),
            children: [(0, zD.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                qD ? ID(!1) : VD ? ID(!0) : (0, mJ.e)()
              },
              "aria-expanded": !qD,
              "aria-label": qD ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, zD.jsx)(MD.e, {
                name: qD ? "angle-up" : "angle-down"
              })
            }), !qD && (0, zD.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [VD && TD > 0 && (0, zD.jsx)(sr, {
                maxTick: iD,
                displayTick: ND,
                tt: ED,
                cameraKeyframes: HD,
                playbackMark: oD,
                moments: gD,
                onSeek: WD,
                onPause: AD,
                onScrubTickChange: UJ,
                onMoveCameraKeyframe: DJ,
                onUpdateCameraKeyframe: JJ,
                onDeleteCameraKeyframe: FJ,
                onUseCurrentCamera: sJ,
                onMarkRange: xJ,
                onCropRange: uJ,
                onDeleteKeyframesInRange: kJ,
                onClearMark: dJ,
                zoomLevel: BD,
                onZoomLevelChange: LD
              }, iD), (0, zD.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, zD.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, zD.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [VD && (0, zD.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== vD && void 0 !== vD ? vD : "Unsaved recording", PD ? " *" : ""]
                    }), (0, zD.jsxs)(BJ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        rJ("replayLoad")
                      },
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, zD.jsxs)(Vs.h, {
                      className: "ReplayViewerActionButton",
                      onClick: mJ.e,
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, zD.jsxs)(LJ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        rJ("replaySave")
                      },
                      disabled: !VD,
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, zD.jsxs)(Vs.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        yD.gameBridge.send("leaveGame", {
                          reloadPath: (0, Lr.e)()
                        })
                      },
                      disabled: !VD,
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, zD.jsxs)(SJ, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        rJ("replaySaveAs")
                      },
                      disabled: !VD,
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, zD.jsxs)(Vs.h, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        yD.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !VD || 0 === TD || OD,
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, zD.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, zD.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, zD.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, zD.jsx)(pt.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, zD.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, zD.jsx)(YD.f, {
                        tooltipInner: (0, zD.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, zD.jsxs)(Vs.X, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === RD,
                          onClick: () => {
                            GJ("recording")
                          },
                          disabled: !VD,
                          children: ["Recorded ", (0, zD.jsx)(MD.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, zD.jsx)(YD.f, {
                        tooltipInner: (0, zD.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, zD.jsxs)(Vs.X, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === RD,
                          onClick: () => {
                            GJ("freecam")
                          },
                          disabled: !VD,
                          children: ["Free ", (0, zD.jsx)(MD.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, zD.jsx)(YD.f, {
                        tooltipInner: (0, zD.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, zD.jsxs)(Vs.X, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === RD,
                          onClick: () => {
                            GJ("keyframe")
                          },
                          disabled: !VD,
                          children: ["Preview ", (0, zD.jsx)(MD.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, zD.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, zD.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, zD.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, zD.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: bh(ND, ED)
                      }), (0, zD.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, zD.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: bh(iD, ED)
                      })]
                    }), (0, zD.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", ND, " / ", iD]
                    })]
                  }), (0, zD.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, zD.jsxs)(Vs.h, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        yJ("replaySkipBack")
                      },
                      disabled: !VD,
                      children: [(0, zD.jsxs)("span", {
                        children: [" ", (0, zD.jsx)(MD.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, zD.jsx)(pt.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, zD.jsxs)(Vs.q, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        yD.gameBridge.send("setReplayPlaying", !mD)
                      },
                      disabled: !VD,
                      children: [(0, zD.jsxs)("span", {
                        children: [" ", mD ? (0, zD.jsx)(MD.e, {
                          name: "pause"
                        }) : (0, zD.jsx)(MD.e, {
                          name: "play"
                        }), " "]
                      }), (0, zD.jsx)(pt.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, zD.jsxs)(Vs.h, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        yJ("replaySkipForward")
                      },
                      disabled: !VD,
                      children: [(0, zD.jsxs)("span", {
                        children: [" ", (0, zD.jsx)(MD.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, zD.jsx)(pt.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, zD.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, zD.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, zD.jsxs)(Vs.q, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        yJ("replayRecordKeyframe")
                      },
                      disabled: !VD,
                      children: [(0, zD.jsx)(pt.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, zD.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, zD.jsx)(jr, {
                      disabled: !VD
                    }), oD && (0, zD.jsx)(Vs.X, {
                      className: "ReplayViewerActionButton",
                      onClick: dJ,
                      disabled: !VD,
                      children: (0, zD.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, zD.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, zD.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, zD.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, zD.jsx)(Vs.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          yJ("replaySpeedDown")
                        },
                        disabled: !VD || (0, Yt.f)(KD),
                        children: (0, zD.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, zD.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [KD, "\xd7"]
                      }), (0, zD.jsx)(Vs.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          yJ("replaySpeedUp")
                        },
                        disabled: !VD || (0, Yt.d)(KD),
                        children: (0, zD.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, zD.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, zD.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, zD.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, zD.jsxs)(Vs.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          rJ("replayTimelineZoomOut")
                        },
                        disabled: !VD || BD <= ch[0],
                        children: [(0, zD.jsx)("span", {
                          children: " \u2212 "
                        }), (0, zD.jsx)(pt.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, zD.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: Th(BD)
                      }), (0, zD.jsxs)(Vs.h, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          rJ("replayTimelineZoomIn")
                        },
                        disabled: !VD || BD >= ch[ch.length - 1],
                        children: [(0, zD.jsx)("span", {
                          children: " + "
                        }), (0, zD.jsx)(pt.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, zD.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !VD && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var qr = FD(1725);

    function Ir() {
      const [, DD] = (0, sD.useState)(0);
      return (0, uD.f)("replayViewer|uiVisibilityChanged", (() => {
          DD((DD => DD + 1))
        })), (0, uD.f)("replayViewer|replayLoaded", (() => {
          DD((DD => DD + 1))
        })),
        function() {
          if (!(0, qr.h)()) return {};
          const DD = {
              [dr.b]: "true"
            },
            JD = (0, ur.c)();
          for (const {
              group: FD,
              dataAttr: kD
            }
            of dr.f) kD && !JD[FD] && (DD[kD] = "true");
          return DD
        }()
    }
    var cr = FD(38657),
      Cr = FD(11966);
    const Zr = new Set(Object.values(lD.p));

    function Vr(DD) {
      yD.gameBridge.send("pressCustomButton", {
        id: DD,
        down: !0
      }), yD.gameBridge.send("pressCustomButton", {
        id: DD,
        down: !1
      })
    }
    var br = FD(11955);
    const Tr = (0, sD.memo)((function() {
      var DD, JD, FD;
      const kD = (0, fD.n)("customButtons");
      (0, sD.useEffect)((() => kD ? (yD.gameBridge.send("bindCustomButtonKeys", kD.filter(Cr.d).map((DD => {
        let {
          id: JD,
          keycode: FD
        } = DD;
        return {
          id: JD,
          keycode: FD
        }
      }))), () => {
        yD.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [kD]);
      const UD = (0, vD.f)(),
        xD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.filter((DD => {
          return (0, Cr.d)(DD) && !(UD && (JD = DD.id, Zr.has(JD)));
          var JD
        }))) && void 0 !== DD ? DD : [],
        dD = (0, br.g)(),
        uD = null !== (JD = null === (FD = (0, yF.b)()) || void 0 === FD ? void 0 : FD.hideButtonHints) && void 0 !== JD && JD,
        pD = "customButton" !== (null === dD || void 0 === dD ? void 0 : dD.kind) || uD ? null : dD.id,
        jD = xD.length > 0,
        tD = (0, sD.useRef)(null);
      return (0, sD.useLayoutEffect)((() => {
        if (!jD) return () => {};
        const DD = tD.current,
          JD = DD.closest(".InGameUi"),
          FD = () => {
            JD.style.setProperty("--custom-buttons-top", `${DD.offsetTop}px`)
          };
        FD();
        const kD = new ResizeObserver(FD);
        return kD.observe(DD), kD.observe(DD.parentElement), () => {
          kD.disconnect(), JD.style.removeProperty("--custom-buttons-top")
        }
      }), [jD]), (0, zD.jsx)("div", {
        ref: tD,
        className: "" + ((0, pF.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: xD.map((DD => {
          var JD, FD;
          return (0, zD.jsx)(ir, {
            button: DD,
            padGlyph: DD.id === pD && null !== (JD = null === (FD = (0, wJ.g)()) || void 0 === FD ? void 0 : FD.getBoundButton("actionButton")) && void 0 !== JD ? JD : null
          }, DD.id)
        }))
      })
    }));

    function ir(DD) {
      let {
        button: JD,
        padGlyph: FD
      } = DD;
      const kD = (0, sD.useRef)(null),
        UD = () => {
          null !== kD.current && (kD.current = null, yD.gameBridge.send("pressCustomButton", {
            id: JD.id,
            down: !1
          }))
        };
      (0, sD.useEffect)((() => UD), []);
      const xD = (0, nk.d)(UD, {
          pressesOnPointerDown: !0
        }),
        dD = DD => {
          kD.current === DD.pointerId && UD()
        };
      return (0, zD.jsxs)("div", {
        className: "CustomIcon",
        ...xD,
        onLostPointerCapture: dD,
        children: [(0, zD.jsx)(oD.d, {
          icon: JD.icon,
          keyboardHint: (0, Cr.b)(JD.keycode),
          padGlyph: FD,
          onPointerDown: DD => {
            try {
              DD.currentTarget.setPointerCapture(DD.pointerId)
            } catch {
              return
            }
            null === kD.current && yD.gameBridge.send("pressCustomButton", {
              id: JD.id,
              down: !0
            }), kD.current = DD.pointerId
          },
          onPointerUp: dD,
          onPointerCancel: dD,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), JD.description && (0, zD.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: JD.description
        })]
      })
    }
    const mr = {
        [lD.p.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [lD.p.next]: "sessionBasedGame:spectatorNextPlayer",
        [lD.p.swapView]: "sessionBasedGame:spectatorSwapView",
        [lD.p.flyFree]: "sessionBasedGame:spectatorFreecam",
        [lD.p.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [lD.p.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Kr = new Set([lD.p.previous, lD.p.next, lD.p.swapView]);

    function Er(DD, JD) {
      return [...document.querySelectorAll(DD)].flatMap((DD => {
        const FD = DD.getBoundingClientRect();
        return FD.width > 0 && JD(FD) && "hidden" !== getComputedStyle(DD).visibility ? [FD] : []
      }))
    }

    function Yr(DD) {
      return null === DD.watching ? "flying" : DD.close ? "close" : "chase"
    }
    const Mr = (0, sD.memo)((function() {
        const DD = (0, fD.n)("_spectatorHud"),
          {
            t: JD
          } = (0, qD.I)();
        return DD ? (0, zD.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Yr(DD),
          children: (0, zD.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, zD.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, zD.jsx)(MD.e, {
                name: "eye"
              }), JD("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Nr = (0, sD.memo)((function() {
        const DD = (0, fD.n)("_spectatorHud"),
          JD = (0, fD.n)("customButtons"),
          {
            t: FD
          } = (0, qD.I)();
        if (!DD) return null;
        const kD = (null !== JD && void 0 !== JD ? JD : []).filter((DD => void 0 !== mr[DD.id]));
        return 0 === kD.length ? null : (0, zD.jsx)(ar, {
          children: kD.map((DD => (0, zD.jsx)(Rr, {
            button: DD,
            label: FD(mr[DD.id])
          }, DD.id)))
        })
      }));

    function ar(DD) {
      let {
        children: JD
      } = DD;
      const FD = (0, sD.useRef)(null),
        {
          isTouchScreen: kD
        } = (0, SD.p)(["isTouchScreen"]),
        UD = (0, sD.useRef)(null);
      return (0, uD.f)(hJ.d, (() => {
        var DD;
        null === (DD = UD.current) || void 0 === DD || DD.call(UD)
      })), (0, sD.useLayoutEffect)((() => {
        const DD = FD.current;
        if (!kD || !DD) return;
        const JD = () => {
          DD.style.removeProperty("translate");
          const JD = DD.getBoundingClientRect(),
            FD = Er(".JoystickBase, .TouchSprintHit", (DD => DD.left < JD.right && DD.right > JD.left && DD.bottom > JD.top)).map((DD => DD.top)),
            kD = (0, hJ.o)(JD.left, JD.right, -1 / 0);
          null !== kD && FD.push(kD);
          let sD = 0 === FD.length ? 0 : JD.bottom + 6 - Math.min(...FD);
          for (let DD = 0; sD > 0 && DD < 3; DD++) {
            const DD = JD.top - sD,
              FD = JD.bottom - sD,
              kD = Er(".Joystick.Resting .JoystickBase, .TouchSprintHit", (kD => kD.left < JD.right && kD.right > JD.left && kD.top < FD + 6 && kD.bottom > DD)).map((DD => DD.top));
            if (0 === kD.length) break;
            sD = JD.bottom + 6 - Math.min(...kD)
          }
          sD > 0 && DD.style.setProperty("translate", `0 ${-Math.ceil(sD)}px`)
        };
        UD.current = JD, JD();
        const sD = new ResizeObserver(JD);
        return sD.observe(DD), sD.observe(DD.parentElement), window.addEventListener("resize", JD), () => {
          UD.current = null, sD.disconnect(), window.removeEventListener("resize", JD), DD.style.removeProperty("translate")
        }
      }), [kD]), (0, zD.jsx)("div", {
        ref: FD,
        className: "SpectatorControlsBar",
        children: JD
      })
    }

    function Rr(DD) {
      let {
        button: JD,
        label: FD
      } = DD;
      const kD = JD.id === lD.p.playAgain,
        sD = Kr.has(JD.id),
        UD = kD ? Vs.q : Vs.h,
        dD = (0, Cr.b)(JD.keycode);
      return (0, zD.jsx)(UD, {
        className: xD()("SpectatorButton", {
          SpectatorIconButton: sD,
          SpectatorPlayAgain: kD
        }),
        onClick: () => {
          Vr(JD.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: sD ? FD : void 0,
        title: sD ? void 0 === dD ? FD : `${FD} (${dD})` : void 0,
        children: (0, zD.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, zD.jsx)(MD.e, {
            name: JD.icon
          }), !sD && (0, zD.jsxs)(zD.Fragment, {
            children: [(0, zD.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: FD
            }), (0, zD.jsx)(pt.c, {
              className: "SpectatorButtonKey",
              keyCode: JD.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var Hr = FD(42436),
      or = FD(1119);

    function gr(DD) {
      const JD = SD.e.get("clientEscMenuOptions");
      return "mouse" === DD ? JD.mouseSensitivity : (0, or.u)(JD)
    }
    const vr = (0, sD.memo)((function() {
      const DD = (0, fD.n)("_spectatorHud");
      return DD && null !== DD.watching ? (0, zD.jsx)(Pr, {}) : null
    }));

    function Pr() {
      const DD = (0, sD.useRef)(null);
      return (0, sD.useEffect)((() => {
        const JD = DD.current,
          FD = (0, GF.o)(JD);
        let kD = null;
        const sD = DD => {
            if (null !== kD && kD.pointerId !== DD.pointerId) return;
            const FD = 0 === DD.button || 2 === DD.button && "mouse" === DD.pointerType;
            if (kD = FD ? {
                pointerId: DD.pointerId,
                button: DD.button,
                x: DD.clientX,
                y: DD.clientY,
                dragging: !1,
                lastX: DD.clientX,
                lastY: DD.clientY,
                sensitivity: gr(DD.pointerType)
              } : null, null !== kD) try {
              JD.setPointerCapture(DD.pointerId)
            } catch {}
          },
          UD = (DD, JD) => {
            if (DD.dragging)(0, Hr.e)(JD.clientX - DD.lastX, JD.clientY - DD.lastY, DD.sensitivity);
            else {
              if (Math.hypot(JD.clientX - DD.x, JD.clientY - DD.y) <= 12) return;
              DD.dragging = !0
            }
            DD.lastX = JD.clientX, DD.lastY = JD.clientY
          },
          xD = DD => {
            var JD;
            (null === (JD = kD) || void 0 === JD ? void 0 : JD.pointerId) === DD.pointerId && UD(kD, DD)
          },
          dD = DD => {
            var JD;
            if ((null === (JD = kD) || void 0 === JD ? void 0 : JD.pointerId) !== DD.pointerId) return;
            const FD = kD;
            kD = null, FD.dragging ? UD(FD, DD) : FD.button === DD.button && Math.hypot(DD.clientX - FD.x, DD.clientY - FD.y) <= 12 && Vr(2 === FD.button ? lD.p.previous : lD.p.view)
          },
          uD = DD => {
            var JD;
            (null === (JD = kD) || void 0 === JD ? void 0 : JD.pointerId) === DD.pointerId && (kD = null)
          };
        return JD.addEventListener("pointerdown", sD), JD.addEventListener("pointermove", xD), JD.addEventListener("pointerup", dD), JD.addEventListener("pointercancel", uD), JD.addEventListener("lostpointercapture", uD), () => {
          FD(), JD.removeEventListener("pointerdown", sD), JD.removeEventListener("pointermove", xD), JD.removeEventListener("pointerup", dD), JD.removeEventListener("pointercancel", uD), JD.removeEventListener("lostpointercapture", uD), (0, Hr.f)()
        }
      }), []), (0, zD.jsx)("div", {
        ref: DD,
        className: "SpectatorViewCatcher"
      })
    }
    var lr = FD(4136);
    const Or = function(DD) {
        const JD = new URLSearchParams(DD).get("prepaint");
        return "zero" === JD || "near" === JD || "off" === JD ? JD : null
      }("undefined" === typeof window ? "" : window.location.search),
      Qr = (Xr = Or, wr = Jd.e.prepaint_near_v1, "off" === Xr ? null : null !== Xr && void 0 !== Xr ? Xr : "near" === wr ? "near" : null);
    var Xr, wr;

    function Wr(DD) {
      null !== Or && "off" !== Or && console.log(`[prepaint] ${DD} at ${Math.round(performance.now())} ms`)
    }
    var Ar = FD(42438),
      DG = FD(12054);

    function JG(DD) {
      return function(DD) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return DD("hidden"), () => {};
        let JD, FD = !1;
        const kD = kD => {
            FD || (FD = !0, cancelAnimationFrame(sD), clearTimeout(JD), clearTimeout(UD), DD(kD))
          },
          sD = requestAnimationFrame((() => {
            JD = setTimeout((() => {
              kD("frame")
            }), 0)
          })),
          UD = setTimeout((() => {
            kD("backstop")
          }), 1e3);
        return () => {
          FD = !0, cancelAnimationFrame(sD), clearTimeout(JD), clearTimeout(UD)
        }
      }((JD => {
        Wr(`starting what waited for the show (${JD})`), (0, Dd.unstable_batchedUpdates)(DD)
      }))
    }
    const FG = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const kG = (0, FD(4325).c)() ? (0, sD.lazy)((() => Promise.all([FD.e(250), FD.e(315), FD.e(248)]).then((() => FD(55406))))) : null,
      sG = (0, sD.memo)((function(DD) {
        let {
          shown: JD
        } = DD;
        const FD = function(DD) {
            const [JD] = (0, sD.useState)((() => new rD.g(DD, null === Qr || DD ? null : JG)));
            return (0, sD.useEffect)((() => () => {
              JD.dispose()
            }), [JD]), JD
          }(JD),
          [UD] = (0, sD.useState)((() => JD ? null : new Ar.d(void 0, void 0, (DD => {
            kD.b.noteWorkDuringAdmissionWait(DD)
          }))));
        return (0, sD.useEffect)((() => null === UD ? void 0 : (0, Ar.m)(UD)), [UD]), (0, sD.useLayoutEffect)((() => {
          JD && (null === UD || void 0 === UD || UD.show(), FD.show())
        }), [JD, FD, UD]), (0, zD.jsx)(rD.e.Provider, {
          value: FD,
          children: (0, zD.jsx)(Ar.c.Provider, {
            value: UD,
            children: (0, zD.jsx)(UG, {})
          })
        })
      })),
      UG = (0, sD.memo)((function() {
        const {
          isUiHidden: DD,
          isUiHiddenByCamera: JD,
          isUiHiddenByPostMatch: FD,
          isChatFoldedByPostMatch: kD,
          worldPanelHud: UD,
          isTouchScreen: dD
        } = (0, SD.p)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), uD = (0, Mj.e)(), pD = Ir(), jD = (0, rD.o)(), tD = (0, sD.useRef)(null), eD = (0, fD.n)("showKillfeed");
        return function() {
            const DD = (0, rD.o)();
            (0, sD.useEffect)((() => DD.whenShown(GD)), [DD])
          }(),
          function() {
            const DD = (0, fD.n)("inventoryColourOverride");
            (0, sD.useEffect)((() => {
              if (!DD) return;
              const {
                panel: JD,
                slot: FD,
                slotSelected: kD,
                slotUnavailable: sD
              } = AJ(DD), UD = document.documentElement.style;
              return UD.setProperty("--InventoryPanelColour", JD), UD.setProperty("--InventorySlotColour", FD), UD.setProperty("--InventorySlotSelectedColour", kD), UD.setProperty("--InventorySlotUnavailableColour", sD), () => {
                UD.removeProperty("--InventoryPanelColour"), UD.removeProperty("--InventorySlotColour"), UD.removeProperty("--InventorySlotSelectedColour"), UD.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [DD])
          }(), UF(), (0, sD.useLayoutEffect)((() => jD.atShow((() => {
            var DD;
            null === (DD = tD.current) || void 0 === DD || DD.classList.remove("PreMounted")
          }))), [jD]),
          function(DD, JD) {
            const FD = (0, sD.useContext)(Ar.c);
            (0, sD.useEffect)((() => {
              const kD = Qr;
              if (null === kD || null === FD || JD.shown) return;
              let sD = !1,
                UD = null;
              const xD = () => {
                  var JD, FD, sD;
                  null === (JD = UD) || void 0 === JD || JD(), UD = null, null === (FD = DD.current) || void 0 === FD || FD.classList.remove(FG[kD]), null === (sD = DD.current) || void 0 === sD || sD.removeAttribute("inert")
                },
                dD = FD.whenAllMounted((() => {
                  const JD = DD.current;
                  null === JD || SD.e.get("isAppSkipped") ? Wr(null === JD ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (sD = !0, JD.setAttribute("inert", ""), JD.classList.add(FG[kD]), Wr(`drawing ${kD}`), UD = (0, DG.e)((() => {
                    UD = null, xD(), Wr("drawn")
                  })))
                })),
                uD = JD.atShow((() => {
                  null !== UD ? (xD(), Wr("cut short as the UI showed")) : sD || Wr("not drawn before the UI showed")
                }));
              return () => {
                dD(), uD(), xD()
              }
            }), [DD, JD, FD])
          }(tD, jD), (0, zD.jsxs)(zD.Fragment, {
            children: [(0, zD.jsxs)("div", {
              ref: tD,
              className: xD()("InGameUi", {
                PreMounted: !jD.shown,
                Hidden: DD,
                HiddenByCamera: JD,
                HiddenByPostMatch: FD,
                ChatFoldedByPostMatch: kD,
                HiddenByWorldPanel: null !== UD,
                WorldPanelTouchControl: "touchControls" === UD
              }),
              ...pD,
              children: [(0, zD.jsxs)(Ar.f, {
                children: [(0, zD.jsx)(vr, {}), (0, zD.jsx)(cU.e, {}), (0, zD.jsx)(TU, {})]
              }), (0, zD.jsx)(rD.k, {
                children: (0, zD.jsx)(mU, {})
              }), (0, zD.jsxs)(Ar.f, {
                children: [(0, zD.jsx)(kt, {}), (0, zD.jsx)(jt, {}), dD && (0, zD.jsx)(et, {})]
              }), (0, zD.jsxs)(Ar.f, {
                children: [(0, zD.jsx)(Gs, {}), (0, zD.jsx)(Jx, {}), (0, zD.jsx)(Lx, {}), (0, zD.jsx)(nx, {}), (0, zD.jsx)(Cx, {})]
              }), (0, zD.jsx)(rD.k, {
                children: (0, zD.jsx)(UU, {
                  children: (0, zD.jsx)(sU, {})
                })
              }), (0, zD.jsx)(rD.k, {
                children: (0, zD.jsx)(BU, {})
              }), (0, zD.jsx)(rD.k, {
                children: (0, zD.jsx)(IU.b, {})
              }), (0, zD.jsxs)(Ar.f, {
                children: [(0, zD.jsx)(dt.e, {}), (0, zD.jsx)(fr, {})]
              }), null, (0, zD.jsxs)(Ar.f, {
                children: [(0, zD.jsx)(It.e, {}), (0, zD.jsx)(ct.f, {})]
              }), (0, zD.jsx)(Ar.f, {
                children: (0, zD.jsx)(Ls.o, {})
              }), (0, zD.jsx)(Ar.f, {
                children: (0, zD.jsx)(tG, {
                  showChat: uD
                })
              }), (0, zD.jsxs)(Ar.f, {
                children: [(0, zD.jsx)(Zt, {}), (0, zD.jsx)(xt, {}), (0, zD.jsx)(Mr, {}), (0, zD.jsx)(Ls.k, {})]
              }), (0, zD.jsxs)("div", {
                className: xD()("RightElements", {
                  RightElementsTouchscreen: dD
                }),
                "data-camera-keeper-host": "",
                children: [(0, zD.jsxs)("div", {
                  className: RU.q,
                  "data-holds-camera-keeper": "",
                  children: [(0, zD.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, zD.jsx)(Ar.f, {
                      children: (0, zD.jsx)(wj.c, {})
                    }), (0, zD.jsx)(Ar.f, {
                      children: (0, zD.jsx)(ND, {})
                    }), (0, zD.jsxs)("div", {
                      className: RU.t,
                      "data-holds-camera-keeper": "",
                      children: [(0, zD.jsx)(Ar.f, {
                        children: (0, zD.jsx)(Hx.e, {})
                      }), pF.featureFlags.useSocialFeatures && (0, zD.jsx)(rD.k, {
                        children: (0, zD.jsx)(ox.b, {
                          placement: "inGame"
                        })
                      })]
                    }), pF.featureFlags.useSocialFeatures && (0, zD.jsx)(rD.k, {
                      children: (0, zD.jsx)(Ax, {})
                    }), pF.featureFlags.useSocialFeatures && (0, zD.jsx)(rD.k, {
                      children: (0, zD.jsx)(zd, {})
                    }), eD && (0, zD.jsx)(rD.k, {
                      children: (0, zD.jsx)(QU, {})
                    }), (0, zD.jsx)(Ar.f, {
                      children: (0, zD.jsx)(cr.c, {})
                    })]
                  }), pF.featureFlags.useSocialFeatures && (0, zD.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, zD.jsx)(Ar.f, {
                      children: (0, zD.jsx)(Jt.c, {})
                    })
                  })]
                }), (0, zD.jsxs)(Ar.f, {
                  children: [(0, zD.jsx)(Ls.b, {
                    placement: "topRight"
                  }), (0, zD.jsx)(eG, {})]
                })]
              }), kG && (0, zD.jsx)(sD.Suspense, {
                fallback: null,
                children: (0, zD.jsx)(kG, {})
              }), (0, zD.jsx)("div", {
                className: "LeftCentre",
                children: (0, zD.jsx)(Ar.f, {
                  children: (0, zD.jsx)(Tr, {})
                })
              }), (0, zD.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": dD ? "" : void 0,
                children: [(0, zD.jsxs)(rD.k, {
                  children: [(0, zD.jsx)(LD.g, {}), (0, zD.jsx)(mD, {})]
                }), (0, zD.jsx)(Ar.f, {
                  children: (0, zD.jsx)(dG, {})
                }), (0, zD.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": dD ? "" : void 0,
                  children: [(0, zD.jsx)("div", {
                    className: xD()("BottomLeftElements", {
                      Touch: dD
                    }),
                    children: (0, zD.jsxs)(Ar.f, {
                      children: [(0, zD.jsx)(hd, {}), !dD && (0, zD.jsx)(lr.d, {})]
                    })
                  }), (0, zD.jsx)(Ar.f, {
                    children: (0, zD.jsx)(jG, {
                      isTouchScreen: dD
                    })
                  }), (0, zD.jsx)(Ar.f, {
                    children: (0, zD.jsx)(Vx, {
                      isTouchScreen: dD
                    })
                  })]
                })]
              }), (0, zD.jsx)("div", {
                className: "MiddleLeft"
              }), dD && (0, zD.jsx)(Ar.f, {
                children: (0, zD.jsx)(gk, {})
              }), (0, zD.jsx)("div", {
                className: "CameraFadeHost",
                ref: GF.n
              })]
            }), (0, zD.jsx)(rD.k, {
              children: (0, zD.jsx)(mt.c, {})
            }), (0, zD.jsx)(rD.k, {
              children: (0, zD.jsx)(nt, {})
            }), (0, zD.jsx)(Ar.f, {
              first: !0,
              children: (0, zD.jsx)(Yj, {})
            }), (0, zD.jsx)(Ar.f, {
              first: !0,
              children: (0, zD.jsx)(Kt.e, {})
            }), (0, zD.jsx)(rD.k, {
              children: (0, zD.jsx)(xG, {})
            })]
          })
      }));

    function xG() {
      return (0, sD.useEffect)((() => {
        const DD = setTimeout((() => {
          (0, eD.g)()
        }), 0);
        return () => {
          clearTimeout(DD), eD.h.nG(!1)
        }
      }), []), null
    }
    const dG = (0, sD.memo)((function() {
        const DD = (0, uD.i)("aimingOverlay", "none");
        (0, ZD.b)();
        const JD = (0, fD.p)("middleTextUpper"),
          FD = (0, fD.p)("middleTextLower"),
          kD = "sniper" === DD;
        return (0, zD.jsxs)("div", {
          className: "MiddleTextBottom",
          style: kD ? {
            visibility: "hidden"
          } : {},
          children: [(0, zD.jsx)(zG, {
            text: JD,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: uG,
            shown: !kD
          }), (0, zD.jsx)(zG, {
            text: FD,
            className: "MiddleText",
            maxHeightFraction: pG,
            shown: !kD
          })]
        })
      })),
      uG = .3,
      pG = .2;

    function zG(DD) {
      let {
        text: JD,
        className: FD,
        maxHeightFraction: kD,
        shown: UD
      } = DD;
      const xD = (0, sD.useRef)(null),
        dD = (0, sD.useRef)(null);
      return function(DD, JD, FD, kD) {
        (0, sD.useLayoutEffect)((() => {
          const kD = DD.current,
            sD = JD.current;
          if (!kD || !sD) return;
          let UD = -1,
            xD = -1;
          const dD = DD => (sD.style.setProperty("zoom", String(DD)), kD.getBoundingClientRect().height),
            uD = () => {
              const DD = document.documentElement.clientHeight * FD;
              let JD = 1;
              if (dD(1) > DD) {
                let FD = .5,
                  kD = 1;
                for (let JD = 0; JD < 6; JD++) {
                  const JD = (FD + kD) / 2;
                  dD(JD) <= DD ? FD = JD : kD = JD
                }
                JD = FD
              }
              xD = dD(JD), UD = kD.getBoundingClientRect().width
            };
          uD();
          let pD = 0;
          const zD = () => {
              cancelAnimationFrame(pD), pD = requestAnimationFrame(uD)
            },
            jD = new ResizeObserver((() => {
              const {
                width: DD,
                height: JD
              } = kD.getBoundingClientRect();
              DD === UD && JD === xD || zD()
            }));
          return jD.observe(kD), window.addEventListener("resize", zD), () => {
            jD.disconnect(), window.removeEventListener("resize", zD), cancelAnimationFrame(pD), sD.style.removeProperty("zoom")
          }
        }), [DD, JD, FD, kD])
      }(xD, dD, kD, JD.content), (0, us.e)(UD && JD.hasText, dD, JD.content), (0, zD.jsx)("div", {
        ref: xD,
        className: "MiddleTextFit",
        children: (0, zD.jsx)(Ct, {
          ref: dD,
          text: JD,
          className: FD
        })
      })
    }
    const jG = (0, sD.memo)((function(DD) {
        let {
          isTouchScreen: JD
        } = DD;
        const FD = (0, uD.i)("aimingOverlay", "none");
        (0, ZD.b)();
        const kD = (0, fD.n)("useInventory"),
          sD = JD ? 1 : XJ.d.scale();
        return (0, zD.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === FD ? "hidden" : void 0,
            zoom: 1 === sD ? void 0 : sD
          },
          children: [(0, zD.jsx)(jD, {}), (0, zD.jsx)(Ls.b, {}), (0, zD.jsx)(Nr, {}), (0, zD.jsx)(Ss, {}), (0, zD.jsx)(rD.k, {
            children: (0, zD.jsx)(Aj, {})
          }), (0, zD.jsxs)("div", {
            className: "HotBarRow",
            children: [kD ? (0, zD.jsx)(gJ, {}) : (0, zD.jsx)(PJ, {}), (0, zD.jsx)(WJ, {})]
          })]
        })
      })),
      tG = (0, sD.memo)((function(DD) {
        let {
          showChat: JD
        } = DD;
        const {
          t: FD
        } = (0, qD.I)(), {
          clientEscMenuOptions: kD,
          sessionReplayRecording: UD,
          isTouchScreen: dD
        } = (0, SD.p)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, ZD.b)();
        const {
          userContext: uD,
          isUserContextUpdating: pD
        } = (0, BD.b)(), jD = (0, fD.n)("hideCoordinates"), {
          lobbyName: eD,
          shownLobbyName: yD
        } = (0, QD.l)("connectedGame"), hD = (0, tD.d)(), [rD, GD] = (0, sD.useState)(null);
        (0, sD.useEffect)((() => {
          pD || gx.b.getFavouriteLobbies(uD).then((DD => {
            console.log("Got favourite lobbies", DD), GD(DD)
          }))
        }), [pD, uD]);
        const LD = (0, sD.useRef)(null);
        return (0, sD.useLayoutEffect)((() => {
          const DD = LD.current,
            JD = document.documentElement,
            FD = new ResizeObserver((() => {
              JD.style.setProperty("--InGameHeaderRowsHeight", `${DD.offsetHeight}px`)
            }));
          return FD.observe(DD), () => {
            FD.disconnect(), JD.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), Rx(LD), (0, zD.jsxs)(zD.Fragment, {
          children: [(0, zD.jsxs)("div", {
            className: xD()(RU.n, {
              Touchscreen: dD
            }),
            ref: LD,
            children: [(0, zD.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, zD.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: DD => {
                  DD.stopPropagation(), DD.preventDefault()
                },
                onClick: () => {
                  jJ.d.toggleFromKey(tJ.B)
                },
                children: [(0, zD.jsx)(Cd.c, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, zD.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, zD.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === hD && (0, zD.jsx)(Cd.c, {}), hD]
              }), (0, zD.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, zD.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: yD
              }), (0, Fu.z)(eD) && (0, zD.jsx)(YD.f, {
                tooltipInner: (0, zD.jsx)("div", {
                  children: FD(null !== rD && rD.includes(eD) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, zD.jsx)("div", {
                  children: (0, zD.jsx)(Vs.z, {
                    isLiked: null !== rD && rD.includes(eD),
                    onClick: () => {
                      try {
                        if (!rD) return;
                        rD.includes(eD) ? (gx.b.unfavouriteLobby(uD, eD).catch((DD => {
                          console.error("Failed to favourite lobby", DD)
                        })), GD(rD.filter((DD => DD !== eD)))) : (gx.b.favouriteLobby(uD, eD).catch((DD => {
                          console.error("Failed to favourite lobby", DD)
                        })), GD([...rD, eD]))
                      } catch (DD) {
                        console.error("Failed to like lobby", DD)
                      }
                    },
                    isLoading: null === rD
                  })
                })
              }), (0, zD.jsx)(it, {})]
            }), (0, zD.jsx)(Pj, {
              show: kD.showFPS,
              asText: UD
            }), !jD && kD.showCoordinates && (0, zD.jsx)(Qj, {}), !jD && kD.showChunkCoordinates && (0, zD.jsx)(Xj, {}), (0, zD.jsx)(Vt, {})]
          }), (0, zD.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, zD.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: JD && (0, zD.jsx)(EF, {})
            })
          })]
        })
      })),
      eG = (0, sD.memo)((function() {
        var DD, JD;
        (0, ZD.b)();
        const FD = (0, fD.p)("RightInfoText"),
          kD = null !== (DD = null === (JD = (0, fD.n)("survivalOnboarding")) || void 0 === JD ? void 0 : JD.goals) && void 0 !== DD ? DD : null,
          [UD, dD] = (0, sD.useState)(null);
        (0, hJ.r)(UD, ".RightElements");
        const uD = (0, sD.useRef)(null),
          jD = (0, tU.f)(uD, "y", String(FD.hasText)),
          {
            isTouchScreen: tD
          } = (0, SD.p)(["isTouchScreen"]);
        return FD.hasText || kD ? (0, zD.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, zD.jsxs)("div", {
            ref: dD,
            className: "RightInfoStack",
            children: [kD && (0, zD.jsx)(ED, {
              goals: kD
            }), (0, zD.jsx)(Ct, {
              ref: uD,
              text: FD,
              className: xD()("RightInfoDiv", {
                Scrollable: tD && (jD.before || jD.after)
              }),
              children: (0, zD.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, zD.jsx)(pD.d, {
                  text: FD.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  38802: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => yD,
      d: () => zD,
      h: () => jD,
      l: () => pD,
      n: () => hD,
      p: () => eD,
      q: () => tD,
      t: () => rD
    });
    var kD = FD(715),
      sD = FD(757),
      UD = FD(2428),
      xD = FD(38807),
      dD = FD(6220);
    const uD = 420,
      pD = 200,
      zD = .146,
      jD = 16;

    function tD(DD, JD) {
      const FD = (DD - 2 * jD) / dD.d,
        kD = Math.floor(Math.min(JD, uD, FD));
      return kD >= pD ? kD : 0
    }

    function eD(DD, JD) {
      const FD = DD.slice(-kD.b.length),
        sD = new Uint32Array(kD.b.length);
      for (let xD = 0; xD < kD.b.length; xD++) {
        var UD;
        const DD = null !== (UD = FD[xD]) && void 0 !== UD ? UD : null,
          kD = null === DD ? void 0 : JD(DD.name);
        void 0 !== kD && (sD[xD] = kD | GD(DD) << 16)
      }
      return sD
    }
    const yD = 15;

    function hD(DD) {
      return DD.some((DD => DD >>> 16 > 0))
    }

    function rD(DD) {
      return sD.s.some((JD => {
        var FD, kD;
        const sD = DD[JD],
          dD = void 0 === sD || null === (FD = (0, UD.m)(JD, sD)) || void 0 === FD ? void 0 : FD.attachments;
        return null !== (kD = null === dD || void 0 === dD ? void 0 : dD.some((DD => {
          var JD;
          return void 0 !== DD.animation || void 0 !== (0, xD.b)(null !== (JD = DD.texture) && void 0 !== JD ? JD : DD.modelGlb)
        }))) && void 0 !== kD && kD
      }))
    }

    function GD(DD) {
      var JD, FD;
      const kD = null === DD || void 0 === DD || null === (JD = DD.attributes) || void 0 === JD || null === (FD = JD.customAttributes) || void 0 === FD ? void 0 : FD.enchantmentTier,
        sD = "string" === typeof kD ? /^Tier ([1-5])$/.exec(kD) : null;
      return null === sD ? 0 : Number(sD[1])
    }
  },
  42456: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => ID
    });
    var kD = FD(66),
      sD = FD(84),
      UD = FD(1319),
      xD = FD.n(UD),
      dD = FD(18),
      uD = FD(5913),
      pD = FD(22),
      zD = FD(1447),
      jD = FD(41857),
      tD = FD(12062),
      eD = FD(1385),
      yD = FD(4401),
      hD = FD(12018),
      rD = FD(12045),
      GD = FD(42408),
      BD = FD(41990),
      LD = FD(12054),
      SD = FD(4764),
      fD = FD(1633),
      nD = FD(916);
    FD(12079);
    var qD = FD(1349);

    function ID() {
      const {
        t: DD
      } = (0, zD.I)(), {
        userContext: JD
      } = (0, eD.b)(), FD = (0, kD.useMemo)((() => (0, hD.o)((0, yD.x)(JD))), [JD, JD.getOwnedCosmeticPacks(), JD.dailyDrop]), UD = (0, kD.useRef)(FD);
      UD.current = FD;
      const [xD, ID] = (0, kD.useState)(null), [CD, ZD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        (0, SD.f)();
        const DD = function() {
          return DD = (0, fD.j)("joinWarm"), JD = nD.e.join_wait_prewarm_v1, "on" === DD ? null : "off" === DD ? "joinWarm=off" : "join_waits" === JD ? null : "control arm";
          var DD, JD
        }();
        if (null !== DD) return void(0, tD.z)(DD);
        const JD = "nearZero" === (0, rD.c)();
        let FD, kD = !1,
          sD = !1,
          xD = () => {},
          zD = null,
          eD = !1,
          yD = "pending",
          qD = null;
        const cD = () => !kD && (0, jD.i)() && !dD.e.get("isAppSkipped"),
          CD = () => {
            const DD = (0, hD.f)(UD.current),
              JD = DD.join(" ");
            if (null === qD || qD.urls !== JD) {
              const FD = {
                urls: JD,
                decoded: "pending"
              };
              qD = FD, (0, LD.h)(DD, LD.d, {
                lowPriority: !0
              }).then((DD => {
                FD.decoded = DD, TD()
              }))
            }
            return "decoded" === qD.decoded
          },
          VD = () => {
            let DD = !1;
            if (JD) {
              const JD = (0, hD.k)(UD.current),
                kD = JD >= 0 && !(0, SD.i)("emote wheel highlight");
              if (!(0, SD.i)("emote wheel closed") || kD && !eD) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (kD) {
                var FD;
                if (CD()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: JD
                };
                DD = "pending" === (null === (FD = qD) || void 0 === FD ? void 0 : FD.decoded)
              }
            }
            const kD = (0, GD.j)("all");
            if (void 0 !== kD) {
              if ("decoded" === yD) return {
                kind: "line",
                look: (0, SD.b)(GD.f[kD][0]),
                line: kD
              };
              DD = DD || "pending" === yD
            }
            return DD ? "wait" : null
          },
          bD = (DD, JD) => {
            const FD = performance.now(),
              UD = (0, SD.k)(DD.look),
              dD = xD => {
                zD = null, kD || ("line" === DD.kind ? ZD(null) : ID({
                  bj: !1,
                  highlightSlotIdx: null
                })), xD && UD(), (0, tD.v)(DD.look, xD ? "drawn" : "cut short as the join's waits closed", performance.now() - FD), JD(), sD = !1
              };
            zD = () => {
              xD(), dD(!1)
            }, "line" === DD.kind ? ZD(DD.line) : (eD = !0, ID({
              bj: !0,
              highlightSlotIdx: DD.highlightSlotIdx
            })), xD = (0, LD.e)((() => {
              if ("emote wheel highlight" !== DD.look) return dD(!0), void TD();
              const JD = setTimeout((() => {
                dD(!0), TD()
              }), rD.b);
              xD = () => {
                clearTimeout(JD)
              }
            }))
          };

        function TD() {
          if (sD || !cD()) return;
          const DD = VD();
          if ("wait" !== DD) {
            if (null === DD) return eD = !1, void ID(null);
            sD = !0, xD = (0, LD.u)(LD.n, (DD => {
              const JD = cD() ? VD() : null;
              if ("wait" === JD || null === JD) return DD(), sD = !1, void TD();
              bD(JD, DD)
            }))
          }
        }
        const iD = () => {
            null !== zD ? zD() : (xD(), sD = !1)
          },
          mD = () => {
            iD(), eD = !1, ID(null)
          };
        (0, LD.h)(Object.values(BD.c), GD.c, {
          lowPriority: !0
        }).then((DD => {
          yD = DD, TD()
        })), CD();
        const KD = (0, jD.j)((() => {
            clearTimeout(FD), (0, jD.i)() ? TD() : FD = setTimeout((() => {
              (0, jD.i)() || mD()
            }), 0)
          })),
          ED = uD.c.onShownPackChange(SD.f),
          YD = pD.h.subscribe("appManagerUpdated|isAppSkipped", (DD => {
            DD ? mD() : TD()
          }));
        return TD(), () => {
          kD = !0, clearTimeout(FD), KD(), ED(), pD.h.unsubscribe(YD), iD()
        }
      }), []), (0, qD.jsxs)(qD.Fragment, {
        children: [null !== xD && (0, sD.createPortal)((0, qD.jsx)(cD, {
          slots: FD,
          look: xD,
          centreLabel: (0, hD.g)(FD, xD.highlightSlotIdx, DD)
        }), document.body), null !== CD && (0, qD.jsx)(GD.d, {
          index: CD
        })]
      })
    }

    function cD(DD) {
      let {
        slots: JD,
        look: FD,
        centreLabel: sD
      } = DD;
      const UD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        var DD;
        null === (DD = UD.current) || void 0 === DD || DD.toggleAttribute("inert", !0)
      }), []), (0, qD.jsx)("div", {
        ref: UD,
        className: xD()((0, hD.i)({
          closed: !0,
          closedDrawing: FD.bj,
          closedHighlight: null !== FD.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, qD.jsx)(hD.b, {
          slots: JD,
          highlightedSlotIdx: FD.highlightSlotIdx,
          centreLabel: sD
        })
      })
    }
  },
  42441: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => cD
    });
    var kD = FD(66),
      sD = FD(42447),
      UD = FD(2677),
      xD = FD(702),
      dD = FD(22),
      uD = FD(1319),
      pD = FD.n(uD),
      zD = FD(41935),
      jD = FD(4731),
      tD = FD(5348),
      eD = FD(4754),
      yD = FD(4738),
      hD = FD(6373),
      rD = FD(41944),
      GD = FD(18),
      BD = FD(2779),
      LD = FD(4108),
      SD = FD(409),
      fD = FD(7663),
      nD = FD(2772),
      qD = FD(105),
      ID = FD(1349);
    const cD = (0, kD.memo)((function() {
      const DD = (0, sD.c)(),
        JD = (0, nD.l)("players"),
        FD = (0, nD.l)("lobbyLeaderboardRows"),
        dD = (0, nD.l)("hiddenPlayerNames"),
        uD = (0, kD.useRef)(null),
        [zD, jD] = (0, kD.useReducer)((DD => DD + 1), 0);
      if ((0, kD.useEffect)((() => (0, BD.c)((() => {
          jD()
        }))), []), !DD) return null;
      const eD = [...JD.ids],
        yD = {},
        hD = {};
      for (const kD of eD) {
        var rD, GD;
        yD[kD] = null === (rD = FD[kD]) || void 0 === rD ? void 0 : rD.colour;
        const DD = null === (GD = FD[kD]) || void 0 === GD ? void 0 : GD.values;
        DD && (hD[kD] = {
          ...DD
        })
      }
      const qD = Object.keys(DD);
      qD.sort(((JD, FD) => DD[JD].sortPriority - DD[FD].sortPriority)), eD.sort(((JD, FD) => {
        if (!hD[JD] || !hD[FD]) return 0;
        for (const kD of qD) {
          const sD = hD[JD][kD],
            UD = hD[FD][kD];
          let xD = 0;
          if ("string" == typeof sD && "string" == typeof UD ? xD = sD.localeCompare(UD) : "number" == typeof sD && "number" == typeof UD ? xD = sD - UD : "number" == typeof sD && "string" == typeof UD ? xD = 1 : "string" == typeof sD && "number" == typeof UD && (xD = -1), xD) return xD * ("ascending" === DD[kD].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const kD of eD) {
        var cD, ZD, VD;
        const {
          name: DD,
          ranks: sD,
          cosmetics: UD
        } = JD.byId[kD], dD = [], uD = null !== (cD = null === (ZD = FD[kD]) || void 0 === ZD || null === (VD = ZD.tags) || void 0 === VD ? void 0 : VD.flatMap((DD => 0 === DD.length ? DD : [...DD, String.fromCharCode(8198)]))) && void 0 !== cD ? cD : [];
        dD.push(...uD), dD.push(...(0, SD.s)(sD, DD, (null === UD || void 0 === UD ? void 0 : UD.nameColour) === xD.e || null === UD || void 0 === UD ? void 0 : UD.nameColour)), hD[kD] ??= {}, hD[kD].name = dD
      }

      function bD(DD, FD) {
        if (hD[DD] && void 0 !== hD[DD][FD]) {
          if ("name" === FD) {
            const {
              name: kD,
              cosmetics: sD
            } = JD.byId[DD];
            return (0, ID.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [sD && (0, ID.jsx)(LD.b, {
                cosmetics: sD
              }), " ", (0, ID.jsx)(UD.d, {
                text: hD[DD][FD],
                friendBadgeFor: (0, BD.g)(kD, dD) ? kD : void 0
              })]
            })
          }
          return (0, ID.jsx)(UD.d, {
            text: hD[DD][FD]
          })
        }
        return ""
      }
      const TD = Object.keys(DD).filter((JD => !0 !== DD[JD].hidden)).map((JD => {
        var FD;
        return {
          key: JD,
          header: (0, ID.jsx)("div", {
            className: pD()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === JD
            }),
            children: (0, ID.jsx)(UD.d, {
              text: null !== (FD = DD[JD].displayName) && void 0 !== FD ? FD : ""
            })
          })
        }
      }));
      return (0, ID.jsx)("div", {
        ref: uD,
        className: "LobbyLeaderboard",
        children: (0, ID.jsx)(fD.b, {
          columns: TD,
          rows: eD,
          getRowKey: DD => DD,
          renderRow: FD => {
            const kD = FD !== JD.localId;
            return (0, ID.jsx)(CD, {
              playerId: FD,
              playerName: JD.byId[FD].name,
              isOtherPlayer: kD,
              opensProfileCard: (0, tD.g)(kD, JD.byId[FD].name, dD),
              lobbyLeaderboardInfo: DD,
              getPlayerValue: bD,
              playerColors: yD
            })
          }
        })
      })
    }));

    function CD(DD) {
      let {
        playerId: JD,
        playerName: FD,
        isOtherPlayer: sD,
        opensProfileCard: UD,
        lobbyLeaderboardInfo: xD,
        getPlayerValue: uD,
        playerColors: BD
      } = DD;
      const LD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => () => {
        jD.c.closeIfOwner(LD)
      }), []);
      const SD = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            dD.h.zj("OpenReportMenu", {
              playerEId: JD,
              playerName: FD,
              au: null,
              serverChatMsgId: null
            })
          }
        },
        fD = () => ({
          ...(0, tD.f)(JD, FD),
          showLocation: !1,
          status: null,
          extraActions: [SD],
          moderationActions: null === FD ? [] : (0, rD.b)(FD),
          friendRequestSource: "leaderboard"
        });
      return (0, ID.jsxs)("tr", {
        ref: LD,
        className: pD()({
          LobbyLeaderboardOwnRow: !sD
        }),
        "data-pad-focusable": UD || void 0,
        [jD.f]: UD || void 0,
        onClick: UD ? () => {
          var DD;
          jD.c.toggle(LD, {
            ...fD(),
            anchor: null !== (DD = LD.current.querySelector(".PlayerPfpAndName")) && void 0 !== DD ? DD : LD.current
          })
        } : void 0,
        onContextMenu: UD ? DD => {
          (0, eD.f)(LD, DD, fD(), GD.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: UD ? DD => {
          (0, yD.d)(DD, (() => (0, tD.f)(JD, FD).playerSocialPreview))
        } : void 0,
        children: [Object.keys(xD).map((DD => !0 === xD[DD].hidden ? null : (0, ID.jsxs)("td", {
          className: pD()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === DD,
            LobbyLeaderboardValueHighlighted: !sD
          }),
          children: [(0, ID.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: uD(JD, DD)
          }), (0, ID.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: BD[JD]
            }
          })]
        }, DD))), sD && !UD && (0, ID.jsx)(zD.c, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: LD,
          options: [{
            icon: SD.icon,
            text: SD.text,
            onPointerDown: SD.onClick
          }, ...null === FD || qD.featureFlags.useSocialFeatures ? [] : (0, hD.b)(null, FD)]
        })]
      })
    }
  },
  42138: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => SD,
      h: () => fD,
      j: () => qD,
      k: () => LD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(2772),
      dD = FD(1788),
      uD = FD(4108),
      pD = FD(2677),
      zD = FD(42131),
      jD = FD(42140),
      tD = FD(7579);
    const eD = 3,
      yD = GD((0, tD.d)("#35436e"));

    function hD(DD) {
      const JD = (0, tD.d)(DD);
      if (rD(JD)) return DD;
      for (let FD = 5; FD < 100; FD += 5) {
        const DD = (0, tD.d)((0, tD.f)(JD.map((DD => DD + (255 - DD) * FD / 100))));
        if (rD(DD)) return (0, tD.f)(DD)
      }
      return "#ffffff"
    }

    function rD(DD) {
      return JD = GD(DD), FD = yD, (Math.max(JD, FD) + .05) / (Math.min(JD, FD) + .05) >= eD;
      var JD, FD
    }

    function GD(DD) {
      const [JD, FD, kD] = DD.map((DD => {
        const JD = DD / 255;
        return JD <= .03928 ? JD / 12.92 : ((JD + .055) / 1.055) ** 2.4
      }));
      return .2126 * JD + .7152 * FD + .0722 * kD
    }
    var BD = FD(1349);

    function LD(DD) {
      var JD;
      let {
        Bj: FD,
        group: kD
      } = DD;
      const sD = null === (JD = FD.teamLabels) || void 0 === JD ? void 0 : JD[kD.team];
      return (0, BD.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === kD.colour ? void 0 : hD(kD.colour)
        },
        children: [void 0 !== sD && (0, BD.jsx)(pD.d, {
          text: sD
        }), void 0 === sD && kD.team]
      })
    }

    function SD(DD) {
      let {
        row: JD
      } = DD;
      const {
        t: FD
      } = (0, UD.I)();
      return JD.isMvp || JD.isSvp ? (0, BD.jsx)("span", {
        className: sD()("PostMatchTag", JD.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: FD(JD.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function fD(DD) {
      let {
        row: JD
      } = DD;
      const {
        t: FD
      } = (0, UD.I)();
      return !0 !== JD.left ? null : (0, BD.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: FD("postMatch:left")
      })
    }
    const nD = 6;

    function qD(DD) {
      let {
        view: JD
      } = DD;
      const FD = JD.groups.flatMap((DD => {
        if (JD.Bj.teams || DD.rows.length <= nD) return [{
          key: DD.team,
          group: DD
        }];
        const FD = Math.ceil(DD.rows.length / 2);
        return [{
          key: `${DD.team}-1`,
          group: {
            ...DD,
            rows: DD.rows.slice(0, FD)
          }
        }, {
          key: `${DD.team}-2`,
          group: {
            ...DD,
            rows: DD.rows.slice(FD)
          }
        }]
      }));
      return (0, BD.jsx)("div", {
        className: sD()("PostMatchScoreboard", {
          SingleTable: 1 === FD.length
        }),
        children: FD.map((DD => (0, BD.jsx)(ID, {
          view: JD,
          group: DD.group
        }, DD.key)))
      })
    }

    function ID(DD) {
      var JD;
      let {
        view: FD,
        group: kD
      } = DD;
      const {
        t: pD
      } = (0, UD.I)(), tD = (0, xD.l)("players"), {
        columns: eD
      } = FD.Bj, yD = !FD.Bj.teams;
      return (0, BD.jsxs)("table", {
        className: sD()("PostMatchTable", {
          Won: kD.won
        }),
        style: {
          "--teamColour": null !== (JD = kD.colour) && void 0 !== JD ? JD : void 0
        },
        children: [(0, BD.jsx)("thead", {
          children: (0, BD.jsxs)("tr", {
            children: [(0, BD.jsxs)("th", {
              className: "PostMatchTableName",
              children: [yD && pD("postMatch:player"), !yD && (0, BD.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, BD.jsx)(LD, {
                  Bj: FD.Bj,
                  group: kD
                }), kD.won && (0, BD.jsx)(dD.e, {
                  name: "trophy"
                })]
              })]
            }), eD.map((DD => (0, BD.jsx)("th", {
              children: (0, BD.jsx)(jD.e, {
                column: DD
              })
            }, DD.key)))]
          })
        }), (0, BD.jsx)("tbody", {
          children: kD.rows.map((DD => {
            const JD = (0, zD.m)(DD, tD.byId);
            return (0, BD.jsxs)("tr", {
              className: sD()({
                IsLocal: DD.isLocal,
                Won: DD.won,
                Left: !0 === DD.left
              }),
              children: [(0, BD.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, BD.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [yD && (0, BD.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === DD.left ? null : (0, zD.k)(DD)
                  }), (0, BD.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: JD && (0, BD.jsx)(uD.b, {
                      cosmetics: JD
                    })
                  }), (0, BD.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: DD.name
                  }), (0, BD.jsx)(SD, {
                    row: DD
                  }), (0, BD.jsx)(fD, {
                    row: DD
                  })]
                })
              }), eD.map((JD => {
                var FD;
                return (0, BD.jsx)("td", {
                  children: null !== (FD = DD.stats[JD.key]) && void 0 !== FD ? FD : 0
                }, JD.key)
              }))]
            }, DD.index)
          }))
        })]
      })
    }
  },
  42140: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(1788),
      sD = FD(2822),
      UD = FD(2677),
      xD = FD(1349);

    function dD(DD) {
      let {
        column: JD
      } = DD;
      const FD = JD.icon;
      return void 0 === FD ? null : "item" in FD ? (0, xD.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, xD.jsx)(sD.c, {
          itemName: FD.item,
          amount: 0
        })
      }) : (0, xD.jsx)(kD.e, {
        className: "PostMatchStatIcon",
        name: FD.icon
      })
    }

    function uD(DD) {
      let {
        column: JD
      } = DD;
      return (0, xD.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, xD.jsx)(dD, {
          column: JD
        }), (0, xD.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, xD.jsx)(UD.d, {
            text: JD.label
          })
        })]
      })
    }
  },
  42131: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      f: () => dD,
      j: () => pD,
      k: () => zD,
      m: () => tD,
      o: () => xD
    });
    var kD = FD(424),
      sD = FD(6934);
    const UD = 4;

    function xD(DD) {
      return Math.min(DD.winners.length, UD)
    }

    function dD(DD, JD) {
      var FD;
      const sD = new Set(DD.winnerIndices),
        UD = new Set(DD.svpIndices),
        xD = DD.players.map(((FD, xD) => {
          var dD;
          return {
            ...FD,
            index: xD,
            isLocal: null !== JD && FD.id === JD,
            won: sD.has(xD),
            isMvp: DD.mvpIndex === xD,
            isSvp: UD.has(xD),
            colour: DD.teams && null !== FD.team && null !== (dD = (0, kD.yb)(FD.team)) && void 0 !== dD ? dD : null
          }
        })),
        dD = null !== (FD = xD.find((DD => DD.isLocal))) && void 0 !== FD ? FD : null,
        pD = DD.teams ? function(DD) {
          const JD = new Map;
          for (const kD of DD) {
            var FD;
            const DD = null !== (FD = kD.team) && void 0 !== FD ? FD : "";
            let sD = JD.get(DD);
            void 0 === sD && (sD = {
              team: DD,
              colour: kD.colour,
              won: !1,
              rows: []
            }, JD.set(DD, sD)), sD.won ||= kD.won, sD.rows.push(kD)
          }
          return [...JD.values()]
        }(xD) : [{
          team: "",
          colour: null,
          won: !1,
          rows: xD
        }];
      return {
        Bj: DD,
        result: uD(DD, dD),
        rows: xD,
        local: dD,
        groups: pD,
        winners: xD.filter((DD => DD.won && !0 !== DD.left)),
        winningGroup: DD.teams ? pD.find((DD => DD.won)) : void 0,
        advanced: eD(DD, xD)
      }
    }

    function uD(DD, JD) {
      switch (DD.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === JD ? "over" : JD.won ? "victory" : "defeat"
      }
    }

    function pD(DD) {
      return DD.players.some((DD => null !== DD.place))
    }

    function zD(DD) {
      var JD;
      return null !== (JD = DD.place) && void 0 !== JD ? JD : DD.index + 1
    }

    function jD(DD, JD) {
      var FD, kD;
      const UD = null === (FD = JD[DD.id]) || void 0 === FD ? void 0 : FD.cosmetics;
      return UD ? Object.entries((0, sD.p)(UD)) : null !== (kD = DD.cosmetics) && void 0 !== kD ? kD : []
    }

    function tD(DD, JD) {
      var FD;
      const kD = null === (FD = JD[DD.id]) || void 0 === FD ? void 0 : FD.cosmetics;
      return kD || (void 0 !== DD.cosmetics ? Object.fromEntries(DD.cosmetics) : void 0)
    }

    function eD(DD, JD) {
      return DD.advanced.map((DD => ({
        ...DD,
        columns: DD.columns.filter((DD => JD.some((JD => {
          var FD;
          return 0 !== (null !== (FD = JD.stats[DD.key]) && void 0 !== FD ? FD : 0)
        }))))
      }))).filter((DD => DD.columns.length > 0))
    }
  },
  42390: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => fD,
      i: () => SD
    });
    var kD = FD(3897),
      sD = FD(1855),
      UD = FD(66),
      xD = FD(9259),
      dD = FD(3860),
      uD = FD(1564),
      pD = FD(2711),
      zD = FD(2677),
      jD = FD(1862),
      tD = FD(1447),
      eD = FD(42398),
      yD = FD(1319),
      hD = FD.n(yD),
      rD = FD(1710),
      GD = FD(1788),
      BD = FD(1536),
      LD = FD(1349);
    const SD = "SleepingOverlay";

    function fD() {
      const {
        t: DD
      } = (0, tD.I)(), [JD, FD] = (0, UD.useState)(!1), [yD, fD] = (0, UD.useState)(null), [qD, ID] = (0, UD.useState)(1), [cD, CD] = (0, UD.useState)(!1), [ZD, VD] = (0, UD.useState)(!1), bD = (0, UD.useRef)(0), TD = (0, UD.useRef)(!1), iD = (0, UD.useRef)(!1), mD = (0, UD.useRef)(), KD = (0, UD.useRef)(null);

      function ED() {
        const DD = null !== yD && void 0 !== yD ? yD : "Rested Speed";
        pD.gameBridge.send("wakeUp", ZD ? DD : null), KD.current = null, FD(!1), fD(null), ID(1), CD(!1), VD(!1)
      }

      function YD() {
        return !cD && (ED(), !0)
      }
      return (0, sD.f)("PlayerPhysicsTypeUpdate", (DD => {
        DD !== KD.current && (KD.current = DD, DD === xD.s.SLEEPING ? (iD.current || (bD.current = pD.gameBridge.lookup("cameraZoom", null), iD.current = !0), TD.current = !0, pD.gameBridge.send("setCameraZoom", 3), FD(!0), ID(function() {
          for (const DD of pD.gameBridge.lookup("blocksStandingOn", null)) {
            if (eD.b.leafBeds.includes(DD)) return console.log(`Found leaf bed: ${DD}`), 1;
            if (eD.b.woolBeds.includes(DD)) return console.log(`Found woold bed: ${DD}`), 2;
            if (eD.b.strongBeds.includes(DD)) return console.log(`Found strong bed ${DD}`), 3
          }
          return 1
        }())) : (iD.current = !1, FD(!1), fD(null), ID(1)))
      })), (0, UD.useEffect)((() => () => {
        (0, uD.z)(SD)
      }), []), (0, UD.useEffect)((() => {
        JD ? (0, uD.A)(SD) : ((0, uD.z)(SD), TD.current && (pD.gameBridge.send("setCameraZoom", bD.current), TD.current = !1))
      }), [JD]), (0, BD.o)("overlay", mD, YD, JD), (0, LD.jsx)(kD.c, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: JD,
        timeout: 300,
        nodeRef: mD,
        unmountOnExit: !0,
        children: (0, LD.jsx)("div", {
          ref: mD,
          onClick: DD => {
            YD() && DD.stopPropagation()
          },
          children: (0, LD.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, LD.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: dD.h.map((JD => (0, LD.jsxs)(nD, {
                restedEffect: JD,
                bz: yD,
                setChosenRestedEffect: fD,
                children: [(0, LD.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, LD.jsx)(zD.d, {
                    text: [{
                      icon: JD
                    }]
                  }), dD.g[JD].shortName]
                }), (0, LD.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: DD(dD.g[JD].description, {
                    time: dD.g[JD].effectLevelDurations[qD] / 6e4
                  })
                })]
              }, JD)))
            }), (0, LD.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, LD.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, LD.jsxs)(jD.h, {
                className: "SleepingOverlayWakeUpButton",
                onClick: DD => {
                  ZD ? ED() : (CD(!0), (0, rD._)((() => {
                    CD(!1), VD(!0)
                  }), !0)), DD.stopPropagation()
                },
                loading: cD,
                children: [!ZD && (0, LD.jsxs)(LD.Fragment, {
                  children: [(0, LD.jsx)(GD.e, {
                    name: "film"
                  }), " ", DD("classicGame:watchAdToGetRestedPerk")]
                }), ZD && DD("classicGame:wakeUp")]
              }), (0, LD.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, LD.jsx)("div", {
                  className: hD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === qD
                  }),
                  children: (0, LD.jsx)(zD.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, LD.jsx)("div", {
                  className: hD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === qD
                  }),
                  children: (0, LD.jsx)(zD.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, LD.jsx)("div", {
                  className: hD()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === qD
                  }),
                  children: (0, LD.jsx)(zD.d, {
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
    const nD = (0, UD.memo)((function(DD) {
      let {
        children: JD,
        restedEffect: FD,
        bz: kD,
        setChosenRestedEffect: sD
      } = DD;
      return FD === kD ? (0, LD.jsx)(jD.q, {
        onClick: DD => {
          DD.stopPropagation()
        },
        children: JD
      }) : (0, LD.jsx)(jD.l, {
        onClick: DD => {
          sD(FD), DD.stopPropagation()
        },
        children: JD
      })
    }))
  },
  42116: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => hD,
      g: () => yD,
      j: () => LD,
      n: () => GD,
      o: () => BD,
      p: () => rD,
      r: () => eD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(42108),
      dD = FD(22),
      uD = FD(4129),
      pD = FD(1534),
      zD = FD(6152),
      jD = FD(42118),
      tD = FD(1349);

    function eD(DD, JD) {
      const FD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => (xD.m.set(DD, FD.current, JD), () => {
        xD.m.set(DD, null)
      })), [DD, JD]), FD
    }
    const yD = {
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
      hD = (0, kD.forwardRef)((function(DD, JD) {
        let {
          slot: FD,
          canvasZone: sD = !1,
          lit: xD = !1,
          label: uD,
          className: pD,
          children: jD,
          ...eD
        } = DD;
        return (0, kD.useEffect)((() => (dD.h.zj(zD.d), () => {
          dD.h.zj(zD.d)
        })), []), (0, tD.jsx)("div", {
          ref: JD,
          className: UD()("TouchKeyHit", `TouchSlot${FD}`, pD, {
            CanvasZone: sD
          }),
          ...eD,
          children: (0, tD.jsxs)("div", {
            className: UD()("TouchKey", {
              Lit: xD,
              Labelled: void 0 !== uD
            }),
            children: [jD, void 0 !== uD && (0, tD.jsx)("span", {
              className: "TouchKeyLabel",
              children: uD
            })]
          })
        })
      }));

    function rD(DD, JD) {
      (0, kD.useEffect)((() => () => {
        JD.current && (JD.current = !1, (0, uD.t)(DD, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function GD(DD) {
      const JD = JD => FD => {
        (0, pD.k)(FD.currentTarget, JD), DD(JD, FD.nativeEvent)
      };
      return {
        onPointerDown: JD(!0),
        onPointerUp: JD(!1),
        onPointerCancel: JD(!1)
      }
    }

    function BD(DD, JD) {
      const FD = (0, kD.useRef)(!1);
      rD(DD, FD);
      const sD = (0, kD.useRef)(null),
        UD = (JD, kD) => {
          JD && FD.current && (0, uD.t)(DD, !1, kD), FD.current = JD, (0, uD.t)(DD, JD, kD)
        },
        xD = () => {
          FD.current && (sD.current && (0, pD.k)(sD.current, !1), UD(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, kD.useEffect)((() => {
        JD || xD()
      }), [JD]);
      const dD = (0, jD.d)(xD, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: sD,
        handlers: {
          ...dD,
          ...GD(UD)
        }
      }
    }

    function LD(DD, JD) {
      return DD.filter((DD => null !== DD)).slice(0, JD.length).map(((DD, FD) => {
        const sD = JD[FD];
        return (0, tD.jsx)(kD.Fragment, {
          children: DD.render(sD)
        }, `${DD.id}:${sD}`)
      }))
    }
  },
  7663: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1349);

    function dD(DD) {
      let {
        columns: JD,
        rows: FD,
        getRowKey: sD,
        renderRow: dD,
        className: uD
      } = DD;
      return (0, xD.jsxs)("table", {
        className: UD()("Table", uD),
        children: [(0, xD.jsx)("thead", {
          children: (0, xD.jsx)("tr", {
            children: JD.map((DD => (0, xD.jsx)("th", {
              children: DD.header
            }, DD.key)))
          })
        }), (0, xD.jsx)("tbody", {
          children: FD.map(((DD, JD) => (0, xD.jsx)(kD.Fragment, {
            children: dD(DD, JD)
          }, sD(DD))))
        })]
      })
    }
  },
  41906: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      e: () => dD,
      h: () => pD
    });
    var kD = FD(66);
    const sD = new Set,
      UD = new Set;

    function xD() {
      for (const DD of UD) DD()
    }

    function dD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, kD.useEffect)((() => DD ? function() {
        const DD = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return sD.add(DD), xD(), () => {
          sD.delete(DD) && xD()
        }
      }(JD) : void 0), [DD, JD]), (0, kD.useEffect)((() => {
        DD && xD()
      }), [DD, FD])
    }

    function uD() {
      const DD = [];
      for (const {
          element: FD
        }
        of sD) {
        var JD;
        if (null === FD) return {
          anywhere: !0,
          boxes: []
        };
        const kD = null === (JD = FD.current) || void 0 === JD ? void 0 : JD.getBoundingClientRect();
        kD && kD.width > 0 && DD.push(kD)
      }
      return {
        anywhere: !1,
        boxes: DD
      }
    }

    function pD(DD) {
      return UD.add(DD), () => {
        UD.delete(DD)
      }
    }
  },
  42173: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(11944),
      sD = FD(2772),
      UD = FD(1855);

    function xD(DD) {
      (0, sD.e)("shotDamageToShow", DD);
      const JD = (0, kD.l)(DD);
      (0, UD.f)("yourAttackHit", JD), (0, UD.f)("localGunHitmarker", DD), (0, UD.f)("damagedByOtherPlayer", JD)
    }
  },
  38813: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD
    });
    var kD = FD(734),
      sD = FD(2772),
      UD = FD(4150),
      xD = FD(4106);

    function dD() {
      const {
        requestedGameNameWithVariation: DD,
        gameNameWithVariation: JD,
        lobbyName: FD
      } = (0, sD.l)("connectedGame"), dD = (0, xD.d)(DD, FD, !1), uD = (0, UD.n)("customVariationTitle") || (0, kD.w)(JD || DD || "");
      return null !== dD && uD ? `${dD} ${uD}` : dD
    }
  },
  42118: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(66);
    const sD = new Set;

    function UD(DD) {
      const JD = new Set(Array.from(DD.touches, (DD => DD.identifier)));
      for (const FD of sD) {
        for (const DD of FD.ids) JD.has(DD) || FD.ids.delete(DD);
        if (0 === FD.ids.size) {
          sD.delete(FD);
          FD.pressesOnPointerDown && "touchstart" === DD.type && Array.from(DD.changedTouches).some((DD => DD.target instanceof Node && FD.element.contains(DD.target))) || FD.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const dD of ["touchstart", "touchmove"]) window.addEventListener(dD, UD, {
        capture: !0,
        passive: !0
      });

    function xD(DD) {
      let {
        pressesOnPointerDown: JD = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FD = (0, kD.useRef)(DD);
      FD.current = DD;
      const UD = (0, kD.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: JD,
        release: () => {
          FD.current()
        }
      });
      (0, kD.useEffect)((() => {
        const DD = UD.current;
        return () => {
          sD.delete(DD), DD.ids.clear()
        }
      }), []);
      const xD = DD => {
        const JD = UD.current;
        for (const FD of Array.from(DD.changedTouches)) JD.ids.delete(FD.identifier);
        0 === JD.ids.size && sD.delete(JD)
      };
      return {
        onTouchStart: DD => {
          const JD = UD.current;
          JD.element = DD.currentTarget;
          for (const FD of Array.from(DD.changedTouches)) FD.target instanceof Node && DD.currentTarget.contains(FD.target) && JD.ids.add(FD.identifier);
          JD.ids.size > 0 && sD.add(JD)
        },
        onTouchEnd: xD,
        onTouchCancel: xD
      }
    }
  },
  42142: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => xD,
      e: () => sD,
      f: () => UD
    });
    var kD = FD(66);

    function sD(DD) {
      return dD(DD, uD)
    }

    function UD(DD) {
      return dD(DD, pD)
    }

    function xD(DD) {
      return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
    }

    function dD(DD, JD) {
      const [, FD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (0 === DD) return;
        const kD = window.setInterval((() => {
          const kD = JD(DD);
          FD((JD => (null === JD || void 0 === JD ? void 0 : JD.endsAt) === DD && JD.value === kD ? JD : {
            endsAt: DD,
            value: kD
          }))
        }), 250);
        return () => {
          window.clearInterval(kD)
        }
      }), [DD, JD]), JD(DD)
    }

    function uD(DD) {
      return (DD - performance.now()) / 1e3
    }

    function pD(DD) {
      return Math.max(0, Math.ceil(uD(DD)))
    }
  },
  38193: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      e: () => tD,
      i: () => zD,
      l: () => dD,
      o: () => jD,
      r: () => xD
    });
    var kD = FD(2481);
    let sD = !1;
    const UD = [];

    function xD(DD) {
      if (DD !== sD) {
        sD = DD;
        for (const DD of UD) DD()
      }
    }

    function dD(DD) {
      UD.push(DD)
    }

    function uD() {
      return sD
    }
    const pD = [];

    function zD() {
      for (const DD of pD) DD()
    }

    function jD(DD) {
      pD.push(DD)
    }

    function tD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return sD || (0, kD.isTextEntry)(DD)
    }
  },
  42438: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => jD,
      d: () => xD,
      f: () => tD,
      i: () => zD,
      j: () => pD,
      m: () => uD
    });
    var kD = FD(66),
      sD = FD(892);
    const UD = {
      frame: DD => {
        const JD = requestAnimationFrame((() => {
          DD()
        }));
        return () => {
          cancelAnimationFrame(JD)
        }
      },
      afterFrame: DD => {
        const JD = setTimeout(DD, 0);
        return () => {
          clearTimeout(JD)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class xD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD.d,
          JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD,
          FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = DD, this.page = JD, this.onHiddenMount = FD, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (DD(), () => {}) : (JD ? this.waiting.unshift(DD) : this.waiting.push(DD), this.schedule(), () => {
          const JD = this.waiting.indexOf(DD);
          JD >= 0 && (this.waiting.splice(JD, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(DD) {
        this.finishing = !0, this.allMounted.length = 0;
        const JD = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? DD() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(JD))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? JD() : this.page.afterFrame(JD)
      }
      whenAllMounted(DD) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (DD(), () => {}) : (this.allMounted.push(DD), () => {
          const JD = this.allMounted.indexOf(DD);
          JD >= 0 && this.allMounted.splice(JD, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const JD = performance.now();
        for (; this.waiting.length > 0 && DD() && (this.mountNext(), !(performance.now() - JD >= 30)););
      }
      mountWhile(DD) {
        for (; this.waiting.length > 0 && DD();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((DD => {
          this.cancelIdle = null, this.mountForTask((() => DD.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const DD = this.waiting.shift(),
          JD = !this.shown,
          FD = performance.now();
        try {
          DD()
        } finally {
          JD && this.onHiddenMount(performance.now() - FD), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const DD of this.allMounted.splice(0)) DD()
        }
      }
      stop() {
        var DD, JD, FD;
        null === (DD = this.cancelIdle) || void 0 === DD || DD.call(this), this.cancelIdle = null, null === (JD = this.cancelFrame) || void 0 === JD || JD.call(this), this.cancelFrame = null, null === (FD = this.cancelAfterFrame) || void 0 === FD || FD.call(this), this.cancelAfterFrame = null
      }
    }
    let dD = null;

    function uD(DD) {
      return dD = DD, () => {
        dD === DD && (dD = null)
      }
    }

    function pD() {
      var DD;
      null === (DD = dD) || void 0 === DD || DD.hurry()
    }

    function zD(DD) {
      null !== dD ? dD.finish(DD) : DD()
    }
    const jD = (0, kD.createContext)(null);

    function tD(DD) {
      let {
        children: JD,
        first: FD = !1
      } = DD;
      const sD = (0, kD.useContext)(jD),
        [UD, xD] = (0, kD.useState)(null === sD);
      return (0, kD.useEffect)((() => {
        if (!UD && null !== sD) return sD.request((() => {
          xD(!0)
        }), FD)
      }), [FD, UD, sD]), UD ? (0, kD.createElement)(kD.Fragment, null, JD) : null
    }
  },
  42128: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD
    });
    var kD = FD(123),
      sD = FD(18),
      UD = FD(2772),
      xD = FD(1710),
      dD = FD(1942);

    function uD() {
      const DD = (0, dD.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: JD,
          review: FD
        } = (0, UD.l)("connectedGame");
      return () => {
        FD ? (0, dD.navigateToHomePage)() : (0, xD.ab)((() => {
          (0, sD.m)("inGameReplay"), DD((0, kD.c)(JD))
        }), "video_start")
      }
    }
  },
  42170: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    const kD = [{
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

    function sD(DD, JD, FD) {
      const sD = Math.abs(DD - JD),
        UD = Date.now() - FD;
      for (const xD of kD)
        if (DD < xD.maxDist) return sD >= xD.hardUpdateDist || UD > xD.timeBetweenSoftChecks && sD >= xD.softUpdateDist;
      return !1
    }
  },
  42428: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => jD,
      h: () => tD
    });
    var kD = FD(723),
      sD = FD(27),
      UD = FD(12289);
    const xD = "replayFileKeptForReload",
      dD = "replayFileKeptForReloadAt",
      uD = "replayFileKeptForReloadTab",
      pD = 3e5,
      zD = 5e3;
    async function jD(DD, JD) {
      const FD = Date.now(),
        UD = {
          at: FD,
          bytes: DD,
          source: JD
        },
        pD = await Promise.race([(async () => await sD.d.setItem(dD, FD) && sD.d.setItem(xD, UD))(), (0, kD.I)(zD).then((() => !1))]);
      pD || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const jD = {
        at: FD,
        ej: pD
      };
      sD.l.setItem(uD, jD)
    }
    async function tD() {
      var DD;
      const JD = sD.l.getItem(uD);
      null !== JD && sD.l.removeItem(uD);
      const FD = Date.now(),
        kD = await sD.d.getItem(dD),
        zD = null !== JD && FD - JD.at <= pD,
        jD = null !== JD && kD === JD.at;
      let tD = null;
      if (null !== kD && (jD || ("number" !== typeof kD || FD - kD > pD)) && (tD = zD && jD && JD.ej ? await sD.d.getItem(xD) : null, await Promise.all([sD.d.removeItem(dD), sD.d.removeItem(xD)])), !zD) return null;
      if ((null === (DD = tD) || void 0 === DD ? void 0 : DD.at) !== JD.at) throw new Error(UD.e.replayNotKept.text);
      return {
        bytes: tD.bytes,
        source: tD.source
      }
    }
  },
  42420: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => kD,
      e: () => UD,
      i: () => sD
    });
    const kD = [9];

    function sD(DD) {
      return kD.includes(DD)
    }

    function UD(DD) {
      return null !== DD && DD >= 3 && DD < kD[0]
    }
  },
  42415: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      f: () => UD,
      h: () => sD
    });
    const kD = [.25, .5, 1, 2, 4, 8, 16];

    function sD(DD, JD) {
      const FD = kD;
      let sD = FD.indexOf(DD);
      return -1 === sD && (sD = FD.findIndex((JD => JD >= DD)), -1 === sD && (sD = FD.length - 1)), "up" === JD ? FD[Math.min(sD + 1, FD.length - 1)] : FD[Math.max(sD - 1, 0)]
    }

    function UD(DD) {
      return DD <= kD[0]
    }

    function xD(DD) {
      return DD >= kD[kD.length - 1]
    }
  },
  42230: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => UD
    });
    const kD = new Map;

    function sD(DD) {
      var JD;
      return null === DD ? null : null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
    }

    function UD(DD, JD) {
      return kD.set(DD, JD), () => {
        kD.get(DD) === JD && kD.delete(DD)
      }
    }
  },
  41912: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => zD,
      h: () => UD,
      i: () => tD,
      l: () => dD,
      p: () => uD,
      q: () => eD,
      s: () => pD
    });
    var kD = FD(22),
      sD = FD(1725);
    const UD = "clientGameKillfeedChanged";
    let xD = null;

    function dD() {
      return (0, sD.h)() ? null : xD
    }

    function uD() {
      kD.h.zj(UD)
    }

    function pD(DD) {
      return xD = DD, uD(), () => {
        xD === DD && (xD = null, uD())
      }
    }
    const zD = "clientGameHeldItemLabelChanged";
    let jD = null;

    function tD() {
      return (0, sD.h)() ? null : jD
    }

    function eD(DD) {
      return jD = DD, kD.h.zj(zD), () => {
        jD === DD && (jD = null, kD.h.zj(zD))
      }
    }
  },
  41857: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => xD,
      i: () => uD,
      j: () => pD
    });
    let kD = 0;
    const sD = new Set;

    function UD() {
      for (const DD of [...sD]) DD()
    }

    function xD(DD) {
      let JD = !0;
      kD++, 1 === kD && UD();
      const FD = () => {
        JD && (JD = !1, null === DD || void 0 === DD || DD.removeEventListener("abort", FD), kD--, 0 === kD && UD())
      };
      return null !== DD && void 0 !== DD && DD.aborted ? FD() : null === DD || void 0 === DD || DD.addEventListener("abort", FD, {
        once: !0
      }), FD
    }

    function dD(DD, JD) {
      const FD = xD(JD);
      return DD.then(FD, FD), DD
    }

    function uD() {
      return kD > 0
    }

    function pD(DD) {
      return sD.add(DD), () => {
        sD.delete(DD)
      }
    }
  },
  41707: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      e: () => UD
    });
    var kD = FD(66);
    class sD {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(DD) {
        if (DD !== this.value) {
          this.value = DD;
          for (const DD of this.listeners) DD()
        }
      }
      claim(DD) {
        return this.set(DD), () => {
          this.value === DD && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function UD(DD) {
      const [JD, FD] = (0, kD.useState)((() => DD.get()));
      return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
        FD(DD.get())
      })))), [DD]), JD
    }
  },
  41267: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => nD,
      c: () => ZD,
      e: () => VD,
      i: () => bD
    });
    var kD = FD(41276),
      sD = FD(9838),
      UD = FD(9929),
      xD = FD(41285),
      dD = FD(41287),
      uD = FD(41293),
      pD = FD(10280),
      zD = FD(10415),
      jD = FD(41299),
      tD = FD(10605),
      eD = FD(9711),
      yD = FD(10872),
      hD = FD(41306),
      rD = FD(41312),
      GD = FD(10898),
      BD = FD(41316),
      LD = FD(41321),
      SD = FD(424);
    const fD = {
        redTeam: UD.f,
        blueTeam: rD.d,
        greenTeam: LD.f,
        yellowTeam: GD.d,
        cyanTeam: uD.e,
        whiteTeam: eD.faPlus,
        pinkTeam: zD.g,
        grayTeam: jD.d,
        blackTeam: hD.f,
        orangeTeam: BD.g,
        lilacTeam: xD.h,
        purpleTeam: tD.f,
        magentaTeam: dD.i,
        brownTeam: kD.h,
        limeTeam: sD.faBolt,
        lightGrayTeam: pD.c,
        lightBlueTeam: yD.e
      },
      nD = Object.fromEntries(Object.values(fD).map((DD => [qD(DD), DD])));

    function qD(DD) {
      return `team-${DD.iconName}`
    }
    const ID = new Map;
    for (const [TD, iD] of Object.entries(fD)) {
      const DD = qD(iD),
        JD = SD.F[TD];
      JD && ID.set(JD.toLowerCase(), {
        icon: DD,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let cD = !1;
    const CD = new Set;

    function ZD(DD) {
      if (DD !== cD) {
        cD = DD;
        for (const DD of CD) DD()
      }
    }

    function VD(DD) {
      var JD;
      return "string" === typeof DD && cD && null !== (JD = ID.get(DD.toLowerCase())) && void 0 !== JD ? JD : null
    }

    function bD(DD) {
      return CD.add(DD), () => {
        CD.delete(DD)
      }
    }
  },
  42244: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => UD
    });
    var kD = FD(41410);
    let sD = null;

    function UD(DD) {
      sD = DD
    }

    function xD() {
      const DD = sD;
      if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.yR)) return null;
      if ((0, kD.j)(DD)) return !1;
      try {
        return DD.yR()
      } catch (JD) {
        return (0, kD.k)(DD, JD), !1
      }
    }
  },
  41410: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      g: () => zD,
      j: () => xD,
      k: () => uD
    });
    var kD = FD(41158);
    class sD extends Error {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        super(`${DD}: the module trapped${FD?" in an earlier call":""}: ${String(JD)}`, {
          cause: JD
        }), this.site = DD, this.trap = JD, this.earlier = FD, this.name = "ModuleTrapError", JD instanceof Error && void 0 !== JD.stack && (this.stack = `${this.name}: ${this.message}\n${JD.stack}`)
      }
    }
    const UD = new WeakMap;

    function xD(DD) {
      return UD.has(DD)
    }

    function dD(DD, JD) {
      UD.has(DD) || UD.set(DD, JD)
    }

    function uD(DD, JD) {
      return !!(0, kD.e)(JD) && (dD(DD, JD), !0)
    }
    const pD = [
      ["error", DD => DD.error],
      ["unhandledrejection", DD => DD.reason]
    ];

    function zD(DD, JD, FD) {
      let xD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "function" === typeof globalThis.addEventListener ? globalThis : null;
      return UD.has(DD) ? Promise.reject(new sD(JD, UD.get(DD), !0)) : new Promise(((UD, uD) => {
        const zD = FD => {
            dD(DD, FD), eD(), uD(new sD(JD, FD))
          },
          jD = DD => {
            DD instanceof WebAssembly.RuntimeError ? zD(DD) : (eD(), uD(DD))
          },
          tD = pD.map((DD => {
            let [JD, FD] = DD;
            return [JD, DD => {
              const JD = FD(DD);
              (0, kD.e)(JD) && zD(JD)
            }]
          })),
          eD = () => {
            for (const [DD, JD] of tD) null === xD || void 0 === xD || xD.removeEventListener(DD, JD)
          };
        for (const [DD, JD] of tD) null === xD || void 0 === xD || xD.addEventListener(DD, JD);
        let yD;
        try {
          yD = FD()
        } catch (hD) {
          return void jD(hD)
        }
        yD.then((DD => {
          eD(), UD(DD)
        }), jD)
      }))
    }
  },
  41196: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => BD,
      B: () => hD,
      d: () => LD,
      g: () => tD,
      j: () => rD,
      n: () => yD,
      r: () => eD,
      v: () => SD,
      x: () => GD
    });
    var kD = FD(6908);
    const sD = 30,
      UD = 4;
    let xD = 0,
      dD = [],
      uD = !1,
      pD = !1,
      zD = Number.NEGATIVE_INFINITY,
      jD = [];

    function tD() {
      0 === xD && (uD = !1, pD = !1), xD++;
      let DD = !1;
      return () => {
        DD || (DD = !0, xD--)
      }
    }

    function eD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
      xD + dD.length === 0 && (uD = !1);
      const JD = {
        fps: DD
      };
      return dD.push(JD), () => {
        const DD = dD.indexOf(JD);
        DD >= 0 && dD.splice(DD, 1)
      }
    }

    function yD(DD) {
      DD && (pD = !0)
    }

    function hD() {
      return pD
    }

    function rD(DD) {
      uD = DD
    }

    function GD() {
      return xD > 0
    }

    function BD(DD) {
      return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
    }

    function LD(DD) {
      return jD.push(DD), () => {
        jD = jD.filter((JD => JD !== DD))
      }
    }

    function SD() {
      if (0 === jD.length) return;
      const DD = jD;
      jD = [];
      for (const FD of DD) try {
        FD()
      } catch (JD) {
        console.warn("[bloxd-previews] an after-draw callback threw", JD)
      }
    }
  },
  41618: (DD, JD, FD) => {
    function kD(DD) {
      return "fetch" === DD || "timeout" === DD || "integrity" === DD ? "download" : "browser"
    }
    FD.d(JD, {
      e: () => sD,
      g: () => uD,
      i: () => zD,
      m: () => dD,
      n: () => xD,
      q: () => pD,
      r: () => kD,
      t: () => UD
    });
    const sD = "https://discord.gg/playbloxd";

    function UD(DD, JD) {
      return "download" === DD ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === DD || "noContext" === DD || "graphicsLost" === DD ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${DD}Title`,
        help: `wasmUnsupported:${DD}Help${JD?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: JD ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: JD ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === DD ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function xD(DD, JD) {
      return {
        ...UD(DD, JD),
        help: JD ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${DD}StillHelp`
      }
    }

    function dD(DD) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${DD}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function uD(DD, JD) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: JD ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: DD.code
        },
        discordLink: JD,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function pD() {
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

    function zD(DD, JD, FD) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: FD ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: DD.reason
        },
        discordLink: null === DD.name,
        confirm: JD ? "general:reconnect" : DD.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  41158: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      e: () => UD,
      i: () => pD
    });
    var kD = FD(10);
    const sD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function UD(DD) {
      if (DD instanceof WebAssembly.RuntimeError) return !0;
      const JD = DD instanceof Error ? DD.stack : void 0;
      return "string" === typeof JD && sD.test(JD)
    }
    const xD = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function dD(DD) {
      var JD;
      let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(DD instanceof Error) || !xD.test(DD.message)) return {};
      if (!("detached" in FD)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kD.T)(null === (JD = (0, kD.M)(FD, "detached")) || void 0 === JD ? void 0 : JD.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const uD = 500;

    function pD(DD) {
      let JD = "[object Object]";
      try {
        JD = String(DD)
      } catch {}
      if ("[object Object]" !== JD) return JD;
      try {
        var FD, kD;
        return null !== (FD = null === (kD = JSON.stringify(DD)) || void 0 === kD ? void 0 : kD.slice(0, uD)) && void 0 !== FD ? FD : JD
      } catch {
        return JD
      }
    }
  },
  13478: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21429: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23374: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23380: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23389: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23393: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23401: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);