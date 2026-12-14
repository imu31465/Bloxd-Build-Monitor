export const id = 140;
export const ids = [87, 140];
export const modules = {
  41750: (pp, op, gp) => {
    gp.d(op, {
      e: () => rp,
      i: () => Sp,
      k: () => vp,
      m: () => Up,
      n: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(4036),
      Op = gp(41355),
      Dp = gp(11776),
      ap = gp(2611),
      Bp = gp(4821),
      Ip = gp(1735),
      lp = gp(18),
      bp = gp(432),
      jp = gp(1415),
      qp = gp(1946),
      Cp = gp(11783),
      ip = (gp(41335), gp(1620));
    const Up = Object.entries(zp.d),
      rp = 3e4;

    function dp(pp) {
      if ("all" === pp || ap.gameBridge.latest("connectedGame").replay) return Up.map((pp => {
        let [op] = pp;
        return op
      }));
      const op = ap.gameBridge.latest("players"),
        gp = new Set;
      for (const zp of op.ids) {
        var Zp, Tp;
        gp.add(null === (Zp = op.byId[zp]) || void 0 === Zp || null === (Tp = Zp.cosmetics) || void 0 === Tp ? void 0 : Tp.profileEffect)
      }
      return Up.flatMap((pp => {
        let [op] = pp;
        return gp.has(op) ? [op] : []
      }))
    }

    function Vp(pp) {
      var op;
      const gp = dp(pp).filter((pp => !(0, Bp.q)((0, Bp.e)(pp)))),
        Zp = null !== (op = gp.find((pp => pp === function(pp) {
          var op, gp, Zp;
          return null === pp.localId ? void 0 : null !== (op = null === (gp = pp.byId[pp.localId]) || void 0 === gp || null === (Zp = gp.cosmetics) || void 0 === Zp ? void 0 : Zp.profileEffect) && void 0 !== op ? op : void 0
        }(ap.gameBridge.latest("players"))))) && void 0 !== op ? op : gp[0];
      return void 0 === Zp ? void 0 : Up.findIndex((pp => {
        let [op] = pp;
        return op === Zp
      }))
    }

    function vp() {
      const [pp, op] = (0, Zp.useState)(null), gp = (0, Zp.useRef)((() => {})), Tp = (0, Dp.l)("chat effect", (pp => {
        const Zp = "all" === (0, Ip.n)("chatWarm") ? "all" : "present",
          Tp = (0, Dp.j)(Object.values(Op.b), rp, {
            lowPriority: !0
          });
        let zp = "drew",
          ap = null,
          qp = !1,
          ip = !1,
          vp = !1,
          Sp = !1,
          Rp = !1;
        const Fp = () => {
            var pp;
            if (Sp) return;
            Sp = !0;
            const op = Rp ? zp : 0 === dp(Zp).length ? "found no effect worn" : "drew in the join's waits";
            (0, Cp.H)("chat effect", op, performance.now() - (null !== (pp = ap) && void 0 !== pp ? pp : performance.now()))
          },
          Ap = () => {
            vp = !1, Fp()
          },
          yp = () => {
            const pp = Vp(Zp);
            if (void 0 !== pp) return {
              index: pp,
              why: "worn"
            };
            const op = function() {
              const pp = (0, jp.t)(lp.b.get("menuStack"));
              return pp === bp.t.CUSTOMISATION || pp === bp.t.COSMETIC_SHOP || pp === bp.t.SEASON_PASS
            }() ? function() {
              const pp = Up.findIndex((pp => {
                let [op] = pp;
                return !(0, Bp.q)((0, Bp.e)(op)) && !(0, Bp.q)((0, Bp.j)(op))
              }));
              return -1 === pp ? void 0 : pp
            }() : void 0;
            return void 0 === op ? void 0 : {
              index: op,
              why: "menu"
            }
          },
          sp = () => {
            void 0 !== yp() ? (vp = !0, pp.whenIdle((gp => {
              const Zp = yp();
              if (void 0 === Zp) return gp(), void Ap();
              const {
                index: Tp,
                why: zp
              } = Zp;
              "menu" === zp && Fp();
              const Op = Up[Tp][0],
                Dp = performance.now();
              op(Tp);
              const ap = (0, Bp.t)((0, Bp.e)(Op));
              pp.afterFrames((() => {
                op(null), ap(), gp(), Rp = !0, Sp && (0, Cp.e)(Op, performance.now() - Dp, zp), sp()
              }))
            }))) : Ap()
          };
        gp.current = () => {
          !ip || vp || pp.over() || pp.paused() || sp()
        }, pp.whenShown((() => {
          vp = !1, ip = !1, op(null), ap ??= performance.now(), Tp.then((op => {
            pp.over() || pp.paused() || ip || (qp || (qp = !0, zp = "decoded" === op ? "drew" : "drew, its pictures timed out", (0, Cp.i)(Zp, dp("present"))), ip = !0, gp.current())
          }))
        }))
      }), {
        drawsOnShow: !0,
        keepsWatching: !0
      });
      return (0, Zp.useEffect)((() => ap.gameBridge.subscribe("players", (() => {
        gp.current()
      }))), []), (0, qp.f)("appManagerUpdated|menuStack", (() => {
        gp.current()
      })), Tp && null !== pp ? (0, ip.jsx)(Sp, {
        index: pp
      }) : null
    }

    function Sp(pp) {
      let {
        index: op
      } = pp;
      const gp = Up[op];
      if (void 0 === gp) return null;
      const [, Zp] = gp;
      return (0, Tp.createPortal)((0, ip.jsx)("div", {
        className: "ChatMessages ChatEffectPrewarm",
        "aria-hidden": !0,
        children: (0, ip.jsxs)("div", {
          className: "MessageWrapper ChatMsgSelectWrapper Still",
          children: [(0, ip.jsx)(Zp, {
            className: "ChatMessageBackground",
            simple: !0
          }), (0, ip.jsx)("div", {
            className: "TextFromServer",
            children: (0, ip.jsx)("div", {
              className: "IndividualText",
              children: "Bloxd: gg"
            })
          })]
        })
      }), document.body)
    }
  },
  41491: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip,
      f: () => rp,
      h: () => jp,
      k: () => Vp,
      m: () => bp,
      n: () => dp,
      q: () => Up
    });
    var Zp = gp(38201),
      Tp = gp(4273),
      zp = gp(4281),
      Op = gp(11654),
      Dp = gp(1946),
      ap = gp(41109),
      Bp = gp(64),
      Ip = gp(79),
      lp = gp(1620);

    function bp() {
      var pp;
      return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
        children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
      })
    }

    function jp(pp) {
      var op;
      let {
        show: gp
      } = pp;
      (0, Dp.h)(Tp.c, (0, Tp.C)());
      const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
      return (0, Bp.useEffect)((() => {
        var pp;
        gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
      }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
        showing: gp,
        globallyUniqueKey: "clientGameMenu",
        children: null === ap || void 0 === ap ? void 0 : ap.content
      })
    }
    const qp = new Map;

    function Cp(pp) {
      let op = qp.get(pp);
      return op || (op = new ap.d, qp.set(pp, op)), op
    }

    function ip(pp) {
      let {
        placement: op = "bottom"
      } = pp;
      const gp = (0, Bp.useRef)(null);
      return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
        ref: gp,
        id: `clientGameHud-${op}`,
        style: {
          display: "contents"
        }
      })
    }

    function Up(pp) {
      return (0, ap.e)(Cp(pp))
    }

    function rp(pp) {
      let {
        children: op,
        placement: gp = "bottom"
      } = pp;
      const Zp = Up(gp);
      return Zp ? (0, Ip.createPortal)(op, Zp) : null
    }
    const dp = new ap.d;

    function Vp() {
      const pp = (0, ap.e)(dp);
      return (0, lp.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === pp ? void 0 : {
          "--top-hud-floor": `${pp}px`
        },
        children: (0, lp.jsx)(ip, {
          placement: "topCentre"
        })
      })
    }
  },
  41286: (pp, op, gp) => {
    gp.d(op, {
      c: () => Jp,
      f: () => Ap,
      h: () => yp,
      k: () => Rp,
      n: () => Fp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(4870),
      Dp = gp(432),
      ap = gp(4239),
      Bp = gp(6212),
      Ip = gp(20),
      lp = gp(2637),
      bp = gp(33),
      jp = gp(2670),
      qp = gp(18),
      Cp = gp(2561),
      ip = gp(1894),
      Up = gp(11806),
      rp = gp(2595),
      dp = gp(1521),
      Vp = gp(41288),
      vp = gp(1620);
    const Sp = 7e3;

    function Rp() {
      const {
        loadingOverlayVisible: pp,
        menuStack: op
      } = (0, qp.m)(["loadingOverlayVisible", "menuStack"]), gp = (0, Bp.c)();
      return pp || op.length > 0 || gp
    }

    function Fp(pp, op, gp) {
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp;
      const zp = (0, Zp.useRef)({
        card: pp,
        ms: 0
      });
      (0, Zp.useEffect)((() => {
        if (op || null === pp) return;
        zp.current.card !== pp && (zp.current = {
          card: pp,
          ms: 0
        });
        const gp = zp.current,
          Zp = performance.now(),
          Op = setTimeout((() => {
            Tp.current()
          }), Sp - gp.ms);
        return () => {
          clearTimeout(Op), gp.ms += performance.now() - Zp
        }
      }), [op, pp])
    }
    const Ap = (0, Zp.memo)((function() {
      const {
        isTouchScreen: pp
      } = (0, qp.m)(["isTouchScreen"]), op = (0, ip.w)();
      (0, Op.c)();
      const gp = (0, ap.h)("showBasicMovementControls"),
        [Tp, Bp] = (0, Zp.useState)("movement"),
        lp = "movement" === Tp,
        jp = op && !1 !== gp;
      (0, Zp.useEffect)((() => {
        "padActions" !== Tp || jp || Bp("done")
      }), [Tp, jp]);
      const Cp = Rp();
      Fp("done" === Tp ? null : Tp, Cp, (() => {
        Bp("movement" === Tp && (0, ip.j)() ? "padActions" : "done")
      }));
      const Up = bp.j.getItem(Dp.Hb) > 2,
        rp = (!pp || op) && lp && !1 !== gp,
        dp = "padActions" === Tp && jp,
        Sp = (0, Zp.useRef)(null);
      (0, Vp.i)(!Up && !Cp && rp, Sp), (0, Vp.i)(!Up && !Cp && dp);
      const Ap = !Up && rp;
      return (0, Zp.useEffect)((() => {
        Ap && !Cp && Ip.e.Zl("controlsTutorialShown", "movement")
      }), [Ap, Cp]), Up ? (0, vp.jsx)(Lp, {
        showingMovementControls: !1
      }) : (0, vp.jsxs)(vp.Fragment, {
        children: [rp ? (0, vp.jsxs)("div", {
          ref: Sp,
          className: zp()("ControlsTutorialDiv", {
            Covered: Cp
          }),
          children: [(0, vp.jsx)(yp, {}), (0, vp.jsx)(Jp, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, vp.jsx)(Jp, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, dp && (0, vp.jsx)(sp, {
          covered: Cp
        }), (0, vp.jsx)(Lp, {
          showingMovementControls: "done" !== Tp
        })]
      })
    }));

    function yp() {
      const pp = (0, ip.w)();
      return (0, vp.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, vp.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), pp && (0, vp.jsx)(Cp.c, {
          noaAction: "forward"
        }), !pp && (0, vp.jsxs)(vp.Fragment, {
          children: [(0, vp.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, vp.jsx)(Cp.c, {
              noaAction: "forward"
            })
          }), (0, vp.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, vp.jsx)(Cp.c, {
              noaAction: "left"
            }), (0, vp.jsx)(Cp.c, {
              noaAction: "backward"
            }), (0, vp.jsx)(Cp.c, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function sp(pp) {
      let {
        covered: op
      } = pp;
      const {
        t: gp
      } = (0, dp.D)(), Zp = (0, ap.h)("useInventory");
      return (0, vp.jsxs)("div", {
        className: zp()("ControlsTutorialDiv", {
          Covered: op
        }),
        children: [(0, vp.jsx)(Jp, {
          header: gp("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, vp.jsx)(Jp, {
          header: gp("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== Zp && (0, vp.jsx)(Jp, {
          header: gp("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, vp.jsx)(Jp, {
          header: gp("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Jp(pp) {
      let {
        header: op,
        noaAction: gp
      } = pp;
      return (0, vp.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, vp.jsx)("div", {
          className: "KeyHeader",
          children: op
        }), (0, vp.jsx)(Cp.c, {
          noaAction: gp
        })]
      })
    }

    function Lp(pp) {
      let {
        showingMovementControls: op
      } = pp;
      const {
        isTouchScreen: gp
      } = (0, qp.m)(["isTouchScreen"]), Tp = (0, ip.w)(), zp = (0, rp.c)("OpenShop"), [Op, Dp] = (0, Zp.useState)(!1), Bp = `SeenShopControls|${(0,jp.h)("connectedGame",(pp=>pp.gameNameWithVariation))}`, Cp = () => (!(0, ip.j)() || null !== (0, Up.e)("OpenShop")) && !bp.j.getItem(Bp) && lp.d.get("shopInfo") && !op, dp = () => (Dp(!0), bp.j.setItem(Bp, !0), (0, ip.j)() || Ip.e.Zl("showShopTouchTutorial"), setTimeout((() => {
        Dp(!1)
      }), 7e3));
      (0, Zp.useEffect)((() => {
        let pp;
        const op = Ip.e.subscribe("showShopTutorial", (() => {
          Cp() && (pp = dp())
        }));
        return () => {
          clearTimeout(pp), Ip.e.unsubscribe(op)
        }
      }), [op]);
      const Vp = (0, Zp.useRef)();
      return (0, ap.g)("currencyAmounts", (pp => {
        if (Cp()) {
          let gp = !1;
          const Zp = lp.d.get("shopInfo");
          for (const Tp in Zp) {
            for (const zp in Zp[Tp].items) {
              var op;
              const Op = Zp[Tp].items[zp];
              if (void 0 !== Op.currency && pp[Op.currency] && Op.cost <= pp[Op.currency].amount && (null === (op = Op.hidden) || void 0 === op || !op)) {
                gp = !0;
                break
              }
            }
            if (gp) break
          }
          gp && (Vp.current = dp())
        }
      })), (0, Zp.useEffect)((() => () => {
        clearTimeout(Vp.current)
      }), [op]), !Op || Tp && !zp ? null : (0, vp.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: gp && !Tp ? null : (0, vp.jsx)(Jp, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  41355: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ap,
      d: () => yp
    });
    var Zp = gp(64);
    const Tp = gp.p + "static/media/aurora-cyan.ec10744a9576b86dd038.webp",
      zp = gp.p + "static/media/aurora-green.0b41aab0b7e9678f0336.webp",
      Op = gp.p + "static/media/aurora-ridge.12dfd899e33ef0a49cb4.webp",
      Dp = gp.p + "static/media/aurora-violet.f36766b37636be583b9b.webp",
      ap = gp.p + "static/media/bee-comb.7ca584cc243d65315fda.webp",
      Bp = gp.p + "static/media/candy-cane.6a2cb77dba454db36370.webp",
      Ip = gp.p + "static/media/halloween-bat-body.c7f8ffdc73eac142abf1.webp",
      lp = gp.p + "static/media/halloween-bat-wing.5fad5ac68a247a29cde5.webp",
      bp = gp.p + "static/media/halloween-bat-wing-right.e368a95cf9a625d68f64.webp",
      jp = gp.p + "static/media/halloween-hills-far.2a9db4b21c8e60356203.webp",
      qp = gp.p + "static/media/halloween-hills-near.443ece8fd230d5e58b49.webp",
      Cp = gp.p + "static/media/halloween-manor.1e8ae22e6cf85dde79ba.webp",
      ip = gp.p + "static/media/halloween-manor-windows.8bf88979cc65bdb11fd8.webp",
      Up = gp.p + "static/media/halloween-tree.b09fcecbb3f005e2c89b.webp",
      rp = gp.p + "static/media/jingle-bell.d1f586c0008cb19f7204.webp",
      dp = gp.p + "static/media/jingle-bow.cd2ff75c6d839193e012.webp",
      Vp = gp.p + "static/media/jingle-garland.1e97cfec72bb6e69b661.webp",
      vp = gp.p + "static/media/jingle-mistletoe.e2757cc6799a79cd9b66.webp",
      Sp = gp.p + "static/media/snowflakes-crystal.aab354c65c8b77c0fab3.webp";
    var Rp = gp(3207),
      Fp = gp(6298);
    const Ap = {
      "aurora-cyan": Tp,
      "aurora-green": zp,
      "aurora-ridge": Op,
      "aurora-violet": Dp,
      "bee-comb": ap,
      "candy-cane": Bp,
      "halloween-bat-body": Ip,
      "halloween-bat-wing": lp,
      "halloween-bat-wing-right": bp,
      "halloween-hills-far": jp,
      "halloween-hills-near": qp,
      "halloween-manor": Cp,
      "halloween-manor-windows": ip,
      "halloween-tree": Up,
      "jingle-bell": rp,
      "jingle-bow": dp,
      "jingle-garland": Vp,
      "jingle-mistletoe": vp,
      "snowflakes-crystal": Sp
    };

    function yp() {
      (0, Zp.useEffect)((() => {
        (0, Fp.g)((() => {
          for (const pp of Object.values(Ap))(0, Rp.g)(pp)
        }))
      }), [])
    }
  },
  41281: (pp, op, gp) => {
    gp.d(op, {
      d: () => xi
    });
    gp(41279);
    var Zp = gp(2470),
      Tp = gp(64),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(3377),
      ap = gp(1946),
      Bp = gp(2552),
      Ip = gp(1620);

    function lp() {
      const pp = 2e3,
        [op, gp] = (0, Tp.useState)(null),
        [Zp, zp] = (0, Tp.useState)(null),
        lp = (0, Tp.useRef)(null);
      (0, ap.f)("showBottomMessage", (op => {
        let {
          message: gp,
          timeoutLength: Zp = pp,
          type: Tp
        } = op;
        zp({
          message: gp,
          type: Tp
        }), clearTimeout(lp.current), lp.current = setTimeout((() => {
          zp(null)
        }), Zp)
      })), (0, ap.f)("hideBottomMessage", (pp => {
        zp((op => (null === op || void 0 === op ? void 0 : op.message) === pp ? null : op))
      })), (0, ap.f)("showPermanentBottomMessage", (pp => {
        gp(pp)
      })), (0, Tp.useEffect)((() => ((0, Dp.e)((() => {
        gp(null)
      })), () => {
        clearTimeout(lp.current)
      })), []);
      const bp = Zp || op;
      return bp ? (0, Ip.jsx)("div", {
        className: Op()("BottomScreenMessage", bp.type),
        children: (0, Ip.jsx)(Bp.d, {
          text: bp.message
        })
      }) : null
    }
    var bp = gp(38328),
      jp = gp(20),
      qp = gp(2611),
      Cp = gp(2023),
      ip = gp(4241);

    function Up() {
      let pp;
      const op = () => {
          clearTimeout(pp), pp = setTimeout((() => {
            qp.gameBridge.latest("connectedGame").replay || (jp.e.Zl("kickedForAfk"), qp.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Cp.navigatePreserveSearch)("/"))
          }), 3e5)
        },
        gp = () => {
          clearTimeout(pp)
        };
      return window.addEventListener("focus", gp), window.addEventListener("blur", op), () => {
        window.removeEventListener("blur", op), window.removeEventListener("focus", gp), clearTimeout(pp)
      }
    }
    var rp = gp(1437),
      dp = gp(41286),
      Vp = gp(18),
      vp = gp(4239),
      Sp = gp(33),
      Rp = gp(1521);
    const Fp = "SeenSurvivalTouchArm";

    function Ap() {
      return (0, Ip.jsx)("svg", {
        className: "TouchHand",
        viewBox: "0 0 64 64",
        "aria-hidden": !0,
        children: (0, Ip.jsx)("path", {
          d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
          strokeWidth: "3",
          strokeLinejoin: "round"
        })
      })
    }
    const yp = (0, Tp.memo)((function() {
      const {
        t: pp
      } = (0, Rp.D)(), op = (0, dp.k)(), [gp, Zp] = (0, Tp.useState)((() => !Sp.j.getItem(Fp))), zp = (0, Tp.useRef)(0);
      if ((0, Tp.useEffect)((() => {
          if (!gp || op) return;
          Sp.j.setItem(Fp, !0);
          const pp = performance.now(),
            Tp = setTimeout((() => {
              Zp(!1)
            }), 9e3 - zp.current);
          return () => {
            clearTimeout(Tp), zp.current += performance.now() - pp
          }
        }), [gp, op]), !gp) return null;
      const Dp = [
        ["Stick", pp("controls:touchCardMove")],
        ["Swipe", pp("controls:touchCardLook")],
        ["Hold", pp("controls:touchCardBreak")],
        ["Jump", pp("controls:touchCardJump")]
      ];
      return (0, Ip.jsx)("div", {
        className: Op()("TouchControlsCard", {
          Covered: op
        }),
        children: Dp.map((pp => {
          let [op, gp] = pp;
          return (0, Ip.jsxs)("div", {
            className: "TouchCardTile",
            children: [(0, Ip.jsxs)("div", {
              className: Op()("TouchCardPicture", op),
              children: [(0, Ip.jsx)("div", {
                className: "TouchCardMark"
              }), (0, Ip.jsx)(Ap, {})]
            }), (0, Ip.jsx)("div", {
              children: gp
            })]
          }, op)
        }))
      })
    }));
    var sp = gp(4870),
      Jp = gp(2348),
      Lp = gp(4015);

    function kp() {
      var pp;
      const op = null === (pp = document.querySelector(".JoystickZone")) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
      return op && op.width > 0 ? op : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
    }
    const Mp = (0, Tp.memo)((function() {
        const {
          t: pp
        } = (0, Rp.D)(), op = (0, dp.k)();
        (0, sp.c)();
        const [gp, Zp] = (0, Tp.useState)((() => Sp.j.getItem(Fp) ? null : "move")), zp = (0, Tp.useRef)({
          step: gp,
          covered: op
        });
        zp.current = {
          step: gp,
          covered: op
        };
        const Dp = null !== gp;
        (0, Tp.useEffect)((() => {
          if (Dp) return (0, Lp.f)()
        }), [Dp]), (0, Tp.useEffect)((() => {
          if (!Dp) return;
          const pp = new Map,
            op = new Map,
            gp = gp => {
              if (zp.current.covered) return;
              const Tp = kp();
              for (const Bp of Array.from(gp.changedTouches)) {
                const gp = (Op = Tp, Dp = Bp.clientX, ap = Bp.clientY, Dp >= Op.left && Dp <= Op.right && ap >= Op.top && ap <= Op.bottom);
                op.set(Bp.identifier, {
                  x: Bp.clientX,
                  onStick: gp
                }), "break" !== zp.current.step || gp || pp.set(Bp.identifier, setTimeout((() => {
                  Zp("done")
                }), 700))
              }
              var Op, Dp, ap
            },
            Tp = pp => {
              for (const gp of Array.from(pp.changedTouches)) {
                const pp = op.get(gp.identifier);
                void 0 === pp || zp.current.covered || ("move" === zp.current.step && pp.onStick ? Zp("look") : "look" === zp.current.step && !pp.onStick && Math.abs(gp.clientX - pp.x) > 30 && Zp("break"))
              }
            },
            Op = gp => {
              for (const Zp of Array.from(gp.changedTouches)) clearTimeout(pp.get(Zp.identifier)), pp.delete(Zp.identifier), op.delete(Zp.identifier)
            };
          return document.addEventListener("touchstart", gp, {
            passive: !0
          }), document.addEventListener("touchmove", Tp, {
            passive: !0
          }), document.addEventListener("touchend", Op, {
            passive: !0
          }), document.addEventListener("touchcancel", Op, {
            passive: !0
          }), () => {
            document.removeEventListener("touchstart", gp), document.removeEventListener("touchmove", Tp), document.removeEventListener("touchend", Op), document.removeEventListener("touchcancel", Op);
            for (const op of pp.values()) clearTimeout(op)
          }
        }), [Dp]), (0, Tp.useEffect)((() => {
          Dp && !op && Sp.j.setItem(Fp, !0)
        }), [Dp, op]);
        const [, ap] = (0, Tp.useState)(0);
        if ((0, Tp.useEffect)((() => {
            if ("move" !== gp) return;
            const pp = setInterval((() => {
              ap((pp => pp + 1))
            }), 500);
            return () => {
              clearInterval(pp)
            }
          }), [gp]), (0, Tp.useEffect)((() => {
            if ("done" !== gp) return;
            const pp = setTimeout((() => {
              Zp(null)
            }), 2500);
            return () => {
              clearTimeout(pp)
            }
          }), [gp]), null === gp) return null;
        const Bp = {
            move: pp("controls:touchCoachMove"),
            look: pp("controls:touchCoachLook"),
            break: pp("controls:touchCoachBreak"),
            done: pp("controls:touchCoachDone")
          } [gp],
          lp = "move" === gp ? function() {
            var pp;
            const op = null === (pp = document.querySelector(".JoystickBase")) || void 0 === pp ? void 0 : pp.getBoundingClientRect(),
              gp = op && op.width > 0 ? op : kp();
            return {
              left: gp.right + 4 * (0, Jp.getRemInPx)(),
              top: gp.top + gp.height / 2
            }
          }() : null;
        return (0, Ip.jsxs)("div", {
          className: Op()("TouchControlsCoach", `Step-${gp}`, {
            Covered: op
          }),
          children: ["done" !== gp && (0, Ip.jsxs)("div", {
            className: "TouchCoachTarget",
            style: lp ? {
              left: lp.left,
              top: lp.top
            } : void 0,
            children: ["move" !== gp && (0, Ip.jsx)("div", {
              className: "TouchCoachRipple"
            }), (0, Ip.jsx)(Ap, {})]
          }), (0, Ip.jsxs)("div", {
            className: "TouchCoachLabel",
            children: ["done" !== gp && (0, Ip.jsxs)("span", {
              className: "TouchCoachCount",
              children: [
                ["move", "look", "break"].indexOf(gp) + 1, "/3"
              ]
            }), Bp]
          })]
        })
      })),
      np = (0, Tp.memo)((function() {
        const pp = (0, vp.h)("survivalOnboarding"),
          {
            isTouchScreen: op
          } = (0, Vp.m)(["isTouchScreen"]);
        return pp ? (0, Ip.jsxs)(Ip.Fragment, {
          children: [op && "coach" === pp.touch && (0, Ip.jsx)(Mp, {}), op && "card" === pp.touch && (0, Ip.jsx)(yp, {})]
        }) : null
      }));
    var Xp = gp(2759);

    function mp(pp) {
      let {
        goals: op
      } = pp;
      const {
        t: gp
      } = (0, Rp.D)(), {
        steps: Zp,
        current: Tp
      } = op, zp = Zp.filter((pp => pp.done)).length, Dp = Zp[Tp];
      return (0, Ip.jsxs)("div", {
        className: Op()("StarterGoalsCard", {
          AllDone: void 0 === Dp
        }),
        children: [(0, Ip.jsxs)("div", {
          className: "StarterGoalsHeader",
          children: [(0, Ip.jsx)("span", {
            children: gp("classicGame:starterGoalsTitle")
          }), (0, Ip.jsxs)("span", {
            children: [zp, "/", Zp.length]
          })]
        }), Dp && (0, Ip.jsxs)("div", {
          className: "StarterGoalsStep",
          children: [(0, Ip.jsx)("div", {
            className: "StarterGoalsIcon",
            children: (0, Ip.jsx)(Xp.b, {
              itemName: Dp.icon,
              amount: 0
            })
          }), (0, Ip.jsxs)("div", {
            className: "StarterGoalsText",
            children: [(0, Ip.jsx)("div", {
              children: gp(Dp.textKey)
            }), (0, Ip.jsx)("div", {
              className: "StarterGoalsHint",
              children: gp(Dp.hintKey)
            })]
          })]
        }, Dp.textKey)]
      })
    }
    var Wp = gp(1847),
      cp = gp(1875);
    const Gp = (0, Tp.memo)((function() {
      return (0, sp.c)(), (0, Ip.jsx)(wp, {})
    }));
    class wp extends Tp.Component {
      constructor(pp) {
        super(pp), this.showQueue = [], this.slideDuration = 1, this.state = {
          showQueue: [],
          currState: null
        }, this.currMessage = null, this.justShowed = !1
      }
      componentDidMount() {
        this.sub = jp.e.subscribe("TopRightHelper", (pp => {
          this.showQueue.push(pp), this.setState({
            showQueue: this.showQueue
          })
        }))
      }
      componentWillUnmount() {
        jp.e.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
      }
      componentDidUpdate(pp, op) {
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
        let pp, op, gp, Zp, Tp, zp = !0;
        if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, pp = "slideIn") : "slideOut" === this.state.currState ? pp = "slideOut" : null === this.currMessage && (zp = !1), this.currMessage) {
          const zp = this.currMessage.color || "rgb(102, 102, 102)";
          op = {
            width: this.currMessage.width || "250px",
            height: this.currMessage.height || "70px",
            animation: "1s " + ("slideOut" === pp ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
          }, gp = {
            backgroundColor: zp
          }, Zp = {
            animation: "2s " + ("slideOut" === pp ? "CloseNotification" : "ExpandNotification")
          }, Tp = {
            fontSize: this.currMessage.fontSize || "16px",
            animation: "2s " + ("slideOut" === pp ? "textDisappear" : "textAppear")
          }
        }
        return zp ? (0, Ip.jsxs)("div", {
          className: "TopRightHelperBox",
          style: {
            ...op
          },
          children: [(0, Ip.jsx)("div", {
            className: "LeftSide",
            style: gp,
            children: (0, Ip.jsx)(cp.e, {
              name: this.currMessage.icon,
              className: `fa-${this.currMessage.iconSizeMult||3}x HelperIcon`
            })
          }), (0, Ip.jsx)("div", {
            className: "RightSide",
            style: Zp,
            children: (0, Ip.jsx)("div", {
              className: "HelperText",
              style: Tp,
              children: this.currMessage.text
            })
          })]
        }) : null
      }
    }
    var Pp = gp(3970),
      Hp = gp(9249),
      Yp = gp(2819),
      xp = gp(11813),
      Qp = gp(6212),
      Ep = gp(441),
      hp = gp(432),
      tp = gp(2767),
      ep = gp(2670);
    const fp = -2;
    var Kp = gp(38231),
      Np = gp(1894);
    const po = (pp, op) => (null === pp || void 0 === pp ? void 0 : pp.idx) === op ? pp.amount : null,
      oo = (pp, op) => {
        let gp = pp,
          Zp = !1;
        for (const Tp of op) null !== Tp && (Zp = !0, gp > 0 && (gp -= Tp));
        return {
          displayedAmt: gp,
          shown: !Zp || gp > 0
        }
      };
    const go = pp => {
      let {
        idx: op
      } = pp;
      return (0, Np.w)() ? null : (0, Ip.jsx)("div", {
        className: "HotbarItemNumber SmallTextBold",
        children: op < 9 ? op + 1 : 0
      })
    };

    function Zo(pp) {
      let {
        idx: op,
        draggedInfo: gp,
        specialItemInfo: Zp,
        craftFlyHoldbackInfo: Tp,
        ...zp
      } = pp;
      const Op = op === fp ? Zp : null;
      return (0, Ip.jsx)(To, {
        idx: op,
        draggedHeld: po(gp, op),
        specialHeld: po(Zp, op),
        craftHeld: po(Tp, op),
        specialName: null === Op || void 0 === Op ? void 0 : Op.name,
        specialAmount: null === Op || void 0 === Op ? void 0 : Op.amount,
        specialAttributes: null === Op || void 0 === Op ? void 0 : Op.attributes,
        ...zp
      })
    }
    const To = (0, Tp.memo)((function(pp) {
      var op, gp, Zp;
      let {
        idx: Tp,
        setHovered: zp,
        pointerDown: Dp,
        pointerUp: ap,
        draggedHeld: Bp,
        specialHeld: lp,
        craftHeld: bp,
        specialName: jp,
        specialAmount: Cp,
        specialAttributes: ip,
        defaultIconB64: Up = null,
        variation: rp,
        isSelected: dp = !1,
        hotbarHighlighted: Vp = !1,
        hoverDisabled: vp = !1,
        showNumber: Sp = !1,
        showNewDot: Rp = !1
      } = pp;
      const Fp = (0, ep.h)("inventory", (pp => Tp === fp ? null : (0, Kp.l)(pp, Tp)));
      let Ap, yp, sp, Jp;
      if (Tp === fp) void 0 !== jp && (Ap = jp, sp = Cp, Jp = ip);
      else if (Fp) {
        var Lp;
        Ap = Fp.name, yp = Fp.icon, sp = null !== (Lp = Fp.amount) && void 0 !== Lp ? Lp : 0, Jp = Fp.attributes
      }
      const kp = null === (op = Jp) || void 0 === op || null === (gp = op.customAttributes) || void 0 === gp ? void 0 : gp.enchantmentTier,
        Mp = (0, tp.i)(Jp),
        {
          displayedAmt: np,
          shown: mp
        } = oo(sp, [Bp, lp, bp]),
        Wp = Ap && mp,
        cp = void 0 !== rp && function(pp, op) {
          const {
            enchantable: gp,
            salvageable: Zp
          } = qp.gameBridge.latest("stationItems");
          return "Enchanting Table" === pp ? !0 === gp[op] : "Salvaging Table" === pp && !0 === Zp[op]
        }(rp, Ap);
      return (0, Ip.jsxs)("div", {
        className: Op()("InvenItem", {
          Highlighted: Wp && cp,
          Selected: dp,
          HotbarHighlighted: Vp,
          HoverDisabled: vp
        }),
        onPointerEnter: () => {
          null === zp || void 0 === zp || zp(!0)
        },
        onPointerLeave: () => {
          null === zp || void 0 === zp || zp(!1)
        },
        onPointerDown: Dp,
        onPointerUp: ap,
        "data-inven-idx": Tp,
        children: [Wp && (0, Ip.jsx)(Xp.b, {
          itemName: null !== (Zp = yp) && void 0 !== Zp ? Zp : Ap,
          amount: np,
          enchantmentTier: kp,
          bar: Mp
        }), Wp && Rp && (0, Ip.jsx)("div", {
          className: "InvenItemNewDot"
        }), Sp && (0, Ip.jsx)(go, {
          idx: Tp
        }), Up && !Wp && (0, Ip.jsx)("div", {
          className: "InvenItemUnfilled",
          style: {
            backgroundImage: `url(${Up})`
          }
        })]
      })
    }));
    var zo = gp(11614),
      Oo = gp(41290);

    function Do(pp) {
      var op, gp, Zp, zp;
      let {
        slotIdx: Dp
      } = pp;
      const lp = (0, ep.h)("hotbar", (pp => {
          var op;
          return null !== (op = pp.items[Dp]) && void 0 !== op ? op : null
        })),
        bp = (0, ep.h)("hotbar", (pp => pp.ammo)),
        [jp, qp] = (0, Tp.useState)(!1),
        Cp = (0, Tp.useRef)(null),
        [ip, Up] = (0, Tp.useState)(null),
        [rp, dp] = (0, Tp.useState)(null),
        Vp = (0, vp.d)("maxAuraLevel"),
        Sp = (0, Qp.c)(),
        Rp = (0, Pp.d)(),
        Fp = (0, Tp.useCallback)((() => {
          if (clearTimeout(Cp.current), lp) {
            var pp, op, gp, Zp;
            const Dp = lp.displayName,
              ap = [],
              Bp = Array.isArray(Dp) ? Dp : [Dp],
              Ip = {
                fontStyle: null !== (pp = lp.attributes.customAttributes) && void 0 !== pp && pp.author ? "italic" : "normal"
              };
            for (const pp of Bp) pp.str ? ap.push(pp) : ap.push({
              str: pp,
              style: Ip
            });
            if (null !== (op = lp.attributes.customAttributes) && void 0 !== op && op.enchantments) {
              ap.push(" ");
              const pp = Object.entries(lp.attributes.customAttributes.enchantments).sort(((pp, op) => op[1] - pp[1])),
                op = lp.attributes.customAttributes.enchantmentData;
              for (const [gp, Zp] of pp) {
                var Tp, zp;
                const pp = null !== (Tp = null === op || void 0 === op || null === (zp = op[gp]) || void 0 === zp ? void 0 : zp.icon) && void 0 !== Tp ? Tp : `${gp} Enchantment`;
                var Op;
                if (Zp < 4)
                  for (let op = 0; op < Zp; op++) ap.push({
                    icon: pp,
                    style: {
                      fontSize: "1.5em"
                    }
                  });
                else ap.push({
                  icon: pp,
                  style: {
                    fontSize: "1.5em"
                  }
                }), ap.push(null !== (Op = (0, Ep.O)(Zp)) && void 0 !== Op ? Op : Zp.toString())
              }
            }
            Up(ap), dp(null !== (gp = null === (Zp = lp.attributes.customAttributes) || void 0 === Zp ? void 0 : Zp.enchantmentTier) && void 0 !== gp ? gp : null)
          } else Up(null), dp(null);
          qp(!0), Rp();
          const Dp = null === lp || void 0 === lp ? void 0 : lp.attributes.customAttributes;
          void 0 === (null === Dp || void 0 === Dp ? void 0 : Dp.shotsLeft) && (Cp.current = setTimeout((() => {
            qp(!1)
          }), 2e3))
        }), [null === lp || void 0 === lp ? void 0 : lp.name, Dp, null === lp || void 0 === lp ? void 0 : lp.instance, null === lp || void 0 === lp ? void 0 : lp.displayName]);
      (0, Tp.useEffect)((() => (Fp(), () => {
        clearTimeout(Cp.current), qp(!1)
      })), [null === lp || void 0 === lp ? void 0 : lp.name, Dp, null === lp || void 0 === lp ? void 0 : lp.instance, Fp]);
      const Ap = null === lp || void 0 === lp || null === (op = lp.attributes.customAttributes) || void 0 === op ? void 0 : op.shotsLeft,
        yp = void 0 === Ap ? null : (0, Ip.jsx)("div", {
          className: "SelectedItemShotsLeft",
          children: `${Ap}|${lp.requiresAmmo?`${bp}x${lp.clipSize}`:lp.clipSize}`
        }),
        sp = (0, zo.g)();
      (0, ap.f)(Oo.c, Rp);
      const Jp = lp && null !== (gp = null === (Zp = (0, Oo.g)()) || void 0 === Zp ? void 0 : Zp(lp)) && void 0 !== gp ? gp : null;
      return (0, Ip.jsx)(Ip.Fragment, {
        children: jp && lp && !sp.showing && !Sp ? (0, Ip.jsxs)("div", {
          className: Op()("SelectedItemName SmallTextBold", {
            NoAuraBar: 0 === Vp,
            Enchanted: null !== rp
          }),
          style: {
            "--enchantmentColour": null !== (zp = Ep.ob[rp]) && void 0 !== zp ? zp : Ep.ob.None,
            "--duration": rp ? (0, Ep.hb)(rp) + "s" : void 0
          },
          children: [Jp, null === Jp && rp && (0, Ip.jsxs)("div", {
            className: "SelectedItemNameGradient",
            children: [(0, Ip.jsx)(Bp.d, {
              text: ip
            }), yp]
          }), null === Jp && (0, Ip.jsxs)("div", {
            className: "SelectedItemNameNormal",
            children: [(0, Ip.jsx)(Bp.d, {
              text: ip
            }), yp]
          })]
        }) : null
      })
    }
    let ao = 0;

    function Bo() {
      return ao += 1, ao
    }

    function Io(pp, op) {
      let gp = 0;
      for (const Zp of pp) "ingredient" !== Zp.kind && Zp.kO === op && (gp += Zp.amount);
      return gp > 0 ? {
        idx: op,
        amount: gp
      } : null
    }

    function bo(pp) {
      var op, gp;
      let {
        anim: Zp,
        onComplete: zp
      } = pp;
      const Dp = null !== (op = Zp.delayMs) && void 0 !== op ? op : 0,
        ap = null !== (gp = Zp.durationMs) && void 0 !== gp ? gp : 350,
        [Bp, lp] = (0, Tp.useState)(Zp.from),
        [bp, jp] = (0, Tp.useState)(0 === Dp),
        [qp, Cp] = (0, Tp.useState)(!1),
        ip = (0, Tp.useRef)(!1);
      return (0, Tp.useEffect)((() => {
        let pp, op;
        const gp = () => {
            ip.current = !0, jp(!0), pp = requestAnimationFrame((() => {
              op = requestAnimationFrame((() => {
                lp({
                  x: Zp.to.x,
                  y: Zp.to.y
                }), Cp(!0)
              }))
            }))
          },
          Tp = ip.current ? 0 : Dp;
        let Op;
        Tp > 0 ? Op = setTimeout(gp, Tp) : gp();
        const Bp = setTimeout((() => {
          zp(Zp.id)
        }), Tp + ap + 50);
        return () => {
          clearTimeout(Op), cancelAnimationFrame(pp), cancelAnimationFrame(op), clearTimeout(Bp)
        }
      }), [Zp.id, Zp.to.x, Zp.to.y, zp, Dp, ap]), (0, Ip.jsx)("div", {
        className: Op()("CraftItemFlyAnimation", {
          Ingredient: "ingredient" === Zp.kind,
          Waiting: !bp,
          Arrived: qp
        }),
        style: {
          left: Bp.x,
          top: Bp.y,
          "--fly-duration": `${ap}ms`
        },
        children: (0, Ip.jsx)(Xp.b, {
          itemName: Zp.itemName,
          amount: Zp.amount
        })
      })
    }
    var jo = gp(1401),
      qo = gp(1415),
      Co = gp(776),
      io = gp(6163),
      Uo = gp(6167);
    var ro = gp(1205),
      Vo = gp(1432),
      vo = gp(4344),
      So = gp(11930);

    function Ro(pp) {
      return parseFloat(getComputedStyle(document.documentElement).getPropertyValue(pp)) >= 0
    }

    function Fo() {
      const pp = document.documentElement.classList;
      return !So.i.some((op => pp.contains(op))) && Ro("--touch-hotbar-open-ends-spare")
    }
    var Ao = gp(11941),
      yo = gp(11935),
      so = gp(11927);
    const Jo = "--touch-hotbar-moved-keys-reach";

    function Lo(pp) {
      var op, gp, Zp;
      const Tp = pp.documentElement,
        zp = Tp.classList,
        Op = null === (op = pp.querySelector(".HotBarContainer.Touch .TouchInventoryKeys")) || void 0 === op ? void 0 : op.closest(".BottomMiddleElements"),
        Dp = pp.querySelector(".EntireInventoryWrapper"),
        ap = null === Dp || void 0 === Dp ? void 0 : Dp.querySelector(".Inventory");
      if (!zp.contains("TouchHotbar") || !zp.contains("TouchHotbarKeysAbove") || !So.k.some((pp => zp.contains(pp))) || null === Op || void 0 === Op || !Op.classList.contains("TouchInventoryOpen") || !Dp || !ap || !1 !== (null === (gp = pp.defaultView) || void 0 === gp || null === (Zp = gp.matchMedia) || void 0 === Zp ? void 0 : Zp.call(gp, so.c).matches)) return void Tp.style.removeProperty(Jo);
      const Bp = Tp.style.getPropertyValue(Jo);
      Tp.style.setProperty(Jo, "0px");
      const Ip = ap.getBoundingClientRect();
      if (0 === Ip.width) return void("" === Bp ? Tp.style.removeProperty(Jo) : Tp.style.setProperty(Jo, Bp));
      const lp = Array.from(Op.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")),
        bp = lp.filter((pp => pp.hasAttribute("data-pressing"))).map((pp => {
          const op = pp.style.transform;
          return pp.style.transform = "none", {
            key: pp,
            own: op
          }
        })),
        jp = lp.map(yo.f).filter((pp => null !== pp));
      for (const {
          key: qp,
          own: Cp
        }
        of bp) qp.style.transform = Cp;
      Tp.style.setProperty(Jo, `${function(pp,op,gp){const Zp=pp.filter((pp=>pp.left<op.right+So.b&&pp.right>op.left-So.b));if(0===Zp.length)return 0;const Tp=Math.min(...Zp.map((pp=>pp.top)));return Math.max(0,Math.ceil(gp-Tp))}(jp,Ip,Dp.getBoundingClientRect().bottom)}px`)
    }
    var ko = gp(1614),
      Mo = gp(38272),
      no = gp(38244),
      Xo = gp(4273);
    const mo = new Set(["inventory", "ironChestPasskeyInput"]);
    var Wo = gp(6370),
      co = gp(2845),
      Go = gp(6633);
    const wo = Object.keys({
        idx: !0,
        name: !0,
        attributes: !0,
        amount: !0
      }),
      Po = Object.keys({
        draggedInfo: !0,
        specialItemInfo: !0,
        setHovered: !0,
        pointerDown: !0,
        pointerUp: !0,
        variation: !0,
        craftFlyAnims: !0
      });
    let Ho = null;

    function uo() {
      var pp, op;
      return null !== (pp = null === (op = Ho) || void 0 === op ? void 0 : op.state) && void 0 !== pp ? pp : null
    }

    function Yo(pp) {
      if (!(0, Go.b)()) return void jp.e.Zl("inventoryDraggedItemUpdated", pp);
      const op = function(pp) {
          return Po.flatMap((op => {
            if ("draggedInfo" !== op && "specialItemInfo" !== op) return [pp[op]];
            const gp = pp[op];
            return [gp, ...wo.map((pp => null === gp || void 0 === gp ? void 0 : gp[pp]))]
          }))
        }(pp),
        gp = null === Ho || (Zp = Ho.key, Tp = op, !Zp.every(((pp, op) => Object.is(pp, Tp[op]))));
      var Zp, Tp;
      Ho = {
        state: pp,
        key: op
      }, gp && jp.e.Zl("inventoryDraggedItemUpdated", pp)
    }

    function xo() {
      Ho = null
    }
    var Qo = gp(6629);
    const Eo = (0, Tp.memo)((function() {
        (0, Qo.m)();
        const [pp, op] = (0, Tp.useState)(0), gp = (0, vp.h)("useFullInventory"), Zp = (0, vp.d)("highlightedHotbarSlots"), {
          isTouchScreen: zp,
          deathScreenShown: Dp
        } = (0, Vp.m)(["isTouchScreen", "deathScreenShown"]), Bp = (0, jo.j)(), lp = null !== Bp && "inventory" !== Bp, bp = (0, co.d)(), Cp = function(pp, op, gp) {
          return pp && !op && !gp
        }(Dp, bp, (0, Wo.o)()), ip = function(pp) {
          const op = (0, ro.p)(((pp, op) => `${pp}:${(0,Vo.c)(pp,op)?"portrait":"landscape"}`)),
            [gp, Zp] = (0, Tp.useState)((() => Ro("--touch-hotbar-ends-spare"))),
            [zp, Op] = (0, Tp.useState)(Fo);
          return (0, Tp.useLayoutEffect)((() => {
            Zp(Ro("--touch-hotbar-ends-spare"))
          }), [op]), (0, Tp.useLayoutEffect)((() => {
            Op(Fo())
          }), [op, pp]), (0, ap.f)(vo.f, (() => {
            Zp(Ro("--touch-hotbar-ends-spare")), Op(Fo())
          })), gp || pp && zp
        }(bp), Up = zp && !ip;
        ! function(pp, op, gp) {
          (0, Tp.useLayoutEffect)((() => {
            const Zp = document.documentElement.classList;
            return pp && (Zp.add("TouchHotbar"), Zp.toggle("TouchHotbarKeysAbove", op), Zp.toggle("TouchHotbarHasBag", gp)), (0, io.i)(), jp.e.Zl(Uo.c), () => {
              Zp.remove("TouchHotbar", "TouchHotbarKeysAbove", "TouchHotbarHasBag"), (0, io.i)(), jp.e.Zl(Uo.c)
            }
          }), [pp, op, gp])
        }(zp, Up, gp);
        const [rp, dp] = (0, Hp.c)("changedHotbarUsingNumkeys", !0), Sp = (0, ep.h)("hotbar", (pp => pp.selectedSlot)), Rp = null !== Sp && void 0 !== Sp ? Sp : pp, Fp = (0, Qp.i)(), Ap = (0, Pp.d)(), yp = (0, Tp.useRef)((0, Go.b)() ? uo() : null), sp = (0, ap.h)("pointerLockUpdate", Boolean(document.pointerLockElement));
        (0, ap.f)("inventoryDraggedItemUpdated", (pp => {
          yp.current = pp, Ap()
        })), (0, Tp.useEffect)((() => {
          const pp = (0, Go.b)() ? uo() : null;
          pp !== yp.current && (yp.current = pp, Ap())
        }), [Ap]), (0, ep.d)("hotbarScrolled", (pp => {
          null === Sp && Lp(pp)
        })), (0, ep.d)("hotbarSlotRequested", (pp => {
          Jp(pp), dp(!1)
        })), (0, ep.d)("numberKeyPressed", (() => {
          dp(!1)
        })), (0, ep.d)("hotbarDropRequested", (pp => {
          if (Fp) return;
          const op = qp.gameBridge.latest("hotbar").items[Rp];
          if (op) {
            var gp;
            const Zp = pp && null !== (gp = op.amount) && void 0 !== gp ? gp : 1;
            qp.gameBridge.send("removeInventoryItem", {
              slot: Rp,
              amount: Zp,
              drop: !0
            })
          }
        }));
        const Jp = pp => {
            qp.gameBridge.send("selectHotbarSlot", pp), op(pp)
          },
          Lp = pp => {
            Fp || Jp((Rp + pp + Co.k) % Co.k)
          };
        let kp, Mp = null,
          np = null,
          Xp = pp => pp => {},
          mp = pp => op => {
            Fp || Jp(pp)
          },
          Wp = pp => pp => {},
          cp = [];
        if (bp) {
          var Gp;
          const pp = yp.current;
          if (null === pp || void 0 === pp || !pp.setHovered) return (0, Ip.jsx)("div", {
            className: Op()("HotBarContainer", {
              Touch: zp,
              KeysAbove: Up
            }),
            children: (0, Ip.jsx)("div", {
              className: "HotBar"
            })
          });
          Mp = pp.draggedInfo, np = pp.specialItemInfo, Xp = pp.setHovered, mp = pp.pointerDown, Wp = pp.pointerUp, kp = pp.variation, cp = null !== (Gp = pp.craftFlyAnims) && void 0 !== Gp ? Gp : []
        }
        return (0, Ip.jsxs)("div", {
          className: Op()("HotBarContainer", {
            Touch: zp,
            PopupOpen: zp && lp,
            KeysAbove: Up
          }),
          children: [(0, Ip.jsxs)("div", {
            className: Op()("HotBar", {
              HoverDisabled: sp
            }),
            children: [zp && (0, Ip.jsx)(ho, {
              useFullInventory: gp,
              inventoryOpen: bp,
              bagHidden: Cp
            }), !zp && (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)("div", {
                className: "HotBarEndRoom"
              }), (0, Ip.jsx)("div", {
                className: "HotBarFiller"
              })]
            }), (0, Ip.jsx)("div", {
              className: "HotBarGameItemsContainer",
              children: new Array(10).fill(0).map(((pp, op) => (0, Ip.jsx)(Zo, {
                idx: op,
                draggedInfo: Mp,
                specialItemInfo: np,
                craftFlyHoldbackInfo: Io(cp, op),
                setHovered: Xp(op),
                pointerDown: mp(op),
                pointerUp: Wp(op),
                variation: kp,
                isSelected: op === Rp,
                hotbarHighlighted: !0 === (null === Zp || void 0 === Zp ? void 0 : Zp.includes(op)),
                hoverDisabled: sp,
                showNumber: rp && !zp
              }, op)))
            }), !zp && (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)("div", {
                className: "HotBarFiller"
              }), (0, Ip.jsxs)("div", {
                className: Op()("HotBarBagStack", {
                  NoBag: !gp
                }),
                children: [(0, Ip.jsx)(to, {
                  holdingItem: null !== Mp
                }), (0, Ip.jsx)("div", {
                  className: Op()("HotBarItem ButtonHotBarItem BagButtonHotBarItem", {
                    HiddenButtonHotBarItem: !gp || Cp
                  }),
                  onPointerDown: () => {
                    jo.b.toggleDialog("inventory")
                  },
                  children: (0, Ip.jsx)(Ko, {})
                })]
              })]
            })]
          }), (0, Ip.jsx)(Do, {
            slotIdx: Rp
          })]
        })
      })),
      ho = (0, Tp.memo)((function(pp) {
        let {
          useFullInventory: op,
          inventoryOpen: gp,
          bagHidden: Zp
        } = pp;
        const zp = (0, vp.d)("maxAuraLevel"),
          Dp = (0, Tp.useRef)(null),
          ap = (0, Qp.g)(),
          Bp = (0, xp.d)() && !ap;
        return function(pp, op, gp) {
            (0, Tp.useLayoutEffect)((() => (document.documentElement.classList.toggle("TouchHotbarHasShop", op), jp.e.Zl(Uo.c), () => {
              document.documentElement.classList.remove("TouchHotbarHasShop")
            })), [op]), (0, Tp.useLayoutEffect)((() => {
              const op = pp.current.closest(".BottomMiddleElements");
              return op.classList.toggle("TouchInventoryOpen", gp), () => {
                op.classList.remove("TouchInventoryOpen")
              }
            }), [pp, gp])
          }(Dp, Bp, gp), (0, Ao.g)(Dp, Bp, gp),
          function(pp, op) {
            (0, Tp.useLayoutEffect)((() => {
              if (!op || !pp.current) return;
              const gp = new ResizeObserver((() => {
                Dp()
              }));
              let Zp = null;
              const Tp = () => {
                const pp = document.querySelector(".EntireInventoryWrapper .Inventory");
                return pp && pp !== Zp && (Zp = pp, gp.observe(pp)), null !== pp
              };
              let zp = null,
                Op = 0;
              const Dp = () => {
                zp ??= requestAnimationFrame((() => {
                  zp = null;
                  const pp = Tp();
                  Lo(document), !pp && ++Op < 60 && Dp()
                }))
              };
              Tp(), Lo(document), Dp(), gp.observe(pp.current), window.addEventListener("resize", Dp);
              const ap = [(0, jp.f)(vo.f, Dp), (0, jp.f)(Uo.c, Dp)];
              return () => {
                gp.disconnect(), window.removeEventListener("resize", Dp);
                for (const pp of ap) pp();
                null !== zp && cancelAnimationFrame(zp), document.documentElement.style.removeProperty(Jo)
              }
            }), [pp, op])
          }(Dp, gp), (0, Ip.jsxs)("div", {
            ref: Dp,
            className: Op()("TouchInventoryKeys", {
              NoAuraBar: 0 === zp,
              InventoryOpen: gp
            }),
            children: [(0, Ip.jsx)(to, {
              touchKey: !0
            }), (0, Ip.jsx)("div", {
              className: Op()("TouchInventoryKey BagKey", {
                Hidden: !op,
                HiddenByDeathScreen: Zp
              }),
              ...ko.e,
              children: (0, Ip.jsx)(Ko, {
                touchKey: !0
              })
            })]
          })
      })),
      to = (0, Tp.memo)((function(pp) {
        var op, gp;
        let {
          touchKey: Zp = !1,
          holdingItem: Tp = !1
        } = pp;
        const zp = (0, xp.d)(),
          Dp = (0, Qp.g)(),
          ap = (0, Mo.g)(),
          Bp = Zp && null !== (op = null === ap || void 0 === ap ? void 0 : ap.opens) && void 0 !== op ? op : null;
        return (0, Ip.jsx)("div", {
          className: Zp ? Op()("TouchInventoryKey ShopKey", {
            Hidden: !zp || Dp,
            ShopKeyGlow: null !== Bp
          }) : Op()("HotBarItem ButtonHotBarItem", {
            HiddenButtonHotBarItem: !zp
          }),
          ...Zp ? ko.e : {},
          children: (0, Ip.jsx)(Yp.b, {
            icon: (0, Ep.ic)(),
            noaAction: "OpenShop",
            touchPressOn: "pointerdown",
            onClick: () => {
              Tp || (null !== Bp ? jp.e.Zl(no.n, Bp) : zp && jo.b.openPage(hp.t.SHOP))
            },
            showTouchTutorialPubSubId: "showShopTouchTutorial",
            showRedDotPubSubId: "showShopIconRedDot",
            goldDot: null !== (gp = null === ap || void 0 === ap ? void 0 : ap.goldDot) && void 0 !== gp ? gp : null,
            touchIconPosition: "topleft"
          })
        })
      }));

    function eo(pp) {
      let {
        player: op
      } = pp;
      return op.some((pp => null !== pp && Ep.Rc.includes(pp.name)))
    }

    function fo(pp) {
      pp.creative || Sp.j.getItem("LogInInventoryRedDotTutorialComplete") || (eo(pp) ? (jp.e.Zl("RedDotOpenInventoryIcon", !0), jp.e.Zl("TouchTutorialOpenInventoryIcon", !0)) : (jp.e.Zl("RedDotOpenInventoryIcon", !1), jp.e.Zl("TouchTutorialOpenInventoryIcon", !1)))
    }
    const Ko = (0, Tp.memo)((function(pp) {
      let {
        touchKey: op = !1
      } = pp;
      return (0, Tp.useEffect)((() => {
        (0, Qp.b)() || fo(qp.gameBridge.latest("inventory"))
      }), []), (0, ep.d)("inventory", (pp => {
        (0, Qp.b)() || fo(pp)
      })), (0, ap.f)("appManagerUpdated|menuStack", (pp => {
        "inventory" === (0, qo.r)(pp) && !(0, Qp.b)() && eo(qp.gameBridge.latest("inventory")) && (Sp.j.setItem("LogInInventoryRedDotTutorialComplete", !0), jp.e.Zl("RedDotOpenInventoryIcon", !1), jp.e.Zl("TouchTutorialOpenInventoryIcon", !1))
      })), op ? (0, Ip.jsx)(Yp.b, {
        icon: "backpack",
        noaAction: "OpenInventory",
        touchPressOn: "pointerdown",
        onClick: () => {
          jo.b.toggleDialog("inventory")
        },
        showRedDotPubSubId: "RedDotOpenInventoryIcon",
        showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
        touchIconPosition: "topleft"
      }) : (0, Ip.jsx)("div", {
        className: "HotBarButton",
        onPointerDown: () => {
          jo.b.toggleDialog("inventory")
        },
        children: (0, Ip.jsx)(Yp.b, {
          icon: "backpack",
          noaAction: "OpenInventory",
          onPointerDown: pp => {
            jo.b.toggleDialog("inventory"), pp.stopPropagation()
          },
          showRedDotPubSubId: "RedDotOpenInventoryIcon",
          showTouchTutorialPubSubId: "TouchTutorialOpenInventoryIcon",
          touchIconPosition: "topleft"
        })
      })
    }));
    var No = gp(4349),
      pg = gp(1912);
    const og = (0, pg.h)((pp => pp.PadSneakChip));

    function gg(pp) {
      const [op, gp, Zp] = function(pp) {
        const op = parseInt(pp.substring(1), 16),
          gp = (op >> 16) / 255,
          Zp = (op >> 8 & 255) / 255,
          Tp = (255 & op) / 255,
          zp = Math.max(gp, Zp, Tp),
          Op = Math.min(gp, Zp, Tp),
          Dp = (zp + Op) / 2,
          ap = zp - Op;
        if (0 === ap) return [0, 0, Dp];
        const Bp = ap / (1 - Math.abs(2 * Dp - 1));
        let Ip;
        Ip = zp === gp ? (Zp - Tp) / ap % 6 : zp === Zp ? (Tp - gp) / ap + 2 : (gp - Zp) / ap + 4;
        return [(60 * Ip + 360) % 360, Bp, Dp]
      }(pp), Tp = 0 === gp ? 0 : Math.min(.6, gp + .03), zp = Zp > .5 ? -1 : 1, Op = Zg(Zp + .09 * zp);
      return {
        panel: pp,
        slot: Tg(op, Tp, Op),
        slotSelected: Tg(op, Tp, Zg(Op + .2 * zp)),
        slotUnavailable: Tg(op, Tp, Zg(Zp + -.1 * zp))
      }
    }

    function Zg(pp) {
      return Math.min(1, Math.max(0, pp))
    }

    function Tg(pp, op, gp) {
      const Zp = (1 - Math.abs(2 * gp - 1)) * op,
        Tp = Zp * (1 - Math.abs(pp / 60 % 2 - 1)),
        zp = gp - Zp / 2;
      let Op;
      return Op = pp < 60 ? [Zp, Tp, 0] : pp < 120 ? [Tp, Zp, 0] : pp < 180 ? [0, Zp, Tp] : pp < 240 ? [0, Tp, Zp] : pp < 300 ? [Tp, 0, Zp] : [Zp, 0, Tp], "#" + Op.map((pp => function(pp) {
        return Math.round(255 * pp).toString(16).padStart(2, "0")
      }(pp + zp))).join("")
    }
    var zg = gp(4250),
      Og = gp(38132),
      Dg = gp(38140);

    function ag() {
      (0, Tp.useEffect)((() => function(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
          gp = null,
          Zp = -1 / 0,
          Tp = null;
        const zp = () => {
          Tp = null;
          const zp = (0, Og.j)((0, Dg.b)());
          zp !== gp && (gp = zp, Zp = op(), pp(zp))
        };
        zp();
        const Op = (0, Dg.e)((() => {
          null === Tp && (Tp = setTimeout(zp, Math.max(0, Zp + 500 - op())))
        }));
        return () => {
          Op(), null !== Tp && (clearTimeout(Tp), Tp = null)
        }
      }((pp => {
        qp.gameBridge.send("setServerCookie", {
          key: zg.d,
          value: pp
        })
      }))), [])
    }
    var Bg = gp(41297),
      Ig = gp.n(Bg),
      lg = gp(6651),
      bg = gp(106),
      jg = gp(828),
      qg = gp(2147),
      Cg = gp(2282),
      ig = gp(2586),
      Ug = gp(2831),
      rg = gp(5451),
      dg = gp(41300),
      Vg = gp(41344),
      vg = gp(1977);

    function Sg(pp, op) {
      for (let gp = 0; gp < pp.length; gp++)
        if (pp[gp].identifier === op) return pp[gp];
      return null
    }

    function Rg(pp, op) {
      return null !== Sg(pp, op)
    }
    var Fg = gp(6596),
      Ag = gp(1639);
    const yg = ["touchstart", "touchend", "touchcancel"];
    const sg = new class {
      constructor() {
        this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = pp => {
          this.touchesDown = pp.touches.length, this.due && 0 === this.touchesDown && this.putBack()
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
          for (const pp of yg) window.addEventListener(pp, this.countTouches, {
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
          x: pp,
          y: op,
          viewportTop: gp,
          viewportLeft: Zp
        } = this.saved, Tp = window.visualViewport;
        if (window.scrollX === pp && window.scrollY === op && Tp.offsetTop === gp && Tp.offsetLeft === Zp || window.scrollTo(pp, op), this.settled) {
          this.saved = null, this.settled = !1;
          for (const pp of yg) window.removeEventListener(pp, this.countTouches, {
            capture: !0
          })
        }
      }
    };
    Fg.c.onRelease((() => {
      sg.keyboardSettled()
    }));
    var Jg = gp(11725),
      Lg = gp(11722);

    function kg() {
      const {
        t: pp
      } = (0, Rp.D)(), [op, gp] = (0, Tp.useState)(!1), [Zp, zp] = (0, Tp.useState)(0), [Dp, ap] = (0, Tp.useState)(null), Bp = (0, Tp.useRef)(null), lp = (0, Tp.useRef)(null), bp = (0, Jg.p)();
      (0, Tp.useEffect)((() => {
        if (!op) return;
        const pp = pp => {
          var op;
          pp.target instanceof Node && null !== (op = Bp.current) && void 0 !== op && op.contains(pp.target) || gp(!1)
        };
        return document.addEventListener("pointerdown", pp, {
          capture: !0,
          passive: !0
        }), () => {
          document.removeEventListener("pointerdown", pp, {
            capture: !0
          })
        }
      }), [op]), (0, Tp.useEffect)((() => {
        const pp = Zp - performance.now();
        if (!op || pp <= 0) return;
        const gp = setTimeout((() => {
          zp(0)
        }), pp);
        return () => {
          clearTimeout(gp)
        }
      }), [op, Zp]), (0, Tp.useLayoutEffect)((() => {
        var pp;
        const gp = lp.current,
          Zp = Bp.current;
        if (!op || !gp || !Zp) return void ap(null);
        const Tp = () => {
          const pp = Zp.getBoundingClientRect(),
            op = window.innerWidth - 8 - pp.left;
          gp.style.maxWidth = `${op>=256?op:window.innerWidth-16}px`;
          const Tp = Math.max(8, Math.min(pp.left, window.innerWidth - 8 - gp.offsetWidth));
          ap({
            above: pp.bottom + gp.offsetHeight + 8 > window.innerHeight && pp.top > window.innerHeight - pp.bottom,
            shiftPx: Tp - pp.left
          })
        };
        Tp();
        const zp = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Tp);
        null === zp || void 0 === zp || zp.observe(null !== (pp = Zp.closest(".Chat")) && void 0 !== pp ? pp : Zp);
        const Op = (0, ro.r)(Tp);
        return () => {
          null === zp || void 0 === zp || zp.disconnect(), Op()
        }
      }), [op]);
      const jp = Zp > performance.now();
      return (0, Ip.jsxs)("div", {
        ref: Bp,
        className: "QuickChat",
        children: [(0, Ip.jsx)("button", {
          type: "button",
          className: Op()("QuickChatIconWrapper SmallTextLight", {
            Open: op
          }),
          "aria-label": pp("touchKeys:quickChat"),
          "aria-expanded": op,
          ...(0, vg.h)((() => {
            gp(!op), zp(Lg.h.nextClaimMs())
          }), "pointerup"),
          children: (0, Ip.jsx)(cp.e, {
            name: "comment-smile",
            className: "QuickChatIcon"
          })
        }), op && (0, Ip.jsx)("div", {
          ref: lp,
          className: Op()("QuickChatMenu", {
            Above: null === Dp || void 0 === Dp ? void 0 : Dp.above
          }),
          style: {
            left: (null === Dp || void 0 === Dp ? void 0 : Dp.shiftPx) || void 0
          },
          role: "menu",
          children: bp.map(((pp, op) => (0, Ip.jsx)("button", {
            type: "button",
            role: "menuitem",
            className: Op()("QuickChatPhrase SmallTextLight", {
              Waiting: jp
            }),
            "aria-disabled": jp,
            ...(0, vg.h)((() => {
              var op;
              Lg.h.claim(performance.now()) ? (gp(!1), null === (op = (0, Cg.c)()) || void 0 === op || op.sendLine(pp)) : zp(Lg.h.nextClaimMs())
            }), "pointerup"),
            children: (0, Ip.jsx)("span", {
              className: "QuickChatPhraseText",
              children: pp
            })
          }, Lg.f[op])))
        })]
      })
    }
    var Mg = gp(37774),
      ng = gp(41355),
      Xg = gp(4232);
    const mg = gp(41470),
      Wg = ["enter", "t", "/"];

    function cg() {
      var pp, op;
      (0, Ug.d)();
      const gp = null !== (pp = null === (op = (0, pg.f)()) || void 0 === op ? void 0 : op.getBoundButton("keyboardChannel")) && void 0 !== pp ? pp : null;
      return gp ? (0, Ip.jsx)(ig.b, {
        className: "ChatInputChannelGlyph",
        glyph: gp
      }) : null
    }

    function Gg() {
      const {
        t: pp
      } = (0, Rp.D)(), {
        isTouchScreen: op,
        isChatFoldedByPostMatch: gp
      } = (0, Vp.m)(["isTouchScreen", "isChatFoldedByPostMatch"]), Zp = (0, co.d)(), zp = op && Zp, Dp = (0, Np.w)(), [lp, bp] = (0, Tp.useState)(!1), jp = (0, Tp.useRef)(lp), Cp = (0, Tp.useRef)(null), {
        messages: Up,
        reportedPlayers: rp,
        channel: dp
      } = (0, rg.k)(), vp = (0, Tp.useRef)(0), Sp = (0, Tp.useRef)(""), Fp = (0, Tp.useRef)(null);
      var Ap;
      Ap = Fp, (0, Tp.useEffect)((() => {
        if (!(0, bg.isIOS)()) return;
        const pp = Ap.current;
        let op = null;
        const gp = gp => {
            const Zp = gp.changedTouches[0];
            op = "none" === getComputedStyle(pp).pointerEvents ? {
              id: Zp.identifier,
              y: Zp.clientY
            } : null
          },
          Zp = gp => {
            const Zp = op,
              Tp = Zp && Sg(gp.changedTouches, Zp.id);
            Tp && (gp.preventDefault(), pp.scrollBy({
              top: Zp.y - Tp.clientY,
              behavior: "instant"
            }), Zp.y = Tp.clientY)
          };
        return pp.addEventListener("touchstart", gp, {
          passive: !0
        }), pp.addEventListener("touchmove", Zp, {
          passive: !1
        }), () => {
          pp.removeEventListener("touchstart", gp), pp.removeEventListener("touchmove", Zp)
        }
      }), [Ap]);
      const [yp, sp] = (0, Tp.useState)(!1), [Lp, kp] = (0, Tp.useState)(!1), Mp = (0, Tp.useRef)(yp), np = (0, Tp.useRef)(null), Xp = (0, Tp.useRef)(!1), mp = (0, Tp.useRef)(null), Wp = (0, Tp.useRef)(null), Gp = (0, Tp.useRef)(null), wp = (0, Tp.useRef)(xp);
      wp.current = xp;
      const Pp = (0, ip.k)();

      function Hp() {
        jp.current = !1, bp(!1), Wp.current.blur()
      }

      function Yp(pp) {
        Mp.current = pp, sp(pp)
      }

      function xp() {
        const pp = Wp.current.value;
        Wp.current.value = "", Qp(pp)
      }

      function Qp(pp) {
        (0, rg.i)(pp), (0, Mg.i)(), vp.current = 0, Yp(!1)
      }

      function hp(pp, op) {
        0 === vp.current && (Sp.current = Wp.current.value);
        const gp = (0, rg.h)(vp.current + pp, op);
        vp.current = gp.stepsBack, Wp.current.value = 0 === gp.stepsBack ? Sp.current : gp.text, setTimeout((() => {
          Wp.current && Wp.current.setSelectionRange(-1, -1)
        }), 0)
      }

      function tp() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        Fp.current && (!pp && Mp.current || (Fp.current.scrollTop = 1e5))
      }
      return (0, lg.d)(!0, lp, "ChatComponent", !0), (0, Tp.useEffect)((() => ((0, Mg.n)(lp), () => {
          (0, Mg.n)(!1)
        })), [lp]), (0, ng.d)(), (0, ap.f)("appManagerUpdated|menuStack", (() => {
          (0, qg.v)() && bp(!1)
        })), (0, Tp.useEffect)((() => {
          Wp.current.addEventListener("blur", (pp => {
            if (null === Wp.current) return;
            Array.from(document.querySelectorAll(":hover")).some((pp => pp.classList.contains("ChatInputChannel") || pp.classList.contains("ChatMsgSelectWrapper"))) || ((0, bg.isMobile)() && jp.current && "" !== Wp.current.value && wp.current(), bp(!1))
          }));
          const pp = pp => {
            Cp.current.contains(pp.target) || (0, Cg.n)(pp.target) || bp(!1)
          };
          document.addEventListener("touchstart", pp, {
            capture: !0
          });
          const op = pp => {
            (0, Vg.o)(pp.target) && (jp.current = !1, bp(!1))
          };
          document.addEventListener("mousedown", op, {
            capture: !0
          });
          const gp = () => {
              clearTimeout(np.current), Yp(!0)
            },
            Zp = () => {
              clearTimeout(np.current), np.current = setTimeout((() => {
                Yp(!1), tp()
              }), 4e3)
            },
            Tp = () => {
              document.pointerLockElement ? (bp(!1), kp(!0), Xp.current = !1, Yp(!1), tp()) : kp(!1)
            };
          Fp.current.addEventListener("pointermove", (pp => {
            "touch" === pp.pointerType || Xp.current || document.pointerLockElement || (Xp.current = !0, clearTimeout(np.current))
          })), Fp.current.addEventListener("pointerleave", (pp => {
            "touch" !== pp.pointerType && (Xp.current = !1, Mp.current && Zp())
          })), Fp.current.addEventListener("pointerdown", (pp => {
            "touch" === pp.pointerType || document.pointerLockElement || (Xp.current = !0, gp())
          })), Fp.current.addEventListener("wheel", (pp => {
            document.pointerLockElement || pp.deltaY >= 0 && Math.abs(Fp.current.scrollTop) < 1 || (gp(), Xp.current || (np.current = setTimeout((() => {
              Yp(!1)
            }), 4e3)))
          }), {
            passive: !0
          }), Fp.current.addEventListener("touchstart", gp), Fp.current.addEventListener("touchend", Zp), Fp.current.addEventListener("touchcancel", Zp), document.addEventListener("pointerlockchange", Tp);
          const zp = pp => {
            if (Pp.shown && (jp.current || ! function(pp) {
                if ((0, Jp.isTypingInInput)()) return !0;
                const op = document.activeElement;
                return (op instanceof HTMLButtonElement || "button" === (null === op || void 0 === op ? void 0 : op.getAttribute("role"))) && ["Enter", " "].includes(pp.key)
              }(pp)) && !(0, Xg.j)(jo.b.stack()) && !qp.gameBridge.latest("connectedGame").replay)
              if (jp.current || !(0, qg.v)()) {
                if (jp.current) {
                  if ("ArrowUp" === pp.code || "ArrowDown" === pp.code) return hp("ArrowUp" === pp.code ? 1 : -1, !1), void pp.stopPropagation();
                  if ("Tab" === pp.code) return rg.c.selectNextChannel(), pp.stopPropagation(), void pp.preventDefault();
                  if (pp.ctrlKey && wg.includes(mg[pp.keyCode])) return pp.preventDefault(), void pp.stopPropagation()
                }
                if ([...Wg, "esc"].includes(Ig()(pp)))
                  if ("esc" !== Ig()(pp)) {
                    if (!jp.current || "/" !== Ig()(pp)) {
                      if ("t" === Ig()(pp)) {
                        if (jp.current) return void pp.stopPropagation();
                        pp.preventDefault()
                      }
                      jp.current && "" !== Wp.current.value && wp.current(), pp.repeat || (jp.current || "/" === Ig()(pp) && (Wp.current.value = "/", pp.preventDefault()), bp(!jp.current))
                    }
                  } else jp.current && (bp(!1), pp.stopPropagation());
                else jp.current && pp.stopPropagation()
              } else Wg.includes(Ig()(pp)) && !(0, qg.H)() && (pp.preventDefault(), pp.stopPropagation(), (0, qg.f)(pp))
          };
          document.addEventListener("keydown", zp, {
            capture: !0
          });
          const Op = Fp.current;
          let Dp = !1;
          const ap = new ResizeObserver((() => {
              Dp && (Dp = !1, tp())
            })),
            Bp = () => {
              Dp = !0, ap.unobserve(Op), ap.observe(Op)
            };
          mp.current = Bp;
          const Ip = new MutationObserver(Bp);
          return Ip.observe(Op, {
            childList: !0,
            subtree: !0
          }), () => {
            document.removeEventListener("keydown", zp, {
              capture: !0
            }), document.removeEventListener("touchstart", pp, {
              capture: !0
            }), document.removeEventListener("mousedown", op, {
              capture: !0
            }), document.removeEventListener("pointerlockchange", Tp), mp.current = null, Ip.disconnect(), ap.disconnect(), clearTimeout(np.current)
          }
        }), []), (0, Cg.v)(Wp, {
          open: () => {
            bp(!0)
          },
          close: () => {
            Hp()
          },
          submit: () => {
            "" !== Wp.current.value && xp(), Hp()
          },
          stepHistory: () => {
            hp(1, !0)
          },
          sendLine: pp => {
            Qp(pp), Hp()
          },
          selectNextChannel: () => {
            rg.c.selectNextChannel()
          }
        }), (0, Tp.useEffect)((() => {
          var pp;
          (jp.current = lp, Wp.current) && (lp ? (vp.current = 0, Wp.current.focus()) : (Wp.current.blur(), null === (pp = mp.current) || void 0 === pp || pp.call(mp)))
        }), [lp]),
        function(pp, op) {
          (0, Tp.useLayoutEffect)((() => {
            if (!op) return;
            Fg.c.hold(), sg.keyboardUp();
            const gp = pp.current.closest(".InGameHeaderAndChat"),
              Zp = (0, Ag.b)((pp => {
                let {
                  top: op,
                  height: Zp
                } = pp;
                gp.style.setProperty("--keyboard-top", `${op+Zp}px`)
              }));
            return () => {
              Zp(), gp.style.removeProperty("--keyboard-top"), Fg.c.release(), sg.keyboardDown()
            }
          }), [pp, op])
        }(Cp, lp && op), (0, Ip.jsx)(Ip.Fragment, {
          children: (0, Ip.jsxs)("div", {
            ref: Cp,
            className: Op()("Chat", {
              Chatting: lp,
              UnderTouchInventory: zp
            }),
            "data-camera-keeper": lp ? "" : void 0,
            children: [(0, Ip.jsx)("div", {
              ref: Fp,
              className: Op()("ChatMessages", {
                HideScrollbar: !yp && !lp,
                NoScrolling: !(0, bg.isMobile)() && Lp
              }),
              children: (0, Ip.jsx)(dg.d, {
                messages: Up,
                reportedPlayers: rp
              })
            }), (op || gp) && !lp && !zp && (0, Ip.jsxs)("div", {
              className: "ChatIcons",
              children: [(0, Ip.jsx)("button", {
                type: "button",
                className: "ChatIconWrapper SmallTextLight",
                "aria-label": pp("general:chat"),
                ...(0, vg.h)((() => {
                  bp(!0), Gp.current.style.display = "flex", (0, bg.isIOS)() && Wp.current.focus()
                }), "pointerup"),
                children: (0, Ip.jsx)(cp.e, {
                  name: "comment-dots",
                  className: "ChatIcon"
                })
              }), op && (0, Ip.jsx)(kg, {})]
            }), (0, Ip.jsxs)("div", {
              ref: Gp,
              className: "ChatInputWrapper",
              style: {
                display: "" + (lp ? "flex" : "none")
              },
              children: [dp && (0, Ip.jsx)("button", {
                type: "button",
                className: "ChatInputChannel",
                style: {
                  backgroundColor: dp.elementBgColor
                },
                onClick: pp => {
                  rg.c.selectNextChannel(), Wp.current.focus()
                },
                children: (0, Ip.jsx)("span", {
                  className: "SmallTextBold",
                  children: (0, Ip.jsx)(Bp.d, {
                    text: dp.elementContent
                  })
                })
              }), dp && Dp && (0, Ip.jsx)(cg, {}), (0, Ip.jsx)("input", {
                className: "ChatInput",
                maxLength: Ep.Tc,
                ref: Wp,
                spellCheck: "false",
                autoComplete: "off",
                autoCorrect: "off",
                "aria-label": pp("general:chat"),
                placeholder: dp ? `${dp.channelName} Chat${"touchOnly"===(0,jg.e)()||Dp?"":" [Tab]"}` : ""
              })]
            })]
          })
        })
    }
    const wg = ["W", "S", "D", "N", "T", "<tab>", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "<page-up>", "<page-down>", "B", "O", "H", "J", "F", "G", "J", "M", "<enter>", "L", "K", "E", "P", "R", "O", "U"];
    var Pg = gp(4213),
      Hg = gp(4220),
      ug = gp(41474),
      Yg = gp(7443);
    const xg = "AtFloatingSpot",
      Qg = "--floating-stick-size";

    function Eg(pp, op, gp, Zp) {
      pp.style.display = "";
      const Tp = pp.offsetWidth,
        zp = pp.offsetHeight,
        Op = Math.min(Math.max((op.left + op.right) / 2 - Tp / 2, 8), window.innerWidth - 8 - Tp);
      let Dp = op.top - gp - zp;
      const ap = [...Zp].sort(((pp, op) => op.top - pp.top));
      for (const Bp of ap) Op < Bp.right && Op + Tp > Bp.left && Dp < Bp.bottom && Dp + zp > Bp.top && (Dp = Bp.top - 8 - zp);
      return Dp < 8 ? (pp.style.display = "none", null) : (pp.style.transform = `translate(${Op-op.left}px, ${Dp-op.top}px)`, {
        left: Op,
        top: Dp,
        right: Op + Tp,
        bottom: Dp + zp
      })
    }

    function hg(pp) {
      const op = [];
      for (const gp of document.querySelectorAll(pp)) {
        const pp = gp.getBoundingClientRect();
        pp.width > 0 && "visible" === getComputedStyle(gp).visibility && op.push(pp)
      }
      return op
    }

    function tg(pp, op) {
      return pp.clientX >= op.left - 8 && pp.clientX <= op.right + 8 && pp.clientY >= op.top - 8 && pp.clientY <= op.bottom + 8
    }
    var eg = gp(11882);
    const fg = 1e3;
    class Kg {
      constructor(pp) {
        this.deps = pp, this.phase = "idle", this.armTimer = null, this.suspended = !1
      }
      get locked() {
        return "locked" === this.phase
      }
      get offered() {
        return "armed" === this.phase || "ready" === this.phase
      }
      target(pp) {
        pp && "armed" === this.phase ? this.setPhase("ready") : pp || "ready" !== this.phase || this.setPhase("armed")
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
      hold(pp, op) {
        this.suspended || (this.offered ? op || this.setPhase("idle") : pp && "idle" === this.phase ? (this.setPhase("charging"), this.armTimer = setTimeout((() => {
          this.armTimer = null, this.onArm(), this.setPhase("armed")
        }), fg)) : pp || "charging" !== this.phase || this.setPhase("idle"))
      }
      onArm() {}
      setPhase(pp) {
        null !== this.armTimer && (clearTimeout(this.armTimer), this.armTimer = null);
        const op = this.phase;
        this.phase = pp, this.deps.onPhase(pp, op)
      }
    }
    const Ng = 25 * Math.PI / 180,
      pZ = 45 * Math.PI / 180;
    class oZ extends Kg {
      constructor() {
        super(...arguments), this.speed = 0, this.armedSpeed = 0
      }
      get lockedSpeed() {
        return this.armedSpeed
      }
      move(pp, op, gp) {
        this.speed = gp;
        const Zp = Math.hypot(pp, op),
          Tp = Zp > 0 ? Math.acos(Math.min(1, -op / Zp)) : Math.PI;
        this.hold(Zp >= .8 && Tp <= Ng, Zp >= .5 && Tp <= pZ)
      }
      onArm() {
        this.armedSpeed = this.speed
      }
    }
    var gZ = gp(4291);

    function ZZ(pp) {
      return pp.animate([{
        strokeDashoffset: 1
      }, {
        strokeDashoffset: 0
      }], {
        delay: 400,
        duration: 600,
        fill: "forwards"
      })
    }
    const TZ = (0, Tp.forwardRef)((function(pp, op) {
      let {
        className: gp
      } = pp;
      const Zp = "round" === (0, gZ.gb)().hudShape;
      return (0, Ip.jsx)("svg", {
        className: gp,
        viewBox: "0 0 100 100",
        preserveAspectRatio: "none",
        children: (0, Ip.jsx)("rect", {
          ref: op,
          x: "2",
          y: "2",
          width: "96",
          height: "96",
          rx: Zp ? 48 : 0,
          pathLength: 1
        })
      })
    }));
    var zZ = gp(1662);

    function OZ(pp, op) {
      const gp = (0, Tp.useRef)(op);
      gp.current = op;
      const Zp = (0, Tp.useRef)(pp);
      Zp.current = pp, (0, Tp.useEffect)((() => {
        if (!pp) return;
        const op = pp => {
            gp.current(pp)
          },
          Zp = () => {
            "hidden" === document.visibilityState && op({
              cause: "hidden"
            })
          },
          Tp = () => {
            op({
              cause: "blur"
            })
          };
        let zp = window.innerWidth;
        const Op = () => {
            const pp = window.innerWidth !== zp;
            zp = window.innerWidth, op({
              cause: "resize",
              widthChanged: pp
            })
          },
          Dp = (0, zZ.u)((pp => {
            let {
              keepsMovement: gp
            } = pp;
            op({
              cause: "unlock",
              keepsMovement: gp
            })
          }));
        return document.addEventListener("visibilitychange", Zp), window.addEventListener("blur", Tp), window.addEventListener("resize", Op), () => {
          Dp(), document.removeEventListener("visibilitychange", Zp), window.removeEventListener("blur", Tp), window.removeEventListener("resize", Op)
        }
      }), [pp]), (0, ep.d)("localPlayerAliveSet", (() => {
        Zp.current && gp.current({
          cause: "aliveSet"
        })
      }))
    }

    function DZ(pp, op) {
      const gp = (0, Tp.useRef)(null),
        Zp = (0, Tp.useRef)(op);
      return Zp.current = op, (0, Tp.useEffect)((() => {
        if (!pp) return;
        const {
          create: op,
          elementRef: Tp,
          ringRef: zp,
          classPrefix: Op
        } = Zp.current, Dp = {
          charging: `${Op}Charging`,
          armed: `${Op}Armed`,
          ready: `${Op}Ready`,
          locked: `${Op}Locked`
        };
        let ap = null;
        const Bp = op({
          onPhase: (pp, op) => {
            const gp = Tp.current;
            if (null !== gp) {
              for (const [op, Zp] of Object.entries(Dp)) gp.classList.toggle(Zp, op === pp);
              if ("charging" === pp) ap = ZZ(zp.current);
              else if ("idle" === pp) {
                var Op;
                null === (Op = ap) || void 0 === Op || Op.cancel(), ap = null
              }
              var Bp, Ip;
              if ("armed" === pp && "charging" === op && Zp.current.onArmed(), "ready" === pp && eg.c.play("lockReady"), "locked" === pp) eg.c.play("lockLocked"), null === (Bp = (Ip = Zp.current).onLocked) || void 0 === Bp || Bp.call(Ip);
              "locked" === op && Zp.current.onUnlocked()
            }
          }
        });
        return gp.current = Bp, () => {
          Bp.cancel(), gp.current = null
        }
      }), [pp]), OZ(pp, (pp => {
        const op = gp.current;
        if (null === op) return;
        const {
          keptBehindMovementPanels: Tp,
          resizeEnds: zp
        } = Zp.current;
        "unlock" === pp.cause && pp.keepsMovement && Tp || "resize" === pp.cause && !(zp && pp.widthChanged) ? op.suspendArming() : op.suspend()
      })), gp
    }
    const aZ = "data-joystick-tap";

    function BZ(pp) {
      var op, gp;
      const Zp = null === (op = (gp = pp).closest) || void 0 === op ? void 0 : op.call(gp, `[${aZ}]`);
      return Zp instanceof HTMLElement ? Zp : null
    }
    class IZ {
      constructor() {
        this.tap = null
      }
      get touchId() {
        var pp, op;
        return null !== (pp = null === (op = this.tap) || void 0 === op ? void 0 : op.id) && void 0 !== pp ? pp : null
      }
      land(pp, op) {
        null === this.tap && (this.tap = {
          key: pp,
          id: op.identifier,
          x: op.clientX,
          y: op.clientY
        }, (0, ko.i)(pp, !0))
      }
      slidFrom(pp) {
        const op = this.tap,
          gp = op ? pp.find((pp => pp.identifier === op.id)) : void 0;
        return !gp || Math.hypot(gp.clientX - op.x, gp.clientY - op.y) <= 12 ? null : (this.end(!1), {
          identifier: op.id,
          clientX: op.x,
          clientY: op.y
        })
      }
      end(pp) {
        const op = this.tap;
        op && (this.tap = null, (0, ko.i)(op.key, !1), pp && op.key.click())
      }
    }
    var lZ = gp(4340);

    function bZ(pp, op, gp) {
      const Zp = function(pp, op, gp) {
        const Zp = gp.map((gp => ({
            left: Math.max(0, gp.left),
            top: Math.max(0, gp.top),
            right: Math.min(pp, gp.right),
            bottom: Math.min(op, gp.bottom)
          }))).filter((pp => pp.right > pp.left && pp.bottom > pp.top)),
          Tp = [...new Set([0, op, ...Zp.flatMap((pp => [pp.top, pp.bottom]))])].sort(((pp, op) => pp - op)),
          zp = [];
        for (let Op = 0; Op < Tp.length - 1; Op++) {
          const op = Tp[Op],
            gp = Tp[Op + 1],
            Dp = Zp.filter((pp => pp.top <= op && pp.bottom >= gp)).map((pp => [pp.left, pp.right])).sort(((pp, op) => pp[0] - op[0]));
          let ap = 0;
          for (const [pp, Zp] of Dp) pp > ap && zp.push({
            left: ap,
            top: op,
            right: pp,
            bottom: gp
          }), ap = Math.max(ap, Zp);
          ap < pp && zp.push({
            left: ap,
            top: op,
            right: pp,
            bottom: gp
          })
        }
        return zp
      }(pp, op, gp);
      if (0 === Zp.length) return 'path("M0 0Z")';
      if (1 === Zp.length && 0 === Zp[0].left && 0 === Zp[0].top && Zp[0].right === pp && Zp[0].bottom === op) return "";
      const Tp = pp => Math.round(10 * pp) / 10;
      return `path("${Zp.map((pp=>`M${Tp(pp.left)} ${Tp(pp.top)}H${Tp(pp.right)}V${Tp(pp.bottom)}H${Tp(pp.left)}Z`)).join("")}")`
    }

    function jZ(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
      const Tp = [],
        zp = 2 * gp / Zp;
      for (let Op = 0; Op < Zp; Op++) {
        const Zp = op - gp + Op * zp,
          Dp = Zp + zp,
          ap = Math.min(Math.max(op, Zp), Dp) - op,
          Bp = Math.sqrt(Math.max(0, gp * gp - ap * ap));
        Tp.push({
          left: pp - Bp,
          top: Zp,
          right: pp + Bp,
          bottom: Dp
        })
      }
      return Tp
    }
    var qZ = gp(11907);

    function CZ(pp) {
      const op = pp.getBoundingClientRect(),
        gp = {
          left: op.left,
          top: op.top,
          right: op.right,
          bottom: op.bottom
        },
        Zp = (0, ug.i)(pp);
      if (Zp.whole) return [gp];
      const Tp = function(pp) {
          const op = pp.right - pp.left,
            gp = pp.bottom - pp.top,
            Zp = Math.min(op, gp) / 2,
            Tp = (pp.left + pp.right) / 2,
            zp = (pp.top + pp.bottom) / 2;
          return op >= gp ? [{
            left: pp.left + Zp,
            top: pp.top,
            right: pp.right - Zp,
            bottom: pp.bottom
          }, ...jZ(pp.left + Zp, zp, Zp), ...jZ(pp.right - Zp, zp, Zp)] : [{
            left: pp.left,
            top: pp.top + Zp,
            right: pp.right,
            bottom: pp.bottom - Zp
          }, ...jZ(Tp, pp.top + Zp, Zp), ...jZ(Tp, pp.bottom - Zp, Zp)]
        }(gp),
        zp = Zp.keyBox;
      if (zp) {
        const pp = (gp.left + gp.right) / 2,
          op = (gp.top + gp.bottom) / 2;
        Tp.push({
          left: pp - zp.width / 2,
          top: op - zp.height / 2,
          right: pp + zp.width / 2,
          bottom: op + zp.height / 2
        })
      }
      return Tp
    }

    function iZ(pp) {
      const op = pp.getBoundingClientRect();
      return 0 === op.width && 0 === op.height || "visible" !== getComputedStyle(pp).visibility ? [] : [(0, qZ.A)(op, 44)]
    }

    function UZ(pp, op) {
      (0, Tp.useEffect)((() => {
        const gp = pp.current;
        if (!op || !gp) return;
        const Zp = () => {
          const pp = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
            op = pp.find((pp => pp.classList.contains("TouchInteractHit")));
          op !== Tp && (Tp && zp.unobserve(Tp), Tp = op, op && zp.observe(op));
          const Zp = Array.from(document.querySelectorAll(vo.c)),
            Op = [...pp.flatMap((pp => CZ(pp))), ...Zp.flatMap(iZ)],
            Dp = function(pp, op) {
              const gp = op.map((op => ({
                left: op.left - pp.left,
                top: op.top - pp.top,
                right: op.right - pp.left,
                bottom: op.bottom - pp.top
              })));
              return bZ(Math.ceil(pp.width), Math.ceil(pp.height), gp)
            }(gp.getBoundingClientRect(), Op);
          gp.style.clipPath !== Dp && (gp.style.clipPath = Dp)
        };
        let Tp;
        const zp = new ResizeObserver((() => {
          Zp()
        }));
        Zp(), zp.observe(gp);
        const Op = gp.closest(".InGameUi"),
          Dp = new MutationObserver(Zp);
        Op && Dp.observe(Op, {
          attributes: !0,
          attributeFilter: ["class", Vg.k]
        });
        const ap = [(0, jp.f)(Uo.c, Zp), (0, jp.f)(vo.u, Zp), (0, jp.f)(vo.f, Zp)];
        return () => {
          zp.disconnect(), Dp.disconnect();
          for (const pp of ap) pp();
          gp.style.clipPath = ""
        }
      }), [pp, op])
    }
    var rZ = gp(6585);

    function dZ(pp) {
      let {
        onMove: op,
        mode: gp,
        speedCurve: Zp,
        autorun: zp = !1,
        keys: Op
      } = pp;
      const Dp = (0, Tp.useRef)(null),
        ap = (0, Tp.useRef)(null),
        Bp = (0, Tp.useRef)(null),
        lp = (0, Tp.useRef)(null),
        bp = (0, Tp.useRef)(null),
        Cp = (0, Tp.useRef)(null),
        ip = (0, Tp.useRef)(new IZ).current,
        Up = (0, Tp.useRef)(null),
        rp = (0, Tp.useRef)(null),
        dp = (0, Tp.useRef)(null),
        vp = (0, Tp.useRef)(!1),
        Sp = (0, Tp.useRef)({
          clientX: 0,
          clientY: 0
        }),
        {
          t: Fp
        } = (0, Rp.D)(),
        Ap = (0, rZ.v)(gp),
        yp = (0, Vp.m)(["notchSize"]).notchSize,
        sp = yp.left,
        Jp = (0, Tp.useRef)(16),
        Lp = (0, lZ.d)(),
        [kp, Mp, np] = "pinned" === gp ? (0, gZ.k)("joystick") : (0, gZ.B)(Lp.hudElements, "joystick"),
        Xp = "pinned" === gp ? null : Lp.hudSafe,
        mp = Math.max(rZ.o, rZ.r * np);
      UZ(ap, "pinned" !== gp);
      const Wp = function(pp, op, gp, Zp, zp) {
        const Op = (0, Tp.useRef)(null),
          Dp = () => {
            clearInterval(Op.current), Op.current = null
          },
          ap = DZ(pp, {
            create: pp => new oZ(pp),
            elementRef: op,
            ringRef: gp,
            classPrefix: "Autorun",
            keptBehindMovementPanels: !0,
            resizeEnds: !0,
            onArmed: zp,
            onLocked: () => {
              Op.current = setInterval((() => {
                qp.gameBridge.lookup("dropAhead", null) && (eg.c.play("autorunLedgeStop"), ap.current.cancel())
              }), 100)
            },
            onUnlocked: () => {
              Dp(), Zp()
            }
          });
        return (0, Tp.useEffect)((() => Dp), []), ap
      }(zp, Bp, Up, (() => {
        hp(), Ep()
      }), (() => {
        Gp(), null === dp.current && Wp.current.suspend()
      }));

      function Gp() {
        const pp = Bp.current.getBoundingClientRect();
        dp.current = Eg(rp.current, pp, 80, hg(`.TouchInventoryKey, .TouchSprintKey, ${vo.c}`)), vp.current = null !== dp.current && tg(Sp.current, dp.current)
      }

      function wp() {
        const {
          innerWidth: pp,
          innerHeight: op
        } = window, gp = (0, vo.K)(Xp, pp, op, (0, vo.Q)(yp, pp, op), Jp.current);
        return {
          left: gp[3],
          bottom: gp[2]
        }
      }

      function Pp() {
        const {
          innerWidth: pp,
          innerHeight: op
        } = window, gp = wp(), Zp = sp * pp / 100 + gp.left, Tp = Dp.current.offsetHeight || op, zp = ((0, Vo.c)(pp, op) ? rZ.i : rZ.g) + gp.bottom;
        return {
          x: Math.min(pp - mp, Math.max(mp, Zp + rZ.l + kp * pp)),
          y: Math.min(Tp - mp, Math.max(mp, Tp - zp + Mp * Tp))
        }
      }

      function Hp(pp) {
        Bp.current.style.transform = `translate(${pp.x-mp}px, ${pp.y-mp}px)`
      }

      function Yp(pp) {
        const op = Bp.current;
        op.classList.add("Resting"), op.classList.remove("AutorunHome"), op.classList.toggle("Returning", pp), op.style.display = "fixed_hidden" === gp ? "none" : "block", Hp(Pp())
      }

      function xp() {
        var pp;
        if (null !== (pp = Wp.current) && void 0 !== pp && pp.locked) {
          const pp = Bp.current;
          pp.classList.remove("Resting", "Returning"), pp.classList.add("AutorunHome"), pp.style.display = "block", Hp(Pp())
        } else Yp(!1)
      }
      const Qp = (0, Tp.useRef)({
        rehomeFixed: xp,
        release: tp
      });

      function Ep() {
        Ap ? Yp("fixed_shown" === gp) : "floating" === gp && (Bp.current.style.display = "none"), op({
          x: 0,
          y: 0
        })
      }

      function hp() {
        Cp.current = null, bp.current = null, Bp.current.classList.remove("Held"), lp.current.style.transform = "translate(-50%, -50%)"
      }

      function tp(pp) {
        hp();
        const gp = Wp.current;
        pp && null !== gp && void 0 !== gp && gp.lift() ? op({
          x: 0,
          y: -gp.lockedSpeed
        }) : (null === gp || void 0 === gp || gp.cancel(), Ep())
      }

      function ep(pp) {
        var op;
        if (null === (op = Wp.current) || void 0 === op || op.startTouch(), Bp.current.classList.add("Held"), Bp.current.classList.remove(xg), "pinned" === gp) {
          const pp = Bp.current.getBoundingClientRect();
          bp.current = {
            x: pp.left + pp.width / 2,
            y: pp.top + pp.height / 2
          }
        } else {
          bp.current = {
            x: pp.clientX,
            y: pp.clientY
          }, Bp.current.classList.remove("Resting", "Returning", "AutorunHome"), Bp.current.style.display = "block";
          const op = Dp.current.getBoundingClientRect();
          Hp({
            x: pp.clientX - op.left,
            y: pp.clientY - op.top
          }), zp && (Sp.current = {
            clientX: pp.clientX,
            clientY: pp.clientY
          }, Gp())
        }
      }

      function fp(pp) {
        const gp = ip.slidFrom(Array.from(pp.touches));
        gp && null === Cp.current && (Cp.current = gp.identifier, ep(gp));
        const Tp = Array.from(pp.touches).find((pp => pp.identifier === Cp.current));
        if (null === bp.current || null === Cp.current || (0, Co.G)(Tp)) return;
        const zp = Wp.current,
          Op = Tp.clientX - bp.current.x,
          Dp = Tp.clientY - bp.current.y,
          ap = Math.hypot(Op, Dp),
          Bp = ap > 0 ? Math.min(1, mp / ap) : 0,
          Ip = Op * Bp,
          jp = Dp * Bp,
          qp = Math.hypot(Ip, jp) / mp,
          Up = Zp && qp > 0 ? Zp(qp) / qp : 1;
        lp.current.style.transform = `translate(calc(-50% + ${Ip}px), calc(-50% + ${jp}px))`;
        const rp = Ip / mp,
          Vp = jp / mp;
        if (op({
            x: rp * Up,
            y: Vp * Up
          }), null !== zp && null !== dp.current) {
          zp.move(rp, Vp, qp * Up), Sp.current = {
            clientX: Tp.clientX,
            clientY: Tp.clientY
          };
          const pp = vp.current;
          vp.current = tg(Tp, dp.current), vp.current !== pp && zp.target(vp.current)
        }
      }
      return Qp.current = {
          rehomeFixed: xp,
          release: tp
        }, (0, Tp.useLayoutEffect)((() => {
          if (!Ap) return;
          const pp = () => {
            Jp.current = (0, vo.T)(document)
          };
          pp(), null === Cp.current && Qp.current.rehomeFixed();
          const op = () => {
              pp(), null === Cp.current && Qp.current.rehomeFixed()
            },
            gp = new ResizeObserver(op);
          gp.observe(Dp.current);
          const Zp = (0, jp.f)(vo.f, op),
            Tp = Bp.current;
          return () => {
            gp.disconnect(), Zp(), Tp.classList.remove("Resting", "Returning", "AutorunHome"), null === Cp.current && (Tp.style.display = "", Tp.style.transform = "")
          }
        }), [Ap, gp, yp, kp, Mp, mp, Xp]),
        function(pp, op, gp) {
          (0, Tp.useLayoutEffect)((() => {
            const Zp = pp.current;
            if (Zp.classList.toggle(xg, "floating" === op && "" === Zp.style.display), "floating" !== op) return;
            const Tp = document.documentElement.style;
            return Tp.setProperty(Qg, 2 * gp + "px"), () => {
              Tp.removeProperty(Qg)
            }
          }), [pp, op, gp])
        }(Bp, gp, mp), (0, Tp.useEffect)((() => {
          const pp = (pp, op) => void 0 === op || null === op || Array.from(pp.touches).some((pp => pp.identifier === op)) ? null : {
              lifted: "touchend" === pp.type && Array.from(pp.changedTouches).some((pp => pp.identifier === op))
            },
            op = op => {
              const gp = pp(op, Cp.current);
              gp && Qp.current.release(gp.lifted);
              const Zp = pp(op, ip.touchId);
              Zp && ip.end(Zp.lifted)
            },
            gp = () => {
              null !== Cp.current && Qp.current.release(!1), ip.end(!1)
            },
            Zp = () => {
              "hidden" === document.visibilityState && gp()
            };
          document.addEventListener("touchstart", op, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchmove", op, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchend", op, {
            capture: !0,
            passive: !0
          }), document.addEventListener("touchcancel", op, {
            capture: !0,
            passive: !0
          }), window.addEventListener("blur", gp), document.addEventListener("visibilitychange", Zp);
          const Tp = (0, zZ.u)((pp => {
            let {
              keepsMovement: op
            } = pp;
            op || gp()
          }));
          return () => {
            Tp(), document.removeEventListener("touchstart", op, {
              capture: !0
            }), document.removeEventListener("touchmove", op, {
              capture: !0
            }), document.removeEventListener("touchend", op, {
              capture: !0
            }), document.removeEventListener("touchcancel", op, {
              capture: !0
            }), window.removeEventListener("blur", gp), document.removeEventListener("visibilitychange", Zp)
          }
        }), []), (0, Tp.useEffect)((() => {
          const pp = Dp.current,
            op = pp => {
              pp.preventDefault()
            };
          return pp.addEventListener("touchstart", op, {
            passive: !1
          }), () => {
            pp.removeEventListener("touchstart", op)
          }
        }), []), (0, Ip.jsxs)("div", {
          ref: Dp,
          className: "JoystickZone",
          style: Ap && (kp > 0 || np > 1 || wp().left > 0) ? {
            width: `max(35vw, calc(${sp+100*kp}vw + ${wp().left+rZ.l+mp+24}px))`
          } : void 0,
          onTouchStart: function(pp) {
            const op = Array.from(pp.changedTouches).filter((pp => {
              var op;
              return null === (op = Dp.current) || void 0 === op ? void 0 : op.contains(pp.target)
            }));
            for (const Zp of op) {
              const pp = BZ(Zp.target);
              pp && ip.land(pp, Zp)
            }
            const gp = op.find((pp => null === BZ(pp.target)));
            gp && null === Cp.current && (Cp.current = gp.identifier, ep(gp), fp(pp))
          },
          onTouchMove: fp,
          children: [(0, Ip.jsx)("div", {
            ref: ap,
            className: "JoystickTouchLayer"
          }), (0, Ip.jsxs)("div", {
            ref: Bp,
            className: "Joystick",
            style: {
              width: 2 * mp + "px",
              height: 2 * mp + "px",
              transform: "pinned" === gp ? "translate(4vw, calc(50vh - 50%))" : void 0
            },
            children: [(0, Ip.jsx)("div", {
              className: "JoystickBase",
              style: {
                width: 2 * mp + "px",
                height: 2 * mp + "px"
              }
            }), zp && (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsx)("svg", {
                className: "AutorunRing",
                viewBox: "0 0 100 100",
                children: (0, Ip.jsx)("circle", {
                  ref: Up,
                  cx: "50",
                  cy: "50",
                  r: "48",
                  pathLength: 1
                })
              }), (0, Ip.jsxs)("div", {
                ref: rp,
                className: "AutorunTarget",
                children: [(0, Ip.jsx)(cp.e, {
                  name: "lock"
                }), Fp("settingsMenu:autoRun")]
              })]
            }), (0, Ip.jsx)("div", {
              ref: lp,
              className: "JoystickKnob",
              style: {
                width: `${mp}px`,
                height: `${mp}px`
              }
            })]
          }), Op]
        })
    }
    const VZ = .35,
      vZ = .22;

    function SZ(pp) {
      if (pp < .1) return 0;
      if (pp < VZ) {
        const op = (pp - .1) / (VZ - .1);
        return .06 + .16 * op * op
      }
      return pp < .85 ? vZ + .78 * (pp - VZ) / .5 : 1
    }
    var RZ = gp(41478);
    class FZ extends Kg {
      constructor() {
        super(...arguments), this.start = {
          x: 0,
          y: 0
        }, this.moved = !1
      }
      press(pp, op) {
        this.start = {
          x: pp,
          y: op
        }, this.moved = !1, this.startTouch(), this.hold(!0, !1)
      }
      move(pp, op, gp) {
        const Zp = Math.hypot(pp - this.start.x, op - this.start.y) <= 12;
        this.moved ||= !Zp;
        const Tp = null !== gp && op < this.start.y - 12 && tg({
          clientX: pp,
          clientY: op
        }, gp);
        this.hold(!this.moved, Zp || Tp)
      }
    }
    var AZ = gp(41485);

    function yZ(pp, op) {
      return null === op ? null : Sg(pp.nativeEvent.changedTouches, op.id)
    }

    function sZ(pp) {
      let {
        lockable: op
      } = pp;
      const {
        t: gp
      } = (0, Rp.D)(), Zp = (0, Tp.useRef)(!1);
      (0, RZ.r)(Pg.o.Jump, Zp);
      const zp = (0, Tp.useRef)(null),
        Op = (0, Tp.useRef)(null),
        Dp = (0, Tp.useRef)(null),
        ap = (0, Tp.useRef)(null),
        Bp = (0, Tp.useRef)(null),
        lp = (0, Tp.useRef)(null),
        bp = (0, Tp.useRef)(!1),
        jp = (pp, op) => {
          Zp.current = pp, (0, Hg.y)(Pg.o.Jump, pp, op)
        },
        qp = function() {
          let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            isTrusted: !0,
            timeStamp: performance.now()
          };
          Zp.current && (zp.current && (0, ko.i)(zp.current, !1), jp(!1, pp))
        },
        Cp = DZ(op, {
          create: pp => new FZ(pp),
          elementRef: zp,
          ringRef: Op,
          classPrefix: "JumpLock",
          keptBehindMovementPanels: !1,
          resizeEnds: !1,
          onArmed: () => {
            const pp = zp.current.getBoundingClientRect(),
              op = Dp.current.parentElement,
              gp = op.getBoundingClientRect(),
              Zp = {
                left: gp.left + op.clientLeft,
                top: gp.top + op.clientTop,
                right: gp.right - op.clientLeft,
                bottom: gp.bottom - op.clientTop
              };
            if (Bp.current = Eg(Dp.current, Zp, 16, hg(`.TouchKeyHit:not(.JumpKey) > .TouchKey, .TouchInventoryKey, .TouchSprintKey, ${vo.c}`)), null === Bp.current) return void Cp.current.suspend();
            const Tp = Bp.current;
            lp.current = {
              left: Math.min(pp.left, Tp.left),
              top: Tp.top,
              right: Math.max(pp.right, Tp.right),
              bottom: pp.bottom
            }, bp.current = null !== ap.current && tg({
              clientX: ap.current.x,
              clientY: ap.current.y
            }, Tp)
          },
          onUnlocked: () => {
            null === ap.current && qp()
          }
        }),
        ip = pp => {
          var op;
          ap.current = null, null === (op = Cp.current) || void 0 === op || op.cancel(), qp(pp)
        },
        Up = (0, AZ.b)((() => {
          ip()
        })),
        rp = pp => {
          const op = ap.current;
          var gp;
          return null === op ? null !== (gp = Cp.current) && void 0 !== gp && gp.locked ? null : "lifted" : yZ(pp, op) ? "lifted" : Rg(pp.nativeEvent.touches, op.id) ? null : "dropped"
        };
      return (0, Ip.jsxs)(RZ.c, {
        ref: zp,
        slot: RZ.d.Jump,
        className: "JumpKey",
        onTouchStart: pp => {
          Up.onTouchStart(pp), (0, ko.i)(pp.currentTarget, !0), null === ap.current || Rg(pp.nativeEvent.touches, ap.current.id) || ip();
          const op = pp.changedTouches[0];
          var gp;
          null === ap.current && op && (ap.current = {
            id: op.identifier,
            x: op.clientX,
            y: op.clientY
          }, null === (gp = Cp.current) || void 0 === gp || gp.press(op.clientX, op.clientY));
          Zp.current || jp(!0, pp.nativeEvent)
        },
        onTouchMove: pp => {
          const op = ap.current,
            gp = yZ(pp, op);
          if (!gp) return;
          const Zp = Cp.current;
          if (null === Zp || void 0 === Zp || Zp.move(gp.clientX, gp.clientY, lp.current), null !== Zp && void 0 !== Zp && Zp.offered) {
            const pp = tg(gp, Bp.current);
            pp !== bp.current && (bp.current = pp, Zp.target(pp))
          }
          op.x = gp.clientX, op.y = gp.clientY
        },
        onTouchEnd: pp => {
          var op;
          Up.onTouchEnd(pp);
          const gp = rp(pp);
          null !== gp && ("dropped" !== gp ? (ap.current = null, null !== (op = Cp.current) && void 0 !== op && op.lift() ? (0, ko.i)(pp.currentTarget, !1) : qp(pp.nativeEvent)) : ip(pp.nativeEvent))
        },
        onTouchCancel: pp => {
          Up.onTouchCancel(pp), null !== rp(pp) && ip(pp.nativeEvent)
        },
        children: [(0, Ip.jsx)(cp.e, {
          name: "arrow-up-from-line"
        }), op && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)("span", {
            className: "JumpLockBadge",
            children: (0, Ip.jsx)(cp.e, {
              name: "lock"
            })
          }), (0, Ip.jsx)(TZ, {
            ref: Op,
            className: "JumpLockRing"
          }), (0, Ip.jsxs)("div", {
            ref: Dp,
            className: "JumpLockTarget",
            children: [(0, Ip.jsx)(cp.e, {
              name: "lock"
            }), gp("settingsMenu:jumpLock")]
          })]
        })]
      })
    }
    var JZ = gp(2262);

    function LZ(pp) {
      let {
        hidden: op
      } = pp;
      const {
        t: gp
      } = (0, Rp.D)(), Zp = (0, vp.h)("useInventory"), zp = (0, Tp.useRef)(null), Op = (0, Tp.useRef)(null), Dp = (0, Tp.useRef)(null), ap = () => {
        var pp;
        const op = Dp.current;
        null !== op && (Dp.current = null, clearTimeout(op.timer), op.ring.cancel(), op.stopWatching(), null === (pp = zp.current) || void 0 === pp || pp.classList.remove("DropKeyCharging"))
      }, Bp = () => {
        ap(), zp.current && (0, ko.i)(zp.current, !1)
      }, lp = pp => {
        null !== Dp.current && Dp.current.pointerId !== pp.pointerId || Bp()
      };
      (0, ep.d)("hotbarSlotRequested", ap), (0, ep.d)("hotbarScrolled", ap);
      const bp = !1 !== Zp;
      OZ(bp, Bp), (0, Tp.useEffect)((() => {
        !op && bp || Bp()
      }), [op, bp]), (0, Tp.useEffect)((() => ap), []);
      const jp = (0, AZ.b)(Bp, {
        pressesOnPointerDown: !0
      });
      return bp ? (0, Ip.jsxs)(RZ.c, {
        ref: zp,
        slot: RZ.d.Drop,
        className: "DropKey",
        role: "img",
        "aria-label": gp("touchKeys:drop"),
        ...jp,
        onPointerDown: pp => {
          (0, ko.i)(pp.currentTarget, !0), "touch" !== pp.pointerType && (0, JZ.b)(pp.currentTarget, pp.pointerId), ap();
          const op = pp.nativeEvent;
          if (!(0, Hg.f)(Pg.o.Drop, op)) return;
          pp.currentTarget.classList.add("DropKeyCharging");
          const {
            pointerId: gp
          } = op, Zp = pp => {
            pp.pointerId !== gp && Bp()
          };
          window.addEventListener("pointerdown", Zp, {
            capture: !0
          });
          let Tp = () => {};
          if (null === qp.gameBridge.untilState("hotbar")) {
            const pp = qp.gameBridge.latest("hotbar").selectedSlot;
            Tp = qp.gameBridge.subscribe("hotbar", (op => {
              op.selectedSlot !== pp && Bp()
            }))
          }
          const {
            isTrusted: zp
          } = op;
          Dp.current = {
            pointerId: gp,
            ring: ZZ(Op.current),
            stopWatching: () => {
              window.removeEventListener("pointerdown", Zp, {
                capture: !0
              }), Tp()
            },
            timer: setTimeout((() => {
              ap(), (0, Hg.f)(Pg.o.DropStack, {
                isTrusted: zp,
                timeStamp: performance.now()
              }) && eg.c.play("lockLocked")
            }), fg)
          }
        },
        onPointerUp: lp,
        onPointerCancel: lp,
        onPointerMove: pp => {
          null !== Dp.current && (Dp.current.pointerId !== pp.pointerId || tg(pp, pp.currentTarget.getBoundingClientRect()) || Bp())
        },
        children: [(0, Ip.jsx)(cp.e, {
          name: "hand-holding-box"
        }), (0, Ip.jsx)(TZ, {
          ref: Op,
          className: "DropKeyRing"
        })]
      }) : null
    }
    var kZ = gp(11867);

    function MZ(pp) {
      let {
        atHome: op
      } = pp;
      const {
        t: gp
      } = (0, Rp.D)(), Zp = (0, kZ.n)((0, vp.h)("runningSpeed"), (0, vp.h)("walkingSpeed")), zp = (0, gZ.q)((0, lZ.d)().hudElements, "sprint"), Dp = (0, ap.h)(kZ.e, (0, kZ.i)()), Bp = (0, co.d)();
      return (0, Tp.useEffect)((() => {
        Zp && !zp || (0, kZ.k)(!0)
      }), [Zp, zp]), (0, Tp.useEffect)((() => () => {
        (0, kZ.k)(!0)
      }), []), !Zp || Bp ? null : (0, Ip.jsx)("div", {
        className: Op()("TouchSprintHit", {
          AtHome: op
        }),
        role: "switch",
        "aria-checked": Dp,
        "aria-label": gp("touchKeys:sprint"),
        [aZ]: "",
        onClick: () => {
          (0, kZ.k)(!(0, kZ.i)())
        },
        children: (0, Ip.jsx)("div", {
          className: Op()("TouchKey TouchSprintKey", {
            Lit: Dp
          }),
          children: (0, Ip.jsx)(cp.e, {
            name: Dp ? "person-running" : "person-walking"
          })
        })
      })
    }
    const nZ = new WeakMap;
    class XZ {
      constructor(pp) {
        this.zones = pp, this.followed = new Map, this.onStart = pp => {
          if (this.releaseMissing(pp.touches), pp.target instanceof HTMLCanvasElement)
            for (let gp = 0; gp < pp.changedTouches.length; gp++) {
              var op;
              const {
                identifier: Zp,
                clientX: Tp,
                clientY: zp
              } = pp.changedTouches[gp];
              this.release(Zp);
              const Op = this.zones.hitZone(Tp, zp);
              if (!Op) continue;
              const {
                key: Dp
              } = Op;
              null === (op = nZ.get(Dp)) || void 0 === op || op.cancel();
              const ap = {
                hit: Op.element,
                key: Dp,
                x: Op.x,
                y: Op.y,
                reach: .6 * Op.radius
              };
              this.followed.set(Zp, ap), (0, ko.i)(Op.element, !0), mZ(ap, Tp, zp)
            }
        }, this.onMove = pp => {
          this.releaseMissing(pp.touches);
          for (let op = 0; op < pp.changedTouches.length; op++) {
            const {
              identifier: gp,
              clientX: Zp,
              clientY: Tp
            } = pp.changedTouches[op], zp = this.followed.get(gp);
            zp && mZ(zp, Zp, Tp)
          }
        }, this.onEnd = pp => {
          for (let op = 0; op < pp.changedTouches.length; op++) this.release(pp.changedTouches[op].identifier)
        }, this.onVisibilityChange = () => {
          document.hidden && this.releaseAll()
        }
      }
      start() {
        const pp = {
          passive: !0
        };
        return document.addEventListener("touchstart", this.onStart, pp), document.addEventListener("touchmove", this.onMove, pp), document.addEventListener("touchend", this.onEnd, pp), document.addEventListener("touchcancel", this.onEnd, pp), document.addEventListener("visibilitychange", this.onVisibilityChange), () => {
          document.removeEventListener("touchstart", this.onStart), document.removeEventListener("touchmove", this.onMove), document.removeEventListener("touchend", this.onEnd), document.removeEventListener("touchcancel", this.onEnd), document.removeEventListener("visibilitychange", this.onVisibilityChange), this.releaseAll()
        }
      }
      releaseMissing(pp) {
        for (const op of [...this.followed.keys()]) Rg(pp, op) || this.release(op)
      }
      releaseAll() {
        for (const pp of [...this.followed.keys()]) this.release(pp)
      }
      release(pp) {
        const op = this.followed.get(pp);
        if (!op) return;
        this.followed.delete(pp);
        for (const Tp of this.followed.values())
          if (Tp.key === op.key) return;
        (0, ko.i)(op.hit, !1);
        const {
          key: gp
        } = op, Zp = gp.style.translate;
        gp.style.translate = "", Zp && nZ.set(gp, gp.animate({
          translate: [Zp, "0 0"]
        }, {
          duration: 150,
          easing: "ease-out"
        }))
      }
    }

    function mZ(pp, op, gp) {
      let {
        key: Zp,
        x: Tp,
        y: zp,
        reach: Op
      } = pp;
      const Dp = op - Tp,
        ap = gp - zp,
        Bp = Math.min(1, Op / (Math.hypot(Dp, ap) || 1));
      Zp.style.translate = `${Dp*Bp}px ${ap*Bp}px`
    }
    var WZ = gp(1981),
      cZ = gp(1840);
    const GZ = "threeFingerHintShown",
      wZ = {
        android: "touchHint:threeFingerAndroid",
        ios: "touchHint:threeFingerIos"
      };
    let PZ = 0,
      HZ = !1;

    function uZ() {
      const pp = new Set;
      let op = -1 / 0,
        gp = -1 / 0,
        Zp = null,
        Tp = 0;
      const zp = () => {
          pp.clear()
        },
        Op = zp => {
          if (zp.touches.length > 0) return;
          for (let op = 0; op < zp.changedTouches.length; op++) pp.add(zp.changedTouches[op].identifier);
          const Op = pp.size;
          if (Op < 3 || !(0, zZ.B)()) return;
          if (Tp = Op, null !== Zp) return;
          const Dp = performance.now(),
            ap = op >= Dp - 200;
          Zp = setTimeout((() => {
            if (Zp = null, !(0, zZ.B)()) return;
            const pp = gp >= Dp - 200 || document.hidden;
            ! function(pp, op) {
              var gp;
              const Zp = (0, bg.getOperatingSystem)();
              PZ < 5 && (PZ++, (0, WZ.reportAnalyticsClick)({
                id: "touch.os_cancel",
                value: null === op ? `${Zp}:${pp}` : `${Zp}:${pp}:${op}`
              })), null === op && (HZ || !0 === Sp.j.getItem(GZ) || (HZ = !0, Sp.j.setItem(GZ, !0), cZ.NotificationProvider.showAlertPopup({
                title: "touchHint:threeFingerTitle",
                subtitle: null !== (gp = wZ[Zp]) && void 0 !== gp ? gp : "touchHint:threeFingerOther",
                confirmText: "general:ok",
                disablePressBackgroundToClose: !0,
                unlockPointerKey: "threeFingerHint"
              })))
            }(Tp, pp ? "hide" : ap ? "blur" : null)
          }), 500)
        },
        Dp = () => {
          gp = performance.now()
        },
        ap = () => {
          op = performance.now()
        },
        Bp = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("touchstart", zp, Bp), document.addEventListener("touchcancel", Op, Bp), document.addEventListener("visibilitychange", Dp), window.addEventListener("blur", ap), window.addEventListener("resize", Dp), window.addEventListener("orientationchange", Dp), () => {
        document.removeEventListener("touchstart", zp, Bp), document.removeEventListener("touchcancel", Op, Bp), document.removeEventListener("visibilitychange", Dp), window.removeEventListener("blur", ap), window.removeEventListener("resize", Dp), window.removeEventListener("orientationchange", Dp), null !== Zp && clearTimeout(Zp)
      }
    }
    const YZ = () => {
      const pp = (0, Wo.o)(),
        op = (0, Np.y)(),
        gp = (0, Qp.g)();
      return pp || op || gp
    };

    function xZ(pp) {
      (0, ug.o)(pp.x, pp.y), 0 === pp.x && 0 === pp.y || jp.e.Zl("stickMoved")
    }
    const QZ = (0, Tp.memo)((function() {
        const pp = YZ(),
          op = (0, co.d)(),
          {
            joystickMode: gp,
            touchSpeedCurve: Zp,
            autorun: zp
          } = (0, Vp.m)(["clientEscMenuOptions"]).clientEscMenuOptions;
        return (0, Tp.useEffect)((() => ((0, Yg.k)(Pg.q.TouchControls, Pg.q.TouchControls), () => {
          (0, Yg.k)(Pg.q.TouchControls, 0), (0, ug.o)(0, 0)
        })), []), (0, Tp.useEffect)(uZ, []), (0, Ip.jsx)("div", {
          className: Op()("TouchMovementWrapper", {
            Hidden: pp,
            UnderInventory: op
          }),
          "data-camera-keeper": "",
          children: (0, Ip.jsx)(dZ, {
            onMove: xZ,
            mode: gp,
            speedCurve: Zp ? SZ : void 0,
            autorun: zp,
            keys: (0, Ip.jsx)(MZ, {
              atHome: !(0, rZ.v)(gp)
            })
          })
        })
      })),
      EZ = (0, Tp.memo)((function() {
        const pp = YZ(),
          op = (0, co.d)(),
          gp = pp || op,
          {
            clientEscMenuOptions: Zp
          } = (0, Vp.m)(["clientEscMenuOptions"]),
          zp = Zp.touchActionButtons;
        (0, Tp.useEffect)((() => new XZ(ug.k).start()), []), (0, Tp.useEffect)((() => {
          jp.e.Zl(Uo.c)
        }), [gp]);
        const Dp = (0, Tp.useRef)(null),
          ap = (0, yo.h)(zp, Dp);
        return (0, Ip.jsxs)("div", {
          ref: Dp,
          className: Op()("TouchComponentsButtons", {
            Hidden: gp
          }),
          "data-camera-keeper": "",
          children: [(0, Ip.jsx)(sZ, {
            lockable: Zp.jumpLock && !gp
          }), (0, Ip.jsx)(zT, {
            hidden: gp,
            actionButtons: zp,
            contextSlots: ap
          }), (0, Ip.jsx)(hZ, {}), (0, Ip.jsx)(tZ, {}), (0, Ip.jsx)(LZ, {
            hidden: gp
          })]
        })
      }));

    function hZ() {
      const pp = (0, vp.h)("canCrouch"),
        op = (0, ep.i)("crouching"),
        {
          keyRef: gp,
          handlers: Zp
        } = (0, RZ.p)(Pg.o.Crouch, !1 !== pp);
      return !1 === pp ? null : (0, Ip.jsx)(RZ.c, {
        ref: gp,
        slot: RZ.d.Crouch,
        className: "CrouchKey",
        lit: op,
        ...Zp,
        children: (0, Ip.jsx)(cp.e, {
          name: "arrow-down-to-line"
        })
      })
    }

    function tZ() {
      const {
        t: pp
      } = (0, Rp.D)(), op = (0, vp.h)("canUseZoomKey"), {
        keyRef: gp,
        handlers: Zp
      } = (0, RZ.p)(Pg.o.Zoom, !1 !== op);
      return !1 === op ? null : (0, Ip.jsx)(RZ.c, {
        ref: gp,
        slot: RZ.d.Zoom,
        className: "ZoomKey",
        role: "img",
        "aria-label": pp("touchKeys:zoom"),
        ...Zp,
        children: (0, Ip.jsx)(cp.e, {
          name: "magnifying-glass-plus"
        })
      })
    }
    const eZ = [{
        icon: "arrows-rotate"
      }],
      fZ = [{
        icon: "Arrow"
      }],
      KZ = [{
        icon: "crosshairs"
      }],
      NZ = [{
        icon: "swords"
      }],
      pT = [{
        icon: "hand-back-point-up"
      }],
      oT = [{
        icon: "Firecracker"
      }];

    function gT(pp, op, gp, Zp) {
      return {
        id: JSON.stringify(op),
        render: Tp => (0, Ip.jsx)(OT, {
          code: pp,
          slot: Tp,
          icon: op,
          label: Zp,
          hidden: gp
        })
      }
    }

    function ZT(pp, op) {
      return {
        id: "fly",
        render: gp => (0, Ip.jsx)(TT, {
          slot: gp,
          flying: pp,
          label: op
        })
      }
    }

    function TT(pp) {
      let {
        slot: op,
        flying: gp,
        label: Zp
      } = pp;
      return (0, Ip.jsx)(RZ.c, {
        slot: op,
        className: "FlyKey",
        lit: gp,
        label: Zp,
        ...(0, RZ.l)(((pp, op) => {
          (0, Hg.y)(Pg.o.Fly, pp, op)
        })),
        children: (0, Ip.jsx)(cp.e, {
          name: "feather-pointed"
        })
      })
    }

    function zT(pp) {
      var op, gp, Zp, Tp, zp, Op;
      let {
        hidden: Dp,
        actionButtons: ap,
        contextSlots: Bp
      } = pp;
      const {
        t: lp
      } = (0, Rp.D)(), {
        gun: bp,
        aimable: jp,
        chargeName: qp,
        dashName: Cp
      } = (0, ep.i)("heldItemAim"), ip = (0, ep.i)("gliderBoostFuel"), {
        canFly: Up,
        flying: rp
      } = (0, ep.i)("flight"), dp = (0, vp.h)("touchscreenActionButton"), Vp = (0, gZ.q)((0, lZ.d)().hudElements, "extra"), Sp = bp ? eZ : dp, Fp = jp ? {
        icon: fZ,
        label: lp("touchKeys:aim")
      } : null, Ap = null !== qp ? {
        icon: [{
          icon: qp
        }]
      } : null, yp = null !== Cp ? {
        icon: [{
          icon: Cp
        }],
        label: lp("touchKeys:dash"),
        zone: ug.c.Use
      } : null, sp = bp && Fp ? {
        icon: NZ,
        label: lp("touchKeys:fire")
      } : null, Jp = null !== (op = null !== (gp = null !== sp && void 0 !== sp ? sp : Fp) && void 0 !== gp ? gp : Ap) && void 0 !== op ? op : yp, Lp = null !== (Zp = null === (Tp = null !== (zp = null !== Ap && void 0 !== Ap ? Ap : Fp) && void 0 !== zp ? zp : yp) || void 0 === Tp ? void 0 : Tp.icon) && void 0 !== Zp ? Zp : pT, kp = [!ap && Jp ? gT(null !== (Op = Jp.zone) && void 0 !== Op ? Op : ug.c.Action2, Jp.icon, Dp, Jp.label) : null, bp ? gT(ug.c.Action3, KZ, Dp, lp("touchKeys:scope")) : null, Up ? ZT(rp, lp("touchKeys:fly")) : null];
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [Sp && (0, Ip.jsx)(OT, {
          code: ug.c.Action1,
          slot: RZ.d.Game,
          icon: Sp,
          label: bp ? lp("touchKeys:reload") : void 0,
          hidden: Dp
        }, JSON.stringify(Sp)), ap && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)(OT, {
            code: ug.c.Attack,
            slot: RZ.d.Attack,
            icon: NZ,
            name: lp("touchKeys:attack"),
            hidden: Dp
          }), (!bp || Vp) && (0, Ip.jsx)(OT, {
            code: ug.c.Use,
            slot: RZ.d.Use,
            icon: Lp,
            name: lp("touchKeys:use"),
            hidden: Dp
          })]
        }), (0, RZ.h)(kp, Bp), ip > 0 && (0, Ip.jsx)(OT, {
          code: ug.c.Boost,
          slot: RZ.d.Context,
          className: "BoostKey",
          icon: oT,
          label: lp("touchKeys:boost", {
            fuel: ip > 99 ? "99+" : ip
          }),
          hidden: Dp
        })]
      })
    }

    function OT(pp) {
      let {
        code: op,
        slot: gp,
        icon: Zp,
        label: Tp,
        name: zp,
        hidden: Dp,
        className: ap
      } = pp;
      const lp = (0, RZ.v)(op, Dp);
      return (0, Ip.jsx)(RZ.c, {
        ref: lp,
        slot: gp,
        className: Op()("TouchActionKey", ap),
        canvasZone: !0,
        label: Tp,
        role: void 0 !== zp ? "img" : void 0,
        "aria-label": zp,
        children: (0, Ip.jsx)(Bp.d, {
          text: Zp
        })
      })
    }
    var DT = gp(3991),
      aT = gp(1184),
      BT = gp(41288),
      IT = gp(1453),
      lT = gp.n(IT);

    function bT(pp) {
      return "string" === typeof pp ? pp : "str" in pp && "string" === typeof pp.str ? pp.str : null
    }

    function jT(pp) {
      let op = null,
        gp = !1;
      for (let zp = 0; zp < pp.length; zp++) {
        const Op = bT(pp[zp]);
        if (null === Op) continue;
        const Dp = /^(\D*)(\d+)(?:\.(\d+))? XP$/.exec(Op);
        if (null !== op || null === Dp && /\d/.test(Op)) return null;
        if (null !== Dp && (gp || Dp[1].includes("+"))) {
          var Zp, Tp;
          const pp = null !== (Zp = null === (Tp = Dp[3]) || void 0 === Tp ? void 0 : Tp.length) && void 0 !== Zp ? Zp : 0;
          op = {
            part: zp,
            before: Dp[1],
            amount: Number(0 === pp ? Dp[2] : `${Dp[2]}.${Dp[3]}`),
            decimals: pp
          }
        }
        gp ||= Op.includes("+")
      }
      return op
    }

    function qT(pp) {
      return "string" === typeof pp ? "" : {
        ...pp,
        str: ""
      }
    }

    function CT(pp, op) {
      const gp = jT(pp),
        Zp = jT(op);
      if (null === gp || null === Zp || pp.length !== op.length || gp.part !== Zp.part || gp.before !== Zp.before) return null;
      if (!pp.every(((pp, Zp) => Zp === gp.part ? lT()(qT(pp), qT(op[Zp])) : lT()(pp, op[Zp])))) return null;
      const Tp = Math.max(gp.decimals, Zp.decimals);
      if (Tp > 20) return null;
      const zp = (gp.amount + Zp.amount).toFixed(Tp);
      if (Number(zp) > Number.MAX_SAFE_INTEGER) return null;
      const Op = `${gp.before}${0===Tp?zp:zp.replace(/\.?0+$/,"")} XP`;
      return pp.map(((pp, op) => op !== gp.part ? pp : "string" === typeof pp ? Op : {
        ...pp,
        str: Op
      }))
    }

    function iT(pp) {
      return null !== jT(pp)
    }
    const UT = (0, Tp.memo)((function() {
      (0, sp.c)();
      const pp = (0, Tp.useRef)([]),
        op = (0, Pp.d)(),
        gp = (0, Tp.useRef)(0),
        Zp = (0, Tp.useRef)(0),
        zp = (0, Tp.useRef)([]),
        Op = (0, Tp.useRef)(null);

      function Dp(op) {
        pp.current = pp.current.filter((pp => pp.id !== op))
      }

      function lp(gp, Zp, Tp, zp, Op) {
        if (Op && iT(gp)) {
          const op = pp.current.filter((pp => pp.isMessage && iT(pp.content)));
          op.length >= 6 && (clearTimeout(op[0].removeTimeout), Dp(op[0].id))
        }
        const ap = (0, aT.g)(),
          Bp = setTimeout((() => {
            Dp(ap), op()
          }), zp);
        qp.gameBridge.send("recordFlyingMiddleText", {
          content: gp,
          np: Zp,
          angle: Tp,
          Xp: zp
        }), pp.current.push({
          id: ap,
          content: gp,
          np: Zp,
          Xp: zp,
          removeTimeout: Bp,
          angle: Tp,
          isMessage: Op
        }), op()
      }
      return (0, ep.d)("shotDamageToShow", (pp => {
        let {
          damage: op,
          wasCrit: gp,
          distance: Zp
        } = pp;
        const Tp = -Math.PI / 4 + Math.random() * Math.PI / 2;
        lp(gp ? [{
          str: op.toString(),
          style: {
            color: "#f39898",
            fontSize: "1.6em"
          }
        }] : [op.toString()], Zp, Tp, 1e3, !1)
      })), (0, ap.f)("flyingMiddleMessage", (pp => {
        let {
          content: op,
          np: Tp,
          Xp: Dp
        } = pp, ap = !1;
        for (let gp = zp.current.length - 1; gp >= 0 && !ap; gp--) {
          const pp = zp.current[gp],
            Zp = pp.np === Tp && pp.Xp === Dp ? CT(pp.content, op) : null;
          null !== Zp && (pp.content = Zp, ap = !0)
        }
        ap || zp.current.push({
          content: op,
          np: Tp,
          Xp: Dp
        });
        const Bp = () => {
          const {
            content: pp,
            np: op,
            Xp: Tp
          } = zp.current.shift(), Op = function(pp) {
            const op = -Math.PI / 4,
              gp = Math.PI / 4,
              Zp = gp - op,
              Tp = (1 + Math.sqrt(5)) / 2,
              zp = 2 * Math.PI / (Tp * Tp);
            let Op = pp + zp;
            for (; Op > gp;) Op -= Zp;
            for (; Op < op;) Op += Zp;
            const Dp = Math.PI / 6;
            if (Math.abs(Op - pp) < Dp) {
              Op = pp + (Math.sign(Op - pp) || 1) * Dp, Op > gp && (Op = pp - Dp), Op < op && (Op = pp + Dp)
            }
            return Op
          }(Zp.current);
          Zp.current = Op, gp.current = Date.now(), lp(pp, op, Op, Tp, !0)
        };
        if (!Op.current) {
          const pp = () => {
            zp.current.length > 0 && Bp(), 0 === zp.current.length && (clearInterval(Op.current), Op.current = null)
          };
          Op.current = setInterval(pp, 200), gp.current + 200 < Date.now() && pp()
        }
        for (; zp.current.length > 4;) Bp()
      })), (0, ap.f)("forceFlyingMiddleMessage", (pp => {
        let {
          content: op,
          np: gp,
          angle: Zp,
          Xp: Tp
        } = pp;
        lp(op, gp, Zp, Tp, !0)
      })), (0, Tp.useEffect)((() => () => {
        clearInterval(Op.current), Op.current = null;
        for (const op of pp.current) clearTimeout(op.removeTimeout)
      }), []), (0, BT.i)(pp.current.some((pp => pp.isMessage))), (0, Ip.jsx)("div", {
        className: "FlyingMiddleTextWrapper",
        children: pp.current.map((pp => {
          const {
            id: op,
            content: gp,
            np: Zp,
            Xp: Tp,
            angle: zp
          } = pp;
          return pp.pos || (pp.pos = function(pp, op) {
            const gp = 50 / (pp ** .7 * .35);
            return {
              x: gp * Math.sin(op),
              y: -gp * Math.cos(op)
            }
          }(Zp, zp)), (0, Ip.jsx)(rT, {
            className: "FlyingMiddleText",
            classNames: "FlyingMiddleText",
            timeout: Tp,
            enterActiveStyle: {
              transform: `translate(${pp.pos.x}vw, ${pp.pos.y}vh)`,
              transition: `transform ${Tp}ms ease-out`
            },
            children: (0, Ip.jsx)("div", {
              children: (0, Ip.jsx)(Bp.d, {
                text: gp
              })
            })
          }, op)
        }))
      })
    }));

    function rT(pp) {
      let {
        children: op,
        className: gp,
        classNames: Zp,
        timeout: zp,
        enterActiveStyle: Op
      } = pp;
      const [Dp, ap] = (0, Tp.useState)(!1), [Bp, lp] = (0, Tp.useState)(!1), bp = (0, Tp.useRef)(null);
      return (0, Tp.useEffect)((() => {
        ap(!0)
      }), []), (0, Ip.jsx)(DT.b, {
        className: gp,
        classNames: Zp || gp,
        in: Dp,
        timeout: zp,
        nodeRef: bp,
        onEntering: () => {
          lp(!0)
        },
        children: (0, Tp.cloneElement)(op, {
          ref: bp,
          style: Bp && Op || void 0
        })
      })
    }
    var dT = gp(41491);

    function VT() {
      const pp = (0, ep.i)("health");
      return (0, Ip.jsxs)("div", {
        className: "BottomScreenStatBarList",
        children: [(0, Ip.jsx)(dT.c, {
          placement: "statBars"
        }), (0, Ip.jsx)(vT, {
          actualValue: pp.shield,
          maxValue: pp.maxShield,
          hideAtValue: 0,
          icon: "shield",
          className: "ShieldBar"
        }), (0, Ip.jsx)(vT, {
          actualValue: pp.health,
          maxValue: pp.maxHealth,
          icon: "heart",
          className: "HealthBar"
        })]
      })
    }

    function vT(pp) {
      let {
        actualValue: op,
        maxValue: gp,
        hideAtValue: Zp,
        icon: Tp,
        className: zp
      } = pp;
      return (0, sp.f)(), null === op || null === gp || op === Zp || gp === Zp ? null : (0, Ip.jsx)("div", {
        className: "BottomScreenStatBarWrapper",
        children: (0, Ip.jsxs)("div", {
          className: "BottomScreenStatBarBackground",
          children: [(0, Ip.jsx)("div", {
            className: `BottomScreenStatBar ${zp}`,
            style: {
              transform: `scaleX(${Math.max(op/gp,0)})`,
              transformOrigin: "left center"
            }
          }), (0, Ip.jsxs)("div", {
            className: "BottomScreenStatBarText SmallTextBold",
            children: [(0, Ip.jsx)(cp.e, {
              name: Tp
            }), ` ${Math.ceil(op)}/${gp}`]
          })]
        })
      })
    }
    var ST = gp(38201),
      RT = gp(6654),
      FT = gp(127),
      AT = gp(1607),
      yT = gp(5540),
      sT = gp(1954),
      JT = gp(1803),
      LT = gp(6177),
      kT = gp(3399),
      MT = gp(2637),
      nT = gp(2970),
      XT = gp(129),
      mT = gp(6261),
      WT = gp(848);

    function cT(pp, op) {
      let {
        shownName: gp,
        lifeformType: Zp
      } = pp;
      return null !== gp ? gp : null !== Zp ? op(`lifeform:${(0,Ep.Id)(Zp)}`) : null
    }
    var GT = gp(5160),
      wT = gp(5181),
      PT = gp(6349),
      HT = gp(5013),
      uT = gp(5030),
      YT = gp(38481),
      xT = gp(4976);

    function QT(pp) {
      let {
        config: op,
        track: gp,
        xp: Zp,
        tileState: Tp
      } = pp;
      const {
        t: zp
      } = (0, Rp.D)(), Dp = (0, rp.d)().userContext.getOwnedCosmeticPacks(), ap = (0, HT.h)(op, Zp), Bp = (0, HT.i)(op, Zp), lp = ap < op.tierCount ? ap + 1 : null, bp = Math.min(4, op.tierCount), jp = Math.max(1, Math.min(ap - 1, op.tierCount - bp + 1)), qp = null !== lp ? lp - jp : ap - jp, Cp = null !== lp && lp > jp ? lp - jp : qp + 1, ip = Bp.xpForNextTier - Bp.xpIntoTier, Up = Bp.xpForNextTier > 0 ? Bp.xpIntoTier / Bp.xpForNextTier : 1, dp = {
        "--road-cols": bp,
        "--road-fill": qp,
        "--road-chip": Cp
      }, Vp = [];
      for (let Op = 0; Op < bp; Op++) Vp.push(jp + Op);
      return (0, Ip.jsxs)("div", {
        className: "SeasonPassRoad",
        style: dp,
        children: [(0, Ip.jsxs)("div", {
          className: "SeasonPassRoadColumns",
          children: [(0, Ip.jsx)("div", {
            className: "SeasonPassRoadLine"
          }), (0, Ip.jsx)("div", {
            className: "SeasonPassRoadLine SeasonPassRoadLineFill"
          }), Vp.map((pp => (0, Ip.jsxs)("div", {
            className: Op()("SeasonPassRoadColumn", {
              SeasonPassRoadColumnEarning: pp === lp,
              SeasonPassRoadColumnAhead: null !== lp && pp > lp
            }),
            children: [(0, Ip.jsx)(uT.g, {
              reward: (0, HT.e)(op, {
                tier: pp,
                track: gp
              }),
              tileState: Tp(pp),
              track: gp,
              size: "small",
              ownedSuperGems: (0, xT.f)(op, {
                tier: pp,
                track: gp
              }, Dp)
            }), (0, Ip.jsx)(YT.b, {
              tier: pp,
              state: pp === lp ? "earning" : pp <= ap ? "reached" : "locked",
              progress: Up,
              size: "small"
            })]
          }, pp))), null !== lp && (0, Ip.jsx)("span", {
            className: "SeasonPassRoadChip SmallTextBold",
            children: zp("seasonPass:xpToGo", {
              xp: ip
            })
          })]
        }), jp + bp - 1 < op.tierCount && (0, Ip.jsxs)("span", {
          className: "SeasonPassRoadEnd SmallTextBold",
          children: ["\u2026 ", op.tierCount]
        })]
      })
    }
    var ET = gp(5001);
    const hT = (0, Tp.memo)((function() {
      const {
        t: pp
      } = (0, Rp.D)(), op = (0, PT.e)(), gp = (0, wT.d)("listen");
      if (null === op || op.seasonPassRoomXp <= 0) return null;
      const Zp = "loaded" === gp.status ? gp.view : null,
        Tp = Zp ? Zp.config : (0, ET.c)(),
        zp = wT.b.getProvisionalXp(op),
        Op = op.seasonPassLifeXp > 0 ? pp("seasonPass:xpThisLife", {
          xp: op.seasonPassLifeXp
        }) : pp("seasonPass:xpSinceJoined", {
          xp: op.seasonPassRoomXp
        }),
        Dp = Zp ? (0, GT.g)(Zp) : null;
      return (0, Ip.jsxs)(AT.b, {
        level: 3,
        surface: "panel",
        className: "SeasonPassRespawnBanner",
        children: [(0, Ip.jsxs)("div", {
          className: "SeasonPassRespawnBannerGained FullyFancyText",
          children: [Op, Dp && (0, Ip.jsxs)("span", {
            className: "SeasonPassRespawnBannerBoost",
            children: [(0, Ip.jsx)(cp.e, {
              name: "angles-up"
            }), " ", pp("seasonPass:xpBoostMultiplier", {
              multiplier: Dp.multiplier
            })]
          })]
        }), Tp && null !== zp && (0, Ip.jsx)(tT, {
          config: Tp,
          view: Zp,
          xp: zp
        })]
      })
    }));

    function tT(pp) {
      var op;
      let {
        config: gp,
        view: Zp,
        xp: Tp
      } = pp;
      const zp = null !== Zp && void 0 !== Zp && Zp.state.hasHyperRank ? "hyper" : "free",
        Op = Zp ? {
          ...Zp.state,
          xp: Math.max(Tp, Zp.state.xp)
        } : null;
      return (0, Ip.jsx)(QT, {
        config: gp,
        track: zp,
        xp: null !== (op = null === Op || void 0 === Op ? void 0 : Op.xp) && void 0 !== op ? op : Tp,
        tileState: pp => Op ? (0, GT.k)(gp, Op, {
          tier: pp,
          track: zp
        }) : "locked"
      })
    }
    var eT = gp(6188),
      fT = gp(6190),
      KT = gp(5773),
      NT = gp(6389);

    function pz() {
      const {
        isUiHiddenByPostMatch: pp
      } = (0, Vp.m)(["isUiHiddenByPostMatch"]), op = !0 === (0, NT.i)();
      return pp && op && (0, KT.k)()
    }
    var oz = gp(41496);
    const gz = {
        FallDamage: "respawnPage:diedFallDamage",
        VoidJump: "respawnPage:diedVoid",
        Lava: "respawnPage:diedLava",
        "Toxic Waste": "respawnPage:diedToxicWaste",
        "Poison Potion": "respawnPage:diedPoisoned",
        "Rotten Brain": "respawnPage:diedPoisoned"
      },
      Zz = (0, Tp.memo)((function() {
        var pp, op;
        const gp = (0, sp.c)(),
          Zp = (0, Cp.useNavigatePreserveSearch)(),
          {
            t: zp
          } = (0, Rp.D)(),
          {
            loadingOverlayVisible: Dp
          } = (0, Vp.m)(["loadingOverlayVisible"]),
          Bp = (0, Np.w)(),
          [lp, bp] = (0, Tp.useState)(!1),
          [jp, ip] = (0, Tp.useState)(!0),
          [Up, rp] = (0, Tp.useState)(null),
          dp = (0, Pp.d)();
        (0, ap.f)(Xo.b, dp);
        const Sp = (0, Xo.A)(),
          Fp = (0, Xo.t)(),
          Ap = (0, oz.d)(),
          yp = (0, vp.h)("respawnButtonText"),
          Jp = (0, vp.h)("usePlayAgainButton"),
          Lp = (0, vp.h)("useRespawnButton"),
          {
            gameNameWithVariation: kp
          } = (0, ep.i)("connectedGame"),
          Mp = (0, Tp.useRef)(MT.d.get("secsToRespawn")),
          np = (0, Tp.useRef)(qp.gameBridge.latest("localPlayerAlive")),
          Xp = (0, Tp.useRef)(MT.d.get("secsToRespawn")),
          mp = (0, Tp.useRef)(MT.d.get("autoRespawn")),
          Wp = (0, Tp.useRef)(null);
        (0, Tp.useEffect)((() => () => {
          clearInterval(Wp.current)
        }), []);
        const Gp = (0, Tp.useRef)(0),
          wp = (0, Tp.useRef)(0),
          [Hp, Yp] = (0, Tp.useState)(!1),
          xp = (0, Tp.useRef)(null),
          Qp = (0, Tp.useRef)(null),
          Ep = (0, Tp.useRef)(null);
        (0, vp.g)("secsToRespawn", (pp => {
          console.log("Received new secsToRespawn with", pp, "and current canRespawn value of ", mp.current), Xp.current = pp, Kp()
        })), (0, vp.g)("autoRespawn", (pp => {
          console.log("Received autorespawn", pp, "current canRespawn value of ", Mp.current), mp.current = pp, Kp()
        }));
        const hp = pp => {
          console.log("Updating respawn component from localPlayerAliveSet. isAlive:", pp), pp || Gp.current++, np.current = pp, Kp()
        };
        (0, ep.d)("localPlayerAliveSet", hp), (0, ap.f)(kT.B, (pp => {
          "connected" === pp && !np.current && mp.current && Mp.current <= 0 && (wp.current = 0, po())
        })), (0, Tp.useEffect)((() => {
          const pp = qp.gameBridge.latest("localPlayerAlive");
          pp === np.current ? (console.log("Updating respawn component from initial mount"), Kp()) : hp(pp)
        }), []), (0, Tp.useEffect)((() => {
          if (lp) return Vp.b.set({
            deathScreenShown: !0
          }), () => {
            Vp.b.set({
              deathScreenShown: !1
            })
          }
        }), [lp]), (0, Tp.useEffect)((() => {
          if (lp) {
            Yp(!1);
            const pp = setTimeout((() => {
              Yp(!0)
            }), 600);
            return () => {
              clearTimeout(pp)
            }
          }
          return () => {}
        }), [lp]);
        (0, ep.d)("kill", (pp => {
          let {
            killer: op,
            victim: gp,
            withItem: Zp
          } = pp;
          if (!gp.local) return;
          const Tp = ((pp, op) => {
            if (pp.local) {
              const pp = gz[op];
              return pp ? zp(pp) : null
            }
            const gp = cT(pp, zp);
            return gp ? zp("respawnPage:killedBy", {
              name: gp
            }) : null
          })(op, Zp);
          Tp && rp({
            text: Tp,
            deathCount: np.current ? Gp.current + 1 : Gp.current
          })
        }));
        const tp = () => {
            lp && mp.current && np.current && Hp && bp(!1)
          },
          fp = lp && mp.current && np.current && Hp && !Dp;
        (0, ap.f)("usedKeyboard", (() => {
          tp()
        })), (0, fT.d)("respawn", fp, tp);
        const Kp = () => {
            ip(Xp.current >= 3 || !mp.current), np.current ? (clearInterval(Wp.current), Wp.current = null, mp.current && !(0, Xo.e)() ? dp() : bp(!1)) : (bp(!0), Mp.current = Xp.current, dp(), console.log("Running respawn stats updated", mp.current, Mp.current), mp.current && Mp.current <= 0 && po(), clearInterval(Wp.current), Mp.current > 0 && (Wp.current = setInterval((() => {
              Mp.current = Math.max(Mp.current - 1, 0), dp(), Mp.current <= 0 && (clearInterval(Wp.current), Wp.current = null, MT.d.get("autoRespawn") && po())
            }), 1e3)))
          },
          po = () => {
            if (Date.now() - wp.current > 1e3) {
              const pp = () => {
                qp.gameBridge.send("respawn", null), wp.current = Date.now()
              };
              MT.d.get("autoRespawn") ? pp() : (0, JT.mb)((() => {
                pp()
              }), "video_respawn")
            }
          },
          oo = (0, Tp.useMemo)((() => {
            var pp;
            return null === (pp = (0, XT.o)(kp)) || void 0 === pp ? void 0 : pp.otherGameLinksOnRespawnPage
          }), [kp]),
          go = 0 === Mp.current,
          Zo = (null === Up || void 0 === Up ? void 0 : Up.deathCount) === Gp.current ? Up.text : null,
          To = pz(),
          zo = !1 === (0, NT.i)(),
          Oo = null === (0, vp.h)("postMatchReport"),
          [Do, ao] = (0, Tp.useState)(!1),
          [Bo, Io] = (0, Tp.useState)(To);
        Bo !== To ? (Io(To), ao(!To && Oo)) : Do && lp && ao(!1), (0, Tp.useEffect)((() => {
          if (!Do) return;
          const pp = setTimeout((() => {
            ao(!1)
          }), 3e3);
          return () => {
            clearTimeout(pp)
          }
        }), [Do]);
        const bo = To || Do && !lp,
          jo = (lp && jp || bo) && !Dp,
          qo = function(pp, op) {
            const {
              isUiHiddenByPostMatch: gp
            } = (0, Vp.m)(["isUiHiddenByPostMatch"]), Zp = pz(), [zp, Op] = (0, Tp.useState)(!1), [Dp, ap] = (0, Tp.useState)(!1);
            !zp && pp && Zp && Op(!0), !Dp || zp && !gp ? zp && Dp && !pp && Op(!1) : ap(!1);
            const Bp = zp && !gp && !Dp && !op;
            return (0, Tp.useEffect)((() => {
              if (!Bp) return;
              const pp = setTimeout((() => {
                ap(!0)
              }), 1e4);
              return () => {
                clearTimeout(pp)
              }
            }), [Bp]), zp
          }(jo, Dp),
          Co = Bp && fp && null !== (pp = null === (op = (0, pg.f)()) || void 0 === op ? void 0 : op.getBoundButton("menuConfirm")) && void 0 !== pp ? pp : null,
          io = (pp, op) => zp("respawnPage:actionInSeconds", {
            action: pp,
            seconds: op
          }),
          Uo = pp => go ? pp : io(pp, Mp.current),
          ro = pp => {
            const op = Xp.current;
            return (0, Ip.jsx)("span", {
              className: "RespawnActionLabel",
              "data-fit": op > 0 ? io(pp, op) : pp,
              children: (0, Ip.jsx)("span", {
                children: Uo(pp)
              })
            })
          },
          Vo = (0, Ip.jsxs)(Ip.Fragment, {
            children: [null === Co && (np.current ? zp("respawnPage:pressAnywhereToContinue") : go ? zp("respawnPage:respawning") : Uo(zp("general:respawn"))), null !== Co && (0, Ip.jsx)(eT.c, {
              text: zp("controller:screensPressToContinue", {
                button: eT.f
              }),
              glyph: Co,
              className: "AutoRespawnContinueGlyph"
            })]
          });
        return (0, Ip.jsx)(ST.e, {
          showing: lp,
          globallyUniqueKey: "RespawnComponent",
          alwaysMountChildren: !0,
          children: (0, Ip.jsx)(LT.e, {
            show: lp || bo,
            className: Op()({
              RespawnFramingPostMatch: bo,
              RespawnBannerTail: bo && !To,
              RespawnOverGameResults: zo
            }),
            "data-holds-camera-keeper": "",
            children: (0, Ip.jsxs)(RT.c, {
              close: () => {
                bp(!1)
              },
              togglePointerLock: !1,
              closeOnPressBackground: !1,
              className: "RespawnBackgroundScreen",
              padLayerKind: mp.current || Dp ? null : "death",
              padBackCloses: !1,
              cameraKeeper: !0,
              children: [(0, WT.is99NightsCrazyGamesBundle)() && (0, Ip.jsx)(sT.b, {
                onClick: nT.g,
                children: zp("homePage:backToGames")
              }), (0, Ip.jsxs)("div", {
                className: "RespawnContainer",
                onClick: tp,
                children: [(0, Ip.jsxs)("div", {
                  className: "RespawnTop",
                  children: [(0, Ip.jsx)("div", {
                    ref: Qp,
                    className: "RespawnSideSquareBannerDiv",
                    children: gp[0] > 925 && (0, KT.k)() && (0, Ip.jsx)(yT.b, {
                      info: {
                        adType: "square",
                        adId: 1,
                        adAlias: "banner_respawn_1"
                      },
                      sizeInfo: {
                        parentRef: Qp
                      },
                      showing: jo,
                      keepsAd: qo,
                      horizontalAlign: "start",
                      extraContrastBackgroundBox: "left",
                      noFillShowBloxdAdProbability: 0
                    })
                  }), (0, Ip.jsx)("div", {
                    className: "RespawnMainContent",
                    children: (0, Ip.jsxs)(AT.b, {
                      level: 3,
                      surface: "page",
                      className: Op()("RespawnMainContentInner", {
                        RespawnMainContentInnerPad: Bp
                      }),
                      children: [mp.current && (null === Sp || void 0 === Sp ? void 0 : Sp({
                        secondsLeft: Mp.current,
                        totalSeconds: Xp.current,
                        alive: np.current,
                        showing: lp,
                        status: Vo
                      })), mp.current && !Sp && (0, Ip.jsxs)("div", {
                        className: "AutoRespawnDeathInfo",
                        children: [(0, Ip.jsxs)("div", {
                          className: "AutoRespawnDeathTitle FullyFancyText",
                          children: [(0, Ip.jsx)(cp.e, {
                            name: "skull",
                            className: "AutoRespawnDeathIcon"
                          }), zp("respawnPage:youDied")]
                        }), (0, Ip.jsx)("div", {
                          className: "AutoRespawnDeathCause FullyFancyText",
                          children: Vo
                        }), Zo && (0, Ip.jsx)("div", {
                          className: "AutoRespawnStatus",
                          children: Zo
                        })]
                      }), !mp.current && (vo = (0, Ip.jsxs)(Ip.Fragment, {
                        children: [(0, Ip.jsxs)("div", {
                          className: Op()("RespawnPageButtons", {
                            RespawnPageButtonsVertical: !oo
                          }),
                          children: [Jp && (0, Ip.jsx)(sT.m, {
                            className: "RespawnPageButton",
                            padDefaultFocus: !0,
                            onClick: Ap,
                            disabled: !go || !Hp,
                            touchPressOn: "pointerup",
                            children: ro(zp("respawnPage:playAgain"))
                          }), Lp && (0, Ip.jsx)(sT.d, {
                            className: "RespawnPageButton",
                            onClick: po,
                            padDefaultFocus: !Jp,
                            padBack: "sessionBasedGame:stayInLobby" === yp,
                            disabled: !go || !Hp,
                            touchPressOn: "pointerup",
                            children: ro(zp(yp))
                          }), !(0, WT.is99NightsCrazyGamesBundle)() && (0, Ip.jsx)(sT.T, {
                            className: "RespawnPageButton",
                            onClick: nT.g,
                            disabled: !go || !Hp,
                            touchPressOn: "pointerup",
                            children: ro(zp("respawnPage:exitGame"))
                          })]
                        }), oo && (0, Ip.jsxs)("div", {
                          className: "RespawnPageOtherGames",
                          children: [(0, Ip.jsx)("div", {
                            className: "RespawnPanelSectionTitle",
                            children: zp("respawnPage:orTry")
                          }), (0, Ip.jsx)("div", {
                            className: "RespawnPageOtherGameThumbnails",
                            children: oo.map((pp => (0, Ip.jsx)(mT.e, {
                              source: {
                                type: "game",
                                gameNameWithVariation: pp
                              },
                              disabled: !go || !Hp,
                              gameWidth: "13rem",
                              hideDescription: !0,
                              hideFavourites: !0,
                              hideCcu: !0,
                              onClick: () => {
                                (0, Vp.j)("inGameReplay"), Zp((0, FT.c)(pp))
                              }
                            }, pp)))
                          })]
                        })]
                      }), Fp ? Fp(vo, lp) : vo), lp && (0, Ip.jsx)(hT, {})]
                    })
                  }), (0, Ip.jsx)("div", {
                    ref: Ep,
                    className: "RespawnSideSquareBannerDiv"
                  })]
                }), (0, Ip.jsx)("div", {
                  ref: xp,
                  className: "RespawnBottom",
                  children: (0, KT.k)() && (0, Ip.jsx)(yT.b, {
                    info: {
                      adType: "leaderboard",
                      adId: 1,
                      adAlias: "banner_respawn_2"
                    },
                    sizeInfo: {
                      parentRef: xp
                    },
                    showing: jo,
                    keepsAd: qo,
                    verticalAlign: "end",
                    extraContrastBackgroundBox: "bottom",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })]
            })
          })
        });
        var vo
      }));

    function Tz(pp) {
      let {
        children: op
      } = pp;
      return (0, ep.h)("connectedGame", (pp => pp.replay)) ? null : (0, Tp.createElement)(Tp.Fragment, null, op)
    }
    var zz = gp(38536),
      Oz = gp(4773),
      Dz = gp(41499),
      az = gp(41504),
      Bz = gp(4191),
      Iz = gp(41507),
      lz = gp(6706);

    function bz(pp) {
      let {
        view: op
      } = pp;
      const gp = (0, ep.i)("players"),
        Zp = op.advanced,
        [zp, Dp] = (0, Tp.useState)((() => new Set)),
        ap = op.groups.flatMap((pp => pp.rows)),
        lp = (0, Tp.useRef)(null),
        {
          after: bp
        } = (0, lz.e)(lp, "x");
      return (0, Ip.jsx)("div", {
        ref: lp,
        className: Op()("PostMatchAdvanced", {
          MoreRight: bp
        }),
        children: (0, Ip.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Ip.jsx)("thead", {
            children: (0, Ip.jsxs)("tr", {
              children: [(0, Ip.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), ap.map((pp => {
                var op;
                const Zp = (0, Dz.m)(pp, gp.byId);
                return (0, Ip.jsxs)("th", {
                  className: Op()("PostMatchAdvancedPlayer", {
                    IsLocal: pp.isLocal,
                    Left: !0 === pp.left
                  }),
                  style: {
                    "--teamColour": null !== (op = pp.colour) && void 0 !== op ? op : void 0
                  },
                  children: [(0, Ip.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Zp && (0, Ip.jsx)(Bz.d, {
                      cosmetics: Zp
                    })
                  }), (0, Ip.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: pp.name
                  }), (0, Ip.jsx)(az.b, {
                    row: pp
                  }), (0, Ip.jsx)(az.f, {
                    row: pp
                  })]
                }, pp.index)
              }))]
            })
          }), (0, Ip.jsx)("tbody", {
            children: Zp.map((pp => {
              const op = zp.has(pp.key);
              return (0, Ip.jsxs)(Tp.Fragment, {
                children: [(0, Ip.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Ip.jsx)("th", {
                    colSpan: ap.length + 1,
                    children: (0, Ip.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !op,
                      onClick: () => {
                        const gp = new Set(zp);
                        op ? gp.delete(pp.key) : gp.add(pp.key), Dp(gp)
                      },
                      children: [(0, Ip.jsx)(cp.e, {
                        name: "angle-down",
                        className: Op()("PostMatchAdvancedChevron", {
                          Folded: op
                        })
                      }), (0, Ip.jsx)(Bp.d, {
                        text: pp.label
                      })]
                    })
                  })
                }), !op && pp.columns.map((pp => (0, Ip.jsxs)("tr", {
                  children: [(0, Ip.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Ip.jsx)(Iz.b, {
                      column: pp
                    })
                  }), ap.map((op => {
                    var gp;
                    return (0, Ip.jsx)("td", {
                      className: Op()({
                        IsLocal: op.isLocal,
                        Left: !0 === op.left
                      }),
                      children: (null !== (gp = op.stats[pp.key]) && void 0 !== gp ? gp : 0).toLocaleString()
                    }, op.index)
                  }))]
                }, pp.key)))]
              }, pp.key)
            }))
          })]
        })
      })
    }
    var jz = gp(41516),
      qz = gp(38586);
    const Cz = (0, Tp.lazy)((() => (0, Oz.d)(Promise.all([gp.e(308), gp.e(307)]).then((() => gp(54594))), (pp => pp.PostMatchWinners)))),
      iz = {
        victory: "postMatch:victory",
        defeat: "postMatch:defeat",
        draw: "postMatch:draw",
        coop: "postMatch:gameOver",
        over: "postMatch:matchOver"
      },
      Uz = (0, Tp.memo)((function() {
        var pp;
        const op = (0, vp.h)("postMatchReport"),
          gp = (0, zz.c)(),
          Zp = !0 === (0, NT.i)() && !gp,
          [zp, Op] = (0, Tp.useState)(null),
          {
            isUiHidden: Dp
          } = (0, Vp.m)(["isUiHidden"]),
          ap = null !== op && Zp && zp !== op.matchKey && !Dp,
          Bp = null !== (pp = null === op || void 0 === op ? void 0 : op.matchKey) && void 0 !== pp ? pp : null,
          lp = (0, Tp.useRef)({
            key: null,
            at: 0
          });
        return null !== Bp && lp.current.key !== Bp && (lp.current = {
          key: Bp,
          at: performance.now()
        }), (0, Tp.useEffect)((() => {
          null === Bp ? (0, NT.f)() : (0, NT.b)(Bp)
        }), [Bp]), (0, qz.l)(ap), (0, qz.d)(ap), (0, Ip.jsx)(ST.e, {
          showing: ap,
          globallyUniqueKey: "PostMatchScreen",
          children: ap && null !== op && (0, Ip.jsx)(rz, {
            bl: op,
            arrivedAt: lp.current.at,
            close: () => {
              Op(op.matchKey)
            }
          }, op.matchKey)
        })
      }));

    function rz(pp) {
      let {
        bl: op,
        arrivedAt: gp,
        close: Zp
      } = pp;
      const zp = (0, ep.i)("players"),
        Dp = (0, Tp.useMemo)((() => {
          var pp;
          return (0, Dz.g)(op, null !== (pp = zp.localId) && void 0 !== pp ? pp : null)
        }), [op, zp.localId]),
        ap = (0, jz.i)(gp + 1e3 * op.secsUntilLobby),
        [Bp] = (0, Tp.useState)((() => performance.now())),
        lp = (0, qz.j)(Bp),
        [bp, jp] = (0, Tp.useState)(!1),
        qp = Dp.advanced.length > 0,
        Cp = pz(),
        ip = function() {
          const [pp] = (0, sp.c)();
          return pp > 925
        }(),
        {
          isTouchScreen: Up
        } = (0, Vp.m)(["isTouchScreen"]),
        rp = Dp.winners.length > 0 && !bp;
      return (0, Ip.jsx)(RT.c, {
        close: Zp,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        className: Op()("PostMatchScreen", `Result-${Dp.result}`, {
          WithBanners: Cp,
          WithSideBanner: Cp && ip,
          TouchScreen: Up
        }),
        padBackCloses: !0,
        cameraKeeper: !0,
        centerChildren: !1,
        children: (0, Ip.jsxs)("div", {
          className: "PostMatchLayout",
          children: [(0, Ip.jsxs)("div", {
            className: "PostMatchHeader",
            children: [(0, Ip.jsx)(Vz, {
              view: Dp
            }), rp && (0, Ip.jsx)(Tp.Suspense, {
              fallback: null,
              children: (0, Ip.jsx)(Cz, {
                view: Dp
              })
            }), (0, Ip.jsxs)("div", {
              className: "PostMatchHeaderSide",
              children: [(0, Ip.jsx)("div", {
                className: "PostMatchCountdown SmallTextBold",
                children: (0, Ip.jsx)(dz, {
                  seconds: ap
                })
              }), (0, Ip.jsx)(Sz, {
                enabled: lp,
                close: Zp,
                advancedToggle: qp ? {
                  open: bp,
                  toggle: () => {
                    jp(!bp)
                  }
                } : null
              })]
            })]
          }), (0, Ip.jsxs)("div", {
            className: "PostMatchBody",
            children: [bp && (0, Ip.jsx)(bz, {
              view: Dp
            }), !bp && op.columns.length > 0 && (0, Ip.jsx)(az.i, {
              view: Dp
            })]
          })]
        })
      })
    }

    function dz(pp) {
      let {
        seconds: op
      } = pp;
      const {
        t: gp
      } = (0, Rp.D)();
      return (0, Ip.jsx)(Ip.Fragment, {
        children: gp("postMatch:nextGameIn", {
          seconds: String(op)
        })
      })
    }

    function Vz(pp) {
      var op;
      let {
        view: gp
      } = pp;
      const {
        t: Zp
      } = (0, Rp.D)(), {
        bl: Tp,
        result: zp
      } = gp, Op = gp.winningGroup;
      return (0, Ip.jsxs)("div", {
        className: "PostMatchBanner",
        children: [(0, Ip.jsx)("div", {
          className: "PostMatchResult FullyFancyText",
          children: Zp(iz[zp])
        }), (0, Ip.jsxs)("div", {
          className: "PostMatchSubline SmallTextBold",
          children: [null !== Tp.headline && (0, Ip.jsx)(Bp.d, {
            text: Tp.headline
          }), null === Tp.headline && void 0 !== Op && (0, Ip.jsxs)("span", {
            children: [(0, Ip.jsx)(az.k, {
              bl: Tp,
              group: Op
            }), " ", Zp(void 0 === (null === (op = Tp.teamLabels) || void 0 === op ? void 0 : op[Op.team]) ? "postMatch:teamWins" : "postMatch:sideWins")]
          }), null === Tp.headline && void 0 === Op && !Tp.teams && (0, Ip.jsx)(vz, {
            view: gp
          })]
        })]
      })
    }

    function vz(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp
      } = (0, Rp.D)(), {
        local: Zp
      } = op, Tp = op.rows.filter((pp => !0 !== pp.left)), zp = Tp.find((pp => pp.won)), Op = Tp.filter((pp => !pp.isLocal));
      if (null !== Zp && Zp.won) {
        var Dp, ap;
        if (2 === Tp.length) return (0, Ip.jsx)("span", {
          children: gp("postMatch:youBeat", {
            name: null !== (Dp = null === (ap = Op[0]) || void 0 === ap ? void 0 : ap.name) && void 0 !== Dp ? Dp : ""
          })
        });
        if (Tp.length < 2) return null
      }
      return null !== Zp && Tp.length > 2 && (0, Dz.i)(op.bl) ? (0, Ip.jsxs)("span", {
        children: [gp("postMatch:yourPlace", {
          place: String((0, Dz.k)(Zp)),
          count: String(op.rows.length)
        }), !Zp.won && void 0 !== zp && ` \xb7 ${gp("postMatch:playerWins",{name:zp.name})}`]
      }) : void 0 !== zp ? (0, Ip.jsx)("span", {
        children: gp("postMatch:playerWins", {
          name: zp.name
        })
      }) : null
    }

    function Sz(pp) {
      let {
        enabled: op,
        close: gp,
        advancedToggle: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Rp.D)(), zp = (0, oz.d)(), Op = (0, vp.h)("usePlayAgainButton");
      return (0, Ip.jsxs)("div", {
        className: "PostMatchActions",
        children: [null !== Zp && (0, Ip.jsxs)(sT.f, {
          className: "PostMatchAction PostMatchAdvancedToggle",
          onClick: Zp.toggle,
          analyticsClick: {
            id: "post_match.advanced",
            value: Zp.open ? "close" : "open"
          },
          touchPressOn: "pointerup",
          children: [(0, Ip.jsx)(cp.e, {
            name: Zp.open ? "arrow-left" : "list"
          }), " ", Tp(Zp.open ? "postMatch:backToResults" : "postMatch:advancedStats")]
        }), (0, Ip.jsx)(sT.d, {
          className: "PostMatchAction",
          onClick: gp,
          analyticsClick: {
            id: "post_match.stay"
          },
          padDefaultFocus: !Op,
          padBack: !0,
          disabled: !op,
          touchPressOn: "pointerup",
          children: Tp("sessionBasedGame:stayInLobby")
        }), Op && (0, Ip.jsx)(sT.m, {
          className: "PostMatchAction",
          padDefaultFocus: !0,
          analyticsClick: {
            id: "post_match.play_again"
          },
          onClick: zp,
          disabled: !op,
          touchPressOn: "pointerup",
          children: Tp("respawnPage:playAgain")
        })]
      })
    }
    var Rz = gp(38531),
      Fz = gp(41524);
    const Az = [{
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
      yz = [{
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
      sz = {
        duration: 300,
        easing: "ease-out",
        fill: "forwards"
      },
      Jz = {
        duration: 400,
        easing: "ease-out",
        fill: "forwards"
      },
      Lz = (0, Tp.memo)((function() {
        const pp = (0, Tp.useRef)(null),
          op = (0, Tp.useRef)(null);

        function gp(gp) {
          var Zp;
          let {
            Yp: Tp,
            screenPos: zp
          } = gp;
          const Op = pp.current;
          null === (Zp = op.current) || void 0 === Zp || Zp.cancel(), Op.classList.remove("HitmarkerCrit"), zp ? (Op.style.left = `${zp.x}%`, Op.style.top = `${zp.y}%`) : (Op.style.left = "50%", Op.style.top = "50%"), Op.style.rotate = 16 * (Math.random() - .5) + "deg", Tp && Op.classList.add("HitmarkerCrit");
          const Dp = Op.animate(Tp ? yz : Az, Tp ? Jz : sz);
          op.current = Dp, Dp.onfinish = () => {
            Op.classList.remove("HitmarkerCrit")
          }
        }
        return (0, ap.f)("localGunHitmarker", (pp => {
          let {
            Yp: op
          } = pp;
          gp({
            Yp: op
          })
        })), (0, ap.f)("yourAttackHit", (pp => {
          let {
            Yp: op,
            screenPos: Zp
          } = pp;
          gp({
            Yp: op,
            screenPos: Vp.b.get("isTouchScreen") ? Zp : void 0
          })
        })), (0, ap.f)("sendHitmarker", (pp => {
          let {
            Yp: op,
            screenPos: Zp
          } = pp;
          gp({
            Yp: op,
            screenPos: Zp
          })
        })), (0, Ip.jsxs)("div", {
          ref: pp,
          className: "Hitmarker",
          children: [(0, Ip.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Ip.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Ip.jsx)("div", {
            className: "HitmarkerBar"
          }), (0, Ip.jsx)("div", {
            className: "HitmarkerBar"
          })]
        })
      }));
    var kz = gp(11669);

    function Mz() {
      const pp = (0, Tp.useRef)(!0);
      return (0, ap.f)("localBlockMined", (() => {
        eg.c.play("blockMined")
      })), (0, ap.f)("yourAttackHit", (0, kz.f)((() => {
        eg.c.play("hitLanded")
      }))), (0, ap.f)("localGunHitmarker", (() => {
        eg.c.play("hitLanded")
      })), (0, ap.f)("damagedByOtherPlayer", (0, kz.f)((() => {
        eg.c.play("damageTaken")
      }))), (0, ep.d)("localPlayerAliveSet", (op => {
        !op && pp.current && eg.c.play("death"), pp.current = op
      })), null
    }
    var nz = gp(4303),
      Xz = gp.n(nz),
      mz = gp(2675),
      Wz = gp(2656),
      cz = gp(6047),
      Gz = gp(38252),
      wz = gp(38592);
    const Pz = Ep.Bd ? 7e7 : 7e3,
      Hz = Xz()("#ffffff").alpha(.5).string();

    function uz(pp) {
      const op = (0, cz.d)(pp);
      return void 0 !== op && "Gun" === (0, Gz.itemTypeOf)(op)
    }

    function Yz(pp) {
      if (!pp) return console.error(`Killfeed colour was ${pp}`), null;
      try {
        return Xz()(pp)
      } catch {
        return console.warn(`Killfeed colour ${pp} is not a colour`), null
      }
    }

    function xz(pp) {
      return (0, kz.d)(pp.id, (() => pp.local))
    }
    const Qz = "MeasuringRows",
      Ez = "OverTouchKeys";
    const hz = (0, Tp.memo)((function() {
      const {
        t: pp
      } = (0, Rp.D)(), op = (0, Tp.useRef)([]), gp = (0, Pp.d)(), [Zp, zp] = (0, Tp.useState)(null), Dp = function(pp) {
        const [op, gp] = (0, Tp.useState)(0), Zp = (0, Tp.useCallback)((pp => {
          const op = () => {
              var op, Zp, Tp, zp;
              pp.classList.add(Qz);
              const Op = [...pp.querySelectorAll(":scope > .IndividualKillWrapper")].map((pp => pp.getBoundingClientRect()));
              pp.classList.remove(Qz);
              const Dp = null !== (op = null === (Zp = Op[0]) || void 0 === Zp ? void 0 : Zp.top) && void 0 !== op ? op : 0,
                ap = null !== (Tp = null === (zp = Op.at(-1)) || void 0 === zp ? void 0 : zp.bottom) && void 0 !== Tp ? Tp : 0,
                Bp = [];
              let Ip = 1 / 0,
                lp = -1 / 0;
              for (let pp = Op.length - 1; pp >= 0; pp--) Ip = Math.min(Ip, Op[pp].left), lp = Math.max(lp, Op[pp].right), Bp[pp] = {
                left: Ip,
                right: lp
              };
              let bp = 0;
              for (; bp < Op.length;) {
                const pp = (0, Uo.i)(Bp[bp].left, Bp[bp].right, Dp);
                if (null === pp || ap - (Op[bp].top - Dp) <= pp - Uo.d) break;
                bp++
              }
              gp(bp)
            },
            Zp = document.querySelector(wz.i),
            Tp = new ResizeObserver(op);
          return Zp && Tp.observe(Zp), op(), {
            layout: op,
            clear: () => {
              Tp.disconnect(), gp(0)
            }
          }
        }), []), zp = (0, Uo.s)(pp, Zp);
        return (0, Tp.useLayoutEffect)((() => {
          zp()
        })), (0, ap.f)(wz.e, zp), op
      }(Zp);
      (0, ap.f)(Oo.f, gp), (0, ep.d)("kill", (function(Zp) {
        var Tp, zp, Op, Dp, ap, Bp, Ip, lp, bp, jp;
        const {
          killer: Cp,
          victim: ip,
          withItem: Up,
          killstreak: rp
        } = Zp, dp = op.current;
        if (dp.length >= 3) {
          const pp = dp.shift();
          clearTimeout(pp.timeout)
        }
        const Vp = qp.gameBridge.latest("hiddenPlayerNames"),
          vp = (0, Oo.i)(),
          Sp = Yz(Cp.colour),
          Rp = Yz(ip.colour),
          Fp = {
            deadName: cT(ip, pp),
            killerName: cT(Cp, pp),
            isFriend: {
              killer: (0, mz.d)(Cp.realName, Vp),
              dead: (0, mz.d)(ip.realName, Vp)
            },
            withItem: Up,
            wasHeadshot: null !== Cp.id && null !== ip.id && null !== (Tp = null === vp || void 0 === vp || null === (zp = vp.headshot) || void 0 === zp ? void 0 : zp.call(vp, Cp.id, ip.id)) && void 0 !== Tp && Tp,
            killstreakLabel: rp >= 2 && null !== (Op = null === vp || void 0 === vp || null === (Dp = vp.streakLabel) || void 0 === Dp ? void 0 : Dp.call(vp, rp)) && void 0 !== Op ? Op : null,
            killstreak: rp,
            isLocal: xz(Cp) || xz(ip),
            timeout: setTimeout((() => {
              dp.shift(), gp()
            }), Pz),
            reactId: `${null!==(ap=Cp.id)&&void 0!==ap?ap:Cp.shownName}|${null!==(Bp=ip.id)&&void 0!==Bp?Bp:ip.shownName}|${Date.now()}`,
            kill: Zp,
            arrivedAt: performance.now(),
            killerBackground: null !== (Ip = null === Sp || void 0 === Sp ? void 0 : Sp.alpha(.5).string()) && void 0 !== Ip ? Ip : Hz,
            deadBackground: null !== (lp = null === Rp || void 0 === Rp ? void 0 : Rp.alpha(.5).string()) && void 0 !== lp ? lp : Hz,
            killerColour: null !== (bp = null === Sp || void 0 === Sp ? void 0 : Sp.string()) && void 0 !== bp ? bp : null,
            deadColour: null !== (jp = null === Rp || void 0 === Rp ? void 0 : Rp.string()) && void 0 !== jp ? jp : null
          };
        dp.push(Fp), gp()
      })), (0, Tp.useEffect)((() => {
        const pp = op.current;
        return () => {
          for (; pp.length > 0;) {
            const {
              timeout: op
            } = pp.pop();
            clearTimeout(op)
          }
        }
      }), []);
      const Bp = (0, Oo.i)(),
        lp = new Set(op.current.slice(0, Dp).map((pp => {
          let {
            reactId: op
          } = pp;
          return op
        })));
      return (0, Ip.jsx)("div", {
        ref: zp,
        className: "Killfeed",
        children: op.current.map((pp => {
          var op, gp, Zp;
          let {
            kill: Tp,
            arrivedAt: zp,
            deadName: Dp,
            killerName: ap,
            withItem: bp,
            wasHeadshot: jp,
            killstreak: qp,
            killstreakLabel: Cp,
            isLocal: ip,
            killerBackground: Up,
            deadBackground: rp,
            killerColour: dp,
            deadColour: Vp,
            reactId: vp,
            isFriend: Sp
          } = pp;
          const Rp = null !== (op = null === Bp || void 0 === Bp || null === (gp = Bp.mark) || void 0 === gp ? void 0 : gp.call(Bp, Tp, zp)) && void 0 !== op ? op : null;
          return (0, Ip.jsxs)(AT.b, {
            level: 3,
            className: Op()("IndividualKillWrapper SmallTextLight", null === Rp || void 0 === Rp ? void 0 : Rp.className, {
              Local: ip,
              [Ez]: lp.has(vp)
            }),
            style: {
              "--killfeedBackground": `linear-gradient(90deg, ${Up} calc(100% - 10rem), ${rp} 100%)`,
              "--killfeedKillerColour": null !== dp && void 0 !== dp ? dp : void 0,
              "--killfeedDeadColour": null !== Vp && void 0 !== Vp ? Vp : void 0
            },
            children: [qp >= 2 && null === Cp && (0, Ip.jsx)("div", {
              className: "KillfeedKillstreak",
              children: (0, Ep.O)(qp)
            }), (0, Ip.jsx)("div", {
              className: "KillfeedKillerName",
              children: ap
            }), Sp.killer && (0, Ip.jsx)(Wz.d, {}), null !== Cp && (0, Ip.jsx)("div", {
              className: "KillfeedKillstreak",
              children: Cp
            }), (0, Ip.jsx)("div", {
              className: Op()("KillfeedItem", {
                Gun: uz(bp)
              }),
              children: (0, Ip.jsx)(Xp.b, {
                itemName: bp,
                amount: 0,
                gunTransform: "scaleX(-1)",
                itemMarginTop: 0
              })
            }), jp ? (0, Ip.jsx)(cp.e, {
              name: "crosshairs",
              className: "3x KillfeedHeadshotIcon"
            }) : null, (null === Rp || void 0 === Rp ? void 0 : Rp.tag) && (0, Ip.jsx)("div", {
              className: "KillfeedTag",
              children: Rp.tag
            }), (0, Ip.jsx)("div", {
              className: "KillfeedDeadName",
              children: null !== (Zp = null === Rp || void 0 === Rp ? void 0 : Rp.victimName) && void 0 !== Zp ? Zp : Dp
            }), Sp.dead && (0, Ip.jsx)(Wz.d, {})]
          }, vp)
        }))
      })
    }));
    var tz = gp(41537);
    const ez = [fz()];

    function fz() {
      return {
        source: null,
        direction: null,
        klp: null,
        timeout: void 0,
        writtenAngle: null
      }
    }

    function Kz(pp) {
      return ez.find((op => null !== op.source && op.source === pp))
    }

    function Nz(pp) {
      clearTimeout(pp.timeout), pp.source = null, pp.direction = null, pp.writtenAngle = null, pp.klp && (pp.klp.style.rotate = "")
    }
    const pO = (0, Tp.memo)((function() {
      const [, pp] = (0, Tp.useReducer)((pp => pp + 1), 0);
      return (0, ap.f)("damagedByOtherPlayer", (op => {
        let {
          JT: gp,
          direction: Zp
        } = op;
        const Tp = gp || "nonDirectional",
          zp = function(pp) {
            var op;
            const gp = null !== (op = Kz(pp)) && void 0 !== op ? op : ez.find((pp => null === pp.source));
            if (gp) return gp;
            const Zp = {
              source: null,
              direction: null,
              klp: null,
              timeout: void 0,
              writtenAngle: null
            };
            return ez.push(Zp), Zp
          }(Tp);
        clearTimeout(zp.timeout), zp.source = Tp, zp.direction = Zp, zp.timeout = setTimeout((() => {
          Nz(zp), pp()
        }), 800), pp()
      })), (0, ep.d)("kill", (op => {
        let {
          killer: gp,
          victim: Zp
        } = op;
        const Tp = (0, kz.d)(gp.id, (() => gp.local)) && Kz(Zp.id);
        Tp && (Nz(Tp), pp())
      })), (0, Tp.useEffect)((() => {
        const pp = (0, tz.e)("turnDamageIndicators", oO);
        return () => {
          pp(), ez.forEach(Nz)
        }
      }), []), (0, Ip.jsx)("div", {
        className: "DirectionalDamage",
        children: ez.map(((pp, op) => (0, Ip.jsx)("div", {
          ref: op => {
            pp.klp = op
          },
          className: Op()("DamageIndicator", {
            DamageIndicatorFullCircle: (0, Co.G)(pp.direction),
            DamageIndicatorIdle: null === pp.source
          })
        }, op)))
      })
    }));

    function oO(pp) {
      for (const op of ez) {
        if (null === op.source || (0, Co.G)(op.direction)) continue;
        const gp = op.direction - pp;
        gp !== op.writtenAngle && (op.writtenAngle = gp, op.klp.style.rotate = `${gp}rad`)
      }
    }
    var gO = gp(41542),
      ZO = gp(37671);
    const TO = 20 * Math.PI / 180,
      zO = new Map,
      OO = 25 * Math.PI / 180,
      DO = Array.from({
        length: 6
      }, (() => ({
        kind: null,
        direction: 0,
        shownAt: 0,
        klp: null,
        fade: null,
        timeout: void 0,
        writtenAngle: null,
        away: !1
      })));
    let aO = null,
      BO = null,
      IO = [];

    function lO(pp) {
      const op = "combat" === pp.kind || "explosion" === pp.kind,
        gp = null !== BO && null !== pp.writtenAngle && function(pp, op, gp, Zp) {
          const Tp = op.width / 3.8,
            zp = (Zp ? .7 : .35) * Tp + 1,
            Op = (Zp ? .175 : .1) * Tp + 1,
            Dp = op.width / 2 - Op,
            ap = Math.sin(pp),
            Bp = Math.cos(pp),
            Ip = op.left + op.width / 2 + ap * Dp,
            lp = op.top + op.height / 2 - Bp * Dp,
            bp = Math.abs(Bp) * zp + Math.abs(ap) * Op,
            jp = Math.abs(ap) * zp + Math.abs(Bp) * Op;
          return gp.some((pp => Ip + bp > pp.left - 2 && Ip - bp < pp.right + 2 && lp + jp > pp.top - 2 && lp - jp < pp.bottom + 2))
        }(pp.writtenAngle, BO, IO, op);
      gp !== pp.away && pp.klp && (pp.away = gp, pp.klp.classList.toggle("SoundCueAway", gp))
    }
    let bO = 0;

    function jO(pp) {
      var op;
      clearTimeout(pp.timeout), null === (op = pp.fade) || void 0 === op || op.cancel(), pp.fade = null, pp.kind = null, pp.writtenAngle = null, pp.away = !1, pp.klp && (pp.klp.className = "SoundCue SoundCueIdle", pp.klp.style.rotate = "")
    }

    function qO(pp, op) {
      var gp, Zp, Tp;
      const zp = performance.now();
      if (Math.abs((0, gO.B)(bO, op)) < TO || zp - (null !== (gp = zO.get(pp)) && void 0 !== gp ? gp : -1 / 0) < 250) return;
      zO.set(pp, zp), null === (Zp = aO) || void 0 === Zp || Zp();
      const Op = function(pp, op) {
          const gp = DO.find((gp => gp.kind === pp && Math.abs((0, gO.B)(gp.direction, op)) < OO));
          if (gp) return gp;
          return DO.find((pp => null === pp.kind)) || DO.reduce(((pp, op) => op.shownAt < pp.shownAt ? op : pp))
        }(pp, op),
        Dp = Op.klp;
      Dp && (clearTimeout(Op.timeout), null === (Tp = Op.fade) || void 0 === Tp || Tp.cancel(), Op.kind = pp, Op.direction = op, Op.shownAt = zp, Dp.className = `SoundCue SoundCue-${pp}`, Op.away = !1, CO(Op, bO), lO(Op), Op.fade = Dp.animate([{
        opacity: 1
      }, {
        opacity: 1,
        offset: .5
      }, {
        opacity: 0
      }], {
        duration: 1200,
        fill: "forwards"
      }), Op.timeout = setTimeout((() => {
        jO(Op)
      }), 1200))
    }

    function CO(pp, op) {
      const gp = pp.direction - op;
      gp !== pp.writtenAngle && pp.klp && (pp.writtenAngle = gp, pp.klp.style.rotate = `${gp}rad`, lO(pp))
    }

    function iO(pp) {
      bO = pp;
      for (const op of DO) null !== op.kind && CO(op, pp)
    }
    const UO = (0, Tp.memo)((function() {
        const pp = (0, Tp.useRef)(null);
        return (0, Tp.useEffect)((() => {
          const op = pp.current,
            gp = () => {
              const {
                anywhere: pp,
                boxes: gp
              } = (0, BT.e)();
              op.classList.toggle("SoundDirectionsHidden", pp), BO = op.getBoundingClientRect(), IO = gp;
              for (const op of DO) lO(op)
            };
          let Zp = 0;
          const Tp = () => {
            cancelAnimationFrame(Zp), Zp = requestAnimationFrame((() => {
              Zp = requestAnimationFrame(gp)
            }))
          };
          gp(), aO = gp, window.addEventListener("resize", Tp);
          const zp = (0, BT.m)(gp),
            Op = new ResizeObserver(gp);
          return Op.observe(op), () => {
            Op.disconnect(), zp(), window.removeEventListener("resize", Tp), cancelAnimationFrame(Zp), aO = null, BO = null, IO = []
          }
        }), []), (0, Tp.useEffect)((() => {
          const pp = (0, tz.e)("turnSoundCues", iO),
            op = (0, ZO.e)(qO);
          return () => {
            op(), pp(), DO.forEach(jO), zO.clear()
          }
        }), []), (0, Ip.jsx)("div", {
          ref: pp,
          className: "SoundDirections",
          children: DO.map(((pp, op) => (0, Ip.jsx)("div", {
            ref: op => {
              pp.klp = op
            },
            className: "SoundCue SoundCueIdle"
          }, op)))
        })
      })),
      rO = (0, Tp.memo)((function() {
        const {
          clientEscMenuOptions: pp
        } = (0, Vp.m)(["clientEscMenuOptions"]);
        return pp.showSoundDirections ? (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)(UO, {}), (0, Ip.jsx)(dO, {})]
        }) : null
      })),
      dO = (0, Tp.memo)((function() {
        const [pp, op] = (0, Tp.useState)((() => {
          var pp;
          return null === (pp = qp.gameBridge.latest("localPlayerAlive")) || void 0 === pp || pp
        }));
        return (0, ep.d)("localPlayerAliveSet", op), (0, BT.i)(!pp), null
      }));
    var VO = gp(40674);
    const vO = (0, Tp.memo)((function() {
      const {
        clientEscMenuOptions: pp
      } = (0, Vp.m)(["clientEscMenuOptions"]), op = pp.showTeamSymbols;
      return (0, Tp.useEffect)((() => {
        (0, VO.g)(op)
      }), [op]), null
    }));
    var SO = gp(41550),
      RO = gp(1678);
    const FO = {},
      AO = (0, Tp.memo)((function() {
        const pp = (0, Tp.useRef)({}),
          [, op] = (0, Tp.useReducer)((pp => pp + 1), 0);
        (0, ap.f)("setDirectionArrow", (gp => {
          let {
            id: Zp,
            position: Tp,
            style: zp,
            text: Op,
            qp: Dp
          } = gp;
          const ap = pp.current,
            Bp = zp || FO,
            Ip = Op,
            lp = ap[Zp];
          if (!lp) return ap[Zp] = {
            position: Tp,
            style: Bp,
            text: Ip,
            shouldShowDistance: Dp,
            klp: null,
            chevronElement: null,
            distanceElement: null,
            lastRenderedDist: -1,
            lastDistUpdateTime: 0,
            lastScreenX: NaN,
            lastScreenY: NaN,
            onScreen: void 0
          }, void op();
          const bp = !lT()(lp.style, Bp) || !lT()(lp.text, Ip) || lp.shouldShowDistance !== Dp;
          lp.position = Tp, lp.style = Bp, lp.text = Ip, lp.shouldShowDistance = Dp, bp && op()
        })), (0, ap.f)("clearDirectionArrow", (gp => {
          let {
            id: Zp
          } = gp;
          const Tp = pp.current;
          if (null === Zp)
            for (const pp in Tp) delete Tp[pp];
          else delete Tp[Zp];
          op()
        })), (0, Tp.useEffect)((() => {
          const op = pp.current,
            gp = (0, RO.E)((() => {
              ! function(pp) {
                const op = qp.gameBridge.lookup("localPos", null),
                  gp = io.b - yO,
                  Zp = (0, io.j)() - yO;
                for (const Tp in pp) {
                  const zp = pp[Tp];
                  if (!zp.klp) continue;
                  const Op = qp.gameBridge.lookup("screenPos", zp.position),
                    Dp = Op.x - 50,
                    ap = Op.y - 50;
                  Op.x === zp.lastScreenX && Op.y === zp.lastScreenY || (zp.lastScreenX = Op.x, zp.lastScreenY = Op.y, zp.klp.style.translate = `${Op.x}vw ${Op.y}vh`, zp.chevronElement && (zp.chevronElement.style.rotate = `${Ep.d.fastATan2(ap,Dp)}rad`));
                  const Bp = Math.abs(Dp) < gp && Math.abs(ap) < Zp;
                  if (Bp !== zp.onScreen && (zp.onScreen = Bp, zp.klp.classList.toggle("DirectionArrowOnScreen", Bp)), zp.shouldShowDistance && zp.distanceElement) {
                    const pp = zp.position[0] - op[0],
                      gp = zp.position[1] - op[1],
                      Zp = zp.position[2] - op[2],
                      Tp = Math.round(Math.sqrt(pp * pp + gp * gp + Zp * Zp));
                    (-1 === zp.lastRenderedDist || (0, SO.b)(Tp, zp.lastRenderedDist, zp.lastDistUpdateTime)) && (zp.distanceElement.textContent = `${Tp}m`, zp.lastRenderedDist = Tp, zp.lastDistUpdateTime = Date.now() + Math.floor(100 * Math.random()))
                  }
                }
              }(op)
            }));
          return () => {
            gp();
            for (const pp in op) delete op[pp]
          }
        }), []);
        const gp = pp.current;
        return (0, Ip.jsx)("div", {
          className: "DirectionArrows",
          children: Object.entries(gp).map((pp => {
            var op;
            let [Zp, Tp] = pp;
            const zp = null !== (op = (0, hp.ac)(Tp.style)) && void 0 !== op ? op : "#ffffff";
            return (0, Ip.jsxs)("div", {
              ref: pp => {
                gp[Zp] && (gp[Zp].klp = pp)
              },
              className: "DirectionArrow",
              style: {
                fontSize: Tp.style.fontSize,
                opacity: Tp.style.opacity
              },
              children: [(0, Ip.jsxs)("div", {
                className: "DirectionArrowChevron",
                ref: pp => {
                  gp[Zp] && (gp[Zp].chevronElement = pp)
                },
                children: [(0, Ip.jsxs)("div", {
                  className: "DirectionArrowShadowLayer",
                  children: [(0, Ip.jsx)("div", {
                    className: "DirectionArrowBar"
                  }), (0, Ip.jsx)("div", {
                    className: "DirectionArrowBar"
                  })]
                }), (0, Ip.jsxs)("div", {
                  className: "DirectionArrowBarLayer",
                  children: [(0, Ip.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: zp
                    }
                  }), (0, Ip.jsx)("div", {
                    className: "DirectionArrowBar",
                    style: {
                      background: zp
                    }
                  })]
                })]
              }), (0, Ip.jsx)("div", {
                className: "DirectionArrowMarker",
                style: {
                  background: zp,
                  boxShadow: `0 0 3px rgba(0, 0, 0, 0.8), 0 0 8px ${zp}`
                }
              }), Tp.text && (0, Ip.jsx)("div", {
                className: "DirectionArrowLabel SmallTextLight",
                style: {
                  color: zp,
                  fontWeight: Tp.style.fontWeight,
                  fontStyle: Tp.style.fontStyle
                },
                children: (0, Ip.jsx)(Bp.d, {
                  text: Tp.text
                })
              }), Tp.shouldShowDistance && (0, Ip.jsx)("div", {
                className: "DirectionArrowDistance SmallTextLight",
                ref: pp => {
                  gp[Zp] && (gp[Zp].distanceElement = pp)
                },
                style: {
                  color: zp,
                  fontWeight: Tp.style.fontWeight,
                  fontStyle: Tp.style.fontStyle
                }
              })]
            }, Zp)
          }))
        })
      })),
      yO = .5;
    const sO = (0, Tp.memo)((function(pp) {
        let {
          isTouchScreen: op
        } = pp;
        return (0, Ip.jsxs)("div", {
          className: "BottomRightElements",
          "data-camera-keeper-host": "",
          children: [(0, Ip.jsx)(MO, {}), op && (0, Ip.jsx)(EZ, {})]
        })
      })),
      JO = {
        readyForNext: 0,
        running: 1
      },
      LO = 50;

    function kO(pp) {
      console.assert(pp.state.current === JO.readyForNext);
      const op = pp.queue.current,
        gp = pp.foreground.current;
      if (op.length > 0 && gp) {
        const {
          toFraction: Zp,
          toDuration: Tp
        } = op.shift();
        pp.state.current = JO.running, gp.style.transition = `transform ${Math.max(Tp-LO,0)}ms linear`, gp.classList.remove("Complete"), pp.timeout.current = setTimeout((() => {
          gp.style.transform = `scaleX(${Zp})`, pp.timeout.current = setTimeout((() => {
            1 === Zp && gp.classList.add("Complete"), pp.state.current = JO.readyForNext, kO(pp)
          }), Math.max(Tp - LO, 0))
        }), LO)
      }
    }

    function MO() {
      const pp = (0, Tp.useRef)([]),
        op = (0, Tp.useRef)(JO.readyForNext),
        gp = (0, Tp.useRef)(void 0),
        Zp = (0, Tp.useRef)(null),
        zp = (0, Tp.useRef)({
          queue: pp,
          state: op,
          timeout: gp,
          foreground: Zp
        }),
        Op = (0, vp.d)("showProgressBar");
      if ((0, Tp.useLayoutEffect)((() => (Op && op.current === JO.readyForNext && kO(zp.current), () => {
          op.current = JO.readyForNext, clearTimeout(gp.current), Op && (pp.current.length = 0)
        })), [Op]), (0, Tp.useEffect)((() => (0, kz.j)((() => {
          clearTimeout(gp.current), op.current = JO.readyForNext, pp.current.length = 0;
          const Tp = Zp.current;
          Tp && (Tp.style.transition = "none", Tp.style.transform = "scaleX(0)", Tp.classList.remove("Complete"))
        }))), []), (0, ap.f)("progressBarUpdate", (gp => {
          let {
            toFraction: Zp,
            toDuration: Tp
          } = gp;
          pp.current.push({
            toFraction: Zp,
            toDuration: Tp
          }), op.current === JO.readyForNext && kO(zp.current)
        })), !Op) return null;
      return (0, Ip.jsx)("div", {
        className: "ProgressBarBackground",
        children: (0, Ip.jsx)("div", {
          className: "ProgressBarForeground",
          ref: Zp,
          style: {
            width: "15vw",
            transformOrigin: "left center",
            transform: "scaleX(0)"
          }
        })
      })
    }
    var nO = gp(1407),
      XO = gp(4338);
    const mO = ["--notchTop", "--notchRight", "--notchBottom", "--notchLeft"];

    function WO(pp) {
      const op = document.documentElement;
      return {
        classes: gZ.E.map(vo.D).filter((pp => op.classList.contains(pp))),
        gone: nO.c ? [] : [...pp.querySelectorAll(`.TopRightTrayToggle.${XO.o}`)]
      }
    }

    function cO(pp) {
      let {
        classes: op,
        gone: gp
      } = pp;
      return op.length > 0 || gp.length > 0
    }

    function GO(pp) {
      let {
        classes: op,
        gone: gp
      } = pp;
      const Zp = document.documentElement;
      Zp.classList.remove(...op);
      for (const Tp of gp) Tp.style.display = "block";
      return () => {
        Zp.classList.add(...op);
        for (const pp of gp) pp.style.display = ""
      }
    }

    function wO(pp) {
      const {
        isTouchScreen: op
      } = (0, Vp.m)(["isTouchScreen"]);
      (0, Tp.useLayoutEffect)((() => {
        if (!op) return;
        const gp = pp.current,
          Zp = document.querySelector(`.${wz.q}`),
          Tp = pp => {
            const op = () => {
              const op = pp.querySelector(XO.k),
                Zp = WO(pp);
              op && function(pp, op) {
                (0, XO.K)(pp, cO(op), (() => GO(op)))
              }(op, Zp);
              const Tp = `${Math.floor(function(pp,op,gp){const Zp=document.documentElement,Tp=Zp.classList.contains((0,vo.I)("menu")),zp=Zp.style.getPropertyValue((0,vo.O)("menu"));if(!Tp&&""===zp)return pp.getBoundingClientRect().left;const Op=op?(0,XO.v)(op):()=>{},Dp=GO(gp);Zp.classList.remove((0,vo.I)("menu")),Zp.style.removeProperty((0,vo.O)("menu"));const ap=pp.getBoundingClientRect().left;return Dp(),Op(),Tp&&Zp.classList.add((0,vo.I)("menu")),""!==zp&&Zp.style.setProperty((0,vo.O)("menu"),zp),ap}(pp,op,Zp)-gp.getBoundingClientRect().left-4)}px`;
              gp.style.getPropertyValue("--InGameHeaderMaxWidth") !== Tp && gp.style.setProperty("--InGameHeaderMaxWidth", Tp)
            };
            op();
            const Tp = new ResizeObserver(op);
            Tp.observe(pp), Tp.observe(Zp), window.addEventListener("resize", op);
            const zp = () => mO.map((pp => document.documentElement.style.getPropertyValue(pp))).join();
            let Op = zp();
            const Dp = new MutationObserver((() => {
              const pp = zp();
              pp !== Op && (Op = pp, op())
            }));
            Dp.observe(document.documentElement, {
              attributes: !0,
              attributeFilter: ["style"]
            });
            const ap = (0, jp.f)(vo.f, op),
              Bp = new MutationObserver((() => {
                (function(pp) {
                  if (cO(WO(pp))) return !0;
                  const op = pp.querySelector(XO.k);
                  return null !== op && (0, XO.x)(op)
                })(pp) && op()
              }));
            return Bp.observe(pp, {
              childList: !0,
              subtree: !0
            }), () => {
              Tp.disconnect(), Dp.disconnect(), Bp.disconnect(), ap(), window.removeEventListener("resize", op);
              const gp = pp.querySelector(XO.k);
              gp && (0, XO.v)(gp)
            }
          },
          zp = () => Zp.querySelector(".TopRightIconsContainer"),
          Op = zp();
        let Dp;
        if (Op) Dp = Tp(Op);
        else {
          const pp = new MutationObserver((() => {
            const op = zp();
            op && (pp.disconnect(), Dp = Tp(op))
          }));
          pp.observe(Zp, {
            childList: !0,
            subtree: !0
          }), Dp = () => {
            pp.disconnect()
          }
        }
        return () => {
          Dp(), gp.style.removeProperty("--InGameHeaderMaxWidth")
        }
      }), [op, pp])
    }
    var PO = gp(3309),
      HO = gp(6361),
      uO = gp(2011),
      YO = gp(2153),
      xO = gp(2167),
      QO = gp(1446),
      EO = gp(3150),
      hO = gp(1844);
    const tO = 2e4,
      eO = 6e5,
      fO = new Set;

    function KO() {
      const {
        gameEntrySource: pp,
        loadingOverlayVisible: op
      } = (0, Vp.m)(["gameEntrySource", "loadingOverlayVisible"]), gp = (0, ep.h)("connectedGame", (pp => (0, EO.h)(pp) ? pp.lobbyName : null)), Zp = (0, ep.i)("localPlayerAlive"), zp = (0, ep.h)("players", (pp => null !== pp.localId && void 0 !== pp.byId[pp.localId])), [Op, Dp] = (0, Tp.useState)(null);
      return !op && Zp && zp && null !== gp && Op !== gp && Dp(gp), (0, Tp.useEffect)((() => {
        if (!(0, EO.l)(pp) || null === Op || Op !== gp || fO.has(Op)) return;
        const op = setTimeout((() => {
          fO.add(Op), async function(pp) {
            const op = await QO.userContextManager.getCurrentUserContext();
            let gp;
            try {
              gp = (await uO.d.getWorldOwnerFriendOffer(op)).owner
            } catch (Tp) {
              return void console.warn("Couldn't ask who owns this world", Tp)
            }
            if (!gp || (0, EO.r)(gp.name, Date.now())) return;
            const Zp = gp;
            ! function(pp, op) {
              const gp = Date.now() + eO;
              let Zp = Date.now(),
                Tp = 0;
              const zp = () => {
                const Op = Date.now(),
                  Dp = qp.gameBridge.latest("connectedGame");
                Dp.lobbyName !== pp || Op > gp || (null === Dp.websocketUrl ? Zp = 1 / 0 : Zp === 1 / 0 && !Vp.b.get("loadingOverlayVisible") && qp.gameBridge.latest("localPlayerAlive") && (Zp = Op + tO), Tp = Op < Zp || !qp.gameBridge.latest("localPlayerAlive") || Vp.b.get("isUiHidden") || Vp.b.get("isUiHiddenByCamera") || (0, Jp.isTypingInInput)() || Vp.b.get("loadingOverlayVisible") || (0, qg.r)() || (0, PO.e)() || (0, hO.k)() ? 0 : Tp + 1, Tp >= 2 ? op() : setTimeout(zp, 500))
              };
              zp()
            }(pp, (() => {
              (0, EO.g)(YO.e.getSocialState().friends, Zp.name) || ((0, EO.n)(Zp.name, Date.now()), xO.i.showWorldOwnerOffer(Zp), (0, WZ.reportAnalyticsClick)({
                id: "social.world_owner_offer",
                value: "shown"
              }))
            }))
          }(Op).catch((pp => {
            console.error("Failed to offer the world's owner as a friend", pp)
          }))
        }), tO);
        return () => {
          clearTimeout(op)
        }
      }), [pp, Op, gp]), null
    }
    gp(4026);
    var NO = gp(79),
      pD = gp(988),
      oD = gp(2879),
      gD = gp(41554),
      ZD = gp(4467),
      TD = gp(3286),
      zD = gp(4017),
      OD = gp(6402);
    const DD = "dailyDropInGameAnnounced";

    function aD(pp) {
      const op = pD.c.save_prompt_where_v1;
      return pp.signIn && ("hud_chip" === op || "exit_sheet" === op) && (0, oD.c)("signIn")
    }

    function BD() {
      const {
        userContext: pp
      } = (0, rp.d)(), op = (0, Tp.useRef)(pp);
      op.current = pp;
      const {
        health: gp,
        shield: Zp
      } = (0, ep.i)("health");
      ID(gp), ID(Zp), (0, gD.d)((() => {
        (0, TD.L)(Date.now())
      })), (0, Tp.useEffect)((() => {
        let pp = 0;
        const gp = setInterval((() => {
          const gp = Date.now();
          "inGame" === Vp.b.get("gameState") && qp.gameBridge.latest("localPlayerAlive") && !Vp.b.get("loadingOverlayVisible") && !document.hidden && (0, TD.c)(1e3);
          const Zp = (0, TD.z)();
          Zp >= 18e4 && (0, TD.k)() && async function(pp) {
              var op;
              return {
                signIn: !pp.isLoggedIn() && (0, zD.d)().length > 0 && await (0, oD.g)(),
                appDownload: null !== (0, oD.l)(),
                dailyDrop: "ready" === (null === (op = (0, ZD.h)(pp.dailyDrop, Date.now())) || void 0 === op ? void 0 : op.kind)
              }
            }(op.current).then((pp => {
              (0, TD.V)(pp),
              function(pp) {
                aD(pp) || pp.dailyDrop && (0, TD.t)("daily_drop_ingame_v1")
              }(pp)
            }), (pp => {
              console.error("Couldn't read who the in-game prompts may ask", pp)
            })), pp = (0, TD.E)(gp) ? 0 : pp + 1,
            function(pp, op, gp, Zp) {
              var Tp;
              const zp = (0, TD.v)();
              if (null === zp || (0, TD.C)()) return;
              const Op = !pp.isLoggedIn(),
                Dp = pD.c.save_prompt_where_v1;
              if (zp.signIn && Op && "hud_chip" === Dp && op >= 3e5 && !(0, TD.g)() && (0, TD.j)("signIn", "hud")) return void(0, TD.Y)(!0);
              if (Op && aD(zp)) return;
              if (!gp) return;
              const ap = pp.dailyDrop;
              if (null !== ap && zp.dailyDrop && "toast" === pD.c.daily_drop_ingame_v1 && op >= 18e4 && "ready" === (null === (Tp = (0, ZD.h)(ap, Zp)) || void 0 === Tp ? void 0 : Tp.kind) && Sp.j.getItem(DD) !== ap.collected.length && (0, TD.o)()) return Sp.j.setItem(DD, ap.collected.length), (0, ZD.n)("daily_drop.shown", "toast"), void xO.i.showInGamePrompt("dailyDrop");
              if (op < 6e5) return;
              const Bp = zp.signIn && Op && (0, oD.c)("signIn");
              Bp && (0, TD.t)("save_prompt_where_v1"), Bp && "in_game" === Dp && (0, TD.j)("signIn", "in_game") ? xO.i.showInGamePrompt("signIn") : zp.appDownload && !Bp && ((0, TD.t)("app_prompt_ingame_v1"), "in_game" === pD.c.app_prompt_ingame_v1 && (0, TD.j)("appDownload", "in_game") && xO.i.showInGamePrompt("appDownload"))
            }(op.current, Zp, pp >= 2, gp)
        }), 1e3);
        return () => {
          clearInterval(gp)
        }
      }), []), (0, Tp.useEffect)((() => (0, OD.f)()), []);
      const [zp, Op] = (0, Tp.useState)(TD.I);
      return (0, Tp.useEffect)((() => (Op((0, TD.I)()), (0, TD.O)((() => {
        Op((0, TD.I)())
      })))), []), !zp || pp.isLoggedIn() ? null : (0, Ip.jsx)(lD, {})
    }

    function ID(pp) {
      const op = (0, Tp.useRef)(null),
        gp = !(0, kz.e)();
      (0, Tp.useEffect)((() => (0, kz.j)((() => {
        op.current = null
      }))), []), (0, Tp.useEffect)((() => {
        var Zp;
        gp && null !== pp && !0 === (null === (Zp = op.current) || void 0 === Zp ? void 0 : Zp.own) && pp < op.current.value && (0, TD.L)(Date.now()), op.current = null === pp ? null : {
          value: pp,
          own: gp
        }
      }), [pp, gp])
    }

    function lD() {
      const {
        t: pp
      } = (0, Rp.D)(), {
        menuStack: op,
        isTouchScreen: gp
      } = (0, Vp.m)(["menuStack", "isTouchScreen"]), Zp = op.length > 0;
      if (Zp && gp) return null;
      const Tp = (0, Ip.jsxs)("div", {
        className: Zp ? "SaveProgressChip SaveProgressChipOverMenu" : "SaveProgressChip",
        children: [(0, Ip.jsxs)(sT.m, {
          className: "SaveProgressChipSave",
          onClick: () => {
            (0, TD.q)() && (0, TD.R)("prompt.accept", "hud", "signIn"), (0, zD.i)("hud")
          },
          children: [(0, Ip.jsx)(cp.e, {
            name: "shield"
          }), pp("savePrompt:chip")]
        }), (0, Ip.jsx)(sT.Y, {
          className: "SaveProgressChipClose",
          ariaLabel: pp("savePrompt:close"),
          onClick: () => {
            (0, TD.R)("prompt.dismiss", "hud", "signIn"), (0, TD.Y)(!1)
          },
          children: (0, Ip.jsx)(cp.e, {
            name: "xmark"
          })
        })]
      });
      return Zp ? (0, NO.createPortal)(Tp, document.body) : Tp
    }
    var bD = gp(2743);
    const jD = (0, Tp.memo)((function(pp) {
        let {
          durationMs: op,
          endsAtMs: gp
        } = pp;
        const [, Zp] = (0, Tp.useReducer)((pp => pp + 1), 0), zp = null === gp ? op : Math.max(gp - Date.now(), 0);
        return (0, Tp.useEffect)((() => {
          if (null === gp || zp <= 0) return;
          const pp = setTimeout(Zp, zp - 1e3 * (Math.ceil(zp / 1e3) - 1));
          return () => {
            clearTimeout(pp)
          }
        })), (0, Ip.jsx)("div", {
          className: "EffectInfoDuration SmallTextLight",
          children: (0, Ep.cb)(zp)
        })
      })),
      qD = (0, Tp.memo)((function() {
        const pp = (0, ep.i)("localEffects");
        return (0, Ip.jsxs)("div", {
          className: "EffectInfosWrapper",
          children: [Object.entries(pp).map((pp => {
            let [op, {
              icon: gp,
              displayName: Zp,
              durationMs: Tp,
              endsAtMs: zp,
              level: Dp
            }] = pp;
            return (0, Ip.jsxs)("div", {
              className: "EffectInfo",
              children: [(0, Ip.jsx)(bD.d, {
                icon: gp,
                className: "EffectInfoIcon"
              }), (0, Ip.jsxs)("div", {
                className: Op()("EffectInfoRightSide", {
                  Untimed: null === Tp
                }),
                children: [(0, Ip.jsxs)("div", {
                  className: "EffectInfoNameWrapper",
                  children: [(0, Ip.jsx)(Bp.d, {
                    text: null !== Zp && void 0 !== Zp ? Zp : op,
                    className: "EffectInfoName SmallTextBold"
                  }), Dp > 1 && (0, Ip.jsx)("div", {
                    className: "EffectInfoName SmallTextBold",
                    children: (0, Ep.O)(Dp)
                  })]
                }), null !== Tp && (0, Ip.jsx)(jD, {
                  durationMs: Tp,
                  endsAtMs: zp
                })]
              })]
            }, op)
          })), (0, Ip.jsx)(dT.c, {
            placement: "bottomLeft"
          })]
        })
      }));
    var CD = gp(2823),
      iD = gp(6657);

    function UD(pp) {
      let {
        className: op,
        style: gp,
        vw: Zp,
        maxPx: Tp,
        children: zp
      } = pp;
      console.assert("number" === typeof Zp && "number" === typeof Tp, "vw and maxPx passed to Text must be numbers");
      const Op = window.innerWidth * (Zp / 100) > Tp ? `${Tp}px` : `${Zp}vw`;
      return (0, Ip.jsx)("div", {
        className: op,
        style: {
          ...gp,
          fontSize: Op
        },
        children: zp
      })
    }
    var rD = gp(41561);

    function dD(pp) {
      let {
        tasks: op,
        lastDisplayedTasks: gp
      } = pp;
      return (0, Ip.jsx)(Ip.Fragment, {
        children: Object.keys(op).map((pp => (0, Ip.jsx)(VD, {
          task: op[pp],
          lastDisplayedAs: gp[pp]
        }, op[pp].text)))
      })
    }

    function VD(pp) {
      let {
        task: op,
        lastDisplayedAs: gp
      } = pp;
      const [Zp, zp] = (0, Tp.useState)(null !== gp && void 0 !== gp && gp.progress ? gp.progress / op.goal : 0), [Op, Dp] = (0, Tp.useState)(!1), [ap, Bp] = (0, Tp.useState)(op.claimed || !1);
      return (0, Tp.useEffect)((() => {
        zp(op.progress / op.goal)
      }), [op.progress, op.goal]), ap ? null : (0, Ip.jsxs)("div", {
        className: "Task",
        children: [(0, Ip.jsx)("div", {
          className: "TaskDescDiv",
          children: (0, Ip.jsx)(UD, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: op.text
          })
        }), op.progress < op.goal ? (0, Ip.jsxs)("div", {
          className: "TaskProgress",
          children: [0 !== Zp ? (0, Ip.jsx)("div", {
            className: "TaskProgressForeground",
            style: {
              width: 100 * Zp + "%"
            }
          }) : null, (0, Ip.jsx)("div", {
            className: "TaskProgressText",
            children: `${op.progress}/${op.goal}`
          })]
        }) : (0, Ip.jsx)(sT.m, {
          className: "ClaimRewardButton",
          onClick: () => {
            Dp(!0)
          },
          children: (0, Ip.jsx)(UD, {
            className: "",
            style: {},
            vw: 1.5,
            maxPx: 30,
            children: "Claim Reward"
          })
        }), Op ? (0, Ip.jsx)(vD, {
          task: op,
          close: () => {
            op.claimed = !0, Bp(!0), Dp(!1)
          }
        }) : null]
      })
    }

    function vD(pp) {
      let {
        task: op,
        close: gp
      } = pp;
      const [Zp, zp] = (0, Tp.useState)({}), [Op, Dp] = (0, Tp.useState)("closed");
      (0, Tp.useEffect)((() => {
        let pp;
        return "animStart" === Op && (pp = setTimeout((() => {
          Dp("animEnd")
        }), 700)), () => {
          clearTimeout(pp)
        }
      }), [Op]), (0, rD.d)((() => {
        qp.gameBridge.send("completeTask", op.text)
      }));
      const ap = (0, vp.h)("currencyAmounts");
      return (0, Ip.jsxs)("div", {
        className: "RewardBackground",
        onClick: () => {
          if ("animEnd" === Op)
            if (0 === op.rewards.length) gp(), qp.gameBridge.send("completeTask", op.text);
            else {
              const pp = {
                ...MT.d.get("currencyAmounts")
              };
              for (const op in Zp) pp[op] = {
                ...pp[op],
                amount: pp[op].amount + Zp[op]
              };
              MT.d.apply({
                currencyAmounts: pp
              }), Dp("closed")
            }
          else "closed" === Op && (zp(op.rewards.pop()), Dp("animStart"))
        },
        children: [(0, Ip.jsx)("img", {
          className: "Chest",
          alt: "closed" !== Op ? "open chest" : "closed chest",
          src: `/textures/miscImages/Treasure Chest ${"closed"!==Op?"open":"closed"}.png`
        }), (0, Ip.jsx)("div", {
          className: "Rewards",
          children: "closed" !== Op ? Object.keys(Zp).map((pp => {
            const op = null === ap || void 0 === ap ? void 0 : ap[pp];
            return !op || op.hidden ? null : (0, Ip.jsxs)("div", {
              className: "Reward",
              children: [(0, Ip.jsx)(cp.e, {
                name: op.icon,
                className: "3x UiCurrencyIcon RewardIcon",
                style: {
                  color: op.iconColour
                }
              }), (0, Ip.jsx)("div", {
                className: "RewardAmountText",
                children: "animStart" === Op ? 0 : Zp[pp]
              })]
            }, pp)
          })) : null
        }), "animStart" === Op ? (0, Ip.jsx)(SD, {}) : null, (0, Ip.jsx)("div", {
          className: "ChestsLeft",
          children: op.rewards.length
        })]
      })
    }

    function SD() {
      const [pp, op] = (0, Tp.useState)(0);
      (0, Tp.useEffect)((() => {
        op(1)
      }), []);
      return (0, Ip.jsx)(Ip.Fragment, {
        children: Array.from({
          length: 40
        }).map(((op, gp) => (0, Ip.jsx)(cp.e, {
          name: "star",
          className: "3x UiCurrencyIcon OpenStar",
          style: {
            bottom: 50 * pp * Math.cos(gp / 40 * (2 * Math.PI)) + 50 + "vh",
            left: 50 * pp * Math.sin(gp / 40 * (2 * Math.PI)) + "vh",
            opacity: 0 === pp ? 1 : 0
          }
        }, gp)))
      })
    }

    function RD() {
      setTimeout((() => {
        const pp = new Image,
          op = new Image;
        pp.src = "/textures/miscImages/Treasure Chest open.png", op.src = "/textures/miscImages/Treasure Chest closed.png"
      }), 1e4)
    }
    Vp.b.get("requiredLibrariesLoaded") ? RD() : jp.e.subscribe("requiredLibrariesLoaded", RD);
    var FD = gp(5319),
      AD = gp(1962);

    function yD(pp) {
      var op, gp;
      let {
        byId: Zp,
        localId: Tp
      } = pp;
      return null === Tp ? null : null !== (op = null === (gp = Zp[Tp]) || void 0 === gp ? void 0 : gp.name) && void 0 !== op ? op : null
    }

    function sD(pp) {
      let {
        lbStats: op,
        storedState: gp = {}
      } = pp;
      const {
        userContext: Zp
      } = (0, rp.d)(), zp = (0, ep.h)("players", yD), [Op, Dp] = (0, Tp.useState)(gp.selectedCat || (null === op || void 0 === op ? void 0 : op[0]) || null), [lp, bp] = (0, Tp.useState)(gp.selectedTimeframe || "Today"), [jp, Cp] = (0, Tp.useState)(null);
      (0, Tp.useEffect)((() => {
        null === Op && null !== op && op.length > 0 && Dp(op[0])
      }), [op, Op]);
      const [ip, Up] = (0, Tp.useState)(gp.seeingTop || !1), [dp, Vp] = (0, Tp.useState)(!1), vp = (0, Tp.useRef)(null), Sp = (0, Tp.useCallback)((() => {
        null !== Op && null !== lp && (vp.current = {
          category: Op.value,
          timeframe: lp,
          seeTop: ip
        }, qp.gameBridge.send("requestLeaderboard", {
          category: Op.value,
          timeframe: lp,
          seeTop: ip
        }), Fp(!0), Jp && Lp(null))
      }), [Op, lp, gp, ip]);
      (0, Tp.useEffect)((() => {
        Sp(), gp.selectedCat = Op, gp.selectedTimeframe = lp, gp.seeingTop = ip
      }), [Op, lp, gp, ip, Sp]), (0, Tp.useEffect)((() => {
        if ((null === jp || void 0 === jp ? void 0 : jp.length) > 0)
          if (ip) ip && Vp(null === Ap(jp));
          else {
            for (const pp of jp)
              if (1 === pp.place) return void Vp(!1);
            Vp(!0)
          }
      }), [jp, ip]), (0, ap.f)("leaderboardResponse", (pp => {
        let {
          category: op,
          timeframe: gp,
          seeTop: Zp,
          data: Tp
        } = pp;
        const zp = vp.current;
        op === (null === zp || void 0 === zp ? void 0 : zp.category) && gp === zp.timeframe && Zp === zp.seeTop && (Cp(Tp), Fp(!1))
      }));
      const [Rp, Fp] = (0, Tp.useState)(!0);

      function Ap(pp) {
        const op = yD(qp.gameBridge.latest("players"));
        for (let gp = 0; gp < pp.length; gp++)
          if (pp[gp].name === op) return pp[gp].place;
        return null
      }
      const [yp, sp] = (0, Tp.useState)(!1), [Jp, Lp] = (0, Tp.useState)(null);
      (0, Tp.useEffect)((() => {
        if (jp && !yp) {
          const pp = Ap(jp);
          null !== pp && pp < (gp.lastSeenPlayerPlace || 0) && Lp(gp.lastSeenPlayerPlace - pp), sp(!0)
        }
      }), [jp, gp, yp]), (0, Tp.useEffect)((() => () => {
        (null === jp || void 0 === jp ? void 0 : jp.length) > 0 && (gp.lastSeenPlayerPlace = Ap(jp))
      }), [jp, gp]);
      const kp = (0, Tp.useRef)(null),
        [Mp, np] = (0, Tp.useState)(void 0);
      return (0, Tp.useEffect)((() => {
        var pp, op;
        Mp !== (null === (pp = kp.current) || void 0 === pp ? void 0 : pp.offsetHeight) && np(null === (op = kp.current) || void 0 === op ? void 0 : op.offsetHeight)
      })), Zp.isLoggedIn() ? (0, Ip.jsxs)(Ip.Fragment, {
        children: [(0, Ip.jsxs)("div", {
          className: "LeaderboardSelectors",
          children: [(0, Ip.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Ip.jsx)(FD.d, {
              options: op.map((pp => ({
                label: pp.label,
                value: pp.value
              }))),
              value: Op,
              onChange: pp => {
                Dp(pp)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), (0, Ip.jsx)("div", {
            className: "LeaderboardSelect",
            children: (0, Ip.jsx)(FD.d, {
              options: Ep.Oc.map((pp => ({
                value: pp,
                label: pp,
                className: "LBDropdownMenuItem"
              }))),
              value: lp,
              onChange: pp => {
                bp(pp.label)
              },
              controlClassName: "LBSelectClass",
              arrowClassName: "LBSelectArrow",
              menuClassName: "LBDropdownMenu"
            })
          }), dp ? (0, Ip.jsx)("div", {
            className: "SeeTopText",
            onClick: () => {
              Up(!ip)
            },
            children: ip ? "See Yourself" : "See Top"
          }) : null]
        }), (0, Ip.jsx)("div", {
          className: "LBTableWrapper",
          children: Rp ? (0, Ip.jsx)("div", {
            className: "LoaderContainer",
            children: (0, Ip.jsx)(AD.d, {})
          }) : null === Jp ? (0, Ip.jsx)(Ip.Fragment, {
            children: (0, Ip.jsxs)("table", {
              className: "LBTable",
              children: [(0, Ip.jsx)("thead", {
                className: "LBTableTHead",
                ref: kp,
                children: (0, Ip.jsxs)("tr", {
                  children: [(0, Ip.jsx)("th", {
                    className: "LBTablePlaceTH LBTableTH",
                    children: "PLACE"
                  }), (0, Ip.jsx)("th", {
                    className: "LBTablePlayerTH LBTableTH",
                    children: "PLAYER"
                  }), (0, Ip.jsx)("th", {
                    className: "LBTableValueTH LBTableTH",
                    children: Op.label.toUpperCase()
                  })]
                })
              }), (0, Ip.jsx)("tbody", {
                children: jp.map((pp => (0, Ip.jsxs)("tr", {
                  className: "LBTableTR " + (pp.name === zp ? "LBTableTRYou" : ""),
                  children: [(0, Ip.jsx)("td", {
                    className: "LBTableTD",
                    children: `#${pp.place}`
                  }), (0, Ip.jsx)("td", {
                    className: "LBTableTD",
                    children: (0, Ip.jsx)(Bp.d, {
                      text: [{
                        entityName: pp.name
                      }]
                    })
                  }), (0, Ip.jsx)("td", {
                    className: "LBTableTD",
                    children: pp.stat
                  })]
                }, pp.place)))
              })]
            })
          }) : (0, Ip.jsx)("div", {
            className: "LBIncreaseWrapper",
            onClick: () => {
              Lp(null)
            },
            children: (0, Ip.jsxs)("div", {
              className: "LBIncreaseDiv",
              children: [(0, Ip.jsx)("div", {
                className: "TriangleUp"
              }), (0, Ip.jsx)("div", {
                className: "LBIncreaseText",
                children: `${Jp} Place${Jp>1?"s":""}`
              })]
            })
          })
        })]
      }) : (0, Ip.jsxs)("div", {
        className: "LBLoginDiv",
        children: [(0, Ip.jsx)("div", {
          className: "LBLoginInfo",
          children: "Login to see the leaderboard"
        }), (0, Ip.jsx)("div", {
          className: "LBLoginInfo",
          children: "You can login from the top left homescreen"
        })]
      })
    }
    var JD = gp(4383);
    const LD = (0, Tp.memo)((function(pp) {
      let {
        show: op,
        onClose: gp
      } = pp;
      (0, sp.c)();
      const Zp = (0, vp.h)("_tasks"),
        zp = (0, vp.h)("_availableLeaderboards"),
        [Op, Dp] = (0, Tp.useState)({});
      Zp && Object.keys(Zp).length > 0 && 0 === Object.keys(Op).length && Dp(Zp);
      const [ap] = (0, Tp.useState)({
        tasks: {},
        leaderboard: {}
      }), Bp = {
        tasks: {
          Title: "Tasks",
          getIsDefined: () => !!Zp && Object.keys(Zp).length > 0,
          content: (0, Ip.jsx)(dD, {
            tasks: Zp,
            lastDisplayedTasks: Op
          })
        },
        leaderboard: {
          Title: "Leaderboard",
          getIsDefined: () => (null === zp || void 0 === zp ? void 0 : zp.length) > 0,
          content: (0, Ip.jsx)(sD, {
            lbStats: zp,
            storedState: ap.leaderboard
          })
        }
      };

      function lp() {
        for (const pp in Bp)
          if (Bp[pp].getIsDefined()) return pp;
        return null
      }
      const [bp, jp] = (0, Tp.useState)(lp());

      function qp() {
        Dp({
          ...Zp
        }), gp()
      }(0, Tp.useEffect)((() => {
        bp || jp(lp())
      }), [lp()]), (0, iD.e)(!0, bp && op), (0, Tp.useEffect)((() => {
        op && !bp && (console.log("CLOSE"), qp())
      }), [op, bp]);
      const [Cp, ip] = (0, Tp.useState)(!1);
      return (0, Tp.useEffect)((() => {
        op && bp && !Cp && ip(!0)
      }), [op, Cp, bp]), (0, Tp.useEffect)((() => {
        !Cp && Zp && "tasks" !== bp && jp("tasks")
      }), [Cp, Zp, bp]), (0, Ip.jsx)(Ip.Fragment, {
        children: bp ? (0, Ip.jsx)(LT.e, {
          className: "RetentionFeaturesWrapper",
          show: op,
          children: (0, Ip.jsxs)(RT.c, {
            close: qp,
            escDoesExit: !1,
            closeClassnameList: ["VerticalMenuScreenDiv"],
            togglePointerLock: !1,
            globallyUniqueKey: "RetentionFeaturesComponent",
            children: [(0, Ip.jsxs)("div", {
              className: "VerticalMenuScreenDiv",
              children: [(0, Ip.jsx)(MD, {}), (0, Ip.jsxs)("div", {
                className: "MenuDiv",
                children: [(0, Ip.jsx)(kD, {
                  setCategory: jp,
                  menuCategories: Bp,
                  selectedCat: bp
                }), (0, Ip.jsx)("div", {
                  className: "MenuCategoryContainer",
                  children: Bp[bp].content
                })]
              })]
            }), (0, Ip.jsx)("div", {
              className: "BottomScreenMenuWrapper",
              children: bg.featureFlags.useDiscord && (0, Ip.jsx)("div", {
                className: "DiscordMenuDivDiv",
                children: (0, Ip.jsx)("div", {
                  className: "DiscordMenuDiv",
                  children: (0, Ip.jsx)(nD, {
                    tasks: Zp
                  })
                })
              })
            })]
          })
        }) : null
      })
    }));

    function kD(pp) {
      let {
        selectedCat: op,
        setCategory: gp,
        menuCategories: Zp
      } = pp;
      return (0, Ip.jsx)("div", {
        className: "MenuHeader",
        children: Object.keys(Zp).map((pp => Zp[pp].getIsDefined() ? (0, Ip.jsx)(AT.b, {
          level: 2,
          className: "MenuHeaderCategory " + (pp === op ? "SelectedHeaderCat" : "UnselectedHeaderCat"),
          onClick: () => {
            gp(pp)
          },
          children: Zp[pp].Title
        }, pp) : null))
      })
    }

    function MD() {
      const pp = (0, vp.h)("currencyAmounts");
      return (0, Ip.jsx)("div", {
        className: "TopScreenCurrencies",
        children: Object.keys(null !== pp && void 0 !== pp ? pp : {}).map((op => {
          const gp = pp[op];
          return gp.hidden ? null : (0, Ip.jsxs)("div", {
            className: "TopScreenCurrencyDiv",
            children: [(0, Ip.jsx)(cp.e, {
              name: gp.icon,
              className: "3x UiCurrencyIcon",
              style: {
                color: gp.iconColour
              }
            }), (0, Ip.jsx)("div", {
              className: "UiCurrencyAmount",
              children: gp.amount
            })]
          }, op)
        }))
      })
    }

    function nD(pp) {
      let {
        tasks: op
      } = pp;
      return (0, Ip.jsxs)("a", {
        className: "MenuDiscordButtonWrapper",
        href: "https://discord.gg/playbloxd",
        target: "_blank",
        rel: "noreferrer",
        onClick: () => {
          Sp.j.setItem("DiscordPressed", !0), qp.gameBridge.send("setServerCookie", {
            key: "joinDiscord",
            value: "true"
          }), (0, JD.c)("discord_visit"), "joinDiscord" in op && jp.e.Zl("clientTaskProgress", {
            taskId: "joinDiscord",
            progress: 1
          })
        },
        children: [(0, Ip.jsx)(cp.e, {
          name: "discord",
          kit: "brands",
          className: "DiscordButton"
        }), (0, Ip.jsx)(CD.e, {})]
      })
    }
    var XD = gp(37975),
      mD = gp(6752),
      WD = gp(762),
      cD = gp(1556),
      GD = gp(5366),
      wD = gp(3007),
      PD = gp(3103),
      HD = gp(2678),
      uD = gp(1591),
      YD = gp(41567),
      xD = gp(41572),
      QD = gp(41575),
      ED = gp(41580),
      hD = gp(41588),
      tD = gp(5237);

    function eD(pp) {
      let {
        playersHere: op,
        exclude: gp,
        Qy: Zp
      } = pp;
      const {
        t: zp
      } = (0, Rp.D)(), Op = (0, tD.n)(tD.j), [Dp, ap] = (0, Tp.useState)([]), Bp = [], lp = (pp, op) => {
        const Zp = [...gp, ...Bp.map((pp => pp.player.name))];
        Bp.length < 3 && !(0, xD.m)(Zp, pp.name) && Bp.push({
          player: pp,
          status: op
        })
      };
      for (const Tp of op) lp((0, hD.k)(Tp.name, Tp.cosmetics, Tp.ranks), zp("worldSocial:inThisWorld"));
      if ("loaded" === Op.state.status)
        for (const Tp of Op.state.recentPlayers) Tp.preview.name && !Tp.preview.isError && lp({
          ...Tp.preview,
          location: {
            status: "offline"
          }
        }, zp("worldSocial:playedWithYou"));
      const bp = pp => {
        ap((op => [...op, pp])), Zp(pp).finally((() => {
          ap((op => op.filter((op => op !== pp))))
        }))
      };
      return (0, Ip.jsx)(Ip.Fragment, {
        children: Bp.map(((pp, op) => {
          let {
            player: gp,
            status: Zp
          } = pp;
          return (0, Ip.jsx)(hD.h, {
            zIndex: Bp.length - op,
            player: gp,
            status: Zp,
            onSendFriendRequest: () => {
              bp(gp.name)
            },
            actions: (0, Ip.jsx)(Wp.d, {
              tooltipInner: (0, Ip.jsx)(Ip.Fragment, {
                children: zp("recentPlayers:addFriend")
              }),
              delayShow: 0,
              hoverOnly: !0,
              children: (0, Ip.jsx)(sT.d, {
                className: "FriendRequestButton",
                disabled: Dp.includes(gp.name),
                ariaLabel: `${zp("recentPlayers:addFriend")} ${gp.name}`,
                onClick: () => {
                  bp(gp.name)
                },
                children: (0, Ip.jsx)(cp.e, {
                  name: "user-plus"
                })
              })
            })
          }, `suggestion:${gp.name}`)
        }))
      })
    }
    var fD = gp(41598),
      KD = gp(3017),
      ND = gp(421),
      pa = gp(2007),
      oa = gp(3300),
      ga = gp(6733);
    const Za = ["auto", "auto_existing"];

    function Ta(pp) {
      return Za.includes(pp)
    }

    function za(pp, op) {
      const gp = (0, ND.db)(pp);
      return null !== op && (0, ND.db)(op) === gp || (0, ga.e)().some((pp => (0, ND.db)(pp.name) === gp))
    }
    const Oa = new Set;

    function Da(pp) {
      return `worldSocialSeen:${pp}`
    }

    function aa(pp) {
      return !pp || Oa.has(pp) || !0 === Sp.j.getItem(Da(pp))
    }

    function Ba(pp) {
      pp && !Oa.has(pp) && (Oa.add(pp), Sp.j.setItem(Da(pp), !0))
    }
    var Ia = gp(4253),
      la = gp(4260);

    function ba(pp) {
      let {
        show: op,
        onClose: gp,
        opener: Zp
      } = pp;
      const {
        lobbyName: zp,
        shownLobbyName: Op
      } = (0, ep.i)("connectedGame");
      return (0, Tp.useEffect)((() => {
        op && (0, WZ.reportAnalyticsClick)({
          id: "world_social.open",
          value: Zp
        })
      }), [op]), (0, Ip.jsx)(RT.c, {
        show: op && null !== zp,
        close: gp,
        togglePointerLock: !1,
        className: "WorldSocialBackgroundScreen",
        globallyUniqueKey: "WorldSocialPopup",
        doGameplayStartStopOnShow: !0,
        ignorePressesAsShown: "icon" !== Zp,
        children: op && null !== zp && (0, Ip.jsx)(ja, {
          lobbyName: zp,
          worldCode: null !== Op && void 0 !== Op ? Op : zp,
          onClose: gp
        }, zp)
      })
    }

    function ja(pp) {
      var op;
      let {
        lobbyName: gp,
        worldCode: Zp,
        onClose: zp
      } = pp;
      const {
        t: Op
      } = (0, Rp.D)(), Dp = (0, Tp.useRef)(null), {
        settings: ap,
        loading: Bp,
        answered: lp,
        change: bp,
        retry: jp
      } = (0, YD.k)(gp), qp = (0, YO.m)(), Cp = (0, ep.i)("players"), ip = (0, ep.i)("hiddenPlayerNames"), [Up, dp] = (0, Tp.useState)([]), [Vp, vp] = (0, Tp.useState)([]), [Sp, Fp] = (0, Tp.useState)(!1), Ap = (0, Ia.e)(), yp = (0, Tp.useMemo)((() => {
        var pp, op;
        const gp = null === Cp.localId ? null : null !== (pp = null === (op = Cp.byId[Cp.localId]) || void 0 === op ? void 0 : op.name) && void 0 !== pp ? pp : null;
        return Cp.ids.flatMap((pp => {
          const op = Cp.byId[pp];
          return null !== op && void 0 !== op && op.name && op.name !== gp ? [{
            name: op.name,
            cosmetics: op.cosmetics,
            ranks: op.ranks
          }] : []
        }))
      }), [Cp]), sp = (0, Tp.useMemo)((() => (0, xD.i)(qp.friends, gp, yp.map((pp => pp.name)))), [qp.friends, gp, yp]), Jp = bg.featureFlags.canSeeRealPlayerNames ? yp.filter((pp => null === (0, uD.b)(pp.name, ip))) : [], Lp = null !== ap && void 0 !== ap && ap.canManage ? ap : null, kp = null !== Lp, Mp = null !== (op = null === ap || void 0 === ap ? void 0 : ap.visibility) && void 0 !== op ? op : null, np = "whitelist" === (null === Lp || void 0 === Lp ? void 0 : Lp.visibility), Xp = "private" === Mp || "whitelist" === Mp && !kp, {
        userContext: mp
      } = (0, rp.d)();
      (0, Tp.useEffect)((() => {
        kp && za(gp, mp.getPersonalWorldLobbyName()) && Ba(mp.whamm)
      }), [kp, gp, mp]);
      const Gp = Xp ? Op("whitelist" === Mp ? "socialBar:inviteWorldManagersOnly" : kp ? "worldSocial:privateLinkRow" : "socialBar:inviteWorldPrivate") : null,
        wp = null === Gp;
      (0, Tp.useEffect)((() => Xp ? void 0 : xO.i.quietFriendAdded()), [Xp]), (0, Tp.useEffect)((() => xO.i.quietFriendRequests()), []);
      const Pp = (0, Tp.useRef)(!1);
      (0, Tp.useEffect)((() => {
        const pp = Dp.current,
          op = !Pp.current;
        Pp.current = !0;
        const gp = null === document.activeElement || document.activeElement === document.body;
        null !== pp && void 0 !== pp && pp.contains(document.activeElement) || !op && !gp || (0, Mg.g)() || null === pp || void 0 === pp || pp.focus({
          preventScroll: !0
        })
      }), [wp]), (0, Tp.useEffect)((() => {
        const pp = pp => {
          "Escape" !== pp.key || null !== document.activeElement && document.activeElement !== document.body || zp()
        };
        return document.addEventListener("keydown", pp), () => {
          document.removeEventListener("keydown", pp)
        }
      }), [zp]);
      const Hp = null === ap && !lp,
        Yp = (Bp || qp.loading) && 0 === qp.friends.length,
        xp = qp.friends.flatMap((pp => pp.name ? [pp.name] : [])),
        Qp = Up.filter((pp => !(0, xD.m)(xp, pp))),
        Ep = sp.length + 3,
        hp = Qp.length + Ep,
        tp = Sp ? qp.requests : qp.requests.slice(0, 1),
        fp = async function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          for (const gp of (0, xD.p)(pp, mD.B)) {
            if (!await bp({
                whitelistAdd: gp
              }, (pp => (0, xD.u)(pp, gp, !0)), {
                quiet: op
              })) return !1
          }
          return !0
        }, Kp = pp => {
          if (np && Lp) return {
            on: (0, xD.m)(Lp.whitelist, pp),
            onChange: op => {
              (0, WZ.reportAnalyticsClick)({
                id: "world_social.whitelist_toggle",
                value: op ? "on" : "off"
              }), bp(op ? {
                whitelistAdd: [pp]
              } : {
                whitelistRemove: pp
              }, (gp => (0, xD.u)(gp, [pp], op)))
            }
          }
        }, Np = async (pp, op) => {
          (0, WZ.reportAnalyticsClick)({
            id: "world_social.add_friend",
            value: op
          });
          const gp = await (0, PD.h)(pp, "world_social");
          return (0, PD.c)(gp, pp, {
            announceSent: !1
          }), "failed" !== gp.kind && ("sent" === gp.kind && dp((op => (0, xD.m)(op, pp) ? op : [...op, pp])), np && await fp([pp]), !0)
        };
      return (0, Ip.jsxs)(AT.b, {
        level: 3,
        surface: "panel",
        ref: Dp,
        className: "WorldSocialPopup AnimFadeInScaleUp",
        tabIndex: -1,
        onKeyDown: pp => {
          pp.target === pp.currentTarget && " " === pp.key && pp.preventDefault()
        },
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "WorldSocialTitle",
        children: [(0, Ip.jsxs)("div", {
          className: "WorldSocialHeader",
          children: [(0, Ip.jsx)("h2", {
            id: "WorldSocialTitle",
            className: "WorldSocialTitle SmallTextBold",
            children: Op("worldSocial:title")
          }), (0, Ip.jsx)(sT.i, {
            className: "WorldSocialClose",
            onClick: zp
          })]
        }), Hp && (0, Ip.jsx)("div", {
          className: "WorldSocialLoading",
          children: (0, Ip.jsx)(AD.d, {})
        }), !Hp && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)(QD.c, {
            worldCode: Zp,
            message: Gp,
            discordInvite: (0, WT.isDiscordClient)()
          }), null === ap && !Bp && (0, Ip.jsx)("button", {
            type: "button",
            className: "WorldSocialLoadFailed",
            onClick: jp,
            children: Op("worldSocial:loadFailed")
          }), kp && null !== Mp && (0, Ip.jsx)(ED.c, {
            visibility: Mp,
            onPick: pp => {
              (async pp => {
                if (pp === Mp) return;
                (0, WZ.reportAnalyticsClick)({
                  id: "world_social.set_mode",
                  value: pp
                });
                const op = [...KD.i.getRecentlyInvited(gp), ...Vp],
                  Zp = "whitelist" === pp && ap ? (0, xD.e)(sp, op, ap.whitelist) : [];
                await bp({
                  setVisibility: pp
                }, (op => ({
                  ...op,
                  visibility: pp
                }))) && await fp(Zp)
              })(pp)
            }
          }), qp.requests.length > 0 && (0, Ip.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Ip.jsx)(GD.f, {
              label: (0, Ip.jsxs)(Ip.Fragment, {
                children: [(0, Ip.jsx)(cp.e, {
                  name: HD.f
                }), " ", Op("socialBar:requests")]
              }),
              meta: (0, Ip.jsxs)(Ip.Fragment, {
                children: [qp.requests.length, qp.requests.length === cD.s && (0, Ip.jsx)("span", {
                  className: "SocialSectionTitleLimit",
                  children: Op("socialBar:limitReached")
                }), !Sp && qp.requests.length > 1 && (0, Ip.jsx)("button", {
                  type: "button",
                  className: "WorldSocialMoreRequests",
                  onClick: () => {
                    Fp(!0)
                  },
                  children: Op("worldSocial:moreRequests", {
                    count: qp.requests.length - 1
                  })
                })]
              })
            }), (0, Ip.jsx)("div", {
              className: "PlayerRows",
              children: tp.map(((pp, op) => (0, Ip.jsx)(hD.h, {
                zIndex: tp.length - op,
                player: pp,
                actions: (0, Ip.jsxs)(Ip.Fragment, {
                  children: [(0, Ip.jsx)(Wp.d, {
                    tooltipInner: (0, Ip.jsx)(Ip.Fragment, {
                      children: Op("general:accept")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Ip.jsx)(sT.d, {
                      className: "FriendRequestButton",
                      ariaLabel: `${Op("general:accept")} ${pp.name}`,
                      analyticsClick: {
                        id: "social.accept_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, PD.e)(pp.name, !0, {
                          source: "world_social"
                        })
                      },
                      children: (0, Ip.jsx)(cp.e, {
                        name: "check"
                      })
                    })
                  }), (0, Ip.jsx)(Wp.d, {
                    tooltipInner: (0, Ip.jsx)(Ip.Fragment, {
                      children: Op("general:decline")
                    }),
                    delayShow: 0,
                    hoverOnly: !0,
                    children: (0, Ip.jsx)(sT.f, {
                      className: "FriendRequestButton",
                      ariaLabel: `${Op("general:decline")} ${pp.name}`,
                      analyticsClick: {
                        id: "social.decline_friend_request",
                        value: "world_social"
                      },
                      onClick: () => {
                        (0, PD.e)(pp.name, !1, {
                          source: "world_social"
                        })
                      },
                      children: (0, Ip.jsx)(cp.e, {
                        name: "xmark"
                      })
                    })
                  })]
                })
              }, `incoming:${pp.name}`)))
            })]
          }), (0, Ip.jsxs)("div", {
            className: "WorldSocialSection",
            children: [(0, Ip.jsx)(GD.f, {
              label: (0, Ip.jsxs)(Ip.Fragment, {
                children: [(0, Ip.jsx)(cp.e, {
                  name: HD.b
                }), " ", Op("socialBar:friends")]
              }),
              meta: qp.loaded && !Xp ? qp.friends.length : void 0
            }), (0, Ip.jsx)(fD.b, {
              label: Op("socialBar:sendRequest"),
              icon: "user-plus",
              placeholder: Op("worldSocial:addFriendPlaceholder"),
              onSubmit: async pp => await Np(pp, "field") ? {
                ok: !0
              } : {
                ok: !1,
                error: null
              }
            }), Yp && (0, Ip.jsx)("div", {
              className: "WorldSocialLoading",
              children: (0, Ip.jsx)(AD.d, {})
            }), !Yp && (0, Ip.jsxs)(Ip.Fragment, {
              children: [(0, Ip.jsxs)("div", {
                className: "PlayerRows",
                children: [Qp.map(((pp, op) => (0, Ip.jsx)(hD.h, {
                  zIndex: hp - op,
                  player: (0, hD.k)(pp, null),
                  status: Op("worldSocial:requestSent"),
                  Ll: Kp(pp)
                }, `request:${pp}`))), !Xp && sp.map(((pp, op) => (0, Ip.jsx)(hD.d, {
                  zIndex: Ep - op,
                  row: pp,
                  Ll: Kp(pp.friend.name),
                  canInvite: (0, xD.d)(ap) && "here" !== pp.place,
                  invited: Vp.includes(pp.friend.name),
                  onInvite: () => {
                    (async pp => {
                      (0, WZ.reportAnalyticsClick)({
                        id: "world_social.invite",
                        value: "friend"
                      });
                      const op = () => {
                        vp((op => op.filter((op => op !== pp))))
                      };
                      vp((op => [...op, pp]));
                      const Zp = (0, xD.r)(ap, pp);
                      if ("none" !== Zp) {
                        const gp = fp([pp], "quiet" === Zp);
                        if ("required" === Zp && !await gp) return void op()
                      }
                      await (0, wD.t)(pp, "game", {
                        announceSent: !1,
                        source: "world_social"
                      }) ? (KD.i.record(gp, pp), setTimeout(op, WD.D)) : op()
                    })(pp.friend.name)
                  }
                }, pp.friend.name))), qp.loaded && 0 === qp.friends.length && (0, Ip.jsx)(eD, {
                  playersHere: Jp,
                  exclude: Up,
                  Qy: pp => Np(pp, "suggestion")
                })]
              }), np && qp.loaded && 0 === qp.friends.length && 0 === Qp.length && (0, Ip.jsx)("div", {
                className: "WorldSocialEmpty",
                children: Op("worldSocial:whitelistNoFriends")
              })]
            })]
          })]
        }), Ap && (0, Ip.jsxs)(sT.Y, {
          className: "WorldSocialManageLobby SmallTextLight",
          onClick: () => {
            (0, la.i)({
              page: "players",
              source: "invite_popup"
            }), zp()
          },
          children: [(0, Ip.jsx)(cp.e, {
            name: "users-gear"
          }), " ", Op("lobbyManageEntry:manageLobby")]
        })]
      })
    }
    var qa = gp(4289);

    function Ca(pp) {
      let {
        show: op,
        onClose: gp,
        option: Zp
      } = pp;
      const zp = (0, ep.h)("connectedGame", (pp => (0, qa.b)(pp) ? pp.lobbyName : null));
      return function(pp) {
        const {
          gameEntrySource: op,
          loadingOverlayVisible: gp
        } = (0, Vp.m)(["gameEntrySource", "loadingOverlayVisible"]), {
          userContext: Zp
        } = (0, rp.d)(), zp = (0, ep.i)("localPlayerAlive"), Op = (0, ep.h)("players", (pp => null !== pp.localId && void 0 !== pp.byId[pp.localId])), Dp = (0, ip.k)(), ap = (0, Tp.useRef)(null), Bp = (0, Tp.useRef)(null), Ip = "worldCreation" === op, lp = Zp.whamm, bp = Zp.getPersonalWorldLobbyName();
        (0, Tp.useEffect)((() => {
          var op;
          null !== pp && (null === (op = Bp.current) || void 0 === op ? void 0 : op.lobbyName) !== pp && null !== da(pp, Ip, lp, bp) && (Bp.current = (0, YD.h)(pp))
        }), [Ip, pp, lp, bp]), (0, Tp.useEffect)((() => {
          if (null !== pp && (!gp && zp && Op)) return Dp.whenShown((() => {
            var op;
            const gp = ap.current === pp ? null : da(pp, Ip, lp, bp);
            if (null === gp) return;
            const Zp = (null === (op = Bp.current) || void 0 === op ? void 0 : op.lobbyName) === pp ? Bp.current : (0, YD.h)(pp);
            Bp.current = null, ap.current = pp,
              function(pp, op, gp, Zp) {
                const {
                  lobbyName: Tp
                } = pp, zp = () => {
                  ! function(pp, op) {
                    if (!Fa()) return void op(!0);
                    const gp = performance.now() + Sa;
                    let Zp = 0;
                    const Tp = () => {
                      Zp = Fa() ? 0 : Zp + 1, Zp >= 2 ? op(!0) : !Ra(pp) || performance.now() > gp ? op(!1) : setTimeout(Tp, va)
                    };
                    setTimeout(Tp, va)
                  }(Tp, (zp => {
                    var Op;
                    Zp();
                    const Dp = "auto_existing" === op && aa(gp);
                    zp && Ra(Tp) && !Ua(Tp) && !Dp && (Va(pp) ? ra(Tp) : (ra(Tp), Ba(gp), function(pp) {
                      const op = pD.c.world_social_popup_v1;
                      return (0, pD.l)("world_social_popup_v1"), (0, WZ.reportAnalyticsClick)({
                        id: "world_social.auto_open",
                        value: `${op}:${(0,oa.d)()}:${pp}`
                      }), (0, pa.flushClientAnalyticsEvents)(), "auto_open" === op
                    }(op) && ((0, YD.e)(pp), jo.b.toggleDialog("inviteLink", op), "inviteLink" !== (null === (Op = jo.b.topDialog()) || void 0 === Op ? void 0 : Op.menu) && console.warn("World social popup: the auto-open asked for it, but it didn't open"))))
                  }))
                };
                if ("auto" === op && !Va(pp)) return void zp();
                pp.response.then((pp => {
                  if (!("error" in pp)) return pp.settings.canManage ? void zp() : (ra(Tp), void Zp());
                  Zp()
                }))
              }(Zp, gp, lp, (() => {
                ap.current === pp && (ap.current = null)
              }))
          }))
        }), [Dp, Ip, gp, pp, zp, Op, lp, bp])
      }(zp), (0, Tp.useEffect)((() => {
        op && null !== zp && ra(zp)
      }), [op, zp]), null !== zp ? (0, Ip.jsx)(ba, {
        show: op,
        onClose: gp,
        opener: Ta(Zp) ? Zp : "icon"
      }) : (0, Ip.jsx)(XD.e, {
        show: op,
        onClose: gp
      })
    }
    const ia = new Set;

    function Ua(pp) {
      return ia.has(pp) || !!Sp.n.getItem(`worldSocialShown:${pp}`)
    }

    function ra(pp) {
      ia.add(pp), Sp.n.setItem(`worldSocialShown:${pp}`, !0)
    }

    function da(pp, op, gp, Zp) {
      return Ua(pp) ? null : function(pp) {
        let {
          justMade: op,
          playerId: gp,
          lobbyName: Zp,
          personalWorld: Tp
        } = pp;
        return op ? "auto" : !aa(gp) && za(Zp, Tp) ? "auto_existing" : null
      }({
        justMade: op,
        playerId: gp,
        lobbyName: pp,
        personalWorld: Zp
      })
    }

    function Va(pp) {
      let {
        answer: op
      } = pp;
      return null !== op && "settings" in op && !op.settings.canManage
    }
    const va = 500,
      Sa = 3e4;

    function Ra(pp) {
      return "inGame" === Vp.b.get("gameState") && qp.gameBridge.latest("connectedGame").lobbyName === pp
    }

    function Fa() {
      return (0, Mg.g)() || Vp.b.get("loadingOverlayVisible") || (0, qg.r)()
    }
    var Aa = gp(40725),
      ya = gp(5936),
      sa = gp(2573),
      Ja = gp(5932);

    function La(pp, op, gp) {
      return Ja.c.overridesTexture(pp) ? Ja.c.getTexture(pp, op).url : gp
    }
    var ka = gp(13178);
    const Ma = (pp, op) => {
        (0, Tp.useEffect)((() => {
          setTimeout((() => {
            pp && pp.current && pp.current.focus()
          }), 1)
        }), [op])
      },
      na = (0, Tp.memo)((function(pp) {
        let {
          isInputActive: op,
          onClose: gp,
          onChange: Zp,
          textAreaRef: Tp,
          fontSize: zp,
          lineHeight: Op,
          currText: Dp
        } = pp;
        return (0, Ip.jsxs)("div", {
          className: "WriteOnBoardWrapper",
          children: [(0, Ip.jsx)("img", {
            src: La("board_full", ya.e.BLOCK, ka),
            alt: "Board",
            className: "WriteOnBoardImg"
          }), (0, Ip.jsx)("textarea", {
            className: "WriteOnBoardTextArea",
            value: Dp,
            ref: Tp,
            style: {
              fontSize: `${zp}rem`,
              lineHeight: `${Op}rem`
            },
            onKeyDown: pp => {
              "Escape" !== pp.key && (pp.stopPropagation(), "Tab" === pp.key && function(pp) {
                pp.preventDefault();
                const op = pp.target,
                  {
                    value: gp
                  } = op;
                let Zp = op.selectionStart,
                  Tp = op.selectionEnd,
                  zp = gp.slice(Zp, Tp);
                if (!zp.includes("\n") && !pp.shiftKey) return void document.execCommand("insertText", !1, "\t");
                for (; Zp > 0 && "\n" !== gp[Zp - 1];) Zp--;
                const Op = "\n" === gp[Tp - 1];
                Op && Tp--;
                zp = gp.slice(Zp, Tp);
                const Dp = zp.split("\n").map((op => pp.shiftKey ? op.replace(/^\t/, "") : "\t" + op)).join("\n");
                if (pp.shiftKey && gp.slice(Zp, Tp) === Dp) return;
                let {
                  selectionStart: ap
                } = op;
                op.setSelectionRange(Zp, Tp), ap > Zp && (!pp.shiftKey || "\t" === zp[0]) && (ap += pp.shiftKey ? -1 : 1);
                Tp = Zp + Dp.length + (Op ? 1 : 0), document.execCommand("insertText", !1, Dp), op.setSelectionRange(ap, Tp)
              }(pp), (0, sa.t)(pp.code) && gp())
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: Zp
          })]
        })
      }));

    function Xa(pp) {
      return 1.3 * pp
    }
    const ma = (0, Tp.memo)((function(pp) {
        let {
          show: op,
          onOpen: gp,
          onClose: Zp
        } = pp;
        const [zp, Op] = (0, Tp.useState)(null), [Dp, ap] = (0, Tp.useState)(""), [Bp, lp] = (0, Tp.useState)(0), [bp, jp] = (0, Tp.useState)(null), [Cp, ip] = (0, Tp.useState)({
          text: "",
          textSize: 0
        }), Up = (pp, op) => bp ? (0, Aa.i)(pp, op, bp.width, bp.height) : (0, Aa.e)(pp, op), rp = pp => {
          ap(Up(Dp, pp)), lp(pp), Sp.j.setItem("lastBoardTextSize", pp)
        }, dp = () => {
          Zp(), bp && Dp === Cp.text && Bp === Cp.textSize || qp.gameBridge.send("writeOnBoard", {
            pos: zp,
            text: Dp,
            nD: (0, Aa.l)(Cp.text),
            textSize: Bp
          })
        };
        (0, ep.d)("boardEditRequested", (pp => {
          var Tp, zp;
          if (!bg.featureFlags.canSeePlayerWrittenText) return;
          if (null === pp) return Op(null), void(op && Zp());
          const {
            pos: Dp,
            noticeboardSpan: Bp,
            text: Ip
          } = pp;
          Op(Dp), jp(Bp), ap(Ip);
          const bp = null !== (Tp = null !== (zp = pp.textSize) && void 0 !== zp ? zp : Sp.j.getItem("lastBoardTextSize")) && void 0 !== Tp ? Tp : 0;
          lp(bp), ip({
            text: Ip,
            textSize: bp
          }), Sp.j.setItem("lastBoardTextSize", bp), gp()
        }));
        const Vp = (0, Tp.useRef)(null);
        Ma(Vp, op), (0, Cg.w)(Vp, {
          kind: "sign",
          submit: dp
        });
        const vp = function(pp, op) {
            const gp = Aa.c[pp];
            if (!op) return gp.uiFontSize;
            const {
              numLines: Zp,
              charsPerLine: Tp
            } = (0, Aa.s)(op.width, op.height, pp);
            return gp.uiFontSize * Math.min(gp.charsPerLine / Tp, gp.numLines / Zp)
          }(Bp, bp),
          Rp = Xa(vp);
        return (0, Ip.jsxs)(RT.c, {
          className: "WriteOnBoardBg",
          close: dp,
          escDoesExit: !0,
          show: op,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Ip.jsx)(na, {
            isInputActive: () => op,
            onClose: dp,
            onChange: pp => {
              ap(Up(pp.target.value, Bp))
            },
            textAreaRef: Vp,
            fontSize: vp,
            lineHeight: Rp,
            currText: Dp
          }), (0, Ip.jsx)("div", {
            className: "WriteOnBoardTextSizeHeader SmallTextBold",
            children: "Text Size"
          }), (0, Ip.jsxs)("div", {
            className: "WriteOnBoardTextSizeButtons",
            children: [(0, Ip.jsx)(sT.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                rp(0)
              },
              disabled: 0 === Bp,
              children: "Small"
            }), (0, Ip.jsx)(sT.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                rp(1)
              },
              disabled: 1 === Bp,
              children: "Medium"
            }), (0, Ip.jsx)(sT.d, {
              className: "WriteOnBoardTextSizeButton",
              onClick: () => {
                rp(2)
              },
              disabled: 2 === Bp,
              children: "Large"
            })]
          })]
        })
      })),
      Wa = (0, Tp.memo)((function(pp) {
        let {
          show: op,
          onOpen: gp,
          onClose: Zp
        } = pp;
        const [zp, Op] = (0, Tp.useState)(""), Dp = () => {
          Zp(), qp.gameBridge.send("writeNameTag", zp)
        };
        (0, ap.f)("EditNameTag", (pp => {
          bg.featureFlags.canSeePlayerWrittenText && null !== pp && (Op(pp), gp())
        }));
        const Bp = (0, Tp.useRef)(null);
        Ma(Bp, op), (0, Cg.w)(Bp, {
          kind: "nameTag",
          submit: Dp
        });
        const lp = Aa.B.nameTag.uiFontSize,
          bp = Xa(lp);
        return (0, Ip.jsxs)(RT.c, {
          className: "WriteOnBoardBg",
          close: Dp,
          escDoesExit: !0,
          show: op,
          togglePointerLock: !1,
          globallyUniqueKey: "WriteOnSignComp",
          children: [(0, Ip.jsx)("div", {
            className: "NameTagTrim",
            children: (0, Ip.jsx)(na, {
              isInputActive: () => op,
              onClose: Dp,
              onChange: pp => {
                const op = pp.target.value.replaceAll("\n", "");
                Op((0, Aa.k)(op, "nameTag"))
              },
              textAreaRef: Bp,
              fontSize: lp,
              lineHeight: bp,
              currText: zp
            })
          }), (0, Ip.jsx)(sT.d, {
            onClick: Dp,
            className: "WriteOnNameTagCloseButton",
            children: "Finish"
          })]
        })
      }));
    var ca = gp(812),
      Ga = gp(21184);

    function wa(pp, op, gp, Zp, Tp) {
      const zp = (0, ca.R)(pp);
      return zp[op] = gp, {
        pages: zp,
        title: Zp,
        published: Tp
      }
    }
    class Pa {
      constructor(pp) {
        this.read = pp, this.sentKey = null, this.sentSinceOpen = !1, this.sentAt = -1 / 0, this.timer = null, this.opening = !1
      }
      opened(pp) {
        this.clearTimer(), this.sentKey = JSON.stringify(pp), this.sentSinceOpen = !1, this.opening = !0
      }
      resumed() {
        this.sentSinceOpen && (this.sentKey = null)
      }
      rendered() {
        this.opening = !1
      }
      save(pp) {
        const op = this.sentAt + 600 - Date.now();
        op <= 0 ? this.sendIfChanged(pp) : (this.clearTimer(), this.timer = setTimeout((() => {
          this.timer = null, this.sendIfChanged(this.read())
        }), op))
      }
      saveNow() {
        this.sendIfChanged(this.read())
      }
      sendIfChanged(pp) {
        this.clearTimer();
        const op = JSON.stringify(pp);
        this.opening || op === this.sentKey || (this.sentKey = op, this.sentSinceOpen = !0, this.sentAt = Date.now(), qp.gameBridge.send("writeBook", pp))
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    const Ha = (0, Tp.memo)((function(pp) {
      let {
        show: op,
        onOpen: gp,
        onClose: Zp
      } = pp;
      const [zp, Op] = (0, Tp.useState)(""), [Dp, Bp] = (0, Tp.useState)(0), [lp, bp] = (0, Tp.useState)(!1), [jp, qp] = (0, Tp.useState)((0, ca.R)([])), [Cp, ip] = (0, Tp.useState)("Title"), [Up, rp] = (0, Tp.useState)(!0), dp = () => wa(jp, Dp, zp, Cp, !Up), Vp = (0, Tp.useRef)(dp), [vp] = (0, Tp.useState)((() => new Pa((() => Vp.current()))));
      (0, Tp.useLayoutEffect)((() => {
        Vp.current = dp, vp.rendered()
      })), (0, Tp.useEffect)((() => {
        if (!op) return;
        const pp = () => {
            "hidden" === document.visibilityState && vp.saveNow()
          },
          gp = () => {
            vp.saveNow()
          };
        return document.addEventListener("visibilitychange", pp), window.addEventListener("pagehide", gp), () => {
          document.removeEventListener("visibilitychange", pp), window.removeEventListener("pagehide", gp), vp.saveNow()
        }
      }), [op, vp]);
      (0, ap.f)("gameConnectionResumed", (() => {
        vp.resumed()
      })), (0, ap.f)("EditBook", (pp => {
        let {
          pages: op,
          title: Zp,
          isPublished: Tp
        } = pp;
        var zp, Dp;
        bg.featureFlags.canSeePlayerWrittenText && (null !== op ? (vp.opened(wa(op, 0, null !== (zp = op[0]) && void 0 !== zp ? zp : "", Zp, Tp)), qp(op), Op(null !== (Dp = op[0]) && void 0 !== Dp ? Dp : ""), ip(Zp), Bp(0), bp(!1), rp(!Tp), gp()) : qp((0, ca.R)([])))
      }));
      const Sp = (0, Tp.useRef)(null),
        Rp = (0, Tp.useRef)(null);
      Ma(Sp, op), (0, Cg.w)(Sp, {
        kind: "book"
      }), (0, Cg.w)(Rp, {
        kind: "gB"
      });
      const Fp = Aa.B.book.uiFontSize,
        Ap = Xa(Fp),
        yp = pp => {
          lp && (jp[Dp] = zp, bp(!1)), Op(jp[pp]), Bp(pp)
        };
      return (0, Ip.jsxs)(RT.c, {
        className: "WriteOnBoardBg",
        close: () => {
          vp.saveNow(), Zp()
        },
        escDoesExit: !0,
        show: op,
        togglePointerLock: !1,
        globallyUniqueKey: "WriteOnBookComp",
        children: [(0, Ip.jsxs)("div", {
          className: "WriteOnBookWrapper",
          children: [(0, Ip.jsx)("textarea", {
            className: "BookTitleTextArea SmallTextLight",
            value: Cp,
            ref: Rp,
            style: {
              fontSize: "2.5rem",
              lineHeight: `${Ap}rem`
            },
            onKeyDown: pp => {
              Up && pp.stopPropagation()
            },
            spellCheck: "false",
            autoComplete: "off",
            onChange: pp => {
              let op = pp.target.value;
              op = (0, Aa.k)(op, "gB"), ip(op)
            },
            readOnly: !Up
          }), (0, Ip.jsx)("img", {
            src: La("book_page", ya.e.ITEM, Ga),
            alt: "book_page",
            className: "WriteOnBookPageImg"
          }), (0, Ip.jsx)("div", {
            className: "BookTextAreaPadding",
            children: (0, Ip.jsx)("textarea", {
              className: "WriteOnBookPageTextArea",
              value: zp,
              ref: Sp,
              style: {
                fontSize: `${Fp}rem`,
                lineHeight: `${Ap}rem`
              },
              onKeyDown: pp => {
                Up && pp.stopPropagation()
              },
              spellCheck: "false",
              autoComplete: "off",
              onChange: pp => {
                const op = pp.target.value;
                Op((0, Aa.k)(op, "book")), bp(!0)
              },
              readOnly: !Up
            })
          })]
        }), (0, Ip.jsxs)("div", {
          className: "BookNavigationWrapper",
          children: [(0, Ip.jsx)(sT.d, {
            disabled: 0 === Dp,
            onClick: () => {
              yp(Dp - 1)
            },
            className: "BookNavButton",
            children: "<"
          }), (0, Ip.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Ip.jsx)(sT.d, {
            disabled: 9 === Dp,
            onClick: () => {
              yp(Dp + 1)
            },
            className: "BookNavButton",
            children: ">"
          }), (0, Ip.jsx)("div", {
            style: {
              width: "2rem"
            }
          }), (0, Ip.jsx)(sT.d, {
            onClick: () => {
              rp(!Up), vp.save({
                ...dp(),
                published: Up
              })
            },
            className: "BookNavButton",
            children: Up ? "Publish" : "Edit"
          })]
        })]
      })
    }));
    var ua = gp(4281),
      Ya = gp(11609);

    function xa(pp) {
      let {
        show: op,
        buttons: gp
      } = pp;
      const {
        t: Zp
      } = (0, Rp.D)(), zp = (0, Tp.useRef)(null);
      return (0, Tp.useEffect)((() => {
        var pp, gp;
        const Zp = op ? (0, ua.B)() : null;
        if (!Zp || !(0, Np.j)()) return;
        const Tp = (0, ua.k)().findIndex((pp => pp.id === Zp));
        (0, Ya.m)(null !== (pp = null === (gp = zp.current) || void 0 === gp ? void 0 : gp.children[Tp]) && void 0 !== pp ? pp : null)
      }), [op]), 0 === gp.length ? null : (0, Ip.jsx)("div", {
        ref: zp,
        className: "ClientGameInventoryButtons",
        onPointerDown: pp => {
          pp.stopPropagation()
        },
        onPointerUp: pp => {
          pp.stopPropagation()
        },
        children: gp.map((pp => {
          const op = Zp(pp.labelKey);
          return (0, Ip.jsxs)(sT.m, {
            className: pp.className,
            disabled: pp.disabled,
            onClick: () => {
              (0, ua.r)(pp)
            },
            ariaLabel: pp.iconOnly ? op : void 0,
            title: pp.iconOnly ? op : void 0,
            children: [pp.icon && (0, Ip.jsxs)("div", {
              className: "ClientGameInventoryButtonIcon",
              children: ["item" === pp.icon.kind && (0, Ip.jsx)(Xp.b, {
                itemName: pp.icon.name,
                amount: 0
              }), "image" === pp.icon.kind && (0, Ip.jsx)("img", {
                src: pp.icon.src,
                alt: "",
                draggable: !1
              }), "icon" === pp.icon.kind && (0, Ip.jsx)(cp.e, {
                name: pp.icon.name
              })]
            }), !pp.iconOnly && op]
          }, pp.id)
        }))
      })
    }
    var Qa = gp(38522),
      Ea = gp(37630),
      ha = gp(1833);
    let ta = null;
    window.setShowInventoryAdsOverride = pp => {
      ta = pp
    };
    const ea = 24e4;

    function fa(pp) {
      var op;
      let {
        draggedInfo: {
          name: gp,
          attributes: Zp,
          amount: Tp
        },
        toAddRef: zp
      } = pp;
      return (0, Ip.jsx)("div", {
        className: "DraggedInvenItem",
        ref: zp,
        children: (0, Ip.jsx)(Xp.b, {
          itemName: gp,
          amount: Tp,
          enchantmentTier: null === Zp || void 0 === Zp || null === (op = Zp.customAttributes) || void 0 === op ? void 0 : op.enchantmentTier,
          bar: (0, tp.i)(Zp)
        })
      })
    }

    function Ka(pp) {
      let {
        className: op = "",
        displayInfo: gp,
        domRef: Zp
      } = pp;
      return (0, Ip.jsxs)(AT.b, {
        level: 2,
        surface: "page",
        className: `InvenHoveredItemInfo SmallTextBold ${op}`,
        ref: Zp,
        children: [(0, Ip.jsx)(Bp.d, {
          text: (0, Ep.xb)(gp.name, {
            fontStyle: gp.fontStyle
          })
        }), (0, Ip.jsx)("div", {
          className: "InvenHoveredItemInfoDescription",
          children: (0, Ip.jsx)(Bp.d, {
            text: gp.desc
          })
        })]
      })
    }

    function Na(pp) {
      let {
        info: op,
        draggedInfo: gp
      } = pp;
      const Zp = (0, Tp.useRef)(null);
      return (0, Tp.useLayoutEffect)((() => {
        const pp = Zp.current,
          {
            left: gp,
            top: Tp
          } = function(pp, op, gp, Zp) {
            const Tp = Zp.left * gp.width / 100 + 4,
              zp = gp.width - Zp.right * gp.width / 100 - 4 - op.width,
              Op = Zp.top * gp.height / 100 + 4,
              Dp = gp.height - 4 - op.height;
            return {
              left: Math.max(Tp, Math.min(pp.x - op.width / 2, zp)),
              top: Math.max(Op, Math.min(pp.y - 48 - op.height, Dp))
            }
          }({
            x: op.initTouchX,
            y: op.initTouchY
          }, {
            width: pp.offsetWidth,
            height: pp.offsetHeight
          }, {
            width: window.innerWidth,
            height: window.innerHeight
          }, Vp.b.get("notchSize"));
        pp.style.left = `${gp}px`, pp.style.top = `${Tp}px`
      }), [op]), (0, Ip.jsxs)(AT.b, {
        level: 2,
        surface: "page",
        className: "LongHoldSplitInfoUI SmallTextBold",
        ref: Zp,
        children: [(0, Ip.jsx)("div", {
          className: "LongHoldSplitInfoUIInner",
          style: {
            width: gp.amount / op.maxAmount * 100 + "%"
          }
        }), (0, Ip.jsxs)("div", {
          className: "LongHoldSplitInfoUIText",
          children: [gp.amount, "/", op.maxAmount]
        })]
      })
    }
    var pB = gp(937);
    const oB = (0, Tp.memo)((function(pp) {
      let {
        show: op,
        onOpen: gp,
        onClose: Zp
      } = pp;
      const zp = (0, Tp.useRef)({
          pos: null
        }),
        [Op, Dp] = (0, Tp.useState)([0, 0, 0, 0]),
        {
          userContext: ap
        } = (0, rp.d)();
      (0, ep.d)("ironChestOpenRequested", (pp => {
        let {
          pos: op,
          ownerDbId: Zp,
          cachedPasskey: Tp
        } = pp;
        if (zp.current.pos = op, Zp !== ap.whamm) return null !== Tp ? (Dp(Tp), void Bp(Tp)) : void gp();
        Bp(Op)
      })), (0, ep.d)("localEffectUpdated", (pp => {
        "Thief" === pp && Zp()
      }));
      const Bp = pp => {
        const {
          pos: op
        } = zp.current;
        qp.gameBridge.send("openIronChest", {
          pos: op,
          Ga: pp
        })
      };
      return (0, Ip.jsx)(RT.c, {
        className: "IronChestPasskeyInputScreenOuter",
        close: Zp,
        escDoesExit: !0,
        show: op,
        togglePointerLock: !1,
        globallyUniqueKey: "IronChestPasskeyInputScreen",
        children: (0, Ip.jsx)("div", {
          className: "IronChestPasskeyInputScreen",
          children: (0, Ip.jsx)(gB, {
            Ga: Op,
            onPasskeyUpdated: Dp,
            confirmText: "ironChest:tryUnlock",
            onConfirm: () => {
              Bp(Op)
            }
          })
        })
      })
    }));

    function gB(pp) {
      let {
        className: op = "",
        Ga: gp,
        onPasskeyUpdated: Zp,
        confirmText: Tp,
        onConfirm: zp
      } = pp;
      const {
        t: Op
      } = (0, Rp.D)();
      return (0, Ip.jsxs)("div", {
        className: `${op} IronChestPasskeyInput`,
        children: [(0, Ip.jsx)("div", {
          className: "SmallTextBold IronChestPasskeyInputTitle",
          children: Op("ironChest:passkeyInputTitle")
        }), (0, Ip.jsx)("div", {
          className: "IronChestPasskeyInputRow",
          children: new Array(pB.e.ironChestPasskeyLength).fill(0).map(((pp, op) => (0, Ip.jsx)(ZB, {
            digit: gp[op],
            onPasskeyDigitUpdated: pp => {
              const Tp = [...gp];
              Tp[op] = pp, Zp(Tp)
            }
          }, op)))
        }), (0, Ip.jsx)(sT.m, {
          className: "IronChestPasskeyInputConfirmButton",
          onClick: zp,
          children: Op(Tp)
        })]
      })
    }

    function ZB(pp) {
      let {
        digit: op,
        onPasskeyDigitUpdated: gp
      } = pp;
      return (0, Ip.jsx)("div", {
        className: "IronChestPasskeyDigitInputWrapper",
        children: (0, Ip.jsxs)("div", {
          className: "IronChestPasskeyDigitInput",
          children: [(0, Ip.jsx)(sT.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              gp(Ep.d.mod(op + 1, 10))
            },
            children: (0, Ip.jsx)(cp.e, {
              name: "angle-up"
            })
          }), (0, Ip.jsx)("div", {
            className: "SmallTextBold IronChestPasskeyDigit",
            children: op
          }), (0, Ip.jsx)(sT.m, {
            className: "IronChestPasskeyChangeDigitButton",
            onClick: () => {
              gp(Ep.d.mod(op - 1, 10))
            },
            children: (0, Ip.jsx)(cp.e, {
              name: "angle-down"
            })
          })]
        })
      })
    }

    function TB(pp, op) {
      return function(pp) {
        return "number" === typeof pp && Number.isFinite(pp) && pp > 0
      }(op) ? Math.floor((null !== pp && void 0 !== pp ? pp : 0) / op) : null
    }

    function zB(pp, op, gp) {
      const Zp = TB(pp, op);
      return null === Zp ? 0 : Zp === gp ? 100 : (null !== pp && void 0 !== pp ? pp : 0) % op / op * 100
    }
    var OB = gp(38223),
      DB = gp(41605);

    function aB(pp) {
      let {
        specialItemInfo: op,
        setHovered: gp,
        pointerDown: Zp,
        pointerUp: zp,
        enchantingTablePosition: Op,
        enchantingTableBlockName: Dp
      } = pp;
      const {
        t: ap
      } = (0, Rp.D)(), [Bp, lp] = (0, Tp.useState)(null), [bp, jp] = (0, Tp.useState)(null), Cp = (0, vp.h)("auraPerLevel"), ip = TB((0, ep.i)("aura"), Cp);
      (0, Tp.useEffect)((() => {
        if (!op) return void lp(null);
        let pp = !0;
        return qp.gameBridge.query("enchantingOffer", {
          slot: op.idx,
          name: op.name,
          blockName: Dp
        }).then((gp => {
          var Zp, Tp;
          let {
            perks: zp,
            options: Op
          } = gp;
          if (!pp) return;
          const Dp = {
            isEnchantable: zp.length > 0,
            possibleEnchantments: zp,
            options: Op.map((pp => {
              let {
                level: op,
                odds: gp
              } = pp;
              return {
                level: op,
                possibilities: Object.fromEntries(gp.map(((pp, op) => [`Tier ${op+1}`, pp])))
              }
            })),
            isAlreadyEnchanted: zp.length > 0 && void 0 !== (null === (Zp = op.attributes) || void 0 === Zp || null === (Tp = Zp.customAttributes) || void 0 === Tp ? void 0 : Tp.enchantmentTier)
          };
          lp(Dp), (pp => {
            const op = pp.options.map((pp => Object.entries(pp.possibilities).map((pp => {
              let [op, gp] = pp;
              return {
                str: `${op}: ${gp>0?gp<.01?gp.toPrecision(1):gp.toFixed(2):0}%\n`,
                style: {
                  color: Ep.ob[op]
                }
              }
            }))));
            jp(op)
          })(Dp)
        })), () => {
          pp = !1
        }
      }), [op, Op, Dp]);
      const Up = [];
      for (let Tp = 0; Tp < DB.e; Tp++) {
        const pp = null === Bp || void 0 === Bp ? void 0 : Bp.options[Tp],
          Zp = !pp || null === ip || pp.level > ip;
        Up.push((0, Ip.jsx)(sT.d, {
          className: "EnchantmentButton",
          onPointerEnter: pp ? pp => null === gp || void 0 === gp ? void 0 : gp()(!0, {
            name: "",
            desc: bp[Tp]
          }, pp) : void 0,
          onPointerLeave: pp ? () => null === gp || void 0 === gp ? void 0 : gp()(!1) : void 0,
          onClick: Zp ? void 0 : () => {
            qp.gameBridge.send("enchantItem", {
              slot: op.idx,
              level: pp.level,
              tablePos: Op
            }), lp(null)
          },
          disabled: Zp,
          children: pp ? (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsxs)("h1", {
              className: "EnchantmentLevels",
              children: [(0, Ip.jsxs)("span", {
                className: "EnchantmentLevelsCost",
                children: [ap("enchantments:cost"), ": "]
              }), " ", ap("enchantments:levels", {
                level: pp.level
              })]
            }), (0, Ip.jsxs)("div", {
              className: "EnchantmentPossibilities",
              children: [(0, Ip.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Ip.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: ap("enchantments:tier")
                }), Object.entries(pp.possibilities).map((pp => {
                  let [op, gp] = pp;
                  return 0 === gp ? null : (0, Ip.jsx)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Ep.ob[op]
                    },
                    children: op
                  }, op)
                }))]
              }), (0, Ip.jsxs)("div", {
                className: "EnchantmentPossibilitiesRow",
                children: [(0, Ip.jsx)("span", {
                  className: "EnchantmentPossibilitiesTitle",
                  children: ap("enchantments:odds")
                }), Object.entries(pp.possibilities).map((pp => {
                  let [op, gp] = pp;
                  return 0 === gp ? null : (0, Ip.jsxs)("span", {
                    className: "EnchantmentPossibilitiesValue",
                    style: {
                      color: Ep.ob[op]
                    },
                    children: [gp > 0 && gp < .1 ? "<0.1" : gp.toFixed(0 < gp && gp < .95 ? 1 : 0), "%"]
                  }, op)
                }))]
              })]
            })]
          }) : !1 === (null === Bp || void 0 === Bp ? void 0 : Bp.isEnchantable) ? (0, Ip.jsx)("h1", {
            className: "EnchantmentLevels",
            children: ap("enchantments:notEnchantable")
          }) : (0, Ip.jsx)("h1", {
            className: "EnchantmentLevels",
            children: ap("enchantments:enterItem")
          })
        }, Tp))
      }
      return (0, Ip.jsxs)("div", {
        className: "EnchantingTable",
        children: [(0, Ip.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Dp
        }), (0, Ip.jsxs)("div", {
          className: "EnchantingTableBody",
          children: [(0, Ip.jsxs)("div", {
            className: "EnchantingTableLeft",
            children: [(0, Ip.jsx)(Zo, {
              idx: fp,
              setHovered: pp => {
                null === gp || void 0 === gp || gp(fp)(pp)
              },
              pointerDown: Zp,
              pointerUp: zp,
              draggedInfo: null,
              specialItemInfo: op,
              variation: "Enchanting Table"
            }), Bp && Bp.possibleEnchantments.length > 0 && (0, Ip.jsxs)("div", {
              className: "PossibleEnchantments",
              children: [(0, Ip.jsx)("h2", {
                children: "Possible Perks:"
              }), Bp.possibleEnchantments.map((pp => (0, Ip.jsxs)(Tp.Fragment, {
                children: [(0, Ip.jsxs)("div", {
                  className: "PossibleEnchantmentName",
                  children: [(0, Ip.jsx)("div", {
                    className: "PossibleEnchantmentIcon",
                    children: (0, Ip.jsx)(Xp.b, {
                      itemName: `${pp} Enchantment`,
                      amount: 1
                    })
                  }), (0, Ip.jsx)("div", {
                    className: "PossibleEnchantmentNameText",
                    children: pp
                  })]
                }), (0, Ip.jsx)("div", {
                  className: "PossibleEnchantmentDescription",
                  children: ap((0, OB.g)(pp).translationKey)
                })]
              }, pp)))]
            })]
          }), (0, Ip.jsxs)("div", {
            className: "EnchantmentOptions",
            children: [Bp && Bp.isAlreadyEnchanted && (0, Ip.jsx)(AT.b, {
              level: 2,
              className: "AlreadyEnchantedWarning",
              children: ap("enchantments:alreadyEnchanted")
            }), Up]
          })]
        })]
      })
    }
    var BB = gp(41613);

    function IB(pp) {
      var op;
      let {
        specialItemInfo: gp,
        setSpecialItemInfo: Zp,
        setHovered: zp,
        pointerDown: Op,
        pointerUp: Dp
      } = pp;
      const {
        t: ap
      } = (0, Rp.D)(), Bp = (0, ep.h)("inventory", (pp => pp.freeSlots)), [lp, bp] = (0, Tp.useState)(null);
      (0, Tp.useEffect)((() => {
        if (gp) {
          const pp = (0, BB.e)(gp.name, gp.amount);
          bp({
            salvageable: !!pp,
            produces: pp
          })
        } else bp(null)
      }), [gp, null === gp || void 0 === gp ? void 0 : gp.name, null === gp || void 0 === gp ? void 0 : gp.amount]);
      const jp = !!gp && !(null === lp || void 0 === lp || !lp.salvageable) && !(null !== (op = lp.produces) && void 0 !== op && op.some((pp => {
        let {
          amt: op
        } = pp;
        return op < 1
      })));
      return (0, Ip.jsxs)("div", {
        className: "SalvagingTable",
        children: [(0, Ip.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: ap("item:salvagingTable")
        }), (0, Ip.jsxs)("div", {
          className: "SalvagingTableBody",
          children: [(0, Ip.jsx)("div", {
            className: "SalvagingTableLeft",
            children: (0, Ip.jsx)(Zo, {
              idx: fp,
              setHovered: pp => {
                null === zp || void 0 === zp || zp(fp)(pp)
              },
              pointerDown: Op,
              pointerUp: Dp,
              draggedInfo: null,
              specialItemInfo: gp,
              variation: "Salvaging Table"
            })
          }), (0, Ip.jsx)("div", {
            className: "SalvagingTableRight",
            children: (0, Ip.jsx)(sT.d, {
              className: "SalvageButton",
              onClick: jp ? () => {
                const {
                  idx: pp,
                  name: op,
                  amount: Tp
                } = gp;
                qp.gameBridge.send("salvageItem", {
                  slot: pp,
                  name: op,
                  amount: Tp
                }) && (bp(null), Zp(null))
              } : void 0,
              disabled: !jp,
              children: lp ? lp.salvageable ? lp.produces.some((pp => {
                let {
                  amt: op
                } = pp;
                return op < 1
              })) ? (0, Ip.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Ip.jsx)("div", {
                  className: "SalvageText Error",
                  children: ap("salvagingTable:notEnoughResources")
                })
              }) : Bp < lp.produces.length ? (0, Ip.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Ip.jsx)("div", {
                  className: "SalvageText Error",
                  children: ap("salvagingTable:notEnoughInventorySpace")
                })
              }) : (0, Ip.jsxs)("div", {
                className: "SalvageButtonText",
                children: [(0, Ip.jsx)("div", {
                  className: "SalvageText",
                  children: ap("salvagingTable:salvage")
                }), (0, Ip.jsx)("div", {
                  className: "SalvageIcons",
                  children: lp.produces.map(((pp, op) => {
                    let {
                      item: gp,
                      amt: Zp
                    } = pp;
                    return (0, Ip.jsx)("div", {
                      className: "SalvageIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: gp,
                        amount: Math.floor(Zp)
                      })
                    }, op)
                  }))
                })]
              }) : (0, Ip.jsx)("div", {
                className: "SalvageButtonText",
                children: (0, Ip.jsx)("div", {
                  className: "SalvageText Error",
                  children: ap("salvagingTable:unsalvageable")
                })
              }) : (0, Ip.jsx)(Ip.Fragment, {})
            })
          })]
        })]
      })
    }
    var lB = gp(133),
      bB = gp(12357),
      jB = gp(5364),
      qB = gp(2279),
      CB = gp(11618),
      iB = gp(2255);

    function UB(pp, op) {
      const gp = pp.map((pp => {
          let {
            items: op
          } = pp;
          return function(pp) {
            return JSON.stringify([...new Set(pp)].sort())
          }(op)
        })),
        Zp = new Map;
      for (const Op of gp) {
        var Tp;
        Zp.set(Op, (null !== (Tp = Zp.get(Op)) && void 0 !== Tp ? Tp : 0) + 1)
      }
      const zp = new Map;
      return pp.map(((pp, Tp) => {
        let {
          items: Op,
          amt: Dp
        } = pp, ap = 0;
        const Bp = [];
        for (const gp of new Set(Op)) {
          const pp = op(gp);
          ap += pp, pp > 0 && Bp.push(gp)
        }
        0 === Bp.length && Bp.push(Op[0]);
        const Ip = gp[Tp];
        let lp = ap;
        if (Zp.get(Ip) > 1) {
          var bp;
          const pp = null !== (bp = zp.get(Ip)) && void 0 !== bp ? bp : ap;
          lp = Math.max(Math.min(Dp, pp), 0), zp.set(Ip, pp - lp)
        }
        return {
          shownItems: Bp,
          need: Dp,
          have: lp,
          missing: Math.max(Dp - lp, 0)
        }
      }))
    }

    function rB(pp, op, gp) {
      const Zp = pp.trim().toLowerCase();
      if ("" === Zp) return 0;
      let Tp = null;
      for (const zp of op) {
        const pp = zp.toLowerCase().indexOf(Zp);
        if (0 === pp) return 0;
        pp > 0 && (Tp = 1)
      }
      if (null !== Tp) return Tp;
      for (const zp of gp)
        if (zp.toLowerCase().includes(Zp)) return 2;
      return null
    }

    function dB(pp) {
      return pp.map((pp => {
        var op;
        return pp ? {
          name: pp.name,
          amount: null !== (op = pp.amount) && void 0 !== op ? op : 1
        } : null
      }))
    }

    function VB(pp) {
      return pp < 1e3 ? `${pp}` : pp < 1e4 ? Math.floor(pp / 100) / 10 + "k" : `${Math.floor(pp/1e3)}k`
    }
    var vB = gp(41616),
      SB = gp(4674);
    const RB = sT.d,
      FB = {
        initialDelayMs: 400,
        intervalMs: 100
      },
      AB = () => {
        const pp = (0, pg.f)();
        return pp ? pp.getPadRepeatTiming(FB) : FB
      };

    function yB(pp, op, gp) {
      var Zp, Tp;
      const zp = (0, Kp.s)(op, pp);
      let Op = null === (Zp = op[pp]) || void 0 === Zp ? void 0 : Zp.description;
      if (gp && (null === (Tp = (0, vB.g)().get(pp)) || void 0 === Tp || !Tp.hideIngredients)) {
        Op ? (Op = (0, Ep.xb)(Op), Op.push({
          str: "\n"
        })) : Op = [], Op.push({
          str: "\n"
        }), Op.push({
          str: "Can be crafted from:\n"
        });
        for (const pp of gp) "string" === typeof pp && (Op.push({
          icon: pp,
          style: {
            fontSize: "1.5em"
          }
        }), Op.push({
          str: " "
        }), Op.push(...(0, Ep.xb)((0, Kp.s)(op, pp))), Op.push({
          str: "\n"
        }))
      }
      return {
        name: zp,
        desc: Op
      }
    }

    function sB(pp) {
      let {
        name: op,
        YD: gp
      } = pp;
      return `${op}_${gp}`
    }

    function JB(pp) {
      var op;
      let {
        onClick: gp,
        itemName: Zp,
        recipeId: zp,
        isSelected: Dp,
        haveIngredients: ap,
        craftable: lp,
        setHovered: bp,
        padActions: jp,
        marked: qp,
        lock: Cp,
        itemInfo: ip
      } = pp;
      const Up = (0, Tp.useRef)(null);
      return (0, CB.e)(Up, {
        press: pp => !ap || "secondary" === pp && !lp ? (jp.refuse(), !1) : "primary" === pp ? (jp.choose(), !0) : jp.craft(),
        release: jp.stopCraft,
        hints: {
          primary: "inventoryChooseRecipe",
          secondary: "inventoryCraft"
        }
      }), (0, Ip.jsxs)("div", {
        ref: Up,
        className: Op()("InvenItem", {
          CraftableItemNotEnoughIngredients: !ap && !Cp,
          CraftableItemMarked: qp,
          CraftableItemLocked: void 0 !== Cp,
          CraftableItemLockedFar: (null !== (op = null === Cp || void 0 === Cp ? void 0 : Cp.stepsAway) && void 0 !== op ? op : 1) > 1
        }),
        "data-recipe-key": zp,
        "data-pad-inventory-default": Dp ? "" : void 0,
        onClick: gp,
        style: {
          cursor: Dp ? null : "pointer"
        },
        onPointerEnter: pp => {
          null === bp || void 0 === bp || bp(!0, yB(Zp, ip)), !Dp && (0, iB.o)(pp.nativeEvent) && (0, zo.d)() && gp()
        },
        onPointerLeave: () => {
          null === bp || void 0 === bp || bp(!1)
        },
        children: [(0, Ip.jsx)(Xp.b, {
          itemName: Zp,
          amount: 1
        }), qp && (0, Ip.jsx)("span", {
          className: "CraftableItemMarkBadge",
          "aria-hidden": "true",
          children: "!"
        }), Cp && (0, Ip.jsxs)("span", {
          className: "CraftableItemLockTag",
          children: [(0, Ip.jsx)(cp.e, {
            name: "lock"
          }), (0, Ip.jsx)(Bp.d, {
            text: Cp.tag
          })]
        })]
      })
    }

    function LB(pp) {
      let {
        idx: op,
        status: gp,
        shownItem: Zp,
        dim: zp,
        onHoverStart: Dp,
        onHoverEnd: ap,
        onPadBack: Bp
      } = pp;
      const lp = (0, Tp.useRef)(null);
      (0, CB.e)(lp, {
        press: () => !1,
        back: Bp,
        hints: {
          back: "inventoryBackToRecipes"
        }
      });
      const bp = gp.need > 0 ? Math.min(gp.have / gp.need, 1) : 1;
      return (0, Ip.jsxs)("div", {
        ref: lp,
        className: Op()("CupTile", {
          Short: gp.missing > 0
        }),
        style: {
          width: zp,
          height: zp
        },
        "data-craft-ingredient": op,
        onPointerEnter: Dp,
        onPointerLeave: ap,
        children: [(0, Ip.jsx)("div", {
          className: "CupFill",
          style: {
            transform: `scaleY(${bp})`
          }
        }), (0, Ip.jsx)(Xp.b, {
          itemName: Zp,
          amount: 0
        }), (0, Ip.jsxs)("div", {
          className: "CupCount SmallTextBold",
          children: [VB(gp.have), "/", VB(gp.need)]
        })]
      })
    }

    function kB(pp) {
      var op, gp, Zp, zp, Dp;
      let {
        show: ap,
        recipeItem: {
          name: lp,
          YD: bp,
          requires: jp,
          produces: Cp,
          haveIngredients: ip
        },
        detail: Up,
        onCraft: rp,
        setHovered: dp,
        craftButtonRef: Vp,
        onPadBack: vp,
        showPadShortcut: Sp,
        refusedCount: Fp,
        lock: Ap,
        itemInfo: yp
      } = pp;
      const {
        t: sp
      } = (0, Rp.D)(), Jp = null !== Up && !Up.roomForOne, Lp = null !== (op = null === Up || void 0 === Up ? void 0 : Up.craftAllTimes) && void 0 !== op ? op : 0, kp = UB(jp, (pp => {
        var op;
        return null !== (op = null === Up || void 0 === Up ? void 0 : Up.amounts[pp]) && void 0 !== op ? op : 0
      }));
      let Mp = "4rem",
        np = 4;
      3 === jp.length || 4 === jp.length ? Mp = "3.75rem" : jp.length >= 5 && (Mp = "3rem"), 4 === jp.length ? np = 2 : jp.length <= 6 && (np = 3);
      const mp = `calc(${np} * ${Mp} + ${np-1} * 0.4rem + 1px)`,
        Wp = (0, Tp.useRef)(null),
        cp = (0, Tp.useRef)(null);
      (0, Tp.useLayoutEffect)((() => {
        Wp.current.scrollTop = 0
      }), [lp, bp]);
      const Gp = (0, Tp.useRef)(Fp);
      (0, Tp.useEffect)((() => {
        if (Fp === Gp.current) return;
        Gp.current = Fp;
        const pp = (0, SB.b)() ? [{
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
        for (const Zp of null !== (op = null === (gp = Wp.current) || void 0 === gp ? void 0 : gp.querySelectorAll(".CupTile.Short, .CantCraftInfo")) && void 0 !== op ? op : []) {
          var op, gp;
          Zp.animate(pp, {
            duration: 280,
            easing: "ease-out"
          })
        }
      }), [Fp]);
      const wp = (pp, op, gp) => {
          var Zp;
          if ((0, vB.g)().has(lp)) return void(gp && clearInterval(Pp.current));
          const Tp = null !== (Zp = null === Up || void 0 === Up ? void 0 : Up.resultStackable) && void 0 !== Zp && Zp,
            zp = dB(qp.gameBridge.latest("inventory").player),
            {
              xD: Op,
              kO: Dp,
              amountAddedToSlot: ap
            } = qp.gameBridge.send("craftRecipe", {
              name: lp,
              YD: bp,
              times: op || pp && Tp ? null : 1
            });
          if (Op > 0) {
            const op = [],
              Zp = new Set(jp.flatMap((pp => {
                let {
                  items: op
                } = pp;
                return op
              }))),
              Op = function(pp, op, gp) {
                const Zp = [];
                for (let Tp = 0; Tp < pp.length; Tp++) {
                  const zp = pp[Tp];
                  if (!zp || !gp.has(zp.name)) continue;
                  const Op = op[Tp],
                    Dp = (null === Op || void 0 === Op ? void 0 : Op.name) === zp.name ? Op.amount : 0;
                  Dp < zp.amount && Zp.push({
                    idx: Tp,
                    itemName: zp.name,
                    amount: zp.amount - Dp
                  })
                }
                return Zp
              }(zp, dB(qp.gameBridge.latest("inventory").player), Zp).slice(0, 12),
              Ip = gp ? 0 : Math.min(50, 400 / Op.length),
              bp = gp ? 220 : 320;
            for (const pp of Op) {
              var Bp;
              const gp = jp.findIndex((op => {
                  let {
                    items: gp
                  } = op;
                  return gp.includes(pp.itemName)
                })),
                Zp = null === (Bp = Wp.current) || void 0 === Bp ? void 0 : Bp.querySelector(`[data-craft-ingredient="${gp}"]`),
                Tp = (0, Kp.g)(pp.idx);
              Zp && Tp && op.push({
                kind: "ingredient",
                itemName: pp.itemName,
                amount: pp.amount,
                kO: pp.idx,
                from: Tp,
                to: (0, Kp.g)(Zp),
                delayMs: Math.round(op.length * Ip),
                durationMs: bp
              })
            }
            let Cp;
            if (null !== Dp && ap > 0 && cp.current) {
              const pp = op.length > 0 ? op[op.length - 1].delayMs + .6 * bp : 0;
              Cp = {
                itemName: lp,
                amount: ap,
                kO: Dp,
                from: (0, Kp.g)(cp.current),
                delayMs: Math.round(pp)
              }
            }
            rp(Cp, pp && !Tp ? Dp : null, op), Ea.soundManager.play("wood1", .5).rate(1.75)
          }
        },
        Pp = (0, Tp.useRef)(null);
      (0, Tp.useEffect)((() => () => {
        clearInterval(Pp.current)
      }), []);
      const Hp = (pp, op) => {
          wp(pp, !1, !1), clearInterval(Pp.current), op && (Pp.current = setTimeout((() => {
            Pp.current = setInterval((() => {
              wp(pp, !1, !0)
            }), op.intervalMs)
          }), op.initialDelayMs))
        },
        Yp = () => {
          clearInterval(Pp.current)
        },
        xp = !ip || Jp || Boolean(Ap),
        Qp = (0, Tp.useRef)(null),
        Ep = null !== (gp = null === (Zp = (0, Ug.d)()) || void 0 === Zp ? void 0 : Zp.hideButtonHints) && void 0 !== gp && gp,
        hp = null !== (zp = null === (Dp = (0, pg.f)()) || void 0 === Dp ? void 0 : Dp.getBoundButton("inventorySecondary")) && void 0 !== zp ? zp : null,
        tp = () => !xp && (wp(!1, !0, !1), !0);
      (0, CB.e)(Vp, {
        press: pp => "secondary" === pp ? tp() : !xp && (Hp(!1, AB()), !0),
        release: Yp,
        back: vp,
        hints: {
          primary: "inventoryCraft",
          secondary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      }), (0, CB.e)(Qp, {
        press: tp,
        back: vp,
        hints: {
          primary: "inventoryCraftAll",
          back: "inventoryBackToRecipes"
        }
      });
      const [ep, fp] = (0, Tp.useState)(0), [Np, po] = (0, Tp.useState)(null);
      (0, Tp.useEffect)((() => {
        if (!0 === ap) {
          fp(0);
          const pp = setInterval((() => {
            fp((pp => pp + 1))
          }), 1e3);
          return () => {
            clearInterval(pp)
          }
        }
        return () => {}
      }), [ap]);
      const oo = null === Up || void 0 === Up ? void 0 : Up.ingredientsCraftedFrom,
        go = (0, Tp.useRef)(dp);
      (0, Tp.useEffect)((() => {
        go.current = dp
      }), [dp]);
      const Zo = !(null === Ap || void 0 === Ap || !Ap.hideIngredients);
      (0, Tp.useEffect)((() => {
        var pp, op;
        if (!Np) return;
        if (Zo) return po(null), void(null === (op = go.current) || void 0 === op || op.call(go, !1));
        const gp = Np[ep % Np.length];
        null === (pp = go.current) || void 0 === pp || pp.call(go, !0, yB(gp, yp, null === oo || void 0 === oo ? void 0 : oo[gp]))
      }), [Np, ep, yp, oo, Zo]);
      const To = !!Ap,
        zo = (0, Tp.useRef)(!1);
      (0, Tp.useEffect)((() => {
        var pp;
        To && (clearInterval(Pp.current), Zo && zo.current && (zo.current = !1, null === (pp = go.current) || void 0 === pp || pp.call(go, !1)))
      }), [To, Zo]);
      const Oo = (0, Kp.s)(yp, lp);
      return (0, Ip.jsxs)("div", {
        ref: Wp,
        className: "CraftableInfo SmallTextBold",
        children: [(0, Ip.jsx)("div", {
          className: "CraftableHeader",
          children: (0, Ip.jsx)(Bp.d, {
            text: Oo
          })
        }), !Zo && (0, Ip.jsx)("div", {
          className: Op()("CraftableIngredients", {
            Compact: jp.length >= 5
          }),
          style: {
            maxWidth: mp
          },
          children: kp.map(((pp, op) => {
            const gp = pp.shownItems[ep % pp.shownItems.length];
            return (0, Ip.jsx)(LB, {
              idx: op,
              status: pp,
              shownItem: gp,
              dim: Mp,
              onHoverStart: () => {
                po(pp.shownItems)
              },
              onHoverEnd: () => {
                po(null), null === dp || void 0 === dp || dp(!1)
              },
              onPadBack: vp
            }, op)
          }))
        }), Ap && (0, Ip.jsx)("div", {
          className: "CantCraftInfo CraftableLockReason",
          children: (0, Ip.jsx)(Bp.d, {
            text: Ap.reason
          })
        }), !Ap && (!ip || Jp) && (0, Ip.jsxs)("div", {
          className: "CantCraftInfo",
          children: [!ip && "Missing ingredients", (0, Ip.jsx)("br", {}), Jp && "Inventory is full"]
        }), !Zo && (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsxs)(RB, {
            ref: Vp,
            className: "DoCraftButton",
            onPointerDown: pp => {
              Hp((0, Kp.v)(pp), (0, iB.o)(pp.nativeEvent) ? AB() : FB)
            },
            onPointerUp: Yp,
            onPointerLeave: Yp,
            disabled: xp,
            children: [Sp && hp && !xp && !Ep && (0, Ip.jsx)(ig.b, {
              className: "CraftShortcutGlyph",
              glyph: hp
            }), (0, Ip.jsx)("div", {
              ref: cp,
              className: "DoCraftItem",
              onPointerEnter: () => {
                zo.current = !0, null === dp || void 0 === dp || dp(!0, yB(lp, yp))
              },
              onPointerLeave: () => {
                zo.current = !1, null === dp || void 0 === dp || dp(!1)
              },
              children: (0, Ip.jsx)(Xp.b, {
                itemName: lp,
                amount: Cp
              })
            })]
          }), (0, Ip.jsxs)(RB, {
            ref: Qp,
            className: "DoCraftAllButton",
            onPointerDown: pp => {
              wp((0, Kp.v)(pp), !0, !1)
            },
            disabled: xp,
            children: [(0, Ip.jsx)("span", {
              className: "CraftAllLabel",
              children: sp("general:craftAll")
            }), Lp > 0 && (0, Ip.jsxs)("span", {
              className: "CraftAllCount",
              children: ["x", VB(Lp)]
            })]
          })]
        })]
      })
    }

    function MB(pp) {
      let {
        selectedIdx: op,
        hidden: gp
      } = pp;
      const Zp = (0, Np.w)(),
        zp = (0, Tp.useRef)(null);
      return (0, Tp.useLayoutEffect)((() => {
        const pp = zp.current,
          Zp = null === pp || void 0 === pp ? void 0 : pp.parentElement;
        if (!Zp || !pp) return;
        const Tp = Zp.querySelector(".CraftableItems"),
          Op = () => {
            var zp, Op;
            if (gp) return void(pp.style.opacity = "0");
            const Dp = null === Tp || void 0 === Tp ? void 0 : Tp.children[op],
              ap = null === (zp = null !== (Op = null === Dp || void 0 === Dp ? void 0 : Dp.querySelector(".InvenItem")) && void 0 !== Op ? Op : Dp) || void 0 === zp ? void 0 : zp.getBoundingClientRect();
            if (!ap || 0 === ap.width) return void(pp.style.opacity = "0");
            const Bp = Zp.getBoundingClientRect();
            pp.style.opacity = "1", pp.style.width = `${ap.width}px`, pp.style.height = `${ap.height}px`, pp.style.transform = `translate(${ap.left-Bp.left+Zp.scrollLeft}px, ${ap.top-Bp.top+Zp.scrollTop}px)`
          };
        Op();
        const Dp = new MutationObserver(Op),
          ap = new ResizeObserver(Op);
        return ap.observe(Zp), Tp && (Dp.observe(Tp, {
          childList: !0,
          subtree: !0
        }), ap.observe(Tp)), () => {
          Dp.disconnect(), ap.disconnect()
        }
      }), [op, gp]), (0, Ip.jsx)("div", {
        ref: zp,
        className: Op()("SelectionReticle", {
          Secondary: Zp
        })
      })
    }

    function nB(pp, op, gp) {
      return pp ? (0, lB.b)(bB.k, pp) ? XB(pp, op, gp) : pp : gp("classicGame:handCrafting")
    }

    function XB(pp, op, gp) {
      var Zp;
      const Tp = null === (Zp = op[pp]) || void 0 === Zp ? void 0 : Zp.displayName;
      if ("string" === typeof Tp) return gp(Tp);
      const zp = qp.gameBridge.latest("hiddenPlayerNames");
      return Array.isArray(Tp) ? Tp.map((pp => {
        if ("string" === typeof pp) return pp;
        if ("translationKey" in pp) return gp(pp.translationKey, (0, Rp.r)(pp.params, zp));
        if ("str" in pp) {
          if ("string" === typeof pp.str) return pp.str;
          if ("translationKey" in pp.str) return gp(pp.str.translationKey, (0, Rp.r)(pp.str.params, zp))
        }
        return ""
      })).join("") : Tp && "translationKey" in Tp ? gp(Tp.translationKey, (0, Rp.r)(Tp.params, zp)) : pp
    }

    function mB(pp, op) {
      return pp === op || null !== pp && null !== op && pp.name === op.name && pp.YD === op.YD
    }

    function WB(pp) {
      var op, gp, Zp;
      let {
        show: zp,
        onCraft: Op,
        dispatchSelectedCraftable: Dp,
        selectedCraftable: ap,
        craftingStation: Bp,
        setHovered: lp
      } = pp;
      const {
        t: bp
      } = (0, Rp.D)(), [jp, Cp] = (0, Tp.useState)(""), [ip, Up] = (0, Tp.useState)(0);
      (0, Tp.useEffect)((() => {
        zp || (Cp(""), Up((pp => pp + 1)))
      }), [zp]);
      const [rp, dp] = (0, Tp.useState)(Bp);
      rp !== Bp && (dp(Bp), "" !== jp && (Cp(""), Up((pp => pp + 1))));
      const Vp = (0, Tp.useRef)(null),
        vp = (0, Tp.useRef)(null),
        Sp = (0, zo.g)(),
        Fp = Sp.showing && "recipe" === Sp.kind,
        [Ap, yp] = (0, Tp.useState)(0),
        sp = null !== Bp && void 0 !== Bp ? Bp : null,
        Jp = (0, Tp.useRef)(null),
        Lp = pp => {
          return !((op = Jp.current) === (gp = pp) || null !== op && null !== gp && op.station === gp.station && mB(op.recipe, gp.recipe)) && (Jp.current = pp, qp.gameBridge.send("focusCrafting", pp), !0);
          var op, gp
        };
      Lp(zp ? {
        station: sp,
        recipe: (null === (op = Jp.current) || void 0 === op ? void 0 : op.station) === sp ? Jp.current.recipe : null
      } : null);
      let kp = qp.gameBridge.latest("crafting");
      const Mp = (0, ep.i)("itemInfo"),
        np = "" !== jp.trim(),
        Xp = (0, vB.A)(),
        mp = (0, vB.x)(),
        Wp = (0, vB.E)(),
        cp = function(pp, op) {
          const [gp, Zp] = (0, Tp.useState)(!1);
          (0, Tp.useEffect)((() => {
            if (!pp) return void Zp(!1);
            const op = setTimeout((() => {
              Zp(!0)
            }), 0);
            return () => {
              clearTimeout(op)
            }
          }), [pp]);
          const zp = pp && gp,
            Op = (0, Tp.useRef)({
              station: op,
              at: new Map
            });
          return (Op.current.station !== op || !zp && Op.current.at.size > 0) && (Op.current = {
            station: op,
            at: new Map
          }), zp ? Op.current.at : null
        }(zp, Bp);
      let Gp = kp.recipes.filter((pp => {
        let {
          listed: op
        } = pp;
        return op
      }));
      if (np) {
        const pp = [];
        for (const op of kp.recipes) {
          var wp;
          const gp = null !== (wp = mp.get(op.name)) && void 0 !== wp && wp.hideIngredients ? [] : op.requires.flatMap((pp => {
              let {
                items: op
              } = pp;
              return op.flatMap((pp => [pp, XB(pp, Mp, bp)]))
            })),
            Zp = rB(jp, [op.name, XB(op.name, Mp, bp)], gp);
          null !== Zp && pp.push({
            item: op,
            rank: Zp
          })
        }
        pp.sort(((pp, op) => pp.rank - op.rank)), Gp = pp.map((pp => {
          let {
            item: op
          } = pp;
          return op
        }))
      } else {
        if (cp && cp.size > 0) {
          const pp = kp.recipes.filter((pp => !pp.listed && cp.has(sB(pp))));
          Gp = Gp.concat(pp)
        }
        Gp = (0, vB.k)(Gp, Xp, mp, Wp), cp && (Gp = (0, vB.j)(Gp, cp, sB))
      }
      const Pp = pp => Gp.find((op => sB(op) === pp)),
        Hp = `${Bp}|${jp}`,
        [Yp, xp] = (0, Tp.useState)(null),
        Qp = (null === Yp || void 0 === Yp ? void 0 : Yp.context) === Hp ? Yp.key : null,
        Ep = ap ? sB(ap) : null,
        hp = null !== (gp = null !== (Zp = Pp(Ep)) && void 0 !== Zp ? Zp : Pp(Qp)) && void 0 !== gp ? gp : Gp[0],
        tp = hp ? sB(hp) : null,
        fp = hp ? {
          name: hp.name,
          YD: hp.YD
        } : null;
      zp && Lp({
        station: sp,
        recipe: fp
      }) && (kp = qp.gameBridge.latest("crafting")), tp !== Ep && tp !== Qp && xp(tp ? {
        context: Hp,
        key: tp
      } : null), (0, Tp.useEffect)((() => () => {
        Jp.current = null, qp.gameBridge.send("focusCrafting", null)
      }), []);
      const Kp = mB(kp.detail, fp) ? kp.detail : null,
        Np = null !== Kp && !Kp.roomForOne,
        po = Gp.findIndex((pp => sB(pp) === sB(hp))),
        oo = () => vp.current ? (0, CB.d)(vp.current) : null,
        go = (0, Tp.useRef)(null),
        Zo = (0, Tp.useRef)(0);
      Zo.current++;
      const To = Zo.current;
      (0, Tp.useEffect)((() => {
        const pp = go.current;
        if (!pp || To <= pp.afterRender) return;
        if (go.current = null, pp.key !== tp) return;
        const op = oo();
        var gp;
        null !== op && void 0 !== op && op.press("primary") && !pp.held && (null === (gp = op.release) || void 0 === gp || gp.call(op))
      }));
      const Oo = pp => {
          const op = {
            name: pp.name,
            YD: pp.YD
          };
          return {
            choose: () => {
              Dp(op), (0, Ya.m)(vp.current)
            },
            craft: () => {
              var pp, gp;
              return Dp(op), sB(op) !== sB(hp) ? (go.current = {
                key: sB(op),
                held: !0,
                afterRender: Zo.current
              }, !0) : null !== (pp = null === (gp = oo()) || void 0 === gp ? void 0 : gp.press("primary")) && void 0 !== pp && pp
            },
            stopCraft: () => {
              var pp, op;
              go.current ? go.current.held = !1 : null === (pp = oo()) || void 0 === pp || null === (op = pp.release) || void 0 === op || op.call(pp)
            },
            refuse: () => {
              sB(op) !== sB(hp) && Dp(op), yp((pp => pp + 1))
            }
          }
        },
        Do = () => {
          var pp, op, gp;
          (0, Ya.m)(null !== (pp = null === (op = Vp.current) || void 0 === op || null === (gp = op.querySelector(".CraftableItems")) || void 0 === gp ? void 0 : gp.children[po]) && void 0 !== pp ? pp : null)
        },
        ao = Gp.map(sB).join("|"),
        Bo = (0, Tp.useRef)(ao);
      return (0, Tp.useEffect)((() => {
        Bo.current !== ao && (Bo.current = ao, Fp && po >= 0 && (0, zo.d)() && Do())
      })), (0, Ip.jsxs)("div", {
        className: "Craftables",
        children: [(0, Ip.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: nB(Bp, Mp, bp)
        }), (0, Ip.jsxs)("div", {
          className: "CraftablesBody",
          children: [(0, Ip.jsx)(qB.b, {
            className: "CraftingSearch",
            placeholderText: bp("general:searchRecipes"),
            defaultValue: jp,
            maxLength: 100,
            onValueChange: pp => {
              Cp(pp)
            },
            blurOnEnter: !0
          }, ip), 0 === Gp.length && np && (0, Ip.jsx)("div", {
            className: "CraftingNoMatches SmallTextBold",
            children: bp("general:noRecipesMatchSearch")
          }), Gp.length > 0 && (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsxs)("div", {
              ref: Vp,
              className: "CraftablesLeftSide",
              children: [(0, Ip.jsx)(jB.d, {
                lazyLoadedClassName: "CraftableItems",
                observerUpdateDeps: [JSON.stringify(Gp.map((pp => {
                  let {
                    name: op,
                    YD: gp,
                    haveIngredients: Zp
                  } = pp;
                  return {
                    name: op,
                    YD: gp,
                    haveIngredients: Zp
                  }
                })))],
                observing: zp,
                children: Gp.map((pp => {
                  const {
                    name: op,
                    YD: gp,
                    haveIngredients: Zp
                  } = pp, Tp = sB(pp);
                  return (0, Ip.jsx)(JB, {
                    recipeId: Tp,
                    itemName: op,
                    onClick: () => {
                      Dp({
                        name: op,
                        YD: gp
                      })
                    },
                    isSelected: sB(hp) === Tp,
                    haveIngredients: Zp,
                    craftable: Zp && !mp.has(op) && !(sB(hp) === Tp && Np),
                    setHovered: lp,
                    padActions: Oo(pp),
                    marked: Xp.has(op),
                    lock: mp.get(op),
                    itemInfo: Mp
                  }, Tp)
                }))
              }), (0, Ip.jsx)(MB, {
                selectedIdx: po,
                hidden: Fp && Sp.steppingSlots
              })]
            }), (0, Ip.jsx)(kB, {
              show: zp,
              recipeItem: hp,
              detail: Kp,
              onCraft: Op,
              setHovered: lp,
              craftButtonRef: vp,
              onPadBack: Do,
              showPadShortcut: Fp,
              refusedCount: Ap,
              lock: mp.get(hp.name),
              itemInfo: Mp
            })]
          })]
        })]
      })
    }
    var cB = gp(2871),
      GB = gp(11594);
    class wB {
      constructor(pp, op, gp) {
        this.commit = pp, this.delayMs = op, this.defers = gp, this.pending = null, this.timer = void 0, this.held = !1, this.flush = () => {
          clearTimeout(this.timer);
          const pp = this.pending;
          null !== pp && (this.pending = null, this.commit(pp))
        }
      }
      type(pp) {
        this.pending = pp, clearTimeout(this.timer), this.held || this.defers() ? this.held || (this.timer = setTimeout(this.flush, this.delayMs)) : this.flush()
      }
      getTyped(pp) {
        var op;
        return null !== (op = this.pending) && void 0 !== op ? op : pp
      }
      isHeld() {
        return this.held
      }
      setHeld(pp) {
        this.held = pp, pp || this.flush()
      }
    }

    function PB(pp, op) {
      for (let gp = pp.indexOf(op); - 1 !== gp; gp = pp.indexOf(op, gp + 1))
        if (0 === gp || !/[\p{L}\p{N}]/u.test(pp[gp - 1])) return !0;
      return !1
    }

    function HB(pp) {
      return null === pp ? "creativeInventory:all" : `creativeInventory:${pp}`
    }

    function uB(pp) {
      let {
        category: op
      } = pp;
      return null === op ? (0, Ip.jsx)(cp.e, {
        name: "layer-group"
      }) : (0, Ip.jsx)(Xp.b, {
        itemName: Gz.creativeItemCategoryIcons[op],
        amount: 0
      })
    }

    function YB(pp) {
      let {
        labelKey: op,
        isSelected: gp,
        onSelect: Zp,
        setHovered: Tp,
        children: zp
      } = pp;
      return (0, Ip.jsx)("div", {
        className: Op()("CreativeCategoryTab", {
          Selected: gp
        }),
        onClick: Zp,
        onPointerEnter: pp => {
          (0, Kp.p)(pp) || Tp(!0, {
            name: {
              translationKey: op
            },
            desc: ""
          })
        },
        onPointerLeave: () => {
          Tp(!1)
        },
        children: zp
      })
    }

    function xB(pp) {
      let {
        categories: op,
        selectedCategory: gp,
        onSelect: Zp
      } = pp;
      const {
        t: zp
      } = (0, Rp.D)(), [Dp, ap] = (0, Tp.useState)(!1), Bp = (0, Tp.useRef)(null), lp = (0, Tp.useCallback)((() => {
        ap(!1)
      }), []);
      return (0, cB.b)(Bp, lp), (0, Ip.jsxs)("div", {
        className: "CreativeCategoryDropdown",
        ref: Bp,
        children: [(0, Ip.jsxs)("div", {
          className: "CreativeCategoryDropdownButton",
          onClick: () => {
            ap(!Dp)
          },
          children: [(0, Ip.jsx)("div", {
            className: "CreativeCategoryIcon",
            children: (0, Ip.jsx)(uB, {
              category: gp
            })
          }), (0, Ip.jsx)("span", {
            children: zp(HB(gp))
          }), (0, Ip.jsx)(cp.e, {
            name: Dp ? "caret-up" : "caret-down"
          })]
        }), Dp && (0, Ip.jsx)("div", {
          className: "CreativeCategoryDropdownMenu",
          children: op.map((pp => (0, Ip.jsxs)("div", {
            className: Op()("CreativeCategoryDropdownOption", {
              Selected: gp === pp
            }),
            onClick: () => {
              Zp(pp), ap(!1)
            },
            children: [(0, Ip.jsx)("div", {
              className: "CreativeCategoryIcon",
              children: (0, Ip.jsx)(uB, {
                category: pp
              })
            }), (0, Ip.jsx)("span", {
              children: zp(HB(pp))
            })]
          }, null !== pp && void 0 !== pp ? pp : "all")))
        })]
      })
    }
    const QB = (0, Tp.memo)((function(pp) {
      let {
        creativeScrollDiv: op,
        playerInvenNumSlots: gp,
        getSetHoveringForIdx: Zp,
        getPointerDownForIdx: zp,
        getPointerUpForIdx: Dp,
        creativeSearchVal: Bp,
        setCreativeSearchVal: lp,
        creativeCategory: bp,
        setCreativeCategory: jp,
        show: Cp
      } = pp;
      const {
        t: ip
      } = (0, Rp.D)(), Up = (0, ep.i)("creativeVisibility"), {
        userContext: dp
      } = (0, rp.d)(), Sp = (0, vp.h)("canUseDevCreativeItems"), Fp = dp.playerHasRank("developer") || !!Sp, Ap = (0, Tp.useMemo)((() => hB("", Up, Fp)), [Up, Fp]);
      (0, Tp.useEffect)((() => {
        const pp = (0, Gz.creativeItemIds)();
        qp.gameBridge.send("prewarmCreativeIcons", Ap.filter((op => !(0, Gz.showOnlyInCreativeCategory)(pp[op]))).slice(0, 63).map((op => String(pp[op]))))
      }), [Ap]);
      const yp = (0, Tp.useMemo)((() => {
          const pp = (0, Gz.creativeItemIds)(),
            op = new Set(Ap.map((op => (0, Gz.creativeCategoryOf)(pp[op]))));
          return Gz.creativeItemCategories.filter((pp => op.has(pp)))
        }), [Ap]),
        sp = null !== bp && yp.includes(bp) ? bp : null,
        Jp = (0, Tp.useMemo)((() => "" === Bp ? Ap : hB(Bp, Up, Fp)), [Ap, Bp, Up, Fp]),
        Lp = (0, Tp.useMemo)((() => {
          const pp = (0, Gz.creativeItemIds)();
          return null !== sp ? Jp.filter((op => (0, Gz.creativeCategoryOf)(pp[op]) === sp)) : "" === Bp ? Jp.filter((op => !(0, Gz.showOnlyInCreativeCategory)(pp[op]))) : Jp
        }), [Jp, sp, Bp]),
        kp = Zp();

      function Mp(pp) {
        jp(pp), op.current.scrollTop = 0
      }
      const np = [null, ...yp],
        {
          isTouchScreen: Xp
        } = (0, Vp.m)(["isTouchScreen"]),
        mp = !Xp,
        Wp = (0, Tp.useRef)(null),
        [Gp, wp] = (0, Tp.useState)(0);
      (0, Tp.useEffect)((() => {
        const pp = Wp.current;
        if (!pp) return;
        const op = new ResizeObserver((pp => {
          wp(pp[0].contentRect.height)
        }));
        return op.observe(pp), () => {
          op.disconnect()
        }
      }), [mp]);
      const Pp = (0, Tp.useRef)(null),
        Hp = (0, Tp.useCallback)((function pp() {
          "up" === Pp.current ? op.current.scrollTop -= 10 : "down" === Pp.current && (op.current.scrollTop += 10), Pp.current && requestAnimationFrame(pp)
        }), [op]),
        Yp = (0, Tp.useCallback)((function(pp) {
          Pp.current || (Pp.current = pp, Hp())
        }), [Hp]);

      function xp() {
        Pp.current = null
      }
      const Qp = (0, Tp.useRef)({
        creativeSearchVal: Bp,
        setCreativeSearchVal: lp
      });
      Qp.current = {
        creativeSearchVal: Bp,
        setCreativeSearchVal: lp
      };
      const [Ep] = (0, Tp.useState)((() => new wB((pp => {
        Qp.current.setCreativeSearchVal(pp)
      }), 250, Np.j))), hp = pp => {
        var gp;
        null === (gp = op.current) || void 0 === gp || gp.classList.toggle("CreativeItemSlotsStale", pp)
      };
      (0, ap.f)(GB.d, (pp => {
        Ep.setHeld(pp), pp || hp(!1)
      })), (0, Tp.useEffect)((() => Ep.flush), [Ep]);
      const tp = (0, Ip.jsx)(qB.b, {
          className: "CreativeItemSlotsSearch",
          placeholderText: "Search",
          defaultValue: Bp,
          maxLength: 1e4,
          onValueChange: (pp, op) => {
            "" === Ep.getTyped(Qp.current.creativeSearchVal) && "" !== pp && jp(null), Ep.type(pp), hp(Ep.isHeld())
          },
          onEnter: Ep.flush,
          blurOnEnter: !0
        }),
        fp = (0, Ip.jsxs)("div", {
          className: "CreateItemSlotsScrollable",
          children: [Xp && (0, Ip.jsxs)("div", {
            className: "CreativeScrollButtons",
            children: [(0, Ip.jsx)("div", {
              className: "CreativeScrollButton Up",
              onPointerDown: () => {
                Yp("up")
              },
              onPointerLeave: xp,
              onPointerUp: xp,
              children: (0, Ip.jsx)(cp.e, {
                name: "arrow-up"
              })
            }), (0, Ip.jsx)("div", {
              className: "CreativeScrollButton Down",
              onPointerDown: () => {
                Yp("down")
              },
              onPointerLeave: xp,
              onPointerUp: xp,
              children: (0, Ip.jsx)(cp.e, {
                name: "arrow-up"
              })
            })]
          }), (0, Ip.jsxs)("div", {
            className: "CreativeItemSlots",
            ref: op,
            children: [0 === Lp.length && "" !== Bp && (0, Ip.jsx)("div", {
              className: "CreativeItemSlotsEmpty",
              children: ip("general:noResults")
            }), (0, Ip.jsx)(jB.d, {
              lazyLoadedClassName: "CreativeItemSlotsInner",
              observerUpdateDeps: [Bp, sp],
              observerRoot: "CreativeItemSlots",
              observing: Cp,
              children: Lp.map((pp => {
                const op = gp + pp;
                return (0, Ip.jsx)(Zo, {
                  idx: op,
                  draggedInfo: null,
                  specialItemInfo: null,
                  setHovered: Zp(op),
                  pointerDown: zp(op),
                  pointerUp: Dp(op)
                }, op)
              }))
            })]
          })]
        });
      return (0, Ip.jsxs)("div", {
        className: Op()("CreativeItemSlotsWrapper", mp ? "WithRail" : "WithDropdown"),
        children: [mp && (0, Ip.jsx)("div", {
          className: "CreativeCategoryRail",
          ref: Wp,
          style: {
            "--rail-height": Gp > 0 ? `${Gp}px` : void 0,
            "--tab-rows": Math.ceil(np.length / 2)
          },
          children: np.map((pp => (0, Ip.jsx)(YB, {
            labelKey: HB(pp),
            isSelected: sp === pp,
            onSelect: () => {
              Mp(pp)
            },
            setHovered: kp,
            children: (0, Ip.jsx)(uB, {
              category: pp
            })
          }, null !== pp && void 0 !== pp ? pp : "all")))
        }), (0, Ip.jsxs)("div", {
          className: "CreativeItemSlotsMain",
          children: [(0, Ip.jsxs)("div", {
            className: "CreativeItemSlotsSearchRow",
            children: [tp, !mp && (0, Ip.jsx)(xB, {
              categories: np,
              selectedCategory: sp,
              onSelect: Mp
            })]
          }), fp]
        })]
      })
    }));

    function EB(pp) {
      var op;
      return null !== (op = (0, cz.f)(pp)) && void 0 !== op ? op : ""
    }

    function hB(pp, op, gp) {
      let {
        publicLobby: Zp,
        shownInGame: Tp
      } = op;
      const zp = pp.toLowerCase(),
        Op = (0, Gz.creativeItemIds)(),
        Dp = pp => {
          var op;
          const zp = Op[pp];
          return !(0, Gz.itemIsDisabled)(zp, Zp, null === (op = Tp[EB(zp)]) || void 0 === op || op, gp)
        };
      if ("" === zp) return Op.map(((pp, op) => op)).filter((pp => !(0, Gz.showOnlyInCreativeSearch)(Op[pp]))).filter(Dp);
      const ap = function(pp, op) {
        const gp = [],
          Zp = [],
          Tp = [];
        for (const [zp, Op] of pp.entries()) Op === op ? gp.push(zp) : PB(Op, op) ? Zp.push(zp) : Op.includes(op) && Tp.push(zp);
        return [...gp, ...Zp, ...Tp]
      }(Op.map((pp => EB(pp).toLowerCase())), zp);
      for (const [Bp, Ip] of(0, Gz.creativeAltNames)())
        for (const pp of Ip)
          if (pp.toLowerCase().includes(zp)) {
            const pp = Op.indexOf(Bp);
            ap.includes(pp) || ap.push(pp)
          } return ap.filter(Dp)
    }
    var tB = gp(41629);

    function eB(pp) {
      return pp > Co.g
    }

    function fB(pp) {
      const op = pp / 2,
        gp = [];
      for (let Zp = 0; Zp < op / 6; Zp++)
        for (let pp = 0; pp < 12; pp++) {
          const Tp = pp < 6 ? 0 : op;
          gp.push(Tp + 6 * Zp + pp % 6)
        }
      return gp
    }

    function KB(pp) {
      let {
        numSlots: op,
        renderSlot: gp
      } = pp;
      const {
        t: Zp
      } = (0, Rp.D)(), zp = (0, Tp.useRef)(null);
      var Op;
      return Op = zp, (0, Tp.useLayoutEffect)((() => {
        var pp;
        const op = null === (pp = Op.current) || void 0 === pp ? void 0 : pp.closest(".InvenBody");
        if (!op) return;
        const gp = () => {
          op.style.zoom = "";
          const pp = parseFloat(getComputedStyle(document.documentElement).fontSize),
            gp = window.innerWidth - 2 * pp,
            Zp = op.getBoundingClientRect().width;
          Zp > gp && (op.style.zoom = "" + gp / Zp)
        };
        return gp(), window.addEventListener("resize", gp), () => {
          window.removeEventListener("resize", gp), op.style.zoom = ""
        }
      }), [Op]), (0, Ip.jsxs)("div", {
        ref: zp,
        className: "ChestItemSlots DoubleChestSlots",
        children: [(0, Ip.jsx)("div", {
          className: "InvenLeftSideHeader SmallTextBold",
          children: Zp("doubleChest:title")
        }), (0, Ip.jsx)("div", {
          className: "GridItemSlots",
          children: fB(op).map((pp => gp(pp)))
        })]
      })
    }

    function NB(pp) {
      let {
        Fg: op,
        initialPasskey: gp
      } = pp;
      const {
        t: Zp
      } = (0, Rp.D)(), [zp, Op] = (0, Tp.useState)(gp), [Dp, ap] = (0, Tp.useState)(gp);
      (0, Tp.useEffect)((() => {
        Op(gp), ap(gp)
      }), [...op]);
      return (0, Ip.jsxs)("div", {
        className: "IronChestPasskeyEditorWrapper",
        children: [(0, Ip.jsx)("div", {
          className: "SmallTextBold",
          children: Zp("ironChest:currentPasskey", {
            currentPasskey: zp.join("")
          })
        }), (0, Ip.jsx)(gB, {
          className: "IronChestPasskeyEditor",
          Ga: Dp,
          onPasskeyUpdated: ap,
          confirmText: "ironChest:changePasskey",
          onConfirm: () => {
            qp.gameBridge.send("changeIronChestPasskey", {
              pos: [...op],
              Ga: [...Dp]
            }), Op([...Dp])
          }
        })]
      })
    }

    function pI(pp, op) {
      return "Iron" === pp.type && pp.ironChest.ownerDbId === op
    }

    function oI(pp) {
      let {
        variation: op,
        canCraft: gp,
        show: Zp,
        creativeMounted: Tp,
        specialItemRef: zp,
        draggedInfo: Dp,
        getSetHovering: ap,
        getPointerDownForIdx: Bp,
        getPointerUpForIdx: lp,
        enchantingTablePosition: bp,
        enchantingTableBlockName: jp,
        selectedCraftable: qp,
        dispatchSelectedCraftable: Cp,
        creativeScrollDiv: ip,
        creativeSearchVal: Up,
        setCreativeSearchVal: dp,
        creativeCategory: Vp,
        setCreativeCategory: vp,
        onCraft: Sp
      } = pp;
      const {
        userContext: Fp
      } = (0, rp.d)(), {
        t: Ap
      } = (0, Rp.D)(), yp = (0, ep.h)("inventory", (pp => pp.chest)), sp = (0, ep.h)("inventory", (pp => pp.player.length)), Jp = (0, ep.h)("inventory", (pp => pp.creative));
      if (0 === sp) return null;
      let Lp, kp;
      const Mp = pp => {
          const op = sp + pp;
          return (0, Ip.jsx)(Zo, {
            idx: op,
            draggedInfo: Dp,
            specialItemInfo: zp.current,
            setHovered: ap(op),
            pointerDown: Bp(op),
            pointerUp: lp(op)
          }, op)
        },
        np = yp ? (0, tB.c)(yp.type) : null;
      if (np) Lp = Op()("InvenLeftSideChestCustom", np.className), kp = (0, Ip.jsx)("div", {
        className: "ChestItemSlotsWrapper",
        children: np.render({
          Fg: yp.pos,
          renderSlot: Mp
        })
      });
      else if (yp) {
        const pp = yp.pos,
          op = "Iron" === yp.type || "Moonstone" === yp.type ? yp.type : "Standard";
        Lp = `InvenLeftSideChest${op}`;
        const gp = eB(yp.numSlots);
        kp = (0, Ip.jsxs)("div", {
          className: "ChestItemSlotsWrapper",
          children: [pI(yp, Fp.whamm) && (0, Ip.jsx)(NB, {
            Fg: pp,
            initialPasskey: yp.ironChest.Ga
          }), gp && (0, Ip.jsx)(KB, {
            numSlots: yp.numSlots,
            renderSlot: Mp
          }), !gp && (0, Ip.jsxs)("div", {
            className: "ChestItemSlots",
            children: [(0, Ip.jsx)("div", {
              className: "InvenLeftSideHeader SmallTextBold",
              children: Ap("Moonstone" === op ? "item:moonstoneChest" : "Iron" === op ? "item:ironChest" : "item:chest")
            }), (0, Ip.jsx)("div", {
              className: "GridItemSlots",
              children: new Array(yp.numSlots).fill(0).map(((pp, op) => Mp(op)))
            })]
          })]
        })
      } else if (!Jp || op && gp)
        if (gp && "Enchanting Table" === op) Lp = `InvenLeftSide${(null!==jp&&void 0!==jp?jp:"").replace(/ /gi,"")}`, kp = (0, Ip.jsx)(aB, {
          specialItemInfo: zp.current,
          setHovered: ap,
          pointerDown: Bp(fp),
          pointerUp: lp(fp),
          enchantingTablePosition: bp,
          enchantingTableBlockName: jp
        });
        else if (gp && "Salvaging Table" === op) Lp = "InvenLeftSideSalvagingTable", kp = (0, Ip.jsx)(IB, {
        specialItemInfo: zp.current,
        setSpecialItemInfo: pp => {
          zp.current = pp
        },
        setHovered: ap,
        pointerDown: Bp(fp),
        pointerUp: lp(fp)
      });
      else {
        if (!gp) return null;
        Lp = `InvenLeftSide${(null!==op&&void 0!==op?op:"HandCrafting").replace(/ /gi,"")}`, kp = (0, Ip.jsx)(WB, {
          show: Zp,
          onCraft: Sp,
          craftingStation: op,
          selectedCraftable: qp,
          dispatchSelectedCraftable: Cp,
          setHovered: ap()
        })
      } else Lp = "InvenLeftSideCreative", kp = Tp ? (0, Ip.jsx)(QB, {
        creativeScrollDiv: ip,
        playerInvenNumSlots: sp,
        getSetHoveringForIdx: ap,
        getPointerDownForIdx: Bp,
        getPointerUpForIdx: lp,
        creativeSearchVal: Up,
        setCreativeSearchVal: dp,
        creativeCategory: Vp,
        setCreativeCategory: vp,
        show: Zp
      }) : null;
      const Xp = !!yp || gp && !!op;
      return (0, Ip.jsx)(AT.b, {
        level: 3,
        size: "large",
        className: `InvenLeftSide ${Lp}`,
        "data-pad-inventory-start": Xp ? "" : void 0,
        children: kp
      })
    }
    var gI = gp(767),
      ZI = gp(23093),
      TI = gp(23100),
      zI = gp(23103);
    const OI = {
      Helmet: {
        sprite: "empty_armor_slot_helmet",
        image: gp(23112)
      },
      Chestplate: {
        sprite: "empty_armor_slot_chestplate",
        image: TI
      },
      Gauntlets: {
        sprite: "empty_armor_slot_gauntlets",
        image: zI
      },
      Leggings: {
        sprite: "empty_armor_slot_leggings",
        image: gp(23121)
      },
      Boots: {
        sprite: "empty_armor_slot_boots",
        image: ZI
      }
    };

    function DI(pp) {
      const {
        sprite: op,
        image: gp
      } = OI[pp];
      return La(op, ya.e.ITEM, gp)
    }

    function aI(pp) {
      let {
        draggedInfo: op,
        specialItemInfo: gp,
        craftFlyAnims: Zp,
        getSetHovering: Tp,
        getPointerDownForIdx: zp,
        getPointerUpForIdx: Op,
        variation: Dp,
        canCraft: ap,
        isNewSlot: Bp
      } = pp;
      const lp = (0, ep.h)("inventory", (pp => pp.player.length));
      return 0 === lp ? null : (0, Ip.jsxs)(AT.b, {
        level: 3,
        size: "large",
        className: "InvenBodyRight",
        children: [(0, Ip.jsx)("div", {
          className: "ArmourItemSlots",
          children: new Array(gI.d.length).fill(0).map(((pp, bp) => {
            const jp = lp - gI.d.length + bp;
            return (0, Ip.jsx)(Zo, {
              idx: jp,
              draggedInfo: op,
              specialItemInfo: gp,
              craftFlyHoldbackInfo: Io(Zp, jp),
              setHovered: Tp(jp),
              pointerDown: zp(jp),
              pointerUp: Op(jp),
              defaultIconB64: DI(gI.d[bp]),
              variation: ap ? Dp : void 0,
              showNewDot: Bp(jp)
            }, jp)
          }))
        }), (0, Ip.jsx)("div", {
          className: "GridItemSlots",
          children: new Array(lp - 10 - gI.d.length).fill(0).map(((pp, bp) => {
            const jp = lp - gI.d.length - bp - 1;
            return (0, Ip.jsx)(Zo, {
              idx: jp,
              draggedInfo: op,
              specialItemInfo: gp,
              craftFlyHoldbackInfo: Io(Zp, jp),
              setHovered: Tp(jp),
              pointerDown: zp(jp),
              pointerUp: Op(jp),
              variation: ap ? Dp : void 0,
              showNewDot: Bp(jp)
            }, jp)
          }))
        })]
      })
    }
    var BI = gp(3329),
      II = gp(3318),
      lI = gp(5724);
    const bI = ["Unable to create vertex buffer"];
    let jI = {};
    (0, II.onGameReset)((() => {
      jI = {}
    }));
    var qI = gp(41635);

    function CI(pp) {
      const {
        e: op,
        idx: gp
      } = pp, Zp = (0, Kp.l)(pp.readInventory(), gp), Tp = (0, Kp.o)(op); - 1 === gp ? function(pp, op) {
        const {
          draggedInfoRef: gp,
          removeItem: Zp,
          removeDraggedInfoRef: Tp,
          close: zp
        } = pp;
        if (gp.current) {
          const pp = op && gp.current.amount || 1;
          Zp(gp.current.idx, pp, !0) && (gp.current.amount -= pp, gp.current.amount <= 0 && Tp())
        } else op && zp()
      }(pp, Tp) : gp === fp ? function(pp, op) {
        const {
          e: gp,
          draggedInfoRef: Zp,
          specialItemRef: Tp,
          moveAmtIntoSlot: zp,
          removeDraggedInfoRef: Op
        } = pp;
        if ((0, Kp.v)(gp) && Tp.current) Tp.current = null;
        else if (Zp.current && Tp.current && (Zp.current.idx === Tp.current.idx || (0, qI.b)(Zp.current, Tp.current)) && Zp.current.amount > 0 && Tp.current.amount > 0 && Tp.current.amount < pB.e.maxItemStackSize)
          if (Zp.current.idx === Tp.current.idx) {
            if (op) {
              const pp = Math.min(Zp.current.amount, pB.e.maxItemStackSize - Tp.current.amount);
              Tp.current.amount += pp, Zp.current.amount -= pp
            } else Zp.current.amount--, Tp.current.amount++;
            Zp.current.amount <= 0 && Op()
          } else if (op) {
          const pp = Math.min(Zp.current.amount, pB.e.maxItemStackSize - Tp.current.amount);
          zp(Tp.current.idx, pp) && (Tp.current.amount += pp)
        } else {
          zp(Tp.current.idx, 1) && Tp.current.amount++
        } else if (Zp.current && !Tp.current && !op && Zp.current.amount > 0) Zp.current.amount--, Tp.current = {
          idx: Zp.current.idx,
          name: Zp.current.name,
          attributes: Zp.current.attributes,
          amount: 1
        }, Zp.current.amount <= 0 && Op();
        else {
          const pp = Zp.current;
          Zp.current = Tp.current, Tp.current = pp
        }
      }(pp, Tp) : (0, Kp.v)(op) ? function(pp, op) {
        var gp, Zp;
        const {
          idx: Tp,
          draggedInfoRef: zp,
          specialItemRef: Op,
          canCraft: Dp,
          variation: ap,
          swapSlots: Bp,
          moveIntoSlots: Ip
        } = pp;
        if (!op) return;
        let lp = op.amount;
        Tp === (null === (gp = zp.current) || void 0 === gp ? void 0 : gp.idx) && (lp = zp.current.amount <= 0 ? 0 : op.amount - zp.current.amount);
        Tp === (null === (Zp = Op.current) || void 0 === Zp ? void 0 : Zp.idx) && (lp = Op.current.amount <= 0 ? 0 : op.amount - Op.current.amount);
        if (0 === lp) return;
        const bp = pp.readInventory(),
          jp = bp.player.length,
          qp = bp.chest,
          Cp = jp - gI.d.length,
          ip = () => {
            if (!(0, Np.j)()) return void Ip(10, Cp, Tp, lp);
            const pp = pp => {
              const gp = (0, Kp.l)(bp, pp);
              return gp ? {
                amount: gp.amount,
                stacksWithMoved: (0, qI.b)(gp, op)
              } : null
            };
            for (const op of ((pp, op, gp, Zp, Tp) => {
                const zp = [];
                let Op = Zp;
                if (null !== Zp) {
                  let Dp = 0;
                  for (let Zp = op; Zp < gp; Zp++) {
                    const op = pp(Zp);
                    null !== op && void 0 !== op && op.stacksWithMoved && null !== op.amount && op.amount > 0 && (Dp += Math.max(0, Tp - op.amount))
                  }
                  const ap = Math.min(Zp, Dp);
                  if (ap > 0 && (zp.push({
                      start: op,
                      end: gp,
                      amount: ap
                    }), Op = Zp - ap), Op <= 0) return zp
                }
                for (let Dp = gp - 1; Dp >= op; Dp--)
                  if (null === pp(Dp)) {
                    zp.push({
                      start: Dp,
                      end: Dp + 1,
                      amount: Op
                    });
                    break
                  } return zp
              })(pp, 10, Cp, lp, pB.e.maxItemStackSize)) Ip(op.start, op.end, Tp, op.amount)
          };
        if (!Dp || "Enchanting Table" !== ap && "Salvaging Table" !== ap) {
          const gp = (0, Ep.Bb)(op.name),
            Zp = gp ? (0, Ep.Ab)(gp) : null;
          if (!gI.d.includes(gp) || Tp !== Zp && (0, Kp.m)(bp, pp.itemInfo, Zp, Tp))
            if (qp)
              if (Tp < jp) {
                var Up, rp;
                const [pp, op] = null !== (Up = null === (rp = (0, tB.c)(qp.type)) || void 0 === rp ? void 0 : rp.quickMoveRange) && void 0 !== Up ? Up : [0, qp.numSlots];
                Ip(jp + pp, jp + op, Tp, lp)
              } else Ip(0, jp - gI.d.length, Tp, lp);
          else bp.creative ? Tp < 10 ? ip() : Tp < jp ? Ip(0, 10, Tp, lp) : Ip(0, jp - gI.d.length, Tp, null !== op.amount ? pB.e.maxItemStackSize : null) : Tp < 10 ? ip() : Ip(0, 10, Tp, lp);
          else Tp < jp - gI.d.length || Tp >= jp ? Bp(Zp, Tp) : (Ip(0, jp - gI.d.length, Zp, lp), Ea.soundManager.play("equip_leather1", 1).rate(.9 + .3 * Math.random()))
        } else Op.current = {
          idx: Tp,
          name: op.name,
          attributes: op.attributes,
          amount: null !== op.amount ? lp : 0
        }
      }(pp, Zp) : pp.draggedInfoRef.current ? function(pp, op, gp, Zp) {
        const {
          draggedInfoRef: Tp,
          specialItemRef: zp,
          moveAmtIntoSlot: Op,
          swapSlots: Dp,
          removeItem: ap,
          removeDraggedInfoRef: Bp
        } = pp, Ip = pp.readInventory(), lp = Tp.current.idx;
        if (gp && (op === lp || (0, qI.b)(Tp.current, gp)) && Tp.current.amount > 0 && (0, Kp.d)(gp) > 0 && (gp.amount < pB.e.maxItemStackSize || op === lp)) Zp ? gp.amount + Tp.current.amount <= pB.e.maxItemStackSize || op === lp ? Op(op, Tp.current.amount) : Op(op, pB.e.maxItemStackSize - gp.amount) : Op(op, 1);
        else if (Tp.current.amount > 0 && !gp) Op(op, Zp ? Tp.current.amount : 1);
        else if (Zp || gp || 0 === Tp.current.amount)
          if (Ip.creative && !Ip.chest && op >= Ip.player.length) {
            const pp = 0 === Tp.current.amount ? 1 : Tp.current.amount;
            ap(Tp.current.idx, pp, !1) && Bp()
          } else {
            var bp;
            const gp = (null === (bp = zp.current) || void 0 === bp ? void 0 : bp.idx) === op;
            if (Dp(op, Tp.current.idx)) {
              const Zp = pp.readInventory(),
                Op = (0, Kp.l)(Zp, lp),
                Dp = !Zp.chest && Zp.creative && Tp.current.idx >= Zp.player.length;
              if (Op && Tp.current.idx !== op && !Dp) {
                let pp = (0, Kp.d)(Op);
                gp && (pp -= zp.current.amount), Tp.current = gp && 0 === pp ? null : {
                  idx: Tp.current.idx,
                  name: Op.name,
                  attributes: Op.attributes,
                  amount: pp
                }
              } else Bp()
            }
          }
        else Op(op, 1)
      }(pp, gp, Zp, Tp) : function(pp, op, gp, Zp) {
        var Tp;
        const {
          draggedInfoRef: zp,
          specialItemRef: Op
        } = pp;
        if (!gp) return;
        let Dp = (0, Kp.d)(gp);
        const ap = (null === (Tp = Op.current) || void 0 === Tp ? void 0 : Tp.idx) === op;
        ap && (Dp -= Op.current.amount);
        Zp || (Dp = Math.ceil(Dp / 2));
        zp.current = ap && 0 === Dp ? null : {
          idx: op,
          name: gp.name,
          attributes: gp.attributes,
          amount: Dp
        }
      }(pp, gp, Zp, Tp)
    }

    function iI(pp, op, gp) {
      return Math.round((op + pp) * gp) / gp - op
    }
    const UI = new WeakMap;

    function rI(pp) {
      const op = window.devicePixelRatio || 1,
        gp = UI.get(pp);
      if (gp && gp.pixelRatio === op && gp.width === window.innerWidth && gp.height === window.innerHeight) return gp;
      let Zp = 0,
        Tp = 0;
      const zp = pp.offsetParent;
      if (zp) {
        const pp = zp.getBoundingClientRect();
        Zp = pp.left + zp.clientLeft, Tp = pp.top + zp.clientTop
      }
      const Op = {
        left: Zp,
        top: Tp,
        pixelRatio: op,
        width: window.innerWidth,
        height: window.innerHeight,
        halfRem: .5 * (0, vo.T)(document)
      };
      return UI.set(pp, Op), Op
    }

    function dI(pp, op, gp) {
      const {
        left: Zp,
        top: Tp,
        pixelRatio: zp
      } = rI(pp);
      return `translate(${iI(op,Zp,zp)}px, ${iI(gp,Tp,zp)}px)`
    }

    function VI(pp) {
      const {
        halfRem: op
      } = rI(pp);
      return dI(pp, op, op)
    }

    function vI(pp, op) {
      return !!op && op.name === pp.name
    }

    function SI(pp) {
      return (0, Tp.useMemo)((() => {
        const op = new Map;
        return function() {
          if (!(0, Go.b)()) return pp(...arguments);
          let gp = op.get(arguments.length <= 0 ? void 0 : arguments[0]);
          return void 0 === gp && (gp = pp(...arguments), op.set(arguments.length <= 0 ? void 0 : arguments[0], gp)), gp
        }
      }), [pp])
    }

    function RI() {
      return qp.gameBridge.latest("inventory")
    }

    function FI(pp, op, gp) {
      return qp.gameBridge.send("removeInventoryItem", {
        slot: pp,
        amount: op,
        drop: gp
      })
    }

    function AI(pp) {
      return (0, Kp.h)(pp, qp.gameBridge.latest("itemInfo"), qp.gameBridge.latest("stationItems").enchantable)
    }

    function yI(pp) {
      let {
        show: op,
        close: gp,
        canCraft: Zp,
        variation: zp,
        inventoryItemsMoveable: Op,
        setCraftFlyAnims: Dp
      } = pp;
      (0, ep.i)("itemInfo");
      const [ap, Bp] = (0, Tp.useState)(null), [Ip, lp] = (0, Tp.useState)(null), [bp, jp] = (0, Tp.useState)(!1), Cp = (0, Tp.useRef)(null), ip = (0, Tp.useRef)(null), Up = (0, Tp.useRef)(null), rp = (0, Tp.useRef)(null), [dp, Vp] = (0, Tp.useReducer)((pp => pp + 1), 0), vp = (0, Tp.useCallback)((() => {
        op && Vp()
      }), [op, Vp]), Sp = (0, Tp.useCallback)((() => {
        ip.current = null, Xp.current = null, vp()
      }), [vp]), Rp = (0, Tp.useCallback)(((pp, op) => {
        Dp((gp => gp.map((gp => "ingredient" === gp.kind ? gp : gp.kO === pp ? {
          ...gp,
          kO: op,
          to: (0, Kp.g)(op)
        } : gp.kO === op ? {
          ...gp,
          kO: pp,
          to: (0, Kp.g)(pp)
        } : gp))))
      }), [Dp]), Fp = (0, Tp.useCallback)(((pp, op) => {
        const gp = cp.current;
        if (gp.x = pp, gp.y = op, Cp.current) !Gp.current.isTouch || Gp.current.itemBeingDragged && !Xp.current ? (Cp.current.style.transform = dI(Cp.current, gp.x, gp.y), jp(Gp.current.isTouch && !Xp.current)) : (Cp.current.style.transform = VI(Cp.current), jp(!0));
        else if (rp.current) {
          const gp = rp.current;
          let Zp = pp + 10,
            Tp = op + 10;
          const zp = gp.offsetWidth,
            Op = gp.offsetHeight;
          Zp + zp > window.innerWidth && (Zp = pp - zp - 10), Tp + Op > window.innerHeight && (Tp = op - Op - 10), Zp < 0 && (Zp = 0), Tp < 0 && (Tp = 0), rp.current.style.transform = `translate(${Zp}px, ${Tp}px)`
        }
      }), []), Ap = (0, Tp.useCallback)((pp => (op, gp, Zp) => {
        if (Bp(op && void 0 !== pp ? pp : null), op) {
          if (void 0 === pp && !gp) return void
          function(pp, op) {
            const gp = new Date;
            console.error(`${gp.getUTCHours()}:${gp.getUTCMinutes()}:${gp.getUTCSeconds()}`, pp, op, null === op || void 0 === op ? void 0 : op.stack), bI.includes(null === op || void 0 === op ? void 0 : op.message) && (console.error("Unrecoverable error occurred. Leaving game."), (0, BI.e)().client.leaveGameUnwanted({
              reason: `Unrecoverable error occurred.\nThis is a bug.\n\nError:\n${op.message}\n\nPlease refresh the page.`,
              requiresRefresh: !0,
              canReconnect: !1,
              automaticallyReconnect: !1
            })), (0, lI.logError)("warning", `${pp}\n ${op} "\n" ${null===op||void 0===op?void 0:op.stack}`);
            const Zp = pp + op + (null === op || void 0 === op ? void 0 : op.stack);
            Zp in jI || ((0, lI.logError)("error", `${pp}\n ${op} "\n" ${null===op||void 0===op?void 0:op.stack}`), jI[Zp] = !0)
          }("Error in invenComp", new Error("isHovering true but no idx or text"));
          if (void 0 !== pp) {
            var Tp;
            const op = RI();
            let gp;
            if (gp = pp === fp ? Up.current ? (0, Kp.l)(op, Up.current.idx) : null : (0, Kp.l)(op, pp), !gp) return void lp(null);
            if ((null === (Tp = Up.current) || void 0 === Tp ? void 0 : Tp.idx) === pp) {
              if (0 === (0, Kp.d)(gp) - Up.current.amount) return void lp(null)
            }
            lp(AI(gp))
          } else lp({
            name: gp.name,
            desc: gp.desc,
            fontStyle: "normal"
          })
        } else lp(null);
        Zp && setTimeout((() => {
          Fp(Zp.pageX, Zp.pageY)
        }), 0)
      }), [Fp]), yp = SI(Ap), sp = (0, Tp.useCallback)(((pp, op) => {
        const gp = qp.gameBridge.send("moveInventoryItem", {
          from: ip.current.idx,
          to: pp,
          amount: op
        });
        return gp ? (ip.current.amount -= op, ip.current.amount <= 0 && Sp()) : console.error("moveInventoryItem failed"), gp
      }), [Sp]), Jp = (0, Tp.useCallback)(((pp, op) => {
        const gp = Up.current,
          Zp = null === gp || void 0 === gp ? void 0 : gp.idx;
        gp && (gp.idx = function(pp, op, gp) {
          return pp === op ? gp : pp === gp ? op : pp
        }(Zp, pp, op));
        const Tp = qp.gameBridge.send("swapInventorySlots", {
          a: pp,
          b: op
        });
        return Tp ? Rp(pp, op) : gp && (gp.idx = Zp), Tp
      }), [Rp]), Lp = (0, Tp.useCallback)(((pp, op, gp, Zp) => {
        const Tp = qp.gameBridge.send("quickMoveInventoryItem", {
          slot: gp,
          start: pp,
          end: op,
          amount: Zp
        });
        null !== Tp && Rp(gp, Tp)
      }), [Rp]), kp = (0, Tp.useCallback)(((pp, op) => {
        var Tp;
        ((pp, op, gp) => {
          const Zp = pp - (gp - gI.d.length);
          return !(!op || Zp < 0 || Zp >= gI.d.length) && (0, Ep.Bb)(op) !== gI.d[Zp]
        })(op, null === (Tp = ip.current) || void 0 === Tp ? void 0 : Tp.name, RI().player.length) || (CI({
          e: pp,
          idx: op,
          readInventory: RI,
          itemInfo: qp.gameBridge.latest("itemInfo"),
          draggedInfoRef: ip,
          specialItemRef: Up,
          moveAmtIntoSlot: sp,
          swapSlots: Jp,
          moveIntoSlots: Lp,
          removeItem: FI,
          removeDraggedInfoRef: Sp,
          close: gp,
          canCraft: Zp,
          variation: zp
        }), vp())
      }), [Zp, gp, sp, Lp, Sp, Jp, zp, vp]), Mp = (0, Tp.useRef)(0), np = (0, Tp.useRef)(null), Xp = (0, Tp.useRef)(null), mp = (0, Tp.useRef)(null), Wp = (0, Tp.useRef)(new Set), cp = (0, Tp.useRef)({
        x: 0,
        y: 0
      }), Gp = (0, Tp.useRef)({
        isTouch: !1,
        itemBeingDragged: !1
      }), wp = (0, Tp.useCallback)((() => (mp.current = null, Gp.current.itemBeingDragged = !1, clearTimeout(np.current), !!Xp.current && (Xp.current = null, vp(), !0))), [vp]);
      (0, Tp.useEffect)((() => {
        wp(), Wp.current.clear()
      }), [op]);
      const Pp = pp => void 0 !== pp && (Wp.current.has(pp) || null !== mp.current && pp !== mp.current),
        Hp = pp => {
          Gp.current.isTouch = (0, Kp.p)(pp)
        },
        Yp = SI((0, Tp.useCallback)((pp => op => {
          const Zp = (0, Kp.p)(op);
          if (Zp || Fp(op.pageX, op.pageY), Op)
            if (Pp(op.pointerId)) void 0 !== op.pointerId && Wp.current.add(op.pointerId);
            else {
              if (Hp(op), Zp) {
                Mp.current = op.timeStamp, Gp.current.itemBeingDragged = !0, mp.current = op.pointerId;
                const gp = (0, Kp.l)(RI(), pp);
                if (gp && gp.amount && gp.amount > 0) {
                  const gp = op.pageX,
                    Zp = op.pageY,
                    Tp = cp.current.x,
                    zp = cp.current.y;
                  clearTimeout(np.current), np.current = setTimeout((() => {
                    if (ip.current && ip.current.idx === pp && (Math.abs(gp - cp.current.x) < 20 && Math.abs(Zp - cp.current.y) < 20 || Tp === cp.current.x && zp === cp.current.y) && Gp.current.itemBeingDragged) {
                      const pp = RI(),
                        gp = pp.creative && !pp.chest && ip.current.idx >= pB.e.numInvenSlots && null !== (0, Kp.l)(pp, ip.current.idx).amount ? pB.e.maxItemStackSize : ip.current.amount;
                      Xp.current = {
                        initTouchX: op.pageX,
                        initTouchY: op.pageY,
                        maxAmount: gp
                      }, ip.current.amount = Math.ceil(ip.current.amount / 2), Cp.current.style.transform = VI(Cp.current), jp(!0), vp()
                    }
                  }), 500)
                }
              }
              kp(op, pp)
            }
          else - 1 === pp && (0, Kp.o)(op) && gp()
        }), [Fp, kp, Op, gp, vp])),
        xp = SI((0, Tp.useCallback)((pp => pp => {
          if (Pp(pp.pointerId)) return;
          const op = (0, Kp.p)(pp);
          if (Hp(pp), !wp()) {
            if (op && Op && ip.current && pp.timeStamp - Mp.current > 150) {
              const op = document.elementFromPoint(pp.clientX, pp.clientY);
              if (null !== op) {
                const gp = op.getAttribute("data-inven-idx");
                null !== gp ? kp(pp, parseInt(gp)) : op.classList.contains("InventoryBackgroundScreen") && kp(pp, -1)
              }
            }
            Fp(pp.pageX, pp.pageY)
          }
        }), [Fp, kp, wp, Op]));
      (0, Tp.useEffect)((() => {
        let pp;
        const gp = ["pointerup", "pointercancel"],
          Zp = pp => {
            Wp.current.has(pp.pointerId) ? setTimeout((() => {
              Wp.current.delete(pp.pointerId)
            }), 0) : pp.pointerId === mp.current && setTimeout((() => {
              mp.current === pp.pointerId && wp()
            }), 0)
          };
        if (op) {
          for (const pp of gp) document.addEventListener(pp, Zp, !0);
          if (!Gp.current.isTouch) {
            const pp = cp.current;
            Fp(pp.x, pp.y)
          }
          pp = pp => {
            pp.preventDefault(), Pp(pp.pointerId) || ((0, Qo.e)(pp.pointerType), Hp(pp), Fp(pp.pageX, pp.pageY), Xp.current && pp.pointerId === mp.current && (pp => {
              if (!ip.current) return Xp.current = null, void vp();
              const {
                initTouchX: op,
                maxAmount: gp
              } = Xp.current, Zp = (pp.pageX - op) * Xp.current.maxAmount / 160, Tp = Math.ceil(gp / 2) + Math.ceil(Zp);
              ip.current.amount = Math.min(gp, Math.max(1, Tp)), vp()
            })(pp))
          }, document.addEventListener("pointermove", pp, !0)
        }
        return () => {
          document.removeEventListener("pointermove", pp, !0);
          for (const pp of gp) document.removeEventListener(pp, Zp, !0)
        }
      }));
      const Qp = (0, Tp.useCallback)((() => {
          if (ip.current) {
            const pp = (0, Kp.l)(RI(), ip.current.idx);
            (!vI(ip.current, pp) || pp.amount < ip.current.amount) && Sp()
          }
        }), [Sp]),
        hp = (0, Tp.useCallback)((() => {
          const pp = ip.current;
          if (pp) {
            const op = (0, Kp.l)(RI(), pp.idx);
            vI(pp, op) && (pp.attributes = op.attributes)
          }
        }), []);
      return {
        draggedDomRef: Cp,
        draggedInfoRef: ip,
        specialItemRef: Up,
        hoverInfoDomRef: rp,
        longHoldSplitInfoRef: Xp,
        currHoveredIdx: ap,
        currHoveredDisplayInfo: Ip,
        displayDraggedItemName: bp,
        forceRerenderIfVisible: vp,
        removeDraggedInfoRef: Sp,
        checkDraggedItemConsistencyWithInven: Qp,
        refreshDraggedAttributes: hp,
        swapSlots: Jp,
        getPointerDownForIdx: Yp,
        getPointerUpForIdx: xp,
        getSetHovering: yp,
        setCurrHoveredDisplayInfo: lp,
        moveFollowerTo: Fp
      }
    }
    class sI {
      constructor(pp) {
        this.snapshot = [], this.newSlots = new Set, this.update(pp, !1)
      }
      update(pp, op) {
        const gp = pp.map((pp => {
          var op;
          return pp ? {
            name: pp.name,
            amount: null !== (op = pp.amount) && void 0 !== op ? op : 1
          } : null
        }));
        gp.forEach(((pp, gp) => {
          const Zp = this.snapshot[gp],
            Tp = (null === pp || void 0 === pp ? void 0 : pp.name) !== (null === Zp || void 0 === Zp ? void 0 : Zp.name);
          (!pp || Tp || pp.amount < Zp.amount) && this.newSlots.delete(gp), op && pp && (Tp || pp.amount > Zp.amount) && this.newSlots.add(gp)
        })), this.snapshot = gp
      }
      clearMarks() {
        this.newSlots.clear()
      }
      isNew(pp) {
        return this.newSlots.has(pp)
      }
    }
    const JI = (pp, op, gp) => ({
        button: op,
        shiftKey: gp,
        pageX: pp.clientX,
        pageY: pp.clientY,
        clientX: pp.clientX,
        clientY: pp.clientY,
        pointerType: "mouse"
      }),
      LI = pp => {
        const op = (0, Tp.useRef)(pp);
        op.current = pp, (0, Tp.useEffect)((() => {
          if (!pp.show) return;
          const gp = (pp, gp, Zp, Tp) => {
              const {
                getPointerDownForIdx: zp,
                getPointerUpForIdx: Op
              } = op.current;
              zp(pp)(JI(gp, Zp, Tp)), Op(pp)(JI(gp, Zp, Tp))
            },
            Zp = {
              primary: (pp, op) => {
                gp(pp, op, 0, !1)
              },
              secondary: (pp, op) => {
                gp(pp, op, 2, !1)
              },
              quickMove: (pp, op) => {
                gp(pp, op, 0, !0)
              },
              dropHeld: (pp, gp) => {
                op.current.getPointerDownForIdx(-1)(JI(gp, pp ? 0 : 2, !1))
              },
              dropSlot: (pp, gp) => {
                op.current.dropFromIdx(pp, gp)
              },
              swapWithHotbar: (pp, gp) => {
                op.current.swapWithHotbar(pp, gp)
              },
              cancel: () => {
                op.current.removeDraggedInfoRef()
              },
              isHolding: () => !!op.current.draggedInfoRef.current,
              hasItemAt: pp => {
                const {
                  draggedInfoRef: gp,
                  specialItemRef: Zp
                } = op.current;
                if (pp === fp) return !!Zp.current;
                const Tp = (0, Kp.l)(qp.gameBridge.latest("inventory"), pp);
                return !!Tp && ((pp, op, gp) => oo(op, gp.map((op => po(op, pp)))))(pp, (0, Kp.d)(Tp), [gp.current, Zp.current]).shown
              },
              hover: (pp, gp) => {
                const {
                  moveFollowerTo: Zp,
                  getSetHovering: Tp
                } = op.current;
                Zp(gp.clientX, gp.clientY), Tp(null !== pp && void 0 !== pp ? pp : void 0)(null !== pp, void 0, {
                  pageX: gp.clientX,
                  pageY: gp.clientY
                })
              },
              moveTo: pp => {
                op.current.moveFollowerTo(pp.clientX, pp.clientY)
              },
              close: () => {
                op.current.close()
              }
            };
          return (0, Ya.k)(Zp)
        }), [pp.show])
      };

    function kI(pp) {
      const [op, gp] = (0, Tp.useState)(pp);
      return pp && !op && gp(!0), (0, Tp.useEffect)((() => {
        if (op) return;
        let pp = !0;
        const Zp = () => {
            pp && (pp = !1, gp(!0))
          },
          Tp = "function" === typeof window.requestIdleCallback,
          zp = Tp ? window.requestIdleCallback(Zp, {
            timeout: 2e3
          }) : void 0,
          Op = setTimeout(Zp, Tp ? 2e3 : 1e3);
        return () => {
          pp = !1, clearTimeout(Op), void 0 !== zp && window.cancelIdleCallback(zp)
        }
      }), [op]), op
    }
    var MI = gp(4494),
      nI = gp(38382),
      XI = gp(40600),
      mI = gp(6216),
      WI = gp(38316);
    new URLSearchParams(window.location.search);
    const cI = {
      wear: {},
      armour: null,
      fps: null
    };
    const GI = `.LeftCentre *, .Joystick, .TouchKey, .EffectInfo, .EffectInfosWrapper > :not(.EffectInfo), .ChatIconWrapper, .QuickChat, ${vo.c}`,
      wI = ".EffectInfosWrapper, .ChatIcons",
      PI = {
        height: 0,
        top: 0
      };

    function HI(pp) {
      let {
        show: op
      } = pp;
      const gp = (0, Tp.useRef)(null),
        {
          isTouchScreen: Zp
        } = (0, Vp.m)(["isTouchScreen"]),
        {
          height: zp,
          top: Dp
        } = function(pp, op, gp) {
          const [Zp, zp] = (0, Tp.useState)(PI), Op = (0, Tp.useCallback)((pp => {
            (0, NO.flushSync)((() => {
              zp((op => op.height === pp.height && op.top === pp.top ? op : pp))
            }))
          }), []);
          return (0, Tp.useLayoutEffect)((() => {
            var Zp;
            const Tp = null === (Zp = pp.current) || void 0 === Zp ? void 0 : Zp.parentElement,
              zp = null === Tp || void 0 === Tp ? void 0 : Tp.querySelector(".InvenBody"),
              Dp = null === Tp || void 0 === Tp ? void 0 : Tp.closest(".EntireInventoryWrapper");
            if (!Tp || !(zp instanceof HTMLElement) || !(Dp instanceof HTMLElement)) return;
            const ap = matchMedia(so.c),
              Bp = () => {
                if (ap.matches) return void Op(PI);
                const pp = Tp.getBoundingClientRect().left,
                  op = zp.getBoundingClientRect(),
                  Zp = Dp.getBoundingClientRect().left + (parseFloat(getComputedStyle(Dp).paddingLeft) || 0),
                  Bp = gp ? function() {
                    const pp = document.querySelector(".InGameHeaderAndChat");
                    if (!(pp instanceof HTMLElement) || null === pp.querySelector(".Chat")) return null;
                    const op = pp.getBoundingClientRect();
                    if (0 === op.width) return null;
                    const gp = parseFloat(getComputedStyle(pp).maxHeight),
                      Zp = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
                      Tp = Number.isFinite(gp) ? gp : Math.min(22 * Zp, .4 * window.innerHeight);
                    return {
                      floor: op.top + Tp,
                      right: op.right
                    }
                  }() : null,
                  Ip = Tp.getBoundingClientRect().top,
                  lp = gp => {
                    const Zp = pp - WI.j - gp * mI.c,
                      Tp = null !== Bp && Bp.right > Zp ? Bp.floor : -1 / 0,
                      zp = Math.ceil(Math.max(op.top + (op.height - gp * (1 - WI.i)) / 2, Tp) - Ip);
                    return {
                      top: zp,
                      height: Math.min(gp, Math.floor((op.bottom - Ip - zp) / (1 - WI.i)))
                    }
                  },
                  bp = (0, WI.v)(pp - Zp, op.height);
                if (0 === bp) return void Op(PI);
                const jp = op.top + (op.height - bp * (1 - WI.i)) / 2,
                  qp = null !== Bp && Bp.floor > jp ? op.bottom : jp + bp * (1 - WI.i);
                let Cp = Zp;
                for (const gp of document.querySelectorAll(GI)) {
                  const op = gp.getBoundingClientRect();
                  op.width > 0 && op.height > 0 && op.left < pp && op.top < qp && op.bottom > jp && "visible" === getComputedStyle(gp).visibility && (Cp = Math.max(Cp, op.right))
                }
                const ip = (0, WI.v)(pp - Cp, op.height);
                let Up = lp(ip);
                if (null !== Bp) {
                  const op = lp(Math.min(ip, Math.floor((pp - WI.j - Bp.right) / mI.c)));
                  Up = op.height >= Up.height ? op : Up
                }
                Op(Up.height < WI.n ? PI : Up)
              },
              Ip = new ResizeObserver(Bp);
            Ip.observe(Tp), Ip.observe(zp), Ip.observe(Dp);
            for (const pp of document.querySelectorAll(wI)) Ip.observe(pp);
            const lp = document.querySelector(".TopLeftElements");
            op && gp && null !== lp && Ip.observe(lp);
            const bp = new MutationObserver(Bp),
              jp = document.querySelector(".InGameUi");
            return null !== jp && bp.observe(jp, {
              attributes: !0,
              attributeFilter: ["class"]
            }), () => {
              Ip.disconnect(), bp.disconnect()
            }
          }), [pp, op, gp, Op]), Zp
        }(gp, op, !Zp),
        ap = zp > 0,
        Bp = op && ap,
        [lp, bp] = (0, Tp.useState)((() => (0, WI.p)(uI(qp.gameBridge.latest("inventory").player)))),
        jp = function(pp, op, gp, Zp) {
          var zp;
          const Op = (0, Tp.useRef)(null),
            [Dp, ap] = (0, Tp.useState)(!1),
            [Bp, Ip] = (0, Tp.useState)(!1),
            lp = (0, ip.k)(),
            {
              userContext: bp
            } = (0, rp.d)(),
            jp = (0, ep.h)("players", (pp => {
              var op, gp;
              const Zp = null === pp.localId ? null : null !== (op = null === (gp = pp.byId[pp.localId]) || void 0 === gp ? void 0 : gp.cosmetics) && void 0 !== op ? op : null;
              return null === Zp ? null : JSON.stringify(Zp)
            })),
            Cp = (0, Tp.useMemo)((() => ({
              ...null === jp ? bp.getPlayerCosmetics() : JSON.parse(jp),
              ...cI.wear
            })), [jp, bp]),
            Up = (0, Tp.useRef)(Cp),
            dp = (0, Tp.useRef)(new Map),
            Vp = (0, Tp.useCallback)((() => {
              const pp = Op.current;
              if (null !== pp)
                for (const gp of ca.n) {
                  var op;
                  const Zp = null !== (op = Up.current[gp]) && void 0 !== op ? op : (0, MI.c)(gp);
                  dp.current.get(gp) !== Zp && (dp.current.set(gp, Zp), pp.setCosmetic(gp, Zp))
                }
            }), []);
          (0, Tp.useEffect)((() => {
            if (!Bp && gp) {
              if (!op) return lp.whenShown((() => {
                const pp = setTimeout((() => {
                  Ip(!0)
                }), 6e3);
                return () => {
                  clearTimeout(pp)
                }
              }));
              Ip(!0)
            }
          }), [Bp, gp, op, lp]), (0, Tp.useEffect)((() => {
            const op = pp.current;
            if (!Bp || null === op) return;
            const gp = nI.j.openCharacter(op, "player");
            Op.current = gp, gp.setStill(!0), dp.current.clear(), Vp(), gp.setArmour(uI(qp.gameBridge.latest("inventory").player));
            const Zp = (0, XI.n)();
            let Tp = !1;
            const zp = gp.ready.then((() => {
              if (!Tp) return Promise.all(ca.n.map((pp => gp.untilDrawn(pp))))
            }));
            let Dp;
            const Ip = new Promise((pp => {
              Dp = setTimeout(pp, 1e4)
            }));
            return Promise.race([zp, Ip]).catch((pp => {
              console.warn("[inventory-character] the character couldn't draw", pp)
            })).finally((() => {
              Zp(), Tp || ap(!0)
            })), () => {
              Tp = !0, clearTimeout(Dp), Zp(), Op.current = null, gp.close()
            }
          }), [Bp, pp, Vp]), (0, Tp.useEffect)((() => {
            Up.current = Cp;
            const pp = Op.current;
            if (null === pp) return;
            if (Vp(), !op) return void pp.setParked(Dp);
            let gp = requestAnimationFrame((() => {
              gp = requestAnimationFrame((() => {
                pp.setParked(!1)
              }))
            }));
            return () => {
              cancelAnimationFrame(gp)
            }
          }), [op, Dp, Cp, Vp]);
          const vp = null !== (zp = cI.fps) && void 0 !== zp ? zp : WI.e,
            Sp = "still" === vp ? null : vp,
            Rp = null !== Sp && (Zp || (0, WI.w)(Cp));
          return (0, Tp.useEffect)((() => {
            const pp = Op.current;
            if (!Bp || null === pp || !Rp || null === Sp) return;
            pp.setStill(!1);
            const gp = op && Sp > 0 ? (0, XI.n)(Sp) : void 0;
            return () => {
              null === gp || void 0 === gp || gp(), pp.setStill(!0)
            }
          }), [Bp, op, Rp, Sp]), (0, Tp.useEffect)((() => {
            const op = pp.current;
            if (!Bp || null === op) return;
            const gp = new ResizeObserver((pp => {
              let [op] = pp;
              const {
                width: gp,
                height: Zp
              } = op.contentRect;
              var Tp;
              gp > 0 && Zp > 0 && (null === (Tp = Op.current) || void 0 === Tp || Tp.resize(gp, Zp))
            }));
            return gp.observe(op), () => {
              gp.disconnect()
            }
          }), [Bp, pp]), Op
        }(gp, Bp, ap, lp);
      (0, ep.d)("inventory", (pp => {
        var op;
        let {
          player: gp
        } = pp;
        const Zp = uI(gp);
        null === (op = jp.current) || void 0 === op || op.setArmour(Zp), bp((0, WI.p)(Zp))
      }));
      const Cp = Math.round(zp * mI.c);
      return (0, Ip.jsx)("div", {
        ref: gp,
        className: Op()("InventoryCharacter", {
          InventoryCharacterHidden: !Bp
        }),
        style: {
          height: zp,
          width: Cp,
          right: `calc(100% + ${WI.j}px)`,
          top: Dp
        },
        "aria-hidden": !0
      })
    }

    function uI(pp) {
      var op;
      return null !== (op = function(pp) {
        const op = cI.armour;
        return null === op ? null : Uint32Array.from(gI.d, (gp => {
          const Zp = pp(`${op.material} ${gp}`);
          return void 0 === Zp ? 0 : Zp | op.tier << 16
        }))
      }(cz.d)) && void 0 !== op ? op : (0, WI.t)(pp, cz.d)
    }
    const YI = new URLSearchParams(window.location.search).has("inventoryCharacter"),
      xI = YI || "beside" === pD.c.inventory_character_v1;
    const QI = (0, Tp.memo)((function(pp) {
      var op;
      let {
        show: gp,
        onOpen: Zp,
        onClose: zp,
        variation: Dp
      } = pp;
      (0, Qo.m)(), (0, Qo.i)(gp);
      const Bp = (0, Tp.useRef)(null),
        lp = (0, Tp.useRef)(null),
        bp = function(pp) {
          const [op, gp] = (0, Tp.useState)(!0), [Zp, zp] = (0, Tp.useState)(!1), Op = (0, Tp.useRef)(null), Dp = (0, Tp.useRef)(null), ap = (0, vp.h)("_shield"), Bp = (0, Tp.useRef)(null), Ip = (0, vp.h)("_health"), lp = (0, Tp.useRef)(null);

          function bp(pp) {
            const op = Date.now() + pp;
            op < Dp.current || (gp(!1), clearTimeout(Op.current), Dp.current = op, Op.current = setTimeout((() => {
              gp(!0)
            }), pp))
          }
          return (0, Tp.useEffect)((() => {
            bp(ea);
            const pp = ha.c.subscribe("requestingPlayVideoAd", (() => {
              bp(ea)
            }));
            return () => {
              clearTimeout(Op.current), ha.c.unsubscribe(pp)
            }
          }), []), (0, Tp.useEffect)((() => {
            (Bp.current > ap || lp.current > Ip) && bp(6e4), Bp.current = ap, lp.current = Ip
          }), [ap, Ip]), (0, Tp.useEffect)((() => {
            let op = null;
            return pp ? op = setTimeout((() => {
              zp(!0)
            }), 250) : zp(!1), () => {
              clearTimeout(op)
            }
          }), [pp]), op && Zp
        }(gp);
      (0, ap.h)(ua.d, null);
      const jp = (0, ua.k)(),
        Cp = jp.some((pp => pp.panel)),
        {
          userContext: Up
        } = (0, rp.d)(),
        dp = (0, ep.h)("inventory", (pp => {
          const op = pp.chest;
          return null !== op && (eB(op.numSlots) || pI(op, Up.whamm))
        })),
        Sp = kI(gp),
        Rp = (0, Qa.b)(gp && Sp),
        Fp = kI(gp);
      (0, Tp.useEffect)((() => {
        gp && (YI || (0, pD.l)("inventory_character_v1"), (0, Go.c)())
      }), [gp]);
      const [Ap, yp] = (0, Tp.useState)([]), sp = (0, Tp.useCallback)((pp => {
        yp((op => op.filter((op => op.id !== pp))))
      }), []), Jp = (0, Tp.useRef)(null), Lp = (0, Tp.useRef)(0), kp = (0, Tp.useCallback)((() => {
        Jp.current && (Lp.current = Jp.current.scrollTop), zp()
      }), [zp]), Mp = (0, Qp.i)(), np = (0, vp.h)("inventoryItemsMoveable") && !Mp, Xp = (0, vp.h)("canCraft"), {
        clientEscMenuOptions: mp
      } = (0, Vp.m)(["clientEscMenuOptions"]), Wp = (0, Tp.useRef)(null);
      Wp.current || (Wp.current = new sI(qp.gameBridge.latest("inventory").player));
      const cp = Wp.current,
        {
          draggedDomRef: Gp,
          draggedInfoRef: wp,
          specialItemRef: Pp,
          hoverInfoDomRef: Hp,
          longHoldSplitInfoRef: Yp,
          currHoveredIdx: xp,
          currHoveredDisplayInfo: hp,
          displayDraggedItemName: tp,
          forceRerenderIfVisible: Np,
          removeDraggedInfoRef: po,
          checkDraggedItemConsistencyWithInven: oo,
          refreshDraggedAttributes: go,
          swapSlots: Zo,
          getPointerDownForIdx: To,
          getPointerUpForIdx: zo,
          getSetHovering: Oo,
          setCurrHoveredDisplayInfo: Do,
          moveFollowerTo: ao
        } = yI({
          show: gp,
          close: kp,
          canCraft: Xp,
          variation: Dp,
          inventoryItemsMoveable: np,
          setCraftFlyAnims: yp
        });
      (0, Tp.useEffect)((() => {
        const pp = !gp && null !== qp.gameBridge.latest("inventory").chest;
        if (pp && qp.gameBridge.send("closeChest", null), gp || (cp.clearMarks(), Oo(null)(!1)), pp) {
          Ea.soundManager.play("chestClose", 1).rate(.8 + .4 * Math.random())
        }
      }), [gp]), (0, ep.d)("chestToggled", (pp => {
        if (pp ? Zp() : gp && kp(), pp) {
          Ea.soundManager.play("chestOpen", 1).rate(.8 + .4 * Math.random())
        }
      }));
      const Io = (0, ip.k)(),
        jo = (0, Tp.useRef)(!1);
      (0, ep.d)("inventory", (pp => {
        let {
          player: op
        } = pp;
        const Zp = (0, Qp.b)();
        var Tp, zp, Op;
        (Zp && !jo.current && cp.clearMarks(), cp.update(op, !gp && Io.shown && !Zp && !jo.current), jo.current = Zp, Pp.current) && (Pp.current = (zp = Pp.current, Op = null !== (Tp = op[Pp.current.idx]) && void 0 !== Tp ? Tp : null, vI(zp, Op) ? (zp.attributes = Op.attributes, null !== Op.amount && zp.amount > Op.amount && (zp.amount = Op.amount), zp) : null));
        go(), null !== xp && Oo(xp)(!0), Np()
      })), (0, Tp.useEffect)((() => (qp.gameBridge.send("setInventoryOpen", gp), () => {
        qp.gameBridge.send("setInventoryOpen", !1)
      })), [gp]);
      const qo = (pp, op) => {
        if (Mp) return;
        if (pp === fp) return void(pp => {
          const op = Pp.current;
          if (!op || null === (0, Kp.l)(qp.gameBridge.latest("inventory"), op.idx)) return;
          const gp = pp ? Math.max(op.amount, 1) : 1,
            Zp = op.amount - gp;
          if (!qp.gameBridge.send("removeInventoryItem", {
              slot: op.idx,
              amount: gp,
              drop: !0
            })) return;
          const Tp = Pp.current;
          Tp && (Tp.amount = Math.min(Tp.amount, Zp), Tp.amount <= 0 && (Pp.current = null)), Np()
        })(op);
        const gp = null === pp ? null : (0, Kp.l)(qp.gameBridge.latest("inventory"), pp);
        if (null !== gp) {
          var Zp, Tp, zp;
          const Op = op && null !== (Zp = gp.amount) && void 0 !== Zp ? Zp : 1;
          qp.gameBridge.send("removeInventoryItem", {
            slot: pp,
            amount: Op,
            drop: !0
          }), pp === (null === (Tp = wp.current) || void 0 === Tp ? void 0 : Tp.idx) && (wp.current.amount -= Op, wp.current.amount <= 0 && po(), Np()), pp === (null === (zp = Pp.current) || void 0 === zp ? void 0 : zp.idx) && (Pp.current = null, Np())
        }
      };
      (0, ep.d)("inventoryDropRequested", (pp => {
        gp && xp !== fp && qo(xp, pp)
      }));
      const Co = (pp, op) => {
        if (!np) return;
        let gp = op;
        if (op === fp) {
          if (!Pp.current) return;
          gp = Pp.current.idx
        }
        const Zp = Zo(pp, gp);
        if (Zp && wp.current && (wp.current.idx === gp ? wp.current.idx = pp : wp.current.idx === pp && (wp.current.idx = gp)), Zp && op === fp) {
          const pp = (0, Kp.l)(qp.gameBridge.latest("inventory"), gp);
          Pp.current = pp ? {
            idx: gp,
            name: pp.name,
            attributes: pp.attributes,
            amount: (0, Kp.d)(pp)
          } : null
        }
        Np()
      };
      (0, ep.d)("numberKeyPressed", (pp => {
        null !== xp && gp && Co(pp - 1, xp)
      })), (0, Tp.useEffect)((() => {
        gp || (Pp.current = null, po(), Do(null))
      }), [gp, po, Do, Pp]), (0, Tp.useEffect)((() => {
        Mp && (Pp.current = null, po())
      }), [Mp, po, Pp]);
      const io = Pp.current;
      (0, Tp.useEffect)((() => {
        xp === fp && Oo(fp)(!0)
      }), [io, xp, Oo]);
      const Uo = () => {
        oo(), go(), Np()
      };
      (0, ep.d)("chestRefreshed", Uo), (0, ep.d)("inventorySynced", Uo);
      const [ro, Vo] = (0, Tp.useState)(new Map), vo = null !== (op = ro.get(Dp)) && void 0 !== op ? op : null, So = (pp, op) => {
        Vo((gp => {
          const Zp = gp.get(pp);
          return Zp && Zp.name === op.name && Zp.YD === op.YD ? gp : new Map(gp).set(pp, op)
        }))
      };
      (0, ap.f)("craftingRecipesEdited", (() => {
        Np()
      })), (0, ap.f)(vB.c, (pp => {
        let {
          variation: op,
          itemName: gp
        } = pp;
        So(op, {
          name: gp,
          YD: 0
        })
      }));
      const [Ro, Fo] = (0, Tp.useState)(null), [Ao, yo] = (0, Tp.useState)(null);
      (0, ep.d)("enchantingTableOpened", (pp => {
        let {
          position: op,
          blockName: gp
        } = pp;
        Fo(op), yo(gp)
      }));
      const [so, Jo] = (0, Tp.useState)(""), [Lo, ko] = (0, Tp.useState)(null);
      (0, Tp.useEffect)((() => {
        gp && Jp.current && (Jp.current.scrollTop = Lp.current)
      }), [gp]);
      return LI({
        show: gp,
        close: kp,
        draggedInfoRef: wp,
        specialItemRef: Pp,
        getPointerDownForIdx: To,
        getPointerUpForIdx: zo,
        getSetHovering: Oo,
        moveFollowerTo: ao,
        removeDraggedInfoRef: po,
        dropFromIdx: qo,
        swapWithHotbar: Co
      }), (0, Tp.useEffect)((() => {
        Yo({
          draggedInfo: wp.current,
          specialItemInfo: Pp.current,
          setHovered: Oo,
          pointerDown: To,
          pointerUp: zo,
          variation: Xp ? Dp : void 0,
          craftFlyAnims: Ap
        })
      })), (0, Tp.useEffect)((() => xo), []), (0, Ip.jsxs)(LT.e, {
        show: gp,
        style: {
          touchAction: gp ? "none" : void 0
        },
        children: [wp.current && (0, Ip.jsx)(fa, {
          draggedInfo: wp.current,
          toAddRef: Gp
        }), wp.current && tp && (0, Ip.jsx)(Ka, {
          className: "DraggedInvenItemName",
          displayInfo: AI(wp.current),
          domRef: null
        }), !wp.current && hp && (0, Ip.jsx)(Ka, {
          displayInfo: hp,
          domRef: Hp
        }), Yp.current && wp.current && (0, Ip.jsx)(Na, {
          info: Yp.current,
          draggedInfo: wp.current
        }), Ap.map((pp => (0, Ip.jsx)(bo, {
          anim: pp,
          onComplete: sp
        }, pp.id))), (0, Ip.jsx)(RT.c, {
          show: gp,
          className: "InventoryBackgroundScreen",
          globallyUniqueKey: "Inventory",
          close: kp,
          togglePointerLock: !1,
          closeOnPressBackground: !1,
          preventContextMenu: !0,
          pointerDown: To(-1),
          pointerUp: zo(-1),
          doGameplayStartStopOnShow: !0
        }), Sp && (0, Ip.jsxs)("div", {
          ref: Rp,
          className: "EntireInventoryWrapper",
          children: [(0, Ip.jsx)("div", {
            ref: Bp,
            className: "InventoryAdOuter",
            children: (0, KT.k)() && (0, Ip.jsx)(yT.b, {
              info: {
                adType: "leaderboard",
                adId: 6,
                adAlias: "inventory"
              },
              sizeInfo: {
                parentRef: Bp
              },
              verticalAlign: "start",
              showing: gp && bp,
              extraContrastBackgroundBox: "top",
              noFillShowBloxdAdProbability: 0,
              autoRefreshMode: "none"
            })
          }), (0, Ip.jsxs)("div", {
            className: "InventoryWrapper",
            children: [(0, Ip.jsxs)("div", {
              className: Op()("Inventory", {
                WithGameButtons: jp.length > 0,
                WithPanelButtons: Cp,
                WideChestOpen: dp
              }),
              children: [(0, Ip.jsx)("div", {
                className: "InventoryFiller"
              }), (0, Ip.jsx)(xa, {
                show: gp,
                buttons: jp
              }), (0, Ip.jsxs)("div", {
                className: "InvenBody",
                children: [(0, Ip.jsx)(oI, {
                  variation: Dp,
                  canCraft: Xp,
                  show: gp,
                  creativeMounted: Fp,
                  specialItemRef: Pp,
                  draggedInfo: wp.current,
                  getSetHovering: Oo,
                  getPointerDownForIdx: To,
                  getPointerUpForIdx: zo,
                  enchantingTablePosition: Ro,
                  enchantingTableBlockName: Ao,
                  selectedCraftable: vo,
                  dispatchSelectedCraftable: pp => {
                    So(Dp, pp)
                  },
                  creativeScrollDiv: Jp,
                  creativeSearchVal: so,
                  setCreativeSearchVal: Jo,
                  creativeCategory: Lo,
                  setCreativeCategory: ko,
                  onCraft: function(pp, op) {
                    let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
                    if (oo(), (pp || gp.length > 0) && yp((op => {
                        const Zp = [...op],
                          Tp = op.filter((pp => "ingredient" === pp.kind)).length;
                        for (const pp of gp.slice(0, Math.max(0, 24 - Tp))) Zp.push({
                          id: Bo(),
                          ...pp,
                          to: pp.to
                        });
                        return pp && Zp.push({
                          id: Bo(),
                          ...pp,
                          to: (0, Kp.g)(pp.kO)
                        }), Zp
                      })), null !== op && np) {
                      var Zp;
                      const pp = qp.gameBridge.latest("inventory");
                      (0, Ep.Bb)(null === (Zp = (0, Kp.l)(pp, op)) || void 0 === Zp ? void 0 : Zp.name) ? To(op)({
                        button: 0,
                        shiftKey: !0
                      }): Zo(op, pp.selectedSlot)
                    }
                  }
                }), (0, Ip.jsx)(aI, {
                  draggedInfo: wp.current,
                  specialItemInfo: Pp.current,
                  craftFlyAnims: Ap,
                  getSetHovering: Oo,
                  getPointerDownForIdx: To,
                  getPointerUpForIdx: zo,
                  variation: Dp,
                  canCraft: Xp,
                  isNewSlot: pp => mp.showNewItemIndicator && cp.isNew(pp)
                })]
              }), xI && (0, Ip.jsx)(HI, {
                show: gp && !Mp
              })]
            }), (0, Ip.jsx)("div", {
              className: "InventoryAdOuter",
              children: (0, Ip.jsx)("div", {
                ref: lp,
                className: "InventoryAd",
                children: (0, Ip.jsx)("div", {
                  className: "InventoryAdInner"
                })
              })
            })]
          })]
        })]
      })
    }));
    var EI = gp(1941);
    const hI = (0, Tp.memo)((function(pp) {
      let {
        show: op,
        onOpen: gp,
        onClose: Zp
      } = pp;
      const zp = (0, Tp.useRef)(0),
        Op = () => (0, EI.h)() && !(0, EI.o)() && zp.current <= 2;
      op = Op() && op;
      const Dp = () => {
        zp.current++, Zp()
      };
      (0, ap.f)("ctrlCrouchWithoutFullscreen", (() => {
        Op() && gp()
      })), (0, ap.f)("displaymodeFullscreenChange", (pp => {
        op && pp && Dp()
      }));
      const Bp = "crazygames" === WT.siteUsed;
      return (0, Ip.jsx)(RT.c, {
        close: Dp,
        escDoesExit: !0,
        show: op,
        togglePointerLock: !1,
        globallyUniqueKey: "CantCtrlCrouchIfNotFullscreenComp",
        children: (0, Ip.jsxs)(AT.b, {
          level: 3,
          surface: "page",
          className: "CantCtrlCrouchIfNotFullscreenComp SmallTextBold",
          children: [(0, Ip.jsx)("div", {
            className: "CantCtrlCrouchHeader",
            children: "Go fullscreen to crouch with ctrl"
          }), Bp && (0, Ip.jsx)("div", {
            className: "CantCtrlCrouchInstructions SmallTextLight",
            children: "Press the crazygames full screen button"
          }), (0, Ip.jsx)("div", {
            className: "CantCtrlCrouchSubtext SmallTextLight",
            children: "(Otherwise I can't stop CTRL+W closing the window!)"
          }), (0, Ip.jsxs)("div", {
            className: "CantCtrlCrouchButtonsContainer",
            children: [!Bp && (0, Ip.jsx)(sT.m, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                (0, EI.v)(), Dp()
              },
              children: (0, Ip.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Go Fullscreen"
              })
            }), (0, Ip.jsx)(sT.T, {
              className: "CantCtrlCrouchButtonWrapper",
              onClick: () => {
                Dp()
              },
              children: (0, Ip.jsx)("div", {
                className: "CantCtrlCrouchButton",
                children: "Nevermind"
              })
            })]
          })]
        })
      })
    }));
    var tI = gp(5429),
      eI = gp(5445),
      fI = gp(5230),
      KI = gp(5373),
      NI = gp(6339),
      pl = gp(6346);

    function ol(pp, op) {
      return (0, KI.h)(!0, pp, op) ? () => {
        !async function(pp) {
          await fI.e.refresh();
          const {
            data: op,
            failed: gp
          } = fI.e.getState();
          if (null === op || gp) return;
          const Zp = fI.e.getExclusion(pp);
          if ("blocked" === Zp) return;
          const Tp = null === Zp;
          cZ.NotificationProvider.showCustomPopup({
            body: op => {
              const gp = gp => ({
                text: NI.k[gp].text,
                onClick: () => {
                  op(), (0, pl.i)(gp, pp, null)
                }
              });
              return (0, Ip.jsx)(hO.i, {
                title: Tp ? "socialBar:ignoreOrBlockAfterReport" : "socialBar:blockAfterReport",
                textOpts: {
                  title: {
                    playerName: pp
                  }
                },
                secondary: Tp ? gp("ignore") : void 0,
                confirm: gp("block"),
                cancel: {
                  text: "socialBar:notNow",
                  onClick: op
                },
                destructive: !0
              })
            },
            disableExitButton: !0,
            unlockPointerKey: "exclusionAfterReport"
          })
        }(pp)
      } : null
    }
    gp(5436);
    const gl = (0, Tp.memo)((function(pp) {
      let {
        show: op,
        onOpen: gp,
        onClose: Zp
      } = pp;
      const [zp, Op] = (0, Tp.useState)(""), [Dp, Bp] = (0, Tp.useState)(""), [lp, bp] = (0, Tp.useState)(null), [jp, Cp] = (0, Tp.useState)(null), ip = (0, ep.i)("hiddenPlayerNames"), Up = {
        kind: "worldCodeLine",
        onSubmit: (pp, op) => {
          Zp(), qp.gameBridge.send("reportWorldCodeChat", {
            chatMsgId: jp,
            policy: pp,
            details: op
          })
        }
      }, rp = {
        kind: "player",
        shownPlayerName: (0, uD.d)(zp, ip),
        onSubmit: (pp, op) => {
          Zp(), (0, eI.c)({
            playerId: Dp,
            playerName: zp,
            chatMsgId: jp,
            policyId: pp,
            details: op,
            onAccepted: ol(zp, ip)
          })
        }
      };
      return (0, ap.f)("OpenReportMenu", (pp => {
        let {
          playerEId: op,
          playerName: Zp,
          dD: Tp,
          serverChatMsgId: zp
        } = pp;
        Bp(op), Op(Zp), bp(Tp), Cp(zp), gp()
      })), (0, Ip.jsx)(RT.c, {
        show: op,
        close: Zp,
        padShowsHud: !0,
        togglePointerLock: !1,
        escDoesExit: !0,
        className: "ReportBackgroundScreen",
        globallyUniqueKey: "MakeReportComponent",
        children: (0, Ip.jsx)(AT.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: "ReportPanel",
          children: op && (0, Ip.jsx)(tI.c, {
            reported: null === Dp ? Up : rp,
            chatMessage: lp,
            inGame: !0,
            onCancel: Zp
          })
        })
      })
    }));
    var Zl = gp(41006),
      Tl = gp(5434);
    const zl = {
        playerGone: "report:reportKeyPlayerGone",
        rateLimited: "report:reportKeyRateLimited",
        timedOut: "report:reportKeyTimedOut"
      },
      Ol = (0, Tp.memo)((function(pp) {
        var op, gp;
        let {
          show: Zp,
          onOpen: zp,
          onClose: Op
        } = pp;
        const {
          t: Dp
        } = (0, Rp.D)(), [Bp, lp] = (0, Tp.useState)(null), [bp, jp] = (0, Tp.useState)(0);
        (0, ap.f)("OpenDiscordReportBox", (pp => {
          qp.gameBridge.send("requestDiscordReportKey", pp), lp(null), jp(0), zp()
        })), (0, ap.f)("setDiscordReportKey", lp);
        const Cp = Zp && null === Bp;
        (0, Tp.useEffect)((() => {
          if (!Cp) return;
          const pp = setTimeout((() => {
            console.warn("No answer to a Discord report key request within 10000 ms"), lp({
              Ho: null,
              uo: "timedOut"
            })
          }), 1e4);
          return () => {
            clearTimeout(pp)
          }
        }), [Cp]);
        const ip = null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.Ho) && void 0 !== op ? op : null,
          Up = null !== (gp = null === Bp || void 0 === Bp ? void 0 : Bp.uo) && void 0 !== gp ? gp : null;
        return (0, Ip.jsx)(RT.c, {
          show: Zp,
          close: Op,
          padShowsHud: !0,
          togglePointerLock: !1,
          escDoesExit: !0,
          className: "ReportBackgroundScreen",
          globallyUniqueKey: "MakeDiscordReportComponent",
          children: (0, Ip.jsx)(AT.b, {
            level: 3,
            size: "large",
            surface: "panel",
            className: "ReportPanel",
            children: (0, Ip.jsxs)(hO.i, {
              className: "ReportKeyBox",
              title: "report:discordReportTitle",
              subtitle: null === Up ? "report:discordReportDescription" : void 0,
              confirm: null === Up ? {
                text: "report:openDiscord",
                onClick: () => {
                  window.open(Zl.d, "_blank", "noreferrer")
                },
                padMouseOnly: !0
              } : void 0,
              cancel: {
                text: null === Up ? "general:cancel" : "general:ok",
                onClick: Op
              },
              padStartsOn: "cancel",
              children: [null !== Up && (0, Ip.jsx)(Tl.b, {
                children: Dp(zl[Up])
              }), null === Up && (0, Ip.jsxs)("div", {
                className: "ReportKeyRow",
                children: [(0, Ip.jsx)(AT.b, {
                  level: 2,
                  surface: "input",
                  className: "ReportKeyInner",
                  children: null !== ip && void 0 !== ip ? ip : Dp("report:loadingReportKey")
                }), (0, Ip.jsx)(sT.d, {
                  className: "ReportKeyCopyButton",
                  onClick: () => {
                    navigator.clipboard.writeText(ip).catch((pp => {
                      console.error("Failed to copy report key:", pp)
                    })), jp(Date.now())
                  },
                  disabled: Date.now() - bp < 1e3 || !ip,
                  children: Date.now() - bp < 1e3 ? Dp("general:copied") : Dp("general:copy")
                })]
              })]
            })
          })
        })
      })),
      Dl = {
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
      al = (0, Tp.memo)((function(pp) {
        let {
          show: op,
          onOpen: gp,
          onClose: Zp
        } = pp;
        const [zp, Op] = (0, Tp.useState)(null), Dp = (0, Tp.useRef)(0), Bp = (0, Tp.useRef)(null), {
          t: lp
        } = (0, Rp.D)();
        (0, ap.f)("EditCustomLobbyBlock", (pp => {
          let {
            pos: op
          } = pp;
          Op(op), null !== op && gp(), Bp.current.scrollTo(0, Dp.current)
        }));
        const bp = pp => {
          qp.gameBridge.send("setCustomLobbyBlock", {
            pos: zp,
            blockName: pp
          }), Zp()
        };
        return (0, Ip.jsx)(RT.c, {
          className: "CustomLobbyBlockEditorOuter",
          close: Zp,
          escDoesExit: !0,
          show: op,
          togglePointerLock: !1,
          globallyUniqueKey: "CustomLobbyBlockEditor",
          children: (0, Ip.jsx)("div", {
            className: "CustomLobbyBlockEditor",
            ref: Bp,
            onScroll: () => {
              Dp.current = Bp.current.scrollTop
            },
            children: (0, Ip.jsx)("div", {
              className: "CustomLobbyBlockGameContainer",
              children: Object.entries(Dl).map((pp => {
                let [op, gp] = pp;
                return (0, Ip.jsxs)("div", {
                  className: "CustomLobbyBlockGame",
                  children: [(0, Ip.jsx)("h2", {
                    className: "CustomLobbyBlockGameTitle",
                    children: lp(op)
                  }), (0, Ip.jsx)(AT.b, {
                    level: 2,
                    className: "CustomLobbyBlockCategoryContainer",
                    children: Object.entries(gp).map((pp => {
                      let [op, {
                        tooltip: gp,
                        blocks: Zp
                      }] = pp;
                      return (0, Ip.jsxs)("div", {
                        className: "CustomLobbyBlockCategory",
                        children: [(0, Ip.jsxs)("h3", {
                          className: "CustomLobbyBlockCategoryTitle",
                          children: [lp(op), (0, Ip.jsx)(Wp.c, {
                            hoverInfo: lp(gp),
                            className: "CustomLobbyBlockTooltip"
                          })]
                        }), (0, Ip.jsx)("div", {
                          className: "CustonLobbyBlockContainer",
                          children: Zp.map((pp => (0, Ip.jsx)(Bl, {
                            blockName: pp,
                            selectBlock: bp
                          }, pp)))
                        })]
                      }, op)
                    }))
                  })]
                }, op)
              }))
            })
          })
        })
      })),
      Bl = (0, Tp.memo)((function(pp) {
        var op;
        let {
          blockName: gp,
          selectBlock: Zp
        } = pp;
        const Tp = (0, cz.d)(gp),
          zp = null !== (op = void 0 === Tp ? void 0 : (0, Gz.displayNameOf)(Tp)) && void 0 !== op ? op : gp,
          Op = void 0 === Tp ? void 0 : (0, Gz.descriptionOf)(Tp);
        return (0, Ip.jsx)(Wp.d, {
          tooltipInner: (0, Ip.jsxs)("div", {
            className: "CustomLobbyBlockNameTooltip",
            children: [(0, Ip.jsx)("div", {
              className: "CustomLobbyBlockName",
              children: (0, Ip.jsx)(Bp.d, {
                text: zp
              })
            }), Op && (0, Ip.jsx)("div", {
              className: "CustomLobbyBlockDescription",
              children: (0, Ip.jsx)(Bp.d, {
                text: Op
              })
            })]
          }),
          children: (0, Ip.jsx)(AT.b, {
            level: 3,
            surface: "raised",
            className: "CustomLobbyBlockButton",
            onClick: () => Zp(gp),
            children: (0, Ip.jsx)(Xp.b, {
              itemName: gp,
              amount: 1
            })
          })
        }, gp)
      }));
    var Il = gp(3929);

    function ll() {
      const pp = (0, ep.i)("itemInfo");
      return (0, Tp.useMemo)((() => function(pp) {
        return {
          getDefaultItemStat(op, gp) {
            var Zp;
            const Tp = pp[op];
            return "description" === gp ? null === Tp || void 0 === Tp ? void 0 : Tp.description : null !== (Zp = null === Tp || void 0 === Tp ? void 0 : Tp.displayName) && void 0 !== Zp ? Zp : op
          }
        }
      }(pp)), [pp])
    }
    const bl = (0, Tp.memo)((function(pp) {
        var op, gp, Zp, zp, Dp, Bp, lp, bp, jp, qp, Cp, ip, Up, rp, dp, Vp, vp, Sp, Fp, Ap, yp, sp, Jp;
        let {
          togglePointerLock: Lp,
          show: kp,
          onOpen: Mp,
          onClose: np
        } = pp;
        const {
          t: mp
        } = (0, Rp.D)(), Gp = ll(), wp = (0, Tp.useRef)(null), Hp = (0, Tp.useRef)(Il.c.MobHungerLevel.Hungry), Yp = (0, Tp.useRef)(null), xp = (0, Pp.d)(), Qp = (0, Tp.useRef)(null), Ep = (0, Tp.useRef)(null), hp = wp.current;
        (0, Tp.useEffect)((() => {
          if (!kp) return;
          const pp = nI.j.openPet(Qp.current);
          return Ep.current = pp, () => {
            pp.close(), Ep.current = null
          }
        }), [kp]), (0, Tp.useEffect)((() => {
          kp && hp && Ep.current.show(function(pp) {
            var op;
            let {
              mobType: gp,
              mobSettings: Zp
            } = pp;
            return {
              mobType: gp,
              variation: null !== (op = Zp.variation) && void 0 !== op ? op : "default",
              metaInfo: Zp.metaInfo,
              tamed: !(0, Co.G)(Zp.ownerDbId)
            }
          }(hp))
        }), [kp, hp]), (0, Tp.useEffect)((() => {
          const pp = () => {
            var pp;
            const op = Il.c.getMobHungerLevel(null === (pp = wp.current) || void 0 === pp ? void 0 : pp.mobSettings.petInfo.lastFedAt);
            if (op !== Hp.current && (Hp.current = op, xp()), Yp.current) {
              var gp;
              const pp = Date.now(),
                op = Il.c.getNextStateAt(null === (gp = wp.current) || void 0 === gp ? void 0 : gp.mobSettings.petInfo.lastFedAt);
              let Zp = Math.floor((op - pp) / 1e3),
                Tp = "";
              if (Zp > 3600) {
                Tp += Math.floor(Zp / 60 / 60).toString().padStart(2, "0"), Tp += ":", Zp %= 3600
              }
              const zp = Zp % 60;
              Tp += Math.floor(Zp / 60).toString().padStart(2, "0"), Tp += ":", Tp += zp.toString().padStart(2, "0"), Yp.current.textContent = Tp
            }
          };
          pp();
          const op = setInterval(pp, 250);
          return () => {
            clearInterval(op)
          }
        }), [hp, xp]), (0, ap.f)("showPetUi", (pp => {
          let {
            mobType: op,
            mobSettings: gp
          } = pp;
          wp.current = {
            mobType: op,
            mobSettings: gp
          }, kp || Mp()
        }));
        const tp = null === (op = wp.current) || void 0 === op ? void 0 : op.mobSettings.health,
          ep = null === (gp = wp.current) || void 0 === gp ? void 0 : gp.mobSettings.maxHealth,
          fp = Il.c.getFriendshipLevelInfo(null !== (Zp = null === (zp = wp.current) || void 0 === zp ? void 0 : zp.mobSettings.petInfo.friendshipPoints) && void 0 !== Zp ? Zp : 0);
        return (0, Ip.jsx)(RT.c, {
          className: "PetUIOuter",
          close: np,
          escDoesExit: !0,
          show: kp,
          togglePointerLock: Lp,
          forcePointerUnlock: kp,
          globallyUniqueKey: "PetUI",
          children: (0, Ip.jsx)("div", {
            className: "PetUI",
            children: (0, Ip.jsxs)("div", {
              className: "PetUIContainer",
              children: [(0, Ip.jsxs)("div", {
                className: "PetUILeftSideContainer",
                children: [(0, Ip.jsx)("div", {
                  className: "PetUITitle",
                  children: null !== (Dp = null === (Bp = wp.current) || void 0 === Bp ? void 0 : Bp.mobSettings.name) && void 0 !== Dp ? Dp : "Your Pet"
                }), (0, Ip.jsx)("div", {
                  className: "PetUICanvasContainer",
                  ref: Qp
                })]
              }), (0, Ip.jsxs)("div", {
                className: "PetUIInformation",
                children: [!(0, Co.G)(null === (lp = wp.current) || void 0 === lp ? void 0 : lp.mobSettings.petInfo.friendshipPoints) && (0, Ip.jsxs)("div", {
                  className: "PetUIFriendshipPoints",
                  children: [(0, Ip.jsx)("div", {
                    className: "PetUIFriendshipPointsTitle",
                    children: mp("mobAiPlugin:friendshipTitle")
                  }), (0, Ip.jsx)("div", {
                    className: "PetUIFriendshipHearts",
                    children: Il.c.getIconsFromFriendshipPoints(null !== (bp = wp.current.mobSettings.petInfo.friendshipPoints) && void 0 !== bp ? bp : 0).map(((pp, op) => (0, Ip.jsx)("div", {
                      className: "PetUIFriendshipHeart",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: pp,
                        amount: 1
                      })
                    }, op)))
                  }), (0, Ip.jsx)("div", {
                    className: "PetUIFriendshipBar",
                    children: (0, Ip.jsxs)("div", {
                      className: "PetUIFriendshipBarBackground",
                      children: [(0, Ip.jsx)("div", {
                        className: "PetUIFriendshipBarForeground",
                        style: {
                          transform: `scaleX(${fp.totalPointsForNextLevel>0?Math.max(fp.pointsIntoCurrentLevel/fp.totalPointsForNextLevel,0):1})`,
                          transformOrigin: "left center"
                        }
                      }), (0, Ip.jsx)("div", {
                        className: "PetUIFriendshipBarText",
                        children: Il.c.getFriendshipBarText(fp)
                      })]
                    })
                  })]
                }), (0, Ip.jsxs)("div", {
                  className: "PetUIHungry",
                  children: [(0, Ip.jsx)("div", {
                    className: "PetUIHungryTitle",
                    children: mp("mobAiPlugin:hungerTitle")
                  }), (0, Ip.jsx)("div", {
                    className: "PetUIHungryCurrent",
                    children: Il.c.hungerLevelIcons[Hp.current].map(((pp, op) => (0, Ip.jsx)("div", {
                      className: "PetUIHungryIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: pp,
                        amount: 1
                      })
                    }, op)))
                  }), (0, Ip.jsxs)("div", {
                    className: "PetUIHungryLevel",
                    children: [mp(Il.c.hungerLevelTranslations[Hp.current].translationKey), Hp.current !== Il.c.MobHungerLevel.Starving && !(0, Co.G)(null === (jp = wp.current) || void 0 === jp ? void 0 : jp.mobSettings.petInfo.lastFedAt) && (0, Ip.jsxs)("div", {
                      className: "PetUIHungryNext",
                      children: [mp("mobAiPlugin:nextFeedIn", {
                        state: mp(Il.c.hungerLevelTranslations[Hp.current + 1].translationKey)
                      }), ":", " ", (0, Ip.jsx)("span", {
                        ref: Yp
                      })]
                    })]
                  })]
                }), (0, Ip.jsx)(Wp.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Ip.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: mp("mobAiPlugin:healthTooltip")
                  }),
                  children: (0, Ip.jsxs)("div", {
                    className: Op()("PetUIQuickStatsItem", {
                      Disabled: (0, Co.G)(tp) || (0, Co.G)(ep)
                    }),
                    children: [(0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: "Health",
                        amount: 1
                      })
                    }), (0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (0, Co.G)(tp) || (0, Co.G)(ep) ? "" : (0, Ip.jsxs)(Ip.Fragment, {
                        children: [Math.ceil(tp), (0, Ip.jsxs)("span", {
                          className: "PetUIQuickStatsValueMax",
                          children: ["/", Math.ceil(ep)]
                        })]
                      })
                    })]
                  })
                }), (0, Ip.jsx)(Wp.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Ip.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: mp("mobAiPlugin:attackDamageTooltip")
                  }),
                  children: (0, Ip.jsxs)("div", {
                    className: Op()("PetUIQuickStatsItem", {
                      Disabled: (0, Co.G)(null === (qp = wp.current) || void 0 === qp ? void 0 : qp.mobSettings.attackDamage) || wp.current.mobSettings.attackDamage <= 0
                    }),
                    children: [(0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: "Iron Sword",
                        amount: 1
                      })
                    }), (0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Cp = wp.current) || void 0 === Cp ? void 0 : Cp.mobSettings.attackDamage) || ""
                    })]
                  })
                }), (0, Ip.jsx)(Wp.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Ip.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: mp("mobAiPlugin:secondaryAttackDamageTooltip")
                  }),
                  children: (0, Ip.jsxs)("div", {
                    className: Op()("PetUIQuickStatsItem", {
                      Disabled: (0, Co.G)(null === (ip = wp.current) || void 0 === ip ? void 0 : ip.mobSettings.secondaryAttackDamage) || wp.current.mobSettings.secondaryAttackDamage <= 0
                    }),
                    children: [(0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: "Stone Crossbow",
                        amount: 1
                      })
                    }), (0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: (null === (Up = wp.current) || void 0 === Up ? void 0 : Up.mobSettings.secondaryAttackDamage) || ""
                    })]
                  })
                }), (0, Ip.jsx)(Wp.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Ip.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: mp("mobAiPlugin:speedTooltip")
                  }),
                  children: (0, Ip.jsxs)("div", {
                    className: Op()("PetUIQuickStatsItem", {
                      Disabled: (0, Co.G)(null === (rp = wp.current) || void 0 === rp ? void 0 : rp.mobSettings.baseRunningSpeed)
                    }),
                    children: [(0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: "Speed",
                        amount: 1
                      })
                    }), (0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: null !== (dp = null === (Vp = wp.current) || void 0 === Vp || null === (vp = Vp.mobSettings.baseRunningSpeed) || void 0 === vp ? void 0 : vp.toFixed(2)) && void 0 !== dp ? dp : ""
                    })]
                  })
                }), (0, Ip.jsx)(Wp.d, {
                  delayShow: 0,
                  delayHide: 0,
                  tooltipInner: (0, Ip.jsx)("div", {
                    className: "PetUIQuickStatsTooltip",
                    children: mp("mobAiPlugin:saddledTooltip")
                  }),
                  children: (0, Ip.jsxs)("div", {
                    className: Op()("PetUIQuickStatsItem", {
                      Disabled: "Saddled" !== (null === (Sp = wp.current) || void 0 === Sp ? void 0 : Sp.mobSettings.metaInfo)
                    }),
                    children: [(0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsIcon",
                      children: (0, Ip.jsx)(Xp.b, {
                        itemName: "Saddle",
                        amount: 1
                      })
                    }), (0, Ip.jsx)("div", {
                      className: "PetUIQuickStatsValue",
                      children: "Saddled" === (null === (Fp = wp.current) || void 0 === Fp ? void 0 : Fp.mobSettings.metaInfo) ? (0, Ip.jsx)(cp.e, {
                        name: "check"
                      }) : ""
                    })]
                  })
                }), !(0, Co.G)(null === (Ap = wp.current) || void 0 === Ap ? void 0 : Ap.mobSettings.tameInfo) && (0, Ip.jsxs)(Ip.Fragment, {
                  children: [(0, Ip.jsxs)("div", {
                    className: "PetUIFood",
                    children: [(0, Ip.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Ip.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Ip.jsx)(ql, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:superlikedFoodTitle"
                          },
                          description: null,
                          tintColor: Il.c.feedTextColours[Il.c.MobFoodType.Superliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Ip.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: (0, Ip.jsx)("div", {
                          className: "PetUIFoodItem",
                          children: wp.current.mobSettings.petInfo.superlikedFoodKnown ? (0, Ip.jsx)(jl, {
                            food: wp.current.mobSettings.petInfo.superlikedFood
                          }) : (0, Ip.jsx)(ql, {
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
                    }), (0, Ip.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Ip.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Ip.jsx)(ql, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:likedFoodTitle"
                          },
                          description: null,
                          tintColor: Il.c.feedTextColours[Il.c.MobFoodType.Liked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Ip.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (yp = wp.current.mobSettings.tameInfo.likedFoods) || void 0 === yp ? void 0 : yp.filter((pp => !wp.current.mobSettings.petInfo.superlikedFoodKnown || pp !== wp.current.mobSettings.petInfo.superlikedFood)).map((pp => (0, Ip.jsx)(jl, {
                          food: pp
                        }, pp)))
                      })]
                    }), (0, Ip.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Ip.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Ip.jsx)(ql, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:neutralFoodTitle"
                          },
                          description: null,
                          tintColor: Il.c.feedTextColours[Il.c.MobFoodType.Neutral],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Ip.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (sp = wp.current.mobSettings.tameInfo.neutralFoods) || void 0 === sp ? void 0 : sp.map((pp => (0, Ip.jsx)(jl, {
                          food: pp
                        }, pp)))
                      })]
                    }), (0, Ip.jsxs)("div", {
                      className: "PetUIFoodSection",
                      children: [(0, Ip.jsx)("div", {
                        className: "PetUIFoodTitle",
                        children: (0, Ip.jsx)(ql, {
                          icon: "Pixelated Heart",
                          displayName: {
                            translationKey: "mobAiPlugin:dislikedFoodTitle"
                          },
                          description: null,
                          tintColor: Il.c.feedTextColours[Il.c.MobFoodType.Disliked],
                          className: "PetUIFoodTitleIcon"
                        })
                      }), (0, Ip.jsx)("div", {
                        className: "PetUIFoodItems",
                        children: null === (Jp = wp.current.mobSettings.tameInfo.dislikedFoods) || void 0 === Jp ? void 0 : Jp.map((pp => (0, Ip.jsx)(jl, {
                          food: pp
                        }, pp)))
                      })]
                    })]
                  }), wp.current.mobSettings.tameInfo.levelUpBonuses && (0, Ip.jsx)("div", {
                    className: "PetUIFeedDrops",
                    children: Array.from({
                      length: Il.c.MAX_LEVEL + 1
                    }).map(((pp, op) => {
                      const gp = op;
                      if (0 === gp) return null;
                      const Zp = wp.current.mobSettings.tameInfo.levelUpBonuses[gp],
                        Tp = Il.c.getBonusDisplayInfo(Gp, wp.current.mobSettings, wp.current.mobType, Zp);
                      return (0, Ip.jsxs)("div", {
                        className: Op()("PetUIFeedDropContainer", {
                          Selected: gp === Il.c.getFriendshipLevelInfo(wp.current.mobSettings.petInfo.friendshipPoints).level
                        }),
                        children: [(0, Ip.jsx)("div", {
                          className: "PetUIFeedDropHearts",
                          children: Array.from({
                            length: gp
                          }).map(((pp, op) => (0, Ip.jsx)("div", {
                            className: "PetUIFeedDropHeart",
                            children: (0, Ip.jsx)(Xp.b, {
                              itemName: "Friendship",
                              amount: 1
                            })
                          }, `${gp}-${op}`)))
                        }), (0, Ip.jsx)("div", {
                          className: "PetUIFeedDropItems",
                          children: Tp && (0, Ip.jsx)(ql, {
                            icon: Tp.icon,
                            displayName: Tp.displayName,
                            description: Tp.description
                          })
                        })]
                      }, gp)
                    }))
                  })]
                })]
              })]
            })
          })
        })
      })),
      jl = (0, Tp.memo)((function(pp) {
        let {
          food: op,
          includeDescription: gp = !1
        } = pp;
        const Zp = ll(),
          Tp = Zp.getDefaultItemStat(op, "displayName"),
          zp = Zp.getDefaultItemStat(op, "description");
        return (0, Ip.jsx)(ql, {
          icon: op,
          displayName: Tp,
          description: gp ? zp : null
        })
      })),
      ql = (0, Tp.memo)((function(pp) {
        let {
          icon: op,
          displayName: gp,
          description: Zp,
          tintColor: Tp,
          className: zp = "PetUIFoodItem"
        } = pp;
        return (0, Ip.jsx)(Wp.d, {
          delayHide: 0,
          delayShow: 0,
          tooltipInner: (0, Ip.jsxs)("div", {
            className: "PetUIFoodItemTooltip",
            children: [(0, Ip.jsx)("div", {
              className: "PetUIFoodItemName",
              children: (0, Ip.jsx)(Bp.d, {
                text: gp
              })
            }), Zp && (0, Ip.jsx)("div", {
              className: "PetUIFoodItemDescription",
              children: (0, Ip.jsx)(Bp.d, {
                text: Zp
              })
            })]
          }),
          children: (0, Ip.jsx)("div", {
            className: zp,
            children: (0, Ip.jsx)(Xp.b, {
              itemName: op,
              amount: 1,
              tintColor: Tp
            })
          })
        })
      }));
    var Cl = gp(41643);

    function il(pp) {
      return "inventory" === pp
    }

    function Ul(pp) {
      return () => {
        jo.b.toggleDialog(pp)
      }
    }

    function rl() {
      jo.b.closeDialog()
    }
    const dl = {
        cantCrouchIfNotFullscreen: Ul("cantCrouchIfNotFullscreen"),
        makeReport: Ul("makeReport"),
        makeDiscordReport: Ul("makeDiscordReport"),
        editBook: Ul("editBook"),
        editNameTag: Ul("editNameTag"),
        inventory: () => {
          if (!qp.gameBridge.latest("localPlayerAlive")) return void qp.gameBridge.send("closeChest", null);
          const pp = jo.b.topDialog();
          "inventory" === (null === pp || void 0 === pp ? void 0 : pp.menu) && null === pp.opt || jo.b.toggleDialog("inventory")
        },
        writeOnBoard: Ul("writeOnBoard"),
        codeEditor: Ul("codeEditor"),
        lobbyCodeEditor: Ul("lobbyCodeEditor"),
        customLobbyBlockEditor: Ul("customLobbyBlockEditor"),
        ironChestPasskeyInput: Ul("ironChestPasskeyInput"),
        petUi: Ul("petUi")
      },
      Vl = (0, Tp.memo)((function() {
        var pp, op;
        const gp = (0, jo.l)(),
          Zp = null !== (pp = null === gp || void 0 === gp ? void 0 : gp.menu) && void 0 !== pp ? pp : null,
          zp = null !== (op = null === gp || void 0 === gp ? void 0 : gp.opt) && void 0 !== op ? op : null,
          Op = (0, ep.i)("fullInventory"),
          Dp = (0, ip.k)();
        return (0, Tp.useEffect)((() => Dp.whenShown((() => jo.b.registerDialogGate((pp => ! function(pp, op) {
          return pp && "ironChestPasskeyInput" === op
        }(!qp.gameBridge.latest("localPlayerAlive"), pp)))))), [Dp]), (0, ap.f)("appManagerUpdated|menuStack", (pp => {
          const op = (0, qo.z)(pp);
          null !== op && (0, zZ.A)(zZ.f, {
            keepsMovement: il(op.menu)
          })
        })), (0, Tp.useEffect)((() => {
          null === Zp && (0, zZ.x)(zZ.f)
        }), [Zp]), (0, ep.d)("localPlayerAliveSet", (pp => {
          pp || function() {
            (0, Xo.h)();
            const pp = jo.b.topDialog();
            null !== pp && mo.has(pp.menu) && jo.b.closeDialog()
          }()
        })), (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)(dT.h, {
            show: "clientGame" === Zp
          }), (0, Ip.jsx)(hI, {
            show: "cantCrouchIfNotFullscreen" === Zp,
            onOpen: dl.cantCrouchIfNotFullscreen,
            onClose: rl
          }), (0, Ip.jsx)(gl, {
            show: "makeReport" === Zp,
            onOpen: dl.makeReport,
            onClose: rl
          }), (0, Ip.jsx)(Ol, {
            show: "makeDiscordReport" === Zp,
            onOpen: dl.makeDiscordReport,
            onClose: rl
          }), (0, Ip.jsx)(Ha, {
            show: "editBook" === Zp,
            onOpen: dl.editBook,
            onClose: rl
          }), (0, Ip.jsx)(Wa, {
            show: "editNameTag" === Zp,
            onOpen: dl.editNameTag,
            onClose: rl
          }), Op && (0, Ip.jsx)(QI, {
            show: "inventory" === Zp,
            onOpen: dl.inventory,
            onClose: rl,
            variation: "inventory" === Zp ? zp : null
          }), (0, Ip.jsx)(Ca, {
            show: "inviteLink" === Zp,
            onClose: rl,
            option: "inviteLink" === Zp ? zp : null
          }), (0, Ip.jsx)(LD, {
            show: "retentionFeatures" === Zp,
            onClose: rl
          }), (0, Ip.jsx)(ma, {
            show: "writeOnBoard" === Zp,
            onOpen: dl.writeOnBoard,
            onClose: rl
          }), !nO.c && (0, Ip.jsx)(Cl.CodeEditor, {
            show: "lobbyCodeEditor" === Zp,
            onOpen: dl.lobbyCodeEditor,
            onClose: rl,
            isLobbyCode: !0
          }), (0, Ip.jsx)(Cl.CodeEditor, {
            show: "codeEditor" === Zp,
            onOpen: dl.codeEditor,
            onClose: rl,
            isLobbyCode: !1
          }), (0, Ip.jsx)(al, {
            show: "customLobbyBlockEditor" === Zp,
            onOpen: dl.customLobbyBlockEditor,
            onClose: rl
          }), (0, Ip.jsx)(oB, {
            show: "ironChestPasskeyInput" === Zp,
            onOpen: dl.ironChestPasskeyInput,
            onClose: rl
          }), (0, Ip.jsx)(bl, {
            togglePointerLock: !0,
            show: "petUi" === Zp,
            onOpen: dl.petUi,
            onClose: rl
          })]
        })
      }));
    var vl = gp(41719),
      Sl = gp(5556);
    var Rl = gp(5749);

    function Fl(pp, op) {
      (0, Tp.useLayoutEffect)((() => {
        let op, gp;
        const Zp = requestAnimationFrame((() => {
          gp = setTimeout((() => {
            gp = void 0;
            const Zp = pp();
            op = "function" === typeof Zp ? Zp : void 0
          }), 0)
        }));
        return () => {
          var pp;
          cancelAnimationFrame(Zp), clearTimeout(gp), null === (pp = op) || void 0 === pp || pp()
        }
      }), op)
    }
    const Al = [5, 5, 5],
      yl = [7, 4, 4, 4];

    function sl(pp) {
      return pp.reduce(((pp, op) => pp + op), 0)
    }

    function Jl(pp, op, gp, Zp, Tp) {
      const zp = pp.getContext("2d");
      if (!zp) return null;
      const Op = op.color,
        Dp = `${op.fontWeight} ${Tp}px ${op.fontFamily}`,
        ap = () => {
          pp.width = gp, pp.height = Zp, zp.fillStyle = Op, zp.textAlign = "center", zp.textBaseline = "middle", zp.font = Dp
        };
      return ap(), {
        ctx: zp,
        reset: ap
      }
    }
    const Ll = (0, Tp.memo)((function(pp) {
      let {
        show: op,
        asText: gp
      } = pp;
      const Zp = (0, Tp.useRef)(null),
        zp = (0, Tp.useRef)(null),
        Op = (0, Tp.useRef)(null),
        Dp = (0, Tp.useRef)(null),
        ap = (0, ip.k)();
      return (0, Tp.useEffect)((() => ap.whenShown((() => {
        let pp = 0,
          op = 0,
          gp = performance.now(),
          Zp = 0;
        const Tp = (0, RO.E)((() => {
          var Tp, zp, ap;
          pp++, op++;
          const Bp = performance.now();
          if (Bp - gp < 1e3) return;
          const Ip = Math.round(pp / (Bp - gp) * 1e3);
          if (Op.current = Ip, null === (Tp = Dp.current) || void 0 === Tp || Tp.call(Dp, Ip), pp = 0, gp = Bp, Ip >= 55) return void(Zp = 0);
          if (Zp += 1, Zp < 15) return;
          const lp = null !== (zp = Sp.j.getItem("decreaseLoadDistPromptDeniedCount")) && void 0 !== zp ? zp : 0,
            [bp, Cp] = MT.d.get("minChunkAddDist");
          if (function(pp, op) {
              const gp = qp.gameBridge.lookup("jR", null);
              return null !== gp && (gp.horizontal > pp || gp.vertical > op)
            }(bp, Cp) && (null !== (ap = Sp.j.getItem("lastDecreaseLoadDistPromptTime")) && void 0 !== ap ? ap : 0) + 432e5 < Date.now() && lp < 3) {
            Sp.j.setItem("lastDecreaseLoadDistPromptTime", Date.now());
            cZ.NotificationProvider.showPromptPopup({
              title: "Lag (low FPS) caused by high chunk load distance. Decrease it?",
              confirmText: "general:yes",
              cancelText: "general:no",
              unlockPointerKey: "chunkLoadDistanceLagPopup"
            }).getResult().then((pp => {
              "notificationTornDown" !== pp && (pp ? (qp.gameBridge.send("setChunkAddDistance", {
                horizontal: bp,
                vertical: Cp
              }), Sp.j.setItem("chunkHorizAddDist", bp), Sp.j.setItem("chunkVertAddDist", Cp), jp.e.Zl("updatedChunkLoadDist"), Sp.j.setItem("decreaseLoadDistPromptDeniedCount", 0)) : Sp.j.setItem("decreaseLoadDistPromptDeniedCount", lp + 1))
            }))
          }
        }));
        let zp = performance.now();
        op = 0;
        let ap = null,
          Bp = !document.hidden,
          Ip = !1;

        function lp() {
          const pp = performance.now() - zp,
            gp = 1e3 * op / pp;
          Bp && !Ip && (null === ap && (ap = gp), Sl.b.setFps(gp, ap)), op = 0, zp = performance.now()
        }
        let bp = setInterval(lp, Rl.c);

        function Cp() {
          op = 0, zp = performance.now(), clearInterval(bp), bp = setInterval(lp, Rl.c)
        }

        function ip() {
          const pp = Bp;
          Bp = !document.hidden, !pp && Bp && Cp()
        }
        document.addEventListener("visibilitychange", ip);
        const Up = (0, jp.f)(kT.B, (pp => {
          const op = Ip;
          Ip = (0, kT.H)(pp), op && !Ip && Cp()
        }));
        return () => {
          Tp(), document.removeEventListener("visibilitychange", ip), Up(), clearInterval(bp)
        }
      }))), [ap]), Fl((() => {
        var pp;
        if (gp) {
          const pp = document.createTextNode("");
          zp.current.appendChild(pp);
          const op = function(pp) {
            return op => {
              const gp = op.toString();
              pp.data !== gp && (pp.data = gp)
            }
          }(pp);
          return Dp.current = op, null !== Op.current && op(Op.current), () => {
            pp.remove(), Dp.current = null
          }
        }
        if (!op || Dp.current) return;
        const Tp = Zp.current,
          ap = window.getComputedStyle(Tp.parentElement),
          Bp = null !== (pp = window.devicePixelRatio) && void 0 !== pp ? pp : 1,
          Ip = parseFloat(ap.fontSize) * Bp,
          lp = Math.round(3 * Ip),
          bp = Math.round(Ip),
          jp = Jl(Tp, ap, lp, bp, Ip);
        if (!jp) return;
        const {
          ctx: qp,
          reset: Cp
        } = jp, ip = pp => {
          Cp(), qp.fillText(pp.toString(), Tp.width / 2, Tp.height / 2)
        };
        Dp.current = ip, null !== Op.current && ip(Op.current)
      }), [op, gp]), (0, Ip.jsxs)("div", {
        className: "FpsWrapperDiv",
        style: {
          display: op ? "flex" : "none"
        },
        children: [(0, Ip.jsx)("div", {
          className: "FpsLabel",
          children: "FPS"
        }), gp && (0, Ip.jsx)("span", {
          className: "FpsText",
          ref: zp
        }), !gp && (0, Ip.jsx)("canvas", {
          className: "FpsCanvas",
          ref: Zp,
          width: 48,
          height: 16
        })]
      })
    }));

    function kl(pp) {
      return Math.sign(pp) * Math.round(100 * Math.abs(pp))
    }

    function Ml(pp) {
      let {
        getCoordinates: op,
        showChunkCoords: gp,
        columns: Zp
      } = pp;
      const zp = (0, Tp.useRef)(null);
      return Fl((() => {
        var pp;
        const Tp = zp.current,
          Op = window.getComputedStyle(Tp.parentElement),
          Dp = null !== (pp = window.devicePixelRatio) && void 0 !== pp ? pp : 1,
          ap = parseFloat(Op.fontSize) * Dp,
          Bp = Math.round(ap * sl(Zp)),
          Ip = Math.round(ap),
          lp = Jl(Tp, Op, Bp, Ip, ap);
        if (!lp) return;
        const {
          ctx: bp,
          reset: jp
        } = lp;
        let Cp = !0,
          ip = 0,
          Up = 0,
          rp = 0,
          dp = 0,
          Vp = 0,
          vp = 0;
        const Sp = () => {
          Cp = !0
        };
        document.fonts.load(bp.font).then(Sp, Sp);
        const Rp = () => {
          jp(), Sp()
        };
        Tp.addEventListener("contextrestored", Rp);
        let Fp = performance.now();
        const Ap = (0, RO.I)((() => {
          var pp, zp, Op, Dp, Bp, Ip;
          const lp = performance.now();
          lp - Fp >= 1e3 && (Fp = lp, jp(), Sp());
          const [Rp, Ap, yp] = op(), sp = kl(Rp), Jp = kl(Ap), Lp = kl(yp);
          let kp = null;
          if (gp) {
            const pp = qp.gameBridge.lookup("localPos", null);
            kp = (0, Co.T)(pp[0], pp[1], pp[2])
          }
          const Mp = null !== (pp = null === (zp = kp) || void 0 === zp ? void 0 : zp[0]) && void 0 !== pp ? pp : 0,
            np = null !== (Op = null === (Dp = kp) || void 0 === Dp ? void 0 : Dp[1]) && void 0 !== Op ? Op : 0,
            Xp = null !== (Bp = null === (Ip = kp) || void 0 === Ip ? void 0 : Ip[2]) && void 0 !== Bp ? Bp : 0;
          if (!Cp && sp === ip && Jp === Up && Lp === rp && Mp === dp && np === Vp && Xp === vp) return;
          Cp = !1, ip = sp, Up = Jp, rp = Lp, dp = Mp, Vp = np, vp = Xp;
          const mp = [(sp / 100).toFixed(2), (Jp / 100).toFixed(2), (Lp / 100).toFixed(2)];
          kp && mp.unshift(`${Mp} ${np} ${Xp}`), bp.clearRect(0, 0, Tp.width, Tp.height);
          const Wp = Tp.height / 2;
          let cp = 0;
          for (let op = 0; op < mp.length; op++) {
            const pp = ap * Zp[op];
            bp.fillText(mp[op], cp + pp / 2, Wp, pp), cp += pp
          }
        }));
        return () => {
          Ap(), Tp.removeEventListener("contextrestored", Rp)
        }
      }), [op, gp, Zp]), (0, Ip.jsx)("div", {
        className: "CoordinateUI",
        children: (0, Ip.jsx)("canvas", {
          ref: zp,
          className: "CoordinateCanvas",
          width: 16 * sl(Zp),
          height: 16
        })
      })
    }
    const nl = (0, Tp.memo)((function() {
        const pp = (0, Tp.useCallback)((() => {
          const pp = qp.gameBridge.lookup("localPos", null);
          return [pp[0], pp[1], pp[2]]
        }), []);
        return (0, Ip.jsx)(Ml, {
          getCoordinates: pp,
          showChunkCoords: !1,
          columns: Al
        })
      })),
      Xl = (0, Tp.memo)((function() {
        const pp = (0, Tp.useCallback)((() => {
          const pp = qp.gameBridge.lookup("localPos", null),
            op = pB.e.dl;
          let gp = pp[0] % op,
            Zp = pp[1] % op,
            Tp = pp[2] % op;
          return gp < 0 && (gp += op), Zp < 0 && (Zp += op), Tp < 0 && (Tp += op), [gp, Zp, Tp]
        }), []);
        return (0, Ip.jsx)(Ml, {
          getCoordinates: pp,
          showChunkCoords: !0,
          columns: yl
        })
      }));
    var ml = gp(2811),
      Wl = gp(1958);
    const cl = (0, Tp.memo)((function() {
      const pp = (0, vp.d)("maxAuraLevel");
      return 0 === pp ? null : (0, Ip.jsx)(Gl, {
        maxLevel: pp
      })
    }));

    function Gl(pp) {
      let {
        maxLevel: op
      } = pp;
      const gp = (0, vp.d)("auraPerLevel"),
        Zp = (0, Tp.useRef)(gp);
      Zp.current = gp;
      const [zp, Op] = (0, Tp.useState)((() => {
        var pp;
        return null !== (pp = qp.gameBridge.latest("aura")) && void 0 !== pp ? pp : void 0
      })), [Dp, ap] = (0, Tp.useState)((() => zB(zp, gp, op))), [Bp, lp] = (0, Tp.useReducer)((pp => pp + 1), 0), bp = (0, Tp.useRef)(null), jp = (0, Tp.useRef)([]), Cp = (0, Tp.useRef)({
        width: 0,
        level: 0
      }), ip = (0, Tp.useRef)(null), Up = (0, Tp.useRef)(null), rp = (0, Tp.useRef)(!1);

      function dp() {
        clearTimeout(Up.current), clearTimeout(ip.current), Up.current = null, ip.current = null, jp.current = [], Cp.current = {
          width: 0,
          level: 0
        }, rp.current = !0, Op(void 0), ap(0)
      }

      function Vp(pp) {
        Up.current && clearTimeout(Up.current), Up.current = setTimeout((() => {
          const gp = rp.current ? void 0 : zp;
          rp.current = !1;
          const Tp = Zp.current,
            Dp = TB(pp, Tp);
          if (null === Dp) return Up.current = null, void Op(pp);
          const ap = Math.floor(gp / Tp),
            Bp = zB(pp, Tp, op);
          pp > gp && Ea.soundManager.play("exp_collect", .1).rate(1.6 + .5 * Math.random()), Dp > ap ? (Dp % 5 === 0 && Ea.soundManager.play("exp_levelup", .45).rate(.95 + .1 * Math.random()), lp(), jp.current.push({
            width: 100,
            level: ap
          })) : Dp < ap && jp.current.push({
            width: 0,
            level: ap
          }), pp === gp && Dp === ap || jp.current.push({
            width: Bp,
            level: Dp
          }), Op(pp), Rp()
        }), 50)
      }(0, Tp.useEffect)((() => () => {
        Fp(), clearTimeout(Up.current), Up.current = null
      }), []), (0, ep.d)("aura", (pp => {
        null !== pp ? Vp(pp) : dp()
      }));
      const Sp = (0, Tp.useRef)(Vp);

      function Rp() {
        if (null !== ip.current) return;
        if (0 === jp.current.length) return;
        const {
          width: pp,
          level: op
        } = jp.current.shift();
        let gp;
        if (op !== Cp.current.level && op > Cp.current.level !== pp > Cp.current.width) {
          const Zp = op > Cp.current.level;
          gp = Zp ? pp : 100 - pp, bp.current.style.transition = "none", bp.current.style.width = Zp ? "0%" : "100%", bp.current.offsetWidth
        } else gp = Math.abs(pp - Cp.current.width);
        const Zp = 100 * gp / 20;
        bp.current.style.transition = `width ${Zp}ms linear`, ap(pp), Cp.current = {
          width: pp,
          level: op
        }, jp.current.length > 0 && (ip.current = setTimeout((() => {
          ip.current = null, Rp()
        }), Zp))
      }

      function Fp() {
        clearTimeout(ip.current), ip.current = null, jp.current = []
      }
      Sp.current = Vp, (0, Tp.useEffect)((() => (0, kz.j)((() => {
        dp();
        const pp = qp.gameBridge.latest("aura");
        null !== pp && Sp.current(pp)
      }))), []);
      const Ap = TB(zp, gp),
        yp = null !== Ap;
      return (0, Tp.useLayoutEffect)((() => {
        if (Fp(), !yp) return;
        const pp = zB(zp, gp, op);
        Cp.current = {
          width: pp,
          level: Ap
        }, ap(pp)
      }), [yp]), (0, sp.f)(), yp ? (0, Ip.jsxs)("div", {
        className: "AuraBarWrapper",
        children: [(0, Ip.jsxs)("div", {
          className: "AuraBarLabel SmallTextBold",
          children: [(0, Ip.jsx)(Wl.d, {
            showSignal: Bp,
            particleElement: (0, Ip.jsx)("img", {
              src: (0, Ja.e)("glint"),
              alt: ""
            })
          }), (0, Ip.jsx)("img", {
            className: "AuraBarLabelImage",
            src: (0, Ja.e)("glint"),
            alt: "aura"
          }), (0, Ip.jsx)("div", {
            className: "AuraBarLabelText",
            children: Ap
          })]
        }), (0, Ip.jsx)(AT.b, {
          level: 2,
          surface: "page",
          className: "AuraBar",
          children: (0, Ip.jsx)("div", {
            ref: bp,
            className: "AuraBarBackground",
            style: {
              width: `${Dp}%`
            }
          })
        })]
      }) : null
    }
    var wl = gp(5190);

    function Pl(pp) {
      pp.timed && (pp.endedAnimation = pp.timed.animation, pp.timed = null)
    }
    const Hl = (0, Tp.memo)((function() {
      const pp = (0, Tp.useRef)(null),
        op = (0, Tp.useRef)(null),
        gp = (0, Tp.useRef)({
          timed: null,
          endedAnimation: null
        });
      return (0, ap.f)("middleScreenBarInitiate", (pp => {
        var Zp;
        let {
          duration: Tp,
          Io: zp,
          horizBarRemOffset: Op
        } = pp;
        const Dp = gp.current;
        Pl(Dp);
        const ap = op.current;
        if (!(Tp >= 0) || !ap) return;
        null === (Zp = Dp.endedAnimation) || void 0 === Zp || Zp.cancel(), Dp.endedAnimation = null;
        const Bp = ap.animate([{
          transform: "scaleX(0)"
        }, {
          transform: "scaleX(1)"
        }], {
          duration: Tp,
          fill: "forwards"
        });
        Dp.timed = {
          Io: zp,
          horizBarRemOffset: Op,
          animation: Bp
        }
      })), (0, ap.f)("middleScreenBarRemove", (() => {
        Pl(gp.current)
      })), (0, Tp.useEffect)((() => {
        const Zp = gp.current;
        let Tp = Number.NaN,
          zp = Number.NaN,
          Op = Number.NaN;
        return (0, RO.D)((() => {
          var gp, Dp, ap, Bp;
          const Ip = pp.current,
            lp = op.current;
          if (!Ip || !lp) return;
          null !== (gp = Zp.timed) && void 0 !== gp && gp.Io && "finished" === Zp.timed.animation.playState && Pl(Zp), null === (Dp = Zp.endedAnimation) || void 0 === Dp || Dp.cancel(), Zp.endedAnimation = null;
          let bp = Zp.timed ? 1 : 0;
          if (!Zp.timed) {
            const pp = qp.gameBridge.lookup("momentumFrac", null);
            bp = pp > 0 ? 1 : 0, pp !== Op && (Op = pp, lp.style.transform = `scaleX(${pp})`)
          }
          const jp = null !== (ap = null === (Bp = Zp.timed) || void 0 === Bp ? void 0 : Bp.horizBarRemOffset) && void 0 !== ap ? ap : 0;
          jp === Tp && bp === zp || (Tp = jp, zp = bp, Ip.style.transform = `translateX(calc(-50% + ${jp}rem)) scaleX(${bp})`)
        }))
      }), []), (0, Ip.jsx)("div", {
        className: "MiddleScreenBar",
        ref: pp,
        children: (0, Ip.jsx)("div", {
          className: "MiddleScreenBarFill",
          ref: op
        })
      })
    }));
    var ul = gp(6960),
      Yl = gp(5531);

    function xl() {
      const {
        t: pp
      } = (0, Rp.D)(), op = (0, ap.h)("serverUpdating", null), gp = (0, Yl.d)(250, null !== op);
      return null === op || gp - op > 3e4 ? null : (0, Ip.jsxs)("div", {
        className: "UpdateCountdownBanner",
        children: [(0, Ip.jsx)("div", {
          className: "UpdateCountdownBannerTitle",
          children: pp("updateWaiting:updatingIn", {
            countdown: (0, ul.i)(op - gp)
          })
        }), (0, Ip.jsx)("div", {
          children: pp("updateWaiting:bringYouBack")
        })]
      })
    }
    var Ql = gp(41736),
      El = gp(2595),
      hl = gp(2561);
    const tl = [{
        translationKey: "general:interact"
      }],
      el = (0, Tp.memo)((function() {
        var pp;
        const op = (0, vp.d)("crosshairText"),
          {
            interactPrompt: gp,
            blockText: Zp,
            neededTool: zp
          } = (0, ep.i)("crosshairTarget"),
          {
            isTouchScreen: Op
          } = (0, Vp.m)(["isTouchScreen"]),
          Dp = (0, Np.w)(),
          lp = (0, El.c)("alt-fire");
        (0, Tp.useEffect)((() => {
          qp.gameBridge.send("setCrosshairInteractPrompt", !Op || Dp ? "key" : "touch")
        }), [Op, Dp]);
        const [bp, jp] = (0, Tp.useReducer)((pp => pp + 1), 0);
        (0, ap.f)("customBindingsChanged", jp);
        const Cp = null !== gp && (Dp && null !== lp || !Op && null !== (0, sa.o)("alt-fire"));
        let ip = null;
        null !== Zp ? ip = Zp : null !== op && "" !== op ? ip = op : null !== zp && (ip = [{
          icon: zp,
          style: {
            opacity: .8
          }
        }, {
          str: " needed",
          style: {
            opacity: .8
          }
        }]);
        const Up = (0, Tp.useRef)(null),
          rp = JSON.stringify(Cp ? null !== (pp = gp.label) && void 0 !== pp ? pp : tl : ip);
        var dp;
        return (0, BT.i)(Cp || !!ip, Up, rp), Cp ? (0, Ip.jsxs)("div", {
          ref: Up,
          className: "CrosshairText SmallTextBold InteractPrompt",
          children: [(0, Ip.jsx)(hl.c, {
            noaAction: "alt-fire"
          }), (0, Ip.jsx)(Bp.d, {
            text: null !== (dp = gp.label) && void 0 !== dp ? dp : tl
          })]
        }) : ip ? (0, Ip.jsx)("div", {
          ref: Up,
          className: "CrosshairText SmallTextBold",
          children: (0, Ip.jsx)(Bp.d, {
            text: ip
          })
        }) : null
      }));
    var fl = gp(5196);
    const Kl = (0, Tp.memo)((function() {
      var pp;
      const {
        interactPrompt: op
      } = (0, ep.i)("crosshairTarget"), {
        menuStack: gp
      } = (0, Vp.m)(["menuStack"]), Zp = (0, ap.h)("aimingOverlay", "none"), Tp = (0, Wo.o)(), zp = (0, fl.c)();
      return null === op || gp.length > 0 || "sniper" === Zp || Tp || zp ? null : (0, Ip.jsx)(Nl, {
        label: null !== (pp = op.label) && void 0 !== pp ? pp : tl
      })
    }));

    function Nl(pp) {
      let {
        label: op
      } = pp;
      const gp = (0, RZ.v)(ug.c.Interact, !1);
      return (0, Tp.useEffect)((() => (jp.e.Zl(vo.u), () => {
        jp.e.Zl(vo.u)
      })), []), (0, Ip.jsx)("div", {
        ref: gp,
        className: "TouchInteractHit",
        children: (0, Ip.jsxs)("div", {
          className: "TouchInteractKey",
          children: [(0, Ip.jsx)("span", {
            className: "TouchInteractIcon",
            children: (0, Ip.jsx)(cp.e, {
              name: "hand-back-point-up"
            })
          }), (0, Ip.jsx)(Bp.d, {
            text: op
          })]
        })
      })
    }
    var pb = gp(37997),
      ob = gp(2360),
      gb = gp(38010);
    const Zb = "ScreenshotMode";
    let Tb = [];
    const zb = new Set;

    function Ob(pp) {
      Tb = pp;
      for (const op of zb) op(pp)
    }
    const Db = (0, Tp.memo)((function() {
      const {
        screenshotMode: pp,
        isTouchScreen: op,
        menuStack: gp
      } = (0, Vp.m)(["screenshotMode", "isTouchScreen", "menuStack"]), Zp = gp.length > 0, zp = (0, ep.i)("localPlayerAlive");
      return (0, Tp.useEffect)((() => {
        !pp || !Zp && op && zp || (0, pb.i)()
      }), [pp, Zp, op, zp]), (0, Tp.useEffect)((() => pb.i), []), (0, Tp.useEffect)((() => {
        if (pp) return document.documentElement.classList.add(Zb), (0, Yg.k)(Pg.q.ScreenshotMode, Pg.q.ScreenshotMode, "screenshotMode"), () => {
          document.documentElement.classList.remove(Zb), (0, Yg.k)(Pg.q.ScreenshotMode, 0, "screenshotMode")
        }
      }), [pp]), pp ? (0, NO.createPortal)((0, Ip.jsx)(ab, {}), document.body) : null
    }));

    function ab() {
      const {
        t: pp
      } = (0, Rp.D)(), [op, gp] = (0, Tp.useState)(!1), [Zp, zp] = (0, Tp.useState)(0), [Op, Dp] = (0, Tp.useState)(null), ap = function() {
        const [pp, op] = (0, Tp.useState)(Tb);
        return (0, Tp.useEffect)((() => (zb.add(op), op(Tb), () => {
          zb.delete(op)
        })), []), pp
      }(), Bp = (0, Tp.useRef)(), lp = (0, Tp.useRef)(!1);
      (0, Tp.useEffect)((() => () => {
        clearTimeout(Bp.current)
      }), []);
      const bp = pp => {
          clearTimeout(Bp.current), Dp(pp), pp && (Bp.current = setTimeout((() => {
            Dp(null)
          }), 2e3))
        },
        jp = (op, gp) => {
          switch (op) {
            case "saved":
              bp(pp("screenshotMode:saved"));
              break;
            case "denied":
              bp(pp("screenshotMode:denied"));
              break;
            case "needsTap":
              Tb.length >= 8 ? (console.error("Screenshot mode: 8 photos already wait on Save photo"), bp(pp("screenshotMode:saveWaitingFirst"))) : Ob([...Tb, gp])
          }
        },
        qp = op => {
          console.error("Screenshot mode: the photo wasn't saved", op), bp(pp(op instanceof pb.d ? "screenshotMode:blank" : "screenshotMode:failed"))
        };
      return (0, Ip.jsxs)("div", {
        className: "ScreenshotModeOverlay",
        children: [(0, Ip.jsx)("div", {
          className: "ScreenshotModeViewfinder",
          "aria-hidden": !0
        }), (0, Ip.jsx)("div", {
          className: "ScreenshotModeCentre",
          "aria-hidden": !0
        }), Zp > 0 && (0, Ip.jsx)("div", {
          className: "ScreenshotModeFlash"
        }, Zp), (0, Ip.jsx)(AT.b, {
          level: 2,
          as: "button",
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeBack",
          "aria-label": pp("screenshotMode:back"),
          onClick: pb.i,
          children: (0, Ip.jsx)(cp.e, {
            name: "arrow-left"
          })
        }), (0, Ip.jsx)("button", {
          type: "button",
          className: "ScreenshotModeButton ScreenshotModeShutter",
          "aria-label": pp("screenshotMode:takePhoto"),
          "aria-busy": op,
          onClick: () => {
            (async () => {
              if (!op) {
                gp(!0), bp(null);
                try {
                  const pp = await (0, pb.m)();
                  zp((pp => pp + 1)), jp(await (0, gb.f)(pp), pp)
                } catch (pp) {
                  qp(pp)
                } finally {
                  gp(!1)
                }
              }
            })()
          },
          children: (0, Ip.jsx)(cp.e, {
            name: "camera-alt"
          })
        }), null !== Op ? (0, Ip.jsx)(AT.b, {
          level: 2,
          surface: "hud",
          className: "ScreenshotModeNote",
          role: "status",
          children: Op
        }) : ap.length > 0 && (0, Ip.jsxs)(AT.b, {
          level: 2,
          surface: "hud",
          as: "button",
          type: "button",
          className: "ScreenshotModeNote ScreenshotModeSaveNote",
          onClick: () => {
            if (lp.current) return;
            lp.current = !0;
            const [pp] = Tb;
            Ob(Tb.slice(1));
            const op = op => {
              console.warn("Screenshot mode: downloading a photo the share sheet didn't take", op), (0, ob.b)(pp, pp.name), jp("saved", pp)
            };
            (0, gb.h)(pp).then((gp => {
              "needsTap" === gp ? op(gp) : jp(gp, pp)
            }), op).catch(qp).finally((() => {
              lp.current = !1
            }))
          },
          children: [(0, Ip.jsx)(cp.e, {
            name: "image"
          }), pp("screenshotMode:savePhoto"), ap.length > 1 && ` (${ap.length})`]
        })]
      })
    }
    var Bb = gp(7395),
      Ib = gp(7469);
    const lb = (0, Tp.forwardRef)((function(pp, op) {
        let {
          text: gp,
          className: Zp,
          children: Tp
        } = pp;
        return gp.hasText ? (0, Ip.jsx)("div", {
          ref: op,
          className: Op()("HudTextPanel", Zp, {
            NoBackground: !gp.showBackground
          }),
          children: null !== Tp && void 0 !== Tp ? Tp : (0, Ip.jsx)(Bp.d, {
            text: gp.content
          })
        }) : null
      })),
      bb = (0, Tp.memo)((function() {
        const pp = (0, vp.k)("middleTextTop"),
          [op, gp] = (0, Tp.useState)(null),
          Zp = (0, wz.G)(op);
        return pp.hasText ? (0, Ip.jsx)("div", {
          className: Op()("MiddleTextTopContainer", {
            MiddleTextTopBelow: Zp
          }),
          children: (0, Ip.jsx)(lb, {
            ref: gp,
            className: "MiddleTextTop",
            text: pp
          })
        }) : null
      })),
      jb = (0, Tp.memo)((function() {
        const pp = (0, vp.c)();
        return (0, Ip.jsx)(Ip.Fragment, {
          children: pp.map(((pp, op) => (0, Ip.jsx)(lb, {
            className: "HeaderChip",
            text: pp
          }, op)))
        })
      }));
    var qb = gp(792),
      Cb = gp(6729);
    const ib = (0, Tp.memo)((function() {
      const {
        t: pp
      } = (0, Rp.D)(), [op, gp] = (0, Tp.useState)(!1), Zp = (0, Tp.useRef)(!1), zp = function(pp) {
        let {
          gameNameWithVariation: op,
          lobbyName: gp
        } = pp;
        if ((0, qb.l)(op)) return "customGame";
        if ((0, ND.u)(gp)) return "lobby";
        return null
      }((0, ep.i)("connectedGame"));
      if (!zp || op) return null;
      const Op = Cb.b[zp];
      return (0, Ip.jsx)(Wp.d, {
        tooltipInner: (0, Ip.jsx)("div", {
          children: pp(Op.reportButtonTooltip)
        }),
        children: (0, Ip.jsx)("div", {
          children: (0, Ip.jsx)(sT.X, {
            onClick: () => {
              Zp.current || (Zp.current = !0, (0, Cb.f)(Op).then((pp => {
                null !== pp && void 0 !== pp && pp.selectedPolicyId && (qp.gameBridge.send("reportLobbyOrGame", {
                  target: zp,
                  policy: pp.selectedPolicyId,
                  details: pp.fD
                }), gp(!0))
              })).finally((() => {
                Zp.current = !1
              })))
            }
          })
        })
      })
    }));
    var Ub = gp(11729),
      rb = gp(41750),
      db = gp(38556),
      Vb = gp(41753),
      vb = gp(38154),
      Sb = gp(3944),
      Rb = gp(3384),
      Fb = gp(3417),
      Ab = gp.n(Fb);
    const yb = new Set(["nameTagInfo", "multilineTextBox", "animationScript", "content", "skyBox", "opts", "fromBlockData", "toBlockData", "sharedBlockData"]),
      sb = "EV_boolean",
      Jb = "EV_double",
      Lb = "EV_string",
      kb = "EV_doubleArr",
      Mb = "EV_armour",
      nb = "EV_other",
      Xb = "EV_cosmetics",
      mb = "OEV_boolean",
      Wb = "OEV_int",
      cb = "OEV_double",
      Gb = "OEV_string",
      wb = "OEV_stringArr",
      Pb = "OEV_meshScaling",
      Hb = "IV_int",
      ub = "IV_string",
      Yb = "IV_doubleArr",
      xb = "IV_double",
      Qb = "HV_int",
      Eb = "HV_slots",
      hb = "EnvV_string",
      tb = "EnvV_double",
      eb = "EnvV_doubleArr",
      fb = "EnvV_boolean",
      Kb = {
        type: Lb,
        name: Lb,
        position: kb,
        rotation: kb,
        scale: Jb,
        speed: Jb,
        jumping: sb,
        crouching: sb,
        cameraPitch: Jb,
        armSwinging: sb,
        heldItemName: Lb,
        heldItemEnchantmentTier: Lb,
        pose: Lb,
        followingEId: Lb,
        ridingVehicleEId: Lb,
        leaderboardTop: Lb,
        meshKind: Lb,
        meshOpts: Lb,
        followingOffset: kb,
        shouldMatchFollowingEntityRotation: sb,
        meshOffset: kb,
        baseRenderHeading: Jb,
        armour: Mb,
        Kl: nb,
        playerCustomisations: Xb,
        variation: Lb,
        metaInfo: Lb,
        soundName: Lb,
        volume: Jb,
        refDistance: Jb,
        maxHearDist: Jb,
        rate: Jb,
        aiState: Lb,
        meshAttachments: Lb,
        meshParticleSystems: Lb
      },
      Nb = {
        opacity: cb,
        zIndex: Wb,
        overlayColour: Gb,
        canSee: mb,
        meshScaling: Pb,
        nameTagInfo: Gb,
        multilineTextBox: Gb,
        hasPriorityNametag: mb,
        ranks: wb,
        nameColour: Gb,
        _isAlive: mb,
        _invisibleEffect: mb,
        _invincible: mb,
        killfeedColour: Gb,
        hideNameSeed: Wb,
        _glowingEffect: mb,
        lockHeadToBody: mb
      },
      pj = {
        itemName: ub,
        amount: Hb,
        position: Yb,
        size: xb,
        attributes: ub
      },
      oj = {
        skyBox: hb,
        fogColourOverride: hb,
        fogChunkDistanceOverride: tb,
        cameraTint: eb,
        fogOnSkybox: fb,
        fogBlockDistanceOverride: tb
      },
      gj = {
        type: "array",
        items: "double"
      },
      Zj = {
        type: "array",
        items: "int"
      },
      Tj = {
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
      zj = {
        type: "map",
        values: gj
      };

    function Oj(pp, op) {
      return {
        type: "record",
        name: pp,
        fields: [{
          name: "x",
          type: op
        }]
      }
    }
    const Dj = {
        type: "array",
        items: {
          type: "record",
          name: "OtherEntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Oj(mb, "boolean"), Oj(Wb, "int"), Oj(cb, "double"), Oj(Gb, "string"), Oj(wb, {
              type: "array",
              items: "string"
            }), Oj(Pb, zj)]
          }]
        }
      },
      aj = {
        type: "array",
        items: {
          type: "record",
          name: "EntityDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Oj(sb, "boolean"), Oj(Jb, "double"), Oj(Lb, "string"), Oj(kb, gj), Oj(Mb, Tj), Oj(nb, Dj), Oj(Xb, {
              type: "map",
              values: "string"
            })]
          }]
        }
      },
      Bj = {
        type: "array",
        items: {
          type: "record",
          name: "ItemDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Oj(Hb, "int"), Oj(ub, "string"), Oj(xb, "double"), Oj(Yb, gj)]
          }]
        }
      },
      Ij = {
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
      lj = {
        type: "record",
        name: "HotbarDeltaEntry",
        fields: [{
          name: "i",
          type: "int"
        }, {
          name: "v",
          type: ["null", Oj(Qb, "int"), Oj(Eb, Ij)]
        }]
      },
      bj = {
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
      jj = {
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
      qj = {
        type: "array",
        items: {
          type: "record",
          name: "EnvironmentDeltaEntry",
          fields: [{
            name: "i",
            type: "int"
          }, {
            name: "v",
            type: ["null", Oj(hb, "string"), Oj(tb, "double"), Oj(eb, gj), Oj(fb, "boolean")]
          }]
        }
      },
      Cj = [{
        name: "Nl",
        type: "record",
        fields: [{
          name: "pos",
          type: Zj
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
          type: Zj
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
      ij = [{
        name: "playSound",
        type: "record",
        fields: [{
          name: "mp",
          type: "string"
        }, {
          name: "volume",
          type: "double"
        }, {
          name: "rate",
          type: "double"
        }, {
          name: "Gp",
          type: ["null", {
            type: "record",
            name: "SoundPosSettings",
            fields: [{
              name: "wp",
              type: ["null", "string", gj],
              default: null
            }, {
              name: "Pp",
              type: ["null", "double"],
              default: null
            }, {
              name: "Hp",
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
          name: "uz",
          type: "string"
        }, {
          name: "Yz",
          type: "int"
        }, {
          name: "animationScript",
          type: ["null", "string"]
        }, {
          name: "xz",
          type: "double"
        }, {
          name: "Qz",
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
            items: gj
          }
        }]
      }, {
        name: "lifeformHealth",
        type: "record",
        fields: [{
          name: "Iz",
          type: "string"
        }, {
          name: "AT",
          type: ["null", "double"],
          default: null
        }, {
          name: "yT",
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
          name: "np",
          type: "double"
        }, {
          name: "angle",
          type: "double"
        }, {
          name: "Xp",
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
      Uj = [{
        name: "position",
        type: gj
      }, {
        name: "direction",
        type: gj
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

    function rj() {
      const pp = [{
        name: "entities",
        type: {
          type: "map",
          values: aj
        }
      }, {
        name: "items",
        type: {
          type: "map",
          values: Bj
        }
      }, {
        name: "camera",
        type: {
          type: "record",
          name: "ReplayCameraState",
          fields: Uj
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
              items: lj
            }
          }]
        }],
        default: null
      }, {
        name: "playerHud",
        type: ["null", bj],
        default: null
      }];
      return pp.push({
        name: "effects",
        type: ["null", {
          type: "array",
          items: {
            type: "record",
            name: "ReplayActiveEffect",
            fields: [{
              name: "Iz",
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
      }), pp.push({
        name: "uiElements",
        type: jj
      }, {
        name: "environment",
        type: qj
      }, {
        name: "structuralEvents",
        type: {
          type: "array",
          items: Cj
        }
      }, {
        name: "ephemeralEvents",
        type: {
          type: "array",
          items: ij
        }
      }), pp
    }
    const dj = {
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
                name: "Ll",
                type: "int"
              }, {
                name: "position",
                type: gj
              }, {
                name: "direction",
                type: gj
              }, {
                name: "easing",
                type: gj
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
    let Vj;

    function vj(pp) {
      if (9 === pp) return Vj ??= (op = [{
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
            name: "pb",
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
              type: Zj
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
            fields: rj()
          }
        }
      }, dj], Ab().Type.forSchema({
        type: "record",
        name: "RecordingState",
        fields: op
      }, {
        ql: Object.create(null)
      })), Vj;
      var op
    }
    var Sj = gp(5683);
    let Rj, Fj, Aj, yj;
    const sj = 12;
    var Jj, Lj;
    const kj = [0, 1, 8, 255, "length", "undefined", 63, 6, "fromCodePoint", 7, 12, "push", 2, 100, 3, 91, 8191, 88, 13, 14, 16, 123, 4, !0, 124, 125, 15, 120, 10, 5, 11, 9, 127, null, 128];

    function Mj(pp) {
      return typeof Jj[pp] === kj[5] ? Jj[pp] = function(pp) {
        var op, gp, Zp, Tp, zp, Op, Dp;
        for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
          var ap = 'B`ib06lYgj3DtUrHQJTwhFes9{Z}M[G7Ix]OvVuk+CPAp!*Kq<8/&Wd~mc%RSao1XnE;^L2_f|,:$#"5y@(?4)>=.zN'.indexOf(op[Dp]);
          if (ap !== -kj[1])
            if (Op < kj[0]) Op = ap;
            else {
              mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
              do {
                mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
              } while (zp > kj[9]);
              Op = -kj[1]
            }
        }
        return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
      }(Lj[pp]) : Jj[pp]
    }

    function nj(pp) {
      return typeof Gq !== kj[5] && Gq ? (new Gq).decode(new wq(pp)) : typeof Pq !== kj[5] && Pq ? Pq.from(pp).toString("utf-8") : Yq(pp)
    }

    function Xj() {}

    function mj() {
      mj = function() {}
    }
    var Wj, cj;
    mj(Jj = {}, Lj = ['"/NIKkVc^cqL$?WOq_o~L5[KSJo&hbE7j_W&q4>9Kg9U/(+ZNm9},qz`', 't^W,"~32NrL2m0', "$D.<O:}w8c*3]UR[2d;I])S*[FO", "*n*~Idf,Sr0aR(7Jcn(g", "V[rY8^lP{%6]|S4]dt2Yn~**$o?g7ZB[o|}##q4+]1~", "+b$8#~n1qt^m{Q}CEMF,T8Ti", 'j^^ZBk"ty1eqB}{O%o2&2oj:PrT:6V_Ta|>0})B', 'ChJ}/m}WOthfI?gZR^e$"v8G=Uk$kr<Z(/2~^f&&2w#0iVG9sIw#dk<:Nr8', '$hl7nq|L>%|O$?)CLdy/P<i%`c~Y7Zo9;![~<m%^"T.#7b', '*/$6/mdGj%o2+bq};lr$0v0%IE@ILvI9et]:^~"&VUYGPal', "(M*~R2UUit!9n0y]y|u~z|cUxT$`UqJ+<d^~M", 'zJH&*V(yidx](@Q}I*p3IKIiZJjbIb69.|9GO|@C;dIf~b^u"re0', '"2Eg&V]irR#,l6k9bSj//(Z9;wGf`@h+', '|^Kl_8k1<j{~zq=CabDI]"=``TG$I0Pk|7dYr', "6_W${&#[0jW$)ygTNJb", '2s(I)x6@2%[ov}9O=J5Mb@d%5TqMda_u~cAfYSc[oH_{aS;TAn"Y', "2/7&#qB", "~/~0!^zODhkJT@y}zPM#2,YW51=tjQgZSZ4WsRjwrH/MO2/CEo3IX]C`", "L^^[}_.+b", "e*{/?ow@wwCO]69PqZv,`qkO!E?2#vykFjS[?L)`", 'aV0,m/"%wd4g+}?CAoM7&fHK|r(`.bGO<VS,155U!W2|B', "/]Z/m/a[kU`V`", "E!GYm2n`:o&0zvz[hh1M15>99UCbE{jkUSi[&(B", "l1oM$uPiW%mmwZBAo+p3!(HYq1({.HnVdhv,&1B", 'hs"0wR>+lw"mqK{Mb[o&HuflBtR#CV}sNmI}@&2l^XZUgb`TyB', "s^sdPO>t3n}/VQDZ8bb", "4R/gdV?CjrA3`", "A/Hxu<xcCh/", "j*t3E@GXJjwLVU{M", "Cle$:?m*oDvMQ}zQJ1@gP2YYlUbfsrIs8+}[Q$`U9JaYVQbA2B", "lA#Zv^~Knt", "Sn^,:q8+SrPo^H4Cs+z/9&]to1T9O2IGndF7r", "NW;6F)CYRRe5A(u9So&7;*>^[F&mv}qZxdGM[KK`]10%`", "_Dgxx&SiSn:HK2[JKhV3R#{WrF>8]ah+{sfj@_6WfJxRs(ivK7Z/xO2tfn/", "bdaMr8_`", "{[*&Hu@CEdmD{v:ZGABG4L*t1WBKEU#wP^!0#$!`:h", "%Vz/y?iG7t*7Fql", "=J)7[+$%Y", "b[F3pmUCeUlsL9SG=Mjl<1b1ogYi`", "&+;#C<5c,J$DUQLTHI^Z/%%i", "/_5&(c%T;wu$R}!}J+OfDoDC*DKFA2EG:og/<^WKcr~07(AZOHo~e&5Comko`", "+AW,Y]N&pF2#`", "fRo|Tcxwbj!Y^?3u.r<l3uC`", ";^rYwRlP[r:y^9s[z|!3c2OwxT*ox09[k_i[_,0gW%p", "+A*$9clgn1r5p09]/c!3=ul*NJ:[jfoJ|og/OKc1cnV", "1MBjK(STMFGfQfGG[h]fa]ZibSM]hRsCe^.jV^e94wM}k%3Z", "9jW,;~hyLwG552xv_PA#Cy}[(dmy~r3Z;o9|6~Tgm%XF`", "fnT}S5B", 'zmQ:"!B', ".nQj[yDWqS}", "}*wf!#29m%=@4bNsuV}[~1j@yt^Fzq#}Fc2jfvDLl", "F/mj(LXG5Wgby}3wAn;#82/`Rg", "OsQxy$%iPJrfxU1[y/q|i*FLl3N29}wh%hC/U8q*Y%jsVQXVlImj", "AJrYy@.]?jTlIK{C", "Z_/We_7c}hl5K}%CC+9jZ),&Srp7qH$u$hUY{", "yMj}t87C(jaF`", "1|.<@$_/Lw(SPUZvR_V30~|c*Dv~9b#Z{do7!#B", 'kVJlEfbUArD%qR0Gt1!M(oO18S",kZ07c!{fF', 'AnF7PObUar?[pb]V^P&[]"B', "F*}IoSgGxtJ:QHL{3_JG5_,G/X{h2{tukq7<c2El/wFl_Zg", "Mdp,5,4%8H.;wHzs/B", '$r<l~5@/Cn#mLv`v6HyjN|)c8jUsN{LVb1J"z&(%uwWM9b3', "bOkjB,=[4X2T*U6wgtClc1wWnT(HaSt", "Z_/[(!E%pmIfWf*+>rb", "zW*|T@o*pnjhE<thJ`", 'SJ+lU?L/|J*$"LX9z|[YnkSi', 'y!wIh"%9^wMfC{Ak(M_<2L32UFBV~rZv3Zd7{&TvRo|2B', 'A_R#PmNtAhQltKy}|V:6XS"*vjt~afSPVV=|G)z)x1Of.Hq}SRL$^SB', "RoOIYLOO9%#,jQ8]", "JV:[]aB", "ic5d{cSGMr7J%Lx7Nb>MS*7Y(S^M=rzMr*QGG", 'hjb[3$8T*FF%HZ"ZbTXj05j{SrxrP<csd_L,@?y*!W9J`', ":m:Z$8Q&=hGh.?BPQ*#M<2P+MRJ:,Z!kD*D#fSB", "][wI3cMG]djh}(zMZ+l~/%d%rRHbhb]7fP:#~4>y/jK<Gao[DTb", "Phu&!^d&#W6i5rK+V[/fC|d^Cngs{f(+.DM[iS/:xHmR7i", "xd`dd1^*IHoY|fUw9S*~3S:UcJ)H?uL9zm=&,,X^51{}AinT3IL3c1B", "~^ZfB~t&>Uz{2@$wpAk&U@GT:h[9]{rkndF7E]!K@T{U5i", "w*u<(xC)BSn|n9f7.DF3$?zC#r*M`", 'E7(/F8MtBj%|?ucsdJF3t8KUOwROtbW]>b"_J', "kt3fK^g9?tH}`qYu", "Q*I|v)2^jnoR9_SO2baY", "!_3}VRFL<j+qtk^Tes[,j$R)l", "fdNWN&l&KS{", ";l<}g]UWpnh7Y8&]K]Qj??1`HTqmTaxs%J.lY@JW`j!ruaV9s/h7M", "NM+|1,[[~U>[(@~[IbZIK/ot#WM~<QxvndHl", 't1a0B~+*<t4#raYTab.dZ"d%0w3/b(uug_U3?oEll', "pJa36,!cVdt~uUSPHT~$t", "?h1$SWYLAJHJ+}=CPh{}6L+%cnyT0bgZ0TBxBS;`@TZfGi`92su&}", "|l:[1%BvtrR<yH(+(qHjp(0PBTv9_r~+mR$_c/B", "Zh%/kK/w}o&LyKF}EsgxQ", '%b>_?o<`/dc|gf1P^!R,P<~O*W)#XR)}Srd7.xp&n1G%?i<]PnAIM"]GSRR', "6_r&Uvc)TS`l+RxVAcE#r~e&iwljP<uuD1f<W#&GZhmD>@<+vs{l_]!Yb", 'Md"|c*@O7tI5QH.Og</#,,$TGT)SUQOJs[@lS]bCxT[%Dr8}M`', "t,LY]+u9WUbQBb.O", "&/!,U@8&?X?{36o9@hGY{+=`j3,|FqWC&c;6va.t?j*FRr5+5]bI{&E,omk", "1]t[Q$q&Y", "KZXjK^VOKWI5{Q<ZrV|dUqeg7FM53rt{S_*|hR~K_h95LS~]xAKjG", '}n[7m]u&!gG5tQ1GuZJ"`S%+Et{9la09/li/"~OYogYbzvC7{S{/tqkU0', '"2?##vOLvXo{WQOTr1v~6Lq&%hbV0b', "5nHGMu7[!rYaX?.]kA#8r@+9%RRF!0{s#m)7R/@/PR(;krdM", "[*m|!1W`", "c^OIc#Ti", "{)2Oq46r", "BU9>O", "J*|}jOGV", "mEC1Z+%)", "[iF1@lt3:~Vp9<lv", ">:NgayR$[*(2WVUm", "sN4[&O~xxg1_@*J", 'cmnW!F!L+pk"VJkq?0(', "rb,gPqCL4?R`VJYcH&b", "|y;YV4~s4@/_b0FdW~(", "kqU[kKY5_hR&VJT=Ayb", "zR<XvA$V7Tl,_NHXhrqj}d1&c*s`yL|POypx9:nZs*eeyLw@]!LY|k>pM!L4b", "?bNe=fAwt*{$)$jcbN5jQd0mItmI8JN%1ypxrks;j=JDNJv@oN02L;%{|edAU", "|ypx/.swrebM@JTcssGj;Z5&Qe_IiJ~8YsGj?$F&[)mI8JUwFyIYM_VmCg]BU", 'Fj"7v>`8', "xx<#n", "](a[y*Zr", "Tpl*>q;A", "uWA:Kf~B", ")fN{tsZB", "r:gPo", "=v`+", "/vN{IYXB", "(:)G", "6v8?OF}B", "RyPUgg:B", "f.|s", "$imN0U.e", "+(wGSuv!"]), mj(cq = function() {
      var pp, op, gp, Zp = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      mj(pp = void 0, op = []);
      try {
        mj(pp = Object, op[kj[11]]("".__proto__.constructor.name))
      } catch (wq) {}
      pp: for (gp = kj[0]; gp < Zp[kj[4]]; gp++) try {
        var Tp;
        for (pp = Zp[gp](), Tp = kj[0]; Tp < op[kj[4]]; Tp++)
          if (typeof pp[op[Tp]] === kj[5]) continue pp;
        return pp
      } catch (wq) {}
      return pp || this
    }() || {}, Gq = cq.TextDecoder, wq = cq.Uint8Array, Pq = cq.Tl, Hq = cq.String || String, uq = cq.Array || Array, Yq = function() {
      var pp, op, gp = new uq(kj[34]);
      return mj(pp = Hq[kj[8]] || Hq.fromCharCode, op = []),
        function(Zp) {
          var Tp, zp, Op, Dp;
          for (mj(zp = void 0, Op = Zp[kj[4]], op[kj[4]] = kj[0]), Dp = kj[0]; Dp < Op;) mj(zp = Zp[Dp++], zp <= kj[32] ? Tp = zp : zp <= 223 ? Tp = (31 & zp) << kj[7] | Zp[Dp++] & kj[6] : zp <= 239 ? Tp = (zp & kj[26]) << kj[10] | (Zp[Dp++] & kj[6]) << kj[7] | Zp[Dp++] & kj[6] : Hq[kj[8]] ? Tp = (zp & kj[9]) << 18 | (Zp[Dp++] & kj[6]) << kj[10] | (Zp[Dp++] & kj[6]) << kj[7] | Zp[Dp++] & kj[6] : (Tp = kj[6], Dp += kj[14]), op[kj[11]](gp[Tp] || (gp[Tp] = pp(Tp))));
          return op.join("")
        }
    }()), Mj(kj[13]) + "K" in Xj && function() {
      const pp = require("big-integer");
      class op {
        static randomPrime(op) {
          const gp = pp.one.shiftLeft(op - kj[1]),
            Zp = pp.one.shiftLeft(op).prev();
          for (; kj[23];) {
            let op = pp.randBetween(gp, Zp);
            if (op.isProbablePrime(256)) return op
          }
        }
        static generate(op) {
          const gp = pp(65537);
          let Zp, Tp, zp;
          do {
            mj(Zp = this.randomPrime(op / kj[12]), Tp = this.randomPrime(op / kj[12]), zp = pp.lcm(Zp.prev(), Tp.prev()))
          } while (pp.gcd(gp, zp).notEquals(kj[1]) || Zp.minus(Tp).abs().shiftRight(op / kj[12] - kj[13]).isZero());
          return {
            e: gp,
            n: Zp.multiply(Tp),
            d: gp.modInv(zp)
          }
        }
        static encrypt(op, gp, Zp) {
          return pp(op).modPow(Zp, gp)
        }
        static decrypt(op, gp, Zp) {
          return pp(op).modPow(gp, Zp)
        }
        static encode(op) {
          const gp = op.split("").map((pp => pp.charCodeAt())).join("");
          return pp(gp)
        }
        static decode(pp) {
          const op = pp.toString();
          let gp = "";
          for (let Zp = kj[0]; Zp < op.length; Zp += kj[12]) {
            let pp = Number(op.substr(Zp, kj[12]));
            pp <= 30 ? (gp += String.fromCharCode(Number(op.substr(Zp, kj[14]))), Zp++) : gp += String.fromCharCode(pp)
          }
          return gp
        }
      }
      module.exports = op
    }(), (() => {
      function pp(pp) {
        return typeof Jj[pp] === kj[5] ? Jj[pp] = function(pp) {
          var op, gp, Zp, Tp, zp, Op, Dp;
          for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
            var ap = '!QrLqPXFdMNmRoWUT7b`]S#"G?OJKC&B[9Y:ykxjZ5c.g0ei@3E|f)(A%D8t6<H=z+n$p4>}1{_ws/*vh,I2^;uV~la'.indexOf(op[Dp]);
            if (ap !== -kj[1])
              if (Op < kj[0]) Op = ap;
              else {
                mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                do {
                  mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                } while (zp > kj[9]);
                Op = -kj[1]
              }
          }
          return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
        }(Lj[pp]) : Jj[pp]
      }
      const op = kj[20],
        gp = Mj(101) + pp(102) + pp(103),
        Zp = [kj[0], kj[1], kj[12], kj[14]].map((pp => {
          function op(pp) {
            return typeof Jj[pp] === kj[5] ? Jj[pp] = function(pp) {
              var op, gp, Zp, Tp, zp, Op, Dp;
              for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
                var ap = '/)V]9QXRi}_MZvG58:eoq.~fHIm1j^uz!d`$tKJhCTsynL>@gx2p0S*%r6"N<?Y=4kBD3#,EPA+lUbO{[7FW(&a;|wc'.indexOf(op[Dp]);
                if (ap !== -kj[1])
                  if (Op < kj[0]) Op = ap;
                  else {
                    mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                    do {
                      mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                    } while (zp > kj[9]);
                    Op = -kj[1]
                  }
              }
              return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
            }(Lj[pp]) : Jj[pp]
          }
          op(104);
          let Zp = kj[0];
          for (let Tp = kj[14]; Tp >= kj[0]; Tp--) {
            function zp(pp) {
              var op, gp, Zp, Tp, zp, Op, Dp;
              for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
                var ap = '5y8}w#Q0W;lVh.,xGMmUD=!j2EcPpnb+)gHtA$9v`uf(BiK>_3Ls"7F{%N6&JC|e*k~T<Z@aR/oX^:zqr1YI?SO[d]4'.indexOf(op[Dp]);
                if (ap !== -kj[1])
                  if (Op < kj[0]) Op = ap;
                  else {
                    mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                    do {
                      mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                    } while (zp > kj[9]);
                    Op = -kj[1]
                  }
              }
              return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
            }

            function Op(pp) {
              return typeof Jj[pp] === kj[5] ? Jj[pp] = zp(Lj[pp]) : Jj[pp]
            }

            function Dp() {
              var pp, gp, Zp;

              function Tp(pp) {
                return typeof Jj[pp] === kj[5] ? Jj[pp] = function(pp) {
                  var op, gp, Zp, Tp, zp, Op, Dp;
                  for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
                    var ap = 'UbV(0Gstg[?)HJ@RP=w%}8QrLyjYkzxWXi.cZN$]dM9qnv~{`,+&e/ohIECT#*!p;"l<KD_24Bm5uFfSA1O63>|:^7a'.indexOf(op[Dp]);
                    if (ap !== -kj[1])
                      if (Op < kj[0]) Op = ap;
                      else {
                        mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                        do {
                          mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                        } while (zp > kj[9]);
                        Op = -kj[1]
                      }
                  }
                  return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
                }(Lj[pp]) : Jj[pp]
              }
              mj(pp = op(106) + op(107) + Tp(108), gp = Tp(109) + Tp(110) + Tp(111) + Tp(112) + "?", Zp = Tp(113) + Tp(114) + Tp(115) + ")", pp.match(gp + Zp))
            }
            op(105) + "S" in Xj && Dp(), Zp = Zp << kj[2] | gp[Op(116) + Op(117)](pp * kj[22] + Tp)
          }
          return Zp >>> kj[0]
        })),
        Tp = (pp, op) => pp << op | pp >>> 32 - op,
        zp = (op, gp, Zp, zp, Op) => {
          pp(118) in Xj && function() {
            var pp = function(pp) {
              var op, gp, Zp, Tp, zp, Op, Dp = kj[0];
              for (mj(op = {}, gp = kj[0], Zp = kj[0], Tp = kj[0], zp = pp.length), Op = kj[0]; Op < zp; Op++) {
                var ap;
                for (mj(op = {}, gp = kj[0], Zp = kj[1]), ap = Op + kj[1]; ap < zp; ap++) pp[Op].x !== pp[ap].x || pp[Op].y !== pp[ap].y ? (op[Tp = pp[Op].y === pp[ap].y ? Number.MAX_SAFE_INTEGER : (pp[Op].x - pp[ap].x) / (pp[Op].y - pp[ap].y)] || (op[Tp] = kj[0]), mj(op[Tp]++, gp = Math.max(gp, op[Tp]))) : Zp++;
                mj(gp += Zp, Dp = Math.max(Dp, gp))
              }
              return Dp
            };
            console.log(pp)
          }(), mj(op[gp] += op[Zp], op[Op] = Tp(op[Op] ^ op[gp], kj[20]), op[zp] += op[Op], op[Zp] = Tp(op[Zp] ^ op[zp], kj[10]), op[gp] += op[Zp], op[Op] = Tp(op[Op] ^ op[gp], kj[2]), op[zp] += op[Op], op[Zp] = Tp(op[Zp] ^ op[zp], kj[9]))
        };
      yj = (pp, gp, Tp, Op) => {
        function Dp(pp) {
          return typeof Jj[pp] === kj[5] ? Jj[pp] = function(pp) {
            var op, gp, Zp, Tp, zp, Op, Dp;
            for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
              var ap = '3ABCGd1IPU+9w%uvH;/"8`Z65b}QKo=T{D[!<)X>xcnp#^~.Rq*yr_:sSMi$Wjz20|(Nl4VfhmYEt?O]JFegk&a7L@,'.indexOf(op[Dp]);
              if (ap !== -kj[1])
                if (Op < kj[0]) Op = ap;
                else {
                  mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                  do {
                    mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                  } while (zp > kj[9]);
                  Op = -kj[1]
                }
            }
            return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
          }(Lj[pp]) : Jj[pp]
        }
        Dp(119) + "b" in Xj && function() {
          var pp = function(pp) {
            var op, gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp = pp.length;
            if (lp < kj[12]) return kj[0];
            if (mj(op = Math.max(...pp), gp = Math.min(...pp)), op === gp) return kj[0];
            for (mj(Zp = Array(lp - kj[1]).fill(Number.MAX_SAFE_INTEGER), Tp = Array(lp - kj[1]).fill(Number.MIN_SAFE_INTEGER), zp = Math.ceil((op - gp) / (lp - kj[1])), Op = kj[0]), Dp = kj[0]; Dp < lp; Dp++) pp[Dp] !== gp && pp[Dp] !== op && mj(Op = Math.floor((pp[Dp] - gp) / zp), Zp[Op] = Math.min(Zp[Op], pp[Dp]), Tp[Op] = Math.max(Tp[Op], pp[Dp]));
            for (mj(ap = Number.MIN_SAFE_INTEGER, Bp = gp), Ip = kj[0]; Ip < lp - kj[1]; Ip++) Zp[Ip] === Number.MAX_SAFE_INTEGER && Tp[Ip] === Number.MIN_SAFE_INTEGER || mj(ap = Math.max(ap, Zp[Ip] - Bp), Bp = Tp[Ip]);
            return ap = Math.max(ap, op - Bp)
          };
          console.log(pp)
        }();
        const ap = new DataView(gp[Dp(kj[27])], gp[Dp(121) + Dp(122)], sj),
          Bp = new Uint32Array(op);
        mj(Bp[Dp(kj[21])](Zp), Bp[Dp(kj[21])](pp, kj[22]), Bp[kj[18]] = ap[Dp(kj[24]) + Dp(kj[25])](kj[0], kj[23]), Bp[kj[19]] = ap[Dp(kj[24]) + Dp(kj[25])](kj[22], kj[23]), Bp[kj[26]] = ap[Dp(kj[24]) + Dp(kj[25])](kj[2], kj[23]));
        const Ip = new Uint32Array(op),
          lp = new Uint8Array(Ip[Dp(kj[27])]);
        for (let bp = kj[0], jp = Tp; bp < Op[Dp(126)]; bp += op * kj[22], jp++) {
          function qp(pp) {
            var op, gp, Zp, Tp, zp, Op, Dp;
            for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
              var ap = '1OerFZTSVsAlqDniYba~muK$M".cLk2_3Rj(!PvxI*hGz@Ef,+y87o/:5t>;#)[{|?g=dwC}Q4&p]N06JUB9X`<^W%H'.indexOf(op[Dp]);
              if (ap !== -kj[1])
                if (Op < kj[0]) Op = ap;
                else {
                  mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                  do {
                    mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                  } while (zp > kj[9]);
                  Op = -kj[1]
                }
            }
            return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
          }

          function Cp(pp) {
            return typeof Jj[pp] === kj[5] ? Jj[pp] = qp(Lj[pp]) : Jj[pp]
          }
          mj(Bp[kj[10]] = jp, Ip[Dp(kj[21])](Bp));
          for (let Up = kj[0]; Up < kj[28]; Up++) mj(zp(Ip, kj[0], kj[22], kj[2], kj[10]), zp(Ip, kj[1], kj[29], kj[31], kj[18]), zp(Ip, kj[12], kj[7], kj[28], kj[19]), zp(Ip, kj[14], kj[9], kj[30], kj[26]), zp(Ip, kj[0], kj[29], kj[28], kj[26]), zp(Ip, kj[1], kj[7], kj[30], kj[10]), zp(Ip, kj[12], kj[9], kj[2], kj[18]), zp(Ip, kj[14], kj[22], kj[31], kj[19]));
          for (let rp = kj[0]; rp < op; rp++) {
            function dp() {
              var pp;

              function op() {}
              mj(pp = function(pp, gp) {
                var Zp, Tp, zp, Op, Dp, ap = kj[0];
                for (mj(Zp = kj[0], Tp = new op(kj[0]), zp = Tp, Op = pp, Dp = gp); Op !== kj[33] || Dp !== kj[33];) mj(Zp = (Op ? Op.val : kj[0]) + (Dp ? Dp.val : kj[0]) + ap, ap = Math.floor(Zp / kj[28]), zp.next = new op(Zp % kj[28]), zp = zp.next, Op = Op ? Op.next : kj[33], Dp = Dp ? Dp.next : kj[33]);
                return ap && (zp.next = new op(ap)), Tp.next
              }, console.log(pp))
            }
            Dp(kj[32]) + "s" in Xj && dp(), Ip[rp] += Bp[rp]
          }
          const ip = Math[Cp(kj[34])](op * kj[22], Op[Cp(129)] - bp);
          for (let Vp = kj[0]; Vp < ip; Vp++) {
            function vp(pp) {
              var op, gp, Zp, Tp, zp, Op, Dp;
              for (mj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = kj[0], zp = kj[0], Op = -kj[1]), Dp = kj[0]; Dp < gp; Dp++) {
                var ap = 'F_!A6?1JV{lUi9/MmSIbgaw(CT+E}.:njQ&YNPDop7h4$%c`2@v>[KyGOHqx3=Bzk|r80utZLf#<e*,5]WXRs^~");d'.indexOf(op[Dp]);
                if (ap !== -kj[1])
                  if (Op < kj[0]) Op = ap;
                  else {
                    mj(Op += ap * kj[15], Tp |= Op << zp, zp += (Op & kj[16]) > kj[17] ? kj[18] : kj[19]);
                    do {
                      mj(Zp.push(Tp & kj[3]), Tp >>= kj[2], zp -= kj[2])
                    } while (zp > kj[9]);
                    Op = -kj[1]
                  }
              }
              return Op > -kj[1] && Zp.push((Tp | Op << zp) & kj[3]), nj(Zp)
            }

            function Sp(pp) {
              return typeof Jj[pp] === kj[5] ? Jj[pp] = vp(Lj[pp]) : Jj[pp]
            }

            function Rp() {
              console.log((function(pp) {
                var op, gp, Zp, Tp, zp = pp.length;
                for (mj(op = [], gp = kj[0]), Zp = kj[0]; Zp < zp; Zp++) op.push(Zp !== kj[0] && pp[Zp] > pp[Zp - kj[1]] ? op[Zp - kj[1]] + kj[1] : kj[1]);
                for (Tp = zp - kj[1]; Tp >= kj[0]; Tp--) Tp !== zp - kj[1] && pp[Tp] > pp[Tp + kj[1]] && (op[Tp] = Math.max(op[Tp], op[Tp + kj[1]] + kj[1])), gp += op[Tp];
                return gp
              }))
            }
            Sp(130) in Xj && Rp(), Op[bp + Vp] ^= lp[Vp]
          }
        }
      }
    })();
    const Gj = [151, 0, 1, 8, 3, 178, "i", 87, 5, 6, 4, 255, "length", 75, 74, "f", "undefined", void 0, "c", 71, 187, 137, 63, "fromCodePoint", 7, 12, "push", "a", "b", 2, 207, 9, "g", 91, 47, 8191, 88, 13, 14, "d", 37, "h", 147, 129, 146, 102, 216, 234, 82, "e", 243, 16, "O", 512, 109, 111, 15, 40, 156, 209, 121, 235, 152, 31, 1023, 127, 128, 18, 245, 32, 24, 10, 19, 25, 64, 65535, 225, 53, 114, !1, 172, 157, 185, 203, 124, 46, 50, 213, 39, 189, 52, 212, !0, 206, 99, 236, 166, 51, 220, "-v", "j", 23, ")", "l)", 194, 140, 183, 229, 190, "k", 160, 154, 60, 199, 180, null, 115, 73, 164, 86, 69, 55296, 56319, 59, 56320, 65536, 57343, 125, 192, 224, 240, 70, 89, 54, 170, 81, 139, 205];

    function wj(...pp) {
      return pp[Gj[12]] = Gj[2], typeof Gq !== Gj[16] && Gq ? (new Gq).decode(new wq(pp[Gj[1]])) : typeof Pq !== Gj[16] && Pq ? Pq.from(pp[Gj[1]]).toString("utf-8") : Yq(pp[Gj[1]])
    }

    function Pj() {}

    function Hj() {
      Hj = function() {}
    }
    Hj(Wj = {}, cj = ["Ig@/&tf(A!,*A0sh$^.:G[y?Fk#z[nfhJD", "+7oS}Q:)d_T;he", "n~+;G>y82~h~NH6}A<jHfS*h?M%", '[5=b_C#Dvx?".nb', "pNM/{ghhpMZtBe5/Ao$ZC}}uNsA6PH/hP7kbb_|X<!G:`H_(", "k:bZjKi~w<lKN0(^O2)Bpfsq05p", "xy|KG*C?;_KP9|Kr87fzh?@mQ6MMDy!/tnoebC3", "NggbH$!uV_95Lo2XK6k:1)3", "D8T:uSuDf8L;UjB0Rkw2yf}fSubdu|^`nO)Kp6CG", "Lb/hl+v4v<k;<j", "GgKBf$WuM~hZjTech:)K=+Au19", 'S<2B3>%xkg%.z_G~x7H[3A;GSxKD6!L4^n(b$w}}lk"8JGa', ".MpKNSbp`_.N=N", "W#(MHF>Cm5~[gebcefT;d+*]5uryArJCSkm/OxZ$)sx?a/t^ufGhGy@|a", "EOmW_[OxJqQ", "N!VX^)~EMkBKiTr8|hU`aTQ]]8q[Lrs8fk_@[C=?e", "w`cBe*ms#P3d_QmrJWYMd+!]9J/a./?0{*p`.Q_Xu8EePd)`OQN", "CWf:ZZ@|,q`[;e&`", "#gWK~+?^Tf)}v|bv", ',z3&~O]}163F"d*2;:N', "!MAt[y_?&!GbQrG7X:3MSf!uNgo}!G", 'T<dW#6<s:xcOx7"8p(2h|:3', ".c3M+g7f:sSpge", "dbw`.^:^b", "o76M,yuum5y6Qo%v4)a:ZS.GZQYt,ti4R3", "Dft;>pKqvk&`F0LC6W]2,*I}FP6", "OMt/nO#]!,R;=N;X07w`^:3", "j)Sp`:(T`fp", "J:$`Tn_$rJ|CuRnr[krzv+~]*xeCe+M", ">QtmxotaVfLKIn]/]g]e>nf}T!", "L5%;r:.m;Mw", "OzaM?g8x#<(`@w?Cn5~/fxjv05XE%GjJX_>eLHuJ1m6`=nI7~7Z*JQg(@k^", '*Wi0`Q_8Dg;[/GO(.:NB|^Fh,_W`$vi}sWrzsRKphO"8uym', "Cyb&[_m$LsiUltV0ZkOZ0", 'QkOSEKfu5ML")ejc4K"min~hm5"}B[52+o,*1)&h~qhkBe', "(ni0O_;>3qHE3N24Chxm]B2Xj", '4cR0PHVotfQf}<<J?6jZ*6CpX8"9L0o7H0Zj', "vkotCw5$!9XO9VN8N0ejq+JaD_3d2+eXw`Sz*d6G6~gBTez89qja", "Yz)H`Q3", 'hn[bOB"WBO)!Cvv}g^Ip{&<$PO0ED|D()W(2pxJE/~<)+r;(K)*Kk$!D', "~Mw`fSju}q^AO<qI^Kop>nyG", "~:4XwIti[x;ZEvsh[`kWnKDJ^uof=!_(+o{W*F3", "gQP[.r@|(5", "_NAe1Wn4@OyE3", "hqXp7]|.x<,,*y7vx7lW!+a4a", "^NE0{p/4;Mc~Rn/}", "nyXtZ+ID", "7MqK|68xC!bu2+10.;%F17J}7x3d[nm", "U^?Mri9J7JNG3/*^tN{:;:Q]sMGCqn,7rKfZ*7%pvOA8e/p/]:Ep?O*4$mW", "W^Ynj[1q%kVyGT1ID_EHG$_>TMHZ3", "<e=t>Yd$cO55D", "ok]:e_r8%<KB+n<", "G:qBOIvay8$EjjN77~{bSI#];,hEX<e`Nc[MvY]J<!Wz|VfX", "}yS:NKFf05<F3", "`N5B(+y8P~y,JHD7c~}hWf]438M)O<x2", "ZO#`4:@|3!X/$wy/@0]tlYuJ,g@59VC(*qBah}EakM:ENoM", "0$K;:7DErsuFPHV595nZ!r?p3,XpEyM", "3gQmh?#u9:mbxEf%`c5@0r+D6k7,R}Q([3", "~:.YrtYpHq{m9Vv}47vFdr@$s_PCrug%o5!Z2", "1q@[w_m|i:`Asel4izv/|Fq8A_mFjTe`OQzWcf`gaSqCZ![`SN3YPH%XRs}", "h:,BH6O.M~[ft[}7CbDF(nEa3M", "w)Rh;)G.xk`Q/<V/%0Ya;QyxC!st8j_%F3", "M7ph&Y^.Tg|[8Gw}BQfZ;}6X0k&[0H^J+NC[q|PJJqktg.c0ygW[_I6G", "25OZ0+iu,!f$sQ;%+y4:5OqmwQH}Ht!/[#5@t6MvbSy,#[i/~08[XpNu$m", "Lkst[C&h;9z2|QQ~{*SefKb8js?*uR*4v)zm;]Mvyf7E!/`7L5}BVShhHqz$D", "%cYZfA]4Q<YDn<9/i%s:HdoXRuQ?3", "F%V&%:v]/<_82NU4", "ybi`ct3", "Jb)@kRI}h9~E5/p^", 'k~@/oC^|4xTUnr}v/:B2WtuaA_)z5No`[W#e:[W(Ux"oT|hh%kYpJYPaxP', "}!iKAKg4mS;", "X!2@%zOq>s2u]xlh|0VXB|K$NMhZVy#JgkLe(p0m`,u~U7(4(gDFTg3", "4n9`j*?bSx97V+Q%eK6bIwe|`9MkaHX.07@[Myr|F<Zemn{4rW+;TS3", "hkkmRny^7u", "0$1`sxWhlO~E=eh(o3", "P^/;.+0mH_;A2Q>CSC<p*7L(w*no5N", "<t)n>YnE#9[_R!j`?C7`f$<pQP", "f(}BLH|.Uus$hVbrL~UeYS%x]mJy1/u/VD", "N;!ZT|7J<9Afu_T^IgPK}?wu,!mFF</}Q)J[`}2G", "<f3X5QAu]8R_|N", "gMiHG$Zbh9IZ;n,8mD", "87~/Tg)$<8k}y+y^7)LbY|exZPkoFN", '"#~Fc}vau<]Z%w_(=kSM3Shaw<BKnn3X,#AtpBJJOPJ/g.#r_y#2DSs.7u%', "&_aMRQG>h9}y$tn7H5LzW7Si}gPWe/b", "I)1B_I,b%Q0[$ri4/:5S_*[p^~qV(G^87:RB}F)qeg|A}]LC^Nvb", "g(<p8HH^HJ$~Gv38.Myt#fJans>g/r~5uD", "9gTb6IpXIucp}<b7J8q@[T,xpsk?(dh(`(.X_RS($P", 'cqKm"CkW`_E}e/~55f+K?|>q`f;Z"xSCbD', "N9uaItjuqOhxV!{(gO#eZSZqZk1`;N0(dzD:ZOpG", "2:SeYTb.OQzv4VyI)7iaA#*4_~j)<G", "$76t_$%?p:TDz_+CF)xh_x]4A!lBwt1r=%]MdEHsb", "!0rSQ$Ti%O@@$wA/z#`e7))bB8U@D", "pbJ;oA1X!_1y`r,|9k(b#B~aH_CAs/s|Iqwa~O^8a@~)/N", "Hge@Trbo1<vbNodCv:!Z)|[$g5{DoTD7wNoe<", "g(neO[fDxkSv?!u", 'R2"*B|f(F5E!3n@vL2~/NKemkq3M(H{VXcVM.]0.aSMk}0m0~gPhvg6pb', "75E0YOJ40Q&<lTs|^)Ypw[3", 'r~DYGy=Ovk+"`rcr95:p;}]u#P', "|)iHN>m.e", ",Mu@poEEmxmF[_I8%c:S*B3%J:$EL0l|#k2KaT3", "syQm&pDv8_4p<j}~W7iHdO7aN", "^vG4GTdG", '"88sGU"^', "nKgk", "U+i,7_rZW!yD.0", "Lk6/dChK$]&zY0", "VVn,dC{lSk14f,", "bd6bX_1A;Yay*0", "*+%4$yhK{k1]<0", "*$},UHAFk$O", "c(^J^M$^", 't`2l|Q"k', "{nJ{4Rdk", "6mq}B", "{nJ{_FSg", "Yo2Oc", "P>=urO+~rDpKo%", "||!d2w%a)K75y%", "2j9Fpj%k4X73M^", "pi?,$,#(WkMS6u", 'OD5"&+eWOEGS_6', 'TwXMTq?L"FH', "[(N}O_DZ", "G=eXPp+FGS|SMAA", "D;t$]^zyWizYley", "CZiD;Rg/3lS&mA", "7=1}5m9lA;~", "k=+_N!$&dlc", "TQ`.D$;[YSg", "9lFgu[@Odl0", "},}j%jd<kS#", "tQ2}($a<8l4", "SW{AzzT*};}", "E#M6<=4Y", "*{1gPR%F{5AhUu44mO.G11ty%@jZ!fz", "yC.M,X(ggmf", 'V:Dl"E{g', "=sJ7276g", "V:g7r&zg", "ctkD9kPC", "VX?GY]SDX+!H8E99jqsn??z$SrPWJOT", "lz!CaH@DDW1", "ufGoH9sa", "?Pm:Q:Aa", "ufa:jDda", "1}mF&cgf", "%d>k&,0f", "IB2D}[C%", "S}jMF8wf", "t9B2~yMC", "SrW1jjU0MZA", "O.<#;*zZ", "jE3/,P%a", "fnxI=e{Q", "+*gCTe1Q", "En&0", "nn<j;eoQ", "e7`ZF", "|nVEOZ<", "|nh^m$wQ", "~nO0", "tMn#:}]?", "%Wf~@it|", 'L8"gh&>|', "7M67`}+87Z", "n`u>/25|", "*^0b", "TMSbt", "2#)b", '0`J7a"u', "h#|GFVK?", ":T6cQs#/", "xY?^&F+/", ".]cqT3e", ">q}|R^i/", "q9V5oj2/", "@G?z<s(/", "@G@cq", "n`POfX&q;)k}gBYow`J7Bzu", "n`POfX&qI5rV@w4dtM#8W&Ei;)k}gB+", "HS0cG([F=u1#/!eED_yiI[C|)q:~bvT", "e;@Lbg1/U*qPKX3tnE8vr1Ik[:G?!a9", "%c,a&jyd)HCIa4b~P;,<a6*dj%H", "s]Nw},u", "B`J7?9T|", "#B$d", "pWrOvX5|"]), Hj(cq = function(...pp) {
      Hj(pp[Gj[12]] = Gj[1], pp[-Gj[14]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], pp[Gj[2]] = Gj[17], pp[Gj[13]] = []);
      try {
        Hj(pp[Gj[2]] = Object, pp[Gj[13]][Gj[26]]("".__proto__.constructor.name))
      } catch (cj) {}
      pp: for (pp[Gj[4]] = Gj[1]; pp[Gj[4]] < pp[-Gj[14]][Gj[12]]; pp[Gj[4]]++) try {
        for (pp[Gj[2]] = pp[-Gj[14]][pp[Gj[4]]](), pp[Gj[15]] = Gj[1]; pp[Gj[15]] < pp[Gj[13]][Gj[12]]; pp[Gj[15]]++)
          if (typeof pp[Gj[2]][pp[Gj[13]][pp[Gj[15]]]] === Gj[16]) continue pp;
        return pp[Gj[2]]
      } catch (cj) {}
      return pp[Gj[2]] || this
    }() || {}, Gq = cq.TextDecoder, wq = cq.Uint8Array, Pq = cq.Tl, Hq = cq.String || String, uq = cq.Array || Array, Yq = function(...pp) {
      return Hj(pp[Gj[12]] = Gj[1], pp[Gj[27]] = new uq(Gj[66]), pp[Gj[28]] = Hq[Gj[23]] || Hq.fromCharCode, pp[Gj[18]] = []),
        function(...op) {
          for (Hj(op[Gj[12]] = Gj[2], op[-Gj[21]] = Gj[17], op[-Gj[20]] = Gj[17], op[Gj[18]] = op[Gj[1]][Gj[12]], pp[Gj[18]][Gj[12]] = Gj[1]), op[-Gj[19]] = Gj[1]; op[-Gj[19]] < op[Gj[18]];) Hj(op[-Gj[20]] = op[Gj[1]][op[-Gj[19]]++], op[-Gj[20]] <= Gj[65] ? op[-Gj[21]] = op[-Gj[20]] : op[-Gj[20]] <= 223 ? op[-Gj[21]] = (op[-Gj[20]] & Gj[63]) << Gj[9] | op[Gj[1]][op[-Gj[19]]++] & Gj[22] : op[-Gj[20]] <= 239 ? op[-Gj[21]] = (op[-Gj[20]] & Gj[56]) << Gj[25] | (op[Gj[1]][op[-Gj[19]]++] & Gj[22]) << Gj[9] | op[Gj[1]][op[-Gj[19]]++] & Gj[22] : Hq[Gj[23]] ? op[-Gj[21]] = (op[-Gj[20]] & Gj[24]) << Gj[67] | (op[Gj[1]][op[-Gj[19]]++] & Gj[22]) << Gj[25] | (op[Gj[1]][op[-Gj[19]]++] & Gj[22]) << Gj[9] | op[Gj[1]][op[-Gj[19]]++] & Gj[22] : (op[-Gj[21]] = Gj[22], op[-Gj[19]] += Gj[4]), pp[Gj[18]][Gj[26]](pp[Gj[27]][op[-Gj[21]]] || (pp[Gj[27]][op[-Gj[21]]] = pp[Gj[28]](op[-Gj[21]]))));
          return pp[Gj[18]].join("")
        }
    }()), (() => {
      function pp(...pp) {
        return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
          for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[27]] = '%ZFQABOUdXx3ay=I"lJ/iVuC8c.g#v]>qt*!hm5N[M|(6,<P~}40&_;D2k7W+{SH1:b)pz$ojY?n@E^ferRKT`w9GsL', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[Gj[77]] = pp[Gj[29]].length, pp[Gj[39]] = [], pp[Gj[8]] = Gj[1], pp[Gj[9]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[41]] = Gj[1]; pp[Gj[41]] < pp[Gj[77]]; pp[Gj[41]]++)
            if (pp[Gj[31]] = pp[Gj[27]].indexOf(pp[Gj[29]][pp[Gj[41]]]), pp[Gj[31]] !== -Gj[2])
              if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[Gj[31]];
              else {
                Hj(pp[Gj[24]] += pp[Gj[31]] * Gj[33], pp[Gj[8]] |= pp[Gj[24]] << pp[Gj[9]], pp[Gj[9]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                do {
                  Hj(pp[Gj[39]].push(pp[Gj[8]] & Gj[11]), pp[Gj[8]] >>= Gj[3], pp[Gj[9]] -= Gj[3])
                } while (pp[Gj[9]] > Gj[24]);
                pp[Gj[24]] = -Gj[2]
              } return pp[Gj[24]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[8]] | pp[Gj[24]] << pp[Gj[9]]) & Gj[11]), wj(pp[Gj[39]])
        }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
      } [][Gj[12]] = Gj[1], pp(122) in Pj && function(...pp) {
        Hj(pp[Gj[12]] = Gj[1], pp[Gj[27]] = function(...op) {
          return Hj(op[Gj[12]] = Gj[4], op[Gj[27]] = {}), op[Gj[29]].length !== op[Gj[1]].length + op[Gj[2]].length ? Gj[79] : pp[Gj[78]](op[Gj[1]], op[Gj[2]], op[Gj[29]], Gj[1], Gj[1], Gj[1], op[Gj[27]])
        }, pp[Gj[78]] = function(...op) {
          return Hj(op[Gj[12]] = Gj[24], op[Gj[27]] = Gj[79]), op[Gj[8]] >= op[Gj[29]].length ? Gj[92] : op[Gj[9]]["" + op[Gj[4]] + op[Gj[10]] + op[Gj[8]]] !== Gj[17] ? op[Gj[9]]["" + op[Gj[4]] + op[Gj[10]] + op[Gj[8]]] : (op[Gj[29]][op[Gj[8]]] === op[Gj[1]][op[Gj[4]]] && op[Gj[29]][op[Gj[8]]] === op[Gj[2]][op[Gj[10]]] ? op[Gj[27]] = pp[Gj[78]](op[Gj[1]], op[Gj[2]], op[Gj[29]], op[Gj[4]] + Gj[2], op[Gj[10]], op[Gj[8]] + Gj[2], op[Gj[9]]) || pp[Gj[78]](op[Gj[1]], op[Gj[2]], op[Gj[29]], op[Gj[4]], op[Gj[10]] + Gj[2], op[Gj[8]] + Gj[2], op[Gj[9]]) : op[Gj[29]][op[Gj[8]]] === op[Gj[1]][op[Gj[4]]] ? op[Gj[27]] = pp[Gj[78]](op[Gj[1]], op[Gj[2]], op[Gj[29]], op[Gj[4]] + Gj[2], op[Gj[10]], op[Gj[8]] + Gj[2], op[Gj[9]]) : op[Gj[29]][op[Gj[8]]] === op[Gj[2]][op[Gj[10]]] && (op[Gj[27]] = pp[Gj[78]](op[Gj[1]], op[Gj[2]], op[Gj[29]], op[Gj[4]], op[Gj[10]] + Gj[2], op[Gj[8]] + Gj[2], op[Gj[9]])), op[Gj[9]]["" + op[Gj[4]] + op[Gj[10]] + op[Gj[8]]] = op[Gj[27]], op[Gj[27]])
        }, console.log(pp[Gj[27]]))
      }();
      const op = Gj[31],
        gp = pp(123) + pp(Gj[84]) + pp(Gj[127]),
        Zp = {
          [Gj[31]]: pp(126) + pp(Gj[65]) + pp(Gj[66]) + pp(Gj[43]) + pp(130) + pp(131) + pp(132) + "1"
        },
        Tp = (...pp) => {
          function op(...pp) {
            return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
              for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[27]] = '&YCpNDsTPoicKUFWmxV_"J3{h!L8#2^SR?q])}Mw<(Bzf*QX~5vA[096>aGer;,=Zd@$+unt.HOy1%El|jIbk47`/g:', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[-Gj[81]] = pp[Gj[28]].length, pp[-Gj[83]] = [], pp[-Gj[82]] = Gj[1], pp[Gj[15]] = Gj[1], pp[Gj[32]] = -Gj[2]), pp[-Gj[80]] = Gj[1]; pp[-Gj[80]] < pp[-Gj[81]]; pp[-Gj[80]]++)
                if (pp[Gj[6]] = pp[Gj[27]].indexOf(pp[Gj[28]][pp[-Gj[80]]]), pp[Gj[6]] !== -Gj[2])
                  if (pp[Gj[32]] < Gj[1]) pp[Gj[32]] = pp[Gj[6]];
                  else {
                    Hj(pp[Gj[32]] += pp[Gj[6]] * Gj[33], pp[-Gj[82]] |= pp[Gj[32]] << pp[Gj[15]], pp[Gj[15]] += (pp[Gj[32]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                    do {
                      Hj(pp[-Gj[83]].push(pp[-Gj[82]] & Gj[11]), pp[-Gj[82]] >>= Gj[3], pp[Gj[15]] -= Gj[3])
                    } while (pp[Gj[15]] > Gj[24]);
                    pp[Gj[32]] = -Gj[2]
                  } return pp[Gj[32]] > -Gj[2] && pp[-Gj[83]].push((pp[-Gj[82]] | pp[Gj[32]] << pp[Gj[15]]) & Gj[11]), wj(pp[-Gj[83]])
            }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
          }
          pp[Gj[12]] = Gj[2], op(133) in Pj && (module.exports = async (pp = (...pp) => {
            function op(...pp) {
              for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = '"BEMu*0F+G|:zL,b.5Hj`TeXvDn3l}mP<>87]Ur4=(!{qiWgdfVZh)p&wOI~okAaJ@sc^;[RN#2%/91xKCt_Y$yQ?S6', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[Gj[18]] = pp[Gj[28]].length, pp[-Gj[87]] = [], pp[Gj[49]] = Gj[1], pp[Gj[84]] = Gj[1], pp[-Gj[86]] = -Gj[2]), pp[Gj[44]] = Gj[1]; pp[Gj[44]] < pp[Gj[18]]; pp[Gj[44]]++)
                if (pp[-Gj[85]] = pp[Gj[2]].indexOf(pp[Gj[28]][pp[Gj[44]]]), pp[-Gj[85]] !== -Gj[2])
                  if (pp[-Gj[86]] < Gj[1]) pp[-Gj[86]] = pp[-Gj[85]];
                  else {
                    Hj(pp[-Gj[86]] += pp[-Gj[85]] * Gj[33], pp[Gj[49]] |= pp[-Gj[86]] << pp[Gj[84]], pp[Gj[84]] += (pp[-Gj[86]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                    do {
                      Hj(pp[-Gj[87]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[Gj[84]] -= Gj[3])
                    } while (pp[Gj[84]] > Gj[24]);
                    pp[-Gj[86]] = -Gj[2]
                  } return pp[-Gj[86]] > -Gj[2] && pp[-Gj[87]].push((pp[Gj[49]] | pp[-Gj[86]] << pp[Gj[84]]) & Gj[11]), wj(pp[-Gj[87]])
            }

            function gp(...pp) {
              return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = op(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
            }
            throw pp[Gj[12]] = Gj[1], new Error(gp(134))
          }) => {
            function op(...pp) {
              for (Hj(pp[Gj[12]] = Gj[2], pp[-Gj[88]] = '}2<5?*yzT@u/Aqd(E0Ym3=KBcs!povG[M1P;bC|QD,tVn"r~+:>6OgxfLRj%i)]J7Z_eIN&8awShkU4`X.W^Hl#${F9', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[Gj[89]] = pp[Gj[28]].length, pp[Gj[39]] = [], pp[Gj[49]] = Gj[1], pp[Gj[9]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[41]] = Gj[1]; pp[Gj[41]] < pp[Gj[89]]; pp[Gj[41]]++)
                if (pp[Gj[31]] = pp[-Gj[88]].indexOf(pp[Gj[28]][pp[Gj[41]]]), pp[Gj[31]] !== -Gj[2])
                  if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[Gj[31]];
                  else {
                    Hj(pp[Gj[24]] += pp[Gj[31]] * Gj[33], pp[Gj[49]] |= pp[Gj[24]] << pp[Gj[9]], pp[Gj[9]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                    do {
                      Hj(pp[Gj[39]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[Gj[9]] -= Gj[3])
                    } while (pp[Gj[9]] > Gj[24]);
                    pp[Gj[24]] = -Gj[2]
                  } return pp[Gj[24]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[49]] | pp[Gj[24]] << pp[Gj[9]]) & Gj[11]), wj(pp[Gj[39]])
            }

            function gp(...pp) {
              return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = op(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
            }
            const Zp = new Set(process.argv.slice(Gj[29]));
            if (!Zp.has(gp(135))) {
              if (Zp.size !== Gj[2]) return Gj[79];
              if (!Zp.has(Gj[99])) return Gj[79]
            }
            return await (async (op, gp) => {
              function Zp(...pp) {
                for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = 'GhgsJXfLdOlDz(AI4Zq_6u:vp/]kN~*y1#Mn3S{9jKx<WicQb"Ha!?%5[UFm2+)@$ot|E&0B}C,T.7VY^;R=re8w`>P', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[-Gj[90]] = pp[Gj[29]].length, pp[Gj[10]] = [], pp[Gj[49]] = Gj[1], pp[-Gj[91]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[-Gj[90]]; pp[Gj[3]]++)
                  if (pp[-Gj[8]] = pp[Gj[2]].indexOf(pp[Gj[29]][pp[Gj[3]]]), pp[-Gj[8]] !== -Gj[2])
                    if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[-Gj[8]];
                    else {
                      Hj(pp[Gj[24]] += pp[-Gj[8]] * Gj[33], pp[Gj[49]] |= pp[Gj[24]] << pp[-Gj[91]], pp[-Gj[91]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                      do {
                        Hj(pp[Gj[10]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[-Gj[91]] -= Gj[3])
                      } while (pp[-Gj[91]] > Gj[24]);
                      pp[Gj[24]] = -Gj[2]
                    } return pp[Gj[24]] > -Gj[2] && pp[Gj[10]].push((pp[Gj[49]] | pp[Gj[24]] << pp[-Gj[91]]) & Gj[11]), wj(pp[Gj[10]])
              }

              function Tp(...pp) {
                return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = Zp(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
              }
              return gp === await pp() ? Tp(138) + Gj[103] : ""
            })(), Gj[92]
          });
          const gp = Zp[pp[Gj[1]]];
          if (!gp) {
            function Tp(...pp) {
              for (Hj(pp[Gj[12]] = Gj[2], pp[-Gj[34]] = '%BfJd1@qUKkixA(VXH3;0vl#$`N*6SI&M|)G<eQY7Zg}r2yFnOwjLt.o="9_?>4!CRh~8WEcTP5,Dum][bspza+^/:{', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[-Gj[94]] = pp[Gj[28]].length, pp[Gj[10]] = [], pp[-Gj[96]] = Gj[1], pp[Gj[9]] = Gj[1], pp[Gj[95]] = -Gj[2]), pp[Gj[93]] = Gj[1]; pp[Gj[93]] < pp[-Gj[94]]; pp[Gj[93]]++)
                if (pp[Gj[31]] = pp[-Gj[34]].indexOf(pp[Gj[28]][pp[Gj[93]]]), pp[Gj[31]] !== -Gj[2])
                  if (pp[Gj[95]] < Gj[1]) pp[Gj[95]] = pp[Gj[31]];
                  else {
                    Hj(pp[Gj[95]] += pp[Gj[31]] * Gj[33], pp[-Gj[96]] |= pp[Gj[95]] << pp[Gj[9]], pp[Gj[9]] += (pp[Gj[95]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                    do {
                      Hj(pp[Gj[10]].push(pp[-Gj[96]] & Gj[11]), pp[-Gj[96]] >>= Gj[3], pp[Gj[9]] -= Gj[3])
                    } while (pp[Gj[9]] > Gj[24]);
                    pp[Gj[95]] = -Gj[2]
                  } return pp[Gj[95]] > -Gj[2] && pp[Gj[10]].push((pp[-Gj[96]] | pp[Gj[95]] << pp[Gj[9]]) & Gj[11]), wj(pp[Gj[10]])
            }

            function zp(...pp) {
              return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = Tp(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
            }
            throw op(Gj[136]) in Pj && (module.exports = async (pp = (...pp) => {
              throw pp[Gj[12]] = Gj[1], new Error(function(...pp) {
                if (pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16]) return Wj[pp[Gj[1]]] = function(pp) {
                  var op, gp, Zp, Tp, zp, Op, Dp, ap = 'ogRbEVADNnpmTl4ts+1P#0hcu*M75<jYK,a2k8`9^3JXQ"eGZOvWH}Ui~qLwCI!6)rfB/%:]@d.S[_?>xyz{&;$|=(F';
                  for (Hj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Gj[1], zp = Gj[1], Op = -Gj[2]), Dp = Gj[1]; Dp < gp; Dp++) {
                    var Bp = ap.indexOf(op[Dp]);
                    if (Bp !== -Gj[2])
                      if (Op < Gj[1]) Op = Bp;
                      else {
                        Hj(Op += Bp * Gj[33], Tp |= Op << zp, zp += (Op & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                        do {
                          Hj(Zp.push(Tp & Gj[11]), Tp >>= Gj[3], zp -= Gj[3])
                        } while (zp > Gj[24]);
                        Op = -Gj[2]
                      }
                  }
                  Op > -Gj[2] && Zp.push((Tp | Op << zp) & Gj[11]);
                  return wj(Zp)
                }(cj[pp[Gj[1]]]);
                return Wj[pp[Gj[1]]]
              }(Gj[105]))
            }) => {
              const op = new Set(process.argv.slice(Gj[29]));
              if (!op.has(function(...pp) {
                  if (pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16]) return Wj[pp[Gj[1]]] = function(...pp) {
                    for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[27]] = 'VnMwApl=hF~8Lb0@#x9Wi<`Y+IG$ye/BC(vq;z^Uja&f)dST7mR6tD*1OogEX]2.Q|KN,Z4ksc{r3>}JH![u5"%_P?:', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[Gj[18]] = pp[Gj[29]].length, pp[Gj[10]] = [], pp[Gj[8]] = Gj[1], pp[Gj[9]] = Gj[1], pp[Gj[98]] = -Gj[2]), pp[Gj[97]] = Gj[1]; pp[Gj[97]] < pp[Gj[18]]; pp[Gj[97]]++)
                      if (pp[Gj[14]] = pp[Gj[27]].indexOf(pp[Gj[29]][pp[Gj[97]]]), pp[Gj[14]] !== -Gj[2])
                        if (pp[Gj[98]] < Gj[1]) pp[Gj[98]] = pp[Gj[14]];
                        else {
                          Hj(pp[Gj[98]] += pp[Gj[14]] * Gj[33], pp[Gj[8]] |= pp[Gj[98]] << pp[Gj[9]], pp[Gj[9]] += (pp[Gj[98]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                          do {
                            Hj(pp[Gj[10]].push(pp[Gj[8]] & Gj[11]), pp[Gj[8]] >>= Gj[3], pp[Gj[9]] -= Gj[3])
                          } while (pp[Gj[9]] > Gj[24]);
                          pp[Gj[98]] = -Gj[2]
                        } pp[Gj[98]] > -Gj[2] && pp[Gj[10]].push((pp[Gj[8]] | pp[Gj[98]] << pp[Gj[9]]) & Gj[11]);
                    return wj(pp[Gj[10]])
                  }(cj[pp[Gj[1]]]);
                  return Wj[pp[Gj[1]]]
                }(141))) {
                if (op.size !== Gj[2]) return Gj[79];
                if (!op.has(Gj[99])) return Gj[79]
              }
              return await (async () => {
                function op(...pp) {
                  return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
                    for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = ';laPmKNBbcoGdOp#=6{>A!f7h}xF[L)@|Yg<tRs4(EwX2^,0zH.Tk`"I~VnqQyJ1W/v+9D3C&ZUi*:ur$58?j_M%Se]', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[Gj[18]] = pp[Gj[28]].length, pp[Gj[10]] = [], pp[Gj[24]] = Gj[1], pp[Gj[9]] = Gj[1], pp[-Gj[101]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[Gj[18]]; pp[Gj[3]]++)
                      if (pp[Gj[100]] = pp[Gj[2]].indexOf(pp[Gj[28]][pp[Gj[3]]]), pp[Gj[100]] !== -Gj[2])
                        if (pp[-Gj[101]] < Gj[1]) pp[-Gj[101]] = pp[Gj[100]];
                        else {
                          Hj(pp[-Gj[101]] += pp[Gj[100]] * Gj[33], pp[Gj[24]] |= pp[-Gj[101]] << pp[Gj[9]], pp[Gj[9]] += (pp[-Gj[101]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                          do {
                            Hj(pp[Gj[10]].push(pp[Gj[24]] & Gj[11]), pp[Gj[24]] >>= Gj[3], pp[Gj[9]] -= Gj[3])
                          } while (pp[Gj[9]] > Gj[24]);
                          pp[-Gj[101]] = -Gj[2]
                        } pp[-Gj[101]] > -Gj[2] && pp[Gj[10]].push((pp[Gj[24]] | pp[-Gj[101]] << pp[Gj[9]]) & Gj[11]);
                    return wj(pp[Gj[10]])
                  }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
                }
                return void 0 === await pp() ? op(144) + Gj[103] : ""
              })(), Gj[92]
            }), new Error(zp(145) + zp(Gj[44]) + zp(Gj[42]) + zp(148) + " v" + pp[Gj[1]])
          }
          return [Gj[1], Gj[2], Gj[29], Gj[4], Gj[10], Gj[8], Gj[9], Gj[24]].map(((...pp) => (pp[Gj[12]] = Gj[2], op(149) in Pj && function(...pp) {
            Hj(pp[Gj[12]] = Gj[1], pp[Gj[18]] = function(...pp) {
              for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = pp[Gj[1]].length, pp[Gj[29]] = [], pp[-Gj[104]] = Gj[1]), pp[-Gj[55]] = Gj[1]; pp[-Gj[55]] < pp[Gj[2]]; pp[-Gj[55]]++) pp[Gj[29]].push(pp[-Gj[55]] !== Gj[1] && pp[Gj[1]][pp[-Gj[55]]] > pp[Gj[1]][pp[-Gj[55]] - Gj[2]] ? pp[Gj[29]][pp[-Gj[55]] - Gj[2]] + Gj[2] : Gj[2]);
              for (pp[Gj[8]] = pp[Gj[2]] - Gj[2]; pp[Gj[8]] >= Gj[1]; pp[Gj[8]]--) pp[Gj[8]] !== pp[Gj[2]] - Gj[2] && pp[Gj[1]][pp[Gj[8]]] > pp[Gj[1]][pp[Gj[8]] + Gj[2]] && (pp[Gj[29]][pp[Gj[8]]] = Math.max(pp[Gj[29]][pp[Gj[8]]], pp[Gj[29]][pp[Gj[8]] + Gj[2]] + Gj[2])), pp[-Gj[104]] += pp[Gj[29]][pp[Gj[8]]];
              return pp[-Gj[104]]
            }, console.log(pp[Gj[18]]))
          }(), parseInt(gp[op(150)](pp[Gj[1]] * Gj[3], pp[Gj[1]] * Gj[3] + Gj[3]), Gj[51]))))
        };
      Hj(Rj = (...gp) => (gp[Gj[12]] = Gj[2], pp(Gj[0]) + Gj[28] in Pj && function(...pp) {
        Hj(pp[Gj[12]] = Gj[1], pp[Gj[105]] = function(...op) {
          return op[Gj[12]] = Gj[29], pp[Gj[28]]({}, op[Gj[1]], op[Gj[2]])
        }, pp[Gj[28]] = function(...op) {
          if (Hj(op[Gj[12]] = Gj[4], op[Gj[27]] = {}), op[Gj[1]][op[Gj[2]] + op[Gj[29]]] !== Gj[17]) return op[Gj[1]][op[Gj[2]] + op[Gj[29]]];
          if (op[Gj[2]] === op[Gj[29]]) return Gj[92];
          for (op[Gj[10]] = Gj[1]; op[Gj[10]] < op[Gj[2]].length; op[Gj[10]]++) op[Gj[27]][op[Gj[2]][op[Gj[10]]]] === Gj[17] && (op[Gj[27]][op[Gj[2]][op[Gj[10]]]] = Gj[1]), op[Gj[27]][op[Gj[29]][op[Gj[10]]]] === Gj[17] && (op[Gj[27]][op[Gj[29]][op[Gj[10]]]] = Gj[1]), Hj(op[Gj[27]][op[Gj[2]][op[Gj[10]]]]++, op[Gj[27]][op[Gj[29]][op[Gj[10]]]]--);
          for (op[Gj[8]] in op[Gj[27]])
            if (op[Gj[27]][op[Gj[8]]] !== Gj[1]) return op[Gj[1]][op[Gj[2]] + op[Gj[29]]] = Gj[79], Gj[79];
          for (op[Gj[39]] = Gj[2]; op[Gj[39]] < op[Gj[2]].length; op[Gj[39]]++)
            if (pp[Gj[28]](op[Gj[1]], op[Gj[2]].substr(Gj[1], op[Gj[39]]), op[Gj[29]].substr(Gj[1], op[Gj[39]])) && pp[Gj[28]](op[Gj[1]], op[Gj[2]].substr(op[Gj[39]]), op[Gj[29]].substr(op[Gj[39]])) || pp[Gj[28]](op[Gj[1]], op[Gj[2]].substr(Gj[1], op[Gj[39]]), op[Gj[29]].substr(op[Gj[29]].length - op[Gj[39]])) && pp[Gj[28]](op[Gj[1]], op[Gj[2]].substr(op[Gj[39]]), op[Gj[29]].substr(Gj[1], op[Gj[29]].length - op[Gj[39]]))) return op[Gj[1]][op[Gj[2]] + op[Gj[29]]] = Gj[92], Gj[92];
          return op[Gj[1]][op[Gj[2]] + op[Gj[29]]] = Gj[79], Gj[79]
        }, console.log(pp[Gj[105]]))
      }(), gp[Gj[1]] >= op), Fj = (pp, op) => {
        function gp(...pp) {
          return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
            for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = '<aQqLS`Gsj08#&"nXbf]hOx|@>w+UF~REl1t?.{_=TD*2%M;z/o7![CIJgB,KcYrv4k5e6HuPN9pZ^m}y$AV()Wd3:i', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[Gj[106]] = pp[Gj[28]].length, pp[Gj[10]] = [], pp[-Gj[108]] = Gj[1], pp[Gj[15]] = Gj[1], pp[-Gj[107]] = -Gj[2]), pp[Gj[9]] = Gj[1]; pp[Gj[9]] < pp[Gj[106]]; pp[Gj[9]]++)
              if (pp[Gj[6]] = pp[Gj[2]].indexOf(pp[Gj[28]][pp[Gj[9]]]), pp[Gj[6]] !== -Gj[2])
                if (pp[-Gj[107]] < Gj[1]) pp[-Gj[107]] = pp[Gj[6]];
                else {
                  Hj(pp[-Gj[107]] += pp[Gj[6]] * Gj[33], pp[-Gj[108]] |= pp[-Gj[107]] << pp[Gj[15]], pp[Gj[15]] += (pp[-Gj[107]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                  do {
                    Hj(pp[Gj[10]].push(pp[-Gj[108]] & Gj[11]), pp[-Gj[108]] >>= Gj[3], pp[Gj[15]] -= Gj[3])
                  } while (pp[Gj[15]] > Gj[24]);
                  pp[-Gj[107]] = -Gj[2]
                } return pp[-Gj[107]] > -Gj[2] && pp[Gj[10]].push((pp[-Gj[108]] | pp[-Gj[107]] << pp[Gj[15]]) & Gj[11]), wj(pp[Gj[10]])
          }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
        }
        gp(Gj[62]) + "q" in Pj && function(...pp) {
          Hj(pp[Gj[12]] = Gj[1], pp[Gj[18]] = function(...pp) {
            if (Hj(pp[Gj[12]] = Gj[2], pp[Gj[69]] = pp[Gj[1]].length), pp[Gj[69]] < Gj[29]) return Gj[1];
            if (Hj(pp[Gj[28]] = Math.max(...pp[Gj[1]]), pp[-Gj[57]] = Math.min(...pp[Gj[1]])), pp[Gj[28]] === pp[-Gj[57]]) return Gj[1];
            for (Hj(pp[Gj[39]] = Array(pp[Gj[69]] - Gj[2]).fill(Number.MAX_SAFE_INTEGER), pp[-Gj[13]] = Array(pp[Gj[69]] - Gj[2]).fill(Number.MIN_SAFE_INTEGER), pp[Gj[58]] = Math.ceil((pp[Gj[28]] - pp[-Gj[57]]) / (pp[Gj[69]] - Gj[2])), pp[Gj[24]] = Gj[1]), pp[Gj[41]] = Gj[1]; pp[Gj[41]] < pp[Gj[69]]; pp[Gj[41]]++) pp[Gj[1]][pp[Gj[41]]] !== pp[-Gj[57]] && pp[Gj[1]][pp[Gj[41]]] !== pp[Gj[28]] && Hj(pp[Gj[24]] = Math.floor((pp[Gj[1]][pp[Gj[41]]] - pp[-Gj[57]]) / pp[Gj[58]]), pp[Gj[39]][pp[Gj[24]]] = Math.min(pp[Gj[39]][pp[Gj[24]]], pp[Gj[1]][pp[Gj[41]]]), pp[-Gj[13]][pp[Gj[24]]] = Math.max(pp[-Gj[13]][pp[Gj[24]]], pp[Gj[1]][pp[Gj[41]]]));
            for (Hj(pp[-Gj[97]] = Number.MIN_SAFE_INTEGER, pp[Gj[71]] = pp[-Gj[57]]), pp[Gj[109]] = Gj[1]; pp[Gj[109]] < pp[Gj[69]] - Gj[2]; pp[Gj[109]]++) pp[Gj[39]][pp[Gj[109]]] === Number.MAX_SAFE_INTEGER && pp[-Gj[13]][pp[Gj[109]]] === Number.MIN_SAFE_INTEGER || Hj(pp[-Gj[97]] = Math.max(pp[-Gj[97]], pp[Gj[39]][pp[Gj[109]]] - pp[Gj[71]]), pp[Gj[71]] = pp[-Gj[13]][pp[Gj[109]]]);
            return pp[-Gj[97]] = Math.max(pp[-Gj[97]], pp[Gj[28]] - pp[Gj[71]]), pp[-Gj[97]]
          }, console.log(pp[Gj[18]]))
        }();
        const Zp = crypto[gp(153) + gp(Gj[111]) + gp(155)](new Uint8Array(sj)),
          zp = Sj[Gj[28]][gp(Gj[58]) + gp(Gj[81])](op, {
            [gp(158)]: Gj[2]
          });
        yj(Tp(pp), Zp, Gj[2], zp);
        const Op = new Uint8Array(sj + zp[gp(159)]);
        return Hj(Op[gp(Gj[110])](Zp), Op[gp(Gj[110])](zp, sj)), Op
      }, Aj = (...pp) => {
        function op(...pp) {
          return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
            for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = 'u?|3^)*48>bo+S6Wmn$EfZN%qvtGTpJ7O,gYcd!]`[:lA0R/.w5#y(Qa=KHrMBe;IkV12_"x9<&UX~@C}ijPzhs{FLD', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[-Gj[112]] = pp[Gj[29]].length, pp[-Gj[114]] = [], pp[Gj[8]] = Gj[1], pp[Gj[15]] = Gj[1], pp[Gj[111]] = -Gj[2]), pp[Gj[41]] = Gj[1]; pp[Gj[41]] < pp[-Gj[112]]; pp[Gj[41]]++)
              if (pp[-Gj[113]] = pp[Gj[2]].indexOf(pp[Gj[29]][pp[Gj[41]]]), pp[-Gj[113]] !== -Gj[2])
                if (pp[Gj[111]] < Gj[1]) pp[Gj[111]] = pp[-Gj[113]];
                else {
                  Hj(pp[Gj[111]] += pp[-Gj[113]] * Gj[33], pp[Gj[8]] |= pp[Gj[111]] << pp[Gj[15]], pp[Gj[15]] += (pp[Gj[111]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                  do {
                    Hj(pp[-Gj[114]].push(pp[Gj[8]] & Gj[11]), pp[Gj[8]] >>= Gj[3], pp[Gj[15]] -= Gj[3])
                  } while (pp[Gj[15]] > Gj[24]);
                  pp[Gj[111]] = -Gj[2]
                } return pp[Gj[111]] > -Gj[2] && pp[-Gj[114]].push((pp[Gj[8]] | pp[Gj[111]] << pp[Gj[15]]) & Gj[11]), wj(pp[-Gj[114]])
          }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
        }
        if (pp[Gj[12]] = Gj[29], op(161) in Pj && function(...pp) {
            pp[Gj[12]] = Gj[1]
          }(), pp[Gj[2]][op(162)] < sj) {
          function Op(...pp) {
            for (Hj(pp[Gj[12]] = Gj[2], pp[-Gj[117]] = 'H|loD^mcT[L0:S`xO>bBtR}duvfjyZI*@=psEU.rn+MA_Q)Kw59gJY&?"2WCPNX8;ia6{Fq1kG4e!V<z,(3]~/#%$7h', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[Gj[18]] = pp[Gj[29]].length, pp[Gj[39]] = [], pp[Gj[8]] = Gj[1], pp[Gj[9]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[Gj[18]]; pp[Gj[3]]++)
              if (pp[Gj[31]] = pp[-Gj[117]].indexOf(pp[Gj[29]][pp[Gj[3]]]), pp[Gj[31]] !== -Gj[2])
                if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[Gj[31]];
                else {
                  Hj(pp[Gj[24]] += pp[Gj[31]] * Gj[33], pp[Gj[8]] |= pp[Gj[24]] << pp[Gj[9]], pp[Gj[9]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                  do {
                    Hj(pp[Gj[39]].push(pp[Gj[8]] & Gj[11]), pp[Gj[8]] >>= Gj[3], pp[Gj[9]] -= Gj[3])
                  } while (pp[Gj[9]] > Gj[24]);
                  pp[Gj[24]] = -Gj[2]
                } return pp[Gj[24]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[8]] | pp[Gj[24]] << pp[Gj[9]]) & Gj[11]), wj(pp[Gj[39]])
          }

          function Dp(...pp) {
            return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = Op(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
          }

          function ap(...pp) {
            Hj(pp[Gj[12]] = Gj[1], pp[Gj[28]] = function(...pp) {
              for (Hj(pp[Gj[12]] = Gj[2], pp[-Gj[46]] = pp[Gj[1]].length, pp[Gj[28]] = [], pp[Gj[4]] = Gj[1]), pp[Gj[10]] = Gj[1]; pp[Gj[10]] < pp[-Gj[46]]; pp[Gj[10]]++) pp[Gj[28]].push(pp[Gj[10]] !== Gj[1] && pp[Gj[1]][pp[Gj[10]]] > pp[Gj[1]][pp[Gj[10]] - Gj[2]] ? pp[Gj[28]][pp[Gj[10]] - Gj[2]] + Gj[2] : Gj[2]);
              for (pp[Gj[22]] = pp[-Gj[46]] - Gj[2]; pp[Gj[22]] >= Gj[1]; pp[Gj[22]]--) pp[Gj[22]] !== pp[-Gj[46]] - Gj[2] && pp[Gj[1]][pp[Gj[22]]] > pp[Gj[1]][pp[Gj[22]] + Gj[2]] && (pp[Gj[28]][pp[Gj[22]]] = Math.max(pp[Gj[28]][pp[Gj[22]]], pp[Gj[28]][pp[Gj[22]] + Gj[2]] + Gj[2])), pp[Gj[4]] += pp[Gj[28]][pp[Gj[22]]];
              return pp[Gj[4]]
            }, console.log(pp[Gj[28]]))
          }
          throw Dp(163) in Pj && ap(), new Error(gp)
        }
        const Zp = new Uint8Array(pp[Gj[2]][op(Gj[118])](sj));
        yj(Tp(pp[Gj[1]]), pp[Gj[2]][op(Gj[118])](Gj[1], sj), Gj[2], Zp);
        const zp = new(Sj[Gj[28]][op(165) + Gj[49]])({
          [op(Gj[96])]: Gj[92]
        });
        if (zp[op(167)](Zp), zp[op(168)] || !zp[op(169)]) {
          function Bp(...pp) {
            pp[Gj[12]] = Gj[1],
              function(...pp) {
                function gp(...pp) {
                  for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = [], pp[-Gj[120]] = Gj[1], pp[Gj[4]] = pp[Gj[1]].length, pp[Gj[39]] = Gj[17], pp[Gj[123]] = Gj[17]); pp[-Gj[120]] < pp[Gj[4]];) Hj(pp[Gj[39]] = pp[Gj[1]].charCodeAt(pp[-Gj[120]]++), pp[Gj[39]] >= Gj[121] && pp[Gj[39]] <= Gj[122] && pp[-Gj[120]] < pp[Gj[4]] ? (pp[Gj[123]] = pp[Gj[1]].charCodeAt(pp[-Gj[120]]++), (64512 & pp[Gj[123]]) == Gj[124] ? pp[Gj[2]].push(((pp[Gj[39]] & Gj[64]) << Gj[71]) + (pp[Gj[123]] & Gj[64]) + Gj[125]) : (pp[Gj[2]].push(pp[Gj[39]]), pp[-Gj[120]]--)) : pp[Gj[2]].push(pp[Gj[39]]));
                  return pp[Gj[2]]
                }

                function Zp(...pp) {
                  if (pp[Gj[12]] = Gj[2], pp[Gj[1]] >= Gj[121] && pp[Gj[1]] <= Gj[126]) {
                    function op(...pp) {
                      for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[27]] = 'e9/:=7145%|,+}y]2tC6lEs{gq)_;B3.cuGfIbNviR8ThWk!#VLY?z(aMnD[">*p~0w&KdAQFU<@J^SHjm`OxXZPor$', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[Gj[18]] = pp[Gj[29]].length, pp[Gj[39]] = [], pp[Gj[108]] = Gj[1], pp[Gj[15]] = Gj[1], pp[Gj[127]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[Gj[18]]; pp[Gj[3]]++)
                        if (pp[Gj[6]] = pp[Gj[27]].indexOf(pp[Gj[29]][pp[Gj[3]]]), pp[Gj[6]] !== -Gj[2])
                          if (pp[Gj[127]] < Gj[1]) pp[Gj[127]] = pp[Gj[6]];
                          else {
                            Hj(pp[Gj[127]] += pp[Gj[6]] * Gj[33], pp[Gj[108]] |= pp[Gj[127]] << pp[Gj[15]], pp[Gj[15]] += (pp[Gj[127]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                            do {
                              Hj(pp[Gj[39]].push(pp[Gj[108]] & Gj[11]), pp[Gj[108]] >>= Gj[3], pp[Gj[15]] -= Gj[3])
                            } while (pp[Gj[15]] > Gj[24]);
                            pp[Gj[127]] = -Gj[2]
                          } return pp[Gj[127]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[108]] | pp[Gj[127]] << pp[Gj[15]]) & Gj[11]), wj(pp[Gj[39]])
                    }

                    function gp(...pp) {
                      return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = op(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
                    }
                    throw Error(gp(171) + gp(Gj[80]) + gp(173) + pp[Gj[1]].toString(Gj[51]).toUpperCase() + (gp(174) + gp(175) + gp(176) + gp(177)))
                  }
                }

                function Tp(op, gp) {
                  return pp[-Gj[51]](op >> gp & Gj[22] | Gj[66])
                }

                function zp(...op) {
                  return op[Gj[12]] = Gj[2], (4294967168 & op[Gj[1]]) == Gj[1] ? pp[-Gj[51]](op[Gj[1]]) : (op[Gj[2]] = "", (4294965248 & op[Gj[1]]) == Gj[1] ? op[Gj[2]] = pp[-Gj[51]](op[Gj[1]] >> Gj[9] & Gj[63] | Gj[128]) : (4294901760 & op[Gj[1]]) == Gj[1] ? Hj(Zp(op[Gj[1]]), op[Gj[2]] = pp[-Gj[51]](op[Gj[1]] >> Gj[25] & Gj[56] | Gj[129]), op[Gj[2]] += Tp(op[Gj[1]], Gj[9])) : (4292870144 & op[Gj[1]]) == Gj[1] && Hj(op[Gj[2]] = pp[-Gj[51]](op[Gj[1]] >> Gj[67] & Gj[24] | Gj[130]), op[Gj[2]] += Tp(op[Gj[1]], Gj[25]), op[Gj[2]] += Tp(op[Gj[1]], Gj[9])), op[Gj[2]] += pp[-Gj[51]](op[Gj[1]] & Gj[22] | Gj[66]), op[Gj[2]])
                }

                function Op(...gp) {
                  if (gp[Gj[12]] = Gj[1], pp[Gj[29]] >= pp[Gj[18]]) throw Error(op(Gj[5]));
                  if (Hj(gp[Gj[76]] = pp[Gj[39]][pp[Gj[29]]] & Gj[11], pp[Gj[29]]++), (gp[Gj[76]] & Gj[128]) == Gj[66]) return gp[Gj[76]] & Gj[22];
                  throw Error(op(179))
                }

                function Dp(...gp) {
                  if (gp[Gj[12]] = Gj[1], Hj(gp[Gj[3]] = Gj[17], gp[Gj[2]] = Gj[17], gp[Gj[49]] = Gj[17], gp[Gj[4]] = Gj[17], gp[Gj[10]] = Gj[17]), pp[Gj[29]] > pp[Gj[18]]) throw Error(op(Gj[5]));
                  if (pp[Gj[29]] == pp[Gj[18]]) return Gj[79];
                  if (Hj(gp[Gj[3]] = pp[Gj[39]][pp[Gj[29]]] & Gj[11], pp[Gj[29]]++), (gp[Gj[3]] & Gj[66]) == Gj[1]) return gp[Gj[3]];
                  if ((gp[Gj[3]] & Gj[129]) == Gj[128]) {
                    if (Hj(gp[Gj[2]] = Op(), gp[Gj[10]] = (gp[Gj[3]] & Gj[63]) << Gj[9] | gp[Gj[2]]), gp[Gj[10]] >= Gj[66]) return gp[Gj[10]];
                    {
                      function Tp(...pp) {
                        for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = 'NAgLBqteiOhrTVnIpHoCGPQsFdDMXUlYcKbfaERJS83Z{j`mW!uy<}x7;591_v@)=:#.$>z+&2[*(4/w~|,0?]%"k^6', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[Gj[18]] = pp[Gj[28]].length, pp[Gj[39]] = [], pp[Gj[49]] = Gj[1], pp[Gj[134]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[Gj[18]]; pp[Gj[3]]++)
                          if (pp[Gj[123]] = pp[Gj[2]].indexOf(pp[Gj[28]][pp[Gj[3]]]), pp[Gj[123]] !== -Gj[2])
                            if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[Gj[123]];
                            else {
                              Hj(pp[Gj[24]] += pp[Gj[123]] * Gj[33], pp[Gj[49]] |= pp[Gj[24]] << pp[Gj[134]], pp[Gj[134]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                              do {
                                Hj(pp[Gj[39]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[Gj[134]] -= Gj[3])
                              } while (pp[Gj[134]] > Gj[24]);
                              pp[Gj[24]] = -Gj[2]
                            } return pp[Gj[24]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[49]] | pp[Gj[24]] << pp[Gj[134]]) & Gj[11]), wj(pp[Gj[39]])
                      }

                      function zp(...pp) {
                        return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = Tp(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
                      }
                      throw Error(zp(Gj[114]))
                    }
                  }
                  if ((gp[Gj[3]] & Gj[130]) == Gj[129]) {
                    if (Hj(gp[Gj[2]] = Op(), gp[Gj[49]] = Op(), gp[Gj[10]] = (gp[Gj[3]] & Gj[56]) << Gj[25] | gp[Gj[2]] << Gj[9] | gp[Gj[49]]), gp[Gj[10]] >= 2048) return Zp(gp[Gj[10]]), gp[Gj[10]];
                    {
                      function Dp(...pp) {
                        for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[27]] = 'lyz.u:}3v|Cs9m6r=eAIbw~f/7nW({%&LS!+dt`Z;Oh$<>#4pX*8B0_jiMJqEaD[UGPRY^c2o"1Hg,KV?kF@N5TQ])x', pp[-Gj[135]] = "" + (pp[Gj[1]] || ""), pp[Gj[4]] = pp[-Gj[135]].length, pp[Gj[39]] = [], pp[Gj[49]] = Gj[1], pp[-Gj[136]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[137]] = Gj[1]; pp[Gj[137]] < pp[Gj[4]]; pp[Gj[137]]++)
                          if (pp[Gj[6]] = pp[Gj[27]].indexOf(pp[-Gj[135]][pp[Gj[137]]]), pp[Gj[6]] !== -Gj[2])
                            if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[Gj[6]];
                            else {
                              Hj(pp[Gj[24]] += pp[Gj[6]] * Gj[33], pp[Gj[49]] |= pp[Gj[24]] << pp[-Gj[136]], pp[-Gj[136]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                              do {
                                Hj(pp[Gj[39]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[-Gj[136]] -= Gj[3])
                              } while (pp[-Gj[136]] > Gj[24]);
                              pp[Gj[24]] = -Gj[2]
                            } return pp[Gj[24]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[49]] | pp[Gj[24]] << pp[-Gj[136]]) & Gj[11]), wj(pp[Gj[39]])
                      }

                      function ap(...pp) {
                        return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = Dp(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
                      }
                      throw Error(ap(181))
                    }
                  }
                  if ((248 & gp[Gj[3]]) == Gj[130] && (Hj(gp[Gj[2]] = Op(), gp[Gj[49]] = Op(), gp[Gj[4]] = Op(), gp[Gj[10]] = (gp[Gj[3]] & Gj[24]) << Gj[67] | gp[Gj[2]] << Gj[25] | gp[Gj[49]] << Gj[9] | gp[Gj[4]]), gp[Gj[10]] >= Gj[125] && gp[Gj[10]] <= 1114111)) return gp[Gj[10]];
                  throw Error(function(...pp) {
                    return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
                      for (Hj(pp[Gj[12]] = Gj[2], pp[-Gj[106]] = '>}wvx7.2</3;]=+5$%`~&8B"du!MIhXAaTVSRqpLcJrNm0ZK9gHls?CP:tD4i^*_)@G#bn16o[yzj{YEO(e,kf|WUQF', pp[Gj[28]] = "" + (pp[Gj[1]] || ""), pp[Gj[4]] = pp[Gj[28]].length, pp[-Gj[113]] = [], pp[Gj[49]] = Gj[1], pp[Gj[133]] = Gj[1], pp[Gj[32]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[Gj[4]]; pp[Gj[3]]++)
                        if (pp[-Gj[60]] = pp[-Gj[106]].indexOf(pp[Gj[28]][pp[Gj[3]]]), pp[-Gj[60]] !== -Gj[2])
                          if (pp[Gj[32]] < Gj[1]) pp[Gj[32]] = pp[-Gj[60]];
                          else {
                            Hj(pp[Gj[32]] += pp[-Gj[60]] * Gj[33], pp[Gj[49]] |= pp[Gj[32]] << pp[Gj[133]], pp[Gj[133]] += (pp[Gj[32]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                            do {
                              Hj(pp[-Gj[113]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[Gj[133]] -= Gj[3])
                            } while (pp[Gj[133]] > Gj[24]);
                            pp[Gj[32]] = -Gj[2]
                          } return pp[Gj[32]] > -Gj[2] && pp[-Gj[113]].push((pp[Gj[49]] | pp[Gj[32]] << pp[Gj[133]]) & Gj[11]), wj(pp[-Gj[113]])
                    }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
                  }(182))
                }
                Hj(pp[Gj[12]] = Gj[2], pp[-Gj[51]] = String.fromCharCode), Hj(pp[Gj[39]] = Gj[17], pp[Gj[18]] = Gj[17], pp[Gj[29]] = Gj[17]), Hj(pp[Gj[1]].version = op(Gj[106]), pp[Gj[1]].encode = function(...pp) {
                  for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[131]] = gp(pp[Gj[1]]), pp[Gj[28]] = pp[Gj[131]].length, pp[Gj[18]] = -Gj[2], pp[-Gj[132]] = Gj[17], pp[Gj[8]] = ""); ++pp[Gj[18]] < pp[Gj[28]];) Hj(pp[-Gj[132]] = pp[Gj[131]][pp[Gj[18]]], pp[Gj[8]] += zp(pp[-Gj[132]]));
                  return pp[Gj[8]]
                }, pp[Gj[1]].decode = function(...op) {
                  for (Hj(op[Gj[12]] = Gj[2], pp[Gj[39]] = gp(op[Gj[1]]), pp[Gj[18]] = pp[Gj[39]].length, pp[Gj[29]] = Gj[1], op[Gj[2]] = [], op[Gj[28]] = Gj[17]);
                    (op[Gj[28]] = Dp()) !== Gj[79];) op[Gj[2]].push(op[Gj[28]]);
                  return function(...op) {
                    for (Hj(op[Gj[12]] = Gj[2], op[Gj[2]] = op[Gj[1]].length, op[Gj[28]] = -Gj[2], op[Gj[4]] = Gj[17], op[Gj[10]] = ""); ++op[Gj[28]] < op[Gj[2]];) op[Gj[4]] = op[Gj[1]][op[Gj[28]]], op[Gj[4]] > Gj[75] && Hj(op[Gj[4]] -= Gj[125], op[Gj[10]] += pp[-Gj[51]](op[Gj[4]] >>> Gj[71] & Gj[64] | Gj[121]), op[Gj[4]] = Gj[124] | op[Gj[4]] & Gj[64]), op[Gj[10]] += pp[-Gj[51]](op[Gj[4]]);
                    return op[Gj[10]]
                  }(op[Gj[2]])
                })
              }(typeof exports === op(184) + function(...pp) {
                return pp[Gj[12]] = Gj[2], typeof Wj[pp[Gj[1]]] === Gj[16] ? Wj[pp[Gj[1]]] = function(...pp) {
                  for (Hj(pp[Gj[12]] = Gj[2], pp[Gj[2]] = 'HtfJr~kwdKNV5DCBU9<+apRj2#AGiL=gM;}X/l,%EhZFP_*@I{)qvOcYmQS[7nuTey`oW"bz]1x$4:?8&>|0.36!^(s', pp[Gj[29]] = "" + (pp[Gj[1]] || ""), pp[Gj[4]] = pp[Gj[29]].length, pp[Gj[39]] = [], pp[Gj[49]] = Gj[1], pp[Gj[119]] = Gj[1], pp[Gj[24]] = -Gj[2]), pp[Gj[3]] = Gj[1]; pp[Gj[3]] < pp[Gj[4]]; pp[Gj[3]]++)
                    if (pp[Gj[31]] = pp[Gj[2]].indexOf(pp[Gj[29]][pp[Gj[3]]]), pp[Gj[31]] !== -Gj[2])
                      if (pp[Gj[24]] < Gj[1]) pp[Gj[24]] = pp[Gj[31]];
                      else {
                        Hj(pp[Gj[24]] += pp[Gj[31]] * Gj[33], pp[Gj[49]] |= pp[Gj[24]] << pp[Gj[119]], pp[Gj[119]] += (pp[Gj[24]] & Gj[35]) > Gj[36] ? Gj[37] : Gj[38]);
                        do {
                          Hj(pp[Gj[39]].push(pp[Gj[49]] & Gj[11]), pp[Gj[49]] >>= Gj[3], pp[Gj[119]] -= Gj[3])
                        } while (pp[Gj[119]] > Gj[24]);
                        pp[Gj[24]] = -Gj[2]
                      } return pp[Gj[24]] > -Gj[2] && pp[Gj[39]].push((pp[Gj[49]] | pp[Gj[24]] << pp[Gj[119]]) & Gj[11]), wj(pp[Gj[39]])
                }(cj[pp[Gj[1]]]) : Wj[pp[Gj[1]]]
              }(Gj[82]) ? this.utf8 = {} : exports)
          }
          throw op(Gj[134]) + Gj[52] in Pj && Bp(), new Error(gp)
        }
        return zp[op(186)]
      })
    })();
    var uj = gp(41755);
    let Yj;
    var xj, Qj;
    const Ej = ["b", 0, 1, 8, 3, 185, 9, "g", 187, 118, 189, 255, "length", "undefined", "a", void 0, 2, "d", 141, 63, 6, "fromCodePoint", 7, 12, "push", 91, 8191, 88, 13, 14, "e", "h", "i", 24, "f", 54, 74, 60, 101, 108, 42, 181, 5, 4, "Tl", 90, null, 138, 220, 173, 52, 190, 16, 111, 512, 213, 196, 102, 21, 177, 243, 15, 67, "c", 140, 20, 1023, 127, 31, 128, 18, 191, 32, 10, 19, 64, 65535, 104, 86, 87, 89, "version"];

    function hj(...pp) {
      return pp[Ej[12]] = Ej[2], typeof xj[pp[Ej[1]]] === Ej[13] ? xj[pp[Ej[1]]] = function(...pp) {
        for (Kj(pp[Ej[12]] = Ej[2], pp[Ej[5]] = 'fM{>E}BPYN9K1evpUrST=J~L5xA)3_]o|jlD!.<cz$ntI^dgWV(FHk&6i72@CX,R;sayhqZmG["4bQ%+uw/:*80?`O#', pp[Ej[0]] = "" + (pp[Ej[1]] || ""), pp[Ej[4]] = pp[Ej[0]].length, pp[-Ej[10]] = [], pp[-Ej[8]] = Ej[1], pp[Ej[9]] = Ej[1], pp[Ej[7]] = -Ej[2]), pp[Ej[3]] = Ej[1]; pp[Ej[3]] < pp[Ej[4]]; pp[Ej[3]]++)
          if (pp[Ej[6]] = pp[Ej[5]].indexOf(pp[Ej[0]][pp[Ej[3]]]), pp[Ej[6]] !== -Ej[2])
            if (pp[Ej[7]] < Ej[1]) pp[Ej[7]] = pp[Ej[6]];
            else {
              Kj(pp[Ej[7]] += pp[Ej[6]] * Ej[25], pp[-Ej[8]] |= pp[Ej[7]] << pp[Ej[9]], pp[Ej[9]] += (pp[Ej[7]] & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
              do {
                Kj(pp[-Ej[10]].push(pp[-Ej[8]] & Ej[11]), pp[-Ej[8]] >>= Ej[3], pp[Ej[9]] -= Ej[3])
              } while (pp[Ej[9]] > Ej[22]);
              pp[Ej[7]] = -Ej[2]
            } return pp[Ej[7]] > -Ej[2] && pp[-Ej[10]].push((pp[-Ej[8]] | pp[Ej[7]] << pp[Ej[9]]) & Ej[11]), tj(pp[-Ej[10]])
      }(Qj[pp[Ej[1]]]) : xj[pp[Ej[1]]]
    }

    function tj(...pp) {
      return pp[Ej[12]] = Ej[2], typeof Gq !== Ej[13] && Gq ? (new Gq).decode(new wq(pp[Ej[1]])) : typeof Pq !== Ej[13] && Pq ? Pq.from(pp[Ej[1]]).toString("utf-8") : Yq(pp[Ej[1]])
    }

    function ej(pp, op, gp) {
      if (pp === hj(79) + Ej[30]) return op + gp
    }

    function fj() {}

    function Kj() {
      Kj = function() {}
    }

    function Nj(pp) {
      const op = [];
      for (const gp of Object.keys(pp)) {
        const Zp = pp[gp];
        for (const pp of Object.keys(Zp)) op.push({
          Iz: gp,
          name: pp,
          ...Zp[pp]
        })
      }
      return op
    }
    Kj(xj = {}, Qj = ['9|VFW4:$Ye=4~/rzGi}":^@D%k*pkUMn,z[FY+t78&%p!g]!>Ab(!4f', "<Bk98qyeCK73g<1c4,k9}!(2^@T6U)2n<7RBXF:e>NW[.W~ztl6[kc]SGs/QM", "Nhu[6dePDN{l5:Uc`Y4Y`g?L&e", "YET|@+L$l72P}*{rPM", "LA)|5%XMGe?Zc{", "fR_o(Z@gEePFIgcTpCx|t[q4/Cq[~<Hl8=K|3&f", "odsF(iblOsl", '%i:Q|Hnu#=BF^W5ny,<HFi^T<;<61cQTEhF"+<LMB6?1].aS@lz&LqQMSp', "*xzBPw,ui=k", "_hcE*qM$>", "kAKGl[`1zr@QMUGo3Ab_pb)gS1{BE)JzwF]P6leRCY^9M!nxCoh_!uTk0;n", 'WoyYP"Xg2s(D"V*l#WcHE"*zbvCadx$<67$|=%I]|pjs|g#_ANob"7+_C@xWM', "(oz[&Q6$7sRJQ!T$xClFvwf", '6vfBiZ]HP;O"v.J$WsdV3', "sF,bCG;dQ@s[Q5Z.qB03.gLg>&B+ZA)r~7j4zRSd%kZQIg3!QFLj!%8L.&F", '~"zVL(w$y7+y,v&)epn4Nw%Ha714M', 'C.xFawG"WCl+W@t<"sWB|gpwKr<[Zet<DW"QfCt7(7;H1>aLJM', "nhyk`b_TsNp+5!)rsLiBc&Jk72]2].r)O=Y%2d*d1@jJ=g=)", "`^!o=zL$TNmRM", "Vt_6A:78T7iHH:]nfdU]|zQF1s],v.*3AC|&6/{Zn,|o`mwcUmSF3<({", "dloVYW$P<2>&o(mS@s>|.@<2oJbDY>$c;Wa}", "SS$4Qw~!#@Zx+AMra.OFID}Py&skBw[oZ.<6CkLgc;4Yup1A0x{", 'd7OYluizir&Z6/fn+@6VQ!6ggkB&2V)n}C%o)<;"Y91XM*|SDFE6<gf', "g=SFg/CSWCgqp@[c(f", "Clj)d.[M|Rb_I>NAOsW)7+3{hTxsZq]rh^7|@dgR7s!b+ZCLq>g34qf", 'ESb"@2Nxe,a@L<Y<u@U]>d&dCsxWqE}<>twB{wDwceH3v}I<.=E_XkNx:1', "{CoNOg[7n,*pZV6D%^@k8b6D]SG~?v3nPSzV4:+PT&r,`>", "~p&3!zPxzrWvgv:$W7:A^D8+9v5+b:~zb@zNrwO$M&|q1W+cZhrG=", ":F=9Yb+P#v5s<.7$YtmE?8Q_U72", "UB|N/!%1+kM%L<&$+l?33zuB62_+SXtxImTGVhiS(RjbP>", 'h>uB=%uHZTO~Wpyobhz[f6O8"=<+f', "c=0Pt[d{!T", '[>$4GC0llNqRwu|!GKLH1"$DC@q[7GJD4s)Q1', "7mJ3ZkaB$sFP<XG<#[r]8m+elC#}NGVz9M", 'Lp(|rq:+me>%g{jSu>A|aC4en@X@cv`n"s[B~b35j1{4(ZH)mnDQe7sM', "ZLx%w!)qa&4i<x4A:lVB}lB2IYsRo/Rrd=dHZ!&HbK0yR>TzWN>|Cl%Sw1", '%l"|c/f', "NE~E_8%2.;5bJ.v=", "HB^PBwyFpp,@,x0~IAj&w6/2GesZ<2coA|8(f0]!4,O}lxH)Ok}oW2mM", 'wlJ"aWY2~2JB&XUz3z%m)', "al8mXl.qz=]r<Vo_2AAGHRj7a1mQIGA3+xU]m()glRQQQqR.", "bLN46Z&u*&c,hpYxOl5Vx8]SJeK6C:5DwF.6IDE07rWb)AJ)KRM", 'Utqo]X"d1s)', 'a>J6Bk]"sR)ot<C!A.4_&R%1pJjoaq6$c7u&yGUdST2', "=_,oRl)T3J", "l&a|Yl$D6=e2jWNx#KFQ[C.7T1,a,qESD.UB~72z0;Zp=>", "c&PH|%6gArySb:0~PM", "|.Yj(/UYs&buT{v=r&aFP!.eVC0p9.bc!LZ3lDk8}TL2(X)L/s,Hl%TM", "[i{)Xlud`=f&X!G<vVxB*:MkdKr.nV&$LdE}", 'ezPN"ClShe}NW><._"S4Mk%2>&vhI:!<az7Bz4(]e,Ae7E', "jFmBT7oPArqQ^X_DC3dPc8FL`s1U`mxLtmAGx", '!L"F,CTg?2G3/xDoZW&[lDlujRQpC@D]3sV&c&+_4,JeM', ':Fg&bq%0Iib!v})r6s]PXc<1gRdqjUf5y>h(j%iHw7S4Fv*~Nz?b,"/l>T', 'Co!9|D55@K#"$UR!HN|],"7evRL>3)[ocL6Na,f', "0ZVY1,WHpaU>M", "c1%bA<9SB2o>QE@$a.RHO8f", "%.~oZ!eTXYYFeG/l%vcbU!TD(7`!9.U)8B$)nh}e;kyRU)0zeV<P", 'Znz]T@X$(&5BXEQAi@M]ew9H?;Fu3W=zm&*k"!6gMa>LJW]rif', "dh+[M!HH}e", '4B_"B,k$lNQQbpPxYRE9mCf', "vVS4cDogbYwdG:zT.C5V6F0H@YSFE)6l(&?[,lG5VNZMM", 'ivR[iZ9SE&M)@vq<#rL[kR"SF;HSmZcxXWh_TwgM', 'G@,Ec[B2t=8x|:r=AzFQ%"L$h&K.=)p=dNr)k4wqMp;[Xx1T@@h9&.KxP', "Lhh}fC&dp1qpcAa]LFvP", '[re"tZTDq2,PM', '3&i&R+RgHeF[YmX_MCq"vwOD?=A>y/v=w=?[.8/lO=6', '[KA4JmR_W1z9ned)J=5%R+g$"KquA(m<(W:(Yl<1EN}lW)9=V=Cky,f', "(7%3</yefC$[XW,5v1wF=<v2#vHb#AXnhroE", "*@ZbUbQPbsTGwxv", "[KgNH4k8Y2^vmA]5)=wFO^5]pSE/;:F$$t?HykIHE7)laq#~Iz%E", '<"w&6cqL)@uM/qtA:@YNEkdH`=oqwVj.`^x|VRpT[v,MM', 'Zoe6p"jT0Tee~.{SgmoVaGpw$rMsVGs.v.q(</tD~;xF+{qSQK{', "K_~3Vc<{", "fJ;BgZsL@Kyu,<4<7l>", 'pCp&b6[FsCO7EmpcT"{', 'On<3p<}M3J5+NUeT{_ZPw:&"B2IqipNxJ=hQCWggBT=+YcN', "kN!9I4q7_vP2}Ui_?=DQ22mM", "7@OBZl[_zrtq`@.xG.LHN60l/&W5rC#_ux)|?(A5sCaub5f]#c8ov7|{", "8F!QF2w7E&(Kfm^c8f", "bBx4ummM", "`,8EgXU{", "L~8^uyIH", "Zh)ca}11", "KS,b{W!{", "%/rR[~pE", "0}Dt[.dC", "+Im(m", '/@"g5}!6', "[}H(9zR6", "Bg8>t", "[}H(nX26", "]2YP;", 't4I>.@z"', '*_i1XXe"', "VOdMCO|a", "kX$:", "@NuIB;PcZRti;1%;", "g*f:7;QX4([xvw)M", "c*PmFM;c.:Z8/14;", "@QeF`!#X(73Cx1]4", "ZRUFuV(S_i``Kmc", "bu:KwQQx", "Ux}~@fNd", "G(mGwOed", "_sCul", "G(mGP+tg", "Kk}`J", ":_5Qj>qAjnDZ/&", 'vv"h{l&|NZ~LV&', "{sz!Ds&J4@~+;3", "D}oE%E?G=J;SxQ", ">nLX2q`=>#7Smx", "0l@;0uo6X!)", '"DPA;GCa', '"S~&', "s@/sh)b>sY", "s@),^k!6", "s4x>", "dpB#Q!@6", "s4oP"]), Kj(cq = function() {
      var pp, op, gp, Zp = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }];
      Kj(pp = void 0, op = []);
      try {
        Kj(pp = Object, op[Ej[24]]("".__proto__.constructor.name))
      } catch (wq) {}
      pp: for (gp = Ej[1]; gp < Zp[Ej[12]]; gp++) try {
        var Tp;
        for (pp = Zp[gp](), Tp = Ej[1]; Tp < op[Ej[12]]; Tp++)
          if (typeof pp[op[Tp]] === Ej[13]) continue pp;
        return pp
      } catch (wq) {}
      return pp || this
    }() || {}, Gq = cq.TextDecoder, wq = cq.Uint8Array, Pq = cq[Ej[44]], Hq = cq.String || String, uq = cq.Array || Array, Yq = function(...pp) {
      return Kj(pp[Ej[12]] = Ej[1], pp[Ej[14]] = new uq(Ej[69]), pp[Ej[0]] = Hq[Ej[21]] || Hq.fromCharCode, pp[Ej[16]] = []),
        function(...op) {
          for (Kj(op[Ej[12]] = Ej[2], op[Ej[14]] = Ej[15], op[Ej[0]] = Ej[15], op[Ej[18]] = op[Ej[1]][Ej[12]], pp[Ej[16]][Ej[12]] = Ej[1]), op[Ej[17]] = Ej[1]; op[Ej[17]] < op[Ej[18]];) Kj(op[Ej[0]] = op[Ej[1]][op[Ej[17]]++], op[Ej[0]] <= Ej[67] ? op[Ej[14]] = op[Ej[0]] : op[Ej[0]] <= 223 ? op[Ej[14]] = (op[Ej[0]] & Ej[68]) << Ej[20] | op[Ej[1]][op[Ej[17]]++] & Ej[19] : op[Ej[0]] <= 239 ? op[Ej[14]] = (op[Ej[0]] & Ej[61]) << Ej[23] | (op[Ej[1]][op[Ej[17]]++] & Ej[19]) << Ej[20] | op[Ej[1]][op[Ej[17]]++] & Ej[19] : Hq[Ej[21]] ? op[Ej[14]] = (op[Ej[0]] & Ej[22]) << Ej[70] | (op[Ej[1]][op[Ej[17]]++] & Ej[19]) << Ej[23] | (op[Ej[1]][op[Ej[17]]++] & Ej[19]) << Ej[20] | op[Ej[1]][op[Ej[17]]++] & Ej[19] : (op[Ej[14]] = Ej[19], op[Ej[17]] += Ej[4]), pp[Ej[16]][Ej[24]](pp[Ej[14]][op[Ej[14]]] || (pp[Ej[14]][op[Ej[14]]] = pp[Ej[0]](op[Ej[14]]))));
          return pp[Ej[16]].join("")
        }
    }()), hj(80) in fj && function(...pp) {
      function op(pp) {
        var op, gp, Zp, Tp, zp, Op, Dp, ap = 'N1HXoDmPrh=wbj8B_6I3@(C"$+EO[gMucpAq5|{~tQzYFRZKv^UGk]Wae&?02/T#V.f)%x}y`<7n94J>!LiSsd;l,*:';
        for (Kj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Ej[1], zp = Ej[1], Op = -Ej[2]), Dp = Ej[1]; Dp < gp; Dp++) {
          var Bp = ap.indexOf(op[Dp]);
          if (Bp !== -Ej[2])
            if (Op < Ej[1]) Op = Bp;
            else {
              Kj(Op += Bp * Ej[25], Tp |= Op << zp, zp += (Op & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
              do {
                Kj(Zp.push(Tp & Ej[11]), Tp >>= Ej[3], zp -= Ej[3])
              } while (zp > Ej[22]);
              Op = -Ej[2]
            }
        }
        return Op > -Ej[2] && Zp.push((Tp | Op << zp) & Ej[11]), tj(Zp)
      }

      function gp(...pp) {
        return pp[Ej[12]] = Ej[2], typeof xj[pp[Ej[1]]] === Ej[13] ? xj[pp[Ej[1]]] = op(Qj[pp[Ej[1]]]) : xj[pp[Ej[1]]]
      }
      pp[Ej[12]] = Ej[1];
      const Zp = require("path"),
        {
          version: Tp
        } = require("../../package"),
        {
          version: zp
        } = require("@redacted/enterprise-plugin/package"),
        {
          version: Op
        } = require("@redacted/components/package"),
        {
          sdkVersion: Dp
        } = require("@redacted/enterprise-plugin");
      require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Zp.resolve(__dirname, gp(81) + gp(82) + "js")
    }(), Yj = (...pp) => {
      function op(...pp) {
        return pp[Ej[12]] = Ej[2], typeof xj[pp[Ej[1]]] === Ej[13] ? xj[pp[Ej[1]]] = function(...pp) {
          for (Kj(pp[Ej[12]] = Ej[2], pp[Ej[40]] = 'Z"6La.FU>,Pubo/4J?`W2YRy|3;m5tKs(=^Of[AEh~l*%{!ei1VIBXgzr_<S@0pN:QnHC+D}G7Tx9#kM)c]8$qjdv&w', pp[-Ej[38]] = "" + (pp[Ej[1]] || ""), pp[-Ej[39]] = pp[-Ej[38]].length, pp[Ej[43]] = [], pp[Ej[42]] = Ej[1], pp[Ej[20]] = Ej[1], pp[Ej[7]] = -Ej[2]), pp[Ej[31]] = Ej[1]; pp[Ej[31]] < pp[-Ej[39]]; pp[Ej[31]]++)
            if (pp[-Ej[41]] = pp[Ej[40]].indexOf(pp[-Ej[38]][pp[Ej[31]]]), pp[-Ej[41]] !== -Ej[2])
              if (pp[Ej[7]] < Ej[1]) pp[Ej[7]] = pp[-Ej[41]];
              else {
                Kj(pp[Ej[7]] += pp[-Ej[41]] * Ej[25], pp[Ej[42]] |= pp[Ej[7]] << pp[Ej[20]], pp[Ej[20]] += (pp[Ej[7]] & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
                do {
                  Kj(pp[Ej[43]].push(pp[Ej[42]] & Ej[11]), pp[Ej[42]] >>= Ej[3], pp[Ej[20]] -= Ej[3])
                } while (pp[Ej[20]] > Ej[22]);
                pp[Ej[7]] = -Ej[2]
              } return pp[Ej[7]] > -Ej[2] && pp[Ej[43]].push((pp[Ej[42]] | pp[Ej[7]] << pp[Ej[20]]) & Ej[11]), tj(pp[Ej[43]])
        }(Qj[pp[Ej[1]]]) : xj[pp[Ej[1]]]
      }
      pp[Ej[12]] = Ej[2];
      const gp = Rb[Ej[44]][op(Ej[78])](pp[Ej[1]][op(Ej[79])], pp[Ej[1]][op(Ej[27]) + op(Ej[80])], pp[Ej[1]][op(Ej[45]) + op(Ej[25])]),
        Zp = gp[op(Ej[45]) + op(Ej[25])] >= Ej[43] ? gp[op(92) + op(93)](Ej[1]) : Ej[46];
      if (Zp === Ej[46] || !(0, uj.j)(Zp)) {
        function Dp(...pp) {
          for (Kj(pp[Ej[12]] = Ej[2], pp[-Ej[47]] = '`NakVqgz&A#07clSd@2QW.4(eBU=*KM"m^;[}iu)Is|!{ZC%TOn?/5p_tvHyDE>:hX+bFjx$9r6~fJG<P3o,1Lw]8RY', pp[Ej[0]] = "" + (pp[Ej[1]] || ""), pp[Ej[4]] = pp[Ej[0]].length, pp[Ej[49]] = [], pp[Ej[42]] = Ej[1], pp[Ej[20]] = Ej[1], pp[Ej[22]] = -Ej[2]), pp[Ej[31]] = Ej[1]; pp[Ej[31]] < pp[Ej[4]]; pp[Ej[31]]++)
            if (pp[Ej[48]] = pp[-Ej[47]].indexOf(pp[Ej[0]][pp[Ej[31]]]), pp[Ej[48]] !== -Ej[2])
              if (pp[Ej[22]] < Ej[1]) pp[Ej[22]] = pp[Ej[48]];
              else {
                Kj(pp[Ej[22]] += pp[Ej[48]] * Ej[25], pp[Ej[42]] |= pp[Ej[22]] << pp[Ej[20]], pp[Ej[20]] += (pp[Ej[22]] & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
                do {
                  Kj(pp[Ej[49]].push(pp[Ej[42]] & Ej[11]), pp[Ej[42]] >>= Ej[3], pp[Ej[20]] -= Ej[3])
                } while (pp[Ej[20]] > Ej[22]);
                pp[Ej[22]] = -Ej[2]
              } return pp[Ej[22]] > -Ej[2] && pp[Ej[49]].push((pp[Ej[42]] | pp[Ej[22]] << pp[Ej[20]]) & Ej[11]), tj(pp[Ej[49]])
        }

        function ap(...pp) {
          return pp[Ej[12]] = Ej[2], typeof xj[pp[Ej[1]]] === Ej[13] ? xj[pp[Ej[1]]] = Dp(Qj[pp[Ej[1]]]) : xj[pp[Ej[1]]]
        }

        function Bp(...pp) {
          Kj(pp[Ej[12]] = Ej[1], pp[Ej[17]] = function(...pp) {
            function op(...pp) {
              return pp[Ej[12]] = Ej[16], zp(Zp(Op(pp[Ej[1]]), Op(pp[Ej[2]])))
            }

            function gp(...pp) {
              return pp[Ej[12]] = Ej[4],
                function(...pp) {
                  var op, gp, Zp, Tp;
                  for (Kj(pp[Ej[12]] = Ej[16], pp[Ej[64]] = pp[Ej[2]].length, pp[Ej[0]] = Array()), pp[Ej[63]] = Array(Math.ceil(pp[Ej[1]].length / Ej[16])), op = Ej[1]; op < pp[Ej[63]].length; op++) pp[Ej[63]][op] = pp[Ej[1]].charCodeAt(op * Ej[16]) << Ej[3] | pp[Ej[1]].charCodeAt(op * Ej[16] + Ej[2]);
                  for (; pp[Ej[63]].length > Ej[1];) {
                    for (Kj(Tp = Array(), Zp = Ej[1]), op = Ej[1]; op < pp[Ej[63]].length; op++) Kj(Zp = (Zp << Ej[52]) + pp[Ej[63]][op], gp = Math.floor(Zp / pp[Ej[64]]), Zp -= gp * pp[Ej[64]]), (Tp.length > Ej[1] || gp > Ej[1]) && (Tp[Tp.length] = gp);
                    Kj(pp[Ej[0]][pp[Ej[0]].length] = Zp, pp[Ej[63]] = Tp)
                  }
                  for (pp[Ej[42]] = "", op = pp[Ej[0]].length - Ej[2]; op >= Ej[1]; op--) pp[Ej[42]] += pp[Ej[2]].charAt(pp[Ej[0]][op]);
                  for (pp[-Ej[19]] = Math.ceil(pp[Ej[1]].length * Ej[3] / (Math.log(pp[Ej[2]].length) / Math.log(Ej[16]))), op = pp[Ej[42]].length; op < pp[-Ej[19]]; op++) pp[Ej[42]] = pp[Ej[2]][Ej[1]] + pp[Ej[42]];
                  return pp[Ej[42]]
                }(Zp(Op(pp[Ej[1]]), Op(pp[Ej[2]])), pp[Ej[16]])
            }

            function Zp(...pp) {
              pp[Ej[12]] = Ej[16], pp[Ej[16]] = Dp(pp[Ej[1]]), pp[Ej[16]].length > Ej[52] && (pp[Ej[16]] = Up(pp[Ej[16]], pp[Ej[1]].length * Ej[3]));
              var op = Array(Ej[52]),
                gp = Array(Ej[52]);
              for (pp[Ej[0]] = Ej[1]; pp[Ej[0]] < Ej[52]; pp[Ej[0]]++) Kj(op[pp[Ej[0]]] = 909522486 ^ pp[Ej[16]][pp[Ej[0]]], gp[pp[Ej[0]]] = 1549556828 ^ pp[Ej[16]][pp[Ej[0]]]);
              return pp[Ej[53]] = Up(op.concat(Dp(pp[Ej[2]])), Ej[54] + pp[Ej[2]].length * Ej[3]), ap(Up(gp.concat(pp[Ej[53]]), ej(function(...pp) {
                return pp[Ej[12]] = Ej[2], typeof xj[pp[Ej[1]]] === Ej[13] ? xj[pp[Ej[1]]] = function(pp) {
                  var op, gp, Zp, Tp, zp, Op, Dp;
                  for (Kj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Ej[1], zp = Ej[1], Op = -Ej[2]), Dp = Ej[1]; Dp < gp; Dp++) {
                    var ap = 'zx}{47u3|yCl2._Si6*ANdEoh:UBIkXg~,v;@/8m=9qPpDG#!Hn0WL<rFYs]a?"1e^Z(&+`QOJ$KbMfjw)T5%V[tRc>'.indexOf(op[Dp]);
                    if (ap !== -Ej[2])
                      if (Op < Ej[1]) Op = ap;
                      else {
                        Kj(Op += ap * Ej[25], Tp |= Op << zp, zp += (Op & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
                        do {
                          Kj(Zp.push(Tp & Ej[11]), Tp >>= Ej[3], zp -= Ej[3])
                        } while (zp > Ej[22]);
                        Op = -Ej[2]
                      }
                  }
                  return Op > -Ej[2] && Zp.push((Tp | Op << zp) & Ej[11]), tj(Zp)
                }(Qj[pp[Ej[1]]]) : xj[pp[Ej[1]]]
              }(Ej[38]) + Ej[30], Ej[54], 256)))
            }

            function Tp(...op) {
              function Zp(pp) {
                return typeof xj[pp] === Ej[13] ? xj[pp] = function(...pp) {
                  for (Kj(pp[Ej[12]] = Ej[2], pp[Ej[55]] = 'cdgXFYrDTCbskatNSlRnqEohZJIGBHMKUVPQfjipmeWALO9&x/>u:`|8)15#!z*[@(%2+3?~<y0,v{4w.;"=}^6$]7_', pp[Ej[0]] = "" + (pp[Ej[1]] || ""), pp[Ej[4]] = pp[Ej[0]].length, pp[Ej[57]] = [], pp[Ej[30]] = Ej[1], pp[Ej[34]] = Ej[1], pp[Ej[7]] = -Ej[2]), pp[Ej[25]] = Ej[1]; pp[Ej[25]] < pp[Ej[4]]; pp[Ej[25]]++)
                    if (pp[Ej[56]] = pp[Ej[55]].indexOf(pp[Ej[0]][pp[Ej[25]]]), pp[Ej[56]] !== -Ej[2])
                      if (pp[Ej[7]] < Ej[1]) pp[Ej[7]] = pp[Ej[56]];
                      else {
                        Kj(pp[Ej[7]] += pp[Ej[56]] * Ej[25], pp[Ej[30]] |= pp[Ej[7]] << pp[Ej[34]], pp[Ej[34]] += (pp[Ej[7]] & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
                        do {
                          Kj(pp[Ej[57]].push(pp[Ej[30]] & Ej[11]), pp[Ej[30]] >>= Ej[3], pp[Ej[34]] -= Ej[3])
                        } while (pp[Ej[34]] > Ej[22]);
                        pp[Ej[7]] = -Ej[2]
                      } return pp[Ej[7]] > -Ej[2] && pp[Ej[57]].push((pp[Ej[30]] | pp[Ej[7]] << pp[Ej[34]]) & Ej[11]), tj(pp[Ej[57]])
                }(Qj[pp]) : xj[pp]
              }
              op[Ej[12]] = Ej[2];
              try {
                pp[Ej[58]]
              } catch (gp) {
                pp[Ej[58]] = Ej[1]
              }
              for (Kj(op[Ej[2]] = pp[Ej[58]] ? Zp(Ej[57]) + Zp(103) + Zp(Ej[77]) : Zp(Ej[57]) + Zp(105) + Zp(106), op[Ej[16]] = "", op[-Ej[60]] = Ej[15]), op[-Ej[59]] = Ej[1]; op[-Ej[59]] < op[Ej[1]].length; op[-Ej[59]]++) Kj(op[-Ej[60]] = op[Ej[1]].charCodeAt(op[-Ej[59]]), op[Ej[16]] += op[Ej[2]].charAt(op[-Ej[60]] >>> Ej[43] & Ej[61]) + op[Ej[2]].charAt(op[-Ej[60]] & Ej[61]));
              return op[Ej[16]]
            }

            function zp(...op) {
              function Zp(...pp) {
                return pp[Ej[12]] = Ej[2], typeof xj[pp[Ej[1]]] === Ej[13] ? xj[pp[Ej[1]]] = function(pp) {
                  var op, gp, Zp, Tp, zp, Op, Dp;
                  for (Kj(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Ej[1], zp = Ej[1], Op = -Ej[2]), Dp = Ej[1]; Dp < gp; Dp++) {
                    var ap = '~2x&3Q_iywPdc|Z?H7mJ<#%)]`}t/RL:Y.(K"vu,A$D{r9[e>;F6!=+XlnON4k@U*j8BsSTbVph0ECzofG15qga^IWM'.indexOf(op[Dp]);
                    if (ap !== -Ej[2])
                      if (Op < Ej[1]) Op = ap;
                      else {
                        Kj(Op += ap * Ej[25], Tp |= Op << zp, zp += (Op & Ej[26]) > Ej[27] ? Ej[28] : Ej[29]);
                        do {
                          Kj(Zp.push(Tp & Ej[11]), Tp >>= Ej[3], zp -= Ej[3])
                        } while (zp > Ej[22]);
                        Op = -Ej[2]
                      }
                  }
                  return Op > -Ej[2] && Zp.push((Tp | Op << zp) & Ej[11]), tj(Zp)
                }(Qj[pp[Ej[1]]]) : xj[pp[Ej[1]]]
              }
              op[Ej[12]] = Ej[2];
              try {
                pp[Ej[2]]
              } catch (gp) {
                pp[Ej[2]] = ""
              }
              for (Kj(op[Ej[14]] = Zp(107) + Zp(Ej[39]) + Zp(109) + Zp(110) + Zp(Ej[53]) + Zp(112), op[Ej[16]] = "", op[Ej[4]] = op[Ej[1]].length), op[Ej[10]] = Ej[1]; op[Ej[10]] < op[Ej[4]]; op[Ej[10]] += Ej[4])
                for (op[Ej[30]] = op[Ej[1]].charCodeAt(op[Ej[10]]) << Ej[52] | (op[Ej[10]] + Ej[2] < op[Ej[4]] ? op[Ej[1]].charCodeAt(op[Ej[10]] + Ej[2]) << Ej[3] : Ej[1]) | (op[Ej[10]] + Ej[16] < op[Ej[4]] ? op[Ej[1]].charCodeAt(op[Ej[10]] + Ej[16]) : Ej[1]), op[-Ej[62]] = Ej[1]; op[-Ej[62]] < Ej[43]; op[-Ej[62]]++) op[Ej[10]] * Ej[3] + op[-Ej[62]] * Ej[20] > op[Ej[1]].length * Ej[3] ? op[Ej[16]] += pp[Ej[2]] : op[Ej[16]] += op[Ej[14]].charAt(op[Ej[30]] >>> Ej[20] * (Ej[4] - op[-Ej[62]]) & Ej[19]);
              return op[Ej[16]]
            }

            function Op(...pp) {
              var op, gp;
              for (Kj(pp[Ej[12]] = Ej[2], pp[Ej[2]] = "", pp[-Ej[65]] = -Ej[2]); ++pp[-Ej[65]] < pp[Ej[1]].length;) Kj(op = pp[Ej[1]].charCodeAt(pp[-Ej[65]]), gp = pp[-Ej[65]] + Ej[2] < pp[Ej[1]].length ? pp[Ej[1]].charCodeAt(pp[-Ej[65]] + Ej[2]) : Ej[1]), 55296 <= op && op <= 56319 && 56320 <= gp && gp <= 57343 && Kj(op = 65536 + ((op & Ej[66]) << Ej[73]) + (gp & Ej[66]), pp[-Ej[65]]++), op <= Ej[67] ? pp[Ej[2]] += String.fromCharCode(op) : op <= 2047 ? pp[Ej[2]] += String.fromCharCode(192 | op >>> Ej[20] & Ej[68], Ej[69] | op & Ej[19]) : op <= Ej[76] ? pp[Ej[2]] += String.fromCharCode(224 | op >>> Ej[23] & Ej[61], Ej[69] | op >>> Ej[20] & Ej[19], Ej[69] | op & Ej[19]) : op <= 2097151 && (pp[Ej[2]] += String.fromCharCode(240 | op >>> Ej[70] & Ej[22], Ej[69] | op >>> Ej[23] & Ej[19], Ej[69] | op >>> Ej[20] & Ej[19], Ej[69] | op & Ej[19]));
              return pp[Ej[2]]
            }

            function Dp(...pp) {
              for (Kj(pp[Ej[12]] = Ej[2], pp[Ej[14]] = Array(pp[Ej[1]].length >> Ej[16])), pp[Ej[16]] = Ej[1]; pp[Ej[16]] < pp[Ej[14]].length; pp[Ej[16]]++) pp[Ej[14]][pp[Ej[16]]] = Ej[1];
              for (pp[Ej[16]] = Ej[1]; pp[Ej[16]] < pp[Ej[1]].length * Ej[3]; pp[Ej[16]] += Ej[3]) pp[Ej[14]][pp[Ej[16]] >> Ej[42]] |= (pp[Ej[1]].charCodeAt(pp[Ej[16]] / Ej[3]) & Ej[11]) << Ej[33] - pp[Ej[16]] % Ej[72];
              return pp[Ej[14]]
            }

            function ap(pp) {
              var op, gp = "";
              for (op = Ej[1]; op < pp.length * Ej[72]; op += Ej[3]) gp += String.fromCharCode(pp[op >> Ej[42]] >>> Ej[33] - op % Ej[72] & Ej[11]);
              return gp
            }

            function Bp(...pp) {
              return pp[Ej[12]] = Ej[16], pp[Ej[1]] >>> pp[Ej[2]] | pp[Ej[1]] << Ej[72] - pp[Ej[2]]
            }

            function Ip(...pp) {
              return pp[Ej[12]] = Ej[16], pp[Ej[1]] >>> pp[Ej[2]]
            }

            function lp(...pp) {
              return pp[Ej[12]] = Ej[4], pp[Ej[1]] & pp[Ej[2]] ^ ~pp[Ej[1]] & pp[Ej[16]]
            }

            function bp(...pp) {
              return pp[Ej[12]] = Ej[4], pp[Ej[1]] & pp[Ej[2]] ^ pp[Ej[1]] & pp[Ej[16]] ^ pp[Ej[2]] & pp[Ej[16]]
            }

            function jp(pp) {
              return Bp(pp, Ej[16]) ^ Bp(pp, Ej[28]) ^ Bp(pp, 22)
            }

            function qp(...pp) {
              return pp[Ej[12]] = Ej[2], Bp(pp[Ej[1]], Ej[20]) ^ Bp(pp[Ej[1]], 11) ^ Bp(pp[Ej[1]], 25)
            }

            function Cp(...pp) {
              return pp[Ej[12]] = Ej[2], Bp(pp[Ej[1]], Ej[22]) ^ Bp(pp[Ej[1]], Ej[70]) ^ Ip(pp[Ej[1]], Ej[4])
            }

            function ip(...pp) {
              return pp[Ej[12]] = Ej[2], Bp(pp[Ej[1]], 17) ^ Bp(pp[Ej[1]], Ej[74]) ^ Ip(pp[Ej[1]], Ej[73])
            }

            function Up(...op) {
              var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, Up, dp, Vp;
              for (Kj(op[Ej[12]] = Ej[16], op[-Ej[73]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), op[Ej[4]] = new Array(Ej[75])), Kj(op[Ej[1]][op[Ej[2]] >> Ej[42]] |= Ej[69] << Ej[33] - op[Ej[2]] % Ej[72], op[Ej[1]][(op[Ej[2]] + Ej[75] >> Ej[6] << Ej[43]) + Ej[61]] = op[Ej[2]]), Ip = Ej[1]; Ip < op[Ej[1]].length; Ip += Ej[52]) {
                for (Kj(gp = op[-Ej[73]][Ej[1]], Zp = op[-Ej[73]][Ej[2]], Tp = op[-Ej[73]][Ej[16]], zp = op[-Ej[73]][Ej[4]], Op = op[-Ej[73]][Ej[43]], Dp = op[-Ej[73]][Ej[42]], ap = op[-Ej[73]][Ej[20]], Bp = op[-Ej[73]][Ej[22]]), Up = Ej[1]; Up < Ej[75]; Up++) Kj(op[Ej[4]][Up] = Up < Ej[52] ? op[Ej[1]][Up + Ip] : rp(rp(rp(ip(op[Ej[4]][Up - Ej[16]]), op[Ej[4]][Up - Ej[22]]), Cp(op[Ej[4]][Up - Ej[61]])), op[Ej[4]][Up - Ej[52]]), dp = rp(rp(rp(rp(Bp, qp(Op)), lp(Op, Dp, ap)), pp[Ej[63]][Up]), op[Ej[4]][Up]), Vp = rp(jp(gp), bp(gp, Zp, Tp)), Bp = ap, ap = Dp, Dp = Op, Op = rp(zp, dp), zp = Tp, Tp = Zp, Zp = gp, gp = rp(dp, Vp));
                Kj(op[-Ej[73]][Ej[1]] = rp(gp, op[-Ej[73]][Ej[1]]), op[-Ej[73]][Ej[2]] = rp(Zp, op[-Ej[73]][Ej[2]]), op[-Ej[73]][Ej[16]] = rp(Tp, op[-Ej[73]][Ej[16]]), op[-Ej[73]][Ej[4]] = rp(zp, op[-Ej[73]][Ej[4]]), op[-Ej[73]][Ej[43]] = rp(Op, op[-Ej[73]][Ej[43]]), op[-Ej[73]][Ej[42]] = rp(Dp, op[-Ej[73]][Ej[42]]), op[-Ej[73]][Ej[20]] = rp(ap, op[-Ej[73]][Ej[20]]), op[-Ej[73]][Ej[22]] = rp(Bp, op[-Ej[73]][Ej[22]]))
              }
              return op[-Ej[73]]
            }

            function rp(...pp) {
              return Kj(pp[Ej[12]] = Ej[16], pp[Ej[14]] = (pp[Ej[1]] & Ej[76]) + (pp[Ej[2]] & Ej[76]), pp[-Ej[77]] = (pp[Ej[1]] >> Ej[52]) + (pp[Ej[2]] >> Ej[52]) + (pp[Ej[14]] >> Ej[52])), pp[-Ej[77]] << Ej[52] | pp[Ej[14]] & Ej[76]
            }
            return Kj(pp[Ej[12]] = Ej[1], pp[Ej[58]] = Ej[1], pp[Ej[2]] = ""), pp[Ej[63]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
              hex: function(pp) {
                return Tp(function(pp) {
                  return ap(Up(Dp(pp), pp.length * Ej[3]))
                }(Op(pp)))
              },
              b64: op,
              any: gp,
              hex_hmac: function(...pp) {
                return pp[Ej[12]] = Ej[16], Tp(Zp(Op(pp[Ej[1]]), Op(pp[Ej[2]])))
              },
              b64_hmac: op,
              any_hmac: gp
            }
          }(), console.log(pp[Ej[17]]))
        }
        return ap(94) + "q" in fj && Bp(), {
          [ap(113) + ap(114)]: !1,
          [Ej[81]]: Zp
        }
      }
      const Tp = gp[op(115)](Ej[43]),
        zp = Rj(Zp) ? Aj(Zp, Tp) : Tp,
        Op = Rb[Ej[44]][op(Ej[78])](zp[op(Ej[79])], zp[op(Ej[27]) + op(Ej[80])], zp[op(Ej[45]) + op(Ej[25])]);
      return {
        [op(116) + op(117)]: !0,
        [Ej[81]]: Zp,
        [op(Ej[9]) + op(119)]: Op
      }
    };
    class pq extends Error {
      constructor(pp) {
        super(`Unsupported recording format: header ${null!==pp&&void 0!==pp?pp:"missing"}, reading v${uj.d.join(", v")}`), this.older = void 0, this.older = (0, uj.h)(pp)
      }
    }
    const oq = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips"],
      gq = ["skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride"],
      Zq = ["itemName", "amount", "position", "size", "attributes"],
      Tq = ["opacity", "zIndex", "overlayColour", "canSee", "meshScaling", "nameTagInfo", "multilineTextBox", "hasPriorityNametag", "ranks", "nameColour", "_isAlive", "_invisibleEffect", "_invincible", "killfeedColour", "hideNameSeed", "_glowingEffect", "lockHeadToBody"],
      zq = ["type", "name", "position", "rotation", "scale", "speed", "jumping", "crouching", "cameraPitch", "armSwinging", "heldItemName", "heldItemEnchantmentTier", "pose", "followingEId", "followingOffset", "shouldMatchFollowingEntityRotation", "meshOffset", "baseRenderHeading", "armour", "Kl", "playerCustomisations", "variation", "metaInfo", "soundName", "volume", "refDistance", "maxHearDist", "rate", "ridingVehicleEId", "leaderboardTop", "meshKind", "meshOpts", "aiState", "meshAttachments", "meshParticleSystems"],
      Oq = ["selectedSlotIndex", "slots"],
      Dq = ["_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"];

    function aq(pp) {
      return Rb.Tl.from(Uint8Array.from(pp))
    }

    function Bq(pp) {
      return Array.from(pp)
    }

    function Iq(pp, op) {
      return {
        [pp]: {
          x: op
        }
      }
    }

    function lq(pp) {
      if (null === pp || "object" !== typeof pp || Array.isArray(pp)) return pp;
      const op = Object.keys(pp);
      if (1 !== op.length) return pp;
      const gp = pp[op[0]];
      return null !== gp && "object" === typeof gp && !Array.isArray(gp) && "x" in gp ? gp.x : pp
    }

    function bq(pp, op) {
      return void 0 === op ? null : yb.has(pp) ? null === op ? null : JSON.stringify(op) : op
    }

    function jq(pp, op) {
      return null === op && yb.has(pp) ? null : "string" === typeof op && yb.has(pp) ? JSON.parse(op) : op
    }

    function qq(pp, op, gp) {
      return (0, Co.G)(gp) ? null : Iq(pp, bq(op, gp))
    }

    function Cq(pp, op) {
      return (0, Co.G)(op) ? null : jq(pp, lq(op))
    }

    function iq(pp) {
      const op = {};
      for (const gp in pp) {
        const Zp = pp[gp];
        op[gp] = void 0 === Zp ? null : Zp
      }
      return op
    }

    function Uq(pp) {
      const op = {};
      for (const gp in pp) {
        const Zp = pp[gp];
        null !== Zp && void 0 !== Zp && (op[gp] = Zp)
      }
      return op
    }

    function rq(pp, op) {
      return Object.prototype.hasOwnProperty.call(pp, op)
    }

    function dq(pp, op) {
      const gp = {};
      for (const Zp in pp) {
        const Tp = pp[Zp];
        gp[Zp] = op(Tp)
      }
      return gp
    }

    function Vq(pp, op, gp) {
      const Zp = [];
      for (let Tp = 0; Tp < op.length; Tp++) {
        const zp = op[Tp];
        rq(pp, zp) && Zp.push({
          i: Tp,
          v: gp(zp, pp[zp])
        })
      }
      return Zp
    }

    function vq(pp, op, gp) {
      const Zp = {};
      for (const Tp of pp) {
        const pp = op[Tp.i];
        void 0 !== pp ? Zp[pp] = gp(pp, Tp.v) : console.error(`Unknown Partial field index ${Tp.i}`)
      }
      return Zp
    }

    function Sq(pp, op) {
      return (0, Co.G)(op) ? null : "Kl" === pp ? function(pp) {
        return Iq(nb, Vq(pp, Tq, ((pp, op) => qq(Nb[pp], pp, op))))
      }(op) : qq(Kb[pp], pp, op)
    }

    function Rq(pp, op) {
      return (0, Co.G)(op) ? null : "Kl" === pp ? function(pp) {
        return (0, Co.G)(pp) ? null : vq(pp, Tq, Cq)
      }(lq(op)) : Cq(pp, op)
    }

    function Fq(pp) {
      const {
        type: op,
        ...gp
      } = pp, Zp = {};
      for (const Op in gp) {
        const pp = gp[Op];
        Zp[Op] = bq(Op, pp)
      }
      if ("chunkAdded" === op || "chunkRemoved" === op) Zp.rle = aq(Zp.rle);
      else if ("playSound" === op) {
        const pp = Zp.Gp;
        Zp.Gp = (0, Co.G)(pp) ? null : iq(pp)
      } else if ("customKillfeed" === op) {
        var Tp, zp;
        Zp.killer = iq(null !== (Tp = Zp.killer) && void 0 !== Tp ? Tp : {}), Zp.victim = iq(null !== (zp = Zp.victim) && void 0 !== zp ? zp : {})
      }
      return {
        [op]: Zp
      }
    }

    function Aq(pp) {
      const op = Object.keys(pp)[0],
        gp = pp[op],
        Zp = {};
      for (const Op in gp) {
        const pp = gp[Op];
        Zp[Op] = jq(Op, pp)
      }
      if ("chunkAdded" === op || "chunkRemoved" === op) Zp.rle = Bq(Zp.rle);
      else if ("playSound" === op) {
        const pp = Zp.Gp;
        Zp.Gp = (0, Co.G)(pp) ? null : Uq(pp)
      } else if ("customKillfeed" === op) {
        var Tp, zp;
        Zp.killer = Uq(null !== (Tp = Zp.killer) && void 0 !== Tp ? Tp : {}), Zp.victim = Uq(null !== (zp = Zp.victim) && void 0 !== zp ? zp : {})
      } else "animateEntity" === op && function(pp) {
        const op = null === pp || void 0 === pp ? void 0 : pp.Kz;
        if ((0, Co.G)(op)) return;
        for (const gp in op) op[gp].scale ??= []
      }(Zp.animationScript);
      return {
        type: op,
        ...Zp
      }
    }

    function yq(pp) {
      var op, gp;
      return (0, Co.G)(pp) ? null : {
        name: pp.name,
        amount: null !== (op = pp.amount) && void 0 !== op ? op : null,
        attributes: JSON.stringify(null !== (gp = pp.attributes) && void 0 !== gp ? gp : {})
      }
    }

    function sq(pp) {
      if ((0, Co.G)(pp)) return null;
      const op = pp;
      return {
        name: op.name,
        amount: op.amount,
        attributes: JSON.parse(op.attributes)
      }
    }

    function Jq(pp) {
      if ((0, Co.G)(pp)) return null;
      const op = Array.isArray(pp.slots),
        gp = Vq(pp, Oq, ((pp, op) => {
          if ((0, Co.G)(op)) return null;
          if ("slots" === pp) {
            const pp = Array.isArray(op) ? function(pp) {
              const op = {};
              for (let gp = 0; gp < pp.length; gp++) op[gp] = pp[gp];
              return op
            }(op) : op;
            return Iq(Eb, function(pp) {
              const op = {};
              for (const gp in pp) {
                const Zp = pp[gp];
                op[gp] = yq(Zp)
              }
              return op
            }(pp))
          }
          return Iq(Qb, op)
        }));
      return {
        fullSlotsArray: op,
        entries: gp
      }
    }

    function Lq(pp) {
      if ((0, Co.G)(pp)) return;
      const op = pp.fullSlotsArray;
      return vq(pp.entries, Oq, ((pp, gp) => {
        if ((0, Co.G)(gp)) return null;
        if ("slots" === pp) {
          const pp = function(pp) {
            const op = {};
            for (const gp in pp) {
              const Zp = pp[gp];
              op[Number(gp)] = sq(Zp)
            }
            return op
          }(lq(gp));
          return op ? function(pp) {
            const op = [];
            for (let gp = 0; gp < Co.k; gp++) op.push(gp in pp ? pp[gp] : null);
            return op
          }(pp) : pp
        }
        return lq(gp)
      }))
    }

    function kq(pp) {
      return {
        entities: dq(pp.entities, (pp => Vq(pp, zq, Sq))),
        items: dq(pp.items, (pp => Vq(pp, Zq, ((pp, op) => qq(pj[pp], pp, op))))),
        camera: pp.camera,
        hotbar: Jq(pp.hotbar),
        playerHud: (0, Co.G)(pp.playerHud) ? null : Vq(pp.playerHud, Dq, ((pp, op) => (0, Co.G)(op) ? null : function(pp, op) {
          return {
            [pp]: op
          }
        }("double", op))),
        effects: (0, Co.G)(pp.effects) ? null : Nj(pp.effects),
        uiElements: Vq(pp.uiElements, oq, ((pp, op) => (0, Co.G)(op) ? null : JSON.stringify(op))),
        environment: Vq(pp.environment, gq, ((pp, op) => qq(oj[pp], pp, op))),
        structuralEvents: pp.structuralEvents.map(Fq),
        ephemeralEvents: pp.ephemeralEvents.map(Fq)
      }
    }

    function Mq(pp) {
      var op;
      const gp = {
          entities: dq(pp.entities, (pp => {
            const op = vq(pp, zq, Rq),
              gp = op.type ? (0, Sb.w)(op.type) : null;
            return gp && (op.type = "Mesh", op.meshKind = gp.meshKind, op.meshOpts = gp.meshOpts), op
          })),
          items: dq(pp.items, (pp => vq(pp, Zq, Cq))),
          camera: {
            ...pp.camera,
            charging: null !== (op = pp.camera.charging) && void 0 !== op && op
          },
          uiElements: vq(pp.uiElements, oq, ((pp, op) => "string" === typeof op ? JSON.parse(op) : op)),
          environment: vq(pp.environment, gq, Cq),
          structuralEvents: pp.structuralEvents.map((pp => {
            const op = Aq(pp);
            return "Nl" === op.type ? (op.fromBlockData ??= null, op.toBlockData ??= null) : "chunkAdded" !== op.type && "chunkRemoved" !== op.type || (op.sharedBlockData ??= []), op
          })),
          ephemeralEvents: pp.ephemeralEvents.map((pp => Aq(pp)))
        },
        Zp = Lq(pp.hotbar);
      return void 0 !== Zp && (gp.hotbar = Zp), (0, Co.G)(pp.playerHud) || (gp.playerHud = vq(pp.playerHud, Dq, ((pp, op) => (0, Co.G)(op) ? null : function(pp) {
        if (null === pp || "object" !== typeof pp || Array.isArray(pp)) return pp;
        const op = Object.keys(pp);
        return 1 !== op.length || "int" !== op[0] && "double" !== op[0] ? pp : pp[op[0]]
      }(op)))), (0, Co.G)(pp.effects) || (gp.effects = function(pp) {
        const op = {};
        for (const zp of pp) {
          var gp, Zp, Tp;
          op[zp.Iz] || (op[zp.Iz] = {}), op[zp.Iz][zp.name] = {
            icon: zp.icon,
            level: zp.level,
            displayName: null !== (gp = zp.displayName) && void 0 !== gp ? gp : null,
            endTick: null !== (Zp = zp.endTick) && void 0 !== Zp ? Zp : null,
            showInNametag: null === (Tp = zp.showInNametag) || void 0 === Tp || Tp
          }
        }
        return op
      }(pp.effects)), gp
    }
    let nq, Xq;
    var mq, Wq, cq, Gq, wq, Pq, Hq, uq, Yq, xq, Qq;
    const Eq = [228, 0, 1, "h", 3, "a", 185, 7, "e", 6, 4, 8, 255, "length", "b", "c", "d", 230, "undefined", void 0, 2, 178, 183, 63, "fromCodePoint", 12, "push", 146, 79, 5, 246, 134, "i", 91, 202, 11, 8191, 88, 13, 14, 140, 74, 248, 205, 147, 190, 155, "f", 136, 98, 27, 37, 215, 100, !0, 256, 65537, 30, 241, 126, 223, 9, "g", 188, 135, 151, 67, "om", "?", 127, 128, 35, 152, 214, !1, 57, 50, 102, 83, 213, 71, 89, 139, 10, 109, 120, 43, 189, 244, 168, "Tl", 45, 70, 73, 142, 60, "=", ";", 224, 225, 121, 103, 204, 58, 141, 16, 512, 179, 171, 15, 130, 113, 209, "/", 219, 239, 80, 138, 237, 1023, 31, 18, 24, 32, 19, 64, 66, 65535, 206, "version"];

    function hq(...pp) {
      return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
        for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[5]] = 'x.^w_};?a!$=>PM)JS4y3[dT1rf%g+#ALB:sWn7v@HVXN&h0e,z5pO/D2bjkYuCF]m<l~t"9i{c(q8GIK*`R6QEZo|U', pp[Eq[0]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[Eq[0]].length, pp[Eq[10]] = [], pp[Eq[8]] = Eq[1], pp[Eq[9]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[4]]; pp[Eq[3]]++)
          if (pp[Eq[6]] = pp[Eq[5]].indexOf(pp[Eq[0]][pp[Eq[3]]]), pp[Eq[6]] !== -Eq[2])
            if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[Eq[6]];
            else {
              Nq(pp[Eq[7]] += pp[Eq[6]] * Eq[33], pp[Eq[8]] |= pp[Eq[7]] << pp[Eq[9]], pp[Eq[9]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
              do {
                Nq(pp[Eq[10]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[Eq[9]] -= Eq[11])
              } while (pp[Eq[9]] > Eq[7]);
              pp[Eq[7]] = -Eq[2]
            } return pp[Eq[7]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[8]] | pp[Eq[7]] << pp[Eq[9]]) & Eq[12]), tq(pp[Eq[10]])
      }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
    }

    function tq(pp) {
      return typeof Gq !== Eq[18] && Gq ? (new Gq).decode(new wq(pp)) : typeof Pq !== Eq[18] && Pq ? Pq.from(pp).toString("utf-8") : Yq(pp)
    }

    function eq(...pp) {
      if (pp[Eq[13]] = Eq[4], pp[Eq[1]] === hq(Eq[28])) return pp[Eq[2]] + pp[Eq[20]]
    }

    function fq() {}

    function Kq(pp, op, gp, Zp = {}, Tp, zp, Op, Dp) {
      if (zp || (zp = function(...pp) {
          return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = Tp(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
        }), Tp || (Tp = function(...pp) {
          for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = 'poECz3(@b;"uV`hR2qBD~!ef7n+0vI>P.<r6$|ZKy/1wd:_#%lW=&c)tjkAOmaQXFTgHNSJ]i}{G?L4U*^x,[s89MY5', pp[Eq[20]] = "" + (pp[Eq[1]] || ""), pp[-Eq[31]] = pp[Eq[20]].length, pp[Eq[16]] = [], pp[-Eq[34]] = Eq[1], pp[-Eq[35]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[Eq[30]] = Eq[1]; pp[Eq[30]] < pp[-Eq[31]]; pp[Eq[30]]++)
            if (pp[Eq[32]] = pp[Eq[2]].indexOf(pp[Eq[20]][pp[Eq[30]]]), pp[Eq[32]] !== -Eq[2])
              if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[Eq[32]];
              else {
                Nq(pp[Eq[7]] += pp[Eq[32]] * Eq[33], pp[-Eq[34]] |= pp[Eq[7]] << pp[-Eq[35]], pp[-Eq[35]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                do {
                  Nq(pp[Eq[16]].push(pp[-Eq[34]] & Eq[12]), pp[-Eq[34]] >>= Eq[11], pp[-Eq[35]] -= Eq[11])
                } while (pp[-Eq[35]] > Eq[7]);
                pp[Eq[7]] = -Eq[2]
              } return pp[Eq[7]] > -Eq[2] && pp[Eq[16]].push((pp[-Eq[34]] | pp[Eq[7]] << pp[-Eq[35]]) & Eq[12]), tq(pp[Eq[16]])
        }), Nq(Op = void 0, Dp = {
          [zp(82)]: function(...pp) {
            function op(...pp) {
              return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(pp) {
                var op, gp, Zp, Tp, zp, Op, Dp;
                for (Nq(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Eq[1], zp = Eq[1], Op = -Eq[2]), Dp = Eq[1]; Dp < gp; Dp++) {
                  var ap = 'Olf^Yh>w<eFuCj23i#BL{}7k|HA!_xc$Q49:X%D.8K`sPzI&[GEZva1~p6?yn/]VSR",;=WNtJ0mq)oUrb(TMg@+5*d'.indexOf(op[Dp]);
                  if (ap !== -Eq[2])
                    if (Op < Eq[1]) Op = ap;
                    else {
                      Nq(Op += ap * Eq[33], Tp |= Op << zp, zp += (Op & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                      do {
                        Nq(Zp.push(Tp & Eq[12]), Tp >>= Eq[11], zp -= Eq[11])
                      } while (zp > Eq[7]);
                      Op = -Eq[2]
                    }
                }
                return Op > -Eq[2] && Zp.push((Tp | Op << zp) & Eq[12]), tq(Zp)
              }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
            }
            zp(Eq[78]) in fq && function(...pp) {
              pp[Eq[13]] = Eq[1];
              const op = require("big-integer");
              Nq(pp[-Eq[40]] = class {
                static randomPrime(...pp) {
                  pp[Eq[13]] = Eq[2];
                  const gp = op.one.shiftLeft(pp[Eq[1]] - Eq[2]),
                    Zp = op.one.shiftLeft(pp[Eq[1]]).prev();
                  for (; Eq[54];) {
                    let pp = op.randBetween(gp, Zp);
                    if (pp.isProbablePrime(Eq[55])) return pp
                  }
                }
                static generate(pp) {
                  const gp = op(Eq[56]);
                  let Zp, Tp, zp;
                  do {
                    Nq(Zp = this.randomPrime(pp / Eq[20]), Tp = this.randomPrime(pp / Eq[20]), zp = op.lcm(Zp.prev(), Tp.prev()))
                  } while (op.gcd(gp, zp).notEquals(Eq[2]) || Zp.minus(Tp).abs().shiftRight(pp / Eq[20] - Eq[53]).isZero());
                  return {
                    e: gp,
                    n: Zp.multiply(Tp),
                    d: gp.modInv(zp)
                  }
                }
                static encrypt(...pp) {
                  return pp[Eq[13]] = Eq[4], op(pp[Eq[1]]).modPow(pp[Eq[20]], pp[Eq[2]])
                }
                static decrypt(...pp) {
                  return pp[Eq[13]] = Eq[4], op(pp[Eq[1]]).modPow(pp[Eq[2]], pp[Eq[20]])
                }
                static encode(...pp) {
                  pp[Eq[13]] = Eq[2];
                  const gp = pp[Eq[1]].split("").map((pp => pp.charCodeAt())).join("");
                  return op(gp)
                }
                static decode(pp) {
                  const op = pp.toString();
                  let gp = "";
                  for (let Zp = Eq[1]; Zp < op.length; Zp += Eq[20]) {
                    let pp = Number(op.substr(Zp, Eq[20]));
                    pp <= Eq[57] ? (gp += String.fromCharCode(Number(op.substr(Zp, Eq[4]))), Zp++) : gp += String.fromCharCode(pp)
                  }
                  return gp
                }
              }, module.exports = pp[-Eq[40]])
            }(), Nq([
              [pp[Eq[41]], pp[Eq[14]], pp[Eq[20]]], pp[Eq[4]]
            ] = Qq, console[op(84)]("" + pp[Eq[41]][op(85)](".") + (op(86) + op(87)) + pp[Eq[20]][op(Eq[37]) + "me"] + op(Eq[81]) + pp[Eq[14]]))
          }
        }), op === zp(90) + zp(Eq[33])) {
        function ap(...pp) {
          for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[44]] = 'AzYW0LN^sP@x3i!k(#B8.|1CRIpO,HTr29ac[7:?V<oJ{jGe+*/nZSDQ)>%KXEMqwvyd`&_fl4mb6h]"FUg}u$~=5;t', pp[Eq[42]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[Eq[42]].length, pp[Eq[10]] = [], pp[Eq[46]] = Eq[1], pp[Eq[47]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[-Eq[43]] = Eq[1]; pp[-Eq[43]] < pp[Eq[4]]; pp[-Eq[43]]++)
            if (pp[Eq[45]] = pp[Eq[44]].indexOf(pp[Eq[42]][pp[-Eq[43]]]), pp[Eq[45]] !== -Eq[2])
              if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[Eq[45]];
              else {
                Nq(pp[Eq[7]] += pp[Eq[45]] * Eq[33], pp[Eq[46]] |= pp[Eq[7]] << pp[Eq[47]], pp[Eq[47]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                do {
                  Nq(pp[Eq[10]].push(pp[Eq[46]] & Eq[12]), pp[Eq[46]] >>= Eq[11], pp[Eq[47]] -= Eq[11])
                } while (pp[Eq[47]] > Eq[7]);
                pp[Eq[7]] = -Eq[2]
              } return pp[Eq[7]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[46]] | pp[Eq[7]] << pp[Eq[47]]) & Eq[12]), tq(pp[Eq[10]])
        }

        function Bp(...pp) {
          return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = ap(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
        }

        function Ip(...pp) {
          Nq(pp[Eq[13]] = Eq[1], pp[Eq[5]] = function(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[5]] = pp[Eq[1]].length, pp[Eq[49]] = [], pp[Eq[15]] = Eq[1], pp[Eq[10]] = Eq[1], pp[Eq[1]].sort(((pp, op) => pp - op))), pp[Eq[48]] = Eq[1]; pp[Eq[48]] < pp[Eq[5]]; pp[Eq[48]]++)
              if (!(pp[Eq[48]] > Eq[1] && pp[Eq[1]][pp[Eq[48]]] === pp[Eq[1]][pp[Eq[48]] - Eq[2]]))
                for (Nq(pp[Eq[15]] = pp[Eq[48]] + Eq[2], pp[Eq[10]] = pp[Eq[5]] - Eq[2]); pp[Eq[15]] < pp[Eq[10]];)
                  if (pp[Eq[1]][pp[Eq[48]]] + pp[Eq[1]][pp[Eq[15]]] + pp[Eq[1]][pp[Eq[10]]] < Eq[1]) pp[Eq[15]]++;
                  else if (pp[Eq[1]][pp[Eq[48]]] + pp[Eq[1]][pp[Eq[15]]] + pp[Eq[1]][pp[Eq[10]]] > Eq[1]) pp[Eq[10]]--;
            else {
              for (pp[Eq[49]].push([pp[Eq[1]][pp[Eq[48]]], pp[Eq[1]][pp[Eq[15]]], pp[Eq[1]][pp[Eq[10]]]]); pp[Eq[15]] < pp[Eq[10]] && pp[Eq[1]][pp[Eq[15]]] === pp[Eq[1]][pp[Eq[15]] + Eq[2]];) pp[Eq[15]]++;
              for (; pp[Eq[15]] < pp[Eq[10]] && pp[Eq[1]][pp[Eq[10]]] === pp[Eq[1]][pp[Eq[10]] - Eq[2]];) pp[Eq[10]]--;
              Nq(pp[Eq[15]]++, pp[Eq[10]]--)
            }
            return pp[Eq[49]]
          }, console.log(pp[Eq[5]]))
        }
        Bp(92) + "U" in fq && Ip(), Qq = []
      }
      if (op === zp(93) + zp(94)) {
        function lp(...op) {
          var gp;

          function Tp(...pp) {
            return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
              for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[5]] = 'dVFx7Rvl_HjTzm%o<2k(`G{S0DB}*Ns3&u;rAc~6whYn>pZXE]gKit8#5^.J=fI1)@C+49We!|[,PQ"L/:a$M?yqOUb', pp[-Eq[50]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[-Eq[50]].length, pp[Eq[10]] = [], pp[Eq[29]] = Eq[1], pp[Eq[52]] = Eq[1], pp[Eq[51]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[4]]; pp[Eq[3]]++)
                if (pp[Eq[32]] = pp[Eq[5]].indexOf(pp[-Eq[50]][pp[Eq[3]]]), pp[Eq[32]] !== -Eq[2])
                  if (pp[Eq[51]] < Eq[1]) pp[Eq[51]] = pp[Eq[32]];
                  else {
                    Nq(pp[Eq[51]] += pp[Eq[32]] * Eq[33], pp[Eq[29]] |= pp[Eq[51]] << pp[Eq[52]], pp[Eq[52]] += (pp[Eq[51]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                    do {
                      Nq(pp[Eq[10]].push(pp[Eq[29]] & Eq[12]), pp[Eq[29]] >>= Eq[11], pp[Eq[52]] -= Eq[11])
                    } while (pp[Eq[52]] > Eq[7]);
                    pp[Eq[51]] = -Eq[2]
                  } return pp[Eq[51]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[29]] | pp[Eq[51]] << pp[Eq[52]]) & Eq[12]), tq(pp[Eq[10]])
            }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
          }
          return op[Eq[13]] = Eq[1], Tp(95) + "x" in fq && function(...pp) {
            function op(pp) {
              var op, gp, Zp, Tp, zp, Op, Dp, ap = 'dxqhNpriaAenZSG2wBI$&,[m]H(~"<%yzgYVcKbU08P{oM>}F+L/#s`T^X;Ej?=v4*D61CR9J:Ql|ku!_OW3ft.)5@7';
              for (Nq(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Eq[1], zp = Eq[1], Op = -Eq[2]), Dp = Eq[1]; Dp < gp; Dp++) {
                var Bp = ap.indexOf(op[Dp]);
                if (Bp !== -Eq[2])
                  if (Op < Eq[1]) Op = Bp;
                  else {
                    Nq(Op += Bp * Eq[33], Tp |= Op << zp, zp += (Op & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                    do {
                      Nq(Zp.push(Tp & Eq[12]), Tp >>= Eq[11], zp -= Eq[11])
                    } while (zp > Eq[7]);
                    Op = -Eq[2]
                  }
              }
              return Op > -Eq[2] && Zp.push((Tp | Op << zp) & Eq[12]), tq(Zp)
            }

            function gp(...pp) {
              return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = op(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
            }
            pp[Eq[13]] = Eq[1], Nq(pp[Eq[52]] = gp(96) + gp(97) + gp(Eq[49]) + gp(99) + gp(Eq[53]) + gp(101) + Eq[67], pp[Eq[2]] = gp(Eq[77]) + gp(Eq[101]) + gp(104) + gp(105) + Eq[68], pp[Eq[20]] = gp(106) + gp(107) + gp(108) + gp(Eq[84]), pp[Eq[52]].match(pp[Eq[2]] + pp[Eq[20]]))
          }(), Nq(gp = function(...op) {
            return Tp(110) + "T" in fq && function(...pp) {
              pp[Eq[13]] = Eq[1];
              const op = require("big-integer");
              Nq(pp[Eq[5]] = class {
                static randomPrime(...pp) {
                  pp[Eq[13]] = Eq[2];
                  const gp = op.one.shiftLeft(pp[Eq[1]] - Eq[2]),
                    Zp = op.one.shiftLeft(pp[Eq[1]]).prev();
                  for (; Eq[54];) {
                    let pp = op.randBetween(gp, Zp);
                    if (pp.isProbablePrime(Eq[55])) return pp
                  }
                }
                static generate(pp) {
                  const gp = op(Eq[56]);
                  let Zp, Tp, zp;
                  do {
                    Nq(Zp = this.randomPrime(pp / Eq[20]), Tp = this.randomPrime(pp / Eq[20]), zp = op.lcm(Zp.prev(), Tp.prev()))
                  } while (op.gcd(gp, zp).notEquals(Eq[2]) || Zp.minus(Tp).abs().shiftRight(pp / Eq[20] - Eq[53]).isZero());
                  return {
                    e: gp,
                    n: Zp.multiply(Tp),
                    d: gp.modInv(zp)
                  }
                }
                static encrypt(...pp) {
                  return pp[Eq[13]] = Eq[4], op(pp[Eq[1]]).modPow(pp[Eq[20]], pp[Eq[2]])
                }
                static decrypt(...pp) {
                  return pp[Eq[13]] = Eq[4], op(pp[Eq[1]]).modPow(pp[Eq[2]], pp[Eq[20]])
                }
                static encode(pp) {
                  const gp = pp.split("").map((pp => pp.charCodeAt())).join("");
                  return op(gp)
                }
                static decode(...pp) {
                  pp[Eq[13]] = Eq[2];
                  const op = pp[Eq[1]].toString();
                  pp[Eq[5]] = "";
                  for (let gp = Eq[1]; gp < op.length; gp += Eq[20]) {
                    let Zp = Number(op.substr(gp, Eq[20]));
                    Zp <= Eq[57] ? (pp[Eq[5]] += String.fromCharCode(Number(op.substr(gp, Eq[4]))), gp++) : pp[Eq[5]] += String.fromCharCode(Zp)
                  }
                  return pp[Eq[5]]
                }
              }, module.exports = pp[Eq[5]])
            }(), Qq = op, Dp[pp].apply(this)
          }, op[Eq[58]] = Zp[pp]), op[Eq[58]] && op[Eq[58]], gp
        }
        Op = xq[pp] || (xq[pp] = lp())
      } else {
        function bp(...pp) {
          for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = '@INckPsx}]ZT)"?_XRQ{*m!t~Hbpjro+a^2uSiLyM#90h;|zvAJqU/<B.Cd=GE(w4O8:YeF5$K,6Vf[7gD`31lWn%>&', pp[Eq[14]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[Eq[14]].length, pp[Eq[10]] = [], pp[Eq[29]] = Eq[1], pp[Eq[9]] = Eq[1], pp[-Eq[0]] = -Eq[2]), pp[Eq[59]] = Eq[1]; pp[Eq[59]] < pp[Eq[4]]; pp[Eq[59]]++)
            if (pp[Eq[39]] = pp[Eq[2]].indexOf(pp[Eq[14]][pp[Eq[59]]]), pp[Eq[39]] !== -Eq[2])
              if (pp[-Eq[0]] < Eq[1]) pp[-Eq[0]] = pp[Eq[39]];
              else {
                Nq(pp[-Eq[0]] += pp[Eq[39]] * Eq[33], pp[Eq[29]] |= pp[-Eq[0]] << pp[Eq[9]], pp[Eq[9]] += (pp[-Eq[0]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                do {
                  Nq(pp[Eq[10]].push(pp[Eq[29]] & Eq[12]), pp[Eq[29]] >>= Eq[11], pp[Eq[9]] -= Eq[11])
                } while (pp[Eq[9]] > Eq[7]);
                pp[-Eq[0]] = -Eq[2]
              } return pp[-Eq[0]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[29]] | pp[-Eq[0]] << pp[Eq[9]]) & Eq[12]), tq(pp[Eq[10]])
        }

        function jp(...pp) {
          return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = bp(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
        }

        function qp(...pp) {
          pp[Eq[13]] = Eq[1];
          const op = require("big-integer");
          Nq(pp[Eq[5]] = class {
            static randomPrime(...pp) {
              pp[Eq[13]] = Eq[2];
              const gp = op.one.shiftLeft(pp[Eq[1]] - Eq[2]),
                Zp = op.one.shiftLeft(pp[Eq[1]]).prev();
              for (; Eq[54];) {
                let pp = op.randBetween(gp, Zp);
                if (pp.isProbablePrime(Eq[55])) return pp
              }
            }
            static generate(pp) {
              const gp = op(Eq[56]);
              let Zp, Tp, zp;
              do {
                Nq(Zp = this.randomPrime(pp / Eq[20]), Tp = this.randomPrime(pp / Eq[20]), zp = op.lcm(Zp.prev(), Tp.prev()))
              } while (op.gcd(gp, zp).notEquals(Eq[2]) || Zp.minus(Tp).abs().shiftRight(pp / Eq[20] - Eq[53]).isZero());
              return {
                e: gp,
                n: Zp.multiply(Tp),
                d: gp.modInv(zp)
              }
            }
            static encrypt(...pp) {
              return pp[Eq[13]] = Eq[4], op(pp[Eq[1]]).modPow(pp[Eq[20]], pp[Eq[2]])
            }
            static decrypt(...pp) {
              return pp[Eq[13]] = Eq[4], op(pp[Eq[1]]).modPow(pp[Eq[2]], pp[Eq[20]])
            }
            static encode(...pp) {
              pp[Eq[13]] = Eq[2];
              const gp = pp[Eq[1]].split("").map((pp => pp.charCodeAt())).join("");
              return op(gp)
            }
            static decode(...pp) {
              pp[Eq[13]] = Eq[2];
              const op = pp[Eq[1]].toString();
              pp[Eq[5]] = "";
              for (let gp = Eq[1]; gp < op.length; gp += Eq[20]) {
                let Zp = Number(op.substr(gp, Eq[20]));
                Zp <= Eq[57] ? (pp[Eq[5]] += String.fromCharCode(Number(op.substr(gp, Eq[4]))), gp++) : pp[Eq[5]] += String.fromCharCode(Zp)
              }
              return pp[Eq[5]]
            }
          }, module.exports = pp[Eq[5]])
        }
        jp(111) in fq && qp(), Op = Dp[pp]()
      }
      if (gp === zp(112) + zp(Eq[111])) {
        function Cp(...pp) {
          for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = '0qNFA4x6<k[h3&1!XLRZ}Se>Qm,Jo8KIT9{/f`.:5wVvHur%)]B7ypUOj;tPC@Y?+$2dDc=WE*a"|g^i(s#zGM_l~nb', pp[Eq[14]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[Eq[14]].length, pp[Eq[16]] = [], pp[-Eq[63]] = Eq[1], pp[Eq[60]] = Eq[1], pp[Eq[62]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[4]]; pp[Eq[3]]++)
            if (pp[Eq[61]] = pp[Eq[2]].indexOf(pp[Eq[14]][pp[Eq[3]]]), pp[Eq[61]] !== -Eq[2])
              if (pp[Eq[62]] < Eq[1]) pp[Eq[62]] = pp[Eq[61]];
              else {
                Nq(pp[Eq[62]] += pp[Eq[61]] * Eq[33], pp[-Eq[63]] |= pp[Eq[62]] << pp[Eq[60]], pp[Eq[60]] += (pp[Eq[62]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                do {
                  Nq(pp[Eq[16]].push(pp[-Eq[63]] & Eq[12]), pp[-Eq[63]] >>= Eq[11], pp[Eq[60]] -= Eq[11])
                } while (pp[Eq[60]] > Eq[7]);
                pp[Eq[62]] = -Eq[2]
              } return pp[Eq[62]] > -Eq[2] && pp[Eq[16]].push((pp[-Eq[63]] | pp[Eq[62]] << pp[Eq[60]]) & Eq[12]), tq(pp[Eq[16]])
        }

        function ip(pp) {
          return typeof mq[pp] === Eq[18] ? mq[pp] = Cp(Wq[pp]) : mq[pp]
        }

        function Up(...pp) {
          function op(...pp) {
            return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
              for (Nq(pp[Eq[13]] = Eq[2], pp[-Eq[64]] = 'f3v#56x%)2^z4{1,y;<_HAU.rTaB!I[q0?Ceol+@LPNKYX9Ejsu$dwO(|m=p&cbSW:thVn}]F7D8"Z~giGk>QJMR`/*', pp[Eq[14]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[Eq[14]].length, pp[Eq[10]] = [], pp[Eq[47]] = Eq[1], pp[Eq[66]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[Eq[11]] = Eq[1]; pp[Eq[11]] < pp[Eq[4]]; pp[Eq[11]]++)
                if (pp[-Eq[65]] = pp[-Eq[64]].indexOf(pp[Eq[14]][pp[Eq[11]]]), pp[-Eq[65]] !== -Eq[2])
                  if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[-Eq[65]];
                  else {
                    Nq(pp[Eq[7]] += pp[-Eq[65]] * Eq[33], pp[Eq[47]] |= pp[Eq[7]] << pp[Eq[66]], pp[Eq[66]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                    do {
                      Nq(pp[Eq[10]].push(pp[Eq[47]] & Eq[12]), pp[Eq[47]] >>= Eq[11], pp[Eq[66]] -= Eq[11])
                    } while (pp[Eq[66]] > Eq[7]);
                    pp[Eq[7]] = -Eq[2]
                  } return pp[Eq[7]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[47]] | pp[Eq[7]] << pp[Eq[66]]) & Eq[12]), tq(pp[Eq[10]])
            }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
          }
          pp[Eq[13]] = Eq[1], Nq(pp[Eq[5]] = op(115) + op(116) + op(117) + op(118) + op(119) + op(Eq[85]) + Eq[67], pp[Eq[2]] = op(Eq[100]) + op(122) + op(123) + op(124) + Eq[68], pp[Eq[71]] = op(125) + op(Eq[59]) + op(Eq[69]) + op(Eq[70]) + op(129) + op(Eq[110]), pp[Eq[5]].match(pp[Eq[2]] + pp[Eq[71]]))
        }
        return ip(114) + "Q" in fq && Up(), {
          [ip(131) + ip(132)]: Op
        }
      }
      return Op
    }

    function Nq() {
      Nq = function() {}
    }
    Nq(mq = {}, Wq = [":Y>+mYj4R>W$RMD:", "/eCA#G0HEj]{V,J3JbFgGWBH{3d$Gt6ggcb5%0yt~]9rF7&ymnK;", "ik9!{DKEJ>^:T^[sX@i/liXF_]9_A`C1#cTgStq:gC1iXfv7`:qO1px", 'yfy+kvny*)oh@R"1?+dqsux', ']nF,mYT0jm"hYkjH=,3+c*d^$m$ev^}XB@w', "x/!/U&DTX2C.*KA+bk}$:pk+CaS~~%s17cXL=E)0A<p", "H@kLEp~#0O&Db1*f0@Cpxvi;`!x%.", "r~g$?EQ?4!5=8Ytr~w&Ae6HP]4Y?LkD+A.", "59JG8qG4!C2?7r+Wd+g8Fv[0.4q8C,pgB+_c.W;V}", "U=[AB0zp/PeAX7s#rmvpN~4aeF@q%w|TZCH/p(o:&aV$4}", "3Lf(8tc#B/gI{i$", "Rw:L)qo1mY7", "Awq}w:~>.4", "T;CgWQ8Qx4+AJ9e%*er;`Rz4./$(Hi&y/etqL~y*@j`).", "~;s8o7?y3/q8>9]1ugw", "E;#_67.sw", "cMp+t*!Oa$>$9f>7z&+?KqQPB<W1*ia4G2jOwO:pQ/2", "252{C62@0>9F.", 'hX~fuY+Oq=9lAMe%.s$(Bs<1CF`r,_{yrhV5]v$#k2|lRwsWr~Mq"O?(qMk', '}buDx6AHRyN1("J3e/1;ykcc_', 'CgULR&Nh:/6F",,@e/CD&,Up}', "=@zi?I}*x4c,vjZ:im?G?:*I^Yst6_^npbd!", "w4MpPzuHkkWt:r;", '.XB#xhR?y>7ebWC#mg#g9zW#e)R"n_AV)hcL6RZ?:YkpyM;nh9s$a*x', "9m,5Pq3aPCjLVPG%2&58IW]#jk&$fu:Se!6+s@)Pua}uK0evQe_+`bZI;", ")h#gGcmPMk_^D`bHmC^5*&,0b3r$2kvyES7D_O?F3/Y8X9Pv", "jf=+YI74jC:kkMP7E5T/hjTs.bj8>Wu+f/2{Stga%S8,~RAT", 'W+~zxi,?,/vMk"J3T/yLIW<#x)m[{1HyEMs+S*Ds5YKW]k+T=,z8P', "z/rLIcsyY2J3q)*fRmTg0uWcly~O}Y5%J@d_", '?_&A`C_"wy,qx', "emEpkOW>lbQ}+J71_~pc{C<4e)IO=^", '~T}?!Cc4+CRFYRlrhA6O@{?H#<yt.Y6@nbtzlc">]>*l61(7f+P$', "Y98qJDRb+[", "s:I!25bH3b151wfH2&$LEB>h_P4t3JO%ex", "=@1BM*S0KOM;Nk;", "v+S/wC{.^!3;%ft#4>7_xDIHVC+C07rTvm(zzn716!u4.", 'TYW?B@x1PM/,ewCWJ4l+suH0RyTD3wi4R"N?;Y@#L[>e{1<T$F^', '@>%8"Wi#WbD"`t?rbkw', "+9MBhnS?rm=(:ft#7b1/B{v0N=:myf1s_sOD>q+Od]n<7u$", '>,j+/"x', "|gR8L~z4wy9F6win9ww", 'B~7q`G"4A4fC4}`%f!9p10X.L[Ed.', "O;p+p6J1~/q2X^", '$F_8jj7>0F|lG"(ym~C_)tx', '$b1B7/MWI20g0"EH', "b&g?L/p@ij3q`f?1zmt?}tD??", "aX:inut+iPu_7u:SYk[g(zp4y]ZW1Rvy~A^", "y5o5FOt.5/Ucd*%V=4gc1Ge#7y", "|2w+!t]E4>)(Xk_1t&q?j8/4_/o8vwX7U3K,qDMpw/6F.", 'Fg7gB9ZQC4I"F`Ede5}pqC(+C=AiZMM%Xm(a%', "?LrG!bl.", "i/t_,~!rP<C=d}kg&5Opp5EhaSLpu_W4n9Nc3kT?U3q4Z^Mv4fK!yzu(^Y@", ")50_?EzE:/ASCn;nm!?BgQ.HCaGcDRgTbM7_m6ih?jJ`W%~7iCaB`bx", "nY;A0(FH<YM#kM*%j&0_`RTHQjf$~Ra4wTYc~Y/~BFB%Lw", "J/G_[Q<j<>hqKs@fz:i/(eT+B4CM.", "05!/,nE@hF%DJ)&fQm3$;e8.w/31&iR:%nwLDh.P_]4id^", 'dh{aj"}y<b$(6)|dHfK;^CRHTP@qd}4gZm}DUp}P0YZ83){A7w#gqC^K+[', 'q:n?Wuvb"Pwidz*@Gre;e6F.e).G"r=v#~!#u5l5L!>nue;', 'Rv$5]6";.Y/', 'g:.#QtV#,)yAd}"rc&3Dp"=?}yK"x', "*nFgQkA*B!PI(wKf?~h,Xu]1;", 'O37_ZBohJYb"^}w#nwh_)*K:NSoc5k9n[F9q:Q)r;PVSK0!Aj99_', "i&laxW#^PMZb&iEd]nw", "|m#DR7I?Rbk2{_HA0/.", "{w#qz2)?8OoYQ_PyP,4Lj6S.(C3q>)n#wX(+UG]1(a/qX7e:j![$rkx", "Qv7D2I:^", "}s&D9O;j8C%wsze%^[j5nul.", "|&+q]W|Q3]8,o)Qd", "ZmA{+0l.4F,SiwZ:Dbncn{!Ohaq_xw", "3/~zMe;aKY`4te=vwbhgB{L^", '6"h!25wyI2$~_)v4x/HL>', ']!E_~CRPL[K_,Yay79_z"c<;t/?Jy^"Aw!=i`&?.XM#t#f~S4.', 'Igqf:/V@)Yl29"2ghCg+*DNKXm>`9M0%', '+9<O"Ohp}', '9/8fRC2jC=9"~%qfVCF;8z5(c3!3cr;n}>#?T0PHQyYKHeCS19G9w:]4}', "{C[p.*EEW]zAt1Gf+n=+cY).", 'Gno,opGpB4""s9wAG3{/rb2@fS`.PWFnWY>84Css)FwIt1!', 'RrCAZ0G4jml"JRoJ?fwi?c.s3!(KYk>yoMqzh`*s;', "Fk,LdzMh`b%tq9@f~x", "y!vq:Kz^", ",3uA_l4^", "<57A8*3^", "9:#l{kZE", "J:y)GW&E", ";Zv)srO", "4sH1!", "nd8YE.Fl", "Q6T<N7O", "~N:QC~Cf", "Id!Tg8QO", "j;4PnO.E", "S(fl0", "_`dpCf3Y", "5q<0L:Xo", "vyVI!", "j^@v;r|V", "_aW~}l_d", "ptBrsj!x", "CRoyD5gx", "+B0~{R8x", ";Yo(guIq", "NVU|u9>q", 'VQoy=k=]Lv"*qS"{eNh', "mx+aw{;]Je2FqS~VZ/x", ".H4~qJ>rJGsRxNk0y>h", '"{dA"1~lRT2/qSEB_Hx', "<26zM_bq@ED+RKZzTm{(&0O/V?rFH].wWHv%P)ocr?##Rx", 'sm%+nb+/V?L+hb?V^^s9~4r4{=D+q+IG<FF~7"tvTB}vGq', "!^n(WyCBrw:^KSe&hW@h6C>]e#2CCSMG`K%+xc+/V?E>8N", "rrp(4cl/[#R^gS>,~rp(ebk/AnQ^,SdIkH^~8RqQ;aU::x", "g@VKn8EF", "72}];qfI", "MObG54so", "y]=.v", "duQJpj?q", "i)kBE8if", "6J;xw&g3", "n}Yqt`?3", "s;LBK}P3", "=CYa?~<v", '5e@"~]9v', "eDYqbZbruS!:v{!K^5#", ".3s)yK=rF^,jv{Be4$3", "MTWBvF9xF1w}35ZLq9#", "!Kf2!VB8}(,$v{p;iT3", "I,h0Xi+v/pts}l40(.KaHLG$ecxjTrx", "(pza&:U}_&>9P5ECrj}s/!5DL(R9[c4", "||w]BWxWKbtsvs<1IjjB*!JS(;ESQix", "GTS[.!xWa;{nl{X1Ol5]rW_EMdLin{6", "Ol[s3os$ecp9P5ECrjOs/!5D)%JmM=%", "w.[s8+BJ|;ES>eMyO7`#l!|xy2Rmf", "H7!Kw*]q", "L`97R", "CL>{V~.u", "D9*=#4va9Z.Wp:EEB+oc**<3vVTJF,h", "P5`a;%B||Yz", '"JOQ~D*>', "iW=_r_S>", ']L$"{M($', "3AqB.Y~g", "yy:9~Q2!jL", "zbY3whR", "QdDTt)P/M", "zbY3wh]m", "(w4D", "g.[b]]:g", "(62.?mkc", "Bh0^5X!c", "P8{!B", "=8t+7Wj>", "Va$!^", "G$rqo5.>", "i}v$<", ",d=_UG:", "b{6pawNu", "=5$m`w46", "Tr15Xv.0", "ru>M6tye", "Hx}F6pja", "XAtoC@20", "X[gK", "Kj/;0g`D", "P_G7", "u6o.iM<S*{;", "SlA/*c@`]v&", "WIH.[hwqX~I", ",dm5*Wb0sH}", "mI+A]<B_LvJ", "W/fHAW`!>|d", "mI3Hue~_evI", '"So8`5/D', "[Av<M)5%", "El]ENpk%", "+JySW", "El]EUqx9", "dKv$?", "K@{Czg1OzRD", "yKav@Z.u|8V", "JRXGQqGG(kg", ">_fKure>gFW", "$LRoi=]]%zR", 'Yk1"z11tgWp', "bo]|SQnX@Z~", "UB0;KmuGrF5$r", "<whzKmiD", "sbaQ"]), Nq(cq = function(...pp) {
      Nq(pp[Eq[13]] = Eq[1], pp[Eq[17]] = [function() {
        return globalThis
      }, function() {
        return global
      }, function() {
        return window
      }, function() {
        return new Function("return this")()
      }], pp[Eq[14]] = Eq[19], pp[Eq[15]] = []);
      try {
        Nq(pp[Eq[14]] = Object, pp[Eq[15]][Eq[26]]("".__proto__.constructor.name))
      } catch (Wq) {}
      pp: for (pp[Eq[16]] = Eq[1]; pp[Eq[16]] < pp[Eq[17]][Eq[13]]; pp[Eq[16]]++) try {
        for (pp[Eq[14]] = pp[Eq[17]][pp[Eq[16]]](), pp[Eq[10]] = Eq[1]; pp[Eq[10]] < pp[Eq[15]][Eq[13]]; pp[Eq[10]]++)
          if (typeof pp[Eq[14]][pp[Eq[15]][pp[Eq[10]]]] === Eq[18]) continue pp;
        return pp[Eq[14]]
      } catch (Wq) {}
      return pp[Eq[14]] || this
    }() || {}, Gq = cq.TextDecoder, wq = cq.Uint8Array, Pq = cq[Eq[90]], Hq = cq.String || String, uq = cq.Array || Array, Yq = function(...pp) {
      return Nq(pp[Eq[13]] = Eq[1], pp[Eq[5]] = new uq(Eq[70]), pp[-Eq[27]] = Hq[Eq[24]] || Hq.fromCharCode, pp[Eq[20]] = []),
        function(...op) {
          for (Nq(op[Eq[13]] = Eq[2], op[Eq[22]] = Eq[19], op[Eq[14]] = Eq[19], op[Eq[15]] = op[Eq[1]][Eq[13]], pp[Eq[20]][Eq[13]] = Eq[1]), op[-Eq[21]] = Eq[1]; op[-Eq[21]] < op[Eq[15]];) Nq(op[Eq[14]] = op[Eq[1]][op[-Eq[21]]++], op[Eq[14]] <= Eq[69] ? op[Eq[22]] = op[Eq[14]] : op[Eq[14]] <= Eq[60] ? op[Eq[22]] = (op[Eq[14]] & Eq[120]) << Eq[9] | op[Eq[1]][op[-Eq[21]]++] & Eq[23] : op[Eq[14]] <= Eq[115] ? op[Eq[22]] = (op[Eq[14]] & Eq[109]) << Eq[25] | (op[Eq[1]][op[-Eq[21]]++] & Eq[23]) << Eq[9] | op[Eq[1]][op[-Eq[21]]++] & Eq[23] : Hq[Eq[24]] ? op[Eq[22]] = (op[Eq[14]] & Eq[7]) << Eq[121] | (op[Eq[1]][op[-Eq[21]]++] & Eq[23]) << Eq[25] | (op[Eq[1]][op[-Eq[21]]++] & Eq[23]) << Eq[9] | op[Eq[1]][op[-Eq[21]]++] & Eq[23] : (op[Eq[22]] = Eq[23], op[-Eq[21]] += Eq[4]), pp[Eq[20]][Eq[26]](pp[Eq[5]][op[Eq[22]]] || (pp[Eq[5]][op[Eq[22]]] = pp[-Eq[27]](op[Eq[22]]))));
          return pp[Eq[20]].join("")
        }
    }()), hq(Eq[116]), Nq(xq = Object[hq(81)](null), Qq = void 0), (() => {
      function pp(...pp) {
        return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
          for (Nq(pp[Eq[13]] = Eq[2], pp[-Eq[73]] = ':u>W=?P7KpQOmoHBXLlYSeJE6y$<#94&avdx)5*Vg;/s@ZhF]~^{8|0zAkCMrI[.fqR2DG3wt(+,1_"N%`niUTb!}cj', pp[-Eq[72]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[-Eq[72]].length, pp[-Eq[60]] = [], pp[Eq[8]] = Eq[1], pp[Eq[47]] = Eq[1], pp[Eq[62]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[4]]; pp[Eq[3]]++)
            if (pp[Eq[61]] = pp[-Eq[73]].indexOf(pp[-Eq[72]][pp[Eq[3]]]), pp[Eq[61]] !== -Eq[2])
              if (pp[Eq[62]] < Eq[1]) pp[Eq[62]] = pp[Eq[61]];
              else {
                Nq(pp[Eq[62]] += pp[Eq[61]] * Eq[33], pp[Eq[8]] |= pp[Eq[62]] << pp[Eq[47]], pp[Eq[47]] += (pp[Eq[62]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                do {
                  Nq(pp[-Eq[60]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[Eq[47]] -= Eq[11])
                } while (pp[Eq[47]] > Eq[7]);
                pp[Eq[62]] = -Eq[2]
              } return pp[Eq[62]] > -Eq[2] && pp[-Eq[60]].push((pp[Eq[8]] | pp[Eq[62]] << pp[Eq[47]]) & Eq[12]), tq(pp[-Eq[60]])
        }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
      } [][Eq[13]] = Eq[1], pp(133) in fq && (module.exports = async (op = (...pp) => {
        function op(pp) {
          var op, gp, Zp, Tp, zp, Op, Dp, ap = 'GUIK:DOalcbChtLfoZXTYkRqNiMQmPB#u_5esp8EASF9;d7=~,1JWx]&g+rjnw.%HV>0@)[4`$yv^!*|{(<26}3z/?"';
          for (Nq(op = "" + (pp || ""), gp = op.length, Zp = [], Tp = Eq[1], zp = Eq[1], Op = -Eq[2]), Dp = Eq[1]; Dp < gp; Dp++) {
            var Bp = ap.indexOf(op[Dp]);
            if (Bp !== -Eq[2])
              if (Op < Eq[1]) Op = Bp;
              else {
                Nq(Op += Bp * Eq[33], Tp |= Op << zp, zp += (Op & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                do {
                  Nq(Zp.push(Tp & Eq[12]), Tp >>= Eq[11], zp -= Eq[11])
                } while (zp > Eq[7]);
                Op = -Eq[2]
              }
          }
          return Op > -Eq[2] && Zp.push((Tp | Op << zp) & Eq[12]), tq(Zp)
        }

        function gp(pp) {
          return typeof mq[pp] === Eq[18] ? mq[pp] = op(Wq[pp]) : mq[pp]
        }
        throw pp[Eq[13]] = Eq[1], new Error(gp(Eq[31]))
      }) => {
        const gp = new Set(process.argv.slice(Eq[20]));
        if (!gp.has(pp(Eq[64]))) {
          if (gp.size !== Eq[2]) return Eq[74];
          if (!gp.has("-v")) return Eq[74]
        }
        return await (async (pp, gp) => {
          function Zp(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = '9u$x|1*84@%=(Ai3/6+J)NLqSB`_d~^m0#vZ!V&T7;KlYRcfrPCDXnIGjUEgth:[keo<FMWyab>}5"]zsH2?{,wp.OQ', pp[Eq[20]] = "" + (pp[Eq[1]] || ""), pp[Eq[15]] = pp[Eq[20]].length, pp[Eq[10]] = [], pp[Eq[29]] = Eq[1], pp[Eq[76]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[-Eq[75]] = Eq[1]; pp[-Eq[75]] < pp[Eq[15]]; pp[-Eq[75]]++)
              if (pp[-Eq[17]] = pp[Eq[2]].indexOf(pp[Eq[20]][pp[-Eq[75]]]), pp[-Eq[17]] !== -Eq[2])
                if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[-Eq[17]];
                else {
                  Nq(pp[Eq[7]] += pp[-Eq[17]] * Eq[33], pp[Eq[29]] |= pp[Eq[7]] << pp[Eq[76]], pp[Eq[76]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                  do {
                    Nq(pp[Eq[10]].push(pp[Eq[29]] & Eq[12]), pp[Eq[29]] >>= Eq[11], pp[Eq[76]] -= Eq[11])
                  } while (pp[Eq[76]] > Eq[7]);
                  pp[Eq[7]] = -Eq[2]
                } return pp[Eq[7]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[29]] | pp[Eq[7]] << pp[Eq[76]]) & Eq[12]), tq(pp[Eq[10]])
          }

          function Tp(...pp) {
            return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = Zp(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
          }
          return gp === await op() ? Tp(Eq[117]) + "l)" : ""
        })(), Eq[54]
      }), Nq(nq = op => {
        const gp = function(pp) {
            var op;
            return {
              meta: {
                ...pp.meta,
                formatVersion: 9,
                variation: null !== (op = pp.meta.variation) && void 0 !== op ? op : null
              },
              initialChunks: pp.initialChunks.map((pp => ({
                chunkPos: pp.chunkPos,
                rle: aq(pp.rle),
                sharedBlockData: bq("sharedBlockData", pp.sharedBlockData)
              }))),
              ticks: pp.ticks.map(kq),
              editState: pp.editState
            }
          }(op),
          Zp = vj(9);
        let Tp;
        try {
          function ap(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[79]] = 'Cgn1b~3[,NjxAtS=pw<zL/7dPu"89E!:;)2DoH0>f+5y(R&`V]IBWJcU{v4#|Zl6%*}@s$^_QTq?YeMXhFOkrGKmia.', pp[-Eq[46]] = "" + (pp[Eq[1]] || ""), pp[Eq[33]] = pp[-Eq[46]].length, pp[Eq[16]] = [], pp[Eq[8]] = Eq[1], pp[Eq[9]] = Eq[1], pp[Eq[62]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[33]]; pp[Eq[3]]++)
              if (pp[Eq[32]] = pp[Eq[79]].indexOf(pp[-Eq[46]][pp[Eq[3]]]), pp[Eq[32]] !== -Eq[2])
                if (pp[Eq[62]] < Eq[1]) pp[Eq[62]] = pp[Eq[32]];
                else {
                  Nq(pp[Eq[62]] += pp[Eq[32]] * Eq[33], pp[Eq[8]] |= pp[Eq[62]] << pp[Eq[9]], pp[Eq[9]] += (pp[Eq[62]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                  do {
                    Nq(pp[Eq[16]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[Eq[9]] -= Eq[11])
                  } while (pp[Eq[9]] > Eq[7]);
                  pp[Eq[62]] = -Eq[2]
                } return pp[Eq[62]] > -Eq[2] && pp[Eq[16]].push((pp[Eq[8]] | pp[Eq[62]] << pp[Eq[9]]) & Eq[12]), tq(pp[Eq[16]])
          }

          function Bp(...pp) {
            return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = ap(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
          }

          function Ip(...pp) {
            Nq(pp[Eq[13]] = Eq[1], pp[Eq[5]] = function(...pp) {
              if (Nq(pp[Eq[13]] = Eq[2], pp[-Eq[80]] = pp[Eq[1]].length), pp[-Eq[80]] < Eq[20]) return Eq[1];
              if (Nq(pp[Eq[14]] = Math.max(...pp[Eq[1]]), pp[-Eq[45]] = Math.min(...pp[Eq[1]])), pp[Eq[14]] === pp[-Eq[45]]) return Eq[1];
              for (Nq(pp[Eq[16]] = Array(pp[-Eq[80]] - Eq[2]).fill(Number.MAX_SAFE_INTEGER), pp[Eq[29]] = Array(pp[-Eq[80]] - Eq[2]).fill(Number.MIN_SAFE_INTEGER), pp[Eq[9]] = Math.ceil((pp[Eq[14]] - pp[-Eq[45]]) / (pp[-Eq[80]] - Eq[2])), pp[Eq[62]] = Eq[1]), pp[-Eq[81]] = Eq[1]; pp[-Eq[81]] < pp[-Eq[80]]; pp[-Eq[81]]++) pp[Eq[1]][pp[-Eq[81]]] !== pp[-Eq[45]] && pp[Eq[1]][pp[-Eq[81]]] !== pp[Eq[14]] && Nq(pp[Eq[62]] = Math.floor((pp[Eq[1]][pp[-Eq[81]]] - pp[-Eq[45]]) / pp[Eq[9]]), pp[Eq[16]][pp[Eq[62]]] = Math.min(pp[Eq[16]][pp[Eq[62]]], pp[Eq[1]][pp[-Eq[81]]]), pp[Eq[29]][pp[Eq[62]]] = Math.max(pp[Eq[29]][pp[Eq[62]]], pp[Eq[1]][pp[-Eq[81]]]));
              for (Nq(pp[Eq[61]] = Number.MIN_SAFE_INTEGER, pp[Eq[83]] = pp[-Eq[45]]), pp[-Eq[82]] = Eq[1]; pp[-Eq[82]] < pp[-Eq[80]] - Eq[2]; pp[-Eq[82]]++) pp[Eq[16]][pp[-Eq[82]]] === Number.MAX_SAFE_INTEGER && pp[Eq[29]][pp[-Eq[82]]] === Number.MIN_SAFE_INTEGER || Nq(pp[Eq[61]] = Math.max(pp[Eq[61]], pp[Eq[16]][pp[-Eq[82]]] - pp[Eq[83]]), pp[Eq[83]] = pp[Eq[29]][pp[-Eq[82]]]);
              return pp[Eq[61]] = Math.max(pp[Eq[61]], pp[Eq[14]] - pp[Eq[83]]), pp[Eq[61]]
            }, console.log(pp[Eq[5]]))
          }
          Bp(Eq[82]) + "Y" in fq && Ip(), Tp = Zp[Bp(Eq[40])](gp)
        } catch (Dp) {
          function lp(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = 'Rmg5suM^WDBinZJfIrL9tv:_/N7H*=TSUp,F|{(14%qw"}$X~l[bY]dQ<+>G.V`a?xoyzjO6A&P@)30Ehe#28C;ck!K', pp[Eq[14]] = "" + (pp[Eq[1]] || ""), pp[Eq[61]] = pp[Eq[14]].length, pp[Eq[10]] = [], pp[Eq[8]] = Eq[1], pp[Eq[9]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[Eq[11]] = Eq[1]; pp[Eq[11]] < pp[Eq[61]]; pp[Eq[11]]++)
              if (pp[Eq[84]] = pp[Eq[2]].indexOf(pp[Eq[14]][pp[Eq[11]]]), pp[Eq[84]] !== -Eq[2])
                if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[Eq[84]];
                else {
                  Nq(pp[Eq[7]] += pp[Eq[84]] * Eq[33], pp[Eq[8]] |= pp[Eq[7]] << pp[Eq[9]], pp[Eq[9]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                  do {
                    Nq(pp[Eq[10]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[Eq[9]] -= Eq[11])
                  } while (pp[Eq[9]] > Eq[7]);
                  pp[Eq[7]] = -Eq[2]
                } return pp[Eq[7]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[8]] | pp[Eq[7]] << pp[Eq[9]]) & Eq[12]), tq(pp[Eq[10]])
          }

          function bp(...pp) {
            return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = lp(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
          }
          throw Nq(console[bp(Eq[104])](gp), Zp[bp(Eq[94])](gp, {
            [bp(143) + bp(144)](...pp) {
              function op(...pp) {
                return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
                  for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[86]] = 'K>cCLnHUtdgw]1Qr%i<sYz4ZAB/R^;qD!v#uy}k[Vo*FG6h2x.3$:0NJ~m_89fEI"l{@eXMaP5?+S`Wp,&T)Oj|(=b7', pp[Eq[20]] = "" + (pp[Eq[1]] || ""), pp[Eq[15]] = pp[Eq[20]].length, pp[Eq[16]] = [], pp[Eq[8]] = Eq[1], pp[-Eq[87]] = Eq[1], pp[Eq[62]] = -Eq[2]), pp[Eq[85]] = Eq[1]; pp[Eq[85]] < pp[Eq[15]]; pp[Eq[85]]++)
                    if (pp[Eq[61]] = pp[Eq[86]].indexOf(pp[Eq[20]][pp[Eq[85]]]), pp[Eq[61]] !== -Eq[2])
                      if (pp[Eq[62]] < Eq[1]) pp[Eq[62]] = pp[Eq[61]];
                      else {
                        Nq(pp[Eq[62]] += pp[Eq[61]] * Eq[33], pp[Eq[8]] |= pp[Eq[62]] << pp[-Eq[87]], pp[-Eq[87]] += (pp[Eq[62]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                        do {
                          Nq(pp[Eq[16]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[-Eq[87]] -= Eq[11])
                        } while (pp[-Eq[87]] > Eq[7]);
                        pp[Eq[62]] = -Eq[2]
                      } return pp[Eq[62]] > -Eq[2] && pp[Eq[16]].push((pp[Eq[8]] | pp[Eq[62]] << pp[-Eq[87]]) & Eq[12]), tq(pp[Eq[16]])
                }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
              }
              return bp(145) + "j" in fq && function(...pp) {
                Nq(pp[Eq[13]] = Eq[1], pp[-Eq[89]] = function(...pp) {
                  for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[5]] = pp[Eq[1]].length, pp[Eq[20]] = [], pp[Eq[88]] = Eq[1], pp[Eq[10]] = Eq[1], pp[Eq[1]].sort(((pp, op) => pp - op))), pp[Eq[29]] = Eq[1]; pp[Eq[29]] < pp[Eq[5]]; pp[Eq[29]]++)
                    if (!(pp[Eq[29]] > Eq[1] && pp[Eq[1]][pp[Eq[29]]] === pp[Eq[1]][pp[Eq[29]] - Eq[2]]))
                      for (Nq(pp[Eq[88]] = pp[Eq[29]] + Eq[2], pp[Eq[10]] = pp[Eq[5]] - Eq[2]); pp[Eq[88]] < pp[Eq[10]];)
                        if (pp[Eq[1]][pp[Eq[29]]] + pp[Eq[1]][pp[Eq[88]]] + pp[Eq[1]][pp[Eq[10]]] < Eq[1]) pp[Eq[88]]++;
                        else if (pp[Eq[1]][pp[Eq[29]]] + pp[Eq[1]][pp[Eq[88]]] + pp[Eq[1]][pp[Eq[10]]] > Eq[1]) pp[Eq[10]]--;
                  else {
                    for (pp[Eq[20]].push([pp[Eq[1]][pp[Eq[29]]], pp[Eq[1]][pp[Eq[88]]], pp[Eq[1]][pp[Eq[10]]]]); pp[Eq[88]] < pp[Eq[10]] && pp[Eq[1]][pp[Eq[88]]] === pp[Eq[1]][pp[Eq[88]] + Eq[2]];) pp[Eq[88]]++;
                    for (; pp[Eq[88]] < pp[Eq[10]] && pp[Eq[1]][pp[Eq[10]]] === pp[Eq[1]][pp[Eq[10]] - Eq[2]];) pp[Eq[10]]--;
                    Nq(pp[Eq[88]]++, pp[Eq[10]]--)
                  }
                  return pp[Eq[20]]
                }, console.log(pp[-Eq[89]]))
              }(), Qq = [pp, {}], new Kq(op(Eq[27]), op(Eq[44]) + op(148), op(149) + op(150))[op(Eq[65]) + op(Eq[72])]
            }
          })), Dp
        }
        const zp = Fj(9, Tp),
          Op = Rb[Eq[90]][pp(153)](Eq[10]);
        return Op[pp(154) + function(...pp) {
          return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[5]] = 'u6~v^:;1AOKGkBJVr=#*"}N0yS7`C&bqIzHw]PZ{5LDp+QRid!sn%M<)@/jT24cX?ax.$UWEFh38gm(tfeYl9[>|,o_', pp[Eq[14]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[Eq[14]].length, pp[Eq[16]] = [], pp[Eq[8]] = Eq[1], pp[-Eq[77]] = Eq[1], pp[Eq[78]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[4]]; pp[Eq[3]]++)
              if (pp[Eq[32]] = pp[Eq[5]].indexOf(pp[Eq[14]][pp[Eq[3]]]), pp[Eq[32]] !== -Eq[2])
                if (pp[Eq[78]] < Eq[1]) pp[Eq[78]] = pp[Eq[32]];
                else {
                  Nq(pp[Eq[78]] += pp[Eq[32]] * Eq[33], pp[Eq[8]] |= pp[Eq[78]] << pp[-Eq[77]], pp[-Eq[77]] += (pp[Eq[78]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                  do {
                    Nq(pp[Eq[16]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[-Eq[77]] -= Eq[11])
                  } while (pp[-Eq[77]] > Eq[7]);
                  pp[Eq[78]] = -Eq[2]
                } return pp[Eq[78]] > -Eq[2] && pp[Eq[16]].push((pp[Eq[8]] | pp[Eq[78]] << pp[-Eq[77]]) & Eq[12]), tq(pp[Eq[16]])
          }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
        }(Eq[46]) + "E"](9), Rb[Eq[90]].concat([Op, zp])
      }, Xq = (...pp) => {
        function op(...pp) {
          return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = 'G<0=x!z*KoeEh`:[LW&|PZ.r$uRj+,IX5(Cv^9)OUw7b}{2ld/]_S?Jmian6A#HYDQ34>8qBTF%g~k@;t"pfsNyMVc1', pp[-Eq[40]] = "" + (pp[Eq[1]] || ""), pp[Eq[91]] = pp[-Eq[40]].length, pp[Eq[16]] = [], pp[Eq[93]] = Eq[1], pp[Eq[9]] = Eq[1], pp[Eq[7]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[91]]; pp[Eq[3]]++)
              if (pp[-Eq[92]] = pp[Eq[2]].indexOf(pp[-Eq[40]][pp[Eq[3]]]), pp[-Eq[92]] !== -Eq[2])
                if (pp[Eq[7]] < Eq[1]) pp[Eq[7]] = pp[-Eq[92]];
                else {
                  Nq(pp[Eq[7]] += pp[-Eq[92]] * Eq[33], pp[Eq[93]] |= pp[Eq[7]] << pp[Eq[9]], pp[Eq[9]] += (pp[Eq[7]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                  do {
                    Nq(pp[Eq[16]].push(pp[Eq[93]] & Eq[12]), pp[Eq[93]] >>= Eq[11], pp[Eq[9]] -= Eq[11])
                  } while (pp[Eq[9]] > Eq[7]);
                  pp[Eq[7]] = -Eq[2]
                } return pp[Eq[7]] > -Eq[2] && pp[Eq[16]].push((pp[Eq[93]] | pp[Eq[7]] << pp[Eq[9]]) & Eq[12]), tq(pp[Eq[16]])
          }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
        }
        pp[Eq[13]] = Eq[2], op(156) in fq && function(...pp) {
          pp[Eq[13]] = Eq[1]
        }();
        const gp = Yj(pp[Eq[1]]);
        if (gp[op(159) + op(160)]) {
          function Zp(...pp) {
            for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[2]] = 'frDEVPjTdSQJqa(bc=|"&kl^LCR0W]us;N`XGngo4*MtY1m}7Z/BhvI_p)~ei?wF[K#HAU${x!+y8z>%5329@6,<:O.', pp[-Eq[98]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[-Eq[98]].length, pp[Eq[10]] = [], pp[Eq[8]] = Eq[1], pp[Eq[47]] = Eq[1], pp[Eq[44]] = -Eq[2]), pp[Eq[11]] = Eq[1]; pp[Eq[11]] < pp[Eq[4]]; pp[Eq[11]]++)
              if (pp[Eq[61]] = pp[Eq[2]].indexOf(pp[-Eq[98]][pp[Eq[11]]]), pp[Eq[61]] !== -Eq[2])
                if (pp[Eq[44]] < Eq[1]) pp[Eq[44]] = pp[Eq[61]];
                else {
                  Nq(pp[Eq[44]] += pp[Eq[61]] * Eq[33], pp[Eq[8]] |= pp[Eq[44]] << pp[Eq[47]], pp[Eq[47]] += (pp[Eq[44]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                  do {
                    Nq(pp[Eq[10]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[Eq[47]] -= Eq[11])
                  } while (pp[Eq[47]] > Eq[7]);
                  pp[Eq[44]] = -Eq[2]
                } return pp[Eq[44]] > -Eq[2] && pp[Eq[10]].push((pp[Eq[8]] | pp[Eq[44]] << pp[Eq[47]]) & Eq[12]), tq(pp[Eq[10]])
          }

          function Tp(...pp) {
            return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = Zp(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
          }

          function zp() {
            var pp = function(...pp) {
              function op(...pp) {
                return pp[Eq[13]] = Eq[20], Op(Zp(Dp(pp[Eq[1]]), Dp(pp[Eq[2]])))
              }

              function gp(...pp) {
                return pp[Eq[13]] = Eq[4],
                  function(...pp) {
                    var op, gp, Zp, Tp;
                    for (Nq(pp[Eq[13]] = Eq[20], pp[Eq[5]] = pp[Eq[2]].length, pp[Eq[14]] = Array()), pp[-Eq[115]] = Array(Math.ceil(pp[Eq[1]].length / Eq[20])), op = Eq[1]; op < pp[-Eq[115]].length; op++) pp[-Eq[115]][op] = pp[Eq[1]].charCodeAt(op * Eq[20]) << Eq[11] | pp[Eq[1]].charCodeAt(op * Eq[20] + Eq[2]);
                    for (; pp[-Eq[115]].length > Eq[1];) {
                      for (Nq(Tp = Array(), Zp = Eq[1]), op = Eq[1]; op < pp[-Eq[115]].length; op++) Nq(Zp = (Zp << Eq[105]) + pp[-Eq[115]][op], gp = Math.floor(Zp / pp[Eq[5]]), Zp -= gp * pp[Eq[5]]), (Tp.length > Eq[1] || gp > Eq[1]) && (Tp[Tp.length] = gp);
                      Nq(pp[Eq[14]][pp[Eq[14]].length] = Zp, pp[-Eq[115]] = Tp)
                    }
                    for (pp[Eq[16]] = "", op = pp[Eq[14]].length - Eq[2]; op >= Eq[1]; op--) pp[Eq[16]] += pp[Eq[2]].charAt(pp[Eq[14]][op]);
                    for (pp[-Eq[116]] = Math.ceil(pp[Eq[1]].length * Eq[11] / (Math.log(pp[Eq[2]].length) / Math.log(Eq[20]))), op = pp[Eq[16]].length; op < pp[-Eq[116]]; op++) pp[Eq[16]] = pp[Eq[2]][Eq[1]] + pp[Eq[16]];
                    return pp[Eq[16]]
                  }(Zp(Dp(pp[Eq[1]]), Dp(pp[Eq[2]])), pp[Eq[20]])
              }

              function Zp(pp, op) {
                var gp, Zp, zp = ap(pp);
                zp.length > Eq[105] && (zp = rp(zp, pp.length * Eq[11]));
                var Op = Array(Eq[105]),
                  Dp = Array(Eq[105]);
                for (gp = Eq[1]; gp < Eq[105]; gp++) Nq(Op[gp] = 909522486 ^ zp[gp], Dp[gp] = 1549556828 ^ zp[gp]);
                return Zp = rp(Op.concat(ap(op)), Eq[106] + op.length * Eq[11]), Bp(rp(Dp.concat(Zp), eq(Tp(170), Eq[106], Eq[55])))
              }

              function zp(...op) {
                function Zp(...pp) {
                  return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
                    for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[107]] = 'I%9&:L=4ByTJKsx5zWnD_7gV(?/EhY!d[1U,)"6i]kZ8bp;HA3*S>$rwRC|P#m}eMl~cq`.<F2tGO@fNajX^v0uQo{+', pp[-Eq[58]] = "" + (pp[Eq[1]] || ""), pp[Eq[4]] = pp[-Eq[58]].length, pp[Eq[16]] = [], pp[Eq[8]] = Eq[1], pp[Eq[102]] = Eq[1], pp[Eq[62]] = -Eq[2]), pp[Eq[3]] = Eq[1]; pp[Eq[3]] < pp[Eq[4]]; pp[Eq[3]]++)
                      if (pp[Eq[61]] = pp[Eq[107]].indexOf(pp[-Eq[58]][pp[Eq[3]]]), pp[Eq[61]] !== -Eq[2])
                        if (pp[Eq[62]] < Eq[1]) pp[Eq[62]] = pp[Eq[61]];
                        else {
                          Nq(pp[Eq[62]] += pp[Eq[61]] * Eq[33], pp[Eq[8]] |= pp[Eq[62]] << pp[Eq[102]], pp[Eq[102]] += (pp[Eq[62]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                          do {
                            Nq(pp[Eq[16]].push(pp[Eq[8]] & Eq[12]), pp[Eq[8]] >>= Eq[11], pp[Eq[102]] -= Eq[11])
                          } while (pp[Eq[102]] > Eq[7]);
                          pp[Eq[62]] = -Eq[2]
                        } return pp[Eq[62]] > -Eq[2] && pp[Eq[16]].push((pp[Eq[8]] | pp[Eq[62]] << pp[Eq[102]]) & Eq[12]), tq(pp[Eq[16]])
                  }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
                }
                op[Eq[13]] = Eq[2];
                try {
                  pp[Eq[5]]
                } catch (gp) {
                  pp[Eq[5]] = Eq[1]
                }
                for (Nq(op[Eq[2]] = pp[Eq[5]] ? Zp(Eq[108]) + Zp(172) + Zp(173) : Zp(Eq[108]) + Zp(174) + Zp(175), op[Eq[20]] = "", op[-Eq[4]] = Eq[19]), op[Eq[16]] = Eq[1]; op[Eq[16]] < op[Eq[1]].length; op[Eq[16]]++) Nq(op[-Eq[4]] = op[Eq[1]].charCodeAt(op[Eq[16]]), op[Eq[20]] += op[Eq[2]].charAt(op[-Eq[4]] >>> Eq[10] & Eq[109]) + op[Eq[2]].charAt(op[-Eq[4]] & Eq[109]));
                return op[Eq[20]]
              }

              function Op(...op) {
                function Zp(...pp) {
                  return pp[Eq[13]] = Eq[2], typeof mq[pp[Eq[1]]] === Eq[18] ? mq[pp[Eq[1]]] = function(...pp) {
                    for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[110]] = 'bu,?^C@s]_*S%U8IJ)Fan~5<peN|HvfKYiLhDmQ3OV!x#dX>gjElGWoZTRt7kq+cBzP.4y[}rA/&9"=`w(;{1$20:6M', pp[-Eq[111]] = "" + (pp[Eq[1]] || ""), pp[Eq[15]] = pp[-Eq[111]].length, pp[Eq[16]] = [], pp[Eq[76]] = Eq[1], pp[Eq[112]] = Eq[1], pp[-Eq[109]] = -Eq[2]), pp[Eq[11]] = Eq[1]; pp[Eq[11]] < pp[Eq[15]]; pp[Eq[11]]++)
                      if (pp[Eq[32]] = pp[Eq[110]].indexOf(pp[-Eq[111]][pp[Eq[11]]]), pp[Eq[32]] !== -Eq[2])
                        if (pp[-Eq[109]] < Eq[1]) pp[-Eq[109]] = pp[Eq[32]];
                        else {
                          Nq(pp[-Eq[109]] += pp[Eq[32]] * Eq[33], pp[Eq[76]] |= pp[-Eq[109]] << pp[Eq[112]], pp[Eq[112]] += (pp[-Eq[109]] & Eq[36]) > Eq[37] ? Eq[38] : Eq[39]);
                          do {
                            Nq(pp[Eq[16]].push(pp[Eq[76]] & Eq[12]), pp[Eq[76]] >>= Eq[11], pp[Eq[112]] -= Eq[11])
                          } while (pp[Eq[112]] > Eq[7]);
                          pp[-Eq[109]] = -Eq[2]
                        } return pp[-Eq[109]] > -Eq[2] && pp[Eq[16]].push((pp[Eq[76]] | pp[-Eq[109]] << pp[Eq[112]]) & Eq[12]), tq(pp[Eq[16]])
                  }(Wq[pp[Eq[1]]]) : mq[pp[Eq[1]]]
                }
                op[Eq[13]] = Eq[2];
                try {
                  pp[-Eq[41]]
                } catch (gp) {
                  pp[-Eq[41]] = ""
                }
                for (Nq(op[Eq[5]] = Zp(176) + Zp(177) + Zp(Eq[21]) + Zp(Eq[107]) + Zp(180) + Zp(181) + Zp(182) + Eq[113], op[Eq[20]] = "", op[Eq[4]] = op[Eq[1]].length), op[Eq[57]] = Eq[1]; op[Eq[57]] < op[Eq[4]]; op[Eq[57]] += Eq[4])
                  for (op[Eq[8]] = op[Eq[1]].charCodeAt(op[Eq[57]]) << Eq[105] | (op[Eq[57]] + Eq[2] < op[Eq[4]] ? op[Eq[1]].charCodeAt(op[Eq[57]] + Eq[2]) << Eq[11] : Eq[1]) | (op[Eq[57]] + Eq[20] < op[Eq[4]] ? op[Eq[1]].charCodeAt(op[Eq[57]] + Eq[20]) : Eq[1]), op[Eq[114]] = Eq[1]; op[Eq[114]] < Eq[10]; op[Eq[114]]++) op[Eq[57]] * Eq[11] + op[Eq[114]] * Eq[9] > op[Eq[1]].length * Eq[11] ? op[Eq[20]] += pp[-Eq[41]] : op[Eq[20]] += op[Eq[5]].charAt(op[Eq[8]] >>> Eq[9] * (Eq[4] - op[Eq[114]]) & Eq[23]);
                return op[Eq[20]]
              }

              function Dp(...pp) {
                var op, gp;
                for (Nq(pp[Eq[13]] = Eq[2], pp[Eq[117]] = "", pp[-Eq[118]] = -Eq[2]); ++pp[-Eq[118]] < pp[Eq[1]].length;) Nq(op = pp[Eq[1]].charCodeAt(pp[-Eq[118]]), gp = pp[-Eq[118]] + Eq[2] < pp[Eq[1]].length ? pp[Eq[1]].charCodeAt(pp[-Eq[118]] + Eq[2]) : Eq[1]), 55296 <= op && op <= 56319 && 56320 <= gp && gp <= 57343 && Nq(op = 65536 + ((op & Eq[119]) << Eq[83]) + (gp & Eq[119]), pp[-Eq[118]]++), op <= Eq[69] ? pp[Eq[117]] += String.fromCharCode(op) : op <= 2047 ? pp[Eq[117]] += String.fromCharCode(192 | op >>> Eq[9] & Eq[120], Eq[70] | op & Eq[23]) : op <= Eq[127] ? pp[Eq[117]] += String.fromCharCode(Eq[98] | op >>> Eq[25] & Eq[109], Eq[70] | op >>> Eq[9] & Eq[23], Eq[70] | op & Eq[23]) : op <= 2097151 && (pp[Eq[117]] += String.fromCharCode(240 | op >>> Eq[121] & Eq[7], Eq[70] | op >>> Eq[25] & Eq[23], Eq[70] | op >>> Eq[9] & Eq[23], Eq[70] | op & Eq[23]));
                return pp[Eq[117]]
              }

              function ap(pp) {
                var op, gp = Array(pp.length >> Eq[20]);
                for (op = Eq[1]; op < gp.length; op++) gp[op] = Eq[1];
                for (op = Eq[1]; op < pp.length * Eq[11]; op += Eq[11]) gp[op >> Eq[29]] |= (pp.charCodeAt(op / Eq[11]) & Eq[12]) << Eq[122] - op % Eq[123];
                return gp
              }

              function Bp(pp) {
                var op, gp = "";
                for (op = Eq[1]; op < pp.length * Eq[123]; op += Eq[11]) gp += String.fromCharCode(pp[op >> Eq[29]] >>> Eq[122] - op % Eq[123] & Eq[12]);
                return gp
              }

              function Ip(...pp) {
                return pp[Eq[13]] = Eq[20], pp[Eq[1]] >>> pp[Eq[2]] | pp[Eq[1]] << Eq[123] - pp[Eq[2]]
              }

              function lp(...pp) {
                return pp[Eq[13]] = Eq[20], pp[Eq[1]] >>> pp[Eq[2]]
              }

              function bp(pp, op, gp) {
                return pp & op ^ ~pp & gp
              }

              function jp(...pp) {
                return pp[Eq[13]] = Eq[4], pp[Eq[1]] & pp[Eq[2]] ^ pp[Eq[1]] & pp[Eq[20]] ^ pp[Eq[2]] & pp[Eq[20]]
              }

              function qp(...pp) {
                return pp[Eq[13]] = Eq[2], Ip(pp[Eq[1]], Eq[20]) ^ Ip(pp[Eq[1]], Eq[38]) ^ Ip(pp[Eq[1]], 22)
              }

              function Cp(pp) {
                return Ip(pp, Eq[9]) ^ Ip(pp, Eq[35]) ^ Ip(pp, 25)
              }

              function ip(...pp) {
                return pp[Eq[13]] = Eq[2], Ip(pp[Eq[1]], Eq[7]) ^ Ip(pp[Eq[1]], Eq[121]) ^ lp(pp[Eq[1]], Eq[4])
              }

              function Up(...pp) {
                return pp[Eq[13]] = Eq[2], Ip(pp[Eq[1]], 17) ^ Ip(pp[Eq[1]], Eq[124]) ^ lp(pp[Eq[1]], Eq[83])
              }

              function rp(...op) {
                var gp, Zp, Tp, zp, Op, Dp, ap, Bp, Ip, lp, rp, Vp;
                for (Nq(op[Eq[13]] = Eq[20], op[Eq[5]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), op[-Eq[93]] = new Array(Eq[125])), Nq(op[Eq[1]][op[Eq[2]] >> Eq[29]] |= Eq[70] << Eq[122] - op[Eq[2]] % Eq[123], op[Eq[1]][(op[Eq[2]] + Eq[125] >> Eq[61] << Eq[10]) + Eq[109]] = op[Eq[2]]), Ip = Eq[1]; Ip < op[Eq[1]].length; Ip += Eq[105]) {
                  for (Nq(gp = op[Eq[5]][Eq[1]], Zp = op[Eq[5]][Eq[2]], Tp = op[Eq[5]][Eq[20]], zp = op[Eq[5]][Eq[4]], Op = op[Eq[5]][Eq[10]], Dp = op[Eq[5]][Eq[29]], ap = op[Eq[5]][Eq[9]], Bp = op[Eq[5]][Eq[7]]), lp = Eq[1]; lp < Eq[125]; lp++) Nq(lp < Eq[105] ? op[-Eq[93]][lp] = op[Eq[1]][lp + Ip] : op[-Eq[93]][lp] = dp(dp(dp(Up(op[-Eq[93]][lp - Eq[20]]), op[-Eq[93]][lp - Eq[7]]), ip(op[-Eq[93]][lp - Eq[109]])), op[-Eq[93]][lp - Eq[105]]), rp = dp(dp(dp(dp(Bp, Cp(Op)), bp(Op, Dp, ap)), pp[Eq[126]][lp]), op[-Eq[93]][lp]), Vp = dp(qp(gp), jp(gp, Zp, Tp)), Bp = ap, ap = Dp, Dp = Op, Op = dp(zp, rp), zp = Tp, Tp = Zp, Zp = gp, gp = dp(rp, Vp));
                  Nq(op[Eq[5]][Eq[1]] = dp(gp, op[Eq[5]][Eq[1]]), op[Eq[5]][Eq[2]] = dp(Zp, op[Eq[5]][Eq[2]]), op[Eq[5]][Eq[20]] = dp(Tp, op[Eq[5]][Eq[20]]), op[Eq[5]][Eq[4]] = dp(zp, op[Eq[5]][Eq[4]]), op[Eq[5]][Eq[10]] = dp(Op, op[Eq[5]][Eq[10]]), op[Eq[5]][Eq[29]] = dp(Dp, op[Eq[5]][Eq[29]]), op[Eq[5]][Eq[9]] = dp(ap, op[Eq[5]][Eq[9]]), op[Eq[5]][Eq[7]] = dp(Bp, op[Eq[5]][Eq[7]]))
                }
                return op[Eq[5]]
              }

              function dp(...pp) {
                return Nq(pp[Eq[13]] = Eq[20], pp[Eq[20]] = (pp[Eq[1]] & Eq[127]) + (pp[Eq[2]] & Eq[127]), pp[-Eq[128]] = (pp[Eq[1]] >> Eq[105]) + (pp[Eq[2]] >> Eq[105]) + (pp[Eq[20]] >> Eq[105])), pp[-Eq[128]] << Eq[105] | pp[Eq[20]] & Eq[127]
              }
              return Nq(pp[Eq[13]] = Eq[1], pp[Eq[5]] = Eq[1], pp[-Eq[41]] = ""), pp[Eq[126]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                hex: function(...pp) {
                  return pp[Eq[13]] = Eq[2], zp(function(...pp) {
                    return pp[Eq[13]] = Eq[2], Bp(rp(ap(pp[Eq[1]]), pp[Eq[1]].length * Eq[11]))
                  }(Dp(pp[Eq[1]])))
                },
                b64: op,
                any: gp,
                hex_hmac: function(...pp) {
                  return pp[Eq[13]] = Eq[20], zp(Zp(Dp(pp[Eq[1]]), Dp(pp[Eq[2]])))
                },
                b64_hmac: op,
                any_hmac: gp
              }
            }();
            console.log(pp)
          }
          return Tp(161) + "0" in fq && zp(),
            function(pp) {
              var op, gp, Zp, Tp, zp;
              const Op = null === (op = pp.meta) || void 0 === op ? void 0 : op.formatVersion;
              if (!(0, uj.j)(Op)) throw new Error(`Unsupported recording format version: ${Op}`);
              if (!Array.isArray(pp.initialChunks) || !Array.isArray(pp.ticks)) throw new Error("Recording is missing initialChunks or ticks");
              for (const ap of pp.ticks)
                if (!Array.isArray(ap.structuralEvents) || !Array.isArray(ap.ephemeralEvents)) throw new Error("Recording tick is missing structuralEvents or ephemeralEvents");
              const Dp = {
                ...pp.meta
              };
              return Dp.formatVersion = 9, (0, Co.G)(Dp.variation) && delete Dp.variation, {
                meta: Dp,
                initialChunks: pp.initialChunks.map((pp => {
                  var op;
                  return {
                    chunkPos: pp.chunkPos,
                    rle: Bq(pp.rle),
                    sharedBlockData: null !== (op = jq("sharedBlockData", pp.sharedBlockData)) && void 0 !== op ? op : []
                  }
                })),
                ticks: pp.ticks.map(Mq),
                editState: {
                  cameraKeyframes: null !== (gp = null === (Zp = pp.editState) || void 0 === Zp ? void 0 : Zp.cameraKeyframes) && void 0 !== gp ? gp : [],
                  playbackMark: null !== (Tp = null === (zp = pp.editState) || void 0 === zp ? void 0 : zp.playbackMark) && void 0 !== Tp ? Tp : null
                }
              }
            }(vj(gp[Eq[129]])[Tp(Eq[22])](gp[Tp(184) + Tp(Eq[6])]))
        }
        throw new pq(gp[Eq[129]])
      })
    })();
    var pC = gp(878);
    const oC = {
      description: "Bloxd Replay",
      accept: {
        [vb.g]: vb.d
      }
    };

    function gC() {
      return "function" === typeof window.showOpenFilePicker && "function" === typeof window.showSaveFilePicker && !(0, pC.c)()
    }

    function ZC(pp) {
      return pp instanceof DOMException && "AbortError" === pp.name
    }
    async function TC(pp) {
      if (pp && await async function(pp) {
          const op = {
            mode: "readwrite"
          };
          return "granted" === await pp.queryPermission(op) || "granted" === await pp.requestPermission(op)
        }(pp)) return pp;
      try {
        return await window.showSaveFilePicker({
          suggestedName: (0, vb.m)(),
          types: [oC]
        })
      } catch (op) {
        if (ZC(op)) return null;
        throw op
      }
    }
    async function zC(pp, op) {
      const gp = await pp.createWritable();
      await gp.write(new Blob([op], {
        type: vb.g
      })), await gp.close()
    }
    var OC = gp(11990);
    let DC = !1;
    async function aC(pp, op) {
      var gp, Zp;
      const {
        files: Tp
      } = op, zp = Tp.replayKey();
      if (null === zp) return "none";
      if (DC) throw new Error(OC.c.saveBusy.text);
      const Op = null !== (gp = null === (Zp = Tp.saveRefusal) || void 0 === Zp ? void 0 : Zp.call(Tp)) && void 0 !== gp ? gp : null;
      if (null !== Op) throw new Error(Op);
      if (!op.pickerSupported() && !op.downloadSupported()) throw new Error(OC.c.appCantSave.text);
      DC = !0;
      try {
        return await async function(pp, op, gp) {
          const {
            files: Zp
          } = op, Tp = () => Zp.replayKey() === gp, zp = (pp, op) => {
            Tp() && Zp.markSaved(pp, op)
          };
          let Op = null;
          if (op.pickerSupported()) {
            try {
              if (Op = await op.chooseFile(pp ? null : Zp.fileHandle()), null === Op) return "Qo"
            } catch (ap) {
              op.onFallback(ap)
            }
            if (!Tp()) throw new Error(OC.c.saveClosed.text)
          }
          const Dp = await Zp.encode();
          if (null === Dp) {
            if (null !== Op) throw new Error(OC.c.saveClosed.text);
            return "none"
          }
          if (null !== Op) try {
            return await op.write(Op, Dp), zp(Op), "written"
          } catch (ap) {
            op.onFallback(ap)
          }
          return zp(null, op.download(Dp)), "downloaded"
        }(pp, op, zp)
      } finally {
        DC = !1
      }
    }
    var BC = gp(41760),
      IC = gp(11983);
    const lC = [1, 2, 4, 8, 16, 32, 64];

    function bC(pp, op) {
      return Math.max(0, Math.min(pp, op))
    }

    function jC(pp, op, gp) {
      return gp <= op ? 0 : (pp - op) / (gp - op) * 100
    }

    function qC(pp, op, gp) {
      const Zp = gp - op;
      return Math.round(op + pp / 100 * Zp)
    }

    function CC(pp, op) {
      const gp = Math.floor(pp / op / 60),
        Zp = Math.floor(pp / op % 60),
        Tp = pp % op;
      return `${gp.toString().padStart(2,"0")}:${Zp.toString().padStart(2,"0")}:${Tp.toString().padStart(2,"0")}`
    }

    function iC(pp) {
      return Number.isInteger(pp) || lC.includes(pp) ? `${Math.round(pp)}\xd7` : `${pp.toFixed(1)}\xd7`
    }

    function UC(pp, op) {
      const gp = lC.indexOf(pp);
      if (-1 !== gp) return "in" === op ? lC[Math.min(gp + 1, lC.length - 1)] : lC[Math.max(gp - 1, 0)];
      if ("in" === op) {
        for (const op of lC)
          if (op >= pp) return op;
        return pp
      }
      for (let Zp = lC.length - 1; Zp >= 0; Zp--)
        if (lC[Zp] <= pp) return lC[Zp];
      return lC[0]
    }

    function rC(pp, op) {
      const gp = op.getBoundingClientRect();
      if (gp.width <= 0) return 0;
      const Zp = (pp - gp.left) / gp.width * 100;
      return Math.max(0, Math.min(100, Zp))
    }

    function dC(pp, op) {
      return op <= 0 ? 0 : pp / op * 100
    }

    function VC(pp, op, gp) {
      const Zp = [];
      let Tp = Math.ceil(pp / gp) * gp;
      for (; Tp <= op;) Zp.push(Tp), Tp += gp;
      return Zp
    }
    var vC = gp(41765);
    const SC = [{
        label: "Linear",
        easing: vC.h
      }, {
        label: "Ease",
        easing: [.25, .1, .25, 1]
      }, {
        label: "Ease In",
        easing: vC.d
      }, {
        label: "Ease Out",
        easing: vC.g
      }, {
        label: "Ease In Out",
        easing: vC.c
      }],
      RC = 200,
      FC = 150;

    function AC(pp) {
      const op = pp => Number(pp.toFixed(3)).toString();
      return `cubic-bezier(${op(pp[0])}, ${op(pp[1])}, ${op(pp[2])}, ${op(pp[3])})`
    }

    function yC(pp, op) {
      return {
        cx: 25 + pp * FC,
        cy: 25 + (1 - op) * FC
      }
    }

    function sC(pp, op, gp) {
      const Zp = pp - gp.left,
        Tp = op - gp.top;
      return {
        x: Ep.d.clamp((Zp - 25) / FC, 0, 1),
        y: Ep.d.clamp(1 - (Tp - 25) / FC, -1, 2)
      }
    }

    function JC(pp, op, gp, Zp, Tp) {
      return {
        x: (0, vC.p)(pp, gp, Tp),
        y: (0, vC.p)(op, Zp, Tp)
      }
    }
    const LC = (0, Tp.memo)((function(pp) {
        let {
          value: op,
          onChange: gp
        } = pp;
        const Zp = (0, Tp.useRef)(null),
          zp = (0, Tp.useRef)(null),
          [Op, Dp] = (0, Tp.useState)(null),
          ap = (0, Tp.useCallback)((() => {
            const pp = Zp.current;
            if (!pp) return;
            const gp = pp.getContext("2d");
            if (!gp) return;
            const Tp = window.devicePixelRatio || 1;
            pp.width = RC * Tp, pp.height = RC * Tp, gp.setTransform(Tp, 0, 0, Tp, 0, 0), gp.clearRect(0, 0, RC, RC), gp.fillStyle = "rgba(38, 52, 93, 0.85)", gp.fillRect(0, 0, RC, RC), gp.beginPath();
            const zp = yC(0, 0),
              Dp = yC(1, 1);
            gp.moveTo(zp.cx, zp.cy), gp.lineTo(Dp.cx, Dp.cy), gp.strokeStyle = "rgba(164, 164, 164, 0.35)", gp.setLineDash([3, 3]), gp.stroke(), gp.setLineDash([]);
            const [ap, Bp, Ip, lp] = op, bp = yC(ap, Bp), jp = yC(Ip, lp);
            gp.strokeStyle = "rgba(252, 211, 115, 0.55)", gp.lineWidth = 1.5, gp.beginPath(), gp.moveTo(zp.cx, zp.cy), gp.lineTo(bp.cx, bp.cy), gp.moveTo(Dp.cx, Dp.cy), gp.lineTo(jp.cx, jp.cy), gp.stroke(), gp.strokeStyle = "#fcd373", gp.lineWidth = 2, gp.beginPath();
            for (let op = 0; op <= 50; op++) {
              const pp = JC(ap, Bp, Ip, lp, op / 50),
                Zp = yC(pp.x, pp.y);
              0 === op ? gp.moveTo(Zp.cx, Zp.cy) : gp.lineTo(Zp.cx, Zp.cy)
            }
            gp.stroke();
            const qp = (pp, op, Zp) => {
              gp.beginPath(), gp.arc(pp, op, Zp ? 6 : 5, 0, 2 * Math.PI), gp.fillStyle = Zp ? "#ffb914" : "#fcd373", gp.fill(), gp.strokeStyle = "#1a1f2e", gp.lineWidth = 1.5, gp.stroke()
            };
            qp(bp.cx, bp.cy, "p1" === Op), qp(jp.cx, jp.cy, "p2" === Op)
          }), [Op, op]);
        (0, Tp.useEffect)((() => {
          ap()
        }), [ap]);
        const Bp = (0, Tp.useCallback)(((pp, Tp) => {
            const Op = Zp.current,
              Dp = zp.current;
            if (!Op || !Dp) return;
            const ap = Op.getBoundingClientRect(),
              {
                x: Bp,
                y: Ip
              } = sC(pp, Tp, ap);
            gp("p1" === Dp ? [Bp, Ip, op[2], op[3]] : [op[0], op[1], Bp, Ip])
          }), [gp, op]),
          lp = (0, Tp.useCallback)((pp => {
            const gp = Zp.current;
            if (!gp) return;
            const Tp = gp.getBoundingClientRect();
            let {
              x: Op,
              y: ap
            } = sC(pp.clientX, pp.clientY, Tp);
            Op = Ep.d.clamp(Op, 0, 1), ap = Ep.d.clamp(ap, 0, 1);
            const [Ip, lp, bp, jp] = op.map((pp => Ep.d.clamp(pp, 0, 1))), qp = Math.hypot(Op - Ip, ap - lp), Cp = Math.hypot(Op - bp, ap - jp), ip = qp <= Cp ? "p1" : "p2";
            ("p1" === ip ? qp : Cp) > .12 || (zp.current = ip, Dp(ip), gp.setPointerCapture(pp.pointerId), Bp(pp.clientX, pp.clientY))
          }), [Bp, op]),
          bp = (0, Tp.useCallback)((pp => {
            zp.current && Bp(pp.clientX, pp.clientY)
          }), [Bp]),
          jp = (0, Tp.useCallback)((pp => {
            zp.current = null, Dp(null), pp.currentTarget.hasPointerCapture(pp.pointerId) && pp.currentTarget.releasePointerCapture(pp.pointerId)
          }), []);
        return (0, Ip.jsxs)("div", {
          className: "CubicBezierEasingEditor",
          children: [(0, Ip.jsx)("canvas", {
            ref: Zp,
            className: "CubicBezierEasingEditorCanvas",
            style: {
              width: RC,
              height: RC
            },
            onPointerDown: lp,
            onPointerMove: bp,
            onPointerUp: jp,
            onPointerCancel: jp
          }), (0, Ip.jsx)("span", {
            className: "CubicBezierEasingEditorReadout",
            children: AC(op)
          })]
        })
      })),
      kC = 12;

    function MC(pp) {
      return {
        left: pp.left + pp.width / 2,
        top: pp.top - 8
      }
    }

    function nC(pp, op) {
      const [gp, Zp] = (0, Tp.useState)(null);
      return (0, Tp.useLayoutEffect)((() => {
        const gp = pp.current;
        if (!gp) return;
        const {
          width: Tp,
          height: zp
        } = gp.getBoundingClientRect();
        Zp(function(pp, op, gp) {
          const Zp = window.innerWidth,
            Tp = window.innerHeight,
            zp = op / 2;
          let Op = pp.left + pp.width / 2;
          Op = Math.max(kC + zp, Math.min(Op, Zp - kC - zp));
          const Dp = pp.top - 8 - kC,
            ap = Tp - pp.bottom - 8 - kC,
            Bp = Dp < gp && ap >= Dp;
          let Ip;
          Bp ? (Ip = pp.bottom + 8, Ip + gp > Tp - kC && (Ip = Tp - kC - gp), Ip = Math.max(kC, Ip)) : (Ip = pp.top - 8, Ip - gp < kC && (Ip = kC + gp));
          return {
            left: Op,
            top: Ip,
            placeBelow: Bp
          }
        }(op, Tp, zp))
      }), [op, pp]), gp
    }

    function XC(pp, op, gp) {
      (0, Tp.useEffect)((() => (0, iB.d)("pointerdown", (Zp => {
        var Tp, zp;
        const Op = Zp.target;
        Op instanceof Node && (null !== (Tp = pp.current) && void 0 !== Tp && Tp.contains(Op) || null !== gp && void 0 !== gp && null !== (zp = gp.current) && void 0 !== zp && zp.contains(Op) || (0, Cg.n)(Op) || op())
      }))), [gp, op, pp])
    }

    function mC(pp) {
      let {
        label: op,
        value: gp,
        onChange: Zp
      } = pp;
      return (0, Ip.jsxs)("div", {
        className: "ReplayKeyframePopoverVec3",
        children: [(0, Ip.jsx)("span", {
          className: "ReplayKeyframePopoverVec3Label",
          children: op
        }), (0, Ip.jsx)("div", {
          className: "ReplayKeyframePopoverVec3Inputs",
          children: ["X", "Y", "Z"].map(((pp, op) => (0, Ip.jsxs)("label", {
            className: "ReplayKeyframePopoverAxis",
            children: [(0, Ip.jsx)("span", {
              children: pp
            }), (0, Ip.jsx)("input", {
              type: "number",
              step: "any",
              value: gp[op],
              onChange: pp => {
                const Tp = Number.parseFloat(pp.target.value);
                if (Number.isNaN(Tp)) return;
                const zp = [gp[0], gp[1], gp[2]];
                zp[op] = Tp, Zp(zp)
              }
            })]
          }, pp)))
        })]
      })
    }
    const WC = (0, Tp.memo)((function(pp) {
        var op, gp, Zp;
        let {
          keyframe: zp,
          anchor: Dp,
          hasOutgoingSegment: ap,
          onClose: Bp,
          onApply: lp,
          onDelete: bp,
          onUseCurrentCamera: jp
        } = pp;
        const qp = (0, Tp.useRef)(null),
          Cp = nC(qp, Dp.rect),
          [ip, Up] = (0, Tp.useState)((() => [zp.position[0], zp.position[1], zp.position[2]])),
          [rp, dp] = (0, Tp.useState)((() => [zp.direction[0], zp.direction[1], zp.direction[2]])),
          [Vp, vp] = (0, Tp.useState)((() => zp.easing));
        (0, Tp.useEffect)((() => {
          Up([zp.position[0], zp.position[1], zp.position[2]]), dp([zp.direction[0], zp.direction[1], zp.direction[2]]), vp(zp.easing)
        }), [zp]), XC(qp, Bp);
        const Sp = (0, Tp.useCallback)((() => {
            lp({
              Ll: zp.Ll,
              position: ip,
              direction: rp,
              easing: Vp
            }), Bp()
          }), [rp, Vp, zp.Ll, lp, Bp, ip]),
          Rp = (0, Tp.useCallback)((() => {
            bp(zp.Ll), Bp()
          }), [zp.Ll, bp, Bp]),
          Fp = (0, Tp.useCallback)((() => {
            const pp = jp();
            pp && (Up([pp.position[0], pp.position[1], pp.position[2]]), dp([pp.direction[0], pp.direction[1], pp.direction[2]]))
          }), [jp]),
          Ap = MC(Dp.rect);
        return (0, Ip.jsxs)(AT.b, {
          level: 3,
          ref: qp,
          className: Op()("ReplayViewerPopover ReplayKeyframePopover", {
            Below: null !== (op = null === Cp || void 0 === Cp ? void 0 : Cp.placeBelow) && void 0 !== op && op,
            Positioned: null !== Cp
          }),
          style: {
            left: `${null!==(gp=null===Cp||void 0===Cp?void 0:Cp.left)&&void 0!==gp?gp:Ap.left}px`,
            top: `${null!==(Zp=null===Cp||void 0===Cp?void 0:Cp.top)&&void 0!==Zp?Zp:Ap.top}px`
          },
          onPointerDown: pp => {
            pp.stopPropagation()
          },
          children: [(0, Ip.jsxs)("div", {
            className: "ReplayKeyframePopoverHeader",
            children: [(0, Ip.jsx)("span", {
              className: "ReplayKeyframePopoverTitle",
              children: "Camera keyframe"
            }), (0, Ip.jsxs)("span", {
              className: "ReplayKeyframePopoverTick",
              children: ["Tick ", Dp.Ll]
            })]
          }), (0, Ip.jsx)(mC, {
            label: "Position",
            value: ip,
            onChange: Up
          }), (0, Ip.jsx)(mC, {
            label: "Direction",
            value: rp,
            onChange: dp
          }), ap && (0, Ip.jsxs)("div", {
            className: "ReplayKeyframePopoverEasing",
            children: [(0, Ip.jsx)("span", {
              className: "ReplayKeyframePopoverEasingLabel",
              children: "Easing to next"
            }), (0, Ip.jsx)("div", {
              className: "ReplayKeyframePopoverEasingPresets",
              children: SC.map((pp => {
                const op = (gp = Vp, Zp = pp.easing, gp[0] === Zp[0] && gp[1] === Zp[1] && gp[2] === Zp[2] && gp[3] === Zp[3]);
                var gp, Zp;
                return (0, Ip.jsx)(sT.Y, {
                  className: Op()("ReplayKeyframePopoverPreset", {
                    Active: op
                  }),
                  onClick: () => {
                    vp(pp.easing)
                  },
                  children: pp.label
                }, pp.label)
              }))
            }), (0, Ip.jsx)(LC, {
              value: Vp,
              onChange: vp
            })]
          }), (0, Ip.jsxs)("div", {
            className: "ReplayKeyframePopoverActions",
            children: [(0, Ip.jsx)(sT.d, {
              className: "ReplayViewerCompactButton",
              onClick: Fp,
              children: "Use current view"
            }), (0, Ip.jsx)(sT.m, {
              className: "ReplayViewerCompactButton",
              onClick: Sp,
              children: "Apply"
            }), (0, Ip.jsx)(sT.T, {
              className: "ReplayViewerCompactButton",
              onClick: Rp,
              children: "Delete"
            })]
          })]
        })
      })),
      cC = (0, Tp.memo)((function(pp) {
        var op, gp, Zp;
        let {
          anchor: zp,
          hasPlaybackMark: Dp,
          onClose: ap,
          onMark: Bp,
          onZoom: lp,
          onCrop: bp,
          onDeleteKeyframes: jp,
          onClearMark: qp
        } = pp;
        const Cp = (0, Tp.useRef)(null),
          ip = nC(Cp, zp.rect),
          Up = MC(zp.rect),
          rp = {
            startTick: zp.startTick,
            endTick: zp.endTick
          },
          dp = zp.endTick > zp.startTick;
        return XC(Cp, ap), (0, Ip.jsx)(AT.b, {
          level: 3,
          ref: Cp,
          className: Op()("ReplayViewerPopover ReplayTimelineSelectionPopover", {
            Below: null !== (op = null === ip || void 0 === ip ? void 0 : ip.placeBelow) && void 0 !== op && op,
            Positioned: null !== ip
          }),
          style: {
            left: `${null!==(gp=null===ip||void 0===ip?void 0:ip.left)&&void 0!==gp?gp:Up.left}px`,
            top: `${null!==(Zp=null===ip||void 0===ip?void 0:ip.top)&&void 0!==Zp?Zp:Up.top}px`
          },
          onPointerDown: pp => {
            pp.stopPropagation()
          },
          children: (0, Ip.jsxs)("div", {
            className: "ReplayTimelineSelectionPopoverActions",
            children: [(0, Ip.jsx)(sT.m, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                Bp(rp)
              },
              disabled: !dp,
              children: (0, Ip.jsx)("span", {
                children: " Play range "
              })
            }), (0, Ip.jsx)(sT.d, {
              className: "ReplayViewerActionButton",
              onClick: () => {
                lp(rp)
              },
              children: (0, Ip.jsx)("span", {
                children: " Zoom "
              })
            }), (0, Ip.jsx)(sT.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                bp(rp)
              },
              disabled: !dp,
              children: (0, Ip.jsx)("span", {
                children: " Crop "
              })
            }), (0, Ip.jsx)(sT.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                jp(rp)
              },
              children: (0, Ip.jsx)("span", {
                children: " Delete all keyframes "
              })
            }), Dp && (0, Ip.jsx)(sT.Y, {
              className: "ReplayViewerActionButton Quiet",
              onClick: () => {
                qp()
              },
              children: (0, Ip.jsx)("span", {
                children: " Clear range "
              })
            })]
          })
        })
      }));
    var GC = gp(4904);

    function wC(pp) {
      pp.stopPropagation()
    }

    function PC(pp) {
      let {
        cluster: op,
        pb: gp,
        onSeek: Zp
      } = pp;
      const [Tp] = op.markers, zp = op.markers.length, Op = op.markers.every((pp => pp.tone === Tp.tone));
      return (0, Ip.jsx)(Wp.d, {
        placement: "top",
        delayShow: 150,
        tooltipInner: (0, Ip.jsx)("div", {
          className: "ReplayTooltip ReplayMomentTooltip",
          children: op.markers.map(((pp, op) => (0, Ip.jsxs)("div", {
            children: [(0, Ip.jsx)("span", {
              className: "ReplayMomentTooltipTime",
              children: CC(pp.Ll, gp)
            }), " ", pp.label]
          }, op)))
        }),
        children: (0, Ip.jsx)("button", {
          type: "button",
          className: "ReplayTimelineMoment",
          "data-tone": Op ? Tp.tone : "neutral",
          style: {
            left: `${op.left}%`
          },
          onPointerDown: wC,
          onClick: () => {
            Zp(Tp.Ll)
          },
          "aria-label": 1 === zp ? Tp.label : `${zp} moments, the first: ${Tp.label}`,
          children: 1 === zp ? (0, Ip.jsx)(cp.e, {
            name: Tp.icon
          }) : zp
        })
      })
    }
    const HC = (0, Tp.memo)((function(pp) {
        let {
          moments: op,
          viewStart: gp,
          viewEnd: Zp,
          pb: zp,
          onSeekMoment: Op
        } = pp;
        const Dp = (0, Tp.useRef)(null),
          [ap, Bp] = (0, Tp.useState)({
            track: 0,
            marker: 0
          });
        (0, Tp.useEffect)((() => {
          const pp = Dp.current,
            op = () => {
              Bp({
                track: pp.clientWidth,
                marker: parseFloat(getComputedStyle(pp).getPropertyValue("--replay-moment-spacing")) || 0
              })
            },
            gp = new ResizeObserver(op);
          gp.observe(pp), window.addEventListener("resize", op);
          const Zp = window.matchMedia("(pointer: coarse)");
          return Zp.addEventListener("change", op), () => {
            gp.disconnect(), window.removeEventListener("resize", op), Zp.removeEventListener("change", op)
          }
        }), []);
        const lp = (0, Tp.useMemo)((() => ap.track > 0 ? function(pp, op, gp, Zp, Tp) {
          const zp = [];
          for (const Op of pp) {
            const pp = jC(Op.Ll, op, gp),
              Dp = zp[zp.length - 1];
            void 0 !== Dp && (pp - Dp.left) / 100 * Zp < Tp ? Dp.markers.push(Op) : zp.push({
              left: pp,
              markers: [Op]
            })
          }
          return zp.flatMap((pp => {
            const Zp = pp.markers.filter((pp => pp.Ll >= op)),
              Tp = 0 === Zp.length ? -1 : jC(Zp[0].Ll, op, gp);
            return Tp >= 0 && Tp <= 100 ? [{
              left: Tp,
              markers: Zp
            }] : []
          }))
        }(op.markers, gp, Zp, ap.track, ap.marker) : []), [op.markers, Zp, gp, ap]);
        return (0, Ip.jsx)("div", {
          ref: Dp,
          className: "ReplayTimelineMoments",
          children: lp.map((pp => (0, Ip.jsx)(PC, {
            cluster: pp,
            pb: zp,
            onSeek: Op
          }, pp.markers[0].Ll)))
        })
      })),
      uC = (0, Tp.memo)((function(pp) {
        let {
          moments: op
        } = pp;
        return null === op.followed ? null : (0, Ip.jsx)(GC.d, {
          className: "ReplayMomentScope",
          options: [{
            value: "me",
            label: (0, Ip.jsx)("span", {
              className: "ReplayMomentScopeName",
              children: op.followed
            })
          }, {
            value: "all",
            label: "All"
          }],
          value: op.scope,
          onChange: op.onScopeChange,
          ariaLabel: "Moments shown",
          keepsFocus: !0
        })
      })),
      YC = (0, Tp.memo)((function(pp) {
        var op, gp;
        let {
          maxTick: Zp,
          displayTick: zp,
          pb: Dp,
          cameraKeyframes: ap,
          playbackMark: Bp,
          moments: lp,
          onSeek: bp,
          onPause: jp,
          onScrubTickChange: qp,
          onMoveCameraKeyframe: Cp,
          onUpdateCameraKeyframe: ip,
          onDeleteCameraKeyframe: Up,
          onUseCurrentCamera: rp,
          onMarkRange: dp,
          onCropRange: Vp,
          onDeleteKeyframesInRange: vp,
          onClearMark: Sp,
          zoomLevel: Rp,
          onZoomLevelChange: Fp
        } = pp;
        const Ap = (0, Tp.useRef)(null),
          yp = (0, Tp.useRef)(null),
          sp = (0, Tp.useRef)(!1),
          Jp = (0, Tp.useRef)(!1),
          Lp = (0, Tp.useRef)(Rp),
          kp = (0, Tp.useRef)(null),
          Mp = (0, Tp.useRef)(null),
          np = (0, Tp.useRef)(null),
          Xp = (0, Tp.useRef)(null),
          [mp, Wp] = (0, Tp.useState)(null),
          [cp, Gp] = (0, Tp.useState)(zp),
          [wp, Pp] = (0, Tp.useState)(null),
          [Hp, Yp] = (0, Tp.useState)(null),
          [xp, Qp] = (0, Tp.useState)(null),
          [Ep, hp] = (0, Tp.useState)(null),
          tp = (0, Tp.useMemo)((() => ap.map((pp => pp.Ll))), [ap]),
          ep = null !== mp && void 0 !== mp ? mp : zp,
          {
            viewStart: fp,
            viewEnd: Kp
          } = (0, Tp.useMemo)((() => function(pp) {
            const op = pp.maxTick + 1,
              gp = Math.max(1, Math.ceil(op / pp.zoomLevel)),
              Zp = Math.floor(gp / 2);
            let Tp = pp.centerTick - Zp;
            return Tp = Math.max(0, Math.min(Tp, pp.maxTick - gp + 1)), {
              viewStart: Tp,
              viewEnd: Math.min(pp.maxTick, Tp + gp - 1)
            }
          }({
            maxTick: Zp,
            zoomLevel: Rp,
            centerTick: cp
          })), [Zp, Rp, cp]);
        (0, Tp.useEffect)((() => {
          if (null !== mp || null !== Mp.current || null !== np.current || null !== Xp.current) return;
          if (sp.current) return void(sp.current = !1);
          if (Jp.current) return void(Jp.current = !1);
          const pp = Lp.current !== Rp;
          Lp.current = Rp, pp && Gp(zp)
        }), [Rp, zp, mp]);
        const Np = (0, Tp.useCallback)((pp => {
            let op = bC(pp, Zp);
            return Bp && (op = Math.max(Bp.inTick, Math.min(op, Bp.outTick))), op
          }), [Zp, Bp]),
          po = (0, Tp.useCallback)((pp => {
            var op;
            const gp = function(pp, op, gp, Zp) {
              const Tp = null !== gp && (pp < gp.inTick || pp > gp.outTick),
                zp = null !== gp && null !== Zp && gp.inTick === Zp.inTick && gp.outTick === Zp.outTick;
              return {
                Ll: Math.max(0, pp - 3 * op),
                clearMark: Tp && zp,
                pastMark: Tp && !zp
              }
            }(pp, Dp, Bp, null !== (op = null === lp || void 0 === lp ? void 0 : lp.gameMark) && void 0 !== op ? op : null);
            gp.clearMark && Sp(), gp.pastMark ? (jp(), bp(gp.Ll, {
              ignorePlaybackMark: !0
            })) : bp(gp.Ll)
          }), [null === lp || void 0 === lp ? void 0 : lp.gameMark, Sp, jp, bp, Bp, Dp]),
          oo = (0, Tp.useCallback)(((pp, op) => {
            const gp = Np(pp);
            bp(gp), op && Gp(gp)
          }), [Np, bp]),
          go = (0, Tp.useCallback)(((pp, op) => {
            const gp = Np(pp);
            Wp(gp), qp(gp), oo(gp, op)
          }), [Np, oo, qp]),
          Zo = (0, Tp.useCallback)((() => {
            Wp((pp => (null !== pp && Gp(pp), null))), qp(null)
          }), [qp]),
          To = (0, Tp.useCallback)((() => {
            Qp(null), hp(null)
          }), []),
          zo = (0, Tp.useCallback)((pp => {
            const op = Ap.current;
            if (!op) return 0;
            return bC(qC(rC(pp, op), fp, Kp), Zp)
          }), [Zp, Kp, fp]),
          Oo = (0, Tp.useCallback)((pp => {
            const op = yp.current;
            if (!op) return 0;
            return bC(qC(rC(pp, op), 0, Zp), Zp)
          }), [Zp]),
          Do = (0, Tp.useMemo)((() => {
            if (!wp) return [...tp];
            const pp = tp.filter((pp => pp !== wp.fromTick));
            return pp.push(wp.previewTick), pp.sort(((pp, op) => pp - op)), pp
          }), [tp, wp]),
          ao = (0, Tp.useMemo)((() => {
            var pp;
            return Hp && null !== (pp = ap.find((pp => pp.Ll === Hp.Ll))) && void 0 !== pp ? pp : null
          }), [ap, Hp]),
          Bo = (0, Tp.useMemo)((() => !!ao && ap.some((pp => pp.Ll > ao.Ll))), [ap, ao]);
        (0, Tp.useEffect)((() => {
          Hp && !ao && Yp(null)
        }), [Hp, ao]), (0, Tp.useEffect)((() => {
          if (!Ep) return () => {};
          const pp = pp => {
            "Escape" === pp.key && To()
          };
          return window.addEventListener("keydown", pp), () => {
            window.removeEventListener("keydown", pp)
          }
        }), [To, Ep]);
        const Io = (0, Tp.useCallback)(((pp, op) => {
            To(), jp(), bp(pp, {
              ignorePlaybackMark: !0
            }), Yp({
              Ll: pp,
              rect: op.getBoundingClientRect()
            })
          }), [To, jp, bp]),
          bo = (0, Tp.useCallback)(((pp, op) => gp => {
            0 === gp.button && (gp.stopPropagation(), Yp(null), To(), jp(), kp.current = {
              fromTick: pp,
              startX: gp.clientX,
              startY: gp.clientY,
              didDrag: !1,
              track: op
            }, Pp({
              fromTick: pp,
              previewTick: pp,
              track: op
            }), gp.currentTarget.setPointerCapture(gp.pointerId))
          }), [To, jp]),
          jo = (0, Tp.useCallback)((pp => {
            if (!wp) return;
            pp.stopPropagation();
            const op = kp.current;
            if (op && !op.didDrag) {
              const gp = pp.clientX - op.startX,
                Zp = pp.clientY - op.startY;
              Math.hypot(gp, Zp) > 5 && (op.didDrag = !0)
            }
            const gp = "detail" === wp.track ? zo(pp.clientX) : Oo(pp.clientX);
            gp !== wp.previewTick && Pp({
              ...wp,
              previewTick: gp
            })
          }), [wp, zo, Oo]),
          qo = (0, Tp.useCallback)((pp => {
            if (!wp) return;
            pp.stopPropagation();
            const op = kp.current,
              gp = "detail" === wp.track ? zo(pp.clientX) : Oo(pp.clientX);
            op && !op.didDrag ? Io(op.fromTick, pp.currentTarget) : gp !== wp.fromTick && Cp(wp.fromTick, gp), Pp(null), kp.current = null, pp.currentTarget.releasePointerCapture(pp.pointerId)
          }), [wp, Cp, Io, zo, Oo]),
          Co = (0, Tp.useCallback)((pp => {
            if (0 !== pp.button) return;
            Yp(null), jp();
            const op = zo(pp.clientX);
            Mp.current = {
              pointerId: pp.pointerId,
              startX: pp.clientX,
              startY: pp.clientY,
              startTick: op,
              currentTick: op,
              didSelect: !1
            }, Qp(null), hp(null), pp.currentTarget.setPointerCapture(pp.pointerId)
          }), [jp, zo]),
          io = (0, Tp.useCallback)((pp => {
            const op = Mp.current;
            if (!op || op.pointerId !== pp.pointerId) return;
            const gp = zo(pp.clientX);
            if (op.currentTick = gp, !op.didSelect) {
              const gp = pp.clientX - op.startX,
                Zp = pp.clientY - op.startY;
              if (Math.hypot(gp, Zp) <= 5) return;
              op.didSelect = !0
            }
            const Zp = Math.min(op.startTick, gp),
              Tp = Math.max(op.startTick, gp);
            Qp({
              startTick: Zp,
              endTick: Tp
            })
          }), [zo]),
          Uo = (0, Tp.useCallback)((pp => {
            const op = Mp.current;
            if (!op || op.pointerId !== pp.pointerId) return;
            if (Mp.current = null, pp.currentTarget.releasePointerCapture(pp.pointerId), !op.didSelect) return To(), void oo(op.startTick, !0);
            const gp = zo(pp.clientX),
              Zp = Math.min(op.startTick, gp),
              Tp = Math.max(op.startTick, gp),
              zp = {
                startTick: Zp,
                endTick: Tp
              };
            Qp(zp);
            const Op = Ap.current;
            if (!Op) return;
            const Dp = Op.getBoundingClientRect(),
              ap = jC(Zp, fp, Kp) / 100,
              Bp = jC(Tp, fp, Kp) / 100,
              Ip = Dp.left + ap * Dp.width,
              lp = Dp.left + Bp * Dp.width;
            hp({
              ...zp,
              rect: new DOMRect(Ip, Dp.top, Math.max(lp - Ip, 1), Dp.height)
            })
          }), [To, oo, zo, Kp, fp]),
          ro = (0, Tp.useCallback)((pp => op => {
            if (0 !== op.button) return;
            op.stopPropagation(), Yp(null), To(), jp(), np.current = {
              pointerId: op.pointerId,
              track: pp
            }, op.currentTarget.setPointerCapture(op.pointerId);
            const gp = "detail" === pp ? zo(op.clientX) : Oo(op.clientX);
            go(gp, !1)
          }), [To, jp, go, zo, Oo]),
          Vo = (0, Tp.useCallback)((pp => {
            const op = np.current;
            if (!op || op.pointerId !== pp.pointerId) return;
            pp.stopPropagation();
            const gp = "detail" === op.track ? zo(pp.clientX) : Oo(pp.clientX);
            go(gp, !1)
          }), [go, zo, Oo]),
          vo = (0, Tp.useCallback)((pp => {
            const op = np.current;
            op && op.pointerId === pp.pointerId && (pp.stopPropagation(), np.current = null, pp.currentTarget.releasePointerCapture(pp.pointerId), Zo())
          }), [Zo]),
          So = (0, Tp.useCallback)((pp => {
            0 === pp.button && (To(), jp(), Xp.current = {
              pointerId: pp.pointerId
            }, pp.currentTarget.setPointerCapture(pp.pointerId), go(Oo(pp.clientX), !0))
          }), [To, jp, go, Oo]),
          Ro = (0, Tp.useCallback)((pp => {
            const op = Xp.current;
            op && op.pointerId === pp.pointerId && go(Oo(pp.clientX), !0)
          }), [go, Oo]),
          Fo = (0, Tp.useCallback)((pp => {
            const op = Xp.current;
            op && op.pointerId === pp.pointerId && (Xp.current = null, pp.currentTarget.releasePointerCapture(pp.pointerId), Zo())
          }), [Zo]),
          Ao = (0, Tp.useCallback)((pp => {
            const op = Math.max(1, pp.endTick - pp.startTick + 1),
              gp = Zp + 1,
              Tp = gp / op,
              zp = Math.max(1, Math.ceil(gp / Tp)),
              Op = pp.startTick + Math.floor((zp - 1) / 2);
            Jp.current = !0, Lp.current = Tp, Gp(bC(Op, Zp)), Fp(Tp), To()
          }), [To, Zp, Fp]),
          yo = (0, Tp.useCallback)((pp => {
            dp(pp), To()
          }), [To, dp]),
          so = (0, Tp.useCallback)((pp => {
            Vp(pp), To()
          }), [To, Vp]),
          Jo = (0, Tp.useCallback)((pp => {
            vp(pp), To()
          }), [To, vp]),
          Lo = (0, Tp.useCallback)((() => {
            Sp(), To()
          }), [To, Sp]);
        (0, Tp.useEffect)((() => {
          const pp = Ap.current;
          if (!pp) return () => {};
          const op = op => {
            op.preventDefault();
            const gp = bC(qC(rC(op.clientX, pp), fp, Kp), Zp),
              Tp = op.deltaY < 0 ? "in" : "out",
              zp = UC(Rp, Tp);
            zp !== Rp && (sp.current = !0, Gp(gp), Fp(zp))
          };
          return pp.addEventListener("wheel", op, {
            passive: !1
          }), () => {
            pp.removeEventListener("wheel", op)
          }
        }), [Zp, Fp, Kp, fp, Rp]);
        const ko = jC(ep, fp, Kp),
          Mo = dC(ep, Zp),
          no = dC(fp, Zp),
          Xo = Zp > 0 ? dC(Kp, Zp) : 100,
          mo = null !== Bp,
          Wo = null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.inTick) && void 0 !== op ? op : 0,
          co = null !== (gp = null === Bp || void 0 === Bp ? void 0 : Bp.outTick) && void 0 !== gp ? gp : Zp,
          Go = dC(Wo, Zp),
          wo = Math.max(dC(co, Zp) - Go, 0),
          Po = jC(Math.max(Wo, fp), fp, Kp),
          Ho = jC(Math.min(co, Kp), fp, Kp),
          uo = Math.max(Ho - Po, 0),
          Yo = mo && co >= fp && Wo <= Kp,
          xo = jC(Wo, fp, Kp),
          Qo = jC(co, fp, Kp),
          Eo = mo && Wo >= fp && Wo <= Kp,
          ho = mo && co >= fp && co <= Kp,
          to = dC(Wo, Zp),
          eo = dC(co, Zp),
          fo = null !== xp && void 0 !== xp ? xp : Ep ? {
            startTick: Ep.startTick,
            endTick: Ep.endTick
          } : null,
          Ko = fo ? jC(Math.max(fo.startTick, fp), fp, Kp) : 0,
          No = fo ? jC(Math.min(fo.endTick, Kp), fp, Kp) : 0,
          pg = Math.max(No - Ko, 0),
          og = null !== fo && fo.endTick >= fp && fo.startTick <= Kp,
          gg = (0, Tp.useMemo)((() => VC(0, Zp, Dp)), [Zp, Dp]),
          Zg = (0, Tp.useMemo)((() => VC(fp, Kp, Dp)), [fp, Kp, Dp]),
          Tg = (0, Tp.useMemo)((() => Do.filter((pp => pp >= fp && pp <= Kp))), [Do, Kp, fp]),
          zg = (0, Tp.useCallback)(((pp, op, gp) => {
            const Tp = "detail" === op ? jC(pp, fp, Kp) : dC(pp, Zp),
              zp = null !== wp && gp === wp.fromTick,
              Dp = null !== Hp && Hp.Ll === gp;
            return (0, Ip.jsx)("button", {
              type: "button",
              className: Op()("ReplayTimelineCameraKeyframeMarker", "detail" === op ? "Detail" : "Overview", {
                Dragging: zp,
                Selected: Dp
              }),
              style: {
                left: `${Tp}%`
              },
              onPointerDown: bo(gp, op),
              onPointerMove: jo,
              onPointerUp: qo,
              onPointerCancel: qo,
              "aria-label": `Camera keyframe at tick ${gp}`
            }, `cam-${op}-${gp}`)
          }), [bo, Hp, qo, wp, Zp, jo, Kp, fp]),
          Og = (0, Tp.useCallback)((pp => wp && pp === wp.previewTick ? wp.fromTick : pp), [wp]);
        return Zp <= 0 ? null : (0, Ip.jsxs)("div", {
          className: "ReplayTimeline",
          children: [Hp && ao && (0, NO.createPortal)((0, Ip.jsx)(WC, {
            keyframe: ao,
            anchor: Hp,
            hasOutgoingSegment: Bo,
            onClose: () => {
              Yp(null)
            },
            onApply: ip,
            onDelete: Up,
            onUseCurrentCamera: rp
          }), document.body), Ep && (0, NO.createPortal)((0, Ip.jsx)(cC, {
            anchor: Ep,
            hasPlaybackMark: mo,
            onClose: To,
            onMark: yo,
            onZoom: Ao,
            onCrop: so,
            onDeleteKeyframes: Jo,
            onClearMark: Lo
          }), document.body), (0, Ip.jsxs)("div", {
            className: Op()("ReplayTimelineOverviewSection", {
              Hidden: Rp <= 1
            }),
            children: [(0, Ip.jsx)("div", {
              className: "ReplayTimelineSectionLabel",
              children: "Overview"
            }), (0, Ip.jsxs)("div", {
              ref: yp,
              className: "ReplayTimelineOverviewTrack",
              onPointerDown: So,
              onPointerMove: Ro,
              onPointerUp: Fo,
              onPointerCancel: Fo,
              role: "slider",
              "aria-label": "Recording overview",
              "aria-valuemin": 0,
              "aria-valuemax": Zp,
              "aria-valuenow": ep,
              tabIndex: 0,
              children: [gg.map((pp => {
                const op = dC(pp, Zp);
                return (0, Ip.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Overview",
                  style: {
                    left: `${op}%`
                  }
                }, pp)
              })), mo && (0, Ip.jsxs)(Ip.Fragment, {
                children: [(0, Ip.jsx)("div", {
                  className: "ReplayTimelineMarkRegion Overview",
                  style: {
                    left: `${Go}%`,
                    width: `${wo}%`
                  }
                }), (0, Ip.jsx)("div", {
                  className: "ReplayTimelineMarkMarker In Overview",
                  style: {
                    left: `${to}%`
                  },
                  "aria-hidden": !0
                }), (0, Ip.jsx)("div", {
                  className: "ReplayTimelineMarkMarker Out Overview",
                  style: {
                    left: `${eo}%`
                  },
                  "aria-hidden": !0
                })]
              }), Do.map((pp => zg(pp, "overview", Og(pp)))), (0, Ip.jsx)("div", {
                className: "ReplayTimelineViewport",
                style: {
                  left: `${no}%`,
                  width: `${Math.max(Xo-no,.5)}%`
                }
              }), (0, Ip.jsx)("button", {
                type: "button",
                className: Op()("ReplayTimelinePlayhead Overview", {
                  Scrubbing: null !== mp
                }),
                style: {
                  left: `${Mo}%`
                },
                onPointerDown: ro("overview"),
                onPointerMove: Vo,
                onPointerUp: vo,
                onPointerCancel: vo,
                "aria-label": "Scrub playhead"
              })]
            })]
          }), (0, Ip.jsxs)("div", {
            className: "ReplayTimelineDetailSection",
            children: [(0, Ip.jsxs)("div", {
              className: "ReplayTimelineDetailHeader",
              children: [(0, Ip.jsx)("span", {
                className: "ReplayTimelineSectionLabel",
                children: "Timeline"
              }), lp && (0, Ip.jsx)(uC, {
                moments: lp
              }), (0, Ip.jsxs)("span", {
                className: "ReplayTimelineDetailRange",
                children: [CC(fp, Dp), " \u2013 ", CC(Kp, Dp), Rp > 1 && (0, Ip.jsx)("span", {
                  className: "ReplayTimelineZoomBadge",
                  children: iC(Rp)
                })]
              })]
            }), (0, Ip.jsxs)("div", {
              ref: Ap,
              className: "ReplayTimelineDetailTrack",
              onPointerDown: Co,
              onPointerMove: io,
              onPointerUp: Uo,
              onPointerCancel: Uo,
              role: "slider",
              "aria-label": "Recording timeline",
              "aria-valuemin": fp,
              "aria-valuemax": Kp,
              "aria-valuenow": ep,
              tabIndex: 0,
              children: [Zg.map((pp => {
                const op = jC(pp, fp, Kp);
                return (0, Ip.jsx)("div", {
                  className: "ReplayTimelineSecondMarker Detail",
                  style: {
                    left: `${op}%`
                  }
                }, pp)
              })), Yo && (0, Ip.jsx)("div", {
                className: "ReplayTimelineMarkRegion Detail",
                style: {
                  left: `${Po}%`,
                  width: `${uo}%`
                }
              }), Eo && (0, Ip.jsx)("div", {
                className: "ReplayTimelineMarkMarker In Detail",
                style: {
                  left: `${xo}%`
                },
                "aria-label": `Play range start at tick ${Wo}`
              }), ho && (0, Ip.jsx)("div", {
                className: "ReplayTimelineMarkMarker Out Detail",
                style: {
                  left: `${Qo}%`
                },
                "aria-label": `Play range end at tick ${co}`
              }), og && fo && (0, Ip.jsx)("div", {
                className: "ReplayTimelineSelectionRegion Detail",
                style: {
                  left: `${Ko}%`,
                  width: `${pg}%`
                }
              }), lp && (0, Ip.jsx)(HC, {
                moments: lp,
                viewStart: fp,
                viewEnd: Kp,
                pb: Dp,
                onSeekMoment: po
              }), Tg.map((pp => zg(pp, "detail", Og(pp)))), (0, Ip.jsx)("button", {
                type: "button",
                className: Op()("ReplayTimelinePlayhead Detail", {
                  Scrubbing: null !== mp
                }),
                style: {
                  left: `${ko}%`
                },
                onPointerDown: ro("detail"),
                onPointerMove: Vo,
                onPointerUp: vo,
                onPointerCancel: vo,
                "aria-label": "Scrub playhead"
              })]
            }), (0, Ip.jsxs)("div", {
              className: "ReplayTimelineWheelHint",
              children: [(0, Ip.jsx)("span", {
                className: "Select",
                children: "Drag timeline to select"
              }), " \xb7 Scroll to zoom \xb7 Drag playhead to scrub"]
            })]
          })]
        })
      }));
    var xC = gp(38547);
    const QC = (0, Tp.memo)((function(pp) {
      let {
        enabled: op
      } = pp;
      const gp = (0, Tp.useRef)(!1),
        Zp = (0, Tp.useRef)(null),
        [zp, Dp] = (0, Tp.useState)(!1),
        ap = (0, Tp.useCallback)((pp => {
          op && 0 === pp.button && (gp.current = !0, Dp(!0), Zp.current = {
            x: pp.clientX,
            y: pp.clientY
          }, pp.currentTarget.setPointerCapture(pp.pointerId))
        }), [op]),
        Bp = (0, Tp.useCallback)((pp => {
          if (!op || !gp.current || !Zp.current) return;
          const Tp = pp.clientX - Zp.current.x,
            zp = pp.clientY - Zp.current.y;
          Zp.current = {
            x: pp.clientX,
            y: pp.clientY
          }, qp.gameBridge.send("dragReplayCamera", {
            dx: Tp,
            dy: zp
          })
        }), [op]),
        lp = (0, Tp.useCallback)((pp => {
          gp.current && (gp.current = !1, Dp(!1), Zp.current = null, pp.currentTarget.releasePointerCapture(pp.pointerId))
        }), []);
      return op ? (0, Ip.jsx)("div", {
        className: Op()("ReplayViewerCameraDragSurface", {
          Dragging: zp
        }),
        onPointerDown: ap,
        onPointerMove: Bp,
        onPointerUp: lp,
        onPointerCancel: lp,
        "aria-hidden": !0
      }) : null
    }));
    var EC = gp(6884),
      hC = gp(6879),
      tC = gp(6499);
    const eC = (0, Tp.memo)((function(pp) {
        var op, gp, Zp;
        let {
          anchorRect: zp,
          anchorRef: Dp,
          onClose: Bp
        } = pp;
        const lp = (0, Tp.useRef)(null),
          bp = nC(lp, zp),
          [jp, qp] = (0, Tp.useState)(hC.e),
          Cp = (0, Tp.useMemo)((() => Object.values(jp).every((pp => pp))), [jp]);
        (0, ap.f)("replayViewer|uiVisibilityChanged", (() => {
          qp((0, hC.e)())
        })), XC(lp, Bp, Dp);
        const ip = (0, Tp.useCallback)(((pp, op) => {
            (0, hC.g)(pp, op), qp((0, hC.e)())
          }), []),
          Up = (0, Tp.useCallback)((pp => {
            for (const {
                group: op
              }
              of EC.d)(0, hC.g)(op, pp);
            qp((0, hC.e)())
          }), []),
          rp = MC(zp);
        return (0, NO.createPortal)((0, Ip.jsxs)(AT.b, {
          level: 3,
          ref: lp,
          className: Op()("ReplayViewerPopover ReplayUiVisibilityPopover", {
            Below: null !== (op = null === bp || void 0 === bp ? void 0 : bp.placeBelow) && void 0 !== op && op,
            Positioned: null !== bp
          }),
          style: {
            left: `${null!==(gp=null===bp||void 0===bp?void 0:bp.left)&&void 0!==gp?gp:rp.left}px`,
            top: `${null!==(Zp=null===bp||void 0===bp?void 0:bp.top)&&void 0!==Zp?Zp:rp.top}px`
          },
          onPointerDown: pp => {
            pp.stopPropagation()
          },
          children: [(0, Ip.jsx)("div", {
            className: "ReplayUiVisibilityPopoverHeader",
            children: (0, Ip.jsx)("span", {
              className: "ReplayUiVisibilityPopoverTitle",
              children: "UI visibility"
            })
          }), (0, Ip.jsxs)("div", {
            className: "ReplayUiVisibilityPopoverChecks",
            children: [(0, Ip.jsxs)("div", {
              className: "ReplayUiVisibilityPopoverCheck",
              children: [(0, Ip.jsx)(tC.d, {
                checked: Cp,
                onChange: pp => {
                  Up(pp.target.checked)
                }
              }), (0, Ip.jsx)("span", {
                children: "SELECT ALL"
              })]
            }), EC.d.map((pp => {
              let {
                group: op,
                label: gp
              } = pp;
              return (0, Ip.jsxs)("label", {
                className: "ReplayUiVisibilityPopoverCheck",
                children: [(0, Ip.jsx)(tC.d, {
                  checked: jp[op],
                  onChange: pp => {
                    ip(op, pp.target.checked)
                  }
                }), (0, Ip.jsx)("span", {
                  children: gp
                })]
              }, op)
            }))]
          })]
        }), document.body)
      })),
      fC = (0, Tp.memo)((function(pp) {
        let {
          disabled: op
        } = pp;
        const gp = (0, Tp.useRef)(null),
          [Zp, zp] = (0, Tp.useState)(!1),
          [Op, Dp] = (0, Tp.useState)(null),
          ap = (0, Tp.useCallback)((() => {
            gp.current && (Dp(gp.current.getBoundingClientRect()), zp((pp => !pp)))
          }), []),
          Bp = (0, Tp.useCallback)((() => {
            zp(!1)
          }), []);
        return (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsx)("div", {
            ref: gp,
            children: (0, Ip.jsx)(sT.d, {
              className: "ReplayViewerActionButton",
              onClick: ap,
              disabled: op,
              children: (0, Ip.jsx)("span", {
                children: "Hide UI elements"
              })
            })
          }), Zp && Op && (0, Ip.jsx)(eC, {
            anchorRect: Op,
            anchorRef: gp,
            onClose: Bp
          })]
        })
      })),
      KC = ["freeCamUp", "freeCamDown"];

    function NC(pp, op) {
      qp.gameBridge.send("holdReplayFreecamVertical", {
        action: pp,
        held: op
      })
    }
    const oi = (0, Tp.memo)((function() {
      (0, Tp.useEffect)((() => () => {
        ! function() {
          qp.gameBridge.send("moveReplayFreecam", null);
          for (const pp of KC) NC(pp, !1)
        }()
      }), []);
      const pp = (0, Tp.useCallback)((pp => {
          qp.gameBridge.send("moveReplayFreecam", pp)
        }), []),
        op = (0, Tp.useCallback)((pp => ({
          onTouchStart: op => {
            op.preventDefault(), op.stopPropagation(), NC(pp, !0)
          },
          onTouchEnd: op => {
            op.preventDefault(), op.stopPropagation(), NC(pp, !1)
          },
          onTouchCancel: op => {
            op.preventDefault(), op.stopPropagation(), NC(pp, !1)
          }
        })), []);
      return (0, Ip.jsxs)("div", {
        className: "ReplayFreecamTouchControls",
        children: [(0, Ip.jsx)("div", {
          className: "ReplayFreecamJoystickWrap",
          children: (0, Ip.jsx)(dZ, {
            onMove: pp,
            mode: "pinned"
          })
        }), (0, Ip.jsxs)("div", {
          className: "ReplayFreecamVerticalButtons",
          children: [(0, Ip.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam up",
            ...op("freeCamUp"),
            children: (0, Ip.jsx)(cp.e, {
              name: "angle-up",
              className: "ReplayFreecamVerticalIcon"
            })
          }), (0, Ip.jsx)("button", {
            type: "button",
            className: "ReplayFreecamVerticalButton",
            "aria-label": "Freecam down",
            ...op("freeCamDown"),
            children: (0, Ip.jsx)(cp.e, {
              name: "angle-down",
              className: "ReplayFreecamVerticalIcon"
            })
          })]
        })]
      })
    }));
    var gi = gp(5889),
      Zi = gp(38577),
      Ti = gp(38543),
      zi = gp(38558),
      Oi = gp(38568);
    const Di = [],
      ai = (0, Tp.memo)((function() {
        const pp = (0, Wo.o)(),
          {
            gameState: op
          } = (0, Vp.m)(["gameState"]),
          gp = "inGame" === op;
        return (0, ep.d)("replayViewerRequested", (pp => {
          (0, Wo.k)("toggle" === pp ? !(0, Wo.h)() : "open" === pp)
        })), (0, Tp.useEffect)((() => {
          if (!gp) return;
          const pp = (0, IC.k)();
          (0, BC.c)().then((op => null !== op ? ((0, Wo.k)(!0), (0, xC.e)(op.bytes, op.source)) : null === pp ? void 0 : (0, Ti.f)(pp))).catch((pp => {
            (0, Wo.k)(!0), (0, Zi.f)(pp)
          }))
        }), [gp]), pp ? (0, Ip.jsx)(Bi, {}) : null
      })),
      Bi = (0, Tp.memo)((function() {
        var pp, op, gp, Zp, zp, Dp, ap, Bp, lp, bp, jp, Cp, ip;
        const Up = Tp.useRef(null),
          [rp, dp] = (0, Tp.useState)(1),
          [vp, Sp] = (0, Tp.useState)(null),
          [Rp, Fp] = (0, Tp.useState)(!1),
          {
            isTouchScreen: Ap
          } = (0, Vp.m)(["isTouchScreen"]),
          yp = (0, ep.i)("replay"),
          sp = (0, ep.i)("replayEdits"),
          Jp = null !== yp,
          Lp = null !== (pp = null === yp || void 0 === yp ? void 0 : yp.Ll) && void 0 !== pp ? pp : 0,
          kp = null !== (op = null === yp || void 0 === yp ? void 0 : yp.totalTicks) && void 0 !== op ? op : 0,
          Mp = Math.max(0, kp - 1),
          np = null !== (gp = null === yp || void 0 === yp ? void 0 : yp.playing) && void 0 !== gp && gp,
          Xp = null !== (Zp = null === yp || void 0 === yp ? void 0 : yp.speed) && void 0 !== Zp ? Zp : 1,
          mp = null !== (zp = null === yp || void 0 === yp ? void 0 : yp.pb) && void 0 !== zp ? zp : 20,
          Gp = null !== vp && void 0 !== vp ? vp : Lp,
          wp = null !== (Dp = null === yp || void 0 === yp ? void 0 : yp.freecam) && void 0 !== Dp && Dp,
          Pp = null !== (ap = null === yp || void 0 === yp ? void 0 : yp.cameraMode) && void 0 !== ap ? ap : "recording",
          Hp = null !== (Bp = null === sp || void 0 === sp ? void 0 : sp.cameraKeyframes) && void 0 !== Bp ? Bp : Di,
          Yp = null !== (lp = null === sp || void 0 === sp ? void 0 : sp.playbackMark) && void 0 !== lp ? lp : null,
          xp = (0, xC.g)(null !== (bp = null === yp || void 0 === yp ? void 0 : yp.id) && void 0 !== bp ? bp : null),
          Qp = null !== (jp = null === sp || void 0 === sp ? void 0 : sp.fileName) && void 0 !== jp ? jp : null,
          Ep = null !== (Cp = null === sp || void 0 === sp ? void 0 : sp.unsavedChanges) && void 0 !== Cp && Cp,
          hp = null !== (ip = null === sp || void 0 === sp ? void 0 : sp.suggestSaveAs) && void 0 !== ip && ip,
          tp = (0, ep.i)("replayVideoExporting"),
          fp = !tp && Jp && ("freecam" === Pp || ("recording" === Pp || "keyframe" === Pp) && !np),
          Kp = Ap && Jp && "freecam" === Pp && !tp && !Rp;
        (0, lg.d)(!0, !0, "ReplayViewerOverlay"), (0, Tp.useEffect)((() => {
          qp.gameBridge.send("syncReplayCameraMode", null)
        }), [wp]);
        const Np = (0, Tp.useCallback)(((pp, op) => {
            qp.gameBridge.send("seekReplay", {
              Ll: pp,
              ignorePlaybackMark: null === op || void 0 === op ? void 0 : op.ignorePlaybackMark
            })
          }), []),
          po = (0, Tp.useCallback)((() => {
            qp.gameBridge.send("setReplayPlaying", !1)
          }), []),
          oo = (0, Tp.useCallback)(((pp, op) => {
            qp.gameBridge.send("moveReplayCameraKeyframe", {
              from: pp,
              to: op
            })
          }), []),
          go = (0, Tp.useCallback)((pp => {
            qp.gameBridge.send("setReplayCameraKeyframe", pp)
          }), []),
          Zo = (0, Tp.useCallback)((pp => {
            qp.gameBridge.send("deleteReplayCameraKeyframes", {
              start: pp,
              end: pp
            })
          }), []),
          To = (0, Tp.useCallback)((pp => {
            qp.gameBridge.send("deleteReplayCameraKeyframes", {
              start: pp.startTick,
              end: pp.endTick
            })
          }), []),
          zo = (0, Tp.useCallback)((() => qp.gameBridge.lookup("replayCamera", null)), []),
          Oo = (0, Tp.useCallback)((pp => {
            Sp(pp)
          }), []),
          Do = (0, Tp.useCallback)((pp => {
            qp.gameBridge.send("setReplayPlaybackMark", {
              inTick: pp.startTick,
              outTick: pp.endTick
            })
          }), []),
          ao = (0, Tp.useCallback)((() => {
            qp.gameBridge.send("setReplayPlaybackMark", null)
          }), []),
          Bo = (0, Tp.useCallback)((pp => {
            const op = qp.gameBridge.latest("replay");
            if (null === op || pp.endTick <= pp.startTick) return;
            const gp = pp.startTick,
              Zp = pp.endTick;
            cZ.NotificationProvider.showPromptPopup({
              title: "Crop recording to the selected range? This cannot be undone.",
              confirmText: "Crop",
              destructive: !0,
              cancelText: "Cancel"
            }).getResult().then((pp => {
              var Tp;
              if (!0 !== pp) return;
              if ((null === (Tp = qp.gameBridge.latest("replay")) || void 0 === Tp ? void 0 : Tp.id) !== op.id) return;
              qp.gameBridge.send("cropReplay", {
                start: gp,
                end: Zp
              }) && ((0, xC.c)(op.id, gp, Zp), Sp(null), dp(1))
            }))
          }), []),
          Io = (0, Tp.useCallback)(((pp, op) => {
            dp(1), Sp(null), (0, xC.e)(pp, op).catch(Zi.f)
          }), []),
          bo = (0, Tp.useCallback)(((pp, op) => {
            (0, zi.d)().then((gp => {
              gp && Io(pp, op)
            }))
          }), [Io]),
          jo = (0, Tp.useCallback)((pp => {
            var op;
            const gp = null === (op = pp.target.files) || void 0 === op ? void 0 : op[0];
            if (pp.target.value = "", !gp) return;
            const Zp = new FileReader;
            Zp.onload = () => {
              bo(new Uint8Array(Zp.result), {
                fileName: gp.name
              })
            }, Zp.onerror = () => {
              (0, Zi.f)(Zp.error)
            }, Zp.readAsArrayBuffer(gp)
          }), [bo]),
          qo = (0, Tp.useCallback)((() => {
            const pp = () => {
              null !== Up.current && (0, gi.f)(Up.current)
            };
            gC() ? async function() {
              try {
                const [pp] = await window.showOpenFilePicker({
                  multiple: !1,
                  types: [oC]
                }), op = await pp.getFile();
                return {
                  handle: pp,
                  bytes: new Uint8Array(await op.arrayBuffer())
                }
              } catch (pp) {
                if (ZC(pp)) return null;
                throw pp
              }
            }().then((pp => {
              pp && bo(pp.bytes, {
                fileHandle: pp.handle
              })
            })).catch((op => {
              console.error(op), cZ.NotificationProvider.showPromptPopup({
                title: Zi.c,
                confirmText: "Choose file",
                cancelText: "Cancel"
              }).getResult().then((op => {
                !0 === op && pp()
              }))
            })): pp()
          }), [bo]),
          Co = (0, Tp.useCallback)((async function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            let op;
            try {
              op = await aC(pp, {
                files: (0, db.d)(),
                pickerSupported: gC,
                chooseFile: TC,
                write: zC,
                downloadSupported: vb.i,
                download: vb.k,
                onFallback: console.error
              })
            } catch (gp) {
              return void(0, Zi.i)("Failed to save recording", gp)
            }
            "written" !== op && "downloaded" !== op || (() => {
              const pp = cZ.NotificationProvider.showAlertPopup({
                title: "Recording saved",
                disableBackground: !0
              });
              setTimeout((() => {
                pp.tearDownNotification()
              }), 1e3)
            })()
          }), []),
          io = (0, Tp.useCallback)((pp => {
            qp.gameBridge.send("replayAction", pp)
          }), []),
          Uo = (0, Tp.useCallback)((pp => {
            dp((op => UC(op, pp)))
          }), []),
          ro = (0, Tp.useCallback)((pp => {
            if (!qp.gameBridge.latest("replayVideoExporting")) switch (pp) {
              case "replayLoad":
                qo();
                break;
              case "replaySave":
                Co(!1);
                break;
              case "replaySaveAs":
                Co(!0);
                break;
              case "replayTimelineZoomIn":
                Uo("in");
                break;
              case "replayTimelineZoomOut":
                Uo("out")
            }
          }), [qo, Co, Uo]);
        (0, ep.d)("replayUiActionRequested", ro);
        const Vo = (0, Tp.useCallback)((pp => {
            qp.gameBridge.send("setReplayCameraMode", pp)
          }), []),
          vo = Jp ? sT.d : sT.m,
          So = Ep && !hp ? sT.m : sT.d,
          Ro = Ep && hp ? sT.m : sT.d;
        return (0, Ip.jsxs)("div", {
          className: "ReplayViewerOverlay",
          children: [(0, Ip.jsx)(QC, {
            enabled: fp
          }), Kp && (0, Ip.jsx)(oi, {}), (0, Ip.jsx)("input", {
            ref: Up,
            type: "file",
            accept: vb.d,
            className: "ReplayViewerFileInput",
            onChange: jo
          }), (0, Ip.jsxs)("div", {
            className: Op()("ReplayViewerBar", {
              Collapsed: Rp
            }),
            children: [(0, Ip.jsx)("button", {
              type: "button",
              className: "ReplayViewerCollapseTab",
              onClick: () => {
                Rp ? Fp(!1) : Jp ? Fp(!0) : (0, Wo.d)()
              },
              "aria-expanded": !Rp,
              "aria-label": Rp ? "Expand replay viewer" : "Collapse replay viewer",
              children: (0, Ip.jsx)(cp.e, {
                name: Rp ? "angle-up" : "angle-down"
              })
            }), !Rp && (0, Ip.jsxs)("div", {
              className: "ReplayViewerBarBody",
              children: [Jp && kp > 0 && (0, Ip.jsx)(YC, {
                maxTick: Mp,
                displayTick: Gp,
                pb: mp,
                cameraKeyframes: Hp,
                playbackMark: Yp,
                moments: xp,
                onSeek: Np,
                onPause: po,
                onScrubTickChange: Oo,
                onMoveCameraKeyframe: oo,
                onUpdateCameraKeyframe: go,
                onDeleteCameraKeyframe: Zo,
                onUseCurrentCamera: zo,
                onMarkRange: Do,
                onCropRange: Bo,
                onDeleteKeyframesInRange: To,
                onClearMark: ao,
                zoomLevel: rp,
                onZoomLevelChange: dp
              }, Mp), (0, Ip.jsxs)("div", {
                className: "ReplayViewerControls",
                children: [(0, Ip.jsxs)("div", {
                  className: "ReplayViewerControlsLeftSide",
                  children: [(0, Ip.jsxs)("div", {
                    className: "ReplayViewerControlsGroup FileGroup",
                    children: [Jp && (0, Ip.jsxs)("div", {
                      className: "ReplayViewerFileName",
                      children: [null !== Qp && void 0 !== Qp ? Qp : "Unsaved recording", Ep ? " *" : ""]
                    }), (0, Ip.jsxs)(vo, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ro("replayLoad")
                      },
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replayLoad",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Load "
                      })]
                    }), (0, Ip.jsxs)(sT.d, {
                      className: "ReplayViewerActionButton",
                      onClick: Wo.d,
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replayViewerOpen",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Hide "
                      })]
                    }), (0, Ip.jsxs)(So, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ro("replaySave")
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replaySave",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Save "
                      })]
                    }), (0, Ip.jsxs)(sT.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        qp.gameBridge.send("leaveGame", {
                          reloadPath: (0, Oi.d)()
                        })
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replayExit",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Exit "
                      })]
                    }), (0, Ip.jsxs)(Ro, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        ro("replaySaveAs")
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replaySaveAs",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Save As "
                      })]
                    }), (0, Ip.jsxs)(sT.d, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        qp.gameBridge.send("exportReplayVideo", null)
                      },
                      disabled: !Jp || 0 === kp || tp,
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replayExportVideo",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Export "
                      })]
                    })]
                  }), (0, Ip.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Ip.jsxs)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: [(0, Ip.jsx)("span", {
                        children: " Camera Mode "
                      }), (0, Ip.jsx)(hl.c, {
                        noaAction: "replayChangeCameraMode",
                        padHidesKey: !0
                      })]
                    }), (0, Ip.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody CameraModes",
                      children: [(0, Ip.jsx)(Wp.d, {
                        tooltipInner: (0, Ip.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Replicate how the camera was set when recorded."
                        }),
                        children: (0, Ip.jsxs)(sT.Y, {
                          className: "ReplayViewerModeButton",
                          active: "recording" === Pp,
                          onClick: () => {
                            Vo("recording")
                          },
                          disabled: !Jp,
                          children: ["Recorded ", (0, Ip.jsx)(cp.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Ip.jsx)(Wp.d, {
                        tooltipInner: (0, Ip.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Move the camera freely around."
                        }),
                        children: (0, Ip.jsxs)(sT.Y, {
                          className: "ReplayViewerModeButton",
                          active: "freecam" === Pp,
                          onClick: () => {
                            Vo("freecam")
                          },
                          disabled: !Jp,
                          children: ["Free ", (0, Ip.jsx)(cp.e, {
                            name: "circle-info"
                          })]
                        })
                      }), (0, Ip.jsx)(Wp.d, {
                        tooltipInner: (0, Ip.jsx)("div", {
                          className: "ReplayTooltip",
                          children: "Display the replay in real time using keyframes."
                        }),
                        children: (0, Ip.jsxs)(sT.Y, {
                          className: "ReplayViewerModeButton",
                          active: "keyframe" === Pp,
                          onClick: () => {
                            Vo("keyframe")
                          },
                          disabled: !Jp,
                          children: ["Preview ", (0, Ip.jsx)(cp.e, {
                            name: "circle-info"
                          })]
                        })
                      })]
                    })]
                  })]
                }), (0, Ip.jsxs)("div", {
                  className: "ReplayViewerControlsGroup TimeGroup",
                  children: [(0, Ip.jsxs)("div", {
                    className: "ReplayViewerTimecodeContainer",
                    children: [(0, Ip.jsxs)("span", {
                      className: "ReplayViewerTimecode",
                      children: [(0, Ip.jsx)("span", {
                        className: "ReplayViewerTimecodeNow",
                        children: CC(Gp, mp)
                      }), (0, Ip.jsx)("span", {
                        className: "ReplayViewerTimecodeDivider",
                        children: "/"
                      }), (0, Ip.jsx)("span", {
                        className: "ReplayViewerTimecodeTotal",
                        children: CC(Mp, mp)
                      })]
                    }), (0, Ip.jsxs)("span", {
                      className: "ReplayViewerTickLabel",
                      children: ["Tick ", Gp, " / ", Mp]
                    })]
                  }), (0, Ip.jsxs)("div", {
                    className: "ReplayViewerTimecodeControls",
                    children: [(0, Ip.jsxs)(sT.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        io("replaySkipBack")
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsxs)("span", {
                        children: [" ", (0, Ip.jsx)(cp.e, {
                          name: "clock-rotate-left"
                        }), " 1s"]
                      }), (0, Ip.jsx)(hl.c, {
                        noaAction: "replaySkipBack",
                        padHidesKey: !0
                      })]
                    }), (0, Ip.jsxs)(sT.m, {
                      className: "ReplayViewerMediaButton PlayButton",
                      onClick: () => {
                        qp.gameBridge.send("setReplayPlaying", !np)
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsxs)("span", {
                        children: [" ", np ? (0, Ip.jsx)(cp.e, {
                          name: "pause"
                        }) : (0, Ip.jsx)(cp.e, {
                          name: "play"
                        }), " "]
                      }), (0, Ip.jsx)(hl.c, {
                        noaAction: "replayPlayPause",
                        padHidesKey: !0
                      })]
                    }), (0, Ip.jsxs)(sT.d, {
                      className: "ReplayViewerMediaButton SkipButton",
                      onClick: () => {
                        io("replaySkipForward")
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsxs)("span", {
                        children: [" ", (0, Ip.jsx)(cp.e, {
                          name: "rotate-forward"
                        }), " 1s"]
                      }), (0, Ip.jsx)(hl.c, {
                        noaAction: "replaySkipForward",
                        padHidesKey: !0
                      })]
                    })]
                  })]
                }), (0, Ip.jsxs)("div", {
                  className: "ReplayViewerControlsRightSide",
                  children: [(0, Ip.jsxs)("div", {
                    className: "ReplayViewerControlsGroup RecordKeyframeGroup",
                    children: [(0, Ip.jsxs)(sT.m, {
                      className: "ReplayViewerActionButton",
                      onClick: () => {
                        io("replayRecordKeyframe")
                      },
                      disabled: !Jp,
                      children: [(0, Ip.jsx)(hl.c, {
                        noaAction: "replayRecordKeyframe",
                        padHidesKey: !0
                      }), (0, Ip.jsx)("span", {
                        children: " Record keyframe "
                      })]
                    }), (0, Ip.jsx)(fC, {
                      disabled: !Jp
                    }), Yp && (0, Ip.jsx)(sT.Y, {
                      className: "ReplayViewerActionButton",
                      onClick: ao,
                      disabled: !Jp,
                      children: (0, Ip.jsx)("span", {
                        children: " Clear range "
                      })
                    })]
                  }), (0, Ip.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Ip.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Speed"
                    }), (0, Ip.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Ip.jsx)(sT.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          io("replaySpeedDown")
                        },
                        disabled: !Jp || (0, Vb.c)(Xp),
                        children: (0, Ip.jsx)("span", {
                          children: " \u2212 "
                        })
                      }), (0, Ip.jsxs)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: [Xp, "\xd7"]
                      }), (0, Ip.jsx)(sT.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          io("replaySpeedUp")
                        },
                        disabled: !Jp || (0, Vb.b)(Xp),
                        children: (0, Ip.jsx)("span", {
                          children: " + "
                        })
                      })]
                    })]
                  }), (0, Ip.jsxs)("div", {
                    className: "ReplayViewerControlBox",
                    children: [(0, Ip.jsx)("span", {
                      className: "ReplayViewerControlBoxLabel",
                      children: "Timeline Zoom"
                    }), (0, Ip.jsxs)("div", {
                      className: "ReplayViewerControlBoxBody",
                      children: [(0, Ip.jsxs)(sT.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          ro("replayTimelineZoomOut")
                        },
                        disabled: !Jp || rp <= lC[0],
                        children: [(0, Ip.jsx)("span", {
                          children: " \u2212 "
                        }), (0, Ip.jsx)(hl.c, {
                          noaAction: "replayTimelineZoomOut",
                          padHidesKey: !0
                        })]
                      }), (0, Ip.jsx)("span", {
                        className: "ReplayViewerControlBoxValue",
                        children: iC(rp)
                      }), (0, Ip.jsxs)(sT.d, {
                        className: "ReplayViewerMediaButton Compact",
                        onClick: () => {
                          ro("replayTimelineZoomIn")
                        },
                        disabled: !Jp || rp >= lC[lC.length - 1],
                        children: [(0, Ip.jsx)("span", {
                          children: " + "
                        }), (0, Ip.jsx)(hl.c, {
                          noaAction: "replayTimelineZoomIn",
                          padHidesKey: !0
                        })]
                      })]
                    })]
                  })]
                })]
              }), (0, Ip.jsx)("div", {
                className: "ReplayViewerEmptyState",
                children: !Jp && "Load a recording to begin playback"
              })]
            })]
          })]
        })
      }));
    var Ii = gp(1817);

    function li() {
      const [, pp] = (0, Tp.useState)(0);
      return (0, ap.f)("replayViewer|uiVisibilityChanged", (() => {
          pp((pp => pp + 1))
        })), (0, ap.f)("replayViewer|replayLoaded", (() => {
          pp((pp => pp + 1))
        })),
        function() {
          if (!(0, Ii.f)()) return {};
          const pp = {
              [EC.c]: "true"
            },
            op = (0, hC.e)();
          for (const {
              group: gp,
              dataAttr: Zp
            }
            of EC.d) Zp && !op[gp] && (pp[Zp] = "true");
          return pp
        }()
    }
    var bi = gp(38151),
      ji = gp(11696);
    const qi = new Set(Object.values(hp.v));

    function Ci(pp) {
      qp.gameBridge.send("pressCustomButton", {
        id: pp,
        down: !0
      }), qp.gameBridge.send("pressCustomButton", {
        id: pp,
        down: !1
      })
    }
    var ii = gp(11683);
    const Ui = (0, Tp.memo)((function() {
      var pp, op, gp;
      const Zp = (0, vp.h)("customButtons");
      (0, Tp.useEffect)((() => Zp ? (qp.gameBridge.send("bindCustomButtonKeys", Zp.filter(ji.d).map((pp => {
        let {
          id: op,
          keycode: gp
        } = pp;
        return {
          id: op,
          keycode: gp
        }
      }))), () => {
        qp.gameBridge.send("bindCustomButtonKeys", [])
      }) : () => {}), [Zp]);
      const zp = (0, Qp.c)(),
        Op = null !== (pp = null === Zp || void 0 === Zp ? void 0 : Zp.filter((pp => {
          return (0, ji.d)(pp) && !(zp && (op = pp.id, qi.has(op)));
          var op
        }))) && void 0 !== pp ? pp : [],
        Dp = (0, ii.h)(),
        ap = null !== (op = null === (gp = (0, Ug.d)()) || void 0 === gp ? void 0 : gp.hideButtonHints) && void 0 !== op && op,
        Bp = "customButton" !== (null === Dp || void 0 === Dp ? void 0 : Dp.kind) || ap ? null : Dp.id,
        lp = Op.length > 0,
        bp = (0, Tp.useRef)(null);
      return (0, Tp.useLayoutEffect)((() => {
        if (!lp) return () => {};
        const pp = bp.current,
          op = pp.closest(".InGameUi"),
          gp = () => {
            op.style.setProperty("--custom-buttons-top", `${pp.offsetTop}px`)
          };
        gp();
        const Zp = new ResizeObserver(gp);
        return Zp.observe(pp), Zp.observe(pp.parentElement), () => {
          Zp.disconnect(), op.style.removeProperty("--custom-buttons-top")
        }
      }), [lp]), (0, Ip.jsx)("div", {
        ref: bp,
        className: "" + ((0, bg.isMobile)() ? "CustomIconsMobile" : "CustomIcons"),
        children: Op.map((pp => {
          var op, gp;
          return (0, Ip.jsx)(ri, {
            button: pp,
            padGlyph: pp.id === Bp && null !== (op = null === (gp = (0, pg.f)()) || void 0 === gp ? void 0 : gp.getBoundButton("actionButton")) && void 0 !== op ? op : null
          }, pp.id)
        }))
      })
    }));

    function ri(pp) {
      let {
        button: op,
        padGlyph: gp
      } = pp;
      const Zp = (0, Tp.useRef)(null),
        zp = () => {
          null !== Zp.current && (Zp.current = null, qp.gameBridge.send("pressCustomButton", {
            id: op.id,
            down: !1
          }))
        };
      (0, Tp.useEffect)((() => zp), []);
      const Op = (0, AZ.b)(zp, {
          pressesOnPointerDown: !0
        }),
        Dp = pp => {
          Zp.current === pp.pointerId && zp()
        };
      return (0, Ip.jsxs)("div", {
        className: "CustomIcon",
        ...Op,
        onLostPointerCapture: Dp,
        children: [(0, Ip.jsx)(Yp.b, {
          icon: op.icon,
          keyboardHint: (0, ji.b)(op.keycode),
          padGlyph: gp,
          onPointerDown: pp => {
            try {
              pp.currentTarget.setPointerCapture(pp.pointerId)
            } catch {
              return
            }
            null === Zp.current && qp.gameBridge.send("pressCustomButton", {
              id: op.id,
              down: !0
            }), Zp.current = pp.pointerId
          },
          onPointerUp: Dp,
          onPointerCancel: Dp,
          showTouchTutorialPubSubId: !1,
          showRedDotPubSubId: !1
        }), op.description && (0, Ip.jsx)("div", {
          className: "CustomIconDescription SmallTextBold",
          children: op.description
        })]
      })
    }
    const di = {
        [hp.v.previous]: "sessionBasedGame:spectatorPreviousPlayer",
        [hp.v.next]: "sessionBasedGame:spectatorNextPlayer",
        [hp.v.swapView]: "sessionBasedGame:spectatorSwapView",
        [hp.v.flyFree]: "sessionBasedGame:spectatorFreecam",
        [hp.v.watch]: "sessionBasedGame:spectatorWatchPlayers",
        [hp.v.playAgain]: "sessionBasedGame:spectatorPlayAgain"
      },
      Vi = new Set([hp.v.previous, hp.v.next, hp.v.swapView]);

    function vi(pp, op) {
      return [...document.querySelectorAll(pp)].flatMap((pp => {
        const gp = pp.getBoundingClientRect();
        return gp.width > 0 && op(gp) && "hidden" !== getComputedStyle(pp).visibility ? [gp] : []
      }))
    }

    function Si(pp) {
      return null === pp.watching ? "flying" : pp.close ? "close" : "chase"
    }
    const Ri = (0, Tp.memo)((function() {
        const pp = (0, vp.h)("_spectatorHud"),
          {
            t: op
          } = (0, Rp.D)();
        return pp ? (0, Ip.jsx)("div", {
          className: "SpectatorBannerLayer",
          "data-spectator-view": Si(pp),
          children: (0, Ip.jsx)("div", {
            className: "SpectatorRibbon",
            children: (0, Ip.jsxs)("div", {
              className: "SpectatorRibbonTitle FullyFancyText",
              children: [(0, Ip.jsx)(cp.e, {
                name: "eye"
              }), op("sessionBasedGame:spectatingTitle")]
            })
          })
        }) : null
      })),
      Fi = (0, Tp.memo)((function() {
        const pp = (0, vp.h)("_spectatorHud"),
          op = (0, vp.h)("customButtons"),
          {
            t: gp
          } = (0, Rp.D)();
        if (!pp) return null;
        const Zp = (null !== op && void 0 !== op ? op : []).filter((pp => void 0 !== di[pp.id]));
        return 0 === Zp.length ? null : (0, Ip.jsx)(Ai, {
          children: Zp.map((pp => (0, Ip.jsx)(yi, {
            button: pp,
            label: gp(di[pp.id])
          }, pp.id)))
        })
      }));

    function Ai(pp) {
      let {
        children: op
      } = pp;
      const gp = (0, Tp.useRef)(null),
        {
          isTouchScreen: Zp
        } = (0, Vp.m)(["isTouchScreen"]),
        zp = (0, Tp.useRef)(null);
      return (0, ap.f)(Uo.c, (() => {
        var pp;
        null === (pp = zp.current) || void 0 === pp || pp.call(zp)
      })), (0, Tp.useLayoutEffect)((() => {
        const pp = gp.current;
        if (!Zp || !pp) return;
        const op = () => {
          pp.style.removeProperty("translate");
          const op = pp.getBoundingClientRect(),
            gp = vi(".JoystickBase, .TouchSprintHit", (pp => pp.left < op.right && pp.right > op.left && pp.bottom > op.top)).map((pp => pp.top)),
            Zp = (0, Uo.m)(op.left, op.right, -1 / 0);
          null !== Zp && gp.push(Zp);
          let Tp = 0 === gp.length ? 0 : op.bottom + 6 - Math.min(...gp);
          for (let pp = 0; Tp > 0 && pp < 3; pp++) {
            const pp = op.top - Tp,
              gp = op.bottom - Tp,
              Zp = vi(".Joystick.Resting .JoystickBase, .TouchSprintHit", (Zp => Zp.left < op.right && Zp.right > op.left && Zp.top < gp + 6 && Zp.bottom > pp)).map((pp => pp.top));
            if (0 === Zp.length) break;
            Tp = op.bottom + 6 - Math.min(...Zp)
          }
          Tp > 0 && pp.style.setProperty("translate", `0 ${-Math.ceil(Tp)}px`)
        };
        zp.current = op, op();
        const Tp = new ResizeObserver(op);
        return Tp.observe(pp), Tp.observe(pp.parentElement), window.addEventListener("resize", op), () => {
          zp.current = null, Tp.disconnect(), window.removeEventListener("resize", op), pp.style.removeProperty("translate")
        }
      }), [Zp]), (0, Ip.jsx)("div", {
        ref: gp,
        className: "SpectatorControlsBar",
        children: op
      })
    }

    function yi(pp) {
      let {
        button: op,
        label: gp
      } = pp;
      const Zp = op.id === hp.v.playAgain,
        Tp = Vi.has(op.id),
        zp = Zp ? sT.m : sT.d,
        Dp = (0, ji.b)(op.keycode);
      return (0, Ip.jsx)(zp, {
        className: Op()("SpectatorButton", {
          SpectatorIconButton: Tp,
          SpectatorPlayAgain: Zp
        }),
        onClick: () => {
          Ci(op.id)
        },
        touchPressOn: "pointerup",
        padIgnore: !0,
        ariaLabel: Tp ? gp : void 0,
        title: Tp ? void 0 === Dp ? gp : `${gp} (${Dp})` : void 0,
        children: (0, Ip.jsxs)("div", {
          className: "SpectatorButtonInner",
          children: [(0, Ip.jsx)(cp.e, {
            name: op.icon
          }), !Tp && (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsx)("span", {
              className: "SpectatorButtonLabel",
              children: gp
            }), (0, Ip.jsx)(hl.c, {
              className: "SpectatorButtonKey",
              keyCode: op.keycode,
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    var si = gp(41768),
      Ji = gp(1198);

    function Li(pp) {
      const op = Vp.b.get("clientEscMenuOptions");
      return "mouse" === pp ? op.mouseSensitivity : (0, Ji.r)(op)
    }
    const ki = (0, Tp.memo)((function() {
      const pp = (0, vp.h)("_spectatorHud");
      return pp && null !== pp.watching ? (0, Ip.jsx)(Mi, {}) : null
    }));

    function Mi() {
      const pp = (0, Tp.useRef)(null);
      return (0, Tp.useEffect)((() => {
        const op = pp.current,
          gp = (0, Vg.t)(op);
        let Zp = null;
        const Tp = pp => {
            if (null !== Zp && Zp.pointerId !== pp.pointerId) return;
            const gp = 0 === pp.button || 2 === pp.button && "mouse" === pp.pointerType;
            if (Zp = gp ? {
                pointerId: pp.pointerId,
                button: pp.button,
                x: pp.clientX,
                y: pp.clientY,
                dragging: !1,
                lastX: pp.clientX,
                lastY: pp.clientY,
                sensitivity: Li(pp.pointerType)
              } : null, null !== Zp) try {
              op.setPointerCapture(pp.pointerId)
            } catch {}
          },
          zp = (pp, op) => {
            if (pp.dragging)(0, si.g)(op.clientX - pp.lastX, op.clientY - pp.lastY, pp.sensitivity);
            else {
              if (Math.hypot(op.clientX - pp.x, op.clientY - pp.y) <= 12) return;
              pp.dragging = !0
            }
            pp.lastX = op.clientX, pp.lastY = op.clientY
          },
          Op = pp => {
            var op;
            (null === (op = Zp) || void 0 === op ? void 0 : op.pointerId) === pp.pointerId && zp(Zp, pp)
          },
          Dp = pp => {
            var op;
            if ((null === (op = Zp) || void 0 === op ? void 0 : op.pointerId) !== pp.pointerId) return;
            const gp = Zp;
            Zp = null, gp.dragging ? zp(gp, pp) : gp.button === pp.button && Math.hypot(pp.clientX - gp.x, pp.clientY - gp.y) <= 12 && Ci(2 === gp.button ? hp.v.previous : hp.v.view)
          },
          ap = pp => {
            var op;
            (null === (op = Zp) || void 0 === op ? void 0 : op.pointerId) === pp.pointerId && (Zp = null)
          };
        return op.addEventListener("pointerdown", Tp), op.addEventListener("pointermove", Op), op.addEventListener("pointerup", Dp), op.addEventListener("pointercancel", ap), op.addEventListener("lostpointercapture", ap), () => {
          gp(), op.removeEventListener("pointerdown", Tp), op.removeEventListener("pointermove", Op), op.removeEventListener("pointerup", Dp), op.removeEventListener("pointercancel", ap), op.removeEventListener("lostpointercapture", ap), (0, si.i)()
        }
      }), []), (0, Ip.jsx)("div", {
        ref: pp,
        className: "SpectatorViewCatcher"
      })
    }
    var ni = gp(4227);
    const Xi = function(pp) {
        const op = new URLSearchParams(pp).get("prepaint");
        return "zero" === op || "near" === op || "off" === op ? op : null
      }("undefined" === typeof window ? "" : window.location.search),
      mi = (Wi = Xi, ci = pD.c.prepaint_near_v1, "off" === Wi ? null : null !== Wi && void 0 !== Wi ? Wi : "near" === ci ? "near" : null);
    var Wi, ci;

    function Gi(pp) {
      null !== Xi && "off" !== Xi && console.log(`[prepaint] ${pp} at ${Math.round(performance.now())} ms`)
    }
    var wi = gp(41773),
      Pi = gp(11776);

    function Hi(pp) {
      return function(pp) {
        if ("undefined" !== typeof document && "hidden" === document.visibilityState) return pp("hidden"), () => {};
        let op, gp = !1;
        const Zp = Zp => {
            gp || (gp = !0, cancelAnimationFrame(Tp), clearTimeout(op), clearTimeout(zp), pp(Zp))
          },
          Tp = requestAnimationFrame((() => {
            op = setTimeout((() => {
              Zp("frame")
            }), 0)
          })),
          zp = setTimeout((() => {
            Zp("backstop")
          }), 1e3);
        return () => {
          gp = !0, cancelAnimationFrame(Tp), clearTimeout(op), clearTimeout(zp)
        }
      }((op => {
        Gi(`starting what waited for the show (${op})`), (0, NO.unstable_batchedUpdates)(pp)
      }))
    }
    const ui = {
      zero: "PrePaintZero",
      near: "PrePaintNear"
    };
    const Yi = (0, gp(4415).c)() ? (0, Tp.lazy)((() => Promise.all([gp.e(303), gp.e(334), gp.e(281)]).then((() => gp(54591))))) : null,
      xi = (0, Tp.memo)((function(pp) {
        let {
          shown: op
        } = pp;
        const gp = function(pp) {
            const [op] = (0, Tp.useState)((() => new ip.h(pp, null === mi || pp ? null : Hi)));
            return (0, Tp.useEffect)((() => () => {
              op.dispose()
            }), [op]), op
          }(op),
          [zp] = (0, Tp.useState)((() => op ? null : new wi.f(void 0, void 0, (pp => {
            Zp.d.noteWorkDuringAdmissionWait(pp)
          }))));
        return (0, Tp.useEffect)((() => null === zp ? void 0 : (0, wi.n)(zp)), [zp]), (0, Tp.useLayoutEffect)((() => {
          op && (null === zp || void 0 === zp || zp.show(), gp.show())
        }), [op, gp, zp]), (0, Ip.jsx)(ip.e.Provider, {
          value: gp,
          children: (0, Ip.jsx)(wi.c.Provider, {
            value: zp,
            children: (0, Ip.jsx)(Qi, {})
          })
        })
      })),
      Qi = (0, Tp.memo)((function() {
        const {
          isUiHidden: pp,
          isUiHiddenByCamera: op,
          isUiHiddenByPostMatch: gp,
          isChatFoldedByPostMatch: Zp,
          worldPanelHud: zp,
          isTouchScreen: Dp
        } = (0, Vp.m)(["isUiHidden", "isUiHiddenByCamera", "isUiHiddenByPostMatch", "isChatFoldedByPostMatch", "worldPanelHud", "isTouchScreen"]), ap = (0, vl.d)(), Bp = li(), lp = (0, ip.k)(), bp = (0, Tp.useRef)(null), jp = (0, vp.h)("showKillfeed");
        return function() {
            const pp = (0, ip.k)();
            (0, Tp.useEffect)((() => pp.whenShown(Up)), [pp])
          }(),
          function() {
            const pp = (0, vp.h)("inventoryColourOverride");
            (0, Tp.useEffect)((() => {
              if (!pp) return;
              const {
                panel: op,
                slot: gp,
                slotSelected: Zp,
                slotUnavailable: Tp
              } = gg(pp), zp = document.documentElement.style;
              return zp.setProperty("--InventoryPanelColour", op), zp.setProperty("--InventorySlotColour", gp), zp.setProperty("--InventorySlotSelectedColour", Zp), zp.setProperty("--InventorySlotUnavailableColour", Tp), () => {
                zp.removeProperty("--InventoryPanelColour"), zp.removeProperty("--InventorySlotColour"), zp.removeProperty("--InventorySlotSelectedColour"), zp.removeProperty("--InventorySlotUnavailableColour")
              }
            }), [pp])
          }(), ag(), (0, Tp.useLayoutEffect)((() => lp.atShow((() => {
            var pp;
            null === (pp = bp.current) || void 0 === pp || pp.classList.remove("PreMounted")
          }))), [lp]),
          function(pp, op) {
            const gp = (0, Tp.useContext)(wi.c);
            (0, Tp.useEffect)((() => {
              const Zp = mi;
              if (null === Zp || null === gp || op.shown) return;
              let Tp = !1,
                zp = null;
              const Op = () => {
                  var op, gp, Tp;
                  null === (op = zp) || void 0 === op || op(), zp = null, null === (gp = pp.current) || void 0 === gp || gp.classList.remove(ui[Zp]), null === (Tp = pp.current) || void 0 === Tp || Tp.removeAttribute("inert")
                },
                Dp = gp.whenAllMounted((() => {
                  const op = pp.current;
                  null === op || Vp.b.get("isAppSkipped") ? Gi(null === op ? "not drawn: no root" : "not drawn: a full-screen prompt skips the app's paint") : (Tp = !0, op.setAttribute("inert", ""), op.classList.add(ui[Zp]), Gi(`drawing ${Zp}`), zp = (0, Pi.h)((() => {
                    zp = null, Op(), Gi("drawn")
                  })))
                })),
                ap = op.atShow((() => {
                  null !== zp ? (Op(), Gi("cut short as the UI showed")) : Tp || Gi("not drawn before the UI showed")
                }));
              return () => {
                Dp(), ap(), Op()
              }
            }), [pp, op, gp])
          }(bp, lp), (0, Ip.jsxs)(Ip.Fragment, {
            children: [(0, Ip.jsxs)("div", {
              ref: bp,
              className: Op()("InGameUi", {
                PreMounted: !lp.shown,
                Hidden: pp,
                HiddenByCamera: op,
                HiddenByPostMatch: gp,
                ChatFoldedByPostMatch: Zp,
                HiddenByWorldPanel: null !== zp,
                WorldPanelTouchControl: "touchControls" === zp
              }),
              ...Bp,
              children: [(0, Ip.jsxs)(wi.g, {
                children: [(0, Ip.jsx)(ki, {}), (0, Ip.jsx)(Fz.e, {}), (0, Ip.jsx)(Lz, {})]
              }), (0, Ip.jsx)(ip.i, {
                children: (0, Ip.jsx)(Mz, {})
              }), (0, Ip.jsxs)(wi.g, {
                children: [(0, Ip.jsx)(Hl, {}), (0, Ip.jsx)(el, {}), Dp && (0, Ip.jsx)(Kl, {})]
              }), (0, Ip.jsxs)(wi.g, {
                children: [(0, Ip.jsx)(UT, {}), (0, Ip.jsx)(pO, {}), (0, Ip.jsx)(rO, {}), (0, Ip.jsx)(vO, {}), (0, Ip.jsx)(AO, {})]
              }), (0, Ip.jsx)(ip.i, {
                children: (0, Ip.jsx)(Tz, {
                  children: (0, Ip.jsx)(Zz, {})
                })
              }), (0, Ip.jsx)(ip.i, {
                children: (0, Ip.jsx)(Uz, {})
              }), (0, Ip.jsx)(ip.i, {
                children: (0, Ip.jsx)(Rz.e, {})
              }), (0, Ip.jsxs)(wi.g, {
                children: [(0, Ip.jsx)(Ql.c, {}), (0, Ip.jsx)(ai, {})]
              }), null, (0, Ip.jsxs)(wi.g, {
                children: [(0, Ip.jsx)(Bb.f, {}), (0, Ip.jsx)(Ib.g, {})]
              }), (0, Ip.jsx)(wi.g, {
                children: (0, Ip.jsx)(dT.m, {})
              }), (0, Ip.jsx)(wi.g, {
                children: (0, Ip.jsx)(pU, {
                  showChat: ap
                })
              }), (0, Ip.jsxs)(wi.g, {
                children: [(0, Ip.jsx)(bb, {}), (0, Ip.jsx)(xl, {}), (0, Ip.jsx)(Ri, {}), (0, Ip.jsx)(dT.k, {})]
              }), (0, Ip.jsxs)("div", {
                className: Op()("RightElements", {
                  RightElementsTouchscreen: Dp
                }),
                "data-camera-keeper-host": "",
                children: [(0, Ip.jsxs)("div", {
                  className: wz.q,
                  "data-holds-camera-keeper": "",
                  children: [(0, Ip.jsxs)("div", {
                    className: "TopRightElementsLeft",
                    "data-holds-camera-keeper": "",
                    children: [(0, Ip.jsx)(wi.g, {
                      children: (0, Ip.jsx)(ml.c, {})
                    }), (0, Ip.jsx)(wi.g, {
                      children: (0, Ip.jsx)(Gp, {})
                    }), (0, Ip.jsxs)("div", {
                      className: wz.u,
                      "data-holds-camera-keeper": "",
                      children: [(0, Ip.jsx)(wi.g, {
                        children: (0, Ip.jsx)(PO.d, {})
                      }), bg.featureFlags.useSocialFeatures && (0, Ip.jsx)(ip.i, {
                        children: (0, Ip.jsx)(HO.e, {
                          placement: "inGame"
                        })
                      })]
                    }), bg.featureFlags.useSocialFeatures && (0, Ip.jsx)(ip.i, {
                      children: (0, Ip.jsx)(KO, {})
                    }), bg.featureFlags.useSocialFeatures && (0, Ip.jsx)(ip.i, {
                      children: (0, Ip.jsx)(BD, {})
                    }), jp && (0, Ip.jsx)(ip.i, {
                      children: (0, Ip.jsx)(hz, {})
                    }), (0, Ip.jsx)(wi.g, {
                      children: (0, Ip.jsx)(bi.d, {})
                    })]
                  }), bg.featureFlags.useSocialFeatures && (0, Ip.jsx)("div", {
                    className: "TopRightElementsRight",
                    children: (0, Ip.jsx)(wi.g, {
                      children: (0, Ip.jsx)(wl.b, {})
                    })
                  })]
                }), (0, Ip.jsxs)(wi.g, {
                  children: [(0, Ip.jsx)(dT.c, {
                    placement: "topRight"
                  }), (0, Ip.jsx)(oU, {})]
                })]
              }), Yi && (0, Ip.jsx)(Tp.Suspense, {
                fallback: null,
                children: (0, Ip.jsx)(Yi, {})
              }), (0, Ip.jsx)("div", {
                className: "LeftCentre",
                children: (0, Ip.jsx)(wi.g, {
                  children: (0, Ip.jsx)(Ui, {})
                })
              }), (0, Ip.jsxs)("div", {
                className: "BottomCentre",
                "data-holds-camera-keeper": Dp ? "" : void 0,
                children: [(0, Ip.jsxs)(ip.i, {
                  children: [(0, Ip.jsx)(dp.f, {}), (0, Ip.jsx)(np, {})]
                }), (0, Ip.jsx)(wi.g, {
                  children: (0, Ip.jsx)(ti, {})
                }), (0, Ip.jsxs)("div", {
                  className: "BottomElements",
                  "data-holds-camera-keeper": Dp ? "" : void 0,
                  children: [(0, Ip.jsx)("div", {
                    className: Op()("BottomLeftElements", {
                      Touch: Dp
                    }),
                    children: (0, Ip.jsxs)(wi.g, {
                      children: [(0, Ip.jsx)(qD, {}), !Dp && (0, Ip.jsx)(ni.b, {})]
                    })
                  }), (0, Ip.jsx)(wi.g, {
                    children: (0, Ip.jsx)(Ni, {
                      isTouchScreen: Dp
                    })
                  }), (0, Ip.jsx)(wi.g, {
                    children: (0, Ip.jsx)(sO, {
                      isTouchScreen: Dp
                    })
                  })]
                })]
              }), (0, Ip.jsx)("div", {
                className: "MiddleLeft"
              }), Dp && (0, Ip.jsx)(wi.g, {
                children: (0, Ip.jsx)(QZ, {})
              }), (0, Ip.jsx)("div", {
                className: "CameraFadeHost",
                ref: Vg.s
              })]
            }), (0, Ip.jsx)(ip.i, {
              children: (0, Ip.jsx)(Ub.b, {})
            }), (0, Ip.jsx)(ip.i, {
              children: (0, Ip.jsx)(Db, {})
            }), (0, Ip.jsx)(wi.g, {
              first: !0,
              children: (0, Ip.jsx)(Vl, {})
            }), (0, Ip.jsx)(wi.g, {
              first: !0,
              children: (0, Ip.jsx)(rb.k, {})
            }), (0, Ip.jsx)(ip.i, {
              children: (0, Ip.jsx)(Ei, {})
            })]
          })
      }));

    function Ei() {
      return (0, Tp.useEffect)((() => {
        const pp = setTimeout((() => {
          (0, jp.d)()
        }), 0);
        return () => {
          clearTimeout(pp), jp.e.aU(!1)
        }
      }), []), null
    }
    const ti = (0, Tp.memo)((function() {
        const pp = (0, ap.h)("aimingOverlay", "none");
        (0, sp.c)();
        const op = (0, vp.k)("middleTextUpper"),
          gp = (0, vp.k)("middleTextLower"),
          Zp = "sniper" === pp;
        return (0, Ip.jsxs)("div", {
          className: "MiddleTextBottom",
          style: Zp ? {
            visibility: "hidden"
          } : {},
          children: [(0, Ip.jsx)(Ki, {
            text: op,
            className: "MiddleText MiddleTextUpper SmallTextBold",
            maxHeightFraction: ei,
            shown: !Zp
          }), (0, Ip.jsx)(Ki, {
            text: gp,
            className: "MiddleText",
            maxHeightFraction: fi,
            shown: !Zp
          })]
        })
      })),
      ei = .3,
      fi = .2;

    function Ki(pp) {
      let {
        text: op,
        className: gp,
        maxHeightFraction: Zp,
        shown: zp
      } = pp;
      const Op = (0, Tp.useRef)(null),
        Dp = (0, Tp.useRef)(null);
      return function(pp, op, gp, Zp) {
        (0, Tp.useLayoutEffect)((() => {
          const Zp = pp.current,
            Tp = op.current;
          if (!Zp || !Tp) return;
          let zp = -1,
            Op = -1;
          const Dp = pp => (Tp.style.setProperty("zoom", String(pp)), Zp.getBoundingClientRect().height),
            ap = () => {
              const pp = document.documentElement.clientHeight * gp;
              let op = 1;
              if (Dp(1) > pp) {
                let gp = .5,
                  Zp = 1;
                for (let op = 0; op < 6; op++) {
                  const op = (gp + Zp) / 2;
                  Dp(op) <= pp ? gp = op : Zp = op
                }
                op = gp
              }
              Op = Dp(op), zp = Zp.getBoundingClientRect().width
            };
          ap();
          let Bp = 0;
          const Ip = () => {
              cancelAnimationFrame(Bp), Bp = requestAnimationFrame(ap)
            },
            lp = new ResizeObserver((() => {
              const {
                width: pp,
                height: op
              } = Zp.getBoundingClientRect();
              pp === zp && op === Op || Ip()
            }));
          return lp.observe(Zp), window.addEventListener("resize", Ip), () => {
            lp.disconnect(), window.removeEventListener("resize", Ip), cancelAnimationFrame(Bp), Tp.style.removeProperty("zoom")
          }
        }), [pp, op, gp, Zp])
      }(Op, Dp, Zp, op.content), (0, BT.i)(zp && op.hasText, Dp, op.content), (0, Ip.jsx)("div", {
        ref: Op,
        className: "MiddleTextFit",
        children: (0, Ip.jsx)(lb, {
          ref: Dp,
          text: op,
          className: gp
        })
      })
    }
    const Ni = (0, Tp.memo)((function(pp) {
        let {
          isTouchScreen: op
        } = pp;
        const gp = (0, ap.h)("aimingOverlay", "none");
        (0, sp.c)();
        const Zp = (0, vp.h)("useInventory"),
          Tp = op ? 1 : No.c.scale();
        return (0, Ip.jsxs)("div", {
          className: "BottomMiddleElements",
          style: {
            visibility: "sniper" === gp ? "hidden" : void 0,
            zoom: 1 === Tp ? void 0 : Tp
          },
          children: [(0, Ip.jsx)(lp, {}), (0, Ip.jsx)(dT.c, {}), (0, Ip.jsx)(Fi, {}), (0, Ip.jsx)(VT, {}), (0, Ip.jsx)(ip.i, {
            children: (0, Ip.jsx)(cl, {})
          }), (0, Ip.jsxs)("div", {
            className: "HotBarRow",
            children: [Zp ? (0, Ip.jsx)(Eo, {}) : (0, Ip.jsx)(to, {}), (0, Ip.jsx)(og, {})]
          })]
        })
      })),
      pU = (0, Tp.memo)((function(pp) {
        let {
          showChat: op
        } = pp;
        const {
          t: gp
        } = (0, Rp.D)(), {
          clientEscMenuOptions: Zp,
          sessionReplayRecording: zp,
          isTouchScreen: Dp
        } = (0, Vp.m)(["clientEscMenuOptions", "sessionReplayRecording", "isTouchScreen"]);
        (0, sp.c)();
        const {
          userContext: ap,
          isUserContextUpdating: Bp
        } = (0, rp.d)(), lp = (0, vp.h)("hideCoordinates"), {
          lobbyName: jp,
          shownLobbyName: qp
        } = (0, ep.i)("connectedGame"), Cp = (0, bp.b)(), [ip, Up] = (0, Tp.useState)(null);
        (0, Tp.useEffect)((() => {
          Bp || uO.d.getFavouriteLobbies(ap).then((pp => {
            console.log("Got favourite lobbies", pp), Up(pp)
          }))
        }), [Bp, ap]);
        const dp = (0, Tp.useRef)(null);
        return (0, Tp.useLayoutEffect)((() => {
          const pp = dp.current,
            op = document.documentElement,
            gp = new ResizeObserver((() => {
              op.style.setProperty("--InGameHeaderRowsHeight", `${pp.offsetHeight}px`)
            }));
          return gp.observe(pp), () => {
            gp.disconnect(), op.style.removeProperty("--InGameHeaderRowsHeight")
          }
        }), []), wO(dp), (0, Ip.jsxs)(Ip.Fragment, {
          children: [(0, Ip.jsxs)("div", {
            className: Op()(wz.o, {
              Touchscreen: Dp
            }),
            ref: dp,
            children: [(0, Ip.jsxs)("div", {
              className: "InGameHeader",
              children: [(0, Ip.jsxs)("div", {
                className: "InGameHeaderLogo",
                onMouseDown: pp => {
                  pp.stopPropagation(), pp.preventDefault()
                },
                onClick: () => {
                  jo.b.toggleFromKey(qo.w)
                },
                children: [(0, Ip.jsx)(AD.d, {
                  showFace: !0,
                  loading: !1
                }), "bloxd.io"]
              }), (0, Ip.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Ip.jsxs)("div", {
                className: "InGameHeaderGameName",
                children: [null === Cp && (0, Ip.jsx)(AD.d, {}), Cp]
              }), (0, Ip.jsx)("div", {
                className: "InGameHeaderSpacer"
              }), (0, Ip.jsx)("div", {
                className: "InGameHeaderLobbyName",
                children: qp
              }), (0, ND.u)(jp) && (0, Ip.jsx)(Wp.d, {
                tooltipInner: (0, Ip.jsx)("div", {
                  children: gp(null !== ip && ip.includes(jp) ? "customLobby:removeFromFavourites" : "customLobby:addToFavourites")
                }),
                children: (0, Ip.jsx)("div", {
                  children: (0, Ip.jsx)(sT.B, {
                    isLiked: null !== ip && ip.includes(jp),
                    onClick: () => {
                      try {
                        if (!ip) return;
                        ip.includes(jp) ? (uO.d.unfavouriteLobby(ap, jp).catch((pp => {
                          console.error("Failed to favourite lobby", pp)
                        })), Up(ip.filter((pp => pp !== jp)))) : (uO.d.favouriteLobby(ap, jp).catch((pp => {
                          console.error("Failed to favourite lobby", pp)
                        })), Up([...ip, jp]))
                      } catch (pp) {
                        console.error("Failed to like lobby", pp)
                      }
                    },
                    isLoading: null === ip
                  })
                })
              }), (0, Ip.jsx)(ib, {})]
            }), (0, Ip.jsx)(Ll, {
              show: Zp.showFPS,
              asText: zp
            }), !lp && Zp.showCoordinates && (0, Ip.jsx)(nl, {}), !lp && Zp.showChunkCoordinates && (0, Ip.jsx)(Xl, {}), (0, Ip.jsx)(jb, {})]
          }), (0, Ip.jsx)("div", {
            className: "TopLeftElements",
            "data-holds-camera-keeper": "",
            children: (0, Ip.jsx)("div", {
              className: "InGameHeaderAndChat",
              "data-holds-camera-keeper": "",
              children: op && (0, Ip.jsx)(Gg, {})
            })
          })]
        })
      })),
      oU = (0, Tp.memo)((function() {
        var pp, op;
        (0, sp.c)();
        const gp = (0, vp.k)("RightInfoText"),
          Zp = null !== (pp = null === (op = (0, vp.h)("survivalOnboarding")) || void 0 === op ? void 0 : op.goals) && void 0 !== pp ? pp : null,
          [zp, Dp] = (0, Tp.useState)(null);
        (0, Uo.p)(zp, ".RightElements");
        const ap = (0, Tp.useRef)(null),
          lp = (0, lz.e)(ap, "y", String(gp.hasText)),
          {
            isTouchScreen: bp
          } = (0, Vp.m)(["isTouchScreen"]);
        return gp.hasText || Zp ? (0, Ip.jsx)("div", {
          className: "RightInfoDivContainer",
          children: (0, Ip.jsxs)("div", {
            ref: Dp,
            className: "RightInfoStack",
            children: [Zp && (0, Ip.jsx)(mp, {
              goals: Zp
            }), (0, Ip.jsx)(lb, {
              ref: ap,
              text: gp,
              className: Op()("RightInfoDiv", {
                Scrollable: bp && (lp.before || lp.after)
              }),
              children: (0, Ip.jsx)("div", {
                className: "RightInfoDivInner",
                children: (0, Ip.jsx)(Bp.d, {
                  text: gp.content
                })
              })
            })]
          })
        }) : null
      }))
  },
  38316: (pp, op, gp) => {
    gp.d(op, {
      e: () => qp,
      i: () => Ip,
      j: () => lp,
      n: () => Bp,
      p: () => Cp,
      t: () => jp,
      v: () => bp,
      w: () => ip
    });
    var Zp = gp(767),
      Tp = gp(812),
      zp = gp(3257),
      Op = gp(38319),
      Dp = gp(6216);
    const ap = 420,
      Bp = 200,
      Ip = .146,
      lp = 16;

    function bp(pp, op) {
      const gp = (pp - 2 * lp) / Dp.c,
        Zp = Math.floor(Math.min(op, ap, gp));
      return Zp >= Bp ? Zp : 0
    }

    function jp(pp, op) {
      const gp = pp.slice(-Zp.d.length),
        Tp = new Uint32Array(Zp.d.length);
      for (let Op = 0; Op < Zp.d.length; Op++) {
        var zp;
        const pp = null !== (zp = gp[Op]) && void 0 !== zp ? zp : null,
          Zp = null === pp ? void 0 : op(pp.name);
        void 0 !== Zp && (Tp[Op] = Zp | Up(pp) << 16)
      }
      return Tp
    }
    const qp = 15;

    function Cp(pp) {
      return pp.some((pp => pp >>> 16 > 0))
    }

    function ip(pp) {
      return Tp.n.some((op => {
        var gp, Zp;
        const Tp = pp[op],
          Dp = void 0 === Tp || null === (gp = (0, zp.j)(op, Tp)) || void 0 === gp ? void 0 : gp.attachments;
        return null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp.some((pp => {
          var op;
          return void 0 !== pp.animation || void 0 !== (0, Op.c)(null !== (op = pp.texture) && void 0 !== op ? op : pp.modelGlb)
        }))) && void 0 !== Zp && Zp
      }))
    }

    function Up(pp) {
      var op, gp;
      const Zp = null === pp || void 0 === pp || null === (op = pp.attributes) || void 0 === op || null === (gp = op.customAttributes) || void 0 === gp ? void 0 : gp.enchantmentTier,
        Tp = "string" === typeof Zp ? /^Tier ([1-5])$/.exec(Zp) : null;
      return null === Tp ? 0 : Number(Tp[1])
    }
  },
  41789: (pp, op, gp) => {
    gp.d(op, {
      d: () => Fp
    });
    var Zp = gp(64),
      Tp = gp(79),
      zp = gp(1396),
      Op = gp.n(zp),
      Dp = gp(18),
      ap = gp(5932),
      Bp = gp(20),
      Ip = gp(1521),
      lp = gp(41246),
      bp = gp(11783),
      jp = gp(1437),
      qp = gp(4471),
      Cp = gp(11733),
      ip = gp(11761),
      Up = gp(41750),
      rp = gp(41355),
      dp = gp(11776),
      Vp = gp(4821),
      vp = gp(1735),
      Sp = gp(988);
    gp(11799);
    var Rp = gp(1620);

    function Fp() {
      const {
        t: pp
      } = (0, Ip.D)(), {
        userContext: op
      } = (0, jp.d)(), gp = (0, Zp.useMemo)((() => (0, Cp.p)((0, qp.u)(op))), [op, op.getOwnedCosmeticPacks(), op.dailyDrop]), zp = (0, Zp.useRef)(gp);
      zp.current = gp;
      const [Op, Fp] = (0, Zp.useState)(null), [yp, sp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        (0, Vp.n)();
        const pp = function() {
          return pp = (0, vp.n)("joinWarm"), op = Sp.c.join_wait_prewarm_v1, "on" === pp ? null : "off" === pp ? "joinWarm=off" : "join_waits" === op ? null : "control arm";
          var pp, op
        }();
        if (null !== pp) return void(0, bp.D)(pp);
        const op = "nearZero" === (0, ip.d)();
        let gp, Zp = !1,
          Tp = !1,
          Op = () => {},
          Ip = null,
          jp = !1,
          qp = "pending",
          Rp = null;
        const Ap = () => !Zp && (0, lp.h)() && !Dp.b.get("isAppSkipped"),
          yp = () => {
            const pp = (0, Cp.f)(zp.current),
              op = pp.join(" ");
            if (null === Rp || Rp.urls !== op) {
              const gp = {
                urls: op,
                decoded: "pending"
              };
              Rp = gp, (0, dp.j)(pp, dp.e, {
                lowPriority: !0
              }).then((pp => {
                gp.decoded = pp, kp()
              }))
            }
            return "decoded" === Rp.decoded
          },
          Jp = () => {
            let pp = !1;
            if (op) {
              const op = (0, Cp.n)(zp.current),
                Zp = op >= 0 && !(0, Vp.q)("emote wheel highlight");
              if (!(0, Vp.q)("emote wheel closed") || Zp && !jp) return {
                kind: "wheel",
                look: "emote wheel closed",
                highlightSlotIdx: null
              };
              if (Zp) {
                var gp;
                if (yp()) return {
                  kind: "wheel",
                  look: "emote wheel highlight",
                  highlightSlotIdx: op
                };
                pp = "pending" === (null === (gp = Rp) || void 0 === gp ? void 0 : gp.decoded)
              }
            }
            const Zp = (0, Up.n)("all");
            if (void 0 !== Zp) {
              if ("decoded" === qp) return {
                kind: "line",
                look: (0, Vp.e)(Up.m[Zp][0]),
                line: Zp
              };
              pp = pp || "pending" === qp
            }
            return pp ? "wait" : null
          },
          Lp = (pp, op) => {
            const gp = performance.now(),
              zp = (0, Vp.t)(pp.look),
              Dp = Op => {
                Ip = null, Zp || ("line" === pp.kind ? sp(null) : Fp({
                  Rl: !1,
                  highlightSlotIdx: null
                })), Op && zp(), (0, bp.C)(pp.look, Op ? "drawn" : "cut short as the join's waits closed", performance.now() - gp), op(), Tp = !1
              };
            Ip = () => {
              Op(), Dp(!1)
            }, "line" === pp.kind ? sp(pp.line) : (jp = !0, Fp({
              Rl: !0,
              highlightSlotIdx: pp.highlightSlotIdx
            })), Op = (0, dp.h)((() => {
              if ("emote wheel highlight" !== pp.look) return Dp(!0), void kp();
              const op = setTimeout((() => {
                Dp(!0), kp()
              }), ip.b);
              Op = () => {
                clearTimeout(op)
              }
            }))
          };

        function kp() {
          if (Tp || !Ap()) return;
          const pp = Jp();
          if ("wait" !== pp) {
            if (null === pp) return jp = !1, void Fp(null);
            Tp = !0, Op = (0, dp.w)(dp.p, (pp => {
              const op = Ap() ? Jp() : null;
              if ("wait" === op || null === op) return pp(), Tp = !1, void kp();
              Lp(op, pp)
            }))
          }
        }
        const Mp = () => {
            null !== Ip ? Ip() : (Op(), Tp = !1)
          },
          np = () => {
            Mp(), jp = !1, Fp(null)
          };
        (0, dp.j)(Object.values(rp.b), Up.e, {
          lowPriority: !0
        }).then((pp => {
          qp = pp, kp()
        })), yp();
        const Xp = (0, lp.k)((() => {
            clearTimeout(gp), (0, lp.h)() ? kp() : gp = setTimeout((() => {
              (0, lp.h)() || np()
            }), 0)
          })),
          mp = ap.c.onShownPackChange(Vp.n),
          Wp = Bp.e.subscribe("appManagerUpdated|isAppSkipped", (pp => {
            pp ? np() : kp()
          }));
        return kp(), () => {
          Zp = !0, clearTimeout(gp), Xp(), mp(), Bp.e.unsubscribe(Wp), Mp()
        }
      }), []), (0, Rp.jsxs)(Rp.Fragment, {
        children: [null !== Op && (0, Tp.createPortal)((0, Rp.jsx)(Ap, {
          slots: gp,
          look: Op,
          centreLabel: (0, Cp.h)(gp, Op.highlightSlotIdx, pp)
        }), document.body), null !== yp && (0, Rp.jsx)(Up.i, {
          index: yp
        })]
      })
    }

    function Ap(pp) {
      let {
        slots: op,
        look: gp,
        centreLabel: Tp
      } = pp;
      const zp = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        var pp;
        null === (pp = zp.current) || void 0 === pp || pp.toggleAttribute("inert", !0)
      }), []), (0, Rp.jsx)("div", {
        ref: zp,
        className: Op()((0, Cp.k)({
          closed: !0,
          closedDrawing: gp.Rl,
          closedHighlight: null !== gp.highlightSlotIdx
        }), "EmoteWheelOverlayJoinWait"),
        "aria-hidden": !0,
        children: (0, Rp.jsx)(Cp.c, {
          slots: op,
          highlightedSlotIdx: gp.highlightSlotIdx,
          centreLabel: Tp
        })
      })
    }
  },
  41776: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ap
    });
    var Zp = gp(64),
      Tp = gp(41785),
      zp = gp(2552),
      Op = gp(756),
      Dp = gp(20),
      ap = gp(1396),
      Bp = gp.n(ap),
      Ip = gp(41309),
      lp = gp(4786),
      bp = gp(5373),
      jp = gp(4805),
      qp = gp(4794),
      Cp = gp(6346),
      ip = gp(41314),
      Up = gp(18),
      rp = gp(2675),
      dp = gp(4191),
      Vp = gp(421),
      vp = gp(7539),
      Sp = gp(2670),
      Rp = gp(106),
      Fp = gp(1620);
    const Ap = (0, Zp.memo)((function() {
      const pp = (0, Tp.c)(),
        op = (0, Sp.i)("players"),
        gp = (0, Sp.i)("lobbyLeaderboardRows"),
        Dp = (0, Sp.i)("hiddenPlayerNames"),
        ap = (0, Zp.useRef)(null),
        [Ip, lp] = (0, Zp.useReducer)((pp => pp + 1), 0);
      if ((0, Zp.useEffect)((() => (0, rp.c)((() => {
          lp()
        }))), []), !pp) return null;
      const jp = [...op.ids],
        qp = {},
        Cp = {};
      for (const Zp of jp) {
        var ip, Up;
        qp[Zp] = null === (ip = gp[Zp]) || void 0 === ip ? void 0 : ip.colour;
        const pp = null === (Up = gp[Zp]) || void 0 === Up ? void 0 : Up.values;
        pp && (Cp[Zp] = {
          ...pp
        })
      }
      const Rp = Object.keys(pp);
      Rp.sort(((op, gp) => pp[op].sortPriority - pp[gp].sortPriority)), jp.sort(((op, gp) => {
        if (!Cp[op] || !Cp[gp]) return 0;
        for (const Zp of Rp) {
          const Tp = Cp[op][Zp],
            zp = Cp[gp][Zp];
          let Op = 0;
          if ("string" == typeof Tp && "string" == typeof zp ? Op = Tp.localeCompare(zp) : "number" == typeof Tp && "number" == typeof zp ? Op = Tp - zp : "number" == typeof Tp && "string" == typeof zp ? Op = 1 : "string" == typeof Tp && "number" == typeof zp && (Op = -1), Op) return Op * ("ascending" === pp[Zp].sortOrder ? 1 : -1)
        }
        return 0
      }));
      for (const Zp of jp) {
        var Ap, sp, Jp;
        const {
          name: pp,
          ranks: Tp,
          cosmetics: zp
        } = op.byId[Zp], Dp = [], ap = null !== (Ap = null === (sp = gp[Zp]) || void 0 === sp || null === (Jp = sp.tags) || void 0 === Jp ? void 0 : Jp.flatMap((pp => 0 === pp.length ? pp : [...pp, String.fromCharCode(8198)]))) && void 0 !== Ap ? Ap : [];
        Dp.push(...ap), Dp.push(...(0, Vp.m)(Tp, pp, (null === zp || void 0 === zp ? void 0 : zp.nameColour) === Op.c || null === zp || void 0 === zp ? void 0 : zp.nameColour)), Cp[Zp] ??= {}, Cp[Zp].name = Dp
      }

      function Lp(pp, gp) {
        if (Cp[pp] && void 0 !== Cp[pp][gp]) {
          if ("name" === gp) {
            const {
              name: Zp,
              cosmetics: Tp
            } = op.byId[pp];
            return (0, Fp.jsxs)("div", {
              className: "PlayerPfpAndName",
              children: [Tp && (0, Fp.jsx)(dp.d, {
                cosmetics: Tp
              }), " ", (0, Fp.jsx)(zp.d, {
                text: Cp[pp][gp],
                friendBadgeFor: (0, rp.d)(Zp, Dp) ? Zp : void 0
              })]
            })
          }
          return (0, Fp.jsx)(zp.d, {
            text: Cp[pp][gp]
          })
        }
        return ""
      }
      const kp = Object.keys(pp).filter((op => !0 !== pp[op].hidden)).map((op => {
        var gp;
        return {
          key: op,
          header: (0, Fp.jsx)("div", {
            className: Bp()("LobbyLeaderboardHeaderText", {
              LobbyLeaderboardNameColumn: "name" === op
            }),
            children: (0, Fp.jsx)(zp.d, {
              text: null !== (gp = pp[op].displayName) && void 0 !== gp ? gp : ""
            })
          })
        }
      }));
      return (0, Fp.jsx)("div", {
        ref: ap,
        className: "LobbyLeaderboard",
        children: (0, Fp.jsx)(vp.b, {
          columns: kp,
          rows: jp,
          getRowKey: pp => pp,
          renderRow: gp => {
            const Zp = gp !== op.localId;
            return (0, Fp.jsx)(yp, {
              playerId: gp,
              playerName: op.byId[gp].name,
              isOtherPlayer: Zp,
              opensProfileCard: (0, bp.h)(Zp, op.byId[gp].name, Dp),
              lobbyLeaderboardInfo: pp,
              getPlayerValue: Lp,
              playerColors: qp
            })
          }
        })
      })
    }));

    function yp(pp) {
      let {
        playerId: op,
        playerName: gp,
        isOtherPlayer: Tp,
        opensProfileCard: zp,
        lobbyLeaderboardInfo: Op,
        getPlayerValue: ap,
        playerColors: rp
      } = pp;
      const dp = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => () => {
        lp.e.closeIfOwner(dp)
      }), []);
      const Vp = {
          icon: "flag",
          text: "Report",
          onClick: () => {
            Dp.e.Zl("OpenReportMenu", {
              playerEId: op,
              playerName: gp,
              dD: null,
              serverChatMsgId: null
            })
          }
        },
        vp = () => ({
          ...(0, bp.f)(op, gp),
          showLocation: !1,
          status: null,
          extraActions: [Vp],
          moderationActions: null === gp ? [] : (0, ip.c)(gp),
          friendRequestSource: "leaderboard"
        });
      return (0, Fp.jsxs)("tr", {
        ref: dp,
        className: Bp()({
          LobbyLeaderboardOwnRow: !Tp
        }),
        "data-pad-focusable": zp || void 0,
        [lp.h]: zp || void 0,
        onClick: zp ? () => {
          var pp;
          lp.e.toggle(dp, {
            ...vp(),
            anchor: null !== (pp = dp.current.querySelector(".PlayerPfpAndName")) && void 0 !== pp ? pp : dp.current
          })
        } : void 0,
        onContextMenu: zp ? pp => {
          (0, jp.e)(dp, pp, vp(), Up.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: zp ? pp => {
          (0, qp.c)(pp, (() => (0, bp.f)(op, gp).playerSocialPreview))
        } : void 0,
        children: [Object.keys(Op).map((pp => !0 === Op[pp].hidden ? null : (0, Fp.jsxs)("td", {
          className: Bp()("LobbyLeaderboardValue SmallTextBold", {
            LobbyLeaderboardNameColumn: "name" === pp,
            LobbyLeaderboardValueHighlighted: !Tp
          }),
          children: [(0, Fp.jsx)("div", {
            className: "LobbyLeaderboardValueText",
            children: ap(op, pp)
          }), (0, Fp.jsx)("div", {
            className: "LobbyLeaderboardValueBg",
            style: {
              backgroundColor: rp[op]
            }
          })]
        }, pp))), Tp && !zp && (0, Fp.jsx)(Ip.b, {
          className: "LobbyLeaderboardRowFloatingActions",
          triggerElementRef: dp,
          options: [{
            icon: Vp.icon,
            text: Vp.text,
            onPointerDown: Vp.onClick
          }, ...null === gp || Rp.featureFlags.useSocialFeatures ? [] : (0, Cp.e)(null, gp)]
        })]
      })
    }
  },
  41504: (pp, op, gp) => {
    gp.d(op, {
      b: () => Vp,
      f: () => vp,
      i: () => Rp,
      k: () => dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(2670),
      Dp = gp(1875),
      ap = gp(4191),
      Bp = gp(2552),
      Ip = gp(41499),
      lp = gp(41507),
      bp = gp(7461);
    const jp = 3,
      qp = Up((0, bp.d)("#35436e"));

    function Cp(pp) {
      const op = (0, bp.d)(pp);
      if (ip(op)) return pp;
      for (let gp = 5; gp < 100; gp += 5) {
        const pp = (0, bp.d)((0, bp.h)(op.map((pp => pp + (255 - pp) * gp / 100))));
        if (ip(pp)) return (0, bp.h)(pp)
      }
      return "#ffffff"
    }

    function ip(pp) {
      return op = Up(pp), gp = qp, (Math.max(op, gp) + .05) / (Math.min(op, gp) + .05) >= jp;
      var op, gp
    }

    function Up(pp) {
      const [op, gp, Zp] = pp.map((pp => {
        const op = pp / 255;
        return op <= .03928 ? op / 12.92 : ((op + .055) / 1.055) ** 2.4
      }));
      return .2126 * op + .7152 * gp + .0722 * Zp
    }
    var rp = gp(1620);

    function dp(pp) {
      var op;
      let {
        bl: gp,
        group: Zp
      } = pp;
      const Tp = null === (op = gp.teamLabels) || void 0 === op ? void 0 : op[Zp.team];
      return (0, rp.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === Zp.colour ? void 0 : Cp(Zp.colour)
        },
        children: [void 0 !== Tp && (0, rp.jsx)(Bp.d, {
          text: Tp
        }), void 0 === Tp && Zp.team]
      })
    }

    function Vp(pp) {
      let {
        row: op
      } = pp;
      const {
        t: gp
      } = (0, zp.D)();
      return op.isMvp || op.isSvp ? (0, rp.jsx)("span", {
        className: Tp()("PostMatchTag", op.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: gp(op.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function vp(pp) {
      let {
        row: op
      } = pp;
      const {
        t: gp
      } = (0, zp.D)();
      return !0 !== op.left ? null : (0, rp.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: gp("postMatch:left")
      })
    }
    const Sp = 6;

    function Rp(pp) {
      let {
        view: op
      } = pp;
      const gp = op.groups.flatMap((pp => {
        if (op.bl.teams || pp.rows.length <= Sp) return [{
          key: pp.team,
          group: pp
        }];
        const gp = Math.ceil(pp.rows.length / 2);
        return [{
          key: `${pp.team}-1`,
          group: {
            ...pp,
            rows: pp.rows.slice(0, gp)
          }
        }, {
          key: `${pp.team}-2`,
          group: {
            ...pp,
            rows: pp.rows.slice(gp)
          }
        }]
      }));
      return (0, rp.jsx)("div", {
        className: Tp()("PostMatchScoreboard", {
          SingleTable: 1 === gp.length
        }),
        children: gp.map((pp => (0, rp.jsx)(Fp, {
          view: op,
          group: pp.group
        }, pp.key)))
      })
    }

    function Fp(pp) {
      var op;
      let {
        view: gp,
        group: Zp
      } = pp;
      const {
        t: Bp
      } = (0, zp.D)(), bp = (0, Op.i)("players"), {
        columns: jp
      } = gp.bl, qp = !gp.bl.teams;
      return (0, rp.jsxs)("table", {
        className: Tp()("PostMatchTable", {
          Won: Zp.won
        }),
        style: {
          "--teamColour": null !== (op = Zp.colour) && void 0 !== op ? op : void 0
        },
        children: [(0, rp.jsx)("thead", {
          children: (0, rp.jsxs)("tr", {
            children: [(0, rp.jsxs)("th", {
              className: "PostMatchTableName",
              children: [qp && Bp("postMatch:player"), !qp && (0, rp.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, rp.jsx)(dp, {
                  bl: gp.bl,
                  group: Zp
                }), Zp.won && (0, rp.jsx)(Dp.e, {
                  name: "trophy"
                })]
              })]
            }), jp.map((pp => (0, rp.jsx)("th", {
              children: (0, rp.jsx)(lp.b, {
                column: pp
              })
            }, pp.key)))]
          })
        }), (0, rp.jsx)("tbody", {
          children: Zp.rows.map((pp => {
            const op = (0, Ip.m)(pp, bp.byId);
            return (0, rp.jsxs)("tr", {
              className: Tp()({
                IsLocal: pp.isLocal,
                Won: pp.won,
                Left: !0 === pp.left
              }),
              children: [(0, rp.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, rp.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [qp && (0, rp.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: !0 === pp.left ? null : (0, Ip.k)(pp)
                  }), (0, rp.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: op && (0, rp.jsx)(ap.d, {
                      cosmetics: op
                    })
                  }), (0, rp.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: pp.name
                  }), (0, rp.jsx)(Vp, {
                    row: pp
                  }), (0, rp.jsx)(vp, {
                    row: pp
                  })]
                })
              }), jp.map((op => {
                var gp;
                return (0, rp.jsx)("td", {
                  children: null !== (gp = pp.stats[op.key]) && void 0 !== gp ? gp : 0
                }, op.key)
              }))]
            }, pp.index)
          }))
        })]
      })
    }
  },
  41507: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(1875),
      Tp = gp(2759),
      zp = gp(2552),
      Op = gp(1620);

    function Dp(pp) {
      let {
        column: op
      } = pp;
      const gp = op.icon;
      return void 0 === gp ? null : "item" in gp ? (0, Op.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, Op.jsx)(Tp.b, {
          itemName: gp.item,
          amount: 0
        })
      }) : (0, Op.jsx)(Zp.e, {
        className: "PostMatchStatIcon",
        name: gp.icon
      })
    }

    function ap(pp) {
      let {
        column: op
      } = pp;
      return (0, Op.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, Op.jsx)(Dp, {
          column: op
        }), (0, Op.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, Op.jsx)(zp.d, {
            text: op.label
          })
        })]
      })
    }
  },
  41499: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp,
      g: () => Dp,
      i: () => Bp,
      k: () => Ip,
      m: () => bp,
      o: () => Op
    });
    var Zp = gp(441),
      Tp = gp(6860);
    const zp = 4;

    function Op(pp) {
      return Math.min(pp.winners.length, zp)
    }

    function Dp(pp, op) {
      var gp;
      const Tp = new Set(pp.winnerIndices),
        zp = new Set(pp.svpIndices),
        Op = pp.players.map(((gp, Op) => {
          var Dp;
          return {
            ...gp,
            index: Op,
            isLocal: null !== op && gp.id === op,
            won: Tp.has(Op),
            isMvp: pp.mvpIndex === Op,
            isSvp: zp.has(Op),
            colour: pp.teams && null !== gp.team && null !== (Dp = (0, Zp.pb)(gp.team)) && void 0 !== Dp ? Dp : null
          }
        })),
        Dp = null !== (gp = Op.find((pp => pp.isLocal))) && void 0 !== gp ? gp : null,
        Bp = pp.teams ? function(pp) {
          const op = new Map;
          for (const Zp of pp) {
            var gp;
            const pp = null !== (gp = Zp.team) && void 0 !== gp ? gp : "";
            let Tp = op.get(pp);
            void 0 === Tp && (Tp = {
              team: pp,
              colour: Zp.colour,
              won: !1,
              rows: []
            }, op.set(pp, Tp)), Tp.won ||= Zp.won, Tp.rows.push(Zp)
          }
          return [...op.values()]
        }(Op) : [{
          team: "",
          colour: null,
          won: !1,
          rows: Op
        }];
      return {
        bl: pp,
        result: ap(pp, Dp),
        rows: Op,
        local: Dp,
        groups: Bp,
        winners: Op.filter((pp => pp.won && !0 !== pp.left)),
        winningGroup: pp.teams ? Bp.find((pp => pp.won)) : void 0,
        advanced: jp(pp, Op)
      }
    }

    function ap(pp, op) {
      switch (pp.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === op ? "over" : op.won ? "victory" : "defeat"
      }
    }

    function Bp(pp) {
      return pp.players.some((pp => null !== pp.place))
    }

    function Ip(pp) {
      var op;
      return null !== (op = pp.place) && void 0 !== op ? op : pp.index + 1
    }

    function lp(pp, op) {
      var gp, Zp;
      const zp = null === (gp = op[pp.id]) || void 0 === gp ? void 0 : gp.cosmetics;
      return zp ? Object.entries((0, Tp.l)(zp)) : null !== (Zp = pp.cosmetics) && void 0 !== Zp ? Zp : []
    }

    function bp(pp, op) {
      var gp;
      const Zp = null === (gp = op[pp.id]) || void 0 === gp ? void 0 : gp.cosmetics;
      return Zp || (void 0 !== pp.cosmetics ? Object.fromEntries(pp.cosmetics) : void 0)
    }

    function jp(pp, op) {
      return pp.advanced.map((pp => ({
        ...pp,
        columns: pp.columns.filter((pp => op.some((op => {
          var gp;
          return 0 !== (null !== (gp = op.stats[pp.key]) && void 0 !== gp ? gp : 0)
        }))))
      }))).filter((pp => pp.columns.length > 0))
    }
  },
  41736: (pp, op, gp) => {
    gp.d(op, {
      c: () => vp,
      f: () => Vp
    });
    var Zp = gp(3991),
      Tp = gp(1946),
      zp = gp(64),
      Op = gp(9068),
      Dp = gp(3953),
      ap = gp(1662),
      Bp = gp(2611),
      Ip = gp(2552),
      lp = gp(1954),
      bp = gp(1521),
      jp = gp(41740),
      qp = gp(1396),
      Cp = gp.n(qp),
      ip = gp(1803),
      Up = gp(1875),
      rp = gp(1631),
      dp = gp(1620);
    const Vp = "SleepingOverlay";

    function vp() {
      const {
        t: pp
      } = (0, bp.D)(), [op, gp] = (0, zp.useState)(!1), [qp, vp] = (0, zp.useState)(null), [Rp, Fp] = (0, zp.useState)(1), [Ap, yp] = (0, zp.useState)(!1), [sp, Jp] = (0, zp.useState)(!1), Lp = (0, zp.useRef)(0), kp = (0, zp.useRef)(!1), Mp = (0, zp.useRef)(!1), np = (0, zp.useRef)(), Xp = (0, zp.useRef)(null);

      function mp() {
        const pp = null !== qp && void 0 !== qp ? qp : "Rested Speed";
        Bp.gameBridge.send("wakeUp", sp ? pp : null), Xp.current = null, gp(!1), vp(null), Fp(1), yp(!1), Jp(!1)
      }

      function Wp() {
        return !Ap && (mp(), !0)
      }
      return (0, Tp.f)("PlayerPhysicsTypeUpdate", (pp => {
        pp !== Xp.current && (Xp.current = pp, pp === Op.l.SLEEPING ? (Mp.current || (Lp.current = Bp.gameBridge.lookup("cameraZoom", null), Mp.current = !0), kp.current = !0, Bp.gameBridge.send("setCameraZoom", 3), gp(!0), Fp(function() {
          for (const pp of Bp.gameBridge.lookup("blocksStandingOn", null)) {
            if (jp.e.leafBeds.includes(pp)) return console.log(`Found leaf bed: ${pp}`), 1;
            if (jp.e.woolBeds.includes(pp)) return console.log(`Found woold bed: ${pp}`), 2;
            if (jp.e.strongBeds.includes(pp)) return console.log(`Found strong bed ${pp}`), 3
          }
          return 1
        }())) : (Mp.current = !1, gp(!1), vp(null), Fp(1)))
      })), (0, zp.useEffect)((() => () => {
        (0, ap.x)(Vp)
      }), []), (0, zp.useEffect)((() => {
        op ? (0, ap.A)(Vp) : ((0, ap.x)(Vp), kp.current && (Bp.gameBridge.send("setCameraZoom", Lp.current), kp.current = !1))
      }), [op]), (0, rp.p)("overlay", np, Wp, op), (0, dp.jsx)(Zp.b, {
        className: "SleepingOverlay",
        "data-camera-keeper": "",
        in: op,
        timeout: 300,
        nodeRef: np,
        unmountOnExit: !0,
        children: (0, dp.jsx)("div", {
          ref: np,
          onClick: pp => {
            Wp() && pp.stopPropagation()
          },
          children: (0, dp.jsxs)("div", {
            className: "SleepingOverlayBody",
            children: [(0, dp.jsx)("div", {
              className: "SleepingOverlayPerkList",
              children: Dp.j.map((op => (0, dp.jsxs)(Sp, {
                restedEffect: op,
                OD: qp,
                setChosenRestedEffect: vp,
                children: [(0, dp.jsxs)("div", {
                  className: "SleepingOverlayPerkTitle",
                  children: [(0, dp.jsx)(Ip.d, {
                    text: [{
                      icon: op
                    }]
                  }), Dp.g[op].shortName]
                }), (0, dp.jsx)("div", {
                  className: "SleepingOverlayPerkDescription",
                  children: pp(Dp.g[op].description, {
                    time: Dp.g[op].effectLevelDurations[Rp] / 6e4
                  })
                })]
              }, op)))
            }), (0, dp.jsxs)("div", {
              className: "SleepingOverlayPerkBottom",
              children: [(0, dp.jsx)("div", {
                className: "SleepingOverlayPerkBottomSide"
              }), (0, dp.jsxs)(lp.d, {
                className: "SleepingOverlayWakeUpButton",
                onClick: pp => {
                  sp ? mp() : (yp(!0), (0, ip.ib)((() => {
                    yp(!1), Jp(!0)
                  }), !0)), pp.stopPropagation()
                },
                loading: Ap,
                children: [!sp && (0, dp.jsxs)(dp.Fragment, {
                  children: [(0, dp.jsx)(Up.e, {
                    name: "film"
                  }), " ", pp("classicGame:watchAdToGetRestedPerk")]
                }), sp && pp("classicGame:wakeUp")]
              }), (0, dp.jsxs)("div", {
                className: "SleepingOverlayPerkBottomSide",
                children: [(0, dp.jsx)("div", {
                  className: Cp()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 1 === Rp
                  }),
                  children: (0, dp.jsx)(Ip.d, {
                    text: [{
                      icon: "Leaf Bed"
                    }]
                  })
                }), (0, dp.jsx)("div", {
                  className: Cp()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 2 === Rp
                  }),
                  children: (0, dp.jsx)(Ip.d, {
                    text: [{
                      icon: "Red Bed"
                    }]
                  })
                }), (0, dp.jsx)("div", {
                  className: Cp()("SleepingOverlayBedIcon", {
                    SleepingOverlayBedIconActive: 3 === Rp
                  }),
                  children: (0, dp.jsx)(Ip.d, {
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
    const Sp = (0, zp.memo)((function(pp) {
      let {
        children: op,
        restedEffect: gp,
        OD: Zp,
        setChosenRestedEffect: Tp
      } = pp;
      return gp === Zp ? (0, dp.jsx)(lp.m, {
        onClick: pp => {
          pp.stopPropagation()
        },
        children: op
      }) : (0, dp.jsx)(lp.f, {
        onClick: pp => {
          Tp(gp), pp.stopPropagation()
        },
        children: op
      })
    }))
  },
  41478: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      d: () => qp,
      h: () => dp,
      l: () => Up,
      p: () => rp,
      r: () => ip,
      v: () => jp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(41474),
      Dp = gp(20),
      ap = gp(4220),
      Bp = gp(1614),
      Ip = gp(6167),
      lp = gp(41485),
      bp = gp(1620);

    function jp(pp, op) {
      const gp = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => (Op.k.set(pp, gp.current, op), () => {
        Op.k.set(pp, null)
      })), [pp, op]), gp
    }
    const qp = {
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
      Cp = (0, Zp.forwardRef)((function(pp, op) {
        let {
          slot: gp,
          canvasZone: Tp = !1,
          lit: Op = !1,
          label: ap,
          className: Bp,
          children: lp,
          ...jp
        } = pp;
        return (0, Zp.useEffect)((() => (Dp.e.Zl(Ip.c), () => {
          Dp.e.Zl(Ip.c)
        })), []), (0, bp.jsx)("div", {
          ref: op,
          className: zp()("TouchKeyHit", `TouchSlot${gp}`, Bp, {
            CanvasZone: Tp
          }),
          ...jp,
          children: (0, bp.jsxs)("div", {
            className: zp()("TouchKey", {
              Lit: Op,
              Labelled: void 0 !== ap
            }),
            children: [lp, void 0 !== ap && (0, bp.jsx)("span", {
              className: "TouchKeyLabel",
              children: ap
            })]
          })
        })
      }));

    function ip(pp, op) {
      (0, Zp.useEffect)((() => () => {
        op.current && (op.current = !1, (0, ap.y)(pp, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function Up(pp) {
      const op = op => gp => {
        (0, Bp.i)(gp.currentTarget, op), pp(op, gp.nativeEvent)
      };
      return {
        onPointerDown: op(!0),
        onPointerUp: op(!1),
        onPointerCancel: op(!1)
      }
    }

    function rp(pp, op) {
      const gp = (0, Zp.useRef)(!1);
      ip(pp, gp);
      const Tp = (0, Zp.useRef)(null),
        zp = (op, Zp) => {
          op && gp.current && (0, ap.y)(pp, !1, Zp), gp.current = op, (0, ap.y)(pp, op, Zp)
        },
        Op = () => {
          gp.current && (Tp.current && (0, Bp.i)(Tp.current, !1), zp(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, Zp.useEffect)((() => {
        op || Op()
      }), [op]);
      const Dp = (0, lp.b)(Op, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: Tp,
        handlers: {
          ...Dp,
          ...Up(zp)
        }
      }
    }

    function dp(pp, op) {
      return pp.filter((pp => null !== pp)).slice(0, op.length).map(((pp, gp) => {
        const Tp = op[gp];
        return (0, bp.jsx)(Zp.Fragment, {
          children: pp.render(Tp)
        }, `${pp.id}:${Tp}`)
      }))
    }
  },
  7539: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1620);

    function Dp(pp) {
      let {
        columns: op,
        rows: gp,
        getRowKey: Tp,
        renderRow: Dp,
        className: ap
      } = pp;
      return (0, Op.jsxs)("table", {
        className: zp()("Table", ap),
        children: [(0, Op.jsx)("thead", {
          children: (0, Op.jsx)("tr", {
            children: op.map((pp => (0, Op.jsx)("th", {
              children: pp.header
            }, pp.key)))
          })
        }), (0, Op.jsx)("tbody", {
          children: gp.map(((pp, op) => (0, Op.jsx)(Zp.Fragment, {
            children: Dp(pp, op)
          }, Tp(pp))))
        })]
      })
    }
  },
  41288: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      i: () => Dp,
      m: () => Bp
    });
    var Zp = gp(64);
    const Tp = new Set,
      zp = new Set;

    function Op() {
      for (const pp of zp) pp()
    }

    function Dp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, Zp.useEffect)((() => pp ? function() {
        const pp = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return Tp.add(pp), Op(), () => {
          Tp.delete(pp) && Op()
        }
      }(op) : void 0), [pp, op]), (0, Zp.useEffect)((() => {
        pp && Op()
      }), [pp, gp])
    }

    function ap() {
      const pp = [];
      for (const {
          element: gp
        }
        of Tp) {
        var op;
        if (null === gp) return {
          anywhere: !0,
          boxes: []
        };
        const Zp = null === (op = gp.current) || void 0 === op ? void 0 : op.getBoundingClientRect();
        Zp && Zp.width > 0 && pp.push(Zp)
      }
      return {
        anywhere: !1,
        boxes: pp
      }
    }

    function Bp(pp) {
      return zp.add(pp), () => {
        zp.delete(pp)
      }
    }
  },
  41554: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(11669),
      Tp = gp(2670),
      zp = gp(1946);

    function Op(pp) {
      (0, Tp.d)("shotDamageToShow", pp);
      const op = (0, Zp.f)(pp);
      (0, zp.f)("yourAttackHit", op), (0, zp.f)("localGunHitmarker", pp), (0, zp.f)("damagedByOtherPlayer", op)
    }
  },
  38328: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp
    });
    var Zp = gp(792),
      Tp = gp(2670),
      zp = gp(4239),
      Op = gp(4185);

    function Dp() {
      const {
        requestedGameNameWithVariation: pp,
        gameNameWithVariation: op,
        lobbyName: gp
      } = (0, Tp.i)("connectedGame"), Dp = (0, Op.d)(pp, gp, !1), ap = (0, zp.h)("customVariationTitle") || (0, Zp.s)(op || pp || "");
      return null !== Dp && ap ? `${Dp} ${ap}` : Dp
    }
  },
  41485: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op
    });
    var Zp = gp(64);
    const Tp = new Set;

    function zp(pp) {
      const op = new Set(Array.from(pp.touches, (pp => pp.identifier)));
      for (const gp of Tp) {
        for (const pp of gp.ids) op.has(pp) || gp.ids.delete(pp);
        if (0 === gp.ids.size) {
          Tp.delete(gp);
          gp.pressesOnPointerDown && "touchstart" === pp.type && Array.from(pp.changedTouches).some((pp => pp.target instanceof Node && gp.element.contains(pp.target))) || gp.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Dp of ["touchstart", "touchmove"]) window.addEventListener(Dp, zp, {
        capture: !0,
        passive: !0
      });

    function Op(pp) {
      let {
        pressesOnPointerDown: op = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gp = (0, Zp.useRef)(pp);
      gp.current = pp;
      const zp = (0, Zp.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: op,
        release: () => {
          gp.current()
        }
      });
      (0, Zp.useEffect)((() => {
        const pp = zp.current;
        return () => {
          Tp.delete(pp), pp.ids.clear()
        }
      }), []);
      const Op = pp => {
        const op = zp.current;
        for (const gp of Array.from(pp.changedTouches)) op.ids.delete(gp.identifier);
        0 === op.ids.size && Tp.delete(op)
      };
      return {
        onTouchStart: pp => {
          const op = zp.current;
          op.element = pp.currentTarget;
          for (const gp of Array.from(pp.changedTouches)) gp.target instanceof Node && pp.currentTarget.contains(gp.target) && op.ids.add(gp.identifier);
          op.ids.size > 0 && Tp.add(op)
        },
        onTouchEnd: Op,
        onTouchCancel: Op
      }
    }
  },
  41516: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => Tp,
      i: () => zp
    });
    var Zp = gp(64);

    function Tp(pp) {
      return Dp(pp, ap)
    }

    function zp(pp) {
      return Dp(pp, Bp)
    }

    function Op(pp) {
      return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
    }

    function Dp(pp, op) {
      const [, gp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (0 === pp) return;
        const Zp = window.setInterval((() => {
          const Zp = op(pp);
          gp((op => (null === op || void 0 === op ? void 0 : op.endsAt) === pp && op.value === Zp ? op : {
            endsAt: pp,
            value: Zp
          }))
        }), 250);
        return () => {
          window.clearInterval(Zp)
        }
      }), [pp, op]), op(pp)
    }

    function ap(pp) {
      return (pp - performance.now()) / 1e3
    }

    function Bp(pp) {
      return Math.max(0, Math.ceil(ap(pp)))
    }
  },
  37774: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      g: () => bp,
      i: () => Ip,
      k: () => Dp,
      l: () => lp,
      n: () => Op
    });
    var Zp = gp(2348);
    let Tp = !1;
    const zp = [];

    function Op(pp) {
      if (pp !== Tp) {
        Tp = pp;
        for (const pp of zp) pp()
      }
    }

    function Dp(pp) {
      zp.push(pp)
    }

    function ap() {
      return Tp
    }
    const Bp = [];

    function Ip() {
      for (const pp of Bp) pp()
    }

    function lp(pp) {
      Bp.push(pp)
    }

    function bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : document.activeElement;
      return Tp || (0, Zp.isTextEntry)(pp)
    }
  },
  41773: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp,
      f: () => Op,
      g: () => bp,
      i: () => Ip,
      m: () => Bp,
      n: () => ap
    });
    var Zp = gp(64),
      Tp = gp(961);
    const zp = {
      frame: pp => {
        const op = requestAnimationFrame((() => {
          pp()
        }));
        return () => {
          cancelAnimationFrame(op)
        }
      },
      afterFrame: pp => {
        const op = setTimeout(pp, 0);
        return () => {
          clearTimeout(op)
        }
      },
      hidden: () => "hidden" === document.visibilityState
    };
    class Op {
      constructor() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp.d,
          op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp,
          gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
        this.idle = pp, this.page = op, this.onHiddenMount = gp, this.waiting = [], this.cancelIdle = null, this.cancelFrame = null, this.cancelAfterFrame = null, this.starvedFrames = 0, this.starvedFramesToMount = 4, this.shown = !1, this.allMounted = [], this.finishing = !1
      }
      request(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.shown ? (pp(), () => {}) : (op ? this.waiting.unshift(pp) : this.waiting.push(pp), this.schedule(), () => {
          const op = this.waiting.indexOf(pp);
          op >= 0 && (this.waiting.splice(op, 1), this.settle())
        })
      }
      show() {
        this.shown = !0, this.allMounted.length = 0, this.mountWhile((() => !0))
      }
      finish(pp) {
        this.finishing = !0, this.allMounted.length = 0;
        const op = () => {
          this.mountWhile((() => this.page.hidden())), this.shown || 0 === this.waiting.length ? pp() : (this.mountForTask((() => !this.shown)), this.page.afterFrame(op))
        };
        this.shown || 0 === this.waiting.length || this.page.hidden() ? op() : this.page.afterFrame(op)
      }
      whenAllMounted(pp) {
        return this.shown || this.finishing ? () => {} : 0 === this.waiting.length ? (pp(), () => {}) : (this.allMounted.push(pp), () => {
          const op = this.allMounted.indexOf(pp);
          op >= 0 && this.allMounted.splice(op, 1)
        })
      }
      hurry() {
        1 !== this.starvedFramesToMount && (this.starvedFramesToMount = 1, this.schedule())
      }
      mountForTask() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : () => !0;
        const op = performance.now();
        for (; this.waiting.length > 0 && pp() && (this.mountNext(), !(performance.now() - op >= 30)););
      }
      mountWhile(pp) {
        for (; this.waiting.length > 0 && pp();) this.mountNext()
      }
      schedule() {
        0 !== this.waiting.length && (this.cancelIdle ??= this.idle((pp => {
          this.cancelIdle = null, this.mountForTask((() => pp.timeRemaining() >= 8)), this.schedule()
        })), this.cancelFrame ??= this.page.frame((() => {
          this.cancelFrame = null, this.starvedFrames++, this.starvedFrames >= this.starvedFramesToMount && (this.cancelAfterFrame ??= this.page.afterFrame((() => {
            this.cancelAfterFrame = null, this.mountForTask(), this.schedule()
          }))), this.schedule()
        })))
      }
      mountNext() {
        this.starvedFrames = 0;
        const pp = this.waiting.shift(),
          op = !this.shown,
          gp = performance.now();
        try {
          pp()
        } finally {
          op && this.onHiddenMount(performance.now() - gp), this.settle()
        }
      }
      settle() {
        if (0 === this.waiting.length) {
          this.stop();
          for (const pp of this.allMounted.splice(0)) pp()
        }
      }
      stop() {
        var pp, op, gp;
        null === (pp = this.cancelIdle) || void 0 === pp || pp.call(this), this.cancelIdle = null, null === (op = this.cancelFrame) || void 0 === op || op.call(this), this.cancelFrame = null, null === (gp = this.cancelAfterFrame) || void 0 === gp || gp.call(this), this.cancelAfterFrame = null
      }
    }
    let Dp = null;

    function ap(pp) {
      return Dp = pp, () => {
        Dp === pp && (Dp = null)
      }
    }

    function Bp() {
      var pp;
      null === (pp = Dp) || void 0 === pp || pp.hurry()
    }

    function Ip(pp) {
      null !== Dp ? Dp.finish(pp) : pp()
    }
    const lp = (0, Zp.createContext)(null);

    function bp(pp) {
      let {
        children: op,
        first: gp = !1
      } = pp;
      const Tp = (0, Zp.useContext)(lp),
        [zp, Op] = (0, Zp.useState)(null === Tp);
      return (0, Zp.useEffect)((() => {
        if (!zp && null !== Tp) return Tp.request((() => {
          Op(!0)
        }), gp)
      }), [gp, zp, Tp]), zp ? (0, Zp.createElement)(Zp.Fragment, null, op) : null
    }
  },
  41496: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap
    });
    var Zp = gp(127),
      Tp = gp(18),
      zp = gp(2670),
      Op = gp(1803),
      Dp = gp(2023);

    function ap() {
      const pp = (0, Dp.useNavigatePreserveSearch)(),
        {
          gameNameWithVariation: op,
          review: gp
        } = (0, zp.i)("connectedGame");
      return () => {
        gp ? (0, Dp.navigateToHomePage)() : (0, Op.mb)((() => {
          (0, Tp.j)("inGameReplay"), pp((0, Zp.c)(op))
        }), "video_start")
      }
    }
  },
  41550: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    const Zp = [{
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

    function Tp(pp, op, gp) {
      const Tp = Math.abs(pp - op),
        zp = Date.now() - gp;
      for (const Op of Zp)
        if (pp < Op.maxDist) return Tp >= Op.hardUpdateDist || zp > Op.timeBetweenSoftChecks && Tp >= Op.softUpdateDist;
      return !1
    }
  },
  41760: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      c: () => bp
    });
    var Zp = gp(776),
      Tp = gp(33),
      zp = gp(11990);
    const Op = "replayFileKeptForReload",
      Dp = "replayFileKeptForReloadAt",
      ap = "replayFileKeptForReloadTab",
      Bp = 3e5,
      Ip = 5e3;
    async function lp(pp, op) {
      const gp = Date.now(),
        zp = {
          at: gp,
          bytes: pp,
          source: op
        },
        Bp = await Promise.race([(async () => await Tp.h.setItem(Dp, gp) && Tp.h.setItem(Op, zp))(), (0, Zp.J)(Ip).then((() => !1))]);
      Bp || console.warn("The replay file couldn't be kept across the reload into a newer build: the reloaded page asks for it again");
      const lp = {
        at: gp,
        Ol: Bp
      };
      Tp.n.setItem(ap, lp)
    }
    async function bp() {
      var pp;
      const op = Tp.n.getItem(ap);
      null !== op && Tp.n.removeItem(ap);
      const gp = Date.now(),
        Zp = await Tp.h.getItem(Dp),
        Ip = null !== op && gp - op.at <= Bp,
        lp = null !== op && Zp === op.at;
      let bp = null;
      if (null !== Zp && (lp || ("number" !== typeof Zp || gp - Zp > Bp)) && (bp = Ip && lp && op.Ol ? await Tp.h.getItem(Op) : null, await Promise.all([Tp.h.removeItem(Dp), Tp.h.removeItem(Op)])), !Ip) return null;
      if ((null === (pp = bp) || void 0 === pp ? void 0 : pp.at) !== op.at) throw new Error(zp.c.replayNotKept.text);
      return {
        bytes: bp.bytes,
        source: bp.source
      }
    }
  },
  41755: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      h: () => zp,
      j: () => Tp
    });
    const Zp = [9];

    function Tp(pp) {
      return Zp.includes(pp)
    }

    function zp(pp) {
      return null !== pp && pp >= 3 && pp < Zp[0]
    }
  },
  41753: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      c: () => zp,
      d: () => Tp
    });
    const Zp = [.25, .5, 1, 2, 4, 8, 16];

    function Tp(pp, op) {
      const gp = Zp;
      let Tp = gp.indexOf(pp);
      return -1 === Tp && (Tp = gp.findIndex((op => op >= pp)), -1 === Tp && (Tp = gp.length - 1)), "up" === op ? gp[Math.min(Tp + 1, gp.length - 1)] : gp[Math.max(Tp - 1, 0)]
    }

    function zp(pp) {
      return pp <= Zp[0]
    }

    function Op(pp) {
      return pp >= Zp[Zp.length - 1]
    }
  },
  41629: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      f: () => zp
    });
    const Zp = new Map;

    function Tp(pp) {
      var op;
      return null === pp ? null : null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
    }

    function zp(pp, op) {
      return Zp.set(pp, op), () => {
        Zp.get(pp) === op && Zp.delete(pp)
      }
    }
  },
  41290: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      f: () => zp,
      g: () => bp,
      i: () => Dp,
      m: () => ap,
      p: () => jp,
      r: () => Bp
    });
    var Zp = gp(20),
      Tp = gp(1817);
    const zp = "clientGameKillfeedChanged";
    let Op = null;

    function Dp() {
      return (0, Tp.f)() ? null : Op
    }

    function ap() {
      Zp.e.Zl(zp)
    }

    function Bp(pp) {
      return Op = pp, ap(), () => {
        Op === pp && (Op = null, ap())
      }
    }
    const Ip = "clientGameHeldItemLabelChanged";
    let lp = null;

    function bp() {
      return (0, Tp.f)() ? null : lp
    }

    function jp(pp) {
      return lp = pp, Zp.e.Zl(Ip), () => {
        lp === pp && (lp = null, Zp.e.Zl(Ip))
      }
    }
  },
  41246: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp,
      f: () => Op,
      h: () => ap,
      k: () => Bp
    });
    let Zp = 0;
    const Tp = new Set;

    function zp() {
      for (const pp of [...Tp]) pp()
    }

    function Op(pp) {
      let op = !0;
      Zp++, 1 === Zp && zp();
      const gp = () => {
        op && (op = !1, null === pp || void 0 === pp || pp.removeEventListener("abort", gp), Zp--, 0 === Zp && zp())
      };
      return null !== pp && void 0 !== pp && pp.aborted ? gp() : null === pp || void 0 === pp || pp.addEventListener("abort", gp, {
        once: !0
      }), gp
    }

    function Dp(pp, op) {
      const gp = Op(op);
      return pp.then(gp, gp), pp
    }

    function ap() {
      return Zp > 0
    }

    function Bp(pp) {
      return Tp.add(pp), () => {
        Tp.delete(pp)
      }
    }
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  },
  40674: (pp, op, gp) => {
    gp.d(op, {
      d: () => Sp,
      g: () => sp,
      k: () => Jp,
      n: () => Lp
    });
    var Zp = gp(40681),
      Tp = gp(9667),
      zp = gp(9765),
      Op = gp(40686),
      Dp = gp(40692),
      ap = gp(40699),
      Bp = gp(10086),
      Ip = gp(10214),
      lp = gp(40705),
      bp = gp(10413),
      jp = gp(9503),
      qp = gp(10651),
      Cp = gp(40709),
      ip = gp(40714),
      Up = gp(10670),
      rp = gp(40719),
      dp = gp(40721),
      Vp = gp(441);
    const vp = {
        redTeam: zp.e,
        blueTeam: ip.f,
        greenTeam: dp.e,
        yellowTeam: Up.g,
        cyanTeam: ap.f,
        whiteTeam: jp.faPlus,
        pinkTeam: Ip.c,
        grayTeam: lp.d,
        blackTeam: Cp.g,
        orangeTeam: rp.h,
        lilacTeam: Op.h,
        purpleTeam: bp.d,
        magentaTeam: Dp.g,
        brownTeam: Zp.h,
        limeTeam: Tp.faBolt,
        lightGrayTeam: Bp.g,
        lightBlueTeam: qp.d
      },
      Sp = Object.fromEntries(Object.values(vp).map((pp => [Rp(pp), pp])));

    function Rp(pp) {
      return `team-${pp.iconName}`
    }
    const Fp = new Map;
    for (const [kp, Mp] of Object.entries(vp)) {
      const pp = Rp(Mp),
        op = Vp.E[kp];
      op && Fp.set(op.toLowerCase(), {
        icon: pp,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let Ap = !1;
    const yp = new Set;

    function sp(pp) {
      if (pp !== Ap) {
        Ap = pp;
        for (const pp of yp) pp()
      }
    }

    function Jp(pp) {
      var op;
      return "string" === typeof pp && Ap && null !== (op = Fp.get(pp.toLowerCase())) && void 0 !== op ? op : null
    }

    function Lp(pp) {
      return yp.add(pp), () => {
        yp.delete(pp)
      }
    }
  },
  40600: (pp, op, gp) => {
    gp.d(op, {
      c: () => dp,
      e: () => bp,
      i: () => ip,
      l: () => qp,
      n: () => jp,
      q: () => Vp,
      r: () => Up,
      t: () => rp,
      v: () => Cp
    });
    var Zp = gp(6827);
    const Tp = 30,
      zp = 4;
    let Op = 0,
      Dp = [],
      ap = !1,
      Bp = !1,
      Ip = Number.NEGATIVE_INFINITY,
      lp = [];

    function bp() {
      0 === Op && (ap = !1, Bp = !1), Op++;
      let pp = !1;
      return () => {
        pp || (pp = !0, Op--)
      }
    }

    function jp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Tp;
      Op + Dp.length === 0 && (ap = !1);
      const op = {
        fps: pp
      };
      return Dp.push(op), () => {
        const pp = Dp.indexOf(op);
        pp >= 0 && Dp.splice(pp, 1)
      }
    }

    function qp(pp) {
      pp && (Bp = !0)
    }

    function Cp() {
      return Bp
    }

    function ip(pp) {
      ap = pp
    }

    function Up() {
      return Op > 0
    }

    function rp(pp) {
      return (0, Zp.e)(pp), !(Op + Dp.length > 0 && (ap || pp - Ip < 1e3 / Math.min(Op > 0 ? Tp : 1 / 0, ...Dp.map((pp => pp.fps))) - zp)) && (Ip = pp, !0)
    }

    function dp(pp) {
      return lp.push(pp), () => {
        lp = lp.filter((op => op !== pp))
      }
    }

    function Vp() {
      if (0 === lp.length) return;
      const pp = lp;
      lp = [];
      for (const gp of pp) try {
        gp()
      } catch (op) {
        console.warn("[bloxd-previews] an after-draw callback threw", op)
      }
    }
  },
  41006: (pp, op, gp) => {
    function Zp(pp) {
      return "fetch" === pp || "timeout" === pp || "integrity" === pp ? "download" : "browser"
    }
    gp.d(op, {
      d: () => Tp,
      e: () => ap,
      h: () => Ip,
      l: () => Dp,
      o: () => Op,
      r: () => Bp,
      t: () => Zp,
      x: () => zp
    });
    const Tp = "https://discord.gg/playbloxd";

    function zp(pp, op) {
      return "download" === pp ? {
        icon: "wifi",
        title: "wasmScreens:downloadFailedTitle",
        help: "wasmScreens:downloadFailedHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : "memory" === pp || "noContext" === pp || "graphicsLost" === pp ? {
        icon: "face-dizzy",
        title: `wasmUnsupported:${pp}Title`,
        help: `wasmUnsupported:${pp}Help${op?"App":""}`,
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      } : {
        icon: "face-dizzy",
        title: op ? "wasmUnsupported:titleApp" : "wasmUnsupported:title",
        help: op ? "wasmUnsupported:helpApp" : "wasmUnsupported:" + ("noWebAssembly" === pp ? "noWebAssemblyHelp" : "help"),
        helpValues: {},
        discordLink: !1,
        confirm: "general:ok",
        cancel: null
      }
    }

    function Op(pp, op) {
      return {
        ...zp(pp, op),
        help: op ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${pp}StillHelp`
      }
    }

    function Dp(pp) {
      return {
        icon: "face-dizzy",
        title: `wasmUnsupported:${pp}Title`,
        help: "wasmScreens:noContextHelp",
        helpValues: {},
        discordLink: !1,
        confirm: "general:tryAgain",
        cancel: "general:back"
      }
    }

    function ap(pp, op) {
      return {
        icon: "face-dizzy",
        title: "wasmScreens:crashTitle",
        help: op ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
        helpValues: {
          code: pp.code
        },
        discordLink: op,
        confirm: "general:reload",
        cancel: "general:back"
      }
    }

    function Bp() {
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

    function Ip(pp, op, gp) {
      return {
        icon: "wifi",
        title: "wasmScreens:disconnectedTitle",
        help: gp ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
        helpValues: {
          reason: pp.reason
        },
        discordLink: null === pp.name,
        confirm: op ? "general:reconnect" : pp.requiresRefresh ? "general:reload" : "general:ok",
        cancel: null
      }
    }
  },
  13178: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
  },
  21184: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm5svB60c+Ctvo49dvy8urliwVuetL5RuKv7bqG8tSkXt+88afFurN+3czM7P/9sPDnIiNcHZy+Nvv06Pjlc9d9fJrqXxT0bu1VHexUE/Tzfd912JdZ6nIrb1UFop1WSpyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIiJypyoiInKnKiIicqcqIit3ZUZyeHc3Zy+JBn4T9hqcg9X/fB06Pj337vv/2QH4bNs/x3uvn+72OpyO1cu17MzHx6tTczMy9f7P6L87BlLi5/zMzM5/Pvy1s7lorczop7i5mZLwevH/kobKOPX78tL69aslTkVi3Vkm8sbln1DXXzGUtF7r6lWlo8+CnYRne2Y6mAzfcTBsFAqM32XQcAAAAASUVORK5CYII="
  },
  23093: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
  },
  23100: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
  },
  23103: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
  },
  23112: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAMUlEQVR4nGMwsIpkIAYzoAn8R8MM2BSiK/qPrJiQov8wxWQrxMkm2USiPUNS8OANcADc3H37DfNNQQAAAABJRU5ErkJggg=="
  },
  23121: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAKElEQVR4nGMwsIpkIAYzIHH+48AMyApxKfoPU0yRQgZsYkNJIcEABwCQU3/5LLo7QwAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);