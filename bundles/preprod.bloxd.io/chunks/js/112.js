export const id = 112;
export const ids = [112, 282];
export const modules = {
  43363: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ak,
      g: () => Zk,
      j: () => fk,
      k: () => Uk,
      l: () => pk,
      m: () => nk
    });
    var Xk = Ck(62),
      Sk = Ck(83),
      Tk = Ck(4277),
      wk = Ck(4336),
      ik = Ck(13757),
      Gk = Ck(2756),
      Vk = Ck(5578),
      Yk = Ck(2417),
      dk = Ck(21),
      uk = Ck(447),
      Kk = Ck(1386),
      Qk = Ck(1994),
      Jk = Ck(13763),
      Pk = (Ck(43031), Ck(2002)),
      xk = Ck(1402);
    const ck = Object.entries(Tk.g),
      Ak = 3e4;

    function yk(kk) {
      return (0, Vk.b)("profileEffect_candyCanes2026" === kk && (0, wk.e)() ? `${kk} from pictures` : kk)
    }

    function Uk(kk) {
      return {
        index: kk,
        look: yk(ck[kk][0]),
        asTile: !1
      }
    }

    function Rk() {
      return null === Gk.gameBridge.untilState("players") ? Gk.gameBridge.latest("players") : null
    }

    function lk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rk();
      if ("all" === kk || Gk.gameBridge.latest("connectedGame").replay) return ck.map((kk => {
        let [ek] = kk;
        return ek
      }));
      if (null === ek) return [];
      const Ck = new Set;
      for (const Tk of ek.ids) {
        var Xk, Sk;
        Ck.add(null === (Xk = ek.byId[Tk]) || void 0 === Xk || null === (Sk = Xk.cosmetics) || void 0 === Sk ? void 0 : Sk.profileEffect)
      }
      return ck.flatMap((kk => {
        let [ek] = kk;
        return Ck.has(ek) ? [ek] : []
      }))
    }

    function pk(kk) {
      var ek;
      const Ck = Rk(),
        Xk = lk(kk, Ck).filter((kk => !(0, Vk.m)(yk(kk)))),
        Sk = null === Ck ? void 0 : function(kk) {
          var ek, Ck, Xk;
          return null === kk.localId ? void 0 : null !== (ek = null === (Ck = kk.byId[kk.localId]) || void 0 === Ck || null === (Xk = Ck.cosmetics) || void 0 === Xk ? void 0 : Xk.profileEffect) && void 0 !== ek ? ek : void 0
        }(Ck),
        Tk = null !== (ek = Xk.find((kk => kk === Sk))) && void 0 !== ek ? ek : Xk[0];
      return void 0 === Tk ? void 0 : ck.findIndex((kk => {
        let [ek] = kk;
        return ek === Tk
      }))
    }

    function nk() {
      for (const [kk, [ek]] of ck.entries()) {
        const Ck = (0, Vk.b)(ek),
          Xk = (0, Vk.m)(Ck) || (0, Vk.m)((0, Vk.g)(ek)),
          Sk = Uk(kk);
        if (Sk.look === Ck ? !Xk : !(0, Vk.m)(Sk.look)) return Sk;
        if (!Xk) return {
          index: kk,
          look: Ck,
          asTile: !0
        }
      }
    }

    function fk() {
      const [kk, ek] = (0, Xk.useState)(null), Ck = (0, Xk.useRef)((() => {})), Sk = (0, ik.k)("chat effect", (kk => {
        const Xk = "all" === (0, Yk.m)("chatWarm") ? "all" : "present",
          Sk = (0, ik.i)(Object.values(wk.b), Ak, {
            lowPriority: !0
          });
        let Tk = "drew",
          Gk = null,
          Qk = !1,
          Pk = !1,
          xk = !1,
          yk = !1,
          Rk = !1;
        const fk = () => {
            var kk;
            if (yk) return;
            yk = !0;
            const ek = Rk ? Tk : 0 === lk(Xk).length ? "found no effect worn" : "drew in the join's waits";
            (0, Jk.D)("chat effect", ek, performance.now() - (null !== (kk = Gk) && void 0 !== kk ? kk : performance.now()))
          },
          Zk = () => {
            xk = !1, fk()
          },
          ak = () => {
            const kk = pk(Xk);
            if (void 0 !== kk) return {
              line: Uk(kk),
              why: "worn"
            };
            const ek = function() {
              const kk = (0, Kk.A)(dk.b.get("menuStack"));
              return kk === uk.q.CUSTOMISATION || kk === uk.q.COSMETIC_SHOP || kk === uk.q.SEASON_PASS
            }() ? nk() : void 0;
            return void 0 === ek ? void 0 : {
              line: ek,
              why: "menu"
            }
          },
          qk = () => {
            void 0 !== ak() ? (xk = !0, kk.whenIdle((Ck => {
              const Xk = ak();
              if (void 0 === Xk) return Ck(), void Zk();
              const {
                line: Sk,
                why: Tk
              } = Xk;
              "menu" === Tk && fk();
              const wk = ck[Sk.index][0],
                ik = performance.now();
              ek(Sk);
              const Gk = (0, Vk.q)(Sk.look);
              kk.afterFrames((() => {
                ek(null), Gk(), Ck(), Rk = !0, yk && (0, Jk.e)(wk, performance.now() - ik, Tk), qk()
              }))
            }))) : Zk()
          };
        Ck.current = () => {
          !Pk || xk || kk.over() || kk.paused() || qk()
        }, kk.whenShown((() => {
          xk = !1, Pk = !1, ek(null), Gk ??= performance.now(), Sk.then((ek => {
            kk.over() || kk.paused() || Pk || (Qk || (Qk = !0, Tk = "decoded" === ek ? "drew" : "drew, its pictures timed out", (0, Jk.f)(Xk, lk("present"))), Pk = !0, Ck.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, Xk.useEffect)((() => Gk.gameBridge.subscribe("players", (() => {
        Ck.current()
      }))), []), (0, Qk.h)("appManagerUpdated|menuStack", (() => {
        Ck.current()
      })), Sk && null !== kk ? (0, xk.jsx)(Zk, {
        ...kk
      }) : null
    }

    function Zk(kk) {
      let {
        index: ek,
        asTile: Ck
      } = kk;
      const Xk = ck[ek];
      if (void 0 === Xk) return null;
      const [, Tk] = Xk;
      return (0, Sk.createPortal)((0, xk.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, xk.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, xk.jsx)(Tk, {
            className: Ck ? void 0 : "ChatMessageBackground",
            simple: !0
          }), (0, xk.jsx)("div", {
            className: "TextFromServer",
            children: (0, xk.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), (0, Pk.d)())
    }
  },
  43062: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => ck,
      g: () => Kk,
      h: () => yk,
      k: () => uk,
      m: () => Ak,
      p: () => xk
    });
    var Xk = Ck(40088),
      Sk = Ck(4791),
      Tk = Ck(4796),
      wk = Ck(13606),
      ik = Ck(1994),
      Gk = Ck(7345),
      Vk = Ck(62),
      Yk = Ck(83),
      dk = Ck(1402);

    function uk() {
      var kk;
      return (0, ik.i)(Sk.e, (0, Sk.x)()), (0, dk.jsx)(dk.Fragment, {
        children: null === (kk = (0, Sk.x)()) || void 0 === kk ? void 0 : kk.content
      })
    }

    function Kk(kk) {
      var ek;
      let {
        show: Ck
      } = kk;
      (0, ik.i)(Sk.e, (0, Sk.x)());
      const Gk = null === (ek = (0, Sk.x)()) || void 0 === ek ? void 0 : ek.menu;
      return (0, Vk.useEffect)((() => {
        var kk;
        Ck || (null === Gk || void 0 === Gk || null === (kk = Gk.onClose) || void 0 === kk || kk.call(Gk), (0, Tk.n)())
      }), [Ck, Gk]), (0, Vk.useEffect)((() => Ck ? (0, wk.f)(Tk.s, Tk.e) : void 0), [Ck]), (0, dk.jsx)(Xk.d, {
        showing: Ck,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gk || void 0 === Gk ? void 0 : Gk.content
      })
    }
    const Qk = new Map;

    function Jk(kk) {
      let ek = Qk.get(kk);
      return ek || (ek = new Gk.d, Qk.set(kk, ek)), ek
    }

    function Pk(kk) {
      let {
        placement: ek = "bottom"
      } = kk;
      const Ck = (0, Vk.useRef)(null);
      return (0, Vk.useLayoutEffect)((() => Jk(ek).claim(Ck.current)), [ek]), (0, dk.jsx)("div", {
        ref: Ck,
        id: `clientGameHud-${ek}`,
        style: {
          display: "contents"
        }
      })
    }

    function xk(kk) {
      return (0, Gk.f)(Jk(kk))
    }

    function ck(kk) {
      let {
        children: ek,
        placement: Ck = "bottom"
      } = kk;
      const Xk = xk(Ck);
      return Xk ? (0, Yk.createPortal)(ek, Xk) : null
    }
    const Ak = new Gk.d;

    function yk() {
      const kk = (0, Gk.f)(Ak);
      return (0, dk.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === kk ? void 0 : {
          "--top-hud-floor": `${kk}px`
        },
        children: (0, dk.jsx)(Pk, {
          placement: "topCentre"
        })
      })
    }
  },
  42977: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ak,
      f: () => nk,
      g: () => fk,
      j: () => lk,
      m: () => pk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(5620),
      ik = Ck(447),
      Gk = Ck(4762),
      Vk = Ck(7110),
      Yk = Ck(26),
      dk = Ck(2792),
      uk = Ck(34),
      Kk = Ck(2816),
      Qk = Ck(21),
      Jk = Ck(2725),
      Pk = Ck(1935),
      xk = Ck(13780),
      ck = Ck(2748),
      Ak = Ck(1510),
      yk = Ck(42985),
      Uk = Ck(1402);
    const Rk = 7e3;

    function lk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: ek
      } = (0, Qk.r)(["loadingOverlayVisible", "menuStack"]), Ck = (0, Vk.c)();
      return kk || ek.length > 0 || Ck
    }

    function pk(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(Ck);
      Sk.current = Ck;
      const Tk = (0, Xk.useRef)({
        card: kk,
        ms: 0
      });
      (0, Xk.useEffect)((() => {
        if (ek || null === kk) return;
        Tk.current.card !== kk && (Tk.current = {
          card: kk,
          ms: 0
        });
        const Ck = Tk.current,
          Xk = performance.now(),
          wk = setTimeout((() => {
            Sk.current()
          }), Rk - Ck.ms);
        return () => {
          clearTimeout(wk), Ck.ms += performance.now() - Xk
        }
      }), [ek, kk])
    }
    const nk = (0, Xk.memo)((function() {
      const {
        isTouchScreen: kk
      } = (0, Qk.r)(["isTouchScreen"]), ek = (0, Pk.y)();
      (0, wk.d)();
      const Ck = (0, Gk.i)("showBasicMovementControls"),
        [Sk, Vk] = (0, Xk.useState)("movement"),
        dk = "movement" === Sk,
        Kk = ek && !1 !== Ck;
      (0, Xk.useEffect)((() => {
        "padActions" !== Sk || Kk || Vk("done")
      }), [Sk, Kk]);
      const Jk = lk();
      pk("done" === Sk ? null : Sk, Jk, (() => {
        Vk("movement" === Sk && (0, Pk.m)() ? "padActions" : "done")
      }));
      const xk = uk.f.getItem(ik.gc) > 2,
        ck = (!kk || ek) && dk && !1 !== Ck,
        Ak = "padActions" === Sk && Kk,
        Rk = (0, Xk.useRef)(null);
      (0, yk.f)(!xk && !Jk && ck, Rk), (0, yk.f)(!xk && !Jk && Ak);
      const nk = !xk && ck;
      return (0, Xk.useEffect)((() => {
        nk && !Jk && Yk.k.Xd("controlsTutorialShown", "movement")
      }), [nk, Jk]), xk ? (0, Uk.jsx)(qk, {
        showingMovementControls: !1
      }) : (0, Uk.jsxs)(Uk.Fragment, {
        children: [ck ? (0, Uk.jsxs)("div", {
          ref: Rk,
          className: Tk()("ControlsTutorialDiv", {
            Covered: Jk
          }),
          children: [(0, Uk.jsx)(fk, {}), (0, Uk.jsx)(ak, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Uk.jsx)(ak, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Ak && (0, Uk.jsx)(Zk, {
          covered: Jk
        }), (0, Uk.jsx)(qk, {
          showingMovementControls: "done" !== Sk
        })]
      })
    }));

    function fk() {
      const kk = (0, Pk.y)();
      return (0, Uk.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Uk.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), kk && (0, Uk.jsx)(Jk.c, {
          noaAction: "forward"
        }), !kk && (0, Uk.jsxs)(Uk.Fragment, {
          children: [(0, Uk.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Uk.jsx)(Jk.c, {
              noaAction: "forward"
            })
          }), (0, Uk.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Uk.jsx)(Jk.c, {
              noaAction: "left"
            }), (0, Uk.jsx)(Jk.c, {
              noaAction: "backward"
            }), (0, Uk.jsx)(Jk.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Zk(kk) {
      let {
        covered: ek
      } = kk;
      const {
        t: Ck
      } = (0, Ak.D)(), Xk = (0, Gk.i)("useInventory");
      return (0, Uk.jsxs)("div", {
        className: Tk()("ControlsTutorialDiv", {
          Covered: ek
        }),
        children: [(0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Xk && (0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Uk.jsx)(ak, {
          header: Ck("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function ak(kk) {
      let {
        header: ek,
        noaAction: Ck
      } = kk;
      return (0, Uk.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Uk.jsx)("div", {
          className: "KeyHeader",
          children: ek
        }), (0, Uk.jsx)(Jk.c, {
          noaAction: Ck
        })]
      })
    }

    function qk(kk) {
      let {
        showingMovementControls: ek
      } = kk;
      const {
        isTouchScreen: Ck
      } = (0, Qk.r)(["isTouchScreen"]), Sk = (0, Pk.y)(), Tk = (0, ck.e)("OpenShop"), [wk, ik] = (0, Xk.useState)(!1), Vk = `SeenShopControls|${(0,Kk.h)("connectedGame",(kk=>kk.gameNameWithVariation))}`, Jk = () => (!(0, Pk.m)() || null !== (0, xk.e)("OpenShop")) && !uk.f.getItem(Vk) && dk.c.get("shopInfo") && !ek, Ak = () => (ik(!0), uk.f.setItem(Vk, !0), (0, Pk.m)() || Yk.k.Xd("showShopTouchTutorial"), setTimeout((() => {
        ik(!1)
      }), 7e3));
      (0, Xk.useEffect)((() => {
        let kk;
        const ek = Yk.k.subscribe("showShopTutorial", (() => {
          Jk() && (kk = Ak())
        }));
        return () => {
          clearTimeout(kk), Yk.k.unsubscribe(ek)
        }
      }), [ek]);
      const yk = (0, Xk.useRef)();
      return (0, Gk.g)("currencyAmounts", (kk => {
        if (Jk()) {
          let Ck = !1;
          const Xk = dk.c.get("shopInfo");
          for (const Sk in Xk) {
            for (const Tk in Xk[Sk].items) {
              var ek;
              const wk = Xk[Sk].items[Tk];
              if (void 0 !== wk.currency && kk[wk.currency] && wk.cost <= kk[wk.currency].amount && (null === (ek = wk.hidden) || void 0 === ek || !ek)) {
                Ck = !0;
                break
              }
            }
            if (Ck) break
          }
          Ck && (yk.current = Ak())
        }
      })), (0, Xk.useEffect)((() => () => {
        clearTimeout(yk.current)
      }), [ek]), !wk || Sk && !Tk ? null : (0, Uk.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: Ck && !Sk ? null : (0, Uk.jsx)(ak, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  42963: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Ex
    });
    Ck(42957);
    var Xk = Ck(2632),
      Sk = Ck(2043),
      Tk = Ck(62),
      wk = Ck(1363),
      ik = Ck.n(wk),
      Gk = Ck(42969),
      Vk = Ck(1994),
      Yk = Ck(2721),
      dk = Ck(1402);

    function uk() {
      const kk = 2e3,
        [ek, Ck] = (0, Tk.useState)(null),
        [Xk, Sk] = (0, Tk.useState)(null),
        wk = (0, Tk.useRef)(null);
      (0, Vk.h)("showBottomMessage", (ek => {
        let {
          message: Ck,
          timeoutLength: Xk = kk,
          type: Tk,
          raised: ik
        } = ek;
        Sk({
          message: Ck,
          type: Tk,
          raised: ik
        }), clearTimeout(wk.current), wk.current = setTimeout((() => {
          Sk(null)
        }), Xk)
      })), (0, Vk.h)("hideBottomMessage", (kk => {
        Sk((ek => (null === ek || void 0 === ek ? void 0 : ek.message) === kk ? null : ek))
      })), (0, Vk.h)("showPermanentBottomMessage", (kk => {
        Ck(kk)
      })), (0, Tk.useEffect)((() => ((0, Gk.b)((() => {
        Ck(null)
      })), () => {
        clearTimeout(wk.current)
      })), []);
      const uk = Xk || ek;
      return uk ? (0, dk.jsx)("div", {
        className: ik()("BottomScreenMessage", uk.type, {
          Raised: uk.raised
        }),
        children: (0, dk.jsx)(Yk.c, {
          text: uk.message
        })
      }) : null
    }
    var Kk = Ck(26),
      Qk = Ck(2756),
      Jk = Ck(2079),
      Pk = Ck(4765);

    function xk() {
      let kk;
      const ek = () => {
          clearTimeout(kk), kk = setTimeout((() => {
            Qk.gameBridge.latest("connectedGame").replay || (Kk.k.Xd("kickedForAfk"), Qk.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Jk.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        Ck = () => {
          clearTimeout(kk)
        };
      return window.addEventListener("focus", Ck), window.addEventListener("blur", ek), () => {
        window.removeEventListener("blur", ek), window.removeEventListener("focus", Ck), clearTimeout(kk)
      }
    }
    var ck = Ck(42977),
      Ak = Ck(21),
      yk = Ck(4762),
      Uk = Ck(34),
      Rk = Ck(1510);
    const lk = "SeenSurvivalTouchArm";

    function pk() {
      return (0, dk.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, dk.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const nk = (0, Tk.memo)((function() {
      const {
        t: kk
      } = (0, Rk.D)(), ek = (0, ck.j)(), [Ck, Xk] = (0, Tk.useState)((() => !Uk.f.getItem(lk))), Sk = (0, Tk.useRef)(0);
      if ((0, Tk.useEffect)((() => {
          if (!Ck || ek) return;
          Uk.f.setItem(lk, !0);
          const kk = performance.now(),
            Tk = setTimeout((() => {
              Xk(!1)
            }), 9e3 - Sk.current);
          return () => {
            clearTimeout(Tk), Sk.current += performance.now() - kk
          }
        }), [Ck, ek]), !Ck) return null;
      const wk = [
        ["Stick", kk("controls:touchCardMove")],
        ["Swipe", kk("controls:touchCardLook")],
        ["Hold", kk("controls:touchCardBreak")],
        ["Jump", kk("controls:touchCardJump")]
      ];
      return (0, dk.jsx)("div", {
        className: ik()("TouchControlsCard", {
          Covered: ek
        }),
        children: wk.map((kk => {
          let [ek, Ck] = kk;
          return (0, dk.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, dk.jsxs)("div", {
              className: ik()("TouchCardPicture", ek),
              children: [(0, dk.jsx)("div", {
                className: "TouchCardMark"
              }), (0, dk.jsx)(pk, {})]
            }), (0, dk.jsx)("div", {
              children: Ck
            })]
          }, ek)
        }))
      })
    }));
    var fk = Ck(5620),
      Zk = Ck(2501),
      ak = Ck(4247);

    function qk() {
      var kk;
      const ek = null === (kk = document.querySelector(".JoystickZone")) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
      return ek && ek.width > 0 ? ek : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const bk = (0, Tk.memo)((function() {
        const {
          t: kk
        } = (0, Rk.D)(), ek = (0, ck.j)();
        (0, fk.d)();
        const [Ck, Xk] = (0, Tk.useState)((() => Uk.f.getItem(lk) ? null : "move")), Sk = (0, Tk.useRef)({
          step: Ck,
          covered: ek
        });
        Sk.current = {
          step: Ck,
          covered: ek
        };
        const wk = null !== Ck;
        (0, Tk.useEffect)((() => {
          if (wk) return (0, ak.e)()
        }), [wk]), (0, Tk.useEffect)((() => {
          if (!wk) return;
          const kk = new Map,
            ek = new Map,
            Ck = Ck => {
              if (Sk.current.covered) return;
              const Tk = qk();
              for (const Vk of Array.from(Ck.changedTouches)) {
                const Ck = (wk = Tk, ik = Vk.clientX, Gk = Vk.clientY, ik >= wk.left && ik <= wk.right && Gk >= wk.top && Gk <= wk.bottom);
                ek.set(Vk.identifier, {
                  x: Vk.clientX,
                  onStick: Ck
                }), "break" !== Sk.current.step || Ck || kk.set(Vk.identifier, setTimeout((() => {
                  Xk("done")
                }), 700))
              }
              var wk, ik, Gk
            },
            Tk = kk => {
              for (const Ck of Array.from(kk.changedTouches)) {
                const kk = ek.get(Ck.identifier);
                void 0 === kk || Sk.current.covered || ("move" === Sk.current.step && kk.onStick ? Xk("look") : "look" === Sk.current.step && !kk.onStick && Math.abs(Ck.clientX - kk.x) > 30 && Xk("break"))
              }
            },
            ik = Ck => {
              for (const Xk of Array.from(Ck.changedTouches)) clearTimeout(kk.get(Xk.identifier)), kk.delete(Xk.identifier), ek.delete(Xk.identifier)
            };
          return document.addEventListener("touchstart", Ck, {
            passive: !0
          }), document.addEventListener("touchmove", Tk, {
            passive: !0
          }), document.addEventListener("touchend", ik, {
            passive: !0
          }), document.addEventListener("touchcancel", ik, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", Ck), document.removeEventListener("touchmove", Tk), document.removeEventListener("touchend", ik), document.removeEventListener("touchcancel", ik);
            for (const ek of kk.values()) clearTimeout(ek)
          }
        }), [wk]), (0, Tk.useEffect)((() => {
          wk && !ek && Uk.f.setItem(lk, !0)
        }), [wk, ek]);
        const [, Gk] = (0, Tk.useState)(0);
        if ((0, Tk.useEffect)((() => {
            if ("move" !== Ck) return;
            const kk = setInterval((() => {
              Gk((kk => kk + 1))
            }), 500);
            return () => {
              clearInterval(kk)
            }
          }), [Ck]), (0, Tk.useEffect)((() => {
            if ("done" !== Ck) return;
            const kk = setTimeout((() => {
              Xk(null)
            }), 2500);
            return () => {
              clearTimeout(kk)
            }
          }), [Ck]), null === Ck) return null;
        const Vk = {
            move: kk("controls:touchCoachMove"),
            look: kk("controls:touchCoachLook"),
            break: kk("controls:touchCoachBreak"),
            done: kk("controls:touchCoachDone")
          } [Ck],
          Yk = "move" === Ck ? function() {
            var kk;
            const ek = null === (kk = document.querySelector(".JoystickBase")) || void 0 === kk ? void 0 : kk.getBoundingClientRect(),
              Ck = ek && ek.width > 0 ? ek : qk();
            return {
              left: Ck.right + 4 * (0, Zk.getRemInPx)(),
              top: Ck.top + Ck.height / 2
            }
          }() : null;
        return (0, dk.jsxs)("div", {
          className: ik()("TouchControlsCoach", `Step-${Ck}`, {
            Covered: ek
          }),
          children: ["done" !== Ck && (0, dk.jsxs)("div", {
            className: "TouchCoachTarget",
            style: Yk ? {
              left: Yk.left,
              top: Yk.top
            } : void 0,
            children: ["move" !== Ck && (0, dk.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, dk.jsx)(pk, {})]
          }), (0, dk.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== Ck && (0, dk.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(Ck) + 1, "/3"
              ]
            }), Vk]
          })]
        })
      })),
      rk = (0, Tk.memo)((function() {
        const kk = (0, yk.i)("survivalOnboarding"),
          {
            isTouchScreen: ek
          } = (0, Ak.r)(["isTouchScreen"]);
        return kk ? (0, dk.jsxs)(dk.Fragment, {
          children: [ek && "coach" === kk.touch && (0, dk.jsx)(bk, {}), ek && "card" === kk.touch && (0, dk.jsx)(nk, {})]
        }) : null
      }));
    var Mk = Ck(2921);

    function jk(kk) {
      let {
        goals: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), {
        steps: Xk,
        current: Sk
      } = ek, Tk = Xk.filter((kk => kk.done)).length, wk = Xk[Sk];
      return (0, dk.jsxs)("div", {
        className: ik()("StarterGoalsCard", {
          AllDone: void 0 === wk
        }),
        children: [(0, dk.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, dk.jsx)("span", {
            children: Ck("classicGame:starterGoalsTitle")
          }), (0, dk.jsxs)("span", {
            children: [Tk, "/", Xk.length]
          })]
        }), wk && (0, dk.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, dk.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, dk.jsx)(Mk.d, {
              itemName: wk.icon,
              amount: 0
            })
          }), (0, dk.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, dk.jsx)("div", {
              children: Ck(wk.textKey)
            }), (0, dk.jsx)("div", {
              className: "StarterGoalsHint",
              children: Ck(wk.hintKey)
            })]
          })]
        }, wk.textKey)]
      })
    }
    var Lk = Ck(1917);
    const zk = (0, Tk.memo)((function() {
      return (0, fk.d)(), (0, dk.jsx)(hk, {})
    }));
    class hk extends Tk.Component {
      constructor(kk) {
        super(kk), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = Kk.k.subscribe("TopRightHelper", (kk => {
          this.showQueue.push(kk), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        Kk.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(kk, ek) {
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
        let kk, ek, Ck, Xk, Sk, Tk = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, kk = "slideIn") : "slideOut" === this.state.currState ? kk = "slideOut" : null === this.currMessage && (Tk = !1), this.currMessage) {
          const Tk = this.currMessage.color || "rgb(102, 102, 102)";
          ek = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === kk ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, Ck = {
            backgroundColor: Tk
          }, Xk = {
            animation: "2s " + ("slideOut" === kk ? "CloseNotification" : "ExpandNotification")
          }, Sk = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === kk ? "textDisappear" : "textAppear")
          }
        }
        return Tk ? (0, dk.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...ek
          },
          children: [(0, dk.jsx)("div", {
            className: "LeftSide",
            style: Ck,
            children: (0, dk.jsx)(Lk.c, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, dk.jsx)("div", {
            className: "RightSide",
            style: Xk,
            children: (0, dk.jsx)("div", {
              className: "HelperText",
              style: Sk,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var Dk = Ck(4181),
      Ek = Ck(11132),
      sk = Ck(3033),
      Ik = Ck(13795),
      tk = Ck(7110),
      Wk = Ck(156),
      Hk = Ck(447),
      vk = Ck(2928),
      mk = Ck(2816);
    const Ok = -2;
    var gk = Ck(40105),
      Nk = Ck(1935);
    const Bk = (kk, ek) => (null === kk || void 0 === kk ? void 0 : kk.idx) === ek ? kk.amount : null,
      Fk = (kk, ek) => {
        let Ck = kk,
          Xk = !1;
        for (const Sk of ek) null !== Sk && (Xk = !0, Ck > 0 && (Ck -= Sk));
        return {
          displayedAmt: Ck,
          shown: !Xk || Ck > 0
        }
      };
    const ke = kk => {
      let {
        idx: ek
      } = kk;
      return (0, Nk.y)() ? null : (0, dk.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: ek < 9 ? ek + 1 : 0
      })
    };

    function ee(kk) {
      let {
        idx: ek,
        draggedInfo: Ck,
        specialItemInfo: Xk,
        craftFlyHoldbackInfo: Sk,
        ...Tk
      } = kk;
      const wk = ek === Ok ? Xk : null;
      return (0, dk.jsx)(Ce, {
        idx: ek,
        draggedHeld: Bk(Ck, ek),
        specialHeld: Bk(Xk, ek),
        craftHeld: Bk(Sk, ek),
        specialName: null === wk || void 0 === wk ? void 0 : wk.name,
        specialAmount: null === wk || void 0 === wk ? void 0 : wk.amount,
        specialAttributes: null === wk || void 0 === wk ? void 0 : wk.attributes,
        ...Tk
      })
    }
    const Ce = (0, Tk.memo)((function(kk) {
      var ek, Ck, Xk;
      let {
        idx: Sk,
        setHovered: Tk,
        pointerDown: wk,
        pointerUp: Gk,
        draggedHeld: Vk,
        specialHeld: Yk,
        craftHeld: uk,
        specialName: Kk,
        specialAmount: Jk,
        specialAttributes: Pk,
        defaultIconB64: xk = null,
        variation: ck,
        isSelected: Ak = !1,
        hotbarHighlighted: yk = !1,
        hoverDisabled: Uk = !1,
        showNumber: Rk = !1,
        showNewDot: lk = !1
      } = kk;
      const pk = (0, mk.h)("inventory", (kk => Sk === Ok ? null : (0, gk.j)(kk, Sk)));
      let nk, fk, Zk, ak;
      if (Sk === Ok) void 0 !== Kk && (nk = Kk, Zk = Jk, ak = Pk);
      else if (pk) {
        var qk;
        nk = pk.name, fk = pk.icon, Zk = null !== (qk = pk.amount) && void 0 !== qk ? qk : 0, ak = pk.attributes
      }
      const bk = null === (ek = ak) || void 0 === ek || null === (Ck = ek.customAttributes) || void 0 === Ck ? void 0 : Ck.enchantmentTier,
        rk = (0, vk.i)(ak),
        {
          displayedAmt: jk,
          shown: Lk
        } = Fk(Zk, [Vk, Yk, uk]),
        zk = nk && Lk,
        hk = void 0 !== ck && function(kk, ek) {
          const {
            enchantable: Ck,
            salvageable: Xk
          } = Qk.gameBridge.latest("stationItems");
          return "Enchanting Table" === kk ? !0 === Ck[ek] : "Salvaging Table" === kk && !0 === Xk[ek]
        }(ck, nk);
      return (0, dk.jsxs)("div", {
        className: ik()("InvenItem", {
          Highlighted: zk && hk,
          Selected: Ak,
          HotbarHighlighted: yk,
          HoverDisabled: Uk
        }),
        onPointerEnter: () => {
          null === Tk || void 0 === Tk || Tk(!0)
        },
        onPointerLeave: () => {
          null === Tk || void 0 === Tk || Tk(!1)
        },
        onPointerDown: wk,
        onPointerUp: Gk,
        "data-inven-idx": Sk,
        children: [zk && (0, dk.jsx)(Mk.d, {
          itemName: null !== (Xk = fk) && void 0 !== Xk ? Xk : nk,
          amount: jk,
          enchantmentTier: bk,
          bar: rk
        }), zk && lk && (0, dk.jsx)("div", {
          className: "InvenItemNewDot"
        }), Rk && (0, dk.jsx)(ke, {
          idx: Sk
        }), xk && !zk && (0, dk.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${xk})`
          }
        })]
      })
    }));
    var Xe = Ck(13571),
      Se = Ck(42994);

    function oe(kk) {
      var ek, Ck, Xk, Sk;
      let {
        slotIdx: wk
      } = kk;
      const Gk = (0, mk.h)("hotbar", (kk => {
          var ek;
          return null !== (ek = kk.items[wk]) && void 0 !== ek ? ek : null
        })),
        uk = (0, mk.h)("hotbar", (kk => kk.ammo)),
        Kk = (0, yk.e)("maxAuraLevel"),
        Qk = (0, tk.c)(),
        Jk = (0, Dk.e)(),
        Pk = (0, Tk.useMemo)((() => {
          if (Gk) {
            var kk, ek, Ck, Xk;
            const ik = Gk.displayName,
              Vk = [],
              Yk = Array.isArray(ik) ? ik : [ik],
              dk = {
                fontStyle: null !== (kk = Gk.attributes.customAttributes) && void 0 !== kk && kk.author ? "italic" : "normal"
              };
            for (const kk of Yk) kk.str ? Vk.push(kk) : Vk.push({
              str: kk,
              style: dk
            });
            if (null !== (ek = Gk.attributes.customAttributes) && void 0 !== ek && ek.enchantments) {
              Vk.push(" ");
              const kk = Object.entries(Gk.attributes.customAttributes.enchantments).sort(((kk, ek) => ek[1] - kk[1])),
                ek = Gk.attributes.customAttributes.enchantmentData;
              for (const [Ck, Xk] of kk) {
                var Sk, Tk;
                const kk = null !== (Sk = null === ek || void 0 === ek || null === (Tk = ek[Ck]) || void 0 === Tk ? void 0 : Tk.icon) && void 0 !== Sk ? Sk : `${Ck} Enchantment`;
                var wk;
                if (Xk < 4)
                  for (let ek = 0; ek < Xk; ek++) Vk.push({
                    icon: kk,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else Vk.push({
                  icon: kk,
                  style: {
                    fontSize: "1.5em"
                  }
                }), Vk.push(null !== (wk = (0, Wk.C)(Xk)) && void 0 !== wk ? wk : Xk.toString())
              }
            }
            return {
              displayName: Vk,
              enchantmentTier: null !== (Ck = null === (Xk = Gk.attributes.customAttributes) || void 0 === Xk ? void 0 : Xk.enchantmentTier) && void 0 !== Ck ? Ck : null
            }
          }
          return {
            displayName: null,
            enchantmentTier: null
          }
        }), [null === Gk || void 0 === Gk ? void 0 : Gk.name, wk, null === Gk || void 0 === Gk ? void 0 : Gk.instance, null === Gk || void 0 === Gk ? void 0 : Gk.displayName]),
        {
          displayName: xk,
          enchantmentTier: ck
        } = Pk,
        [Ak, Uk] = (0, Tk.useState)(null);
      (0, Tk.useEffect)((() => {
        var kk;
        if (void 0 !== (null === Gk || void 0 === Gk || null === (kk = Gk.attributes.customAttributes) || void 0 === kk ? void 0 : kk.shotsLeft)) return;
        const ek = setTimeout((() => {
          Uk(Pk)
        }), 2e3);
        return () => {
          clearTimeout(ek)
        }
      }), [Pk]);
      const Rk = null === Gk || void 0 === Gk || null === (ek = Gk.attributes.customAttributes) || void 0 === ek ? void 0 : ek.shotsLeft,
        lk = void 0 === Rk ? null : (0, dk.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Rk}|${Gk.requiresAmmo?`${uk}x${Gk.clipSize}`:Gk.clipSize}`
        }),
        pk = (0, Xe.j)();
      (0, Vk.h)(Se.f, Jk);
      const nk = Gk && null !== (Ck = null === (Xk = (0, Se.k)()) || void 0 === Xk ? void 0 : Xk(Gk)) && void 0 !== Ck ? Ck : null;
      return (0, dk.jsx)(dk.Fragment, {
        children: Pk === Ak || !Gk || pk.showing || Qk ? null : (0, dk.jsxs)("div", {
          className: ik()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Kk,
            Enchanted: null !== ck
          }),
          style: {
            "--enchantmentColour": null !== (Sk = Wk.jb[ck]) && void 0 !== Sk ? Sk : Wk.jb.None,
            "--duration": ck ? (0, Wk.ib)(ck) + "s" : void 0
          },
          children: [nk, null === nk && ck && (0, dk.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, dk.jsx)(Yk.c, {
              text: xk
            }), lk]
          }), null === nk && (0, dk.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, dk.jsx)(Yk.c, {
              text: xk
            }), lk]
          })]
        })
      })
    }
    let Te = 0;

    function we() {
      return Te += 1, Te
    }

    function ie(kk, ek) {
      let Ck = 0;
      for (const Xk of kk) "ingredient" !== Xk.kind && Xk.ti === ek && (Ck += Xk.amount);
      return Ck > 0 ? {
        idx: ek,
        amount: Ck
      } : null
    }

    function Ge(kk) {
      var ek, Ck;
      let {
        anim: Xk,
        onComplete: Sk
      } = kk;
      const wk = null !== (ek = Xk.delayMs) && void 0 !== ek ? ek : 0,
        Gk = null !== (Ck = Xk.durationMs) && void 0 !== Ck ? Ck : 350,
        [Vk, Yk] = (0, Tk.useState)(Xk.from),
        [uk, Kk] = (0, Tk.useState)(0 === wk),
        [Qk, Jk] = (0, Tk.useState)(!1),
        Pk = (0, Tk.useRef)(!1);
      return (0, Tk.useEffect)((() => {
        let kk, ek;
        const Ck = () => {
            Pk.current = !0, Kk(!0), kk = requestAnimationFrame((() => {
              ek = requestAnimationFrame((() => {
                Yk({
                  x: Xk.to.x,
                  y: Xk.to.y
                }), Jk(!0)
              }))
            }))
          },
          Tk = Pk.current ? 0 : wk;
        let ik;
        Tk > 0 ? ik = setTimeout(Ck, Tk) : Ck();
        const Vk = setTimeout((() => {
          Sk(Xk.id)
        }), Tk + Gk + 50);
        return () => {
          clearTimeout(ik), cancelAnimationFrame(kk), cancelAnimationFrame(ek), clearTimeout(Vk)
        }
      }), [Xk.id, Xk.to.x, Xk.to.y, Sk, wk, Gk]), (0, dk.jsx)("div", {
        className: ik()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === Xk.kind,
          Waiting: !uk,
          Arrived: Qk
        }),
        style: {
          left: Vk.x,
          top: Vk.y,
          "--fly-duration": `${Gk}ms`
        },
        children: (0, dk.jsx)(Mk.d, {
          itemName: Xk.itemName,
          amount: Xk.amount
        })
      })
    }
    var Ve = Ck(1369),
      Ye = Ck(1386),
      de = Ck(435),
      ue = Ck(8472),
      Ke = Ck(8467),
      Qe = Ck(4924),
      Je = Ck(7059),
      Pe = Ck(8445),
      xe = Ck(8414),
      ce = Ck(8460);
    var Ae = Ck(8423),
      ye = Ck(1411);
    const Ue = "--touch-hotbar-moved-keys-reach";

    function Re(kk) {
      var ek, Ck, Xk;
      const Sk = kk.documentElement,
        Tk = Sk.classList,
        wk = null === (ek = kk.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === ek ? void 0 : ek.closest(".BottomMiddleElements"),
        ik = kk.querySelector(".EntireInventoryWrapper"),
        Gk = null === ik || void 0 === ik ? void 0 : ik.querySelector(".Inventory");
      if (!Tk.contains("TouchHotbar") || !Tk.contains("TouchHotbarKeysAbove") || !Pe.j.some((kk => Tk.contains(kk))) || null === wk || void 0 === wk || !wk.classList.contains("TouchInventoryOpen") || !ik || !Gk || !1 !== (null === (Ck = kk.defaultView) || void 0 === Ck || null === (Xk = Ck.matchMedia) || void 0 === Xk ? void 0 : Xk.call(Ck, ye.c).matches)) return void Sk.style.removeProperty(Ue);
      const Vk = Sk.style.getPropertyValue(Ue);
      Sk.style.setProperty(Ue, "0px");
      const Yk = Gk.getBoundingClientRect();
      if (0 === Yk.width) return void("" === Vk ? Sk.style.removeProperty(Ue) : Sk.style.setProperty(Ue, Vk));
      const dk = Array.from(wk.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        uk = dk.filter((kk => kk.hasAttribute("data-pressing"))).map((kk => {
          const ek = kk.style.transform;
          return kk.style.transform = "none", {
            key: kk,
            own: ek
          }
        })),
        Kk = dk.map(Ae.g).filter((kk => null !== kk));
      for (const {
          key: Qk,
          own: Jk
        }
        of uk) Qk.style.transform = Jk;
      Sk.style.setProperty(Ue, `${function(kk,ek,Ck){const Xk=kk.filter((kk=>kk.left<ek.right+Pe.c&&kk.right>ek.left-Pe.c));if(0===Xk.length)return 0;const Sk=Math.min(...Xk.map((kk=>kk.top)));return Math.max(0,Math.ceil(Ck-Sk))}(Kk,Yk,ik.getBoundingClientRect().bottom)}px`)
    }
    var le = Ck(1588),
      pe = Ck(2384),
      ne = Ck(40145),
      fe = Ck(40121),
      Ze = Ck(4791);
    const ae = new Set(["inventory", "ironChestPasskeyInput"]);
    var qe = Ck(7246),
      be = Ck(3053);
    const re = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      Me = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let je = null;

    function Le() {
      var kk, ek;
      return null !== (kk = null === (ek = je) || void 0 === ek ? void 0 : ek.state) && void 0 !== kk ? kk : null
    }

    function ze(kk) {
      const ek = function(kk) {
          return Me.flatMap((ek => {
            if ("draggedInfo" !== ek && "specialItemInfo" !== ek) return [kk[ek]];
            const Ck = kk[ek];
            return [Ck, ...re.map((kk => null === Ck || void 0 === Ck ? void 0 : Ck[kk]))]
          }))
        }(kk),
        Ck = null === je || (Xk = je.key, Sk = ek, !Xk.every(((kk, ek) => Object.is(kk, Sk[ek]))));
      var Xk, Sk;
      je = {
        state: kk,
        key: ek
      }, Ck && Kk.k.Xd("inventoryDraggedItemUpdated", kk)
    }

    function he() {
      je = null
    }
    const De = (0, Tk.memo)((function() {
        const [kk, ek] = (0, Tk.useState)(0), Ck = (0, yk.i)("useFullInventory"), Xk = (0, yk.e)("highlightedHotbarSlots"), {
          isTouchScreen: Sk,
          deathScreenShown: wk
        } = (0, Ak.r)(["isTouchScreen", "deathScreenShown"]), Gk = (0, Ve.q)(), Yk = null !== Gk && "inventory" !== Gk, uk = (0, be.b)(), Kk = function(kk, ek, Ck) {
          return kk && !ek && !Ck
        }(wk, uk, (0, qe.o)()), Jk = (0, Ke.i)(), Pk = Sk && "above" === Jk;
        (0, ue.d)(Sk, Jk, Ck);
        const [xk, ck] = (0, Ek.b)("changedHotbarUsingNumkeys", !0), Uk = (0, mk.h)("hotbar", (kk => kk.selectedSlot)), Rk = null !== Uk && void 0 !== Uk ? Uk : kk, lk = (0, tk.f)(), pk = (0, Dk.e)(), nk = (0, Tk.useRef)(Le()), fk = (0, Vk.i)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, Vk.h)("inventoryDraggedItemUpdated", (kk => {
          nk.current = kk, pk()
        })), (0, Tk.useEffect)((() => {
          const kk = Le();
          kk !== nk.current && (nk.current = kk, pk())
        }), [pk]), (0, mk.c)("hotbarScrolled", (kk => {
          null === Uk && ak(kk)
        })), (0, mk.c)("hotbarSlotRequested", (kk => {
          Zk(kk), ck(!1)
        })), (0, mk.c)("numberKeyPressed", (() => {
          ck(!1)
        })), (0, mk.c)("hotbarDropRequested", (kk => {
          if (lk) return;
          const ek = Qk.gameBridge.latest("hotbar").items[Rk];
          if (ek) {
            var Ck;
            const Xk = kk && null !== (Ck = ek.amount) && void 0 !== Ck ? Ck : 1;
            Qk.gameBridge.send("removeInventoryItem", {
              slot: Rk,
              amount: Xk,
              drop: !0
            })
          }
        }));
        const Zk = kk => {
            Qk.gameBridge.send("selectHotbarSlot", kk), ek(kk)
          },
          ak = kk => {
            lk || Zk((Rk + kk + de.m) % de.m)
          };
        let qk, bk = null,
          rk = null,
          Mk = kk => kk => {},
          jk = kk => ek => {
            lk || Zk(kk)
          },
          Lk = kk => kk => {},
          zk = [];
        if (uk) {
          var hk;
          const kk = nk.current;
          if (null === kk || void 0 === kk || !kk.setHovered) return (0, dk.jsx)("div", {
            className: ik()("HotBarContainer", {
              Touch: Sk,
              KeysAbove: Pk
            }),
            children: (0, dk.jsx)("div", {
              className: "HotBar"
            })
          });
          bk = kk.draggedInfo, rk = kk.specialItemInfo, Mk = kk.setHovered, jk = kk.pointerDown, Lk = kk.pointerUp, qk = kk.variation, zk = null !== (hk = kk.craftFlyAnims) && void 0 !== hk ? hk : []
        }
        return (0, dk.jsxs)("div", {
          className: ik()("HotBarContainer", {
            Touch: Sk,
            PopupOpen: Sk && Yk,
            KeysAbove: Pk
          }),
          children: [(0, dk.jsxs)("div", {
            className: ik()("HotBar", {
              HoverDisabled: fk
            }),
            children: [Sk && (0, dk.jsx)(Ee, {
              useFullInventory: Ck,
              inventoryOpen: uk,
              bagHidden: Kk
            }), !Sk && (0, dk.jsxs)(dk.Fragment, {
              children: [(0, dk.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, dk.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, dk.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((kk, ek) => (0, dk.jsx)(ee, {
                idx: ek,
                draggedInfo: bk,
                specialItemInfo: rk,
                craftFlyHoldbackInfo: ie(zk, ek),
                setHovered: Mk(ek),
                pointerDown: jk(ek),
                pointerUp: Lk(ek),
                variation: qk,
                isSelected: ek === Rk,
                hotbarHighlighted: !0 === (null === Xk || void 0 === Xk ? void 0 : Xk.includes(ek)),
                hoverDisabled: fk,
                showNumber: xk && !Sk
              }, ek)))
            }), !Sk && (0, dk.jsxs)(dk.Fragment, {
              children: [(0, dk.jsx)("div", {
                className: "HotBarFiller"
              }), (0, dk.jsxs)("div", {
                className: ik()("HotBarBagStack", {
                  NoBag: !Ck
                }),
                children: [(0, dk.jsx)(se, {
                  holdingItem: null !== bk
                }), (0, dk.jsx)("div", {
                  className: ik()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !Ck || Kk
                  }),
                  onPointerDown: We,
                  children: (0, dk.jsx)(He, {})
                })]
              })]
            })]
          }), (0, dk.jsx)(oe, {
            slotIdx: Rk
          })]
        })
      })),
      Ee = (0, Tk.memo)((function(kk) {
        let {
          useFullInventory: ek,
          inventoryOpen: Ck,
          bagHidden: Xk
        } = kk;
        const Sk = (0, yk.e)("maxAuraLevel"),
          wk = (0, Tk.useRef)(null),
          Gk = (0, tk.d)(),
          Vk = (0, Ik.c)() && !Gk;
        return (0, ue.g)(wk, Vk, Ck),
          function(kk, ek, Ck) {
            (0, Tk.useLayoutEffect)((() => {
              var ek;
              const Xk = null === (ek = kk.current) || void 0 === ek ? void 0 : ek.closest(".BottomMiddleElements");
              if (!Xk || Ck) return;
              const Sk = document.querySelector(ce.k),
                Tk = document.querySelector(ce.c),
                wk = new ResizeObserver((() => {
                  Qk(!1)
                }));
              let ik = "";
              const Gk = new MutationObserver((kk => {
                  const ek = (0, ce.r)(kk[0].target);
                  ek !== ik && (ik = ek, Qk(!1))
                })),
                Vk = new MutationObserver((() => {
                  Qk(!1)
                })),
                Yk = () => {
                  wk.disconnect(), Gk.disconnect(), Vk.disconnect();
                  const kk = document.querySelector(ce.g);
                  kk && Vk.observe(kk, {
                    childList: !0
                  });
                  const ek = document.querySelector(".JoystickZone"),
                    Ck = null === ek || void 0 === ek ? void 0 : ek.querySelector(".Joystick");
                  Ck && (ik = (0, ce.r)(Ck), Gk.observe(Ck, {
                    attributes: !0,
                    attributeFilter: ["class", "style"]
                  }));
                  for (const Sk of [ek, document.querySelector(".BottomRightElements"), Xk, Xk.querySelector(".HotBarGameItemsContainer"), ...(0, Pe.y)(Xk), ...Xk.querySelectorAll(Pe.i), ...document.querySelectorAll(ce.l), kk]) Sk && wk.observe(Sk)
                };
              let dk = null,
                uk = !1;
              const Qk = kk => {
                  uk ||= kk, dk ??= requestAnimationFrame((() => {
                    dk = null, uk && (uk = !1, Yk()), (0, xe.h)(document)
                  }))
                },
                Jk = new MutationObserver((() => {
                  Qk(!0)
                }));
              Jk.observe(Xk, {
                childList: !0
              });
              for (const kk of (0, Pe.A)(Xk)) Jk.observe(kk, {
                childList: !0,
                subtree: !0
              });
              Jk.observe(Sk, {
                childList: !0,
                subtree: !0
              }), Jk.observe(Tk, {
                childList: !0
              }), (0, xe.h)(document), Yk();
              const Pk = () => {
                  Qk(!0)
                },
                xk = [(0, Kk.l)(Qe.e, Pk), (0, Kk.l)(Je.b, Pk)],
                ck = new MutationObserver((() => {
                  Qk(!1)
                }));
              return kk.current && ck.observe(kk.current, {
                attributes: !0,
                attributeFilter: ["data-pressing"],
                subtree: !0
              }), () => {
                ck.disconnect(), null !== dk && cancelAnimationFrame(dk), wk.disconnect(), Gk.disconnect(), Vk.disconnect(), Jk.disconnect();
                for (const kk of xk) kk()
              }
            }), [kk, ek, Ck])
          }(wk, Vk, Ck),
          function(kk, ek) {
            (0, Tk.useLayoutEffect)((() => {
              if (!ek || !kk.current) return;
              const Ck = new ResizeObserver((() => {
                ik()
              }));
              let Xk = null;
              const Sk = () => {
                const kk = document.querySelector(".EntireInventoryWrapper .Inventory");
                return kk && kk !== Xk && (Xk = kk, Ck.observe(kk)), null !== kk
              };
              let Tk = null,
                wk = 0;
              const ik = () => {
                Tk ??= requestAnimationFrame((() => {
                  Tk = null;
                  const kk = Sk();
                  Re(document), !kk && ++wk < 60 && ik()
                }))
              };
              Sk(), Re(document), ik(), Ck.observe(kk.current), window.addEventListener("resize", ik);
              const Gk = [(0, Kk.l)(Qe.e, ik), (0, Kk.l)(Je.b, ik)];
              return () => {
                Ck.disconnect(), window.removeEventListener("resize", ik);
                for (const kk of Gk) kk();
                null !== Tk && cancelAnimationFrame(Tk), document.documentElement.style.removeProperty(Ue)
              }
            }), [kk, ek])
          }(wk, Ck), (0, dk.jsxs)("div", {
            ref: wk,
            className: ik()("TouchInventoryKeys", {
              NoAuraBar: 0 === Sk,
              InventoryOpen: Ck
            }),
            children: [(0, dk.jsx)(se, {
              touchKey: !0
            }), (0, dk.jsx)("div", {
              className: ik()("TouchInventoryKey BagKey", {
                Hidden: !ek,
                HiddenByDeathScreen: Xk
              }),
              ...le.e,
              children: (0, dk.jsx)(He, {
                touchKey: !0
              })
            })]
          })
      })),
      se = (0, Tk.memo)((function(kk) {
        var ek, Ck;
        let {
          touchKey: Xk = !1,
          holdingItem: Sk = !1
        } = kk;
        const Tk = (0, Ik.c)(),
          wk = (0, tk.d)(),
          Gk = (0, ne.h)(),
          Vk = Xk && null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.opens) && void 0 !== ek ? ek : null;
        return (0, dk.jsx)("div", {
          className: Xk ? ik()("TouchInventoryKey ShopKey", {
            Hidden: !Tk || wk,
            ShopKeyGlow: null !== Vk
          }) : ik()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !Tk
          }),
          ...Xk ? le.e : {},
          children: (0, dk.jsx)(sk.b, {
            icon: (0, Wk.Vb)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            clickSound: Sk ? "off" : "on",
            onClick: () => {
              Sk || (null !== Vk ? Kk.k.Xd(fe.l, Vk) : Tk && Ve.g.openPage(Hk.q.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.goldDot) && void 0 !== Ck ? Ck : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function Ie(kk) {
      let {
        player: ek
      } = kk;
      return ek.some((kk => null !== kk && Wk.Cc.includes(kk.name)))
    }

    function te(kk) {
      kk.creative || Uk.f.getItem("LogInInventoryRedDotTutorialComplete") || (Ie(kk) ? (Kk.k.Xd("RedDotOpenInventoryIcon", !0), Kk.k.Xd("TouchTutorialOpenInventoryIcon", !0)) : (Kk.k.Xd("RedDotOpenInventoryIcon", !1), Kk.k.Xd("TouchTutorialOpenInventoryIcon", !1)))
    }

    function We() {
      (0, pe.m)(), Ve.g.toggleDialog("inventory")
    }
    const He = (0, Tk.memo)((function(kk) {
      let {
        touchKey: ek = !1
      } = kk;
      return (0, Tk.useEffect)((() => {
        (0, tk.b)() || te(Qk.gameBridge.latest("inventory"))
      }), []), (0, mk.c)("inventory", (kk => {
        (0, tk.b)() || te(kk)
      })), (0, Vk.h)("appManagerUpdated|menuStack", (kk => {
        "inventory" === (0, Ye.x)(kk) && !(0, tk.b)() && Ie(Qk.gameBridge.latest("inventory")) && (Uk.f.setItem("LogInInventoryRedDotTutorialComplete", !0), Kk.k.Xd("RedDotOpenInventoryIcon", !1), Kk.k.Xd("TouchTutorialOpenInventoryIcon", !1))
      })), ek ? (0, dk.jsx)(sk.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          Ve.g.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, dk.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: We,
        children: (0, dk.jsx)(sk.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: kk => {
            We(), kk.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var ve = Ck(6486),
      me = Ck(1954);
    const Oe = (0, me.g)((kk => kk.PadSneakChip));

    function ge(kk) {
      const [ek, Ck, Xk] = function(kk) {
        const ek = parseInt(kk.substring(1), 16),
          Ck = (ek >> 16) / 255,
          Xk = (ek >> 8 & 255) / 255,
          Sk = (255 & ek) / 255,
          Tk = Math.max(Ck, Xk, Sk),
          wk = Math.min(Ck, Xk, Sk),
          ik = (Tk + wk) / 2,
          Gk = Tk - wk;
        if (0 === Gk) return [0, 0, ik];
        const Vk = Gk / (1 - Math.abs(2 * ik - 1));
        let Yk;
        Yk = Tk === Ck ? (Xk - Sk) / Gk % 6 : Tk === Xk ? (Sk - Ck) / Gk + 2 : (Ck - Xk) / Gk + 4;
        return [(60 * Yk + 360) % 360, Vk, ik]
      }(kk), Sk = 0 === Ck ? 0 : Math.min(.6, Ck + .03), Tk = Xk > .5 ? -1 : 1, wk = Ne(Xk + .09 * Tk);
      return {
        panel: kk,
        slot: Be(ek, Sk, wk),
        slotSelected: Be(ek, Sk, Ne(wk + .2 * Tk)),
        slotUnavailable: Be(ek, Sk, Ne(Xk + -.1 * Tk))
      }
    }

    function Ne(kk) {
      return Math.min(1, Math.max(0, kk))
    }

    function Be(kk, ek, Ck) {
      const Xk = (1 - Math.abs(2 * Ck - 1)) * ek,
        Sk = Xk * (1 - Math.abs(kk / 60 % 2 - 1)),
        Tk = Ck - Xk / 2;
      let wk;
      return wk = kk < 60 ? [Xk, Sk, 0] : kk < 120 ? [Sk, Xk, 0] : kk < 180 ? [0, Xk, Sk] : kk < 240 ? [0, Sk, Xk] : kk < 300 ? [Sk, 0, Xk] : [Xk, 0, Sk], "#" + wk.map((kk => function(kk) {
        return Math.round(255 * kk).toString(16).padStart(2, "0")
      }(kk + Tk))).join("")
    }
    var Fe = Ck(4769),
      kC = Ck(40057),
      eC = Ck(40066);

    function CC() {
      (0, Tk.useEffect)((() => function(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          Ck = null,
          Xk = -1 / 0,
          Sk = null;
        const Tk = () => {
          Sk = null;
          const Tk = (0, kC.i)((0, eC.d)());
          Tk !== Ck && (Ck = Tk, Xk = ek(), kk(Tk))
        };
        Tk();
        const wk = (0, eC.i)((() => {
          null === Sk && (Sk = setTimeout(Tk, Math.max(0, Xk + 500 - ek())))
        }));
        return () => {
          wk(), null !== Sk && (clearTimeout(Sk), Sk = null)
        }
      }((kk => {
        Qk.gameBridge.send("setServerCookie", {
          key: Fe.e,
          value: kk
        })
      }))), [])
    }
    var XC = Ck(43002),
      SC = Ck.n(XC),
      oC = Ck(7706),
      TC = Ck(116),
      wC = Ck(769),
      iC = Ck(2251),
      GC = Ck(2398),
      VC = Ck(2741),
      YC = Ck(3042),
      dC = Ck(6254),
      uC = Ck(43008),
      KC = Ck(4191),
      QC = Ck(2036);

    function JC(kk, ek) {
      for (let Ck = 0; Ck < kk.length; Ck++)
        if (kk[Ck].identifier === ek) return kk[Ck];
      return null
    }

    function PC(kk, ek) {
      return null !== JC(kk, ek)
    }
    var xC = Ck(7630),
      cC = Ck(1603);
    const AC = ["touchstart", "touchend", "touchcancel"];
    const yC = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = kk => {
          this.touchesDown = kk.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const kk of AC) window.addEventListener(kk, this.countTouches, {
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
          x: kk,
          y: ek,
          viewportTop: Ck,
          viewportLeft: Xk
        } = this.saved, Sk = window.visualViewport;
        if (window.scrollX === kk && window.scrollY === ek && Sk.offsetTop === Ck && Sk.offsetLeft === Xk || window.scrollTo(kk, ek), this.settled) {
          this.saved = null, this.settled = !1;
          for (const kk of AC) window.removeEventListener(kk, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    xC.c.onRelease((() => {
      yC.keyboardSettled()
    }));
    var UC = Ck(13700),
      RC = Ck(13692),
      lC = Ck(1168);

    function pC() {
      const {
        t: kk
      } = (0, Rk.D)(), [ek, Ck] = (0, Tk.useState)(!1), [Xk, Sk] = (0, Tk.useState)(0), [wk, Gk] = (0, Tk.useState)(null), Vk = (0, Tk.useRef)(null), Yk = (0, Tk.useRef)(null), uk = (0, UC.s)(), Kk = (0, UC.o)();
      (0, Tk.useEffect)((() => {
        if (!ek) return;
        const kk = kk => {
          var ek;
          kk.target instanceof Node && null !== (ek = Vk.current) && void 0 !== ek && ek.contains(kk.target) || Ck(!1)
        };
        return document.addEventListener("pointerdown", kk, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", kk, {
            capture: !0
          })
        }
      }), [ek]), (0, Tk.useEffect)((() => {
        const kk = Xk - performance.now();
        if (!ek || kk <= 0) return;
        const Ck = setTimeout((() => {
          Sk(0)
        }), kk);
        return () => {
          clearTimeout(Ck)
        }
      }), [ek, Xk]), (0, Tk.useLayoutEffect)((() => {
        var kk;
        const Ck = Yk.current,
          Xk = Vk.current;
        if (!ek || !Ck || !Xk) return void Gk(null);
        const Sk = () => {
          const kk = Xk.getBoundingClientRect(),
            ek = window.innerWidth - 8 - kk.left;
          Ck.style.maxWidth = `${ek>=256?ek:window.innerWidth-16}px`;
          const Sk = Math.max(8, Math.min(kk.left, window.innerWidth - 8 - Ck.offsetWidth));
          Gk({
            above: kk.bottom + Ck.offsetHeight + 8 > window.innerHeight && kk.top > window.innerHeight - kk.bottom,
            shiftPx: Sk - kk.left
          })
        };
        Sk();
        const Tk = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Sk);
        null === Tk || void 0 === Tk || Tk.observe(null !== (kk = Xk.closest(".Chat")) && void 0 !== kk ? kk : Xk);
        const wk = (0, lC.o)(Sk);
        return () => {
          null === Tk || void 0 === Tk || Tk.disconnect(), wk()
        }
      }), [ek]);
      const Qk = Xk > performance.now();
      return (0, dk.jsxs)("div", {
        ref: Vk,
        className: "QuickChat",
        children: [(0, dk.jsx)("button", {
          type: "button",
          className: ik()("QuickChatIconWrapper SmallTextLight", {
            Open: ek
          }),
          "aria-label": kk("touchKeys:quickChat"),
          "aria-expanded": ek,
          ...(0, QC.f)((() => {
            Ck(!ek), Sk(RC.g.nextClaimMs())
          }), "pointerup"),
          children: (0, dk.jsx)(Lk.c, {
            name: "message-lines",
            className: "QuickChatIcon"
          })
        }), ek && (0, dk.jsx)("div", {
          ref: Yk,
          className: ik()("QuickChatMenu", {
            Above: null === wk || void 0 === wk ? void 0 : wk.above
          }),
          style: {
            left: (null === wk || void 0 === wk ? void 0 : wk.shiftPx) || void 0
          },
          role: "menu",
          children: uk.map(((kk, ek) => (0, dk.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: ik()("QuickChatPhrase SmallTextLight", {
              Waiting: Qk
            }),
            "data-replay-mask-text": void 0 !== Kk[RC.f[ek]] || void 0,
            "aria-disabled": Qk,
            ...(0, QC.f)((() => {
              var ek;
              RC.g.claim(performance.now()) ? (Ck(!1), null === (ek = (0, GC.e)()) || void 0 === ek || ek.sendLine(kk)) : Sk(RC.g.nextClaimMs())
            }), "pointerup"),
            children: (0, dk.jsx)("span", {
              className: "QuickChatPhraseText",
              children: kk
            })
          }, RC.f[ek])))
        })]
      })
    }
    var nC = Ck(43027),
      fC = Ck(4336),
      ZC = Ck(4752),
      aC = Ck(40330),
      qC = Ck(4184);
    const bC = "data-at-scroll-origin";
    class rC {
      constructor(kk, ek) {
        this.list = kk, this.held = ek, this.atNewest = !0, this.sliding = !1, this.slidingOn = !1, this.lineDuringSlide = !1, this.lastScrollAt = 0, this.slideTimeout = null, this.width = null, this.columnWidth = 0, this.onScroll = () => {
          this.lastScrollAt = performance.now(), this.readPosition()
        }, this.onScrollEnd = () => {
          this.sliding && this.endSlide(!1)
        }, this.Nx = kk => {
          let ek = !1;
          for (const {
              target: Ck,
              contentRect: Xk
            }
            of kk) Ck === this.list ? (ek ||= 0 === this.width, this.width = Xk.width) : (ek ||= Xk.width < this.columnWidth && (this.atNewest || this.sliding), this.columnWidth = Xk.width);
          ek && !this.held() && (this.stopSlide(), this.list.scrollTo({
            top: 0,
            behavior: "instant"
          }), this.readPosition())
        }, kk.toggleAttribute(bC, !0)
      }
      scroll() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.slide(kk, !1)
      }
      dispose() {
        this.stopSlide()
      }
      stopSlide() {
        clearTimeout(this.slideTimeout), this.slideTimeout = null, this.sliding = !1
      }
      readPosition() {
        const {
          scrollTop: kk
        } = this.list;
        this.atNewest = kk > -1, this.list.toggleAttribute(bC, 0 === kk)
      }
      slide(kk, ek) {
        this.held() || (kk && this.readPosition(), this.sliding ? this.lineDuringSlide ||= !ek : this.atNewest || (this.sliding = !0, this.slidingOn = ek, this.lineDuringSlide = !1, this.list.scrollTop = 1e5, this.armTimeout()))
      }
      armTimeout() {
        this.slideTimeout = setTimeout((() => {
          this.slideTimeout = null, performance.now() - this.lastScrollAt < 100 ? this.armTimeout() : this.endSlide(!0)
        }), 1e3)
      }
      endSlide(kk) {
        this.stopSlide(), this.slidingOn && !this.lineDuringSlide || this.slide(kk, !0)
      }
    }
    var MC = Ck(40318);
    const jC = Ck(43040),
      LC = ["enter", "t", "/"];

    function zC() {
      var kk, ek;
      (0, YC.e)();
      const Ck = null !== (kk = null === (ek = (0, me.e)()) || void 0 === ek ? void 0 : ek.getBoundButton("keyboardChannel")) && void 0 !== kk ? kk : null;
      return Ck ? (0, dk.jsx)(VC.b, {
        className: "ChatInputChannelGlyph",
        glyph: Ck
      }) : null
    }

    function hC() {
      const {
        t: kk
      } = (0, Rk.D)(), {
        isTouchScreen: ek,
        isChatFoldedByPostMatch: Ck,
        isUiHiddenByPostMatch: Xk,
        isUiHiddenByCamera: Sk
      } = (0, Ak.r)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), wk = (0, MC.e)("experimentalNewHud"), Gk = wk && ek && !Xk && !Ck, uk = (0, be.b)(), Kk = ek && uk, Jk = (0, Nk.y)(), [xk, ck] = (0, Tk.useState)(!1), yk = (0, Tk.useRef)(xk), Uk = (0, Tk.useRef)(xk), lk = kk => {
        Uk.current = kk, ck(kk)
      }, pk = (0, Tk.useRef)(null), nk = (0, qC.e)(pk), {
        messages: fk,
        reportedPlayers: ak,
        channel: qk
      } = (0, dC.m)(), bk = (0, Tk.useRef)(0), rk = (0, Tk.useRef)(""), Mk = (0, Tk.useRef)(null);
      var jk;
      jk = Mk, (0, Tk.useEffect)((() => {
        if (!(0, TC.isIOS)()) return;
        const kk = jk.current;
        let ek = null;
        const Ck = Ck => {
            const Xk = Ck.changedTouches[0];
            ek = "none" === getComputedStyle(kk).pointerEvents ? {
              id: Xk.identifier,
              y: Xk.clientY
            } : null
          },
          Xk = Ck => {
            const Xk = ek,
              Sk = Xk && JC(Ck.changedTouches, Xk.id);
            Sk && (Ck.preventDefault(), kk.scrollBy({
              top: Xk.y - Sk.clientY,
              behavior: "instant"
            }), Xk.y = Sk.clientY)
          };
        return kk.addEventListener("touchstart", Ck, {
          passive: !0
        }), kk.addEventListener("touchmove", Xk, {
          passive: !1
        }), () => {
          kk.removeEventListener("touchstart", Ck), kk.removeEventListener("touchmove", Xk)
        }
      }), [jk]);
      const [zk, hk] = (0, Tk.useState)(!1), [Dk, Ek] = (0, Tk.useState)(!1), sk = (0, Tk.useRef)(zk), Ik = (0, Tk.useRef)(null), tk = (0, Tk.useRef)(!1), Hk = (0, Tk.useRef)(null), vk = (0, Tk.useRef)(null), mk = (0, Tk.useRef)(null), Ok = (0, Tk.useRef)(null), gk = (0, Tk.useRef)(Ce);
      gk.current = Ce;
      const Bk = (0, Pk.i)();

      function Fk() {
        lk(!0), Ok.current.style.display = "flex", (0, TC.isIOS)() && mk.current.focus()
      }

      function ke() {
        yk.current = !1, lk(!1), mk.current.blur()
      }

      function ee(kk) {
        sk.current = kk, hk(kk)
      }

      function Ce() {
        const kk = mk.current.value;
        mk.current.value = "", Xe(kk)
      }

      function Xe(kk) {
        (0, dC.j)(kk), (0, nC.i)(), bk.current = 0, ee(!1)
      }

      function Se(kk, ek) {
        0 === bk.current && (rk.current = mk.current.value);
        const Ck = (0, dC.h)(bk.current + kk, ek);
        bk.current = Ck.stepsBack, mk.current.value = 0 === Ck.stepsBack ? rk.current : Ck.text, setTimeout((() => {
          mk.current && mk.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function oe() {
        var kk;
        let ek = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null === (kk = Hk.current) || void 0 === kk || kk.scroll(ek)
      }
      return (0, oC.e)(!0, xk, "ChatComponent", !0), (0, aC.e)("ChatOpen", xk), (0, Tk.useEffect)((() => ((0, nC.r)(xk), () => {
          (0, nC.r)(!1)
        })), [xk]), (0, fC.m)(), (0, Vk.h)("appManagerUpdated|menuStack", (() => {
          (0, iC.u)() && lk(!1)
        })), (0, Tk.useEffect)((() => {
          mk.current.addEventListener("blur", (kk => {
            if (null === mk.current) return;
            Array.from(document.querySelectorAll(":hover")).some((kk => kk.classList.contains("ChatInputChannel") || kk.classList.contains("ChatMsgSelectWrapper"))) || ((0, TC.isMobile)() && yk.current && "" !== mk.current.value && gk.current(), lk(!1))
          }));
          const kk = kk => {
            pk.current.contains(kk.target) || (0, GC.m)(kk.target) || lk(!1)
          };
          document.addEventListener("touchstart", kk, {
            capture: !0
          });
          const ek = kk => {
            (0, KC.m)(kk.target) && (yk.current = !1, lk(!1))
          };
          document.addEventListener("mousedown", ek, {
            capture: !0
          });
          const Ck = () => {
              clearTimeout(Ik.current), ee(!0)
            },
            Xk = () => {
              clearTimeout(Ik.current), Ik.current = setTimeout((() => {
                ee(!1), oe()
              }), 4e3)
            },
            Sk = kk => {
              kk.preventDefault()
            },
            Tk = () => {
              (0, TC.isMobile)() || (document.pointerLockElement ? document.addEventListener("wheel", Sk, {
                capture: !0,
                passive: !1
              }) : document.removeEventListener("wheel", Sk, {
                capture: !0
              })), document.pointerLockElement ? (Uk.current && lk(!1), Ek(!0), tk.current = !1, sk.current && ee(!1), oe()) : Ek(!1)
            },
            wk = new rC(Mk.current, (() => sk.current));
          Hk.current = wk, Mk.current.addEventListener("scroll", wk.onScroll, {
            passive: !0
          }), Mk.current.addEventListener("scrollend", wk.onScrollEnd, {
            passive: !0
          }), Mk.current.addEventListener("pointermove", (kk => {
            "touch" === kk.pointerType || tk.current || document.pointerLockElement || (tk.current = !0, clearTimeout(Ik.current))
          })), Mk.current.addEventListener("pointerleave", (kk => {
            "touch" !== kk.pointerType && (tk.current = !1, sk.current && Xk())
          })), Mk.current.addEventListener("pointerdown", (kk => {
            "touch" === kk.pointerType || document.pointerLockElement || (tk.current = !0, Ck())
          })), Mk.current.addEventListener("wheel", (kk => {
            document.pointerLockElement || kk.deltaY >= 0 && Math.abs(Mk.current.scrollTop) < 1 || (Ck(), tk.current || (Ik.current = setTimeout((() => {
              ee(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), Mk.current.addEventListener("touchstart", Ck), Mk.current.addEventListener("touchend", Xk), Mk.current.addEventListener("touchcancel", Xk), document.addEventListener("pointerlockchange", Tk);
          const ik = kk => {
            if (Bk.shown && (yk.current || ! function(kk) {
                if ((0, Zk.isTypingInInput)()) return !0;
                const ek = document.activeElement;
                return (ek instanceof HTMLButtonElement || "button" === (null === ek || void 0 === ek ? void 0 : ek.getAttribute("role"))) && ["Enter", " "].includes(kk.key)
              }(kk)) && !(0, ZC.n)(Ve.g.stack()) && !Qk.gameBridge.latest("connectedGame").replay)
              if (yk.current || !(0, iC.u)()) {
                if (yk.current) {
                  if ("ArrowUp" === kk.code || "ArrowDown" === kk.code) return Se("ArrowUp" === kk.code ? 1 : -1, !1), void kk.stopPropagation();
                  if ("Tab" === kk.code) return dC.c.selectNextChannel(), kk.stopPropagation(), void kk.preventDefault();
                  if (kk.ctrlKey && DC.includes(jC[kk.keyCode])) return kk.preventDefault(), void kk.stopPropagation()
                }
                if ([...LC, "esc"].includes(SC()(kk)))
                  if ("esc" !== SC()(kk)) {
                    if (!yk.current || "/" !== SC()(kk)) {
                      if ("t" === SC()(kk)) {
                        if (yk.current) return void kk.stopPropagation();
                        kk.preventDefault()
                      }
                      yk.current && "" !== mk.current.value && gk.current(), kk.repeat || (yk.current || "/" === SC()(kk) && (mk.current.value = "/", kk.preventDefault()), lk(!yk.current))
                    }
                  } else yk.current && (lk(!1), kk.stopPropagation());
                else yk.current && kk.stopPropagation()
              } else LC.includes(SC()(kk)) && !(0, iC.F)() && (kk.preventDefault(), kk.stopPropagation(), (0, iC.f)(kk))
          };
          document.addEventListener("keydown", ik, {
            capture: !0
          });
          const Gk = Mk.current;
          let Vk = !1;
          const Yk = new ResizeObserver((() => {
              Vk && (Vk = !1, oe(!0))
            })),
            dk = () => {
              Vk = !0, Yk.unobserve(Gk), Yk.observe(Gk)
            };
          vk.current = dk;
          const uk = new ResizeObserver(wk.Nx);
          uk.observe(Gk), uk.observe(pk.current.parentElement);
          const Kk = new MutationObserver(dk);
          return Kk.observe(Gk, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", ik, {
              capture: !0
            }), document.removeEventListener("touchstart", kk, {
              capture: !0
            }), document.removeEventListener("mousedown", ek, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Tk), document.removeEventListener("wheel", Sk, {
              capture: !0
            }), vk.current = null, wk.dispose(), Hk.current = null, Kk.disconnect(), Yk.disconnect(), uk.disconnect(), clearTimeout(Ik.current)
          }
        }), []), (0, GC.r)(mk, {
          open: () => {
            lk(!0)
          },
          close: () => {
            ke()
          },
          submit: () => {
            "" !== mk.current.value && Ce(), ke()
          },
          stepHistory: () => {
            Se(1, !0)
          },
          sendLine: kk => {
            Xe(kk), ke()
          },
          selectNextChannel: () => {
            dC.c.selectNextChannel()
          }
        }), (0, Tk.useEffect)((() => ((0, nC.v)(Fk), () => {
          (0, nC.v)(null)
        })), []), (0, Tk.useEffect)((() => {
          var kk;
          (yk.current = xk, mk.current) && (xk ? (bk.current = 0, mk.current.focus()) : (mk.current.blur(), null === (kk = vk.current) || void 0 === kk || kk.call(vk)))
        }), [xk]),
        function(kk, ek) {
          (0, Tk.useLayoutEffect)((() => {
            if (!ek) return;
            xC.c.hold(), yC.keyboardUp();
            const Ck = kk.current.closest(".InGameHeaderAndChat"),
              Xk = (0, cC.e)((kk => {
                let {
                  top: ek,
                  height: Xk
                } = kk;
                Ck.style.setProperty("--keyboard-top", `${ek+Xk}px`)
              }));
            return () => {
              Xk(), Ck.style.removeProperty("--keyboard-top"), xC.c.release(), yC.keyboardDown()
            }
          }), [kk, ek])
        }(pk, xk && ek), (0, dk.jsx)(dk.Fragment, {
          children: (0, dk.jsxs)("div", {
            ref: pk,
            className: ik()("Chat", {
              Chatting: xk,
              OverTouchInventory: Kk && !xk,
              ClosedOverPostMatch: Xk && !xk,
              MinTouchText: wk && ek
            }),
            "data-camera-keeper": xk && (Sk || nk) ? "" : void 0,
            children: [(0, dk.jsx)("div", {
              ref: Mk,
              className: ik()("ChatMessages", {
                HideScrollbar: !zk && !xk,
                NoScrolling: !(0, TC.isMobile)() && Dk,
                LinesLimited: wk && ek && !xk
              }),
              children: (0, dk.jsx)(uC.e, {
                messages: fk,
                reportedPlayers: ak,
                linesLimited: wk && ek
              })
            }), (ek || Ck) && !Gk && !xk && !Kk && (0, dk.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, dk.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": kk("general:chat"),
                ...(0, QC.f)(Fk, "pointerup"),
                children: (0, dk.jsx)(Lk.c, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), ek && !wk && (0, dk.jsx)(pC, {})]
            }), (0, dk.jsxs)("div", {
              ref: Ok,
              className: "ChatInputWrapper",
              style: {
                display: "" + (xk ? "flex" : "none")
              },
              children: [qk && (0, dk.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: qk.elementBgColor
                },
                onClick: kk => {
                  dC.c.selectNextChannel(), mk.current.focus()
                },
                children: (0, dk.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, dk.jsx)(Yk.c, {
                    text: qk.elementContent
                  })
                })
              }), qk && Jk && (0, dk.jsx)(zC, {}), (0, dk.jsx)("input", {
                className: "ChatInput",
                maxLength: Wk.Gc,
                ref: mk,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": kk("general:chat"),
                placeholder: qk ? `${qk.channelName} Chat${"touchOnly"===(0,wC.c)()||Jk?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const DC = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var EC = Ck(4728),
      sC = Ck(4737),
      IC = Ck(43048),
      tC = Ck(8398);
    const WC = "AtFloatingSpot",
      HC = "--floating-stick-size";

    function vC(kk, ek, Ck, Xk) {
      kk.style.display = "";
      const Sk = kk.offsetWidth,
        Tk = kk.offsetHeight,
        wk = Math.min(Math.max((ek.left + ek.right) / 2 - Sk / 2, 8), window.innerWidth - 8 - Sk);
      let ik = ek.top - Ck - Tk;
      const Gk = [...Xk].sort(((kk, ek) => ek.top - kk.top));
      for (const Vk of Gk) wk < Vk.right && wk + Sk > Vk.left && ik < Vk.bottom && ik + Tk > Vk.top && (ik = Vk.top - 8 - Tk);
      return ik < 8 ? (kk.style.display = "none", null) : (kk.style.transform = `translate(${wk-ek.left}px, ${ik-ek.top}px)`, {
        left: wk,
        top: ik,
        right: wk + Sk,
        bottom: ik + Tk
      })
    }

    function mC(kk) {
      const ek = [];
      for (const Ck of document.querySelectorAll(kk)) {
        const kk = Ck.getBoundingClientRect();
        kk.width > 0 && "visible" === getComputedStyle(Ck).visibility && ek.push(kk)
      }
      return ek
    }

    function OC(kk, ek) {
      return kk.clientX >= ek.left - 8 && kk.clientX <= ek.right + 8 && kk.clientY >= ek.top - 8 && kk.clientY <= ek.bottom + 8
    }
    var gC = Ck(13848);
    const NC = 1e3;
    class BC {
      constructor(kk) {
        this.deps = kk, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(kk) {
        kk && "armed" === this.phase ? this.setPhase("ready") : kk || "ready" !== this.phase || this.setPhase("armed")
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
      hold(kk, ek) {
        this.suspended || (this.offered ? ek || this.setPhase("idle") : kk && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), NC)) : kk || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(kk) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const ek = this.phase;
        this.phase = kk, this.deps.onPhase(kk, ek)
      }
    }
    const FC = 25 * Math.PI / 180,
      kX = 45 * Math.PI / 180;
    class eX extends BC {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(kk, ek, Ck) {
        this.speed = Ck;
        const Xk = Math.hypot(kk, ek),
          Sk = Xk > 0 ? Math.acos(Math.min(1, -ek / Xk)) : Math.PI;
        this.hold(Xk >= .8 && Sk <= FC, Xk >= .5 && Sk <= kX)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var CX = Ck(4823);

    function XX(kk) {
      return kk.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const SX = (0, Tk.forwardRef)((function(kk, ek) {
      let {
        className: Ck
      } = kk;
      const Xk = "round" === (0, CX.ob)().hudShape;
      return (0, dk.jsx)("svg", {
        className: Ck,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, dk.jsx)("rect", {
          ref: ek,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: Xk ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var oX = Ck(1627);

    function TX(kk, ek) {
      const Ck = (0, Tk.useRef)(ek);
      Ck.current = ek;
      const Xk = (0, Tk.useRef)(kk);
      Xk.current = kk, (0, Tk.useEffect)((() => {
        if (!kk) return;
        const ek = kk => {
            Ck.current(kk)
          },
          Xk = () => {
            "hidden" === document.visibilityState && ek({
              cause: "hidden"
            })
          },
          Sk = () => {
            ek({
              cause: "blur"
            })
          };
        let Tk = window.innerWidth;
        const wk = () => {
            const kk = window.innerWidth !== Tk;
            Tk = window.innerWidth, ek({
              cause: "resize",
              widthChanged: kk
            })
          },
          ik = (0, oX.k)((kk => {
            let {
              keepsMovement: Ck
            } = kk;
            ek({
              cause: "unlock",
              keepsMovement: Ck
            })
          }));
        return document.addEventListener("visibilitychange", Xk), window.addEventListener("blur", Sk), window.addEventListener("resize", wk), () => {
          ik(), document.removeEventListener("visibilitychange", Xk), window.removeEventListener("blur", Sk), window.removeEventListener("resize", wk)
        }
      }), [kk]), (0, mk.c)("localPlayerAliveSet", (() => {
        Xk.current && Ck.current({
          cause: "aliveSet"
        })
      }))
    }

    function wX(kk, ek) {
      const Ck = (0, Tk.useRef)(null),
        Xk = (0, Tk.useRef)(ek);
      return Xk.current = ek, (0, Tk.useEffect)((() => {
        if (!kk) return;
        const {
          create: ek,
          elementRef: Sk,
          ringRef: Tk,
          classPrefix: wk
        } = Xk.current, ik = {
          charging: `${wk}Charging`,
          armed: `${wk}Armed`,
          ready: `${wk}Ready`,
          locked: `${wk}Locked`
        };
        let Gk = null;
        const Vk = ek({
          onPhase: (kk, ek) => {
            const Ck = Sk.current;
            if (null !== Ck) {
              for (const [ek, Xk] of Object.entries(ik)) Ck.classList.toggle(Xk, ek === kk);
              if ("charging" === kk) Gk = XX(Tk.current);
              else if ("idle" === kk) {
                var wk;
                null === (wk = Gk) || void 0 === wk || wk.cancel(), Gk = null
              }
              var Vk, Yk;
              if ("armed" === kk && "charging" === ek && Xk.current.onArmed(), "ready" === kk && gC.h.play("lockReady"), "locked" === kk) gC.h.play("lockLocked"), null === (Vk = (Yk = Xk.current).onLocked) || void 0 === Vk || Vk.call(Yk);
              "locked" === ek && Xk.current.onUnlocked()
            }
          }
        });
        return Ck.current = Vk, () => {
          Vk.cancel(), Ck.current = null
        }
      }), [kk]), TX(kk, (kk => {
        const ek = Ck.current;
        if (null === ek) return;
        const {
          keptBehindMovementPanels: Sk,
          resizeEnds: Tk
        } = Xk.current;
        "unlock" === kk.cause && kk.keepsMovement && Sk || "resize" === kk.cause && !(Tk && kk.widthChanged) ? ek.suspendArming() : ek.suspend()
      })), Ck
    }
    const iX = "data-joystick-tap";

    function GX(kk) {
      var ek, Ck;
      const Xk = null === (ek = (Ck = kk).closest) || void 0 === ek ? void 0 : ek.call(Ck, `[${iX}]`);
      return Xk instanceof HTMLElement ? Xk : null
    }
    class VX {
      constructor() {
        this.tap = null
      }
      get landed() {
        const kk = this.tap;
        return kk && {
          identifier: kk.id,
          clientX: kk.x,
          clientY: kk.y
        }
      }
      land(kk, ek) {
        null === this.tap && (this.tap = {
          key: kk,
          id: ek.identifier,
          x: ek.clientX,
          y: ek.clientY
        }, (0, le.h)(kk, !0))
      }
      slidFrom(kk) {
        const ek = this.tap,
          Ck = ek ? kk.find((kk => kk.identifier === ek.id)) : void 0;
        if (!Ck || Math.hypot(Ck.clientX - ek.x, Ck.clientY - ek.y) <= 12) return null;
        const Xk = this.landed;
        return this.end(!1), Xk
      }
      end(kk) {
        const ek = this.tap;
        ek && (this.tap = null, (0, le.h)(ek.key, !1), kk && ek.key.click())
      }
    }
    var YX = Ck(4919);

    function dX(kk, ek, Ck) {
      const Xk = function(kk, ek, Ck) {
        const Xk = Ck.map((Ck => ({
            left: Math.max(0, Ck.left),
            top: Math.max(0, Ck.top),
            right: Math.min(kk, Ck.right),
            bottom: Math.min(ek, Ck.bottom)
          }))).filter((kk => kk.right > kk.left && kk.bottom > kk.top)),
          Sk = [...new Set([0, ek, ...Xk.flatMap((kk => [kk.top, kk.bottom]))])].sort(((kk, ek) => kk - ek)),
          Tk = [];
        for (let wk = 0; wk < Sk.length - 1; wk++) {
          const ek = Sk[wk],
            Ck = Sk[wk + 1],
            ik = Xk.filter((kk => kk.top <= ek && kk.bottom >= Ck)).map((kk => [kk.left, kk.right])).sort(((kk, ek) => kk[0] - ek[0]));
          let Gk = 0;
          for (const [kk, Xk] of ik) kk > Gk && Tk.push({
            left: Gk,
            top: ek,
            right: kk,
            bottom: Ck
          }), Gk = Math.max(Gk, Xk);
          Gk < kk && Tk.push({
            left: Gk,
            top: ek,
            right: kk,
            bottom: Ck
          })
        }
        return Tk
      }(kk, ek, Ck);
      if (0 === Xk.length) return 'path("M0 0Z")';
      if (1 === Xk.length && 0 === Xk[0].left && 0 === Xk[0].top && Xk[0].right === kk && Xk[0].bottom === ek) return "";
      const Sk = kk => Math.round(10 * kk) / 10;
      return `path("${Xk.map((kk=>`M${Sk(kk.left)} ${Sk(kk.top)}H${Sk(kk.right)}V${Sk(kk.bottom)}H${Sk(kk.left)}Z`)).join("")}")`
    }

    function uX(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Sk = [],
        Tk = 2 * Ck / Xk;
      for (let wk = 0; wk < Xk; wk++) {
        const Xk = ek - Ck + wk * Tk,
          ik = Xk + Tk,
          Gk = Math.min(Math.max(ek, Xk), ik) - ek,
          Vk = Math.sqrt(Math.max(0, Ck * Ck - Gk * Gk));
        Sk.push({
          left: kk - Vk,
          top: Xk,
          right: kk + Vk,
          bottom: ik
        })
      }
      return Sk
    }
    var KX = Ck(8418);

    function QX(kk) {
      const ek = kk.getBoundingClientRect(),
        Ck = {
          left: ek.left,
          top: ek.top,
          right: ek.right,
          bottom: ek.bottom
        },
        Xk = (0, IC.i)(kk);
      if (Xk.whole) return [Ck];
      const Sk = function(kk) {
          const ek = kk.right - kk.left,
            Ck = kk.bottom - kk.top,
            Xk = Math.min(ek, Ck) / 2,
            Sk = (kk.left + kk.right) / 2,
            Tk = (kk.top + kk.bottom) / 2;
          return ek >= Ck ? [{
            left: kk.left + Xk,
            top: kk.top,
            right: kk.right - Xk,
            bottom: kk.bottom
          }, ...uX(kk.left + Xk, Tk, Xk), ...uX(kk.right - Xk, Tk, Xk)] : [{
            left: kk.left,
            top: kk.top + Xk,
            right: kk.right,
            bottom: kk.bottom - Xk
          }, ...uX(Sk, kk.top + Xk, Xk), ...uX(Sk, kk.bottom - Xk, Xk)]
        }(Ck),
        Tk = Xk.keyBox;
      if (Tk) {
        const kk = (Ck.left + Ck.right) / 2,
          ek = (Ck.top + Ck.bottom) / 2;
        Sk.push({
          left: kk - Tk.width / 2,
          top: ek - Tk.height / 2,
          right: kk + Tk.width / 2,
          bottom: ek + Tk.height / 2
        })
      }
      return Sk
    }

    function JX(kk) {
      const ek = kk.getBoundingClientRect();
      return 0 === ek.width && 0 === ek.height || "visible" !== getComputedStyle(kk).visibility ? [] : [(0, KX.q)(ek, 44)]
    }

    function PX(kk, ek) {
      (0, Tk.useEffect)((() => {
        const Ck = kk.current;
        if (!ek || !Ck) return;
        const Xk = () => {
          const kk = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            ek = kk.find((kk => kk.classList.contains("TouchInteractHit")));
          ek !== Sk && (Sk && Tk.unobserve(Sk), Sk = ek, ek && Tk.observe(ek));
          const Xk = Array.from(document.querySelectorAll(Qe.c)),
            wk = [...kk.flatMap((kk => QX(kk))), ...Xk.flatMap(JX)],
            ik = function(kk, ek) {
              const Ck = ek.map((ek => ({
                left: ek.left - kk.left,
                top: ek.top - kk.top,
                right: ek.right - kk.left,
                bottom: ek.bottom - kk.top
              })));
              return dX(Math.ceil(kk.width), Math.ceil(kk.height), Ck)
            }(Ck.getBoundingClientRect(), wk);
          Ck.style.clipPath !== ik && (Ck.style.clipPath = ik)
        };
        let Sk;
        const Tk = new ResizeObserver((() => {
          Xk()
        }));
        Xk(), Tk.observe(Ck);
        const wk = Ck.closest(".InGameUi"),
          ik = new MutationObserver(Xk);
        wk && ik.observe(wk, {
          attributes: !0,
          attributeFilter: ["class", KC.j]
        });
        const Gk = [(0, Kk.l)(Je.b, Xk), (0, Kk.l)(Qe.q, Xk), (0, Kk.l)(Qe.e, Xk)];
        return () => {
          Tk.disconnect(), ik.disconnect();
          for (const kk of Gk) kk();
          Ck.style.clipPath = ""
        }
      }), [kk, ek])
    }
    var xX = Ck(7594);

    function cX(kk) {
      let {
        onMove: ek,
        mode: Ck,
        speedCurve: Xk,
        autorun: Sk = !1,
        keys: wk
      } = kk;
      const ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null),
        Vk = (0, Tk.useRef)(null),
        Yk = (0, Tk.useRef)(null),
        uk = (0, Tk.useRef)(null),
        Jk = (0, Tk.useRef)(null),
        Pk = (0, Tk.useRef)(null),
        xk = (0, Tk.useRef)(new VX).current,
        ck = (0, Tk.useRef)(null),
        yk = (0, Tk.useRef)(null),
        Uk = (0, Tk.useRef)(null),
        lk = (0, Tk.useRef)(!1),
        pk = (0, Tk.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: nk
        } = (0, Rk.D)(),
        fk = (0, xX.o)(Ck),
        Zk = (0, Ak.r)(["notchSize"]).notchSize,
        ak = Zk.left,
        qk = (0, Tk.useRef)(16),
        bk = (0, YX.h)(),
        [rk, Mk, jk] = "pinned" === Ck ? (0, CX.s)("joystick") : (0, CX.I)(bk.hudElements, "joystick"),
        zk = "pinned" === Ck ? null : bk.hudSafe,
        hk = Math.max(xX.i, xX.m * jk);
      PX(Gk, "pinned" !== Ck);
      const Dk = function(kk, ek, Ck, Xk, Sk) {
        const wk = (0, Tk.useRef)(null),
          ik = () => {
            clearInterval(wk.current), wk.current = null
          },
          Gk = wX(kk, {
            create: kk => new eX(kk),
            elementRef: ek,
            ringRef: Ck,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: Sk,
            onLocked: () => {
              wk.current = setInterval((() => {
                Qk.gameBridge.lookup("dropAhead", null) && (gC.h.play("autorunLedgeStop"), Gk.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              ik(), Xk()
            }
          });
        return (0, Tk.useEffect)((() => ik), []), Gk
      }(Sk, Vk, ck, (() => {
        Ok(), mk()
      }), (() => {
        Ek(), null === Uk.current && Dk.current.suspend()
      }));

      function Ek() {
        const kk = Vk.current.getBoundingClientRect();
        Uk.current = vC(yk.current, kk, 80, mC(`.TouchInventoryKey, .TouchSprintKey, ${Qe.c}`)), lk.current = null !== Uk.current && OC(pk.current, Uk.current)
      }

      function sk() {
        const {
          innerWidth: kk,
          innerHeight: ek
        } = window, Ck = (0, Qe.J)(zk, kk, ek, (0, Qe.S)(Zk, kk, ek), qk.current);
        return {
          left: Ck[3],
          bottom: Ck[2]
        }
      }

      function Ik() {
        const {
          innerWidth: kk,
          innerHeight: ek
        } = window, Ck = sk(), Xk = ak * kk / 100 + Ck.left, Sk = ik.current.offsetHeight || ek, Tk = ((0, ye.f)(kk, ek) ? xX.e : xX.d) + Ck.bottom;
        return {
          x: Math.min(kk - hk, Math.max(hk, Xk + xX.g + rk * kk)),
          y: Math.min(Sk - hk, Math.max(hk, Sk - Tk + Mk * Sk))
        }
      }

      function tk(kk) {
        Vk.current.style.transform = `translate(${kk.x-hk}px, ${kk.y-hk}px)`
      }

      function Wk(kk) {
        const ek = Vk.current;
        ek.classList.add("Resting"), ek.classList.remove("AutorunHome"), ek.classList.toggle("Returning", kk), ek.style.display = "fixed_hidden" === Ck ? "none" : "block", tk(Ik())
      }

      function Hk() {
        var kk;
        if (null !== (kk = Dk.current) && void 0 !== kk && kk.locked) {
          const kk = Vk.current;
          kk.classList.remove("Resting", "Returning"), kk.classList.add("AutorunHome"), kk.style.display = "block", tk(Ik())
        } else Wk(!1)
      }
      const vk = (0, Tk.useRef)({
        rehomeFixed: Hk,
        release: gk
      });

      function mk() {
        fk ? Wk("fixed_shown" === Ck) : "floating" === Ck && (Vk.current.style.display = "none"), ek({
          x: 0,
          y: 0
        })
      }

      function Ok() {
        Jk.current = null, Pk.current = null, uk.current = null, Vk.current.classList.remove("Held"), Yk.current.style.transform = "translate(-50%, -50%)"
      }

      function gk(kk) {
        Ok();
        const Ck = Dk.current;
        kk && null !== Ck && void 0 !== Ck && Ck.lift() ? ek({
          x: 0,
          y: -Ck.lockedSpeed
        }) : (null === Ck || void 0 === Ck || Ck.cancel(), mk())
      }

      function Nk(kk) {
        var ek;
        if (Jk.current = kk.identifier, Pk.current = {
            identifier: kk.identifier,
            clientX: kk.clientX,
            clientY: kk.clientY
          }, null === (ek = Dk.current) || void 0 === ek || ek.startTouch(), Vk.current.classList.add("Held"), Vk.current.classList.remove(WC), "pinned" === Ck) {
          const kk = Vk.current.getBoundingClientRect();
          uk.current = {
            x: kk.left + kk.width / 2,
            y: kk.top + kk.height / 2
          }
        } else {
          uk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, Vk.current.classList.remove("Resting", "Returning", "AutorunHome"), Vk.current.style.display = "block";
          const ek = ik.current.getBoundingClientRect();
          tk({
            x: kk.clientX - ek.left,
            y: kk.clientY - ek.top
          }), Sk && (pk.current = {
            clientX: kk.clientX,
            clientY: kk.clientY
          }, Ek())
        }
      }

      function Bk(kk) {
        const Ck = xk.slidFrom(Array.from(kk.touches));
        Ck && null === Jk.current && Nk(Ck);
        const Sk = Array.from(kk.touches).find((kk => kk.identifier === Jk.current));
        if (null === uk.current || null === Jk.current || (0, de.L)(Sk)) return;
        const Tk = Dk.current,
          wk = Sk.clientX - uk.current.x,
          ik = Sk.clientY - uk.current.y,
          Gk = Math.hypot(wk, ik),
          Vk = Gk > 0 ? Math.min(1, hk / Gk) : 0,
          dk = wk * Vk,
          Kk = ik * Vk,
          Qk = Math.hypot(dk, Kk) / hk,
          Pk = Xk && Qk > 0 ? Xk(Qk) / Qk : 1;
        Yk.current.style.transform = `translate(calc(-50% + ${dk}px), calc(-50% + ${Kk}px))`;
        const ck = dk / hk,
          Ak = Kk / hk;
        if (ek({
            x: ck * Pk,
            y: Ak * Pk
          }), null !== Tk && null !== Uk.current) {
          Tk.move(ck, Ak, Qk * Pk), pk.current = {
            clientX: Sk.clientX,
            clientY: Sk.clientY
          };
          const kk = lk.current;
          lk.current = OC(Sk, Uk.current), lk.current !== kk && Tk.target(lk.current)
        }
      }
      return vk.current = {
          rehomeFixed: Hk,
          release: gk
        }, (0, Tk.useLayoutEffect)((() => {
          if (!fk) return;
          const kk = () => {
            qk.current = (0, Qe.V)(document)
          };
          kk(), null === Jk.current && vk.current.rehomeFixed();
          const ek = () => {
              kk(), null === Jk.current && vk.current.rehomeFixed()
            },
            Ck = new ResizeObserver(ek);
          Ck.observe(ik.current);
          const Xk = (0, Kk.l)(Qe.e, ek),
            Sk = Vk.current;
          return () => {
            Ck.disconnect(), Xk(), Sk.classList.remove("Resting", "Returning", "AutorunHome"), null === Jk.current && (Sk.style.display = "", Sk.style.transform = "")
          }
        }), [fk, Ck, Zk, rk, Mk, hk, zk]),
        function(kk, ek, Ck) {
          (0, Tk.useLayoutEffect)((() => {
            const Xk = kk.current;
            if (Xk.classList.toggle(WC, "floating" === ek && "" === Xk.style.display), "floating" !== ek) return;
            const Sk = document.documentElement.style;
            return Sk.setProperty(HC, 2 * Ck + "px"), () => {
              Sk.removeProperty(HC)
            }
          }), [kk, ek, Ck])
        }(Vk, Ck, hk), (0, Tk.useEffect)((() => {
          const kk = (kk, ek) => {
              if (null === ek) return null;
              const Ck = JC(kk.changedTouches, ek.identifier),
                Xk = "touchstart" === kk.type && null !== Ck && (Ck.clientX !== ek.clientX || Ck.clientY !== ek.clientY);
              return PC(kk.touches, ek.identifier) && !Xk ? null : {
                lifted: "touchend" === kk.type && null !== Ck
              }
            },
            ek = ek => {
              const Ck = kk(ek, Pk.current);
              Ck && vk.current.release(Ck.lifted);
              const Xk = kk(ek, xk.landed);
              Xk && xk.end(Xk.lifted)
            },
            Ck = () => {
              null !== Jk.current && vk.current.release(!1), xk.end(!1)
            },
            Xk = () => {
              "hidden" === document.visibilityState && Ck()
            };
          document.addEventListener("touchstart", ek, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", ek, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", ek, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", ek, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", Ck), document.addEventListener("visibilitychange", Xk);
          const Sk = (0, oX.k)((kk => {
            let {
              keepsMovement: ek
            } = kk;
            ek || Ck()
          }));
          return () => {
            Sk(), document.removeEventListener("touchstart", ek, {
              capture: !0
            }), document.removeEventListener("touchmove", ek, {
              capture: !0
            }), document.removeEventListener("touchend", ek, {
              capture: !0
            }), document.removeEventListener("touchcancel", ek, {
              capture: !0
            }), window.removeEventListener("blur", Ck), document.removeEventListener("visibilitychange", Xk)
          }
        }), []), (0, Tk.useEffect)((() => {
          const kk = ik.current,
            ek = kk => {
              kk.preventDefault()
            };
          return kk.addEventListener("touchstart", ek, {
            passive: !1
          }), () => {
            kk.removeEventListener("touchstart", ek)
          }
        }), []), (0, dk.jsxs)("div", {
          ref: ik,
          className: "JoystickZone",
          style: fk && (rk > 0 || jk > 1 || sk().left > 0) ? {
            width: `max(35vw, calc(${ak+100*rk}vw + ${sk().left+xX.g+hk+24}px))`
          } : void 0,
          onTouchStart: function(kk) {
            const ek = Array.from(kk.changedTouches).filter((kk => {
              var ek;
              return null === (ek = ik.current) || void 0 === ek ? void 0 : ek.contains(kk.target)
            }));
            for (const Xk of ek) {
              const kk = GX(Xk.target);
              kk && xk.land(kk, Xk)
            }
            const Ck = ek.find((kk => null === GX(kk.target)));
            Ck && null === Jk.current && (Nk(Ck), Bk(kk))
          },
          onTouchMove: Bk,
          children: [(0, dk.jsx)("div", {
            ref: Gk,
            className: "JoystickTouchLayer"
          }), (0, dk.jsxs)("div", {
            ref: Vk,
            className: "Joystick",
            style: {
              width: 2 * hk + "px",
              height: 2 * hk + "px",
              transform: "pinned" === Ck ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, dk.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * hk + "px",
                height: 2 * hk + "px"
              }
            }), Sk && (0, dk.jsxs)(dk.Fragment, {
              children: [(0, dk.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, dk.jsx)("circle", {
                  ref: ck,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, dk.jsxs)("div", {
                ref: yk,
                className: "AutorunTarget",
                children: [(0, dk.jsx)(Lk.c, {
                  name: "lock"
                }), nk("settingsMenu:autoRun")]
              })]
            }), (0, dk.jsx)("div", {
              ref: Yk,
              className: "JoystickKnob",
              style: {
                width: `${hk}px`,
                height: `${hk}px`
              }
            })]
          }), wk]
        })
    }
    const AX = .35,
      yX = .22;

    function UX(kk) {
      if (kk < .1) return 0;
      if (kk < AX) {
        const ek = (kk - .1) / (AX - .1);
        return .06 + .16 * ek * ek
      }
      return kk < .85 ? yX + .78 * (kk - AX) / .5 : 1
    }
    var RX = Ck(43051);
    class lX extends BC {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(kk, ek) {
        this.start = {
          x: kk,
          y: ek
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(kk, ek, Ck) {
        const Xk = Math.hypot(kk - this.start.x, ek - this.start.y) <= 12;
        this.moved ||= !Xk;
        const Sk = null !== Ck && ek < this.start.y - 12 && OC({
          clientX: kk,
          clientY: ek
        }, Ck);
        this.hold(!this.moved, Xk || Sk)
      }
    }
    var pX = Ck(43054);

    function nX(kk, ek) {
      return null === ek ? null : JC(kk.nativeEvent.changedTouches, ek.id)
    }

    function fX(kk) {
      let {
        lockable: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), Xk = (0, Tk.useRef)(!1);
      (0, RX.n)(EC.v.Jump, Xk);
      const Sk = (0, Tk.useRef)(null),
        wk = (0, Tk.useRef)(null),
        ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null),
        Vk = (0, Tk.useRef)(null),
        Yk = (0, Tk.useRef)(null),
        uk = (0, Tk.useRef)(!1),
        Kk = (kk, ek) => {
          Xk.current = kk, (0, sC.s)(EC.v.Jump, kk, ek)
        },
        Qk = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          Xk.current && (Sk.current && (0, le.h)(Sk.current, !1), Kk(!1, kk))
        },
        Jk = wX(ek, {
          create: kk => new lX(kk),
          elementRef: Sk,
          ringRef: wk,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const kk = Sk.current.getBoundingClientRect(),
              ek = ik.current.parentElement,
              Ck = ek.getBoundingClientRect(),
              Xk = {
                left: Ck.left + ek.clientLeft,
                top: Ck.top + ek.clientTop,
                right: Ck.right - ek.clientLeft,
                bottom: Ck.bottom - ek.clientTop
              };
            if (Vk.current = vC(ik.current, Xk, 16, mC(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${Qe.c}`)), null === Vk.current) return void Jk.current.suspend();
            const Tk = Vk.current;
            Yk.current = {
              left: Math.min(kk.left, Tk.left),
              top: Tk.top,
              right: Math.max(kk.right, Tk.right),
              bottom: kk.bottom
            }, uk.current = null !== Gk.current && OC({
              clientX: Gk.current.x,
              clientY: Gk.current.y
            }, Tk)
          },
          onUnlocked: () => {
            null === Gk.current && Qk()
          }
        }),
        Pk = kk => {
          var ek;
          Gk.current = null, null === (ek = Jk.current) || void 0 === ek || ek.cancel(), Qk(kk)
        },
        xk = (0, pX.e)((() => {
          Pk()
        })),
        ck = kk => {
          const ek = Gk.current;
          var Ck;
          return null === ek ? null !== (Ck = Jk.current) && void 0 !== Ck && Ck.locked ? null : "lifted" : nX(kk, ek) ? "lifted" : PC(kk.nativeEvent.touches, ek.id) ? null : "dropped"
        };
      return (0, dk.jsxs)(RX.b, {
        ref: Sk,
        slot: RX.f.Jump,
        className: "JumpKey",
        onTouchStart: kk => {
          xk.onTouchStart(kk), (0, le.h)(kk.currentTarget, !0), null === Gk.current || PC(kk.nativeEvent.touches, Gk.current.id) || Pk();
          const ek = kk.changedTouches[0];
          var Ck;
          null === Gk.current && ek && (Gk.current = {
            id: ek.identifier,
            x: ek.clientX,
            y: ek.clientY
          }, null === (Ck = Jk.current) || void 0 === Ck || Ck.press(ek.clientX, ek.clientY));
          Xk.current || Kk(!0, kk.nativeEvent)
        },
        onTouchMove: kk => {
          const ek = Gk.current,
            Ck = nX(kk, ek);
          if (!Ck) return;
          const Xk = Jk.current;
          if (null === Xk || void 0 === Xk || Xk.move(Ck.clientX, Ck.clientY, Yk.current), null !== Xk && void 0 !== Xk && Xk.offered) {
            const kk = OC(Ck, Vk.current);
            kk !== uk.current && (uk.current = kk, Xk.target(kk))
          }
          ek.x = Ck.clientX, ek.y = Ck.clientY
        },
        onTouchEnd: kk => {
          var ek;
          xk.onTouchEnd(kk);
          const Ck = ck(kk);
          null !== Ck && ("dropped" !== Ck ? (Gk.current = null, null !== (ek = Jk.current) && void 0 !== ek && ek.lift() ? (0, le.h)(kk.currentTarget, !1) : Qk(kk.nativeEvent)) : Pk(kk.nativeEvent))
        },
        onTouchCancel: kk => {
          xk.onTouchCancel(kk), null !== ck(kk) && Pk(kk.nativeEvent)
        },
        children: [(0, dk.jsx)(Lk.c, {
          name: "arrow-up-from-line"
        }), ek && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, dk.jsx)(Lk.c, {
              name: "lock"
            })
          }), (0, dk.jsx)(SX, {
            ref: wk,
            className: "JumpLockRing"
          }), (0, dk.jsxs)("div", {
            ref: ik,
            className: "JumpLockTarget",
            children: [(0, dk.jsx)(Lk.c, {
              name: "lock"
            }), Ck("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var ZX = Ck(2381);

    function aX(kk) {
      let {
        hidden: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), Xk = (0, yk.i)("useInventory"), Sk = (0, Tk.useRef)(null), wk = (0, Tk.useRef)(null), ik = (0, Tk.useRef)(null), Gk = () => {
        var kk;
        const ek = ik.current;
        null !== ek && (ik.current = null, clearTimeout(ek.timer), ek.ring.cancel(), ek.stopWatching(), null === (kk = Sk.current) || void 0 === kk || kk.classList.remove("DropKeyCharging"))
      }, Vk = () => {
        Gk(), Sk.current && (0, le.h)(Sk.current, !1)
      }, Yk = kk => {
        null !== ik.current && ik.current.pointerId !== kk.pointerId || Vk()
      };
      (0, mk.c)("hotbarSlotRequested", Gk), (0, mk.c)("hotbarScrolled", Gk);
      const uk = !1 !== Xk;
      TX(uk, Vk), (0, Tk.useEffect)((() => {
        !ek && uk || Vk()
      }), [ek, uk]), (0, Tk.useEffect)((() => Gk), []);
      const Kk = (0, pX.e)(Vk, {
        pressesOnPointerDown: !0
      });
      return uk ? (0, dk.jsxs)(RX.b, {
        ref: Sk,
        slot: RX.f.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": Ck("touchKeys:drop"),
        ...Kk,
        onPointerDown: kk => {
          (0, le.h)(kk.currentTarget, !0), "touch" !== kk.pointerType && (0, ZX.c)(kk.currentTarget, kk.pointerId), Gk();
          const ek = kk.nativeEvent;
          if (!(0, sC.f)(EC.v.Drop, ek)) return;
          kk.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: Ck
          } = ek, Xk = kk => {
            kk.pointerId !== Ck && Vk()
          };
          window.addEventListener("pointerdown", Xk, {
            capture: !0
          });
          let Sk = () => {};
          if (null === Qk.gameBridge.untilState("hotbar")) {
            const kk = Qk.gameBridge.latest("hotbar").selectedSlot;
            Sk = Qk.gameBridge.subscribe("hotbar", (ek => {
              ek.selectedSlot !== kk && Vk()
            }))
          }
          const {
            isTrusted: Tk
          } = ek;
          ik.current = {
            pointerId: Ck,
            ring: XX(wk.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", Xk, {
                capture: !0
              }), Sk()
            },
            timer: setTimeout((() => {
              Gk(), (0, sC.f)(EC.v.DropStack, {
                isTrusted: Tk,
                timeStamp: performance.now()
              }) && gC.h.play("lockLocked")
            }), NC)
          }
        },
        onPointerUp: Yk,
        onPointerCancel: Yk,
        onPointerMove: kk => {
          null !== ik.current && (ik.current.pointerId !== kk.pointerId || OC(kk, kk.currentTarget.getBoundingClientRect()) || Vk())
        },
        children: [(0, dk.jsx)(Lk.c, {
          name: "hand-holding-box"
        }), (0, dk.jsx)(SX, {
          ref: wk,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var qX = Ck(13844);

    function bX(kk) {
      let {
        atHome: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), Xk = (0, qX.m)((0, yk.i)("runningSpeed"), (0, yk.i)("walkingSpeed")), Sk = (0, CX.z)((0, YX.h)().hudElements, "sprint"), wk = (0, Vk.i)(qX.d, (0, qX.f)()), Gk = (0, be.b)(), Yk = Xk && !Gk, uk = (0, Tk.useRef)(null), [Kk, Qk] = function(kk) {
        const [ek, Ck] = (0, Tk.useState)(!1);
        return (0, Tk.useEffect)((() => {
          if (!ek) return;
          const Xk = ek => {
              Array.from(ek.touches).some((ek => {
                var Ck;
                return null === (Ck = kk.current) || void 0 === Ck ? void 0 : Ck.contains(ek.target)
              })) || Ck(!1)
            },
            Sk = ["touchstart", "touchmove", "touchend", "touchcancel"];
          for (const kk of Sk) document.addEventListener(kk, Xk, {
            capture: !0,
            passive: !0
          });
          return () => {
            for (const kk of Sk) document.removeEventListener(kk, Xk, {
              capture: !0
            })
          }
        }), [ek, kk]), [ek, () => {
          Ck(!0)
        }]
      }(uk);
      return (0, Tk.useEffect)((() => {
        Xk && !Sk || (0, qX.j)(!0)
      }), [Xk, Sk]), (0, Tk.useEffect)((() => () => {
        (0, qX.j)(!0)
      }), []), Yk || Kk ? (0, dk.jsx)("div", {
        ref: uk,
        className: Yk ? ik()("TouchSprintHit", {
          AtHome: ek
        }) : void 0,
        role: "switch",
        "data-click-sound": "off",
        "aria-checked": wk,
        "aria-label": Ck("touchKeys:sprint"),
        [iX]: "",
        style: Yk ? void 0 : {
          visibility: "hidden"
        },
        onTouchStart: Qk,
        onClick: () => {
          Yk && (0, qX.j)(!(0, qX.f)())
        },
        children: (0, dk.jsx)("div", {
          className: Yk ? ik()("TouchKey TouchSprintKey", {
            Lit: wk
          }) : void 0,
          children: (0, dk.jsx)(Lk.c, {
            name: wk ? "person-running" : "person-walking"
          })
        })
      }) : null
    }
    const rX = new WeakMap;
    class MX {
      constructor(kk) {
        this.zones = kk, this.followed = new Map, this.onStart = kk => {
          if (this.releaseMissing(kk.touches), kk.target instanceof HTMLCanvasElement)
            for (let Ck = 0; Ck < kk.changedTouches.length; Ck++) {
              var ek;
              const {
                identifier: Xk,
                clientX: Sk,
                clientY: Tk
              } = kk.changedTouches[Ck];
              this.release(Xk);
              const wk = this.zones.hitZone(Sk, Tk);
              if (!wk) continue;
              const {
                key: ik
              } = wk;
              null === (ek = rX.get(ik)) || void 0 === ek || ek.cancel();
              const Gk = {
                hit: wk.element,
                key: ik,
                x: wk.x,
                y: wk.y,
                reach: .6 * wk.radius
              };
              this.followed.set(Xk, Gk), (0, le.h)(wk.element, !0), jX(Gk, Sk, Tk)
            }
        }, this.onMove = kk => {
          this.releaseMissing(kk.touches);
          for (let ek = 0; ek < kk.changedTouches.length; ek++) {
            const {
              identifier: Ck,
              clientX: Xk,
              clientY: Sk
            } = kk.changedTouches[ek], Tk = this.followed.get(Ck);
            Tk && jX(Tk, Xk, Sk)
          }
        }, this.onEnd = kk => {
          for (let ek = 0; ek < kk.changedTouches.length; ek++) this.release(kk.changedTouches[ek].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const kk = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, kk), document.addEventListener("touchmove", this.onMove, kk), document.addEventListener("touchend", this.onEnd, kk), document.addEventListener("touchcancel", this.onEnd, kk), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(kk) {
        for (const ek of [...this.followed.keys()]) PC(kk, ek) || this.release(ek)
      }
      releaseAll() {
        for (const kk of [...this.followed.keys()]) this.release(kk)
      }
      release(kk) {
        const ek = this.followed.get(kk);
        if (!ek) return;
        this.followed.delete(kk);
        for (const Sk of this.followed.values())
          if (Sk.key === ek.key) return;
        (0, le.h)(ek.hit, !1);
        const {
          key: Ck
        } = ek, Xk = Ck.style.translate;
        Ck.style.translate = "", Xk && rX.set(Ck, Ck.animate({
          translate: [Xk, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function jX(kk, ek, Ck) {
      let {
        key: Xk,
        x: Sk,
        y: Tk,
        reach: wk
      } = kk;
      const ik = ek - Sk,
        Gk = Ck - Tk,
        Vk = Math.min(1, wk / (Math.hypot(ik, Gk) || 1));
      Xk.style.translate = `${ik*Vk}px ${Gk*Vk}px`
    }
    var LX = Ck(1874);
    const zX = "threeFingerHintShown",
      hX = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let DX = 0,
      EX = !1;

    function sX() {
      const kk = new Set;
      let ek = -1 / 0,
        Ck = -1 / 0,
        Xk = null,
        Tk = 0;
      const wk = () => {
          kk.clear()
        },
        ik = wk => {
          if (wk.touches.length > 0) return;
          for (let ek = 0; ek < wk.changedTouches.length; ek++) kk.add(wk.changedTouches[ek].identifier);
          const ik = kk.size;
          if (ik < 3 || !(0, oX.q)()) return;
          if (Tk = ik, null !== Xk) return;
          const Gk = performance.now(),
            Vk = ek >= Gk - 200;
          Xk = setTimeout((() => {
            if (Xk = null, !(0, oX.q)()) return;
            const kk = Ck >= Gk - 200 || document.hidden;
            ! function(kk, ek) {
              var Ck;
              const Xk = (0, TC.getOperatingSystem)();
              DX < 5 && (DX++, (0, Sk.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === ek ? `${Xk}:${kk}` : `${Xk}:${kk}:${ek}`
              })), null === ek && (EX || !0 === Uk.f.getItem(zX) || (EX = !0, Uk.f.setItem(zX, !0), LX.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (Ck = hX[Xk]) && void 0 !== Ck ? Ck : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Tk, kk ? "hide" : Vk ? "blur" : null)
          }), 500)
        },
        Gk = () => {
          Ck = performance.now()
        },
        Vk = () => {
          ek = performance.now()
        },
        Yk = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", wk, Yk), document.addEventListener("touchcancel", ik, Yk), document.addEventListener("visibilitychange", Gk), window.addEventListener("blur", Vk), window.addEventListener("resize", Gk), window.addEventListener("orientationchange", Gk), () => {
        document.removeEventListener("touchstart", wk, Yk), document.removeEventListener("touchcancel", ik, Yk), document.removeEventListener("visibilitychange", Gk), window.removeEventListener("blur", Vk), window.removeEventListener("resize", Gk), window.removeEventListener("orientationchange", Gk), null !== Xk && clearTimeout(Xk)
      }
    }
    var IX = Ck(43058);
    const tX = () => {
      const kk = (0, qe.o)(),
        ek = (0, Nk.z)(),
        Ck = (0, tk.d)();
      return kk || ek || Ck
    };

    function WX(kk) {
      (0, IC.o)(kk.x, kk.y), 0 === kk.x && 0 === kk.y || Kk.k.Xd("stickMoved")
    }
    const HX = (0, Tk.memo)((function() {
        const kk = tX(),
          ek = (0, be.b)(),
          {
            joystickMode: Ck,
            touchSpeedCurve: Xk,
            autorun: Sk
          } = (0, Ak.r)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Tk.useEffect)((() => ((0, tC.h)(EC.x.TouchControls, EC.x.TouchControls), () => {
          (0, tC.h)(EC.x.TouchControls, 0), (0, IC.o)(0, 0)
        })), []), (0, Tk.useEffect)(sX, []), (0, dk.jsx)("div", {
          className: ik()("TouchMovementWrapper", {
            Hidden: kk,
            UnderInventory: ek
          }),
          "data-camera-keeper": "",
          children: (0, dk.jsx)(cX, {
            onMove: WX,
            mode: Ck,
            speedCurve: Xk ? UX : void 0,
            autorun: Sk,
            keys: (0, dk.jsx)(bX, {
              atHome: !(0, xX.o)(Ck)
            })
          })
        })
      })),
      vX = (0, Tk.memo)((function() {
        const kk = tX(),
          ek = (0, be.b)(),
          Ck = kk || ek,
          {
            clientEscMenuOptions: Xk
          } = (0, Ak.r)(["clientEscMenuOptions"]),
          Sk = Xk.touchActionButtons;
        (0, Tk.useEffect)((() => new MX(IC.l).start()), []), (0, Tk.useEffect)((() => {
          Kk.k.Xd(Je.b)
        }), [Ck]);
        const wk = (0, Tk.useRef)(null),
          Gk = (0, Ae.h)(Sk, wk);
        return (0, dk.jsxs)("div", {
          ref: wk,
          className: ik()("TouchComponentsButtons", {
            Hidden: Ck
          }),
          "data-camera-keeper": "",
          children: [(0, dk.jsx)(fX, {
            lockable: Xk.jumpLock && !Ck
          }), (0, dk.jsx)(oS, {
            hidden: Ck,
            actionButtons: Sk,
            contextSlots: Gk
          }), (0, dk.jsx)(mX, {}), (0, dk.jsx)(OX, {}), (0, dk.jsx)(aX, {
            hidden: Ck
          })]
        })
      }));

    function mX() {
      const kk = (0, yk.i)("canCrouch"),
        ek = (0, mk.i)("crouching"),
        {
          keyRef: Ck,
          handlers: Xk
        } = (0, RX.m)(EC.v.Crouch, !1 !== kk),
        Sk = (0, IX.i)();
      return !1 === kk ? null : (0, dk.jsx)(RX.b, {
        ref: Ck,
        slot: RX.f.Crouch,
        className: ik()("CrouchKey", {
          CrouchKeyHinted: Sk
        }),
        lit: ek,
        ...Xk,
        children: (0, dk.jsx)(Lk.c, {
          name: "arrow-down-to-line"
        })
      })
    }

    function OX() {
      const {
        t: kk
      } = (0, Rk.D)(), ek = (0, yk.i)("canUseZoomKey"), {
        keyRef: Ck,
        handlers: Xk
      } = (0, RX.m)(EC.v.Zoom, !1 !== ek);
      return !1 === ek ? null : (0, dk.jsx)(RX.b, {
        ref: Ck,
        slot: RX.f.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": kk("touchKeys:zoom"),
        ...Xk,
        children: (0, dk.jsx)(Lk.c, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const gX = [{
        icon: "arrows-rotate"
      }],
      NX = [{
        icon: "Arrow"
      }],
      BX = [{
        icon: "crosshairs"
      }],
      FX = [{
        icon: "swords"
      }],
      kS = [{
        icon: "hand-back-point-up"
      }],
      eS = [{
        icon: "Firecracker"
      }];

    function CS(kk, ek, Ck, Xk) {
      return {
        id: JSON.stringify(ek),
        render: Sk => (0, dk.jsx)(TS, {
          code: kk,
          slot: Sk,
          icon: ek,
          label: Xk,
          hidden: Ck
        })
      }
    }

    function XS(kk, ek) {
      return {
        id: "fly",
        render: Ck => (0, dk.jsx)(SS, {
          slot: Ck,
          flying: kk,
          label: ek
        })
      }
    }

    function SS(kk) {
      let {
        slot: ek,
        flying: Ck,
        label: Xk
      } = kk;
      return (0, dk.jsx)(RX.b, {
        slot: ek,
        className: "FlyKey",
        lit: Ck,
        label: Xk,
        ...(0, RX.i)(((kk, ek) => {
          (0, sC.s)(EC.v.Fly, kk, ek)
        })),
        children: (0, dk.jsx)(Lk.c, {
          name: "feather-pointed"
        })
      })
    }

    function oS(kk) {
      var ek, Ck, Xk, Sk, Tk, wk;
      let {
        hidden: ik,
        actionButtons: Gk,
        contextSlots: Vk
      } = kk;
      const {
        t: Yk
      } = (0, Rk.D)(), {
        gun: uk,
        aimable: Kk,
        chargeName: Qk,
        dashName: Jk
      } = (0, mk.i)("heldItemAim"), Pk = (0, mk.i)("gliderBoostFuel"), {
        canFly: xk,
        flying: ck
      } = (0, mk.i)("flight"), Ak = (0, yk.i)("touchscreenActionButton"), Uk = (0, CX.z)((0, YX.h)().hudElements, "extra"), lk = uk ? gX : Ak, pk = Kk ? {
        icon: NX,
        label: Yk("touchKeys:aim")
      } : null, nk = null !== Qk ? {
        icon: [{
          icon: Qk
        }]
      } : null, fk = null !== Jk ? {
        icon: [{
          icon: Jk
        }],
        label: Yk("touchKeys:dash"),
        zone: IC.e.Use
      } : null, Zk = uk && pk ? {
        icon: FX,
        label: Yk("touchKeys:fire")
      } : null, ak = null !== (ek = null !== (Ck = null !== Zk && void 0 !== Zk ? Zk : pk) && void 0 !== Ck ? Ck : nk) && void 0 !== ek ? ek : fk, qk = null !== (Xk = null === (Sk = null !== (Tk = null !== nk && void 0 !== nk ? nk : pk) && void 0 !== Tk ? Tk : fk) || void 0 === Sk ? void 0 : Sk.icon) && void 0 !== Xk ? Xk : kS, bk = [!Gk && ak ? CS(null !== (wk = ak.zone) && void 0 !== wk ? wk : IC.e.Action2, ak.icon, ik, ak.label) : null, uk ? CS(IC.e.Action3, BX, ik, Yk("touchKeys:scope")) : null, xk ? XS(ck, Yk("touchKeys:fly")) : null];
      return (0, dk.jsxs)(dk.Fragment, {
        children: [lk && (0, dk.jsx)(TS, {
          code: IC.e.Action1,
          slot: RX.f.Game,
          icon: lk,
          label: uk ? Yk("touchKeys:reload") : void 0,
          hidden: ik
        }, JSON.stringify(lk)), Gk && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(TS, {
            code: IC.e.Attack,
            slot: RX.f.Attack,
            icon: FX,
            name: Yk("touchKeys:attack"),
            hidden: ik
          }), (!uk || Uk) && (0, dk.jsx)(TS, {
            code: IC.e.Use,
            slot: RX.f.Use,
            icon: qk,
            name: Yk("touchKeys:use"),
            hidden: ik
          })]
        }), (0, RX.h)(bk, Vk), Pk > 0 && (0, dk.jsx)(TS, {
          code: IC.e.Boost,
          slot: RX.f.Context,
          className: "BoostKey",
          icon: eS,
          label: Yk("touchKeys:boost", {
            fuel: Pk > 99 ? "99+" : Pk
          }),
          hidden: ik
        })]
      })
    }

    function TS(kk) {
      let {
        code: ek,
        slot: Ck,
        icon: Xk,
        label: Sk,
        name: Tk,
        hidden: wk,
        className: Gk
      } = kk;
      const Vk = (0, RX.r)(ek, wk);
      return (0, dk.jsx)(RX.b, {
        ref: Vk,
        slot: Ck,
        className: ik()("TouchActionKey", Gk),
        canvasZone: !0,
        label: Sk,
        role: void 0 !== Tk ? "img" : void 0,
        "aria-label": Tk,
        children: (0, dk.jsx)(Yk.c, {
          text: Xk
        })
      })
    }
    var wS = Ck(4222),
      iS = Ck(1148),
      GS = Ck(42985),
      VS = Ck(1427),
      YS = Ck.n(VS);

    function dS(kk) {
      return "string" === typeof kk ? kk : "str" in kk && "string" === typeof kk.str ? kk.str : null
    }

    function uS(kk) {
      let ek = null,
        Ck = !1;
      for (let Tk = 0; Tk < kk.length; Tk++) {
        const wk = dS(kk[Tk]);
        if (null === wk) continue;
        const ik = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(wk);
        if (null !== ek || null === ik && /\d/.test(wk)) return null;
        if (null !== ik && (Ck || ik[1].includes("+"))) {
          var Xk, Sk;
          const kk = null !== (Xk = null === (Sk = ik[3]) || void 0 === Sk ? void 0 : Sk.length) && void 0 !== Xk ? Xk : 0;
          ek = {
            part: Tk,
            before: ik[1],
            amount: Number(0 === kk ? ik[2] : `${ik[2]}.${ik[3]}`),
            decimals: kk
          }
        }
        Ck ||= wk.includes("+")
      }
      return ek
    }

    function KS(kk) {
      return "string" === typeof kk ? "" : {
        ...kk,
        str: ""
      }
    }

    function QS(kk, ek) {
      const Ck = uS(kk),
        Xk = uS(ek);
      if (null === Ck || null === Xk || kk.length !== ek.length || Ck.part !== Xk.part || Ck.before !== Xk.before) return null;
      if (!kk.every(((kk, Xk) => Xk === Ck.part ? YS()(KS(kk), KS(ek[Xk])) : YS()(kk, ek[Xk])))) return null;
      const Sk = Math.max(Ck.decimals, Xk.decimals);
      if (Sk > 20) return null;
      const Tk = (Ck.amount + Xk.amount).toFixed(Sk);
      if (Number(Tk) > Number.MAX_SAFE_INTEGER) return null;
      const wk = `${Ck.before}${0===Sk?Tk:Tk.replace(/\.?0+$/,"")} XP`;
      return kk.map(((kk, ek) => ek !== Ck.part ? kk : "string" === typeof kk ? wk : {
        ...kk,
        str: wk
      }))
    }

    function JS(kk) {
      return null !== uS(kk)
    }
    const PS = (0, Tk.memo)((function() {
      (0, fk.d)();
      const kk = (0, Tk.useRef)([]),
        ek = (0, Dk.e)(),
        Ck = (0, Tk.useRef)(0),
        Xk = (0, Tk.useRef)(0),
        Sk = (0, Tk.useRef)([]),
        wk = (0, Tk.useRef)(null);

      function ik(ek) {
        kk.current = kk.current.filter((kk => kk.id !== ek))
      }

      function Gk(Ck, Xk, Sk, Tk, wk) {
        if (wk && JS(Ck)) {
          const ek = kk.current.filter((kk => kk.isMessage && JS(kk.content)));
          ek.length >= 6 && (clearTimeout(ek[0].removeTimeout), ik(ek[0].id))
        }
        const Gk = (0, iS.c)(),
          Vk = setTimeout((() => {
            ik(Gk), ek()
          }), Tk);
        Qk.gameBridge.send("recordFlyingMiddleText", {
          content: Ck,
          TX: Xk,
          angle: Sk,
          wX: Tk
        }), kk.current.push({
          id: Gk,
          content: Ck,
          TX: Xk,
          wX: Tk,
          removeTimeout: Vk,
          angle: Sk,
          isMessage: wk
        }), ek()
      }
      return (0, mk.c)("shotDamageToShow", (kk => {
        let {
          damage: ek,
          wasCrit: Ck,
          distance: Xk
        } = kk;
        const Sk = -Math.PI / 4 + Math.random() * Math.PI / 2;
        Gk(Ck ? [{
          str: ek.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [ek.toString()], Xk, Sk, 1e3, !1)
      })), (0, Vk.h)("flyingMiddleMessage", (kk => {
        let {
          content: ek,
          TX: Tk,
          wX: ik
        } = kk, Vk = !1;
        for (let Ck = Sk.current.length - 1; Ck >= 0 && !Vk; Ck--) {
          const kk = Sk.current[Ck],
            Xk = kk.TX === Tk && kk.wX === ik ? QS(kk.content, ek) : null;
          null !== Xk && (kk.content = Xk, Vk = !0)
        }
        Vk || Sk.current.push({
          content: ek,
          TX: Tk,
          wX: ik
        });
        const Yk = () => {
          const {
            content: kk,
            TX: ek,
            wX: Tk
          } = Sk.current.shift(), wk = function(kk) {
            const ek = -Math.PI / 4,
              Ck = Math.PI / 4,
              Xk = Ck - ek,
              Sk = (1 + Math.sqrt(5)) / 2,
              Tk = 2 * Math.PI / (Sk * Sk);
            let wk = kk + Tk;
            for (; wk > Ck;) wk -= Xk;
            for (; wk < ek;) wk += Xk;
            const ik = Math.PI / 6;
            if (Math.abs(wk - kk) < ik) {
              wk = kk + (Math.sign(wk - kk) || 1) * ik, wk > Ck && (wk = kk - ik), wk < ek && (wk = kk + ik)
            }
            return wk
          }(Xk.current);
          Xk.current = wk, Ck.current = Date.now(), Gk(kk, ek, wk, Tk, !0)
        };
        if (!wk.current) {
          const kk = () => {
            Sk.current.length > 0 && Yk(), 0 === Sk.current.length && (clearInterval(wk.current), wk.current = null)
          };
          wk.current = setInterval(kk, 200), Ck.current + 200 < Date.now() && kk()
        }
        for (; Sk.current.length > 4;) Yk()
      })), (0, Vk.h)("forceFlyingMiddleMessage", (kk => {
        let {
          content: ek,
          TX: Ck,
          angle: Xk,
          wX: Sk
        } = kk;
        Gk(ek, Ck, Xk, Sk, !0)
      })), (0, Tk.useEffect)((() => () => {
        clearInterval(wk.current), wk.current = null;
        for (const ek of kk.current) clearTimeout(ek.removeTimeout)
      }), []), (0, GS.f)(kk.current.some((kk => kk.isMessage))), (0, dk.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: kk.current.map((kk => {
          const {
            id: ek,
            content: Ck,
            TX: Xk,
            wX: Sk,
            angle: Tk
          } = kk;
          return kk.pos || (kk.pos = function(kk, ek) {
            const Ck = 50 / (kk ** .7 * .35);
            return {
              x: Ck * Math.sin(ek),
              y: -Ck * Math.cos(ek)
            }
          }(Xk, Tk)), (0, dk.jsx)(xS, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Sk,
            enterActiveStyle: {
              transform: `translate(${kk.pos.x}vw, ${kk.pos.y}vh)`,
              transition: `transform ${Sk}ms ease-out`
            },
            children: (0, dk.jsx)("div", {
              children: (0, dk.jsx)(Yk.c, {
                text: Ck
              })
            })
          }, ek)
        }))
      })
    }));

    function xS(kk) {
      let {
        children: ek,
        className: Ck,
        classNames: Xk,
        timeout: Sk,
        enterActiveStyle: wk
      } = kk;
      const [ik, Gk] = (0, Tk.useState)(!1), [Vk, Yk] = (0, Tk.useState)(!1), uk = (0, Tk.useRef)(null);
      return (0, Tk.useEffect)((() => {
        Gk(!0)
      }), []), (0, dk.jsx)(wS.d, {
        className: Ck,
        classNames: Xk || Ck,
        in: ik,
        timeout: Sk,
        nodeRef: uk,
        onEntering: () => {
          Yk(!0)
        },
        children: (0, Tk.cloneElement)(ek, {
          ref: uk,
          style: Vk && wk || void 0
        })
      })
    }
    var cS = Ck(43062);

    function AS() {
      var kk, ek;
      const Ck = (0, mk.i)("health"),
        Xk = null !== (kk = null === (ek = (0, yk.i)("_spectatorHud")) || void 0 === ek ? void 0 : ek.watchingId) && void 0 !== kk ? kk : null;
      return (0, dk.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, dk.jsx)(cS.e, {
          placement: "statBars"
        }), (0, dk.jsx)(yS, {
          actualValue: Ck.shield,
          maxValue: Ck.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, dk.jsx)(yS, {
          actualValue: Ck.health,
          maxValue: Ck.maxHealth,
          icon: "heart",
          className: "HealthBar",
          outline: (Sk = Ck.health, Tk = Ck.maxHealth, null !== Sk && null !== Tk && Tk > 0 && Sk > 0 && Math.ceil(Sk) < .2 * Tk && (0, dk.jsx)(US, {
            health: Ck.health
          }, null !== Xk && void 0 !== Xk ? Xk : ""))
        })]
      });
      var Sk, Tk
    }

    function yS(kk) {
      let {
        actualValue: ek,
        maxValue: Ck,
        hideAtValue: Xk,
        icon: Sk,
        className: Tk,
        outline: wk
      } = kk;
      return (0, fk.h)(), null === ek || null === Ck || ek === Xk || Ck === Xk ? null : (0, dk.jsxs)("div", {
        className: "BottomScreenStatBarWrapper",
        children: [(0, dk.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, dk.jsx)("div", {
            className: `BottomScreenStatBar ${Tk}`,
            style: {
              transform: `scaleX(${Math.max(ek/Ck,0)})`,
              transformOrigin: "left center"
            }
          }), (0, dk.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, dk.jsx)(Lk.c, {
              name: Sk
            }), ` ${Math.ceil(ek)}/${Ck}`]
          })]
        }), wk]
      })
    }

    function US(kk) {
      let {
        health: ek
      } = kk;
      const [Ck, Xk] = (0, Tk.useState)({
        health: ek,
        hits: 0
      });
      return ek !== Ck.health && Xk({
        health: ek,
        hits: ek < Ck.health ? Ck.hits + 1 : Ck.hits
      }), (0, dk.jsx)("div", {
        className: "LowHealthOutline"
      }, Ck.hits)
    }
    var RS = Ck(40088),
      lS = Ck(7714),
      pS = Ck(132),
      nS = Ck(1579),
      fS = Ck(6363),
      ZS = Ck(2007),
      aS = Ck(1797),
      qS = Ck(7073),
      bS = Ck(3631),
      rS = Ck(2792),
      MS = Ck(3187),
      jS = Ck(135),
      LS = Ck(7146),
      zS = Ck(814);

    function hS(kk, ek) {
      let {
        shownName: Ck,
        lifeformType: Xk
      } = kk;
      return null !== Ck ? Ck : null !== Xk ? ek(`lifeform:${(0,Wk.rd)(Xk)}`) : null
    }
    var DS = Ck(5097),
      ES = Ck(5093),
      sS = Ck(7225),
      IS = Ck(5149),
      tS = Ck(5803),
      WS = Ck(40305),
      HS = Ck(1414),
      vS = Ck(5771);

    function mS(kk) {
      let {
        config: ek,
        track: Ck,
        xp: Xk,
        tileState: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Rk.D)(), wk = (0, HS.b)().userContext.getOwnedCosmeticPacks(), Gk = (0, IS.i)(ek, Xk), Vk = (0, IS.k)(ek, Xk), Yk = Gk < ek.tierCount ? Gk + 1 : null, uk = Math.min(4, ek.tierCount), Kk = Math.max(1, Math.min(Gk - 1, ek.tierCount - uk + 1)), Qk = null !== Yk ? Yk - Kk : Gk - Kk, Jk = null !== Yk && Yk > Kk ? Yk - Kk : Qk + 1, Pk = Vk.xpForNextTier - Vk.xpIntoTier, xk = Vk.xpForNextTier > 0 ? Vk.xpIntoTier / Vk.xpForNextTier : 1, ck = {
        "--road-cols": uk,
        "--road-fill": Qk,
        "--road-chip": Jk
      }, Ak = [];
      for (let ik = 0; ik < uk; ik++) Ak.push(Kk + ik);
      return (0, dk.jsxs)("div", {
        className: "SeasonPassRoad",
        style: ck,
        children: [(0, dk.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, dk.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, dk.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), Ak.map((kk => (0, dk.jsxs)("div", {
            className: ik()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: kk === Yk,
              SeasonPassRoadColumnAhead: null !== Yk && kk > Yk
            }),
            children: [(0, dk.jsx)(tS.d, {
              reward: (0, IS.c)(ek, {
                tier: kk,
                track: Ck
              }),
              tileState: Sk(kk),
              track: Ck,
              size: "small",
              ownedSuperGems: (0, vS.g)(ek, {
                tier: kk,
                track: Ck
              }, wk)
            }), (0, dk.jsx)(WS.d, {
              tier: kk,
              state: kk === Yk ? "earning" : kk <= Gk ? "reached" : "locked",
              progress: xk,
              size: "small"
            })]
          }, kk))), null !== Yk && (0, dk.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: Tk("seasonPass:xpToGo", {
              xp: Pk
            })
          })]
        }), Kk + uk - 1 < ek.tierCount && (0, dk.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", ek.tierCount]
        })]
      })
    }
    var OS = Ck(5091);
    const gS = (0, Tk.memo)((function() {
      const {
        t: kk
      } = (0, Rk.D)(), ek = (0, sS.c)(), Ck = (0, ES.n)("listen");
      if (null === ek || ek.seasonPassRoomXp <= 0) return null;
      const Xk = "loaded" === Ck.status ? Ck.view : null,
        Sk = Xk ? Xk.config : (0, OS.e)(),
        Tk = ES.d.getProvisionalXp(ek),
        wk = ek.seasonPassLifeXp > 0 ? kk("seasonPass:xpThisLife", {
          xp: ek.seasonPassLifeXp
        }) : kk("seasonPass:xpSinceJoined", {
          xp: ek.seasonPassRoomXp
        }),
        ik = Xk ? (0, DS.k)(Xk) : null;
      return (0, dk.jsxs)(nS.e, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, dk.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [wk, ik && (0, dk.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, dk.jsx)(Lk.c, {
              name: "angles-up"
            }), " ", kk("seasonPass:xpBoostMultiplier", {
              multiplier: ik.multiplier
            })]
          })]
        }), Sk && null !== Tk && (0, dk.jsx)(NS, {
          config: Sk,
          view: Xk,
          xp: Tk
        })]
      })
    }));

    function NS(kk) {
      var ek;
      let {
        config: Ck,
        view: Xk,
        xp: Sk
      } = kk;
      const Tk = null !== Xk && void 0 !== Xk && Xk.state.hasHyperRank ? "hyper" : "free",
        wk = Xk ? {
          ...Xk.state,
          xp: Math.max(Sk, Xk.state.xp)
        } : null;
      return (0, dk.jsx)(mS, {
        config: Ck,
        track: Tk,
        xp: null !== (ek = null === wk || void 0 === wk ? void 0 : wk.xp) && void 0 !== ek ? ek : Sk,
        tileState: kk => wk ? (0, DS.o)(Ck, wk, {
          tier: kk,
          track: Tk
        }) : "locked"
      })
    }
    var BS = Ck(7078),
      FS = Ck(7082),
      ko = Ck(6539),
      eo = Ck(7332);

    function Co() {
      const {
        isUiHiddenByPostMatch: kk
      } = (0, Ak.r)(["isUiHiddenByPostMatch"]), ek = !0 === (0, eo.l)();
      return kk && ek && (0, ko.l)()
    }

    function Xo() {
      const [kk] = (0, fk.d)();
      return kk > 925
    }
    const So = "postMatchPlayInLobby";

    function oo() {
      Kk.k.Xd(So, null)
    }
    var To = Ck(43068),
      wo = Ck(7066),
      io = Ck(7323);

    function Go(kk, ek) {
      return kk.left < ek.right && kk.right > ek.left
    }
    const Vo = `${io.v}, .MiddleTextTop`;

    function Yo(kk, ek) {
      (0, Tk.useLayoutEffect)((() => {
        const Ck = kk.current,
          Xk = null === Ck || void 0 === Ck ? void 0 : Ck.firstElementChild;
        if (!ek || !Ck || !Xk) return;
        let Sk = 0,
          Tk = null;
        const wk = () => {
            const {
              top: kk,
              bottom: ek,
              left: wk,
              right: ik,
              height: Gk
            } = Xk.getBoundingClientRect();
            Tk = Gk;
            let Vk = 0;
            if (Ak.b.get("isTouchScreen") && window.matchMedia(ye.c).matches) {
              const Xk = Ak.b.get("notchSize").top * window.innerHeight / 100;
              Vk = function(kk, ek, Ck, Xk) {
                if (!ek || !Go(kk, ek) || kk.bottom <= ek.top || kk.top >= ek.bottom) return 0;
                const Sk = Ck.filter((ek => Go(kk, ek))).reduce(((kk, ek) => Math.max(kk, ek.bottom)), Xk),
                  Tk = Math.floor(kk.top - Sk - 4);
                return Math.max(0, Math.min(Math.ceil(kk.bottom - ek.top), Tk))
              }({
                top: kk + Sk,
                bottom: ek + Sk,
                left: wk,
                right: ik
              }, function() {
                const kk = document.querySelector(".RightInfoDivContainer .RightInfoDiv"),
                  ek = null === kk || void 0 === kk ? void 0 : kk.closest(".RightElements");
                if (!kk || !ek || "hidden" === getComputedStyle(kk).visibility && "hidden" !== getComputedStyle(ek).visibility) return null;
                const Ck = (0, wo.b)(kk);
                return Ck.height > 0 ? Ck : null
              }(), function(kk) {
                var ek, Ck;
                const Xk = null !== (ek = null === (Ck = kk.closest(".RespawnBackgroundScreen")) || void 0 === Ck ? void 0 : Ck.querySelectorAll(".BackButton")) && void 0 !== ek ? ek : [];
                return [...document.querySelectorAll(Vo), ...Xk].map((kk => kk.getBoundingClientRect())).filter((kk => kk.height > 0))
              }(Ck), Xk)
            }
            Vk !== Sk && (Sk = Vk, Ck.style.top = Vk > 0 ? -Vk + "px" : "")
          },
          ik = new ResizeObserver((() => {
            Xk.getBoundingClientRect().height !== Tk && wk()
          }));
        ik.observe(Xk);
        let Gk = 0;
        const Vk = () => {
            wk(), cancelAnimationFrame(Gk), Gk = requestAnimationFrame((() => {
              Gk = requestAnimationFrame(wk)
            }))
          },
          Yk = (0, lC.o)(Vk),
          dk = (0, Kk.l)("appManagerUpdated|notchSize", Vk);
        return () => {
          cancelAnimationFrame(Gk), ik.disconnect(), Yk(), dk(), Ck.style.top = ""
        }
      }), [kk, ek])
    }
    const uo = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Ko = {
        makeReport: !0,
        makeDiscordReport: !0,
        codeEditor: !0,
        petUi: !0,
        inventory: !0,
        inviteLink: !1,
        writeOnBoard: !1,
        editBook: !1,
        editNameTag: !1,
        retentionFeatures: !1,
        customLobbyBlockEditor: !1,
        ironChestPasskeyInput: !1,
        cantCrouchIfNotFullscreen: !1,
        clientGame: !1
      };

    function Qo(kk) {
      const ek = (0, Ye.x)(kk);
      return null === ek ? (0, Ye.e)(kk) : Ko[ek]
    }
    const Jo = (0, Tk.memo)((function() {
      var kk, ek;
      const Ck = (0, fk.d)(),
        Xk = (0, Jk.useNavigatePreserveSearch)(),
        {
          t: Sk
        } = (0, Rk.D)(),
        {
          loadingOverlayVisible: wk
        } = (0, Ak.r)(["loadingOverlayVisible"]),
        Gk = (0, Nk.y)(),
        [Yk, uk] = (0, Tk.useState)(!1),
        [Kk, Pk] = (0, Tk.useState)(!0),
        [xk, ck] = (0, Tk.useState)(null),
        Uk = (0, Dk.e)();
      (0, Vk.h)(Ze.c, Uk);
      const lk = (0, Ze.w)(),
        pk = (0, Ze.r)(),
        nk = (0, To.d)(),
        Zk = (0, yk.i)("respawnButtonText"),
        ak = (0, yk.i)("usePlayAgainButton"),
        qk = (0, yk.i)("useRespawnButton"),
        {
          gameNameWithVariation: bk
        } = (0, mk.i)("connectedGame"),
        rk = (0, Tk.useRef)(rS.c.get("secsToRespawn")),
        Mk = (0, Tk.useRef)(Qk.gameBridge.latest("localPlayerAlive")),
        jk = (0, Tk.useRef)(rS.c.get("secsToRespawn")),
        zk = (0, Tk.useRef)(rS.c.get("autoRespawn")),
        hk = (0, Tk.useRef)(null);
      (0, Tk.useEffect)((() => () => {
        clearInterval(hk.current)
      }), []);
      const Ek = (0, Tk.useRef)(0),
        sk = (0, Tk.useRef)(0),
        [Ik, tk] = (0, Tk.useState)(!1),
        [Wk, Hk] = (0, Tk.useState)(!1),
        vk = (0, Tk.useRef)(!1),
        Ok = (0, Tk.useRef)(null),
        gk = kk => {
          vk.current = kk, Hk(kk), kk || (clearTimeout(Ok.current), Ok.current = null)
        };
      (0, Tk.useEffect)((() => () => {
        clearTimeout(Ok.current)
      }), []);
      const Bk = (0, Tk.useRef)(null),
        Fk = (0, Tk.useRef)(null),
        ke = (0, Tk.useRef)(null),
        ee = (0, Tk.useRef)(null);
      Yo(ee, Yk), (0, yk.g)("secsToRespawn", (kk => {
        console.log("Received new secsToRespawn with", kk, "and current canRespawn value of ", zk.current), jk.current = kk, oe()
      })), (0, yk.g)("autoRespawn", (kk => {
        console.log("Received autorespawn", kk, "current canRespawn value of ", rk.current), zk.current = kk, oe()
      }));
      const Ce = kk => {
        console.log("Updating respawn component from localPlayerAliveSet. isAlive:", kk), kk || Ek.current++, Mk.current = kk, oe()
      };
      (0, mk.c)("localPlayerAliveSet", Ce), (0, Vk.h)(bS.C, (kk => {
        "connected" === kk && !Mk.current && zk.current && rk.current <= 0 && (sk.current = 0, we())
      })), (0, Vk.h)(So, (() => {
        Mk.current || zk.current || !rS.c.get("useRespawnButton") || (gk(!0), Te(1e3 * Math.max(rk.current, 0)), rk.current <= 0 && we())
      })), (0, Tk.useEffect)((() => {
        const kk = Qk.gameBridge.latest("localPlayerAlive");
        kk === Mk.current ? (console.log("Updating respawn component from initial mount"), oe()) : Ce(kk)
      }), []), (0, Tk.useEffect)((() => {
        if (Yk) return Ak.b.set({
          deathScreenShown: !0
        }), () => {
          Ak.b.set({
            deathScreenShown: !1
          })
        }
      }), [Yk]), (0, Tk.useEffect)((() => {
        if (Yk) {
          tk(!1);
          const kk = setTimeout((() => {
            tk(!0)
          }), 600);
          return () => {
            clearTimeout(kk)
          }
        }
        return () => {}
      }), [Yk]);
      (0, mk.c)("kill", (kk => {
        let {
          killer: ek,
          victim: Ck,
          withItem: Xk
        } = kk;
        if (!Ck.local) return;
        const Tk = ((kk, ek) => {
          if (kk.local) {
            const kk = uo[ek];
            return kk ? Sk(kk) : null
          }
          const Ck = hS(kk, Sk);
          return Ck ? Sk("respawnPage:killedBy", {
            name: Ck
          }) : null
        })(ek, Xk);
        Tk && ck({
          text: Tk,
          deathCount: Mk.current ? Ek.current + 1 : Ek.current
        })
      }));
      const Xe = () => {
          Yk && zk.current && Mk.current && Ik && uk(!1)
        },
        Se = Yk && zk.current && Mk.current && Ik && !wk;
      (0, Vk.h)("usedKeyboard", (() => {
        Xe()
      })), (0, FS.b)("respawn", Se, Xe);
      const oe = () => {
          Pk(jk.current >= 3 || !zk.current), Mk.current ? (clearInterval(hk.current), hk.current = null, vk.current && gk(!1), zk.current && !(0, Ze.g)() ? Uk() : uk(!1)) : (uk(!0), rk.current = jk.current, Uk(), console.log("Running respawn stats updated", zk.current, rk.current), zk.current && rk.current <= 0 && we(), clearInterval(hk.current), rk.current > 0 && (hk.current = setInterval((() => {
            rk.current = Math.max(rk.current - 1, 0), Uk(), rk.current <= 0 && (clearInterval(hk.current), hk.current = null, (rS.c.get("autoRespawn") || vk.current) && we())
          }), 1e3)))
        },
        Te = function() {
          let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
          vk.current && (clearTimeout(Ok.current), Ok.current = setTimeout((() => {
            vk.current && !Mk.current && gk(!1)
          }), 5e3 + kk))
        },
        we = () => {
          if (Date.now() - sk.current > 1e3) {
            const kk = () => {
              Qk.gameBridge.send("respawn", null), sk.current = Date.now(), Te()
            };
            rS.c.get("autoRespawn") ? kk() : (clearTimeout(Ok.current), Ok.current = null, (0, aS.ob)((() => {
              kk()
            }), "video_respawn"))
          } else Te()
        },
        ie = (0, Tk.useMemo)((() => {
          var kk;
          return null === (kk = (0, jS.q)(bk)) || void 0 === kk ? void 0 : kk.otherGameLinksOnRespawnPage
        }), [bk]),
        Ge = 0 === rk.current,
        Ye = (null === xk || void 0 === xk ? void 0 : xk.deathCount) === Ek.current ? xk.text : null,
        de = Co(),
        ue = !1 === (0, eo.l)(),
        Ke = null === (0, yk.i)("postMatchReport"),
        [Qe, Je] = (0, Tk.useState)(!1),
        [Pe, xe] = (0, Tk.useState)(de);
      Pe !== de ? (xe(de), Je(!de && Ke)) : Qe && Yk && Je(!1), (0, Tk.useEffect)((() => {
        if (!Qe) return;
        const kk = setTimeout((() => {
          Je(!1)
        }), 3e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Qe]);
      const ce = de || Qe && !Yk && !Mk.current || Wk,
        Ae = (Yk && Kk || ce) && !wk,
        ye = function(kk, ek) {
          const {
            isUiHiddenByPostMatch: Ck
          } = (0, Ak.r)(["isUiHiddenByPostMatch"]), Xk = Co(), [Sk, wk] = (0, Tk.useState)(!1), [ik, Gk] = (0, Tk.useState)(!1);
          !Sk && kk && Xk && wk(!0), !ik || Sk && !Ck ? Sk && ik && !kk && wk(!1) : Gk(!1);
          const Vk = Sk && !Ck && !ik && !ek;
          return (0, Tk.useEffect)((() => {
            if (!Vk) return;
            const kk = setTimeout((() => {
              Gk(!0)
            }), 1e4);
            return () => {
              clearTimeout(kk)
            }
          }), [Vk]), Sk
        }(Ae, wk),
        Ue = (0, Ve.j)(Qo),
        Re = Gk && Se && null !== (kk = null === (ek = (0, me.e)()) || void 0 === ek ? void 0 : ek.getBoundButton("menuConfirm")) && void 0 !== kk ? kk : null,
        le = (kk, ek) => Sk("respawnPage:actionInSeconds", {
          action: kk,
          seconds: ek
        }),
        pe = kk => Ge ? kk : le(kk, rk.current),
        ne = kk => {
          const ek = jk.current;
          return (0, dk.jsx)("span", {
            className: "RespawnActionLabel",
            "data-fit": ek > 0 ? le(kk, ek) : kk,
            children: (0, dk.jsx)("span", {
              children: pe(kk)
            })
          })
        },
        fe = (0, dk.jsxs)(dk.Fragment, {
          children: [null === Re && (Mk.current ? Sk("respawnPage:pressAnywhereToContinue") : Ge ? Sk("respawnPage:respawning") : pe(Sk("general:respawn"))), null !== Re && (0, dk.jsx)(BS.e, {
            text: Sk("controller:screensPressToContinue", {
              button: BS.i
            }),
            glyph: Re,
            className: "AutoRespawnContinueGlyph"
          })]
        });
      return (0, dk.jsx)(RS.d, {
        showing: Yk && !Wk,
        globallyUniqueKey: "RespawnComponent",
        alwaysMountChildren: !0,
        children: (0, dk.jsx)(qS.d, {
          show: Yk || ce,
          className: ik()({
            RespawnFramingPostMatch: ce,
            RespawnBannerTail: ce && !de,
            RespawnOverGameResults: ue
          }),
          "data-holds-camera-keeper": "",
          children: (0, dk.jsxs)(lS.e, {
            close: Xe,
            escDoesExit: Mk.current,
            togglePointerLock: !1,
            closeOnPressBackground: !1,
            className: "RespawnBackgroundScreen",
            padLayerKind: zk.current || wk || Wk ? null : "death",
            padBackCloses: !1,
            cameraKeeper: !0,
            children: [(0, zS.is99NightsCrazyGamesBundle)() && (0, dk.jsx)(ZS.b, {
              onClick: MS.f,
              children: Sk("homePage:backToGames")
            }), (0, dk.jsxs)("div", {
              className: "RespawnContainer",
              "data-click-sound": "off",
              onClick: Xe,
              children: [(0, dk.jsxs)("div", {
                className: "RespawnTop",
                children: [(0, dk.jsx)("div", {
                  ref: Fk,
                  className: "RespawnSideSquareBannerDiv",
                  children: Ck[0] > 925 && (0, ko.l)() && (0, dk.jsx)(fS.e, {
                    info: {
                      adType: "square",
                      adId: 1,
                      adAlias: "banner_respawn_1"
                    },
                    sizeInfo: {
                      parentRef: Fk
                    },
                    showing: Ae,
                    covered: Ue,
                    coverPausesRefresh: !0,
                    keepsAd: ye,
                    horizontalAlign: "start",
                    extraContrastBackgroundBox: "left",
                    noFillShowBloxdAdProbability: 0
                  })
                }), (0, dk.jsx)("div", {
                  ref: ee,
                  className: "RespawnMainContent",
                  children: (0, dk.jsxs)(nS.e, {
                    level: 3,
                    surface: "page",
                    className: ik()("RespawnMainContentInner", {
                      RespawnMainContentInnerPad: Gk
                    }),
                    children: [zk.current && (null === lk || void 0 === lk ? void 0 : lk({
                      secondsLeft: rk.current,
                      totalSeconds: jk.current,
                      alive: Mk.current,
                      showing: Yk,
                      status: fe
                    })), zk.current && !lk && (0, dk.jsxs)("div", {
                      className: "AutoRespawnDeathInfo",
                      children: [(0, dk.jsxs)("div", {
                        className: "AutoRespawnDeathTitle FullyFancyText",
                        children: [(0, dk.jsx)(Lk.c, {
                          name: "skull",
                          className: "AutoRespawnDeathIcon"
                        }), Sk("respawnPage:youDied")]
                      }), (0, dk.jsx)("div", {
                        className: "AutoRespawnDeathCause FullyFancyText",
                        children: fe
                      }), Ye && (0, dk.jsx)("div", {
                        className: "AutoRespawnStatus",
                        children: Ye
                      })]
                    }), !zk.current && (ae = (0, dk.jsxs)(dk.Fragment, {
                      children: [(0, dk.jsxs)("div", {
                        className: ik()("RespawnPageButtons", {
                          RespawnPageButtonsVertical: !ie
                        }),
                        children: [ak && (0, dk.jsx)(ZS.i, {
                          className: "RespawnPageButton",
                          padDefaultFocus: !0,
                          onClick: nk,
                          disabled: !Ge || !Ik,
                          touchPressOn: "pointerup",
                          children: ne(Sk("respawnPage:playAgain"))
                        }), qk && (0, dk.jsx)(ZS.d, {
                          className: "RespawnPageButton",
                          onClick: we,
                          padDefaultFocus: !ak,
                          padBack: "sessionBasedGame:stayInLobby" === Zk,
                          disabled: !Ge || !Ik,
                          touchPressOn: "pointerup",
                          children: ne(Sk(Zk))
                        }), !(0, zS.is99NightsCrazyGamesBundle)() && (0, dk.jsx)(ZS.S, {
                          className: "RespawnPageButton",
                          onClick: MS.f,
                          disabled: !Ge || !Ik,
                          touchPressOn: "pointerup",
                          children: ne(Sk("respawnPage:exitGame"))
                        })]
                      }), ie && (0, dk.jsxs)("div", {
                        className: "RespawnPageOtherGames",
                        children: [(0, dk.jsx)("div", {
                          className: "RespawnPanelSectionTitle",
                          children: Sk("respawnPage:orTry")
                        }), (0, dk.jsx)("div", {
                          className: "RespawnPageOtherGameThumbnails",
                          children: ie.map((kk => (0, dk.jsx)(LS.g, {
                            source: {
                              type: "game",
                              gameNameWithVariation: kk
                            },
                            disabled: !Ge || !Ik,
                            gameWidth: "13rem",
                            hideDescription: !0,
                            hideFavourites: !0,
                            hideCcu: !0,
                            onClick: () => {
                              (0, Ak.n)("inGameReplay"), Xk((0, pS.d)(kk))
                            }
                          }, kk)))
                        })]
                      })]
                    }), pk ? pk(ae, Yk) : ae), Yk && (0, dk.jsx)(gS, {})]
                  })
                }), (0, dk.jsx)("div", {
                  ref: ke,
                  className: "RespawnSideSquareBannerDiv"
                })]
              }), (0, dk.jsx)("div", {
                ref: Bk,
                className: "RespawnBottom",
                children: (0, ko.l)() && (0, dk.jsx)(fS.e, {
                  info: {
                    adType: "leaderboard",
                    adId: 1,
                    adAlias: "banner_respawn_2"
                  },
                  sizeInfo: {
                    parentRef: Bk
                  },
                  showing: Ae,
                  covered: Ue,
                  coverPausesRefresh: !0,
                  keepsAd: ye,
                  verticalAlign: "end",
                  extraContrastBackgroundBox: "bottom",
                  noFillShowBloxdAdProbability: 1
                })
              })]
            })]
          })
        })
      });
      var ae
    }));

    function Po(kk) {
      let {
        children: ek
      } = kk;
      return (0, mk.h)("connectedGame", (kk => kk.replay)) ? null : (0, Tk.createElement)(Tk.Fragment, null, ek)
    }
    var xo = Ck(40345),
      co = Ck(1852),
      Ao = Ck(10942),
      yo = Ck(10940),
      Uo = Ck(10932);

    function Ro(kk) {
      let {
        children: ek
      } = kk;
      return (0, dk.jsx)("div", {
        className: "PostMatchTitleBand",
        children: ek
      })
    }

    function po(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), {
        report: Xk,
        winningGroup: Sk
      } = ek;
      if ("victory" === ek.result) return (0, dk.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Ck("postMatch:victory")
      });
      const Tk = (0, Ao.B)(ek),
        wk = null !== Tk && void 0 !== Tk ? Tk : ek.winners[0];
      var ik;
      if ("teamWin" === Xk.outcome && void 0 !== Sk && void 0 === Tk) return (0, dk.jsxs)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: [(0, dk.jsx)(yo.j, {
          report: Xk,
          group: Sk
        }), " ", Ck(void 0 === (null === (ik = Xk.teamLabels) || void 0 === ik ? void 0 : ik[Sk.team]) ? "postMatch:wins" : "postMatch:sideWins")]
      });
      if ("teamWin" === Xk.outcome && void 0 !== wk) {
        const kk = Ck("postMatch:playerWins", {
          name: wk.name
        });
        return (0, dk.jsx)("div", {
          className: "PostMatchTitleWords FullyFancyText FitsName",
          style: no(kk),
          children: kk
        })
      }
      return (0, dk.jsx)("div", {
        className: "PostMatchTitleWords FullyFancyText",
        children: Ck("draw" === Xk.outcome ? "postMatch:draw" : "postMatch:matchOver")
      })
    }

    function no(kk) {
      return {
        "--nameChars": Math.max([...kk].length, 1)
      }
    }

    function fo(kk) {
      let {
        report: ek,
        skip: Ck
      } = kk;
      const Xk = (0, mk.i)("players"),
        Sk = (0, Tk.useMemo)((() => {
          var kk;
          return (0, Ao.n)(ek, null !== (kk = Xk.localId) && void 0 !== kk ? kk : null)
        }), [ek, Xk.localId]),
        wk = Co(),
        Gk = Xo();
      return (0, dk.jsx)(lS.e, {
        close: Ck,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: ik()("PostMatchScreen", "PostMatchTitleScreen", `Result-${Sk.result}`, {
          WithBanners: wk,
          WithSideBanner: wk && Gk
        }),
        cameraKeeper: !0,
        children: (0, dk.jsx)(Ro, {
          children: (0, dk.jsx)(po, {
            view: Sk
          })
        })
      })
    }
    var Zo = Ck(43072),
      ao = Ck(40356),
      qo = Ck(7339);
    const bo = (0, Tk.lazy)((() => (0, co.c)(Promise.all([Ck.e(326), Ck.e(325)]).then((() => Ck(55345))), (kk => kk.PostMatchWinners)))),
      ro = (0, Tk.memo)((function() {
        var kk;
        const ek = (0, yk.i)("postMatchReport"),
          Ck = (0, eo.l)(),
          Xk = (0, xo.e)(),
          Sk = !0 === Ck && !Xk,
          [wk, ik] = (0, Tk.useState)(null),
          {
            isUiHidden: Gk
          } = (0, Ak.r)(["isUiHidden"]),
          Vk = null !== ek && Sk && wk !== ek.matchKey && !Gk,
          Yk = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.matchKey) && void 0 !== kk ? kk : null,
          uk = (0, Tk.useRef)({
            key: null,
            at: 0
          });
        null !== Yk && uk.current.key !== Yk && (uk.current = {
          key: Yk,
          at: performance.now()
        });
        const Kk = (0, yk.i)("postMatchLobby"),
          Qk = (0, Tk.useRef)({
            lobby: null,
            at: 0
          });
        Qk.current.lobby !== Kk && (Qk.current = {
          lobby: Kk,
          at: performance.now()
        }), (0, Tk.useEffect)((() => {
          null === Yk ? (0, eo.f)() : (0, eo.c)(Yk)
        }), [Yk]), (0, Tk.useEffect)((() => {
          null !== Yk && void 0 !== Ck && (0, eo.h)(Yk, Ck)
        }), [Yk, Ck]), (0, ao.s)(Vk), (0, ao.d)(Vk);
        const {
          titleShowing: Jk,
          skip: Pk
        } = function(kk, ek) {
          var Ck;
          const Xk = null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.matchKey) && void 0 !== Ck ? Ck : null,
            Sk = (0, Tk.useRef)({
              key: null,
              at: 0
            });
          ek && null !== Xk && Sk.current.key !== Xk && (Sk.current = {
            key: Xk,
            at: performance.now()
          });
          const wk = null !== kk && (0, Ao.z)(kk) && Sk.current.key === Xk ? Sk.current.at + Ao.h : null,
            [ik, Gk] = (0, Tk.useState)(null),
            Vk = null !== wk && ik !== wk && performance.now() < wk;
          return (0, Tk.useEffect)((() => {
            if (null === wk || !Vk) return;
            const kk = setTimeout((() => {
              Gk(wk)
            }), Math.max(wk - performance.now(), 0));
            return () => {
              clearTimeout(kk)
            }
          }), [wk, Vk]), {
            titleShowing: Vk,
            skip: () => {
              Gk(wk)
            }
          }
        }(ek, Vk);
        return (0, dk.jsxs)(RS.d, {
          showing: Vk,
          globallyUniqueKey: "PostMatchScreen",
          children: [Vk && null !== ek && Jk && (0, dk.jsx)(fo, {
            report: ek,
            skip: Pk
          }), Vk && null !== ek && !Jk && (0, dk.jsx)(jo, {
            report: ek,
            arrivedAt: uk.current.at,
            lobbyStartsAt: Mo(Kk, Qk.current.at),
            close: () => {
              ik(ek.matchKey)
            }
          }, ek.matchKey)]
        })
      }));

    function Mo(kk, ek) {
      if (null !== kk) return kk.neverStarts ? "never" : null === kk.startsInMs ? null : ek + kk.startsInMs
    }

    function jo(kk) {
      let {
        report: ek,
        arrivedAt: Ck,
        lobbyStartsAt: Xk,
        close: Sk
      } = kk;
      const wk = (0, mk.i)("players"),
        Gk = (0, Tk.useMemo)((() => {
          var kk;
          return (0, Ao.n)(ek, null !== (kk = wk.localId) && void 0 !== kk ? kk : null)
        }), [ek, wk.localId]),
        Vk = (0, Zo.g)("number" === typeof Xk ? Xk : Ck + 1e3 * ek.secsUntilLobby),
        Yk = "number" === typeof Xk,
        [uk] = (0, Tk.useState)((() => performance.now())),
        Kk = (0, Tk.useRef)({
          soon: Yk,
          at: 0
        });
      Kk.current.soon !== Yk && (Kk.current = {
        soon: Yk,
        at: performance.now()
      });
      const Qk = (0, ao.n)(uk),
        Jk = (0, ao.q)(Kk.current.at),
        [Pk, xk] = (0, Tk.useState)(!1),
        ck = Gk.advanced.length > 0,
        yk = Co(),
        Uk = Xo(),
        {
          isTouchScreen: Rk
        } = (0, Ak.r)(["isTouchScreen"]),
        lk = Gk.winners.length > 0 && !Pk,
        pk = (0, Tk.useRef)(null),
        nk = (0, Tk.useRef)(null);
      return function(kk, ek) {
        (0, Tk.useEffect)((() => {
          const Ck = kk.current,
            Xk = ek.current;
          if (!Ck || !Xk || "undefined" === typeof ResizeObserver) return;
          const Sk = new ResizeObserver((() => {
            Ck.style.setProperty("--postMatchHeaderSide", `${Math.floor(Xk.getBoundingClientRect().height)}px`)
          }));
          return Sk.observe(Xk, {
            box: "border-box"
          }), () => {
            Sk.disconnect()
          }
        }), [kk, ek])
      }(pk, nk), (0, dk.jsx)(lS.e, {
        close: Sk,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: ik()("PostMatchScreen", `Result-${Gk.result}`, {
          WithBanners: yk,
          WithSideBanner: yk && Uk,
          TouchScreen: Rk
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, dk.jsxs)("div", {
          className: "PostMatchLayout",
          ref: pk,
          children: [(0, dk.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, dk.jsx)(ho, {
              view: Gk
            }), lk && (0, dk.jsx)(Tk.Suspense, {
              fallback: null,
              children: (0, dk.jsx)(bo, {
                view: Gk
              })
            }), (0, dk.jsxs)("div", {
              className: "PostMatchHeaderSide",
              ref: nk,
              children: ["never" !== Xk && (0, dk.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: null === Xk ? (0, dk.jsx)(zo, {}) : (0, dk.jsx)(Lo, {
                  seconds: Vk
                })
              }), (0, dk.jsx)(Eo, {
                enabled: Qk,
                settled: Jk,
                close: Sk,
                inLobby: void 0 !== Xk,
                startingSoon: Yk,
                advancedToggle: ck ? {
                  open: Pk,
                  toggle: () => {
                    xk(!Pk)
                  }
                } : null
              }), (0, dk.jsx)("div", {
                className: "PostMatchToastSlot",
                ref: qo.d
              })]
            })]
          }), (0, dk.jsx)(Uo.e, {
            report: ek,
            view: Gk,
            advancedOpen: Pk
          })]
        })
      })
    }

    function Lo(kk) {
      let {
        seconds: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)();
      return (0, dk.jsx)(dk.Fragment, {
        children: Ck("postMatch:nextGameIn", {
          seconds: String(ek)
        })
      })
    }

    function zo() {
      const {
        t: kk
      } = (0, Rk.D)();
      return (0, dk.jsx)(dk.Fragment, {
        children: kk("clientGameLobby:waiting")
      })
    }

    function ho(kk) {
      var ek;
      let {
        view: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Rk.D)(), {
        report: Sk,
        result: Tk
      } = Ck, wk = Ck.winningGroup;
      return (0, dk.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, dk.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: Xk(Uo.d[Tk])
        }), (0, dk.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Sk.headline && (0, dk.jsx)(Yk.c, {
            text: Sk.headline
          }), null === Sk.headline && void 0 !== wk && (0, dk.jsxs)("span", {
            children: [(0, dk.jsx)(yo.j, {
              report: Sk,
              group: wk
            }), " ", Xk(void 0 === (null === (ek = Sk.teamLabels) || void 0 === ek ? void 0 : ek[wk.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Sk.headline && void 0 === wk && !Sk.teams && (0, dk.jsx)(Do, {
            view: Ck
          })]
        })]
      })
    }

    function Do(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), {
        local: Xk
      } = ek, Sk = ek.rows.filter((kk => !0 !== kk.left)), Tk = Sk.find((kk => kk.won)), wk = Sk.filter((kk => !kk.isLocal));
      if (null !== Xk && Xk.won) {
        var ik, Gk;
        if (2 === Sk.length) return (0, dk.jsx)("span", {
          children: Ck("postMatch:youBeat", {
            name: null !== (ik = null === (Gk = wk[0]) || void 0 === Gk ? void 0 : Gk.name) && void 0 !== ik ? ik : ""
          })
        });
        if (Sk.length < 2) return null
      }
      return null !== Xk && Sk.length > 2 && (0, Ao.r)(ek.report) ? (0, dk.jsxs)("span", {
        children: [Ck("postMatch:yourPlace", {
          place: String((0, Ao.v)(Xk)),
          count: String(ek.rows.length)
        }), !Xk.won && void 0 !== Tk && ` \xb7 ${Ck("postMatch:playerWins",{name:Tk.name})}`]
      }) : void 0 !== Tk ? (0, dk.jsx)("span", {
        children: Ck("postMatch:playerWins", {
          name: Tk.name
        })
      }) : null
    }

    function Eo(kk) {
      let {
        enabled: ek,
        settled: Ck,
        close: Xk,
        inLobby: Sk,
        startingSoon: Tk,
        advancedToggle: wk
      } = kk;
      const {
        t: ik
      } = (0, Rk.D)(), Gk = (0, To.d)(), Vk = (0, yk.i)("usePlayAgainButton");
      return (0, dk.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== wk && (0, dk.jsxs)(ZS.g, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: wk.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: wk.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, dk.jsx)(Lk.c, {
            name: wk.open ? "arrow-left" : "list"
          }), " ", ik(wk.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), Tk && (0, dk.jsx)(ZS.i, {
          className: "PostMatchAction PostMatchPlayInLobby",
          onClick: () => {
            Ck && (oo(), Xk())
          },
          analyticsClick: Ck ? {
            id: "post_match.play_in_lobby"
          } : void 0,
          padDefaultFocus: !0,
          disabled: !ek,
          touchPressOn: "pointerup",
          children: ik("postMatch:playInLobby")
        }), !Tk && (0, dk.jsx)(ZS.d, {
          className: "PostMatchAction",
          onClick: () => {
            Ck && (Sk && oo(), Xk())
          },
          analyticsClick: Ck ? {
            id: "post_match.stay",
            value: Sk ? "respawn" : "close"
          } : void 0,
          padDefaultFocus: !Vk,
          padBack: !Sk,
          disabled: !ek,
          touchPressOn: "pointerup",
          children: ik("sessionBasedGame:stayInLobby")
        }), !Tk && Vk && (0, dk.jsx)(ZS.i, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: Ck ? {
            id: "post_match.play_again"
          } : void 0,
          onClick: () => {
            Ck && Gk()
          },
          disabled: !ek,
          touchPressOn: "pointerup",
          children: ik("respawnPage:playAgain")
        }), (0, zS.is99NightsCrazyGamesBundle)() ? (0, dk.jsx)(ZS.b, {
          className: "PostMatchAction PostMatchExitGame PostMatchBackToGames",
          onClick: () => {
            ek && Ck && (0, MS.f)()
          },
          padDestructive: !0,
          children: ik("homePage:backToGames")
        }) : (0, dk.jsx)(ZS.S, {
          className: "PostMatchAction PostMatchExitGame",
          analyticsClick: Ck ? {
            id: "post_match.exit_game"
          } : void 0,
          onClick: () => {
            Ck && (0, MS.f)()
          },
          disabled: !ek,
          touchPressOn: "pointerup",
          children: ik("respawnPage:exitGame")
        })]
      })
    }
    Ck(40054);
    var so = Ck(43080),
      Io = Ck(43088),
      to = Ck(40043),
      Wo = Ck(40052);
    const Ho = (0, Tk.memo)((function() {
      var kk;
      const {
        isTouchScreen: ek,
        clientEscMenuOptions: Ck,
        scriptedCameraFacing: Xk,
        crosshairShownOverride: Sk,
        crosshairGameView: wk
      } = (0, Ak.r)(["isTouchScreen", "clientEscMenuOptions", "scriptedCameraFacing", "crosshairShownOverride", "crosshairGameView"]), ik = (0, yk.i)("gunshotOrigin"), Gk = (0, Tk.useRef)(null), Yk = (0, Tk.useRef)(!1), [uk, Kk] = (0, Tk.useState)(vo);
      (0, Vk.h)("cameraZoomSet", Kk), (0, Tk.useEffect)((() => {
        Kk(vo())
      }), []);
      const Qk = (0, mk.i)("heldItemAim"),
        Jk = (0, eC.l)(),
        Pk = (0, yk.i)("_spectatorHud"),
        xk = null !== (kk = null === Pk || void 0 === Pk ? void 0 : Pk.watchingId) && void 0 !== kk ? kk : null,
        ck = !0 === (null === Pk || void 0 === Pk ? void 0 : Pk.close),
        Uk = null === Pk || void 0 === Pk ? void 0 : Pk.viewedCrosshair,
        Rk = null === Pk || void 0 === Pk ? void 0 : Pk.holdsGun,
        lk = (0, Tk.useMemo)((() => function(kk, ek) {
          if (null === kk || void 0 === kk || null === kk.watchingId || !kk.close) return null;
          const Ck = void 0 === kk.viewedCrosshair ? null : (0, kC.f)(kk.viewedCrosshair);
          return {
            settings: null !== Ck && void 0 !== Ck ? Ck : ek,
            gun: !0 === kk.holdsGun
          }
        }({
          watchingId: xk,
          close: ck,
          viewedCrosshair: Uk,
          holdsGun: Rk
        }, Jk)), [xk, ck, Uk, Rk, Jk]),
        pk = null === lk ? Qk.gun : lk.gun,
        nk = null === lk ? Jk : lk.settings,
        fk = (0, Tk.useRef)(nk);
      fk.current = nk;
      const Zk = (0, Tk.useRef)(!0);
      Zk.current = null === lk;
      const [ak, qk] = (0, Tk.useState)(!1);
      (0, Tk.useEffect)((() => (0, Io.g)("crosshairAccuracy", kT)), []), (0, Vk.h)("mouseState", (kk => {
        var ek;
        let {
          isDown: Ck
        } = kk;
        const Xk = Ck && Zk.current;
        Yk.current = Xk, null === (ek = Gk.current) || void 0 === ek || ek.call(Gk, Xk), "shapes" === fk.current.style && qk(Xk)
      }));
      const bk = (0, to.g)(ek, Ck.touchActionButtons),
        rk = (0, so.c)(wk, Sk);
      if (null !== lk) {
        if (!1 === rk) return null
      } else {
        if (!(null !== rk && void 0 !== rk ? rk : (0, so.h)(Qk, uk > 1, bk, ik))) return null;
        if ("movement" === Xk || "cursor" === Xk) return null
      }
      return (0, dk.jsxs)(dk.Fragment, {
        children: [pk && (0, dk.jsx)(ST, {
          custom: nk.forGuns && "shapes" === nk.style ? nk : null,
          touch: ek,
          watched: null !== lk
        }), !pk && (0, dk.jsx)(Wo.b, {
          settings: nk,
          touch: ek,
          pressRef: Gk,
          pressed: "shapes" === nk.style ? ak : Yk.current
        })]
      })
    }));

    function vo() {
      return Qk.gameBridge.lookup("cameraZoom", null)
    }
    const mo = [{
        current: null
      }, {
        current: null
      }, {
        current: null
      }, {
        current: null
      }],
      Oo = {
        current: null
      },
      go = {
        current: null
      };
    let No = 0,
      Bo = 0,
      Fo = !1;

    function kT(kk) {
      Bo = kk, mo[0].current || Oo.current || go.current ? XT(eT()) : No = kk
    }

    function eT() {
      return Fo ? 0 : Bo
    }

    function CT(kk) {
      return ((0, so.e)(kk) - (0, so.e)(0)) * window.innerHeight / 100
    }

    function XT(kk) {
      var ek;
      if (null === (ek = go.current) || void 0 === ek || ek.call(go, CT(kk)), mo[0].current) {
        const ek = `${(0,so.e)(kk)}vh`;
        mo[0].current.style.transform = `translateX(calc(0px - ${ek}))`, mo[1].current.style.transform = `translateX(calc(0px + ${ek}))`, mo[2].current.style.transform = `translateY(calc(0px - ${ek}))`, mo[3].current.style.transform = `translateY(calc(0px + ${ek}))`
      }
      Oo.current && (Oo.current.style.filter = `blur(${Math.round(kk/10)}px)`)
    }

    function ST(kk) {
      let {
        custom: ek,
        touch: Ck,
        watched: Xk
      } = kk;
      const Sk = (0, Vk.i)("aimingOverlay", "none"),
        wk = "1.2vh",
        ik = "0.3vh";
      (0, Tk.useEffect)((() => {
        No && !Fo && XT(No)
      }), []);
      const Gk = (0, Tk.useRef)(null !== ek),
        Yk = (0, Tk.useRef)(!1);
      return (0, Tk.useLayoutEffect)((() => {
        var kk;
        (Fo = Xk, ek) ? null === (kk = go.current) || void 0 === kk || kk.call(go, CT(eT())): (Gk.current || Xk || Yk.current) && XT(eT());
        Gk.current = null !== ek, Yk.current = Xk
      }), [ek, Xk]), (0, Tk.useLayoutEffect)((() => () => {
        Fo = !1
      }), []), (0, dk.jsxs)(dk.Fragment, {
        children: ["sniper" === Sk && (0, dk.jsxs)("div", {
          ref: Oo,
          className: "GunCrosshairOverlayWrapper",
          children: [(0, dk.jsx)("div", {
            className: "GunCrosshairOverlay"
          }), (0, dk.jsx)("div", {
            className: "GunCrosshairOverlayLine1"
          }), (0, dk.jsx)("div", {
            className: "GunCrosshairOverlayLine2"
          }), (0, dk.jsx)("div", {
            className: "GunCrosshairOverlayDot"
          })]
        }), (0, dk.jsxs)("div", {
          className: "GunCrosshairWrapper",
          style: {
            opacity: "sniper" === Sk ? 0 : 1
          },
          children: [ek && (0, dk.jsx)(Wo.b, {
            settings: ek,
            touch: Ck,
            spreadRef: go
          }), !ek && (0, dk.jsxs)(dk.Fragment, {
            children: [(0, dk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: wk,
                height: ik,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: mo[0]
            }), (0, dk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: wk,
                height: ik,
                top: "49.85vh",
                left: "calc(50vw - 0.6vh)"
              },
              ref: mo[1]
            }), (0, dk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ik,
                height: wk,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: mo[2]
            }), (0, dk.jsx)("div", {
              className: "GunCrosshair",
              style: {
                width: ik,
                height: wk,
                top: "49.4vh",
                left: "calc(50vw - 0.15vh)"
              },
              ref: mo[3]
            })]
          })]
        })]
      })
    }
    const oT = [{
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
      TT = [{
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
      wT = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      iT = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      GT = (0, Tk.memo)((function() {
        const kk = (0, Tk.useRef)(null),
          ek = (0, Tk.useRef)(null);

        function Ck(Ck) {
          var Xk;
          let {
            Oo: Sk,
            screenPos: Tk
          } = Ck;
          const wk = kk.current;
          null === (Xk = ek.current) || void 0 === Xk || Xk.cancel(), wk.classList.remove("HitmarkerCrit"), Tk ? (wk.style.left = `${Tk.x}%`, wk.style.top = `${Tk.y}%`) : (wk.style.left = "50%", wk.style.top = "50%"), wk.style.rotate = 16 * (Math.random() - .5) + "deg", Sk && wk.classList.add("HitmarkerCrit");
          const ik = wk.animate(Sk ? TT : oT, Sk ? iT : wT);
          ek.current = ik, ik.onfinish = () => {
            wk.classList.remove("HitmarkerCrit")
          }
        }
        return (0, Vk.h)("localGunHitmarker", (kk => {
          let {
            Oo: ek
          } = kk;
          Ck({
            Oo: ek
          })
        })), (0, Vk.h)("yourAttackHit", (kk => {
          let {
            Oo: ek,
            screenPos: Xk
          } = kk;
          Ck({
            Oo: ek,
            screenPos: Ak.b.get("isTouchScreen") ? Xk : void 0
          })
        })), (0, Vk.h)("sendHitmarker", (kk => {
          let {
            Oo: ek,
            screenPos: Xk
          } = kk;
          Ck({
            Oo: ek,
            screenPos: Xk
          })
        })), (0, dk.jsxs)("div", {
          ref: kk,
          className: "Hitmarker",
          children: [(0, dk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, dk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, dk.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, dk.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var VT = Ck(13626);

    function YT() {
      const kk = (0, Tk.useRef)(!0);
      return (0, Vk.h)("localBlockMined", (() => {
        gC.h.play("blockMined")
      })), (0, Vk.h)("yourAttackHit", (0, VT.k)((() => {
        gC.h.play("hitLanded")
      }))), (0, Vk.h)("localGunHitmarker", (() => {
        gC.h.play("hitLanded")
      })), (0, Vk.h)("damagedByOtherPlayer", (0, VT.k)((() => {
        gC.h.play("damageTaken")
      }))), (0, mk.c)("localPlayerAliveSet", (ek => {
        !ek && kk.current && gC.h.play("death"), kk.current = ek
      })), null
    }
    var dT = Ck(4833),
      uT = Ck.n(dT),
      KT = Ck(2824),
      QT = Ck(2802),
      JT = Ck(6931),
      PT = Ck(40128),
      xT = Ck(2409);
    const cT = [0, 0, 1.35, 1.2, 1.1, 1.1, 1.05],
      AT = cT[4];

    function yT(kk, ek) {
      const {
        top: Ck
      } = kk.getBoundingClientRect(), Xk = [], Sk = kk => {
        const ek = Xk.filter((ek => ek <= kk));
        return ek.length > 0 ? Math.max(...ek) : null
      };
      for (const ik of null !== (Tk = null === (wk = kk.querySelector(".TextFromServer")) || void 0 === wk ? void 0 : wk.children) && void 0 !== Tk ? Tk : []) {
        var Tk, wk;
        for (const kk of ik.getClientRects()) {
          if (0 === kk.width) continue;
          const Tk = kk.bottom - Ck;
          if (Tk > ek) return Sk(Tk - kk.height / 2);
          Xk.push(Tk)
        }
      }
      return Sk(ek)
    }

    function UT(kk, ek, Ck) {
      kk.style[ek] !== Ck && (kk.style[ek] = Ck)
    }

    function RT(kk) {
      const ek = kk.querySelector(".RightInfoDivInner"),
        Ck = kk.parentElement,
        Xk = Ck.parentElement;
      let Sk = 0,
        Tk = 0,
        wk = !1,
        ik = 0,
        Gk = 0,
        Vk = null,
        Yk = 0,
        dk = 0,
        uk = 0,
        Kk = "",
        Qk = 0,
        Jk = [],
        Pk = null,
        xk = null,
        ck = null;
      const Ak = () => ek.getBoundingClientRect().height,
        yk = ek => {
          Sk = ek, kk.toggleAttribute("data-gaps", Sk > 0), kk.toggleAttribute("data-tight", Sk >= 2), kk.toggleAttribute("data-no-lead", Sk >= 5), kk.toggleAttribute("data-no-gaps", Sk >= 6), Sk >= 2 ? kk.style.setProperty("--tight-line-height", String(cT[Sk])) : kk.style.removeProperty("--tight-line-height")
        },
        Uk = () => ek.hasAttribute("data-ranks"),
        Rk = () => {
          Sk < 2 ? Ck.style.removeProperty(Je.f) : Ck.style.setProperty(Je.f, `${Math.max(0,Tk-Ck.offsetWidth)}px`)
        },
        lk = ek => {
          wk = ek, kk.toggleAttribute("data-scrolls", ek)
        },
        pk = () => {
          null !== Vk && (clearTimeout(Vk), Vk = null), Yk = 0
        },
        nk = () => {
          pk(), yk(0), lk(!1), sk(), Ck.style.removeProperty(Je.f)
        },
        fk = () => {
          const kk = Yk;
          0 !== kk ? (pk(), yk(kk), Rk()) : nk()
        },
        Zk = (ek, Ck) => Sk > 0 ? ek <= Ck + .5 : ek <= Ck + xT.c || kk.scrollHeight <= kk.clientHeight + xT.c,
        ak = (ek, Xk) => {
          wk || (dk = kk.offsetHeight - kk.clientHeight);
          const ik = Xk - dk;
          if (Zk(ek, ik)) return Sk > 0 && (kk => {
            const ek = Sk;
            let Ck = Yk;
            for (; Ck < ek && (yk(Ck), !Zk(Ak(), kk)); Ck++);
            yk(ek), Ck !== ek ? (Yk = Ck, Vk ??= setTimeout(fk, 1e4)) : pk()
          })(ik), ek;
          pk();
          let Gk = ek;
          for (; !Zk(Gk, ik) && Sk < (Uk() ? 6 : 4);) Sk + 1 === 2 && (Tk = Ck.offsetWidth), yk(Sk + 1), Rk(), Gk = Ak();
          return Gk
        },
        qk = ek => ek - (kk.getBoundingClientRect().top - Ck.getBoundingClientRect().top),
        bk = kk => kk.isPinned && "heading" === kk.kind,
        rk = kk => kk.isPinned && !kk.isTopOnly,
        Mk = Ck => {
          const Xk = parseFloat(getComputedStyle(ek).paddingTop) || 0;
          let Sk = Xk;
          const Tk = [...ek.querySelectorAll(".RightInfoRow")].map((kk => {
              const {
                height: ek
              } = kk.getBoundingClientRect(), Ck = {
                element: kk,
                kind: kk.dataset.row,
                top: Sk,
                height: ek,
                isPinned: !1,
                isTopOnly: !1,
                above: 0,
                below: 0
              };
              return Sk += ek, Ck
            })),
            wk = kk => Tk.filter((ek => ek.kind === kk)),
            ik = wk("heading"),
            Gk = wk("own"),
            Vk = 1 === ik.length,
            Yk = kk.classList.contains("NoBackground") ? [] : [...Vk || Uk() ? [...Gk, ...ik] : [...ik, ...Gk], ...wk("clock")];
          let dk = Ck - (Uk() ? Xk : 2 * jk(Tk));
          for (const kk of Yk) {
            const {
              needs: ek
            } = kk.element.dataset, Ck = Tk.filter((Ck => void 0 !== ek && Ck.kind === ek && Ck.top < kk.top)), Xk = [kk, ...Ck.slice(-1)].filter((kk => {
              let {
                isPinned: ek
              } = kk;
              return !ek
            })), Sk = Xk.reduce(((kk, ek) => kk + ek.height), 0);
            if (Sk <= dk) {
              for (const kk of Xk) kk.isPinned = !0;
              dk -= Sk
            }
          }
          Vk && (ik[0].isTopOnly = !Gk.some((kk => kk.isPinned && kk.top > ik[0].top)));
          let uk = 0;
          for (const kk of Tk) kk.above = uk, uk += bk(kk) ? kk.height : 0;
          let Kk = 0;
          for (const kk of [...Tk].reverse()) kk.below = Kk, Kk += rk(kk) ? kk.height : 0;
          return Tk
        },
        jk = kk => {
          var ek;
          const Ck = kk.filter((kk => {
            let {
              kind: ek
            } = kk;
            return "text" === ek
          })).map((kk => {
            let {
              height: ek
            } = kk;
            return ek
          })).sort(((kk, ek) => kk - ek));
          return null !== (ek = Ck[Math.floor(Ck.length / 2)]) && void 0 !== ek ? ek : 0
        },
        Lk = (ek, Ck) => ek.find((ek => !rk(ek) && ek.top + ek.height > Ck + kk.clientHeight - ek.below + 1)),
        zk = ek => {
          var Ck;
          if (xk = null, null === Pk) return;
          const Xk = Lk(ek, Pk),
            Sk = Xk ? Pk + kk.clientHeight - Xk.below - Xk.top : 0;
          if (!Xk || Sk <= 1) return;
          const Tk = null !== (Ck = yT(Xk.element, Sk + .5)) && void 0 !== Ck ? Ck : 0;
          Sk - Tk < 2 * jk(ek) && (xk = {
            element: Xk.element,
            clip: Xk.height - Tk
          })
        },
        hk = () => null !== Pk && Math.abs(kk.scrollTop - Pk) <= 1 ? Pk : kk.scrollTop,
        Dk = () => {
          Ek(), (() => {
            var kk;
            const ek = wk && hk() === Pk ? xk : null;
            ck && ck !== (null === ek || void 0 === ek ? void 0 : ek.element) && UT(ck, "clipPath", ""), ek && UT(ek.element, "clipPath", `inset(0px 0px ${ek.clip.toFixed(1)}px)`), ck = null !== (kk = null === ek || void 0 === ek ? void 0 : ek.element) && void 0 !== kk ? kk : null
          })()
        },
        Ek = () => {
          if (0 === Jk.length) return;
          const {
            scrollTop: ek,
            clientHeight: Ck
          } = kk;
          for (const kk of Jk) {
            const Xk = bk(kk) && kk.top < ek + kk.above - 1,
              Sk = rk(kk) && kk.top + kk.height > ek + Ck - kk.below + 1;
            kk.element.toggleAttribute("data-displaced", Xk || Sk)
          }
        },
        sk = () => {
          var Ck, Tk;
          const ik = .9 * uk,
            Gk = wk ? qk(Xk.getBoundingClientRect().height) - ik : 0;
          Qk = Gk;
          const Vk = wk ? Mk(Gk) : [],
            Yk = null !== (Ck = null === (Tk = Vk[0]) || void 0 === Tk ? void 0 : Tk.top) && void 0 !== Ck ? Ck : 0,
            dk = Vk.reduce(((kk, ek) => kk + (ek.isPinned ? ek.height : 0)), 0);
          let Kk = Uk() && dk > 0 ? Yk + dk : 0,
            xk = Kk;
          for (const kk of Vk) {
            const ek = kk.top + kk.height + kk.below;
            if (ek > Gk) {
              const ek = yT(kk.element, Gk - kk.below - kk.top);
              null !== ek && (Kk = kk.top + ek + kk.below, xk = Kk);
              break
            }
            Kk = ek, xk = "gap" === kk.kind || "none" === kk.kind ? xk : ek
          }
          const ck = (6 === Sk ? cT[Sk] : AT) * parseFloat(getComputedStyle(ek).fontSize),
            Ak = wk && xk - Yk < 2 * ck - .5 && Gk - Yk < 4 * ck;
          kk.toggleAttribute("data-no-room", Ak);
          const yk = wk && Kk >= Gk / 2,
            Rk = Math.floor(Kk + ik);
          UT(kk, "maxHeight", yk ? `${Rk}px` : "");
          const lk = yk ? ek.getBoundingClientRect().height - (Rk - ik) : 0,
            pk = Vk.find((kk => !bk(kk) && kk.height > 0 && kk.top - kk.above >= lk)),
            nk = yk && pk ? pk.top - pk.above - lk : 0;
          UT(ek, "marginBottom", nk > 0 && nk < 2 * jk(Vk) ? `${nk.toFixed(1)}px` : ""), Jk = Vk.filter((kk => kk.isPinned));
          for (const kk of ek.querySelectorAll("[data-pinned]")) Jk.some((ek => ek.element === kk)) || (kk.removeAttribute("data-pinned"), kk.removeAttribute("data-displaced"), UT(kk, "top", ""), UT(kk, "bottom", ""));
          for (const kk of Jk) kk.element.toggleAttribute("data-pinned", !0), UT(kk.element, "top", bk(kk) ? `${kk.above}px` : ""), UT(kk.element, "bottom", rk(kk) ? `${kk.below}px` : "");
          wk || (Pk = null), zk(Vk), Dk()
        },
        Ik = ek => {
          const {
            left: Ck,
            right: Xk,
            bottom: Sk
          } = kk.getBoundingClientRect(), Tk = ek.clientY >= Sk - 36 && Math.abs(ek.clientX - (Ck + Xk) / 2) <= 36, ik = ek.target instanceof Element && ek.target.closest(".ClickableIndividualText"), {
            clientHeight: Gk,
            scrollHeight: Vk
          } = kk, Yk = hk();
          if (!wk || !Tk || ik || Yk + Gk >= Vk - xT.c) return;
          (0, pe.m)();
          const dk = Mk(Qk),
            uk = Lk(dk, Yk),
            Kk = uk ? uk.top - uk.above : 0;
          Pk = Math.min(Kk > Yk + 2 ? Kk : Yk + Gk / 2, Vk - Gk), zk(dk), kk.scrollTo({
            top: Pk,
            behavior: "smooth"
          })
        },
        tk = () => {
          uk = parseFloat(getComputedStyle(document.documentElement).fontSize);
          const kk = `${window.innerWidth} ${uk} ${Uk()}`;
          kk !== Kk && (Kk = kk, ik = 0, nk());
          let ek = Ak();
          const Ck = qk((0, wo.b)(Xk).height);
          0 === ek || Ck <= 0 || (ek === ik && Ck === Gk || (ik = ek, Gk = Ck, ek = ak(ek, Ck)), lk(!Zk(ek, qk(Xk.getBoundingClientRect().height) - dk)), sk())
        },
        Wk = new ResizeObserver(tk);
      Wk.observe(ek), Wk.observe(Ck), Wk.observe(Xk);
      let Hk = 0;
      const vk = new MutationObserver((() => {
        wk && (cancelAnimationFrame(Hk), Hk = requestAnimationFrame(sk))
      }));
      return vk.observe(ek, {
        attributeFilter: ["style", "data-row", "data-needs"],
        characterData: !0,
        childList: !0,
        subtree: !0
      }), vk.observe(kk, {
        attributeFilter: ["class"]
      }), kk.addEventListener("click", Ik), kk.addEventListener("scroll", Dk, {
        passive: !0
      }), {
        layout: tk,
        clear: () => {
          kk.removeEventListener("click", Ik), kk.removeEventListener("scroll", Dk), Wk.disconnect(), vk.disconnect(), cancelAnimationFrame(Hk), nk()
        }
      }
    }
    const lT = Wk.fd ? 7e7 : 7e3,
      pT = uT()("#ffffff").alpha(.5).string();

    function nT(kk) {
      const ek = (0, JT.d)(kk);
      return void 0 !== ek && "Gun" === (0, PT.itemTypeOf)(ek)
    }

    function fT(kk) {
      if (!kk) return console.error(`Killfeed colour was ${kk}`), null;
      try {
        return uT()(kk)
      } catch {
        return console.warn(`Killfeed colour ${kk} is not a colour`), null
      }
    }

    function ZT(kk) {
      return (0, VT.h)(kk.id, (() => kk.local))
    }
    const aT = "MeasuringRows",
      qT = "NoRoom";

    function bT(kk) {
      const ek = kk.closest(".RightElements"),
        Ck = null === ek || void 0 === ek ? void 0 : ek.querySelector(".RightInfoDivContainer"),
        Xk = null === Ck || void 0 === Ck ? void 0 : Ck.querySelector(".RightInfoDivInner[data-ranks]");
      if (!ek || !Ck || !Xk) return 0;
      const Sk = ek.getBoundingClientRect().bottom - parseFloat(getComputedStyle(ek).paddingBottom);
      return Math.max(0, Ck.getBoundingClientRect().top + function(kk) {
        const ek = parseFloat(getComputedStyle(document.documentElement).fontSize);
        return [...kk.querySelectorAll('.RightInfoRow:is([data-row="heading"], [data-row="own"])')].reduce(((kk, ek) => kk + ek.getBoundingClientRect().height), (parseFloat(getComputedStyle(kk).paddingTop) || 0) + .9 * ek)
      }(Xk) - Sk)
    }

    function rT(kk) {
      const [ek, Ck] = (0, Tk.useState)(0), Xk = (0, Tk.useCallback)((kk => {
        const ek = () => {
            var ek, Xk, Sk, Tk;
            kk.classList.add(aT);
            const wk = [...kk.querySelectorAll(":scope > .IndividualKillWrapper")],
              ik = wk.map((kk => kk.getBoundingClientRect()));
            let Gk = ik.length > 0 ? bT(kk) : 0;
            const Vk = Gk > 0 ? function(kk) {
              return (parseFloat(getComputedStyle(kk[0]).marginTop) || 0) + (parseFloat(getComputedStyle(kk.at(-1)).marginBottom) || 0)
            }(wk) : 0;
            kk.classList.remove(aT);
            const Yk = Math.max(0, ik.findIndex((kk => {
                let {
                  top: ek,
                  bottom: Ck
                } = kk;
                return Ck > ek
              }))),
              dk = null !== (ek = null === (Xk = ik[Yk]) || void 0 === Xk ? void 0 : Xk.top) && void 0 !== ek ? ek : 0,
              uk = null !== (Sk = null === (Tk = ik.at(-1)) || void 0 === Tk ? void 0 : Tk.bottom) && void 0 !== Sk ? Sk : 0;
            Gk > uk - dk + Vk && (Gk = 0);
            const Kk = [];
            let Qk = 1 / 0,
              Jk = -1 / 0;
            for (let kk = ik.length - 1; kk >= 0; kk--) Qk = Math.min(Qk, ik[kk].left), Jk = Math.max(Jk, ik[kk].right), Kk[kk] = {
              left: Qk,
              right: Jk
            };
            let Pk = Yk;
            for (; Pk < ik.length;) {
              const kk = ik[Pk].top - dk;
              if (kk < Gk) {
                Pk++;
                continue
              }
              const ek = (0, Je.k)(Kk[Pk].left, Kk[Pk].right, dk);
              if (null === ek || uk - kk <= ek - Je.c) break;
              Pk++
            }
            Ck(Pk)
          },
          Xk = document.querySelector(io.l),
          Sk = new ResizeObserver(ek);
        return Xk && Sk.observe(Xk), ek(), {
          layout: ek,
          clear: () => {
            Sk.disconnect(), Ck(0)
          }
        }
      }), []), Sk = (0, Je.v)(kk, Xk);
      return (0, Tk.useLayoutEffect)((() => {
        Sk()
      })), (0, Vk.h)(io.g, Sk), ek
    }
    const MT = (0, Tk.memo)((function() {
        const {
          t: kk
        } = (0, Rk.D)(), ek = (0, Tk.useRef)([]), Ck = (0, Dk.e)(), [Xk, Sk] = (0, Tk.useState)(null), wk = rT(Xk), {
          isTouchScreen: Gk
        } = (0, Ak.r)(["isTouchScreen"]), Yk = (0, MC.e)("experimentalNewHud") && Gk;
        (0, Vk.h)(Se.j, Ck), (0, mk.c)("kill", (function(Xk) {
          var Sk, Tk, wk, ik, Gk, Vk, Yk, dk, uk, Kk;
          const {
            killer: Jk,
            victim: Pk,
            withItem: xk,
            killstreak: ck
          } = Xk, Ak = ek.current;
          if (Ak.length >= 3) {
            const kk = Ak.shift();
            clearTimeout(kk.timeout)
          }
          const yk = Qk.gameBridge.latest("hiddenPlayerNames"),
            Uk = (0, Se.l)(),
            Rk = fT(Jk.colour),
            lk = fT(Pk.colour),
            pk = {
              deadName: hS(Pk, kk),
              killerName: hS(Jk, kk),
              isFriend: {
                killer: (0, KT.c)(Jk.realName, yk),
                dead: (0, KT.c)(Pk.realName, yk)
              },
              withItem: xk,
              wasHeadshot: null !== Jk.id && null !== Pk.id && null !== (Sk = null === Uk || void 0 === Uk || null === (Tk = Uk.headshot) || void 0 === Tk ? void 0 : Tk.call(Uk, Jk.id, Pk.id)) && void 0 !== Sk && Sk,
              killstreakLabel: ck >= 2 && null !== (wk = null === Uk || void 0 === Uk || null === (ik = Uk.streakLabel) || void 0 === ik ? void 0 : ik.call(Uk, ck)) && void 0 !== wk ? wk : null,
              killstreak: ck,
              isLocal: ZT(Jk) || ZT(Pk),
              timeout: setTimeout((() => {
                Ak.shift(), Ck()
              }), lT),
              reactId: `${null!==(Gk=Jk.id)&&void 0!==Gk?Gk:Jk.shownName}|${null!==(Vk=Pk.id)&&void 0!==Vk?Vk:Pk.shownName}|${Date.now()}`,
              kill: Xk,
              arrivedAt: performance.now(),
              killerBackground: null !== (Yk = null === Rk || void 0 === Rk ? void 0 : Rk.alpha(.5).string()) && void 0 !== Yk ? Yk : pT,
              deadBackground: null !== (dk = null === lk || void 0 === lk ? void 0 : lk.alpha(.5).string()) && void 0 !== dk ? dk : pT,
              killerColour: null !== (uk = null === Rk || void 0 === Rk ? void 0 : Rk.string()) && void 0 !== uk ? uk : null,
              deadColour: null !== (Kk = null === lk || void 0 === lk ? void 0 : lk.string()) && void 0 !== Kk ? Kk : null
            };
          Ak.push(pk), Ck()
        })), (0, Tk.useEffect)((() => {
          const kk = ek.current;
          return () => {
            for (; kk.length > 0;) {
              const {
                timeout: ek
              } = kk.pop();
              clearTimeout(ek)
            }
          }
        }), []);
        const uk = (0, Se.l)(),
          Kk = new Set(ek.current.slice(0, wk).map((kk => {
            let {
              reactId: ek
            } = kk;
            return ek
          })));
        return (0, dk.jsx)("div", {
          ref: Sk,
          className: ik()("Killfeed", {
            TouchLarge: Yk
          }),
          children: ek.current.map((kk => {
            var ek, Ck, Xk;
            let {
              kill: Sk,
              arrivedAt: Tk,
              deadName: wk,
              killerName: Gk,
              withItem: Vk,
              wasHeadshot: Yk,
              killstreak: Qk,
              killstreakLabel: Jk,
              isLocal: Pk,
              killerBackground: xk,
              deadBackground: ck,
              killerColour: Ak,
              deadColour: yk,
              reactId: Uk,
              isFriend: Rk
            } = kk;
            const lk = null !== (ek = null === uk || void 0 === uk || null === (Ck = uk.mark) || void 0 === Ck ? void 0 : Ck.call(uk, Sk, Tk)) && void 0 !== ek ? ek : null;
            return (0, dk.jsxs)(nS.e, {
              level: 3,
              className: ik()("IndividualKillWrapper SmallTextLight", null === lk || void 0 === lk ? void 0 : lk.className, {
                Local: Pk,
                [qT]: Kk.has(Uk)
              }),
              style: {
                "--killfeedBackground": `linear-gradient(90deg, ${xk} calc(100% - 10rem), ${ck} 100%)`,
                "--killfeedKillerColour": null !== Ak && void 0 !== Ak ? Ak : void 0,
                "--killfeedDeadColour": null !== yk && void 0 !== yk ? yk : void 0
              },
              children: [Qk >= 2 && null === Jk && (0, dk.jsx)("div", {
                className: "KillfeedKillstreak",
                children: (0, Wk.C)(Qk)
              }), (0, dk.jsx)("div", {
                className: "KillfeedKillerName",
                children: Gk
              }), Rk.killer && (0, dk.jsx)(QT.b, {}), null !== Jk && (0, dk.jsx)("div", {
                className: "KillfeedKillstreak",
                children: Jk
              }), (0, dk.jsx)("div", {
                className: ik()("KillfeedItem", {
                  Gun: nT(Vk)
                }),
                children: (0, dk.jsx)(Mk.d, {
                  itemName: Vk,
                  amount: 0,
                  gunTransform: "scaleX(-1)",
                  itemMarginTop: 0
                })
              }), Yk ? (0, dk.jsx)(Lk.c, {
                name: "crosshairs",
                className: "3x KillfeedHeadshotIcon"
              }) : null, (null === lk || void 0 === lk ? void 0 : lk.tag) && (0, dk.jsx)("div", {
                className: "KillfeedTag",
                children: lk.tag
              }), (0, dk.jsx)("div", {
                className: "KillfeedDeadName",
                children: null !== (Xk = null === lk || void 0 === lk ? void 0 : lk.victimName) && void 0 !== Xk ? Xk : wk
              }), Rk.dead && (0, dk.jsx)(QT.b, {})]
            }, Uk)
          }))
        })
      })),
      jT = [LT()];

    function LT() {
      return {
        source: null,
        direction: null,
        kXk: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function zT(kk) {
      return jT.find((ek => null !== ek.source && ek.source === kk))
    }

    function hT(kk) {
      clearTimeout(kk.timeout), kk.source = null, kk.direction = null, kk.writtenAngle = null, kk.kXk && (kk.kXk.style.rotate = "")
    }
    const DT = (0, Tk.memo)((function() {
      const [, kk] = (0, Tk.useReducer)((kk => kk + 1), 0);
      return (0, Vk.h)("damagedByOtherPlayer", (ek => {
        let {
          JT: Ck,
          direction: Xk
        } = ek;
        const Sk = Ck || "nonDirectional",
          Tk = function(kk) {
            var ek;
            const Ck = null !== (ek = zT(kk)) && void 0 !== ek ? ek : jT.find((kk => null === kk.source));
            if (Ck) return Ck;
            const Xk = {
              source: null,
              direction: null,
              kXk: null,
              timeout: void 0,
              writtenAngle: null
            };
            return jT.push(Xk), Xk
          }(Sk);
        clearTimeout(Tk.timeout), Tk.source = Sk, Tk.direction = Xk, Tk.timeout = setTimeout((() => {
          hT(Tk), kk()
        }), 800), kk()
      })), (0, mk.c)("kill", (ek => {
        let {
          killer: Ck,
          victim: Xk
        } = ek;
        const Sk = (0, VT.h)(Ck.id, (() => Ck.local)) && zT(Xk.id);
        Sk && (hT(Sk), kk())
      })), (0, Tk.useEffect)((() => {
        const kk = (0, Io.g)("turnDamageIndicators", ET);
        return () => {
          kk(), jT.forEach(hT)
        }
      }), []), (0, dk.jsx)("div", {
        className: "DirectionalDamage",
        children: jT.map(((kk, ek) => (0, dk.jsx)("div", {
          ref: ek => {
            kk.kXk = ek
          },
          className: ik()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, de.L)(kk.direction),
            DamageIndicatorIdle: null === kk.source
          })
        }, ek)))
      })
    }));

    function ET(kk) {
      for (const ek of jT) {
        if (null === ek.source || (0, de.L)(ek.direction)) continue;
        const Ck = ek.direction - kk;
        Ck !== ek.writtenAngle && (ek.writtenAngle = Ck, ek.kXk.style.rotate = `${Ck}rad`)
      }
    }
    var sT = Ck(43094),
      IT = Ck(43097);
    const tT = 20 * Math.PI / 180,
      WT = new Map,
      HT = 25 * Math.PI / 180,
      vT = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        kXk: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let mT = null,
      OT = null,
      gT = [];

    function NT(kk) {
      const ek = "combat" === kk.kind || "explosion" === kk.kind,
        Ck = null !== OT && null !== kk.writtenAngle && function(kk, ek, Ck, Xk) {
          const Sk = ek.width / 3.8,
            Tk = (Xk ? .7 : .35) * Sk + 1,
            wk = (Xk ? .175 : .1) * Sk + 1,
            ik = ek.width / 2 - wk,
            Gk = Math.sin(kk),
            Vk = Math.cos(kk),
            Yk = ek.left + ek.width / 2 + Gk * ik,
            dk = ek.top + ek.height / 2 - Vk * ik,
            uk = Math.abs(Vk) * Tk + Math.abs(Gk) * wk,
            Kk = Math.abs(Gk) * Tk + Math.abs(Vk) * wk;
          return Ck.some((kk => Yk + uk > kk.left - 2 && Yk - uk < kk.right + 2 && dk + Kk > kk.top - 2 && dk - Kk < kk.bottom + 2))
        }(kk.writtenAngle, OT, gT, ek);
      Ck !== kk.away && kk.kXk && (kk.away = Ck, kk.kXk.classList.toggle("SoundCueAway", Ck))
    }
    let BT = 0;

    function FT(kk) {
      var ek;
      clearTimeout(kk.timeout), null === (ek = kk.fade) || void 0 === ek || ek.cancel(), kk.fade = null, kk.kind = null, kk.writtenAngle = null, kk.away = !1, kk.kXk && (kk.kXk.className = "SoundCue SoundCueIdle", kk.kXk.style.rotate = "")
    }

    function kw(kk, ek) {
      var Ck, Xk, Sk;
      const Tk = performance.now();
      if (Math.abs((0, sT.r)(BT, ek)) < tT || Tk - (null !== (Ck = WT.get(kk)) && void 0 !== Ck ? Ck : -1 / 0) < 250) return;
      WT.set(kk, Tk), null === (Xk = mT) || void 0 === Xk || Xk();
      const wk = function(kk, ek) {
          const Ck = vT.find((Ck => Ck.kind === kk && Math.abs((0, sT.r)(Ck.direction, ek)) < HT));
          if (Ck) return Ck;
          return vT.find((kk => null === kk.kind)) || vT.reduce(((kk, ek) => ek.shownAt < kk.shownAt ? ek : kk))
        }(kk, ek),
        ik = wk.kXk;
      ik && (clearTimeout(wk.timeout), null === (Sk = wk.fade) || void 0 === Sk || Sk.cancel(), wk.kind = kk, wk.direction = ek, wk.shownAt = Tk, ik.className = `SoundCue SoundCue-${kk}`, wk.away = !1, ew(wk, BT), NT(wk), wk.fade = ik.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), wk.timeout = setTimeout((() => {
        FT(wk)
      }), 1200))
    }

    function ew(kk, ek) {
      const Ck = kk.direction - ek;
      Ck !== kk.writtenAngle && kk.kXk && (kk.writtenAngle = Ck, kk.kXk.style.rotate = `${Ck}rad`, NT(kk))
    }

    function Cw(kk) {
      BT = kk;
      for (const ek of vT) null !== ek.kind && ew(ek, kk)
    }
    const Xw = (0, Tk.memo)((function() {
        const kk = (0, Tk.useRef)(null);
        return (0, Tk.useEffect)((() => {
          const ek = kk.current,
            Ck = () => {
              const {
                anywhere: kk,
                boxes: Ck
              } = (0, GS.e)();
              ek.classList.toggle("SoundDirectionsHidden", kk), OT = ek.getBoundingClientRect(), gT = Ck;
              for (const ek of vT) NT(ek)
            };
          let Xk = 0;
          const Sk = () => {
            cancelAnimationFrame(Xk), Xk = requestAnimationFrame((() => {
              Xk = requestAnimationFrame(Ck)
            }))
          };
          Ck(), mT = Ck, window.addEventListener("resize", Sk);
          const Tk = (0, GS.h)(Ck),
            wk = new ResizeObserver(Ck);
          return wk.observe(ek), () => {
            wk.disconnect(), Tk(), window.removeEventListener("resize", Sk), cancelAnimationFrame(Xk), mT = null, OT = null, gT = []
          }
        }), []), (0, Tk.useEffect)((() => {
          const kk = (0, Io.g)("turnSoundCues", Cw),
            ek = (0, IT.e)(kw);
          return () => {
            ek(), kk(), vT.forEach(FT), WT.clear()
          }
        }), []), (0, dk.jsx)("div", {
          ref: kk,
          className: "SoundDirections",
          children: vT.map(((kk, ek) => (0, dk.jsx)("div", {
            ref: ek => {
              kk.kXk = ek
            },
            className: "SoundCue SoundCueIdle"
          }, ek)))
        })
      })),
      Sw = (0, Tk.memo)((function() {
        const {
          clientEscMenuOptions: kk
        } = (0, Ak.r)(["clientEscMenuOptions"]);
        return kk.showSoundDirections ? (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(Xw, {}), (0, dk.jsx)(ow, {})]
        }) : null
      })),
      ow = (0, Tk.memo)((function() {
        const [kk, ek] = (0, Tk.useState)((() => {
          var kk;
          return null === (kk = Qk.gameBridge.latest("localPlayerAlive")) || void 0 === kk || kk
        }));
        return (0, mk.c)("localPlayerAliveSet", ek), (0, GS.f)(!kk), null
      }));
    var Tw = Ck(42341);
    const ww = (0, Tk.memo)((function() {
      const {
        clientEscMenuOptions: kk
      } = (0, Ak.r)(["clientEscMenuOptions"]), ek = kk.showTeamSymbols;
      return (0, Tk.useEffect)((() => {
        (0, Tw.g)(ek)
      }), [ek]), null
    }));
    var iw = Ck(7056),
      Gw = Ck(43103),
      Vw = Ck(1635);
    const Yw = {},
      dw = (0, Tk.memo)((function() {
        const kk = (0, Tk.useRef)({}),
          [, ek] = (0, Tk.useReducer)((kk => kk + 1), 0);
        (0, Vk.h)("setDirectionArrow", (Ck => {
          let {
            id: Xk,
            position: Sk,
            style: Tk,
            text: wk,
            yS: ik
          } = Ck;
          const Gk = kk.current,
            Vk = Tk || Yw,
            Yk = wk,
            dk = Gk[Xk];
          if (!dk) return Gk[Xk] = {
            position: Sk,
            style: Vk,
            text: Yk,
            shouldShowDistance: ik,
            kXk: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void ek();
          const uk = !YS()(dk.style, Vk) || !YS()(dk.text, Yk) || dk.shouldShowDistance !== ik;
          dk.position = Sk, dk.style = Vk, dk.text = Yk, dk.shouldShowDistance = ik, uk && ek()
        })), (0, Vk.h)("clearDirectionArrow", (Ck => {
          let {
            id: Xk
          } = Ck;
          const Sk = kk.current;
          if (null === Xk)
            for (const kk in Sk) delete Sk[kk];
          else delete Sk[Xk];
          ek()
        })), (0, Tk.useEffect)((() => {
          const ek = kk.current,
            Ck = (0, Vw.kb)((() => {
              ! function(kk) {
                const ek = Qk.gameBridge.lookup("localPos", null),
                  Ck = iw.b - uw,
                  Xk = (0, iw.h)() - uw;
                for (const Sk in kk) {
                  const Tk = kk[Sk];
                  if (!Tk.kXk) continue;
                  const wk = Qk.gameBridge.lookup("screenPos", Tk.position),
                    ik = wk.x - 50,
                    Gk = wk.y - 50;
                  wk.x === Tk.lastScreenX && wk.y === Tk.lastScreenY || (Tk.lastScreenX = wk.x, Tk.lastScreenY = wk.y, Tk.kXk.style.translate = `${wk.x}vw ${wk.y}vh`, Tk.chevronElement && (Tk.chevronElement.style.rotate = `${Wk.e.fastATan2(Gk,ik)}rad`));
                  const Vk = Math.abs(ik) < Ck && Math.abs(Gk) < Xk;
                  if (Vk !== Tk.onScreen && (Tk.onScreen = Vk, Tk.kXk.classList.toggle("DirectionArrowOnScreen", Vk)), Tk.shouldShowDistance && Tk.distanceElement) {
                    const kk = Tk.position[0] - ek[0],
                      Ck = Tk.position[1] - ek[1],
                      Xk = Tk.position[2] - ek[2],
                      Sk = Math.round(Math.sqrt(kk * kk + Ck * Ck + Xk * Xk));
                    (-1 === Tk.lastRenderedDist || (0, Gw.c)(Sk, Tk.lastRenderedDist, Tk.lastDistUpdateTime)) && (Tk.distanceElement.textContent = `${Sk}m`, Tk.lastRenderedDist = Sk, Tk.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(ek)
            }));
          return () => {
            Ck();
            for (const kk in ek) delete ek[kk]
          }
        }), []);
        const Ck = kk.current;
        return (0, dk.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(Ck).map((kk => {
            var ek;
            let [Xk, Sk] = kk;
            const Tk = null !== (ek = (0, Hk.zc)(Sk.style)) && void 0 !== ek ? ek : "#ffffff";
            return (0, dk.jsxs)("div", {
              ref: kk => {
                Ck[Xk] && (Ck[Xk].kXk = kk)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Sk.style.fontSize,
                opacity: Sk.style.opacity
              },
              children: [(0, dk.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: kk => {
                  Ck[Xk] && (Ck[Xk].chevronElement = kk)
                },
                children: [(0, dk.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, dk.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, dk.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, dk.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, dk.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Tk
                    }
                  }), (0, dk.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: Tk
                    }
                  })]
                })]
              }), (0, dk.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: Tk,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${Tk}`
                }
              }), Sk.text && (0, dk.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: Tk,
                  fontWeight: Sk.style.fontWeight,
                  fontStyle: Sk.style.fontStyle
                },
                children: (0, dk.jsx)(Yk.c, {
                  text: Sk.text
                })
              }), Sk.shouldShowDistance && (0, dk.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: kk => {
                  Ck[Xk] && (Ck[Xk].distanceElement = kk)
                },
                style: {
                  color: Tk,
                  fontWeight: Sk.style.fontWeight,
                  fontStyle: Sk.style.fontStyle
                }
              })]
            }, Xk)
          }))
        })
      })),
      uw = .5;
    const Kw = (0, Tk.memo)((function(kk) {
        let {
          isTouchScreen: ek
        } = kk;
        return (0, dk.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, dk.jsx)(xw, {}), ek && (0, dk.jsx)(vX, {})]
        })
      })),
      Qw = {
        readyForNext: 0,
        running: 1
      },
      Jw = 50;

    function Pw(kk) {
      console.assert(kk.state.current === Qw.readyForNext);
      const ek = kk.queue.current,
        Ck = kk.foreground.current;
      if (ek.length > 0 && Ck) {
        const {
          toFraction: Xk,
          toDuration: Sk
        } = ek.shift();
        kk.state.current = Qw.running, Ck.style.transition = `transform ${Math.max(Sk-Jw,0)}ms linear`, Ck.classList.remove("Complete"), kk.timeout.current = setTimeout((() => {
          Ck.style.transform = `scaleX(${Xk})`, kk.timeout.current = setTimeout((() => {
            1 === Xk && Ck.classList.add("Complete"), kk.state.current = Qw.readyForNext, Pw(kk)
          }), Math.max(Sk - Jw, 0))
        }), Jw)
      }
    }

    function xw() {
      const kk = (0, Tk.useRef)([]),
        ek = (0, Tk.useRef)(Qw.readyForNext),
        Ck = (0, Tk.useRef)(void 0),
        Xk = (0, Tk.useRef)(null),
        Sk = (0, Tk.useRef)({
          queue: kk,
          state: ek,
          timeout: Ck,
          foreground: Xk
        }),
        wk = (0, yk.e)("showProgressBar");
      if ((0, Tk.useLayoutEffect)((() => (wk && ek.current === Qw.readyForNext && Pw(Sk.current), () => {
          ek.current = Qw.readyForNext, clearTimeout(Ck.current), wk && (kk.current.length = 0)
        })), [wk]), (0, Tk.useEffect)((() => (0, VT.s)((() => {
          clearTimeout(Ck.current), ek.current = Qw.readyForNext, kk.current.length = 0;
          const Sk = Xk.current;
          Sk && (Sk.style.transition = "none", Sk.style.transform = "scaleX(0)", Sk.classList.remove("Complete"))
        }))), []), (0, Vk.h)("progressBarUpdate", (Ck => {
          let {
            toFraction: Xk,
            toDuration: Tk
          } = Ck;
          kk.current.push({
            toFraction: Xk,
            toDuration: Tk
          }), ek.current === Qw.readyForNext && Pw(Sk.current)
        })), !wk) return null;
      return (0, dk.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, dk.jsx)("div", {
          className: "ProgressBarForeground",
          ref: Xk,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    const Aw = /[([]you[)\]]/i,
      yw = /^\s*(\d+[.)]|#\d+|\ud83e\udd47|\ud83e\udd48|\ud83e\udd49|\ud83c\udfc5)/u,
      Uw = /^[\s>\xb7\u2022]/,
      Rw = /^\s*(\.{3}|\u2026)\s*$/,
      lw = /[\p{L}\p{N}_]/u,
      pw = /[+-]?\d+(?:[.,:/]\d+)*/g,
      nw = /^\d+$/,
      fw = /^\d{1,3}(:[0-5]\d){1,2}$/;

    function Zw() {
      return {
        said: [],
        counts: new Map
      }
    }

    function aw(kk) {
      return "object" === typeof kk && null !== kk && ("entityName" in kk || "translationKey" in kk)
    }

    function qw(kk) {
      if ("string" === typeof kk || aw(kk)) return kk;
      if ("object" !== typeof kk || null === kk) return "";
      if ((0, Hk.Ub)(kk) || (0, Hk.Qb)(kk) || "icon" in kk || "item" in kk) return null;
      const ek = kk.str;
      return "string" === typeof ek || aw(ek) ? ek : ""
    }

    function bw(kk) {
      const ek = qw(kk);
      return "string" === typeof ek ? ek : null
    }

    function rw(kk) {
      var ek;
      const Ck = qw(kk);
      if (null === Ck || "string" === typeof Ck) return [];
      if ("entityName" in Ck) return [Ck.entityName];
      return ("translationKey" in Ck ? Object.values(null !== (ek = Ck.params) && void 0 !== ek ? ek : {}) : []).flatMap((kk => "object" === typeof kk && null !== kk && "entityName" in kk ? [kk.entityName] : []))
    }

    function Mw(kk) {
      return kk.map((kk => {
        var ek;
        const Ck = qw(kk);
        if ("string" === typeof Ck) return Ck;
        return ` ${(aw(Ck)&&"translationKey"in Ck?Object.values(null!==(ek=Ck.params)&&void 0!==ek?ek:{}):[]).filter((kk=>"object"!==typeof kk)).join(" ")} `
      })).join("")
    }

    function jw(kk) {
      return [...kk.matchAll(pw)].map((ek => {
        var Ck;
        const [Xk] = ek, Sk = null !== (Ck = ek.index) && void 0 !== Ck ? Ck : 0;
        return {
          number: Xk,
          rest: kk.slice(0, Sk) + "\ue000" + kk.slice(Sk + Xk.length)
        }
      }))
    }

    function Lw(kk) {
      return fw.test(kk) ? kk.split(":").reduce(((kk, ek) => 60 * kk + Number(ek)), 0) : nw.test(kk) ? Number(kk) : NaN
    }

    function zw(kk, ek) {
      const Ck = new Map;
      ek.forEach(((ek, Xk) => {
        const Sk = void 0 === kk.said[Xk] || kk.said[Xk] === ek ? [] : jw(kk.said[Xk]);
        jw(ek).forEach(((ek, Xk) => {
          var Tk;
          let {
            number: wk,
            rest: ik
          } = ek;
          const Gk = (null === (Tk = Sk[Xk]) || void 0 === Tk ? void 0 : Tk.rest) === ik ? Lw(wk) - Lw(Sk[Xk].number) : 0,
            Vk = -1 === Gk ? "down" : 1 === Gk ? "up" : kk.counts.get(ik);
          Vk && Ck.set(ik, Vk)
        }))
      })), kk.said = ek, kk.counts = Ck
    }
    const hw = /\bunranked\b/i;

    function Dw(kk) {
      return "object" === typeof kk && null !== kk && "icon" in kk && "string" === typeof kk.icon ? kk.icon : null
    }

    function Ew(kk) {
      var ek;
      const [Ck, Xk, Sk] = kk, Tk = Dw(Sk);
      if (null === Tk || 0 === rw(Ck).length || "-" !== (null === (ek = bw(Xk)) || void 0 === ek ? void 0 : ek.trim())) return {};
      const wk = "Damage Reduction" === Tk && hw.test(Mw(kk.slice(3)));
      return {
        hasRank: !0,
        ...wk && {
          isUnranked: wk
        }
      }
    }

    function sw(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zw();
      const Xk = function(kk) {
        const ek = [
          []
        ];
        for (const Ck of kk) {
          const kk = bw(Ck);
          if (null === kk || !kk.includes("\n")) {
            ek[ek.length - 1].push(Ck);
            continue
          }
          const Xk = kk.split("\n");
          if (ek.length + Xk.length > 200) return null;
          const Sk = "string" === typeof Ck ? null : Ck;
          Xk.forEach(((kk, Ck) => {
            var Tk;
            const wk = Ck === Xk.length - 1,
              ik = wk ? kk : `${kk}\n`;
            ("" !== ik || null !== Sk && void 0 !== Sk && null !== (Tk = Sk.style) && void 0 !== Tk && Tk.fontSize) && ek[ek.length - 1].push(Sk ? {
              ...Sk,
              str: ik
            } : ik), wk || ek.push([])
          }))
        }
        return ek[ek.length - 1].every((kk => "" === bw(kk))) && ek.pop(), ek
      }(kk);
      if (!Xk) return zw(Ck, []), [{
        kind: "text",
        pieces: kk
      }];
      const Sk = Xk.map((kk => kk.flatMap(rw))),
        Tk = Xk.map((kk => kk.every((kk => {
          var ek;
          return "" === (null === (ek = bw(kk)) || void 0 === ek ? void 0 : ek.trim())
        })))),
        wk = Xk.map(Mw),
        ik = wk.map((kk => ek.some((ek => function(kk, ek) {
          for (let Sk = kk.indexOf(ek); - 1 !== Sk && "" !== ek; Sk = kk.indexOf(ek, Sk + 1)) {
            var Ck, Xk;
            if (!lw.test(null !== (Ck = kk[Sk - 1]) && void 0 !== Ck ? Ck : "") && !lw.test(null !== (Xk = kk[Sk + ek.length]) && void 0 !== Xk ? Xk : "")) return !0
          }
          return !1
        }(kk, ek))))),
        Gk = Sk.findIndex((kk => kk.length > 0)),
        Vk = Xk.map(((kk, ek) => {
          var Ck, Xk;
          return !Tk[ek] && 0 === Sk[ek].length && (null !== (Ck = null === (Xk = Sk[ek + 1]) || void 0 === Xk ? void 0 : Xk.length) && void 0 !== Ck ? Ck : 0) > 0 && (ek < Gk || Tk[ek - 1])
        })),
        Yk = Vk.indexOf(!0) === Vk.lastIndexOf(!0),
        dk = Vk.map(((kk, ek) => kk && !(Yk && ik[ek]))),
        uk = wk.map(((kk, Ck) => !dk[Ck] && (Aw.test(kk) || ek.some((kk => Sk[Ck].includes(kk)))))),
        Kk = uk.includes(!0) ? uk : ik.map(((kk, ek) => kk && !dk[ek])),
        Qk = Xk.map(((kk, ek) => `${wk[ek]}\n${function(kk){return kk.flatMap((kk=>{const ek=qw(kk);return aw(ek)&&"translationKey"in ek?[ek.translationKey]:[]})).join(" ")}(kk)}`));
      zw(Ck, Qk);
      const Jk = Qk.map(((kk, ek) => Kk[ek] || Sk[ek].length > 0 || yw.test(kk) ? 0 : function(kk, ek) {
          let {
            counts: Ck
          } = ek;
          const Xk = jw(kk).map((kk => {
            let {
              number: ek,
              rest: Xk
            } = kk;
            return fw.test(ek) ? "up" === Ck.get(Xk) ? 0 : /\([^)]*\uE000[^(]*\)/.test(Xk) ? 2 : 3 : "down" === Ck.get(Xk) ? 1 : 0
          }));
          return Math.max(0, ...Xk)
        }(kk, Ck))),
        Pk = Math.max(...Jk),
        xk = Pk > 0 ? Jk.indexOf(Pk) : -1,
        {
          own: ck,
          title: Ak,
          needs: yk
        } = function(kk, ek, Ck, Xk, Sk, Tk) {
          const wk = kk.map((kk => kk.find((kk => "" !== bw(kk))))),
            ik = wk.map(((kk, Xk) => {
              var Sk;
              return !Ck[Xk] && void 0 !== kk && (yw.test(ek[Xk]) || Uw.test(null !== (Sk = bw(kk)) && void 0 !== Sk ? Sk : ""))
            })),
            Gk = wk.map(((kk, ek) => {
              const Ck = void 0 === kk ? "" : qw(kk);
              return ik[ek] || aw(Ck) && "entityName" in Ck
            }));
          let Vk = Xk.lastIndexOf(!0),
            Yk = Vk;
          if (ik[Vk])
            for (; ik[Yk] || Rw.test(null !== (dk = ek[Yk]) && void 0 !== dk ? dk : ""); Yk--) {
              var dk;
              Vk = Xk[Yk] ? Yk : Vk
            } else
              for (; Yk >= 0 && !Ck[Yk] && !Sk[Yk];) Yk--;
          const uk = Ck[Yk] ? -1 : Yk,
            Kk = Gk.lastIndexOf(!0, Yk);
          return !Gk[Vk] || Yk < 0 || -1 === Kk ? {
            own: Vk,
            title: uk
          } : -1 !== uk ? {
            own: Vk,
            title: uk,
            needs: uk === Tk ? "clock" : "heading"
          } : Tk > Kk && Tk < Vk && ek[Vk].trim() !== ek[Xk.indexOf(!0)].trim() ? {
            own: Vk,
            title: uk,
            needs: "clock"
          } : {
            own: -1,
            title: uk
          }
        }(Xk, wk, Tk, Kk, dk, xk),
        Uk = Tk.lastIndexOf(!1);
      return Xk.map(((kk, ek) => Tk[ek] ? {
        kind: ek > 0 && ek < Uk && !Tk[ek - 1] ? "gap" : "none",
        pieces: kk
      } : ek === ck ? {
        kind: "own",
        ...yk && {
          needs: yk
        },
        ...Ew(kk),
        pieces: kk
      } : {
        kind: dk[ek] ? "heading" : ek === xk ? "clock" : ek === Ak ? "heading" : "text",
        ...Ew(kk),
        pieces: kk
      }))
    }

    function Iw(kk) {
      const [, ek] = (0, Tk.useReducer)((kk => kk + 1), 0);
      return (0, Vk.h)(Se.b, ek), (0, Tk.useEffect)(ek, [ek]), (0, Se.n)() && null !== kk && function(kk) {
        return 2 === kk.filter((kk => {
          var ek;
          let {
            kind: Ck,
            pieces: [Xk]
          } = kk;
          return "heading" === Ck && (null === (ek = Dw(Xk)) || void 0 === ek ? void 0 : ek.endsWith(" Bed"))
        })).length && kk.some((kk => {
          let {
            hasRank: ek
          } = kk;
          return ek
        }))
      }(kk)
    }
    var tw = Ck(4911);
    const Ww = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function Hw() {
      const kk = document.documentElement;
      return CX.M.map(Qe.z).filter((ek => kk.classList.contains(ek)))
    }

    function vw(kk) {
      const ek = document.documentElement;
      return ek.classList.remove(...kk), () => {
        ek.classList.add(...kk)
      }
    }

    function mw(kk) {
      const {
        isTouchScreen: ek
      } = (0, Ak.r)(["isTouchScreen"]);
      (0, Tk.useLayoutEffect)((() => {
        if (!ek) return;
        const Ck = kk.current,
          Xk = document.querySelector(`.${io.x}`),
          Sk = kk => {
            const ek = () => {
              const ek = kk.querySelector(tw.e),
                Xk = Hw();
              ek && (0, tw.t)(ek, Xk.length > 0, (() => vw(Xk)));
              const Sk = `${Math.floor(function(kk,ek,Ck){const Xk=document.documentElement,Sk=Xk.classList.contains((0,Qe.F)("menu")),Tk=Xk.style.getPropertyValue((0,Qe.R)("menu"));if(!Sk&&""===Tk)return kk.getBoundingClientRect().left;const wk=ek?(0,tw.i)(ek):()=>{},ik=vw(Ck);Xk.classList.remove((0,Qe.F)("menu")),Xk.style.removeProperty((0,Qe.R)("menu"));const Gk=kk.getBoundingClientRect().left;return ik(),wk(),Sk&&Xk.classList.add((0,Qe.F)("menu")),""!==Tk&&Xk.style.setProperty((0,Qe.R)("menu"),Tk),Gk}(kk,ek,Xk)-Ck.getBoundingClientRect().left-4)}px`;
              Ck.style.getPropertyValue("--InGameHeaderMaxWidth") !== Sk && Ck.style.setProperty("--InGameHeaderMaxWidth", Sk)
            };
            ek();
            const Sk = new ResizeObserver(ek);
            Sk.observe(kk), Sk.observe(Xk), window.addEventListener("resize", ek);
            const Tk = () => Ww.map((kk => document.documentElement.style.getPropertyValue(kk))).join();
            let wk = Tk();
            const ik = new MutationObserver((() => {
              const kk = Tk();
              kk !== wk && (wk = kk, ek())
            }));
            ik.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const Gk = (0, Kk.l)(Qe.e, ek),
              Vk = new MutationObserver((() => {
                (function(kk) {
                  if (Hw().length > 0) return !0;
                  const ek = kk.querySelector(tw.e);
                  return null !== ek && (0, tw.k)(ek)
                })(kk) && ek()
              }));
            return Vk.observe(kk, {
              childList: !0,
              subtree: !0
            }), () => {
              Sk.disconnect(), ik.disconnect(), Vk.disconnect(), Gk(), window.removeEventListener("resize", ek);
              const Ck = kk.querySelector(tw.e);
              Ck && (0, tw.i)(Ck)
            }
          },
          Tk = () => Xk.querySelector(".TopRightIconsContainer"),
          wk = Tk();
        let ik;
        if (wk) ik = Sk(wk);
        else {
          const kk = new MutationObserver((() => {
            const ek = Tk();
            ek && (kk.disconnect(), ik = Sk(ek))
          }));
          kk.observe(Xk, {
            childList: !0,
            subtree: !0
          }), ik = () => {
            kk.disconnect()
          }
        }
        return () => {
          ik(), Ck.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [ek, kk])
    }
    var Ow = Ck(3547),
      gw = Ck(7240),
      Nw = Ck(2058),
      Bw = Ck(2261),
      Fw = Ck(2278),
      ki = Ck(1420),
      ei = Ck(3379),
      Ci = Ck(1876);
    const Xi = 2e4,
      Si = 6e5,
      oi = new Set;

    function Ti() {
      const {
        gameEntrySource: kk,
        loadingOverlayVisible: ek
      } = (0, Ak.r)(["gameEntrySource", "loadingOverlayVisible"]), Ck = (0, mk.h)("connectedGame", (kk => (0, ei.h)(kk) ? kk.lobbyName : null)), Xk = (0, mk.i)("localPlayerAlive"), wk = (0, mk.h)("players", (kk => null !== kk.localId && void 0 !== kk.byId[kk.localId])), [ik, Gk] = (0, Tk.useState)(null);
      return !ek && Xk && wk && null !== Ck && ik !== Ck && Gk(Ck), (0, Tk.useEffect)((() => {
        if (!(0, ei.l)(kk) || null === ik || ik !== Ck || oi.has(ik)) return;
        const ek = setTimeout((() => {
          oi.add(ik), async function(kk) {
            const ek = await ki.userContextManager.getCurrentUserContext();
            let Ck;
            try {
              Ck = (await Nw.c.getWorldOwnerFriendOffer(ek)).owner
            } catch (Tk) {
              return void console.warn("Couldn't ask who owns this world", Tk)
            }
            if (!Ck || (0, ei.r)(Ck.name, Date.now())) return;
            const Xk = Ck;
            ! function(kk, ek) {
              const Ck = Date.now() + Si;
              let Xk = Date.now(),
                Sk = 0;
              const Tk = () => {
                const wk = Date.now(),
                  ik = Qk.gameBridge.latest("connectedGame");
                ik.lobbyName !== kk || wk > Ck || (null === ik.websocketUrl ? Xk = 1 / 0 : Xk === 1 / 0 && !Ak.b.get("loadingOverlayVisible") && Qk.gameBridge.latest("localPlayerAlive") && (Xk = wk + Xi), Sk = wk < Xk || !Qk.gameBridge.latest("localPlayerAlive") || Ak.b.get("isUiHidden") || Ak.b.get("isUiHiddenByCamera") || (0, Zk.isTypingInInput)() || Ak.b.get("loadingOverlayVisible") || (0, iC.t)() || (0, Ow.e)() || (0, Ci.q)() ? 0 : Sk + 1, Sk >= 2 ? ek() : setTimeout(Tk, 500))
              };
              Tk()
            }(kk, (() => {
              (0, ei.e)(Bw.e.getSocialState().friends, Xk.name) || ((0, ei.p)(Xk.name, Date.now()), Fw.i.showWorldOwnerOffer(Xk), (0, Sk.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(ik).catch((kk => {
            console.error("Failed to offer the world's owner as a friend", kk)
          }))
        }), Xi);
        return () => {
          clearTimeout(ek)
        }
      }), [kk, ik, Ck]), null
    }
    Ck(4261);
    var wi = Ck(83),
      ii = Ck(795),
      Gi = Ck(3090),
      Vi = Ck(43108),
      Yi = Ck(5086),
      di = Ck(3525),
      ui = Ck(4255),
      Ki = Ck(7364),
      Qi = Ck(2002);
    const Ji = "dailyDropInGameAnnounced";

    function Pi(kk) {
      const ek = ii.c.save_prompt_where_v1;
      return kk.signIn && ("hud_chip" === ek || "exit_sheet" === ek) && (0, Gi.b)("signIn")
    }

    function xi() {
      const {
        userContext: kk
      } = (0, HS.b)(), ek = (0, Tk.useRef)(kk);
      ek.current = kk;
      const {
        health: Ck,
        shield: Xk
      } = (0, mk.i)("health");
      ci(Ck), ci(Xk), (0, Vi.b)((() => {
        (0, di.H)(Date.now())
      })), (0, Tk.useEffect)((() => {
        let kk = 0;
        const Ck = setInterval((() => {
          const Ck = Date.now();
          "inGame" === Ak.b.get("gameState") && Qk.gameBridge.latest("localPlayerAlive") && !Ak.b.get("loadingOverlayVisible") && !document.hidden && (0, di.b)(1e3);
          const Xk = (0, di.t)();
          Xk >= 18e4 && (0, di.k)() && async function(kk) {
              var ek;
              return {
                signIn: !kk.isLoggedIn() && (0, ui.h)().length > 0 && await (0, Gi.d)(),
                appDownload: null !== (0, Gi.g)(),
                dailyDrop: "ready" === (null === (ek = (0, Yi.l)(kk.dailyDrop, (0, OS.B)())) || void 0 === ek ? void 0 : ek.kind)
              }
            }(ek.current).then((kk => {
              (0, di.O)(kk),
              function(kk) {
                Pi(kk) || kk.dailyDrop && (0, di.o)("daily_drop_ingame_v1")
              }(kk)
            }), (kk => {
              console.error("Couldn't read who the in-game prompts may ask", kk)
            })), kk = (0, di.D)(Ck) ? 0 : kk + 1,
            function(kk, ek, Ck) {
              var Xk;
              const Sk = (0, di.r)();
              if (null === Sk || (0, di.w)()) return;
              const Tk = !kk.isLoggedIn(),
                wk = ii.c.save_prompt_where_v1;
              if (Sk.signIn && Tk && "hud_chip" === wk && ek >= 3e5 && !(0, di.f)() && (0, di.h)("signIn", "hud")) return void(0, di.P)(!0);
              if (Tk && Pi(Sk)) return;
              if (!Ck) return;
              const ik = kk.dailyDrop;
              if (null !== ik && Sk.dailyDrop && "toast" === ii.c.daily_drop_ingame_v1 && ek >= 18e4 && "ready" === (null === (Xk = (0, Yi.l)(ik, (0, OS.B)())) || void 0 === Xk ? void 0 : Xk.kind) && Uk.f.getItem(Ji) !== ik.collected.length && (0, di.l)()) return Uk.f.setItem(Ji, ik.collected.length), (0, Yi.u)("daily_drop.shown", "toast"), void Fw.i.showInGamePrompt("dailyDrop");
              if (ek < 6e5) return;
              const Gk = Sk.signIn && Tk && (0, Gi.b)("signIn");
              Gk && (0, di.o)("save_prompt_where_v1"), Gk && "in_game" === wk && (0, di.h)("signIn", "in_game") ? Fw.i.showInGamePrompt("signIn") : Sk.appDownload && !Gk && ((0, di.o)("app_prompt_ingame_v1"), "in_game" === ii.c.app_prompt_ingame_v1 && (0, di.h)("appDownload", "in_game") && Fw.i.showInGamePrompt("appDownload"))
            }(ek.current, Xk, kk >= 2)
        }), 1e3);
        return () => {
          clearInterval(Ck)
        }
      }), []), (0, Tk.useEffect)((() => (0, Ki.e)()), []);
      const [Sk, wk] = (0, Tk.useState)(di.F);
      return (0, Tk.useEffect)((() => (wk((0, di.F)()), (0, di.K)((() => {
        wk((0, di.F)())
      })))), []), !Sk || kk.isLoggedIn() ? null : (0, dk.jsx)(Ai, {})
    }

    function ci(kk) {
      const ek = (0, Tk.useRef)(null),
        Ck = !(0, VT.i)();
      (0, Tk.useEffect)((() => (0, VT.s)((() => {
        ek.current = null
      }))), []), (0, Tk.useEffect)((() => {
        var Xk;
        Ck && null !== kk && !0 === (null === (Xk = ek.current) || void 0 === Xk ? void 0 : Xk.own) && kk < ek.current.value && (0, di.H)(Date.now()), ek.current = null === kk ? null : {
          value: kk,
          own: Ck
        }
      }), [kk, Ck])
    }

    function Ai() {
      const {
        t: kk
      } = (0, Rk.D)(), {
        menuStack: ek,
        isTouchScreen: Ck
      } = (0, Ak.r)(["menuStack", "isTouchScreen"]), Xk = ek.length > 0;
      if (Xk && Ck) return null;
      const Sk = (0, dk.jsxs)("div", {
        className: Xk ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, dk.jsxs)(ZS.i, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, di.m)() && (0, di.M)("prompt.accept", "hud", "signIn"), (0, ui.n)("hud")
          },
          children: [(0, dk.jsx)(Lk.c, {
            name: "shield"
          }), kk("savePrompt:chip")]
        }), (0, dk.jsx)(ZS._, {
          className: "SaveProgressChipClose",
          ariaLabel: kk("savePrompt:close"),
          onClick: () => {
            (0, di.M)("prompt.dismiss", "hud", "signIn"), (0, di.P)(!1)
          },
          children: (0, dk.jsx)(Lk.c, {
            name: "xmark"
          })
        })]
      });
      return Xk ? (0, wi.createPortal)(Sk, (0, Qi.d)()) : Sk
    }
    var yi = Ck(2908);
    const Ui = (0, Tk.memo)((function(kk) {
        let {
          durationMs: ek,
          endsAtMs: Ck
        } = kk;
        const [, Xk] = (0, Tk.useReducer)((kk => kk + 1), 0), Sk = null === Ck ? ek : Math.max(Ck - Date.now(), 0);
        return (0, Tk.useEffect)((() => {
          if (null === Ck || Sk <= 0) return;
          const kk = setTimeout(Xk, Sk - 1e3 * (Math.ceil(Sk / 1e3) - 1));
          return () => {
            clearTimeout(kk)
          }
        })), (0, dk.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Wk.$)(Sk)
        })
      })),
      Ri = (0, Tk.memo)((function() {
        const kk = (0, mk.i)("localEffects");
        return (0, dk.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(kk).map((kk => {
            let [ek, {
              icon: Ck,
              displayName: Xk,
              durationMs: Sk,
              endsAtMs: Tk,
              level: wk
            }] = kk;
            return (0, dk.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, dk.jsx)(yi.e, {
                icon: Ck,
                className: "EffectInfoIcon"
              }), (0, dk.jsxs)("div", {
                className: ik()("EffectInfoRightSide", {
                  Untimed: null === Sk
                }),
                children: [(0, dk.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, dk.jsx)(Yk.c, {
                    text: null !== Xk && void 0 !== Xk ? Xk : ek,
                    className: "EffectInfoName SmallTextBold"
                  }), wk > 1 && (0, dk.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Wk.C)(wk)
                  })]
                }), null !== Sk && (0, dk.jsx)(Ui, {
                  durationMs: Sk,
                  endsAtMs: Tk
                })]
              })]
            }, ek)
          })), (0, dk.jsx)(cS.e, {
            placement: "bottomLeft"
          })]
        })
      }));
    var li = Ck(3036),
      ni = Ck(7716);

    function fi(kk) {
      let {
        className: ek,
        style: Ck,
        vw: Xk,
        maxPx: Sk,
        children: Tk
      } = kk;
      console.assert("number" === typeof Xk && "number" === typeof Sk, "vw and maxPx passed to Text must be numbers");
      const wk = window.innerWidth * (Xk / 100) > Sk ? `${Sk}px` : `${Xk}vw`;
      return (0, dk.jsx)("div", {
        className: ek,
        style: {
          ...Ck,
          fontSize: wk
        },
        children: Tk
      })
    }
    var Zi = Ck(43110);

    function ai(kk) {
      let {
        tasks: ek,
        lastDisplayedTasks: Ck
      } = kk;
      return (0, dk.jsx)(dk.Fragment, {
        children: Object.keys(ek).map((kk => (0, dk.jsx)(qi, {
          task: ek[kk],
          lastDisplayedAs: Ck[kk]
        }, ek[kk].text)))
      })
    }

    function qi(kk) {
      let {
        task: ek,
        lastDisplayedAs: Ck
      } = kk;
      const [Xk, Sk] = (0, Tk.useState)(null !== Ck && void 0 !== Ck && Ck.progress ? Ck.progress / ek.goal : 0), [wk, ik] = (0, Tk.useState)(!1), [Gk, Vk] = (0, Tk.useState)(ek.claimed || !1);
      return (0, Tk.useEffect)((() => {
        Sk(ek.progress / ek.goal)
      }), [ek.progress, ek.goal]), Gk ? null : (0, dk.jsxs)("div", {
        className: "Task",
        children: [(0, dk.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, dk.jsx)(fi, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: ek.text
          })
        }), ek.progress < ek.goal ? (0, dk.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== Xk ? (0, dk.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * Xk + "%"
            }
          }) : null, (0, dk.jsx)("div", {
            className: "TaskProgressText",
            children: `${ek.progress}/${ek.goal}`
          })]
        }) : (0, dk.jsx)(ZS.i, {
          className: "ClaimRewardButton",
          onClick: () => {
            ik(!0)
          },
          children: (0, dk.jsx)(fi, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), wk ? (0, dk.jsx)(bi, {
          task: ek,
          close: () => {
            ek.claimed = !0, Vk(!0), ik(!1)
          }
        }) : null]
      })
    }

    function bi(kk) {
      let {
        task: ek,
        close: Ck
      } = kk;
      const [Xk, Sk] = (0, Tk.useState)({}), [wk, ik] = (0, Tk.useState)("closed");
      (0, Tk.useEffect)((() => {
        let kk;
        return "animStart" === wk && (kk = setTimeout((() => {
          ik("animEnd")
        }), 700)), () => {
          clearTimeout(kk)
        }
      }), [wk]), (0, Zi.d)((() => {
        Qk.gameBridge.send("completeTask", ek.text)
      }));
      const Gk = (0, yk.i)("currencyAmounts");
      return (0, dk.jsxs)("div", {
        className: "RewardBackground",
        "data-click-sound": "animStart" === wk ? "off" : "on",
        onClick: () => {
          if ("animEnd" === wk)
            if (0 === ek.rewards.length) Ck(), Qk.gameBridge.send("completeTask", ek.text);
            else {
              const kk = {
                ...rS.c.get("currencyAmounts")
              };
              for (const ek in Xk) kk[ek] = {
                ...kk[ek],
                amount: kk[ek].amount + Xk[ek]
              };
              rS.c.apply({
                currencyAmounts: kk
              }), ik("closed")
            }
          else "closed" === wk && (Sk(ek.rewards.pop()), ik("animStart"))
        },
        children: [(0, dk.jsx)("img", {
          className: "Chest",
          alt: "closed" !== wk ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==wk?"open":"closed"}.png`
        }), (0, dk.jsx)("div", {
          className: "Rewards",
          children: "closed" !== wk ? Object.keys(Xk).map((kk => {
            const ek = null === Gk || void 0 === Gk ? void 0 : Gk[kk];
            return !ek || ek.hidden ? null : (0, dk.jsxs)("div", {
              className: "Reward",
              children: [(0, dk.jsx)(Lk.c, {
                name: ek.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: ek.iconColour
                }
              }), (0, dk.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === wk ? 0 : Xk[kk]
              })]
            }, kk)
          })) : null
        }), "animStart" === wk ? (0, dk.jsx)(ri, {}) : null, (0, dk.jsx)("div", {
          className: "ChestsLeft",
          children: ek.rewards.length
        })]
      })
    }

    function ri() {
      const [kk, ek] = (0, Tk.useState)(0);
      (0, Tk.useEffect)((() => {
        ek(1)
      }), []);
      return (0, dk.jsx)(dk.Fragment, {
        children: Array.from({
          length: 40
        }).map(((ek, Ck) => (0, dk.jsx)(Lk.c, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * kk * Math.cos(Ck / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * kk * Math.sin(Ck / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === kk ? 1 : 0
          }
        }, Ck)))
      })
    }

    function Mi() {
      setTimeout((() => {
        const kk = new Image,
          ek = new Image;
        kk.src = "/textures/miscImages/Treasure Chest open.png", ek.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    Ak.b.get("requiredLibrariesLoaded") ? Mi() : Kk.k.subscribe("requiredLibrariesLoaded", Mi);
    var ji = Ck(5887),
      Li = Ck(2019);

    function zi(kk) {
      var ek, Ck;
      let {
        byId: Xk,
        localId: Sk
      } = kk;
      return null === Sk ? null : null !== (ek = null === (Ck = Xk[Sk]) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : null
    }

    function Di(kk) {
      let {
        lbStats: ek,
        storedState: Ck = {}
      } = kk;
      const {
        userContext: Xk
      } = (0, HS.b)(), Sk = (0, mk.h)("players", zi), [wk, ik] = (0, Tk.useState)(Ck.selectedCat || (null === ek || void 0 === ek ? void 0 : ek[0]) || null), [Gk, uk] = (0, Tk.useState)(Ck.selectedTimeframe || "Today"), [Kk, Jk] = (0, Tk.useState)(null);
      (0, Tk.useEffect)((() => {
        null === wk && null !== ek && ek.length > 0 && ik(ek[0])
      }), [ek, wk]);
      const [Pk, xk] = (0, Tk.useState)(Ck.seeingTop || !1), [ck, Ak] = (0, Tk.useState)(!1), yk = (0, Tk.useRef)(null), Uk = (0, Tk.useCallback)((() => {
        null !== wk && null !== Gk && (yk.current = {
          category: wk.value,
          timeframe: Gk,
          seeTop: Pk
        }, Qk.gameBridge.send("requestLeaderboard", {
          category: wk.value,
          timeframe: Gk,
          seeTop: Pk
        }), lk(!0), Zk && ak(null))
      }), [wk, Gk, Ck, Pk]);
      (0, Tk.useEffect)((() => {
        Uk(), Ck.selectedCat = wk, Ck.selectedTimeframe = Gk, Ck.seeingTop = Pk
      }), [wk, Gk, Ck, Pk, Uk]), (0, Tk.useEffect)((() => {
        if ((null === Kk || void 0 === Kk ? void 0 : Kk.length) > 0)
          if (Pk) Pk && Ak(null === pk(Kk));
          else {
            for (const kk of Kk)
              if (1 === kk.place) return void Ak(!1);
            Ak(!0)
          }
      }), [Kk, Pk]), (0, Vk.h)("leaderboardResponse", (kk => {
        let {
          category: ek,
          timeframe: Ck,
          seeTop: Xk,
          data: Sk
        } = kk;
        const Tk = yk.current;
        ek === (null === Tk || void 0 === Tk ? void 0 : Tk.category) && Ck === Tk.timeframe && Xk === Tk.seeTop && (Jk(Sk), lk(!1))
      }));
      const [Rk, lk] = (0, Tk.useState)(!0);

      function pk(kk) {
        const ek = zi(Qk.gameBridge.latest("players"));
        for (let Ck = 0; Ck < kk.length; Ck++)
          if (kk[Ck].name === ek) return kk[Ck].place;
        return null
      }
      const [nk, fk] = (0, Tk.useState)(!1), [Zk, ak] = (0, Tk.useState)(null);
      return (0, Tk.useEffect)((() => {
        if (Kk && !nk) {
          const kk = pk(Kk);
          null !== kk && kk < (Ck.lastSeenPlayerPlace || 0) && ak(Ck.lastSeenPlayerPlace - kk), fk(!0)
        }
      }), [Kk, Ck, nk]), (0, Tk.useEffect)((() => () => {
        (null === Kk || void 0 === Kk ? void 0 : Kk.length) > 0 && (Ck.lastSeenPlayerPlace = pk(Kk))
      }), [Kk, Ck]), Xk.isLoggedIn() ? (0, dk.jsxs)(dk.Fragment, {
        children: [(0, dk.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, dk.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, dk.jsx)(ji.c, {
              options: ek,
              value: wk,
              onChange: kk => {
                ik(kk)
              }
            })
          }), (0, dk.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, dk.jsx)(ji.c, {
              options: Wk.wc,
              value: Gk,
              onChange: kk => {
                uk(kk.label)
              }
            })
          }), ck ? (0, dk.jsx)("div", {
            className: "SeeTopText",
            "data-click-sound": "on",
            onClick: () => {
              xk(!Pk)
            },
            children: Pk ? "See Yourself" : "See Top"
          }) : null]
        }), (0, dk.jsx)("div", {
          className: "LBTableWrapper",
          children: Rk ? (0, dk.jsx)("div", {
            className: "LoaderContainer",
            children: (0, dk.jsx)(Li.b, {})
          }) : null === Zk ? (0, dk.jsxs)("table", {
            className: "LBTable",
            children: [(0, dk.jsx)("thead", {
              className: "LBTableTHead",
              children: (0, dk.jsxs)("tr", {
                children: [(0, dk.jsx)("th", {
                  className: "LBTablePlaceTH LBTableTH",
                  children: "PLACE"
                }), (0, dk.jsx)("th", {
                  className: "LBTablePlayerTH LBTableTH",
                  children: "PLAYER"
                }), (0, dk.jsx)("th", {
                  className: "LBTableValueTH LBTableTH",
                  children: wk.label.toUpperCase()
                })]
              })
            }), (0, dk.jsx)("tbody", {
              children: Kk.map((kk => (0, dk.jsxs)("tr", {
                className: "LBTableTR " + (kk.name === Sk ? "LBTableTRYou" : ""),
                children: [(0, dk.jsx)("td", {
                  className: "LBTableTD",
                  children: `#${kk.place}`
                }), (0, dk.jsx)("td", {
                  className: "LBTableTD",
                  children: (0, dk.jsx)(Yk.c, {
                    text: [{
                      entityName: kk.name
                    }]
                  })
                }), (0, dk.jsx)("td", {
                  className: "LBTableTD",
                  children: kk.stat
                })]
              }, kk.place)))
            })]
          }) : (0, dk.jsx)("div", {
            className: "LBIncreaseWrapper",
            "data-click-sound": "on",
            onClick: () => {
              ak(null)
            },
            children: (0, dk.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, dk.jsx)("div", {
                className: "TriangleUp"
              }), (0, dk.jsx)("div", {
                className: "LBIncreaseText",
                children: `${Zk} Place${Zk>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, dk.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, dk.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, dk.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var Ei = Ck(4956);
    const si = (0, Tk.memo)((function(kk) {
      let {
        show: ek,
        onClose: Ck
      } = kk;
      (0, fk.d)();
      const Xk = (0, yk.i)("_tasks"),
        Sk = (0, yk.i)("_availableLeaderboards"),
        [wk, ik] = (0, Tk.useState)({});
      Xk && Object.keys(Xk).length > 0 && 0 === Object.keys(wk).length && ik(Xk);
      const [Gk] = (0, Tk.useState)({
        tasks: {},
        leaderboard: {}
      }), Vk = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!Xk && Object.keys(Xk).length > 0,
          content: (0, dk.jsx)(ai, {
            tasks: Xk,
            lastDisplayedTasks: wk
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === Sk || void 0 === Sk ? void 0 : Sk.length) > 0,
          content: (0, dk.jsx)(Di, {
            lbStats: Sk,
            storedState: Gk.leaderboard
          })
        }
      };

      function Yk() {
        for (const kk in Vk)
          if (Vk[kk].getIsDefined()) return kk;
        return null
      }
      const [uk, Kk] = (0, Tk.useState)(Yk());

      function Qk() {
        ik({
          ...Xk
        }), Ck()
      }(0, Tk.useEffect)((() => {
        uk || Kk(Yk())
      }), [Yk()]), (0, ni.e)(!0, uk && ek), (0, Tk.useEffect)((() => {
        ek && !uk && (console.log("CLOSE"), Qk())
      }), [ek, uk]);
      const [Jk, Pk] = (0, Tk.useState)(!1);
      return (0, Tk.useEffect)((() => {
        ek && uk && !Jk && Pk(!0)
      }), [ek, Jk, uk]), (0, Tk.useEffect)((() => {
        !Jk && Xk && "tasks" !== uk && Kk("tasks")
      }), [Jk, Xk, uk]), (0, dk.jsx)(dk.Fragment, {
        children: uk ? (0, dk.jsx)(qS.d, {
          className: "RetentionFeaturesWrapper",
          show: ek,
          children: (0, dk.jsxs)(lS.e, {
            close: Qk,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, dk.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, dk.jsx)(ti, {}), (0, dk.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, dk.jsx)(Ii, {
                  setCategory: Kk,
                  menuCategories: Vk,
                  selectedCat: uk
                }), (0, dk.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Vk[uk].content
                })]
              })]
            }), (0, dk.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: TC.featureFlags.useDiscord && (0, dk.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, dk.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, dk.jsx)(Wi, {
                    tasks: Xk
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function Ii(kk) {
      let {
        selectedCat: ek,
        setCategory: Ck,
        menuCategories: Xk
      } = kk;
      return (0, dk.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(Xk).map((kk => Xk[kk].getIsDefined() ? (0, dk.jsx)(nS.e, {
          level: 2,
          className: "MenuHeaderCategory " + (kk === ek ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          "data-click-sound": "on",
          onClick: () => {
            Ck(kk)
          },
          children: Xk[kk].Title
        }, kk) : null))
      })
    }

    function ti() {
      const kk = (0, yk.i)("currencyAmounts");
      return (0, dk.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== kk && void 0 !== kk ? kk : {}).map((ek => {
          const Ck = kk[ek];
          return Ck.hidden ? null : (0, dk.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, dk.jsx)(Lk.c, {
              name: Ck.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: Ck.iconColour
              }
            }), (0, dk.jsx)("div", {
              className: "UiCurrencyAmount",
              children: Ck.amount
            })]
          }, ek)
        }))
      })
    }

    function Wi(kk) {
      let {
        tasks: ek
      } = kk;
      return (0, dk.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Uk.f.setItem("DiscordPressed", !0), Qk.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, Ei.c)("discord_visit"), "joinDiscord" in ek && Kk.k.Xd("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, dk.jsx)(Lk.c, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, dk.jsx)(li.b, {})]
      })
    }
    var Hi = Ck(39969),
      vi = Ck(8779),
      mi = Ck(417),
      Oi = Ck(1546),
      gi = Ck(1884),
      Ni = Ck(6183),
      Bi = Ck(3230),
      Fi = Ck(3323),
      kG = Ck(2827),
      eG = Ck(1566),
      CG = Ck(43119),
      XG = Ck(43121),
      SG = Ck(43130);

    function oG() {
      return (0, dk.jsx)("div", {
        className: "PlayerRows WorldSocialPlaceholderRows",
        "aria-hidden": !0,
        children: Array.from({
          length: 3
        }, ((kk, ek) => (0, dk.jsxs)("div", {
          className: "WorldSocialPlaceholderRow",
          children: [(0, dk.jsx)("div", {
            className: "WorldSocialPlaceholderAvatar"
          }), (0, dk.jsxs)("div", {
            className: "WorldSocialPlaceholderLines",
            children: [(0, dk.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            }), (0, dk.jsx)("div", {
              className: "WorldSocialPlaceholderLine"
            })]
          }), (0, dk.jsx)("div", {
            className: "WorldSocialPlaceholderButton"
          })]
        }, ek)))
      })
    }
    var TG = Ck(43133),
      wG = Ck(43138),
      iG = Ck(6052);

    function GG(kk) {
      let {
        playersHere: ek,
        exclude: Ck,
        YL: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Rk.D)(), wk = (0, iG.j)(iG.h), [ik, Gk] = (0, Tk.useState)([]), Vk = [], Yk = (kk, ek) => {
        const Xk = [...Ck, ...Vk.map((kk => kk.player.name))];
        Vk.length < 3 && !(0, XG.l)(Xk, kk.name) && Vk.push({
          player: kk,
          status: ek
        })
      };
      for (const Tk of ek) Yk((0, wG.g)(Tk.name, Tk.cosmetics, Tk.ranks), Sk("worldSocial:inThisWorld"));
      if ("loaded" === wk.state.status)
        for (const Tk of wk.state.recentPlayers) Tk.preview.name && !Tk.preview.isError && Yk({
          ...Tk.preview,
          location: {
            status: "offline"
          }
        }, Sk("worldSocial:playedWithYou"));
      const uk = kk => {
        Gk((ek => [...ek, kk])), Xk(kk).finally((() => {
          Gk((ek => ek.filter((ek => ek !== kk))))
        }))
      };
      return (0, dk.jsx)(dk.Fragment, {
        children: Vk.map(((kk, ek) => {
          let {
            player: Ck,
            status: Xk
          } = kk;
          return (0, dk.jsx)(wG.d, {
            zIndex: Vk.length - ek,
            player: Ck,
            status: Xk,
            onSendFriendRequest: () => {
              uk(Ck.name)
            },
            actions: (0, dk.jsx)(gi.g, {
              tooltipInner: (0, dk.jsx)(dk.Fragment, {
                children: Sk("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, dk.jsx)(ZS.d, {
                className: "FriendRequestButton",
                disabled: ik.includes(Ck.name),
                ariaLabel: `${Sk("recentPlayers:addFriend")} ${Ck.name}`,
                onClick: () => {
                  uk(Ck.name)
                },
                children: (0, dk.jsx)(Lk.c, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${Ck.name}`)
        }))
      })
    }
    var VG = Ck(43148),
      YG = Ck(3239),
      dG = Ck(745),
      uG = Ck(7779);
    const KG = ["auto", "auto_existing"];

    function QG(kk) {
      return KG.includes(kk)
    }

    function JG(kk, ek) {
      const Ck = (0, dG.db)(kk);
      return null !== ek && (0, dG.db)(ek) === Ck || (0, uG.e)().some((kk => (0, dG.db)(kk.name) === Ck))
    }
    const PG = new Set;

    function xG(kk) {
      return `worldSocialSeen:${kk}`
    }

    function cG(kk) {
      return !kk || PG.has(kk) || !0 === Uk.f.getItem(xG(kk))
    }

    function AG(kk) {
      kk && !PG.has(kk) && (PG.add(kk), Uk.f.setItem(xG(kk), !0))
    }
    var yG = Ck(4772),
      UG = Ck(4780);

    function RG(kk) {
      let {
        show: ek,
        onClose: Ck,
        opener: Xk
      } = kk;
      const {
        lobbyName: wk,
        shownLobbyName: ik
      } = (0, mk.i)("connectedGame");
      return (0, Tk.useEffect)((() => {
        ek && (0, Sk.reportAnalyticsClick)({
          id: "world_social.open",
          value: Xk
        })
      }), [ek]), (0, dk.jsx)(lS.e, {
        show: ek && null !== wk,
        close: Ck,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== Xk,
        children: ek && null !== wk && (0, dk.jsx)(lG, {
          lobbyName: wk,
          worldCode: null !== ik && void 0 !== ik ? ik : wk,
          onClose: Ck
        }, wk)
      })
    }

    function lG(kk) {
      var ek;
      let {
        lobbyName: Ck,
        worldCode: Xk,
        onClose: wk
      } = kk;
      const {
        t: ik
      } = (0, Rk.D)(), Gk = (0, Tk.useRef)(null), {
        settings: Vk,
        unconfirmed: Yk,
        loading: uk,
        change: Kk,
        retry: Qk
      } = (0, CG.j)(Ck), Jk = (0, Bw.m)(), Pk = (0, mk.i)("players"), xk = (0, mk.i)("hiddenPlayerNames"), [ck, Ak] = (0, Tk.useState)([]), [yk, Uk] = (0, Tk.useState)([]), [lk, pk] = (0, Tk.useState)(!1), nk = (0, yG.b)(), fk = (0, Tk.useMemo)((() => {
        var kk, ek;
        const Ck = null === Pk.localId ? null : null !== (kk = null === (ek = Pk.byId[Pk.localId]) || void 0 === ek ? void 0 : ek.name) && void 0 !== kk ? kk : null;
        return Pk.ids.flatMap((kk => {
          const ek = Pk.byId[kk];
          return null !== ek && void 0 !== ek && ek.name && ek.name !== Ck ? [{
            name: ek.name,
            cosmetics: ek.cosmetics,
            ranks: ek.ranks
          }] : []
        }))
      }), [Pk]), Zk = (0, Tk.useMemo)((() => (0, XG.h)(Jk.friends, Ck, fk.map((kk => kk.name)))), [Jk.friends, Ck, fk]), ak = TC.featureFlags.canSeeRealPlayerNames ? fk.filter((kk => null === (0, eG.d)(kk.name, xk))) : [], qk = null !== Vk && void 0 !== Vk && Vk.canManage ? Vk : null, bk = null !== qk, rk = null !== (ek = null === Vk || void 0 === Vk ? void 0 : Vk.visibility) && void 0 !== ek ? ek : null, Mk = "whitelist" === (null === qk || void 0 === qk ? void 0 : qk.visibility), jk = "private" === rk || "whitelist" === rk && !bk, {
        userContext: zk
      } = (0, HS.b)();
      (0, Tk.useEffect)((() => {
        bk && JG(Ck, zk.getPersonalWorldLobbyName()) && AG(zk.whamm)
      }), [bk, Ck, zk]);
      const hk = jk ? ik("whitelist" === rk ? "socialBar:inviteWorldManagersOnly" : bk ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        Dk = null === hk;
      (0, Tk.useEffect)((() => jk ? void 0 : Fw.i.quietFriendAdded()), [jk]), (0, Tk.useEffect)((() => Fw.i.quietFriendRequests()), []);
      const Ek = (0, Tk.useRef)(!1);
      (0, Tk.useEffect)((() => {
        const kk = Gk.current,
          ek = !Ek.current;
        Ek.current = !0;
        const Ck = null === document.activeElement || document.activeElement === document.body;
        null !== kk && void 0 !== kk && kk.contains(document.activeElement) || !ek && !Ck || (0, nC.h)() || null === kk || void 0 === kk || kk.focus({
          preventScroll: !0
        })
      }), [Dk]), (0, Tk.useEffect)((() => {
        const kk = kk => {
          "Escape" !== kk.key || null !== document.activeElement && document.activeElement !== document.body || wk()
        };
        return document.addEventListener("keydown", kk), () => {
          document.removeEventListener("keydown", kk)
        }
      }), [wk]);
      const sk = Jk.loading && 0 === Jk.friends.length,
        Ik = Jk.friends.flatMap((kk => kk.name ? [kk.name] : [])),
        tk = ck.filter((kk => !(0, XG.l)(Ik, kk))),
        Wk = Zk.length + 3,
        Hk = tk.length + Wk,
        vk = lk ? Jk.requests : Jk.requests.slice(0, 1),
        Ok = async function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const Ck of (0, XG.n)(kk, vi.A)) {
            if (!await Kk({
                whitelistAdd: Ck
              }, (kk => (0, XG.t)(kk, Ck, !0)), {
                quiet: ek
              })) return !1
          }
          return !0
        }, gk = kk => {
          if (Mk && qk) return {
            on: (0, XG.l)(qk.whitelist, kk),
            onChange: ek => {
              (0, Sk.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: ek ? "on" : "off"
              }), Kk(ek ? {
                whitelistAdd: [kk]
              } : {
                whitelistRemove: kk
              }, (Ck => (0, XG.t)(Ck, [kk], ek)))
            }
          }
        }, Nk = async (kk, ek) => {
          (0, Sk.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: ek
          });
          const Ck = await (0, Fi.i)(kk, "world_social");
          return (0, Fi.d)(Ck, kk, {
            announceSent: !1
          }), "failed" !== Ck.kind && ("sent" === Ck.kind && Ak((ek => (0, XG.l)(ek, kk) ? ek : [...ek, kk])), Mk && await Ok([kk]), !0)
        };
      return (0, dk.jsxs)(nS.e, {
        level: 3,
        surface: "panel",
        ref: Gk,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: kk => {
          kk.target === kk.currentTarget && " " === kk.key && kk.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, dk.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, dk.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: ik("worldSocial:title")
          }), (0, dk.jsx)(ZS.h, {
            className: "WorldSocialClose",
            onClick: wk
          })]
        }), (0, dk.jsx)(SG.b, {
          worldCode: Xk,
          message: hk,
          discordInvite: (0, zS.isDiscordClient)(),
          pending: Yk
        }), null === Vk && !uk && (0, dk.jsx)("button", {
          type: "button",
          className: "WorldSocialLoadFailed",
          onClick: Qk,
          children: ik("worldSocial:loadFailed")
        }), bk && null !== rk && (0, dk.jsx)(TG.d, {
          visibility: rk,
          onPick: kk => {
            (async kk => {
              if (kk === rk) return;
              (0, Sk.reportAnalyticsClick)({
                id: "world_social.set_mode",
                value: kk
              });
              const ek = [...YG.e.getRecentlyInvited(Ck), ...yk],
                Xk = "whitelist" === kk && Vk ? (0, XG.g)(Zk, ek, Vk.whitelist) : [];
              await Kk({
                setVisibility: kk
              }, (ek => ({
                ...ek,
                visibility: kk
              }))) && await Ok(Xk)
            })(kk)
          }
        }), Jk.requests.length > 0 && (0, dk.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, dk.jsx)(Ni.e, {
            label: (0, dk.jsxs)(dk.Fragment, {
              children: [(0, dk.jsx)(Lk.c, {
                name: kG.e
              }), " ", ik("socialBar:requests")]
            }),
            meta: (0, dk.jsxs)(dk.Fragment, {
              children: [Jk.requests.length, Jk.requests.length === Oi.u && (0, dk.jsx)("span", {
                className: "SocialSectionTitleLimit",
                children: ik("socialBar:limitReached")
              }), !lk && Jk.requests.length > 1 && (0, dk.jsx)("button", {
                type: "button",
                className: "WorldSocialMoreRequests",
                onClick: () => {
                  pk(!0)
                },
                children: ik("worldSocial:moreRequests", {
                  count: Jk.requests.length - 1
                })
              })]
            })
          }), (0, dk.jsx)("div", {
            className: "PlayerRows",
            children: vk.map(((kk, ek) => (0, dk.jsx)(wG.d, {
              zIndex: vk.length - ek,
              player: kk,
              actions: (0, dk.jsxs)(dk.Fragment, {
                children: [(0, dk.jsx)(gi.g, {
                  tooltipInner: (0, dk.jsx)(dk.Fragment, {
                    children: ik("general:accept")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, dk.jsx)(ZS.d, {
                    className: "FriendRequestButton",
                    ariaLabel: `${ik("general:accept")} ${kk.name}`,
                    analyticsClick: {
                      id: "social.accept_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Fi.g)(kk.name, !0, {
                        source: "world_social"
                      })
                    },
                    children: (0, dk.jsx)(Lk.c, {
                      name: "check"
                    })
                  })
                }), (0, dk.jsx)(gi.g, {
                  tooltipInner: (0, dk.jsx)(dk.Fragment, {
                    children: ik("general:decline")
                  }),
                  delayShow: 0,
                  hoverOnly: !0,
                  children: (0, dk.jsx)(ZS.g, {
                    className: "FriendRequestButton",
                    ariaLabel: `${ik("general:decline")} ${kk.name}`,
                    analyticsClick: {
                      id: "social.decline_friend_request",
                      value: "world_social"
                    },
                    onClick: () => {
                      (0, Fi.g)(kk.name, !1, {
                        source: "world_social"
                      })
                    },
                    children: (0, dk.jsx)(Lk.c, {
                      name: "xmark"
                    })
                  })
                })]
              })
            }, `incoming:${kk.name}`)))
          })]
        }), (0, dk.jsxs)("div", {
          className: "WorldSocialSection",
          children: [(0, dk.jsx)(Ni.e, {
            label: (0, dk.jsxs)(dk.Fragment, {
              children: [(0, dk.jsx)(Lk.c, {
                name: kG.c
              }), " ", ik("socialBar:friends")]
            }),
            meta: Jk.loaded && !jk ? Jk.friends.length : void 0
          }), (0, dk.jsx)(VG.d, {
            label: ik("socialBar:sendRequest"),
            icon: "user-plus",
            placeholder: ik("worldSocial:addFriendPlaceholder"),
            onSubmit: async kk => await Nk(kk, "field") ? {
              ok: !0
            } : {
              ok: !1,
              error: null
            }
          }), sk && (0, dk.jsx)(oG, {}), !sk && (0, dk.jsxs)(dk.Fragment, {
            children: [(0, dk.jsxs)("div", {
              className: "PlayerRows",
              children: [tk.map(((kk, ek) => (0, dk.jsx)(wG.d, {
                zIndex: Hk - ek,
                player: (0, wG.g)(kk, null),
                status: ik("worldSocial:requestSent"),
                pd: gk(kk)
              }, `request:${kk}`))), !jk && Zk.map(((kk, ek) => (0, dk.jsx)(wG.c, {
                zIndex: Wk - ek,
                row: kk,
                pd: gk(kk.friend.name),
                canInvite: (0, XG.e)(Vk) && "here" !== kk.place,
                pending: Yk,
                invited: yk.includes(kk.friend.name),
                onInvite: () => {
                  (async kk => {
                    (0, Sk.reportAnalyticsClick)({
                      id: "world_social.invite",
                      value: "friend"
                    });
                    const ek = () => {
                      Uk((ek => ek.filter((ek => ek !== kk))))
                    };
                    Uk((ek => [...ek, kk]));
                    const Xk = (0, XG.p)(Vk, kk);
                    if ("none" !== Xk) {
                      const Ck = Ok([kk], "quiet" === Xk);
                      if ("required" === Xk && !await Ck) return void ek()
                    }
                    await (0, Bi.p)(kk, "game", {
                      announceSent: !1,
                      source: "world_social"
                    }) ? (YG.e.record(Ck, kk), setTimeout(ek, mi.v)) : ek()
                  })(kk.friend.name)
                }
              }, kk.friend.name))), Jk.loaded && 0 === Jk.friends.length && (0, dk.jsx)(GG, {
                playersHere: ak,
                exclude: ck,
                YL: kk => Nk(kk, "suggestion")
              })]
            }), Mk && Jk.loaded && 0 === Jk.friends.length && 0 === tk.length && (0, dk.jsx)("div", {
              className: "WorldSocialEmpty",
              children: ik("worldSocial:whitelistNoFriends")
            })]
          })]
        }), nk && (0, dk.jsxs)(ZS._, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, UG.d)({
              page: "players",
              source: "invite_popup"
            }), wk()
          },
          children: [(0, dk.jsx)(Lk.c, {
            name: "users-gear"
          }), " ", ik("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var pG = Ck(4804);

    function nG(kk) {
      let {
        show: ek,
        onClose: Ck,
        option: Xk
      } = kk;
      const Sk = (0, mk.h)("connectedGame", (kk => (0, pG.e)(kk) ? kk.lobbyName : null));
      return function(kk) {
        const {
          gameEntrySource: ek,
          loadingOverlayVisible: Ck
        } = (0, Ak.r)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: Xk
        } = (0, HS.b)(), Sk = (0, mk.i)("localPlayerAlive"), wk = (0, mk.h)("players", (kk => null !== kk.localId && void 0 !== kk.byId[kk.localId])), ik = (0, Pk.i)(), Gk = (0, Tk.useRef)(null), Vk = (0, Tk.useRef)(null), Yk = "worldCreation" === ek, dk = Xk.whamm, uk = Xk.getPersonalWorldLobbyName();
        (0, Tk.useEffect)((() => {
          var ek;
          null !== kk && (null === (ek = Vk.current) || void 0 === ek ? void 0 : ek.lobbyName) !== kk && null !== qG(kk, Yk, dk, uk) && (Vk.current = (0, CG.f)(kk))
        }), [Yk, kk, dk, uk]), (0, Tk.useEffect)((() => {
          if (null !== kk && (!Ck && Sk && wk)) return ik.whenShown((() => {
            var ek;
            const Ck = Gk.current === kk ? null : qG(kk, Yk, dk, uk);
            if (null === Ck) return;
            const Xk = (null === (ek = Vk.current) || void 0 === ek ? void 0 : ek.lobbyName) === kk ? Vk.current : (0, CG.f)(kk);
            Vk.current = null, Gk.current = kk,
              function(kk, ek, Ck, Xk) {
                const {
                  lobbyName: Sk
                } = kk, Tk = () => {
                  ! function(kk, ek) {
                    if (!LG()) return void ek(!0);
                    const Ck = performance.now() + MG;
                    let Xk = 0;
                    const Sk = () => {
                      Xk = LG() ? 0 : Xk + 1, Xk >= 2 ? ek(!0) : !jG(kk) || performance.now() > Ck ? ek(!1) : setTimeout(Sk, rG)
                    };
                    setTimeout(Sk, rG)
                  }(Sk, (Tk => {
                    var wk;
                    Xk();
                    const ik = "auto_existing" === ek && cG(Ck);
                    Tk && jG(Sk) && !ZG(Sk) && !ik && (bG(kk) ? aG(Sk) : (aG(Sk), AG(Ck), (0, CG.c)(kk), Ve.g.toggleDialog("inviteLink", ek), "inviteLink" !== (null === (wk = Ve.g.topDialog()) || void 0 === wk ? void 0 : wk.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open")))
                  }))
                };
                if ("auto" === ek && !bG(kk)) return void Tk();
                kk.response.then((kk => {
                  if (!("error" in kk)) return kk.settings.canManage ? void Tk() : (aG(Sk), void Xk());
                  Xk()
                }))
              }(Xk, Ck, dk, (() => {
                Gk.current === kk && (Gk.current = null)
              }))
          }))
        }), [ik, Yk, Ck, kk, Sk, wk, dk, uk])
      }(Sk), (0, Tk.useEffect)((() => {
        ek && null !== Sk && aG(Sk)
      }), [ek, Sk]), null !== Sk ? (0, dk.jsx)(RG, {
        show: ek,
        onClose: Ck,
        opener: QG(Xk) ? Xk : "icon"
      }) : (0, dk.jsx)(Hi.c, {
        show: ek,
        onClose: Ck
      })
    }
    const fG = new Set;

    function ZG(kk) {
      return fG.has(kk) || !!Uk.g.getItem(`worldSocialShown:${kk}`)
    }

    function aG(kk) {
      fG.add(kk), Uk.g.setItem(`worldSocialShown:${kk}`, !0)
    }

    function qG(kk, ek, Ck, Xk) {
      return ZG(kk) ? null : function(kk) {
        let {
          justMade: ek,
          playerId: Ck,
          lobbyName: Xk,
          personalWorld: Sk
        } = kk;
        return ek ? "auto" : !cG(Ck) && JG(Xk, Sk) ? "auto_existing" : null
      }({
        justMade: ek,
        playerId: Ck,
        lobbyName: kk,
        personalWorld: Xk
      })
    }

    function bG(kk) {
      let {
        answer: ek
      } = kk;
      return null !== ek && "settings" in ek && !ek.settings.canManage
    }
    const rG = 500,
      MG = 3e4;

    function jG(kk) {
      return "inGame" === Ak.b.get("gameState") && Qk.gameBridge.latest("connectedGame").lobbyName === kk
    }

    function LG() {
      return (0, nC.h)() || Ak.b.get("loadingOverlayVisible") || (0, iC.t)()
    }
    var zG = Ck(42396),
      hG = Ck(6779),
      DG = Ck(2728),
      EG = Ck(6772);

    function sG(kk, ek, Ck) {
      return EG.c.overridesTexture(kk) ? EG.c.getTexture(kk, ek).url : Ck
    }
    var IG = Ck(15007);
    const tG = (kk, ek) => {
        (0, Tk.useEffect)((() => {
          setTimeout((() => {
            kk && kk.current && kk.current.focus()
          }), 1)
        }), [ek])
      },
      WG = (0, Tk.memo)((function(kk) {
        let {
          isInputActive: ek,
          onClose: Ck,
          onChange: Xk,
          textAreaRef: Sk,
          fontSize: Tk,
          lineHeight: wk,
          currText: ik
        } = kk;
        return (0, dk.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, dk.jsx)("img", {
            src: sG("board_full", hG.c.BLOCK, IG),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, dk.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: ik,
            ref: Sk,
            style: {
              fontSize: `${Tk}rem`,
              lineHeight: `${wk}rem`
            },
            onKeyDown: kk => {
              "Escape" !== kk.key && (kk.stopPropagation(), "Tab" === kk.key && function(kk) {
                kk.preventDefault();
                const ek = kk.target,
                  {
                    value: Ck
                  } = ek;
                let Xk = ek.selectionStart,
                  Sk = ek.selectionEnd,
                  Tk = Ck.slice(Xk, Sk);
                if (!Tk.includes("\n") && !kk.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; Xk > 0 && "\n" !== Ck[Xk - 1];) Xk--;
                const wk = "\n" === Ck[Sk - 1];
                wk && Sk--;
                Tk = Ck.slice(Xk, Sk);
                const ik = Tk.split("\n").map((ek => kk.shiftKey ? ek.replace(/^\t/, "") : "\t" + ek)).join("\n");
                if (kk.shiftKey && Ck.slice(Xk, Sk) === ik) return;
                let {
                  selectionStart: Gk
                } = ek;
                ek.setSelectionRange(Xk, Sk), Gk > Xk && (!kk.shiftKey || "\t" === Tk[0]) && (Gk += kk.shiftKey ? -1 : 1);
                Sk = Xk + ik.length + (wk ? 1 : 0), document.execCommand("insertText", !1, ik), ek.setSelectionRange(Gk, Sk)
              }(kk), (0, DG.r)(kk.code) && Ck())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: Xk
          })]
        })
      }));

    function HG(kk) {
      return 1.3 * kk
    }

    function vG(kk, ek, Ck) {
      return Ck ? (0, zG.p)(kk, ek, Ck.width, Ck.height) : (0, zG.i)(kk, ek)
    }
    const mG = (0, Tk.memo)((function(kk) {
        var ek, Ck, Xk;
        let {
          show: Sk,
          onOpen: wk,
          onClose: ik
        } = kk;
        const [Gk, Vk] = (0, Tk.useState)(null), Yk = (0, Tk.useRef)(null), uk = kk => {
          Yk.current = kk, Vk(kk)
        }, Kk = (0, Tk.useCallback)((() => {
          const kk = Yk.current;
          Yk.current = null, kk && function(kk) {
            let {
              pos: ek,
              noticeboardSpan: Ck,
              text: Xk,
              textSize: Sk,
              openedWith: Tk
            } = kk;
            Ck && Xk === Tk.text && Sk === Tk.textSize || Qk.gameBridge.send("writeOnBoard", {
              pos: ek,
              text: Xk,
              iG: (0, zG.s)(Tk.text),
              textSize: Sk
            })
          }(kk)
        }), []);
        (0, Tk.useLayoutEffect)((() => Sk ? Kk : void 0), [Sk, Kk]), (0, mk.c)("boardEditRequested", (kk => {
          var ek, Ck;
          if (!TC.featureFlags.canSeePlayerWrittenText) return;
          if (Sk) return void ik();
          if (null === kk) return;
          const {
            pos: Xk,
            noticeboardSpan: Tk,
            text: Gk
          } = kk, Vk = null !== (ek = null !== (Ck = kk.textSize) && void 0 !== Ck ? Ck : Uk.f.getItem("lastBoardTextSize")) && void 0 !== ek ? ek : 0;
          uk({
            pos: Xk,
            noticeboardSpan: Tk,
            text: Gk,
            typed: Gk,
            textSize: Vk,
            openedWith: {
              text: Gk,
              textSize: Vk
            }
          }), Uk.f.setItem("lastBoardTextSize", Vk), wk()
        }));
        const Jk = (0, Tk.useRef)(null);
        tG(Jk, Sk), (0, GC.v)(Jk, {
          kind: "sign",
          submit: ik
        });
        const Pk = (0, Tk.useRef)(null);
        (0, Tk.useLayoutEffect)((() => {
          if (Sk) return (0, cC.e)((kk => {
            var ek;
            let {
              top: Ck
            } = kk;
            null === (ek = Pk.current) || void 0 === ek || ek.style.setProperty("--visible-top", `${Ck}px`)
          }))
        }), [Sk]), (0, aC.e)("WriteOnBoardOpen", Sk);
        const xk = null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.textSize) && void 0 !== ek ? ek : 0,
          ck = function(kk, ek) {
            const Ck = zG.e[kk];
            if (!ek) return Ck.uiFontSize;
            const {
              numLines: Xk,
              charsPerLine: Sk
            } = (0, zG.v)(ek.width, ek.height, kk);
            return Ck.uiFontSize * Math.min(Ck.charsPerLine / Sk, Ck.numLines / Xk)
          }(xk, null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.noticeboardSpan) && void 0 !== Ck ? Ck : null),
          Ak = HG(ck);
        return (0, dk.jsxs)(lS.e, {
          className: "WriteOnBoardBg WriteOnBoardWithTextSize",
          close: ik,
          escDoesExit: !0,
          show: Sk,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, dk.jsx)(WG, {
            isInputActive: () => Sk,
            onClose: ik,
            onChange: kk => {
              const ek = vG(kk.target.value, xk, Gk.noticeboardSpan);
              ek !== Gk.text && uk({
                ...Gk,
                text: ek,
                typed: ek
              })
            },
            textAreaRef: Jk,
            fontSize: ck,
            lineHeight: Ak,
            currText: null !== (Xk = null === Gk || void 0 === Gk ? void 0 : Gk.text) && void 0 !== Xk ? Xk : ""
          }), (0, dk.jsxs)("div", {
            className: "WriteOnBoardTextSize",
            ref: Pk,
            onMouseDown: kk => {
              kk.preventDefault()
            },
            children: [(0, dk.jsx)("div", {
              className: "WriteOnBoardTextSizeHeader SmallTextBold",
              children: "Text Size"
            }), (0, dk.jsx)("div", {
              className: "WriteOnBoardTextSizeButtons",
              children: ["Small", "Medium", "Large"].map(((kk, ek) => (0, dk.jsx)(ZS.d, {
                className: "WriteOnBoardTextSizeButton",
                onClick: () => {
                  var kk;
                  kk = ek, uk({
                    ...Gk,
                    textSize: kk,
                    text: vG(Gk.typed, kk, Gk.noticeboardSpan)
                  }), Uk.f.setItem("lastBoardTextSize", kk)
                },
                disabled: xk === ek,
                children: kk
              }, kk)))
            })]
          })]
        })
      })),
      OG = (0, Tk.memo)((function(kk) {
        let {
          show: ek,
          onOpen: Ck,
          onClose: Xk
        } = kk;
        const [Sk, wk] = (0, Tk.useState)(""), ik = () => {
          Xk(), Qk.gameBridge.send("writeNameTag", Sk)
        };
        (0, Vk.h)("EditNameTag", (kk => {
          TC.featureFlags.canSeePlayerWrittenText && null !== kk && (wk(kk), Ck())
        }));
        const Gk = (0, Tk.useRef)(null);
        tG(Gk, ek), (0, GC.v)(Gk, {
          kind: "nameTag",
          submit: ik
        });
        const Yk = zG.H.nameTag.uiFontSize,
          uk = HG(Yk);
        return (0, dk.jsxs)(lS.e, {
          className: "WriteOnBoardBg",
          close: ik,
          escDoesExit: !0,
          show: ek,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, dk.jsx)("div", {
            className: "NameTagTrim",
            children: (0, dk.jsx)(WG, {
              isInputActive: () => ek,
              onClose: ik,
              onChange: kk => {
                const ek = kk.target.value.replaceAll("\n", "");
                wk((0, zG.r)(ek, "nameTag"))
              },
              textAreaRef: Gk,
              fontSize: Yk,
              lineHeight: uk,
              currText: Sk
            })
          }), (0, dk.jsx)(ZS.d, {
            onClick: ik,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var gG = Ck(758),
      NG = Ck(23093);

    function BG(kk, ek, Ck, Xk, Sk) {
      const Tk = (0, gG.R)(kk);
      return Tk[ek] = Ck, {
        pages: Tk,
        title: Xk,
        published: Sk
      }
    }
    class FG {
      constructor(kk) {
        this.read = kk, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(kk) {
        this.clearTimer(), this.sentKey = JSON.stringify(kk), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(kk) {
        const ek = this.sentAt + 600 - Date.now();
        ek <= 0 ? this.sendIfChanged(kk) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), ek))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(kk) {
        this.clearTimer();
        const ek = JSON.stringify(kk);
        this.opening || ek === this.sentKey || (this.sentKey = ek, this.sentSinceOpen = !0, this.sentAt = Date.now(), Qk.gameBridge.send("writeBook", kk))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const kV = (0, Tk.memo)((function(kk) {
      let {
        show: ek,
        onOpen: Ck,
        onClose: Xk
      } = kk;
      const [Sk, wk] = (0, Tk.useState)(""), [ik, Gk] = (0, Tk.useState)(0), [Yk, uk] = (0, Tk.useState)(!1), [Kk, Qk] = (0, Tk.useState)((0, gG.R)([])), [Jk, Pk] = (0, Tk.useState)("Title"), [xk, ck] = (0, Tk.useState)(!0), Ak = () => BG(Kk, ik, Sk, Jk, !xk), yk = (0, Tk.useRef)(Ak), [Uk] = (0, Tk.useState)((() => new FG((() => yk.current()))));
      (0, Tk.useLayoutEffect)((() => {
        yk.current = Ak, Uk.rendered()
      })), (0, Tk.useEffect)((() => {
        if (!ek) return;
        const kk = () => {
            "hidden" === document.visibilityState && Uk.saveNow()
          },
          Ck = () => {
            Uk.saveNow()
          };
        return document.addEventListener("visibilitychange", kk), window.addEventListener("pagehide", Ck), () => {
          document.removeEventListener("visibilitychange", kk), window.removeEventListener("pagehide", Ck), Uk.saveNow()
        }
      }), [ek, Uk]);
      (0, Vk.h)("gameConnectionResumed", (() => {
        Uk.resumed()
      })), (0, Vk.h)("EditBook", (kk => {
        let {
          pages: ek,
          title: Xk,
          isPublished: Sk
        } = kk;
        var Tk, ik;
        TC.featureFlags.canSeePlayerWrittenText && (null !== ek ? (Uk.opened(BG(ek, 0, null !== (Tk = ek[0]) && void 0 !== Tk ? Tk : "", Xk, Sk)), Qk(ek), wk(null !== (ik = ek[0]) && void 0 !== ik ? ik : ""), Pk(Xk), Gk(0), uk(!1), ck(!Sk), Ck()) : Qk((0, gG.R)([])))
      }));
      const Rk = (0, Tk.useRef)(null),
        lk = (0, Tk.useRef)(null);
      tG(Rk, ek), (0, GC.v)(Rk, {
        kind: "book"
      }), (0, GC.v)(lk, {
        kind: "Aw"
      });
      const pk = zG.H.book.uiFontSize,
        nk = HG(pk),
        fk = kk => {
          Yk && (Kk[ik] = Sk, uk(!1)), wk(Kk[kk]), Gk(kk)
        };
      return (0, dk.jsxs)(lS.e, {
        className: "WriteOnBoardBg",
        close: () => {
          Uk.saveNow(), Xk()
        },
        escDoesExit: !0,
        show: ek,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, dk.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, dk.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Jk,
            ref: lk,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${nk}rem`
            },
            onKeyDown: kk => {
              xk && kk.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: kk => {
              let ek = kk.target.value;
              ek = (0, zG.r)(ek, "Aw"), Pk(ek)
            },
            readOnly: !xk
          }), (0, dk.jsx)("img", {
            src: sG("book_page", hG.c.ITEM, NG),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, dk.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, dk.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: Sk,
              ref: Rk,
              style: {
                fontSize: `${pk}rem`,
                lineHeight: `${nk}rem`
              },
              onKeyDown: kk => {
                xk && kk.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: kk => {
                const ek = kk.target.value;
                wk((0, zG.r)(ek, "book")), uk(!0)
              },
              readOnly: !xk
            })
          })]
        }), (0, dk.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, dk.jsx)(ZS.d, {
            disabled: 0 === ik,
            onClick: () => {
              fk(ik - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, dk.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, dk.jsx)(ZS.d, {
            disabled: 9 === ik,
            onClick: () => {
              fk(ik + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, dk.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, dk.jsx)(ZS.d, {
            onClick: () => {
              ck(!xk), Uk.save({
                ...Ak(),
                published: xk
              })
            },
            className: "BookNavButton",
            children: xk ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var eV = Ck(4796),
      CV = Ck(13568);

    function XV(kk) {
      let {
        show: ek,
        buttons: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Rk.D)(), Sk = (0, Tk.useRef)(null);
      return (0, Tk.useEffect)((() => {
        var kk, Ck;
        const Xk = ek ? (0, eV.t)() : null;
        if (!Xk || !(0, Nk.m)()) return;
        const Tk = (0, eV.h)().findIndex((kk => kk.id === Xk));
        (0, CV.p)(null !== (kk = null === (Ck = Sk.current) || void 0 === Ck ? void 0 : Ck.children[Tk]) && void 0 !== kk ? kk : null)
      }), [ek]), 0 === Ck.length ? null : (0, dk.jsx)("div", {
        ref: Sk,
        className: "ClientGameInventoryButtons",
        onPointerDown: kk => {
          kk.stopPropagation()
        },
        onPointerUp: kk => {
          kk.stopPropagation()
        },
        children: Ck.map((kk => {
          const ek = Xk(kk.labelKey);
          return (0, dk.jsxs)(ZS.i, {
            className: kk.className,
            disabled: kk.disabled,
            onClick: () => {
              (0, eV.q)(kk)
            },
            ariaLabel: kk.iconOnly ? ek : void 0,
            title: kk.iconOnly ? ek : void 0,
            children: [kk.icon && (0, dk.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === kk.icon.kind && (0, dk.jsx)(Mk.d, {
                itemName: kk.icon.name,
                amount: 0
              }), "image" === kk.icon.kind && (0, dk.jsx)("img", {
                src: kk.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === kk.icon.kind && (0, dk.jsx)(Lk.c, {
                name: kk.icon.name
              })]
            }), !kk.iconOnly && ek]
          }, kk.id)
        }))
      })
    }
    var SV = Ck(40326),
      oV = Ck(39836),
      TV = Ck(1820);
    let wV = null;
    window.setShowInventoryAdsOverride = kk => {
      wV = kk
    };
    const iV = 24e4;
    var GV = Ck(2488),
      VV = Ck(2856),
      YV = Ck(6678),
      dV = Ck(4200);
    let uV = !1;

    function KV(kk) {
      var ek;
      let {
        draggedInfo: {
          name: Ck,
          attributes: Xk,
          amount: Sk
        },
        toAddRef: Tk
      } = kk;
      return (0, dk.jsx)("div", {
        className: "DraggedInvenItem",
        ref: Tk,
        children: (0, dk.jsx)(Mk.d, {
          itemName: Ck,
          amount: Sk,
          enchantmentTier: null === Xk || void 0 === Xk || null === (ek = Xk.customAttributes) || void 0 === ek ? void 0 : ek.enchantmentTier,
          bar: (0, vk.i)(Xk)
        })
      })
    }

    function QV(kk) {
      let {
        className: ek = "",
        displayInfo: Ck,
        domRef: Xk
      } = kk;
      return (0, dk.jsxs)(nS.e, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${ek}`,
        ref: Xk,
        children: [(0, dk.jsx)(Yk.c, {
          text: (0, Wk.pb)(Ck.name, {
            fontStyle: Ck.fontStyle
          })
        }), (0, dk.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, dk.jsx)(Yk.c, {
            text: Ck.desc
          })
        })]
      })
    }

    function JV(kk) {
      let {
        info: ek,
        draggedInfo: Ck
      } = kk;
      const Xk = (0, Tk.useRef)(null);
      return (0, Tk.useLayoutEffect)((() => {
        const kk = Xk.current,
          {
            left: Ck,
            top: Sk
          } = function(kk, ek, Ck, Xk) {
            const Sk = Xk.left * Ck.width / 100 + 4,
              Tk = Ck.width - Xk.right * Ck.width / 100 - 4 - ek.width,
              wk = Xk.top * Ck.height / 100 + 4,
              ik = Ck.height - 4 - ek.height;
            return {
              left: Math.max(Sk, Math.min(kk.x - ek.width / 2, Tk)),
              top: Math.max(wk, Math.min(kk.y - 48 - ek.height, ik))
            }
          }({
            x: ek.initTouchX,
            y: ek.initTouchY
          }, {
            width: kk.offsetWidth,
            height: kk.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, Ak.b.get("notchSize"));
        kk.style.left = `${Ck}px`, kk.style.top = `${Sk}px`
      }), [ek]), (0, dk.jsxs)(nS.e, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: Xk,
        children: [(0, dk.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: Ck.amount / ek.maxAmount * 100 + "%"
          }
        }), (0, dk.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [Ck.amount, "/", ek.maxAmount]
        })]
      })
    }
    var PV = Ck(900);
    const xV = (0, Tk.memo)((function(kk) {
      let {
        show: ek,
        onOpen: Ck,
        onClose: Xk
      } = kk;
      const Sk = (0, Tk.useRef)({
          pos: null
        }),
        [wk, ik] = (0, Tk.useState)([0, 0, 0, 0]),
        {
          userContext: Gk
        } = (0, HS.b)();
      (0, mk.c)("ironChestOpenRequested", (kk => {
        let {
          pos: ek,
          ownerDbId: Xk,
          cachedPasskey: Tk
        } = kk;
        if (Sk.current.pos = ek, Xk !== Gk.whamm) return null !== Tk ? (ik(Tk), void Vk(Tk)) : void Ck();
        Vk(wk)
      })), (0, mk.c)("localEffectUpdated", (kk => {
        "Thief" === kk && Xk()
      }));
      const Vk = kk => {
        const {
          pos: ek
        } = Sk.current;
        Qk.gameBridge.send("openIronChest", {
          pos: ek,
          bi: kk
        })
      };
      return (0, dk.jsx)(lS.e, {
        className: "IronChestPasskeyInputScreenOuter",
        close: Xk,
        escDoesExit: !0,
        show: ek,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, dk.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, dk.jsx)(cV, {
            bi: wk,
            onPasskeyUpdated: ik,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Vk(wk)
            }
          })
        })
      })
    }));

    function cV(kk) {
      let {
        className: ek = "",
        bi: Ck,
        onPasskeyUpdated: Xk,
        confirmText: Sk,
        onConfirm: Tk
      } = kk;
      const {
        t: wk
      } = (0, Rk.D)();
      return (0, dk.jsxs)("div", {
        className: `${ek} IronChestPasskeyInput`,
        children: [(0, dk.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: wk("ironChest:passkeyInputTitle")
        }), (0, dk.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(PV.k.ironChestPasskeyLength).fill(0).map(((kk, ek) => (0, dk.jsx)(AV, {
            digit: Ck[ek],
            onPasskeyDigitUpdated: kk => {
              const Sk = [...Ck];
              Sk[ek] = kk, Xk(Sk)
            }
          }, ek)))
        }), (0, dk.jsx)(ZS.i, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: Tk,
          children: wk(Sk)
        })]
      })
    }

    function AV(kk) {
      let {
        digit: ek,
        onPasskeyDigitUpdated: Ck
      } = kk;
      return (0, dk.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, dk.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, dk.jsx)(ZS.i, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Ck(Wk.e.mod(ek + 1, 10))
            },
            children: (0, dk.jsx)(Lk.c, {
              name: "angle-up"
            })
          }), (0, dk.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: ek
          }), (0, dk.jsx)(ZS.i, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              Ck(Wk.e.mod(ek - 1, 10))
            },
            children: (0, dk.jsx)(Lk.c, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function yV(kk, ek) {
      return function(kk) {
        return "number" === typeof kk && Number.isFinite(kk) && kk > 0
      }(ek) ? Math.floor((null !== kk && void 0 !== kk ? kk : 0) / ek) : null
    }

    function UV(kk, ek, Ck) {
      const Xk = yV(kk, ek);
      return null === Xk ? 0 : Xk === Ck ? 100 : (null !== kk && void 0 !== kk ? kk : 0) % ek / ek * 100
    }
    var RV = Ck(40101),
      lV = Ck(43151);

    function pV(kk) {
      let {
        specialItemInfo: ek,
        setHovered: Ck,
        pointerDown: Xk,
        pointerUp: Sk,
        enchantingTablePosition: wk,
        enchantingTableBlockName: ik
      } = kk;
      const {
        t: Gk
      } = (0, Rk.D)(), [Vk, Yk] = (0, Tk.useState)(null), [uk, Kk] = (0, Tk.useState)(null), Jk = (0, yk.i)("auraPerLevel"), Pk = yV((0, mk.i)("aura"), Jk);
      (0, Tk.useEffect)((() => {
        if (!ek) return void Yk(null);
        let kk = !0;
        return Qk.gameBridge.query("enchantingOffer", {
          slot: ek.idx,
          name: ek.name,
          blockName: ik
        }).then((Ck => {
          var Xk, Sk;
          let {
            perks: Tk,
            options: wk
          } = Ck;
          if (!kk) return;
          const ik = {
            isEnchantable: Tk.length > 0,
            possibleEnchantments: Tk,
            options: wk.map((kk => {
              let {
                level: ek,
                odds: Ck
              } = kk;
              return {
                level: ek,
                possibilities: Object.fromEntries(Ck.map(((kk, ek) => [`Tier ${ek+1}`, kk])))
              }
            })),
            isAlreadyEnchanted: Tk.length > 0 && void 0 !== (null === (Xk = ek.attributes) || void 0 === Xk || null === (Sk = Xk.customAttributes) || void 0 === Sk ? void 0 : Sk.enchantmentTier)
          };
          Yk(ik), (kk => {
            const ek = kk.options.map((kk => Object.entries(kk.possibilities).map((kk => {
              let [ek, Ck] = kk;
              return {
                str: `${ek}: ${Ck>0?Ck<.01?Ck.toPrecision(1):Ck.toFixed(2):0}%\n`,
                style: {
                  color: Wk.jb[ek]
                }
              }
            }))));
            Kk(ek)
          })(ik)
        })), () => {
          kk = !1
        }
      }), [ek, wk, ik]);
      const xk = [];
      for (let Tk = 0; Tk < lV.h; Tk++) {
        const kk = null === Vk || void 0 === Vk ? void 0 : Vk.options[Tk],
          Xk = !kk || null === Pk || kk.level > Pk;
        xk.push((0, dk.jsx)(ZS.d, {
          className: "EnchantmentButton",
          onPointerEnter: kk ? kk => null === Ck || void 0 === Ck ? void 0 : Ck()(!0, {
            name: "",
            desc: uk[Tk]
          }, kk) : void 0,
          onPointerLeave: kk ? () => null === Ck || void 0 === Ck ? void 0 : Ck()(!1) : void 0,
          onClick: Xk ? void 0 : () => {
            Qk.gameBridge.send("enchantItem", {
              slot: ek.idx,
              level: kk.level,
              tablePos: wk
            }), Yk(null)
          },
          disabled: Xk,
          children: kk ? (0, dk.jsxs)(dk.Fragment, {
            children: [(0, dk.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [Gk("enchantments:cost"), ": ", Gk("enchantments:levels", {
                level: kk.level
              })]
            }), (0, dk.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, dk.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, dk.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Gk("enchantments:tier")
                }), Object.entries(kk.possibilities).map((kk => {
                  let [ek, Ck] = kk;
                  return 0 === Ck ? null : (0, dk.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Wk.jb[ek]
                    },
                    children: ek
                  }, ek)
                }))]
              }), (0, dk.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, dk.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: Gk("enchantments:odds")
                }), Object.entries(kk.possibilities).map((kk => {
                  let [ek, Ck] = kk;
                  return 0 === Ck ? null : (0, dk.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Wk.jb[ek]
                    },
                    children: [Ck > 0 && Ck < .1 ? "<0.1" : Ck.toFixed(0 < Ck && Ck < .95 ? 1 : 0), "%"]
                  }, ek)
                }))]
              })]
            })]
          }) : !1 === (null === Vk || void 0 === Vk ? void 0 : Vk.isEnchantable) ? (0, dk.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Gk("enchantments:notEnchantable")
          }) : (0, dk.jsx)("h1", {
            className: "EnchantmentLevels",
            children: Gk("enchantments:enterItem")
          })
        }, Tk))
      }
      return (0, dk.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, dk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ik
        }), (0, dk.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, dk.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, dk.jsx)(ee, {
              idx: Ok,
              setHovered: kk => {
                null === Ck || void 0 === Ck || Ck(Ok)(kk)
              },
              pointerDown: Xk,
              pointerUp: Sk,
              draggedInfo: null,
              specialItemInfo: ek,
              variation: "Enchanting Table"
            }), Vk && Vk.possibleEnchantments.length > 0 && (0, dk.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, dk.jsx)("h2", {
                children: "Possible Perks:"
              }), Vk.possibleEnchantments.map((kk => (0, dk.jsxs)(Tk.Fragment, {
                children: [(0, dk.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, dk.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, dk.jsx)(Mk.d, {
                      itemName: `${kk} Enchantment`,
                      amount: 1
                    })
                  }), (0, dk.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: kk
                  })]
                }), (0, dk.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: Gk((0, RV.d)(kk).translationKey)
                })]
              }, kk)))]
            })]
          }), (0, dk.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Vk && Vk.isAlreadyEnchanted && (0, dk.jsx)(nS.e, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: Gk("enchantments:alreadyEnchanted")
            }), xk]
          })]
        })]
      })
    }
    var nV = Ck(43160);

    function fV(kk) {
      var ek;
      let {
        specialItemInfo: Ck,
        setSpecialItemInfo: Xk,
        setHovered: Sk,
        pointerDown: wk,
        pointerUp: ik
      } = kk;
      const {
        t: Gk
      } = (0, Rk.D)(), Vk = (0, mk.h)("inventory", (kk => kk.freeSlots)), [Yk, uk] = (0, Tk.useState)(null);
      (0, Tk.useEffect)((() => {
        if (Ck) {
          const kk = (0, nV.b)(Ck.name, Ck.amount);
          uk({
            salvageable: !!kk,
            produces: kk
          })
        } else uk(null)
      }), [Ck, null === Ck || void 0 === Ck ? void 0 : Ck.name, null === Ck || void 0 === Ck ? void 0 : Ck.amount]);
      const Kk = !!Ck && !(null === Yk || void 0 === Yk || !Yk.salvageable) && !(null !== (ek = Yk.produces) && void 0 !== ek && ek.some((kk => {
        let {
          amt: ek
        } = kk;
        return ek < 1
      })));
      return (0, dk.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, dk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Gk("item:salvagingTable")
        }), (0, dk.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, dk.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, dk.jsx)(ee, {
              idx: Ok,
              setHovered: kk => {
                null === Sk || void 0 === Sk || Sk(Ok)(kk)
              },
              pointerDown: wk,
              pointerUp: ik,
              draggedInfo: null,
              specialItemInfo: Ck,
              variation: "Salvaging Table"
            })
          }), (0, dk.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, dk.jsx)(ZS.d, {
              className: "SalvageButton",
              onClick: Kk ? () => {
                const {
                  idx: kk,
                  name: ek,
                  amount: Sk
                } = Ck;
                Qk.gameBridge.send("salvageItem", {
                  slot: kk,
                  name: ek,
                  amount: Sk
                }) && (uk(null), Xk(null))
              } : void 0,
              disabled: !Kk,
              children: Yk ? Yk.salvageable ? Yk.produces.some((kk => {
                let {
                  amt: ek
                } = kk;
                return ek < 1
              })) ? (0, dk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, dk.jsx)("div", {
                  className: "SalvageText Error",
                  children: Gk("salvagingTable:notEnoughResources")
                })
              }) : Vk < Yk.produces.length ? (0, dk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, dk.jsx)("div", {
                  className: "SalvageText Error",
                  children: Gk("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, dk.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, dk.jsx)("div", {
                  className: "SalvageText",
                  children: Gk("salvagingTable:salvage")
                }), (0, dk.jsx)("div", {
                  className: "SalvageIcons",
                  children: Yk.produces.map(((kk, ek) => {
                    let {
                      item: Ck,
                      amt: Xk
                    } = kk;
                    return (0, dk.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: Ck,
                        amount: Math.floor(Xk)
                      })
                    }, ek)
                  }))
                })]
              }) : (0, dk.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, dk.jsx)("div", {
                  className: "SalvageText Error",
                  children: Gk("salvagingTable:unsalvageable")
                })
              }) : (0, dk.jsx)(dk.Fragment, {})
            })
          })]
        })]
      })
    }
    var ZV = Ck(145),
      aV = Ck(10567),
      qV = Ck(6177),
      bV = Ck(2391),
      rV = Ck(13579),
      MV = Ck(2372);

    function jV(kk, ek) {
      const Ck = kk.map((kk => {
          let {
            items: ek
          } = kk;
          return function(kk) {
            return JSON.stringify([...new Set(kk)].sort())
          }(ek)
        })),
        Xk = new Map;
      for (const wk of Ck) {
        var Sk;
        Xk.set(wk, (null !== (Sk = Xk.get(wk)) && void 0 !== Sk ? Sk : 0) + 1)
      }
      const Tk = new Map;
      return kk.map(((kk, Sk) => {
        let {
          items: wk,
          amt: ik
        } = kk, Gk = 0;
        const Vk = [];
        for (const Ck of new Set(wk)) {
          const kk = ek(Ck);
          Gk += kk, kk > 0 && Vk.push(Ck)
        }
        0 === Vk.length && Vk.push(wk[0]);
        const Yk = Ck[Sk];
        let dk = Gk;
        if (Xk.get(Yk) > 1) {
          var uk;
          const kk = null !== (uk = Tk.get(Yk)) && void 0 !== uk ? uk : Gk;
          dk = Math.max(Math.min(ik, kk), 0), Tk.set(Yk, kk - dk)
        }
        return {
          shownItems: Vk,
          need: ik,
          have: dk,
          missing: Math.max(ik - dk, 0)
        }
      }))
    }

    function LV(kk, ek, Ck) {
      const Xk = kk.trim().toLowerCase();
      if ("" === Xk) return 0;
      let Sk = null;
      for (const Tk of ek) {
        const kk = Tk.toLowerCase().indexOf(Xk);
        if (0 === kk) return 0;
        kk > 0 && (Sk = 1)
      }
      if (null !== Sk) return Sk;
      for (const Tk of Ck)
        if (Tk.toLowerCase().includes(Xk)) return 2;
      return null
    }

    function zV(kk) {
      return kk.map((kk => {
        var ek;
        return kk ? {
          name: kk.name,
          amount: null !== (ek = kk.amount) && void 0 !== ek ? ek : 1
        } : null
      }))
    }

    function hV(kk) {
      return kk < 1e3 ? `${kk}` : kk < 1e4 ? Math.floor(kk / 100) / 10 + "k" : `${Math.floor(kk/1e3)}k`
    }
    var DV = Ck(43165),
      EV = Ck(5044);
    const sV = ZS.d,
      IV = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      tV = () => {
        const kk = (0, me.e)();
        return kk ? kk.getPadRepeatTiming(IV) : IV
      };

    function WV(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = (0, gk.x)(ek, kk);
      let wk = null === (Xk = ek[kk]) || void 0 === Xk ? void 0 : Xk.description;
      if (Ck && (null === (Sk = (0, DV.e)().get(kk)) || void 0 === Sk || !Sk.hideIngredients)) {
        wk ? (wk = (0, Wk.pb)(wk), wk.push({
          str: "\n"
        })) : wk = [], wk.push({
          str: "\n"
        }), wk.push({
          str: "Can be crafted from:\n"
        });
        for (const kk of Ck) "string" === typeof kk && (wk.push({
          icon: kk,
          style: {
            fontSize: "1.5em"
          }
        }), wk.push({
          str: " "
        }), wk.push(...(0, Wk.pb)((0, gk.x)(ek, kk))), wk.push({
          str: "\n"
        }))
      }
      return {
        name: Tk,
        desc: wk
      }
    }

    function HV(kk) {
      let {
        name: ek,
        eG: Ck
      } = kk;
      return `${ek}_${Ck}`
    }

    function vV(kk) {
      var ek;
      let {
        onClick: Ck,
        itemName: Xk,
        recipeId: Sk,
        isSelected: wk,
        haveIngredients: Gk,
        craftable: Vk,
        setHovered: uk,
        padActions: Kk,
        marked: Qk,
        lock: Jk,
        itemInfo: Pk
      } = kk;
      const xk = (0, Tk.useRef)(null);
      return (0, rV.c)(xk, {
        press: kk => !Gk || "secondary" === kk && !Vk ? (Kk.refuse(), !1) : "primary" === kk ? (Kk.choose(), !0) : Kk.craft(),
        release: Kk.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, dk.jsxs)("div", {
        ref: xk,
        className: ik()("InvenItem", {
          CraftableItemNotEnoughIngredients: !Gk && !Jk,
          CraftableItemMarked: Qk,
          CraftableItemLocked: void 0 !== Jk,
          CraftableItemLockedFar: (null !== (ek = null === Jk || void 0 === Jk ? void 0 : Jk.stepsAway) && void 0 !== ek ? ek : 1) > 1
        }),
        "data-recipe-key": Sk,
        "data-click-sound": "on",
        "data-pad-inventory-default": wk ? "" : void 0,
        onClick: Ck,
        style: {
          cursor: wk ? null : "pointer"
        },
        onPointerEnter: kk => {
          null === uk || void 0 === uk || uk(!0, WV(Xk, Pk)), !wk && (0, MV.s)(kk.nativeEvent) && (0, Xe.f)() && Ck()
        },
        onPointerLeave: () => {
          null === uk || void 0 === uk || uk(!1)
        },
        children: [(0, dk.jsx)(Mk.d, {
          itemName: Xk,
          amount: 1
        }), Qk && (0, dk.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Jk && (0, dk.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, dk.jsx)(Lk.c, {
            name: "lock"
          }), (0, dk.jsx)(Yk.c, {
            text: Jk.tag
          })]
        })]
      })
    }

    function mV(kk) {
      let {
        idx: ek,
        status: Ck,
        shownItem: Xk,
        dim: Sk,
        onHoverStart: wk,
        onHoverEnd: Gk,
        onPadBack: Vk
      } = kk;
      const Yk = (0, Tk.useRef)(null);
      (0, rV.c)(Yk, {
        press: () => !1,
        back: Vk,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const uk = Ck.need > 0 ? Math.min(Ck.have / Ck.need, 1) : 1;
      return (0, dk.jsxs)("div", {
        ref: Yk,
        className: ik()("CupTile", {
          Short: Ck.missing > 0
        }),
        style: {
          width: Sk,
          height: Sk
        },
        "data-craft-ingredient": ek,
        onPointerEnter: wk,
        onPointerLeave: Gk,
        children: [(0, dk.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${uk})`
          }
        }), (0, dk.jsx)(Mk.d, {
          itemName: Xk,
          amount: 0
        }), (0, dk.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [hV(Ck.have), "/", hV(Ck.need)]
        })]
      })
    }

    function OV(kk) {
      var ek, Ck, Xk, Sk, wk;
      let {
        show: Gk,
        recipeItem: {
          name: Vk,
          eG: uk,
          requires: Kk,
          produces: Jk,
          haveIngredients: Pk
        },
        detail: xk,
        onCraft: ck,
        setHovered: Ak,
        craftButtonRef: yk,
        onPadBack: Uk,
        showPadShortcut: lk,
        refusedCount: pk,
        lock: nk,
        itemInfo: fk
      } = kk;
      const {
        t: Zk
      } = (0, Rk.D)(), ak = null !== xk && !xk.roomForOne, qk = null !== (ek = null === xk || void 0 === xk ? void 0 : xk.craftAllTimes) && void 0 !== ek ? ek : 0, bk = jV(Kk, (kk => {
        var ek;
        return null !== (ek = null === xk || void 0 === xk ? void 0 : xk.amounts[kk]) && void 0 !== ek ? ek : 0
      }));
      let rk = "4rem",
        jk = 4;
      3 === Kk.length || 4 === Kk.length ? rk = "3.75rem" : Kk.length >= 5 && (rk = "3rem"), 4 === Kk.length ? jk = 2 : Kk.length <= 6 && (jk = 3);
      const Lk = `calc(${jk} * ${rk} + ${jk-1} * 0.4rem + 1px)`,
        zk = (0, Tk.useRef)(null),
        hk = (0, Tk.useRef)(null);
      (0, Tk.useLayoutEffect)((() => {
        zk.current.scrollTop = 0
      }), [Vk, uk]);
      const Dk = (0, Tk.useRef)(pk);
      (0, Tk.useEffect)((() => {
        if (pk === Dk.current) return;
        Dk.current = pk;
        const kk = (0, EV.b)() ? [{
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
        for (const Xk of null !== (ek = null === (Ck = zk.current) || void 0 === Ck ? void 0 : Ck.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== ek ? ek : []) {
          var ek, Ck;
          Xk.animate(kk, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [pk]);
      const Ek = (kk, ek, Ck) => {
          var Xk;
          if ((0, DV.e)().has(Vk)) return void(Ck && clearInterval(sk.current));
          const Sk = null !== (Xk = null === xk || void 0 === xk ? void 0 : xk.resultStackable) && void 0 !== Xk && Xk,
            Tk = zV(Qk.gameBridge.latest("inventory").player),
            {
              CG: wk,
              ti: ik,
              amountAddedToSlot: Gk
            } = Qk.gameBridge.send("craftRecipe", {
              name: Vk,
              eG: uk,
              times: ek || kk && Sk ? null : 1
            });
          if (wk > 0) {
            const ek = [],
              Xk = new Set(Kk.flatMap((kk => {
                let {
                  items: ek
                } = kk;
                return ek
              }))),
              wk = function(kk, ek, Ck) {
                const Xk = [];
                for (let Sk = 0; Sk < kk.length; Sk++) {
                  const Tk = kk[Sk];
                  if (!Tk || !Ck.has(Tk.name)) continue;
                  const wk = ek[Sk],
                    ik = (null === wk || void 0 === wk ? void 0 : wk.name) === Tk.name ? wk.amount : 0;
                  ik < Tk.amount && Xk.push({
                    idx: Sk,
                    itemName: Tk.name,
                    amount: Tk.amount - ik
                  })
                }
                return Xk
              }(Tk, zV(Qk.gameBridge.latest("inventory").player), Xk).slice(0, 12),
              dk = Ck ? 0 : Math.min(50, 400 / wk.length),
              uk = Ck ? 220 : 320;
            for (const kk of wk) {
              var Yk;
              const Ck = Kk.findIndex((ek => {
                  let {
                    items: Ck
                  } = ek;
                  return Ck.includes(kk.itemName)
                })),
                Xk = null === (Yk = zk.current) || void 0 === Yk ? void 0 : Yk.querySelector(`[data-craft-ingredient="${Ck}"]`),
                Sk = (0, gk.f)(kk.idx);
              Xk && Sk && ek.push({
                kind: "ingredient",
                itemName: kk.itemName,
                amount: kk.amount,
                ti: kk.idx,
                from: Sk,
                to: (0, gk.f)(Xk),
                delayMs: Math.round(ek.length * dk),
                durationMs: uk
              })
            }
            let Jk;
            if (null !== ik && Gk > 0 && hk.current) {
              const kk = ek.length > 0 ? ek[ek.length - 1].delayMs + .6 * uk : 0;
              Jk = {
                itemName: Vk,
                amount: Gk,
                ti: ik,
                from: (0, gk.f)(hk.current),
                delayMs: Math.round(kk)
              }
            }
            ck(Jk, kk && !Sk ? ik : null, ek), oV.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        sk = (0, Tk.useRef)(null);
      (0, Tk.useEffect)((() => () => {
        clearInterval(sk.current)
      }), []);
      const Ik = (kk, ek) => {
          Ek(kk, !1, !1), clearInterval(sk.current), ek && (sk.current = setTimeout((() => {
            sk.current = setInterval((() => {
              Ek(kk, !1, !0)
            }), ek.intervalMs)
          }), ek.initialDelayMs))
        },
        tk = () => {
          clearInterval(sk.current)
        },
        Wk = !Pk || ak || Boolean(nk),
        Hk = (0, Tk.useRef)(null),
        vk = null !== (Ck = null === (Xk = (0, YC.e)()) || void 0 === Xk ? void 0 : Xk.hideButtonHints) && void 0 !== Ck && Ck,
        mk = null !== (Sk = null === (wk = (0, me.e)()) || void 0 === wk ? void 0 : wk.getBoundButton("inventorySecondary")) && void 0 !== Sk ? Sk : null,
        Ok = () => !Wk && (Ek(!1, !0, !1), !0);
      (0, rV.c)(yk, {
        press: kk => "secondary" === kk ? Ok() : !Wk && (Ik(!1, tV()), !0),
        release: tk,
        back: Uk,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, rV.c)(Hk, {
        press: Ok,
        back: Uk,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [Nk, Bk] = (0, Tk.useState)(0), [Fk, ke] = (0, Tk.useState)(null);
      (0, Tk.useEffect)((() => {
        if (!0 === Gk) {
          Bk(0);
          const kk = setInterval((() => {
            Bk((kk => kk + 1))
          }), 1e3);
          return () => {
            clearInterval(kk)
          }
        }
        return () => {}
      }), [Gk]);
      const ee = null === xk || void 0 === xk ? void 0 : xk.ingredientsCraftedFrom,
        Ce = (0, Tk.useRef)(Ak);
      (0, Tk.useEffect)((() => {
        Ce.current = Ak
      }), [Ak]);
      const Xe = !(null === nk || void 0 === nk || !nk.hideIngredients);
      (0, Tk.useEffect)((() => {
        var kk, ek;
        if (!Fk) return;
        if (Xe) return ke(null), void(null === (ek = Ce.current) || void 0 === ek || ek.call(Ce, !1));
        const Ck = Fk[Nk % Fk.length];
        null === (kk = Ce.current) || void 0 === kk || kk.call(Ce, !0, WV(Ck, fk, null === ee || void 0 === ee ? void 0 : ee[Ck]))
      }), [Fk, Nk, fk, ee, Xe]);
      const Se = !!nk,
        oe = (0, Tk.useRef)(!1);
      (0, Tk.useEffect)((() => {
        var kk;
        Se && (clearInterval(sk.current), Xe && oe.current && (oe.current = !1, null === (kk = Ce.current) || void 0 === kk || kk.call(Ce, !1)))
      }), [Se, Xe]);
      const Te = (0, gk.x)(fk, Vk);
      return (0, dk.jsxs)("div", {
        ref: zk,
        className: "CraftableInfo SmallTextBold",
        children: [(0, dk.jsx)("div", {
          className: "CraftableHeader",
          children: (0, dk.jsx)(Yk.c, {
            text: Te
          })
        }), !Xe && (0, dk.jsx)("div", {
          className: ik()("CraftableIngredients", {
            Compact: Kk.length >= 5
          }),
          style: {
            maxWidth: Lk
          },
          children: bk.map(((kk, ek) => {
            const Ck = kk.shownItems[Nk % kk.shownItems.length];
            return (0, dk.jsx)(mV, {
              idx: ek,
              status: kk,
              shownItem: Ck,
              dim: rk,
              onHoverStart: () => {
                ke(kk.shownItems)
              },
              onHoverEnd: () => {
                ke(null), null === Ak || void 0 === Ak || Ak(!1)
              },
              onPadBack: Uk
            }, ek)
          }))
        }), nk && (0, dk.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, dk.jsx)(Yk.c, {
            text: nk.reason
          })
        }), !nk && (!Pk || ak) && (0, dk.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!Pk && "Missing ingredients", (0, dk.jsx)("br", {}), ak && "Inventory is full"]
        }), !Xe && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsxs)(sV, {
            ref: yk,
            className: "DoCraftButton",
            clickSound: "off",
            onPointerDown: kk => {
              Ik((0, gk.z)(kk), (0, MV.s)(kk.nativeEvent) ? tV() : IV)
            },
            onPointerUp: tk,
            onPointerLeave: tk,
            disabled: Wk,
            children: [lk && mk && !Wk && !vk && (0, dk.jsx)(VC.b, {
              className: "CraftShortcutGlyph",
              glyph: mk
            }), (0, dk.jsx)("div", {
              ref: hk,
              className: "DoCraftItem",
              onPointerEnter: () => {
                oe.current = !0, null === Ak || void 0 === Ak || Ak(!0, WV(Vk, fk))
              },
              onPointerLeave: () => {
                oe.current = !1, null === Ak || void 0 === Ak || Ak(!1)
              },
              children: (0, dk.jsx)(Mk.d, {
                itemName: Vk,
                amount: Jk
              })
            })]
          }), (0, dk.jsxs)(sV, {
            ref: Hk,
            className: "DoCraftAllButton",
            clickSound: "off",
            onPointerDown: kk => {
              Ek((0, gk.z)(kk), !0, !1)
            },
            disabled: Wk,
            children: [(0, dk.jsx)("span", {
              className: "CraftAllLabel",
              children: Zk("general:craftAll")
            }), qk > 0 && (0, dk.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", hV(qk)]
            })]
          })]
        })]
      })
    }

    function gV(kk) {
      let {
        selectedIdx: ek,
        hidden: Ck
      } = kk;
      const Xk = (0, Nk.y)(),
        Sk = (0, Tk.useRef)(null);
      return (0, Tk.useLayoutEffect)((() => {
        const kk = Sk.current,
          Xk = null === kk || void 0 === kk ? void 0 : kk.parentElement;
        if (!Xk || !kk) return;
        const Tk = Xk.querySelector(".CraftableItems");
        Ck && (kk.style.opacity = "0");
        const wk = new ResizeObserver((() => {
            var Sk, wk;
            if (Ck) return void(kk.style.opacity = "0");
            const ik = null === Tk || void 0 === Tk ? void 0 : Tk.children[ek],
              Gk = null === (Sk = null !== (wk = null === ik || void 0 === ik ? void 0 : ik.querySelector(".InvenItem")) && void 0 !== wk ? wk : ik) || void 0 === Sk ? void 0 : Sk.getBoundingClientRect();
            if (!Gk || 0 === Gk.width) return void(kk.style.opacity = "0");
            const Vk = Xk.getBoundingClientRect();
            kk.style.opacity = "1", kk.style.width = `${Gk.width}px`, kk.style.height = `${Gk.height}px`, kk.style.transform = `translate(${Gk.left-Vk.left+Xk.scrollLeft}px, ${Gk.top-Vk.top+Xk.scrollTop}px)`
          })),
          ik = new MutationObserver((() => {
            wk.unobserve(Xk), wk.observe(Xk)
          }));
        return wk.observe(Xk), Tk && (ik.observe(Tk, {
          childList: !0,
          subtree: !0
        }), wk.observe(Tk)), () => {
          ik.disconnect(), wk.disconnect()
        }
      }), [ek, Ck]), (0, dk.jsx)("div", {
        ref: Sk,
        className: ik()("SelectionReticle", {
          Secondary: Xk
        })
      })
    }

    function NV(kk, ek, Ck) {
      return kk ? (0, ZV.e)(aV.h, kk) ? BV(kk, ek, Ck) : kk : Ck("classicGame:handCrafting")
    }

    function BV(kk, ek, Ck) {
      var Xk;
      const Sk = null === (Xk = ek[kk]) || void 0 === Xk ? void 0 : Xk.displayName;
      if ("string" === typeof Sk) return Ck(Sk);
      const Tk = Qk.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Sk) ? Sk.map((kk => {
        if ("string" === typeof kk) return kk;
        if ("translationKey" in kk) return Ck(kk.translationKey, (0, Rk.s)(kk.params, Tk));
        if ("str" in kk) {
          if ("string" === typeof kk.str) return kk.str;
          if ("translationKey" in kk.str) return Ck(kk.str.translationKey, (0, Rk.s)(kk.str.params, Tk))
        }
        return ""
      })).join("") : Sk && "translationKey" in Sk ? Ck(Sk.translationKey, (0, Rk.s)(Sk.params, Tk)) : kk
    }

    function FV(kk, ek) {
      return kk === ek || null !== kk && null !== ek && kk.name === ek.name && kk.eG === ek.eG
    }

    function kY(kk) {
      var ek, Ck, Xk;
      let {
        show: Sk,
        onCraft: wk,
        dispatchSelectedCraftable: ik,
        selectedCraftable: Gk,
        craftingStation: Vk,
        setHovered: Yk
      } = kk;
      const {
        t: uk
      } = (0, Rk.D)(), [Kk, Jk] = (0, Tk.useState)(""), [Pk, xk] = (0, Tk.useState)(0);
      (0, Tk.useEffect)((() => {
        Sk || (Jk(""), xk((kk => kk + 1)))
      }), [Sk]);
      const [ck, Ak] = (0, Tk.useState)(Vk);
      ck !== Vk && (Ak(Vk), "" !== Kk && (Jk(""), xk((kk => kk + 1))));
      const yk = (0, Tk.useRef)(null),
        Uk = (0, Tk.useRef)(null),
        lk = (0, Xe.j)(),
        pk = lk.showing && "recipe" === lk.kind,
        [nk, fk] = (0, Tk.useState)(0),
        Zk = null !== Vk && void 0 !== Vk ? Vk : null,
        ak = (0, Tk.useRef)(null),
        qk = kk => {
          return !((ek = ak.current) === (Ck = kk) || null !== ek && null !== Ck && ek.station === Ck.station && FV(ek.recipe, Ck.recipe)) && (ak.current = kk, Qk.gameBridge.send("focusCrafting", kk), !0);
          var ek, Ck
        };
      qk(Sk ? {
        station: Zk,
        recipe: (null === (ek = ak.current) || void 0 === ek ? void 0 : ek.station) === Zk ? ak.current.recipe : null
      } : null);
      let bk = Qk.gameBridge.latest("crafting");
      const rk = (0, mk.i)("itemInfo"),
        Mk = "" !== Kk.trim(),
        jk = (0, DV.C)(),
        Lk = (0, DV.A)(),
        zk = (0, DV.E)(),
        hk = function(kk, ek) {
          const [Ck, Xk] = (0, Tk.useState)(!1);
          (0, Tk.useEffect)((() => {
            if (!kk) return void Xk(!1);
            const ek = setTimeout((() => {
              Xk(!0)
            }), 0);
            return () => {
              clearTimeout(ek)
            }
          }), [kk]);
          const Sk = kk && Ck,
            wk = (0, Tk.useRef)({
              station: ek,
              at: new Map
            });
          return (wk.current.station !== ek || !Sk && wk.current.at.size > 0) && (wk.current = {
            station: ek,
            at: new Map
          }), Sk ? wk.current.at : null
        }(Sk, Vk);
      let Dk = bk.recipes.filter((kk => {
        let {
          listed: ek
        } = kk;
        return ek
      }));
      if (Mk) {
        const kk = [];
        for (const ek of bk.recipes) {
          var Ek;
          const Ck = null !== (Ek = Lk.get(ek.name)) && void 0 !== Ek && Ek.hideIngredients ? [] : ek.requires.flatMap((kk => {
              let {
                items: ek
              } = kk;
              return ek.flatMap((kk => [kk, BV(kk, rk, uk)]))
            })),
            Xk = LV(Kk, [ek.name, BV(ek.name, rk, uk)], Ck);
          null !== Xk && kk.push({
            item: ek,
            rank: Xk
          })
        }
        kk.sort(((kk, ek) => kk.rank - ek.rank)), Dk = kk.map((kk => {
          let {
            item: ek
          } = kk;
          return ek
        }))
      } else {
        if (hk && hk.size > 0) {
          const kk = bk.recipes.filter((kk => !kk.listed && hk.has(HV(kk))));
          Dk = Dk.concat(kk)
        }
        Dk = (0, DV.g)(Dk, jk, Lk, zk), hk && (Dk = (0, DV.f)(Dk, hk, HV))
      }
      const sk = kk => Dk.find((ek => HV(ek) === kk)),
        Ik = `${Vk}|${Kk}`,
        [tk, Wk] = (0, Tk.useState)(null),
        Hk = (null === tk || void 0 === tk ? void 0 : tk.context) === Ik ? tk.key : null,
        vk = Gk ? HV(Gk) : null,
        Ok = null !== (Ck = null !== (Xk = sk(vk)) && void 0 !== Xk ? Xk : sk(Hk)) && void 0 !== Ck ? Ck : Dk[0],
        gk = Ok ? HV(Ok) : null,
        Nk = Ok ? {
          name: Ok.name,
          eG: Ok.eG
        } : null;
      Sk && qk({
        station: Zk,
        recipe: Nk
      }) && (bk = Qk.gameBridge.latest("crafting")), gk !== vk && gk !== Hk && Wk(gk ? {
        context: Ik,
        key: gk
      } : null), (0, Tk.useEffect)((() => () => {
        ak.current = null, Qk.gameBridge.send("focusCrafting", null)
      }), []);
      const Bk = FV(bk.detail, Nk) ? bk.detail : null,
        Fk = null !== Bk && !Bk.roomForOne,
        ke = Dk.findIndex((kk => HV(kk) === HV(Ok))),
        ee = () => Uk.current ? (0, rV.b)(Uk.current) : null,
        Ce = (0, Tk.useRef)(null),
        Se = (0, Tk.useRef)(0);
      Se.current++;
      const oe = Se.current;
      (0, Tk.useEffect)((() => {
        const kk = Ce.current;
        if (!kk || oe <= kk.afterRender) return;
        if (Ce.current = null, kk.key !== gk) return;
        const ek = ee();
        var Ck;
        null !== ek && void 0 !== ek && ek.press("primary") && !kk.held && (null === (Ck = ek.release) || void 0 === Ck || Ck.call(ek))
      }));
      const Te = kk => {
          const ek = {
            name: kk.name,
            eG: kk.eG
          };
          return {
            choose: () => {
              (0, pe.m)(), ik(ek), (0, CV.p)(Uk.current)
            },
            craft: () => {
              var kk, Ck;
              return ik(ek), HV(ek) !== HV(Ok) ? (Ce.current = {
                key: HV(ek),
                held: !0,
                afterRender: Se.current
              }, !0) : null !== (kk = null === (Ck = ee()) || void 0 === Ck ? void 0 : Ck.press("primary")) && void 0 !== kk && kk
            },
            stopCraft: () => {
              var kk, ek;
              Ce.current ? Ce.current.held = !1 : null === (kk = ee()) || void 0 === kk || null === (ek = kk.release) || void 0 === ek || ek.call(kk)
            },
            refuse: () => {
              HV(ek) !== HV(Ok) && ik(ek), fk((kk => kk + 1))
            }
          }
        },
        we = () => {
          var kk, ek, Ck;
          (0, CV.p)(null !== (kk = null === (ek = yk.current) || void 0 === ek || null === (Ck = ek.querySelector(".CraftableItems")) || void 0 === Ck ? void 0 : Ck.children[ke]) && void 0 !== kk ? kk : null)
        },
        ie = Dk.map(HV).join("|"),
        Ge = (0, Tk.useRef)(ie);
      return (0, Tk.useEffect)((() => {
        Ge.current !== ie && (Ge.current = ie, pk && ke >= 0 && (0, Xe.f)() && we())
      })), (0, dk.jsxs)("div", {
        className: "Craftables",
        children: [(0, dk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: NV(Vk, rk, uk)
        }), (0, dk.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, dk.jsx)(bV.c, {
            className: "CraftingSearch",
            placeholderText: uk("general:searchRecipes"),
            defaultValue: Kk,
            maxLength: 100,
            onValueChange: kk => {
              Jk(kk)
            },
            blurOnEnter: !0
          }, Pk), 0 === Dk.length && Mk && (0, dk.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: uk("general:noRecipesMatchSearch")
          }), Dk.length > 0 && (0, dk.jsxs)(dk.Fragment, {
            children: [(0, dk.jsxs)("div", {
              ref: yk,
              className: "CraftablesLeftSide",
              children: [(0, dk.jsx)(qV.b, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(Dk.map((kk => {
                  let {
                    name: ek,
                    eG: Ck,
                    haveIngredients: Xk
                  } = kk;
                  return {
                    name: ek,
                    eG: Ck,
                    haveIngredients: Xk
                  }
                })))],
                observing: Sk,
                children: Dk.map((kk => {
                  const {
                    name: ek,
                    eG: Ck,
                    haveIngredients: Xk
                  } = kk, Sk = HV(kk);
                  return (0, dk.jsx)(vV, {
                    recipeId: Sk,
                    itemName: ek,
                    onClick: () => {
                      ik({
                        name: ek,
                        eG: Ck
                      })
                    },
                    isSelected: HV(Ok) === Sk,
                    haveIngredients: Xk,
                    craftable: Xk && !Lk.has(ek) && !(HV(Ok) === Sk && Fk),
                    setHovered: Yk,
                    padActions: Te(kk),
                    marked: jk.has(ek),
                    lock: Lk.get(ek),
                    itemInfo: rk
                  }, Sk)
                }))
              }), (0, dk.jsx)(gV, {
                selectedIdx: ke,
                hidden: pk && lk.steppingSlots
              })]
            }), (0, dk.jsx)(OV, {
              show: Sk,
              recipeItem: Ok,
              detail: Bk,
              onCraft: wk,
              setHovered: Yk,
              craftButtonRef: Uk,
              onPadBack: we,
              showPadShortcut: pk,
              refusedCount: nk,
              lock: Lk.get(Ok.name),
              itemInfo: rk
            })]
          })]
        })]
      })
    }
    const eY = "ScrollbarTouchStrip";

    function CY(kk) {
      let {
        scrollerRef: ek,
        panel: Ck,
        stopAt: Xk
      } = kk;
      const Sk = (0, Tk.useRef)(null);
      (0, Tk.useEffect)((() => {
        const kk = ek.current,
          Tk = Sk.current;
        if (!kk || !Tk) return;
        const wk = () => {
          var ek, Sk;
          const wk = kk.scrollHeight - kk.clientHeight > 1;
          Tk.style.display = wk ? "" : "none";
          const ik = wk && Tk.offsetParent ? function(kk, ek) {
            let Ck = 0,
              Xk = 0,
              Sk = kk;
            for (; Sk !== ek;) {
              Ck += Sk.offsetLeft, Xk += Sk.offsetTop;
              const kk = Sk.offsetParent;
              if (!kk) return null;
              kk !== ek && (Ck += kk.clientLeft, Xk += kk.clientTop), Sk = kk
            }
            return {
              x: Ck,
              y: Xk
            }
          }(kk, Tk.offsetParent) : null;
          if (!ik) return void(Tk.style.display = "none");
          const Gk = ik.x + kk.clientLeft + kk.clientWidth,
            Vk = ik.y + kk.clientTop;
          let Yk = 44;
          const dk = kk.getBoundingClientRect(),
            uk = kk.offsetWidth / Math.max(1, dk.width),
            Kk = dk.left + (kk.clientLeft + kk.clientWidth) / uk,
            Qk = null === Xk || void 0 === Xk || null === (ek = Xk()) || void 0 === ek ? void 0 : ek.getBoundingClientRect(),
            Jk = !!Qk && Qk.top < dk.bottom && Qk.bottom > dk.top && Qk.left >= Kk && Qk ? Qk.left : null === Ck || void 0 === Ck || null === (Sk = Ck()) || void 0 === Sk ? void 0 : Sk.getBoundingClientRect().right;
          void 0 !== Jk && (Yk = Math.max(0, Math.min(Yk, (Jk - Kk) * uk))), Tk.style.left = `${Gk}px`, Tk.style.top = `${Vk}px`, Tk.style.width = `${Yk}px`, Tk.style.height = `${kk.clientHeight}px`
        };
        wk(), window.addEventListener("resize", wk);
        const ik = new ResizeObserver(wk);
        ik.observe(kk);
        const Gk = () => {
          for (const ek of kk.children) ik.observe(ek)
        };
        Gk();
        const Vk = new MutationObserver((() => {
          Gk(), wk()
        }));
        Vk.observe(kk, {
          childList: !0
        });
        for (const ek of [Tk.parentElement, Tk.offsetParent, null === Ck || void 0 === Ck ? void 0 : Ck(), null === Xk || void 0 === Xk ? void 0 : Xk()]) ek && ik.observe(ek);
        return () => {
          window.removeEventListener("resize", wk), ik.disconnect(), Vk.disconnect()
        }
      }), [ek, Ck, Xk]);
      return (0, dk.jsx)("div", {
        ref: Sk,
        className: eY,
        onPointerDown: kk => {
          const Ck = ek.current,
            Xk = Sk.current;
          if (!Ck || !Xk) return;
          kk.preventDefault(), kk.stopPropagation();
          const Tk = Xk.getBoundingClientRect(),
            wk = Xk.offsetHeight / Math.max(1, Tk.height),
            ik = function(kk) {
              let {
                y: ek,
                clientHeight: Ck,
                scrollHeight: Xk,
                scrollTop: Sk
              } = kk;
              const Tk = Ck,
                wk = Math.max(1, Xk - Ck),
                ik = Math.min(Tk, Tk * Ck / Math.max(1, Xk)),
                Gk = (Tk - ik) * Math.min(wk, Math.max(0, Sk)) / wk,
                Vk = Math.max(0, (44 - ik) / 2);
              return ek >= Gk - Vk && ek <= Gk + ik + Vk ? {
                kind: "drag",
                scrollPerPixel: wk / Math.max(1, Tk - ik)
              } : {
                kind: "page",
                by: (ek < Gk ? -1 : 1) * Ck * .875
              }
            }({
              y: (kk.clientY - Tk.top) * wk,
              clientHeight: Ck.clientHeight,
              scrollHeight: Ck.scrollHeight,
              scrollTop: Ck.scrollTop
            });
          if ("page" === ik.kind) return void Ck.scrollBy({
            top: ik.by,
            behavior: "smooth"
          });
          Xk.setPointerCapture(kk.pointerId);
          const Gk = kk.pointerId,
            Vk = kk.clientY,
            Yk = Ck.scrollTop,
            dk = kk => {
              kk.pointerId === Gk && (Ck.scrollTop = Yk + (kk.clientY - Vk) * wk * ik.scrollPerPixel)
            },
            uk = kk => {
              kk.pointerId === Gk && (Xk.removeEventListener("pointermove", dk), Xk.removeEventListener("pointerup", uk), Xk.removeEventListener("pointercancel", uk))
            };
          Xk.addEventListener("pointermove", dk), Xk.addEventListener("pointerup", uk), Xk.addEventListener("pointercancel", uk)
        },
        onWheel: kk => {
          const Ck = ek.current;
          if (Ck) {
            const ek = kk.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 : kk.deltaMode === WheelEvent.DOM_DELTA_PAGE ? Ck.clientHeight : 1;
            Ck.scrollTop += kk.deltaY * ek
          }
        },
        onPointerUp: kk => kk.stopPropagation(),
        "aria-hidden": !0
      })
    }
    var XY = Ck(3075),
      SY = Ck(13559);
    class oY {
      constructor(kk, ek, Ck) {
        this.commit = kk, this.delayMs = ek, this.defers = Ck, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const kk = this.pending;
          null !== kk && (this.pending = null, this.commit(kk))
        }
      }
      type(kk) {
        this.pending = kk, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(kk) {
        var ek;
        return null !== (ek = this.pending) && void 0 !== ek ? ek : kk
      }
      isHeld() {
        return this.held
      }
      setHeld(kk) {
        this.held = kk, kk || this.flush()
      }
    }

    function TY(kk, ek) {
      for (let Ck = kk.indexOf(ek); - 1 !== Ck; Ck = kk.indexOf(ek, Ck + 1))
        if (0 === Ck || !/[\p{L}\p{N}]/u.test(kk[Ck - 1])) return !0;
      return !1
    }
    const wY = () => document.querySelector(".Inventory .InvenBodyRight"),
      iY = () => document.querySelector(".Inventory .InvenLeftSide");

    function GY(kk) {
      return null === kk ? "creativeInventory:all" : `creativeInventory:${kk}`
    }

    function VY(kk) {
      let {
        category: ek
      } = kk;
      return null === ek ? (0, dk.jsx)(Lk.c, {
        name: "layer-group"
      }) : (0, dk.jsx)(Mk.d, {
        itemName: PT.creativeItemCategoryIcons[ek],
        amount: 0
      })
    }

    function YY(kk) {
      let {
        labelKey: ek,
        isSelected: Ck,
        onSelect: Xk,
        setHovered: Sk,
        children: Tk
      } = kk;
      return (0, dk.jsx)("div", {
        className: ik()("CreativeCategoryTab", {
          Selected: Ck
        }),
        "data-click-sound": "on",
        onClick: Xk,
        onPointerEnter: kk => {
          (0, gk.t)(kk) || Sk(!0, {
            name: {
              translationKey: ek
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Sk(!1)
        },
        children: Tk
      })
    }

    function dY(kk) {
      let {
        categories: ek,
        selectedCategory: Ck,
        onSelect: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Rk.D)(), [wk, Gk] = (0, Tk.useState)(!1), Vk = (0, Tk.useRef)(null), Yk = (0, Tk.useCallback)((() => {
        Gk(!1)
      }), []);
      return (0, XY.e)(Vk, Yk), (0, dk.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Vk,
        children: [(0, dk.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          "data-click-sound": "on",
          onClick: () => {
            Gk(!wk)
          },
          children: [(0, dk.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, dk.jsx)(VY, {
              category: Ck
            })
          }), (0, dk.jsx)("span", {
            children: Sk(GY(Ck))
          }), (0, dk.jsx)(Lk.c, {
            name: wk ? "caret-up" : "caret-down"
          })]
        }), wk && (0, dk.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: ek.map((kk => (0, dk.jsxs)("div", {
            className: ik()("CreativeCategoryDropdownOption", {
              Selected: Ck === kk
            }),
            "data-click-sound": "on",
            onClick: () => {
              Xk(kk), Gk(!1)
            },
            children: [(0, dk.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, dk.jsx)(VY, {
                category: kk
              })
            }), (0, dk.jsx)("span", {
              children: Sk(GY(kk))
            })]
          }, null !== kk && void 0 !== kk ? kk : "all")))
        })]
      })
    }
    const uY = (0, Tk.memo)((function(kk) {
      let {
        creativeScrollDiv: ek,
        playerInvenNumSlots: Ck,
        getSetHoveringForIdx: Xk,
        getPointerDownForIdx: Sk,
        getPointerUpForIdx: wk,
        creativeSearchVal: Gk,
        setCreativeSearchVal: Yk,
        creativeCategory: uk,
        setCreativeCategory: Kk,
        show: Jk
      } = kk;
      const {
        t: Pk
      } = (0, Rk.D)(), xk = (0, mk.i)("creativeVisibility"), {
        userContext: ck
      } = (0, HS.b)(), Uk = (0, yk.i)("canUseDevCreativeItems"), lk = ck.playerHasRank("developer") || !!Uk, pk = (0, Tk.useMemo)((() => QY("", xk, lk)), [xk, lk]);
      (0, Tk.useEffect)((() => {
        const kk = (0, PT.creativeItemIds)();
        Qk.gameBridge.send("prewarmCreativeIcons", pk.filter((ek => !(0, PT.showOnlyInCreativeCategory)(kk[ek]))).slice(0, 63).map((ek => String(kk[ek]))))
      }), [pk]);
      const nk = (0, Tk.useMemo)((() => {
          const kk = (0, PT.creativeItemIds)(),
            ek = new Set(pk.map((ek => (0, PT.creativeCategoryOf)(kk[ek]))));
          return PT.creativeItemCategories.filter((kk => ek.has(kk)))
        }), [pk]),
        fk = null !== uk && nk.includes(uk) ? uk : null,
        Zk = (0, Tk.useMemo)((() => "" === Gk ? pk : QY(Gk, xk, lk)), [pk, Gk, xk, lk]),
        ak = (0, Tk.useMemo)((() => {
          const kk = (0, PT.creativeItemIds)();
          if (null !== fk) {
            const ek = Zk.filter((ek => (0, PT.creativeCategoryOf)(kk[ek]) === fk));
            return "" !== Gk ? ek : (0, PT.orderCreativeTabIdxs)(ek)
          }
          return "" === Gk ? Zk.filter((ek => !(0, PT.showOnlyInCreativeCategory)(kk[ek]))) : Zk
        }), [Zk, fk, Gk]),
        qk = Xk();

      function bk(kk) {
        Kk(kk), ek.current.scrollTop = 0
      }
      const rk = [null, ...nk],
        {
          isTouchScreen: Mk
        } = (0, Ak.r)(["isTouchScreen"]),
        jk = !Mk,
        zk = (0, Tk.useRef)(null),
        [hk, Dk] = (0, Tk.useState)(0);
      (0, Tk.useEffect)((() => {
        const kk = zk.current;
        if (!kk) return;
        const ek = new ResizeObserver((kk => {
          Dk(kk[0].contentRect.height)
        }));
        return ek.observe(kk), () => {
          ek.disconnect()
        }
      }), [jk]);
      const Ek = (0, Tk.useRef)(null),
        sk = (0, Tk.useCallback)((function kk() {
          "up" === Ek.current ? ek.current.scrollTop -= 10 : "down" === Ek.current && (ek.current.scrollTop += 10), Ek.current && requestAnimationFrame(kk)
        }), [ek]),
        Ik = (0, Tk.useCallback)((function(kk) {
          Ek.current || (Ek.current = kk, sk())
        }), [sk]);

      function tk() {
        Ek.current = null
      }
      const Wk = (0, Tk.useRef)({
        creativeSearchVal: Gk,
        setCreativeSearchVal: Yk
      });
      Wk.current = {
        creativeSearchVal: Gk,
        setCreativeSearchVal: Yk
      };
      const [Hk] = (0, Tk.useState)((() => new oY((kk => {
        Wk.current.setCreativeSearchVal(kk)
      }), 250, Nk.m))), vk = kk => {
        var Ck;
        null === (Ck = ek.current) || void 0 === Ck || Ck.classList.toggle("CreativeItemSlotsStale", kk)
      };
      (0, Vk.h)(SY.b, (kk => {
        Hk.setHeld(kk), kk || vk(!1)
      })), (0, Tk.useEffect)((() => Hk.flush), [Hk]);
      const Ok = (0, dk.jsx)(bV.c, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Gk,
          maxLength: 1e4,
          onValueChange: (kk, ek) => {
            "" === Hk.getTyped(Wk.current.creativeSearchVal) && "" !== kk && Kk(null), Hk.type(kk), vk(Hk.isHeld())
          },
          onEnter: Hk.flush,
          blurOnEnter: !0
        }),
        gk = (0, dk.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Mk && (0, dk.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, dk.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                (0, pe.m)(), Ik("up")
              },
              onPointerLeave: tk,
              onPointerUp: tk,
              children: (0, dk.jsx)(Lk.c, {
                name: "arrow-up"
              })
            }), (0, dk.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                (0, pe.m)(), Ik("down")
              },
              onPointerLeave: tk,
              onPointerUp: tk,
              children: (0, dk.jsx)(Lk.c, {
                name: "arrow-up"
              })
            })]
          }), (0, dk.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: ek,
            children: [0 === ak.length && "" !== Gk && (0, dk.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: Pk("general:noResults")
            }), (0, dk.jsx)(qV.b, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Gk, fk],
              observerRoot: "CreativeItemSlots",
              observing: Jk,
              children: ak.map((kk => {
                const ek = Ck + kk;
                return (0, dk.jsx)(ee, {
                  idx: ek,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: Xk(ek),
                  pointerDown: Sk(ek),
                  pointerUp: wk(ek)
                }, ek)
              }))
            })]
          }), Mk && (0, dk.jsx)(CY, {
            scrollerRef: ek,
            panel: iY,
            stopAt: wY
          })]
        });
      return (0, dk.jsxs)("div", {
        className: ik()("CreativeItemSlotsWrapper", jk ? "WithRail" : "WithDropdown"),
        children: [jk && (0, dk.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: zk,
          style: {
            "--rail-height": hk > 0 ? `${hk}px` : void 0,
            "--tab-rows": Math.ceil(rk.length / 2)
          },
          children: rk.map((kk => (0, dk.jsx)(YY, {
            labelKey: GY(kk),
            isSelected: fk === kk,
            onSelect: () => {
              bk(kk)
            },
            setHovered: qk,
            children: (0, dk.jsx)(VY, {
              category: kk
            })
          }, null !== kk && void 0 !== kk ? kk : "all")))
        }), (0, dk.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, dk.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [Ok, !jk && (0, dk.jsx)(dY, {
              categories: rk,
              selectedCategory: fk,
              onSelect: bk
            })]
          }), gk]
        })]
      })
    }));

    function KY(kk) {
      var ek;
      return null !== (ek = (0, JT.g)(kk)) && void 0 !== ek ? ek : ""
    }

    function QY(kk, ek, Ck) {
      let {
        publicLobby: Xk,
        shownInGame: Sk
      } = ek;
      const Tk = kk.toLowerCase(),
        wk = (0, PT.creativeItemIds)(),
        ik = kk => {
          var ek;
          const Tk = wk[kk];
          return !(0, PT.itemIsDisabled)(Tk, Xk, null === (ek = Sk[KY(Tk)]) || void 0 === ek || ek, Ck)
        };
      if ("" === Tk) return wk.map(((kk, ek) => ek)).filter((kk => !(0, PT.showOnlyInCreativeSearch)(wk[kk]))).filter(ik);
      const Gk = function(kk, ek) {
        const Ck = [],
          Xk = [],
          Sk = [];
        for (const [Tk, wk] of kk.entries()) wk === ek ? Ck.push(Tk) : TY(wk, ek) ? Xk.push(Tk) : wk.includes(ek) && Sk.push(Tk);
        return [...Ck, ...Xk, ...Sk]
      }(wk.map((kk => KY(kk).toLowerCase())), Tk);
      for (const [Vk, Yk] of(0, PT.creativeAltNames)())
        for (const kk of Yk)
          if (kk.toLowerCase().includes(Tk)) {
            const kk = wk.indexOf(Vk);
            Gk.includes(kk) || Gk.push(kk)
          } return Gk.filter(ik)
    }
    var JY = Ck(40108);

    function PY(kk) {
      return kk > de.j
    }

    function xY(kk) {
      const ek = kk / 2,
        Ck = [];
      for (let Xk = 0; Xk < ek / 6; Xk++)
        for (let kk = 0; kk < 12; kk++) {
          const Sk = kk < 6 ? 0 : ek;
          Ck.push(Sk + 6 * Xk + kk % 6)
        }
      return Ck
    }

    function cY(kk) {
      let {
        numSlots: ek,
        renderSlot: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Rk.D)(), Sk = (0, Tk.useRef)(null);
      var wk;
      return wk = Sk, (0, Tk.useLayoutEffect)((() => {
        var kk;
        const ek = null === (kk = wk.current) || void 0 === kk ? void 0 : kk.closest(".InvenBody");
        if (!ek) return;
        const Ck = () => {
          ek.style.zoom = "";
          const kk = parseFloat(getComputedStyle(document.documentElement).fontSize),
            Ck = window.innerWidth - 2 * kk,
            Xk = ek.getBoundingClientRect().width;
          Xk > Ck && (ek.style.zoom = "" + Ck / Xk)
        };
        return Ck(), window.addEventListener("resize", Ck), () => {
          window.removeEventListener("resize", Ck), ek.style.zoom = ""
        }
      }), [wk]), (0, dk.jsxs)("div", {
        ref: Sk,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, dk.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Xk("doubleChest:title")
        }), (0, dk.jsx)("div", {
          className: "GridItemSlots",
          children: xY(ek).map((kk => Ck(kk)))
        })]
      })
    }

    function AY(kk) {
      let {
        CT: ek,
        initialPasskey: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Rk.D)(), [Sk, wk] = (0, Tk.useState)(Ck), [ik, Gk] = (0, Tk.useState)(Ck);
      (0, Tk.useEffect)((() => {
        wk(Ck), Gk(Ck)
      }), [...ek]);
      return (0, dk.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, dk.jsx)("div", {
          className: "SmallTextBold",
          children: Xk("ironChest:currentPasskey", {
            currentPasskey: Sk.join("")
          })
        }), (0, dk.jsx)(cV, {
          className: "IronChestPasskeyEditor",
          bi: ik,
          onPasskeyUpdated: Gk,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            Qk.gameBridge.send("changeIronChestPasskey", {
              pos: [...ek],
              bi: [...ik]
            }), wk([...ik])
          }
        })]
      })
    }

    function yY(kk, ek) {
      return "Iron" === kk.type && kk.ironChest.ownerDbId === ek
    }

    function UY(kk) {
      let {
        variation: ek,
        canCraft: Ck,
        show: Xk,
        creativeMounted: Sk,
        specialItemRef: Tk,
        draggedInfo: wk,
        getSetHovering: Gk,
        getPointerDownForIdx: Vk,
        getPointerUpForIdx: Yk,
        enchantingTablePosition: uk,
        enchantingTableBlockName: Kk,
        selectedCraftable: Qk,
        dispatchSelectedCraftable: Jk,
        creativeScrollDiv: Pk,
        creativeSearchVal: xk,
        setCreativeSearchVal: ck,
        creativeCategory: Ak,
        setCreativeCategory: yk,
        onCraft: Uk
      } = kk;
      const {
        userContext: lk
      } = (0, HS.b)(), {
        t: pk
      } = (0, Rk.D)(), nk = (0, mk.h)("inventory", (kk => kk.chest)), fk = (0, mk.h)("inventory", (kk => kk.player.length)), Zk = (0, mk.h)("inventory", (kk => kk.creative));
      if (0 === fk) return null;
      let ak, qk;
      const bk = kk => {
          const ek = fk + kk;
          return (0, dk.jsx)(ee, {
            idx: ek,
            draggedInfo: wk,
            specialItemInfo: Tk.current,
            setHovered: Gk(ek),
            pointerDown: Vk(ek),
            pointerUp: Yk(ek)
          }, ek)
        },
        rk = nk ? (0, JY.b)(nk.type) : null;
      if (rk) ak = ik()("InvenLeftSideChestCustom", rk.className), qk = (0, dk.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: rk.render({
          CT: nk.pos,
          renderSlot: bk
        })
      });
      else if (nk) {
        const kk = nk.pos,
          ek = "Iron" === nk.type || "Moonstone" === nk.type ? nk.type : "Standard";
        ak = `InvenLeftSideChest${ek}`;
        const Ck = PY(nk.numSlots);
        qk = (0, dk.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [yY(nk, lk.whamm) && (0, dk.jsx)(AY, {
            CT: kk,
            initialPasskey: nk.ironChest.bi
          }), Ck && (0, dk.jsx)(cY, {
            numSlots: nk.numSlots,
            renderSlot: bk
          }), !Ck && (0, dk.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, dk.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: pk("Moonstone" === ek ? "item:moonstoneChest" : "Iron" === ek ? "item:ironChest" : "item:chest")
            }), (0, dk.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(nk.numSlots).fill(0).map(((kk, ek) => bk(ek)))
            })]
          })]
        })
      } else if (!Zk || ek && Ck)
        if (Ck && "Enchanting Table" === ek) ak = `InvenLeftSide${(null!==Kk&&void 0!==Kk?Kk:"").replace(/ /gi,"")}`, qk = (0, dk.jsx)(pV, {
          specialItemInfo: Tk.current,
          setHovered: Gk,
          pointerDown: Vk(Ok),
          pointerUp: Yk(Ok),
          enchantingTablePosition: uk,
          enchantingTableBlockName: Kk
        });
        else if (Ck && "Salvaging Table" === ek) ak = "InvenLeftSideSalvagingTable", qk = (0, dk.jsx)(fV, {
        specialItemInfo: Tk.current,
        setSpecialItemInfo: kk => {
          Tk.current = kk
        },
        setHovered: Gk,
        pointerDown: Vk(Ok),
        pointerUp: Yk(Ok)
      });
      else {
        if (!Ck) return null;
        ak = `InvenLeftSide${(null!==ek&&void 0!==ek?ek:"HandCrafting").replace(/ /gi,"")}`, qk = (0, dk.jsx)(kY, {
          show: Xk,
          onCraft: Uk,
          craftingStation: ek,
          selectedCraftable: Qk,
          dispatchSelectedCraftable: Jk,
          setHovered: Gk()
        })
      } else ak = "InvenLeftSideCreative", qk = Sk ? (0, dk.jsx)(uY, {
        creativeScrollDiv: Pk,
        playerInvenNumSlots: fk,
        getSetHoveringForIdx: Gk,
        getPointerDownForIdx: Vk,
        getPointerUpForIdx: Yk,
        creativeSearchVal: xk,
        setCreativeSearchVal: ck,
        creativeCategory: Ak,
        setCreativeCategory: yk,
        show: Xk
      }) : null;
      const Mk = !!nk || Ck && !!ek;
      return (0, dk.jsx)(nS.e, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${ak}`,
        "data-pad-inventory-start": Mk ? "" : void 0,
        children: qk
      })
    }
    var RY = Ck(422),
      lY = Ck(25043),
      pY = Ck(25052),
      nY = Ck(25060);
    const fY = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: Ck(25064)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: pY
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: nY
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: Ck(25066)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: lY
      }
    };

    function ZY(kk) {
      const {
        sprite: ek,
        image: Ck
      } = fY[kk];
      return sG(ek, hG.c.ITEM, Ck)
    }

    function aY(kk) {
      let {
        draggedInfo: ek,
        specialItemInfo: Ck,
        craftFlyAnims: Xk,
        getSetHovering: Sk,
        getPointerDownForIdx: Tk,
        getPointerUpForIdx: wk,
        variation: ik,
        canCraft: Gk,
        isNewSlot: Vk
      } = kk;
      const Yk = (0, mk.h)("inventory", (kk => kk.player.length));
      return 0 === Yk ? null : (0, dk.jsxs)(nS.e, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, dk.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(RY.c.length).fill(0).map(((kk, uk) => {
            const Kk = Yk - RY.c.length + uk;
            return (0, dk.jsx)(ee, {
              idx: Kk,
              draggedInfo: ek,
              specialItemInfo: Ck,
              craftFlyHoldbackInfo: ie(Xk, Kk),
              setHovered: Sk(Kk),
              pointerDown: Tk(Kk),
              pointerUp: wk(Kk),
              defaultIconB64: ZY(RY.c[uk]),
              variation: Gk ? ik : void 0,
              showNewDot: Vk(Kk)
            }, Kk)
          }))
        }), (0, dk.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(Yk - 10 - RY.c.length).fill(0).map(((kk, uk) => {
            const Kk = Yk - RY.c.length - uk - 1;
            return (0, dk.jsx)(ee, {
              idx: Kk,
              draggedInfo: ek,
              specialItemInfo: Ck,
              craftFlyHoldbackInfo: ie(Xk, Kk),
              setHovered: Sk(Kk),
              pointerDown: Tk(Kk),
              pointerUp: wk(Kk),
              variation: Gk ? ik : void 0,
              showNewDot: Vk(Kk)
            }, Kk)
          }))
        })]
      })
    }
    var qY = Ck(6394);
    const bY = {};

    function rY(kk, ek) {
      var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk;
      return kk.name === ek.name && ((null === (Ck = kk.attributes) || void 0 === Ck || null === (Xk = Ck.customAttributes) || void 0 === Xk ? void 0 : Xk.stackKey) === (null === (Sk = ek.attributes) || void 0 === Sk || null === (Tk = Sk.customAttributes) || void 0 === Tk ? void 0 : Tk.stackKey) && (!0 !== (null === (wk = kk.attributes) || void 0 === wk || null === (ik = wk.customAttributes) || void 0 === ik ? void 0 : ik.unstackable) && !0 !== (null === (Gk = ek.attributes) || void 0 === Gk || null === (Vk = Gk.customAttributes) || void 0 === Vk ? void 0 : Vk.unstackable)))
    }

    function MY(kk) {
      const {
        e: ek,
        idx: Ck
      } = kk, Xk = (0, gk.j)(kk.readInventory(), Ck), Sk = (0, gk.s)(ek); - 1 === Ck ? function(kk, ek) {
        const {
          draggedInfoRef: Ck,
          removeItem: Xk,
          removeDraggedInfoRef: Sk,
          close: Tk
        } = kk;
        if (Ck.current) {
          const kk = ek && Ck.current.amount || 1;
          Xk(Ck.current.idx, kk, !0) && (Ck.current.amount -= kk, Ck.current.amount <= 0 && Sk())
        } else ek && Tk()
      }(kk, Sk) : Ck === Ok ? function(kk, ek) {
        const {
          e: Ck,
          draggedInfoRef: Xk,
          specialItemRef: Sk,
          moveAmtIntoSlot: Tk,
          removeDraggedInfoRef: wk
        } = kk;
        if ((0, gk.z)(Ck) && Sk.current) Sk.current = null;
        else if (Xk.current && Sk.current && (Xk.current.idx === Sk.current.idx || rY(Xk.current, Sk.current)) && Xk.current.amount > 0 && Sk.current.amount > 0 && Sk.current.amount < PV.k.maxItemStackSize)
          if (Xk.current.idx === Sk.current.idx) {
            if (ek) {
              const kk = Math.min(Xk.current.amount, PV.k.maxItemStackSize - Sk.current.amount);
              Sk.current.amount += kk, Xk.current.amount -= kk
            } else Xk.current.amount--, Sk.current.amount++;
            Xk.current.amount <= 0 && wk()
          } else if (ek) {
          const kk = Math.min(Xk.current.amount, PV.k.maxItemStackSize - Sk.current.amount);
          Tk(Sk.current.idx, kk) && (Sk.current.amount += kk)
        } else {
          Tk(Sk.current.idx, 1) && Sk.current.amount++
        } else if (Xk.current && !Sk.current && !ek && Xk.current.amount > 0) Xk.current.amount--, Sk.current = {
          idx: Xk.current.idx,
          name: Xk.current.name,
          attributes: Xk.current.attributes,
          amount: 1
        }, Xk.current.amount <= 0 && wk();
        else {
          const kk = Xk.current;
          Xk.current = Sk.current, Sk.current = kk
        }
      }(kk, Sk) : (0, gk.z)(ek) ? function(kk, ek) {
        var Ck, Xk;
        const {
          idx: Sk,
          draggedInfoRef: Tk,
          specialItemRef: wk,
          canCraft: ik,
          variation: Gk,
          swapSlots: Vk,
          moveIntoSlots: Yk
        } = kk;
        if (!ek) return;
        let dk = ek.amount;
        Sk === (null === (Ck = Tk.current) || void 0 === Ck ? void 0 : Ck.idx) && (dk = Tk.current.amount <= 0 ? 0 : ek.amount - Tk.current.amount);
        Sk === (null === (Xk = wk.current) || void 0 === Xk ? void 0 : Xk.idx) && (dk = wk.current.amount <= 0 ? 0 : ek.amount - wk.current.amount);
        if (0 === dk) return;
        const uk = kk.readInventory(),
          Kk = uk.player.length,
          Qk = uk.chest,
          Jk = Kk - RY.c.length,
          Pk = () => {
            if (!(0, Nk.m)()) return void Yk(10, Jk, Sk, dk);
            const kk = kk => {
              const Ck = (0, gk.j)(uk, kk);
              return Ck ? {
                amount: Ck.amount,
                stacksWithMoved: rY(Ck, ek)
              } : null
            };
            for (const ek of ((kk, ek, Ck, Xk, Sk) => {
                const Tk = [];
                let wk = Xk;
                if (null !== Xk) {
                  let ik = 0;
                  for (let Xk = ek; Xk < Ck; Xk++) {
                    const ek = kk(Xk);
                    null !== ek && void 0 !== ek && ek.stacksWithMoved && null !== ek.amount && ek.amount > 0 && (ik += Math.max(0, Sk - ek.amount))
                  }
                  const Gk = Math.min(Xk, ik);
                  if (Gk > 0 && (Tk.push({
                      start: ek,
                      end: Ck,
                      amount: Gk
                    }), wk = Xk - Gk), wk <= 0) return Tk
                }
                for (let ik = Ck - 1; ik >= ek; ik--)
                  if (null === kk(ik)) {
                    Tk.push({
                      start: ik,
                      end: ik + 1,
                      amount: wk
                    });
                    break
                  } return Tk
              })(kk, 10, Jk, dk, PV.k.maxItemStackSize)) Yk(ek.start, ek.end, Sk, ek.amount)
          };
        if (!ik || "Enchanting Table" !== Gk && "Salvaging Table" !== Gk) {
          const Ck = (0, Wk.ub)(ek.name),
            Xk = Ck ? (0, Wk.qb)(Ck) : null;
          if (!RY.c.includes(Ck) || Sk !== Xk && (0, gk.o)(uk, kk.itemInfo, Xk, Sk))
            if (Qk) {
              const [kk, ek] = (0, gk.y)(uk, Sk);
              Yk(kk, ek, Sk, dk)
            } else uk.creative ? Sk < 10 ? Pk() : Sk < Kk ? Yk(0, 10, Sk, dk) : Yk(0, Kk - RY.c.length, Sk, null !== ek.amount ? PV.k.maxItemStackSize : null) : Sk < 10 ? Pk() : Yk(0, 10, Sk, dk);
          else Sk < Kk - RY.c.length || Sk >= Kk ? !Vk(Xk, Sk) && (0, gk.k)(uk, Sk) && Yk(0, Jk, Sk, dk) : (Yk(0, Kk - RY.c.length, Xk, dk), oV.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else wk.current = {
          idx: Sk,
          name: ek.name,
          attributes: ek.attributes,
          amount: null !== ek.amount ? dk : 0
        }
      }(kk, Xk) : kk.draggedInfoRef.current ? function(kk, ek, Ck, Xk) {
        const {
          draggedInfoRef: Sk,
          specialItemRef: Tk,
          moveAmtIntoSlot: wk,
          swapSlots: ik,
          removeItem: Gk,
          removeDraggedInfoRef: Vk
        } = kk, Yk = kk.readInventory(), dk = Sk.current.idx;
        if (Ck && (ek === dk || rY(Sk.current, Ck)) && Sk.current.amount > 0 && (0, gk.e)(Ck) > 0 && (Ck.amount < PV.k.maxItemStackSize || ek === dk)) Xk ? Ck.amount + Sk.current.amount <= PV.k.maxItemStackSize || ek === dk ? wk(ek, Sk.current.amount) : wk(ek, PV.k.maxItemStackSize - Ck.amount) : wk(ek, 1);
        else if (Sk.current.amount > 0 && !Ck) wk(ek, Xk ? Sk.current.amount : 1);
        else if (Xk || Ck || 0 === Sk.current.amount)
          if ((0, gk.k)(Yk, ek)) {
            const kk = 0 === Sk.current.amount ? 1 : Sk.current.amount;
            Gk(Sk.current.idx, kk, !1) && Vk()
          } else {
            var uk;
            const Ck = (null === (uk = Tk.current) || void 0 === uk ? void 0 : uk.idx) === ek;
            if (ik(ek, Sk.current.idx)) {
              const Xk = kk.readInventory(),
                wk = (0, gk.j)(Xk, dk),
                ik = (0, gk.k)(Xk, Sk.current.idx);
              if (wk && Sk.current.idx !== ek && !ik) {
                let kk = (0, gk.e)(wk);
                Ck && (kk -= Tk.current.amount), Sk.current = Ck && 0 === kk ? null : {
                  idx: Sk.current.idx,
                  name: wk.name,
                  attributes: wk.attributes,
                  amount: kk
                }
              } else Vk()
            }
          }
        else wk(ek, 1)
      }(kk, Ck, Xk, Sk) : function(kk, ek, Ck, Xk) {
        var Sk;
        const {
          draggedInfoRef: Tk,
          specialItemRef: wk
        } = kk;
        if (!Ck) return;
        let ik = (0, gk.e)(Ck);
        const Gk = (null === (Sk = wk.current) || void 0 === Sk ? void 0 : Sk.idx) === ek;
        Gk && (ik -= wk.current.amount);
        Xk || (ik = Math.ceil(ik / 2));
        Tk.current = Gk && 0 === ik ? null : {
          idx: ek,
          name: Ck.name,
          attributes: Ck.attributes,
          amount: ik
        }
      }(kk, Ck, Xk, Sk)
    }

    function jY(kk, ek, Ck) {
      return Math.round((ek + kk) * Ck) / Ck - ek
    }
    const LY = new WeakMap;

    function zY(kk) {
      const ek = window.devicePixelRatio || 1,
        Ck = LY.get(kk);
      if (Ck && Ck.pixelRatio === ek && Ck.width === window.innerWidth && Ck.height === window.innerHeight) return Ck;
      let Xk = 0,
        Sk = 0;
      const Tk = kk.offsetParent;
      if (Tk) {
        const kk = Tk.getBoundingClientRect();
        Xk = kk.left + Tk.clientLeft, Sk = kk.top + Tk.clientTop
      }
      const wk = {
        left: Xk,
        top: Sk,
        pixelRatio: ek,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, Qe.V)(document)
      };
      return LY.set(kk, wk), wk
    }

    function hY(kk, ek, Ck) {
      const {
        left: Xk,
        top: Sk,
        pixelRatio: Tk
      } = zY(kk);
      return `translate(${jY(ek,Xk,Tk)}px, ${jY(Ck,Sk,Tk)}px)`
    }

    function DY(kk) {
      const {
        halfRem: ek
      } = zY(kk);
      return hY(kk, ek, ek)
    }

    function EY(kk, ek) {
      return !!ek && ek.name === kk.name
    }

    function sY(kk) {
      return (0, Tk.useMemo)((() => {
        const ek = new Map;
        return function() {
          let Ck = ek.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === Ck && (Ck = kk(...arguments), ek.set(arguments.length <= 0 ? void 0 : arguments[0], Ck)), Ck
        }
      }), [kk])
    }
    var IY = Ck(8602);

    function tY(kk, ek, Ck) {
      let Xk = 0,
        Sk = null;
      const Tk = () => {
        const Ck = kk.slice(Xk, Xk + 12);
        return Xk += Ck.length, ek(Ck) && Xk < kk.length
      };
      if (!Tk()) return null;
      const wk = () => {
        Sk = function(kk) {
          let ek = !1;
          const Ck = (0, IY.z)((() => {
            Ck(), queueMicrotask((() => {
              ek || kk()
            }))
          }));
          return () => {
            ek = !0, Ck()
          }
        }((() => {
          Sk = null;
          let kk = !1;
          try {
            kk = Tk()
          } finally {
            kk ? wk() : Ck()
          }
        }))
      };
      return wk(), {
        cancel: () => {
          var kk;
          null === (kk = Sk) || void 0 === kk || kk(), Sk = null
        }
      }
    }

    function WY(kk, ek) {
      return Math.hypot(kk.x - ek.x, kk.y - ek.y) <= 24
    }

    function HY(kk, ek) {
      const Ck = kk.player.length;
      return !(ek < 0) && (ek < Ck ? ek < Ck - RY.c.length : !!kk.chest && ek < Ck + kk.chest.numSlots)
    }

    function vY(kk, ek, Ck) {
      var Xk, Sk;
      const Tk = (0, gk.j)(kk, ek.idx);
      if (!Tk || null === Tk.amount || ek.amount <= 0 || !HY(kk, ek.idx)) return null;
      const wk = kk.player.length,
        ik = !!(0, JY.b)(null !== (Xk = null === (Sk = kk.chest) || void 0 === Sk ? void 0 : Sk.type) && void 0 !== Xk ? Xk : null);
      if (ek.idx >= wk && ik) return null;
      let Gk = PV.k.maxItemStackSize - Tk.amount;
      const Vk = function(kk) {
          var ek, Ck;
          const Xk = [],
            Sk = kk.player.length + (null !== (ek = null === (Ck = kk.chest) || void 0 === Ck ? void 0 : Ck.numSlots) && void 0 !== ek ? ek : 0);
          for (let Tk = 0; Tk < Sk; Tk++) HY(kk, Tk) && Xk.push(Tk);
          return Xk
        }(kk).flatMap((Xk => {
          const Sk = (0, gk.j)(kk, Xk),
            Gk = Xk >= wk;
          return Xk !== ek.idx && Xk !== (null === Ck || void 0 === Ck ? void 0 : Ck.idx) && !(ik && Gk) && !!Sk && null !== Sk.amount && Sk.amount > 0 && rY(Sk, Tk) ? [{
            idx: Xk,
            amount: Sk.amount
          }] : []
        })),
        Yk = kk => kk >= PV.k.maxItemStackSize ? 1 : 0;
      Vk.sort(((kk, ek) => Yk(kk.amount) - Yk(ek.amount)));
      const dk = [];
      for (const Kk of Vk) {
        if (Gk <= 0) break;
        const kk = Math.min(Kk.amount, Gk);
        dk.push({
          from: Kk.idx,
          amount: kk
        }), Gk -= kk
      }
      if (0 === dk.length) return null;
      const uk = (null === Ck || void 0 === Ck ? void 0 : Ck.idx) === ek.idx ? Ck.amount : 0;
      return {
        moves: dk,
        heldBase: Tk.amount - uk
      }
    }

    function mY(kk, ek, Ck, Xk) {
      if (ek.amount <= 0 || Ck === (null === Xk || void 0 === Xk ? void 0 : Xk.idx) || !HY(kk, Ck) || (0, gk.k)(kk, ek.idx)) return null;
      const Sk = (0, gk.j)(kk, Ck);
      var Tk;
      if (Ck === ek.idx) return PV.k.maxItemStackSize - (Sk ? (null !== (Tk = Sk.amount) && void 0 !== Tk ? Tk : 0) - ek.amount : 0);
      if (!Sk) return PV.k.maxItemStackSize;
      if (null === Sk.amount || !rY(Sk, ek)) return null;
      const wk = PV.k.maxItemStackSize - Sk.amount;
      return wk > 0 ? wk : null
    }
    const OY = "data-spread-amount";

    function gY() {
      return Qk.gameBridge.latest("inventory")
    }
    const NY = new WeakSet;

    function BY(kk, ek, Ck) {
      if (!EY(kk, ek)) return null;
      const Xk = ek.amount - ((null === Ck || void 0 === Ck ? void 0 : Ck.idx) === kk.idx ? Ck.amount : 0);
      return function(kk) {
        return NY.has(kk)
      }(kk) && Xk < kk.amount ? Xk > 0 ? Xk : null : ek.amount < kk.amount ? null : kk.amount
    }

    function FY(kk) {
      return "mouse" === kk.pointerType && void 0 !== kk.pointerId && !(0, gk.z)(kk)
    }

    function kd(kk) {
      return document.querySelectorAll(`[data-inven-idx="${kk}"]`)
    }

    function ed(kk) {
      for (const ek of kk) kd(ek).forEach((kk => {
        kk.removeAttribute(OY)
      }))
    }

    function Cd(kk) {
      const {
        show: ek
      } = kk, Ck = (0, Tk.useRef)(kk);
      Ck.current = kk;
      const Xk = (0, Tk.useRef)(null),
        Sk = (0, Tk.useRef)(null),
        wk = (0, Tk.useRef)(null),
        ik = (0, Tk.useRef)(function() {
          let kk = null;
          return {
            xd: ek => {
              kk = {
                ...ek,
                lifted: !1
              }
            },
            lift: (ek, Ck, Xk, Sk) => {
              var Tk;
              (null === (Tk = kk) || void 0 === Tk ? void 0 : Tk.pointerId) === ek && (Sk === kk.idx && WY(kk, {
                x: Ck,
                y: Xk
              }) ? kk.lifted = !0 : kk = null)
            },
            take: ek => {
              const Ck = kk;
              if (kk = null, null === Ck || void 0 === Ck || !Ck.lifted || Ck.idx !== ek.idx) return !1;
              const Xk = ek.timeStamp - Ck.timeStamp;
              return Xk >= 0 && Xk <= 400 && WY(Ck, ek)
            },
            forget: () => {
              kk = null
            }
          }
        }()),
        Gk = (0, Tk.useRef)([]),
        Vk = (0, Tk.useRef)(null),
        Yk = (0, Tk.useRef)(null),
        dk = (kk, ek) => function(kk, ek, Ck, Xk, Sk) {
          if (0 === Ck.length) return [];
          const Tk = "even" === Xk ? Math.floor(ek.amount / Ck.length) : 1;
          return Ck.map((Ck => {
            var Xk;
            return {
              idx: Ck,
              amount: Math.min(Tk, null !== (Xk = mY(kk, ek, Ck, Sk)) && void 0 !== Xk ? Xk : 0)
            }
          })).filter((kk => kk.amount > 0))
        }(gY(), ek, kk.slots, kk.mode, Ck.current.specialItemRef.current),
        uk = (0, Tk.useCallback)((() => {
          var kk;
          const ek = Sk.current;
          return Sk.current = null, null === (kk = wk.current) || void 0 === kk || kk.remove(), wk.current = null, ed(Gk.current), Gk.current = [], ek
        }), []),
        Kk = () => {
          Yk.current = null
        },
        Jk = (0, Tk.useCallback)((() => {
          var kk;
          null === (kk = Yk.current) || void 0 === kk || kk.cancel(), Yk.current = null
        }), []),
        Pk = kk => {
          const ek = uk();
          null !== ek && void 0 !== ek && ek.touch && (Vk.current = ek.pointerId);
          const {
            draggedInfoRef: Xk,
            click: Sk,
            itemsMoveable: Tk,
            moveAmtIntoSlot: wk,
            rerender: ik
          } = Ck.current, Gk = Xk.current;
          if (!ek || !Gk || !Tk) return;
          const Qk = kk ? Math.hypot(kk.clientX - ek.press.clientX, kk.clientY - ek.press.clientY) : 1 / 0,
            Jk = kk && kk.timeStamp - ek.press.timeStamp <= 300 && Qk <= 8;
          if (ek.YG && Jk && ck(ek.slots[0])) return;
          if (1 === ek.slots.length) return void Sk(ek.press, ek.slots[0]);
          const Pk = dk(ek, Gk).sort(((kk, ek) => Number(kk.idx === Gk.idx) - Number(ek.idx === Gk.idx)));
          Yk.current = tY(Pk, (kk => {
            if (Xk.current !== Gk || !Ck.current.itemsMoveable) return !1;
            for (const ek of kk) Xk.current && wk(ek.idx, ek.amount);
            return ik(), Xk.current === Gk
          }), Kk)
        },
        xk = kk => {
          Sk.current = kk;
          const ek = kk => {
              var ek;
              const Xk = Sk.current;
              if (!Xk || kk.pointerId !== Xk.pointerId || (0, MV.s)(kk)) return;
              if (0 === (kk.buttons & (0 === Xk.button ? 1 : 2))) return void Pk(kk);
              const {
                draggedInfoRef: Tk,
                specialItemRef: wk
              } = Ck.current, ik = Tk.current, Vk = null === (ek = document.elementFromPoint(kk.clientX, kk.clientY)) || void 0 === ek ? void 0 : ek.closest("[data-inven-idx]"), Yk = Vk ? parseInt(Vk.getAttribute("data-inven-idx")) : NaN;
              ik && !Number.isNaN(Yk) && function(kk, ek, Ck, Xk, Sk) {
                return !Ck.includes(Xk) && Ck.length < ek.amount && null !== mY(kk, ek, Xk, Sk)
              }(gY(), ik, Xk.slots, Yk, wk.current) && (Xk.slots.push(Yk), (kk => {
                ed(Gk.current);
                const ek = Ck.current.draggedInfoRef.current,
                  Xk = ek && kk.slots.length >= 2 ? dk(kk, ek) : [];
                for (const Ck of Xk) kd(Ck.idx).forEach((kk => {
                  kk.setAttribute(OY, String(Ck.amount))
                }));
                Gk.current = Xk.map((kk => kk.idx))
              })(Xk))
            },
            Xk = kk => {
              const ek = Sk.current;
              kk.pointerId === (null === ek || void 0 === ek ? void 0 : ek.pointerId) && (ek.touch && "pointercancel" === kk.type ? uk() : Pk(kk))
            },
            Tk = () => {
              var kk;
              if (null !== (kk = Sk.current) && void 0 !== kk && kk.touch) return Vk.current = Sk.current.pointerId, void uk();
              Pk()
            },
            ik = kk => {
              kk.preventDefault()
            };
          document.addEventListener("pointermove", ek, !0), document.addEventListener("pointerup", Xk, !0), document.addEventListener("pointercancel", Xk, !0), document.addEventListener("dragstart", ik, !0), window.addEventListener("blur", Tk), wk.current = {
            remove: () => {
              document.removeEventListener("pointermove", ek, !0), document.removeEventListener("pointerup", Xk, !0), document.removeEventListener("pointercancel", Xk, !0), document.removeEventListener("dragstart", ik, !0), window.removeEventListener("blur", Tk)
            }
          }
        },
        ck = kk => {
          var ek, Xk;
          const {
            draggedInfoRef: Sk,
            specialItemRef: Tk,
            rerender: wk
          } = Ck.current, ik = Sk.current;
          if (!ik || ik.idx !== kk) return !1;
          const Gk = vY(gY(), ik, Tk.current);
          if (!Gk) return !1;
          let Vk = 0;
          const dk = (null !== (ek = null === (Xk = (0, gk.j)(gY(), kk)) || void 0 === Xk ? void 0 : Xk.amount) && void 0 !== ek ? ek : 0) - Gk.heldBase;
          return Yk.current = tY(Gk.moves, (ek => {
            if (Sk.current !== ik || !Ck.current.itemsMoveable) return !1;
            const Xk = Vk;
            for (const Ck of ek) Tk = kk, Yk = Ck.from, uk = Ck.amount, Qk.gameBridge.send("moveInventoryItem", {
              from: Yk,
              to: Tk,
              amount: uk
            }) && (Vk += Ck.amount);
            var Tk, Yk, uk, Kk, Jk;
            Vk > Xk && (ik.amount = (null !== (Kk = null === (Jk = (0, gk.j)(gY(), kk)) || void 0 === Jk ? void 0 : Jk.amount) && void 0 !== Kk ? Kk : Gk.heldBase + Vk) - dk, NY.add(ik), wk());
            return Vk > Xk
          }), Kk), Vk > 0
        },
        Ak = (kk, ek) => !!ck(ek) && (Vk.current = kk.pointerId, !0),
        yk = (kk, ek) => {
          var Tk;
          const {
            draggedInfoRef: wk,
            specialItemRef: Gk,
            click: dk
          } = Ck.current, uk = function(kk) {
            return (0, gk.t)(kk) && void 0 !== kk.pointerId && !(0, gk.z)(kk)
          }(kk);
          if (Vk.current = null, Yk.current && (FY(kk) || uk)) return void(uk && (Vk.current = kk.pointerId));
          if (!FY(kk) && !uk || ek < 0 || Sk.current) return Xk.current = null, ik.current.forget(), void dk(kk, ek);
          const Kk = Xk.current;
          Xk.current = null;
          const Qk = uk && 0 === kk.button ? {
              pointerId: kk.pointerId,
              idx: ek,
              x: kk.clientX,
              y: kk.clientY,
              timeStamp: kk.timeStamp
            } : null,
            Jk = null !== Qk && ik.current.take(Qk);
          Qk || ik.current.forget();
          const Pk = !uk && 0 === kk.button && (null === Kk || void 0 === Kk ? void 0 : Kk.idx) === ek && kk.timeStamp - Kk.timeStamp <= 300,
            yk = wk.current;
          if (Jk && (null === yk || void 0 === yk ? void 0 : yk.idx) === ek && Ak(kk, ek)) return;
          if (yk && (uk ? 0 === kk.button : 0 === kk.button || 2 === kk.button) && null !== mY(gY(), yk, ek, Gk.current)) return void xk({
            pointerId: kk.pointerId,
            button: kk.button,
            mode: 0 === kk.button ? "even" : "one",
            slots: [ek],
            press: kk,
            touch: uk,
            YG: Pk
          });
          if (Pk && ck(ek)) return;
          dk(kk, ek);
          const Uk = !yk && (null === (Tk = wk.current) || void 0 === Tk ? void 0 : Tk.idx) === ek;
          if (!uk && Uk && 0 === kk.button && (Xk.current = {
              idx: ek,
              timeStamp: kk.timeStamp
            }), Qk && Uk) {
            if (Jk && Ak(kk, ek)) return;
            ik.current.xd(Qk)
          }
        },
        Uk = (0, Tk.useRef)(yk);
      Uk.current = yk;
      const Rk = (0, Tk.useCallback)(((kk, ek) => {
        Uk.current(kk, ek)
      }), []);
      (0, Tk.useEffect)((() => {
        if (!ek) return;
        const kk = ik.current,
          Ck = ek => {
            var Ck;
            const Xk = null === (Ck = document.elementFromPoint(ek.clientX, ek.clientY)) || void 0 === Ck ? void 0 : Ck.closest("[data-inven-idx]");
            kk.lift(ek.pointerId, ek.clientX, ek.clientY, Xk ? parseInt(Xk.getAttribute("data-inven-idx")) : NaN)
          },
          Xk = () => {
            kk.forget()
          };
        return document.addEventListener("pointerup", Ck, !0), document.addEventListener("pointercancel", Xk, !0), () => {
          document.removeEventListener("pointerup", Ck, !0), document.removeEventListener("pointercancel", Xk, !0)
        }
      }), [ek]), (0, Tk.useEffect)((() => (ek || (uk(), Jk(), Xk.current = null, ik.current.forget()), () => {
        uk(), Jk()
      })), [ek, uk, Jk]);
      const lk = (0, Tk.useCallback)((() => null !== Sk.current || null !== Yk.current), []),
        pk = (0, Tk.useCallback)((kk => Vk.current === kk), []);
      return {
        slotPress: Rk,
        spreadPending: lk,
        consumeSpreadRelease: (0, Tk.useCallback)((kk => {
          const ek = Vk.current === kk;
          return ek && (Vk.current = null), ek
        }), []),
        touchPressConsumed: pk,
        cancelTouchSpread: (0, Tk.useCallback)((() => {
          var kk;
          null !== (kk = Sk.current) && void 0 !== kk && kk.touch && uk()
        }), [uk])
      }
    }

    function Xd() {
      return Qk.gameBridge.latest("inventory")
    }

    function Sd(kk, ek, Ck) {
      return Qk.gameBridge.send("removeInventoryItem", {
        slot: kk,
        amount: ek,
        drop: Ck
      })
    }

    function od(kk) {
      return (0, gk.g)(kk, Qk.gameBridge.latest("itemInfo"), Qk.gameBridge.latest("stationItems").enchantable)
    }

    function Td(kk) {
      let {
        show: ek,
        close: Ck,
        canCraft: Xk,
        variation: Sk,
        inventoryItemsMoveable: wk,
        setCraftFlyAnims: ik
      } = kk;
      (0, mk.i)("itemInfo");
      const [Gk, Vk] = (0, Tk.useState)(null), [Yk, dk] = (0, Tk.useState)(null), [uk, Kk] = (0, Tk.useState)(!1), Jk = (0, Tk.useRef)(null), Pk = (0, Tk.useRef)(null), xk = (0, Tk.useRef)(null), ck = (0, Tk.useRef)(null), [Ak, yk] = (0, Tk.useReducer)((kk => kk + 1), 0), Uk = (0, Tk.useCallback)((() => {
        ek && yk()
      }), [ek, yk]), Rk = (0, Tk.useCallback)((() => {
        Pk.current = null, sk.current = null, Uk()
      }), [Uk]), lk = (0, Tk.useCallback)(((kk, ek) => {
        ik((Ck => Ck.map((Ck => "ingredient" === Ck.kind ? Ck : Ck.ti === kk ? {
          ...Ck,
          ti: ek,
          to: (0, gk.f)(ek)
        } : Ck.ti === ek ? {
          ...Ck,
          ti: kk,
          to: (0, gk.f)(kk)
        } : Ck))))
      }), [ik]), pk = (0, Tk.useCallback)(((kk, ek) => {
        const Ck = Hk.current;
        if (Ck.x = kk, Ck.y = ek, Jk.current) !vk.current.isTouch || vk.current.itemBeingDragged && !sk.current ? (Jk.current.style.transform = hY(Jk.current, Ck.x, Ck.y), Kk(vk.current.isTouch && !sk.current)) : (Jk.current.style.transform = DY(Jk.current), Kk(!0));
        else if (ck.current) {
          const Ck = ck.current;
          let Xk = kk + 10,
            Sk = ek + 10;
          const Tk = Ck.offsetWidth,
            wk = Ck.offsetHeight;
          Xk + Tk > window.innerWidth && (Xk = kk - Tk - 10), Sk + wk > window.innerHeight && (Sk = ek - wk - 10), Xk < 0 && (Xk = 0), Sk < 0 && (Sk = 0), ck.current.style.transform = `translate(${Xk}px, ${Sk}px)`
        }
      }), []), nk = (0, Tk.useCallback)((kk => (ek, Ck, Xk) => {
        if (Vk(ek && void 0 !== kk ? kk : null), ek) {
          if (void 0 === kk && !Ck) return void
          function(kk, ek) {
            const Ck = new Date;
            console.error(`${Ck.getUTCHours()}:${Ck.getUTCMinutes()}:${Ck.getUTCSeconds()}`, kk, ek, null === ek || void 0 === ek ? void 0 : ek.stack), (0, qY.logError)("warning", `${kk}\n ${ek} "\n" ${null===ek||void 0===ek?void 0:ek.stack}`);
            const Xk = kk + ek + (null === ek || void 0 === ek ? void 0 : ek.stack);
            Xk in bY || ((0, qY.logError)("error", `${kk}\n ${ek} "\n" ${null===ek||void 0===ek?void 0:ek.stack}`), bY[Xk] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== kk) {
            var Sk;
            const ek = Xd();
            let Ck;
            if (Ck = kk === Ok ? xk.current ? (0, gk.j)(ek, xk.current.idx) : null : (0, gk.j)(ek, kk), !Ck) return void dk(null);
            if ((null === (Sk = xk.current) || void 0 === Sk ? void 0 : Sk.idx) === kk) {
              if (0 === (0, gk.e)(Ck) - xk.current.amount) return void dk(null)
            }
            dk(od(Ck))
          } else dk({
            name: Ck.name,
            desc: Ck.desc,
            fontStyle: "normal"
          })
        } else dk(null);
        Xk && setTimeout((() => {
          pk(Xk.pageX, Xk.pageY)
        }), 0)
      }), [pk]), fk = sY(nk), Zk = (0, Tk.useCallback)(((kk, ek) => {
        const Ck = Qk.gameBridge.send("moveInventoryItem", {
          from: Pk.current.idx,
          to: kk,
          amount: ek
        });
        return Ck ? (Pk.current.amount -= ek, Pk.current.amount <= 0 && Rk()) : console.error("moveInventoryItem failed"), Ck
      }), [Rk]), ak = (0, Tk.useCallback)(((kk, ek) => {
        const Ck = xk.current,
          Xk = null === Ck || void 0 === Ck ? void 0 : Ck.idx;
        Ck && (Ck.idx = function(kk, ek, Ck) {
          return kk === ek ? Ck : kk === Ck ? ek : kk
        }(Xk, kk, ek));
        const Sk = Qk.gameBridge.send("swapInventorySlots", {
          a: kk,
          b: ek
        });
        return Sk ? lk(kk, ek) : Ck && (Ck.idx = Xk), Sk
      }), [lk]), qk = (0, Tk.useCallback)(((kk, ek, Ck, Xk) => {
        const Sk = Qk.gameBridge.send("quickMoveInventoryItem", {
          slot: Ck,
          start: kk,
          end: ek,
          amount: Xk
        });
        null !== Sk && lk(Ck, Sk)
      }), [lk]), bk = (0, Tk.useCallback)(((kk, ek) => {
        var Tk;
        ((kk, ek, Ck) => {
          const Xk = kk - (Ck - RY.c.length);
          return !(!ek || Xk < 0 || Xk >= RY.c.length) && (0, Wk.ub)(ek) !== RY.c[Xk]
        })(ek, null === (Tk = Pk.current) || void 0 === Tk ? void 0 : Tk.name, Xd().player.length) || (MY({
          e: kk,
          idx: ek,
          readInventory: Xd,
          itemInfo: Qk.gameBridge.latest("itemInfo"),
          draggedInfoRef: Pk,
          specialItemRef: xk,
          moveAmtIntoSlot: Zk,
          swapSlots: ak,
          moveIntoSlots: qk,
          removeItem: Sd,
          removeDraggedInfoRef: Rk,
          close: Ck,
          canCraft: Xk,
          variation: Sk
        }), Uk())
      }), [Xk, Ck, Zk, qk, Rk, ak, Sk, Uk]), rk = {
        show: ek,
        draggedInfoRef: Pk,
        specialItemRef: xk,
        click: bk,
        itemsMoveable: wk,
        moveAmtIntoSlot: Zk
      }, {
        slotPress: Mk,
        spreadPending: jk,
        consumeSpreadRelease: Lk,
        touchPressConsumed: zk,
        cancelTouchSpread: hk
      } = Cd({
        ...rk,
        rerender: Uk
      }), Dk = (0, Tk.useRef)(0), Ek = (0, Tk.useRef)(null), sk = (0, Tk.useRef)(null), Ik = (0, Tk.useRef)(null), tk = (0, Tk.useRef)(new Set), Hk = (0, Tk.useRef)({
        x: 0,
        y: 0
      }), vk = (0, Tk.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), Nk = (0, Tk.useCallback)((() => (Ik.current = null, vk.current.itemBeingDragged = !1, clearTimeout(Ek.current), !!sk.current && (sk.current = null, Uk(), !0))), [Uk]), Bk = (0, Tk.useCallback)((() => {
        Nk(), tk.current.clear(), hk()
      }), [Nk, hk]);
      (0, Tk.useEffect)((() => {
        Bk()
      }), [ek]), (0, Tk.useEffect)((() => {
        if (!ek) return;
        const kk = kk => {
          var ek;
          kk.isPrimary && kk.pointerType === (null === (ek = Ik.current) || void 0 === ek ? void 0 : ek.type) && Bk()
        };
        return document.addEventListener("pointerdown", kk, !0), () => {
          document.removeEventListener("pointerdown", kk, !0)
        }
      }), [ek, Bk]);
      const Fk = kk => void 0 !== kk && (tk.current.has(kk) || null !== Ik.current && kk !== Ik.current.id),
        ke = kk => {
          vk.current.isTouch = (0, gk.t)(kk)
        },
        ee = sY((0, Tk.useCallback)((kk => ek => {
          const Xk = (0, gk.t)(ek);
          if (Xk || pk(ek.pageX, ek.pageY), wk)
            if (Fk(ek.pointerId)) void 0 !== ek.pointerId && tk.current.add(ek.pointerId);
            else {
              if (ke(ek), Xk) {
                Dk.current = ek.timeStamp, vk.current.itemBeingDragged = !0, Ik.current = {
                  id: ek.pointerId,
                  type: ek.pointerType
                };
                const Ck = (0, gk.j)(Xd(), kk);
                if (Ck && Ck.amount && Ck.amount > 0) {
                  const Ck = ek.pageX,
                    Xk = ek.pageY,
                    Sk = Hk.current.x,
                    Tk = Hk.current.y;
                  clearTimeout(Ek.current), Ek.current = setTimeout((() => {
                    if (Pk.current && Pk.current.idx === kk && (Math.abs(Ck - Hk.current.x) < 20 && Math.abs(Xk - Hk.current.y) < 20 || Sk === Hk.current.x && Tk === Hk.current.y) && vk.current.itemBeingDragged && !jk() && !zk(ek.pointerId)) {
                      const kk = Xd(),
                        Ck = kk.creative && !kk.chest && Pk.current.idx >= PV.k.numInvenSlots && null !== (0, gk.j)(kk, Pk.current.idx).amount ? PV.k.maxItemStackSize : Pk.current.amount;
                      sk.current = {
                        initTouchX: ek.pageX,
                        initTouchY: ek.pageY,
                        maxAmount: Ck
                      }, Pk.current.amount = Math.ceil(Pk.current.amount / 2), Jk.current.style.transform = DY(Jk.current), Kk(!0), Uk()
                    }
                  }), 500)
                }
              }
              Mk(ek, kk)
            }
          else - 1 === kk && (0, gk.s)(ek) && Ck()
        }), [pk, bk, Mk, jk, zk, wk, Ck, Uk])),
        Ce = sY((0, Tk.useCallback)((kk => kk => {
          if (Fk(kk.pointerId)) return;
          const ek = (0, gk.t)(kk);
          if (ke(kk), Nk()) return;
          const Ck = ek && Lk(kk.pointerId);
          if (ek && !Ck && wk && Pk.current && kk.timeStamp - Dk.current > 150) {
            const ek = function(kk, ek, Ck) {
              var Xk;
              const Sk = kk.elementFromPoint(ek, Ck);
              return null !== Sk && Sk.classList.contains(eY) ? null !== (Xk = kk.elementsFromPoint(ek, Ck).find((kk => !kk.classList.contains(eY)))) && void 0 !== Xk ? Xk : null : Sk
            }(document, kk.clientX, kk.clientY);
            if (null !== ek) {
              const Ck = ek.getAttribute("data-inven-idx");
              null !== Ck ? bk(kk, parseInt(Ck)) : ek.classList.contains("InventoryBackgroundScreen") && bk(kk, -1)
            }
          }
          pk(kk.pageX, kk.pageY)
        }), [pk, bk, Nk, Lk, wk]));
      (0, Tk.useEffect)((() => {
        let kk;
        const Ck = ["pointerup", "pointercancel"],
          Xk = kk => {
            var ek;
            tk.current.has(kk.pointerId) ? setTimeout((() => {
              tk.current.delete(kk.pointerId)
            }), 0) : kk.pointerId === (null === (ek = Ik.current) || void 0 === ek ? void 0 : ek.id) && setTimeout((() => {
              var ek;
              (null === (ek = Ik.current) || void 0 === ek ? void 0 : ek.id) === kk.pointerId && Nk()
            }), 0)
          };
        if (ek) {
          for (const kk of Ck) document.addEventListener(kk, Xk, !0);
          if (!vk.current.isTouch) {
            const kk = Hk.current;
            pk(kk.x, kk.y)
          }
          kk = kk => {
            var ek;
            kk.preventDefault(), Fk(kk.pointerId) || (ke(kk), pk(kk.pageX, kk.pageY), sk.current && kk.pointerId === (null === (ek = Ik.current) || void 0 === ek ? void 0 : ek.id) && (kk => {
              if (!Pk.current) return sk.current = null, void Uk();
              const {
                initTouchX: ek,
                maxAmount: Ck
              } = sk.current, Xk = (kk.pageX - ek) * sk.current.maxAmount / 160, Sk = Math.ceil(Ck / 2) + Math.ceil(Xk);
              Pk.current.amount = Math.min(Ck, Math.max(1, Sk)), Uk()
            })(kk))
          }, document.addEventListener("pointermove", kk, !0)
        }
        return () => {
          document.removeEventListener("pointermove", kk, !0);
          for (const kk of Ck) document.removeEventListener(kk, Xk, !0)
        }
      }));
      const Xe = (0, Tk.useCallback)((() => {
          const kk = Pk.current;
          if (kk) {
            const ek = BY(kk, (0, gk.j)(Xd(), kk.idx), xk.current);
            null === ek ? Rk() : kk.amount = ek
          }
        }), [Rk]),
        Se = (0, Tk.useCallback)((() => {
          const kk = Pk.current;
          if (kk) {
            const ek = (0, gk.j)(Xd(), kk.idx);
            EY(kk, ek) && (kk.attributes = ek.attributes)
          }
        }), []);
      return {
        draggedDomRef: Jk,
        draggedInfoRef: Pk,
        specialItemRef: xk,
        hoverInfoDomRef: ck,
        longHoldSplitInfoRef: sk,
        currHoveredIdx: Gk,
        currHoveredDisplayInfo: Yk,
        displayDraggedItemName: uk,
        forceRerenderIfVisible: Uk,
        removeDraggedInfoRef: Rk,
        checkDraggedItemConsistencyWithInven: Xe,
        refreshDraggedAttributes: Se,
        swapSlots: ak,
        getPointerDownForIdx: ee,
        getPointerUpForIdx: Ce,
        getSetHovering: fk,
        setCurrHoveredDisplayInfo: dk,
        moveFollowerTo: pk
      }
    }
    class wd {
      constructor(kk) {
        this.snapshot = [], this.newSlots = new Set, this.update(kk, !1)
      }
      update(kk, ek) {
        const Ck = kk.map((kk => {
          var ek;
          return kk ? {
            name: kk.name,
            amount: null !== (ek = kk.amount) && void 0 !== ek ? ek : 1
          } : null
        }));
        Ck.forEach(((kk, Ck) => {
          const Xk = this.snapshot[Ck],
            Sk = (null === kk || void 0 === kk ? void 0 : kk.name) !== (null === Xk || void 0 === Xk ? void 0 : Xk.name);
          (!kk || Sk || kk.amount < Xk.amount) && this.newSlots.delete(Ck), ek && kk && (Sk || kk.amount > Xk.amount) && this.newSlots.add(Ck)
        })), this.snapshot = Ck
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(kk) {
        return this.newSlots.has(kk)
      }
    }
    const Gd = (kk, ek, Ck) => ({
        button: ek,
        shiftKey: Ck,
        pageX: kk.clientX,
        pageY: kk.clientY,
        clientX: kk.clientX,
        clientY: kk.clientY,
        pointerType: "mouse"
      }),
      Vd = kk => {
        const ek = (0, Tk.useRef)(kk);
        ek.current = kk, (0, Tk.useEffect)((() => {
          if (!kk.show) return;
          const Ck = (kk, Ck, Xk, Sk) => {
              const {
                getPointerDownForIdx: Tk,
                getPointerUpForIdx: wk
              } = ek.current;
              Tk(kk)(Gd(Ck, Xk, Sk)), wk(kk)(Gd(Ck, Xk, Sk))
            },
            Xk = {
              primary: (kk, ek) => {
                Ck(kk, ek, 0, !1)
              },
              secondary: (kk, ek) => {
                Ck(kk, ek, 2, !1)
              },
              quickMove: (kk, ek) => {
                Ck(kk, ek, 0, !0)
              },
              dropHeld: (kk, Ck) => {
                ek.current.getPointerDownForIdx(-1)(Gd(Ck, kk ? 0 : 2, !1))
              },
              dropSlot: (kk, Ck) => {
                ek.current.dropFromIdx(kk, Ck)
              },
              swapWithHotbar: (kk, Ck) => {
                ek.current.swapWithHotbar(kk, Ck)
              },
              cancel: () => {
                ek.current.removeDraggedInfoRef()
              },
              isHolding: () => !!ek.current.draggedInfoRef.current,
              hasItemAt: kk => {
                const {
                  draggedInfoRef: Ck,
                  specialItemRef: Xk
                } = ek.current;
                if (kk === Ok) return !!Xk.current;
                const Sk = (0, gk.j)(Qk.gameBridge.latest("inventory"), kk);
                return !!Sk && ((kk, ek, Ck) => Fk(ek, Ck.map((ek => Bk(ek, kk)))))(kk, (0, gk.e)(Sk), [Ck.current, Xk.current]).shown
              },
              hover: (kk, Ck) => {
                const {
                  moveFollowerTo: Xk,
                  getSetHovering: Sk
                } = ek.current;
                Xk(Ck.clientX, Ck.clientY), Sk(null !== kk && void 0 !== kk ? kk : void 0)(null !== kk, void 0, {
                  pageX: Ck.clientX,
                  pageY: Ck.clientY
                })
              },
              moveTo: kk => {
                ek.current.moveFollowerTo(kk.clientX, kk.clientY)
              },
              close: () => {
                ek.current.close()
              }
            };
          return (0, CV.n)(Xk)
        }), [kk.show])
      };

    function Yd(kk, ek) {
      return !!kk.chest && !!(0, gk.j)(kk, ek) && HY(kk, ek)
    }

    function dd(kk, ek, Ck) {
      const Xk = kk.chest,
        Sk = (0, gk.j)(kk, ek);
      if (!Xk || !Sk || !Yd(kk, ek)) return null;
      if (Ck) {
        const [Ck, Xk] = (0, gk.y)(kk, ek);
        return {
          kind: "push",
          slot: ek,
          start: Ck,
          end: Xk,
          amount: null === Sk.amount ? null : 1
        }
      }
      if (null === Sk.amount || Sk.amount >= PV.k.maxItemStackSize || (0, JY.b)(Xk.type)) return null;
      const Tk = kk.player.length,
        wk = ek < Tk ? (ik = Tk, (PY(Gk = Xk.numSlots) ? xY(Gk) : Array.from({
          length: Gk
        }, ((kk, ek) => ek))).reverse().map((kk => ik + kk))) : function(kk) {
          const ek = kk - RY.c.length,
            Ck = [];
          for (let Xk = 9; Xk >= 0; Xk--) Ck.push(Xk);
          for (let Xk = 10; Xk < ek; Xk++) Ck.push(Xk);
          return Ck
        }(Tk);
      var ik, Gk;
      const Vk = wk.find((ek => {
        const Ck = (0, gk.j)(kk, ek);
        return null !== Ck && null !== Ck.amount && Ck.amount > 0 && rY(Ck, Sk)
      }));
      return void 0 === Vk ? null : {
        kind: "pull",
        from: Vk,
        to: ek
      }
    }
    class ud {
      constructor() {
        this.lastSmoothStepTimeStamp = -1 / 0, this.notchLines = 1 / 0
      }
      take(kk, ek, Ck, Xk) {
        if (0 === kk) return 0;
        const Sk = kk > 0 ? 1 : -1;
        let Tk = null;
        const wk = Math.abs(kk) >= 1;
        return 1 === ek && wk ? (this.notchLines = Math.min(this.notchLines, Math.abs(kk)), Tk = Math.abs(kk) / this.notchLines) : 0 !== ek && 1 !== ek && wk ? Tk = Math.abs(kk) : 0 === ek && Ck && Ck % 120 === 0 && Ck !== -3 * kk && (Tk = Math.abs(Ck) / 120), null !== Tk ? Sk * Math.min(10, Math.max(1, Math.round(Tk))) : Xk - this.lastSmoothStepTimeStamp < 100 ? 0 : (this.lastSmoothStepTimeStamp = Xk, Sk)
      }
      reset() {
        this.lastSmoothStepTimeStamp = -1 / 0
      }
    }

    function Kd(kk) {
      return "push" === kk.kind ? null !== Qk.gameBridge.send("quickMoveInventoryItem", {
        slot: kk.slot,
        start: kk.start,
        end: kk.end,
        amount: kk.amount
      }) : Qk.gameBridge.send("moveInventoryItem", {
        from: kk.from,
        to: kk.to,
        amount: 1
      })
    }

    function Qd(kk) {
      let {
        show: ek,
        itemsMoveable: Ck,
        draggedInfoRef: Xk,
        specialItemRef: Sk
      } = kk;
      const wk = (0, Tk.useRef)(null);
      (0, Tk.useEffect)((() => {
        if (!ek || !Ck) return;
        wk.current ??= new ud;
        const kk = wk.current,
          Tk = ek => {
            if (ek.shiftKey || ek.ctrlKey || ek.altKey || ek.metaKey || (0, MV.s)(ek)) return;
            const Ck = function(kk) {
              const ek = kk instanceof Element ? kk.closest("[data-inven-idx]") : null;
              return ek ? Number(ek.getAttribute("data-inven-idx")) : null
            }(ek.target);
            if (null === Ck || !Yd(Qk.gameBridge.latest("inventory"), Ck) || Xk.current || Sk.current) return void kk.reset();
            const Tk = ek.deltaMode;
            if (0 === ek.deltaY) return;
            ek.preventDefault();
            const wk = ek.wheelDeltaY,
              ik = kk.take(ek.deltaY, Tk, wk, ek.timeStamp);
            for (let kk = 0; kk < Math.abs(ik); kk++) {
              const kk = dd(Qk.gameBridge.latest("inventory"), Ck, ik > 0);
              if (!kk || !Kd(kk)) break
            }
          };
        return window.addEventListener("wheel", Tk, {
          capture: !0,
          passive: !1
        }), () => {
          window.removeEventListener("wheel", Tk, {
            capture: !0
          })
        }
      }), [ek, Ck, Xk, Sk])
    }
    var Jd = Ck(40178),
      Pd = Ck(5199),
      xd = Ck(40190),
      cd = Ck(42283),
      Ad = Ck(931),
      yd = Ck(7119),
      Ud = Ck(40158);
    new URLSearchParams(window.location.search);
    const Rd = {
      wear: {},
      armour: null,
      fps: null,
      costAware: !0
    };
    var ld = Ck(43182);
    var pd = Ck(1644),
      nd = Ck(42433);
    let fd = 0;

    function Zd(kk, ek) {
      (0, Tk.useEffect)((() => kk ? function(kk) {
        const ek = performance.now(),
          Ck = (0, cd.i)();
        let Xk = !1;
        const Sk = () => {
            var Sk;
            if (Xk) return;
            Xk = !0, document.removeEventListener("visibilitychange", Tk);
            const wk = Ck(),
              ik = performance.now() - ek;
            if (ik < 1e3 || fd >= 10) return;
            fd++;
            const Gk = ik / 1e3;
            (0, pd.logClientMeasurement)("inventory_character_draws", {
              seconds: Math.round(10 * Gk) / 10,
              draws: wk.draws,
              draws_per_s: Math.round(wk.draws / Gk * 10) / 10,
              draw_ms: 0 === wk.draws ? 0 : Math.round(wk.costMs / wk.draws * 100) / 100,
              draw_max_ms: Math.round(100 * wk.maxMs) / 100,
              main_ms_per_s: Math.round(wk.costMs / Gk * 10) / 10
            }, {
              mode: kk,
              backend: null !== (Sk = (0, nd.R)()) && void 0 !== Sk ? Sk : "none",
              cost: "pass"
            })
          },
          Tk = () => {
            "hidden" === document.visibilityState && Sk()
          };
        return document.addEventListener("visibilitychange", Tk), Sk
      }(ek) : void 0), [kk, ek])
    }
    var qd = Ck(5018);
    const bd = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${Qe.c}`,
      rd = ".EffectInfosWrapper, .ChatIcons",
      Md = {
        height: 0,
        top: 0
      };

    function jd(kk) {
      let {
        show: ek
      } = kk;
      const Ck = (0, Tk.useRef)(null),
        {
          isTouchScreen: Xk
        } = (0, Ak.r)(["isTouchScreen"]),
        {
          height: Sk,
          top: wk
        } = function(kk, ek, Ck) {
          const [Xk, Sk] = (0, Tk.useState)(Md), wk = (0, Tk.useCallback)((kk => {
            (0, wi.flushSync)((() => {
              Sk((ek => ek.height === kk.height && ek.top === kk.top ? ek : kk))
            }))
          }), []);
          return (0, Tk.useLayoutEffect)((() => {
            var Xk;
            const Sk = null === (Xk = kk.current) || void 0 === Xk ? void 0 : Xk.parentElement,
              Tk = null === Sk || void 0 === Sk ? void 0 : Sk.querySelector(".InvenBody"),
              ik = null === Sk || void 0 === Sk ? void 0 : Sk.closest(".EntireInventoryWrapper");
            if (!Sk || !(Tk instanceof HTMLElement) || !(ik instanceof HTMLElement)) return;
            const Gk = () => {
              if ("column" === getComputedStyle(Tk).flexDirection) return void wk(Md);
              const kk = Sk.getBoundingClientRect().left,
                ek = Tk.getBoundingClientRect(),
                Xk = ik.getBoundingClientRect().left + (parseFloat(getComputedStyle(ik).paddingLeft) || 0),
                Gk = Ck ? function() {
                  const kk = document.querySelector(".InGameHeaderAndChat");
                  if (!(kk instanceof HTMLElement) || null === kk.querySelector(".Chat")) return null;
                  const ek = kk.getBoundingClientRect();
                  if (0 === ek.width) return null;
                  const Ck = parseFloat(getComputedStyle(kk).maxHeight),
                    Xk = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                    Sk = Number.isFinite(Ck) ? Ck : Math.min(22 * Xk, .4 * window.innerHeight);
                  return {
                    floor: ek.top + Sk,
                    right: ek.right
                  }
                }() : null,
                Vk = Sk.getBoundingClientRect().top,
                Yk = Ck => {
                  const Xk = kk - Ud.h - Ck * yd.c,
                    Sk = null !== Gk && Gk.right > Xk ? Gk.floor : -1 / 0,
                    Tk = Math.ceil(Math.max(ek.top + (ek.height - Ck * (1 - Ud.g)) / 2, Sk) - Vk);
                  return {
                    top: Tk,
                    height: Math.min(Ck, Math.floor((ek.bottom - Vk - Tk) / (1 - Ud.g)))
                  }
                },
                dk = (0, Ud.v)(kk - Xk, ek.height);
              if (0 === dk) return void wk(Md);
              const uk = ek.top + (ek.height - dk * (1 - Ud.g)) / 2,
                Kk = null !== Gk && Gk.floor > uk ? ek.bottom : uk + dk * (1 - Ud.g);
              let Qk = Xk;
              for (const Ck of document.querySelectorAll(bd)) {
                const ek = Ck.getBoundingClientRect();
                ek.width > 0 && ek.height > 0 && ek.left < kk && ek.top < Kk && ek.bottom > uk && "visible" === getComputedStyle(Ck).visibility && (Qk = Math.max(Qk, ek.right))
              }
              const Jk = (0, Ud.v)(kk - Qk, ek.height);
              let Pk = Yk(Jk);
              if (null !== Gk) {
                const ek = Yk(Math.min(Jk, Math.floor((kk - Ud.h - Gk.right) / yd.c)));
                Pk = ek.height >= Pk.height ? ek : Pk
              }
              wk(Pk.height < Ud.l ? Md : Pk)
            };
            let Vk = null;
            const Yk = () => {
                Vk ??= (0, Ad.h)((() => {
                  Vk = null, Gk()
                }), {
                  timeoutMs: 1e3
                })
              },
              dk = ek ? Gk : Yk,
              uk = new ResizeObserver(dk);
            uk.observe(Sk), uk.observe(Tk), uk.observe(ik);
            for (const kk of document.querySelectorAll(rd)) uk.observe(kk);
            const Kk = document.querySelector(".TopLeftElements");
            ek && Ck && null !== Kk && uk.observe(Kk);
            const Qk = new MutationObserver(dk),
              Jk = document.querySelector(".InGameUi");
            return null !== Jk && Qk.observe(Jk, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              var kk;
              uk.disconnect(), Qk.disconnect(), null === (kk = Vk) || void 0 === kk || kk()
            }
          }), [kk, ek, Ck, wk]), Xk
        }(Ck, ek, !Xk),
        Gk = Sk > 0,
        Vk = ek && Gk,
        [Yk, uk] = (0, Tk.useState)((() => (0, Ud.o)(Ld(Qk.gameBridge.latest("inventory").player)))),
        {
          rig: Kk,
          warmed: Jk,
          wornNow: xk
        } = function(kk, ek, Ck, Xk) {
          var Sk;
          const wk = (0, Tk.useRef)(null),
            [ik, Gk] = (0, Tk.useState)(!1),
            [Vk, Yk] = (0, Tk.useState)(!1),
            dk = (0, Pk.i)(),
            {
              userContext: uk
            } = (0, HS.b)(),
            Kk = (0, mk.h)("players", (kk => {
              var ek, Ck;
              const Xk = null === kk.localId ? null : null !== (ek = null === (Ck = kk.byId[kk.localId]) || void 0 === Ck ? void 0 : Ck.cosmetics) && void 0 !== ek ? ek : null;
              return null === Xk ? null : JSON.stringify(Xk)
            })),
            Jk = (0, Tk.useMemo)((() => ({
              ...null === Kk ? uk.getPlayerCosmetics() : JSON.parse(Kk),
              ...Rd.wear
            })), [Kk, uk]),
            xk = (0, Tk.useRef)(Jk),
            ck = (0, Tk.useRef)(new Map),
            Ak = (0, Tk.useCallback)((() => {
              const kk = wk.current;
              if (null !== kk)
                for (const Ck of gG.s) {
                  var ek;
                  const Xk = null !== (ek = xk.current[Ck]) && void 0 !== ek ? ek : (0, Pd.d)(Ck);
                  ck.current.get(Ck) !== Xk && (ck.current.set(Ck, Xk), kk.setCosmetic(Ck, Xk))
                }
            }), []);
          (0, Tk.useEffect)((() => {
            if (!Vk && Ck) {
              if (!ek) return dk.whenShown((() => function(kk) {
                let ek, Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ld.b,
                  Xk = 0,
                  Sk = 0;
                const Tk = () => {
                  const wk = Ck();
                  null !== wk ? (Sk ||= performance.now() + 9e4, Xk = wk ? Xk + 1 : 0, Xk >= 4 || performance.now() >= Sk ? kk() : ek = setTimeout(Tk, 500)) : 0 === Sk && kk()
                };
                return ek = setTimeout(Tk, 6e3), () => {
                  clearTimeout(ek)
                }
              }((() => {
                Yk(!0)
              }))));
              Yk(!0)
            }
          }), [Vk, Ck, ek, dk]), (0, Tk.useEffect)((() => {
            const ek = kk.current;
            if (!Vk || null === ek) return;
            const Ck = xd.h.openCharacter(ek, "player");
            wk.current = Ck, Ck.setStill(!0), ck.current.clear(), Ak(), Ck.setArmour(Ld(Qk.gameBridge.latest("inventory").player));
            const Xk = (0, cd.s)();
            let Sk = !1;
            const Tk = Ck.ready.then((() => {
              if (!Sk) return Promise.all(gG.s.map((kk => Ck.untilDrawn(kk))))
            })).then((() => {
              var kk;
              return Sk || null === (kk = Ck.untilShown) || void 0 === kk ? void 0 : kk.call(Ck)
            }));
            let ik;
            const Yk = new Promise((kk => {
              ik = setTimeout(kk, 1e4)
            }));
            return Promise.race([Tk, Yk]).catch((kk => {
              console.warn("[inventory-character] the character couldn't draw", kk)
            })).finally((() => {
              Xk(), Sk || Gk(!0)
            })), () => {
              Sk = !0, clearTimeout(ik), Xk(), wk.current = null, Ck.close()
            }
          }), [Vk, kk, Ak]), (0, Tk.useEffect)((() => {
            xk.current = Jk;
            const kk = wk.current;
            if (null === kk) return;
            if (Ak(), !ek) return void kk.setParked(ik);
            let Ck = requestAnimationFrame((() => {
              Ck = requestAnimationFrame((() => {
                kk.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(Ck)
            }
          }), [ek, ik, Jk, Ak]);
          const yk = null !== (Sk = Rd.fps) && void 0 !== Sk ? Sk : Ud.e,
            Uk = "still" === yk ? null : yk,
            Rk = (0, Ud.w)(Xk, (0, Ud.x)(Jk), null === Uk),
            lk = "still" !== Rk;
          return (0, Tk.useEffect)((() => {
            const kk = wk.current;
            if (!Vk || null === kk || !lk || null === Uk) return;
            kk.setStill(!1);
            const Ck = ek && Uk > 0 ? (0, cd.s)(Uk, {
              costAware: Rd.costAware
            }) : void 0;
            return () => {
              null === Ck || void 0 === Ck || Ck(), kk.setStill(!0)
            }
          }), [Vk, ek, lk, Uk]), Zd(Vk && ek, Rk), (0, Tk.useEffect)((() => {
            const ek = kk.current;
            if (!Vk || null === ek) return;
            const Ck = new ResizeObserver((kk => {
              let [ek] = kk;
              const {
                width: Ck,
                height: Xk
              } = ek.contentRect;
              var Sk;
              Ck > 0 && Xk > 0 && (null === (Sk = wk.current) || void 0 === Sk || Sk.resize(Ck, Xk))
            }));
            return Ck.observe(ek), () => {
              Ck.disconnect()
            }
          }), [Vk, kk]), {
            rig: wk,
            warmed: ik,
            wornNow: Jk
          }
        }(Ck, Vk, Gk, Yk),
        ck = Vk && !Jk;
      (0, mk.c)("inventory", (kk => {
        var ek;
        let {
          player: Ck
        } = kk;
        const Xk = Ld(Ck);
        null === (ek = Kk.current) || void 0 === ek || ek.setArmour(Xk), uk((0, Ud.o)(Xk))
      }));
      const yk = Math.round(Sk * yd.c);
      return (0, dk.jsx)("div", {
        ref: Ck,
        className: ik()("InventoryCharacter", {
          InventoryCharacterHidden: !Vk,
          InventoryCharacterLoading: ck
        }),
        style: {
          height: Sk,
          width: yk,
          right: `calc(100% + ${Ud.h}px)`,
          top: wk
        },
        "aria-hidden": !0,
        children: ck && (0, dk.jsx)(qd.h, {
          outfit: xk
        })
      })
    }

    function Ld(kk) {
      var ek;
      return null !== (ek = function(kk) {
        const ek = Rd.armour;
        return null === ek ? null : Uint32Array.from(RY.c, (Ck => {
          const Xk = kk(`${ek.material} ${Ck}`);
          return void 0 === Xk ? 0 : Xk | ek.tier << 16
        }))
      }(JT.d)) && void 0 !== ek ? ek : (0, Ud.r)(kk, JT.d)
    }
    const zd = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      hd = zd || "beside" === ii.c.inventory_character_v1;
    const Dd = (0, Tk.memo)((function(kk) {
      var ek;
      let {
        show: Ck,
        onOpen: Xk,
        onClose: Sk,
        variation: wk
      } = kk;
      const Gk = (0, Tk.useRef)(null),
        Yk = (0, Tk.useRef)(null),
        {
          adsDue: uk,
          showAds: Kk
        } = function(kk) {
          const [ek, Ck] = (0, Tk.useState)(!0), [Xk, Sk] = (0, Tk.useState)(!1), wk = (0, Tk.useRef)(null), ik = (0, Tk.useRef)(null), Gk = (0, yk.i)("_shield"), Vk = (0, Tk.useRef)(null), Yk = (0, yk.i)("_health"), dk = (0, Tk.useRef)(null);

          function uk(kk) {
            const ek = Date.now() + kk;
            ek < ik.current || (Ck(!1), clearTimeout(wk.current), ik.current = ek, wk.current = setTimeout((() => {
              Ck(!0)
            }), kk))
          }
          return (0, Tk.useEffect)((() => {
            uk(iV);
            const kk = TV.d.subscribe("requestingPlayVideoAd", (() => {
              uk(iV)
            }));
            return () => {
              clearTimeout(wk.current), TV.d.unsubscribe(kk)
            }
          }), []), (0, Tk.useEffect)((() => {
            (Vk.current > Gk || dk.current > Yk) && uk(6e4), Vk.current = Gk, dk.current = Yk
          }), [Gk, Yk]), (0, Tk.useEffect)((() => {
            let ek = null;
            return kk ? ek = setTimeout((() => {
              Sk(!0)
            }), 250) : Sk(!1), () => {
              clearTimeout(ek)
            }
          }), [kk]), {
            adsDue: ek,
            showAds: ek && Xk
          }
        }(Ck),
        {
          hideAds: Jk
        } = (0, Ak.r)(["hideAds"]),
        {
          onFit: xk,
          onFilled: ck,
          waitsForCards: Uk
        } = function(kk, ek) {
          const [Ck, Xk] = (0, Tk.useState)(null), [Sk, wk] = (0, Tk.useState)(!1), [ik, Gk] = (0, Tk.useState)(uV), [Vk, Yk] = (0, Tk.useState)("none"), dk = (0, dV.h)(), uk = (0, YV.e)("top"), Kk = null === Ck ? 1 / 0 : (window.innerWidth - Ck.width) / 2 - uk.width / 2 * (0, Zk.getRemInPx)(), Qk = dk > Kk, Jk = Kk < 38 * (0, Zk.getRemInPx)(), Pk = Qk && "under" !== Vk, xk = ek && !Pk && null !== Ck;
          (0, Tk.useLayoutEffect)((() => {
            if (!xk) return;
            const kk = () => {
              uV = Sk, Gk(Sk)
            };
            if (Sk) return void kk();
            const ek = setTimeout(kk, GV.c);
            return () => {
              clearTimeout(ek)
            }
          }), [xk, Sk]);
          const ck = kk && ik && null !== Ck;
          (0, Tk.useLayoutEffect)((() => {
            0 === dk ? Yk(ck ? Jk ? "under" : "beside" : "none") : ck && !Qk && Yk((kk => "none" === kk ? "beside" : kk))
          }), [dk, Qk, Jk, ck]);
          const Ak = "none" !== Vk;
          (0, Tk.useLayoutEffect)((() => ((0, dV.c)(Ak), () => {
            (0, dV.c)(!1)
          })), [Ak]);
          const yk = (0, VV.usePurchasesAllowed)(),
            Uk = null !== Ck && Ak ? `calc(${Ck.height}px + ${uk.height+(yk?1.6:0)}rem)` : null;
          return (0, aC.e)("InventoryAdUnderToasts", null !== Uk && "under" === Vk), (0, Tk.useLayoutEffect)((() => {
            if (null === Uk) return;
            const kk = document.documentElement.style;
            return kk.setProperty("--inventory-ad-height", Uk), () => {
              kk.removeProperty("--inventory-ad-height")
            }
          }), [Uk]), {
            onFit: Xk,
            onFilled: wk,
            waitsForCards: Pk
          }
        }(Ck && uk && !Jk, Ck && Kk && !Jk);
      (0, Vk.i)(eV.b, null);
      const Rk = (0, eV.h)(),
        lk = Rk.some((kk => kk.panel)),
        {
          userContext: pk
        } = (0, HS.b)(),
        nk = (0, mk.h)("inventory", (kk => {
          const ek = kk.chest;
          return null !== ek && (PY(ek.numSlots) || yY(ek, pk.whamm))
        })),
        fk = (0, Jd.b)(Ck),
        ak = (0, SV.c)(Ck && fk),
        qk = (0, Jd.b)(Ck);
      (0, Tk.useEffect)((() => {
        Ck && (zd || (0, ii.m)("inventory_character_v1"))
      }), [Ck]);
      const [bk, rk] = (0, Tk.useState)([]), Mk = (0, Tk.useCallback)((kk => {
        rk((ek => ek.filter((ek => ek.id !== kk))))
      }), []), jk = (0, Tk.useRef)(null), Lk = (0, Tk.useRef)(0), zk = (0, Tk.useCallback)((() => {
        jk.current && (Lk.current = jk.current.scrollTop), Sk()
      }), [Sk]), hk = (0, tk.f)(), Dk = (0, yk.i)("inventoryItemsMoveable") && !hk, Ek = (0, yk.i)("canCraft"), {
        clientEscMenuOptions: sk
      } = (0, Ak.r)(["clientEscMenuOptions"]), Ik = (0, Tk.useRef)(null);
      Ik.current || (Ik.current = new wd(Qk.gameBridge.latest("inventory").player));
      const Hk = Ik.current,
        {
          draggedDomRef: vk,
          draggedInfoRef: Nk,
          specialItemRef: Bk,
          hoverInfoDomRef: Fk,
          longHoldSplitInfoRef: ke,
          currHoveredIdx: ee,
          currHoveredDisplayInfo: Ce,
          displayDraggedItemName: Xe,
          forceRerenderIfVisible: Se,
          removeDraggedInfoRef: oe,
          checkDraggedItemConsistencyWithInven: Te,
          refreshDraggedAttributes: ie,
          swapSlots: Ve,
          getPointerDownForIdx: Ye,
          getPointerUpForIdx: de,
          getSetHovering: ue,
          setCurrHoveredDisplayInfo: Ke,
          moveFollowerTo: Qe
        } = Td({
          show: Ck,
          close: zk,
          canCraft: Ek,
          variation: wk,
          inventoryItemsMoveable: Dk,
          setCraftFlyAnims: rk
        });
      (0, Tk.useEffect)((() => {
        const kk = !Ck && null !== Qk.gameBridge.latest("inventory").chest;
        if (kk && Qk.gameBridge.send("closeChest", null), Ck || (Hk.clearMarks(), ue(null)(!1)), kk) {
          oV.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [Ck]), (0, mk.c)("chestToggled", (kk => {
        if (kk ? Xk() : Ck && zk(), kk) {
          oV.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Je = (0, Pk.i)(),
        Pe = (0, Tk.useRef)(!1);
      (0, mk.c)("inventory", (kk => {
        let {
          player: ek
        } = kk;
        const Xk = (0, tk.b)();
        var Sk, Tk, wk;
        (Xk && !Pe.current && Hk.clearMarks(), Hk.update(ek, !Ck && Je.shown && !Xk && !Pe.current), Pe.current = Xk, Bk.current) && (Bk.current = (Tk = Bk.current, wk = null !== (Sk = ek[Bk.current.idx]) && void 0 !== Sk ? Sk : null, EY(Tk, wk) ? (Tk.attributes = wk.attributes, null !== wk.amount && Tk.amount > wk.amount && (Tk.amount = wk.amount), Tk) : null));
        ie(), null !== ee && ue(ee)(!0), Se()
      })), (0, Tk.useEffect)((() => (Qk.gameBridge.send("setInventoryOpen", Ck), () => {
        Qk.gameBridge.send("setInventoryOpen", !1)
      })), [Ck]);
      const xe = (kk, ek) => {
        if (hk) return;
        if (kk === Ok) return void(kk => {
          const ek = Bk.current;
          if (!ek || null === (0, gk.j)(Qk.gameBridge.latest("inventory"), ek.idx)) return;
          const Ck = kk ? Math.max(ek.amount, 1) : 1,
            Xk = ek.amount - Ck;
          if (!Qk.gameBridge.send("removeInventoryItem", {
              slot: ek.idx,
              amount: Ck,
              drop: !0
            })) return;
          const Sk = Bk.current;
          Sk && (Sk.amount = Math.min(Sk.amount, Xk), Sk.amount <= 0 && (Bk.current = null)), Se()
        })(ek);
        const Ck = Qk.gameBridge.latest("inventory");
        if (null !== kk && !Dk && (0, gk.k)(Ck, kk)) return;
        const Xk = null === kk ? null : (0, gk.j)(Ck, kk);
        if (null !== Xk) {
          var Sk, Tk, wk;
          const Ck = ek && null !== (Sk = Xk.amount) && void 0 !== Sk ? Sk : 1;
          Qk.gameBridge.send("removeInventoryItem", {
            slot: kk,
            amount: Ck,
            drop: !0
          }), kk === (null === (Tk = Nk.current) || void 0 === Tk ? void 0 : Tk.idx) && (Nk.current.amount -= Ck, Nk.current.amount <= 0 && oe(), Se()), kk === (null === (wk = Bk.current) || void 0 === wk ? void 0 : wk.idx) && (Bk.current = null, Se())
        }
      };
      (0, mk.c)("inventoryDropRequested", (kk => {
        Ck && ee !== Ok && xe(ee, kk)
      }));
      const ce = (kk, ek) => {
        if (!Dk) return;
        let Ck = ek;
        if (ek === Ok) {
          if (!Bk.current) return;
          Ck = Bk.current.idx
        }
        const Xk = Ve(kk, Ck);
        if (Xk && Nk.current && (Nk.current.idx === Ck ? Nk.current.idx = kk : Nk.current.idx === kk && (Nk.current.idx = Ck)), Xk && ek === Ok) {
          const kk = (0, gk.j)(Qk.gameBridge.latest("inventory"), Ck);
          Bk.current = kk ? {
            idx: Ck,
            name: kk.name,
            attributes: kk.attributes,
            amount: (0, gk.e)(kk)
          } : null
        }
        Se()
      };
      (0, mk.c)("numberKeyPressed", (kk => {
        null !== ee && Ck && ce(kk - 1, ee)
      })), (0, Tk.useEffect)((() => {
        Ck || (Bk.current = null, oe(), Ke(null))
      }), [Ck, oe, Ke, Bk]), (0, Tk.useEffect)((() => {
        hk && (Bk.current = null, oe())
      }), [hk, oe, Bk]);
      const Ae = Bk.current;
      (0, Tk.useEffect)((() => {
        ee === Ok && ue(Ok)(!0)
      }), [Ae, ee, ue]);
      const ye = () => {
        Te(), ie(), Se()
      };
      (0, mk.c)("chestRefreshed", ye), (0, mk.c)("inventorySynced", ye);
      const [Ue, Re] = (0, Tk.useState)(new Map), le = null !== (ek = Ue.get(wk)) && void 0 !== ek ? ek : null, pe = (kk, ek) => {
        Re((Ck => {
          const Xk = Ck.get(kk);
          return Xk && Xk.name === ek.name && Xk.eG === ek.eG ? Ck : new Map(Ck).set(kk, ek)
        }))
      };
      (0, Vk.h)("craftingRecipesEdited", (() => {
        Se()
      })), (0, Vk.h)(DV.c, (kk => {
        let {
          variation: ek,
          itemName: Ck
        } = kk;
        pe(ek, {
          name: Ck,
          eG: 0
        })
      }));
      const [ne, fe] = (0, Tk.useState)(null), [Ze, ae] = (0, Tk.useState)(null);
      (0, mk.c)("enchantingTableOpened", (kk => {
        let {
          position: ek,
          blockName: Ck
        } = kk;
        fe(ek), ae(Ck)
      }));
      const [qe, be] = (0, Tk.useState)(""), [re, Me] = (0, Tk.useState)(null);
      (0, Tk.useEffect)((() => {
        Ck && jk.current && (jk.current.scrollTop = Lk.current)
      }), [Ck]);
      return Qd({
        show: Ck,
        itemsMoveable: Dk,
        draggedInfoRef: Nk,
        specialItemRef: Bk
      }), Vd({
        show: Ck,
        close: zk,
        draggedInfoRef: Nk,
        specialItemRef: Bk,
        getPointerDownForIdx: Ye,
        getPointerUpForIdx: de,
        getSetHovering: ue,
        moveFollowerTo: Qe,
        removeDraggedInfoRef: oe,
        dropFromIdx: xe,
        swapWithHotbar: ce
      }), (0, Tk.useEffect)((() => {
        ze({
          draggedInfo: Nk.current,
          specialItemInfo: Bk.current,
          setHovered: ue,
          pointerDown: Ye,
          pointerUp: de,
          variation: Ek ? wk : void 0,
          craftFlyAnims: bk
        })
      })), (0, Tk.useEffect)((() => he), []), (0, dk.jsxs)(qS.d, {
        show: Ck,
        style: {
          touchAction: Ck ? "none" : void 0
        },
        children: [Nk.current && (0, dk.jsx)(KV, {
          draggedInfo: Nk.current,
          toAddRef: vk
        }), Nk.current && Xe && (0, dk.jsx)(QV, {
          className: "DraggedInvenItemName",
          displayInfo: od(Nk.current),
          domRef: null
        }), !Nk.current && Ce && (0, dk.jsx)(QV, {
          displayInfo: Ce,
          domRef: Fk
        }), ke.current && Nk.current && (0, dk.jsx)(JV, {
          info: ke.current,
          draggedInfo: Nk.current
        }), bk.map((kk => (0, dk.jsx)(Ge, {
          anim: kk,
          onComplete: Mk
        }, kk.id))), (0, dk.jsx)(lS.e, {
          show: Ck,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: zk,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: Ye(-1),
          pointerUp: de(-1),
          doGameplayStartStopOnShow: !0
        }), fk && (0, dk.jsxs)("div", {
          ref: ak,
          className: "EntireInventoryWrapper",
          children: [(0, dk.jsx)("div", {
            ref: Gk,
            className: "InventoryAdOuter",
            children: (0, ko.l)() && (0, dk.jsx)(fS.e, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Gk
              },
              verticalAlign: "start",
              showing: Ck && Kk && !Uk,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none",
              onFit: xk,
              onFilled: ck
            })
          }), (0, dk.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, dk.jsxs)("div", {
              className: ik()("Inventory", {
                WithGameButtons: Rk.length > 0,
                WithPanelButtons: lk,
                WideChestOpen: nk
              }),
              children: [(0, dk.jsx)("div", {
                className: "InventoryFiller"
              }), (0, dk.jsx)(XV, {
                show: Ck,
                buttons: Rk
              }), (0, dk.jsxs)("div", {
                className: "InvenBody",
                children: [(0, dk.jsx)(UY, {
                  variation: wk,
                  canCraft: Ek,
                  show: Ck,
                  creativeMounted: qk,
                  specialItemRef: Bk,
                  draggedInfo: Nk.current,
                  getSetHovering: ue,
                  getPointerDownForIdx: Ye,
                  getPointerUpForIdx: de,
                  enchantingTablePosition: ne,
                  enchantingTableBlockName: Ze,
                  selectedCraftable: le,
                  dispatchSelectedCraftable: kk => {
                    pe(wk, kk)
                  },
                  creativeScrollDiv: jk,
                  creativeSearchVal: qe,
                  setCreativeSearchVal: be,
                  creativeCategory: re,
                  setCreativeCategory: Me,
                  onCraft: function(kk, ek) {
                    let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (Te(), (kk || Ck.length > 0) && rk((ek => {
                        const Xk = [...ek],
                          Sk = ek.filter((kk => "ingredient" === kk.kind)).length;
                        for (const kk of Ck.slice(0, Math.max(0, 24 - Sk))) Xk.push({
                          id: we(),
                          ...kk,
                          to: kk.to
                        });
                        return kk && Xk.push({
                          id: we(),
                          ...kk,
                          to: (0, gk.f)(kk.ti)
                        }), Xk
                      })), null !== ek && Dk) {
                      var Xk;
                      const kk = Qk.gameBridge.latest("inventory");
                      (0, Wk.ub)(null === (Xk = (0, gk.j)(kk, ek)) || void 0 === Xk ? void 0 : Xk.name) ? Ye(ek)({
                        button: 0,
                        shiftKey: !0
                      }): Ve(ek, kk.selectedSlot)
                    }
                  }
                }), (0, dk.jsx)(aY, {
                  draggedInfo: Nk.current,
                  specialItemInfo: Bk.current,
                  craftFlyAnims: bk,
                  getSetHovering: ue,
                  getPointerDownForIdx: Ye,
                  getPointerUpForIdx: de,
                  variation: wk,
                  canCraft: Ek,
                  isNewSlot: kk => sk.showNewItemIndicator && Hk.isNew(kk)
                })]
              }), hd && (0, dk.jsx)(jd, {
                show: Ck && !hk
              })]
            }), (0, dk.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, dk.jsx)("div", {
                ref: Yk,
                className: "InventoryAd",
                children: (0, dk.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var Ed = Ck(1988);
    const sd = (0, Tk.memo)((function(kk) {
      let {
        show: ek,
        onOpen: Ck,
        onClose: Xk
      } = kk;
      const Sk = (0, Tk.useRef)(0),
        wk = () => (0, Ed.j)() && !(0, Ed.s)() && Sk.current <= 2;
      ek = wk() && ek;
      const ik = () => {
        Sk.current++, Xk()
      };
      (0, Vk.h)("ctrlCrouchWithoutFullscreen", (() => {
        wk() && Ck()
      })), (0, Vk.h)("displaymodeFullscreenChange", (kk => {
        ek && kk && ik()
      }));
      const Gk = "crazygames" === zS.siteUsed;
      return (0, dk.jsx)(lS.e, {
        close: ik,
        escDoesExit: !0,
        show: ek,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, dk.jsxs)(nS.e, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, dk.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Gk && (0, dk.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, dk.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, dk.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Gk && (0, dk.jsx)(ZS.i, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, Ed.w)(), ik()
              },
              children: (0, dk.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, dk.jsx)(ZS.S, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                ik()
              },
              children: (0, dk.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var Id = Ck(6236),
      td = Ck(6248),
      Wd = Ck(6043),
      Hd = Ck(6188),
      vd = Ck(7214),
      md = Ck(7217);

    function Od(kk, ek) {
      return (0, Hd.m)(!0, kk, ek) ? () => {
        !async function(kk) {
          await Wd.c.refresh();
          const {
            data: ek,
            failed: Ck
          } = Wd.c.getState();
          if (null === ek || Ck) return;
          const Xk = Wd.c.getExclusion(kk);
          if ("blocked" === Xk) return;
          const Sk = null === Xk;
          LX.NotificationProvider.showCustomPopup({
            body: ek => {
              const Ck = Ck => ({
                text: vd.k[Ck].text,
                onClick: () => {
                  ek(), (0, md.d)(Ck, kk, null)
                }
              });
              return (0, dk.jsx)(Ci.n, {
                title: Sk ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: kk
                  }
                },
                secondary: Sk ? Ck("ignore") : void 0,
                confirm: Ck("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: ek
                },
                tone: "destructive"
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(kk)
      } : null
    }
    Ck(6244);
    const gd = (0, Tk.memo)((function(kk) {
      let {
        show: ek,
        onOpen: Ck,
        onClose: Xk
      } = kk;
      const [Sk, wk] = (0, Tk.useState)(""), [ik, Gk] = (0, Tk.useState)(""), [Yk, uk] = (0, Tk.useState)(null), [Kk, Jk] = (0, Tk.useState)(null), Pk = (0, mk.i)("hiddenPlayerNames"), xk = {
        kind: "worldCodeLine",
        onSubmit: (kk, ek) => {
          Xk(), Qk.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: Kk,
            policy: kk,
            details: ek
          })
        }
      }, ck = {
        kind: "player",
        shownPlayerName: (0, eG.e)(Sk, Pk),
        onSubmit: (kk, ek) => {
          Xk(), (0, td.b)({
            playerId: ik,
            playerName: Sk,
            chatMsgId: Kk,
            policyId: kk,
            details: ek,
            onAccepted: Od(Sk, Pk)
          })
        }
      };
      return (0, Vk.h)("OpenReportMenu", (kk => {
        let {
          playerEId: ek,
          playerName: Xk,
          Qw: Sk,
          serverChatMsgId: Tk
        } = kk;
        Gk(ek), wk(Xk), uk(Sk), Jk(Tk), Ck()
      })), (0, dk.jsx)(lS.e, {
        show: ek,
        close: Xk,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, dk.jsx)(nS.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: ek && (0, dk.jsx)(Id.d, {
            reported: null === ik ? xk : ck,
            chatMessage: Yk,
            inGame: !0,
            onCancel: Xk
          })
        })
      })
    }));
    var Nd = Ck(6266),
      Bd = Ck(42708),
      Fd = Ck(6025),
      ku = Ck(6242);
    const eu = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Cu = (0, Tk.memo)((function(kk) {
        var ek, Ck;
        let {
          show: Xk,
          onOpen: Sk,
          onClose: wk
        } = kk;
        const {
          t: ik
        } = (0, Rk.D)(), [Gk, Yk] = (0, Tk.useState)(null), [uk, Kk] = (0, Tk.useState)(0), [Jk, Pk] = (0, Tk.useState)(null);
        (0, Vk.h)("OpenDiscordReportBox", (kk => {
          let {
            playerId: ek,
            policyId: Ck
          } = kk;
          Qk.gameBridge.send("requestDiscordReportKey", ek), Pk((0, Nd.b)(Ck)), Yk(null), Kk(0), Sk()
        })), (0, Vk.h)("setDiscordReportKey", Yk);
        const xk = Xk && null === Gk;
        (0, Tk.useEffect)((() => {
          if (!xk) return;
          const kk = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), Yk({
              BX: null,
              FX: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(kk)
          }
        }), [xk]);
        const ck = null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.BX) && void 0 !== ek ? ek : null,
          Ak = null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.FX) && void 0 !== Ck ? Ck : null;
        return (0, dk.jsx)(lS.e, {
          show: Xk,
          close: wk,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, dk.jsx)(nS.e, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, dk.jsxs)(Ci.n, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === Ak ? "report:discordReportDescription" : void 0,
              confirm: null === Ak ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Bd.b, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === Ak ? "general:cancel" : "general:ok",
                onClick: wk
              },
              padStartsOn: "cancel",
              children: [null !== Ak && (0, dk.jsx)(ku.c, {
                children: ik(eu[Ak])
              }), null === Ak && (0, dk.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, dk.jsx)(nS.e, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== ck && void 0 !== ck ? ck : ik("report:loadingReportKey")
                }), (0, dk.jsx)(ZS.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    (0, Fd.k)(ck).then((() => {
                      Kk(Date.now())
                    }), (kk => {
                      console.error("Failed to copy report key:", kk)
                    }))
                  },
                  disabled: Date.now() - uk < 1e3 || !ck,
                  children: Date.now() - uk < 1e3 ? ik("general:copied") : ik("general:copy")
                })]
              }), null === Ak && null !== Jk && (0, dk.jsx)(ku.c, {
                children: ik(Jk.translationKey, Jk.params)
              })]
            })
          })
        })
      })),
      Xu = {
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
      Su = (0, Tk.memo)((function(kk) {
        let {
          show: ek,
          onOpen: Ck,
          onClose: Xk
        } = kk;
        const [Sk, wk] = (0, Tk.useState)(null), ik = (0, Tk.useRef)(0), Gk = (0, Tk.useRef)(null), {
          t: Yk
        } = (0, Rk.D)();
        (0, Vk.h)("EditCustomLobbyBlock", (kk => {
          let {
            pos: ek
          } = kk;
          wk(ek), null !== ek && Ck(), Gk.current.scrollTo(0, ik.current)
        }));
        const uk = kk => {
          Qk.gameBridge.send("setCustomLobbyBlock", {
            pos: Sk,
            blockName: kk
          }), Xk()
        };
        return (0, dk.jsx)(lS.e, {
          className: "CustomLobbyBlockEditorOuter",
          close: Xk,
          escDoesExit: !0,
          show: ek,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, dk.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Gk,
            onScroll: () => {
              ik.current = Gk.current.scrollTop
            },
            children: (0, dk.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Xu).map((kk => {
                let [ek, Ck] = kk;
                return (0, dk.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, dk.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: Yk(ek)
                  }), (0, dk.jsx)(nS.e, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(Ck).map((kk => {
                      let [ek, {
                        tooltip: Ck,
                        blocks: Xk
                      }] = kk;
                      return (0, dk.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, dk.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [Yk(ek), (0, dk.jsx)(gi.e, {
                            hoverInfo: Yk(Ck),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, dk.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: Xk.map((kk => (0, dk.jsx)(ou, {
                            blockName: kk,
                            selectBlock: uk
                          }, kk)))
                        })]
                      }, ek)
                    }))
                  })]
                }, ek)
              }))
            })
          })
        })
      })),
      ou = (0, Tk.memo)((function(kk) {
        var ek;
        let {
          blockName: Ck,
          selectBlock: Xk
        } = kk;
        const Sk = (0, JT.d)(Ck),
          Tk = null !== (ek = void 0 === Sk ? void 0 : (0, PT.displayNameOf)(Sk)) && void 0 !== ek ? ek : Ck,
          wk = void 0 === Sk ? void 0 : (0, PT.descriptionOf)(Sk);
        return (0, dk.jsx)(gi.g, {
          tooltipInner: (0, dk.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, dk.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, dk.jsx)(Yk.c, {
                text: Tk
              })
            }), wk && (0, dk.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, dk.jsx)(Yk.c, {
                text: wk
              })
            })]
          }),
          children: (0, dk.jsx)(nS.e, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            "data-click-sound": "on",
            onClick: () => Xk(Ck),
            children: (0, dk.jsx)(Mk.d, {
              itemName: Ck,
              amount: 1
            })
          })
        }, Ck)
      }));
    var Tu = Ck(4152);

    function wu() {
      const kk = (0, mk.i)("itemInfo");
      return (0, Tk.useMemo)((() => function(kk) {
        return {
          getDefaultItemStat(ek, Ck) {
            var Xk;
            const Sk = kk[ek];
            return "description" === Ck ? null === Sk || void 0 === Sk ? void 0 : Sk.description : null !== (Xk = null === Sk || void 0 === Sk ? void 0 : Sk.displayName) && void 0 !== Xk ? Xk : ek
          }
        }
      }(kk)), [kk])
    }
    const iu = (0, Tk.memo)((function(kk) {
        var ek, Ck, Xk, Sk, wk, Gk, Yk, uk, Kk, Qk, Jk, Pk, xk, ck, Ak, yk, Uk, lk, pk, nk, fk, Zk, ak;
        let {
          togglePointerLock: qk,
          show: bk,
          onOpen: rk,
          onClose: jk
        } = kk;
        const {
          t: zk
        } = (0, Rk.D)(), hk = wu(), Ek = (0, Tk.useRef)(null), sk = (0, Tk.useRef)(Tu.b.MobHungerLevel.Hungry), Ik = (0, Tk.useRef)(null), tk = (0, Dk.e)(), Wk = (0, Tk.useRef)(null), Hk = (0, Tk.useRef)(null), vk = Ek.current;
        (0, Tk.useEffect)((() => {
          if (!bk) return;
          const kk = xd.h.openPet(Wk.current);
          return Hk.current = kk, () => {
            kk.close(), Hk.current = null
          }
        }), [bk]), (0, Tk.useEffect)((() => {
          bk && vk && Hk.current.show(function(kk) {
            var ek;
            let {
              mobType: Ck,
              mobSettings: Xk
            } = kk;
            return {
              mobType: Ck,
              variation: null !== (ek = Xk.variation) && void 0 !== ek ? ek : "default",
              metaInfo: Xk.metaInfo,
              tamed: !(0, de.L)(Xk.ownerDbId)
            }
          }(vk))
        }), [bk, vk]), (0, ES.l)(bk), (0, Tk.useEffect)((() => {
          const kk = () => {
            var kk;
            const ek = (0, OS.B)(),
              Ck = null === (kk = Ek.current) || void 0 === kk ? void 0 : kk.mobSettings.petInfo.lastFedAt,
              Xk = Tu.b.getMobHungerLevel(Ck, ek);
            if (Xk !== sk.current && (sk.current = Xk, tk()), Ik.current) {
              const kk = Tu.b.getNextStateAt(Ck, ek);
              let Xk = Math.floor((kk - ek) / 1e3),
                Sk = "";
              if (Xk > 3600) {
                Sk += Math.floor(Xk / 60 / 60).toString().padStart(2, "0"), Sk += ":", Xk %= 3600
              }
              const Tk = Xk % 60;
              Sk += Math.floor(Xk / 60).toString().padStart(2, "0"), Sk += ":", Sk += Tk.toString().padStart(2, "0"), Ik.current.textContent = Sk
            }
          };
          kk();
          const ek = setInterval(kk, 250);
          return () => {
            clearInterval(ek)
          }
        }), [vk, tk]), (0, Vk.h)("showPetUi", (kk => {
          let {
            mobType: ek,
            mobSettings: Ck
          } = kk;
          Ek.current = {
            mobType: ek,
            mobSettings: Ck
          }, bk || rk()
        }));
        const mk = null === (ek = Ek.current) || void 0 === ek ? void 0 : ek.mobSettings.health,
          Ok = null === (Ck = Ek.current) || void 0 === Ck ? void 0 : Ck.mobSettings.maxHealth,
          gk = Tu.b.getFriendshipLevelInfo(null !== (Xk = null === (Sk = Ek.current) || void 0 === Sk ? void 0 : Sk.mobSettings.petInfo.friendshipPoints) && void 0 !== Xk ? Xk : 0);
        return (0, dk.jsx)(lS.e, {
          className: "PetUIOuter",
          close: jk,
          escDoesExit: !0,
          show: bk,
          togglePointerLock: qk,
          forcePointerUnlock: bk,
          globallyUniqueKey: "PetUI",
          children: (0, dk.jsx)("div", {
            className: "PetUI",
            children: (0, dk.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, dk.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, dk.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (wk = null === (Gk = Ek.current) || void 0 === Gk ? void 0 : Gk.mobSettings.name) && void 0 !== wk ? wk : "Your Pet"
                }), (0, dk.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Wk
                })]
              }), (0, dk.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, de.L)(null === (Yk = Ek.current) || void 0 === Yk ? void 0 : Yk.mobSettings.petInfo.friendshipPoints) && (0, dk.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, dk.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: zk("mobAiPlugin:friendshipTitle")
                  }), (0, dk.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Tu.b.getIconsFromFriendshipPoints(null !== (uk = Ek.current.mobSettings.petInfo.friendshipPoints) && void 0 !== uk ? uk : 0).map(((kk, ek) => (0, dk.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: kk,
                        amount: 1
                      })
                    }, ek)))
                  }), (0, dk.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, dk.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, dk.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${gk.totalPointsForNextLevel>0?Math.max(gk.pointsIntoCurrentLevel/gk.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, dk.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Tu.b.getFriendshipBarText(gk)
                      })]
                    })
                  })]
                }), (0, dk.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, dk.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: zk("mobAiPlugin:hungerTitle")
                  }), (0, dk.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Tu.b.hungerLevelIcons[sk.current].map(((kk, ek) => (0, dk.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: kk,
                        amount: 1
                      })
                    }, ek)))
                  }), (0, dk.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [zk(Tu.b.hungerLevelTranslations[sk.current].translationKey), sk.current !== Tu.b.MobHungerLevel.Starving && !(0, de.L)(null === (Kk = Ek.current) || void 0 === Kk ? void 0 : Kk.mobSettings.petInfo.lastFedAt) && (0, dk.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [zk("mobAiPlugin:nextFeedIn", {
                        state: zk(Tu.b.hungerLevelTranslations[sk.current + 1].translationKey)
                      }), ":", " ", (0, dk.jsx)("span", {
                        ref: Ik
                      })]
                    })]
                  })]
                }), (0, dk.jsx)(gi.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, dk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: zk("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, dk.jsxs)("div", {
                    className: ik()("PetUIQuickStatsItem", {
                      Disabled: (0, de.L)(mk) || (0, de.L)(Ok)
                    }),
                    children: [(0, dk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, dk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, de.L)(mk) || (0, de.L)(Ok) ? "" : (0, dk.jsxs)(dk.Fragment, {
                        children: [Math.ceil(mk), (0, dk.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(Ok)]
                        })]
                      })
                    })]
                  })
                }), (0, dk.jsx)(gi.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, dk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: zk("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, dk.jsxs)("div", {
                    className: ik()("PetUIQuickStatsItem", {
                      Disabled: (0, de.L)(null === (Qk = Ek.current) || void 0 === Qk ? void 0 : Qk.mobSettings.attackDamage) || Ek.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, dk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, dk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Jk = Ek.current) || void 0 === Jk ? void 0 : Jk.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, dk.jsx)(gi.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, dk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: zk("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, dk.jsxs)("div", {
                    className: ik()("PetUIQuickStatsItem", {
                      Disabled: (0, de.L)(null === (Pk = Ek.current) || void 0 === Pk ? void 0 : Pk.mobSettings.secondaryAttackDamage) || Ek.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, dk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, dk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (xk = Ek.current) || void 0 === xk ? void 0 : xk.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, dk.jsx)(gi.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, dk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: zk("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, dk.jsxs)("div", {
                    className: ik()("PetUIQuickStatsItem", {
                      Disabled: (0, de.L)(null === (ck = Ek.current) || void 0 === ck ? void 0 : ck.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, dk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, dk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (Ak = null === (yk = Ek.current) || void 0 === yk || null === (Uk = yk.mobSettings.baseRunningSpeed) || void 0 === Uk ? void 0 : Uk.toFixed(2)) && void 0 !== Ak ? Ak : ""
                    })]
                  })
                }), (0, dk.jsx)(gi.g, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, dk.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: zk("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, dk.jsxs)("div", {
                    className: ik()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (lk = Ek.current) || void 0 === lk ? void 0 : lk.mobSettings.metaInfo)
                    }),
                    children: [(0, dk.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, dk.jsx)(Mk.d, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, dk.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (pk = Ek.current) || void 0 === pk ? void 0 : pk.mobSettings.metaInfo) ? (0, dk.jsx)(Lk.c, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, de.L)(null === (nk = Ek.current) || void 0 === nk ? void 0 : nk.mobSettings.tameInfo) && (0, dk.jsxs)(dk.Fragment, {
                  children: [(0, dk.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, dk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, dk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, dk.jsx)(Vu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Tu.b.feedTextColours[Tu.b.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, dk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, dk.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: Ek.current.mobSettings.petInfo.superlikedFoodKnown ? (0, dk.jsx)(Gu, {
                            food: Ek.current.mobSettings.petInfo.superlikedFood
                          }) : (0, dk.jsx)(Vu, {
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
                    }), (0, dk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, dk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, dk.jsx)(Vu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Tu.b.feedTextColours[Tu.b.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, dk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (fk = Ek.current.mobSettings.tameInfo.likedFoods) || void 0 === fk ? void 0 : fk.filter((kk => !Ek.current.mobSettings.petInfo.superlikedFoodKnown || kk !== Ek.current.mobSettings.petInfo.superlikedFood)).map((kk => (0, dk.jsx)(Gu, {
                          food: kk
                        }, kk)))
                      })]
                    }), (0, dk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, dk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, dk.jsx)(Vu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Tu.b.feedTextColours[Tu.b.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, dk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Zk = Ek.current.mobSettings.tameInfo.neutralFoods) || void 0 === Zk ? void 0 : Zk.map((kk => (0, dk.jsx)(Gu, {
                          food: kk
                        }, kk)))
                      })]
                    }), (0, dk.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, dk.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, dk.jsx)(Vu, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Tu.b.feedTextColours[Tu.b.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, dk.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (ak = Ek.current.mobSettings.tameInfo.dislikedFoods) || void 0 === ak ? void 0 : ak.map((kk => (0, dk.jsx)(Gu, {
                          food: kk
                        }, kk)))
                      })]
                    })]
                  }), Ek.current.mobSettings.tameInfo.levelUpBonuses && (0, dk.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Tu.b.MAX_LEVEL + 1
                    }).map(((kk, ek) => {
                      const Ck = ek;
                      if (0 === Ck) return null;
                      const Xk = Ek.current.mobSettings.tameInfo.levelUpBonuses[Ck],
                        Sk = Tu.b.getBonusDisplayInfo(hk, Ek.current.mobSettings, Ek.current.mobType, Xk);
                      return (0, dk.jsxs)("div", {
                        className: ik()("PetUIFeedDropContainer", {
                          Selected: Ck === Tu.b.getFriendshipLevelInfo(Ek.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, dk.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: Ck
                          }).map(((kk, ek) => (0, dk.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, dk.jsx)(Mk.d, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${Ck}-${ek}`)))
                        }), (0, dk.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Sk && (0, dk.jsx)(Vu, {
                            icon: Sk.icon,
                            displayName: Sk.displayName,
                            description: Sk.description
                          })
                        })]
                      }, Ck)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      Gu = (0, Tk.memo)((function(kk) {
        let {
          food: ek,
          includeDescription: Ck = !1
        } = kk;
        const Xk = wu(),
          Sk = Xk.getDefaultItemStat(ek, "displayName"),
          Tk = Xk.getDefaultItemStat(ek, "description");
        return (0, dk.jsx)(Vu, {
          icon: ek,
          displayName: Sk,
          description: Ck ? Tk : null
        })
      })),
      Vu = (0, Tk.memo)((function(kk) {
        let {
          icon: ek,
          displayName: Ck,
          description: Xk,
          tintColor: Sk,
          className: Tk = "PetUIFoodItem"
        } = kk;
        return (0, dk.jsx)(gi.g, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, dk.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, dk.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, dk.jsx)(Yk.c, {
                text: Ck
              })
            }), Xk && (0, dk.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, dk.jsx)(Yk.c, {
                text: Xk
              })
            })]
          }),
          children: (0, dk.jsx)("div", {
            className: Tk,
            children: (0, dk.jsx)(Mk.d, {
              itemName: ek,
              amount: 1,
              tintColor: Sk
            })
          })
        })
      }));
    var Yu = Ck(43186);

    function du(kk) {
      return "inventory" === kk
    }

    function uu(kk) {
      return () => {
        Ve.g.toggleDialog(kk)
      }
    }

    function Ku() {
      Ve.g.closeDialog()
    }
    const Qu = {
        cantCrouchIfNotFullscreen: uu("cantCrouchIfNotFullscreen"),
        makeReport: uu("makeReport"),
        makeDiscordReport: uu("makeDiscordReport"),
        editBook: uu("editBook"),
        editNameTag: uu("editNameTag"),
        inventory: () => {
          if (!Qk.gameBridge.latest("localPlayerAlive")) return void Qk.gameBridge.send("closeChest", null);
          const kk = Ve.g.topDialog();
          "inventory" === (null === kk || void 0 === kk ? void 0 : kk.menu) && null === kk.opt || Ve.g.toggleDialog("inventory")
        },
        writeOnBoard: uu("writeOnBoard"),
        codeEditor: uu("codeEditor"),
        customLobbyBlockEditor: uu("customLobbyBlockEditor"),
        ironChestPasskeyInput: uu("ironChestPasskeyInput"),
        petUi: uu("petUi")
      },
      Ju = (0, Tk.memo)((function() {
        var kk, ek;
        const Ck = (0, Ve.u)(),
          Xk = null !== (kk = null === Ck || void 0 === Ck ? void 0 : Ck.menu) && void 0 !== kk ? kk : null,
          Sk = null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.opt) && void 0 !== ek ? ek : null,
          wk = (0, mk.i)("fullInventory"),
          ik = (0, Pk.i)();
        return (0, Tk.useEffect)((() => ik.whenShown((() => Ve.g.registerDialogGate((kk => ! function(kk, ek) {
          return kk && "ironChestPasskeyInput" === ek
        }(!Qk.gameBridge.latest("localPlayerAlive"), kk)))))), [ik]), (0, Vk.h)("appManagerUpdated|menuStack", (kk => {
          const ek = (0, Ye.L)(kk);
          null !== ek && (0, oX.o)(oX.c, {
            keepsMovement: du(ek.menu)
          })
        })), (0, Tk.useEffect)((() => {
          null === Xk && (0, oX.n)(oX.c)
        }), [Xk]), (0, mk.c)("localPlayerAliveSet", (kk => {
          kk || function() {
            (0, Ze.k)();
            const kk = Ve.g.topDialog();
            null !== kk && ae.has(kk.menu) && Ve.g.closeDialog()
          }()
        })), (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(cS.g, {
            show: "clientGame" === Xk
          }), (0, dk.jsx)(sd, {
            show: "cantCrouchIfNotFullscreen" === Xk,
            onOpen: Qu.cantCrouchIfNotFullscreen,
            onClose: Ku
          }), (0, dk.jsx)(gd, {
            show: "makeReport" === Xk,
            onOpen: Qu.makeReport,
            onClose: Ku
          }), (0, dk.jsx)(Cu, {
            show: "makeDiscordReport" === Xk,
            onOpen: Qu.makeDiscordReport,
            onClose: Ku
          }), (0, dk.jsx)(kV, {
            show: "editBook" === Xk,
            onOpen: Qu.editBook,
            onClose: Ku
          }), (0, dk.jsx)(OG, {
            show: "editNameTag" === Xk,
            onOpen: Qu.editNameTag,
            onClose: Ku
          }), wk && (0, dk.jsx)(Dd, {
            show: "inventory" === Xk,
            onOpen: Qu.inventory,
            onClose: Ku,
            variation: "inventory" === Xk ? Sk : null
          }), (0, dk.jsx)(nG, {
            show: "inviteLink" === Xk,
            onClose: Ku,
            option: "inviteLink" === Xk ? Sk : null
          }), (0, dk.jsx)(si, {
            show: "retentionFeatures" === Xk,
            onClose: Ku
          }), (0, dk.jsx)(mG, {
            show: "writeOnBoard" === Xk,
            onOpen: Qu.writeOnBoard,
            onClose: Ku
          }), (0, dk.jsx)(Yu.CodeEditor, {
            show: "codeEditor" === Xk,
            onOpen: Qu.codeEditor,
            onClose: Ku,
            isLobbyCode: !1
          }), (0, dk.jsx)(Su, {
            show: "customLobbyBlockEditor" === Xk,
            onOpen: Qu.customLobbyBlockEditor,
            onClose: Ku
          }), (0, dk.jsx)(xV, {
            show: "ironChestPasskeyInput" === Xk,
            onOpen: Qu.ironChestPasskeyInput,
            onClose: Ku
          }), (0, dk.jsx)(iu, {
            togglePointerLock: !0,
            show: "petUi" === Xk,
            onOpen: Qu.petUi,
            onClose: Ku
          })]
        })
      }));
    var Pu = Ck(39980),
      xu = Ck(6391);
    var cu = Ck(6429);

    function Au(kk, ek) {
      (0, Tk.useLayoutEffect)((() => {
        let ek, Ck;
        const Xk = requestAnimationFrame((() => {
          Ck = setTimeout((() => {
            Ck = void 0;
            const Xk = kk();
            ek = "function" === typeof Xk ? Xk : void 0
          }), 0)
        }));
        return () => {
          var kk;
          cancelAnimationFrame(Xk), clearTimeout(Ck), null === (kk = ek) || void 0 === kk || kk()
        }
      }), ek)
    }

    function yu(kk, ek) {
      const Ck = Math.max(1, Math.round(kk));
      return {
        width: Math.max(1, Math.round(Ck * ek)),
        height: Ck,
        fontSizePx: Ck
      }
    }
    const Uu = [5, 5, 5],
      Ru = [5, 4, 5],
      lu = [7, 4, 4, 4],
      pu = [6, 3.5, 3.5, 3.5];

    function nu(kk) {
      return kk.reduce(((kk, ek) => kk + ek), 0)
    }

    function fu(kk, ek, Ck, Xk, Sk) {
      const Tk = kk.getContext("2d");
      if (!Tk) return null;
      const wk = ek.color,
        ik = ek.fontWeight,
        Gk = ek.fontFamily;
      let Vk = yu(parseFloat(ek.fontSize) * (window.devicePixelRatio || 1), Ck);
      const Yk = () => {
        kk.width = Vk.width, kk.height = Vk.height, Tk.fillStyle = wk, Tk.textAlign = "center", Tk.textBaseline = "middle", Tk.font = `${ik} ${Vk.fontSizePx}px ${Gk}`, Xk && (Tk.strokeStyle = "black", Tk.lineWidth = Vk.fontSizePx / 6, Tk.lineJoin = "round")
      };
      Yk();
      const dk = function(kk, ek) {
        if ("undefined" === typeof ResizeObserver) return () => {};
        const Ck = new ResizeObserver((kk => {
            var Ck, Xk;
            const Sk = kk[kk.length - 1],
              Tk = null === (Ck = Sk.devicePixelContentBoxSize) || void 0 === Ck || null === (Xk = Ck[0]) || void 0 === Xk ? void 0 : Xk.blockSize,
              wk = null !== Tk && void 0 !== Tk ? Tk : Sk.contentRect.height * (window.devicePixelRatio || 1);
            wk > 0 && ek(wk)
          })),
          Xk = () => {
            try {
              Ck.observe(kk, {
                box: "device-pixel-content-box"
              })
            } catch {
              Ck.observe(kk)
            }
          };
        Xk();
        let Sk = null;
        const Tk = () => {
            wk(), Ck.unobserve(kk), Xk()
          },
          wk = () => {
            var kk, ek;
            null === (kk = Sk) || void 0 === kk || kk.removeEventListener("change", Tk), Sk = "function" === typeof window.matchMedia ? window.matchMedia(`(resolution: ${window.devicePixelRatio||1}dppx)`) : null, null === (ek = Sk) || void 0 === ek || ek.addEventListener("change", Tk)
          };
        return wk(), () => {
          var kk;
          Ck.disconnect(), null === (kk = Sk) || void 0 === kk || kk.removeEventListener("change", Tk)
        }
      }(kk, (kk => {
        const ek = yu(kk, Ck);
        ek.width === Vk.width && ek.height === Vk.height && ek.fontSizePx === Vk.fontSizePx || (Vk = ek, Yk(), Sk())
      }));
      return {
        ctx: Tk,
        reset: Yk,
        fontSizePx: () => Vk.fontSizePx,
        stop: dk
      }
    }

    function Zu(kk) {
      var ek;
      null === (ek = kk.current) || void 0 === ek || ek.call(kk), kk.current = null
    }
    const au = (0, Tk.memo)((function(kk) {
      let {
        show: ek,
        asText: Ck,
        outlined: Xk = !1
      } = kk;
      const Sk = (0, Tk.useRef)(null),
        wk = (0, Tk.useRef)(null),
        ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null),
        Vk = (0, Tk.useRef)(null);
      (0, Tk.useEffect)((() => () => {
        Zu(Vk)
      }), []);
      const Yk = (0, Pk.i)();
      return (0, Tk.useEffect)((() => Yk.whenShown((() => {
        let kk = 0,
          ek = 0,
          Ck = performance.now(),
          Xk = 0;
        const Sk = (0, Vw.kb)((() => {
          var Sk, Tk, wk;
          kk++, ek++;
          const Vk = performance.now();
          if (Vk - Ck < 1e3) return;
          const Yk = Math.round(kk / (Vk - Ck) * 1e3);
          if (ik.current = Yk, null === (Sk = Gk.current) || void 0 === Sk || Sk.call(Gk, Yk), kk = 0, Ck = Vk, Yk >= 55) return void(Xk = 0);
          if (Xk += 1, Xk < 15) return;
          const dk = null !== (Tk = Uk.f.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== Tk ? Tk : 0,
            [uk, Jk] = rS.c.get("minChunkAddDist");
          if (function(kk, ek) {
              const Ck = Qk.gameBridge.lookup("hU", null);
              return null !== Ck && (Ck.horizontal > kk || Ck.vertical > ek)
            }(uk, Jk) && (null !== (wk = Uk.f.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== wk ? wk : 0) + 432e5 < Date.now() && dk < 3) {
            Uk.f.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            LX.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((kk => {
              "notificationTornDown" !== kk && (kk ? (Qk.gameBridge.send("setChunkAddDistance", {
                horizontal: uk,
                vertical: Jk
              }), Uk.f.setItem("chunkHorizAddDist", uk), Uk.f.setItem("chunkVertAddDist", Jk), Kk.k.Xd("updatedChunkLoadDist"), Uk.f.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Uk.f.setItem("decreaseLoadDistPromptDeniedCount", dk + 1))
            }))
          }
        }));
        let Tk = performance.now();
        ek = 0;
        let wk = !document.hidden,
          Vk = !1;

        function Yk() {
          const kk = performance.now() - Tk,
            Ck = 1e3 * ek / kk;
          wk && !Vk && xu.b.setFps(Ck, Tk), ek = 0, Tk = performance.now()
        }
        let dk = setInterval(Yk, cu.e);

        function uk() {
          ek = 0, Tk = performance.now(), clearInterval(dk), dk = setInterval(Yk, cu.e)
        }

        function Jk() {
          const kk = wk;
          wk = !document.hidden, !kk && wk && uk()
        }
        document.addEventListener("visibilitychange", Jk);
        const Pk = (0, Kk.l)(bS.C, (kk => {
          const ek = Vk;
          Vk = (0, bS.H)(kk), ek && !Vk && uk()
        }));
        return () => {
          Sk(), document.removeEventListener("visibilitychange", Jk), Pk(), clearInterval(dk)
        }
      }))), [Yk]), Au((() => {
        if (Ck) {
          Zu(Vk);
          const kk = document.createTextNode("");
          wk.current.appendChild(kk);
          const ek = function(kk) {
            return ek => {
              const Ck = ek.toString();
              kk.data !== Ck && (kk.data = Ck)
            }
          }(kk);
          return Gk.current = ek, null !== ik.current && ek(ik.current), () => {
            kk.remove(), Gk.current = null
          }
        }
        if (!ek || Gk.current) return;
        const kk = Sk.current,
          Tk = window.getComputedStyle(kk.parentElement),
          Yk = fu(kk, Tk, 3, Xk, (() => {
            var kk;
            null !== ik.current && (null === (kk = Gk.current) || void 0 === kk || kk.call(Gk, ik.current))
          }));
        if (!Yk) return;
        Zu(Vk), Vk.current = Yk.stop;
        const {
          ctx: dk,
          reset: uk
        } = Yk, Kk = (0, TC.isWebKit)(), Qk = ek => {
          Kk ? uk() : dk.clearRect(0, 0, kk.width, kk.height), Xk && dk.strokeText(ek.toString(), kk.width / 2, kk.height / 2), dk.fillText(ek.toString(), kk.width / 2, kk.height / 2)
        };
        Kk || kk.addEventListener("contextrestored", (() => {
          uk(), null !== ik.current && Qk(ik.current)
        })), Gk.current = Qk, null !== ik.current && Qk(ik.current)
      }), [ek, Ck, Xk]), (0, dk.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: ek ? "flex" : "none"
        },
        children: [(0, dk.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), Ck && (0, dk.jsx)("span", {
          className: "FpsText",
          ref: wk
        }), !Ck && (0, dk.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Sk,
          width: 48,
          height: 16
        })]
      })
    }));

    function qu(kk) {
      return Math.sign(kk) * Math.round(100 * Math.abs(kk))
    }

    function bu(kk) {
      let {
        getCoordinates: ek,
        showChunkCoords: Ck,
        columns: Xk,
        outlined: Sk
      } = kk;
      const wk = (0, Tk.useRef)(null);
      return Au((() => {
        const kk = wk.current,
          Tk = window.getComputedStyle(kk.parentElement);
        let ik = !0,
          Gk = null;
        const Vk = fu(kk, Tk, nu(Xk), Sk, (() => {
          var kk;
          ik = !0, null === (kk = Gk) || void 0 === kk || kk()
        }));
        if (!Vk) return;
        const {
          ctx: Yk,
          reset: dk
        } = Vk;
        let uk = 0,
          Kk = 0,
          Jk = 0,
          Pk = 0,
          xk = 0,
          ck = 0;
        const Ak = () => {
          ik = !0
        };
        document.fonts.load(Yk.font).then(Ak, Ak);
        const yk = () => {
          dk(), Ak()
        };
        kk.addEventListener("contextrestored", yk);
        const Uk = (0, TC.isWebKit)();
        let Rk = performance.now();
        const lk = () => {
          var Tk, wk, Gk, yk, lk, pk;
          const nk = performance.now();
          Uk && nk - Rk >= 1e3 && (Rk = nk, dk(), Ak());
          const [fk, Zk, ak] = ek(), qk = qu(fk), bk = qu(Zk), rk = qu(ak);
          let Mk = null;
          if (Ck) {
            const kk = Qk.gameBridge.lookup("localPos", null);
            Mk = (0, de.U)(kk[0], kk[1], kk[2])
          }
          const jk = null !== (Tk = null === (wk = Mk) || void 0 === wk ? void 0 : wk[0]) && void 0 !== Tk ? Tk : 0,
            Lk = null !== (Gk = null === (yk = Mk) || void 0 === yk ? void 0 : yk[1]) && void 0 !== Gk ? Gk : 0,
            zk = null !== (lk = null === (pk = Mk) || void 0 === pk ? void 0 : pk[2]) && void 0 !== lk ? lk : 0;
          if (!ik && qk === uk && bk === Kk && rk === Jk && jk === Pk && Lk === xk && zk === ck) return;
          ik = !1, uk = qk, Kk = bk, Jk = rk, Pk = jk, xk = Lk, ck = zk;
          const hk = [(qk / 100).toFixed(2), (bk / 100).toFixed(2), (rk / 100).toFixed(2)];
          Mk && hk.unshift(`${jk} ${Lk} ${zk}`), Yk.clearRect(0, 0, kk.width, kk.height);
          const Dk = kk.height / 2;
          let Ek = 0;
          const sk = Vk.fontSizePx();
          for (let kk = 0; kk < hk.length; kk++) {
            const ek = sk * Xk[kk];
            Sk && Yk.strokeText(hk[kk], Ek + ek / 2, Dk, ek), Yk.fillText(hk[kk], Ek + ek / 2, Dk, ek), Ek += ek
          }
        };
        Gk = lk;
        const pk = (0, Vw.ob)(lk);
        return () => {
          pk(), Vk.stop(), kk.removeEventListener("contextrestored", yk)
        }
      }), [ek, Ck, Xk, Sk]), (0, dk.jsx)("div", {
        className: "CoordinateUI",
        children: (0, dk.jsx)("canvas", {
          ref: wk,
          className: "CoordinateCanvas",
          width: 16 * nu(Xk),
          height: 16
        })
      })
    }
    const ru = (0, Tk.memo)((function(kk) {
        let {
          outlined: ek = !1
        } = kk;
        const Ck = (0, Tk.useCallback)((() => {
          const kk = Qk.gameBridge.lookup("localPos", null);
          return [kk[0], kk[1], kk[2]]
        }), []);
        return (0, dk.jsx)(bu, {
          getCoordinates: Ck,
          showChunkCoords: !1,
          columns: ek ? Ru : Uu,
          outlined: ek
        })
      })),
      Mu = (0, Tk.memo)((function(kk) {
        let {
          outlined: ek = !1
        } = kk;
        const Ck = (0, Tk.useCallback)((() => {
          const kk = Qk.gameBridge.lookup("localPos", null),
            ek = PV.k.Jd;
          let Ck = kk[0] % ek,
            Xk = kk[1] % ek,
            Sk = kk[2] % ek;
          return Ck < 0 && (Ck += ek), Xk < 0 && (Xk += ek), Sk < 0 && (Sk += ek), [Ck, Xk, Sk]
        }), []);
        return (0, dk.jsx)(bu, {
          getCoordinates: Ck,
          showChunkCoords: !0,
          columns: ek ? pu : lu,
          outlined: ek
        })
      }));
    var ju = Ck(3031),
      Lu = Ck(2013);
    const zu = (0, Tk.memo)((function() {
      const kk = (0, yk.e)("maxAuraLevel");
      return 0 === kk ? null : (0, dk.jsx)(hu, {
        maxLevel: kk
      })
    }));

    function hu(kk) {
      let {
        maxLevel: ek
      } = kk;
      const Ck = (0, yk.e)("auraPerLevel"),
        Xk = (0, Tk.useRef)(Ck);
      Xk.current = Ck;
      const [Sk, wk] = (0, Tk.useState)((() => {
        var kk;
        return null !== (kk = Qk.gameBridge.latest("aura")) && void 0 !== kk ? kk : void 0
      })), [ik, Gk] = (0, Tk.useState)((() => UV(Sk, Ck, ek))), [Vk, Yk] = (0, Tk.useReducer)((kk => kk + 1), 0), uk = (0, Tk.useRef)(null), Kk = (0, Tk.useRef)([]), Jk = (0, Tk.useRef)({
        width: 0,
        level: 0
      }), Pk = (0, Tk.useRef)(null), xk = (0, Tk.useRef)(null), ck = (0, Tk.useRef)(!1);

      function Ak() {
        clearTimeout(xk.current), clearTimeout(Pk.current), xk.current = null, Pk.current = null, Kk.current = [], Jk.current = {
          width: 0,
          level: 0
        }, ck.current = !0, wk(void 0), Gk(0)
      }

      function Uk(kk) {
        xk.current && clearTimeout(xk.current), xk.current = setTimeout((() => {
          const Ck = ck.current ? void 0 : Sk;
          ck.current = !1;
          const Tk = Xk.current,
            ik = yV(kk, Tk);
          if (null === ik) return xk.current = null, void wk(kk);
          const Gk = Math.floor(Ck / Tk),
            Vk = UV(kk, Tk, ek);
          kk > Ck && oV.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), ik > Gk ? (ik % 5 === 0 && oV.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), Yk(), Kk.current.push({
            width: 100,
            level: Gk
          })) : ik < Gk && Kk.current.push({
            width: 0,
            level: Gk
          }), kk === Ck && ik === Gk || Kk.current.push({
            width: Vk,
            level: ik
          }), wk(kk), lk()
        }), 50)
      }(0, Tk.useEffect)((() => () => {
        pk(), clearTimeout(xk.current), xk.current = null
      }), []), (0, mk.c)("aura", (kk => {
        null !== kk ? Uk(kk) : Ak()
      }));
      const Rk = (0, Tk.useRef)(Uk);

      function lk() {
        if (null !== Pk.current) return;
        if (0 === Kk.current.length) return;
        const {
          width: kk,
          level: ek
        } = Kk.current.shift();
        let Ck;
        if (ek !== Jk.current.level && ek > Jk.current.level !== kk > Jk.current.width) {
          const Xk = ek > Jk.current.level;
          Ck = Xk ? kk : 100 - kk, uk.current.style.transition = "none", uk.current.style.width = Xk ? "0%" : "100%", uk.current.offsetWidth
        } else Ck = Math.abs(kk - Jk.current.width);
        const Xk = 100 * Ck / 20;
        uk.current.style.transition = `width ${Xk}ms linear`, Gk(kk), Jk.current = {
          width: kk,
          level: ek
        }, Kk.current.length > 0 && (Pk.current = setTimeout((() => {
          Pk.current = null, lk()
        }), Xk))
      }

      function pk() {
        clearTimeout(Pk.current), Pk.current = null, Kk.current = []
      }
      Rk.current = Uk, (0, Tk.useEffect)((() => (0, VT.s)((() => {
        Ak();
        const kk = Qk.gameBridge.latest("aura");
        null !== kk && Rk.current(kk)
      }))), []);
      const nk = yV(Sk, Ck),
        Zk = null !== nk;
      return (0, Tk.useLayoutEffect)((() => {
        if (pk(), !Zk) return;
        const kk = UV(Sk, Ck, ek);
        Jk.current = {
          width: kk,
          level: nk
        }, Gk(kk)
      }), [Zk]), (0, fk.h)(), Zk ? (0, dk.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, dk.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, dk.jsx)(Lu.d, {
            showSignal: Vk,
            particleElement: (0, dk.jsx)("img", {
              src: (0, EG.g)("glint"),
              alt: ""
            })
          }), (0, dk.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, EG.g)("glint"),
            alt: "aura"
          }), (0, dk.jsx)("div", {
            className: "AuraBarLabelText",
            children: nk
          })]
        }), (0, dk.jsx)(nS.e, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, dk.jsx)("div", {
            ref: uk,
            className: "AuraBarBackground",
            style: {
              width: `${ik}%`
            }
          })
        })]
      }) : null
    }
    var Du = Ck(5998);

    function Eu(kk) {
      kk.timed && (kk.endedAnimation = kk.timed.animation, kk.timed = null)
    }
    const su = (0, Tk.memo)((function() {
      const kk = (0, Tk.useRef)(null),
        ek = (0, Tk.useRef)(null),
        Ck = (0, Tk.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, Vk.h)("middleScreenBarInitiate", (kk => {
        var Xk;
        let {
          duration: Sk,
          IT: Tk,
          horizBarRemOffset: wk
        } = kk;
        const ik = Ck.current;
        Eu(ik);
        const Gk = ek.current;
        if (!(Sk >= 0) || !Gk) return;
        null === (Xk = ik.endedAnimation) || void 0 === Xk || Xk.cancel(), ik.endedAnimation = null;
        const Vk = Gk.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Sk,
          fill: "forwards"
        });
        ik.timed = {
          IT: Tk,
          horizBarRemOffset: wk,
          animation: Vk
        }
      })), (0, Vk.h)("middleScreenBarRemove", (() => {
        Eu(Ck.current)
      })), (0, Tk.useEffect)((() => {
        const Xk = Ck.current;
        let Sk = Number.NaN,
          Tk = Number.NaN,
          wk = Number.NaN;
        return (0, Vw.ib)((() => {
          var Ck, ik, Gk, Vk;
          const Yk = kk.current,
            dk = ek.current;
          if (!Yk || !dk) return;
          null !== (Ck = Xk.timed) && void 0 !== Ck && Ck.IT && "finished" === Xk.timed.animation.playState && Eu(Xk), null === (ik = Xk.endedAnimation) || void 0 === ik || ik.cancel(), Xk.endedAnimation = null;
          let uk = Xk.timed ? 1 : 0;
          if (!Xk.timed) {
            const kk = Qk.gameBridge.lookup("momentumFrac", null);
            uk = kk > 0 ? 1 : 0, kk !== wk && (wk = kk, dk.style.transform = `scaleX(${kk})`)
          }
          const Kk = null !== (Gk = null === (Vk = Xk.timed) || void 0 === Vk ? void 0 : Vk.horizBarRemOffset) && void 0 !== Gk ? Gk : 0;
          Kk === Sk && uk === Tk || (Sk = Kk, Tk = uk, Yk.style.transform = `translateX(calc(-50% + ${Kk}rem)) scaleX(${uk})`)
        }))
      }), []), (0, dk.jsx)("div", {
        className: "MiddleScreenBar",
        ref: kk,
        children: (0, dk.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: ek
        })
      })
    }));
    var Iu = Ck(8049),
      tu = Ck(6355);

    function Wu() {
      const {
        t: kk
      } = (0, Rk.D)(), ek = (0, Vk.i)("serverUpdating", null), Ck = (0, tu.c)(250, null !== ek);
      return null === ek || Ck - ek > 3e4 ? null : (0, dk.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, dk.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: kk("updateWaiting:updatingIn", {
            countdown: (0, Iu.q)(ek - Ck)
          })
        }), (0, dk.jsx)("div", {
          children: kk("updateWaiting:bringYouBack")
        })]
      })
    }
    var Hu = Ck(43340),
      vu = Ck(2748),
      mu = Ck(2725);
    const Ou = [{
        translationKey: "general:interact"
      }],
      gu = (0, Tk.memo)((function() {
        var kk;
        const ek = (0, yk.e)("crosshairText"),
          {
            interactPrompt: Ck,
            blockText: Xk,
            neededTool: Sk
          } = (0, mk.i)("crosshairTarget"),
          {
            isTouchScreen: wk
          } = (0, Ak.r)(["isTouchScreen"]),
          ik = (0, Nk.y)(),
          Gk = (0, vu.e)("alt-fire");
        (0, Tk.useEffect)((() => {
          Qk.gameBridge.send("setCrosshairInteractPrompt", !wk || ik ? "key" : "touch")
        }), [wk, ik]);
        const [uk, Kk] = (0, Tk.useReducer)((kk => kk + 1), 0);
        (0, Vk.h)("customBindingsChanged", Kk);
        const Jk = null !== Ck && (ik && null !== Gk || !wk && null !== (0, DG.m)("alt-fire"));
        let Pk = null;
        null !== Xk ? Pk = Xk : null !== ek && "" !== ek ? Pk = ek : null !== Sk && (Pk = [{
          icon: Sk,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const xk = (0, Tk.useRef)(null),
          ck = JSON.stringify(Jk ? null !== (kk = Ck.label) && void 0 !== kk ? kk : Ou : Pk);
        var Uk;
        return (0, GS.f)(Jk || !!Pk, xk, ck), Jk ? (0, dk.jsxs)("div", {
          ref: xk,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, dk.jsx)(mu.c, {
            noaAction: "alt-fire"
          }), (0, dk.jsx)(Yk.c, {
            text: null !== (Uk = Ck.label) && void 0 !== Uk ? Uk : Ou
          })]
        }) : Pk ? (0, dk.jsx)("div", {
          ref: xk,
          className: "CrosshairText SmallTextBold",
          children: (0, dk.jsx)(Yk.c, {
            text: Pk
          })
        }) : null
      }));
    var Nu = Ck(6002);
    const Bu = (0, Tk.memo)((function() {
      var kk;
      const {
        interactPrompt: ek
      } = (0, mk.i)("crosshairTarget"), {
        menuStack: Ck
      } = (0, Ak.r)(["menuStack"]), Xk = (0, Vk.i)("aimingOverlay", "none"), Sk = (0, qe.o)(), Tk = (0, Nu.d)();
      return null === ek || Ck.length > 0 || "sniper" === Xk || Sk || Tk ? null : (0, dk.jsx)(Fu, {
        label: null !== (kk = ek.label) && void 0 !== kk ? kk : Ou
      })
    }));

    function Fu(kk) {
      let {
        label: ek
      } = kk;
      const Ck = (0, RX.r)(IC.e.Interact, !1);
      return (0, Tk.useEffect)((() => (Kk.k.Xd(Qe.q), () => {
        Kk.k.Xd(Qe.q)
      })), []), (0, dk.jsx)("div", {
        ref: Ck,
        className: "TouchInteractHit",
        children: (0, dk.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, dk.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, dk.jsx)(Lk.c, {
              name: "hand-back-point-up"
            })
          }), (0, dk.jsx)(Yk.c, {
            text: ek
          })]
        })
      })
    }
    var kK = Ck(39985),
      eK = Ck(2504),
      CK = Ck(4e4);
    const XK = "ScreenshotMode";
    let SK = [];
    const oK = new Set;

    function TK(kk) {
      SK = kk;
      for (const ek of oK) ek(kk)
    }
    const wK = (0, Tk.memo)((function() {
      const {
        screenshotMode: kk,
        isTouchScreen: ek,
        menuStack: Ck
      } = (0, Ak.r)(["screenshotMode", "isTouchScreen", "menuStack"]), Xk = Ck.length > 0, Sk = (0, mk.i)("localPlayerAlive");
      return (0, Tk.useEffect)((() => {
        !kk || !Xk && ek && Sk || (0, kK.l)()
      }), [kk, Xk, ek, Sk]), (0, Tk.useEffect)((() => kK.l), []), (0, Tk.useEffect)((() => {
        if (kk) return document.documentElement.classList.add(XK), (0, tC.h)(EC.x.ScreenshotMode, EC.x.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(XK), (0, tC.h)(EC.x.ScreenshotMode, 0, "screenshotMode")
        }
      }), [kk]), kk ? (0, wi.createPortal)((0, dk.jsx)(iK, {}), (0, Qi.d)()) : null
    }));

    function iK() {
      const {
        t: kk
      } = (0, Rk.D)(), [ek, Ck] = (0, Tk.useState)(!1), [Xk, Sk] = (0, Tk.useState)(0), [wk, ik] = (0, Tk.useState)(null), Gk = function() {
        const [kk, ek] = (0, Tk.useState)(SK);
        return (0, Tk.useEffect)((() => (oK.add(ek), ek(SK), () => {
          oK.delete(ek)
        })), []), kk
      }(), Vk = (0, Tk.useRef)(), Yk = (0, Tk.useRef)(!1);
      (0, Tk.useEffect)((() => () => {
        clearTimeout(Vk.current)
      }), []);
      const uk = kk => {
          clearTimeout(Vk.current), ik(kk), kk && (Vk.current = setTimeout((() => {
            ik(null)
          }), 2e3))
        },
        Kk = (ek, Ck) => {
          switch (ek) {
            case "saved":
              uk(kk("screenshotMode:saved"));
              break;
            case "denied":
              uk(kk("screenshotMode:denied"));
              break;
            case "needsTap":
              SK.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), uk(kk("screenshotMode:saveWaitingFirst"))) : TK([...SK, Ck])
          }
        },
        Qk = ek => {
          console.error("Screenshot mode: the photo wasn't saved", ek), uk(kk(ek instanceof kK.e ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, dk.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, dk.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, dk.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), Xk > 0 && (0, dk.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, Xk), (0, dk.jsx)(nS.e, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": kk("screenshotMode:back"),
          onClick: kK.l,
          children: (0, dk.jsx)(Lk.c, {
            name: "arrow-left"
          })
        }), (0, dk.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": kk("screenshotMode:takePhoto"),
          "aria-busy": ek,
          onClick: () => {
            (async () => {
              if (!ek) {
                Ck(!0), uk(null);
                try {
                  const kk = await (0, kK.m)();
                  Sk((kk => kk + 1)), Kk(await (0, CK.f)(kk), kk)
                } catch (kk) {
                  Qk(kk)
                } finally {
                  Ck(!1)
                }
              }
            })()
          },
          children: (0, dk.jsx)(Lk.c, {
            name: "camera-alt"
          })
        }), null !== wk ? (0, dk.jsx)(nS.e, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: wk
        }) : Gk.length > 0 && (0, dk.jsxs)(nS.e, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (Yk.current) return;
            Yk.current = !0;
            const [kk] = SK;
            TK(SK.slice(1));
            const ek = ek => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", ek), (0, eK.c)(kk, kk.name), Kk("saved", kk)
            };
            (0, CK.i)(kk).then((Ck => {
              "needsTap" === Ck ? ek(Ck) : Kk(Ck, kk)
            }), ek).catch(Qk).finally((() => {
              Yk.current = !1
            }))
          },
          children: [(0, dk.jsx)(Lk.c, {
            name: "image"
          }), kk("screenshotMode:savePhoto"), Gk.length > 1 && ` (${Gk.length})`]
        })]
      })
    }
    var GK = Ck(8579),
      VK = Ck(8653);
    const YK = (0, Tk.forwardRef)((function(kk, ek) {
        let {
          text: Ck,
          className: Xk,
          children: Sk
        } = kk;
        return Ck.hasText ? (0, dk.jsx)("div", {
          ref: ek,
          className: ik()("HudTextPanel", Xk, {
            NoBackground: !Ck.showBackground
          }),
          children: null !== Sk && void 0 !== Sk ? Sk : (0, dk.jsx)(Yk.c, {
            text: Ck.content
          })
        }) : null
      })),
      dK = (0, Tk.memo)((function() {
        const kk = (0, yk.m)("middleTextTop"),
          [ek, Ck] = (0, Tk.useState)(null),
          Xk = (0, io.M)(ek);
        return kk.hasText ? (0, dk.jsx)("div", {
          className: ik()("MiddleTextTopContainer", {
            MiddleTextTopBelow: Xk
          }),
          children: (0, dk.jsx)(YK, {
            ref: Ck,
            className: "MiddleTextTop",
            text: kk
          })
        }) : null
      }));
    var uK = Ck(149),
      KK = Ck(7774);
    const QK = (0, Tk.memo)((function() {
      const {
        t: kk
      } = (0, Rk.D)(), [ek, Ck] = (0, Tk.useState)(!1), Xk = (0, Tk.useRef)(!1), Sk = function(kk) {
        let {
          gameNameWithVariation: ek,
          lobbyName: Ck
        } = kk;
        if ((0, uK.k)(ek)) return "customGame";
        if ((0, dG.w)(Ck)) return "lobby";
        return null
      }((0, mk.i)("connectedGame"));
      if (!Sk || ek) return null;
      const wk = KK.d[Sk];
      return (0, dk.jsx)(gi.g, {
        tooltipInner: (0, dk.jsx)("div", {
          children: kk(wk.reportButtonTooltip)
        }),
        children: (0, dk.jsx)("div", {
          children: (0, dk.jsx)(ZS.X, {
            onClick: () => {
              Xk.current || (Xk.current = !0, (0, KK.e)(wk).then((kk => {
                null !== kk && void 0 !== kk && kk.selectedPolicyId && (Qk.gameBridge.send("reportLobbyOrGame", {
                  target: Sk,
                  policy: kk.selectedPolicyId,
                  details: kk.zi
                }), Ck(!0))
              })).finally((() => {
                Xk.current = !1
              })))
            }
          })
        })
      })
    }));
    var JK = Ck(40173);
    const PK = (0, Tk.memo)((function(kk) {
      let {
        logoFace: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), {
        userContext: Xk,
        isUserContextUpdating: Sk
      } = (0, HS.b)(), {
        lobbyName: wk,
        shownLobbyName: ik
      } = (0, mk.i)("connectedGame"), Gk = (0, JK.b)(), [Vk, Yk] = (0, Tk.useState)(null);
      return (0, Tk.useEffect)((() => {
        Sk || Nw.c.getFavouriteLobbies(Xk).then((kk => {
          console.log("Got favourite lobbies", kk), Yk(kk)
        }))
      }), [Sk, Xk]), (0, dk.jsxs)("div", {
        className: "InGameHeader",
        children: [(0, dk.jsxs)("div", {
          className: "InGameHeaderLogo",
          "data-click-sound": "on",
          onMouseDown: kk => {
            kk.stopPropagation(), kk.preventDefault()
          },
          onClick: () => {
            Ve.g.toggleFromKey(Ye.I)
          },
          children: [ek && (0, dk.jsx)(Li.b, {
            showFace: !0,
            loading: !1
          }), "bloxd.io"]
        }), (0, dk.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, dk.jsxs)("div", {
          className: "InGameHeaderGameName",
          children: [null === Gk && (0, dk.jsx)(Li.b, {}), Gk]
        }), (0, dk.jsx)("div", {
          className: "InGameHeaderSpacer"
        }), (0, dk.jsx)("div", {
          className: "InGameHeaderLobbyName",
          children: ik
        }), (0, dG.w)(wk) && (0, dk.jsx)(gi.g, {
          tooltipInner: (0, dk.jsx)("div", {
            children: Ck(null !== Vk && Vk.includes(wk) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
          }),
          children: (0, dk.jsx)("div", {
            children: (0, dk.jsx)(ZS.w, {
              isLiked: null !== Vk && Vk.includes(wk),
              onClick: () => {
                try {
                  if (!Vk) return;
                  Vk.includes(wk) ? (Nw.c.unfavouriteLobby(Xk, wk).catch((kk => {
                    console.error("Failed to favourite lobby", kk)
                  })), Yk(Vk.filter((kk => kk !== wk)))) : (Nw.c.favouriteLobby(Xk, wk).catch((kk => {
                    console.error("Failed to favourite lobby", kk)
                  })), Yk([...Vk, wk]))
                } catch (kk) {
                  console.error("Failed to like lobby", kk)
                }
              },
              isLoading: null === Vk
            })
          })
        }), (0, dk.jsx)(QK, {})]
      })
    }));
    var xK = Ck(5075),
      cK = Ck(4748);

    function AK(kk) {
      let {
        hudId: ek,
        glyph: Ck,
        name: Xk,
        noaAction: Sk,
        analyticsClick: Tk,
        onClick: wk,
        touchPressOn: Gk = "pointerup",
        cameraKeeper: Vk = !1,
        clickSound: Yk,
        children: uk
      } = kk;
      const {
        isTouchScreen: Kk
      } = (0, Ak.r)(["isTouchScreen"]);
      return (0, dk.jsxs)(ZS._, {
        className: ik()("LeftMenuButton", null !== ek && Qe.m[ek]),
        title: Xk,
        analyticsClick: Tk,
        showPress: !0,
        touchPressOn: Gk,
        cameraKeeper: Vk && Kk,
        clickSound: Yk,
        focusOnClick: !1,
        onClick: wk,
        children: [Ck, (0, dk.jsx)("span", {
          className: "VisuallyHidden",
          children: Xk
        }), uk && (0, dk.jsx)("span", {
          className: "LeftMenuButtonBadges",
          children: uk
        }), null !== Sk && !Kk && (0, dk.jsx)(mu.c, {
          className: "LeftMenuButtonKey",
          noaAction: Sk,
          padHidesKey: !0
        })]
      })
    }
    const yK = (0, Tk.memo)((function(kk) {
        let {
          showChat: ek
        } = kk;
        const {
          isTouchScreen: Ck
        } = (0, Ak.r)(["isTouchScreen"]), Xk = (0, Ve.m)(), Sk = (0, be.b)(), wk = (0, cK.t)(), {
          t: Gk
        } = (0, Rk.D)(), Vk = (0, tw.m)((0, YX.h)().hudElements, !0).join(), Yk = !Ck || ((0, Ye.o)(Xk) || !(0, Ye.e)(Xk)) && !Sk, uk = (0, Tk.useRef)(!1);
        if ((0, Tk.useLayoutEffect)((() => {
            if (Ck && "" !== Vk) return Kk.k.Xd(Qe.q), () => {
              Kk.k.Xd(Qe.q)
            }
          }), [Ck, Vk, Yk, ek]), !Yk) return null;
        const Qk = (0, dk.jsx)(AK, {
          hudId: "settings",
          glyph: (0, dk.jsx)(Li.b, {
            showFace: !0,
            faceHat: !1,
            loading: !1
          }),
          name: Gk("general:menu"),
          noaAction: "OpenSettings",
          cameraKeeper: !0,
          onClick: () => {
            Ve.g.toggleFromKey(Ye.I)
          }
        });
        return (0, dk.jsxs)("div", {
          className: ik()("LeftMenuButtons", {
            WithTitleBar: !Ck
          }),
          "data-holds-camera-keeper": Ck ? "" : void 0,
          onPointerDownCapture: () => {
            uk.current = (0, nC.d)()
          },
          children: [Ck && Qk, !Ck && (0, dk.jsxs)("div", {
            className: "LeftMenuTitleBar",
            children: [Qk, (0, dk.jsx)(PK, {
              logoFace: !1
            })]
          }), Ck && ek && (0, dk.jsx)(AK, {
            hudId: "menuChat",
            glyph: (0, dk.jsx)(Lk.c, {
              name: "comment-dots"
            }),
            name: Gk("general:chat"),
            noaAction: null,
            onClick: () => {
              uk.current || (0, nC.p)()
            }
          }), Ck && TC.featureFlags.useSocialFeatures && (0, dk.jsx)(AK, {
            hudId: "social",
            glyph: (0, dk.jsx)(Lk.c, {
              name: "user-group"
            }),
            name: Gk("socialBar:social"),
            noaAction: null,
            analyticsClick: {
              id: "social.open_menu",
              value: "hud_button"
            },
            onClick: () => {
              Ve.g.openPage(Hk.q.SOCIAL)
            },
            children: (0, dk.jsx)(xK.d, {})
          }), (0, dk.jsx)(AK, {
            hudId: "perspective",
            glyph: (0, dk.jsx)(Lk.c, {
              name: "video"
            }),
            name: Gk("controls:swapCameraZoom"),
            noaAction: "SwapCameraZoom",
            touchPressOn: "pointerdown",
            cameraKeeper: !0,
            clickSound: "off",
            onClick: kk => {
              (0, sC.f)(EC.v.Pov, kk.nativeEvent)
            }
          }), (0, dk.jsx)(AK, {
            hudId: "emotes",
            glyph: (0, dk.jsx)(Lk.c, {
              name: cK.i.icon
            }),
            name: Gk("general:emotes"),
            noaAction: cK.i.noaAction,
            onClick: cK.i.open
          }), !Ck && wk.map((kk => (0, dk.jsx)(AK, {
            hudId: null,
            glyph: (0, dk.jsx)(Lk.c, {
              name: kk.icon
            }),
            name: Gk("general:invite"),
            noaAction: kk.noaAction,
            onClick: kk.open
          }, kk.id)))]
        })
      })),
      UK = (0, Tk.memo)((function() {
        const kk = (0, yk.b)();
        return (0, dk.jsx)(dk.Fragment, {
          children: kk.map(((kk, ek) => (0, dk.jsx)(YK, {
            className: "HeaderChip",
            text: kk
          }, ek)))
        })
      }));
    var RK = Ck(40006);
    const lK = (0, Tk.memo)((function(kk) {
      let {
        position: ek
      } = kk;
      return (0, MC.e)("experimentalNewHud") ? (0, dk.jsx)(pK, {
        position: ek
      }) : null
    }));

    function pK(kk) {
      let {
        position: ek
      } = kk;
      const {
        clientEscMenuOptions: Ck,
        sessionReplayRecording: Xk,
        isTouchScreen: Sk
      } = (0, Ak.r)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]), Tk = (0, yk.i)("hideCoordinates"), {
        t: wk
      } = (0, Rk.D)();
      return (0, RK.f)(Ck, Sk) !== ek ? null : (0, dk.jsxs)("div", {
        className: ik()("HudInfo", {
          TopLeft: "topLeft" === ek,
          TopRight: "topRight" === ek,
          BottomLeft: "bottomLeft" === ek,
          Hotbar: "hotbar" === ek,
          Touch: Sk
        }),
        children: [(0, dk.jsx)("div", {
          className: ik()("HudInfoSegment", {
            Hidden: !Ck.showFPS
          }),
          children: (0, dk.jsx)(au, {
            show: Ck.showFPS,
            asText: Xk,
            outlined: !0
          })
        }), !Tk && Ck.showCoordinates && (0, dk.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": wk("hudInfo:worldPosition"),
          children: [(0, dk.jsx)(Lk.c, {
            name: "globe"
          }), (0, dk.jsx)(ru, {
            outlined: !0
          })]
        }), !Tk && Ck.showChunkCoordinates && (0, dk.jsxs)("div", {
          className: "HudInfoSegment",
          role: "group",
          "aria-label": wk("hudInfo:chunk"),
          children: [(0, dk.jsx)(Lk.c, {
            name: "grid-2"
          }), (0, dk.jsx)(Mu, {
            outlined: !0
          })]
        }), (0, dk.jsx)("div", {
          className: "HudInfoChips",
          children: (0, dk.jsx)(UK, {})
        })]
      })
    }
    const nK = (0, Tk.memo)((function(kk) {
      let {
        showChat: ek
      } = kk;
      const {
        isTouchScreen: Ck
      } = (0, Ak.r)(["isTouchScreen"]), Xk = (0, Tk.useRef)(null), Sk = (0, Tk.useRef)(null), wk = (0, Tk.useRef)(null);
      return (0, Tk.useLayoutEffect)((() => {
        const kk = (0, io.P)(Xk.current, document.documentElement, io.j),
          ek = (0, io.P)(Sk.current, wk.current, "--chat-column-height");
        return () => {
          kk(), ek()
        }
      }), []), (0, dk.jsxs)(dk.Fragment, {
        children: [(0, dk.jsxs)("div", {
          className: io.p,
          ref: Xk,
          "data-holds-camera-keeper": Ck ? "" : void 0,
          children: [Ck && (0, dk.jsx)(PK, {
            logoFace: !1
          }), (0, dk.jsx)(yK, {
            showChat: ek
          })]
        }), (0, dk.jsx)("div", {
          className: "TopLeftElements",
          ref: Sk,
          "data-holds-camera-keeper": "",
          children: (0, dk.jsx)("div", {
            className: "InGameHeaderAndChat",
            "data-holds-camera-keeper": "",
            children: ek && (0, dk.jsx)(hC, {})
          })
        }), (0, dk.jsx)("div", {
          className: "TopLeftHudInfoSlot",
          ref: wk,
          children: (0, dk.jsx)(lK, {
            position: "topLeft"
          })
        })]
      })
    }));
    var fK = Ck(13707),
      ZK = Ck(43363),
      aK = Ck(10993),
      qK = Ck(43368),
      bK = Ck(40073),
      rK = Ck(4162),
      MK = Ck(3616),
      jK = Ck(3646),
      LK = Ck.n(jK);
    const zK = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      hK = "EV_boolean",
      DK = "EV_double",
      EK = "EV_string",
      sK = "EV_doubleArr",
      IK = "EV_armour",
      tK = "EV_other",
      WK = "EV_cosmetics",
      HK = "OEV_boolean",
      vK = "OEV_int",
      mK = "OEV_double",
      OK = "OEV_string",
      gK = "OEV_stringArr",
      NK = "OEV_meshScaling",
      BK = "IV_int",
      FK = "IV_string",
      kQ = "IV_doubleArr",
      eQ = "IV_double",
      CQ = "HV_int",
      XQ = "HV_slots",
      SQ = "EnvV_string",
      oQ = "EnvV_double",
      TQ = "EnvV_doubleArr",
      wQ = "EnvV_boolean",
      iQ = {
        type: EK,
        name: EK,
        position: sK,
        rotation: sK,
        scale: DK,
        speed: DK,
        jumping: hK,
        crouching: hK,
        cameraPitch: DK,
        armSwinging: hK,
        heldItemName: EK,
        heldItemEnchantmentTier: EK,
        pose: EK,
        followingEId: EK,
        ridingVehicleEId: EK,
        leaderboardTop: EK,
        meshKind: EK,
        meshOpts: EK,
        followingOffset: sK,
        shouldMatchFollowingEntityRotation: hK,
        meshOffset: sK,
        baseRenderHeading: DK,
        armour: IK,
        Dd: tK,
        playerCustomisations: WK,
        variation: EK,
        metaInfo: EK,
        soundName: EK,
        volume: DK,
        refDistance: DK,
        maxHearDist: DK,
        rate: DK,
        aiState: EK,
        meshAttachments: EK,
        meshParticleSystems: EK,
        breaking: EK
      },
      GQ = {
        opacity: mK,
        zIndex: vK,
        overlayColour: OK,
        canSee: HK,
        meshScaling: NK,
        nameTagInfo: OK,
        multilineTextBox: OK,
        hasPriorityNametag: HK,
        ranks: gK,
        nameColour: OK,
        _isAlive: HK,
        _invisibleEffect: HK,
        _invincible: HK,
        killfeedColour: OK,
        hideNameSeed: vK,
        _glowingEffect: HK,
        lockHeadToBody: HK
      },
      VQ = {
        itemName: FK,
        amount: BK,
        position: kQ,
        size: eQ,
        attributes: FK
      },
      YQ = {
        skyBox: SQ,
        fogColourOverride: SQ,
        fogChunkDistanceOverride: oQ,
        cameraTint: TQ,
        fogOnSkybox: wQ,
        fogBlockDistanceOverride: oQ
      },
      dQ = {
        type: "array",
        items: "double"
      },
      uQ = {
        type: "array",
        items: "int"
      },
      KQ = {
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
      QQ = {
        type: "map",
        values: dQ
      };

    function JQ(kk, ek) {
      return {
        type: "record",
        name: kk,
        fields: [{
          name: "x",
          type: ek
        }]
      }
    }
    const PQ = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", JQ(HK, "boolean"), JQ(vK, "int"), JQ(mK, "double"), JQ(OK, "string"), JQ(gK, {
              type: "array",
              items: "string"
            }), JQ(NK, QQ)]
          }]
        }
      },
      xQ = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", JQ(hK, "boolean"), JQ(DK, "double"), JQ(EK, "string"), JQ(sK, dQ), JQ(IK, KQ), JQ(tK, PQ), JQ(WK, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      cQ = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", JQ(BK, "int"), JQ(FK, "string"), JQ(eQ, "double"), JQ(kQ, dQ)]
          }]
        }
      },
      AQ = {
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
      yQ = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", JQ(CQ, "int"), JQ(XQ, AQ)]
        }]
      },
      UQ = {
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
      RQ = {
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
      lQ = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", JQ(SQ, "string"), JQ(oQ, "double"), JQ(TQ, dQ), JQ(wQ, "boolean")]
          }]
        }
      },
      pQ = [{
        name: "Ed",
        type: "record",
        fields: [{
          name: "pos",
          type: uQ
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
          type: uQ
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
      nQ = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "gC",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "FC",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "kX",
              type: ["null", "string", dQ],
              default: null
            }, {
              name: "eX",
              type: ["null", "double"],
              default: null
            }, {
              name: "CX",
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
          name: "nX",
          type: "string"
        }, {
          name: "fX",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "ZX",
          type: "double"
        }, {
          name: "aX",
          type: "double"
        }]
      }, {
        name: "bullet",
        type: "record",
        fields: [{
          name: "JT",
          type: "string"
        }, {
          name: "bulletDirections",
          type: {
            type: "array",
            items: dQ
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "KC",
          type: "string"
        }, {
          name: "ck",
          type: ["null", "double"],
          default: null
        }, {
          name: "Ak",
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
          name: "TX",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "wX",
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
      fQ = [{
        name: "position",
        type: dQ
      }, {
        name: "direction",
        type: dQ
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

    function ZQ() {
      const kk = [{
        name: "entities",
        type: {
          type: "map",
          values: xQ
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: cQ
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: fQ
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
              items: yQ
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", UQ],
        default: null
      }];
      return kk.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "KC",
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
      }), kk.push({
        name: "uiElements",
        type: RQ
      }, {
        name: "environment",
        type: lQ
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: pQ
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: nQ
        }
      }), kk
    }
    const aQ = {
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
                name: "pd",
                type: "int"
              }, {
                name: "position",
                type: dQ
              }, {
                name: "direction",
                type: dQ
              }, {
                name: "easing",
                type: dQ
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
    let qQ;

    function bQ(kk) {
      if (9 === kk) return qQ ??= (ek = [{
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
            name: "sd",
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
              type: uQ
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
            fields: ZQ()
          }
        }
      }, aQ], LK().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: ek
      }, {
        Yd: Object.create(null)
      })), qQ;
      var ek
    }
    var rQ = Ck(43370);
    let MQ, jQ, LQ, zQ;
    const hQ = 12;
    var DQ, EQ;
    const sQ = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, 60, 3, null, 16, 127, 128, 130, 4, 131, 132, !0, 15, 1023, 65536, 10, 55296, 56320, 31, 18, 192, 224, 143, 240, !1, 2, 5, 11, 9];

    function IQ(kk) {
      return typeof mJ !== sQ[5] && mJ ? (new mJ).decode(new OJ(kk)) : typeof gJ !== sQ[5] && gJ ? gJ.from(kk).toString("utf-8") : FJ(kk)
    }

    function tQ() {}

    function WQ() {
      WQ = function() {}
    }
    var HQ, vQ;
    WQ(DQ = {}, EQ = ["TFB77E&[OH#(oG", "12h=H;][Ww&nsJEsnaMlSQLoZ", "&$q!qg1YpeKx3P+47+zU*+rRCA", "Ep+=5!tTl?$~xH?@(#`q@sOou{lhi", "esS^JITw+qI?|ggI/i", 'tv8^w;vu/?[pO0(4^HzXKP"w^t}M[g#T%Xfg}0BtG', 'KG{XQ9gA#w`#?}Zo`/dqwW]i5$!L}B!%t";2<h0i?bj)mTlt_i', "}dHUI#2[#@}ByZ#c5G6=,:~w<p<)i", "RN!9#g3hH)T", "?{c2.!QQ61", "+6Plud0[hw9(tOzcjP5Dt", 'TxD9ZWIo;"TW(H.kw|y9e{SA3)>1=h,[if%CPM9MUV}=rIQY,h;q*EaiG', 'Y"=^sNsV?QUa=Iifxx1XL}3', "Q6#Xop>Sp6D(}]bY;cW:~I,%$A5n<PNINk4^`6v7U", 'q@3*uFlD<p#h6`&2F"a!crgSQAO*Vw*se|.l$Fh!DuGwi', "2H}7Rd}oiAWhJBSva@L7X9/[RwK15;}A5?G", 'e"|Bj#q[OQ>EgGe', "#DyB5:GqKw", "gF9kML3", "|GSkq#$i", "IxACfDxA9A4e?FXk|vZ7&;jWd6K}RvH", "NF~y?=a26pI=Qe8[Pe3XsQZ[Fqfb`|8[y^I=m+3", '}G1"dg7%]Q+="mPjLp$Uy}xA<$,CgHA@JdO2?', "Y$d2GEyoKt", ":%5U!hJu1y59kGuc1i", "hFk7e6ri", "O^t2opbYx)3D>EFvf@X^e", 'h$ZLkT|RA"zW$o62oXr9AI<Y>pW)9o$cJP_l:|hY,uZ$He>ch6i', 'l_8L}pB2Jb.{.e;[3{6_Rd=aC"72DVSv', "!U^:=DXY61`9#B[t@UlU%l3", "GTD9*75sVe8GhWCc6NU!5*=]#@Toi", "Tv0_xF=KJxK#U0cIki", "47a|UWQa~pW(6hXkF@.LYKhUiAeM<;0T:@IR", "p6qRHI0i0eZO[^", "(~V1+#nW|H=|?gLvb_N:Tp2WCxtWZg{[n_Bg/pHw2boV:0yvXUO", 'z%Z_7:,!"=Tg{0PjmFN9R,3', "D$*kK+JV%d:LoB#[+{/rfhaEKwu^QVFB6lp9[jKR&V%gZFn?^Pq!>+}O", "0?P^^7h7?Hub6|%jHi", 'PN]|z|Ww1VK2{gcIp"YL3m@1`H9(2JJv2xN2q9/t7?d', "xa4|9{U}0#UUX/3?,c/X|D3", "8Ch=(LVO069^gB5%", "wdJDZdRik?{Rrej/%j1z?;+T]d58nVia2$[U/LZEV@$T0dlt2HULQ%]T*1", '=P_"frnW3xZM@BiY^f:BHEC}c?*^"J~', 'lj8kR%Kwg?$|NBX%{6."mP]R$xxr~e~', ')Q;v^gZ/26/g|d`k*hak>*p[KuMnJHwvQX6"Z}a[5?wrsFuA,?6L}]KaMx]Li', "@2p264bY]HD#bjU", '(lL2&]KM|"EH.h[/CDe=Wg=a!XkM+g`kCs>1}swi', 'Ds)yY(.T7$ZJx]uYOd;C{huAbX2W(oTAeAs|P%!S^"I', "Epd_wL(%l$>7ShQ?VPQXt{[WawirSV5kXG!9$}2RU=yV:/D[_{O", "C{U!apq2V$~Jo;JsK$?B]|OA$XH`LB]vYXG26g3", "&GX^.+8O>$+=c0$}ksZ:<D0Q,uvg$WPtYxNyNF,x<pf", ",/+yE=`sdqUNmdb?>1;2w;|Q:X[G|^lA:{6L{glw^X@oFpP/a@I^LWhU%Ho", 'ps*!#MvYrp5n"mzo/aoY(=.2SqS^te=s~vhkE}3', "~j]|{h.[L~DLfv#kdPfy>;`xuq)MIIkTp?+76dSY:HqkmH^A2@hPY*4TZ", 'M/$X:|{2;"s', 'XvM"eWBTy?&7b`GjfDa!z*VV5waFd;kY$_O', 'Z|n:&PXYp1&C1B$_B2#l_]/EFx7qhWcvFf#"SVMQ/?fe3BYYy{F"@', 'N"x9GF5%eAo6IjP/|x,L*IFYCAk=ren?#e?Dc`"[uAD(4h2?DDSLdV3', 'aPLvSQuSw)AM/ZZtsX(DfXF!i{O"mpU', '`U0yx;yoG{BF<PCcy^zraLG.n"#^V|Rt0$tg,{*o`xD', "ovrC!DCo?XAMNF&T6ja|bdjEU", 'H|yDdS;WB$.7cIdaT23":#?q!t', ",+$C40I(Rwd(iF%jUCdqz()W7eADO/A%.6U==%>sFx7h3", '0Xjk6d>,|"kW:w[_>lh!kPFs6#PTBO', '@"X!:|NoLq$b_e*sCU6_nMx}zA46&^', "wPgUHWLUTx}g=H&cdaCX_l;2Zy{93B@kXx*^qVXOb{{", "u%[Xq4bSle:#?}^I/S}R5{zr%X7hUZjI/HHLUW3", "@a+_Dhk!c@FW%/W_3sOCu=#Od~!(rIy", "j@!q$moo:QWkbw3}$NG", "laakh}DrB$5d;eAk17]k?E?]mw_g=`/2_j2y9:FsuqTR1;m8dF6|ch3", ".%6!Q=t[o$FT)g{2~CiUI]FOU=gii", "R{m9JPIA>6v", "u%Nva]bY&e?`ejJs`GWyK;dYnuI=V/~", "VFK7*}^ctdc?zJc4:XTytpmoIuxg|^CjLND1O,Hi", "Cd>qeW3", 'nXMX+T%A~?]_h/^fVXD12T(!J{,}b/YaIdj!b%@u,VEdtIbYB"Agv', "I?1XdMl{FbTRAZ~v", "{D]UJ}j]9e5C~e,%s?&U", "*jal[|6,)twwBvp[7cS^^,XY^", 'adh"nSoS!{Qe5Hho]6ZR+Na[HATyJprvzj,RZd.?;">8$o1', '`DhkP:xS@"&C6/y_CXN7sQzTCQlTaINAB$K^R,L,ebO"};!s]{J"S`i[U', "0jU!AL7S=Vh(~O", "wx07YKk!`dUM2Z", '/HY!HW|R%Xb#6/G}vN+7dMDwOd"aWFe', 's$Sk^}mxPwsRK}kY&D,Pl}&MXuHN"ZzYP"O', "8d@y$M`x@{sLPP=[dk!qtpx1`d,h*ea2=p{X4NPi|bf", "d$[rf(o}EH4eQI`%6@G", "GaBC[(Bt~pAV$opT3{W:kp/qp#|", 'PFt7?}0am")wX/jjRx;qD`dN`XLqaO', "5%]^3=QwOH=^iF94{?k9pD&WAxu~@B)TYSW:1E=Tndq", "5$Kka{)i", "M2)J=tr*", "[l9T2Z(|e]Lb75tXhwmj==i^+g4SGBtX+Q3z+h[pA6SH*MhlBlFPj", "]P$dWY@zXJ1{2RSy<f},wwp`oeV4LOSy{q>BHH;D<W1s_*2k?F", "Y(/#g;kP", "9?/UQ?uP", ")AT}CjuP", "nAGOyjm+", "~tE#>r]+", "SzKP", "+8sWjG3>", ";ijW]Q/n", "*LQN.rWB", ";ijW;(ln", "zX}_RA=n", "9!`N_", "faU^6#M>", "f_P.J)sD", "9Cw^(mhPi.f`5*2%tAE]OOJLe=q0W,2%eKr:et9aRz0;_BtC,C41]", "C8kl?.$PsXiY&Q(]NK;yaa1g[=tw#+(]YBvpEE5GN?iuj4&I7n", "9s<kw{yH", "Sj<RZj2H", 'EA"`;42H', "MAOTt4[/", "|e#kI8P/", "+DcH", "8hbo5,TY", "==#n$", "s|]!B`E6", "V5zDZ*Ck", "Ah`D8&NC2.:Y4R~6c|%m}}+)P$7zgX~6P{yBPcAqWGzp>JchXh!?m", "Ah`D8&NC2.:Y4R~6c|%m}}+)P$7zgX~6Ye@B11]kc8:v0y4_js", "<ezDYa/qLO", "s0a/jk/%@8", 'dK9@FacT"9', "2~*iqlE]", "`CF|", "7=6L_RU1", ")R?O:dM1", "GLk%$", "4b]z", "Vb?O![m1", "3L)/", ";b<@&Cx1", "jnNK~h5V", 'ul!BohM"', 'VSUqO3$"', "`sBYlty", 'EYx7/q0"', 'Y68^,pe"', '|%UZRh>"', "|%|BY", "rwVn&)4TvZOJD!.RKwiN!0,", "pTWd;7M9XEAxQFUh+P*)zMm8bi[|0l?", "~Js>?m6QUgbw5)=@SJ.a){8", "(_62;$u%`>4DlTg@LvIC/uP5hY)qye9", "pTWd;7M9XE`KdAymGLW)dnO97pE", "tBHX`84", "lTBoC6KV", '"z&)', "BzRa", "L^KwBg}H", ">DsoAeKH", "N+X}", "4z;sQ8+V", "Cm[DdY36"]), WQ(vJ = function() {
        var kk, ek, Ck, Xk = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }];
        WQ(kk = void 0, ek = []);
        try {
          WQ(kk = Object, ek[sQ[11]]("".__proto__.constructor.name))
        } catch (OJ) {}
        kk: for (Ck = sQ[0]; Ck < Xk[sQ[4]]; Ck++) try {
          var Sk;
          for (kk = Xk[Ck](), Sk = sQ[0]; Sk < ek[sQ[4]]; Sk++)
            if (typeof kk[ek[Sk]] === sQ[5]) continue kk;
          return kk
        } catch (OJ) {}
        return kk || this
      }() || {}, mJ = vJ.TextDecoder, OJ = vJ.Uint8Array, gJ = vJ.Sd, NJ = vJ.String || String, BJ = vJ.Array || Array, FJ = function() {
        var kk, ek, Ck = new BJ(sQ[22]);
        return WQ(kk = NJ[sQ[8]] || NJ.fromCharCode, ek = []),
          function(Xk) {
            var Sk, Tk, wk, ik;
            for (WQ(Tk = void 0, wk = Xk[sQ[4]], ek[sQ[4]] = sQ[0]), ik = sQ[0]; ik < wk;) WQ(Tk = Xk[ik++], Tk <= sQ[21] ? Sk = Tk : Tk <= 223 ? Sk = (Tk & sQ[34]) << sQ[7] | Xk[ik++] & sQ[6] : Tk <= 239 ? Sk = (Tk & sQ[28]) << sQ[10] | (Xk[ik++] & sQ[6]) << sQ[7] | Xk[ik++] & sQ[6] : NJ[sQ[8]] ? Sk = (Tk & sQ[9]) << sQ[35] | (Xk[ik++] & sQ[6]) << sQ[10] | (Xk[ik++] & sQ[6]) << sQ[7] | Xk[ik++] & sQ[6] : (Sk = sQ[6], ik += sQ[18]), ek[sQ[11]](Ck[Sk] || (Ck[Sk] = kk(Sk))));
            return ek.join("")
          }
      }()),
      function(kk) {
        typeof DQ[kk] === sQ[5] ? DQ[kk] = function(kk) {
          var ek, Ck, Xk, Sk, Tk, wk, ik;
          for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
            var Gk = '3iOG^ZUR1"y~xweHJ?At@)8ao/vBk2Y_Cz%T}jI4s[cf<+S]F|:D!qX=#{Vpd06Qu$bnNWhPgl7rL9*M(E`;mK,.5&>'.indexOf(ek[ik]);
            if (Gk !== -sQ[1])
              if (wk < sQ[0]) wk = Gk;
              else {
                WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                do {
                  WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                } while (Tk > sQ[9]);
                wk = -sQ[1]
              }
          }
          return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
        }(EQ[kk]) : DQ[kk]
      }(90), (() => {
        function kk(kk) {
          return typeof DQ[kk] === sQ[5] ? DQ[kk] = function(kk) {
            var ek, Ck, Xk, Sk, Tk, wk, ik;
            for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
              var Gk = 'H>nkRY8^fMxwDq4!yTl|/5UJbI_rCmh9W`Ljo&~)$,]@?Z20va[S#XPOu;cg=*V"B3F<iAN{Kz1Gp(eEQts}:.76+%d'.indexOf(ek[ik]);
              if (Gk !== -sQ[1])
                if (wk < sQ[0]) wk = Gk;
                else {
                  WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                  do {
                    WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                  } while (Tk > sQ[9]);
                  wk = -sQ[1]
                }
            }
            return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
          }(EQ[kk]) : DQ[kk]
        }
        kk(100);
        const ek = sQ[20],
          Ck = kk(103) + kk(104) + kk(105),
          Xk = [sQ[0], sQ[1], sQ[41], sQ[18]].map((ek => {
            kk(106);
            let Xk = sQ[0];
            for (let Sk = sQ[18]; Sk >= sQ[0]; Sk--) {
              function Tk(kk) {
                var ek, Ck, Xk, Sk, Tk, wk, ik;
                for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                  var Gk = 'PuYiSnQmFtNaHe2=vK*>gOzh{_^(%$D|9VJw7Zq5TAWElUG,~y[Ibo8<L/!B@Rr;p1jC#&:`"}?k0McXs)df]+63.x4'.indexOf(ek[ik]);
                  if (Gk !== -sQ[1])
                    if (wk < sQ[0]) wk = Gk;
                    else {
                      WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                      do {
                        WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                      } while (Tk > sQ[9]);
                      wk = -sQ[1]
                    }
                }
                return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
              }

              function wk(kk) {
                return typeof DQ[kk] === sQ[5] ? DQ[kk] = Tk(EQ[kk]) : DQ[kk]
              }
              Xk = Xk << sQ[2] | Ck[wk(116) + wk(117)](ek * sQ[24] + Sk)
            }
            return Xk >>> sQ[0]
          })),
          Sk = (kk, ek) => kk << ek | kk >>> 32 - ek,
          Tk = (kk, ek, Ck, Xk, Tk) => {
            WQ(kk[ek] += kk[Ck], kk[Tk] = Sk(kk[Tk] ^ kk[ek], sQ[20]), kk[Xk] += kk[Tk], kk[Ck] = Sk(kk[Ck] ^ kk[Xk], sQ[10]), kk[ek] += kk[Ck], kk[Tk] = Sk(kk[Tk] ^ kk[ek], sQ[2]), kk[Xk] += kk[Tk], kk[Ck] = Sk(kk[Ck] ^ kk[Xk], sQ[9]))
          };
        zQ = (kk, Ck, Sk, wk) => {
          function ik(kk) {
            return typeof DQ[kk] === sQ[5] ? DQ[kk] = function(kk) {
              var ek, Ck, Xk, Sk, Tk, wk, ik;
              for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                var Gk = 'N61}/(^!%yzA#e7b+EVP<]M;gBx0_$4*O8|oF)mZt{i>.hU"wqT,G9LdrIf`=~YXv23?ujSRW5[c:@&lpCHkKsaJnQD'.indexOf(ek[ik]);
                if (Gk !== -sQ[1])
                  if (wk < sQ[0]) wk = Gk;
                  else {
                    WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                    do {
                      WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                    } while (Tk > sQ[9]);
                    wk = -sQ[1]
                  }
              }
              return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
            }(EQ[kk]) : DQ[kk]
          }
          ik(118);
          const Gk = new DataView(Ck[ik(sQ[21])], Ck[ik(sQ[22]) + ik(129)], hQ),
            Vk = new Uint32Array(ek);
          WQ(Vk[ik(sQ[23])](Xk), Vk[ik(sQ[23])](kk, sQ[24]), Vk[sQ[15]] = Gk[ik(sQ[25]) + ik(sQ[26])](sQ[0], sQ[27]), Vk[sQ[16]] = Gk[ik(sQ[25]) + ik(sQ[26])](sQ[24], sQ[27]), Vk[sQ[28]] = Gk[ik(sQ[25]) + ik(sQ[26])](sQ[2], sQ[27]));
          const Yk = new Uint32Array(ek),
            dk = new Uint8Array(Yk[ik(sQ[21])]);
          for (let uk = sQ[0], Kk = Sk; uk < wk[ik(133)]; uk += ek * sQ[24], Kk++) {
            function Qk(kk) {
              var ek, Ck, Xk, Sk, Tk, wk, ik;
              for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                var Gk = ',CVtciJU)}aL?.jzrp2m;R@49"+/KYBodD03uhSvTH:q$~5NfFE*!Z`G<weAPlObX[x%y1{n6_M&7sQk|8^W#I](=g>'.indexOf(ek[ik]);
                if (Gk !== -sQ[1])
                  if (wk < sQ[0]) wk = Gk;
                  else {
                    WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                    do {
                      WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                    } while (Tk > sQ[9]);
                    wk = -sQ[1]
                  }
              }
              return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
            }

            function Jk(kk) {
              return typeof DQ[kk] === sQ[5] ? DQ[kk] = Qk(EQ[kk]) : DQ[kk]
            }

            function Pk() {
              ! function(kk) {
                var ek, Ck, Xk, Sk;

                function Tk(kk) {
                  var ek, Ck, Xk, Sk, Tk = [];
                  for (WQ(ek = sQ[0], Ck = kk.length, Xk = void 0, Sk = void 0); ek < Ck;) WQ(Xk = kk.charCodeAt(ek++), Xk >= sQ[32] && Xk <= 56319 && ek < Ck ? (64512 & (Sk = kk.charCodeAt(ek++))) == sQ[33] ? Tk.push(((Xk & sQ[29]) << sQ[31]) + (Sk & sQ[29]) + sQ[30]) : (Tk.push(Xk), ek--) : Tk.push(Xk));
                  return Tk
                }

                function wk(kk) {
                  var Ck, Xk, Sk, Tk = kk.length;
                  for (WQ(Ck = -sQ[1], Xk = void 0, Sk = ""); ++Ck < Tk;)(Xk = kk[Ck]) > 65535 && WQ(Xk -= sQ[30], Sk += ek(Xk >>> sQ[31] & sQ[29] | sQ[32]), Xk = sQ[33] | Xk & sQ[29]), Sk += ek(Xk);
                  return Sk
                }

                function ik(kk) {
                  if (kk >= sQ[32] && kk <= 57343) {
                    function ek(kk) {
                      var ek, Ck, Xk, Sk, Tk, wk, ik;
                      for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                        var Gk = 'y6"u<v{?^17H$xise(4!N]hcbYWA&It`B[%n+@jm0/klL2F5M8CSUZ>_=)dX9Egr:JDOQzao3KR|Pq#fpw~GV*;},T.'.indexOf(ek[ik]);
                        if (Gk !== -sQ[1])
                          if (wk < sQ[0]) wk = Gk;
                          else {
                            WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                            do {
                              WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                            } while (Tk > sQ[9]);
                            wk = -sQ[1]
                          }
                      }
                      return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
                    }

                    function Ck(kk) {
                      return typeof DQ[kk] === sQ[5] ? DQ[kk] = ek(EQ[kk]) : DQ[kk]
                    }
                    throw Error(Ck(135) + Ck(136) + Ck(137) + kk.toString(sQ[20]).toUpperCase() + (Ck(138) + Ck(139) + Ck(140) + Ck(141)))
                  }
                }

                function Gk(kk, Ck) {
                  return ek(kk >> Ck & sQ[6] | sQ[22])
                }

                function Vk(kk) {
                  var Ck;
                  return (4294967168 & kk) == sQ[0] ? ek(kk) : (Ck = "", (4294965248 & kk) == sQ[0] ? Ck = ek(kk >> sQ[7] & sQ[34] | sQ[36]) : (4294901760 & kk) == sQ[0] ? WQ(ik(kk), Ck = ek(kk >> sQ[10] & sQ[28] | sQ[37]), Ck += Gk(kk, sQ[7])) : (4292870144 & kk) == sQ[0] && WQ(Ck = ek(kk >> sQ[35] & sQ[9] | sQ[39]), Ck += Gk(kk, sQ[10]), Ck += Gk(kk, sQ[7])), Ck += ek(kk & sQ[6] | sQ[22]))
                }

                function Yk() {
                  var kk;
                  if (Sk >= Xk) {
                    function ek(kk) {
                      var ek, Ck, Xk, Sk, Tk, wk, ik;
                      for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                        var Gk = ',PBAXZMqdjgRHW5e9rx?&+lUTLySF_iNn3D.^[|2wtYck=*buKQ>hC`p7@}Es!1v<O6;~8{Ioz4%)G:/Jm#V0f(]$"a'.indexOf(ek[ik]);
                        if (Gk !== -sQ[1])
                          if (wk < sQ[0]) wk = Gk;
                          else {
                            WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                            do {
                              WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                            } while (Tk > sQ[9]);
                            wk = -sQ[1]
                          }
                      }
                      return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
                    }

                    function Tk(kk) {
                      return typeof DQ[kk] === sQ[5] ? DQ[kk] = ek(EQ[kk]) : DQ[kk]
                    }
                    throw Error(Tk(142))
                  }
                  if (WQ(kk = Ck[Sk] & sQ[3], Sk++), (kk & sQ[36]) == sQ[22]) return kk & sQ[6];
                  throw Error(Jk(sQ[38]))
                }

                function dk() {
                  var kk, ek, Tk, wk, Gk;
                  if (WQ(ek = void 0, Tk = void 0, wk = void 0, Gk = void 0), Sk > Xk) {
                    function Vk(kk) {
                      var ek, Ck, Xk, Sk, Tk, wk, ik;
                      for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                        var Gk = '8YVlNgok4Af@^<#Fi~D/?uvjQI9!h(.a>:5=z1[yJ*xHndR}OS`GEtp$2"L%c)rUXb0Z|_W]Mq6Bm;TewPCs{,+&K73'.indexOf(ek[ik]);
                        if (Gk !== -sQ[1])
                          if (wk < sQ[0]) wk = Gk;
                          else {
                            WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                            do {
                              WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                            } while (Tk > sQ[9]);
                            wk = -sQ[1]
                          }
                      }
                      return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
                    }

                    function dk(kk) {
                      return typeof DQ[kk] === sQ[5] ? DQ[kk] = Vk(EQ[kk]) : DQ[kk]
                    }
                    throw Error(dk(144))
                  }
                  if (Sk == Xk) return sQ[40];
                  if (WQ(kk = Ck[Sk] & sQ[3], Sk++), (kk & sQ[22]) == sQ[0]) return kk;
                  if ((kk & sQ[37]) == sQ[36]) {
                    if (WQ(ek = Yk(), Gk = (kk & sQ[34]) << sQ[7] | ek), Gk >= sQ[22]) return Gk;
                    throw Error(Jk(sQ[38]))
                  }
                  if ((kk & sQ[39]) == sQ[37]) {
                    if (WQ(ek = Yk(), Tk = Yk(), Gk = (kk & sQ[28]) << sQ[10] | ek << sQ[7] | Tk), Gk >= 2048) return ik(Gk), Gk;
                    {
                      function uk(kk) {
                        var ek, Ck, Xk, Sk, Tk, wk, ik;
                        for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                          var Gk = 'H<ASVYsgCWr79E"/,(pP;Xf{%|LU0zjn2.y=Z@cQ_GO[ix~+wT>I&FMma?}4ve3h`)D1R]KJdBuN$bl#q5:6*t!8ok^'.indexOf(ek[ik]);
                          if (Gk !== -sQ[1])
                            if (wk < sQ[0]) wk = Gk;
                            else {
                              WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                              do {
                                WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                              } while (Tk > sQ[9]);
                              wk = -sQ[1]
                            }
                        }
                        return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
                      }

                      function Kk(kk) {
                        return typeof DQ[kk] === sQ[5] ? DQ[kk] = uk(EQ[kk]) : DQ[kk]
                      }
                      throw Error(Kk(145))
                    }
                  }
                  if ((248 & kk) == sQ[39] && (WQ(ek = Yk(), Tk = Yk(), wk = Yk(), Gk = (kk & sQ[9]) << sQ[35] | ek << sQ[10] | Tk << sQ[7] | wk), Gk >= sQ[30] && Gk <= 1114111)) return Gk;
                  throw Error(Jk(146))
                }
                ek = String.fromCharCode, WQ(Ck = void 0, Xk = void 0, Sk = void 0), WQ(kk.version = function(kk) {
                  return typeof DQ[kk] === sQ[5] ? DQ[kk] = function(kk) {
                    var ek, Ck, Xk, Sk, Tk, wk, ik;
                    for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                      var Gk = '4jAragCUpOeqcINhJmbGPlHkVvu#<~.YW82(L);By@5?/[x3iX+Q$>f:9]zwoT7"D=sZ{}0,&_6%En!^`SMK1Rt*dF|'.indexOf(ek[ik]);
                      if (Gk !== -sQ[1])
                        if (wk < sQ[0]) wk = Gk;
                        else {
                          WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                          do {
                            WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                          } while (Tk > sQ[9]);
                          wk = -sQ[1]
                        }
                    }
                    return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
                  }(EQ[kk]) : DQ[kk]
                }(147), kk.encode = function(kk) {
                  var ek, Ck, Xk, Sk, wk = Tk(kk);
                  for (WQ(ek = wk.length, Ck = -sQ[1], Xk = void 0, Sk = ""); ++Ck < ek;) WQ(Xk = wk[Ck], Sk += Vk(Xk));
                  return Sk
                }, kk.decode = function(kk) {
                  var ek, ik;
                  for (WQ(Ck = Tk(kk), Xk = Ck.length, Sk = sQ[0], ek = [], ik = void 0);
                    (ik = dk()) !== sQ[40];) ek.push(ik);
                  return wk(ek)
                })
              }(typeof exports === Jk(148) + Jk(149) ? this.utf8 = {} : exports)
            }
            Jk(134) in tQ && Pk(), WQ(Vk[sQ[10]] = Kk, Yk[Jk(150)](Vk));
            for (let ck = sQ[0]; ck < sQ[31]; ck++) {
              function Ak(kk) {
                var ek, Ck, Xk, Sk, Tk, wk, ik;
                for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                  var Gk = '1dHZDIaQEjlBStzF;M(&}2U4]m$b0V!`A56Y*yGnfC?"o>Wx=iNwv9^sk,eL{.J%r+R)Tg3p<KP/@[:uX~_O#7|8qhc'.indexOf(ek[ik]);
                  if (Gk !== -sQ[1])
                    if (wk < sQ[0]) wk = Gk;
                    else {
                      WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                      do {
                        WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                      } while (Tk > sQ[9]);
                      wk = -sQ[1]
                    }
                }
                return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
              }

              function yk(kk) {
                return typeof DQ[kk] === sQ[5] ? DQ[kk] = Ak(EQ[kk]) : DQ[kk]
              }

              function Uk() {
                console.log((function(kk) {
                  var ek, Ck, Xk, Sk, Tk = kk.length;
                  for (WQ(ek = [], Ck = sQ[0]), Xk = sQ[0]; Xk < Tk; Xk++) ek.push(Xk !== sQ[0] && kk[Xk] > kk[Xk - sQ[1]] ? ek[Xk - sQ[1]] + sQ[1] : sQ[1]);
                  for (Sk = Tk - sQ[1]; Sk >= sQ[0]; Sk--) Sk !== Tk - sQ[1] && kk[Sk] > kk[Sk + sQ[1]] && (ek[Sk] = Math.max(ek[Sk], ek[Sk + sQ[1]] + sQ[1])), Ck += ek[Sk];
                  return Ck
                }))
              }
              yk(151) in tQ && Uk(), WQ(Tk(Yk, sQ[0], sQ[24], sQ[2], sQ[10]), Tk(Yk, sQ[1], sQ[42], sQ[44], sQ[15]), Tk(Yk, sQ[41], sQ[7], sQ[31], sQ[16]), Tk(Yk, sQ[18], sQ[9], sQ[43], sQ[28]), Tk(Yk, sQ[0], sQ[42], sQ[31], sQ[28]), Tk(Yk, sQ[1], sQ[7], sQ[43], sQ[10]), Tk(Yk, sQ[41], sQ[9], sQ[2], sQ[15]), Tk(Yk, sQ[18], sQ[24], sQ[44], sQ[16]))
            }
            for (let Rk = sQ[0]; Rk < ek; Rk++) {
              function lk(kk) {
                var ek, Ck, Xk, Sk, Tk, wk, ik;
                for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                  var Gk = '2HXTfGoEy}AY]+{p.)7hFq`/0sR*#Bl"Z3;d&?!NmC|(:<ucDvjz,r1wxQtLageb~45_M@WVi8O6PKISU^=9nJ[>$%k'.indexOf(ek[ik]);
                  if (Gk !== -sQ[1])
                    if (wk < sQ[0]) wk = Gk;
                    else {
                      WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                      do {
                        WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                      } while (Tk > sQ[9]);
                      wk = -sQ[1]
                    }
                }
                return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
              }

              function pk(kk) {
                return typeof DQ[kk] === sQ[5] ? DQ[kk] = lk(EQ[kk]) : DQ[kk]
              }

              function nk() {
                console.log((function(kk) {
                  var ek, Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, dk = kk.length;
                  if (dk < sQ[41]) return sQ[0];
                  if (WQ(ek = Math.max(...kk), Ck = Math.min(...kk)), ek === Ck) return sQ[0];
                  for (WQ(Xk = Array(dk - sQ[1]).fill(Number.MAX_SAFE_INTEGER), Sk = Array(dk - sQ[1]).fill(Number.MIN_SAFE_INTEGER), Tk = Math.ceil((ek - Ck) / (dk - sQ[1])), wk = sQ[0]), ik = sQ[0]; ik < dk; ik++) kk[ik] !== Ck && kk[ik] !== ek && WQ(wk = Math.floor((kk[ik] - Ck) / Tk), Xk[wk] = Math.min(Xk[wk], kk[ik]), Sk[wk] = Math.max(Sk[wk], kk[ik]));
                  for (WQ(Gk = Number.MIN_SAFE_INTEGER, Vk = Ck), Yk = sQ[0]; Yk < dk - sQ[1]; Yk++) Xk[Yk] === Number.MAX_SAFE_INTEGER && Sk[Yk] === Number.MIN_SAFE_INTEGER || WQ(Gk = Math.max(Gk, Xk[Yk] - Vk), Vk = Sk[Yk]);
                  return Gk = Math.max(Gk, ek - Vk)
                }))
              }
              pk(152) + "T" in tQ && nk(), Yk[Rk] += Vk[Rk]
            }
            const xk = Math[Jk(153)](ek * sQ[24], wk[Jk(154)] - uk);
            for (let fk = sQ[0]; fk < xk; fk++) {
              function Zk(kk) {
                var ek, Ck, Xk, Sk, Tk, wk, ik;
                for (WQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = sQ[0], Tk = sQ[0], wk = -sQ[1]), ik = sQ[0]; ik < Ck; ik++) {
                  var Gk = 'T#6][;*D82+ugZHt?7,y$F%bv5Q)|Bzia.>NYEU4j&9G^="PAL3mK(~wpO{}I:<R_01XxdrShW!`@/sVeJkMcqCflno'.indexOf(ek[ik]);
                  if (Gk !== -sQ[1])
                    if (wk < sQ[0]) wk = Gk;
                    else {
                      WQ(wk += Gk * sQ[12], Sk |= wk << Tk, Tk += (wk & sQ[13]) > sQ[14] ? sQ[15] : sQ[16]);
                      do {
                        WQ(Xk.push(Sk & sQ[3]), Sk >>= sQ[2], Tk -= sQ[2])
                      } while (Tk > sQ[9]);
                      wk = -sQ[1]
                    }
                }
                return wk > -sQ[1] && Xk.push((Sk | wk << Tk) & sQ[3]), IQ(Xk)
              }

              function ak(kk) {
                return typeof DQ[kk] === sQ[5] ? DQ[kk] = Zk(EQ[kk]) : DQ[kk]
              }

              function qk() {
                var kk;
                WQ(kk = function(ek, Ck, Xk, Sk, Tk, wk, ik) {
                  var Gk = sQ[40];
                  return wk >= Xk.length ? sQ[27] : void 0 !== ik["" + Sk + Tk + wk] ? ik["" + Sk + Tk + wk] : (Xk[wk] === ek[Sk] && Xk[wk] === Ck[Tk] ? Gk = kk(ek, Ck, Xk, Sk + sQ[1], Tk, wk + sQ[1], ik) || kk(ek, Ck, Xk, Sk, Tk + sQ[1], wk + sQ[1], ik) : Xk[wk] === ek[Sk] ? Gk = kk(ek, Ck, Xk, Sk + sQ[1], Tk, wk + sQ[1], ik) : Xk[wk] === Ck[Tk] && (Gk = kk(ek, Ck, Xk, Sk, Tk + sQ[1], wk + sQ[1], ik)), ik["" + Sk + Tk + wk] = Gk, Gk)
                }, console.log((function(ek, Ck, Xk) {
                  return Xk.length !== ek.length + Ck.length ? sQ[40] : kk(ek, Ck, Xk, sQ[0], sQ[0], sQ[0], {})
                })))
              }
              ak(155) in tQ && qk(), wk[uk + fk] ^= dk[fk]
            }
          }
        }
      })();
    const mQ = [235, 0, 1, 8, 147, 42, 151, 7, 5, "f", "d", 255, "length", 229, 2, "e", "b", 110, "undefined", void 0, 14, 3, "a", 63, 6, "fromCodePoint", 12, "push", 134, 41, 11, 91, 101, 8191, 88, 13, 4, !1, 100, 136, "c", 119, 9, 10, 121, 175, 211, 149, 234, 249, 49, 156, 97, "j", 217, 245, 55, 107, 199, 148, "g", 170, 21, "h", 193, 236, 118, 192, 84, "i", 131, 16, 140, "z", 512, 98, 133, 15, 125, 197, 127, 128, 179, 1023, 31, 18, 166, 132, 32, 24, 19, 81, 64, 20, 65535, 130, !0];

    function OQ(...kk) {
      return kk[mQ[12]] = mQ[2], typeof mJ !== mQ[18] && mJ ? (new mJ).decode(new OJ(kk[mQ[1]])) : typeof gJ !== mQ[18] && gJ ? gJ.from(kk[mQ[1]]).toString("utf-8") : FJ(kk[mQ[1]])
    }

    function gQ(...kk) {
      if (kk[mQ[12]] = mQ[21], kk[mQ[1]] === function(...kk) {
          return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
            for (BQ(kk[mQ[12]] = mQ[2], kk[-mQ[29]] = '+"6]`?#!&CF{J|%vbY9N273^OD:Vyrqm*oE=Xeni;/.p)8k4,j<lRLhWaBtcgMZAsG~(51@$_PSK>TuIwx[H}fQzUd0', kk[mQ[14]] = "" + (kk[mQ[1]] || ""), kk[-mQ[28]] = kk[mQ[14]].length, kk[mQ[36]] = [], kk[mQ[8]] = mQ[1], kk[-mQ[32]] = mQ[1], kk[mQ[7]] = -mQ[2]), kk[mQ[3]] = mQ[1]; kk[mQ[3]] < kk[-mQ[28]]; kk[mQ[3]]++)
              if (kk[mQ[30]] = kk[-mQ[29]].indexOf(kk[mQ[14]][kk[mQ[3]]]), kk[mQ[30]] !== -mQ[2])
                if (kk[mQ[7]] < mQ[1]) kk[mQ[7]] = kk[mQ[30]];
                else {
                  BQ(kk[mQ[7]] += kk[mQ[30]] * mQ[31], kk[mQ[8]] |= kk[mQ[7]] << kk[-mQ[32]], kk[-mQ[32]] += (kk[mQ[7]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                  do {
                    BQ(kk[mQ[36]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[-mQ[32]] -= mQ[3])
                  } while (kk[-mQ[32]] > mQ[7]);
                  kk[mQ[7]] = -mQ[2]
                } return kk[mQ[7]] > -mQ[2] && kk[mQ[36]].push((kk[mQ[8]] | kk[mQ[7]] << kk[-mQ[32]]) & mQ[11]), OQ(kk[mQ[36]])
          }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
        }(79) + mQ[73]) return kk[mQ[2]] + kk[mQ[14]]
    }

    function NQ() {}

    function BQ() {
      BQ = function() {}
    }
    BQ(HQ = {}, vQ = [']b1}P(t:IDLNg4KP&"W>$*4@l8>AS', ']dP/{7kI&QcoWMsP[c62>>i{BQaxrt.uPv1>"s}N>J!J_K2k:4Tc', 'GDsnY^CrEcbku+F82"xbe%|hxQf`%;', "mF*#u7CS2c@&^h(b(Z", '3D>1wjDBhQArbHpvw$!2f+=7jJm;6InErzEMXH`:%:4/:lSh#jK"', "[D2oh[^N<j0EE3DbpJU(R%RxdC", '|;}d"%%%i0KdS', '"_A>Oi8TKW1s<;Gvx8T@&M?&/:Asxe8u697c"`lS', "%a623d6Q`)}_4?fPf9xAM^Z", "taUn|`VS", "Wv3?ZQ?{=ro9)K;@:dJU;U9m9F]<t7r8Nk+1]LpS", 'W>}dw/Pm.Cfts!5.kNFd"=|h[rl', "zj2dOiXNXk]K57gP3;Ids+BmjR>28K[I0B;", "x~_>&=D{r|o>T;9P~avnL>Dd;Ce9jA1FKz6", "H(h#d9&S*=NAN~P[g_A3xMZ", "wfo1$y=v3jafb!FuwJG1$~b0SjBbS", 'P>2@}%C7hQ%MXM;Vg"c#u#Z', "JR]3JQzOSj,eLISB3j2oNY;CxrbQrtDhka&br^sS", 'syS#&`]h`)X&.RRC"!:#@', "5n<1.abecU,>_)r", "e;$dnLm0*z=EJeC?W_q30)6hS0r?M;", "5n[/#0:zpJTtiA6hn_)m$o;C@|DTrM1h*lh@=P}NwkHv5lWu<Z", "/!sA$xX*ar=/%a4?!`xA1`x_i0=|SMq?ja`MYU077K>f];", "x#)>2ELhy8rME!zC0J@nY^wkF#Qfy?Bv3aw2`*Z", 'qPZ"do_hPr4^Z', '@D.im%h>/#A7_+6h^g$?xeYdgRWbIt={xD"b=Y:QnD3yHIpEoR&UOaN*"', '(fFo=Px"ckib$~f!HRo2~(^``0gRF1', "K)v/*^#/oy(2[p6@Ezb/#Nr{rlElTPE~P;]v|44*.Q3nn?ZV", 'KFP/dNSC9|2/j49u&#^ajN{SXWIDc4~~%j>Y,la&bKO2[I`Fs";', "[Jo23][FIkX", "T_L(U`fI4WO=qh,{h2TL]+h*cDZ_4A_~wZ", "OlWboj5zlRm;fHFnm2VY+3?EvF3", 'bNxAWqpB^D~|@p.n!v6o#Q,vXJmp+RXCwRw"n#]Og=8H}pf[XaP/#P)6', '1c+vR&A$:j%^s??{q"6', '__"U?L!*kci&whYP#cIdy)4NW#SoqhO.Du&mn7vEGf/|t;', '|_+2/Q+{Z)"snA2$K)Io8^OJu8Q', 'BN4(p`7j7T=^24ePWB&m4Q3/wJi&gI]n|$komJIo&rnUMKEFE)M"*^6OA', "NDGY5aBv<C7&`3A@u_WmdYj{8rI", "4#mi<>+mH03JFpB`O$Yb:Mn@$RE", "vax^qjX6", "Ydp>C&D{yr1_5+vkel{2mOqEGRLeb6Hn_Z", 'xgnmHg07F0#AaR|bW03??7.N{k<Wk%xIRcv>.a":#QrDS', "o_7#GLeSS)67b[Sk,d2?J)S{l8qYZ", "3~x^~uZ", "&_&ny)Z", '$"RUgyk&lD(IQIWui`S"N*W{nDm@^KbvUa.AO^CS', "8z/vuo$zwQR_u;", '+~k@ei*Q"', "24vn?+Z", '@ju?^+xzi|ple)S%#uF2^4n>JF:SI4)$hD6M)dL"NKgWZ;', '>8rm,^[FKF)Y"~d{paI?64QucRpl"~:@(Z', '1!n>>J>"_ja9kt%hkNM(n/#NJyP;c)Z@YRrUHggm"', 'pbsA+g}xlDW^}RoC"a(TN~y6', "AE;MfO0vK0U", "k0scXdZ", 'sDo!D=y/DKOx:Ag!p`)}(UesdC;#+R{IP_d2~oCEOrjRhlxFLdP"', "gV)Y()M/9)gl?H?voRnY)`Ys5QIQP6]`Y_N(rU46H0_K%?VIJ#]b:`^hA", "A_u(K3$N=:o>D9VPsxX}_4HQ6zz}?[d{n`mc)4pBoyEW`9T", 'M~So1eaS5D!}y?>!]g|20Ncm"}:|gtE%M_S?R>?Etzy*mH?ke;6', "1!CM+afS", "R)LnVdj7B:_n5KwEMJ$d*3{riKZ#hlih0_)mDUqBpRm6?6", '_#|1[pgob0Ks*4Dk}~"my`0{gWv&o!e!yBOn!', "*I7A)NCC<)<*_?M[MJwT1M&BA", ":drUm>P0^TE|K!B`3~u9B72hNy)YR~*!!B2(E#zx]:#*xR$POg}?/o[/qCBdS", "tF79;Jdr0z50B6YCC20/~u(SAj)", 'PJscD)%6S#6"WtHPD`1};4h6', "}A+2[qlqtzyl4;|%u!DdX_o{Cjd", '6#hL">G`MDu*dK:v<$M#k', "GTOmY4g0Dc16(M&bNDO^XE)Qs0{", 'u"nv@(<{jD7nn+j{S2k?1&*"a:lY99EF', "E)D2#M$*u86M1]r?];sco3bjd#pm`9R", 'hN_UdY"/lT#', 'R0("8&+mXy^%?RLPLb5(i#Er<CJ9u7:@0k8}kj{mA', "LDtL1`sv7F8M*hfIw$UcGq`:of+Ke*5tqDLn{o4/2jd", '"VG2!qLO1C:/Ma|%?)!Y"Oq{<)U*5;Q{LgzmyH0S', "sdYm2EfIdc?&@!!{Vv|2CaUm9j%/PRmhTS", '}9#n;UL`@W!;/?d`4;U(990Ed:"`+[<@mzscp))hDF<I.~r8/aY!ys.6', "(4/Y%p=EWr1_47v%S>+Y5aQ@HC~", "|(`?s>W{;", '~E}T?W/"', "bVi?[y46", "|Vc2Y(Em", "Q]}WS,9H", "RZnWv^ID", '";*8v_cH', "v9}WzawH", '>iY";bpH', 'b.k|"8D', "X]I#p(MZJ;n<wJ", "IuNj|wflT+_8wJ", "T6|gMp{fJ;!}pH", "|.DW~*Gmi5.4dJ", "nL#sVp/C}W?LKH", "9t,^#(A31+n", "|g1p[AGL", "1(]&`j)L", "ZoOf`*>L", "d5!b(0$Z", "n(JX&68L", "vQqeoo,r>${", "[vD_jbt)", "oB.A1b{)", "FviV", 'vv"uJbY)', "b7,9(", '~vIFR9"', "~vTl0:?)", "*vRV", "7xVDkgwA", ",0SR80cp", "wK@q", "].y1E;#>=a%", ">^IG=QZTeN*", 'X$l1?|"F6S$', "[h`0=XY,/lv", "`$OIe#CKHNA", "XGxlIXTu5Bh", "`$8l]mSKmN$", "2)|u]P6<", "0B;p6<Hw", "|*+|_h4w", "F}QUN", "|*+|j9mM", "l@;/{", "`P/j%>~3%wJK4L", "GG_1UaLn]KVA?L", "U7QDJ7Lx[9VFid", "JB:NpNY$!xiXCj", ">wAy8~=!>H{XWC", "+a9i+<:^yDg", '"@h"HQ:y"~', "1HKPZ)BA", "_f,4", "^@G4w", ")S54", ',H="b]K', "?xU2meBA"]), BQ(vJ = function(...kk) {
        BQ(kk[mQ[12]] = mQ[1], kk[mQ[16]] = [function() {
          return globalThis
        }, function() {
          return global
        }, function() {
          return window
        }, function() {
          return new Function("return this")()
        }], kk[-mQ[13]] = mQ[19], kk[mQ[14]] = []);
        try {
          BQ(kk[-mQ[13]] = Object, kk[mQ[14]][mQ[27]]("".__proto__.constructor.name))
        } catch (vQ) {}
        kk: for (kk[mQ[15]] = mQ[1]; kk[mQ[15]] < kk[mQ[16]][mQ[12]]; kk[mQ[15]]++) try {
          for (kk[-mQ[13]] = kk[mQ[16]][kk[mQ[15]]](), kk[mQ[17]] = mQ[1]; kk[mQ[17]] < kk[mQ[14]][mQ[12]]; kk[mQ[17]]++)
            if (typeof kk[-mQ[13]][kk[mQ[14]][kk[mQ[17]]]] === mQ[18]) continue kk;
          return kk[-mQ[13]]
        } catch (vQ) {}
        return kk[-mQ[13]] || this
      }() || {}, mJ = vJ.TextDecoder, OJ = vJ.Uint8Array, gJ = vJ.Sd, NJ = vJ.String || String, BJ = vJ.Array || Array, FJ = function() {
        var kk, ek, Ck = new BJ(mQ[81]);
        return BQ(kk = NJ[mQ[25]] || NJ.fromCharCode, ek = []),
          function(...Xk) {
            for (BQ(Xk[mQ[12]] = mQ[2], Xk[mQ[22]] = mQ[19], Xk[mQ[14]] = mQ[19], Xk[mQ[21]] = Xk[mQ[1]][mQ[12]], ek[mQ[12]] = mQ[1]), Xk[-mQ[20]] = mQ[1]; Xk[-mQ[20]] < Xk[mQ[21]];) BQ(Xk[mQ[14]] = Xk[mQ[1]][Xk[-mQ[20]]++], Xk[mQ[14]] <= mQ[80] ? Xk[mQ[22]] = Xk[mQ[14]] : Xk[mQ[14]] <= 223 ? Xk[mQ[22]] = (Xk[mQ[14]] & mQ[84]) << mQ[24] | Xk[mQ[1]][Xk[-mQ[20]]++] & mQ[23] : Xk[mQ[14]] <= 239 ? Xk[mQ[22]] = (Xk[mQ[14]] & mQ[77]) << mQ[26] | (Xk[mQ[1]][Xk[-mQ[20]]++] & mQ[23]) << mQ[24] | Xk[mQ[1]][Xk[-mQ[20]]++] & mQ[23] : NJ[mQ[25]] ? Xk[mQ[22]] = (Xk[mQ[14]] & mQ[7]) << mQ[85] | (Xk[mQ[1]][Xk[-mQ[20]]++] & mQ[23]) << mQ[26] | (Xk[mQ[1]][Xk[-mQ[20]]++] & mQ[23]) << mQ[24] | Xk[mQ[1]][Xk[-mQ[20]]++] & mQ[23] : (Xk[mQ[22]] = mQ[23], Xk[-mQ[20]] += mQ[21]), ek[mQ[27]](Ck[Xk[mQ[22]]] || (Ck[Xk[mQ[22]]] = kk(Xk[mQ[22]]))));
            return ek.join("")
          }
      }()),
      function(...kk) {
        return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
          for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[5]] = 'ZS6;A1"mTc}fzrRKtkFC8W.BhI!?nv@b2i`E%~[Pu{$VXgN7493d/=#UyjQl)pJ0:D|<_&xaM(>o^YLs*eH+]qO,5wG', kk[mQ[0]] = "" + (kk[mQ[1]] || ""), kk[-mQ[4]] = kk[mQ[0]].length, kk[mQ[10]] = [], kk[mQ[8]] = mQ[1], kk[mQ[9]] = mQ[1], kk[mQ[7]] = -mQ[2]), kk[mQ[3]] = mQ[1]; kk[mQ[3]] < kk[-mQ[4]]; kk[mQ[3]]++)
            if (kk[-mQ[6]] = kk[mQ[5]].indexOf(kk[mQ[0]][kk[mQ[3]]]), kk[-mQ[6]] !== -mQ[2])
              if (kk[mQ[7]] < mQ[1]) kk[mQ[7]] = kk[-mQ[6]];
              else {
                BQ(kk[mQ[7]] += kk[-mQ[6]] * mQ[31], kk[mQ[8]] |= kk[mQ[7]] << kk[mQ[9]], kk[mQ[9]] += (kk[mQ[7]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                do {
                  BQ(kk[mQ[10]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[mQ[9]] -= mQ[3])
                } while (kk[mQ[9]] > mQ[7]);
                kk[mQ[7]] = -mQ[2]
              } return kk[mQ[7]] > -mQ[2] && kk[mQ[10]].push((kk[mQ[8]] | kk[mQ[7]] << kk[mQ[9]]) & mQ[11]), OQ(kk[mQ[10]])
        }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
      }(80) in NQ && function(...kk) {
        BQ(kk[mQ[12]] = mQ[1], kk[-mQ[38]] = function(...ek) {
          return BQ(ek[mQ[12]] = mQ[21], ek[mQ[21]] = {}), ek[mQ[14]].length !== ek[mQ[1]].length + ek[mQ[2]].length ? mQ[37] : kk[mQ[2]](ek[mQ[1]], ek[mQ[2]], ek[mQ[14]], mQ[1], mQ[1], mQ[1], ek[mQ[21]])
        }, kk[mQ[2]] = function(...ek) {
          return BQ(ek[mQ[12]] = mQ[7], ek[mQ[22]] = mQ[37]), ek[mQ[8]] >= ek[mQ[14]].length ? mQ[96] : ek[mQ[24]]["" + ek[mQ[21]] + ek[mQ[36]] + ek[mQ[8]]] !== mQ[19] ? ek[mQ[24]]["" + ek[mQ[21]] + ek[mQ[36]] + ek[mQ[8]]] : (ek[mQ[14]][ek[mQ[8]]] === ek[mQ[1]][ek[mQ[21]]] && ek[mQ[14]][ek[mQ[8]]] === ek[mQ[2]][ek[mQ[36]]] ? ek[mQ[22]] = kk[mQ[2]](ek[mQ[1]], ek[mQ[2]], ek[mQ[14]], ek[mQ[21]] + mQ[2], ek[mQ[36]], ek[mQ[8]] + mQ[2], ek[mQ[24]]) || kk[mQ[2]](ek[mQ[1]], ek[mQ[2]], ek[mQ[14]], ek[mQ[21]], ek[mQ[36]] + mQ[2], ek[mQ[8]] + mQ[2], ek[mQ[24]]) : ek[mQ[14]][ek[mQ[8]]] === ek[mQ[1]][ek[mQ[21]]] ? ek[mQ[22]] = kk[mQ[2]](ek[mQ[1]], ek[mQ[2]], ek[mQ[14]], ek[mQ[21]] + mQ[2], ek[mQ[36]], ek[mQ[8]] + mQ[2], ek[mQ[24]]) : ek[mQ[14]][ek[mQ[8]]] === ek[mQ[2]][ek[mQ[36]]] && (ek[mQ[22]] = kk[mQ[2]](ek[mQ[1]], ek[mQ[2]], ek[mQ[14]], ek[mQ[21]], ek[mQ[36]] + mQ[2], ek[mQ[8]] + mQ[2], ek[mQ[24]])), ek[mQ[24]]["" + ek[mQ[21]] + ek[mQ[36]] + ek[mQ[8]]] = ek[mQ[22]], ek[mQ[22]])
        }, console.log(kk[-mQ[38]]))
      }(), (() => {
        function kk(...kk) {
          return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
            for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[22]] = 'DiH.JUu/sW0VGl])?ZmCYRa>nqjgFxve|*3fd(pKw1%$!EcS&#:L[y;"`=Xt9P+5I6rk,B8^<T2zh7_4}~b{oNAMQO@', kk[-mQ[41]] = "" + (kk[mQ[1]] || ""), kk[mQ[21]] = kk[-mQ[41]].length, kk[-mQ[45]] = [], kk[mQ[24]] = mQ[1], kk[mQ[44]] = mQ[1], kk[mQ[43]] = -mQ[2]), kk[mQ[3]] = mQ[1]; kk[mQ[3]] < kk[mQ[21]]; kk[mQ[3]]++)
              if (kk[mQ[42]] = kk[mQ[22]].indexOf(kk[-mQ[41]][kk[mQ[3]]]), kk[mQ[42]] !== -mQ[2])
                if (kk[mQ[43]] < mQ[1]) kk[mQ[43]] = kk[mQ[42]];
                else {
                  BQ(kk[mQ[43]] += kk[mQ[42]] * mQ[31], kk[mQ[24]] |= kk[mQ[43]] << kk[mQ[44]], kk[mQ[44]] += (kk[mQ[43]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                  do {
                    BQ(kk[-mQ[45]].push(kk[mQ[24]] & mQ[11]), kk[mQ[24]] >>= mQ[3], kk[mQ[44]] -= mQ[3])
                  } while (kk[mQ[44]] > mQ[7]);
                  kk[mQ[43]] = -mQ[2]
                } return kk[mQ[43]] > -mQ[2] && kk[-mQ[45]].push((kk[mQ[24]] | kk[mQ[43]] << kk[mQ[44]]) & mQ[11]), OQ(kk[-mQ[45]])
          }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
        } [][mQ[12]] = mQ[1];
        const ek = mQ[42],
          Ck = kk(82) + kk(83) + kk(mQ[68]) + kk(85) + kk(86) + kk(87),
          Xk = {
            [mQ[42]]: kk(mQ[34]) + kk(89) + kk(90) + kk(mQ[31]) + kk(92) + kk(93)
          },
          Sk = (...kk) => {
            kk[mQ[12]] = mQ[2];
            const ek = Xk[kk[mQ[1]]];
            if (!ek) {
              function Ck(...kk) {
                for (BQ(kk[mQ[12]] = mQ[2], kk[-mQ[46]] = 'Z5Lmo1;Uy^fIu#?WDQ"~>z.qCH:xBnd`X3VPEFMrKk)(9!v&G48JY/lp@[wiAOg2$|Ss6,Tj=e{*b}]R0+<_7%cNaht', kk[-mQ[0]] = "" + (kk[mQ[1]] || ""), kk[mQ[40]] = kk[-mQ[0]].length, kk[mQ[36]] = [], kk[mQ[8]] = mQ[1], kk[mQ[24]] = mQ[1], kk[-mQ[24]] = -mQ[2]), kk[mQ[28]] = mQ[1]; kk[mQ[28]] < kk[mQ[40]]; kk[mQ[28]]++)
                  if (kk[mQ[42]] = kk[-mQ[46]].indexOf(kk[-mQ[0]][kk[mQ[28]]]), kk[mQ[42]] !== -mQ[2])
                    if (kk[-mQ[24]] < mQ[1]) kk[-mQ[24]] = kk[mQ[42]];
                    else {
                      BQ(kk[-mQ[24]] += kk[mQ[42]] * mQ[31], kk[mQ[8]] |= kk[-mQ[24]] << kk[mQ[24]], kk[mQ[24]] += (kk[-mQ[24]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                      do {
                        BQ(kk[mQ[36]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[mQ[24]] -= mQ[3])
                      } while (kk[mQ[24]] > mQ[7]);
                      kk[-mQ[24]] = -mQ[2]
                    } return kk[-mQ[24]] > -mQ[2] && kk[mQ[36]].push((kk[mQ[8]] | kk[-mQ[24]] << kk[mQ[24]]) & mQ[11]), OQ(kk[mQ[36]])
              }

              function Sk(kk) {
                return typeof HQ[kk] === mQ[18] ? HQ[kk] = Ck(vQ[kk]) : HQ[kk]
              }

              function Tk() {
                console.log((function(...kk) {
                  for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[51]] = mQ[1], kk[-mQ[48]] = {}, kk[-mQ[49]] = mQ[1], kk[mQ[36]] = mQ[1], kk[mQ[8]] = mQ[1], kk[mQ[24]] = kk[mQ[1]].length), kk[mQ[47]] = mQ[1]; kk[mQ[47]] < kk[mQ[24]]; kk[mQ[47]]++) {
                    for (BQ(kk[-mQ[48]] = {}, kk[-mQ[49]] = mQ[1], kk[mQ[36]] = mQ[2]), kk[mQ[50]] = kk[mQ[47]] + mQ[2]; kk[mQ[50]] < kk[mQ[24]]; kk[mQ[50]]++) kk[mQ[1]][kk[mQ[47]]].x !== kk[mQ[1]][kk[mQ[50]]].x || kk[mQ[1]][kk[mQ[47]]].y !== kk[mQ[1]][kk[mQ[50]]].y ? (kk[mQ[1]][kk[mQ[47]]].y === kk[mQ[1]][kk[mQ[50]]].y ? kk[mQ[8]] = Number.MAX_SAFE_INTEGER : kk[mQ[8]] = (kk[mQ[1]][kk[mQ[47]]].x - kk[mQ[1]][kk[mQ[50]]].x) / (kk[mQ[1]][kk[mQ[47]]].y - kk[mQ[1]][kk[mQ[50]]].y), kk[-mQ[48]][kk[mQ[8]]] || (kk[-mQ[48]][kk[mQ[8]]] = mQ[1]), BQ(kk[-mQ[48]][kk[mQ[8]]]++, kk[-mQ[49]] = Math.max(kk[-mQ[49]], kk[-mQ[48]][kk[mQ[8]]]))) : kk[mQ[36]]++;
                    BQ(kk[-mQ[49]] += kk[mQ[36]], kk[mQ[51]] = Math.max(kk[mQ[51]], kk[-mQ[49]]))
                  }
                  return kk[mQ[51]]
                }))
              }
              throw Sk(94) in NQ && Tk(), new Error(Sk(95) + Sk(96) + Sk(mQ[52]) + Sk(mQ[75]) + " v" + kk[mQ[1]])
            }
            return [mQ[1], mQ[2], mQ[14], mQ[21], mQ[36], mQ[8], mQ[24], mQ[7]].map(((...kk) => (kk[mQ[12]] = mQ[2], parseInt(ek[function(...kk) {
              return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(kk) {
                var ek, Ck, Xk, Sk, Tk, wk, ik;
                for (BQ(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = mQ[1], Tk = mQ[1], wk = -mQ[2]), ik = mQ[1]; ik < Ck; ik++) {
                  var Gk = 'M;~|I/@lHR8zO,VqKnU2_yut<f:L?".v9S#0^x>`&Z5NPEDg}sY{3r(JCpj]Qwd=$)Xi%*cW!4+Be[bF6oTA17akGmh'.indexOf(ek[ik]);
                  if (Gk !== -mQ[2])
                    if (wk < mQ[1]) wk = Gk;
                    else {
                      BQ(wk += Gk * mQ[31], Sk |= wk << Tk, Tk += (wk & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                      do {
                        BQ(Xk.push(Sk & mQ[11]), Sk >>= mQ[3], Tk -= mQ[3])
                      } while (Tk > mQ[7]);
                      wk = -mQ[2]
                    }
                }
                return wk > -mQ[2] && Xk.push((Sk | wk << Tk) & mQ[11]), OQ(Xk)
              }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
            }(99)](kk[mQ[1]] * mQ[3], kk[mQ[1]] * mQ[3] + mQ[3]), mQ[71]))))
          };
        BQ(MQ = (...kk) => (kk[mQ[12]] = mQ[2], kk[mQ[1]] >= ek), jQ = (...kk) => {
          function ek(...kk) {
            return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
              for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[2]] = '"3)=;%,&^uV]$isv#2[wTRD~px?oc(*qFK{Ur6tQj1zBgM<J+ZY7!LA_m.CEHNeyW4|ab5/`GfS}9l08@:hIOPXdkn>', kk[-mQ[52]] = "" + (kk[mQ[1]] || ""), kk[mQ[10]] = kk[-mQ[52]].length, kk[-mQ[56]] = [], kk[-mQ[54]] = mQ[1], kk[-mQ[55]] = mQ[1], kk[mQ[7]] = -mQ[2]), kk[mQ[3]] = mQ[1]; kk[mQ[3]] < kk[mQ[10]]; kk[mQ[3]]++)
                if (kk[mQ[53]] = kk[mQ[2]].indexOf(kk[-mQ[52]][kk[mQ[3]]]), kk[mQ[53]] !== -mQ[2])
                  if (kk[mQ[7]] < mQ[1]) kk[mQ[7]] = kk[mQ[53]];
                  else {
                    BQ(kk[mQ[7]] += kk[mQ[53]] * mQ[31], kk[-mQ[54]] |= kk[mQ[7]] << kk[-mQ[55]], kk[-mQ[55]] += (kk[mQ[7]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                    do {
                      BQ(kk[-mQ[56]].push(kk[-mQ[54]] & mQ[11]), kk[-mQ[54]] >>= mQ[3], kk[-mQ[55]] -= mQ[3])
                    } while (kk[-mQ[55]] > mQ[7]);
                    kk[mQ[7]] = -mQ[2]
                  } return kk[mQ[7]] > -mQ[2] && kk[-mQ[56]].push((kk[-mQ[54]] | kk[mQ[7]] << kk[-mQ[55]]) & mQ[11]), OQ(kk[-mQ[56]])
            }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
          }
          kk[mQ[12]] = mQ[14];
          const Ck = crypto[ek(mQ[38]) + ek(mQ[32]) + ek(102)](new Uint8Array(hQ)),
            Xk = rQ[mQ[10]][ek(103) + ek(104)](kk[mQ[2]], {
              [ek(105)]: mQ[2]
            });
          zQ(Sk(kk[mQ[1]]), Ck, mQ[2], Xk);
          const Tk = new Uint8Array(hQ + Xk[ek(106)]);
          return BQ(Tk[ek(mQ[57])](Ck), Tk[ek(mQ[57])](Xk, hQ)), Tk
        }, LQ = (...kk) => {
          function ek(...kk) {
            return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
              for (BQ(kk[mQ[12]] = mQ[2], kk[-mQ[59]] = 'KvAuf5_`yP4t:Ghx!1I9V~N7(mwO^?="23W[+RF<H&*0T,nZMXBS|jrb;lLU@cz{6$a%)d]Ci.Y>eDksQgp8#o}/qJE', kk[mQ[16]] = "" + (kk[mQ[1]] || ""), kk[mQ[40]] = kk[mQ[16]].length, kk[-mQ[62]] = [], kk[mQ[8]] = mQ[1], kk[-mQ[61]] = mQ[1], kk[mQ[60]] = -mQ[2]), kk[mQ[58]] = mQ[1]; kk[mQ[58]] < kk[mQ[40]]; kk[mQ[58]]++)
                if (kk[mQ[42]] = kk[-mQ[59]].indexOf(kk[mQ[16]][kk[mQ[58]]]), kk[mQ[42]] !== -mQ[2])
                  if (kk[mQ[60]] < mQ[1]) kk[mQ[60]] = kk[mQ[42]];
                  else {
                    BQ(kk[mQ[60]] += kk[mQ[42]] * mQ[31], kk[mQ[8]] |= kk[mQ[60]] << kk[-mQ[61]], kk[-mQ[61]] += (kk[mQ[60]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                    do {
                      BQ(kk[-mQ[62]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[-mQ[61]] -= mQ[3])
                    } while (kk[-mQ[61]] > mQ[7]);
                    kk[mQ[60]] = -mQ[2]
                  } return kk[mQ[60]] > -mQ[2] && kk[-mQ[62]].push((kk[mQ[8]] | kk[mQ[60]] << kk[-mQ[61]]) & mQ[11]), OQ(kk[-mQ[62]])
            }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
          }
          if (kk[mQ[12]] = mQ[14], kk[mQ[2]][ek(108)] < hQ) {
            function wk(...kk) {
              for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[64]] = 'GpegCBWQhJafDckAidItZnPVjrUqYNHsXL7[m`$6TEb]SOl*w{MF14oR(}z>9v0;!#.|3/)%8^yx2&5u+?<"K=_,~:@', kk[mQ[16]] = "" + (kk[mQ[1]] || ""), kk[mQ[21]] = kk[mQ[16]].length, kk[mQ[67]] = [], kk[-mQ[66]] = mQ[1], kk[mQ[36]] = mQ[1], kk[mQ[7]] = -mQ[2]), kk[mQ[63]] = mQ[1]; kk[mQ[63]] < kk[mQ[21]]; kk[mQ[63]]++)
                if (kk[mQ[65]] = kk[mQ[64]].indexOf(kk[mQ[16]][kk[mQ[63]]]), kk[mQ[65]] !== -mQ[2])
                  if (kk[mQ[7]] < mQ[1]) kk[mQ[7]] = kk[mQ[65]];
                  else {
                    BQ(kk[mQ[7]] += kk[mQ[65]] * mQ[31], kk[-mQ[66]] |= kk[mQ[7]] << kk[mQ[36]], kk[mQ[36]] += (kk[mQ[7]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                    do {
                      BQ(kk[mQ[67]].push(kk[-mQ[66]] & mQ[11]), kk[-mQ[66]] >>= mQ[3], kk[mQ[36]] -= mQ[3])
                    } while (kk[mQ[36]] > mQ[7]);
                    kk[mQ[7]] = -mQ[2]
                  } return kk[mQ[7]] > -mQ[2] && kk[mQ[67]].push((kk[-mQ[66]] | kk[mQ[7]] << kk[mQ[36]]) & mQ[11]), OQ(kk[mQ[67]])
            }

            function ik(...kk) {
              return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = wk(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
            }

            function Gk(...kk) {
              BQ(kk[mQ[12]] = mQ[1], kk[mQ[22]] = function(...kk) {
                function ek(...kk) {
                  return kk[mQ[12]] = mQ[14], Tk(Xk(wk(kk[mQ[1]]), wk(kk[mQ[2]])))
                }

                function Ck(...kk) {
                  return kk[mQ[12]] = mQ[21],
                    function(...kk) {
                      var ek, Ck, Xk, Sk;
                      for (BQ(kk[mQ[12]] = mQ[14], kk[mQ[14]] = kk[mQ[2]].length, kk[-mQ[43]] = Array()), kk[mQ[40]] = Array(Math.ceil(kk[mQ[1]].length / mQ[14])), ek = mQ[1]; ek < kk[mQ[40]].length; ek++) kk[mQ[40]][ek] = kk[mQ[1]].charCodeAt(ek * mQ[14]) << mQ[3] | kk[mQ[1]].charCodeAt(ek * mQ[14] + mQ[2]);
                      for (; kk[mQ[40]].length > mQ[1];) {
                        for (BQ(Sk = Array(), Xk = mQ[1]), ek = mQ[1]; ek < kk[mQ[40]].length; ek++) BQ(Xk = (Xk << mQ[71]) + kk[mQ[40]][ek], Ck = Math.floor(Xk / kk[mQ[14]]), Xk -= Ck * kk[mQ[14]]), (Sk.length > mQ[1] || Ck > mQ[1]) && (Sk[Sk.length] = Ck);
                        BQ(kk[-mQ[43]][kk[-mQ[43]].length] = Xk, kk[mQ[40]] = Sk)
                      }
                      for (kk[mQ[8]] = "", ek = kk[-mQ[43]].length - mQ[2]; ek >= mQ[1]; ek--) kk[mQ[8]] += kk[mQ[2]].charAt(kk[-mQ[43]][ek]);
                      for (kk[mQ[15]] = Math.ceil(kk[mQ[1]].length * mQ[3] / (Math.log(kk[mQ[2]].length) / Math.log(mQ[14]))), ek = kk[mQ[8]].length; ek < kk[mQ[15]]; ek++) kk[mQ[8]] = kk[mQ[2]][mQ[1]] + kk[mQ[8]];
                      return kk[mQ[8]]
                    }(Xk(wk(kk[mQ[1]]), wk(kk[mQ[2]])), kk[mQ[14]])
                }

                function Xk(...kk) {
                  kk[mQ[12]] = mQ[14], kk[mQ[14]] = ik(kk[mQ[1]]), kk[mQ[14]].length > mQ[71] && (kk[mQ[14]] = xk(kk[mQ[14]], kk[mQ[1]].length * mQ[3]));
                  var ek = Array(mQ[71]),
                    Ck = Array(mQ[71]);
                  for (kk[-mQ[72]] = mQ[1]; kk[-mQ[72]] < mQ[71]; kk[-mQ[72]]++) BQ(ek[kk[-mQ[72]]] = 909522486 ^ kk[mQ[14]][kk[-mQ[72]]], Ck[kk[-mQ[72]]] = 1549556828 ^ kk[mQ[14]][kk[-mQ[72]]]);
                  return kk[mQ[36]] = xk(ek.concat(ik(kk[mQ[2]])), mQ[74] + kk[mQ[2]].length * mQ[3]), Gk(xk(Ck.concat(kk[mQ[36]]), gQ(function(...kk) {
                    return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
                      for (BQ(kk[mQ[12]] = mQ[2], kk[-mQ[35]] = '^<*xy]0@$:4/&9"#z(=r_MEkSH{;8oiTOY)KJ[Lh.6R!VD%3wbCpgt1PdjQvlZqN`e2?f5n}UBIAXuaW,>7m|F+sG~c', kk[mQ[16]] = "" + (kk[mQ[1]] || ""), kk[-mQ[70]] = kk[mQ[16]].length, kk[mQ[36]] = [], kk[mQ[8]] = mQ[1], kk[mQ[9]] = mQ[1], kk[mQ[60]] = -mQ[2]), kk[mQ[24]] = mQ[1]; kk[mQ[24]] < kk[-mQ[70]]; kk[mQ[24]]++)
                        if (kk[mQ[69]] = kk[-mQ[35]].indexOf(kk[mQ[16]][kk[mQ[24]]]), kk[mQ[69]] !== -mQ[2])
                          if (kk[mQ[60]] < mQ[1]) kk[mQ[60]] = kk[mQ[69]];
                          else {
                            BQ(kk[mQ[60]] += kk[mQ[69]] * mQ[31], kk[mQ[8]] |= kk[mQ[60]] << kk[mQ[9]], kk[mQ[9]] += (kk[mQ[60]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                            do {
                              BQ(kk[mQ[36]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[mQ[9]] -= mQ[3])
                            } while (kk[mQ[9]] > mQ[7]);
                            kk[mQ[60]] = -mQ[2]
                          } return kk[mQ[60]] > -mQ[2] && kk[mQ[36]].push((kk[mQ[8]] | kk[mQ[60]] << kk[mQ[9]]) & mQ[11]), OQ(kk[mQ[36]])
                    }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
                  }(mQ[66]) + mQ[73], mQ[74], 256)))
                }

                function Sk(...ek) {
                  function Xk(...kk) {
                    return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
                      for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[22]] = 'bwMA#nD&=QK}@XmHRN%v2~I8!{7|JZel0?j"<x)1+4(kVhY.B5]U^/rTCWys$i:d6*`f9Pzpa3LSu[E_>,gO;ocGtqF', kk[mQ[14]] = "" + (kk[mQ[1]] || ""), kk[mQ[40]] = kk[mQ[14]].length, kk[mQ[36]] = [], kk[mQ[8]] = mQ[1], kk[mQ[24]] = mQ[1], kk[mQ[60]] = -mQ[2]), kk[mQ[3]] = mQ[1]; kk[mQ[3]] < kk[mQ[40]]; kk[mQ[3]]++)
                        if (kk[mQ[42]] = kk[mQ[22]].indexOf(kk[mQ[14]][kk[mQ[3]]]), kk[mQ[42]] !== -mQ[2])
                          if (kk[mQ[60]] < mQ[1]) kk[mQ[60]] = kk[mQ[42]];
                          else {
                            BQ(kk[mQ[60]] += kk[mQ[42]] * mQ[31], kk[mQ[8]] |= kk[mQ[60]] << kk[mQ[24]], kk[mQ[24]] += (kk[mQ[60]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                            do {
                              BQ(kk[mQ[36]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[mQ[24]] -= mQ[3])
                            } while (kk[mQ[24]] > mQ[7]);
                            kk[mQ[60]] = -mQ[2]
                          } return kk[mQ[60]] > -mQ[2] && kk[mQ[36]].push((kk[mQ[8]] | kk[mQ[60]] << kk[mQ[24]]) & mQ[11]), OQ(kk[mQ[36]])
                    }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
                  }
                  ek[mQ[12]] = mQ[2];
                  try {
                    kk[mQ[22]]
                  } catch (Ck) {
                    kk[mQ[22]] = mQ[1]
                  }
                  for (BQ(ek[mQ[2]] = kk[mQ[22]] ? Xk(mQ[41]) + Xk(120) + Xk(mQ[44]) : Xk(mQ[41]) + Xk(122) + Xk(123), ek[-mQ[76]] = "", ek[mQ[40]] = mQ[19]), ek[mQ[75]] = mQ[1]; ek[mQ[75]] < ek[mQ[1]].length; ek[mQ[75]]++) BQ(ek[mQ[40]] = ek[mQ[1]].charCodeAt(ek[mQ[75]]), ek[-mQ[76]] += ek[mQ[2]].charAt(ek[mQ[40]] >>> mQ[36] & mQ[77]) + ek[mQ[2]].charAt(ek[mQ[40]] & mQ[77]));
                  return ek[-mQ[76]]
                }

                function Tk(...ek) {
                  function Xk(...kk) {
                    return kk[mQ[12]] = mQ[2], typeof HQ[kk[mQ[1]]] === mQ[18] ? HQ[kk[mQ[1]]] = function(...kk) {
                      for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[79]] = 'V8CLdjPhEfqSRnKYZ{Wx.Hpg)=B|46A`e5c0_G<z3IJUOTkm>il^D!Fyaw*][s9,2%b;7XvM?u1+NrQ:"$o/~&}t@(#', kk[mQ[16]] = "" + (kk[mQ[1]] || ""), kk[-mQ[78]] = kk[mQ[16]].length, kk[mQ[36]] = [], kk[mQ[8]] = mQ[1], kk[mQ[9]] = mQ[1], kk[mQ[7]] = -mQ[2]), kk[mQ[63]] = mQ[1]; kk[mQ[63]] < kk[-mQ[78]]; kk[mQ[63]]++)
                        if (kk[mQ[69]] = kk[mQ[79]].indexOf(kk[mQ[16]][kk[mQ[63]]]), kk[mQ[69]] !== -mQ[2])
                          if (kk[mQ[7]] < mQ[1]) kk[mQ[7]] = kk[mQ[69]];
                          else {
                            BQ(kk[mQ[7]] += kk[mQ[69]] * mQ[31], kk[mQ[8]] |= kk[mQ[7]] << kk[mQ[9]], kk[mQ[9]] += (kk[mQ[7]] & mQ[33]) > mQ[34] ? mQ[35] : mQ[20]);
                            do {
                              BQ(kk[mQ[36]].push(kk[mQ[8]] & mQ[11]), kk[mQ[8]] >>= mQ[3], kk[mQ[9]] -= mQ[3])
                            } while (kk[mQ[9]] > mQ[7]);
                            kk[mQ[7]] = -mQ[2]
                          } return kk[mQ[7]] > -mQ[2] && kk[mQ[36]].push((kk[mQ[8]] | kk[mQ[7]] << kk[mQ[9]]) & mQ[11]), OQ(kk[mQ[36]])
                    }(vQ[kk[mQ[1]]]) : HQ[kk[mQ[1]]]
                  }
                  ek[mQ[12]] = mQ[2];
                  try {
                    kk[mQ[2]]
                  } catch (Ck) {
                    kk[mQ[2]] = ""
                  }
                  for (BQ(ek[-mQ[67]] = Xk(124) + Xk(mQ[78]) + Xk(126) + Xk(mQ[80]) + Xk(mQ[81]) + Xk(129), ek[mQ[14]] = "", ek[mQ[40]] = ek[mQ[1]].length), ek[-mQ[82]] = mQ[1]; ek[-mQ[82]] < ek[mQ[40]]; ek[-mQ[82]] += mQ[21])
                    for (ek[mQ[8]] = ek[mQ[1]].charCodeAt(ek[-mQ[82]]) << mQ[71] | (ek[-mQ[82]] + mQ[2] < ek[mQ[40]] ? ek[mQ[1]].charCodeAt(ek[-mQ[82]] + mQ[2]) << mQ[3] : mQ[1]) | (ek[-mQ[82]] + mQ[14] < ek[mQ[40]] ? ek[mQ[1]].charCodeAt(ek[-mQ[82]] + mQ[14]) : mQ[1]), ek[mQ[9]] = mQ[1]; ek[mQ[9]] < mQ[36]; ek[mQ[9]]++) ek[-mQ[82]] * mQ[3] + ek[mQ[9]] * mQ[24] > ek[mQ[1]].length * mQ[3] ? ek[mQ[14]] += kk[mQ[2]] : ek[mQ[14]] += ek[-mQ[67]].charAt(ek[mQ[8]] >>> mQ[24] * (mQ[21] - ek[mQ[9]]) & mQ[23]);
                  return ek[mQ[14]]
                }

                function wk(...kk) {
                  var ek, Ck;
                  for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[22]] = "", kk[-mQ[31]] = -mQ[2]); ++kk[-mQ[31]] < kk[mQ[1]].length;) BQ(ek = kk[mQ[1]].charCodeAt(kk[-mQ[31]]), Ck = kk[-mQ[31]] + mQ[2] < kk[mQ[1]].length ? kk[mQ[1]].charCodeAt(kk[-mQ[31]] + mQ[2]) : mQ[1]), 55296 <= ek && ek <= 56319 && 56320 <= Ck && Ck <= 57343 && BQ(ek = 65536 + ((ek & mQ[83]) << mQ[43]) + (Ck & mQ[83]), kk[-mQ[31]]++), ek <= mQ[80] ? kk[mQ[22]] += String.fromCharCode(ek) : ek <= 2047 ? kk[mQ[22]] += String.fromCharCode(mQ[67] | ek >>> mQ[24] & mQ[84], mQ[81] | ek & mQ[23]) : ek <= mQ[94] ? kk[mQ[22]] += String.fromCharCode(224 | ek >>> mQ[26] & mQ[77], mQ[81] | ek >>> mQ[24] & mQ[23], mQ[81] | ek & mQ[23]) : ek <= 2097151 && (kk[mQ[22]] += String.fromCharCode(240 | ek >>> mQ[85] & mQ[7], mQ[81] | ek >>> mQ[26] & mQ[23], mQ[81] | ek >>> mQ[24] & mQ[23], mQ[81] | ek & mQ[23]));
                  return kk[mQ[22]]
                }

                function ik(...kk) {
                  for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[58]] = Array(kk[mQ[1]].length >> mQ[14])), kk[mQ[16]] = mQ[1]; kk[mQ[16]] < kk[mQ[58]].length; kk[mQ[16]]++) kk[mQ[58]][kk[mQ[16]]] = mQ[1];
                  for (kk[mQ[16]] = mQ[1]; kk[mQ[16]] < kk[mQ[1]].length * mQ[3]; kk[mQ[16]] += mQ[3]) kk[mQ[58]][kk[mQ[16]] >> mQ[8]] |= (kk[mQ[1]].charCodeAt(kk[mQ[16]] / mQ[3]) & mQ[11]) << mQ[89] - kk[mQ[16]] % mQ[88];
                  return kk[mQ[58]]
                }

                function Gk(...kk) {
                  for (BQ(kk[mQ[12]] = mQ[2], kk[mQ[22]] = ""), kk[mQ[16]] = mQ[1]; kk[mQ[16]] < kk[mQ[1]].length * mQ[88]; kk[mQ[16]] += mQ[3]) kk[mQ[22]] += String.fromCharCode(kk[mQ[1]][kk[mQ[16]] >> mQ[8]] >>> mQ[89] - kk[mQ[16]] % mQ[88] & mQ[11]);
                  return kk[mQ[22]]
                }

                function Vk(...kk) {
                  return kk[mQ[12]] = mQ[14], kk[mQ[1]] >>> kk[mQ[2]] | kk[mQ[1]] << mQ[88] - kk[mQ[2]]
                }

                function Yk(...kk) {
                  return kk[mQ[12]] = mQ[14], kk[mQ[1]] >>> kk[mQ[2]]
                }

                function dk(kk, ek, Ck) {
                  return kk & ek ^ ~kk & Ck
                }

                function uk(...kk) {
                  return kk[mQ[12]] = mQ[21], kk[mQ[1]] & kk[mQ[2]] ^ kk[mQ[1]] & kk[mQ[14]] ^ kk[mQ[2]] & kk[mQ[14]]
                }

                function Kk(...kk) {
                  return kk[mQ[12]] = mQ[2], Vk(kk[mQ[1]], mQ[14]) ^ Vk(kk[mQ[1]], mQ[35]) ^ Vk(kk[mQ[1]], 22)
                }

                function Qk(...kk) {
                  return kk[mQ[12]] = mQ[2], Vk(kk[mQ[1]], mQ[24]) ^ Vk(kk[mQ[1]], mQ[30]) ^ Vk(kk[mQ[1]], 25)
                }

                function Jk(...kk) {
                  return kk[mQ[12]] = mQ[2], Vk(kk[mQ[1]], mQ[7]) ^ Vk(kk[mQ[1]], mQ[85]) ^ Yk(kk[mQ[1]], mQ[21])
                }

                function Pk(...kk) {
                  return kk[mQ[12]] = mQ[2], Vk(kk[mQ[1]], 17) ^ Vk(kk[mQ[1]], mQ[90]) ^ Yk(kk[mQ[1]], mQ[43])
                }

                function xk(...ek) {
                  var Ck, Xk, Sk, Tk, wk, ik, Gk, Vk, Yk, xk, Ak, yk;
                  for (BQ(ek[mQ[12]] = mQ[14], ek[mQ[22]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), ek[-mQ[91]] = new Array(mQ[92])), BQ(ek[mQ[1]][ek[mQ[2]] >> mQ[8]] |= mQ[81] << mQ[89] - ek[mQ[2]] % mQ[88], ek[mQ[1]][(ek[mQ[2]] + mQ[92] >> mQ[42] << mQ[36]) + mQ[77]] = ek[mQ[2]]), Yk = mQ[1]; Yk < ek[mQ[1]].length; Yk += mQ[71]) {
                    for (BQ(Ck = ek[mQ[22]][mQ[1]], Xk = ek[mQ[22]][mQ[2]], Sk = ek[mQ[22]][mQ[14]], Tk = ek[mQ[22]][mQ[21]], wk = ek[mQ[22]][mQ[36]], ik = ek[mQ[22]][mQ[8]], Gk = ek[mQ[22]][mQ[24]], Vk = ek[mQ[22]][mQ[7]]), xk = mQ[1]; xk < mQ[92]; xk++) BQ(xk < mQ[71] ? ek[-mQ[91]][xk] = ek[mQ[1]][xk + Yk] : ek[-mQ[91]][xk] = ck(ck(ck(Pk(ek[-mQ[91]][xk - mQ[14]]), ek[-mQ[91]][xk - mQ[7]]), Jk(ek[-mQ[91]][xk - mQ[77]])), ek[-mQ[91]][xk - mQ[71]]), Ak = ck(ck(ck(ck(Vk, Qk(wk)), dk(wk, ik, Gk)), kk[mQ[93]][xk]), ek[-mQ[91]][xk]), yk = ck(Kk(Ck), uk(Ck, Xk, Sk)), Vk = Gk, Gk = ik, ik = wk, wk = ck(Tk, Ak), Tk = Sk, Sk = Xk, Xk = Ck, Ck = ck(Ak, yk));
                    BQ(ek[mQ[22]][mQ[1]] = ck(Ck, ek[mQ[22]][mQ[1]]), ek[mQ[22]][mQ[2]] = ck(Xk, ek[mQ[22]][mQ[2]]), ek[mQ[22]][mQ[14]] = ck(Sk, ek[mQ[22]][mQ[14]]), ek[mQ[22]][mQ[21]] = ck(Tk, ek[mQ[22]][mQ[21]]), ek[mQ[22]][mQ[36]] = ck(wk, ek[mQ[22]][mQ[36]]), ek[mQ[22]][mQ[8]] = ck(ik, ek[mQ[22]][mQ[8]]), ek[mQ[22]][mQ[24]] = ck(Gk, ek[mQ[22]][mQ[24]]), ek[mQ[22]][mQ[7]] = ck(Vk, ek[mQ[22]][mQ[7]]))
                  }
                  return ek[mQ[22]]
                }

                function ck(...kk) {
                  return BQ(kk[mQ[12]] = mQ[14], kk[mQ[14]] = (kk[mQ[1]] & mQ[94]) + (kk[mQ[2]] & mQ[94]), kk[mQ[21]] = (kk[mQ[1]] >> mQ[71]) + (kk[mQ[2]] >> mQ[71]) + (kk[mQ[14]] >> mQ[71])), kk[mQ[21]] << mQ[71] | kk[mQ[14]] & mQ[94]
                }
                return BQ(kk[mQ[12]] = mQ[1], kk[mQ[22]] = mQ[1], kk[mQ[2]] = ""), kk[mQ[93]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                  hex: function(...kk) {
                    return kk[mQ[12]] = mQ[2], Sk(function(...kk) {
                      return kk[mQ[12]] = mQ[2], Gk(xk(ik(kk[mQ[1]]), kk[mQ[1]].length * mQ[3]))
                    }(wk(kk[mQ[1]])))
                  },
                  b64: ek,
                  any: Ck,
                  hex_hmac: function(...kk) {
                    return kk[mQ[12]] = mQ[14], Sk(Xk(wk(kk[mQ[1]]), wk(kk[mQ[2]])))
                  },
                  b64_hmac: ek,
                  any_hmac: Ck
                }
              }(), console.log(kk[mQ[22]]))
            }
            throw ik(109) + "H" in NQ && Gk(), new Error(Ck)
          }
          const Xk = new Uint8Array(kk[mQ[2]][ek(mQ[95])](hQ));
          zQ(Sk(kk[mQ[1]]), kk[mQ[2]][ek(mQ[95])](mQ[1], hQ), mQ[2], Xk);
          const Tk = new(rQ[mQ[10]][ek(mQ[70]) + mQ[15]])({
            [ek(mQ[87])]: mQ[96]
          });
          if (Tk[ek(mQ[76])](Xk), Tk[ek(mQ[28])] || !Tk[ek(135)]) throw new Error(Ck);
          return Tk[ek(mQ[39])]
        })
      })();
    var FQ = Ck(43372);
    let kJ;
    var eJ, CJ;
    const XJ = [1, 2, 0, 192, "c", 9, 7, 5, 218, "d", 8, 255, "length", 3, "b", "f", "undefined", void 0, 227, 185, 228, 63, 6, "fromCodePoint", 12, "push", "a", 88, 121, 237, "g", 91, 222, 8191, 13, 14, 133, 175, 45, 82, 42, 123, 194, 108, "i", 177, 74, 60, "Sd", 109, 110, null, 230, 210, "e", 99, 114, "?", 97, 127, 128, 4, 105, 106, 107, "version"];

    function SJ(...kk) {
      return kk[XJ[12]] = XJ[0], typeof eJ[kk[XJ[2]]] === XJ[16] ? eJ[kk[XJ[2]]] = function(...kk) {
        for (wJ(kk[XJ[12]] = XJ[0], kk[XJ[0]] = '.ZbpoiNABCul/)$@>D[`EjvPf]~Ly?UQOF4H<:;#3Y&SIR}Jce6%*{7(hMd8tmK^9W"n+T|q_,xwGXz1s0!kg5=2Var', kk[XJ[1]] = "" + (kk[XJ[2]] || ""), kk[XJ[4]] = kk[XJ[1]].length, kk[XJ[9]] = [], kk[XJ[7]] = XJ[2], kk[XJ[8]] = XJ[2], kk[XJ[6]] = -XJ[0]), kk[XJ[3]] = XJ[2]; kk[XJ[3]] < kk[XJ[4]]; kk[XJ[3]]++)
          if (kk[XJ[5]] = kk[XJ[0]].indexOf(kk[XJ[1]][kk[XJ[3]]]), kk[XJ[5]] !== -XJ[0])
            if (kk[XJ[6]] < XJ[2]) kk[XJ[6]] = kk[XJ[5]];
            else {
              wJ(kk[XJ[6]] += kk[XJ[5]] * XJ[31], kk[XJ[7]] |= kk[XJ[6]] << kk[XJ[8]], kk[XJ[8]] += (kk[XJ[6]] & XJ[33]) > XJ[27] ? XJ[34] : XJ[35]);
              do {
                wJ(kk[XJ[9]].push(kk[XJ[7]] & XJ[11]), kk[XJ[7]] >>= XJ[10], kk[XJ[8]] -= XJ[10])
              } while (kk[XJ[8]] > XJ[6]);
              kk[XJ[6]] = -XJ[0]
            } return kk[XJ[6]] > -XJ[0] && kk[XJ[9]].push((kk[XJ[7]] | kk[XJ[6]] << kk[XJ[8]]) & XJ[11]), oJ(kk[XJ[9]])
      }(CJ[kk[XJ[2]]]) : eJ[kk[XJ[2]]]
    }

    function oJ(...kk) {
      return kk[XJ[12]] = XJ[0], typeof mJ !== XJ[16] && mJ ? (new mJ).decode(new OJ(kk[XJ[2]])) : typeof gJ !== XJ[16] && gJ ? gJ.from(kk[XJ[2]]).toString("utf-8") : FJ(kk[XJ[2]])
    }

    function TJ() {}

    function wJ() {
      wJ = function() {}
    }

    function iJ(kk) {
      const ek = [];
      for (const Ck of Object.keys(kk)) {
        const Xk = kk[Ck];
        for (const kk of Object.keys(Xk)) ek.push({
          KC: Ck,
          name: kk,
          ...Xk[kk]
        })
      }
      return ek
    }
    wJ(eJ = {}, CJ = ['Ox&L|K:JGK.zWes#,W"{eeH0X8?f`~3[[qoAq<*3k9o+g<)#|W(ym{~b', ";?nXO*~<v`cAV8i`v+VN.=1%rD<1.#.SFc^7t4PHButOD_<;+CP*^X73/$~", '(W:A;3PAI{"|d|fy,KS_:sG}G$]uZ<:`', "3PwX;5Kb", ";xWNt1cUzhuww~oQFt:xW}.", 'r#u%3eI[eC",2;#`2R3e]G%Hiu@Eyp', "dpiQ<8CZ}l9o<kG#7qK*mXJZl$:A})2vvP0N43HHth**Eq2vX+3w+_.", '3pCUA(wAfd"}~i0L>tzQi_h[^[RGZ', '5y|QA6@T47C+tcEyp"4_D;pY#9vN0cLHH+|,gT0)[tDfPb_~xD)Q3^K/oC/_Z', "&3r%37u*:9Ad)_[3{+/?Bx%P)84u@$ry6:|(g65YH9M", "eMBU&hh}j9p:TfS~$3/XCKD{D/C+R>/]</BF^dJ^N", 'j7,784FHT9w^cp9Pl}KeyHHTGBKytL>4"y,N', "%%X*Hs_NJ^D4CcHDM8[X~", "BSPyRm5Zo)9o)cA`{Pl?MXEbYd}uGk;f~4V,S%h[`MV0,oZU]ONA", "yWg~!0TwwlD%Z", "SEoiCG%Hg`~fXf)El+R(3wf}/D9H:_Vv8WvA", 'q+FLrz33]$UK":i:|R{u&e<UDMk|HqY`T7qoak.', "oOKQm{k?i", "4MU,^t3d57xOC_pUh$%?NTZH)K*TFe>~9P8B", "B+5yx;MY2)QAe_*yB}iuI715>tCCJ;HU#+KQsG2H5)Y,Sb|`vqp", "e4VNKxyUq)6Dd)l`hCB7&w]{#)Ip=T=4C?Ixi4r4IKA)<JMy:E]%wkSZ", "v@Pee:CA;9^h~:N", "tE7oakyf%91|Ymi`LS>UQzq?HM;p/LyPWc:xS:O[tW$_6]LHjZ", "a4]72J.", '44=G^gP?N`(s~ebU`^:x%^tUb/BP7mw~^,"%L3iwN', "L3uLo=u}S${o8;9Pd4p", "tyvomgAA6Mo_W0y<%Rp", "j/kX2k{HI{ucbm/EYqoi6|Z]J[eTs8jyn+dXKxaPAERfg8s4>/zoFe*[A", "k&Je]qp]]WTZk;b:6~g{:8)`mB?TF>FP[Z", "@~Zw=5X^GBkB)_W<i/e%S%RA:dQQGLifs:]LD(cbtllw,t)", "H76%b_Ub", "8CIuFzRMi7(ogHUDZ7LXUJl`zhsvZ", "$},Bcd!x0@6,v~I]Y+]%O3y[8ECw.tU?", "R4{uh|x*b73*8$}`YNWNW}M??[Jj4m.S$^+6HH}3YKMlt@nD}:Yw4H.", "O7Ke!K.", "/:1oEK`Hv`@1{t0LQtZw*%YHv9cGj0S`n+hN", "u[#ePG/*p", "wh5Q*grfJ@9hOJ)", "#K.N=q,wRlbzsoG`Gh7eJek?47#,rb", "wP_NkM?Je^aBCc5Hq&~LV;wZz{6s)mp:ieDwv6,M&$d", 'dq}GXMuBv`jT1q3~A?CL&!q^F^",[iu`6QuO>x.', ")}Yw]kV/,D@NUe]HVBEx4sYMN", "!4NGHzP?T7bw&$%Y&K?xOH(^DCl>etP4/quO?JmYRl2MkbgvNScCi(JYN)NPZ", "AM#y$0kYH9k[O8+;~Z", "h8VeO,9=O[6l&eS]H~UAp=$<z@;G[0&~j}^o/", 'TKoi{:MZP9FT,]"Uec]w45}d%C[1;]3Q;7rOkk4[A9=[dml`NeyuMtDZ', "mqJG_0GfVD31GcX`U3ACV;l]ZCH", "Hx`?VJ^M[/4G2|#[z]uLPJJ5&E", "?+/Q/c,^3EpJ2bV?k#4%zMyB=9,o}eu", '"4[O&+[xm{4p>L6yloz*4e]`R"):o@ELP3f7(d5Yadz[Z', '"7w?d4v}uE>WafLPGWZ', '8$+un4:)wB@1lpnUa&BClc]{F@t8P;"[3S%O|cMJN)M|h@]??}i6f', '.^BzHJRwk`{oqd>#pPO,?,C`"^ns&e"[d3*{|<><)8tsk8/', "D7^oo_N<!@s@p~9[0%Qy:ee`,D", "Cqgxgk/*e/+Xaou]1|XQ16A]E)c(Mf24%Q6_t1]J@@]%w|q:uSzAm%kM,E", "IS4OKXTAmKMHXc+U", "dR17!;aZl$hHmobfEC~wm#&b", "9+,O*}63^h)m0sd?tQ7(8dB<VD;*Kei]N7^GixH)]dvd#b", "@%KyNc.", "d3`_z68JZ^&Dqdr?", "oMfNu=;/]WqsU$l~WKP716DHdDe", "BqZ7}||/IDE)&mC`hEJ,uKz3@j7[6m;;*48?A(!f.@JT[$>LEMXGZc*3i", "whAFrk.", "eEIx|KN*0tKAykS;sKP*N_}d9[`p|)$", "zK1C!K%Yv`/1})l~V%}C#JFMhd~%+keL.}L_?slZ", 'sR>N:3)AO"a?CgMY1hUodtV/6CpLc@dY5%;Q@(&flKV|to', "E^[L(|{HJ^?fKe;]ZMp_z6e5R{6ThfZfp@)ui(Y^4/D!EqaH]3$A", "n4BUj*o9u$$DY_/`c:xB", '?q=y~*b=dE~uumU&"DP*?51Yn9=v~m+U{W]LzRBdV)&', "`}JyaM8YeCWjMfrygc)Q;3%Z", "C3x%|Tbd6^<1|~#QJ%$GO3.", "e~l?uKcUMWk?9koU:~TAxK8HS8SsB@h&<7fei_STfE;", "xcnxp_<d9@@Edec4Q+1C!T,Y}lxZ)<g4ieAN", "?q3wJ!*U,E4", 'tE^,^("}SE"Het2Y}DWNM%$9+7CN/pjLkcgA(X`Ys@', "[[oXqKXZN(&u5<_QG+V,2;E<JjaMBpX`}/?u", '$MD%"}JJ_W.7!0B`0$)()<<UZtvN@bi[(pr%L', "$[ONS!~fD@", "2y)u47q^g7{G>@.<nN|A~k`0}B@_c8,QY~:(Kt*}A", "O}o6lc%`Gli>_qy<|7)(91Kf<`1t0o", "QSC7`8.", ".}!?9c<fJ[@N;eV4gRD%*w^YA", "64cCS7p`N(2}Yo*4]7oiQJF?F7ZCgp[3m+fzlkG4E`xX{o", ';Wxiq<,).@`T"]S#b^T*3+|xYDlwSbO[JNT(~M"UZ/8*yp+:dq?yGc%P]E', "pHA*MgTPaWO8.@LD:C^GgRmH?[(|OkS#vOqC", "vN=GGc.", "%/_Nn45HAuCP#dHD7q~Oq4`Y}@mhEL;]7EP*RH^Pp", "Ce]z0GmPi", "TQvQNK6b", "2J.q?7YnZV", "HUI}lqv~zI", '^"q,AF(B(E', "*eAs6!}}O+", "x|)re!YH", "~/Aaj#j`,Wx>Hix|RXg", "BvhJC|*`tRDLHiq~U$v", "&zbqHtpOtdrwvX#Papg", "x|GQxnq7wcD$HiNZ2zv", "mDyfS2=H<N0hw@UfcB|suP5$~(OLz`&C.zW}M9AYO(%%wv", 'rB}hE=h$~(,hg=(~KKr^qbOb|j0hHhTdmLLq)x"WcZ?WdH', ":KEs.a1ZOC]K@iRug.<gy1p`R%D11iSd[@}hvYh$~(Np{X", "OOksbY7$V%wK6ipoqOksR=#$QE/KoiGT#zKq{wH/*JF]]v", "y7k~bciZ", "Db9;<|.G", "MYi6<{(}", "g?1,1", "x}uoabz]", "Cbp,5sX]", "&ov|7", "Cbp,6LH]", "#Hi[m", "7e?|4}su", "ZQlhLLku", 'y$P5"kIH', "wTzt@{kuGFH9A", "H=[h!/&%~d/eA", '_K*e6g**S"F9B', "3ehD}*Vmo(", "eiS~!@!s2K+Zw", ".uD7C_8Tx=,mz", "[qf2X.8tj!4]z", "muFaTB8tBnY]w", "8EZ,;pkmz%Q8w", "jVMaQ]8tDYm?z", "[vR,6MUT|NGC]fq,7E/>bAI$e5t#ust", "7NW>jZg](jO813Jls#]C|+3iA7L8<5q", "kkY*aFtF/!GCTC%n[##a{+9K7=JK`Mt", "IuK<E+tF>=H.fH6nQf3*sF(Jm4AM.Hc", "Qf<CwPC$e5N813Jls#QC|+3iXx9?m&x", "YE<C)Ua9k=JKOem^Q:rdf+kt^;L?z", "U=wYJ|.H", "UR{T", "(}x(jt3|(i", "(}t9r0z]", "(eV|", '8"&<yz}]', "(e@["]), wJ(vJ = function(...kk) {
      wJ(kk[XJ[12]] = XJ[2], kk[XJ[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], kk[XJ[4]] = XJ[17], kk[XJ[9]] = []);
      try {
        wJ(kk[XJ[4]] = Object, kk[XJ[9]][XJ[25]]("".__proto__.constructor.name))
      } catch (CJ) {}
      kk: for (kk[XJ[13]] = XJ[2]; kk[XJ[13]] < kk[XJ[14]][XJ[12]]; kk[XJ[13]]++) try {
        for (kk[XJ[4]] = kk[XJ[14]][kk[XJ[13]]](), kk[XJ[15]] = XJ[2]; kk[XJ[15]] < kk[XJ[9]][XJ[12]]; kk[XJ[15]]++)
          if (typeof kk[XJ[4]][kk[XJ[9]][kk[XJ[15]]]] === XJ[16]) continue kk;
        return kk[XJ[4]]
      } catch (CJ) {}
      return kk[XJ[4]] || this
    }() || {}, mJ = vJ.TextDecoder, OJ = vJ.Uint8Array, gJ = vJ[XJ[48]], NJ = vJ.String || String, BJ = vJ.Array || Array, FJ = function(...kk) {
      return wJ(kk[XJ[12]] = XJ[2], kk[XJ[26]] = new BJ(XJ[60]), kk[XJ[0]] = NJ[XJ[23]] || NJ.fromCharCode, kk[XJ[18]] = []),
        function(...ek) {
          for (wJ(ek[XJ[12]] = XJ[0], ek[-XJ[20]] = XJ[17], ek[XJ[1]] = XJ[17], ek[XJ[13]] = ek[XJ[2]][XJ[12]], kk[XJ[18]][XJ[12]] = XJ[2]), ek[XJ[19]] = XJ[2]; ek[XJ[19]] < ek[XJ[13]];) wJ(ek[XJ[1]] = ek[XJ[2]][ek[XJ[19]]++], ek[XJ[1]] <= XJ[59] ? ek[-XJ[20]] = ek[XJ[1]] : ek[XJ[1]] <= 223 ? ek[-XJ[20]] = (31 & ek[XJ[1]]) << XJ[22] | ek[XJ[2]][ek[XJ[19]]++] & XJ[21] : ek[XJ[1]] <= 239 ? ek[-XJ[20]] = (15 & ek[XJ[1]]) << XJ[24] | (ek[XJ[2]][ek[XJ[19]]++] & XJ[21]) << XJ[22] | ek[XJ[2]][ek[XJ[19]]++] & XJ[21] : NJ[XJ[23]] ? ek[-XJ[20]] = (ek[XJ[1]] & XJ[6]) << 18 | (ek[XJ[2]][ek[XJ[19]]++] & XJ[21]) << XJ[24] | (ek[XJ[2]][ek[XJ[19]]++] & XJ[21]) << XJ[22] | ek[XJ[2]][ek[XJ[19]]++] & XJ[21] : (ek[-XJ[20]] = XJ[21], ek[XJ[19]] += XJ[13]), kk[XJ[18]][XJ[25]](kk[XJ[26]][ek[-XJ[20]]] || (kk[XJ[26]][ek[-XJ[20]]] = kk[XJ[0]](ek[-XJ[20]]))));
          return kk[XJ[18]].join("")
        }
    }()), SJ(XJ[27]) in TJ && function(...kk) {
      function ek(...kk) {
        for (wJ(kk[XJ[12]] = XJ[0], kk[XJ[26]] = 'GvHgXkOIJQREUidDCZT+uoVB`zsqxm}af6e~Y@=FP{M|ASp?Lh,$%r[cK8*Nl(jWb>0yn1w^t]/74#!:25.;3"&9_<)', kk[XJ[1]] = "" + (kk[XJ[2]] || ""), kk[XJ[4]] = kk[XJ[1]].length, kk[XJ[36]] = [], kk[XJ[32]] = XJ[2], kk[XJ[22]] = XJ[2], kk[XJ[30]] = -XJ[0]), kk[XJ[28]] = XJ[2]; kk[XJ[28]] < kk[XJ[4]]; kk[XJ[28]]++)
          if (kk[-XJ[29]] = kk[XJ[26]].indexOf(kk[XJ[1]][kk[XJ[28]]]), kk[-XJ[29]] !== -XJ[0])
            if (kk[XJ[30]] < XJ[2]) kk[XJ[30]] = kk[-XJ[29]];
            else {
              wJ(kk[XJ[30]] += kk[-XJ[29]] * XJ[31], kk[XJ[32]] |= kk[XJ[30]] << kk[XJ[22]], kk[XJ[22]] += (kk[XJ[30]] & XJ[33]) > XJ[27] ? XJ[34] : XJ[35]);
              do {
                wJ(kk[XJ[36]].push(kk[XJ[32]] & XJ[11]), kk[XJ[32]] >>= XJ[10], kk[XJ[22]] -= XJ[10])
              } while (kk[XJ[22]] > XJ[6]);
              kk[XJ[30]] = -XJ[0]
            } return kk[XJ[30]] > -XJ[0] && kk[XJ[36]].push((kk[XJ[32]] | kk[XJ[30]] << kk[XJ[22]]) & XJ[11]), oJ(kk[XJ[36]])
      }

      function Ck(...kk) {
        return kk[XJ[12]] = XJ[0], typeof eJ[kk[XJ[2]]] === XJ[16] ? eJ[kk[XJ[2]]] = ek(CJ[kk[XJ[2]]]) : eJ[kk[XJ[2]]]
      }
      kk[XJ[12]] = XJ[2], wJ(kk[XJ[26]] = Ck(89) + Ck(90) + Ck(XJ[31]) + Ck(92) + Ck(93), kk[XJ[14]] = Ck(94) + Ck(95) + Ck(96) + Ck(XJ[58]) + XJ[57], kk[XJ[4]] = Ck(98) + Ck(XJ[55]) + Ck(100) + Ck(101), kk[XJ[26]].match(kk[XJ[14]] + kk[XJ[4]]))
    }(), kJ = (...kk) => {
      function ek(...kk) {
        return kk[XJ[12]] = XJ[0], typeof eJ[kk[XJ[2]]] === XJ[16] ? eJ[kk[XJ[2]]] = function(...kk) {
          for (wJ(kk[XJ[12]] = XJ[0], kk[-XJ[39]] = '2u];/4:^|9[!3@xeINS%HiXO_{m1a7A(,UrBqCT=jD~Z)Ezklhc?&LosPQFJ}*"`fy6png.bG>KV5<0dt$#v+YM8RwW', kk[-XJ[37]] = "" + (kk[XJ[2]] || ""), kk[XJ[31]] = kk[-XJ[37]].length, kk[XJ[9]] = [], kk[XJ[7]] = XJ[2], kk[XJ[22]] = XJ[2], kk[XJ[30]] = -XJ[0]), kk[-XJ[38]] = XJ[2]; kk[-XJ[38]] < kk[XJ[31]]; kk[-XJ[38]]++)
            if (kk[-XJ[40]] = kk[-XJ[39]].indexOf(kk[-XJ[37]][kk[-XJ[38]]]), kk[-XJ[40]] !== -XJ[0])
              if (kk[XJ[30]] < XJ[2]) kk[XJ[30]] = kk[-XJ[40]];
              else {
                wJ(kk[XJ[30]] += kk[-XJ[40]] * XJ[31], kk[XJ[7]] |= kk[XJ[30]] << kk[XJ[22]], kk[XJ[22]] += (kk[XJ[30]] & XJ[33]) > XJ[27] ? XJ[34] : XJ[35]);
                do {
                  wJ(kk[XJ[9]].push(kk[XJ[7]] & XJ[11]), kk[XJ[7]] >>= XJ[10], kk[XJ[22]] -= XJ[10])
                } while (kk[XJ[22]] > XJ[6]);
                kk[XJ[30]] = -XJ[0]
              } return kk[XJ[30]] > -XJ[0] && kk[XJ[9]].push((kk[XJ[7]] | kk[XJ[30]] << kk[XJ[22]]) & XJ[11]), oJ(kk[XJ[9]])
        }(CJ[kk[XJ[2]]]) : eJ[kk[XJ[2]]]
      }
      kk[XJ[12]] = XJ[0], SJ(102) in TJ && function(...kk) {
        kk[XJ[12]] = XJ[2]
      }();
      const Ck = MK[XJ[48]][ek(XJ[62])](kk[XJ[2]][ek(XJ[63])], kk[XJ[2]][ek(XJ[64]) + ek(XJ[43])], kk[XJ[2]][ek(XJ[49]) + ek(XJ[50])]),
        Xk = Ck[ek(XJ[49]) + ek(XJ[50])] >= XJ[61] ? Ck[ek(111) + ek(112)](XJ[2]) : XJ[51];
      if (Xk === XJ[51] || !(0, FQ[XJ[44]])(Xk)) {
        function ik(...kk) {
          for (wJ(kk[XJ[12]] = XJ[0], kk[-XJ[5]] = 'ABHQjacOTYdZWLXRrGSqmsFNIhptnbVUCDJMklPi6o:+1E.@)x;97e<,g^2K=&$_"`?}uy0/v5*{8#|%w!z4(>][3~f', kk[XJ[14]] = "" + (kk[XJ[2]] || ""), kk[XJ[4]] = kk[XJ[14]].length, kk[XJ[9]] = [], kk[XJ[54]] = XJ[2], kk[XJ[22]] = XJ[2], kk[XJ[6]] = -XJ[0]), kk[XJ[52]] = XJ[2]; kk[XJ[52]] < kk[XJ[4]]; kk[XJ[52]]++)
            if (kk[XJ[53]] = kk[-XJ[5]].indexOf(kk[XJ[14]][kk[XJ[52]]]), kk[XJ[53]] !== -XJ[0])
              if (kk[XJ[6]] < XJ[2]) kk[XJ[6]] = kk[XJ[53]];
              else {
                wJ(kk[XJ[6]] += kk[XJ[53]] * XJ[31], kk[XJ[54]] |= kk[XJ[6]] << kk[XJ[22]], kk[XJ[22]] += (kk[XJ[6]] & XJ[33]) > XJ[27] ? XJ[34] : XJ[35]);
                do {
                  wJ(kk[XJ[9]].push(kk[XJ[54]] & XJ[11]), kk[XJ[54]] >>= XJ[10], kk[XJ[22]] -= XJ[10])
                } while (kk[XJ[22]] > XJ[6]);
                kk[XJ[6]] = -XJ[0]
              } return kk[XJ[6]] > -XJ[0] && kk[XJ[9]].push((kk[XJ[54]] | kk[XJ[6]] << kk[XJ[22]]) & XJ[11]), oJ(kk[XJ[9]])
        }

        function Gk(...kk) {
          return kk[XJ[12]] = XJ[0], typeof eJ[kk[XJ[2]]] === XJ[16] ? eJ[kk[XJ[2]]] = ik(CJ[kk[XJ[2]]]) : eJ[kk[XJ[2]]]
        }

        function Vk(...kk) {
          function ek(...kk) {
            return kk[XJ[12]] = XJ[0], typeof eJ[kk[XJ[2]]] === XJ[16] ? eJ[kk[XJ[2]]] = function(...kk) {
              for (wJ(kk[XJ[12]] = XJ[0], kk[XJ[26]] = 'zwTd3ctxX;yWqHnv^=%(bogEsu>a+[<~,0lePfUhA1"/S68J#C2$4YQ7k?&Nj5!KFZGR_.]*B:i)D@}pMIVO`9mLr|{', kk[XJ[14]] = "" + (kk[XJ[2]] || ""), kk[XJ[4]] = kk[XJ[14]].length, kk[XJ[9]] = [], kk[XJ[54]] = XJ[2], kk[-XJ[55]] = XJ[2], kk[XJ[6]] = -XJ[0]), kk[XJ[10]] = XJ[2]; kk[XJ[10]] < kk[XJ[4]]; kk[XJ[10]]++)
                if (kk[XJ[5]] = kk[XJ[26]].indexOf(kk[XJ[14]][kk[XJ[10]]]), kk[XJ[5]] !== -XJ[0])
                  if (kk[XJ[6]] < XJ[2]) kk[XJ[6]] = kk[XJ[5]];
                  else {
                    wJ(kk[XJ[6]] += kk[XJ[5]] * XJ[31], kk[XJ[54]] |= kk[XJ[6]] << kk[-XJ[55]], kk[-XJ[55]] += (kk[XJ[6]] & XJ[33]) > XJ[27] ? XJ[34] : XJ[35]);
                    do {
                      wJ(kk[XJ[9]].push(kk[XJ[54]] & XJ[11]), kk[XJ[54]] >>= XJ[10], kk[-XJ[55]] -= XJ[10])
                    } while (kk[-XJ[55]] > XJ[6]);
                    kk[XJ[6]] = -XJ[0]
                  } return kk[XJ[6]] > -XJ[0] && kk[XJ[9]].push((kk[XJ[54]] | kk[XJ[6]] << kk[-XJ[55]]) & XJ[11]), oJ(kk[XJ[9]])
            }(CJ[kk[XJ[2]]]) : eJ[kk[XJ[2]]]
          }
          kk[XJ[12]] = XJ[2], wJ(kk[XJ[56]] = Gk(XJ[56]) + Gk(115) + Gk(116) + ek(117), kk[XJ[14]] = ek(118) + ek(119) + ek(120) + ek(XJ[28]) + ek(122) + ek(XJ[41]) + XJ[57], kk[-XJ[58]] = ek(124) + ek(125) + ek(126) + ek(XJ[59]) + ek(XJ[60]) + ek(129), kk[XJ[56]].match(kk[XJ[14]] + kk[-XJ[58]]))
        }
        return Gk(113) in TJ && Vk(), {
          [Gk(130) + Gk(131)]: !1,
          [XJ[65]]: Xk
        }
      }
      const Sk = Ck[ek(132)](XJ[61]),
        Tk = MQ(Xk) ? LQ(Xk, Sk) : Sk,
        wk = MK[XJ[48]][ek(XJ[62])](Tk[ek(XJ[63])], Tk[ek(XJ[64]) + ek(XJ[43])], Tk[ek(XJ[49]) + ek(XJ[50])]);
      return {
        [ek(XJ[36]) + ek(134)]: !0,
        [XJ[65]]: Xk,
        [ek(135) + ek(136)]: wk
      }
    };
    class GJ extends Error {
      constructor(kk) {
        super(`Unsupported recording format: header ${null!==kk&&void 0!==kk?kk:"missing"}, reading v${FQ.c.join(", v")}`), this.older = void 0, this.older = (0, FQ.g)(kk)
      }
    }
    const VJ = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      YJ = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      dJ = ["itemName", "amount", "position", "size", "attributes"],
      uJ = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      KJ = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Dd", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems", "breaking"],
      QJ = ["selectedSlotIndex", "slots"],
      JJ = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function PJ(kk) {
      return MK.Sd.from(Uint8Array.from(kk))
    }

    function xJ(kk) {
      return Array.from(kk)
    }

    function cJ(kk, ek) {
      return {
        [kk]: {
          x: ek
        }
      }
    }

    function AJ(kk) {
      if (null === kk || "object" !== typeof kk || Array.isArray(kk)) return kk;
      const ek = Object.keys(kk);
      if (1 !== ek.length) return kk;
      const Ck = kk[ek[0]];
      return null !== Ck && "object" === typeof Ck && !Array.isArray(Ck) && "x" in Ck ? Ck.x : kk
    }

    function yJ(kk, ek) {
      return void 0 === ek ? null : zK.has(kk) ? null === ek ? null : JSON.stringify(ek) : ek
    }

    function UJ(kk, ek) {
      return null === ek && zK.has(kk) ? null : "string" === typeof ek && zK.has(kk) ? JSON.parse(ek) : ek
    }

    function RJ(kk, ek, Ck) {
      return (0, de.L)(Ck) ? null : cJ(kk, yJ(ek, Ck))
    }

    function lJ(kk, ek) {
      return (0, de.L)(ek) ? null : UJ(kk, AJ(ek))
    }

    function pJ(kk) {
      const ek = {};
      for (const Ck in kk) {
        const Xk = kk[Ck];
        ek[Ck] = void 0 === Xk ? null : Xk
      }
      return ek
    }

    function nJ(kk) {
      const ek = {};
      for (const Ck in kk) {
        const Xk = kk[Ck];
        null !== Xk && void 0 !== Xk && (ek[Ck] = Xk)
      }
      return ek
    }

    function fJ(kk, ek) {
      return Object.prototype.hasOwnProperty.call(kk, ek)
    }

    function ZJ(kk, ek) {
      const Ck = {};
      for (const Xk in kk) {
        const Sk = kk[Xk];
        Ck[Xk] = ek(Sk)
      }
      return Ck
    }

    function aJ(kk, ek, Ck) {
      const Xk = [];
      for (let Sk = 0; Sk < ek.length; Sk++) {
        const Tk = ek[Sk];
        fJ(kk, Tk) && Xk.push({
          i: Sk,
          v: Ck(Tk, kk[Tk])
        })
      }
      return Xk
    }

    function qJ(kk, ek, Ck) {
      const Xk = {};
      for (const Sk of kk) {
        const kk = ek[Sk.i];
        void 0 !== kk ? Xk[kk] = Ck(kk, Sk.v) : console.error(`Unknown Partial field index ${Sk.i}`)
      }
      return Xk
    }

    function bJ(kk, ek) {
      return (0, de.L)(ek) ? null : "Dd" === kk ? function(kk) {
        return cJ(tK, aJ(kk, uJ, ((kk, ek) => RJ(GQ[kk], kk, ek))))
      }(ek) : RJ(iQ[kk], kk, ek)
    }

    function rJ(kk, ek) {
      return (0, de.L)(ek) ? null : "Dd" === kk ? function(kk) {
        return (0, de.L)(kk) ? null : qJ(kk, uJ, lJ)
      }(AJ(ek)) : lJ(kk, ek)
    }

    function MJ(kk) {
      const {
        type: ek,
        ...Ck
      } = kk, Xk = {};
      for (const wk in Ck) {
        const kk = Ck[wk];
        Xk[wk] = yJ(wk, kk)
      }
      if ("chunkAdded" === ek || "chunkRemoved" === ek) Xk.rle = PJ(Xk.rle);
      else if ("playSound" === ek) {
        const kk = Xk.FC;
        Xk.FC = (0, de.L)(kk) ? null : pJ(kk)
      } else if ("customKillfeed" === ek) {
        var Sk, Tk;
        Xk.killer = pJ(null !== (Sk = Xk.killer) && void 0 !== Sk ? Sk : {}), Xk.victim = pJ(null !== (Tk = Xk.victim) && void 0 !== Tk ? Tk : {})
      }
      return {
        [ek]: Xk
      }
    }

    function jJ(kk) {
      const ek = Object.keys(kk)[0],
        Ck = kk[ek],
        Xk = {};
      for (const wk in Ck) {
        const kk = Ck[wk];
        Xk[wk] = UJ(wk, kk)
      }
      if ("chunkAdded" === ek || "chunkRemoved" === ek) Xk.rle = xJ(Xk.rle);
      else if ("playSound" === ek) {
        const kk = Xk.FC;
        Xk.FC = (0, de.L)(kk) ? null : nJ(kk)
      } else if ("customKillfeed" === ek) {
        var Sk, Tk;
        Xk.killer = nJ(null !== (Sk = Xk.killer) && void 0 !== Sk ? Sk : {}), Xk.victim = nJ(null !== (Tk = Xk.victim) && void 0 !== Tk ? Tk : {})
      } else "animateEntity" === ek && function(kk) {
        const ek = null === kk || void 0 === kk ? void 0 : kk.LX;
        if ((0, de.L)(ek)) return;
        for (const Ck in ek) ek[Ck].scale ??= []
      }(Xk.animationScript);
      return {
        type: ek,
        ...Xk
      }
    }

    function LJ(kk) {
      var ek, Ck;
      return (0, de.L)(kk) ? null : {
        name: kk.name,
        amount: null !== (ek = kk.amount) && void 0 !== ek ? ek : null,
        attributes: JSON.stringify(null !== (Ck = kk.attributes) && void 0 !== Ck ? Ck : {})
      }
    }

    function zJ(kk) {
      if ((0, de.L)(kk)) return null;
      const ek = kk;
      return {
        name: ek.name,
        amount: ek.amount,
        attributes: JSON.parse(ek.attributes)
      }
    }

    function hJ(kk) {
      if ((0, de.L)(kk)) return null;
      const ek = Array.isArray(kk.slots),
        Ck = aJ(kk, QJ, ((kk, ek) => {
          if ((0, de.L)(ek)) return null;
          if ("slots" === kk) {
            const kk = Array.isArray(ek) ? function(kk) {
              const ek = {};
              for (let Ck = 0; Ck < kk.length; Ck++) ek[Ck] = kk[Ck];
              return ek
            }(ek) : ek;
            return cJ(XQ, function(kk) {
              const ek = {};
              for (const Ck in kk) {
                const Xk = kk[Ck];
                ek[Ck] = LJ(Xk)
              }
              return ek
            }(kk))
          }
          return cJ(CQ, ek)
        }));
      return {
        fullSlotsArray: ek,
        entries: Ck
      }
    }

    function DJ(kk) {
      if ((0, de.L)(kk)) return;
      const ek = kk.fullSlotsArray;
      return qJ(kk.entries, QJ, ((kk, Ck) => {
        if ((0, de.L)(Ck)) return null;
        if ("slots" === kk) {
          const kk = function(kk) {
            const ek = {};
            for (const Ck in kk) {
              const Xk = kk[Ck];
              ek[Number(Ck)] = zJ(Xk)
            }
            return ek
          }(AJ(Ck));
          return ek ? function(kk) {
            const ek = [];
            for (let Ck = 0; Ck < de.m; Ck++) ek.push(Ck in kk ? kk[Ck] : null);
            return ek
          }(kk) : kk
        }
        return AJ(Ck)
      }))
    }

    function EJ(kk) {
      return {
        entities: ZJ(kk.entities, (kk => aJ(kk, KJ, bJ))),
        items: ZJ(kk.items, (kk => aJ(kk, dJ, ((kk, ek) => RJ(VQ[kk], kk, ek))))),
        camera: kk.camera,
        hotbar: hJ(kk.hotbar),
        playerHud: (0, de.L)(kk.playerHud) ? null : aJ(kk.playerHud, JJ, ((kk, ek) => (0, de.L)(ek) ? null : function(kk, ek) {
          return {
            [kk]: ek
          }
        }("double", ek))),
        effects: (0, de.L)(kk.effects) ? null : iJ(kk.effects),
        uiElements: aJ(kk.uiElements, VJ, ((kk, ek) => (0, de.L)(ek) ? null : JSON.stringify(ek))),
        environment: aJ(kk.environment, YJ, ((kk, ek) => RJ(YQ[kk], kk, ek))),
        structuralEvents: kk.structuralEvents.map(MJ),
        ephemeralEvents: kk.ephemeralEvents.map(MJ)
      }
    }

    function sJ(kk) {
      var ek;
      const Ck = {
          entities: ZJ(kk.entities, (kk => {
            const ek = qJ(kk, KJ, rJ),
              Ck = ek.type ? (0, rK.o)(ek.type) : null;
            return Ck && (ek.type = "Mesh", ek.meshKind = Ck.meshKind, ek.meshOpts = Ck.meshOpts), ek
          })),
          items: ZJ(kk.items, (kk => qJ(kk, dJ, lJ))),
          camera: {
            ...kk.camera,
            charging: null !== (ek = kk.camera.charging) && void 0 !== ek && ek
          },
          uiElements: qJ(kk.uiElements, VJ, ((kk, ek) => "string" === typeof ek ? JSON.parse(ek) : ek)),
          environment: qJ(kk.environment, YJ, lJ),
          structuralEvents: kk.structuralEvents.map((kk => {
            const ek = jJ(kk);
            return "Ed" === ek.type ? (ek.fromBlockData ??= null, ek.toBlockData ??= null) : "chunkAdded" !== ek.type && "chunkRemoved" !== ek.type || (ek.sharedBlockData ??= []), ek
          })),
          ephemeralEvents: kk.ephemeralEvents.map((kk => jJ(kk)))
        },
        Xk = DJ(kk.hotbar);
      return void 0 !== Xk && (Ck.hotbar = Xk), (0, de.L)(kk.playerHud) || (Ck.playerHud = qJ(kk.playerHud, JJ, ((kk, ek) => (0, de.L)(ek) ? null : function(kk) {
        if (null === kk || "object" !== typeof kk || Array.isArray(kk)) return kk;
        const ek = Object.keys(kk);
        return 1 !== ek.length || "int" !== ek[0] && "double" !== ek[0] ? kk : kk[ek[0]]
      }(ek)))), (0, de.L)(kk.effects) || (Ck.effects = function(kk) {
        const ek = {};
        for (const Tk of kk) {
          var Ck, Xk, Sk;
          ek[Tk.KC] || (ek[Tk.KC] = {}), ek[Tk.KC][Tk.name] = {
            icon: Tk.icon,
            level: Tk.level,
            displayName: null !== (Ck = Tk.displayName) && void 0 !== Ck ? Ck : null,
            endTick: null !== (Xk = Tk.endTick) && void 0 !== Xk ? Xk : null,
            showInNametag: null === (Sk = Tk.showInNametag) || void 0 === Sk || Sk
          }
        }
        return ek
      }(kk.effects)), Ck
    }
    let IJ, tJ;
    var WJ, HJ, vJ, mJ, OJ, gJ, NJ, BJ, FJ, kP, eP;
    const CP = [1, 2, 0, 8, 3, 10, "g", 226, "f", "d", 255, "length", "b", "c", "a", 79, "undefined", 88, void 0, 48, 224, 63, 6, "fromCodePoint", 7, 12, "push", 228, 176, "i", 91, "e", 184, 8191, 13, 14, 220, 110, 87, 59, 58, 39, 25, 43, 236, 9, 170, 72, 215, 4, 33554432, 67108864, 34, 113, 35, 5, 69, "h", 61, 148, 234, 181, null, 139, 151, 136, 41, 100, 109, 138, 76, 93, 217, 196, 90, 102, 75, 227, 121, 70, 200, 40, 29, 21, 1023, 65536, 55296, 56320, 111, 46, 128, 31, 15, 18, 83, 77, 192, 28, 125, 201, 193, 140, 45, 225, 240, 64, 32, !1, 127, 250, 210, "Sd", "version"];

    function XP(...kk) {
      return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
        for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = 'yFbanMlw,Gr?j}&Rq{0v.8m|tQXV!:ZA`xc]Od1T~I[<f3B9YupEh6K7*4^$2z)C/;"WHD=P@>NeiJ#%k5oLU+_Sg(s', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[4]] = kk[CP[1]].length, kk[CP[9]] = [], kk[CP[7]] = CP[2], kk[CP[8]] = CP[2], kk[CP[6]] = -CP[0]), kk[CP[3]] = CP[2]; kk[CP[3]] < kk[CP[4]]; kk[CP[3]]++)
          if (kk[-CP[5]] = kk[CP[0]].indexOf(kk[CP[1]][kk[CP[3]]]), kk[-CP[5]] !== -CP[0])
            if (kk[CP[6]] < CP[2]) kk[CP[6]] = kk[-CP[5]];
            else {
              wP(kk[CP[6]] += kk[-CP[5]] * CP[30], kk[CP[7]] |= kk[CP[6]] << kk[CP[8]], kk[CP[8]] += (kk[CP[6]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
              do {
                wP(kk[CP[9]].push(kk[CP[7]] & CP[10]), kk[CP[7]] >>= CP[3], kk[CP[8]] -= CP[3])
              } while (kk[CP[8]] > CP[24]);
              kk[CP[6]] = -CP[0]
            } return kk[CP[6]] > -CP[0] && kk[CP[9]].push((kk[CP[7]] | kk[CP[6]] << kk[CP[8]]) & CP[10]), SP(kk[CP[9]])
      }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
    }

    function SP(...kk) {
      return kk[CP[11]] = CP[0], typeof mJ !== CP[16] && mJ ? (new mJ).decode(new OJ(kk[CP[2]])) : typeof gJ !== CP[16] && gJ ? gJ.from(kk[CP[2]]).toString("utf-8") : FJ(kk[CP[2]])
    }

    function oP() {}

    function TP(kk, ek, Ck, Xk = {}, Sk, Tk, wk, ik) {
      if (Tk || (Tk = function(...kk) {
          return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = Sk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
        }), Sk || (Sk = function(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = ';KMEVGkTdPYSHgOfDIFrQLeimanCNJpB1A0U>cW[~}5Rh$tquXZ3+oj<ls8b%y@"9?4*7^v/,|(`).{#:6z=x2!w_&]', kk[-CP[27]] = "" + (kk[CP[2]] || ""), kk[CP[28]] = kk[-CP[27]].length, kk[-CP[36]] = [], kk[CP[31]] = CP[2], kk[-CP[32]] = CP[2], kk[CP[24]] = -CP[0]), kk[CP[3]] = CP[2]; kk[CP[3]] < kk[CP[28]]; kk[CP[3]]++)
            if (kk[CP[29]] = kk[CP[14]].indexOf(kk[-CP[27]][kk[CP[3]]]), kk[CP[29]] !== -CP[0])
              if (kk[CP[24]] < CP[2]) kk[CP[24]] = kk[CP[29]];
              else {
                wP(kk[CP[24]] += kk[CP[29]] * CP[30], kk[CP[31]] |= kk[CP[24]] << kk[-CP[32]], kk[-CP[32]] += (kk[CP[24]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[-CP[36]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[-CP[32]] -= CP[3])
                } while (kk[-CP[32]] > CP[24]);
                kk[CP[24]] = -CP[0]
              } return kk[CP[24]] > -CP[0] && kk[-CP[36]].push((kk[CP[31]] | kk[CP[24]] << kk[-CP[32]]) & CP[10]), SP(kk[-CP[36]])
        }), wP(wk = void 0, ik = {
          [Tk(CP[30])]: function(...kk) {
            function ek(...kk) {
              return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
                for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = 'A:<>0*`xYiCoq/[?N{M.)t&%rd(wOIc@RKs];7!$UQ,4ZfbBn}pklmS9J#~zVeG3TFDvP=2jHW6a"gL8X5_E^u+|hy1', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[37]] = kk[CP[1]].length, kk[CP[41]] = [], kk[CP[31]] = CP[2], kk[CP[40]] = CP[2], kk[-CP[39]] = -CP[0]), kk[CP[3]] = CP[2]; kk[CP[3]] < kk[CP[37]]; kk[CP[3]]++)
                  if (kk[-CP[38]] = kk[CP[14]].indexOf(kk[CP[1]][kk[CP[3]]]), kk[-CP[38]] !== -CP[0])
                    if (kk[-CP[39]] < CP[2]) kk[-CP[39]] = kk[-CP[38]];
                    else {
                      wP(kk[-CP[39]] += kk[-CP[38]] * CP[30], kk[CP[31]] |= kk[-CP[39]] << kk[CP[40]], kk[CP[40]] += (kk[-CP[39]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                      do {
                        wP(kk[CP[41]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[CP[40]] -= CP[3])
                      } while (kk[CP[40]] > CP[24]);
                      kk[-CP[39]] = -CP[0]
                    } return kk[-CP[39]] > -CP[0] && kk[CP[41]].push((kk[CP[31]] | kk[-CP[39]] << kk[CP[40]]) & CP[10]), SP(kk[CP[41]])
              }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
            }
            wP([
              [kk[CP[5]], kk[-CP[42]], kk[CP[1]]], kk[CP[4]]
            ] = eP, console[ek(92)]("" + kk[CP[5]][ek(CP[71])](".") + (ek(94) + ek(95)) + kk[CP[1]][ek(96) + "me"] + ek(97) + kk[-CP[42]]))
          }
        }), ek === Tk(98) + Tk(99) && (eP = []), ek === Tk(CP[67]) + Tk(101)) {
        function Gk(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = 'sd1_/Nv*3>U~"YHVtDqETea)PJF?4$kC[l%B}#WScrXO:z9]=nu8A|`M<K(jZg0;QiLo.R+56xmwIh@Gpb,f^!{27&y', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[44]] = kk[CP[1]].length, kk[CP[49]] = [], kk[CP[47]] = CP[2], kk[-CP[48]] = CP[2], kk[CP[46]] = -CP[0]), kk[CP[43]] = CP[2]; kk[CP[43]] < kk[CP[44]]; kk[CP[43]]++)
            if (kk[CP[45]] = kk[CP[14]].indexOf(kk[CP[1]][kk[CP[43]]]), kk[CP[45]] !== -CP[0])
              if (kk[CP[46]] < CP[2]) kk[CP[46]] = kk[CP[45]];
              else {
                wP(kk[CP[46]] += kk[CP[45]] * CP[30], kk[CP[47]] |= kk[CP[46]] << kk[-CP[48]], kk[-CP[48]] += (kk[CP[46]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[CP[49]].push(kk[CP[47]] & CP[10]), kk[CP[47]] >>= CP[3], kk[-CP[48]] -= CP[3])
                } while (kk[-CP[48]] > CP[24]);
                kk[CP[46]] = -CP[0]
              } return kk[CP[46]] > -CP[0] && kk[CP[49]].push((kk[CP[47]] | kk[CP[46]] << kk[-CP[48]]) & CP[10]), SP(kk[CP[49]])
        }

        function Vk(...kk) {
          return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = Gk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
        }

        function Yk(...kk) {
          function ek(...kk) {
            return kk[CP[11]] = CP[0], kk[CP[2]][CP[0]] * CP[51] + (kk[CP[2]][CP[2]] < CP[2] ? CP[50] | kk[CP[2]][CP[2]] : kk[CP[2]][CP[2]])
          }

          function Ck(...kk) {
            switch (kk[CP[11]] = CP[0], ((kk[CP[2]] & CP[50]) !== CP[2]) * CP[0] + (kk[CP[2]] < CP[2]) * CP[1]) {
              case CP[2]:
                return [kk[CP[2]] % CP[50], Math.trunc(kk[CP[2]] / CP[51])];
              case CP[0]:
                return [kk[CP[2]] % CP[50] - CP[50], Math.trunc(kk[CP[2]] / CP[51]) + CP[0]];
              case CP[1]:
                return [((kk[CP[2]] + CP[50]) % CP[50] + CP[50]) % CP[50], Math.round(kk[CP[2]] / CP[51])];
              case CP[4]:
                return [kk[CP[2]] % CP[50], Math.trunc(kk[CP[2]] / CP[51])]
            }
          }
          kk[CP[11]] = CP[2], wP(kk[CP[14]] = ek([CP[1], CP[49]]), kk[-CP[52]] = ek([CP[0], CP[1]]), kk[CP[13]] = kk[CP[14]] + kk[-CP[52]], kk[CP[4]] = kk[CP[13]] - kk[-CP[52]], kk[-CP[53]] = kk[CP[4]] * CP[1], kk[CP[8]] = kk[-CP[53]] / CP[1], console.log(Ck(kk[CP[13]])), console.log(Ck(kk[CP[4]])), console.log(Ck(kk[-CP[53]])), console.log(Ck(kk[CP[8]])))
        }

        function dk(...ek) {
          var Ck;
          if (wP(ek[CP[11]] = CP[2], Ck = function(...ek) {
              return function(...kk) {
                return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
                  for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = ')PChFie67TGy&/@qbDSU4uj~O+=<Z9gJ2>VoA(}R?3#;W{kwc*!fp[8]zMrBLQvm:KNX|5%Ed."$0,s1HY_lx`a^nIt', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[54]] = kk[CP[1]].length, kk[CP[9]] = [], kk[CP[55]] = CP[2], kk[CP[22]] = CP[2], kk[CP[24]] = -CP[0]), kk[CP[3]] = CP[2]; kk[CP[3]] < kk[CP[54]]; kk[CP[3]]++)
                    if (kk[-CP[42]] = kk[CP[14]].indexOf(kk[CP[1]][kk[CP[3]]]), kk[-CP[42]] !== -CP[0])
                      if (kk[CP[24]] < CP[2]) kk[CP[24]] = kk[-CP[42]];
                      else {
                        wP(kk[CP[24]] += kk[-CP[42]] * CP[30], kk[CP[55]] |= kk[CP[24]] << kk[CP[22]], kk[CP[22]] += (kk[CP[24]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                        do {
                          wP(kk[CP[9]].push(kk[CP[55]] & CP[10]), kk[CP[55]] >>= CP[3], kk[CP[22]] -= CP[3])
                        } while (kk[CP[22]] > CP[24]);
                        kk[CP[24]] = -CP[0]
                      } return kk[CP[24]] > -CP[0] && kk[CP[9]].push((kk[CP[55]] | kk[CP[24]] << kk[CP[22]]) & CP[10]), SP(kk[CP[9]])
                }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
              }(103) in oP && function(...kk) {
                wP(kk[CP[11]] = CP[2], kk[CP[12]] = function(...kk) {
                  for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = kk[CP[2]].length, kk[CP[56]] = [], kk[CP[4]] = CP[2]), kk[CP[9]] = CP[2]; kk[CP[9]] < kk[CP[0]]; kk[CP[9]]++) kk[CP[56]].push(kk[CP[9]] !== CP[2] && kk[CP[2]][kk[CP[9]]] > kk[CP[2]][kk[CP[9]] - CP[0]] ? kk[CP[56]][kk[CP[9]] - CP[0]] + CP[0] : CP[0]);
                  for (kk[CP[31]] = kk[CP[0]] - CP[0]; kk[CP[31]] >= CP[2]; kk[CP[31]]--) kk[CP[31]] !== kk[CP[0]] - CP[0] && kk[CP[2]][kk[CP[31]]] > kk[CP[2]][kk[CP[31]] + CP[0]] && (kk[CP[56]][kk[CP[31]]] = Math.max(kk[CP[56]][kk[CP[31]]], kk[CP[56]][kk[CP[31]] + CP[0]] + CP[0])), kk[CP[4]] += kk[CP[56]][kk[CP[31]]];
                  return kk[CP[4]]
                }, console.log(kk[CP[12]]))
              }(), eP = ek, ik[kk].apply(this)
            }, ek[-CP[37]] = Xk[kk]), ek[-CP[37]]) {
            function Sk(...kk) {
              for (wP(kk[CP[11]] = CP[0], kk[CP[58]] = 'o9ALln&xuB2f#wG~,8YUaXmh^SrRs%$=d<COb[/N5ZD)H7c@Vkv](}E*Wy!q1Q3_z?gMTi"0IpPe.|+K4>`j;F{tJ:6', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[4]] = kk[CP[1]].length, kk[CP[60]] = [], kk[CP[31]] = CP[2], kk[CP[8]] = CP[2], kk[-CP[59]] = -CP[0]), kk[CP[57]] = CP[2]; kk[CP[57]] < kk[CP[4]]; kk[CP[57]]++)
                if (kk[CP[45]] = kk[CP[58]].indexOf(kk[CP[1]][kk[CP[57]]]), kk[CP[45]] !== -CP[0])
                  if (kk[-CP[59]] < CP[2]) kk[-CP[59]] = kk[CP[45]];
                  else {
                    wP(kk[-CP[59]] += kk[CP[45]] * CP[30], kk[CP[31]] |= kk[-CP[59]] << kk[CP[8]], kk[CP[8]] += (kk[-CP[59]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                    do {
                      wP(kk[CP[60]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[CP[8]] -= CP[3])
                    } while (kk[CP[8]] > CP[24]);
                    kk[-CP[59]] = -CP[0]
                  } return kk[-CP[59]] > -CP[0] && kk[CP[60]].push((kk[CP[31]] | kk[-CP[59]] << kk[CP[8]]) & CP[10]), SP(kk[CP[60]])
            }

            function Tk(...kk) {
              return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = Sk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
            }

            function wk(...kk) {
              function ek() {}
              kk[CP[11]] = CP[2], wP(kk[CP[14]] = function(...kk) {
                for (wP(kk[CP[11]] = CP[1], kk[CP[1]] = CP[2], kk[CP[4]] = CP[2], kk[-CP[61]] = new ek(CP[2]), kk[CP[9]] = kk[-CP[61]], kk[CP[31]] = kk[CP[2]], kk[CP[24]] = kk[CP[0]]); kk[CP[31]] !== CP[62] || kk[CP[24]] !== CP[62];) wP(kk[CP[4]] = (kk[CP[31]] ? kk[CP[31]].val : CP[2]) + (kk[CP[24]] ? kk[CP[24]].val : CP[2]) + kk[CP[1]], kk[CP[1]] = Math.floor(kk[CP[4]] / CP[5]), kk[CP[9]].next = new ek(kk[CP[4]] % CP[5]), kk[CP[9]] = kk[CP[9]].next, kk[CP[31]] = kk[CP[31]] ? kk[CP[31]].next : CP[62], kk[CP[24]] = kk[CP[24]] ? kk[CP[24]].next : CP[62]);
                return kk[CP[1]] && (kk[CP[9]].next = new ek(kk[CP[1]])), kk[-CP[61]].next
              }, console.log(kk[CP[14]]))
            }
            Tk(104) + "s" in oP && wk(),
              function(...kk) {
                function ek(...kk) {
                  for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = '"DXbrALmPj,GB?=:R]#[T5h96f0y7_odI4xFzC8H{cte~J(&K!E`2Zwa<;/WV*}3$n.SvM1qOpsUQkl>g@^+u|i)N%Y', kk[CP[12]] = "" + (kk[CP[2]] || ""), kk[CP[4]] = kk[CP[12]].length, kk[CP[9]] = [], kk[CP[55]] = CP[2], kk[CP[39]] = CP[2], kk[CP[6]] = -CP[0]), kk[CP[3]] = CP[2]; kk[CP[3]] < kk[CP[4]]; kk[CP[3]]++)
                    if (kk[-CP[43]] = kk[CP[14]].indexOf(kk[CP[12]][kk[CP[3]]]), kk[-CP[43]] !== -CP[0])
                      if (kk[CP[6]] < CP[2]) kk[CP[6]] = kk[-CP[43]];
                      else {
                        wP(kk[CP[6]] += kk[-CP[43]] * CP[30], kk[CP[55]] |= kk[CP[6]] << kk[CP[39]], kk[CP[39]] += (kk[CP[6]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                        do {
                          wP(kk[CP[9]].push(kk[CP[55]] & CP[10]), kk[CP[55]] >>= CP[3], kk[CP[39]] -= CP[3])
                        } while (kk[CP[39]] > CP[24]);
                        kk[CP[6]] = -CP[0]
                      } return kk[CP[6]] > -CP[0] && kk[CP[9]].push((kk[CP[55]] | kk[CP[6]] << kk[CP[39]]) & CP[10]), SP(kk[CP[9]])
                }

                function Ck(...kk) {
                  return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = ek(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
                }
                kk[CP[11]] = CP[2], Ck(CP[37]) + "O" in oP && Xk();

                function Xk(...kk) {
                  wP(kk[CP[11]] = CP[2], kk[-CP[70]] = function(...kk) {
                    for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = kk[CP[2]].length, kk[CP[12]] = [], kk[CP[4]] = CP[2]), kk[-CP[69]] = CP[2]; kk[-CP[69]] < kk[CP[0]]; kk[-CP[69]]++) kk[CP[12]].push(kk[-CP[69]] !== CP[2] && kk[CP[2]][kk[-CP[69]]] > kk[CP[2]][kk[-CP[69]] - CP[0]] ? kk[CP[12]][kk[-CP[69]] - CP[0]] + CP[0] : CP[0]);
                    for (kk[CP[55]] = kk[CP[0]] - CP[0]; kk[CP[55]] >= CP[2]; kk[CP[55]]--) kk[CP[55]] !== kk[CP[0]] - CP[0] && kk[CP[2]][kk[CP[55]]] > kk[CP[2]][kk[CP[55]] + CP[0]] && (kk[CP[12]][kk[CP[55]]] = Math.max(kk[CP[12]][kk[CP[55]]], kk[CP[12]][kk[CP[55]] + CP[0]] + CP[0])), kk[CP[4]] += kk[CP[12]][kk[CP[55]]];
                    return kk[CP[4]]
                  }, console.log(kk[-CP[70]]))
                }
              }(Ck, ek[-CP[37]])
          }
          return Ck
        }
        Vk(CP[75]) in oP && Yk(), wk = kP[kk] || (kP[kk] = dk())
      } else wk = ik[kk]();
      if (Ck === Tk(105) + Tk(106)) {
        function uk(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = 'GlFEPvan5ULR(<_Nf$QT^D9>x/i3pb1~`H2k)6s[ICBuXy{+0Md]:eY4|wzrKZ7&.c=#@*?"gJAmto;}%!,VWqjhSO8', kk[CP[12]] = "" + (kk[CP[2]] || ""), kk[CP[63]] = kk[CP[12]].length, kk[CP[9]] = [], kk[CP[64]] = CP[2], kk[-CP[65]] = CP[2], kk[CP[24]] = -CP[0]), kk[CP[57]] = CP[2]; kk[CP[57]] < kk[CP[63]]; kk[CP[57]]++)
            if (kk[CP[29]] = kk[CP[14]].indexOf(kk[CP[12]][kk[CP[57]]]), kk[CP[29]] !== -CP[0])
              if (kk[CP[24]] < CP[2]) kk[CP[24]] = kk[CP[29]];
              else {
                wP(kk[CP[24]] += kk[CP[29]] * CP[30], kk[CP[64]] |= kk[CP[24]] << kk[-CP[65]], kk[-CP[65]] += (kk[CP[24]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[CP[9]].push(kk[CP[64]] & CP[10]), kk[CP[64]] >>= CP[3], kk[-CP[65]] -= CP[3])
                } while (kk[-CP[65]] > CP[24]);
                kk[CP[24]] = -CP[0]
              } return kk[CP[24]] > -CP[0] && kk[CP[9]].push((kk[CP[64]] | kk[CP[24]] << kk[-CP[65]]) & CP[10]), SP(kk[CP[9]])
        }

        function Kk(...kk) {
          return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = uk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
        }

        function Qk(...kk) {
          kk[CP[11]] = CP[2];
          const ek = require("big-integer");
          wP(kk[CP[14]] = class {
            static randomPrime(...kk) {
              kk[CP[11]] = CP[0];
              const Ck = ek.one.shiftLeft(kk[CP[2]] - CP[0]),
                Xk = ek.one.shiftLeft(kk[CP[2]]).prev();
              for (;;) {
                let kk = ek.randBetween(Ck, Xk);
                if (kk.isProbablePrime(256)) return kk
              }
            }
            static generate(...kk) {
              kk[CP[11]] = CP[0];
              const Ck = ek(65537);
              let Xk, Sk;
              kk[-CP[66]] = CP[18];
              do {
                wP(Xk = this.randomPrime(kk[CP[2]] / CP[1]), Sk = this.randomPrime(kk[CP[2]] / CP[1]), kk[-CP[66]] = ek.lcm(Xk.prev(), Sk.prev()))
              } while (ek.gcd(Ck, kk[-CP[66]]).notEquals(CP[0]) || Xk.minus(Sk).abs().shiftRight(kk[CP[2]] / CP[1] - CP[67]).isZero());
              return {
                e: Ck,
                n: Xk.multiply(Sk),
                d: Ck.modInv(kk[-CP[66]])
              }
            }
            static encrypt(...kk) {
              return kk[CP[11]] = CP[4], ek(kk[CP[2]]).modPow(kk[CP[1]], kk[CP[0]])
            }
            static decrypt(...kk) {
              return kk[CP[11]] = CP[4], ek(kk[CP[2]]).modPow(kk[CP[0]], kk[CP[1]])
            }
            static encode(...kk) {
              kk[CP[11]] = CP[0];
              const Ck = kk[CP[2]].split("").map((kk => kk.charCodeAt())).join("");
              return ek(Ck)
            }
            static decode(...kk) {
              kk[CP[11]] = CP[0];
              const ek = kk[CP[2]].toString();
              kk[-CP[68]] = "";
              for (let Ck = CP[2]; Ck < ek.length; Ck += CP[1]) {
                let Xk = Number(ek.substr(Ck, CP[1]));
                Xk <= 30 ? (kk[-CP[68]] += String.fromCharCode(Number(ek.substr(Ck, CP[4]))), Ck++) : kk[-CP[68]] += String.fromCharCode(Xk)
              }
              return kk[-CP[68]]
            }
          }, module.exports = kk[CP[14]])
        }
        return Kk(107) in oP && Qk(), {
          [Kk(108) + Kk(CP[68])]: wk
        }
      }
      return wk
    }

    function wP() {
      wP = function() {}
    }
    wP(WJ = {}, HJ = ["yjyl<e?Is;mlFqwt({3wtid]pjL=;5r", "AaPhg139/j", 'H|CukN%E~}~%jqJXf4TKQ+b^<$Y!Ro7cm|)h=)U^"2IY>Y~voaa', "vPM7[e,thv", "0:17P6}FM", "hE0et~n[E/$", ".lmhKT&ho2=!O9q~l0`KwpA:V.e=xz${1E#hx~F]oKCQta", 'ulIE<oT]$)!%@YTAuK2wF27wa2g=YLbd"HdAHO=Z8^]a9=TdWy', "`NyKXLtN;R^$tLMdYl}NFU*Za", "0Rm!@2~OdK}r#58!QBT>C%R6g{O%U2KIUAFKzT.h!&VE?&_qa4Dwq15:HG1", "EE@EZPAwj)T>RRDAvKGEEEz9{GrZ^zj.g;3Nq", "gT}AiO,ha", "T4DArichuC%uOL:|SYa", "R27GlNNB/C/>/azZoA@Gfz)Z|/MdF", "WKW:+$:6(&`DVp6Ib<`>0DNj(^&H11i1QB/>v", "]4@u:~:w=^<{Zz0!4y", "Bc{E9^#0)?ZwBQ$|W{CuQh2b()5,F", "0j;K6*<vs$Dn3@]ALltlK@eEQ^kOV&1AY.E,FOiNn", "3{MpV~i0dKtVZz&~ZB&i=%%:%R6DWa`[IE7ush<9K/1", ".XaJckW4%,r.`9]A/{=w!L~hbvM9P1^OXB.Ack{I4.~)@R)Z:d;E/OqBa", '%c,KB=#~T}&;Bdg!n"e:QhhhMKd%pd11glDw', "plDXYU/HR8/Cta1QXHx`:$F5H/%C}U0cmR@lAPB/q2^h*$P0h||u]eic`2~", 's&2r5OL:"KpkYYK!|2kE,c544;7ut$#XhK)>v', "RR!J%N|wr;SWkty{{~e:JNy", "l|f:t9qBV&==9Vj1OY67fKx9]j/$Rp%X", ';{{l++/B{C|^+t=A9;AKQirZN&$*"D|c$$G`W@otA2zwF', "L3<NCTwCf*n|oQ,", "[.xKT9Y~+^fwYaC:<H;E`KCen", "<ja:{D({e$FbZM/|`YFeA$#BI.A7OaG", "9Ac`lOu]^?[]9b}1CH3w760Br$F#2aNQ&~~l)Y.,?$~r|&+V]da", "m;@u)BYbs$@k5t+V_$6n<>JDoj", "3;YGVK_c)C0DT^K!D!j:Spd]E4ma;nm!|G!No)?}H/)C}@9VLy", '$;|lHBu93?}d|Xg[.Ge`9d"j:"s=,V^:ilnN:', "[XnNF_H^Mvd@y", "}j!:=@::G&jZ_Qct#*<NX", '?`Ziwpz95R~i,a7~n"17i7Ojj)]', "`YJpgx99^?PRHLr.`EDX?ppZ$){;@R[XUy", "XX=ne1@jM", "BPqZHYq,%6]%qVCdzHO7[*#t30V{sQq.nN+w+$D|50L6lM8!DGTn", "ZBJPhe[ti?AwU$^:))PnF5y", '^cMw7CKZ!{u"^Q,', "l0?@%N20f6:Dc}`Z<.nrn77]p2oBF2gqV;>,", "tNYuPc.k38CF<=^I>[IK<kvwEK*kw1DQ", "oQ(KW@|v2{", "@a=PfEcki*+NuuBX9KsE}i5D#,|i[}=vZjfJ(i)j+K^&i${.GPa", "DA_!GiO0hvik]9/ty8Bw%5UN$;!@va", "8:#P%Pg~6/xcT&ntuG.rBo_c#?", "QBJ!~oDD/2c", 'PdC!%1cb|/:hAocZx27n6C$9A"6', "Ycmh2T6w/0Ga{q=v,u3rf*?QY65Qv1_Ib8/Kq)lOV;Feint]4EIKA#j_%R", "{~?`s4eF", "cK@lczu}),Z&YR)|14Yl_3[b", 'mP#h/O$9{C]VC=MvP;MA6URwM/S5)Q31,jDwKc"j[;3i4u2ZVHP>V', ":2txlp:4yCq{S&_qjHwxQhJ+X&xA/RZZ1YiX[Khhpv_J^=7InPRZj7E9w", "T:0VF5wQ]j.%F", 'qP~ZA#!hcv7!NQxZ!~UXYEV9K^<"bd}T;y', "}jlw&ppZ.GV7M2Kc;y", "O2_G&OS:9Riuia", "+E[EaN(:kRkuznd0l2ENth=la", "(;vNYe^b", "Rd?JGY#0UGPkkV]dm2wGs49eB0yP5k,X02eXV~jh~.", "dPgupJrO]v%Q(2l1`YBA*@>Iu0$&U9|Ig)/Epdy[l/kmnRy|U=7h#1._98Q", "Z;7!9=x]4{vo]&f1DH#Ao3p~P.8%,OXOdHb@{LTvr.A$JnBv[XShVPy", "]:0`p*ZOD^ThSX3vTl!JoL~0uCUWDu<13jL`HY[BEv4]}2@1l:3r", "H>A!J5z|30SNU9s[14An", "ql_h;2./CCEwlMx0Yl}r$B#0a", "runJ2T[hj)_BOP8~UT`Zl5T4h/x%]9+]_y", 'k$=iR)_cJ)~i{5.~X|xZ[K_k,^U`HVyZa"SigxYb', '@$NMRO`_"KCB@a6cVP?Nd>qbMr(NHt$|8jdNo#EwMvB>;}8]yKCl7="_)*h', "|BlAuEP:R2]ad@*]7a$:ep?Il", "RP_A!L6]`8QY6n7cuy", "+ES!fo$IA2{)IqDd>aQlk7z9Ov9hnVH0.`3rtph/98A@.V@Q;dsEO]y", "Z~gG|4{Qi)~wLXK!X~MN.p@je.8D`n", "oQ<:d*ohJ)J2MqyO/>DrD2.O/4oC1uj", '4E*EF52b|.;$GqYcPY&AWcQI]jbeB&aOmK"6K^Q:N;N]Xu,A', "N$eMe)@^J,_5F", "cG_i1KaeARU:d@`0.jt>!LmOP.", "&n~ZR)i^xC87`9_I+[2rNOyZRje6Dn&vjCK7$c5]Z$4", "f~,luH+4*^adlMctf|1Awplhe;6kuq4IS._AKU5}vv&)?p|I~)k>mDbZ}&", "2{8N(hwv%0F@rb2[IP.J:z4Fz*!", 'Z4ChS$it%,">aT6]&Rc@o)@lcj8rE=!Z>aaM', 'G:MpS4"NI{%,2LYXrjbVq1IvcG3u}q;d_[E,kL?6@^,.+OV:yjb`GY;F', '>d9nS9d4"2fk]^a0e3.:7Ur0f$k=[=$]qX>K}pe+i&z"rdWQvCF', '>)v`YU&="2#uznHdEPAi{1itx0~{>OwA~XSn', "+lxeKcwFEje`ZM2]5!,G|1DFQ^@kaT@v4cN`a)<4!{", "|R:A?Ny", 'rC",L)_)!&&eN1f1b<bE#p#NX&miyP0c', "jX0`Q4[t5Rxi8M,dvXgldk7:m^?%V$cZ}u|nHYBhi,o=.OJvoE(,z^+|a", "kQQKwOI}=}C0]&3XV;5K]e0hFjXt4YrQi{7!l7b[yC:}oQo~Llb", "rHWJt~lhQ)!%P1FtvBMhw)(|vv;QC&Bvn2}7@iXN~.1a!aMZo>iN~>f^aK]", '"E1AJ5.b', "lQqNw$/K", "Pklg4XA", "K4dSw", "V1U0p$C:", "R#EYj&A", "9j]Rq9q<", "b1wEuURA", ",u~p,)TK", "os~jJ", "F3GZN=IK", "0(IjD", "nc.mBpjd", ")Sl72.LC", "P=AIEN89", ".aY`aWqK", "s?~|I", "72_4uM^F", ",0w]aKMl", "FMbn^", "Kb`_rx3D", "^^aTP<2Q8+", "RC%L5DIv", "5byw#zMu", ":;O}91)u", "v.wIb$f", "]I|VF}&*`", '.5RB"CWCs', "m;onUl,$`", "jC>WN9O%x|*Y}0V8fCHg0lu", 'jst}nr=w&Fq2Xz<V(!+WD=|T"]A^QU>', "bXO}/w2czDa;UuF*:XK#uSv", "jC>WN9O%~E6eXf;^)F7A4O_+x|*Y}0o", '~c<D_8!#/3sh*L,eZa"b0!B^YTufoA&', "t6?{qVnW]=i7{GCNy)?S{<wWVt=", "oS~,8I>", "|F4,sy9{", "ESbM", '37Dm"Yu', "2Z$HN9O%L", '37Dm"YIv', 'S"C$', "qN`hi=@v", "^a)+ch.x", "Hwn<I", '<&AX&H6"', "lR]#r", 'OUlNwaT"', "xT%kI", "o^vgMBa", "kmJ|$CWX", '_"2gSPyX', "A2kGc#Bb", "ARe,", "DEV`;BZOFCk=F", "7x>/$g1N", "0d%*"]), wP(vJ = function(...kk) {
      wP(kk[CP[11]] = CP[2], kk[CP[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], kk[CP[12]] = CP[18], kk[CP[13]] = []);
      try {
        wP(kk[CP[12]] = Object, kk[CP[13]][CP[26]]("".__proto__.constructor.name))
      } catch (HJ) {}
      kk: for (kk[CP[9]] = CP[2]; kk[CP[9]] < kk[CP[14]][CP[11]]; kk[CP[9]]++) try {
        for (kk[CP[12]] = kk[CP[14]][kk[CP[9]]](), kk[-CP[15]] = CP[2]; kk[-CP[15]] < kk[CP[13]][CP[11]]; kk[-CP[15]]++)
          if (typeof kk[CP[12]][kk[CP[13]][kk[-CP[15]]]] === CP[16]) continue kk;
        return kk[CP[12]]
      } catch (HJ) {}
      return kk[CP[12]] || this
    }() || {}, mJ = vJ.TextDecoder, OJ = vJ.Uint8Array, gJ = vJ[CP[111]], NJ = vJ.String || String, BJ = vJ.Array || Array, FJ = function(...kk) {
      return wP(kk[CP[11]] = CP[2], kk[CP[17]] = new BJ(CP[90]), kk[CP[0]] = NJ[CP[23]] || NJ.fromCharCode, kk[CP[19]] = []),
        function(...ek) {
          for (wP(ek[CP[11]] = CP[0], ek[-CP[20]] = CP[18], ek[CP[1]] = CP[18], ek[CP[13]] = ek[CP[2]][CP[11]], kk[CP[19]][CP[11]] = CP[2]), ek[CP[9]] = CP[2]; ek[CP[9]] < ek[CP[13]];) wP(ek[CP[1]] = ek[CP[2]][ek[CP[9]]++], ek[CP[1]] <= CP[108] ? ek[-CP[20]] = ek[CP[1]] : ek[CP[1]] <= 223 ? ek[-CP[20]] = (ek[CP[1]] & CP[91]) << CP[22] | ek[CP[2]][ek[CP[9]]++] & CP[21] : ek[CP[1]] <= 239 ? ek[-CP[20]] = (ek[CP[1]] & CP[92]) << CP[25] | (ek[CP[2]][ek[CP[9]]++] & CP[21]) << CP[22] | ek[CP[2]][ek[CP[9]]++] & CP[21] : NJ[CP[23]] ? ek[-CP[20]] = (ek[CP[1]] & CP[24]) << CP[93] | (ek[CP[2]][ek[CP[9]]++] & CP[21]) << CP[25] | (ek[CP[2]][ek[CP[9]]++] & CP[21]) << CP[22] | ek[CP[2]][ek[CP[9]]++] & CP[21] : (ek[-CP[20]] = CP[21], ek[CP[9]] += CP[4]), kk[CP[19]][CP[26]](kk[CP[17]][ek[-CP[20]]] || (kk[CP[17]][ek[-CP[20]]] = kk[CP[0]](ek[-CP[20]]))));
          return kk[CP[19]].join("")
        }
    }()), wP(kP = Object[XP(CP[74])](CP[62]), eP = void 0), wP(IJ = (...kk) => {
      function ek(kk) {
        return typeof WJ[kk] === CP[16] ? WJ[kk] = function(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[21]] = 'aX<#v,{A)|4+`r&]u_H?6[LYJj5S.iqx$:^P7}KG"9z~8>@%w3fmR*b(Ntdp;y=cO1!e2B0CQlToDgZWUIsnMVkEFh/', kk[CP[12]] = "" + (kk[CP[2]] || ""), kk[-CP[71]] = kk[CP[12]].length, kk[CP[9]] = [], kk[CP[31]] = CP[2], kk[CP[8]] = CP[2], kk[CP[6]] = -CP[0]), kk[CP[72]] = CP[2]; kk[CP[72]] < kk[-CP[71]]; kk[CP[72]]++)
            if (kk[CP[73]] = kk[CP[21]].indexOf(kk[CP[12]][kk[CP[72]]]), kk[CP[73]] !== -CP[0])
              if (kk[CP[6]] < CP[2]) kk[CP[6]] = kk[CP[73]];
              else {
                wP(kk[CP[6]] += kk[CP[73]] * CP[30], kk[CP[31]] |= kk[CP[6]] << kk[CP[8]], kk[CP[8]] += (kk[CP[6]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[CP[9]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[CP[8]] -= CP[3])
                } while (kk[CP[8]] > CP[24]);
                kk[CP[6]] = -CP[0]
              } return kk[CP[6]] > -CP[0] && kk[CP[9]].push((kk[CP[31]] | kk[CP[6]] << kk[CP[8]]) & CP[10]), SP(kk[CP[9]])
        }(HJ[kk]) : WJ[kk]
      }
      kk[CP[11]] = CP[0];
      const Ck = function(kk) {
          var ek;
          return {
            meta: {
              ...kk.meta,
              formatVersion: 9,
              variation: null !== (ek = kk.meta.variation) && void 0 !== ek ? ek : null
            },
            initialChunks: kk.initialChunks.map((kk => ({
              chunkPos: kk.chunkPos,
              rle: PJ(kk.rle),
              sharedBlockData: yJ("sharedBlockData", kk.sharedBlockData)
            }))),
            ticks: kk.ticks.map(EJ),
            editState: kk.editState
          }
        }(kk[CP[2]]),
        Xk = bQ(9);
      kk[CP[0]] = CP[18];
      try {
        function wk(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = 't.cbUPfw1[8AX?x4)H{q+"v]r$0@TlQaCh2j>;kDSFL^Zy}Ko97/g|!z#3IOuiYdm`nEs:6M<B,J_*(5N%~VpeGR=W&', kk[-CP[74]] = "" + (kk[CP[2]] || ""), kk[-CP[77]] = kk[-CP[74]].length, kk[CP[9]] = [], kk[-CP[46]] = CP[2], kk[-CP[78]] = CP[2], kk[-CP[75]] = -CP[0]), kk[CP[76]] = CP[2]; kk[CP[76]] < kk[-CP[77]]; kk[CP[76]]++)
            if (kk[CP[29]] = kk[CP[0]].indexOf(kk[-CP[74]][kk[CP[76]]]), kk[CP[29]] !== -CP[0])
              if (kk[-CP[75]] < CP[2]) kk[-CP[75]] = kk[CP[29]];
              else {
                wP(kk[-CP[75]] += kk[CP[29]] * CP[30], kk[-CP[46]] |= kk[-CP[75]] << kk[-CP[78]], kk[-CP[78]] += (kk[-CP[75]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[CP[9]].push(kk[-CP[46]] & CP[10]), kk[-CP[46]] >>= CP[3], kk[-CP[78]] -= CP[3])
                } while (kk[-CP[78]] > CP[24]);
                kk[-CP[75]] = -CP[0]
              } return kk[-CP[75]] > -CP[0] && kk[CP[9]].push((kk[-CP[46]] | kk[-CP[75]] << kk[-CP[78]]) & CP[10]), SP(kk[CP[9]])
        }

        function ik(...kk) {
          return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = wk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
        }
        kk[CP[0]] = Xk[ik(CP[88])](Ck)
      } catch (kP) {
        function Vk(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = 'uv,1[|L;A$?8ozB4wjQ_NR&U%b)]hTHgW:}Vc^S#CP."p=M`!fE7DIZ2qtG6F0kx~*eJ3yK@s/Oa9mX(Y+{>ldni<5r', kk[-CP[79]] = "" + (kk[CP[2]] || ""), kk[-CP[19]] = kk[-CP[79]].length, kk[CP[9]] = [], kk[CP[31]] = CP[2], kk[CP[22]] = CP[2], kk[-CP[80]] = -CP[0]), kk[-CP[27]] = CP[2]; kk[-CP[27]] < kk[-CP[19]]; kk[-CP[27]]++)
            if (kk[CP[45]] = kk[CP[0]].indexOf(kk[-CP[79]][kk[-CP[27]]]), kk[CP[45]] !== -CP[0])
              if (kk[-CP[80]] < CP[2]) kk[-CP[80]] = kk[CP[45]];
              else {
                wP(kk[-CP[80]] += kk[CP[45]] * CP[30], kk[CP[31]] |= kk[-CP[80]] << kk[CP[22]], kk[CP[22]] += (kk[-CP[80]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[CP[9]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[CP[22]] -= CP[3])
                } while (kk[CP[22]] > CP[24]);
                kk[-CP[80]] = -CP[0]
              } return kk[-CP[80]] > -CP[0] && kk[CP[9]].push((kk[CP[31]] | kk[-CP[80]] << kk[CP[22]]) & CP[10]), SP(kk[CP[9]])
        }

        function Yk(...kk) {
          return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = Vk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
        }

        function dk(...kk) {
          function ek(...kk) {
            return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
              for (wP(kk[CP[11]] = CP[0], kk[-CP[59]] = 'Hs{KZcTdMYGXRNJSkuvt+er_gE@*9$4,qAp)mBhwF2}"o3/^65`7nOPL?.#x(|&UI:l%Q=!Dyz0b1aj;C>[fiW8V<]~', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[13]] = kk[CP[1]].length, kk[-CP[70]] = [], kk[-CP[53]] = CP[2], kk[CP[22]] = CP[2], kk[CP[6]] = -CP[0]), kk[CP[81]] = CP[2]; kk[CP[81]] < kk[CP[13]]; kk[CP[81]]++)
                if (kk[CP[29]] = kk[-CP[59]].indexOf(kk[CP[1]][kk[CP[81]]]), kk[CP[29]] !== -CP[0])
                  if (kk[CP[6]] < CP[2]) kk[CP[6]] = kk[CP[29]];
                  else {
                    wP(kk[CP[6]] += kk[CP[29]] * CP[30], kk[-CP[53]] |= kk[CP[6]] << kk[CP[22]], kk[CP[22]] += (kk[CP[6]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                    do {
                      wP(kk[-CP[70]].push(kk[-CP[53]] & CP[10]), kk[-CP[53]] >>= CP[3], kk[CP[22]] -= CP[3])
                    } while (kk[CP[22]] > CP[24]);
                    kk[CP[6]] = -CP[0]
                  } return kk[CP[6]] > -CP[0] && kk[-CP[70]].push((kk[-CP[53]] | kk[CP[6]] << kk[CP[22]]) & CP[10]), SP(kk[-CP[70]])
            }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
          }
          kk[CP[11]] = CP[2],
            function(...kk) {
              function ek(...kk) {
                for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = [], kk[-CP[44]] = CP[2], kk[CP[83]] = kk[CP[2]].length, kk[CP[49]] = CP[18], kk[CP[55]] = CP[18]); kk[-CP[44]] < kk[CP[83]];) wP(kk[CP[49]] = kk[CP[2]].charCodeAt(kk[-CP[44]]++), kk[CP[49]] >= CP[86] && kk[CP[49]] <= 56319 && kk[-CP[44]] < kk[CP[83]] ? (kk[CP[55]] = kk[CP[2]].charCodeAt(kk[-CP[44]]++), (64512 & kk[CP[55]]) == CP[87] ? kk[CP[0]].push(((kk[CP[49]] & CP[84]) << CP[5]) + (kk[CP[55]] & CP[84]) + CP[85]) : (kk[CP[0]].push(kk[CP[49]]), kk[-CP[44]]--)) : kk[CP[0]].push(kk[CP[49]]));
                return kk[CP[0]]
              }

              function Ck(...kk) {
                if (kk[CP[11]] = CP[0], kk[CP[2]] >= CP[86] && kk[CP[2]] <= 57343) {
                  function ek(...kk) {
                    for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = 'f[u5!Ls`T(VK)|0.3eJykjz4*IgYaq$vwRH6>ZcGtF+biQ,nMU_;Ox~dr7%Wh]E?mPD9lCB#1{@2<}o^X8p/:"&A=NS', kk[CP[12]] = "" + (kk[CP[2]] || ""), kk[-CP[7]] = kk[CP[12]].length, kk[-CP[89]] = [], kk[CP[58]] = CP[2], kk[CP[8]] = CP[2], kk[CP[24]] = -CP[0]), kk[CP[88]] = CP[2]; kk[CP[88]] < kk[-CP[7]]; kk[CP[88]]++)
                      if (kk[CP[45]] = kk[CP[0]].indexOf(kk[CP[12]][kk[CP[88]]]), kk[CP[45]] !== -CP[0])
                        if (kk[CP[24]] < CP[2]) kk[CP[24]] = kk[CP[45]];
                        else {
                          wP(kk[CP[24]] += kk[CP[45]] * CP[30], kk[CP[58]] |= kk[CP[24]] << kk[CP[8]], kk[CP[8]] += (kk[CP[24]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                          do {
                            wP(kk[-CP[89]].push(kk[CP[58]] & CP[10]), kk[CP[58]] >>= CP[3], kk[CP[8]] -= CP[3])
                          } while (kk[CP[8]] > CP[24]);
                          kk[CP[24]] = -CP[0]
                        } return kk[CP[24]] > -CP[0] && kk[-CP[89]].push((kk[CP[58]] | kk[CP[24]] << kk[CP[8]]) & CP[10]), SP(kk[-CP[89]])
                  }

                  function Ck(...kk) {
                    return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = ek(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
                  }
                  throw Error(Ck(CP[53]) + Ck(114) + Ck(115) + kk[CP[2]].toString(16).toUpperCase() + (Ck(116) + Ck(117) + Ck(118) + CP[31]))
                }
              }

              function Xk(...ek) {
                return ek[CP[11]] = CP[1], kk[CP[0]](ek[CP[2]] >> ek[CP[0]] & CP[21] | CP[90])
              }

              function Sk(...ek) {
                return ek[CP[11]] = CP[0], (4294967168 & ek[CP[2]]) == CP[2] ? kk[CP[0]](ek[CP[2]]) : (ek[CP[14]] = "", (4294965248 & ek[CP[2]]) == CP[2] ? ek[CP[14]] = kk[CP[0]](ek[CP[2]] >> CP[22] & CP[91] | CP[96]) : (4294901760 & ek[CP[2]]) == CP[2] ? wP(Ck(ek[CP[2]]), ek[CP[14]] = kk[CP[0]](ek[CP[2]] >> CP[25] & CP[92] | CP[20]), ek[CP[14]] += Xk(ek[CP[2]], CP[22])) : (4292870144 & ek[CP[2]]) == CP[2] && wP(ek[CP[14]] = kk[CP[0]](ek[CP[2]] >> CP[93] & CP[24] | CP[104]), ek[CP[14]] += Xk(ek[CP[2]], CP[25]), ek[CP[14]] += Xk(ek[CP[2]], CP[22])), ek[CP[14]] += kk[CP[0]](ek[CP[2]] & CP[21] | CP[90]), ek[CP[14]])
              }

              function Tk(...ek) {
                if (ek[CP[11]] = CP[2], kk[CP[12]] >= kk[-CP[100]]) throw Error(Yk(119));
                if (wP(ek[CP[12]] = kk[CP[49]][kk[CP[12]]] & CP[10], kk[CP[12]]++), (ek[CP[12]] & CP[96]) == CP[90]) return ek[CP[12]] & CP[21];
                throw Error(function(...kk) {
                  return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(kk) {
                    var ek, Ck, Xk, Sk, Tk, wk, ik;
                    for (wP(ek = "" + (kk || ""), Ck = ek.length, Xk = [], Sk = CP[2], Tk = CP[2], wk = -CP[0]), ik = CP[2]; ik < Ck; ik++) {
                      var Gk = ';*u,v]C<WhBJ>/4DIj3|nc7iwL(_Hp)m}PQ$0VYls~G.b9ZOkzF+5`g8a1Sq!U:"&A2RE?#@M[={roXx^T%tNfeKy6d'.indexOf(ek[ik]);
                      if (Gk !== -CP[0])
                        if (wk < CP[2]) wk = Gk;
                        else {
                          wP(wk += Gk * CP[30], Sk |= wk << Tk, Tk += (wk & CP[33]) > CP[17] ? CP[34] : CP[35]);
                          do {
                            wP(Xk.push(Sk & CP[10]), Sk >>= CP[3], Tk -= CP[3])
                          } while (Tk > CP[24]);
                          wk = -CP[0]
                        }
                    }
                    return wk > -CP[0] && Xk.push((Sk | wk << Tk) & CP[10]), SP(Xk)
                  }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
                }(120))
              }

              function wk(...ek) {
                if (ek[CP[11]] = CP[2], wP(ek[CP[13]] = CP[18], ek[CP[9]] = CP[18], ek[CP[31]] = CP[18], ek[CP[4]] = CP[18], ek[CP[6]] = CP[18]), kk[CP[12]] > kk[-CP[100]]) {
                  function Xk(...kk) {
                    for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = 'vBflLDtZTQP*r"^.%b9x/[=3cn]y!+K#}NUF)RA6X8@|&o7sq:G,eE_H1$kIJujzYaWmM`0g4(2Cw<i{;hVOS5p>?~d', kk[-CP[20]] = "" + (kk[CP[2]] || ""), kk[-CP[101]] = kk[-CP[20]].length, kk[CP[103]] = [], kk[-CP[102]] = CP[2], kk[CP[22]] = CP[2], kk[CP[6]] = -CP[0]), kk[CP[3]] = CP[2]; kk[CP[3]] < kk[-CP[101]]; kk[CP[3]]++)
                      if (kk[CP[45]] = kk[CP[14]].indexOf(kk[-CP[20]][kk[CP[3]]]), kk[CP[45]] !== -CP[0])
                        if (kk[CP[6]] < CP[2]) kk[CP[6]] = kk[CP[45]];
                        else {
                          wP(kk[CP[6]] += kk[CP[45]] * CP[30], kk[-CP[102]] |= kk[CP[6]] << kk[CP[22]], kk[CP[22]] += (kk[CP[6]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                          do {
                            wP(kk[CP[103]].push(kk[-CP[102]] & CP[10]), kk[-CP[102]] >>= CP[3], kk[CP[22]] -= CP[3])
                          } while (kk[CP[22]] > CP[24]);
                          kk[CP[6]] = -CP[0]
                        } return kk[CP[6]] > -CP[0] && kk[CP[103]].push((kk[-CP[102]] | kk[CP[6]] << kk[CP[22]]) & CP[10]), SP(kk[CP[103]])
                  }

                  function Sk(...kk) {
                    return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = Xk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
                  }
                  throw Error(Sk(CP[78]))
                }
                if (kk[CP[12]] == kk[-CP[100]]) return CP[107];
                if (wP(ek[CP[13]] = kk[CP[49]][kk[CP[12]]] & CP[10], kk[CP[12]]++), (ek[CP[13]] & CP[90]) == CP[2]) return ek[CP[13]];
                if ((ek[CP[13]] & CP[20]) == CP[96]) {
                  if (wP(ek[CP[9]] = Tk(), ek[CP[6]] = (ek[CP[13]] & CP[91]) << CP[22] | ek[CP[9]]), ek[CP[6]] >= CP[90]) return ek[CP[6]];
                  throw Error(Yk(122))
                }
                if ((ek[CP[13]] & CP[104]) == CP[20]) {
                  if (wP(ek[CP[9]] = Tk(), ek[CP[31]] = Tk(), ek[CP[6]] = (ek[CP[13]] & CP[92]) << CP[25] | ek[CP[9]] << CP[22] | ek[CP[31]]), ek[CP[6]] >= 2048) return Ck(ek[CP[6]]), ek[CP[6]];
                  {
                    function wk(...kk) {
                      for (wP(kk[CP[11]] = CP[0], kk[CP[14]] = 'KHrtUTC,b6i]&>?0k~4B_q)5#wZ;}gJFD1o+xeG[cvMzp|nQPL3"WXdyRj.saAlY/uh27$N`@{!S89*:f^=<(ImEV%O', kk[-CP[105]] = "" + (kk[CP[2]] || ""), kk[-CP[106]] = kk[-CP[105]].length, kk[CP[21]] = [], kk[CP[31]] = CP[2], kk[CP[8]] = CP[2], kk[CP[6]] = -CP[0]), kk[CP[57]] = CP[2]; kk[CP[57]] < kk[-CP[106]]; kk[CP[57]]++)
                        if (kk[CP[29]] = kk[CP[14]].indexOf(kk[-CP[105]][kk[CP[57]]]), kk[CP[29]] !== -CP[0])
                          if (kk[CP[6]] < CP[2]) kk[CP[6]] = kk[CP[29]];
                          else {
                            wP(kk[CP[6]] += kk[CP[29]] * CP[30], kk[CP[31]] |= kk[CP[6]] << kk[CP[8]], kk[CP[8]] += (kk[CP[6]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                            do {
                              wP(kk[CP[21]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[CP[8]] -= CP[3])
                            } while (kk[CP[8]] > CP[24]);
                            kk[CP[6]] = -CP[0]
                          } return kk[CP[6]] > -CP[0] && kk[CP[21]].push((kk[CP[31]] | kk[CP[6]] << kk[CP[8]]) & CP[10]), SP(kk[CP[21]])
                    }

                    function ik(...kk) {
                      return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = wk(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
                    }
                    throw Error(ik(123))
                  }
                }
                if ((248 & ek[CP[13]]) == CP[104] && (wP(ek[CP[9]] = Tk(), ek[CP[31]] = Tk(), ek[CP[4]] = Tk(), ek[CP[6]] = (ek[CP[13]] & CP[24]) << CP[93] | ek[CP[9]] << CP[25] | ek[CP[31]] << CP[22] | ek[CP[4]]), ek[CP[6]] >= CP[85] && ek[CP[6]] <= 1114111)) return ek[CP[6]];
                throw Error(function(...kk) {
                  return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
                    for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = 'L*AmBZOfSro)9u}`8t%NqHh0WUIX7[jM{^QlF_s>6KP.Rv@#p|=kE/iy&31G"Dw+],$2C5x<Jdn(Ve4gY:a?T;bc~z!', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[-CP[98]] = kk[CP[1]].length, kk[CP[9]] = [], kk[CP[55]] = CP[2], kk[CP[22]] = CP[2], kk[CP[24]] = -CP[0]), kk[CP[97]] = CP[2]; kk[CP[97]] < kk[-CP[98]]; kk[CP[97]]++)
                      if (kk[CP[99]] = kk[CP[0]].indexOf(kk[CP[1]][kk[CP[97]]]), kk[CP[99]] !== -CP[0])
                        if (kk[CP[24]] < CP[2]) kk[CP[24]] = kk[CP[99]];
                        else {
                          wP(kk[CP[24]] += kk[CP[99]] * CP[30], kk[CP[55]] |= kk[CP[24]] << kk[CP[22]], kk[CP[22]] += (kk[CP[24]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                          do {
                            wP(kk[CP[9]].push(kk[CP[55]] & CP[10]), kk[CP[55]] >>= CP[3], kk[CP[22]] -= CP[3])
                          } while (kk[CP[22]] > CP[24]);
                          kk[CP[24]] = -CP[0]
                        } return kk[CP[24]] > -CP[0] && kk[CP[9]].push((kk[CP[55]] | kk[CP[24]] << kk[CP[22]]) & CP[10]), SP(kk[CP[9]])
                  }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
                }(124))
              }
              kk[CP[11]] = CP[0], kk[CP[0]] = String.fromCharCode, wP(kk[CP[49]] = CP[18], kk[-CP[100]] = CP[18], kk[CP[12]] = CP[18]), wP(kk[CP[2]].version = function(...kk) {
                return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
                  for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = '>UF"w{6vLl1un`Z#_KA%Jt~GBT$*YbCcPIOH5/qS!9hERf]ke,)|^g7;<iV:r2X}pm3?W[syjd4&Q0D.8=+(xao@MNz', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[13]] = kk[CP[1]].length, kk[CP[5]] = [], kk[CP[55]] = CP[2], kk[CP[22]] = CP[2], kk[-CP[27]] = -CP[0]), kk[CP[57]] = CP[2]; kk[CP[57]] < kk[CP[13]]; kk[CP[57]]++)
                    if (kk[-CP[82]] = kk[CP[0]].indexOf(kk[CP[1]][kk[CP[57]]]), kk[-CP[82]] !== -CP[0])
                      if (kk[-CP[27]] < CP[2]) kk[-CP[27]] = kk[-CP[82]];
                      else {
                        wP(kk[-CP[27]] += kk[-CP[82]] * CP[30], kk[CP[55]] |= kk[-CP[27]] << kk[CP[22]], kk[CP[22]] += (kk[-CP[27]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                        do {
                          wP(kk[CP[5]].push(kk[CP[55]] & CP[10]), kk[CP[55]] >>= CP[3], kk[CP[22]] -= CP[3])
                        } while (kk[CP[22]] > CP[24]);
                        kk[-CP[27]] = -CP[0]
                      } return kk[-CP[27]] > -CP[0] && kk[CP[5]].push((kk[CP[55]] | kk[-CP[27]] << kk[CP[22]]) & CP[10]), SP(kk[CP[5]])
                }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
              }(CP[98]), kk[CP[2]].encode = function(...kk) {
                for (wP(kk[CP[11]] = CP[0], kk[-CP[94]] = ek(kk[CP[2]]), kk[CP[1]] = kk[-CP[94]].length, kk[CP[4]] = -CP[0], kk[-CP[95]] = CP[18], kk[CP[31]] = ""); ++kk[CP[4]] < kk[CP[1]];) wP(kk[-CP[95]] = kk[-CP[94]][kk[CP[4]]], kk[CP[31]] += Sk(kk[-CP[95]]));
                return kk[CP[31]]
              }, kk[CP[2]].decode = function(...Ck) {
                for (wP(Ck[CP[11]] = CP[0], kk[CP[49]] = ek(Ck[CP[2]]), kk[-CP[100]] = kk[CP[49]].length, kk[CP[12]] = CP[2], Ck[CP[69]] = [], Ck[CP[1]] = CP[18]);
                  (Ck[CP[1]] = wk()) !== CP[107];) Ck[CP[69]].push(Ck[CP[1]]);
                return function(...ek) {
                  for (wP(ek[CP[11]] = CP[0], ek[CP[14]] = ek[CP[2]].length, ek[CP[1]] = -CP[0], ek[CP[13]] = CP[18], ek[CP[9]] = ""); ++ek[CP[1]] < ek[CP[14]];) ek[CP[13]] = ek[CP[2]][ek[CP[1]]], ek[CP[13]] > 65535 && wP(ek[CP[13]] -= CP[85], ek[CP[9]] += kk[CP[0]](ek[CP[13]] >>> CP[5] & CP[84] | CP[86]), ek[CP[13]] = CP[87] | ek[CP[13]] & CP[84]), ek[CP[9]] += kk[CP[0]](ek[CP[13]]);
                  return ek[CP[9]]
                }(Ck[CP[69]])
              })
            }(typeof exports === ek(126) + ek(CP[108]) ? this.utf8 = {} : exports)
        }
        throw Yk(112) in oP && dk(), wP(console[Yk(CP[90])](Ck), Xk[Yk(129)](Ck, {
          [Yk(130) + Yk(131)](...kk) {
            function ek(...kk) {
              return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = function(...kk) {
                for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = '`"x^+@wk[YAzLj~3.r}EIfd/v&9m{%G>!V5nceHM]2sJPut6UT8Ny)1QKl_Ba4g;|RqCb:SZ(#DXo<ip70OF$h,W*?=', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[4]] = kk[CP[1]].length, kk[-CP[68]] = [], kk[CP[110]] = CP[2], kk[CP[8]] = CP[2], kk[CP[24]] = -CP[0]), kk[-CP[109]] = CP[2]; kk[-CP[109]] < kk[CP[4]]; kk[-CP[109]]++)
                  if (kk[CP[45]] = kk[CP[0]].indexOf(kk[CP[1]][kk[-CP[109]]]), kk[CP[45]] !== -CP[0])
                    if (kk[CP[24]] < CP[2]) kk[CP[24]] = kk[CP[45]];
                    else {
                      wP(kk[CP[24]] += kk[CP[45]] * CP[30], kk[CP[110]] |= kk[CP[24]] << kk[CP[8]], kk[CP[8]] += (kk[CP[24]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                      do {
                        wP(kk[-CP[68]].push(kk[CP[110]] & CP[10]), kk[CP[110]] >>= CP[3], kk[CP[8]] -= CP[3])
                      } while (kk[CP[8]] > CP[24]);
                      kk[CP[24]] = -CP[0]
                    } return kk[CP[24]] > -CP[0] && kk[-CP[68]].push((kk[CP[110]] | kk[CP[24]] << kk[CP[8]]) & CP[10]), SP(kk[-CP[68]])
              }(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
            }
            return eP = [kk, {}], TP(Yk(132), ek(133) + ek(134), ek(135) + ek(CP[65]))[ek(137) + ek(CP[69])]
          }
        })), kP
      }
      const Sk = jQ(9, kk[CP[0]]),
        Tk = MK[CP[111]][ek(CP[63])](CP[49]);
      return Tk[ek(CP[101]) + ek(141) + "E"](9), MK[CP[111]].concat([Tk, Sk])
    }, tJ = (...kk) => {
      kk[CP[11]] = CP[0];
      const ek = kJ(kk[CP[2]]);
      if (ek[XP(142) + XP(143)]) {
        function Ck(...kk) {
          for (wP(kk[CP[11]] = CP[0], kk[CP[0]] = '5HNchAz<&M*Q{%vdn]p)Bb?oZGIfe#L0y@_rs9a64`VKmjgUC~8k>;DW,w(=1ux3R$2XT!:."O}^[/lYiJPt+qS7|EF', kk[CP[1]] = "" + (kk[CP[2]] || ""), kk[CP[13]] = kk[CP[1]].length, kk[CP[49]] = [], kk[CP[31]] = CP[2], kk[CP[8]] = CP[2], kk[CP[95]] = -CP[0]), kk[CP[57]] = CP[2]; kk[CP[57]] < kk[CP[13]]; kk[CP[57]]++)
            if (kk[CP[45]] = kk[CP[0]].indexOf(kk[CP[1]][kk[CP[57]]]), kk[CP[45]] !== -CP[0])
              if (kk[CP[95]] < CP[2]) kk[CP[95]] = kk[CP[45]];
              else {
                wP(kk[CP[95]] += kk[CP[45]] * CP[30], kk[CP[31]] |= kk[CP[95]] << kk[CP[8]], kk[CP[8]] += (kk[CP[95]] & CP[33]) > CP[17] ? CP[34] : CP[35]);
                do {
                  wP(kk[CP[49]].push(kk[CP[31]] & CP[10]), kk[CP[31]] >>= CP[3], kk[CP[8]] -= CP[3])
                } while (kk[CP[8]] > CP[24]);
                kk[CP[95]] = -CP[0]
              } return kk[CP[95]] > -CP[0] && kk[CP[49]].push((kk[CP[31]] | kk[CP[95]] << kk[CP[8]]) & CP[10]), SP(kk[CP[49]])
        }

        function Xk(...kk) {
          return kk[CP[11]] = CP[0], typeof WJ[kk[CP[2]]] === CP[16] ? WJ[kk[CP[2]]] = Ck(HJ[kk[CP[2]]]) : WJ[kk[CP[2]]]
        }
        return function(kk) {
          var ek, Ck, Xk, Sk, Tk;
          const wk = null === (ek = kk.meta) || void 0 === ek ? void 0 : ek.formatVersion;
          if (!(0, FQ.i)(wk)) throw new Error(`Unsupported recording format version: ${wk}`);
          if (!Array.isArray(kk.initialChunks) || !Array.isArray(kk.ticks)) throw new Error("Recording is missing initialChunks or ticks");
          for (const Gk of kk.ticks)
            if (!Array.isArray(Gk.structuralEvents) || !Array.isArray(Gk.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
          const ik = {
            ...kk.meta
          };
          return ik.formatVersion = 9, (0, de.L)(ik.variation) && delete ik.variation, {
            meta: ik,
            initialChunks: kk.initialChunks.map((kk => {
              var ek;
              return {
                chunkPos: kk.chunkPos,
                rle: xJ(kk.rle),
                sharedBlockData: null !== (ek = UJ("sharedBlockData", kk.sharedBlockData)) && void 0 !== ek ? ek : []
              }
            })),
            ticks: kk.ticks.map(sJ),
            editState: {
              cameraKeyframes: null !== (Ck = null === (Xk = kk.editState) || void 0 === Xk ? void 0 : Xk.cameraKeyframes) && void 0 !== Ck ? Ck : [],
              playbackMark: null !== (Sk = null === (Tk = kk.editState) || void 0 === Tk ? void 0 : Tk.playbackMark) && void 0 !== Sk ? Sk : null
            }
          }
        }(bQ(ek[CP[112]])[XP(144)](ek[Xk(145) + Xk(146)]))
      }
      throw new GJ(ek[CP[112]])
    });
    var iP = Ck(852);
    const GP = {
      description: "Bloxd Replay",
      accept: {
        [bK.f]: bK.e
      }
    };

    function VP() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, iP.d)()
    }

    function YP(kk) {
      return kk instanceof DOMException && "AbortError" === kk.name
    }
    async function dP(kk) {
      if (kk && await async function(kk) {
          const ek = {
            mode: "readwrite"
          };
          return "granted" === await kk.queryPermission(ek) || "granted" === await kk.requestPermission(ek)
        }(kk)) return kk;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, bK.k)(),
          types: [GP]
        })
      } catch (ek) {
        if (YP(ek)) return null;
        throw ek
      }
    }
    async function uP(kk, ek) {
      const Ck = await kk.createWritable();
      await Ck.write(new Blob([ek], {
        type: bK.f
      })), await Ck.close()
    }
    var KP = Ck(10969);
    let QP = !1;
    async function JP(kk, ek) {
      var Ck, Xk;
      const {
        files: Sk
      } = ek, Tk = Sk.replayKey();
      if (null === Tk) return "none";
      if (QP) throw new Error(KP.d.saveBusy.text);
      const wk = null !== (Ck = null === (Xk = Sk.saveRefusal) || void 0 === Xk ? void 0 : Xk.call(Sk)) && void 0 !== Ck ? Ck : null;
      if (null !== wk) throw new Error(wk);
      if (!ek.pickerSupported() && !ek.downloadSupported()) throw new Error(KP.d.appCantSave.text);
      QP = !0;
      try {
        return await async function(kk, ek, Ck) {
          const {
            files: Xk
          } = ek, Sk = () => Xk.replayKey() === Ck, Tk = (kk, ek) => {
            Sk() && Xk.markSaved(kk, ek)
          };
          let wk = null;
          if (ek.pickerSupported()) {
            try {
              if (wk = await ek.chooseFile(kk ? null : Xk.fileHandle()), null === wk) return "ik"
            } catch (Gk) {
              ek.onFallback(Gk)
            }
            if (!Sk()) throw new Error(KP.d.saveClosed.text)
          }
          const ik = await Xk.encode();
          if (null === ik) {
            if (null !== wk) throw new Error(KP.d.saveClosed.text);
            return "none"
          }
          if (null !== wk) try {
            return await ek.write(wk, ik), Tk(wk), "written"
          } catch (Gk) {
            ek.onFallback(Gk)
          }
          return Tk(null, ek.download(ik)), "downloaded"
        }(kk, ek, Tk)
      } finally {
        QP = !1
      }
    }
    var PP = Ck(43378),
      xP = Ck(10965),
      cP = Ck(11010),
      AP = Ck(43386);
    const yP = [{
        label: "Linear",
        easing: AP.p
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: AP.i
      }, {
        label: "Ease Out",
        easing: AP.l
      }, {
        label: "Ease In Out",
        easing: AP.e
      }],
      UP = 200,
      RP = 150;

    function lP(kk) {
      const ek = kk => Number(kk.toFixed(3)).toString();
      return `cubic-bezier(${ek(kk[0])}, ${ek(kk[1])}, ${ek(kk[2])}, ${ek(kk[3])})`
    }

    function pP(kk, ek) {
      return {
        cx: 25 + kk * RP,
        cy: 25 + (1 - ek) * RP
      }
    }

    function nP(kk, ek, Ck) {
      const Xk = kk - Ck.left,
        Sk = ek - Ck.top;
      return {
        x: Wk.e.clamp((Xk - 25) / RP, 0, 1),
        y: Wk.e.clamp(1 - (Sk - 25) / RP, -1, 2)
      }
    }

    function fP(kk, ek, Ck, Xk, Sk) {
      return {
        x: (0, AP.t)(kk, Ck, Sk),
        y: (0, AP.t)(ek, Xk, Sk)
      }
    }
    const ZP = (0, Tk.memo)((function(kk) {
        let {
          value: ek,
          onChange: Ck
        } = kk;
        const Xk = (0, Tk.useRef)(null),
          Sk = (0, Tk.useRef)(null),
          [wk, ik] = (0, Tk.useState)(null),
          Gk = (0, Tk.useCallback)((() => {
            const kk = Xk.current;
            if (!kk) return;
            const Ck = kk.getContext("2d");
            if (!Ck) return;
            const Sk = window.devicePixelRatio || 1;
            kk.width = UP * Sk, kk.height = UP * Sk, Ck.setTransform(Sk, 0, 0, Sk, 0, 0), Ck.clearRect(0, 0, UP, UP), Ck.fillStyle = "rgba(38, 52, 93, 0.85)", Ck.fillRect(0, 0, UP, UP), Ck.beginPath();
            const Tk = pP(0, 0),
              ik = pP(1, 1);
            Ck.moveTo(Tk.cx, Tk.cy), Ck.lineTo(ik.cx, ik.cy), Ck.strokeStyle = "rgba(164, 164, 164, 0.35)", Ck.setLineDash([3, 3]), Ck.stroke(), Ck.setLineDash([]);
            const [Gk, Vk, Yk, dk] = ek, uk = pP(Gk, Vk), Kk = pP(Yk, dk);
            Ck.strokeStyle = "rgba(252, 211, 115, 0.55)", Ck.lineWidth = 1.5, Ck.beginPath(), Ck.moveTo(Tk.cx, Tk.cy), Ck.lineTo(uk.cx, uk.cy), Ck.moveTo(ik.cx, ik.cy), Ck.lineTo(Kk.cx, Kk.cy), Ck.stroke(), Ck.strokeStyle = "#fcd373", Ck.lineWidth = 2, Ck.beginPath();
            for (let ek = 0; ek <= 50; ek++) {
              const kk = fP(Gk, Vk, Yk, dk, ek / 50),
                Xk = pP(kk.x, kk.y);
              0 === ek ? Ck.moveTo(Xk.cx, Xk.cy) : Ck.lineTo(Xk.cx, Xk.cy)
            }
            Ck.stroke();
            const Qk = (kk, ek, Xk) => {
              Ck.beginPath(), Ck.arc(kk, ek, Xk ? 6 : 5, 0, 2 * Math.PI), Ck.fillStyle = Xk ? "#ffb914" : "#fcd373", Ck.fill(), Ck.strokeStyle = "#1a1f2e", Ck.lineWidth = 1.5, Ck.stroke()
            };
            Qk(uk.cx, uk.cy, "p1" === wk), Qk(Kk.cx, Kk.cy, "p2" === wk)
          }), [wk, ek]);
        (0, Tk.useEffect)((() => {
          Gk()
        }), [Gk]);
        const Vk = (0, Tk.useCallback)(((kk, Tk) => {
            const wk = Xk.current,
              ik = Sk.current;
            if (!wk || !ik) return;
            const Gk = wk.getBoundingClientRect(),
              {
                x: Vk,
                y: Yk
              } = nP(kk, Tk, Gk);
            Ck("p1" === ik ? [Vk, Yk, ek[2], ek[3]] : [ek[0], ek[1], Vk, Yk])
          }), [Ck, ek]),
          Yk = (0, Tk.useCallback)((kk => {
            const Ck = Xk.current;
            if (!Ck) return;
            const Tk = Ck.getBoundingClientRect();
            let {
              x: wk,
              y: Gk
            } = nP(kk.clientX, kk.clientY, Tk);
            wk = Wk.e.clamp(wk, 0, 1), Gk = Wk.e.clamp(Gk, 0, 1);
            const [Yk, dk, uk, Kk] = ek.map((kk => Wk.e.clamp(kk, 0, 1))), Qk = Math.hypot(wk - Yk, Gk - dk), Jk = Math.hypot(wk - uk, Gk - Kk), Pk = Qk <= Jk ? "p1" : "p2";
            ("p1" === Pk ? Qk : Jk) > .12 || (Sk.current = Pk, ik(Pk), Ck.setPointerCapture(kk.pointerId), Vk(kk.clientX, kk.clientY))
          }), [Vk, ek]),
          uk = (0, Tk.useCallback)((kk => {
            Sk.current && Vk(kk.clientX, kk.clientY)
          }), [Vk]),
          Kk = (0, Tk.useCallback)((kk => {
            Sk.current = null, ik(null), kk.currentTarget.hasPointerCapture(kk.pointerId) && kk.currentTarget.releasePointerCapture(kk.pointerId)
          }), []);
        return (0, dk.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, dk.jsx)("canvas", {
            ref: Xk,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: UP,
              height: UP
            },
            onPointerDown: Yk,
            onPointerMove: uk,
            onPointerUp: Kk,
            onPointerCancel: Kk
          }), (0, dk.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: lP(ek)
          })]
        })
      })),
      aP = 12;

    function qP(kk) {
      return {
        left: kk.left + kk.width / 2,
        top: kk.top - 8
      }
    }

    function bP(kk, ek) {
      const [Ck, Xk] = (0, Tk.useState)(null);
      return (0, Tk.useLayoutEffect)((() => {
        const Ck = kk.current;
        if (!Ck) return;
        const {
          width: Sk,
          height: Tk
        } = Ck.getBoundingClientRect();
        Xk(function(kk, ek, Ck) {
          const Xk = window.innerWidth,
            Sk = window.innerHeight,
            Tk = ek / 2;
          let wk = kk.left + kk.width / 2;
          wk = Math.max(aP + Tk, Math.min(wk, Xk - aP - Tk));
          const ik = kk.top - 8 - aP,
            Gk = Sk - kk.bottom - 8 - aP,
            Vk = ik < Ck && Gk >= ik;
          let Yk;
          Vk ? (Yk = kk.bottom + 8, Yk + Ck > Sk - aP && (Yk = Sk - aP - Ck), Yk = Math.max(aP, Yk)) : (Yk = kk.top - 8, Yk - Ck < aP && (Yk = aP + Ck));
          return {
            left: wk,
            top: Yk,
            placeBelow: Vk
          }
        }(ek, Sk, Tk))
      }), [ek, kk]), Ck
    }

    function rP(kk, ek, Ck) {
      (0, Tk.useEffect)((() => (0, MV.b)("pointerdown", (Xk => {
        var Sk, Tk;
        const wk = Xk.target;
        wk instanceof Node && (null !== (Sk = kk.current) && void 0 !== Sk && Sk.contains(wk) || null !== Ck && void 0 !== Ck && null !== (Tk = Ck.current) && void 0 !== Tk && Tk.contains(wk) || (0, GC.m)(wk) || ek())
      }))), [Ck, ek, kk])
    }

    function MP(kk) {
      let {
        label: ek,
        value: Ck,
        onChange: Xk
      } = kk;
      return (0, dk.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, dk.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: ek
        }), (0, dk.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((kk, ek) => (0, dk.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, dk.jsx)("span", {
              children: kk
            }), (0, dk.jsx)("input", {
              type: "number",
              step: "any",
              value: Ck[ek],
              onChange: kk => {
                const Sk = Number.parseFloat(kk.target.value);
                if (Number.isNaN(Sk)) return;
                const Tk = [Ck[0], Ck[1], Ck[2]];
                Tk[ek] = Sk, Xk(Tk)
              }
            })]
          }, kk)))
        })]
      })
    }
    const jP = (0, Tk.memo)((function(kk) {
        var ek, Ck, Xk;
        let {
          keyframe: Sk,
          anchor: wk,
          hasOutgoingSegment: Gk,
          onClose: Vk,
          onApply: Yk,
          onDelete: uk,
          onUseCurrentCamera: Kk
        } = kk;
        const Qk = (0, Tk.useRef)(null),
          Jk = bP(Qk, wk.rect),
          [Pk, xk] = (0, Tk.useState)((() => [Sk.position[0], Sk.position[1], Sk.position[2]])),
          [ck, Ak] = (0, Tk.useState)((() => [Sk.direction[0], Sk.direction[1], Sk.direction[2]])),
          [yk, Uk] = (0, Tk.useState)((() => Sk.easing));
        (0, Tk.useEffect)((() => {
          xk([Sk.position[0], Sk.position[1], Sk.position[2]]), Ak([Sk.direction[0], Sk.direction[1], Sk.direction[2]]), Uk(Sk.easing)
        }), [Sk]), rP(Qk, Vk);
        const Rk = (0, Tk.useCallback)((() => {
            Yk({
              pd: Sk.pd,
              position: Pk,
              direction: ck,
              easing: yk
            }), Vk()
          }), [ck, yk, Sk.pd, Yk, Vk, Pk]),
          lk = (0, Tk.useCallback)((() => {
            uk(Sk.pd), Vk()
          }), [Sk.pd, uk, Vk]),
          pk = (0, Tk.useCallback)((() => {
            const kk = Kk();
            kk && (xk([kk.position[0], kk.position[1], kk.position[2]]), Ak([kk.direction[0], kk.direction[1], kk.direction[2]]))
          }), [Kk]),
          nk = qP(wk.rect);
        return (0, dk.jsxs)(nS.e, {
          level: 3,
          ref: Qk,
          className: ik()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (ek = null === Jk || void 0 === Jk ? void 0 : Jk.placeBelow) && void 0 !== ek && ek,
            Positioned: null !== Jk
          }),
          style: {
            left: `${null!==(Ck=null===Jk||void 0===Jk?void 0:Jk.left)&&void 0!==Ck?Ck:nk.left}px`,
            top: `${null!==(Xk=null===Jk||void 0===Jk?void 0:Jk.top)&&void 0!==Xk?Xk:nk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: [(0, dk.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, dk.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, dk.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", wk.pd]
            })]
          }), (0, dk.jsx)(MP, {
            label: "Position",
            value: Pk,
            onChange: xk
          }), (0, dk.jsx)(MP, {
            label: "Direction",
            value: ck,
            onChange: Ak
          }), Gk && (0, dk.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, dk.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, dk.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: yP.map((kk => {
                const ek = (Ck = yk, Xk = kk.easing, Ck[0] === Xk[0] && Ck[1] === Xk[1] && Ck[2] === Xk[2] && Ck[3] === Xk[3]);
                var Ck, Xk;
                return (0, dk.jsx)(ZS._, {
                  className: ik()("ReplayKeyframePopoverPreset", {
                    Active: ek
                  }),
                  onClick: () => {
                    Uk(kk.easing)
                  },
                  children: kk.label
                }, kk.label)
              }))
            }), (0, dk.jsx)(ZP, {
              value: yk,
              onChange: Uk
            })]
          }), (0, dk.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, dk.jsx)(ZS.d, {
              className: "ReplayViewerCompactButton",
              onClick: pk,
              children: "Use current view"
            }), (0, dk.jsx)(ZS.i, {
              className: "ReplayViewerCompactButton",
              onClick: Rk,
              children: "Apply"
            }), (0, dk.jsx)(ZS.S, {
              className: "ReplayViewerCompactButton",
              onClick: lk,
              children: "Delete"
            })]
          })]
        })
      })),
      LP = (0, Tk.memo)((function(kk) {
        var ek, Ck, Xk;
        let {
          anchor: Sk,
          hasPlaybackMark: wk,
          onClose: Gk,
          onMark: Vk,
          onZoom: Yk,
          onCrop: uk,
          onDeleteKeyframes: Kk,
          onClearMark: Qk
        } = kk;
        const Jk = (0, Tk.useRef)(null),
          Pk = bP(Jk, Sk.rect),
          xk = qP(Sk.rect),
          ck = {
            startTick: Sk.startTick,
            endTick: Sk.endTick
          },
          Ak = Sk.endTick > Sk.startTick;
        return rP(Jk, Gk), (0, dk.jsx)(nS.e, {
          level: 3,
          ref: Jk,
          className: ik()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (ek = null === Pk || void 0 === Pk ? void 0 : Pk.placeBelow) && void 0 !== ek && ek,
            Positioned: null !== Pk
          }),
          style: {
            left: `${null!==(Ck=null===Pk||void 0===Pk?void 0:Pk.left)&&void 0!==Ck?Ck:xk.left}px`,
            top: `${null!==(Xk=null===Pk||void 0===Pk?void 0:Pk.top)&&void 0!==Xk?Xk:xk.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: (0, dk.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, dk.jsx)(ZS.i, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Vk(ck)
              },
              disabled: !Ak,
              children: (0, dk.jsx)("span", {
                children: " Play range "
              })
            }), (0, dk.jsx)(ZS.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Yk(ck)
              },
              children: (0, dk.jsx)("span", {
                children: " Zoom "
              })
            }), (0, dk.jsx)(ZS._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                uk(ck)
              },
              disabled: !Ak,
              children: (0, dk.jsx)("span", {
                children: " Crop "
              })
            }), (0, dk.jsx)(ZS._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Kk(ck)
              },
              children: (0, dk.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), wk && (0, dk.jsx)(ZS._, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                Qk()
              },
              children: (0, dk.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var zP = Ck(5670);

    function hP(kk) {
      kk.stopPropagation()
    }

    function DP(kk) {
      let {
        cluster: ek,
        sd: Ck,
        onSeek: Xk
      } = kk;
      const [Sk] = ek.markers, Tk = ek.markers.length, wk = ek.markers.every((kk => kk.tone === Sk.tone));
      return (0, dk.jsx)(gi.g, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, dk.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: ek.markers.map(((kk, ek) => (0, dk.jsxs)("div", {
            children: [(0, dk.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: (0, cP.o)(kk.pd, Ck)
            }), " ", kk.label]
          }, ek)))
        }),
        children: (0, dk.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": wk ? Sk.tone : "neutral",
          style: {
            left: `${ek.left}%`
          },
          onPointerDown: hP,
          onClick: () => {
            Xk(Sk.pd)
          },
          "aria-label": 1 === Tk ? Sk.label : `${Tk} moments, the first: ${Sk.label}`,
          children: 1 === Tk ? (0, dk.jsx)(Lk.c, {
            name: Sk.icon
          }) : Tk
        })
      })
    }
    const EP = (0, Tk.memo)((function(kk) {
        let {
          moments: ek,
          viewStart: Ck,
          viewEnd: Xk,
          sd: Sk,
          onSeekMoment: wk
        } = kk;
        const ik = (0, Tk.useRef)(null),
          [Gk, Vk] = (0, Tk.useState)({
            track: 0,
            marker: 0
          });
        (0, Tk.useEffect)((() => {
          const kk = ik.current,
            ek = () => {
              Vk({
                track: kk.clientWidth,
                marker: parseFloat(getComputedStyle(kk).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            Ck = new ResizeObserver(ek);
          Ck.observe(kk), window.addEventListener("resize", ek);
          const Xk = window.matchMedia("(pointer: coarse)");
          return Xk.addEventListener("change", ek), () => {
            Ck.disconnect(), window.removeEventListener("resize", ek), Xk.removeEventListener("change", ek)
          }
        }), []);
        const Yk = (0, Tk.useMemo)((() => Gk.track > 0 ? function(kk, ek, Ck, Xk, Sk) {
          const Tk = [];
          for (const wk of kk) {
            const kk = (0, cP.H)(wk.pd, ek, Ck),
              ik = Tk[Tk.length - 1];
            void 0 !== ik && (kk - ik.left) / 100 * Xk < Sk ? ik.markers.push(wk) : Tk.push({
              left: kk,
              markers: [wk]
            })
          }
          return Tk.flatMap((kk => {
            const Xk = kk.markers.filter((kk => kk.pd >= ek)),
              Sk = 0 === Xk.length ? -1 : (0, cP.H)(Xk[0].pd, ek, Ck);
            return Sk >= 0 && Sk <= 100 ? [{
              left: Sk,
              markers: Xk
            }] : []
          }))
        }(ek.markers, Ck, Xk, Gk.track, Gk.marker) : []), [ek.markers, Xk, Ck, Gk]);
        return (0, dk.jsx)("div", {
          ref: ik,
          className: "ReplayTimelineMoments",
          children: Yk.map((kk => (0, dk.jsx)(DP, {
            cluster: kk,
            sd: Sk,
            onSeek: wk
          }, kk.markers[0].pd)))
        })
      })),
      sP = (0, Tk.memo)((function(kk) {
        let {
          moments: ek
        } = kk;
        return null === ek.followed ? null : (0, dk.jsx)(zP.e, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, dk.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: ek.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: ek.scope,
          onChange: ek.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      IP = (0, Tk.memo)((function(kk) {
        var ek, Ck;
        let {
          maxTick: Xk,
          displayTick: Sk,
          sd: wk,
          cameraKeyframes: Gk,
          playbackMark: Vk,
          moments: Yk,
          onSeek: uk,
          onPause: Kk,
          onScrubTickChange: Qk,
          onMoveCameraKeyframe: Jk,
          onUpdateCameraKeyframe: Pk,
          onDeleteCameraKeyframe: xk,
          onUseCurrentCamera: ck,
          onMarkRange: Ak,
          onCropRange: yk,
          onDeleteKeyframesInRange: Uk,
          onClearMark: Rk,
          zoomLevel: lk,
          onZoomLevelChange: pk
        } = kk;
        const nk = (0, Tk.useRef)(null),
          fk = (0, Tk.useRef)(null),
          Zk = (0, Tk.useRef)(!1),
          ak = (0, Tk.useRef)(!1),
          qk = (0, Tk.useRef)(lk),
          bk = (0, Tk.useRef)(null),
          rk = (0, Tk.useRef)(null),
          Mk = (0, Tk.useRef)(null),
          jk = (0, Tk.useRef)(null),
          [Lk, zk] = (0, Tk.useState)(null),
          [hk, Dk] = (0, Tk.useState)(Sk),
          [Ek, sk] = (0, Tk.useState)(null),
          [Ik, tk] = (0, Tk.useState)(null),
          [Wk, Hk] = (0, Tk.useState)(null),
          [vk, mk] = (0, Tk.useState)(null),
          Ok = (0, Tk.useMemo)((() => Gk.map((kk => kk.pd))), [Gk]),
          gk = null !== Lk && void 0 !== Lk ? Lk : Sk,
          {
            viewStart: Nk,
            viewEnd: Bk
          } = (0, Tk.useMemo)((() => (0, cP.k)({
            maxTick: Xk,
            zoomLevel: lk,
            centerTick: hk
          })), [Xk, lk, hk]);
        (0, Tk.useEffect)((() => {
          if (null !== Lk || null !== rk.current || null !== Mk.current || null !== jk.current) return;
          if (Zk.current) return void(Zk.current = !1);
          if (ak.current) return void(ak.current = !1);
          const kk = qk.current !== lk;
          qk.current = lk, kk && Dk(Sk)
        }), [lk, Sk, Lk]);
        const Fk = (0, Tk.useCallback)((kk => {
            let ek = (0, cP.i)(kk, Xk);
            return Vk && (ek = Math.max(Vk.inTick, Math.min(ek, Vk.outTick))), ek
          }), [Xk, Vk]),
          ke = (0, Tk.useCallback)((kk => {
            var ek;
            const Ck = (0, cP.F)(kk, wk, Vk, null !== (ek = null === Yk || void 0 === Yk ? void 0 : Yk.gameMark) && void 0 !== ek ? ek : null);
            Ck.clearMark && Rk(), Ck.pastMark ? (Kk(), uk(Ck.pd, {
              ignorePlaybackMark: !0
            })) : uk(Ck.pd)
          }), [null === Yk || void 0 === Yk ? void 0 : Yk.gameMark, Rk, Kk, uk, Vk, wk]),
          ee = (0, Tk.useCallback)(((kk, ek) => {
            const Ck = Fk(kk);
            uk(Ck), ek && Dk(Ck)
          }), [Fk, uk]),
          Ce = (0, Tk.useCallback)(((kk, ek) => {
            const Ck = Fk(kk);
            zk(Ck), Qk(Ck), ee(Ck, ek)
          }), [Fk, ee, Qk]),
          Xe = (0, Tk.useCallback)((() => {
            zk((kk => (null !== kk && Dk(kk), null))), Qk(null)
          }), [Qk]),
          Se = (0, Tk.useCallback)((() => {
            Hk(null), mk(null)
          }), []),
          oe = (0, Tk.useCallback)((kk => {
            const ek = nk.current;
            if (!ek) return 0;
            const Ck = (0, cP.t)(kk, ek);
            return (0, cP.i)((0, cP.C)(Ck, Nk, Bk), Xk)
          }), [Xk, Bk, Nk]),
          Te = (0, Tk.useCallback)((kk => {
            const ek = fk.current;
            if (!ek) return 0;
            const Ck = (0, cP.t)(kk, ek);
            return (0, cP.i)((0, cP.C)(Ck, 0, Xk), Xk)
          }), [Xk]),
          we = (0, Tk.useMemo)((() => {
            if (!Ek) return [...Ok];
            const kk = Ok.filter((kk => kk !== Ek.fromTick));
            return kk.push(Ek.previewTick), kk.sort(((kk, ek) => kk - ek)), kk
          }), [Ok, Ek]),
          ie = (0, Tk.useMemo)((() => {
            var kk;
            return Ik && null !== (kk = Gk.find((kk => kk.pd === Ik.pd))) && void 0 !== kk ? kk : null
          }), [Gk, Ik]),
          Ge = (0, Tk.useMemo)((() => !!ie && Gk.some((kk => kk.pd > ie.pd))), [Gk, ie]);
        (0, Tk.useEffect)((() => {
          Ik && !ie && tk(null)
        }), [Ik, ie]), (0, Tk.useEffect)((() => {
          if (!vk) return () => {};
          const kk = kk => {
            "Escape" === kk.key && Se()
          };
          return window.addEventListener("keydown", kk), () => {
            window.removeEventListener("keydown", kk)
          }
        }), [Se, vk]);
        const Ve = (0, Tk.useCallback)(((kk, ek) => {
            Se(), Kk(), uk(kk, {
              ignorePlaybackMark: !0
            }), tk({
              pd: kk,
              rect: ek.getBoundingClientRect()
            })
          }), [Se, Kk, uk]),
          Ye = (0, Tk.useCallback)(((kk, ek) => Ck => {
            0 === Ck.button && (Ck.stopPropagation(), tk(null), Se(), Kk(), bk.current = {
              fromTick: kk,
              startX: Ck.clientX,
              startY: Ck.clientY,
              didDrag: !1,
              track: ek
            }, sk({
              fromTick: kk,
              previewTick: kk,
              track: ek
            }), Ck.currentTarget.setPointerCapture(Ck.pointerId))
          }), [Se, Kk]),
          de = (0, Tk.useCallback)((kk => {
            if (!Ek) return;
            kk.stopPropagation();
            const ek = bk.current;
            if (ek && !ek.didDrag) {
              const Ck = kk.clientX - ek.startX,
                Xk = kk.clientY - ek.startY;
              Math.hypot(Ck, Xk) > cP.d && (ek.didDrag = !0, (0, pe.s)())
            }
            const Ck = "detail" === Ek.track ? oe(kk.clientX) : Te(kk.clientX);
            Ck !== Ek.previewTick && sk({
              ...Ek,
              previewTick: Ck
            })
          }), [Ek, oe, Te]),
          ue = (0, Tk.useCallback)((kk => {
            if (!Ek) return;
            kk.stopPropagation();
            const ek = bk.current,
              Ck = "detail" === Ek.track ? oe(kk.clientX) : Te(kk.clientX);
            ek && !ek.didDrag ? Ve(ek.fromTick, kk.currentTarget) : Ck !== Ek.fromTick && Jk(Ek.fromTick, Ck), sk(null), bk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId)
          }), [Ek, Jk, Ve, oe, Te]),
          Ke = (0, Tk.useCallback)((kk => {
            if (0 !== kk.button) return;
            tk(null), Kk();
            const ek = oe(kk.clientX);
            rk.current = {
              pointerId: kk.pointerId,
              startX: kk.clientX,
              startY: kk.clientY,
              startTick: ek,
              currentTick: ek,
              didSelect: !1
            }, Hk(null), mk(null), kk.currentTarget.setPointerCapture(kk.pointerId)
          }), [Kk, oe]),
          Qe = (0, Tk.useCallback)((kk => {
            const ek = rk.current;
            if (!ek || ek.pointerId !== kk.pointerId) return;
            const Ck = oe(kk.clientX);
            if (ek.currentTick = Ck, !ek.didSelect) {
              const Ck = kk.clientX - ek.startX,
                Xk = kk.clientY - ek.startY;
              if (Math.hypot(Ck, Xk) <= cP.d) return;
              ek.didSelect = !0
            }
            const Xk = Math.min(ek.startTick, Ck),
              Sk = Math.max(ek.startTick, Ck);
            Hk({
              startTick: Xk,
              endTick: Sk
            })
          }), [oe]),
          Je = (0, Tk.useCallback)((kk => {
            const ek = rk.current;
            if (!ek || ek.pointerId !== kk.pointerId) return;
            if (rk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), !ek.didSelect) return Se(), void ee(ek.startTick, !0);
            const Ck = oe(kk.clientX),
              Xk = Math.min(ek.startTick, Ck),
              Sk = Math.max(ek.startTick, Ck),
              Tk = {
                startTick: Xk,
                endTick: Sk
              };
            Hk(Tk);
            const wk = nk.current;
            if (!wk) return;
            const ik = wk.getBoundingClientRect(),
              Gk = (0, cP.H)(Xk, Nk, Bk) / 100,
              Vk = (0, cP.H)(Sk, Nk, Bk) / 100,
              Yk = ik.left + Gk * ik.width,
              dk = ik.left + Vk * ik.width;
            mk({
              ...Tk,
              rect: new DOMRect(Yk, ik.top, Math.max(dk - Yk, 1), ik.height)
            })
          }), [Se, ee, oe, Bk, Nk]),
          Pe = (0, Tk.useCallback)((kk => ek => {
            if (0 !== ek.button) return;
            ek.stopPropagation(), tk(null), Se(), Kk(), Mk.current = {
              pointerId: ek.pointerId,
              track: kk
            }, ek.currentTarget.setPointerCapture(ek.pointerId);
            const Ck = "detail" === kk ? oe(ek.clientX) : Te(ek.clientX);
            Ce(Ck, !1)
          }), [Se, Kk, Ce, oe, Te]),
          xe = (0, Tk.useCallback)((kk => {
            const ek = Mk.current;
            if (!ek || ek.pointerId !== kk.pointerId) return;
            kk.stopPropagation();
            const Ck = "detail" === ek.track ? oe(kk.clientX) : Te(kk.clientX);
            Ce(Ck, !1)
          }), [Ce, oe, Te]),
          ce = (0, Tk.useCallback)((kk => {
            const ek = Mk.current;
            ek && ek.pointerId === kk.pointerId && (kk.stopPropagation(), Mk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), Xe())
          }), [Xe]),
          Ae = (0, Tk.useCallback)((kk => {
            0 === kk.button && (Se(), Kk(), jk.current = {
              pointerId: kk.pointerId
            }, kk.currentTarget.setPointerCapture(kk.pointerId), Ce(Te(kk.clientX), !0))
          }), [Se, Kk, Ce, Te]),
          ye = (0, Tk.useCallback)((kk => {
            const ek = jk.current;
            ek && ek.pointerId === kk.pointerId && Ce(Te(kk.clientX), !0)
          }), [Ce, Te]),
          Ue = (0, Tk.useCallback)((kk => {
            const ek = jk.current;
            ek && ek.pointerId === kk.pointerId && (jk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId), Xe())
          }), [Xe]),
          Re = (0, Tk.useCallback)((kk => {
            const ek = Math.max(1, kk.endTick - kk.startTick + 1),
              Ck = Xk + 1,
              Sk = Ck / ek,
              Tk = Math.max(1, Math.ceil(Ck / Sk)),
              wk = kk.startTick + Math.floor((Tk - 1) / 2);
            ak.current = !0, qk.current = Sk, Dk((0, cP.i)(wk, Xk)), pk(Sk), Se()
          }), [Se, Xk, pk]),
          le = (0, Tk.useCallback)((kk => {
            Ak(kk), Se()
          }), [Se, Ak]),
          ne = (0, Tk.useCallback)((kk => {
            yk(kk), Se()
          }), [Se, yk]),
          fe = (0, Tk.useCallback)((kk => {
            Uk(kk), Se()
          }), [Se, Uk]),
          Ze = (0, Tk.useCallback)((() => {
            Rk(), Se()
          }), [Se, Rk]);
        (0, Tk.useEffect)((() => {
          const kk = nk.current;
          if (!kk) return () => {};
          const ek = ek => {
            ek.preventDefault();
            const Ck = (0, cP.t)(ek.clientX, kk),
              Sk = (0, cP.i)((0, cP.C)(Ck, Nk, Bk), Xk),
              Tk = ek.deltaY < 0 ? "in" : "out",
              wk = (0, cP.G)(lk, Tk);
            wk !== lk && (Zk.current = !0, Dk(Sk), pk(wk))
          };
          return kk.addEventListener("wheel", ek, {
            passive: !1
          }), () => {
            kk.removeEventListener("wheel", ek)
          }
        }), [Xk, pk, Bk, Nk, lk]);
        const ae = (0, cP.H)(gk, Nk, Bk),
          qe = (0, cP.z)(gk, Xk),
          be = (0, cP.z)(Nk, Xk),
          re = Xk > 0 ? (0, cP.z)(Bk, Xk) : 100,
          Me = null !== Vk,
          je = null !== (ek = null === Vk || void 0 === Vk ? void 0 : Vk.inTick) && void 0 !== ek ? ek : 0,
          Le = null !== (Ck = null === Vk || void 0 === Vk ? void 0 : Vk.outTick) && void 0 !== Ck ? Ck : Xk,
          ze = (0, cP.z)(je, Xk),
          he = Math.max((0, cP.z)(Le, Xk) - ze, 0),
          De = (0, cP.H)(Math.max(je, Nk), Nk, Bk),
          Ee = (0, cP.H)(Math.min(Le, Bk), Nk, Bk),
          se = Math.max(Ee - De, 0),
          Ie = Me && Le >= Nk && je <= Bk,
          te = (0, cP.H)(je, Nk, Bk),
          We = (0, cP.H)(Le, Nk, Bk),
          He = Me && je >= Nk && je <= Bk,
          ve = Me && Le >= Nk && Le <= Bk,
          me = (0, cP.z)(je, Xk),
          Oe = (0, cP.z)(Le, Xk),
          ge = null !== Wk && void 0 !== Wk ? Wk : vk ? {
            startTick: vk.startTick,
            endTick: vk.endTick
          } : null,
          Ne = ge ? (0, cP.H)(Math.max(ge.startTick, Nk), Nk, Bk) : 0,
          Be = ge ? (0, cP.H)(Math.min(ge.endTick, Bk), Nk, Bk) : 0,
          Fe = Math.max(Be - Ne, 0),
          kC = null !== ge && ge.endTick >= Nk && ge.startTick <= Bk,
          eC = (0, Tk.useMemo)((() => (0, cP.u)(0, Xk, wk)), [Xk, wk]),
          CC = (0, Tk.useMemo)((() => (0, cP.u)(Nk, Bk, wk)), [Nk, Bk, wk]),
          XC = (0, Tk.useMemo)((() => we.filter((kk => kk >= Nk && kk <= Bk))), [we, Bk, Nk]),
          SC = (0, Tk.useCallback)(((kk, ek, Ck) => {
            const Sk = "detail" === ek ? (0, cP.H)(kk, Nk, Bk) : (0, cP.z)(kk, Xk),
              Tk = null !== Ek && Ck === Ek.fromTick,
              wk = null !== Ik && Ik.pd === Ck;
            return (0, dk.jsx)("button", {
              type: "button",
              className: ik()("ReplayTimelineCameraKeyframeMarker", "detail" === ek ? "Detail" : "Overview", {
                Dragging: Tk,
                Selected: wk
              }),
              style: {
                left: `${Sk}%`
              },
              onPointerDown: Ye(Ck, ek),
              onPointerMove: de,
              onPointerUp: ue,
              onPointerCancel: ue,
              "aria-label": `Camera keyframe at tick ${Ck}`
            }, `cam-${ek}-${Ck}`)
          }), [Ye, Ik, ue, Ek, Xk, de, Bk, Nk]),
          oC = (0, Tk.useCallback)((kk => Ek && kk === Ek.previewTick ? Ek.fromTick : kk), [Ek]);
        return Xk <= 0 ? null : (0, dk.jsxs)("div", {
          className: "ReplayTimeline",
          children: [Ik && ie && (0, wi.createPortal)((0, dk.jsx)(jP, {
            keyframe: ie,
            anchor: Ik,
            hasOutgoingSegment: Ge,
            onClose: () => {
              tk(null)
            },
            onApply: Pk,
            onDelete: xk,
            onUseCurrentCamera: ck
          }), (0, Qi.d)()), vk && (0, wi.createPortal)((0, dk.jsx)(LP, {
            anchor: vk,
            hasPlaybackMark: Me,
            onClose: Se,
            onMark: le,
            onZoom: Re,
            onCrop: ne,
            onDeleteKeyframes: fe,
            onClearMark: Ze
          }), (0, Qi.d)()), (0, dk.jsxs)("div", {
            className: ik()("ReplayTimelineOverviewSection", {
              Hidden: lk <= 1
            }),
            children: [(0, dk.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, dk.jsxs)("div", {
              ref: fk,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: Ae,
              onPointerMove: ye,
              onPointerUp: Ue,
              onPointerCancel: Ue,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": Xk,
              "aria-valuenow": gk,
              tabIndex: 0,
              children: [eC.map((kk => {
                const ek = (0, cP.z)(kk, Xk);
                return (0, dk.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${ek}%`
                  }
                }, kk)
              })), Me && (0, dk.jsxs)(dk.Fragment, {
                children: [(0, dk.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${ze}%`,
                    width: `${he}%`
                  }
                }), (0, dk.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${me}%`
                  },
                  "aria-hidden": !0
                }), (0, dk.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${Oe}%`
                  },
                  "aria-hidden": !0
                })]
              }), we.map((kk => SC(kk, "overview", oC(kk)))), (0, dk.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${be}%`,
                  width: `${Math.max(re-be,.5)}%`
                }
              }), (0, dk.jsx)("button", {
                type: "button",
                className: ik()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== Lk
                }),
                "data-click-sound": "off",
                style: {
                  left: `${qe}%`
                },
                onPointerDown: Pe("overview"),
                onPointerMove: xe,
                onPointerUp: ce,
                onPointerCancel: ce,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, dk.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, dk.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, dk.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), Yk && (0, dk.jsx)(sP, {
                moments: Yk
              }), (0, dk.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [(0, cP.o)(Nk, wk), " \u2013 ", (0, cP.o)(Bk, wk), lk > 1 && (0, dk.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: (0, cP.s)(lk)
                })]
              })]
            }), (0, dk.jsxs)("div", {
              ref: nk,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Ke,
              onPointerMove: Qe,
              onPointerUp: Je,
              onPointerCancel: Je,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": Nk,
              "aria-valuemax": Bk,
              "aria-valuenow": gk,
              tabIndex: 0,
              children: [CC.map((kk => {
                const ek = (0, cP.H)(kk, Nk, Bk);
                return (0, dk.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${ek}%`
                  }
                }, kk)
              })), Ie && (0, dk.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${De}%`,
                  width: `${se}%`
                }
              }), He && (0, dk.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${te}%`
                },
                "aria-label": `Play range start at tick ${je}`
              }), ve && (0, dk.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${We}%`
                },
                "aria-label": `Play range end at tick ${Le}`
              }), kC && ge && (0, dk.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Ne}%`,
                  width: `${Fe}%`
                }
              }), Yk && (0, dk.jsx)(EP, {
                moments: Yk,
                viewStart: Nk,
                viewEnd: Bk,
                sd: wk,
                onSeekMoment: ke
              }), XC.map((kk => SC(kk, "detail", oC(kk)))), (0, dk.jsx)("button", {
                type: "button",
                className: ik()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== Lk
                }),
                "data-click-sound": "off",
                style: {
                  left: `${ae}%`
                },
                onPointerDown: Pe("detail"),
                onPointerMove: xe,
                onPointerUp: ce,
                onPointerCancel: ce,
                "aria-label": "Scrub playhead"
              })]
            }), (0, dk.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, dk.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var tP = Ck(10986);
    const WP = (0, Tk.memo)((function(kk) {
      let {
        enabled: ek
      } = kk;
      const Ck = (0, Tk.useRef)(!1),
        Xk = (0, Tk.useRef)(null),
        [Sk, wk] = (0, Tk.useState)(!1),
        Gk = (0, Tk.useCallback)((kk => {
          ek && 0 === kk.button && (Ck.current = !0, wk(!0), Xk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, kk.currentTarget.setPointerCapture(kk.pointerId))
        }), [ek]),
        Vk = (0, Tk.useCallback)((kk => {
          if (!ek || !Ck.current || !Xk.current) return;
          const Sk = kk.clientX - Xk.current.x,
            Tk = kk.clientY - Xk.current.y;
          Xk.current = {
            x: kk.clientX,
            y: kk.clientY
          }, Qk.gameBridge.send("dragReplayCamera", {
            dx: Sk,
            dy: Tk
          })
        }), [ek]),
        Yk = (0, Tk.useCallback)((kk => {
          Ck.current && (Ck.current = !1, wk(!1), Xk.current = null, kk.currentTarget.releasePointerCapture(kk.pointerId))
        }), []);
      return ek ? (0, dk.jsx)("div", {
        className: ik()("ReplayViewerCameraDragSurface", {
          Dragging: Sk
        }),
        onPointerDown: Gk,
        onPointerMove: Vk,
        onPointerUp: Yk,
        onPointerCancel: Yk,
        "aria-hidden": !0
      }) : null
    }));
    var HP = Ck(7255),
      vP = Ck(7253),
      mP = Ck(7495);
    const OP = (0, Tk.memo)((function(kk) {
        var ek, Ck, Xk;
        let {
          anchorRect: Sk,
          anchorRef: wk,
          onClose: Gk
        } = kk;
        const Yk = (0, Tk.useRef)(null),
          uk = bP(Yk, Sk),
          [Kk, Qk] = (0, Tk.useState)(vP.d),
          Jk = (0, Tk.useMemo)((() => Object.values(Kk).every((kk => kk))), [Kk]);
        (0, Vk.h)("replayViewer|uiVisibilityChanged", (() => {
          Qk((0, vP.d)())
        })), rP(Yk, Gk, wk);
        const Pk = (0, Tk.useCallback)(((kk, ek) => {
            (0, vP.k)(kk, ek), Qk((0, vP.d)())
          }), []),
          xk = (0, Tk.useCallback)((kk => {
            for (const {
                group: ek
              }
              of HP.h)(0, vP.k)(ek, kk);
            Qk((0, vP.d)())
          }), []),
          ck = qP(Sk);
        return (0, wi.createPortal)((0, dk.jsxs)(nS.e, {
          level: 3,
          ref: Yk,
          className: ik()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (ek = null === uk || void 0 === uk ? void 0 : uk.placeBelow) && void 0 !== ek && ek,
            Positioned: null !== uk
          }),
          style: {
            left: `${null!==(Ck=null===uk||void 0===uk?void 0:uk.left)&&void 0!==Ck?Ck:ck.left}px`,
            top: `${null!==(Xk=null===uk||void 0===uk?void 0:uk.top)&&void 0!==Xk?Xk:ck.top}px`
          },
          onPointerDown: kk => {
            kk.stopPropagation()
          },
          children: [(0, dk.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, dk.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, dk.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, dk.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, dk.jsx)(mP.b, {
                checked: Jk,
                onChange: kk => {
                  xk(kk.target.checked)
                }
              }), (0, dk.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), HP.h.map((kk => {
              let {
                group: ek,
                label: Ck
              } = kk;
              return (0, dk.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, dk.jsx)(mP.b, {
                  checked: Kk[ek],
                  onChange: kk => {
                    Pk(ek, kk.target.checked)
                  }
                }), (0, dk.jsx)("span", {
                  children: Ck
                })]
              }, ek)
            }))]
          })]
        }), (0, Qi.d)())
      })),
      gP = (0, Tk.memo)((function(kk) {
        let {
          disabled: ek
        } = kk;
        const Ck = (0, Tk.useRef)(null),
          [Xk, Sk] = (0, Tk.useState)(!1),
          [wk, ik] = (0, Tk.useState)(null),
          Gk = (0, Tk.useCallback)((() => {
            Ck.current && (ik(Ck.current.getBoundingClientRect()), Sk((kk => !kk)))
          }), []),
          Vk = (0, Tk.useCallback)((() => {
            Sk(!1)
          }), []);
        return (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)("div", {
            ref: Ck,
            children: (0, dk.jsx)(ZS.d, {
              className: "ReplayViewerActionButton",
              onClick: Gk,
              disabled: ek,
              children: (0, dk.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), Xk && wk && (0, dk.jsx)(OP, {
            anchorRect: wk,
            anchorRef: Ck,
            onClose: Vk
          })]
        })
      })),
      NP = ["freeCamUp", "freeCamDown"];

    function BP(kk, ek) {
      Qk.gameBridge.send("holdReplayFreecamVertical", {
        action: kk,
        held: ek
      })
    }
    const FP = (0, Tk.memo)((function() {
      (0, Tk.useEffect)((() => () => {
        ! function() {
          Qk.gameBridge.send("moveReplayFreecam", null);
          for (const kk of NP) BP(kk, !1)
        }()
      }), []);
      const kk = (0, Tk.useCallback)((kk => {
          Qk.gameBridge.send("moveReplayFreecam", kk)
        }), []),
        ek = (0, Tk.useCallback)((kk => ({
          onTouchStart: ek => {
            ek.preventDefault(), ek.stopPropagation(), BP(kk, !0)
          },
          onTouchEnd: ek => {
            ek.preventDefault(), ek.stopPropagation(), BP(kk, !1)
          },
          onTouchCancel: ek => {
            ek.preventDefault(), ek.stopPropagation(), BP(kk, !1)
          }
        })), []);
      return (0, dk.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, dk.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, dk.jsx)(cX, {
            onMove: kk,
            mode: "pinned"
          })
        }), (0, dk.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, dk.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam up",
            ...ek("freeCamUp"),
            children: (0, dk.jsx)(Lk.c, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, dk.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "data-click-sound": "off",
            "aria-label": "Freecam down",
            ...ek("freeCamDown"),
            children: (0, dk.jsx)(Lk.c, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var kx = Ck(6703),
      ex = Ck(40350),
      Cx = Ck(10958),
      Xx = Ck(11015),
      Sx = Ck(11027);
    const ox = [],
      Tx = (0, Tk.memo)((function() {
        const kk = (0, qe.o)(),
          {
            gameState: ek
          } = (0, Ak.r)(["gameState"]),
          Ck = "inGame" === ek;
        return (0, mk.c)("replayViewerRequested", (kk => {
          (0, qe.k)("toggle" === kk ? !(0, qe.i)() : "open" === kk)
        })), (0, Tk.useEffect)((() => {
          if (!Ck) return;
          const kk = (0, xP.o)();
          (0, PP.i)().then((ek => null !== ek ? (0, Cx.d)(ek) : null === kk ? void 0 : (0, Cx.i)(kk.key, kk.start))).catch((kk => {
            (0, qe.k)(!0), (0, ex.d)(kk)
          }))
        }), [Ck]), kk ? (0, dk.jsx)(wx, {}) : null
      })),
      wx = (0, Tk.memo)((function() {
        var kk, ek, Ck, Xk, Sk, wk, Gk, Vk, Yk, uk, Kk, Jk, Pk, xk;
        const ck = Tk.useRef(null),
          [yk, Uk] = (0, Tk.useState)(1),
          [lk, pk] = (0, Tk.useState)(null),
          [nk, fk] = (0, Tk.useState)(!1),
          {
            isTouchScreen: Zk
          } = (0, Ak.r)(["isTouchScreen"]),
          ak = (0, mk.i)("replay"),
          qk = (0, mk.i)("replayEdits"),
          bk = null !== ak,
          rk = null !== (kk = null === ak || void 0 === ak ? void 0 : ak.pd) && void 0 !== kk ? kk : 0,
          Mk = null !== (ek = null === ak || void 0 === ak ? void 0 : ak.totalTicks) && void 0 !== ek ? ek : 0,
          jk = Math.max(0, Mk - 1),
          zk = null !== (Ck = null === ak || void 0 === ak ? void 0 : ak.playing) && void 0 !== Ck && Ck,
          hk = null !== (Xk = null === ak || void 0 === ak ? void 0 : ak.speed) && void 0 !== Xk ? Xk : 1,
          Dk = null !== (Sk = null === ak || void 0 === ak ? void 0 : ak.sd) && void 0 !== Sk ? Sk : 20,
          Ek = null !== lk && void 0 !== lk ? lk : rk,
          sk = null !== (wk = null === ak || void 0 === ak ? void 0 : ak.freecam) && void 0 !== wk && wk,
          Ik = null !== (Gk = null === ak || void 0 === ak ? void 0 : ak.cameraMode) && void 0 !== Gk ? Gk : "recording",
          tk = null !== (Vk = null === qk || void 0 === qk ? void 0 : qk.cameraKeyframes) && void 0 !== Vk ? Vk : ox,
          Wk = null !== (Yk = null === qk || void 0 === qk ? void 0 : qk.playbackMark) && void 0 !== Yk ? Yk : null,
          Hk = (0, tP.g)(null !== (uk = null === ak || void 0 === ak ? void 0 : ak.id) && void 0 !== uk ? uk : null, Wk),
          vk = bk && (0, tP.d)() && (0, cP.v)(Wk, null !== (Kk = null === Hk || void 0 === Hk ? void 0 : Hk.gameMark) && void 0 !== Kk ? Kk : null),
          {
            t: Ok
          } = (0, Rk.D)(),
          gk = null !== (Jk = null === qk || void 0 === qk ? void 0 : qk.fileName) && void 0 !== Jk ? Jk : null,
          Nk = null !== (Pk = null === qk || void 0 === qk ? void 0 : qk.unsavedChanges) && void 0 !== Pk && Pk,
          Bk = null !== (xk = null === qk || void 0 === qk ? void 0 : qk.suggestSaveAs) && void 0 !== xk && xk,
          Fk = (0, mk.i)("replayVideoExporting"),
          ke = !Fk && bk && ("freecam" === Ik || ("recording" === Ik || "keyframe" === Ik) && !zk),
          ee = Zk && bk && "freecam" === Ik && !Fk && !nk;
        (0, oC.e)(!0, !0, "ReplayViewerOverlay"), (0, Tk.useEffect)((() => {
          Qk.gameBridge.send("syncReplayCameraMode", null)
        }), [sk]);
        const Ce = (0, Tk.useCallback)(((kk, ek) => {
            Qk.gameBridge.send("seekReplay", {
              pd: kk,
              ignorePlaybackMark: null === ek || void 0 === ek ? void 0 : ek.ignorePlaybackMark
            })
          }), []),
          Xe = (0, Tk.useCallback)((() => {
            Qk.gameBridge.send("setReplayPlaying", !1)
          }), []),
          Se = (0, Tk.useCallback)(((kk, ek) => {
            Qk.gameBridge.send("moveReplayCameraKeyframe", {
              from: kk,
              to: ek
            })
          }), []),
          oe = (0, Tk.useCallback)((kk => {
            Qk.gameBridge.send("setReplayCameraKeyframe", kk)
          }), []),
          Te = (0, Tk.useCallback)((kk => {
            Qk.gameBridge.send("deleteReplayCameraKeyframes", {
              start: kk,
              end: kk
            })
          }), []),
          we = (0, Tk.useCallback)((kk => {
            Qk.gameBridge.send("deleteReplayCameraKeyframes", {
              start: kk.startTick,
              end: kk.endTick
            })
          }), []),
          ie = (0, Tk.useCallback)((() => Qk.gameBridge.lookup("replayCamera", null)), []),
          Ge = (0, Tk.useCallback)((kk => {
            pk(kk)
          }), []),
          Ve = (0, Tk.useCallback)((kk => {
            Qk.gameBridge.send("setReplayPlaybackMark", {
              inTick: kk.startTick,
              outTick: kk.endTick
            })
          }), []),
          Ye = (0, Tk.useCallback)((() => {
            Qk.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          de = (0, Tk.useCallback)((kk => {
            const ek = Qk.gameBridge.latest("replay");
            if (null === ek || kk.endTick <= kk.startTick) return;
            const Ck = kk.startTick,
              Xk = kk.endTick;
            LX.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              tone: "destructive",
              cancelText: "Cancel"
            }).getResult().then((kk => {
              var Sk;
              if (!0 !== kk) return;
              if ((null === (Sk = Qk.gameBridge.latest("replay")) || void 0 === Sk ? void 0 : Sk.id) !== ek.id) return;
              Qk.gameBridge.send("cropReplay", {
                start: Ck,
                end: Xk
              }) && ((0, tP.e)(ek.id, Ck, Xk), pk(null), Uk(1))
            }))
          }), []),
          ue = (0, Tk.useCallback)(((kk, ek) => {
            Uk(1), pk(null), (0, tP.f)(kk, ek).catch(ex.d)
          }), []),
          Ke = (0, Tk.useCallback)(((kk, ek) => {
            (0, Xx.d)().then((Ck => {
              Ck && ue(kk, ek)
            }))
          }), [ue]),
          Qe = (0, Tk.useCallback)((kk => {
            var ek;
            const Ck = null === (ek = kk.target.files) || void 0 === ek ? void 0 : ek[0];
            if (kk.target.value = "", !Ck) return;
            const Xk = new FileReader;
            Xk.onload = () => {
              Ke(new Uint8Array(Xk.result), {
                fileName: Ck.name
              })
            }, Xk.onerror = () => {
              (0, ex.d)(Xk.error)
            }, Xk.readAsArrayBuffer(Ck)
          }), [Ke]),
          Je = (0, Tk.useCallback)((() => {
            const kk = () => {
              null !== ck.current && (0, kx.g)(ck.current)
            };
            VP() ? async function() {
              try {
                const [kk] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [GP]
                }), ek = await kk.getFile();
                return {
                  handle: kk,
                  bytes: new Uint8Array(await ek.arrayBuffer())
                }
              } catch (kk) {
                if (YP(kk)) return null;
                throw kk
              }
            }().then((kk => {
              kk && Ke(kk.bytes, {
                fileHandle: kk.handle
              })
            })).catch((ek => {
              console.error(ek), LX.NotificationProvider.showPromptPopup({
                title: ex.b,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((ek => {
                !0 === ek && kk()
              }))
            })): kk()
          }), [Ke]),
          Pe = (0, Tk.useCallback)((async function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let ek;
            try {
              ek = await JP(kk, {
                files: (0, aK.e)(),
                pickerSupported: VP,
                chooseFile: dP,
                write: uP,
                downloadSupported: bK.g,
                download: bK.i,
                onFallback: console.error
              })
            } catch (Ck) {
              return void(0, ex.f)("Failed to save recording", Ck)
            }
            "written" !== ek && "downloaded" !== ek || (() => {
              const kk = LX.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                kk.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          xe = (0, Tk.useCallback)((kk => {
            Qk.gameBridge.send("replayAction", kk)
          }), []),
          ce = (0, Tk.useCallback)((kk => {
            Uk((ek => (0, cP.G)(ek, kk)))
          }), []),
          Ae = (0, Tk.useCallback)((kk => {
            if (!Qk.gameBridge.latest("replayVideoExporting")) switch (kk) {
              case "replayLoad":
                Je();
                break;
              case "replaySave":
                Pe(!1);
                break;
              case "replaySaveAs":
                Pe(!0);
                break;
              case "replayTimelineZoomIn":
                ce("in");
                break;
              case "replayTimelineZoomOut":
                ce("out")
            }
          }), [Je, Pe, ce]);
        (0, mk.c)("replayUiActionRequested", Ae);
        const ye = (0, Tk.useCallback)((kk => {
            Qk.gameBridge.send("setReplayCameraMode", kk)
          }), []),
          Ue = bk ? ZS.d : ZS.i,
          Re = Nk && !Bk ? ZS.i : ZS.d,
          le = Nk && Bk ? ZS.i : ZS.d;
        return (0, dk.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, dk.jsx)(WP, {
            enabled: ke
          }), ee && (0, dk.jsx)(FP, {}), (0, dk.jsx)("input", {
            ref: ck,
            type: "file",
            accept: bK.e,
            className: "ReplayViewerFileInput",
            onChange: Qe
          }), (0, dk.jsxs)("div", {
            className: ik()("ReplayViewerBar", {
              Collapsed: nk
            }),
            children: [vk && (0, dk.jsxs)("div", {
              className: "ReplayViewerPotgLabel",
              children: [(0, dk.jsx)(Lk.c, {
                name: "trophy"
              }), " ", Ok("matchHistory:potgWatching")]
            }), (0, dk.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                nk ? fk(!1) : bk ? fk(!0) : (0, qe.e)()
              },
              "aria-expanded": !nk,
              "aria-label": nk ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, dk.jsx)(Lk.c, {
                name: nk ? "angle-up" : "angle-down"
              })
            }), !nk && (0, dk.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [bk && Mk > 0 && (0, dk.jsx)(IP, {
                maxTick: jk,
                displayTick: Ek,
                sd: Dk,
                cameraKeyframes: tk,
                playbackMark: Wk,
                moments: Hk,
                onSeek: Ce,
                onPause: Xe,
                onScrubTickChange: Ge,
                onMoveCameraKeyframe: Se,
                onUpdateCameraKeyframe: oe,
                onDeleteCameraKeyframe: Te,
                onUseCurrentCamera: ie,
                onMarkRange: Ve,
                onCropRange: de,
                onDeleteKeyframesInRange: we,
                onClearMark: Ye,
                zoomLevel: yk,
                onZoomLevelChange: Uk
              }, jk), (0, dk.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, dk.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, dk.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [bk && (0, dk.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== gk && void 0 !== gk ? gk : "Unsaved recording", Nk ? " *" : ""]
                    }), (0, dk.jsxs)(Ue, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Ae("replayLoad")
                      },
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, dk.jsxs)(ZS.d, {
                      className: "ReplayViewerActionButton",
                      onClick: qe.e,
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, dk.jsxs)(Re, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Ae("replaySave")
                      },
                      disabled: !bk,
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, dk.jsxs)(ZS.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Qk.gameBridge.send("leaveGame", {
                          reloadPath: (0, Sx.h)()
                        })
                      },
                      disabled: !bk,
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, dk.jsxs)(le, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Ae("replaySaveAs")
                      },
                      disabled: !bk,
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, dk.jsxs)(ZS.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        Qk.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !bk || 0 === Mk || Fk,
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, dk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, dk.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, dk.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, dk.jsx)(mu.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, dk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, dk.jsx)(gi.g, {
                        tooltipInner: (0, dk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, dk.jsxs)(ZS._, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === Ik,
                          onClick: () => {
                            ye("recording")
                          },
                          disabled: !bk,
                          children: ["Recorded ", (0, dk.jsx)(Lk.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, dk.jsx)(gi.g, {
                        tooltipInner: (0, dk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, dk.jsxs)(ZS._, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === Ik,
                          onClick: () => {
                            ye("freecam")
                          },
                          disabled: !bk,
                          children: ["Free ", (0, dk.jsx)(Lk.c, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, dk.jsx)(gi.g, {
                        tooltipInner: (0, dk.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, dk.jsxs)(ZS._, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === Ik,
                          onClick: () => {
                            ye("keyframe")
                          },
                          disabled: !bk,
                          children: ["Preview ", (0, dk.jsx)(Lk.c, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, dk.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, dk.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, dk.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, dk.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: (0, cP.o)(Ek, Dk)
                      }), (0, dk.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, dk.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: (0, cP.o)(jk, Dk)
                      })]
                    }), (0, dk.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Ek, " / ", jk]
                    })]
                  }), (0, dk.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, dk.jsxs)(ZS.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        xe("replaySkipBack")
                      },
                      disabled: !bk,
                      children: [(0, dk.jsxs)("span", {
                        children: [" ", (0, dk.jsx)(Lk.c, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, dk.jsx)(mu.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, dk.jsxs)(ZS.i, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        Qk.gameBridge.send("setReplayPlaying", !zk)
                      },
                      disabled: !bk,
                      children: [(0, dk.jsxs)("span", {
                        children: [" ", zk ? (0, dk.jsx)(Lk.c, {
                          name: "pause"
                        }) : (0, dk.jsx)(Lk.c, {
                          name: "play"
                        }), " "]
                      }), (0, dk.jsx)(mu.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, dk.jsxs)(ZS.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        xe("replaySkipForward")
                      },
                      disabled: !bk,
                      children: [(0, dk.jsxs)("span", {
                        children: [" ", (0, dk.jsx)(Lk.c, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, dk.jsx)(mu.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, dk.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, dk.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, dk.jsxs)(ZS.i, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        xe("replayRecordKeyframe")
                      },
                      disabled: !bk,
                      children: [(0, dk.jsx)(mu.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, dk.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, dk.jsx)(gP, {
                      disabled: !bk
                    }), Wk && (0, dk.jsx)(ZS._, {
                      className: "ReplayViewerActionButton",
                      onClick: Ye,
                      disabled: !bk,
                      children: (0, dk.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, dk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, dk.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, dk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, dk.jsx)(ZS.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          xe("replaySpeedDown")
                        },
                        disabled: !bk || (0, qK.g)(hk),
                        children: (0, dk.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, dk.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [hk, "\xd7"]
                      }), (0, dk.jsx)(ZS.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          xe("replaySpeedUp")
                        },
                        disabled: !bk || (0, qK.e)(hk),
                        children: (0, dk.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, dk.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, dk.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, dk.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, dk.jsxs)(ZS.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Ae("replayTimelineZoomOut")
                        },
                        disabled: !bk || yk <= cP.h[0],
                        children: [(0, dk.jsx)("span", {
                          children: " \u2212 "
                        }), (0, dk.jsx)(mu.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, dk.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: (0, cP.s)(yk)
                      }), (0, dk.jsxs)(ZS.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          Ae("replayTimelineZoomIn")
                        },
                        disabled: !bk || yk >= cP.h[cP.h.length - 1],
                        children: [(0, dk.jsx)("span", {
                          children: " + "
                        }), (0, dk.jsx)(mu.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, dk.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !bk && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var ix = Ck(7250),
      Gx = Ck(40069),
      Vx = Ck(13649);
    const Yx = new Set(Object.values(Hk.s));

    function dx(kk) {
      Qk.gameBridge.send("pressCustomButton", {
        id: kk,
        down: !0
      }), Qk.gameBridge.send("pressCustomButton", {
        id: kk,
        down: !1
      })
    }
    var ux = Ck(13633);
    const Kx = (0, Tk.memo)((function() {
      var kk, ek, Ck;
      const Xk = (0, yk.i)("customButtons");
      (0, Tk.useEffect)((() => Xk ? (Qk.gameBridge.send("bindCustomButtonKeys", Xk.filter(Vx.h).map((kk => {
        let {
          id: ek,
          keycode: Ck
        } = kk;
        return {
          id: ek,
          keycode: Ck
        }
      }))), () => {
        Qk.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [Xk]);
      const Sk = (0, tk.c)(),
        wk = null !== (kk = null === Xk || void 0 === Xk ? void 0 : Xk.filter((kk => {
          return (0, Vx.h)(kk) && !(Sk && (ek = kk.id, Yx.has(ek)));
          var ek
        }))) && void 0 !== kk ? kk : [],
        ik = (0, ux.h)(),
        Gk = null !== (ek = null === (Ck = (0, YC.e)()) || void 0 === Ck ? void 0 : Ck.hideButtonHints) && void 0 !== ek && ek,
        Vk = "customButton" !== (null === ik || void 0 === ik ? void 0 : ik.kind) || Gk ? null : ik.id,
        Yk = wk.length > 0,
        uk = (0, Tk.useRef)(null);
      return (0, Tk.useLayoutEffect)((() => {
        if (!Yk) return () => {};
        const kk = uk.current,
          ek = kk.closest(".InGameUi"),
          Ck = () => {
            ek.style.setProperty("--custom-buttons-top", `${kk.offsetTop}px`)
          };
        Ck();
        const Xk = new ResizeObserver(Ck);
        return Xk.observe(kk), Xk.observe(kk.parentElement), () => {
          Xk.disconnect(), ek.style.removeProperty("--custom-buttons-top")
        }
      }), [Yk]), (0, dk.jsx)("div", {
        ref: uk,
        className: "" + ((0, TC.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: wk.map((kk => {
          var ek, Ck;
          return (0, dk.jsx)(Qx, {
            button: kk,
            padGlyph: kk.id === Vk && null !== (ek = null === (Ck = (0, me.e)()) || void 0 === Ck ? void 0 : Ck.getBoundButton("actionButton")) && void 0 !== ek ? ek : null
          }, kk.id)
        }))
      })
    }));

    function Qx(kk) {
      let {
        button: ek,
        padGlyph: Ck
      } = kk;
      const Xk = (0, Tk.useRef)(null),
        Sk = () => {
          null !== Xk.current && (Xk.current = null, Qk.gameBridge.send("pressCustomButton", {
            id: ek.id,
            down: !1
          }))
        };
      (0, Tk.useEffect)((() => Sk), []);
      const wk = (0, pX.e)(Sk, {
          pressesOnPointerDown: !0
        }),
        ik = kk => {
          Xk.current === kk.pointerId && Sk()
        };
      return (0, dk.jsxs)("div", {
        className: "CustomIcon",
        ...wk,
        onLostPointerCapture: ik,
        children: [(0, dk.jsx)(sk.b, {
          icon: ek.icon,
          keyboardHint: (0, Vx.d)(ek.keycode),
          padGlyph: Ck,
          onPointerDown: kk => {
            try {
              kk.currentTarget.setPointerCapture(kk.pointerId)
            } catch {
              return
            }
            null === Xk.current && Qk.gameBridge.send("pressCustomButton", {
              id: ek.id,
              down: !0
            }), Xk.current = kk.pointerId
          },
          onPointerUp: ik,
          onPointerCancel: ik,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), ek.description && (0, dk.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: ek.description
        })]
      })
    }
    const Jx = {
        [Hk.s.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [Hk.s.next]: "sessionBasedGame:spectatorNextPlayer",
        [Hk.s.swapView]: "sessionBasedGame:spectatorSwapView",
        [Hk.s.flyFree]: "sessionBasedGame:spectatorFreecam",
        [Hk.s.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [Hk.s.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Px = new Set([Hk.s.previous, Hk.s.next, Hk.s.swapView]);

    function xx(kk, ek) {
      return [...document.querySelectorAll(kk)].flatMap((kk => {
        const Ck = kk.getBoundingClientRect();
        return Ck.width > 0 && ek(Ck) && "hidden" !== getComputedStyle(kk).visibility ? [Ck] : []
      }))
    }

    function cx(kk) {
      return null === kk.watching ? "flying" : kk.close ? "close" : "chase"
    }

    function Ax() {
      const kk = (0, yk.i)("_spectatorHud"),
        {
          deathScreenShown: ek
        } = (0, Ak.r)(["deathScreenShown"]);
      return ek ? null : kk
    }
    const yx = (0, Tk.memo)((function() {
        const kk = Ax(),
          {
            t: ek
          } = (0, Rk.D)();
        return kk ? (0, dk.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": cx(kk),
          children: (0, dk.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, dk.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, dk.jsx)(Lk.c, {
                name: "eye"
              }), ek("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Ux = (0, Tk.memo)((function() {
        const kk = Ax(),
          ek = (0, yk.i)("customButtons"),
          {
            t: Ck
          } = (0, Rk.D)();
        if (!kk) return null;
        const Xk = (null !== ek && void 0 !== ek ? ek : []).filter((kk => void 0 !== Jx[kk.id]));
        return 0 === Xk.length ? null : (0, dk.jsx)(Rx, {
          children: Xk.map((kk => (0, dk.jsx)(lx, {
            button: kk,
            label: Ck(Jx[kk.id])
          }, kk.id)))
        })
      }));

    function Rx(kk) {
      let {
        children: ek
      } = kk;
      const Ck = (0, Tk.useRef)(null),
        {
          isTouchScreen: Xk
        } = (0, Ak.r)(["isTouchScreen"]),
        Sk = (0, Tk.useRef)(null);
      return (0, Vk.h)(Je.b, (() => {
        var kk;
        null === (kk = Sk.current) || void 0 === kk || kk.call(Sk)
      })), (0, Tk.useLayoutEffect)((() => {
        const kk = Ck.current;
        if (!Xk || !kk) return;
        const ek = () => {
          kk.style.removeProperty("translate");
          const ek = kk.getBoundingClientRect(),
            Ck = xx(".JoystickBase, .TouchSprintHit", (kk => kk.left < ek.right && kk.right > ek.left && kk.bottom > ek.top)).map((kk => kk.top)),
            Xk = (0, Je.o)(ek.left, ek.right, -1 / 0);
          null !== Xk && Ck.push(Xk);
          let Sk = 0 === Ck.length ? 0 : ek.bottom + 6 - Math.min(...Ck);
          for (let kk = 0; Sk > 0 && kk < 3; kk++) {
            const kk = ek.top - Sk,
              Ck = ek.bottom - Sk,
              Xk = xx(".Joystick.Resting .JoystickBase, .TouchSprintHit", (Xk => Xk.left < ek.right && Xk.right > ek.left && Xk.top < Ck + 6 && Xk.bottom > kk)).map((kk => kk.top));
            if (0 === Xk.length) break;
            Sk = ek.bottom + 6 - Math.min(...Xk)
          }
          Sk > 0 && kk.style.setProperty("translate", `0 ${-Math.ceil(Sk)}px`)
        };
        Sk.current = ek, ek();
        const Tk = new ResizeObserver(ek);
        return Tk.observe(kk), Tk.observe(kk.parentElement), window.addEventListener("resize", ek), () => {
          Sk.current = null, Tk.disconnect(), window.removeEventListener("resize", ek), kk.style.removeProperty("translate")
        }
      }), [Xk]), (0, dk.jsx)("div", {
        ref: Ck,
        className: "SpectatorControlsBar",
        children: ek
      })
    }

    function lx(kk) {
      let {
        button: ek,
        label: Ck
      } = kk;
      const Xk = ek.id === Hk.s.playAgain,
        Sk = Px.has(ek.id),
        Tk = Xk ? ZS.i : ZS.d,
        wk = (0, Vx.d)(ek.keycode);
      return (0, dk.jsx)(Tk, {
        className: ik()("SpectatorButton", {
          SpectatorIconButton: Sk,
          SpectatorPlayAgain: Xk
        }),
        onClick: () => {
          dx(ek.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Sk ? Ck : void 0,
        title: Sk ? void 0 === wk ? Ck : `${Ck} (${wk})` : void 0,
        children: (0, dk.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, dk.jsx)(Lk.c, {
            name: ek.icon
          }), !Sk && (0, dk.jsxs)(dk.Fragment, {
            children: [(0, dk.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: Ck
            }), (0, dk.jsx)(mu.c, {
              className: "SpectatorButtonKey",
              keyCode: ek.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var px = Ck(43388),
      nx = Ck(1165);

    function fx(kk) {
      const ek = Ak.b.get("clientEscMenuOptions");
      return "mouse" === kk ? ek.mouseSensitivity : (0, nx.u)(ek)
    }
    const Zx = (0, Tk.memo)((function() {
      const kk = (0, yk.i)("_spectatorHud");
      return kk && null !== kk.watching ? (0, dk.jsx)(ax, {}) : null
    }));

    function ax() {
      const kk = (0, Tk.useRef)(null);
      return (0, Tk.useEffect)((() => {
        const ek = kk.current,
          Ck = (0, KC.t)(ek);
        let Xk = null;
        const Sk = kk => {
            if (null !== Xk && Xk.pointerId !== kk.pointerId) return;
            const Ck = 0 === kk.button || 2 === kk.button && "mouse" === kk.pointerType;
            if (Xk = Ck ? {
                pointerId: kk.pointerId,
                button: kk.button,
                x: kk.clientX,
                y: kk.clientY,
                dragging: !1,
                lastX: kk.clientX,
                lastY: kk.clientY,
                sensitivity: fx(kk.pointerType)
              } : null, null !== Xk) try {
              ek.setPointerCapture(kk.pointerId)
            } catch {}
          },
          Tk = (kk, ek) => {
            if (kk.dragging)(0, px.c)(ek.clientX - kk.lastX, ek.clientY - kk.lastY, kk.sensitivity);
            else {
              if (Math.hypot(ek.clientX - kk.x, ek.clientY - kk.y) <= 12) return;
              kk.dragging = !0
            }
            kk.lastX = ek.clientX, kk.lastY = ek.clientY
          },
          wk = kk => {
            var ek;
            (null === (ek = Xk) || void 0 === ek ? void 0 : ek.pointerId) === kk.pointerId && Tk(Xk, kk)
          },
          ik = kk => {
            var ek;
            if ((null === (ek = Xk) || void 0 === ek ? void 0 : ek.pointerId) !== kk.pointerId) return;
            const Ck = Xk;
            Xk = null, Ck.dragging ? Tk(Ck, kk) : Ck.button === kk.button && Math.hypot(kk.clientX - Ck.x, kk.clientY - Ck.y) <= 12 && dx(2 === Ck.button ? Hk.s.previous : Hk.s.view)
          },
          Gk = kk => {
            var ek;
            (null === (ek = Xk) || void 0 === ek ? void 0 : ek.pointerId) === kk.pointerId && (Xk = null)
          };
        return ek.addEventListener("pointerdown", Sk), ek.addEventListener("pointermove", wk), ek.addEventListener("pointerup", ik), ek.addEventListener("pointercancel", Gk), ek.addEventListener("lostpointercapture", Gk), () => {
          Ck(), ek.removeEventListener("pointerdown", Sk), ek.removeEventListener("pointermove", wk), ek.removeEventListener("pointerup", ik), ek.removeEventListener("pointercancel", Gk), ek.removeEventListener("lostpointercapture", Gk), (0, px.d)()
        }
      }), []), (0, dk.jsx)("div", {
        ref: kk,
        className: "SpectatorViewCatcher"
      })
    }
    const qx = function(kk) {
      const ek = new URLSearchParams(kk).get("prepaint");
      return "zero" === ek || "near" === ek ? ek : null
    }("undefined" === typeof window ? "" : window.location.search);

    function bx(kk) {
      null !== qx && console.log(`[prepaint] ${kk} at ${Math.round(performance.now())} ms`)
    }
    var rx = Ck(43395),
      Mx = Ck(13757);

    function jx(kk) {
      return function(kk) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return kk("hidden"), () => {};
        let ek, Ck = !1;
        const Xk = Xk => {
            Ck || (Ck = !0, cancelAnimationFrame(Sk), clearTimeout(ek), clearTimeout(Tk), kk(Xk))
          },
          Sk = requestAnimationFrame((() => {
            ek = setTimeout((() => {
              Xk("frame")
            }), 0)
          })),
          Tk = setTimeout((() => {
            Xk("backstop")
          }), 1e3);
        return () => {
          Ck = !0, cancelAnimationFrame(Sk), clearTimeout(ek), clearTimeout(Tk)
        }
      }((ek => {
        bx(`starting what waited for the show (${ek})`), (0, wi.unstable_batchedUpdates)(kk)
      }))
    }
    const Lx = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    var zx = Ck(4988),
      hx = Ck(7606);
    const Dx = (0, zx.d)() ? (0, Tk.lazy)((() => Promise.all([Ck.e(319), Ck.e(314), Ck.e(317), Ck.e(299)]).then((() => Ck(55336))))) : null,
      Ex = (0, Tk.memo)((function(kk) {
        let {
          shown: ek
        } = kk;
        const Ck = function(kk) {
            const [ek] = (0, Tk.useState)((() => new Pk.f(kk, null === qx || kk ? null : jx)));
            return (0, Tk.useEffect)((() => () => {
              ek.dispose()
            }), [ek]), ek
          }(ek),
          [Sk] = (0, Tk.useState)((() => ek ? null : new rx.g(void 0, void 0, (kk => {
            Xk.d.noteWorkDuringAdmissionWait(kk)
          }))));
        return (0, Tk.useEffect)((() => null === Sk ? void 0 : (0, rx.n)(Sk)), [Sk]), (0, Tk.useLayoutEffect)((() => {
          ek && (null === Sk || void 0 === Sk || Sk.show(), Ck.show())
        }), [ek, Ck, Sk]), (0, dk.jsx)(Pk.b.Provider, {
          value: Ck,
          children: (0, dk.jsx)(rx.c.Provider, {
            value: Sk,
            children: (0, dk.jsx)(sx, {})
          })
        })
      })),
      sx = (0, Tk.memo)((function() {
        const {
          isUiHidden: kk,
          isUiHiddenByCamera: ek,
          isUiHiddenByPostMatch: Ck,
          isChatFoldedByPostMatch: Xk,
          worldPanelHud: wk,
          isTouchScreen: Gk
        } = (0, Ak.r)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), Vk = (0, Pu.h)(), Yk = (0, MC.e)("experimentalNewHud"), uk = (0, ix.b)(), Kk = (0, Pk.i)(), Qk = (0, Tk.useRef)(null), Jk = (0, yk.i)("showKillfeed");
        return function() {
            const kk = (0, Pk.i)();
            (0, Tk.useEffect)((() => kk.whenShown(xk)), [kk])
          }(),
          function() {
            const kk = (0, yk.i)("inventoryColourOverride");
            (0, Tk.useEffect)((() => {
              if (!kk) return;
              const {
                panel: ek,
                slot: Ck,
                slotSelected: Xk,
                slotUnavailable: Sk
              } = ge(kk), Tk = document.documentElement.style;
              return Tk.setProperty("--InventoryPanelColour", ek), Tk.setProperty("--InventorySlotColour", Ck), Tk.setProperty("--InventorySlotSelectedColour", Xk), Tk.setProperty("--InventorySlotUnavailableColour", Sk), () => {
                Tk.removeProperty("--InventoryPanelColour"), Tk.removeProperty("--InventorySlotColour"), Tk.removeProperty("--InventorySlotSelectedColour"), Tk.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [kk])
          }(), CC(), (0, Pu.k)(), (0, Tk.useLayoutEffect)((() => Kk.atShow((() => {
            var kk;
            null === (kk = Qk.current) || void 0 === kk || kk.classList.remove("PreMounted")
          }))), [Kk]),
          function(kk, ek) {
            const Ck = (0, Tk.useContext)(rx.c);
            (0, Tk.useEffect)((() => {
              const Xk = qx;
              if (null === Xk || null === Ck || ek.shown) return;
              let Sk = !1,
                Tk = null;
              const wk = () => {
                  var ek, Ck, Sk;
                  null === (ek = Tk) || void 0 === ek || ek(), Tk = null, null === (Ck = kk.current) || void 0 === Ck || Ck.classList.remove(Lx[Xk]), null === (Sk = kk.current) || void 0 === Sk || Sk.removeAttribute("inert")
                },
                ik = Ck.whenAllMounted((() => {
                  const ek = kk.current;
                  null === ek || Ak.b.get("isAppSkipped") ? bx(null === ek ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Sk = !0, ek.setAttribute("inert", ""), ek.classList.add(Lx[Xk]), bx(`drawing ${Xk}`), Tk = (0, Mx.h)((() => {
                    Tk = null, wk(), bx("drawn")
                  })))
                })),
                Gk = ek.atShow((() => {
                  null !== Tk ? (wk(), bx("cut short as the UI showed")) : Sk || bx("not drawn before the UI showed")
                }));
              return () => {
                ik(), Gk(), wk()
              }
            }), [kk, ek, Ck])
          }(Qk, Kk), (0, Tk.useEffect)((() => Yk ? Kk.whenShown((() => {
            (0, Sk.reportAnalyticsClick)({
              id: "new_hud.played"
            })
          })) : void 0), [Yk, Kk]), (0, dk.jsxs)(dk.Fragment, {
            children: [(0, dk.jsxs)("div", {
              ref: Qk,
              className: ik()("InGameUi", {
                PreMounted: !Kk.shown,
                Hidden: kk,
                HiddenByCamera: ek,
                HiddenByPostMatch: Ck,
                ChatFoldedByPostMatch: Xk,
                HiddenByWorldPanel: null !== wk,
                WorldPanelTouchControl: "touchControls" === wk,
                [hx.e]: Yk
              }),
              ...uk,
              children: [(0, dk.jsxs)(rx.h, {
                children: [(0, dk.jsx)(Zx, {}), (0, dk.jsx)(Ho, {}), (0, dk.jsx)(GT, {})]
              }), (0, dk.jsx)(Pk.h, {
                children: (0, dk.jsx)(YT, {})
              }), (0, dk.jsxs)(rx.h, {
                children: [(0, dk.jsx)(su, {}), (0, dk.jsx)(gu, {}), Gk && (0, dk.jsx)(Bu, {})]
              }), (0, dk.jsxs)(rx.h, {
                children: [(0, dk.jsx)(PS, {}), (0, dk.jsx)(DT, {}), (0, dk.jsx)(Sw, {}), (0, dk.jsx)(ww, {}), (0, dk.jsx)(dw, {})]
              }), (0, dk.jsx)(Pk.h, {
                children: (0, dk.jsx)(Po, {
                  children: (0, dk.jsx)(Jo, {})
                })
              }), (0, dk.jsx)(Pk.h, {
                children: (0, dk.jsx)(ro, {})
              }), (0, dk.jsxs)(rx.h, {
                children: [(0, dk.jsx)(Hu.d, {}), (0, dk.jsx)(Tx, {})]
              }), null, (0, dk.jsxs)(rx.h, {
                children: [(0, dk.jsx)(GK.f, {}), (0, dk.jsx)(VK.d, {})]
              }), (0, dk.jsx)(rx.h, {
                children: (0, dk.jsx)(cS.k, {})
              }), (0, dk.jsxs)(rx.h, {
                children: [Yk && (0, dk.jsx)(nK, {
                  showChat: Vk
                }), !Yk && (0, dk.jsx)(Ox, {
                  showChat: Vk
                })]
              }), (0, dk.jsxs)(rx.h, {
                children: [(0, dk.jsx)(dK, {}), (0, dk.jsx)(Wu, {}), (0, dk.jsx)(yx, {}), (0, dk.jsx)(cS.h, {})]
              }), (0, dk.jsx)(lK, {
                position: "topRight"
              }), (0, dk.jsxs)("div", {
                className: ik()("RightElements", {
                  RightElementsTouchscreen: Gk
                }),
                "data-camera-keeper-host": "",
                children: [(0, dk.jsxs)("div", {
                  className: io.x,
                  "data-holds-camera-keeper": "",
                  children: [(0, dk.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, dk.jsx)(rx.h, {
                      children: !Yk && (0, dk.jsx)(ju.d, {})
                    }), (0, dk.jsxs)("div", {
                      className: io.y,
                      "data-holds-camera-keeper": "",
                      children: [(0, dk.jsx)(rx.h, {
                        children: (0, dk.jsx)(Ow.d, {})
                      }), TC.featureFlags.useSocialFeatures && (0, dk.jsx)(Pk.h, {
                        children: (0, dk.jsx)(gw.b, {
                          placement: "inGame"
                        })
                      })]
                    }), (0, dk.jsx)(rx.h, {
                      children: (0, dk.jsx)(zk, {})
                    }), TC.featureFlags.useSocialFeatures && (0, dk.jsx)(Pk.h, {
                      children: (0, dk.jsx)(Ti, {})
                    }), TC.featureFlags.useSocialFeatures && (0, dk.jsx)(Pk.h, {
                      children: (0, dk.jsx)(xi, {})
                    }), Jk && (0, dk.jsx)(Pk.h, {
                      children: (0, dk.jsx)(MT, {})
                    }), (0, dk.jsx)(rx.h, {
                      children: (0, dk.jsx)(Gx.b, {})
                    })]
                  }), TC.featureFlags.useSocialFeatures && !Yk && (0, dk.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, dk.jsx)(rx.h, {
                      children: (0, dk.jsx)(Du.b, {})
                    })
                  })]
                }), (0, dk.jsxs)(rx.h, {
                  children: [(0, dk.jsx)(cS.e, {
                    placement: "topRight"
                  }), (0, dk.jsx)(gx, {})]
                })]
              }), Dx && (0, dk.jsx)(Tk.Suspense, {
                fallback: null,
                children: (0, dk.jsx)(Dx, {})
              }), (0, dk.jsx)("div", {
                className: "LeftCentre",
                children: (0, dk.jsx)(rx.h, {
                  children: (0, dk.jsx)(Kx, {})
                })
              }), (0, dk.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Gk ? "" : void 0,
                children: [(0, dk.jsxs)(Pk.h, {
                  children: [(0, dk.jsx)(ck.f, {}), (0, dk.jsx)(rk, {})]
                }), (0, dk.jsx)(rx.h, {
                  children: (0, dk.jsx)(tx, {})
                }), (0, dk.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Gk ? "" : void 0,
                  children: [(0, dk.jsx)("div", {
                    className: ik()("BottomLeftElements", {
                      Touch: Gk
                    }),
                    children: (0, dk.jsxs)(rx.h, {
                      children: [(0, dk.jsx)(Ri, {}), !Gk && !Yk && (0, dk.jsx)(cK.e, {}), (0, dk.jsx)(lK, {
                        position: "bottomLeft"
                      })]
                    })
                  }), (0, dk.jsx)(rx.h, {
                    children: (0, dk.jsx)(mx, {
                      isTouchScreen: Gk
                    })
                  }), (0, dk.jsx)(rx.h, {
                    children: (0, dk.jsx)(Kw, {
                      isTouchScreen: Gk
                    })
                  })]
                })]
              }), (0, dk.jsx)("div", {
                className: "MiddleLeft"
              }), Gk && (0, dk.jsx)(rx.h, {
                children: (0, dk.jsx)(HX, {})
              }), (0, dk.jsx)("div", {
                className: "CameraFadeHost",
                ref: KC.q
              })]
            }), (0, dk.jsx)(Pk.h, {
              children: (0, dk.jsx)(fK.d, {})
            }), (0, dk.jsx)(Pk.h, {
              children: (0, dk.jsx)(wK, {})
            }), (0, dk.jsx)(rx.h, {
              first: !0,
              children: (0, dk.jsx)(Ju, {})
            }), (0, dk.jsx)(rx.h, {
              first: !0,
              children: (0, dk.jsx)(ZK.j, {})
            }), (0, dk.jsx)(Pk.h, {
              children: (0, dk.jsx)(Ix, {})
            })]
          })
      }));

    function Ix() {
      return (0, Tk.useEffect)((() => {
        const kk = setTimeout((() => {
          (0, Kk.j)()
        }), 0);
        return () => {
          clearTimeout(kk), Kk.k.NK(!1)
        }
      }), []), null
    }
    const tx = (0, Tk.memo)((function() {
        const {
          isTouchScreen: kk
        } = (0, Ak.r)(["isTouchScreen"]), ek = (0, yk.i)("canCrouch"), Ck = (0, Vk.i)("aimingOverlay", "none");
        (0, fk.d)();
        const Xk = (0, yk.m)("middleTextUpper"),
          Sk = (0, yk.m)("middleTextLower"),
          Tk = "sniper" === Ck;
        return (0, dk.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Tk ? {
            visibility: "hidden"
          } : {},
          children: [(0, dk.jsx)(vx, {
            text: Xk,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: Wx,
            shown: !Tk
          }), (0, dk.jsx)(vx, {
            text: Sk,
            className: "MiddleText",
            boxClassName: kk && !1 !== ek ? "BesideCrouchKey" : void 0,
            maxHeightFraction: Hx,
            shown: !Tk
          })]
        })
      })),
      Wx = .3,
      Hx = .2;

    function vx(kk) {
      let {
        text: ek,
        className: Ck,
        boxClassName: Xk,
        maxHeightFraction: Sk,
        shown: wk
      } = kk;
      const Gk = (0, Tk.useRef)(null),
        Vk = (0, Tk.useRef)(null);
      return function(kk, ek, Ck, Xk) {
        (0, Tk.useLayoutEffect)((() => {
          const Xk = kk.current,
            Sk = ek.current;
          if (!Xk || !Sk) return;
          let Tk = -1,
            wk = -1;
          const ik = kk => (Sk.style.setProperty("zoom", String(kk)), Xk.getBoundingClientRect().height),
            Gk = () => {
              const kk = document.documentElement.clientHeight * Ck;
              let ek = 1;
              if (ik(1) > kk) {
                let Ck = .5,
                  Xk = 1;
                for (let ek = 0; ek < 6; ek++) {
                  const ek = (Ck + Xk) / 2;
                  ik(ek) <= kk ? Ck = ek : Xk = ek
                }
                ek = Ck
              }
              wk = ik(ek), Tk = Xk.getBoundingClientRect().width
            };
          Gk();
          let Vk = 0;
          const Yk = () => {
              cancelAnimationFrame(Vk), Vk = requestAnimationFrame(Gk)
            },
            dk = new ResizeObserver((() => {
              const {
                width: kk,
                height: ek
              } = Xk.getBoundingClientRect();
              kk === Tk && ek === wk || Yk()
            }));
          return dk.observe(Xk), window.addEventListener("resize", Yk), () => {
            dk.disconnect(), window.removeEventListener("resize", Yk), cancelAnimationFrame(Vk), Sk.style.removeProperty("zoom")
          }
        }), [kk, ek, Ck, Xk])
      }(Gk, Vk, Sk, ek.content), (0, GS.f)(wk && ek.hasText, Vk, ek.content), (0, dk.jsx)("div", {
        ref: Gk,
        className: ik()("MiddleTextFit", Xk),
        children: (0, dk.jsx)(YK, {
          ref: Vk,
          text: ek,
          className: Ck
        })
      })
    }
    const mx = (0, Tk.memo)((function(kk) {
        let {
          isTouchScreen: ek
        } = kk;
        const Ck = (0, Vk.i)("aimingOverlay", "none");
        (0, fk.d)();
        const Xk = (0, yk.i)("useInventory"),
          Sk = ek ? 1 : ve.e.scale();
        return (0, dk.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === Ck ? "hidden" : void 0,
            zoom: 1 === Sk ? void 0 : Sk
          },
          children: [(0, dk.jsx)(uk, {}), (0, dk.jsx)(cS.e, {}), (0, dk.jsx)(Ux, {}), (0, dk.jsx)(AS, {}), (0, dk.jsx)(Pk.h, {
            children: (0, dk.jsx)(zu, {})
          }), (0, dk.jsxs)("div", {
            className: "HotBarRow",
            children: [Xk ? (0, dk.jsx)(De, {}) : (0, dk.jsx)(se, {}), (0, dk.jsx)(Oe, {}), (0, dk.jsx)(lK, {
              position: "hotbar"
            })]
          })]
        })
      })),
      Ox = (0, Tk.memo)((function(kk) {
        let {
          showChat: ek
        } = kk;
        const {
          clientEscMenuOptions: Ck,
          sessionReplayRecording: Xk,
          isTouchScreen: Sk
        } = (0, Ak.r)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, fk.d)();
        const wk = (0, yk.i)("hideCoordinates"),
          Gk = (0, Tk.useRef)(null);
        return (0, Tk.useLayoutEffect)((() => (0, io.P)(Gk.current, document.documentElement, io.j)), []), mw(Gk), (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsxs)("div", {
            className: ik()(io.s, {
              Touchscreen: Sk
            }),
            ref: Gk,
            children: [(0, dk.jsx)(PK, {
              logoFace: !0
            }), (0, dk.jsx)(au, {
              show: Ck.showFPS,
              asText: Xk
            }), !wk && Ck.showCoordinates && (0, dk.jsx)(ru, {}), !wk && Ck.showChunkCoordinates && (0, dk.jsx)(Mu, {}), (0, dk.jsx)(UK, {})]
          }), (0, dk.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, dk.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: ek && (0, dk.jsx)(hC, {})
            })
          })]
        })
      })),
      gx = (0, Tk.memo)((function() {
        var kk, ek, Ck;
        (0, fk.d)();
        const Xk = (0, yk.m)("RightInfoText"),
          Sk = null !== (kk = null === (ek = (0, yk.i)("survivalOnboarding")) || void 0 === ek ? void 0 : ek.goals) && void 0 !== kk ? kk : null,
          [wk, Gk] = (0, Tk.useState)(null);
        (0, Je.s)(wk, ".RightElements", ".RightInfoDivContainer");
        const Vk = (0, Tk.useRef)(null),
          [uk, Kk] = (0, Tk.useState)(null),
          Qk = (0, Tk.useCallback)((kk => {
            Vk.current = kk, Kk(kk)
          }), []);
        (0, Je.v)(uk, RT);
        const Jk = (0, xT.e)(Vk, "y", String(Xk.hasText)),
          {
            isTouchScreen: Pk
          } = (0, Ak.r)(["isTouchScreen"]),
          {
            content: xk
          } = Xk,
          ck = (0, HS.b)().userContext.getPlayerName(),
          Uk = (0, eG.d)(ck, (0, mk.i)("hiddenPlayerNames")),
          [Rk] = (0, Tk.useState)(Zw),
          lk = (0, Tk.useMemo)((() => {
            const kk = "string" === typeof xk ? [xk] : xk,
              ek = [ck, Uk].filter((kk => null !== kk));
            return Pk && Array.isArray(kk) ? sw(kk, ek, Rk) : null
          }), [xk, Pk, ck, Uk, Rk]),
          pk = Iw(lk),
          nk = null !== (Ck = null === lk || void 0 === lk ? void 0 : lk.findIndex((kk => {
            let {
              kind: ek
            } = kk;
            return "heading" === ek
          }))) && void 0 !== Ck ? Ck : -1;
        return Xk.hasText || Sk ? (0, dk.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, dk.jsxs)("div", {
            ref: Gk,
            className: "RightInfoStack",
            children: [Sk && (0, dk.jsx)(jk, {
              goals: Sk
            }), (0, dk.jsx)(YK, {
              ref: Qk,
              text: Xk,
              className: ik()("RightInfoDiv", {
                Scrollable: Pk && (Jk.before || Jk.after),
                MoreBelow: Jk.after
              }),
              children: (0, dk.jsx)("div", {
                className: "RightInfoDivInner",
                "data-ranks": pk ? "" : void 0,
                children: null === lk ? (0, dk.jsx)(Yk.c, {
                  text: xk
                }) : lk.map(((kk, ek) => {
                  let {
                    kind: Ck,
                    needs: Xk,
                    hasRank: Sk,
                    isUnranked: Tk,
                    pieces: wk
                  } = kk;
                  const Gk = pk && Sk,
                    Vk = Gk && !Tk ? wk.slice(2, 4) : null;
                  return (0, dk.jsxs)("div", {
                    className: "RightInfoRow",
                    "data-row": Ck,
                    "data-needs": Xk,
                    "data-rank": Gk ? "" : void 0,
                    "data-lead": pk && ek < nk ? "" : void 0,
                    children: [(0, dk.jsx)(Yk.c, {
                      text: Gk ? wk.slice(0, 1) : wk,
                      className: ik()({
                        PlainText: "string" === typeof xk
                      })
                    }), Vk && (0, dk.jsx)(Yk.c, {
                      text: Vk
                    })]
                  }, ek)
                }))
              })
            })]
          })
        }) : null
      }))
  },
  8472: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      g: () => Vk,
      h: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(7056),
      wk = Ck(7059);

    function ik(kk, ek, Ck) {
      (0, Xk.useLayoutEffect)((() => {
        const Xk = document.documentElement.classList;
        return kk && (Xk.add("TouchHotbar"), Xk.toggle("TouchHotbarKeysAbove", "above" === ek), Xk.toggle("TouchHotbarBagOnly", "bagOnly" === ek), Xk.toggle("TouchHotbarHasBag", Ck)), (0, Tk.g)(), Sk.k.Xd(wk.b), () => {
          Xk.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarBagOnly", "TouchHotbarHasBag"), (0, Tk.g)(), (0, wk.r)()
        }
      }), [kk, ek, Ck])
    }

    function Gk(kk) {
      const ek = kk.documentElement.classList;
      return ek.contains("TouchHotbar") ? ek.contains("TouchHotbarKeysAbove") ? "above" : ek.contains("TouchHotbarBagOnly") ? "bagOnly" : "ends" : null
    }

    function Vk(kk, ek, Ck) {
      (0, Xk.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", ek), Sk.k.Xd(wk.b), () => {
        document.documentElement.classList.remove("TouchHotbarHasShop")
      })), [ek]), (0, Xk.useLayoutEffect)((() => {
        const ek = kk.current.closest(".BottomMiddleElements");
        return ek.classList.toggle("TouchInventoryOpen", Ck), () => {
          ek.classList.remove("TouchInventoryOpen")
        }
      }), [kk, Ck])
    }
  },
  43417: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => pk
    });
    var Xk = Ck(62),
      Sk = Ck(83),
      Tk = Ck(1363),
      wk = Ck.n(Tk),
      ik = Ck(21),
      Gk = Ck(6772),
      Vk = Ck(26),
      Yk = Ck(1510),
      dk = Ck(42922),
      uk = Ck(2417),
      Kk = Ck(13763),
      Qk = Ck(1414),
      Jk = Ck(5171),
      Pk = Ck(13713),
      xk = Ck(13748),
      ck = Ck(43363),
      Ak = Ck(4336),
      yk = Ck(13757),
      Uk = Ck(5578),
      Rk = (Ck(13776), Ck(2002)),
      lk = Ck(1402);

    function pk() {
      const {
        t: kk
      } = (0, Yk.D)(), {
        userContext: ek
      } = (0, Qk.b)(), Ck = (0, Xk.useMemo)((() => (0, Pk.n)((0, Jk.C)(ek))), [ek, ek.getOwnedCosmeticPacks(), ek.dailyDrop]), Tk = (0, Xk.useRef)(Ck);
      Tk.current = Ck;
      const [wk, pk] = (0, Xk.useState)(null), [fk, Zk] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        if ((0, Uk.i)(), "off" === (0, uk.m)("joinWarm")) return void(0, Kk.z)();
        const kk = "nearZero" === (0, xk.f)();
        let ek, Ck = !1,
          Xk = !1,
          Sk = () => {},
          wk = null,
          Yk = !1,
          Qk = "pending",
          Jk = null;
        const Rk = () => !Ck && (0, dk.i)() && !ik.b.get("isAppSkipped"),
          lk = () => {
            const kk = (0, Pk.f)(Tk.current),
              ek = kk.join(" ");
            if (null === Jk || Jk.urls !== ek) {
              const Ck = {
                urls: ek,
                decoded: "pending"
              };
              Jk = Ck, (0, yk.i)(kk, yk.d, {
                lowPriority: !0
              }).then((kk => {
                Ck.decoded = kk, ak()
              }))
            }
            return "decoded" === Jk.decoded
          },
          nk = () => {
            let ek = !1;
            if (kk) {
              const kk = (0, Pk.l)(Tk.current),
                Xk = kk >= 0 && !(0, Uk.m)("emote wheel highlight");
              if (!(0, Uk.m)("emote wheel closed") || Xk && !Yk) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (Xk) {
                var Ck;
                if (lk()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: kk
                };
                ek = "pending" === (null === (Ck = Jk) || void 0 === Ck ? void 0 : Ck.decoded)
              }
            }
            const Xk = (0, ck.l)("all"),
              Sk = void 0 !== Xk ? (0, ck.k)(Xk) : (0, ck.m)();
            if (void 0 !== Sk) {
              if ("decoded" === Qk) return {
                kind: "line",
                look: Sk.look,
                line: Sk
              };
              ek = ek || "pending" === Qk
            }
            return ek ? "wait" : null
          },
          fk = (kk, ek) => {
            const Tk = performance.now(),
              ik = (0, Uk.q)(kk.look),
              Gk = Sk => {
                wk = null, Ck || ("line" === kk.kind ? Zk(null) : pk({
                  yd: !1,
                  highlightSlotIdx: null
                })), Sk && ik(), (0, Kk.x)(kk.look, Sk ? "drawn" : "cut short as the join's waits closed", performance.now() - Tk), ek(), Xk = !1
              };
            wk = () => {
              Sk(), Gk(!1)
            }, "line" === kk.kind ? Zk(kk.line) : (Yk = !0, pk({
              yd: !0,
              highlightSlotIdx: kk.highlightSlotIdx
            })), Sk = (0, yk.h)((() => {
              if ("emote wheel highlight" !== kk.look) return Gk(!0), void ak();
              const ek = setTimeout((() => {
                Gk(!0), ak()
              }), xk.b);
              Sk = () => {
                clearTimeout(ek)
              }
            }))
          };

        function ak() {
          if (Xk || !Rk()) return;
          const kk = nk();
          if ("wait" !== kk) {
            if (null === kk) return Yk = !1, void pk(null);
            Xk = !0, Sk = (0, yk.s)(yk.o, (kk => {
              const ek = Rk() ? nk() : null;
              if ("wait" === ek || null === ek) return kk(), Xk = !1, void ak();
              fk(ek, kk)
            }))
          }
        }
        const qk = () => {
            null !== wk ? wk() : (Sk(), Xk = !1)
          },
          bk = () => {
            qk(), Yk = !1, pk(null)
          };
        (0, Ak.i)(), (0, yk.i)(Object.values(Ak.b), ck.e, {
          lowPriority: !0
        }).then((kk => {
          Qk = kk, ak()
        })), lk();
        const rk = (0, dk.k)((() => {
            clearTimeout(ek), (0, dk.i)() ? ak() : ek = setTimeout((() => {
              (0, dk.i)() || bk()
            }), 0)
          })),
          Mk = Gk.c.onShownPackChange(Uk.i),
          jk = Vk.k.subscribe("appManagerUpdated|isAppSkipped", (kk => {
            kk ? bk() : ak()
          }));
        return ak(), () => {
          Ck = !0, clearTimeout(ek), rk(), Mk(), Vk.k.unsubscribe(jk), qk()
        }
      }), []), (0, lk.jsxs)(lk.Fragment, {
        children: [null !== wk && (0, Sk.createPortal)((0, lk.jsx)(nk, {
          slots: Ck,
          look: wk,
          centreLabel: (0, Pk.g)(Ck, wk.highlightSlotIdx, kk)
        }), (0, Rk.d)()), null !== fk && (0, lk.jsx)(ck.g, {
          ...fk
        })]
      })
    }

    function nk(kk) {
      let {
        slots: ek,
        look: Ck,
        centreLabel: Sk
      } = kk;
      const Tk = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => {
        var kk;
        null === (kk = Tk.current) || void 0 === kk || kk.toggleAttribute("inert", !0)
      }), []), (0, lk.jsx)("div", {
        ref: Tk,
        className: wk()((0, Pk.k)({
          closed: !0,
          closedDrawing: Ck.yd,
          closedHighlight: null !== Ck.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, lk.jsx)(Pk.e, {
          slots: ek,
          highlightedSlotIdx: Ck.highlightSlotIdx,
          centreLabel: Sk
        })
      })
    }
  },
  43402: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ek
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(758),
      ik = Ck(10323),
      Gk = Ck(2816),
      Vk = Ck(2824),
      Yk = Ck(1510),
      dk = Ck(4924),
      uk = Ck(43409),
      Kk = Ck(2975),
      Qk = Ck(116),
      Jk = Ck(26),
      Pk = Ck(43012),
      xk = Ck(413),
      ck = Ck(745),
      Ak = Ck(447),
      yk = Ck(1573),
      Uk = Ck(2972);

    function Rk(kk, ek) {
      var Ck;
      let {
        name: Xk,
        ranks: Sk,
        cosmetics: Tk
      } = kk;
      const wk = (null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.tags) && void 0 !== Ck ? Ck : []).flatMap((kk => 0 === kk.length ? kk : [...kk, String.fromCharCode(8198)])),
        ik = (null === Tk || void 0 === Tk ? void 0 : Tk.nameColour) === xk.d || null === Tk || void 0 === Tk ? void 0 : Tk.nameColour;
      return [...wk, ...(0, ck.r)(Sk, Xk, ik)]
    }
    var lk = Ck(43014),
      pk = Ck(6188),
      nk = Ck(5548),
      fk = Ck(5539),
      Zk = Ck(5567),
      ak = Ck(4689),
      qk = Ck(7217),
      bk = Ck(2721),
      rk = Ck(1402);
    const Mk = (0, Xk.memo)((function(kk) {
      let {
        playerId: ek,
        player: Ck,
        row: Sk,
        columnKeys: wk,
        inTeamTable: ik,
        isOtherPlayer: Gk,
        isFriend: Vk,
        hiddenNames: Yk
      } = kk;
      const dk = (0, Xk.useRef)(null),
        {
          name: uk,
          cosmetics: xk
        } = Ck,
        ck = (0, pk.m)(Gk, uk, Yk),
        Ak = ik ? null : null === Sk || void 0 === Sk ? void 0 : Sk.colour,
        yk = (0, Xk.useMemo)((() => (0, Kk.e)(Ak, (kk => CSS.supports("color", kk)))), [Ak]);
      ! function(kk, ek, Ck) {
        (0, Xk.useLayoutEffect)((() => {
          const Ck = kk.current;
          if (!ek || !Ck) return;
          const Xk = [...Ck.querySelectorAll(".LobbyLeaderboardValueBg")],
            Sk = Xk.map((kk => kk.parentElement)),
            Tk = () => {
              const kk = Ck.offsetWidth,
                ek = Sk.map((kk => kk.offsetLeft + kk.clientLeft));
              Xk.forEach(((Ck, Xk) => {
                Ck.style.backgroundSize = `${kk}px 100%`, Ck.style.backgroundPosition = ek[0] - ek[Xk] + "px 0"
              }))
            };
          Tk();
          const wk = new ResizeObserver(Tk);
          for (const kk of Sk) wk.observe(kk);
          return () => {
            wk.disconnect();
            for (const kk of Xk) kk.style.backgroundSize = "", kk.style.backgroundPosition = ""
          }
        }), [kk, ek, Ck])
      }(dk, yk.backgroundImage, wk);
      const Uk = {
          icon: "flag",
          text: "general:report",
          onClick: () => {
            Jk.k.Xd("OpenReportMenu", {
              playerEId: ek,
              playerName: uk,
              Qw: null,
              serverChatMsgId: null
            })
          }
        },
        Mk = (0, Zk.e)(dk, (() => {
          var kk;
          return {
            ...(0, pk.i)(ek, uk),
            showLocation: !1,
            status: null,
            extraActions: [Uk],
            moderationActions: null === uk ? [] : (0, lk.e)(uk),
            friendRequestSource: "leaderboard",
            anchor: null !== (kk = dk.current.querySelector(".PlayerPfpAndName")) && void 0 !== kk ? kk : dk.current
          }
        }), [ek, uk], ck);
      return (0, rk.jsxs)("tr", {
        ref: dk,
        className: Tk()({
          LobbyLeaderboardOwnRow: !Gk
        }),
        "data-pad-focusable": ck || void 0,
        "data-pad-key": `player:${ek}`,
        [fk.g]: ck || void 0,
        onClick: ck ? Mk.toggle : void 0,
        onContextMenu: ck ? kk => {
          Mk.openOnContextMenu(kk, {
            atCursor: !0
          })
        } : void 0,
        onPointerDown: ck ? kk => {
          (0, nk.d)(kk, (() => (0, pk.i)(ek, uk).playerSocialPreview))
        } : void 0,
        children: [wk.map((kk => {
          var ek, Xk;
          return (0, rk.jsxs)("td", {
            className: Tk()("SmallTextBold", {
              LobbyLeaderboardNameColumn: "name" === kk,
              LobbyLeaderboardValueHighlighted: !Gk && ("name" === kk || !!Ak)
            }),
            children: [(0, rk.jsxs)("div", {
              className: "LobbyLeaderboardValueText",
              children: ["name" === kk && (0, rk.jsxs)("div", {
                className: "PlayerPfpAndName",
                children: [xk && (0, rk.jsx)(ak.e, {
                  cosmetics: xk
                }), (0, rk.jsx)(bk.c, {
                  text: Rk(Ck, Sk),
                  friendBadgeFor: Vk ? uk : void 0
                })]
              }), "name" !== kk && (0, rk.jsx)(bk.c, {
                text: null !== (ek = null === Sk || void 0 === Sk || null === (Xk = Sk.values) || void 0 === Xk ? void 0 : Xk[kk]) && void 0 !== ek ? ek : ""
              })]
            }), (0, rk.jsx)("div", {
              className: "LobbyLeaderboardValueBg",
              style: yk
            })]
          }, kk)
        })), Gk && !ck && (0, rk.jsx)(Pk.d, {
          triggerElementRef: dk,
          options: [{
            icon: Uk.icon,
            text: Uk.text,
            onPointerDown: Uk.onClick
          }, ...null === uk || Qk.featureFlags.useSocialFeatures ? [] : (0, qk.b)(null, uk)]
        })]
      })
    }));
    var jk = Ck(43412),
      Lk = Ck(8715),
      zk = Ck(1411),
      hk = Ck(1168);

    function Dk(kk) {
      return function(kk, ek) {
        return Math.round(kk / Math.max(1.35 * ek, 11))
      }(kk, (0, dk.V)(document))
    }
    const Ek = (0, Xk.memo)((function(kk) {
      let {
        fillsPage: ek = !1,
        teamColumns: Ck = null
      } = kk;
      const {
        t: Sk
      } = (0, Yk.D)(), dk = (0, jk.e)(), Kk = (0, Gk.i)("players"), Qk = (0, Gk.i)("lobbyLeaderboardRows"), Jk = (0, Gk.i)("hiddenPlayerNames"), Pk = (0, hk.m)(Dk), ck = (0, zk.s)() && null !== Ck, lk = (0, Xk.useRef)(new Map), pk = (0, Xk.useRef)(1), [, nk] = (0, Xk.useReducer)((kk => kk + 1), 0);
      (0, Xk.useEffect)((() => (0, Vk.b)(nk)), []);
      const fk = (0, Xk.useMemo)((() => Ck ? ["name", ...Ck] : Object.keys(null !== dk && void 0 !== dk ? dk : {}).filter((kk => !0 !== dk[kk].hidden))), [dk, Ck]);
      if (!dk) return null;
      const Zk = Object.keys(dk);
      Zk.sort(((kk, ek) => dk[kk].sortPriority - dk[ek].sortPriority));
      const ak = [...Kk.ids];
      ak.sort(((kk, ek) => {
        var Ck, Xk;
        const Sk = null === (Ck = Qk[kk]) || void 0 === Ck ? void 0 : Ck.values,
          Tk = null === (Xk = Qk[ek]) || void 0 === Xk ? void 0 : Xk.values;
        if (!Sk || !Tk) return 0;
        for (const wk of Zk) {
          const kk = Sk[wk],
            ek = Tk[wk];
          let Ck = 0;
          if ("string" == typeof kk && "string" == typeof ek ? Ck = kk.localeCompare(ek) : "number" == typeof kk && "number" == typeof ek ? Ck = kk - ek : "number" == typeof kk && "string" == typeof ek ? Ck = 1 : "string" == typeof kk && "number" == typeof ek && (Ck = -1), Ck) return Ck * ("ascending" === dk[wk].sortOrder ? 1 : -1)
        }
        return 0
      }));
      const qk = kk => {
        var ek, Ck;
        return null === (ek = Qk[kk]) || void 0 === ek || null === (Ck = ek.values) || void 0 === Ck ? void 0 : Ck[wk.E.team]
      };
      let Ek, sk = [ak];
      if (ek) {
        const kk = kk => {
            const ek = "object" === typeof kk ? [kk].flat() : [String(kk)];
            return function(kk, ek) {
              let Ck = .65 * Math.max(...kk.split("\n").map((kk => kk.length)));
              for (const Sk of ek)
                if ("object" === typeof Sk && "icon" in Sk) Ck += 1.8;
                else if ("object" === typeof Sk && "entityName" in Sk) {
                var Xk;
                Ck += 1.35 * (null !== (Xk = Sk.ranks) && void 0 !== Xk ? Xk : []).filter((kk => xk.k[kk].visible)).length
              } else(0, Ak.Ub)(Sk) && (Ck += (0, Uk.x)(Sk, 16).width / 16 + .7);
              return Ck
            }((0, uk.b)(Sk, ek, Jk), ek)
          },
          ek = fk.reduce(((ek, Ck) => {
            var Xk, Sk;
            const Tk = ak.map((ek => {
                var Xk, Sk, Tk;
                return kk("name" === Ck ? Rk(Kk.byId[ek], Qk[ek]) : null !== (Xk = null === (Sk = Qk[ek]) || void 0 === Sk || null === (Tk = Sk.values) || void 0 === Tk ? void 0 : Tk[Ck]) && void 0 !== Xk ? Xk : "")
              })),
              wk = Math.max(null !== (Xk = lk.current.get(Ck)) && void 0 !== Xk ? Xk : 0, kk(null !== (Sk = dk[Ck].displayName) && void 0 !== Sk ? Sk : ""), ...Tk);
            return lk.current.set(Ck, wk), ek + function(kk, ek) {
              return ("name" === kk ? Math.min(2 + Math.max(ek, .65 * yk.g), 32) : Math.min(ek, 24)) + 1
            }(Ck, wk)
          }), 0);
        Ck ? sk = function(kk, ek, Ck) {
          const Xk = new Map;
          for (const Tk of kk) {
            var Sk;
            const kk = ek(Tk);
            Xk.set(kk, [...null !== (Sk = Xk.get(kk)) && void 0 !== Sk ? Sk : [], Tk])
          }
          return [...Xk.values()].sort(((kk, ek) => Number(ek.includes(Ck)) - Number(kk.includes(Ck))))
        }(ak, qk, Kk.localId) : (sk = function(kk, ek, Ck, Xk) {
          const Sk = Math.min(Xk, Math.round(kk.length / 5)),
            Tk = Math.max(Sk, Math.round(kk.length / 7)),
            wk = Math.max(1, Math.min(Tk, Math.floor(Ck / ek)));
          return Array.from({
            length: wk
          }, ((ek, Ck) => kk.slice(Math.ceil(Ck * kk.length / wk), Math.ceil((Ck + 1) * kk.length / wk))))
        }(ak, ek, Pk, pk.current), pk.current = sk.length);
        const Xk = sk.map((kk => kk.length));
        Ek = {
          "--rows": Math.max(1, ck ? ak.length : Math.max(...Xk)),
          "--headings": ck ? sk.length : 1,
          "--tablesEms": (ck ? 1 : sk.length) * ek
        }
      }
      const Ik = kk => {
          var ek;
          const Ck = kk.includes(Kk.localId),
            Xk = kk.length,
            Tk = 1 === Xk ? Sk("lobbyManage:playerCountOne") : Sk("lobbyManage:playerCount", {
              count: String(Xk)
            });
          return (0, rk.jsxs)(rk.Fragment, {
            children: [(0, rk.jsx)("b", {
              children: (0, rk.jsx)(bk.c, {
                text: null !== (ek = qk(kk[0])) && void 0 !== ek ? ek : ""
              })
            }), Ck && Sk("lobbyManage:yourTeam"), Ck && !ck && " \u2022 ", !(Ck && ck) && Tk]
          })
        },
        tk = kk => fk.map((ek => {
          var Xk;
          const Sk = null !== Ck && "name" === ek;
          return {
            key: ek,
            header: (0, rk.jsxs)("div", {
              className: Tk()("LobbyLeaderboardHeaderText", {
                LobbyLeaderboardNameColumn: "name" === ek
              }),
              children: [Sk && Ik(kk), !Sk && (0, rk.jsx)(bk.c, {
                text: null !== (Xk = dk[ek].displayName) && void 0 !== Xk ? Xk : ""
              })]
            })
          }
        })),
        Wk = ik.e.lobbyLeaderboardInfo.name.displayName,
        Hk = !Ck && 1 === fk.length && dk[fk[0]].displayName === Wk;
      return (0, rk.jsx)("div", {
        className: Tk()("LobbyLeaderboard", {
          FillsPage: ek,
          NoHeadings: Hk,
          ByTeam: Ck,
          Stacked: ck
        }),
        children: (0, rk.jsx)("div", {
          className: "LobbyLeaderboardTables",
          style: Ek,
          children: sk.map(((kk, ek) => {
            var Xk;
            return (0, rk.jsx)(Lk.d, {
              columns: tk(kk),
              style: Ck ? {
                "--team": null === (Xk = Qk[kk[0]]) || void 0 === Xk ? void 0 : Xk.colour
              } : void 0,
              rows: kk,
              getRowKey: kk => kk,
              renderRow: kk => {
                const ek = Kk.byId[kk];
                return (0, rk.jsx)(Mk, {
                  playerId: kk,
                  player: ek,
                  row: Qk[kk],
                  columnKeys: fk,
                  inTeamTable: null !== Ck,
                  isOtherPlayer: kk !== Kk.localId,
                  isFriend: (0, Vk.c)(ek.name, Jk),
                  hiddenNames: Jk
                })
              }
            }, ek)
          }))
        })
      })
    }))
  },
  43409: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      f: () => wk
    });
    var Xk = Ck(156),
      Sk = Ck(1510);

    function Tk(kk, ek, Ck) {
      return ek.map((ek => {
        if ("string" === typeof ek) return ek;
        const Xk = "str" in ek ? ek.str : ek;
        return "string" === typeof Xk ? Xk : "entityName" in Xk ? Xk.entityName : "translationKey" in Xk ? kk(Xk.translationKey, (0, Sk.s)(Xk.params, Ck)) : ""
      })).join("")
    }

    function wk(kk, ek, Ck, Tk, wk) {
      return wk - Tk < 6e4 ? kk(`${Ck}JustNow`) : kk(Ck, {
        time: (0, Xk.X)((0, Sk.r)(ek, Ck), Tk, wk)
      })
    }
  },
  43340: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Rk,
      g: () => Uk
    });
    var Xk = Ck(4222),
      Sk = Ck(1994),
      Tk = Ck(62),
      wk = Ck(43343),
      ik = Ck(4167),
      Gk = Ck(1627),
      Vk = Ck(2756),
      Yk = Ck(2721),
      dk = Ck(2007),
      uk = Ck(1510),
      Kk = Ck(43349),
      Qk = Ck(1363),
      Jk = Ck.n(Qk),
      Pk = Ck(1797),
      xk = Ck(21),
      ck = Ck(1917),
      Ak = Ck(1596),
      yk = Ck(1402);
    const Uk = "SleepingOverlay";

    function Rk() {
      const {
        t: kk
      } = (0, uk.D)(), {
        hideAds: ek
      } = (0, xk.r)(["hideAds"]), [Ck, Qk] = (0, Tk.useState)(!1), [Rk, pk] = (0, Tk.useState)(null), [nk, fk] = (0, Tk.useState)(1), [Zk, ak] = (0, Tk.useState)(!1), [qk, bk] = (0, Tk.useState)(!1), rk = qk || ek, Mk = (0, Tk.useRef)(0), jk = (0, Tk.useRef)(!1), Lk = (0, Tk.useRef)(!1), zk = (0, Tk.useRef)(), hk = (0, Tk.useRef)(null);

      function Dk() {
        const kk = qk ? "Rested Speed" : null;
        Vk.gameBridge.send("wakeUp", rk ? null !== Rk && void 0 !== Rk ? Rk : kk : null), hk.current = null, Qk(!1), pk(null), fk(1), ak(!1), bk(!1)
      }

      function Ek() {
        return !Zk && (Dk(), !0)
      }
      return (0, Sk.h)("PlayerPhysicsTypeUpdate", (kk => {
        kk !== hk.current && (hk.current = kk, kk === wk.p.SLEEPING ? (Lk.current || (Mk.current = Vk.gameBridge.lookup("cameraZoom", null), Lk.current = !0), jk.current = !0, Vk.gameBridge.send("setCameraZoom", 3), Qk(!0), fk(function() {
          for (const kk of Vk.gameBridge.lookup("blocksStandingOn", null)) {
            if (Kk.c.leafBeds.includes(kk)) return console.log(`Found leaf bed: ${kk}`), 1;
            if (Kk.c.woolBeds.includes(kk)) return console.log(`Found woold bed: ${kk}`), 2;
            if (Kk.c.strongBeds.includes(kk)) return console.log(`Found strong bed ${kk}`), 3
          }
          return 1
        }())) : (Lk.current = !1, Qk(!1), pk(null), fk(1)))
      })), (0, Tk.useEffect)((() => () => {
        (0, Gk.n)(Uk)
      }), []), (0, Tk.useEffect)((() => {
        Ck ? (0, Gk.o)(Uk) : ((0, Gk.n)(Uk), jk.current && (Vk.gameBridge.send("setCameraZoom", Mk.current), jk.current = !1))
      }), [Ck]), (0, Ak.n)("overlay", zk, Ek, Ck), (0, yk.jsx)(Xk.d, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: Ck,
        timeout: 300,
        nodeRef: zk,
        unmountOnExit: !0,
        children: (0, yk.jsx)("div", {
          ref: zk,
          "data-click-sound": "off",
          onClick: kk => {
            Ek() && kk.stopPropagation()
          },
          children: (0, yk.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [ek && (0, yk.jsx)("div", {
              className: "SleepingOverlayChoosePerk",
              children: kk("classicGame:chooseARestedPerk")
            }), (0, yk.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: ik.g.map((Ck => (0, yk.jsxs)(lk, {
                restedEffect: Ck,
                BY: Rk,
                setChosenRestedEffect: pk,
                canClear: ek,
                children: [(0, yk.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, yk.jsx)(Yk.c, {
                    text: [{
                      icon: Ck
                    }]
                  }), ik.e[Ck].shortName]
                }), (0, yk.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: kk(ik.e[Ck].description, {
                    time: ik.e[Ck].effectLevelDurations[nk] / 6e4
                  })
                })]
              }, Ck)))
            }), (0, yk.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, yk.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, yk.jsxs)(dk.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: kk => {
                  rk ? Dk() : (ak(!0), (0, Pk.nb)((() => {
                    ak(!1), bk(!0)
                  }), !0)), kk.stopPropagation()
                },
                loading: Zk,
                children: [!rk && (0, yk.jsxs)(yk.Fragment, {
                  children: [(0, yk.jsx)(ck.c, {
                    name: "film"
                  }), " ", kk("classicGame:watchAdToGetRestedPerk")]
                }), rk && kk("classicGame:wakeUp")]
              }), (0, yk.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, yk.jsx)("div", {
                  className: Jk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === nk
                  }),
                  children: (0, yk.jsx)(Yk.c, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, yk.jsx)("div", {
                  className: Jk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === nk
                  }),
                  children: (0, yk.jsx)(Yk.c, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, yk.jsx)("div", {
                  className: Jk()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === nk
                  }),
                  children: (0, yk.jsx)(Yk.c, {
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
    const lk = (0, Tk.memo)((function(kk) {
      let {
        children: ek,
        restedEffect: Ck,
        BY: Xk,
        setChosenRestedEffect: Sk,
        canClear: Tk
      } = kk;
      return Ck === Xk ? (0, yk.jsx)(dk.i, {
        onClick: kk => {
          Tk && Sk(null), kk.stopPropagation()
        },
        children: ek
      }) : (0, yk.jsx)(dk.g, {
        onClick: kk => {
          Sk(Ck), kk.stopPropagation()
        },
        children: ek
      })
    }))
  },
  43051: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      f: () => Qk,
      h: () => Ak,
      i: () => xk,
      m: () => ck,
      n: () => Pk,
      r: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(43048),
      ik = Ck(26),
      Gk = Ck(4737),
      Vk = Ck(1588),
      Yk = Ck(7059),
      dk = Ck(43054),
      uk = Ck(1402);

    function Kk(kk, ek) {
      const Ck = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => (wk.l.set(kk, Ck.current, ek), () => {
        wk.l.set(kk, null)
      })), [kk, ek]), Ck
    }
    const Qk = {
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
      Jk = (0, Xk.forwardRef)((function(kk, ek) {
        let {
          slot: Ck,
          canvasZone: Sk = !1,
          lit: wk = !1,
          label: Gk,
          className: Vk,
          children: dk,
          ...Kk
        } = kk;
        return (0, Xk.useEffect)((() => (ik.k.Xd(Yk.b), Yk.r)), []), (0, uk.jsx)("div", {
          ref: ek,
          className: Tk()("TouchKeyHit", `TouchSlot${Ck}`, Vk, {
            CanvasZone: Sk
          }),
          ...Kk,
          children: (0, uk.jsxs)("div", {
            className: Tk()("TouchKey", {
              Lit: wk,
              Labelled: void 0 !== Gk
            }),
            children: [dk, void 0 !== Gk && (0, uk.jsx)("span", {
              className: "TouchKeyLabel",
              children: Gk
            })]
          })
        })
      }));

    function Pk(kk, ek) {
      (0, Xk.useEffect)((() => () => {
        ek.current && (ek.current = !1, (0, Gk.s)(kk, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function xk(kk) {
      const ek = ek => Ck => {
        (0, Vk.h)(Ck.currentTarget, ek), kk(ek, Ck.nativeEvent)
      };
      return {
        onPointerDown: ek(!0),
        onPointerUp: ek(!1),
        onPointerCancel: ek(!1)
      }
    }

    function ck(kk, ek) {
      const Ck = (0, Xk.useRef)(!1);
      Pk(kk, Ck);
      const Sk = (0, Xk.useRef)(null),
        Tk = (ek, Xk) => {
          ek && Ck.current && (0, Gk.s)(kk, !1, Xk), Ck.current = ek, (0, Gk.s)(kk, ek, Xk)
        },
        wk = () => {
          Ck.current && (Sk.current && (0, Vk.h)(Sk.current, !1), Tk(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Xk.useEffect)((() => {
        ek || wk()
      }), [ek]);
      const ik = (0, dk.e)(wk, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Sk,
        handlers: {
          ...ik,
          ...xk(Tk)
        }
      }
    }

    function Ak(kk, ek) {
      return kk.filter((kk => null !== kk)).slice(0, ek.length).map(((kk, Ck) => {
        const Sk = ek[Ck];
        return (0, uk.jsx)(Xk.Fragment, {
          children: kk.render(Sk)
        }, `${kk.id}:${Sk}`)
      }))
    }
  },
  8715: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1402);

    function ik(kk) {
      let {
        columns: ek,
        rows: Ck,
        getRowKey: Sk,
        renderRow: ik,
        className: Gk,
        style: Vk
      } = kk;
      return (0, wk.jsxs)("table", {
        className: Tk()("Table", Gk),
        style: Vk,
        children: [(0, wk.jsx)("thead", {
          children: (0, wk.jsx)("tr", {
            children: ek.map((kk => (0, wk.jsx)("th", {
              children: kk.header
            }, kk.key)))
          })
        }), (0, wk.jsx)("tbody", {
          children: Ck.map(((kk, ek) => (0, wk.jsx)(Xk.Fragment, {
            children: ik(kk, ek)
          }, Sk(kk))))
        })]
      })
    }
  },
  42985: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => ik,
      h: () => Vk
    });
    var Xk = Ck(62);
    const Sk = new Set,
      Tk = new Set;

    function wk() {
      for (const kk of Tk) kk()
    }

    function ik(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Xk.useEffect)((() => kk ? function() {
        const kk = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Sk.add(kk), wk(), () => {
          Sk.delete(kk) && wk()
        }
      }(ek) : void 0), [kk, ek]), (0, Xk.useEffect)((() => {
        kk && wk()
      }), [kk, Ck])
    }

    function Gk() {
      const kk = [];
      for (const {
          element: Ck
        }
        of Sk) {
        var ek;
        if (null === Ck) return {
          anywhere: !0,
          boxes: []
        };
        const Xk = null === (ek = Ck.current) || void 0 === ek ? void 0 : ek.getBoundingClientRect();
        Xk && Xk.width > 0 && kk.push(Xk)
      }
      return {
        anywhere: !1,
        boxes: kk
      }
    }

    function Vk(kk) {
      return Tk.add(kk), () => {
        Tk.delete(kk)
      }
    }
  },
  43108: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(13626),
      Tk = Ck(2816);

    function wk(kk) {
      (0, Tk.c)("shotDamageToShow", kk);
      const ek = (0, Xk.useRef)(kk);
      (0, Xk.useLayoutEffect)((() => {
        ek.current = kk
      })), (0, Xk.useEffect)((() => (0, Sk.o)((() => {
        ek.current()
      }))), [])
    }
  },
  43054: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk
    });
    var Xk = Ck(62);
    const Sk = new Set;

    function Tk(kk) {
      const ek = new Set(Array.from(kk.touches, (kk => kk.identifier)));
      for (const Ck of Sk) {
        for (const kk of Ck.ids) ek.has(kk) || Ck.ids.delete(kk);
        if (0 === Ck.ids.size) {
          Sk.delete(Ck);
          Ck.pressesOnPointerDown && "touchstart" === kk.type && Array.from(kk.changedTouches).some((kk => kk.target instanceof Node && Ck.element.contains(kk.target))) || Ck.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const ik of ["touchstart", "touchmove"]) window.addEventListener(ik, Tk, {
        capture: !0,
        passive: !0
      });

    function wk(kk) {
      let {
        pressesOnPointerDown: ek = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ck = (0, Xk.useRef)(kk);
      Ck.current = kk;
      const Tk = (0, Xk.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: ek,
        release: () => {
          Ck.current()
        }
      });
      (0, Xk.useEffect)((() => {
        const kk = Tk.current;
        return () => {
          Sk.delete(kk), kk.ids.clear()
        }
      }), []);
      const wk = kk => {
        const ek = Tk.current;
        for (const Ck of Array.from(kk.changedTouches)) ek.ids.delete(Ck.identifier);
        0 === ek.ids.size && Sk.delete(ek)
      };
      return {
        onTouchStart: kk => {
          const ek = Tk.current;
          ek.element = kk.currentTarget;
          for (const Ck of Array.from(kk.changedTouches)) Ck.target instanceof Node && kk.currentTarget.contains(Ck.target) && ek.ids.add(Ck.identifier);
          ek.ids.size > 0 && Sk.add(ek)
        },
        onTouchEnd: wk,
        onTouchCancel: wk
      }
    }
  },
  43072: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => Sk,
      g: () => Tk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      return ik(kk, Gk)
    }

    function Tk(kk) {
      return ik(kk, Vk)
    }

    function wk(kk) {
      return `${Math.floor(kk/60)}:${String(kk%60).padStart(2,"0")}`
    }

    function ik(kk, ek) {
      const [, Ck] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        if (0 === kk) return;
        const Xk = window.setInterval((() => {
          const Xk = ek(kk);
          Ck((ek => (null === ek || void 0 === ek ? void 0 : ek.endsAt) === kk && ek.value === Xk ? ek : {
            endsAt: kk,
            value: Xk
          }))
        }), 250);
        return () => {
          window.clearInterval(Xk)
        }
      }), [kk, ek]), ek(kk)
    }

    function Gk(kk) {
      return (kk - performance.now()) / 1e3
    }

    function Vk(kk) {
      return Math.max(0, Math.ceil(Gk(kk)))
    }
  },
  43148: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2391),
      ik = Ck(2007),
      Gk = Ck(2019),
      Vk = Ck(1917),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        label: ek,
        icon: Ck,
        placeholder: Sk,
        onSubmit: dk
      } = kk;
      const uk = (0, Xk.useRef)(null),
        [Kk, Qk] = (0, Xk.useState)(""),
        [Jk, Pk] = (0, Xk.useState)("Enter"),
        [xk, ck] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        if ("Success" !== Jk && "Error" !== Jk) return;
        const kk = setTimeout((() => {
          "Success" === Jk && uk.current && (uk.current.value = "", Qk("")), Pk("Enter")
        }), "Success" === Jk ? 1e3 : 4e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Jk]);
      const Ak = () => {
        const kk = Kk.trim();
        "" !== kk && "Enter" === Jk && (Pk("Loading"), dk(kk).then((kk => {
          uk.current && ("error" in kk ? null === kk.error ? Pk("Enter") : (ck(kk.error), Pk("Error")) : Pk("Success"))
        })))
      };
      return (0, Yk.jsxs)("div", {
        className: "PlayerNameField",
        onKeyDown: kk => {
          kk.target === uk.current && "Escape" !== kk.key && kk.stopPropagation()
        },
        children: [(0, Yk.jsxs)("div", {
          className: Tk()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Jk}`),
          children: ["Loading" === Jk && (0, Yk.jsx)(Gk.b, {}), "Success" === Jk && (0, Yk.jsx)(Vk.c, {
            name: "check"
          }), "Error" === Jk && xk]
        }), (0, Yk.jsxs)("div", {
          className: "PlayerSearch",
          children: [(0, Yk.jsx)(wk.c, {
            className: "PlayerSearchInput",
            domRef: uk,
            maxLength: 32,
            placeholderText: Sk,
            ariaLabel: Sk,
            stopPropagation: !1,
            onValueChange: kk => {
              Qk(kk)
            },
            onEnter: Ak
          }), (0, Yk.jsxs)(ik.d, {
            className: "PlayerSearchInputButton SmallTextLight",
            disabled: "Enter" !== Jk || "" === Kk.trim(),
            onClick: Ak,
            children: [(0, Yk.jsx)(Vk.c, {
              name: Ck
            }), " ", ek]
          })]
        })]
      })
    }
  },
  43133: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => dk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1917),
      Gk = Ck(1402);
    const Vk = {
        unlisted: "link",
        public: "globe",
        whitelist: "user-check",
        private: "lock"
      },
      Yk = ["unlisted", "public", "whitelist", "private"];

    function dk(kk) {
      let {
        visibility: ek,
        onPick: Ck
      } = kk;
      const {
        t: Sk
      } = (0, wk.D)(), dk = (0, Xk.useRef)([]);
      return (0, Gk.jsx)("div", {
        className: "WorldSocialTiles",
        role: "group",
        "aria-label": Sk("worldSocial:whoCanJoin"),
        children: Yk.map(((kk, Xk) => {
          const wk = kk === ek;
          return (0, Gk.jsxs)("button", {
            ref: kk => {
              dk.current[Xk] = kk
            },
            type: "button",
            className: Tk()("WorldSocialTile", {
              WorldSocialTileSelected: wk
            }),
            "aria-pressed": wk,
            tabIndex: wk ? 0 : -1,
            onKeyDown: kk => {
              ((kk, ek) => {
                const Ck = "ArrowRight" === kk.key || "ArrowDown" === kk.key ? 1 : "ArrowLeft" === kk.key || "ArrowUp" === kk.key ? -1 : 0;
                var Xk;
                0 !== Ck && (kk.preventDefault(), null === (Xk = dk.current[(ek + Ck + Yk.length) % Yk.length]) || void 0 === Xk || Xk.focus())
              })(kk, Xk)
            },
            onClick: () => {
              Ck(kk)
            },
            children: [(0, Gk.jsx)("span", {
              className: "WorldSocialTileIcon",
              children: (0, Gk.jsx)(ik.c, {
                name: Vk[kk]
              })
            }), (0, Gk.jsxs)("span", {
              className: "WorldSocialTileText",
              children: [(0, Gk.jsx)("span", {
                className: "WorldSocialTileTitle",
                children: Sk(`worldSocial:${kk}`)
              }), (0, Gk.jsx)("span", {
                className: "WorldSocialTileDescription",
                children: Sk(`worldSocial:${kk}Description`)
              })]
            })]
          }, kk)
        }))
      })
    }
  },
  43140: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik
    });
    var Xk = Ck(1510),
      Sk = Ck(6028),
      Tk = Ck(7495),
      wk = Ck(1402);

    function ik(kk) {
      let {
        pd: ek,
        children: Ck,
        ...ik
      } = kk;
      const {
        t: Gk
      } = (0, Xk.D)();
      return (0, wk.jsx)("div", {
        className: "WhitelistTickRow",
        "data-click-sound": "on",
        onClick: () => {
          ek.onChange(!ek.on)
        },
        children: (0, wk.jsx)(Sk.g, {
          ...ik,
          opensProfileCard: !1,
          children: (0, wk.jsxs)("div", {
            className: "WhitelistTickRowActions",
            "data-click-sound": "off",
            onClick: kk => {
              kk.stopPropagation()
            },
            children: [Ck, (0, wk.jsx)("label", {
              className: "WhitelistTickRowTick",
              children: (0, wk.jsx)(Tk.b, {
                checked: ek.on,
                disabled: !1,
                ariaLabel: Gk("worldSocial:letJoin", {
                  playerName: ik.playerSocialPreview.name
                }),
                onChange: kk => {
                  ek.onChange(kk.target.checked)
                }
              })
            })]
          })
        })
      })
    }
  },
  43130: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ck
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(2278),
      Gk = Ck(116),
      Vk = Ck(21),
      Yk = Ck(2043),
      dk = Ck(6077),
      uk = Ck(7410),
      Kk = Ck(39969),
      Qk = Ck(2007),
      Jk = Ck(1917),
      Pk = Ck(1579),
      xk = Ck(1402);

    function ck(kk) {
      let {
        worldCode: ek,
        message: Ck,
        discordInvite: Sk,
        pending: ck
      } = kk;
      const {
        t: Ak
      } = (0, wk.D)(), {
        isTouchScreen: yk
      } = (0, Vk.r)(["isTouchScreen"]), [Uk] = (0, Xk.useState)(yk), Rk = Gk.featureFlags.canUseInviteLinks || (0, dk.d)(), lk = (0, Kk.j)(Rk && null === Ck), [pk, nk] = (0, dk.k)(), fk = (0, Xk.useRef)(null);
      if (null !== Ck) return (0, xk.jsxs)("div", {
        className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
        children: [(0, xk.jsx)(Jk.c, {
          name: "lock"
        }), (0, xk.jsx)("span", {
          children: Ck
        })]
      });
      const Zk = Rk ? lk : ek,
        ak = Uk && Rk && (0, dk.e)(),
        qk = kk => {
          null !== Zk && (0, dk.g)(Zk, {
            useShareSheet: kk,
            shareText: Ak("socialBar:worldLinkShareText"),
            onOutcome: kk => {
              if ((0, Yk.reportAnalyticsClick)({
                  id: "world_social.copy_link",
                  value: "copied" !== kk || Rk ? kk : "code"
                }), "copied" === kk) nk();
              else if ("failed" === kk) {
                var ek;
                null === (ek = fk.current) || void 0 === ek || ek.focus(), ik.i.showMessage({
                  translationKey: "partyBar:copyFailed"
                })
              }
            }
          })
        };
      return (0, xk.jsxs)("div", {
        className: Tk()("WorldSocialLinkRow", {
          WorldSocialLinkRowShares: ak
        }),
        children: [!Rk && (0, xk.jsx)("span", {
          className: "WorldSocialCodeLabel",
          children: Ak("worldSocial:worldCode")
        }), (0, xk.jsx)(Pk.e, {
          as: "input",
          level: 2,
          surface: "input",
          ref: fk,
          className: "WorldSocialLink",
          readOnly: !0,
          value: null !== Zk && void 0 !== Zk ? Zk : "",
          "aria-label": Ak(Rk ? "worldSocial:worldLink" : "worldSocial:worldCode"),
          onFocus: kk => {
            kk.currentTarget.select()
          }
        }), (0, xk.jsxs)(Qk.d, {
          className: "WorldSocialCopy",
          disabled: ck || null === Zk,
          onClick: () => {
            qk(!1)
          },
          children: [(0, xk.jsx)(Jk.c, {
            name: pk ? "check" : "copy"
          }), " ", Ak(pk ? "general:copied" : "general:copy")]
        }), Sk && (0, xk.jsxs)(Qk.d, {
          className: "WorldSocialCopy",
          disabled: ck,
          onClick: uk.openDiscordInvite,
          children: [(0, xk.jsx)(Jk.c, {
            name: "user-plus"
          }), " ", Ak("general:invite")]
        }), ak && (0, xk.jsxs)(Qk.d, {
          className: "WorldSocialShare",
          disabled: ck || null === Zk,
          onClick: () => {
            qk(!0)
          },
          children: [(0, xk.jsx)(Jk.c, {
            name: "up-from-bracket"
          }), " ", Ak("worldSocial:share")]
        })]
      })
    }
  },
  43138: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Kk,
      d: () => uk,
      g: () => dk
    });
    var Xk = Ck(413),
      Sk = Ck(1510),
      Tk = Ck(2261),
      wk = Ck(6028),
      ik = Ck(5535),
      Gk = Ck(2007),
      Vk = Ck(43140),
      Yk = Ck(1402);

    function dk(kk, ek) {
      var Ck;
      return {
        isError: !1,
        name: kk,
        ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
        cosmetics: null !== ek && void 0 !== ek ? ek : {},
        nameColour: null !== (Ck = null === ek || void 0 === ek ? void 0 : ek.nameColour) && void 0 !== Ck ? Ck : Xk.d,
        location: {
          status: "offline"
        }
      }
    }

    function uk(kk) {
      let {
        player: ek,
        isFriend: Ck = !1,
        status: Xk,
        showLocation: Gk = void 0 === Xk,
        pd: dk,
        onSendFriendRequest: uk,
        actions: Kk,
        zIndex: Qk
      } = kk;
      const {
        t: Jk
      } = (0, Sk.D)();
      let Pk = Xk;
      null !== dk && void 0 !== dk && dk.on && (Pk = (0, Yk.jsxs)(Yk.Fragment, {
        children: [null !== Xk && void 0 !== Xk ? Xk : (0, Yk.jsx)(ik.e, {
          socialPreview: ek
        }), (0, Yk.jsxs)("span", {
          className: "WorldSocialCanJoin",
          children: [" \xb7 ", Jk("worldSocial:canJoin")]
        })]
      }));
      const xk = {
        playerSocialPreview: ek,
        isFriend: Ck,
        hideFriendBadge: !0,
        onFriendRemoved: Ck ? kk => {
          Tk.e.removeFriendFromState(kk)
        } : void 0,
        status: Pk,
        showLocation: Gk,
        onSendFriendRequest: uk,
        zIndex: Qk
      };
      return dk ? (0, Yk.jsx)(Vk.d, {
        ...xk,
        pd: dk,
        children: Kk
      }) : (0, Yk.jsx)(wk.g, {
        ...xk,
        opensProfileCard: !1,
        children: Kk || void 0
      })
    }

    function Kk(kk) {
      let {
        row: ek,
        pd: Ck,
        canInvite: Xk,
        pending: Tk,
        invited: wk,
        onInvite: ik,
        zIndex: Vk
      } = kk;
      const {
        t: dk
      } = (0, Sk.D)(), Kk = "online" === ek.place ? Gk.d : Gk.g;
      return (0, Yk.jsx)(uk, {
        player: ek.friend,
        isFriend: !0,
        status: "here" === ek.place ? dk("worldSocial:inThisWorld") : void 0,
        showLocation: !0,
        pd: Ck,
        zIndex: Vk,
        actions: Xk && (0, Yk.jsx)(Kk, {
          className: "WorldSocialInvite SmallTextLight",
          disabled: Tk || wk,
          onClick: ik,
          ariaLabel: `${dk("worldSocial:invite")} ${ek.friend.name}`,
          children: dk(wk ? "worldSocial:invited" : "worldSocial:invite")
        })
      })
    }
  },
  43119: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => Gk,
      j: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(3259),
      Tk = Ck(2792),
      wk = Ck(1420),
      ik = Ck(2278);

    function Gk(kk) {
      const ek = {
        lobbyName: kk,
        answer: null,
        response: Sk.d.getSocialSettings(kk)
      };
      return ek.response.then((kk => {
        ek.answer = kk
      })), ek
    }
    const Vk = new Map;

    function Yk(kk) {
      Vk.set(kk.lobbyName, kk)
    }
    const dk = new Map;

    function uk() {
      var kk, ek;
      return null !== (kk = null === (ek = wk.userContextManager.peekCurrentUserContextOwner()) || void 0 === ek ? void 0 : ek.whamm) && void 0 !== kk ? kk : null
    }

    function Kk(kk) {
      const [ek] = (0, Xk.useState)((() => function(kk) {
        var ek;
        const Ck = null !== (ek = Vk.get(kk)) && void 0 !== ek ? ek : null;
        return null !== Ck && void 0 !== Ck && Ck.answer && "error" in Ck.answer ? null : Ck
      }(kk))), [Ck] = (0, Xk.useState)((() => function(kk, ek) {
        if (null !== ek && void 0 !== ek && ek.answer && "settings" in ek.answer) return {
          settings: ek.answer.settings,
          cached: !1
        };
        const Ck = function(kk) {
          var ek;
          if (!kk) return null;
          const Ck = "owner" === kk.you.role || "coOwner" === kk.you.role;
          return {
            visibility: kk.visibility,
            canManage: Ck,
            whitelist: Ck ? [...null !== (ek = kk.whitelist) && void 0 !== ek ? ek : []] : []
          }
        }(Tk.c.get("lobbyManage"));
        if (Ck) return {
          settings: Ck,
          cached: !1
        };
        const Xk = dk.get(kk),
          Sk = uk(),
          wk = Xk && null !== Sk && Xk.account === Sk && !Xk.settings.canManage ? Xk.settings : null;
        return {
          settings: wk,
          cached: null !== wk
        }
      }(kk, ek))), [wk, Gk] = (0, Xk.useState)(Ck.settings), [Yk, Kk] = (0, Xk.useState)(null === Ck.settings || Ck.cached), [Qk, Jk] = (0, Xk.useState)(!0), Pk = (0, Xk.useRef)(wk);
      Pk.current = wk;
      const xk = (0, Xk.useRef)(Ck.cached),
        ck = (0, Xk.useRef)(0),
        Ak = (0, Xk.useRef)(0),
        yk = (0, Xk.useRef)(!1),
        Uk = (0, Xk.useRef)(!0),
        Rk = (0, Xk.useCallback)(((ek, Ck) => {
          xk.current = !1, null !== Ck && Ck === uk() && dk.set(kk, {
            account: Ck,
            settings: ek
          })
        }), [kk]),
        lk = (0, Xk.useCallback)((async ek => {
          const Ck = ++ck.current,
            Xk = uk(),
            Tk = await (null !== ek && void 0 !== ek ? ek : Sk.d.getSocialSettings(kk));
          Uk.current && Ck === ck.current && (Jk(!1), Kk(!1), "error" in Tk ? xk.current && (xk.current = !1, dk.delete(kk), Pk.current = null, Gk(null)) : (Rk(Tk.settings, Xk), Gk(Tk.settings)))
        }), [kk, Rk]),
        pk = (0, Xk.useCallback)((() => {
          Jk(!0), lk()
        }), [lk]),
        nk = (0, Xk.useCallback)((() => {
          Ak.current > 0 ? yk.current = !0 : lk()
        }), [lk]);
      (0, Xk.useEffect)((() => (Uk.current = !0, Vk.delete(kk), Jk(!0), lk(null === ek || void 0 === ek ? void 0 : ek.response), () => {
        Uk.current = !1
      })), [lk, kk, ek]);
      const fk = kk => {
        ck.current++, xk.current = !1, Jk(!1), Kk(!1), Pk.current = kk, Gk(kk)
      };
      return {
        settings: wk,
        unconfirmed: Yk,
        loading: Qk,
        retry: pk,
        refresh: nk,
        change: async function(ek, Ck) {
          let {
            quiet: Xk = !1,
            onAnswer: Tk
          } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
          const wk = Pk.current;
          if (null === wk) return !1;
          const Gk = uk();
          fk(Ck(wk)), Ak.current > 0 && (yk.current = !0), Ak.current++;
          const Vk = await Sk.d.setSocialSettings(kk, ek);
          Ak.current--;
          const Yk = !("error" in Vk);
          if (!Uk.current) return Yk;
          if (null === Tk || void 0 === Tk || Tk(Vk), Xk);
          else if ("error" in Vk) ik.i.showMessage({
            translationKey: Vk.error
          });
          else
            for (const kk of Vk.notFound) ik.i.showMessage({
              translationKey: "worldSocial:notFound",
              params: {
                playerName: kk
              }
            });
          if (Ak.current > 0) return Yk;
          const dk = yk.current;
          return yk.current = !1, !dk && "settings" in Vk ? (Rk(Vk.settings, Gk), fk(Vk.settings)) : (dk || fk(wk), lk()), Yk
        }
      }
    }
  },
  43121: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      const Ck = ek.toLowerCase();
      for (const Xk of kk)
        if (Xk.toLowerCase() === Ck) return !0;
      return !1
    }

    function Sk(kk, ek, Ck) {
      const Sk = [],
        Tk = [],
        wk = [];
      for (const ik of kk) !ik.isError && ik.name && ("inGame" === ik.location.status && ik.location.inLobbyName === ek || Xk(Ck, ik.name) ? Tk.push({
        friend: ik,
        place: "here"
      }) : "offline" === ik.location.status ? wk.push({
        friend: ik,
        place: "offline"
      }) : Sk.push({
        friend: ik,
        place: "online"
      }));
      return [...Sk, ...Tk, ...wk]
    }

    function Tk(kk, ek, Ck) {
      const Sk = [],
        Tk = kk.flatMap((kk => "here" === kk.place ? [kk.friend.name] : []));
      for (const wk of [...Tk, ...ek]) Xk(Sk, wk) || Xk(Ck, wk) || Sk.push(wk);
      return Sk
    }

    function wk(kk, ek) {
      return null === kk || void 0 === kk || !kk.canManage || Xk(kk.whitelist, ek) ? "none" : "whitelist" === kk.visibility ? "required" : "quiet"
    }

    function ik(kk) {
      if (null === kk) return !0;
      const {
        visibility: ek
      } = kk;
      return "public" === ek || "unlisted" === ek || "whitelist" === ek && kk.canManage
    }

    function Gk(kk, ek, Ck) {
      if (Ck) {
        const Ck = ek.filter((ek => !Xk(kk.whitelist, ek)));
        return {
          ...kk,
          whitelist: [...kk.whitelist, ...Ck]
        }
      }
      return {
        ...kk,
        whitelist: kk.whitelist.filter((kk => !Xk(ek, kk)))
      }
    }

    function Vk(kk, ek) {
      const Ck = [];
      for (let Xk = 0; Xk < kk.length; Xk += ek) Ck.push(kk.slice(Xk, Xk + ek));
      return Ck
    }
    Ck.d(ek, {
      e: () => ik,
      g: () => Tk,
      h: () => Sk,
      l: () => Xk,
      n: () => Vk,
      p: () => wk,
      t: () => Gk
    })
  },
  43058: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      i: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(1994);
    const wk = "crouchKeyHint";

    function ik(kk) {
      Sk.k.Xd(wk, kk)
    }

    function Gk() {
      const [kk, ek] = (0, Xk.useState)(!1), Ck = (0, Xk.useRef)(null);
      return (0, Tk.h)("crouchKeyHint", (kk => {
        null !== Ck.current && clearTimeout(Ck.current), ek(kk > 0), Ck.current = kk > 0 ? setTimeout((() => {
          ek(!1)
        }), kk) : null
      })), (0, Xk.useEffect)((() => () => {
        null !== Ck.current && clearTimeout(Ck.current)
      }), []), kk
    }
  },
  43395: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => dk,
      g: () => wk,
      h: () => uk,
      j: () => Yk,
      k: () => Vk,
      n: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(931);
    const Tk = {
      frame: kk => {
        const ek = requestAnimationFrame((() => {
          kk()
        }));
        return () => {
          cancelAnimationFrame(ek)
        }
      },
      afterFrame: kk => {
        const ek = setTimeout(kk, 0);
        return () => {
          clearTimeout(ek)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class wk {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk.h,
          ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk,
          Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = kk, this.page = ek, this.onHiddenMount = Ck, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (kk(), () => {}) : (ek ? this.waiting.unshift(kk) : this.waiting.push(kk), this.schedule(), () => {
          const ek = this.waiting.indexOf(kk);
          ek >= 0 && (this.waiting.splice(ek, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(kk) {
        this.finishing = !0, this.allMounted.length = 0;
        const ek = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? kk() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(ek))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? ek() : this.page.afterFrame(ek)
      }
      whenAllMounted(kk) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (kk(), () => {}) : (this.allMounted.push(kk), () => {
          const ek = this.allMounted.indexOf(kk);
          ek >= 0 && this.allMounted.splice(ek, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const ek = performance.now();
        for (; this.waiting.length > 0 && kk() && (this.mountNext(), !(performance.now() - ek >= 30)););
      }
      mountWhile(kk) {
        for (; this.waiting.length > 0 && kk();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((kk => {
          this.cancelIdle = null, this.mountForTask((() => kk.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const kk = this.waiting.shift(),
          ek = !this.shown,
          Ck = performance.now();
        try {
          kk()
        } finally {
          ek && this.onHiddenMount(performance.now() - Ck), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const kk of this.allMounted.splice(0)) kk()
        }
      }
      stop() {
        var kk, ek, Ck;
        null === (kk = this.cancelIdle) || void 0 === kk || kk.call(this), this.cancelIdle = null, null === (ek = this.cancelFrame) || void 0 === ek || ek.call(this), this.cancelFrame = null, null === (Ck = this.cancelAfterFrame) || void 0 === Ck || Ck.call(this), this.cancelAfterFrame = null
      }
    }
    let ik = null;

    function Gk(kk) {
      return ik = kk, () => {
        ik === kk && (ik = null)
      }
    }

    function Vk() {
      var kk;
      null === (kk = ik) || void 0 === kk || kk.hurry()
    }

    function Yk(kk) {
      null !== ik ? ik.finish(kk) : kk()
    }
    const dk = (0, Xk.createContext)(null);

    function uk(kk) {
      let {
        children: ek,
        first: Ck = !1
      } = kk;
      const Sk = (0, Xk.useContext)(dk),
        [Tk, wk] = (0, Xk.useState)(null === Sk);
      return (0, Xk.useEffect)((() => {
        if (!Tk && null !== Sk) return Sk.request((() => {
          wk(!0)
        }), Ck)
      }), [Ck, Tk, Sk]), Tk ? (0, Xk.createElement)(Xk.Fragment, null, ek) : null
    }
  },
  43412: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = Ck(62),
      Sk = Ck(4762);

    function Tk() {
      const kk = (0, Sk.i)("lobbyLeaderboardInfo");
      return (0, Xk.useMemo)((() => function(kk) {
        if (null === kk) return null;
        const ek = Object.entries(kk),
          Ck = ek.filter((kk => {
            let [, ek] = kk;
            return void 0 !== ek
          }));
        if (Ck.length === ek.length) return kk;
        const Xk = Object.fromEntries(Ck),
          Sk = Object.keys(kk).filter((kk => !Object.hasOwn(Xk, kk)));
        return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Sk.join(", ")}`), Xk
      }(kk)), [kk])
    }
  },
  43068: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk
    });
    var Xk = Ck(132),
      Sk = Ck(21),
      Tk = Ck(2816),
      wk = Ck(1797),
      ik = Ck(2079);

    function Gk() {
      const kk = (0, ik.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: ek,
          review: Ck
        } = (0, Tk.i)("connectedGame");
      return () => {
        Ck ? (0, ik.navigateToHomePage)() : (0, wk.ob)((() => {
          (0, Sk.n)("inGameReplay"), kk((0, Xk.d)(ek))
        }), "video_start")
      }
    }
  },
  43103: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    const Xk = [{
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

    function Sk(kk, ek, Ck) {
      const Sk = Math.abs(kk - ek),
        Tk = Date.now() - Ck;
      for (const wk of Xk)
        if (kk < wk.maxDist) return Sk >= wk.hardUpdateDist || Tk > wk.timeBetweenSoftChecks && Sk >= wk.softUpdateDist;
      return !1
    }
  },
  43378: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      i: () => uk
    });
    var Xk = Ck(435),
      Sk = Ck(34),
      Tk = Ck(10969);
    const wk = "replayFileKeptForReload",
      ik = "replayFileKeptForReloadAt",
      Gk = "replayFileKeptForReloadTab",
      Vk = 3e5,
      Yk = 5e3;
    async function dk(kk, ek) {
      const Ck = Date.now(),
        Tk = {
          at: Ck,
          bytes: kk,
          source: ek
        },
        Vk = await Promise.race([(async () => await Sk.d.setItem(ik, Ck) && Sk.d.setItem(wk, Tk))(), (0, Xk.P)(Yk).then((() => !1))]);
      Vk || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const dk = {
        at: Ck,
        od: Vk
      };
      Sk.g.setItem(Gk, dk)
    }
    async function uk() {
      var kk;
      const ek = Sk.g.getItem(Gk);
      null !== ek && Sk.g.removeItem(Gk);
      const Ck = Date.now(),
        Xk = await Sk.d.getItem(ik),
        Yk = null !== ek && Ck - ek.at <= Vk,
        dk = null !== ek && Xk === ek.at;
      let uk = null;
      if (null !== Xk && (dk || ("number" !== typeof Xk || Ck - Xk > Vk)) && (uk = Yk && dk && ek.od ? await Sk.d.getItem(wk) : null, await Promise.all([Sk.d.removeItem(ik), Sk.d.removeItem(wk)])), !Yk) return null;
      if ((null === (kk = uk) || void 0 === kk ? void 0 : kk.at) !== ek.at) throw new Error(Tk.d.replayNotKept.text);
      return {
        bytes: uk.bytes,
        source: uk.source
      }
    }
  },
  43372: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk,
      g: () => Tk,
      i: () => Sk
    });
    const Xk = [9];

    function Sk(kk) {
      return Xk.includes(kk)
    }

    function Tk(kk) {
      return null !== kk && kk >= 3 && kk < Xk[0]
    }
  },
  43368: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      g: () => Tk,
      i: () => Sk
    });
    const Xk = [.25, .5, 1, 2, 4, 8, 16];

    function Sk(kk, ek) {
      const Ck = Xk;
      let Sk = Ck.indexOf(kk);
      return -1 === Sk && (Sk = Ck.findIndex((ek => ek >= kk)), -1 === Sk && (Sk = Ck.length - 1)), "up" === ek ? Ck[Math.min(Sk + 1, Ck.length - 1)] : Ck[Math.max(Sk - 1, 0)]
    }

    function Tk(kk) {
      return kk <= Xk[0]
    }

    function wk(kk) {
      return kk >= Xk[Xk.length - 1]
    }
  },
  42994: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      f: () => Qk,
      j: () => Tk,
      k: () => Pk,
      l: () => ik,
      n: () => uk,
      p: () => Gk,
      s: () => xk,
      u: () => Vk,
      v: () => Kk
    });
    var Xk = Ck(26),
      Sk = Ck(1808);
    const Tk = "clientGameKillfeedChanged";
    let wk = null;

    function ik() {
      return (0, Sk.d)() ? null : wk
    }

    function Gk() {
      Xk.k.Xd(Tk)
    }

    function Vk(kk) {
      return wk = kk, Gk(), () => {
        wk === kk && (wk = null, Gk())
      }
    }
    const Yk = "clientGameBesideCornerChanged";
    let dk = !1;

    function uk() {
      return !(0, Sk.d)() && dk
    }

    function Kk() {
      return dk = !0, Xk.k.Xd(Yk), () => {
        dk = !1, Xk.k.Xd(Yk)
      }
    }
    const Qk = "clientGameHeldItemLabelChanged";
    let Jk = null;

    function Pk() {
      return (0, Sk.d)() ? null : Jk
    }

    function xk(kk) {
      return Jk = kk, Xk.k.Xd(Qk), () => {
        Jk === kk && (Jk = null, Xk.k.Xd(Qk))
      }
    }
  },
  42922: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik,
      h: () => wk,
      i: () => Gk,
      k: () => Vk
    });
    let Xk = 0;
    const Sk = new Set;

    function Tk() {
      for (const kk of [...Sk]) kk()
    }

    function wk(kk) {
      let ek = !0;
      Xk++, 1 === Xk && Tk();
      const Ck = () => {
        ek && (ek = !1, null === kk || void 0 === kk || kk.removeEventListener("abort", Ck), Xk--, 0 === Xk && Tk())
      };
      return null !== kk && void 0 !== kk && kk.aborted ? Ck() : null === kk || void 0 === kk || kk.addEventListener("abort", Ck, {
        once: !0
      }), Ck
    }

    function ik(kk, ek) {
      const Ck = wk(ek);
      return kk.then(Ck, Ck), kk
    }

    function Gk() {
      return Xk > 0
    }

    function Vk(kk) {
      return Sk.add(kk), () => {
        Sk.delete(kk)
      }
    }
  },
  39836: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      soundManager: () => xk,
      soundVolumes: () => Jk
    });
    var Xk = Ck(14288),
      Sk = Ck(8679),
      Tk = Ck(14273),
      wk = Ck(39839),
      ik = Ck(39850),
      Gk = Ck(26),
      Vk = Ck(21),
      Yk = Ck(39841),
      dk = Ck(14296),
      uk = Ck(14299),
      Kk = Ck(14282),
      Qk = Ck(39844);
    const Jk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Pk {
      constructor(kk, ek) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
          src: [...(0, Xk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(Tk.b);
        (0, Tk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const ek = {
          stop: () => {
            var Ck;
            return null === (Ck = this.liveHowl()) || void 0 === Ck || Ck.stop(kk), ek
          },
          fade: (Ck, Xk, Sk) => {
            var Tk;
            return null === (Tk = this.liveHowl()) || void 0 === Tk || Tk.fade(Ck, Xk, Sk, kk), ek
          },
          rate: Ck => {
            var Xk;
            return null === (Xk = this.liveHowl()) || void 0 === Xk || Xk.rate(Ck, kk), ek
          },
          setRelativeVolume: Ck => {
            if (Ck > 1) throw new Error("Volume should be <= 1");
            const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
              Sk = this.liveHowl();
            return Sk && (0, Tk.f)(Sk, Math.min(1, Xk * this._volumeMultiplier.getTotalMultipliedVal()), kk), ek
          }
        };
        return ek
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Tk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const xk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const ek of Object.values(this.stereoSounds)) ek.setGlobalVolume(kk)
        }))
      }
      play(kk, ek) {
        const Ck = this.loadSound(this.stereoSounds, kk).play();
        return Ck.setRelativeVolume(ek), Ck
      }
      preload(kk) {
        const ek = (0, Xk.m)(kk) ? [kk] : (0, Xk.r)(kk);
        if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Ck of ek) this.loadSound(this.stereoSounds, Ck)
      }
      preloadAtIdle(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
        const Ck = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Sk of Ck) this.idlePreloads.add(Sk);
        const Xk = this.idlePreloadGeneration;
        (0, dk.c)(Ck, {
          ...ek,
          ik: () => Xk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (ek) {
              return Promise.reject(ek)
            }
          }
        })
      }
      loadSound(kk, ek) {
        const Ck = kk[ek];
        if (Ck) return Ck;
        const Sk = this.makeSound(kk, ek);
        for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
          var Tk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Sk
      }
      makeSound(kk, ek) {
        (0, Kk.h)(ek);
        const Ck = new Pk(ek, Vk.b.get("soundVolume"));
        return kk[ek] = Ck, Ck
      }
      freeSoundsAfterGame() {
        (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  },
  42341: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Rk,
      g: () => Zk,
      i: () => ak,
      j: () => qk
    });
    var Xk = Ck(42350),
      Sk = Ck(11530),
      Tk = Ck(11624),
      wk = Ck(42353),
      ik = Ck(42361),
      Gk = Ck(42363),
      Vk = Ck(11980),
      Yk = Ck(12103),
      dk = Ck(42370),
      uk = Ck(12327),
      Kk = Ck(11383),
      Qk = Ck(12565),
      Jk = Ck(42372),
      Pk = Ck(42379),
      xk = Ck(12585),
      ck = Ck(42388),
      Ak = Ck(42393),
      yk = Ck(156);
    const Uk = {
        redTeam: Tk.h,
        blueTeam: Pk.g,
        greenTeam: Ak.g,
        yellowTeam: xk.c,
        cyanTeam: Gk.c,
        whiteTeam: Kk.faPlus,
        pinkTeam: Yk.i,
        grayTeam: dk.f,
        blackTeam: Jk.e,
        orangeTeam: ck.e,
        lilacTeam: wk.d,
        purpleTeam: uk.e,
        magentaTeam: ik.f,
        brownTeam: Xk.g,
        limeTeam: Sk.faBolt,
        lightGrayTeam: Vk.f,
        lightBlueTeam: Qk.e
      },
      Rk = Object.fromEntries(Object.values(Uk).map((kk => [lk(kk), kk])));

    function lk(kk) {
      return `team-${kk.iconName}`
    }
    const pk = new Map;
    for (const [bk, rk] of Object.entries(Uk)) {
      const kk = lk(rk),
        ek = yk.x[bk];
      ek && pk.set(ek.toLowerCase(), {
        icon: kk,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let nk = !1;
    const fk = new Set;

    function Zk(kk) {
      if (kk !== nk) {
        nk = kk;
        for (const kk of fk) kk()
      }
    }

    function ak(kk) {
      var ek;
      return "string" === typeof kk && nk && null !== (ek = pk.get(kk.toLowerCase())) && void 0 !== ek ? ek : null
    }

    function qk(kk) {
      return fk.add(kk), () => {
        fk.delete(kk)
      }
    }
  },
  43182: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      d: () => Tk
    });
    var Xk = Ck(42441);
    let Sk = null;

    function Tk(kk) {
      Sk = kk
    }

    function wk() {
      const kk = Sk;
      if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.iN)) return null;
      if ((0, Xk.j)(kk)) return !1;
      try {
        return kk.iN()
      } catch (ek) {
        return (0, Xk.k)(kk, ek), !1
      }
    }
  },
  42283: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => Zk,
      H: () => Rk,
      I: () => pk,
      e: () => rk,
      f: () => Ak,
      i: () => bk,
      m: () => nk,
      o: () => Uk,
      p: () => lk,
      s: () => yk,
      w: () => Mk,
      z: () => fk
    });
    var Xk = Ck(7862);
    const Sk = 30,
      Tk = 4,
      wk = 10,
      ik = 5,
      Gk = 3;
    let Vk = 0,
      Yk = [],
      dk = !1,
      uk = !1,
      Kk = null,
      Qk = !1,
      Jk = Number.NEGATIVE_INFINITY,
      Pk = [],
      xk = [],
      ck = [];

    function Ak() {
      0 === Vk && (dk = !1, uk = !1, Kk = null, Qk = !1), Vk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, Vk--)
      }
    }

    function yk() {
      var kk;
      let ek = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Sk,
        Ck = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Vk + Yk.length === 0 && (dk = !1);
      const Xk = {
        fps: ek,
        costAware: null !== (kk = Ck.costAware) && void 0 !== kk && kk
      };
      return Xk.costAware && !Yk.some(ak) && (xk = []), Yk.push(Xk), () => {
        const kk = Yk.indexOf(Xk);
        kk >= 0 && Yk.splice(kk, 1)
      }
    }

    function Uk(kk) {
      kk && !uk && (uk = !0, Kk = performance.now())
    }

    function Rk() {
      return Kk
    }

    function lk(kk) {
      Qk = kk
    }

    function pk() {
      return Qk
    }

    function nk(kk) {
      dk = kk
    }

    function fk() {
      return Vk > 0
    }

    function Zk(kk) {
      if ((0, Xk.e)(kk), Vk + Yk.length > 0) {
        const ek = qk() ? xk.length < Gk ? 0 : Math.min(...xk) : 0;
        if (dk || kk - Jk < function(kk, ek) {
            return Math.max(1e3 / kk, wk * ek)
          }(Math.min(Vk > 0 ? Sk : 1 / 0, ...Yk.map((kk => kk.fps))), ek) - Tk) return !1
      }
      return Jk = kk, !0
    }

    function ak(kk) {
      return kk.costAware
    }

    function qk() {
      return 0 === Vk && Yk.length > 0 && Yk.every(ak)
    }

    function bk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return ck.push(kk), () => (ck = ck.filter((ek => ek !== kk)), kk)
    }

    function rk(kk) {
      return Pk.push(kk), () => {
        Pk = Pk.filter((ek => ek !== kk))
      }
    }

    function Mk(kk) {
      qk() && (xk.push(kk), xk.length > ik && xk.shift());
      for (const Xk of ck) Xk.draws++, Xk.costMs += kk, Xk.maxMs = Math.max(Xk.maxMs, kk);
      if (0 === Pk.length) return;
      const ek = Pk;
      Pk = [];
      for (const Xk of ek) try {
        Xk()
      } catch (Ck) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ck)
      }
    }
  },
  43355: (kk, ek, Ck) => {
    function Xk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Sk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Xk(kk)
    }

    function Tk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return Xk(kk) || Sk(kk) || Tk(kk)
    }
    Ck.d(ek, {
      e: () => wk,
      g: () => Xk,
      i: () => Tk,
      j: () => Sk
    })
  },
  43349: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    var Xk = Ck(43355),
      Sk = Ck(10567);
    let Tk = null;

    function wk() {
      if (null !== Tk) return Tk;
      const kk = [],
        ek = [],
        Ck = [],
        wk = [];
      for (const Tk of Object.keys(Sk.n))(0, Xk.g)(Tk) ? kk.push(Tk) : (0, Xk.j)(Tk) && ek.push(Tk), (0, Xk.i)(Tk) && Ck.push(Tk), (Tk.includes(" Bed Head") || Tk.includes(" Strongbed Head")) && wk.push(Tk);
      return Tk = {
        leafBeds: kk,
        woolBeds: ek,
        strongBeds: Ck,
        beds: [...kk, ...ek, ...Ck],
        bedHeads: wk
      }, Tk
    }
    const ik = {
      get leafBeds() {
        return wk().leafBeds
      },
      get woolBeds() {
        return wk().woolBeds
      },
      get strongBeds() {
        return wk().strongBeds
      },
      get beds() {
        return wk().beds
      },
      get bedHeads() {
        return wk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  15007: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  23093: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  25043: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  25052: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  25060: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  25064: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  25066: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);