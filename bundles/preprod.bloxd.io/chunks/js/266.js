export const id = 266;
export const ids = [266, 279];
export const modules = {
  38416: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip
    });
    var Zp = gp(1036),
      Tp = gp(2287),
      zp = gp(2707),
      Op = gp(1521),
      Dp = gp(4719),
      ap = gp(1620);

    function Bp() {
      return (0, Dp.b)(Zp.H, null !== Tp.appBridge.appHello && null === (0, zp.appHelloStore)())
    }

    function Ip() {
      const {
        t: pp
      } = (0, Op.D)();
      return Bp() ? (0, ap.jsx)("div", {
        className: "StoreAppUpdateLine SmallTextLight",
        children: pp("dailyDrop:updateAppToBuy")
      }) : null
    }
  },
  38190: (pp, op, gp) => {
    gp.d(op, {
      b: () => Sp,
      e: () => vp
    });
    gp(38192);
    var Zp = gp(64),
      Tp = gp(1962),
      zp = gp(37850),
      Op = gp(1437),
      Dp = gp(2707),
      ap = gp(4768),
      Bp = gp(1446),
      Ip = gp(432),
      lp = gp(3254),
      bp = gp(738),
      jp = gp(1401),
      qp = gp(20),
      Cp = gp(1946),
      ip = gp(5181),
      Up = gp(1521),
      rp = gp(1620);
    const dp = (0, Zp.lazy)((() => (0, ap.b)((pp => pp.loadCharacterCustomisationUI()), (pp => pp.CharacterCustomisationUI)))),
      Vp = "openCustomisationTab";

    function vp(pp) {
      qp.e.Zl(Vp, pp), jp.b.openPage(Ip.t.CUSTOMISATION)
    }

    function Sp(pp) {
      var op, gp, ap;
      let {
        show: jp
      } = pp;
      const {
        t: qp
      } = (0, Up.D)(), {
        userContext: vp
      } = (0, Op.d)(), Sp = (0, Dp.usePurchasesAllowed)(), Rp = (0, Zp.useRef)(null);
      var Fp, Ap;
      vp !== Bp.NULL_USER_CONTEXT && (null === (op = Rp.current) || void 0 === op ? void 0 : op.whamm) !== vp.whamm && (Rp.current = {
        whamm: vp.whamm,
        mountKey: (null !== (Fp = null === (Ap = Rp.current) || void 0 === Ap ? void 0 : Ap.mountKey) && void 0 !== Fp ? Fp : -1) + 1
      });
      const [yp, sp] = (0, Zp.useState)("characters"), [Jp, Lp] = (0, Zp.useState)({
        tab: "characters",
        seq: 0
      }), kp = pp => {
        Lp((op => ({
          tab: pp,
          seq: op.seq + 1
        })))
      };
      (0, Cp.f)(Vp, kp);
      const Mp = null !== (0, ip.g)(),
        np = vp.getOwnedCosmeticPacks(),
        Xp = Ip.Pb.filter((pp => "pet" === pp || "aura" === pp || "hands" === pp || "walk" === pp ? Mp || (0, lp.t)(pp).some((op => op !== `${pp}_none` && (0, lp.K)(pp, op, np))) : "cape" !== pp && "nameColour" !== pp || ((0, bp.e)(vp.getPlayerRanks()) || Sp || "cape" === pp && (0, lp.t)(pp).some((op => !(0, lp.z)(pp, op) && (0, lp.K)(pp, op, np)))))).join(),
        mp = (0, Zp.useMemo)((() => Xp.split(",")), [Xp]);
      return jp ? (0, rp.jsx)(zp.h, {
        tabs: mp.map((pp => ({
          value: pp,
          icon: Ip.L[pp],
          label: qp(Ip.M[pp])
        }))),
        value: yp,
        ariaLabel: qp("general:customize"),
        reselectable: !0,
        onChange: kp,
        children: (0, rp.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, rp.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, rp.jsx)(Zp.Suspense, {
              fallback: (0, rp.jsx)("div", {
                className: "CharacterCustomisationLoading",
                children: (0, rp.jsx)(Tp.d, {})
              }),
              children: (0, rp.jsx)(dp, {
                sections: mp,
                jump: Jp,
                onSectionShown: sp
              }, null !== (gp = null === (ap = Rp.current) || void 0 === ap ? void 0 : ap.mountKey) && void 0 !== gp ? gp : 0)
            })
          })
        })
      }) : null
    }
  },
  38412: (pp, op, gp) => {
    gp.d(op, {
      b: () => go,
      d: () => oo
    });
    gp(4572);
    var Zp = gp(1521),
      Tp = gp(3170),
      zp = gp(4467),
      Op = gp(64),
      Dp = gp(432),
      ap = gp(1401);
    var Bp = gp(1396),
      Ip = gp.n(Bp),
      lp = gp(1607),
      bp = gp(1954),
      jp = gp(2823),
      qp = gp(1966),
      Cp = gp(4501),
      ip = gp(1620);

    function Up(pp) {
      let {
        state: op,
        view: gp,
        claiming: Tp,
        onOpen: zp
      } = pp;
      const {
        t: Dp
      } = (0, Zp.D)(), ap = (0, Op.useRef)(null), Bp = "ready" === gp.kind;
      return (0, qp.e)(ap, Bp), (0, ip.jsxs)(lp.b, {
        level: 3,
        ref: ap,
        className: Ip()("DailyDropTile", {
          DailyDropTileReady: Bp
        }),
        children: [Bp && (0, ip.jsx)(jp.e, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, ip.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Dp("dailyDrop:name")
        }), (0, ip.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, ip.jsx)(Cp.b, {
            className: "DailyDropTileBlock"
          }), (0, ip.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, ip.jsx)("span", {
              children: Dp("dailyDrop:basicItems")
            }), " ", (0, ip.jsx)("span", {
              children: Dp("dailyDrop:collected", {
                count: op.collected.length,
                total: op.total
              })
            })]
          })]
        }), "ready" === gp.kind && (0, ip.jsx)(bp.m, {
          className: "DailyDropTileOpen",
          onClick: zp,
          loading: Tp,
          children: Dp("dailyDrop:open")
        }), "waiting" === gp.kind && (0, ip.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Dp("dailyDrop:nextIn", {
            count: gp.hours
          })
        })]
      })
    }
    var rp = gp(3257),
      dp = gp(38190),
      Vp = gp(1437),
      vp = gp(2958),
      Sp = gp(18),
      Rp = gp(6654),
      Fp = gp(2913),
      Ap = gp(1875),
      yp = gp(4764);
    const sp = 24,
      Jp = Math.PI / 180;

    function Lp(pp) {
      return pp / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sp) * 2 * Math.PI
    }

    function kp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sp;
      const Zp = (pp / (2 * Math.PI / gp) % gp + gp) % gp;
      let Tp = null,
        zp = 1 / 0;
      for (let Op = 0; Op < gp; Op++) {
        if (!op[Op]) continue;
        const pp = Math.abs(Op - Zp),
          Dp = Math.min(pp, gp - pp);
        Dp < zp && (Tp = Op, zp = Dp)
      }
      return Tp
    }

    function Mp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : sp;
      const Zp = kp(pp, op, gp);
      if (null === Zp) return pp;
      const Tp = Lp(Zp, gp) - pp;
      return pp + Tp - 2 * Math.PI * Math.round(Tp / (2 * Math.PI))
    }
    const np = 32,
      Xp = 1e3,
      mp = 3e3;

    function Wp(pp) {
      if (0 === pp.width || 0 === pp.height) return !0;
      const op = document.createElement("canvas");
      op.width = np, op.height = np;
      const gp = op.getContext("2d", {
        willReadFrequently: !0
      });
      if (!gp) return !0;
      gp.drawImage(pp, 0, 0, np, np);
      const {
        data: Zp
      } = gp.getImageData(0, 0, np, np);
      for (let Tp = 3; Tp < Zp.length; Tp += 4)
        if (Zp[Tp] > 0) return !1;
      return !0
    }

    function cp(pp) {
      pp.width = 0, pp.height = 0
    }

    function Gp() {
      return "hidden" === document.visibilityState
    }
    async function wp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => Xp;
      for (;;) {
        await (Gp() ? new Promise((pp => {
          const op = () => {
            Gp() || (document.removeEventListener("visibilitychange", op), pp())
          };
          document.addEventListener("visibilitychange", op)
        })) : Promise.resolve());
        const gp = Math.min(op(), Xp);
        if (gp <= 0) return null;
        const Zp = await pp.captureFrame(gp);
        if (null !== Zp || !Gp()) return null !== Zp && Wp(Zp) ? (cp(Zp), null) : Zp
      }
    }
    async function Pp(pp, op) {
      const gp = performance.now();
      let Zp = 0,
        Tp = Gp() ? gp : null;
      const zp = () => {
          Gp() ? Tp ??= performance.now() : null !== Tp && (Zp += performance.now() - Tp, Tp = null)
        },
        Op = () => {
          const pp = performance.now();
          return mp - (pp - gp - Zp - (null === Tp ? 0 : pp - Tp))
        };
      document.addEventListener("visibilitychange", zp);
      try {
        let gp = await wp(pp);
        for (; null === gp && op() && Op() > 0;) gp = await wp(pp, Op);
        return gp
      } finally {
        document.removeEventListener("visibilitychange", zp)
      }
    }
    var Hp = gp(1962),
      Yp = gp(4191);
    const xp = 1e4;

    function Qp(pp) {
      let {
        cosmetics: op
      } = pp;
      return (0, ip.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, ip.jsx)(Yp.d, {
          cosmetics: op
        })
      })
    }

    function Ep(pp) {
      let {
        worn: op,
        bZ: gp,
        jZ: Tp,
        prompting: Dp,
        className: ap
      } = pp;
      const {
        t: Bp
      } = (0, Zp.D)(), bp = (0, Op.useRef)(null), [jp, qp] = (0, Op.useState)(null), [Cp, Up] = (0, Op.useState)(!1), rp = (0, Op.useRef)([]), dp = (0, Op.useRef)(null), Vp = (0, Op.useRef)(0), vp = (0, Op.useRef)(null), Sp = (0, Op.useRef)(!0), Rp = (0, Op.useCallback)((() => {
        const pp = dp.current,
          op = rp.current,
          gp = kp(Vp.current, op),
          Zp = null === gp ? null : op[gp],
          Tp = null === pp || void 0 === pp ? void 0 : pp.getContext("2d");
        pp && Zp && Tp && (pp.width === Zp.width && pp.height === Zp.height || (pp.width = Zp.width, pp.height = Zp.height), Tp.clearRect(0, 0, pp.width, pp.height), Tp.drawImage(Zp, 0, 0))
      }), []);
      async function Fp(pp, op) {
        const gp = performance.now(),
          Zp = () => bp.current === pp;
        let Tp = 0;
        for (const zp of function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sp;
            const op = [],
              gp = new Set;
            for (let Zp = pp / 2; Zp >= 1 && Number.isInteger(Zp); Zp /= 2)
              for (let Tp = 0; Tp < pp; Tp += Zp) gp.has(Tp) || (gp.add(Tp), op.push(Tp));
            for (let Zp = 0; Zp < pp; Zp++) gp.has(Zp) || op.push(Zp);
            return op
          }()) {
          if (!Zp()) break;
          pp.turnCamera(Lp(zp));
          const gp = 0 === zp ? await Pp(op, Zp) : await wp(op);
          if (!Zp()) {
            null !== gp && cp(gp);
            break
          }
          if (null !== gp) rp.current[zp] = gp, Tp++, 0 === zp && qp("stills");
          else if (0 === zp) break
        }
        Tp > 0 && console.info(`Lucky Skin Block's Before: ${Tp} stills in ${Math.round(performance.now()-gp)} ms`)
      }

      function np(pp) {
        var op, gp;
        (null === (op = vp.current) || void 0 === op ? void 0 : op.pointerId) === pp.pointerId && (vp.current = null, Sp.current || (Vp.current = Mp(Vp.current, rp.current), Rp(), null === (gp = bp.current) || void 0 === gp || gp.turnCamera(Vp.current)))
      }(0, Op.useEffect)((() => {
        "stills" === jp && Rp()
      }), [jp, Rp]), (0, Op.useEffect)((() => () => {
        for (const pp of rp.current) pp && cp(pp);
        rp.current = []
      }), []);
      const Xp = Dp,
        mp = Xp ? {
          onPointerDown: pp => {
            null === vp.current && (pp.currentTarget.setPointerCapture(pp.pointerId), vp.current = {
              pointerId: pp.pointerId,
              startX: pp.clientX,
              startTurn: Vp.current
            })
          },
          onPointerMove: pp => {
            const op = vp.current;
            var gp;
            null !== op && op.pointerId === pp.pointerId && (Vp.current = op.startTurn - (pp.clientX - op.startX) * Jp, Rp(), Sp.current || null === (gp = bp.current) || void 0 === gp || gp.turnCamera(Vp.current))
          },
          onPointerUp: np,
          onPointerCancel: np
        } : {};
      return (0, ip.jsxs)("div", {
        className: Ip()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: Xp
        }, ap),
        children: [(0, ip.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, ip.jsxs)(lp.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...mp,
            children: ["stills" === jp && (0, ip.jsx)("canvas", {
              ref: dp,
              className: "DailyDropRevealBeforeStill"
            }), "head" === jp && (0, ip.jsx)(Qp, {
              cosmetics: op
            }), null === jp && (0, ip.jsx)(Hp.d, {})]
          }), (0, ip.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Bp("dailyDrop:before")
          })]
        }), (0, ip.jsx)(Ap.e, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, ip.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, ip.jsxs)(lp.b, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, ip.jsx)("div", {
              className: Ip()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Cp
              }),
              children: (0, ip.jsx)(Op.Suspense, {
                fallback: null,
                children: (0, ip.jsx)(yp.b, {
                  ref: bp,
                  onReady: () => {
                    var pp, gp;
                    null === (pp = bp.current) || void 0 === pp || pp.resetCamera(), null === (gp = bp.current) || void 0 === gp || gp.setAllCosmetics(op)
                  },
                  onDrawn: () => {
                    requestAnimationFrame((() => {
                      !async function() {
                        const pp = bp.current;
                        if (!pp) return;
                        const op = pp.getDevTools();
                        try {
                          op && await Fp(pp, op)
                        } catch (Op) {
                          console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", Op)
                        } finally {
                          Sp.current = !1
                        }
                        if (bp.current !== pp) return;
                        rp.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, zp.n)("daily_drop.before_head", "no_front_still"), qp("head")), null === vp.current && (Vp.current = Mp(Vp.current, rp.current)), pp.turnCamera(Vp.current), Rp(), pp.updateCosmetic(gp, Tp);
                        const Zp = new Promise((pp => {
                          setTimeout(pp, xp)
                        }));
                        await Promise.race([pp.ensureReadyForCapture(gp), Zp]).catch((pp => {
                          console.error("Failed to draw the Lucky Skin Block's piece on the character preview", pp)
                        })), bp.current === pp && Up(!0)
                      }()
                    }))
                  }
                })
              })
            }), !Cp && (0, ip.jsx)(Hp.d, {}), (0, ip.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...mp
            })]
          }), (0, ip.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Bp("dailyDrop:after")
          })]
        })]
      })
    }
    var hp = gp(38017),
      tp = gp(3113);
    const ep = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      fp = {
        opening: 900,
        shrinking: 700
      };

    function Kp(pp) {
      let {
        drop: op,
        onClose: gp
      } = pp;
      const {
        t: Tp
      } = (0, Zp.D)(), {
        userContext: Dp
      } = (0, Vp.d)(), {
        state: ap,
        view: Bp
      } = (0, zp.t)(), [jp, qp] = (0, Op.useState)("closed"), [Up] = (0, Op.useState)((() => ({
        ...Dp.getPlayerCosmetics()
      }))), [yp] = (0, Op.useState)((() => (0, zp.g)(op, Up))), [sp, Jp] = (0, Op.useState)(!1), [Lp, kp] = (0, Op.useState)(!1), [Mp] = (0, Op.useState)((() => null === ap ? Promise.resolve(null) : (0, hp.g)(ap))), [np, Xp] = (0, Op.useState)(null), mp = (0, vp.d)(), {
        gameState: Wp
      } = (0, Sp.m)(["gameState"]);
      async function cp() {
        const pp = await Mp;
        mp.current && (null === pp ? (gp(), (0, hp.k)(ap)) : ((0, tp.f)(), Xp(pp), qp("remind")))
      }

      function Gp(pp) {
        null !== np && (0, hp.c)(np, pp), gp()
      }(0, Op.useEffect)((() => {
        (0, zp.n)("daily_drop.reveal_step", jp)
      }), [jp]), (0, Op.useEffect)((() => {
        const pp = fp[jp];
        if (void 0 === pp) return;
        const op = setTimeout((() => {
          qp(ep[jp])
        }), pp);
        return () => {
          clearTimeout(op)
        }
      }), [jp]);
      const wp = Tp(`dailyDrop:kind_${yp.bZ}`),
        Pp = ap && Tp("dailyDrop:collected", {
          count: ap.collected.length,
          total: ap.total
        }),
        Hp = "revealed" === jp || "shrinking" === jp,
        Yp = "equip" !== jp && "remind" !== jp;
      return (0, ip.jsx)(Rp.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === jp ? () => {
          Gp(!1)
        } : gp,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, ip.jsxs)(lp.b, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Ip()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === jp,
            DailyDropRevealShrinking: "shrinking" === jp,
            DailyDropRevealFiguresShown: "shrinking" === jp || "equip" === jp || "remind" === jp
          }),
          children: [(0, ip.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, ip.jsx)(Ep, {
              className: "DailyDropRevealStageFigures",
              worn: Up,
              bZ: yp.bZ,
              jZ: yp.jZ,
              prompting: !Yp
            }), ("closed" === jp || "opening" === jp) && (0, ip.jsx)(Cp.b, {
              className: "DailyDropRevealBlock",
              open: "opening" === jp
            }), Hp && (0, ip.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, ip.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,rp.j)(yp.bZ,yp.jZ).previewTex}.png`,
                alt: wp,
                draggable: !1
              })
            })]
          }), Yp && (0, ip.jsxs)(ip.Fragment, {
            children: [(0, ip.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, ip.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Hp ? wp : Tp("dailyDrop:name")
              }), "closed" === jp && (0, ip.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Tp("dailyDrop:tapToOpen")
              }), "revealed" === jp && (0, ip.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Tp("dailyDrop:tapToContinue")
              })]
            }), (0, ip.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-pad-default-focus": !0,
              "aria-label": Tp("closed" === jp ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                qp(ep[jp])
              }
            })]
          }), "equip" === jp && (0, ip.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ip.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: wp
            }), (0, ip.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Tp("dailyDrop:equipQuestion")
            }), (0, ip.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ip.jsx)(bp.d, {
                className: "DailyDropRevealButton",
                disabled: sp,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, zp.n)("daily_drop.not_now", op), cp()
                },
                children: Tp("dailyDrop:notNow")
              }), (0, ip.jsx)(bp.d, {
                className: "DailyDropRevealButton",
                loading: sp,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, zp.n)("daily_drop.equip", op), Jp(!0), kp(!1);
                    try {
                      await (0, zp.d)(Dp, yp.bZ, yp.jZ)
                    } catch (pp) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", pp), Jp(!1), void kp(!0)
                    }
                    await cp()
                  }()
                },
                children: Tp("dailyDrop:equip")
              })]
            }), Lp && (0, ip.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Tp("dailyDrop:equipFailed")
            }), !(0, Sp.f)(Wp) && (0, ip.jsxs)(Fp.c, {
              disabled: sp,
              onClick: () => {
                (0, zp.n)("daily_drop.customise", op), (0, dp.e)(yp.bZ), gp()
              },
              children: [Tp("dailyDrop:customise"), " ", (0, ip.jsx)(Ap.e, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Pp && (0, ip.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Pp, "waiting" === (null === Bp || void 0 === Bp ? void 0 : Bp.kind) && ` \xb7 ${Tp("dailyDrop:nextInInline",{count:Bp.hours})}`]
            })]
          }), "remind" === jp && (0, ip.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, ip.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Tp("dailyDrop:remindTitle")
            }), (0, ip.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Tp("dailyDrop:remindSubtitle")
            }), (0, ip.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, ip.jsx)(bp.d, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Gp(!1)
                },
                children: Tp("dailyDrop:remindNo")
              }), (0, ip.jsx)(bp.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Gp(!0)
                },
                children: Tp("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var Np = gp(38416),
      po = gp(37850);

    function oo(pp, op) {
      const {
        t: gp
      } = (0, Zp.D)(), Tp = function(pp, op) {
        const {
          state: gp,
          view: Zp
        } = (0, zp.t)(), [Tp, Bp] = (0, Op.useState)(!1), [Ip, lp] = (0, Op.useState)(!1), [bp, jp] = (0, Op.useState)(null), qp = (0, Op.useRef)(null), Cp = (0, Op.useRef)(!1), ip = op && "ready" === (null === Zp || void 0 === Zp ? void 0 : Zp.kind);
        (0, Op.useEffect)((() => {
          pp ? ip && !Cp.current && (Cp.current = !0, (0, zp.n)("daily_drop.shown", "tile")) : Cp.current = !1
        }), [pp, ip]), (0, Op.useEffect)((() => {
          pp || (Vp(), lp(!1))
        }), [pp]);
        const Up = pp && null === bp && !(0, zp.m)(Zp);
        (0, Op.useEffect)((() => {
          Up && ap.b.openPage(Dp.t.CUSTOMISATION)
        }), [Up]);
        const rp = (0, Op.useRef)(!1),
          dp = (0, Op.useRef)(pp);

        function Vp() {
          null !== qp.current && (qp.current = null, jp(null))
        }
        return dp.current = pp, {
          state: gp,
          view: Zp,
          claiming: Tp,
          claimFailed: Ip,
          reveal: bp,
          open: async function() {
            if (!rp.current) {
              rp.current = !0, Bp(!0), lp(!1);
              try {
                const {
                  state: pp,
                  drop: op
                } = await (0, zp.b)();
                if (null === pp || null === op) return;
                if (!dp.current) return;
                (0, zp.n)("daily_drop.open", op), qp.current = {
                  state: pp,
                  drop: op
                }, jp(qp.current)
              } catch (pp) {
                console.error("Failed to claim the Lucky Skin Block", pp), dp.current && lp(!0)
              } finally {
                rp.current = !1, Bp(!1)
              }
            }
          },
          closeReveal: Vp
        }
      }(pp, op);
      return {
        shown: (0, zp.m)(Tp.view) || null !== Tp.reveal,
        tile: Tp.state && Tp.view && (0, ip.jsx)(Up, {
          state: Tp.state,
          view: Tp.view,
          claiming: Tp.claiming,
          onOpen: Tp.open
        }),
        claimFailed: Tp.claimFailed && (0, ip.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: gp("dailyDrop:claimFailed")
        }),
        reveal: Tp.reveal && (0, ip.jsx)(Kp, {
          drop: Tp.reveal.drop,
          onClose: Tp.closeReveal
        })
      }
    }

    function go(pp) {
      let {
        show: op
      } = pp;
      const gp = oo(op, op);
      return (0, Tp.z)(op && gp.shown, (0, Tp.C)(), (pp => {
        (0, zp.n)("daily_drop.store_only_open", pp)
      })), op && gp.shown ? (0, ip.jsx)(po.d, {
        className: "Store",
        children: (0, ip.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [gp.claimFailed, gp.tile && (0, ip.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [gp.tile, (0, ip.jsx)(Np.c, {})]
          }), gp.reveal]
        })
      }) : null
    }
  },
  38017: (pp, op, gp) => {
    gp.d(op, {
      c: () => qp,
      g: () => jp,
      h: () => Up,
      k: () => rp
    });
    var Zp = gp(18),
      Tp = gp(3113),
      zp = gp(3123),
      Op = gp(2167),
      Dp = gp(3136),
      ap = gp(33),
      Bp = gp(1446),
      Ip = gp(4467);
    const lp = "dailyDropReminderAsked_";
    async function bp() {
      const pp = await Bp.userContextManager.getCurrentUserContext();
      return lp + pp.whamm
    }

    function jp(pp) {
      return async function(pp) {
        if (pp.remindersOn || (0, Zp.f)(Zp.b.get("gameState"))) return null;
        const op = await bp();
        if (null !== ap.j.getItem(op)) return null;
        const [gp, Op] = await Promise.all([(0, zp.f)().catch((pp => (console.error("Couldn't tell whether this device can take push notifications:", pp), null))), Cp()]);
        if (null === gp && !Op) return null;
        if (null !== gp && ((0, Tp.e)() || (0, zp.h)())) return null;
        return {
          askedKey: op,
          requester: gp
        }
      }(pp).catch((pp => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", pp), null)))
    }

    function qp(pp, op) {
      ap.j.setItem(pp.askedKey, !0), (0, zp.l)(), (0, Ip.n)("daily_drop.remind", op ? "yes" : "no"), op && ip(pp.requester)
    }

    function Cp() {
      return (0, Dp.d)().then((pp => pp.app + pp.browser + pp.msnPlay > 0), (pp => (console.error("Couldn't tell where push notifications reach this account:", pp), !0)))
    }
    async function ip(pp) {
      const op = (0, Ip.r)({
          remindersOn: !0
        }),
        gp = null === pp ? Promise.resolve() : pp(),
        [Zp, Tp] = await Promise.allSettled([op, gp]);
      "rejected" === Zp.status && console.error("Failed to turn on Lucky Skin Block reminders:", Zp.reason), "rejected" === Tp.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Tp.reason), "rejected" !== Zp.status && "rejected" !== Tp.status || Op.i.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }

    function Up() {
      bp().then((pp => {
        ap.j.setItem(pp, !0)
      }), (pp => {
        console.error("Failed to keep the Lucky Skin Block reminders choice:", pp)
      }))
    }
    async function rp(pp) {
      let op = null;
      try {
        const gp = await bp();
        null === pp || pp.remindersOn || null !== ap.j.getItem(gp) || (op = gp)
      } catch (Zp) {
        console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", Zp)
      }
      if (null === op) return void await (0, Tp.i)("dailyDrop");
      const gp = op;
      await (0, Tp.i)("dailyDrop", {
        copy: {
          title: "mobilePushNotifications:optInTitle",
          subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
        },
        onAllow: () => {
          ap.j.setItem(gp, !0), ip(null)
        }
      })
    }
  },
  38176: (pp, op, gp) => {
    gp.d(op, {
      c: () => Up,
      d: () => jp
    });
    var Zp = gp(64),
      Tp = gp(106),
      zp = gp(5889),
      Op = gp(1521),
      Dp = gp(1875),
      ap = gp(1607),
      Bp = gp(1954),
      Ip = gp(38172),
      lp = gp(1620);
    const bp = 1024;

    function jp() {
      return !(0, Tp.isMobileApp)()
    }
    const qp = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Cp(pp) {
      var op;
      const gp = null === (op = /\.([a-z0-9]+)$/i.exec(pp.name)) || void 0 === op ? void 0 : op[1].toLowerCase(),
        Zp = "" === pp.type && void 0 !== gp ? qp[gp] : void 0;
      return void 0 === Zp ? pp : new File([pp], pp.name, {
        type: Zp,
        lastModified: pp.lastModified
      })
    }

    function ip(pp, op) {
      return pp.contentTypes.some((pp => pp === op))
    }

    function Up(pp) {
      let {
        files: op,
        onChange: gp,
        limits: Tp,
        disabled: jp
      } = pp;
      const {
        t: qp
      } = (0, Op.D)(), Up = (0, Zp.useRef)(null), [rp, dp] = (0, Zp.useState)(null), Vp = (0, Ip.s)(Tp);
      return (0, lp.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, lp.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, lp.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [(0, Ip.D)(Tp) && qp("feedback:attachHintClips", Vp), !(0, Ip.D)(Tp) && qp("feedback:attachHintImages", Vp)]
          }), (0, lp.jsx)("input", {
            ref: Up,
            type: "file",
            accept: Tp.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: pp => {
              var Zp;
              const zp = Array.from(null !== (Zp = pp.target.files) && void 0 !== Zp ? Zp : []);
              pp.target.value = "";
              const Op = function(pp, op, gp) {
                const Zp = [...pp];
                let Tp = null;
                for (const zp of op.map(Cp)) {
                  let pp = null;
                  ip(gp, zp.type) ? 0 === zp.size ? pp = "invalid" : zp.size > gp.maxFileBytes ? pp = "attachmentTooLarge" : Zp.length >= gp.maxFiles && (pp = "tooManyAttachments") : pp = "attachmentTypeNotAllowed", null === pp ? Zp.push(zp) : Tp ??= pp
                }
                return {
                  files: Zp,
                  refusal: Tp
                }
              }(op, zp, Tp);
              dp(Op.refusal), gp(Op.files)
            }
          }), (0, lp.jsx)(Bp.d, {
            className: "PlayerFeedbackAttachButton",
            disabled: jp || op.length >= Tp.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, zp.f)(Up.current)
            },
            children: qp("feedback:attach")
          })]
        }), op.length > 0 && (0, lp.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: op.map(((pp, Zp) => {
            return (0, lp.jsxs)(ap.b, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, lp.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: pp.name
              }), (0, lp.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Tp = pp.size, Tp >= Ip.b ? `${(Tp/Ip.b).toFixed(1)} MB` : `${Math.max(1,Math.round(Tp/bp))} KB`)
              }), (0, lp.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": qp("feedback:removeFile", {
                  name: pp.name
                }),
                onClick: () => {
                  dp(null), gp(op.filter(((pp, op) => op !== Zp)))
                },
                children: (0, lp.jsx)(Dp.e, {
                  name: "xmark"
                })
              })]
            }, `${Zp}:${pp.name}`);
            var Tp
          }))
        }), null !== rp && (0, lp.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: qp((0, Ip.u)(rp, Tp), Vp)
        })]
      })
    }
  },
  38166: (pp, op, gp) => {
    gp.d(op, {
      e: () => qp,
      h: () => Cp,
      l: () => lp,
      p: () => jp,
      s: () => bp
    });
    var Zp = gp(1446);
    const Tp = "guest",
      zp = {
        kind: "bug",
        categories: {
          bug: null,
          feedback: null
        },
        severities: {
          bug: "minor",
          feedback: null
        },
        text: "",
        game: ""
      };
    let Op = zp,
      Dp = null,
      ap = 0;

    function Bp() {
      var pp;
      const op = Zp.userContextManager.peekCurrentUserContextOwner();
      return null === op ? null : null !== (pp = op.signedInAccountId()) && void 0 !== pp ? pp : Tp
    }

    function Ip(pp, op) {
      return pp.kind === op.kind && pp.categories.bug === op.categories.bug && pp.categories.feedback === op.categories.feedback && pp.severities.bug === op.severities.bug && pp.severities.feedback === op.severities.feedback && pp.text === op.text && pp.game === op.game
    }

    function lp() {
      const pp = Bp();
      return null !== pp && null !== Dp && pp !== Dp && ip(), {
        opened: Op,
        owner: null !== pp && void 0 !== pp ? pp : Dp,
        confirmedSends: ap
      }
    }

    function bp(pp, op) {
      Op = function(pp) {
        let {
          categories: op,
          text: gp,
          game: Zp
        } = pp;
        return null === op.bug && null === op.feedback && "" === gp && "" === Zp
      }(pp) ? zp : pp, Dp = null !== op && void 0 !== op ? op : Bp()
    }

    function jp(pp, op) {
      op.confirmedSends !== ap && Ip(pp, op.opened) || bp(pp, op.owner)
    }

    function qp(pp) {
      ap++, Ip(Op, pp) && ip()
    }

    function Cp(pp) {
      const op = Bp();
      return Ip(Op, pp) && (null === op || null === Dp || op === Dp)
    }

    function ip() {
      Op = zp, Dp = null
    }
  },
  38172: (pp, op, gp) => {
    gp.d(op, {
      B: () => Op,
      D: () => lp,
      b: () => Ip,
      f: () => Tp,
      i: () => ap,
      k: () => zp,
      o: () => Zp,
      s: () => bp,
      u: () => qp,
      w: () => Bp,
      y: () => Dp
    });
    const Zp = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Tp = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      zp = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Op = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      Dp = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      ap = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Bp = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Ip = 1048576;

    function lp(pp) {
      return pp.contentTypes.some((pp => pp.startsWith("video/")))
    }

    function bp(pp) {
      return {
        min: String(pp.minTextLength),
        max: String(pp.maxFiles),
        size: String(Math.floor(pp.maxFileBytes / Ip))
      }
    }
    const jp = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function qp(pp, op) {
      return "attachmentTypeNotAllowed" !== pp || lp(op) ? jp[pp] : "feedback:fileTypeImages"
    }
  },
  38185: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp
    });
    var Zp = gp(432),
      Tp = gp(1401),
      zp = gp(106),
      Op = gp(2167);

    function Dp(pp) {
      "inGame" === pp ? (Tp.b.openPage(Zp.t.LOBBY_LEADERBOARD), Op.i.showMessage({
        translationKey: "feedback:reportPlayerInGame"
      })) : zp.featureFlags.useSocialFeatures ? (Tp.b.openPage(Zp.t.SOCIAL), Op.i.showMessage({
        translationKey: "feedback:reportPlayerOutOfGame"
      })) : Op.i.showMessage({
        translationKey: "general:reportFromGame"
      })
    }
  },
  37813: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(64),
      Tp = gp(37822);

    function zp() {
      const [pp, op] = (0, Zp.useState)(Tp.o);
      return (0, Zp.useEffect)((() => {
        const pp = () => {
          op((0, Tp.o)())
        };
        return pp(), (0, Tp.b)(pp)
      }), []), pp
    }
  },
  38423: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp
    });
    var Zp = gp(64),
      Tp = gp(1521),
      zp = gp(4897),
      Op = gp(1607),
      Dp = gp(4515),
      ap = gp(38427),
      Bp = gp(38439),
      Ip = gp(1620);

    function lp(pp) {
      let {
        view: op,
        highlight: gp,
        scrollSignal: lp,
        onScrolledIntoView: bp
      } = pp;
      const {
        t: jp
      } = (0, Tp.D)(), {
        purchaseUnderWay: qp,
        notice: Cp,
        needsLogin: ip,
        buyPack: Up
      } = (0, Bp.e)("banner");
      (0, Dp.X)(op.arm, "banner");
      const rp = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => {
        var pp;
        lp > 0 && (null === (pp = rp.current) || void 0 === pp || pp.scrollIntoView({
          block: "nearest"
        }), bp())
      }), [lp]), (0, Ip.jsxs)(Op.b, {
        level: 3,
        size: "medium",
        ref: rp,
        className: "NewPlayerDealBanner",
        children: [(0, Ip.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Ip.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: jp("newPlayerDeal:title")
          }), (0, Ip.jsx)(ap.c, {
            endsAt: op.endsAt
          })]
        }), (0, Ip.jsx)(ap.e, {
          view: op,
          needsLogin: ip,
          busy: qp,
          highlight: gp,
          onBuy: pp => {
            Up(op, pp)
          }
        }), (0, Ip.jsx)(zp.f, {
          notice: Cp,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
  },
  38427: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      e: () => Up
    });
    gp(38435);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(1954),
      Bp = gp(4537),
      Ip = gp(1875),
      lp = gp(4208),
      bp = gp(4876),
      jp = gp(3176),
      qp = gp(1620);

    function Cp(pp) {
      let {
        endsAt: op,
        className: gp,
        children: Zp
      } = pp;
      return (0, qp.jsxs)(Dp.b, {
        level: 2,
        as: "span",
        className: zp()("NewPlayerDealClock", gp),
        children: [(0, qp.jsx)(Ip.e, {
          name: "hourglass"
        }), (0, qp.jsx)(Bp.f, {
          toTime: op
        }), Zp]
      })
    }

    function ip(pp) {
      let {
        offered: op,
        needsLogin: gp,
        busy: Zp,
        highlight: Tp,
        lit: Bp,
        onBuy: Ip
      } = pp;
      const {
        t: Cp
      } = (0, Op.D)(), {
        pack: ip
      } = op, Up = (0, bp.h)(op.package), rp = Cp("newPlayerDeal:split", {
        usual: ip.usualGems.toLocaleString(),
        bonus: (ip.gems - ip.usualGems).toLocaleString()
      });
      return (0, qp.jsxs)(Dp.b, {
        level: 2,
        className: zp()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Tp
        }),
        children: [(0, qp.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Bp && (0, qp.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, qp.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, qp.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qp.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, qp.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, qp.jsx)("img", {
            src: jp.c[op.tier],
            alt: "",
            draggable: !1
          }), (0, qp.jsx)(Dp.b, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Cp("newPlayerDeal:tag")
          })]
        }), (0, qp.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, qp.jsx)(lp.b, {
            className: "NewPlayerDealPackAmount",
            amount: ip.gems
          }), Bp && (0, qp.jsx)(Dp.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: rp
          }), !Bp && (0, qp.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: rp
          })]
        }), (0, qp.jsx)(ap.m, {
          className: "NewPlayerDealBuy",
          loading: Zp,
          onClick: Ip,
          ariaLabel: Cp("newPlayerDeal:buyLabel", {
            amount: ip.gems.toLocaleString(),
            price: Up
          }),
          children: Cp(gp ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Up
          })
        })]
      })
    }

    function Up(pp) {
      let {
        view: op,
        needsLogin: gp,
        busy: Tp,
        highlight: ap,
        lit: Bp = !1,
        limitBelow: Ip = !0,
        onBuy: lp
      } = pp;
      const {
        t: bp
      } = (0, Op.D)();
      return (0, qp.jsxs)("div", {
        className: zp()("NewPlayerDealPacks", op.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [op.packs.map(((pp, op) => (0, qp.jsxs)(Zp.Fragment, {
          children: [op > 0 && (0, qp.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, qp.jsx)("i", {})
          }), (0, qp.jsx)(ip, {
            offered: pp,
            needsLogin: gp,
            busy: Tp,
            highlight: ap === pp.pack.packageId,
            lit: Bp,
            onBuy: () => {
              lp(pp)
            }
          })]
        }, pp.pack.packageId))), Ip && (0, qp.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, qp.jsx)(Dp.b, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: bp("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  38447: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp
    });
    gp(38435);
    var Zp = gp(1521),
      Tp = gp(1840),
      zp = gp(4544),
      Op = gp(1954),
      Dp = gp(4208),
      ap = gp(4521),
      Bp = gp(1620);

    function Ip(pp) {
      let {
        wallet: op,
        close: gp
      } = pp;
      const {
        t: Tp
      } = (0, Zp.D)();
      return (0, Bp.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Bp.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Bp.jsx)("span", {
            children: Tp("newPlayerDeal:giftable")
          }), (0, Bp.jsx)(Dp.b, {
            amount: (0, zp.getGiftableBalance)(op)
          }), (0, Bp.jsx)("span", {
            children: Tp("newPlayerDeal:ungiftable")
          }), (0, Bp.jsx)(Dp.b, {
            amount: op.ungiftable
          })]
        }), (0, Bp.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: Tp("newPlayerDeal:ungiftableWhy")
        }), (0, Bp.jsx)(Op.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: gp,
          children: Tp("general:ok")
        })]
      })
    }

    function lp(pp) {
      Tp.NotificationProvider.showCustomPopup({
        body: op => (0, Bp.jsx)(Ip, {
          wallet: pp,
          close: op
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    async function bp(pp) {
      var op;
      if ("gift" === (null === (op = (0, ap.k)()) || void 0 === op ? void 0 : op.show)) return void lp(ap.e);
      const gp = await (0, zp.getPremiumCurrencyWallet)();
      null !== gp && gp.ungiftable > 0 && pp() && lp(gp)
    }
  },
  38439: (pp, op, gp) => {
    gp.d(op, {
      c: () => Rp,
      e: () => Ap
    });
    gp(38435);
    var Zp = gp(4596),
      Tp = gp(1981),
      zp = gp(4585),
      Op = gp(4636),
      Dp = gp(4681),
      ap = gp(4615),
      Bp = gp(1521),
      Ip = gp(1840),
      lp = gp(1437),
      bp = gp(1954),
      jp = gp(1875),
      qp = gp(4208),
      Cp = gp(4544),
      ip = gp(4652),
      Up = gp(4515),
      rp = gp(4521),
      dp = gp(4524),
      Vp = gp(1620);
    const vp = new Dp.e(ap.getBillingClient, ap.addPurchaseRecordListener);

    function Sp(pp, op) {
      return (null === pp || !(0, Up.r)(pp)) && ((0, Tp.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${op.pack.packageId}`
      }), null !== pp && (0, Up.y)(pp), (0, ip.u)() || Rp(op.pack.gems), !0)
    }

    function Rp(pp) {
      Ip.NotificationProvider.showCustomPopup({
        body: op => (0, Vp.jsx)(Fp, {
          gems: pp,
          close: op
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Fp(pp) {
      let {
        gems: op,
        close: gp
      } = pp;
      const {
        t: Zp
      } = (0, Bp.D)();
      return (0, Vp.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Vp.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Vp.jsx)(jp.e, {
            name: "circle-check"
          }), (0, Vp.jsx)(qp.b, {
            amount: op
          }), (0, Vp.jsx)("span", {
            children: Zp("newPlayerDeal:added")
          })]
        }), (0, Vp.jsx)(bp.m, {
          className: "NewPlayerDealAddedOk",
          onClick: gp,
          children: Zp("general:ok")
        })]
      })
    }

    function Ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: gp
      } = (0, lp.d)(), Tp = (pp, gp) => {
        op(), (0, zp.d)(pp, gp, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Dp,
        notice: Bp,
        buy: Ip
      } = (0, Op.e)(Tp), bp = (0, ap.usePageBillingEligible)(gp), jp = (0, rp.k)(), qp = null === jp ? !bp : jp.guest && !gp.isLoggedIn();
      return {
        purchaseUnderWay: Dp,
        notice: Bp,
        needsLogin: qp,
        buyPack: function(op, zp) {
          (0, Up.H)("new_player_deal.buy", (0, dp.e)(op.arm, pp, zp.pack.packageId)), null === jp ? Ip(function(pp) {
            return {
              sku: pp.pack.packageId,
              tier: pp.tier,
              amount: pp.pack.gems,
              bonusPercent: 0,
              package: pp.package
            }
          }(zp), null, "newPlayerDeal", {
            followPending: !1
          }).then((pp => {
            ! function(pp, op, gp) {
              const Tp = (0, Up.c)(op);
              switch (pp.kind) {
                case "completed":
                  Sp(Tp, gp);
                  break;
                case "pending":
                case "blocked":
                  vp.followForPage(pp.intentId, (() => {
                    Cp.premiumCurrencyWalletStore.refresh(), Sp(Tp, gp)
                  }));
                  break;
                case "unknownPackage":
                  (0, Up.P)(op, null);
                  break;
                case "failed":
                  pp.errorKey === Zp.d.newPlayerDealUnavailable && (0, Up.P)(op, null)
              }
            }(pp, gp, zp)
          })) : qp ? Tp(zp.pack.packageId, null) : Sp((0, Up.c)(gp), zp) && (0, ip.u)() && (0, ip.D)({
            amount: zp.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: zp.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  38495: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ep
    });
    gp(38502);
    var Zp = gp(1521),
      Tp = gp(6793),
      zp = gp(1962),
      Op = gp(1437),
      Dp = gp(1396),
      ap = gp.n(Dp),
      Bp = gp(1607),
      Ip = gp(1875),
      lp = gp(1847),
      bp = gp(2067),
      jp = gp(4861);

    function qp(pp, op) {
      return null === pp ? {
        name: op("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : Cp(pp)
    }

    function Cp(pp) {
      var op;
      return {
        name: null !== (op = bp.d[pp].displayName) && void 0 !== op ? op : pp,
        previewUrl: (0, jp.e)(pp)
      }
    }
    var ip = gp(64),
      Up = gp(4976),
      rp = gp(1655),
      dp = gp(4208),
      Vp = gp(4838),
      vp = gp(2707),
      Sp = gp(3170),
      Rp = gp(1954),
      Fp = gp(1620);

    function Ap(pp) {
      let {
        className: op,
        onBeforeOpen: gp
      } = pp;
      const {
        t: Tp
      } = (0, Zp.D)();
      return (0, vp.usePurchasesAllowed)() ? (0, Fp.jsxs)(Rp.m, {
        className: op,
        onClick: () => {
          null === gp || void 0 === gp || gp(), (0, Sp.l)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Fp.jsx)(Ip.e, {
          name: "gift"
        }), " ", Tp("store:sendGift")]
      }) : null
    }
    var yp = gp(38462);

    function sp(pp, op, gp) {
      let Zp = null;
      return null !== gp && (Zp = gp.unlocked[op] ? 0 : pp.superGems - gp.superGems), {
        pack: pp.pack,
        earnedBy: (0, Fp.jsx)(dp.b, {
          amount: pp.superGems
        }),
        toGo: Zp
      }
    }

    function Jp(pp, op) {
      (0, yp.i)((0, Fp.jsx)(Lp, {
        prize: pp,
        accruing: op
      }))
    }

    function Lp(pp) {
      let {
        prize: {
          pack: op,
          earnedBy: gp,
          toGo: Tp,
          topPlaces: zp
        },
        accruing: Op
      } = pp;
      const {
        t: Dp
      } = (0, Zp.D)(), Bp = qp(op, Dp), lp = (0, ip.useMemo)((() => null === op ? null : (0, Up.g)(op)), [op]), jp = function(pp, op, gp) {
        if (null === op) return null;
        if (0 === op) return pp("seasonPass:giftingUnlocked");
        return gp ? pp("seasonPass:giftingPreviewLocked", {
          superGems: op.toLocaleString()
        }) : pp("seasonPass:seasonOver")
      }(Dp, Tp, Op);
      return (0, Fp.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Fp.jsx)(rp.b, {
          children: Bp.name
        }), (0, Fp.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Fp.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: gp
          }), (0, Fp.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Fp.jsx)(Ip.e, {
              name: "gift"
            }), Dp("seasonPass:giftingTab")]
          })]
        }), (0, Fp.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== lp && (0, Fp.jsx)(yp.c, {
            outfit: lp
          }), null === lp && (0, Fp.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Fp.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Bp.previewUrl && (0, Fp.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Bp.previewUrl,
                alt: "",
                draggable: !1
              }), null === Bp.previewUrl && (0, Fp.jsx)(Ip.e, {
                name: "crown"
              })]
            })
          })]
        }), null === op && (0, Fp.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Dp("seasonPass:giftingUltraCharacterText")
        }), null !== op && void 0 !== zp && (0, Fp.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Fp.jsx)(Vp.c, {
            tier: bp.d[op].tier
          }), Dp("seasonPass:giftingTopPrizeText", {
            places: zp
          })]
        }), null !== jp && (0, Fp.jsxs)("div", {
          className: ap()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Tp
          }),
          children: [(0, Fp.jsx)(Ip.e, {
            name: 0 === Tp ? "check" : "lock"
          }), jp]
        }), 0 !== Tp && Op && (0, Fp.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Fp.jsx)(Ap, {
            onBeforeOpen: yp.g
          })
        })]
      })
    }
    var kp = gp(5153);

    function Mp(pp) {
      let {
        config: op,
        own: gp,
        accruing: Tp
      } = pp;
      const {
        t: zp
      } = (0, Zp.D)(), Op = (0, vp.usePurchasesAllowed)(), Dp = (0, kp.g)(Tp && Op);
      return (0, Fp.jsxs)(Bp.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Fp.jsxs)("div", {
          children: [(0, Fp.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Fp.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: zp("seasonPass:giftingExplainerTitle")
            }), (0, Fp.jsx)(lp.c, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Fp.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Fp.jsx)("li", {
                  children: zp("seasonPass:giftingUltraCharacterText")
                }), (0, Fp.jsx)("li", {
                  children: zp("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Fp.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: zp("seasonPass:giftingExplainerText")
          })]
        }), (0, Fp.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [op.tiers.map(((pp, op) => (0, Fp.jsx)(np, {
            prize: sp(pp, op, gp),
            accruing: Tp
          }, pp.pack))), (0, Fp.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), op.topPacks.map(((pp, op) => {
            let {
              pack: Zp,
              places: Op
            } = pp;
            return (0, Fp.jsx)(np, {
              prize: {
                pack: Zp,
                earnedBy: zp("seasonPass:giftingTopPlaces", {
                  places: Op
                }),
                toGo: null !== gp && void 0 !== gp && gp.topPacksOwned[op] ? 0 : null,
                topPlaces: Op
              },
              accruing: Tp
            }, Zp)
          })), (0, Fp.jsx)(np, {
            prize: {
              pack: null,
              earnedBy: zp("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: Tp
          })]
        }), Tp && (0, Fp.jsx)(Ap, {
          className: "SeasonGiftingExplainerCta"
        }), Dp && (0, Fp.jsx)(kp.c, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function np(pp) {
      let {
        prize: op,
        accruing: gp
      } = pp;
      const {
        t: Tp
      } = (0, Zp.D)(), zp = qp(op.pack, Tp);
      return (0, Fp.jsxs)("button", {
        type: "button",
        className: ap()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === op.pack
        }),
        onClick: () => {
          Jp(op, gp)
        },
        children: [(0, Fp.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== zp.previewUrl && (0, Fp.jsx)("img", {
            src: zp.previewUrl,
            alt: "",
            draggable: !1
          }), null === zp.previewUrl && (0, Fp.jsx)(Ip.e, {
            name: "crown"
          })]
        }), (0, Fp.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: zp.name
        }), (0, Fp.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: op.earnedBy
        })]
      })
    }
    gp(38507);
    var Xp = gp(6796),
      mp = gp(5004),
      Wp = gp(4782);

    function cp(pp) {
      var op, gp;
      let {
        leaderboard: zp,
        config: Dp,
        accruing: lp
      } = pp;
      const {
        t: bp
      } = (0, Zp.D)(), qp = (0, Tp.h)(zp), Cp = (0, jp.e)((0, Xp.d)(Dp).pack), {
        userContext: ip
      } = (0, Op.d)(), Up = (0, Xp.f)(Dp.tiers, zp.own.superGems, ip.playerHasRank("developer"), !0 === zp.totalsForAll) ? zp.own.superGems : null, rp = Dp.tiers.length, dp = void 0 !== zp.around && zp.around.length > 0 ? zp.around : null, Vp = null !== dp && dp[0].rank > (null !== (op = null === (gp = zp.entries.at(-1)) || void 0 === gp ? void 0 : gp.rank) && void 0 !== op ? op : 0) + 1;
      return (0, Fp.jsxs)(Bp.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Fp.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: bp("seasonPass:giftingLeaderboard")
        }), 0 === zp.entries.length && (0, Fp.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: bp("seasonPass:giftingEmpty")
        }), zp.entries.length > 0 && (0, Fp.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: zp.entries.map((pp => (0, Fp.jsx)(Gp, {
            entry: pp,
            totalsForAll: !0 === zp.totalsForAll,
            config: Dp,
            accruing: lp,
            topPackUrl: Cp,
            lastTier: rp
          }, pp.player.name)))
        }), null !== dp && (0, Fp.jsxs)("div", {
          className: ap()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === zp.totalsForAll
          }),
          children: [Vp && (0, Fp.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, Fp.jsx)(Ip.e, {
              name: "ellipsis"
            })
          }), (0, Fp.jsx)("ol", {
            className: ap()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Vp
            }),
            role: "list",
            children: dp.map((pp => (0, Fp.jsx)(Gp, {
              entry: pp,
              totalsForAll: !0 === zp.totalsForAll,
              config: Dp,
              accruing: lp,
              topPackUrl: Cp,
              lastTier: rp
            }, pp.player.name)))
          })]
        }), null === dp && null !== qp && (0, Fp.jsxs)("div", {
          className: ap()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === zp.totalsForAll
          }),
          children: ["number" === typeof qp && (0, Fp.jsxs)(Fp.Fragment, {
            children: [(0, Fp.jsx)("span", {
              className: "SeasonGiftingRank",
              children: qp.toLocaleString()
            }), (0, Fp.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: bp("seasonPass:giftingYou")
            })]
          }), "unnumbered" === qp && (0, Fp.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: bp("seasonPass:giftingYou")
          }), "unranked" === qp && (0, Fp.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: bp("seasonPass:giftingNotRanked", {
              places: mp.d.toLocaleString()
            })
          }), (0, Fp.jsx)(Hp, {
            superGems: Up,
            lastTier: rp
          })]
        })]
      })
    }

    function Gp(pp) {
      let {
        entry: op,
        totalsForAll: gp,
        config: Tp,
        accruing: zp,
        topPackUrl: Op,
        lastTier: Dp
      } = pp;
      const {
        t: Bp
      } = (0, Zp.D)();
      return (0, Fp.jsxs)("li", {
        className: ap()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: op.isOwn,
          SeasonGiftingRowTop: null !== op.topPlace
        }),
        children: [(0, Fp.jsx)("span", {
          className: "SeasonGiftingRank",
          children: op.rank.toLocaleString()
        }), (0, Fp.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Fp.jsx)(Wp.g, {
            playerSocialPreview: {
              ...op.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), gp && (0, Fp.jsx)(Pp, {
          topPlace: op.topPlace,
          config: Tp,
          accruing: zp
        }), !gp && (0, Fp.jsxs)(Fp.Fragment, {
          children: [1 === op.topPlace && (0, Fp.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Bp("seasonPass:giftingWinsCharacter"),
            "aria-label": Bp("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, Fp.jsx)(Ip.e, {
              name: "crown"
            })
          }), null !== op.topPlace && null !== Op && (0, Fp.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: Op,
            alt: Bp("seasonPass:giftingWinsCape"),
            title: Bp("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, Fp.jsx)(Hp, {
          superGems: op.superGems,
          lastTier: Dp
        })]
      })
    }
    const wp = {
      seasonGifting1GiftBot: "robot"
    };

    function Pp(pp) {
      let {
        topPlace: op,
        config: gp,
        accruing: Tp
      } = pp;
      const {
        t: zp
      } = (0, Zp.D)(), Dp = (0, Op.d)().userContext.getOwnedCosmeticPacks();
      if (null === op) return null;
      const Bp = [];
      1 === op && Bp.push({
        key: "ultra",
        name: zp("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: zp("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const lp = [...gp.topPacks].sort(((pp, op) => pp.places - op.places));
      for (const {
          pack: Zp,
          places: Op
        }
        of lp)
        if (op <= Op) {
          var bp;
          const pp = Cp(Zp);
          Bp.push({
            key: Zp,
            name: pp.name,
            previewUrl: pp.previewUrl,
            icon: null !== (bp = wp[Zp]) && void 0 !== bp ? bp : null,
            prize: {
              pack: Zp,
              earnedBy: zp("seasonPass:giftingTopPlaces", {
                places: Op
              }),
              toGo: Dp.includes(Zp) ? 0 : null,
              topPlaces: Op
            }
          })
        } return (0, Fp.jsx)(Fp.Fragment, {
        children: Bp.map((pp => {
          let {
            key: op,
            name: gp,
            previewUrl: Zp,
            icon: zp,
            prize: Op
          } = pp;
          return (0, Fp.jsxs)("button", {
            type: "button",
            className: ap()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === zp
            }),
            title: gp,
            "aria-label": gp,
            onClick: () => {
              Jp(Op, Tp)
            },
            children: [null !== zp && (0, Fp.jsx)(Ip.e, {
              name: zp
            }), null === zp && null !== Zp && (0, Fp.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Zp,
              alt: "",
              draggable: !1
            })]
          }, op)
        }))
      })
    }

    function Hp(pp) {
      let {
        superGems: op,
        lastTier: gp
      } = pp;
      const {
        t: Tp
      } = (0, Zp.D)();
      return null === op ? (0, Fp.jsx)(lp.c, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: Tp("seasonPass:giftingTotalsHidden", {
          tier: gp
        })
      }) : (0, Fp.jsx)(dp.b, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: op
      })
    }

    function Yp(pp) {
      var op, gp;
      let {
        config: zp,
        own: Op,
        accruing: Dp
      } = pp;
      const {
        t: lp
      } = (0, Zp.D)(), bp = null !== (op = null === Op || void 0 === Op ? void 0 : Op.superGems) && void 0 !== op ? op : 0, jp = null !== (gp = null === Op || void 0 === Op ? void 0 : Op.unlocked) && void 0 !== gp ? gp : [], qp = zp.tiers[zp.tiers.length - 1], Up = null !== Op && jp.every(Boolean), rp = Math.min((0, Xp.c)(zp.tiers, bp), zp.tiers.length - 1);
      return (0, Fp.jsxs)(Bp.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Fp.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Fp.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: lp("seasonPass:giftingYourGifts")
          }), Up && Dp && (0, Fp.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: lp("seasonPass:giftingAllUnlocked")
          }), !Dp && (0, Fp.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: lp("seasonPass:seasonOver")
          })]
        }), null !== Op && (0, Fp.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": lp("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": qp.superGems,
          "aria-valuenow": Math.min(bp, qp.superGems),
          "aria-valuetext": lp("seasonPass:giftingTotalA11y", {
            superGems: bp.toLocaleString()
          })
        }), (0, Fp.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: zp.tiers.map(((pp, op) => {
            const gp = Cp(pp.pack),
              Zp = (0, Tp.d)(zp.tiers, op, bp);
            return (0, Fp.jsxs)(ip.Fragment, {
              children: [(0, Fp.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Fp.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Zp + "%"
                  }
                }), null !== Op && op === rp && (0, Fp.jsx)(Bp.b, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Zp
                  },
                  children: (0, Fp.jsx)(dp.b, {
                    amount: bp
                  })
                })]
              }), (0, Fp.jsxs)("button", {
                type: "button",
                className: ap()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: jp[op]
                }),
                onClick: () => {
                  Jp(sp(pp, op, Op), Dp)
                },
                children: [(0, Fp.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Fp.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: lp("seasonPass:previewTier", {
                      tier: op + 1
                    })
                  }), null !== gp.previewUrl && (0, Fp.jsx)("img", {
                    src: gp.previewUrl,
                    alt: "",
                    draggable: !1
                  }), jp[op] && (0, Fp.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: lp("seasonPass:giftingUnlocked"),
                    children: (0, Fp.jsx)(Ip.e, {
                      name: "check"
                    })
                  })]
                }), (0, Fp.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: gp.name
                }), (0, Fp.jsx)(dp.b, {
                  className: "SeasonGiftingRoadAmount",
                  amount: pp.superGems
                })]
              })]
            }, pp.pack)
          }))
        })]
      })
    }
    var xp = gp(38516),
      Qp = gp(6799);

    function Ep(pp) {
      let {
        seasonId: op,
        config: gp,
        accruing: Dp
      } = pp;
      const {
        t: ap
      } = (0, Zp.D)(), {
        state: Bp,
        retry: Ip
      } = (0, Qp.b)(op, !0), lp = (0, Op.d)().userContext.getOwnedCosmeticPacks(), bp = "loaded" === Bp.status ? {
        superGems: Bp.leaderboard.own.superGems,
        unlocked: (0, Tp.k)(gp.tiers, Bp.leaderboard.own.superGems, lp),
        topPacksOwned: gp.topPacks.map((pp => {
          let {
            pack: op
          } = pp;
          return lp.includes(op)
        }))
      } : null;
      return (0, Fp.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Fp.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Bp.status && (0, Fp.jsxs)(Fp.Fragment, {
            children: [(0, Fp.jsx)(Yp, {
              config: gp,
              own: null,
              accruing: Dp
            }), (0, Fp.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Fp.jsx)(zp.d, {})
            })]
          }), "error" === Bp.status && (0, Fp.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Fp.jsx)(xp.d, {
              message: ap("seasonPass:errorLoadGifting"),
              onRetry: Ip
            })
          }), "loaded" === Bp.status && null !== bp && (0, Fp.jsxs)(Fp.Fragment, {
            children: [(0, Fp.jsx)(Yp, {
              config: gp,
              own: bp,
              accruing: Dp
            }), (0, Fp.jsx)(cp, {
              leaderboard: Bp.leaderboard,
              config: gp,
              accruing: Dp
            })]
          })]
        }), (0, Fp.jsx)(Mp, {
          config: gp,
          own: bp,
          accruing: Dp
        })]
      })
    }
  },
  38451: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(1521),
      Tp = gp(5181),
      zp = gp(1954),
      Op = gp(1620);

    function Dp(pp) {
      let {
        count: op,
        claiming: gp
      } = pp;
      const {
        t: Dp
      } = (0, Zp.D)();
      return 0 === op ? null : (0, Op.jsx)(zp.m, {
        className: "SeasonPassClaimAllButton",
        loading: gp,
        onClick: () => {
          Tp.b.claimAll().catch((pp => {
            console.error("Failed to claim all season pass rewards", pp)
          }))
        },
        children: Dp("seasonPass:claimAll", {
          count: op
        })
      })
    }
  },
  38516: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(1521),
      Tp = gp(1954),
      zp = gp(1620);

    function Op(pp) {
      let {
        message: op,
        onRetry: gp
      } = pp;
      const {
        t: Op
      } = (0, Zp.D)();
      return (0, zp.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, zp.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: op
        }), (0, zp.jsx)(Tp.d, {
          className: "SeasonPassScreenRetry",
          onClick: gp,
          children: Op("seasonPass:retry")
        })]
      })
    }
  },
  38492: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        left: 1,
        right: 1
      },
      Tp = {
        left: 0,
        right: 0
      };

    function zp(pp, op, gp, zp, Op) {
      const Dp = Math.max(0, Math.min(1, Op));
      if (pp < op) return Zp;
      const ap = zp && op < gp;
      return pp === op ? ap ? {
        left: 1,
        right: Math.min(1, 2 * Dp)
      } : Zp : ap && pp === op + 1 ? {
        left: 0 === op ? Dp : Math.max(0, 2 * Dp - 1),
        right: 0
      } : Tp
    }
  },
  37961: (pp, op, gp) => {
    gp.d(op, {
      b: () => Ip,
      f: () => Bp
    });
    var Zp = gp(432),
      Tp = gp(37930),
      zp = gp(1521),
      Op = gp(4372),
      Dp = gp(1620);
    const ap = {
      appStore: {
        name: Tp.p.appStore,
        ...Zp.Zb.appStore
      },
      googlePlay: {
        name: Tp.p.googlePlay,
        ...Zp.Zb.googlePlay
      },
      discord: {
        name: Tp.p.discord,
        ...Zp.Zb.discord
      }
    };

    function Bp(pp) {
      let {
        warning: op,
        subscriptions: gp
      } = pp;
      const {
        t: Zp
      } = (0, zp.D)();
      return null !== gp && 0 === gp.length ? (0, Dp.jsx)(Dp.Fragment, {
        children: Zp(op)
      }) : (0, Dp.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Zp(op), null === gp && (0, Dp.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Zp("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== gp && (0, Dp.jsxs)(Dp.Fragment, {
          children: [(0, Dp.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: Zp("auth:deleteAccountStoreSubscriptions")
          }), (0, Dp.jsx)(Op.e, {
            className: "DeleteAccountSubtitleLinks",
            links: gp.map((pp => {
              let {
                store: op,
                managementUrl: gp
              } = pp;
              return {
                ...ap[op],
                url: gp
              }
            }))
          })]
        })]
      })
    }

    function Ip(pp) {
      let {
        deletion: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, zp.D)(), Tp = pp => null === pp ? "" : (0, zp.f)(Zp.code, op.message, pp, {
        dateStyle: "medium"
      });
      return (0, Dp.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [gp(op.message, {
          date: Tp(op.erasesAt),
          until: Tp(op.keptUntil),
          reviewDate: Tp(op.reviewAt)
        }), (0, Dp.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: gp("auth:accountDeletionFooter")
        })]
      })
    }
  },
  38024: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp
    });
    var Zp = gp(64),
      Tp = gp(18),
      zp = gp(1198),
      Op = gp(1521),
      Dp = gp(1212),
      ap = gp(1205);
    var Bp = gp(9338),
      Ip = gp(1620);

    function lp() {
      const {
        t: pp
      } = (0, Op.D)(), {
        clientEscMenuOptions: op
      } = (0, Tp.m)(["clientEscMenuOptions"]), gp = (0, ap.p)(zp.m), lp = (0, Zp.useRef)({
        landscape: !1,
        portrait: !1
      });
      lp.current.landscape ||= (0, Dp.d)(), lp.current.portrait ||= (0, Dp.e)();
      const bp = function(pp, op, gp) {
        return pp ? op ? ["portrait", "landscape"] : ["portrait"] : gp ? ["landscape", "portrait"] : ["landscape"]
      }(gp, lp.current.landscape, lp.current.portrait);
      return (0, Ip.jsx)(Ip.Fragment, {
        children: bp.map((gp => {
          const Zp = function(pp) {
              return "portrait" === pp ? "cameraFOVPortrait" : "cameraFOV"
            }(gp),
            Op = "portrait" === gp || bp.length > 1,
            Dp = pp("portrait" === gp ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Ip.jsx)(Bp.i, {
            name: Op ? `${pp("settingsMenu:fieldOfView")} (${Dp})` : pp("settingsMenu:fieldOfView"),
            min: zp.j,
            max: zp.f,
            step: 1,
            initValue: op[Zp],
            onChange: pp => {
              Tp.b.setClientEscMenuOptions("cameraFOVPortrait" === Zp ? {
                cameraFOVPortrait: pp
              } : {
                cameraFOV: pp
              })
            }
          }, gp)
        }))
      })
    }
  },
  38041: (pp, op, gp) => {
    gp.d(op, {
      e: () => jp
    });
    var Zp = gp(64),
      Tp = gp(18),
      zp = gp(106),
      Op = gp(6613),
      Dp = gp(1521),
      ap = gp(38046),
      Bp = gp(1954),
      Ip = gp(1946),
      lp = gp(9338),
      bp = gp(1620);

    function jp() {
      var pp;
      const {
        t: op
      } = (0, Dp.D)(), {
        clientEscMenuOptions: gp
      } = (0, Tp.m)(["clientEscMenuOptions"]), [zp, Bp] = (0, Zp.useState)(!1), [jp, Cp] = (0, Zp.useState)(!1), ip = () => {
        Bp((0, ap.t)()), Cp((0, Op.e)("pixelScale"))
      };
      (0, Zp.useEffect)((() => (ip(), (0, ap.C)(ip))), []), (0, Ip.f)("appManagerUpdated|clientEscMenuOptions", ip);
      const Up = gp.pixelSmoothing && (jp || zp) ? (0, bp.jsx)(qp, {
        on: !jp
      }) : null;
      return (0, bp.jsx)(lp.i, {
        name: op("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (pp = gp.pixelScale) && void 0 !== pp ? pp : 1,
        onChange: pp => {
          const op = pp !== Tp.b.get("clientEscMenuOptions").pixelScale || (0, ap.r)();
          op && (0, Op.g)("pixelScale"), Tp.b.setClientEscMenuOptions({
            pixelScale: pp
          }), op && (0, ap.h)()
        },
        circleInfoText: op("settingsMenu:pixelScaleInfo"),
        note: zp ? op("settingsMenu:pixelScaleLowered") : void 0,
        format: pp => `${pp}x`,
        labelAction: Up
      })
    }

    function qp(pp) {
      let {
        on: op
      } = pp;
      const {
        t: gp
      } = (0, Dp.D)();
      return (0, bp.jsx)(Bp.Y, {
        ariaLabel: gp("settingsMenu:pixelScaleAutoLabel"),
        active: op,
        pressed: op,
        onClick: () => {
          op ? (0, Op.g)("pixelScale") : ((0, Op.d)("pixelScale"), Tp.b.setClientEscMenuOptions({
            pixelScale: (0, zp.getDeviceDefaultPixelScale)()
          })), (0, ap.h)()
        },
        children: gp("settingsMenu:pixelScaleAuto")
      })
    }
  },
  38012: (pp, op, gp) => {
    gp.d(op, {
      d: () => jp
    });
    var Zp = gp(64),
      Tp = gp(1521),
      zp = gp(18),
      Op = gp(1946),
      Dp = gp(3136),
      ap = gp(3123),
      Bp = gp(2958),
      Ip = gp(1954),
      lp = gp(1620);
    const bp = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function jp() {
      const {
        t: pp
      } = (0, Tp.D)(), op = (0, Bp.d)(), {
        mobilePushNotificationsCanAsk: gp
      } = (0, zp.m)(["mobilePushNotificationsCanAsk"]), [jp, qp] = (0, Zp.useState)(null), [Cp, ip] = (0, Zp.useState)(!1), [Up, rp] = (0, Zp.useState)(null), [dp, Vp] = (0, Zp.useState)(!1), vp = (0, Zp.useCallback)((() => {
        (0, Dp.d)().then((pp => {
          op.current && (qp(pp), ip(!1))
        })).catch((pp => {
          console.error("Failed to load push notification targets:", pp), op.current && ip(!0)
        }))
      }), [op]), Sp = (0, Zp.useCallback)((() => {
        (0, ap.f)().then((pp => {
          op.current && rp((() => pp))
        }))
      }), [op]);
      (0, Zp.useEffect)((() => {
        vp()
      }), [vp]), (0, Zp.useEffect)((() => {
        Sp()
      }), [Sp, gp]), (0, Op.f)(Dp.i, vp);
      const Rp = null === jp ? [] : Object.keys(bp).filter((pp => jp[pp] > 0));
      return (0, lp.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, lp.jsx)("div", {
          className: "SliderText",
          children: pp("notificationSettings:pushNotifications")
        }), null === jp && Cp && (0, lp.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: pp("notificationSettings:pushTargetsLoadFailed")
        }), null !== jp && 0 === Rp.length && (0, lp.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: pp("notificationSettings:pushTargetsNone")
        }), Rp.length > 0 && (0, lp.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Rp.map((op => {
            var gp;
            return (0, lp.jsx)("li", {
              children: pp(bp[op], {
                count: null !== (gp = null === jp || void 0 === jp ? void 0 : jp[op]) && void 0 !== gp ? gp : 0
              })
            }, op)
          }))
        }), null !== Up && (0, lp.jsx)(Ip.d, {
          className: "PushNotificationSettingsButton",
          loading: dp,
          onClick: () => {
            Vp(!0), Up().catch((pp => {
              console.error("Failed to turn on push notifications:", pp)
            })).finally((() => {
              op.current && (Vp(!1), Sp())
            }))
          },
          children: pp("notificationSettings:pushTurnOn")
        })]
      })
    }
  },
  37953: (pp, op, gp) => {
    gp.d(op, {
      d: () => lp
    });
    var Zp = gp(64),
      Tp = gp(2707),
      zp = gp(1521),
      Op = gp(5069),
      Dp = gp(5131),
      ap = gp(4149),
      Bp = gp(1954),
      Ip = gp(1620);

    function lp(pp) {
      let {
        subscribable: op,
        days: gp,
        price: lp,
        buying: bp,
        onBuyDays: jp
      } = pp;
      const {
        t: qp
      } = (0, zp.D)(), [Cp, ip] = (0, Zp.useState)(Tp.subscriptionsSold), Up = (0, Op.f)(op && Cp);
      return (0, Ip.jsxs)(Ip.Fragment, {
        children: [op && (0, Ip.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, Ip.jsx)(Dp.c, {
            onOfferedChange: ip,
            source: "accountSettings"
          })
        }), Up && (0, Ip.jsx)(Op.d, {
          days: gp,
          price: lp,
          disabled: bp,
          onClick: jp
        }), !Up && (0, Ip.jsxs)(Bp.m, {
          className: "AccountSettingsHyperRankProlong",
          loading: bp,
          onClick: jp,
          children: [(0, Ip.jsx)(ap.h, {}), qp("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: gp,
            price: lp
          })]
        })]
      })
    }
  },
  38147: (pp, op, gp) => {
    gp.d(op, {
      b: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1954),
      Dp = gp(38151),
      ap = gp(2611),
      Bp = gp(2670),
      Ip = gp(6370),
      lp = gp(18),
      bp = gp(1401),
      jp = gp(2561),
      qp = gp(9338),
      Cp = gp(4239),
      ip = gp(38154),
      Up = gp(11990),
      rp = gp(1167),
      dp = gp(1620);
    const Vp = (0, Zp.memo)((function() {
      const {
        clientEscMenuOptions: pp
      } = (0, lp.m)(["clientEscMenuOptions"]), {
        recording: op,
        clipping: gp,
        hasClipBuffer: Tp
      } = (0, Bp.i)("replayRecorder"), Vp = (0, Bp.h)("connectedGame", (pp => pp.replay)), vp = (0, Ip.o)(), Sp = !1 === (0, Cp.h)("canRecordReplays"), Rp = !(0, ip.i)();
      (0, Zp.useEffect)((() => {
        ap.gameBridge.send("setRecorderPrefs", {
          clipping: pp.enableClipping,
          clipSeconds: pp.clipDurationSeconds
        })
      }), [pp.enableClipping, pp.clipDurationSeconds]);
      const Fp = vp || Vp,
        Ap = !Fp && !Sp && !Rp,
        yp = op || Ap,
        sp = Ap,
        Jp = sp && gp && !op;

      function Lp() {
        yp && ap.gameBridge.send("toggleRecording", null)
      }
      return (0, dp.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dp.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: op ? (0, dp.jsxs)(dp.Fragment, {
              children: [(0, dp.jsxs)(Op.T, {
                className: "ReplayViewerCategoryButton",
                onClick: Lp,
                disabled: !yp,
                children: [(0, dp.jsx)("span", {
                  children: "Stop Recording"
                }), (0, dp.jsx)(jp.c, {
                  noaAction: "recordGame"
                })]
              }), (0, dp.jsx)(Dp.d, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, dp.jsxs)(Op.d, {
              className: "ReplayViewerCategoryButton",
              onClick: Lp,
              disabled: !yp,
              children: [(0, dp.jsx)("span", {
                children: "Start Recording"
              }), (0, dp.jsx)(jp.c, {
                noaAction: "recordGame"
              })]
            })
          }), Rp && (0, dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: Up.c.appCantSave.text
          }), Sp && !Rp && (0, dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Fp && !op && !Rp && (0, dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, dp.jsx)(qp.d, {
            label: "Enable clipping",
            checked: pp.enableClipping,
            disabled: !sp,
            onClick: function(pp) {
              sp && lp.b.setClientEscMenuOptions({
                enableClipping: pp
              })
            },
            className: zp()({
              SettingBoxDisabled: !sp
            })
          }), (0, dp.jsx)(qp.i, {
            name: "Clip duration (seconds)",
            min: rp.l,
            max: rp.i,
            step: rp.d,
            initValue: pp.clipDurationSeconds,
            onChange: function(pp) {
              lp.b.setClientEscMenuOptions({
                clipDurationSeconds: pp
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !sp || !pp.enableClipping
          })]
        }), (0, dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dp.jsxs)(Op.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Jp && ap.gameBridge.send("saveClip", null)
            },
            disabled: !Jp,
            children: [(0, dp.jsx)("span", {
              children: "Record clip"
            }), (0, dp.jsx)(jp.c, {
              noaAction: "recordClip"
            })]
          }), pp.enableClipping && !Tp && sp && !op && (0, dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), op && (0, dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dp.jsxs)(Op.d, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, Ip.k)(!0), bp.b.close()
            },
            disabled: vp,
            children: [(0, dp.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, dp.jsx)(jp.c, {
              noaAction: "replayViewerOpen"
            })]
          }), vp && (0, dp.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, dp.jsxs)("div", {
          className: "SettingBox",
          children: [(0, dp.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, dp.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }))
  },
  37802: (pp, op, gp) => {
    gp.d(op, {
      d: () => Up,
      g: () => jp,
      h: () => ip,
      i: () => Cp,
      j: () => rp
    });
    var Zp = gp(2550),
      Tp = gp(37808),
      zp = gp(776),
      Op = gp(18),
      Dp = gp(2611),
      ap = gp(6611),
      Bp = gp(33),
      Ip = gp(6506);
    const lp = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function bp(pp) {
      return lp.has(pp) ? Dp.gameBridge.lookup("jR", null) : null
    }

    function jp(pp) {
      if (!(0, zp.G)(Op.b.get("clientEscMenuOptions")[pp])) return Op.b.get("clientEscMenuOptions")[pp];
      const op = bp(pp);
      return null !== op ? op[lp.get(pp)] : Bp.j.getItem(pp)
    }

    function qp(pp, op, gp) {
      return null !== gp && pp >= op && gp > pp
    }

    function Cp(pp) {
      let op, gp = null;
      const Op = {
        own(Op) {
          const Dp = function(pp, op) {
            if ((0, zp.G)(Bp.j.getItem(pp))) return null;
            const gp = "vertical" === lp.get(pp) ? 1 : 0;
            return (0, Zp.c)((0, ap.f)()[gp], op[gp], (0, Tp.b)(op)[gp])
          }(pp, Op);
          return void 0 !== op && Dp === op || (gp = Dp), gp
        },
        toSave(pp, gp, Zp) {
          const Tp = Op.own(Zp);
          return op = qp(pp, gp, Tp) ? Tp : pp, op
        }
      };
      return Op
    }

    function ip(pp, op, gp) {
      return Zp => {
        const Tp = op.own(gp);
        return qp(Zp, pp, Tp) ? `\u2066${`${Tp}\xa0\u2192\xa0${Zp}`}\u2069` : String(Zp)
      }
    }

    function Up(pp, op) {
      return !0 === pp.showFog && pp.fogChunkDistance > op
    }

    function rp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : op;
      if ("useTouchControls" === pp) return void(0, Ip.b)(op);
      pp in Op.b.get("clientEscMenuOptions") && Op.b.setClientEscMenuOptions({
        [pp]: op
      });
      const Zp = bp(pp);
      null !== Zp && Dp.gameBridge.send("setChunkAddDistance", {
        ...Zp,
        [lp.get(pp)]: op
      }), Bp.j.setItem(pp, gp)
    }
  },
  38027: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(38036);

    function Tp(pp, op, gp, Tp, zp, Op) {
      return Op ? {
        translationKey: "ios27WebGpuPause:graphicsLabel",
        checked: !1,
        disabled: !0
      } : (0, Zp.e)(gp, Tp) && !0 === op ? {
        translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
        checked: !0,
        disabled: !0
      } : {
        translationKey: !1 !== op ? "settingsMenu:newWebGpu" : zp ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
        checked: pp && !1 !== op,
        disabled: !0 !== op
      }
    }
  },
  38207: (pp, op, gp) => {
    gp.d(op, {
      d: () => LZ
    });
    var Zp = gp(1607),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1401),
      Dp = gp(1954),
      ap = gp(432),
      Bp = gp(5319),
      Ip = gp(106),
      lp = gp(11718),
      bp = gp(2611),
      jp = gp(2670),
      qp = gp(38214),
      Cp = gp(441),
      ip = gp(38231),
      Up = gp(1803),
      rp = gp(6177),
      dp = gp(776),
      Vp = gp(1875),
      vp = gp(2759),
      Sp = gp(7537),
      Rp = gp(1620);

    function Fp(pp) {
      let {
        item: op,
        size: gp
      } = pp;
      const {
        image: Zp,
        schematicId: Tp,
        imageColour: zp
      } = op;
      if (Tp) return (0, Rp.jsx)("div", {
        className: "ShopSchematic",
        style: gp && {
          width: `${gp.width}rem`,
          height: `${gp.height}rem`
        },
        children: (0, Rp.jsx)(Sp.e, {
          game: {
            schematicId: Tp
          }
        })
      });
      var Op, Dp, ap;
      if ((0, vp.e)(Zp)) return gp ? (0, Rp.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${gp.width}rem`,
          height: "0",
          minHeight: `${gp.height}rem`
        },
        children: (0, Rp.jsx)(vp.b, {
          itemName: Zp,
          amount: null !== (Op = op.amount) && void 0 !== Op ? Op : 0,
          amountFontSize: gp.height / 4 + "rem",
          enchantmentTier: null === (Dp = op.enchant) || void 0 === Dp ? void 0 : Dp.tier
        })
      }) : (0, Rp.jsx)(vp.b, {
        itemName: Zp,
        amount: 0,
        enchantmentTier: null === (ap = op.enchant) || void 0 === ap ? void 0 : ap.tier
      });
      const Bp = Zp.slice(-4);
      return ".jpg" === Bp || ".png" === Bp ? (0, Rp.jsx)(Ap, {
        image: Zp,
        width: null === gp || void 0 === gp ? void 0 : gp.width
      }) : (0, Rp.jsx)(Vp.e, {
        name: Zp,
        className: "SelectedItemImage",
        style: {
          color: zp
        }
      })
    }

    function Ap(pp) {
      let {
        image: op,
        width: gp
      } = pp;
      const {
        gameNameWithVariation: Zp
      } = (0, jp.i)("connectedGame"), Tp = op.endsWith(".jpg");
      return (0, Rp.jsx)("img", {
        className: zp()({
          ShopPixelImage: !Tp
        }),
        style: void 0 === gp ? void 0 : {
          width: `${Tp?1.6*gp:gp}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Cp.Ob)(Zp)}/${op}`,
        alt: op,
        draggable: !1
      })
    }
    var yp = gp(20),
      sp = gp(1946),
      Jp = gp(4239),
      Lp = gp(2823),
      kp = gp(37878),
      Mp = gp(2552),
      np = gp(38237),
      Xp = gp(2279),
      mp = gp(64),
      Wp = gp(1521),
      cp = gp(1591),
      Gp = gp(421),
      wp = gp(2255),
      Pp = gp(11819),
      Hp = gp(4253),
      Yp = gp(4260),
      xp = gp(38244);
    const Qp = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function Ep(pp) {
      for (const {
          threshold: op,
          suffix: gp
        }
        of Qp)
        if (pp >= op) {
          const Zp = pp / op;
          return Zp >= 100 ? `${Math.floor(Zp)}${gp}` : Zp >= 10 ? `${Zp.toFixed(1).replace(/\.0$/,"")}${gp}` : `${Zp.toFixed(2).replace(/\.?0+$/,"")}${gp}`
        } return String(pp)
    }
    var hp = gp(1962),
      tp = gp(4904);
    const ep = {
        normal: "0.8em",
        big: "1em"
      },
      fp = (0, mp.memo)((function(pp) {
        let {
          item: op,
          amount: gp = 0,
          size: Zp = "normal",
          tier: Tp = null
        } = pp;
        return (0, Rp.jsx)("div", {
          className: zp()("SmpSlot", `SmpSlot-${Zp}`),
          children: op && (0, Rp.jsx)(vp.b, {
            itemName: op,
            amount: gp > 1 ? gp : 0,
            amountFontSize: ep[Zp],
            enchantmentTier: Tp
          })
        })
      }));

    function Kp(pp) {
      let {
        enchant: op
      } = pp;
      const gp = op ? (0, qp.p)(op.enchantments) : [];
      return 0 === gp.length ? null : (0, Rp.jsx)("small", {
        className: "SmpEnchantments",
        children: gp.map((pp => {
          let [gp, Zp] = pp;
          return (0, Rp.jsxs)("span", {
            children: [(0, Rp.jsx)(Mp.d, {
              text: [{
                icon: (0, qp.h)(gp, null === op || void 0 === op ? void 0 : op.enchantmentData)
              }]
            }), (0, qp.l)(gp, Zp)]
          }, gp)
        }))
      })
    }

    function Np(pp) {
      let {
        amount: op,
        exact: gp = !1,
        className: Zp
      } = pp;
      return (0, Rp.jsxs)("span", {
        className: zp()("SmpGold", Zp),
        children: [(0, Rp.jsx)("span", {
          className: "SmpCoin",
          children: (0, Rp.jsx)(vp.b, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), gp ? op.toLocaleString("en-US") : Ep(op)]
      })
    }

    function po(pp) {
      let {
        count: op = 5,
        grid: gp = !1
      } = pp;
      return (0, Rp.jsx)("div", {
        className: gp ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: op
        }, ((pp, op) => (0, Rp.jsxs)("div", {
          className: zp()(gp ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Rp.jsx)("div", {
            className: zp()("SmpSlot", gp ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Rp.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Rp.jsx)("b", {}), (0, Rp.jsx)("small", {})]
          }), (0, Rp.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, op)))
      })
    }

    function oo(pp) {
      let {
        title: op,
        children: gp
      } = pp;
      return (0, Rp.jsxs)(Zp.b, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, Rp.jsx)("b", {
          children: op
        }), gp && (0, Rp.jsx)("small", {
          children: gp
        })]
      })
    }

    function go(pp) {
      let {
        entry: op
      } = pp;
      return (0, Rp.jsx)(oo, {
        title: (0, Rp.jsx)(Mp.d, {
          text: op.item.customTitle
        }),
        children: (0, Rp.jsx)(Mp.d, {
          text: op.item.description
        })
      })
    }

    function Zo(pp) {
      return (0, Rp.jsx)(tp.d, {
        ...pp,
        className: zp()("SmpChoice", pp.className),
        reselectable: !0
      })
    }

    function To() {
      return (0, Rp.jsx)("span", {
        className: "SmpLoader",
        children: (0, Rp.jsx)(hp.d, {})
      })
    }

    function zo(pp) {
      let {
        value: op,
        onChange: gp,
        min: Zp = 1,
        max: Tp,
        step: zp = 1,
        label: Op
      } = pp;
      const Dp = (0, mp.useRef)(null),
        ap = (0, mp.useRef)(op);
      ap.current = op;
      const [Bp, Ip] = (0, mp.useState)(null), lp = pp => Math.max(Zp, Math.min(Tp, Math.floor(pp))), bp = pp => {
        const op = ap.current,
          Zp = "function" === typeof zp ? zp(op, pp) : zp,
          Tp = lp(op + Zp * pp);
        ap.current = Tp, gp(Tp)
      };
      (0, mp.useEffect)((() => {
        if (null === Bp) return;
        let pp;
        const op = () => {
            Ip(null)
          },
          gp = setTimeout((() => {
            pp = setInterval((() => {
              bp(Bp);
              const pp = ap.current;
              (Bp > 0 ? pp >= Tp : pp <= Zp) && op()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", op), window.addEventListener("pointercancel", op), window.addEventListener("blur", op), () => {
          clearTimeout(gp), clearInterval(pp), window.removeEventListener("pointerup", op), window.removeEventListener("pointercancel", op), window.removeEventListener("blur", op)
        }
      }), [Bp]), (0, mp.useEffect)((() => {
        const pp = Dp.current;
        pp && document.activeElement !== pp && pp.value !== String(op) && (pp.value = String(op))
      }), [op]), (0, mp.useEffect)((() => {
        const pp = Dp.current;
        if (!pp) return;
        const op = () => {
          pp.value = String(ap.current)
        };
        return pp.addEventListener("blur", op), () => {
          pp.removeEventListener("blur", op)
        }
      }), []);
      const jp = pp => (0, Rp.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${pp>0?"More":"Less"} ${Op}`,
        disabled: pp > 0 ? op >= Tp : op <= Zp,
        onPointerDown: op => {
          0 === op.button && (bp(pp), Ip(pp))
        },
        onKeyDown: op => {
          "Enter" !== op.key && " " !== op.key || bp(pp)
        },
        onContextMenu: pp => {
          pp.preventDefault()
        },
        children: pp > 0 ? "+" : "\u2212"
      });
      return (0, Rp.jsxs)("div", {
        className: "SmpStepper",
        children: [jp(-1), (0, Rp.jsx)(Xp.b, {
          className: "SmpStepperInput",
          domRef: Dp,
          defaultValue: String(op),
          ariaLabel: Op,
          type: "text",
          blurOnEnter: !0,
          onValueChange: pp => {
            const op = pp.replace(/[^\d]/g, "");
            Dp.current && op !== pp && (Dp.current.value = op), "" !== op && gp(lp(Number(op)))
          }
        }), jp(1)]
      })
    }

    function Oo(pp) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, pp))) - 1))
    }
    var Do = gp(38252),
      ao = gp(812);
    const Bo = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    ao.r, Cp.Mc.length;
    new Map;
    var Io = gp(6047);

    function bo(pp, op) {
      var gp;
      return op && (null === (gp = pp[op]) || void 0 === gp ? void 0 : gp.smp) || null
    }

    function jo(pp, op) {
      const gp = [];
      for (const Tp of (0, xp.o)(pp)) {
        var Zp;
        const zp = pp[Tp];
        (null === (Zp = zp.smp) || void 0 === Zp ? void 0 : Zp.kind) === op && gp.push({
          key: Tp,
          item: zp,
          meta: zp.smp
        })
      }
      return gp
    }

    function qo(pp, op) {
      var gp;
      return null !== (gp = jo(pp, op)[0]) && void 0 !== gp ? gp : null
    }
    const Co = "50% 0% 50% 0%",
      io = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function Uo(pp) {
      const op = pp - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: gp,
          suffix: Zp
        }
        of io)
        if (op >= gp) return `${Math.floor(op/gp)}${Zp}`;
      return "<1s"
    }

    function ro(pp) {
      const op = pp.map(lp.d),
        gp = [];
      return op.forEach(((pp, Zp) => {
        const Tp = function(pp) {
            const op = pp.match(/\d+/);
            return op ? Number(op[0]) : 0
          }(pp),
          zp = Zp === op.length - 1;
        (zp || 1 === Tp || 10 === Tp || 100 === Tp) && gp.push({
          label: pp,
          quantity: Tp,
          isAll: zp
        })
      })), gp
    }
    let Vo = null;

    function vo(pp, op) {
      const gp = op.trim().toLowerCase();
      if (!gp) return [];
      const Zp = pp => {
          if (pp === gp) return 0;
          if (pp.startsWith(gp)) return 1;
          const op = pp.indexOf(gp);
          return -1 === op ? -1 : 2 + op
        },
        Tp = [];
      for (const Dp of pp) {
        const pp = [Zp(Dp.lowerLabel), Zp(Dp.lowerName)].filter((pp => -1 !== pp));
        pp.length && Tp.push({
          item: Dp,
          rank: Math.min(...pp)
        })
      }
      if (Tp.length > 0) return Tp.sort(((pp, op) => pp.rank - op.rank)).map((pp => pp.item));
      const zp = [...gp],
        Op = pp => {
          let op = 0;
          for (const gp of zp) {
            if (op = pp.indexOf(gp, op), -1 === op) return !1;
            op++
          }
          return !0
        };
      return pp.filter((pp => Op(pp.lowerLabel) || Op(pp.lowerName)))
    }

    function So(pp, op) {
      var gp;
      return null !== (gp = null === pp || void 0 === pp ? void 0 : pp[op]) && void 0 !== gp ? gp : op
    }

    function Ro(pp, op) {
      const gp = pp.userInput;
      return void 0 !== op && "dropdown" === (null === gp || void 0 === gp ? void 0 : gp.type) && gp.dropdownOptions.map(lp.d).includes(op) ? op : function(pp) {
        const op = pp.userInput;
        if ("dropdown" !== (null === op || void 0 === op ? void 0 : op.type) || 0 === op.dropdownOptions.length) return null;
        const gp = op.dropdownOptions.map(lp.d);
        return op.initialValue && gp.includes(op.initialValue) ? op.initialValue : gp[gp.length - 1]
      }(pp)
    }

    function Fo(pp) {
      return void 0 === pp ? "" : JSON.stringify(pp)
    }
    const Ao = (0, mp.createContext)(null);

    function yo() {
      return (0, mp.useContext)(Ao)
    }
    var so = gp(5364);
    const Jo = (0, mp.memo)((function(pp) {
        let {
          name: op,
          label: gp,
          onPick: Zp
        } = pp;
        return (0, Rp.jsxs)("button", {
          type: "button",
          className: "SmpCatalogueTile",
          title: gp,
          onClick: () => {
            Zp(op)
          },
          children: [(0, Rp.jsx)(fp, {
            item: op,
            size: "big"
          }), (0, Rp.jsx)("span", {
            children: gp
          })]
        })
      })),
      Lo = (0, mp.memo)((function(pp) {
        let {
          items: op,
          query: gp,
          onPick: Zp
        } = pp;
        const {
          t: Tp
        } = (0, Wp.D)(), [zp, Op] = (0, mp.useState)(new Set), Dp = (0, mp.useMemo)((() => function(pp) {
          const op = new Map;
          for (const gp of pp) {
            let pp = op.get(gp.category);
            pp || (pp = [], op.set(gp.category, pp)), pp.push(gp)
          }
          return [...Bo, "other"].filter((pp => op.has(pp))).map((pp => ({
            category: pp,
            items: op.get(pp)
          })))
        }(op)), [op]), ap = (0, mp.useMemo)((() => vo(op, gp).slice(0, 60)), [op, gp]);
        return gp.trim() ? 0 === ap.length ? (0, Rp.jsx)(oo, {
          title: Tp("smpShop:noItemsFound", {
            query: gp.trim()
          }),
          children: Tp("smpShop:tryShorterName")
        }) : (0, Rp.jsx)(so.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: Co,
          observerUpdateDeps: [gp],
          children: ap.map((pp => (0, Rp.jsx)(Jo, {
            name: pp.name,
            label: pp.label,
            onPick: Zp
          }, pp.name)))
        }) : (0, Rp.jsx)(Rp.Fragment, {
          children: Dp.map((pp => {
            let {
              category: op,
              items: gp
            } = pp;
            const Dp = zp.has(op) || gp.length <= 48,
              ap = Dp ? gp : gp.slice(0, 48);
            return (0, Rp.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Rp.jsxs)("h4", {
                children: [Tp("other" === op ? "smpShop:otherItems" : `creativeInventory:${op}`), !Dp && (0, Rp.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Op(new Set([...zp, op]))
                  },
                  children: Tp("smpShop:showAll", {
                    count: gp.length
                  })
                })]
              }), (0, Rp.jsx)(so.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: Co,
                observerUpdateDeps: [Dp],
                children: ap.map((pp => (0, Rp.jsx)(Jo, {
                  name: pp.name,
                  label: pp.label,
                  onPick: Zp
                }, pp.name)))
              })]
            }, op)
          }))
        })
      }));

    function ko(pp, op) {
      const {
        searched: gp,
        shown: Zp,
        searchFor: Tp,
        loading: zp
      } = function(pp, op) {
        var gp;
        const Zp = yo(),
          [Tp, zp] = (0, mp.useState)(void 0),
          Op = (0, mp.useRef)(void 0),
          Dp = (0, mp.useRef)(0),
          ap = (0, mp.useRef)(void 0),
          Bp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.meta.item) && void 0 !== gp ? gp : null,
          Ip = !!pp && Zp.isPending(pp.key);
        (0, mp.useEffect)((() => {
          if (!pp || Ip || !op || void 0 === Tp || Tp === Bp) return;
          const gp = Tp === Op.current && Zp.gaveUpAt(pp.key) > Dp.current && ap.current !== Tp;
          (Tp !== Op.current || gp) && Zp.act(pp.key, null !== Tp && void 0 !== Tp ? Tp : "*", gp) && (gp && (ap.current = Tp), Op.current = Tp, Dp.current = Date.now())
        }), [pp, Ip, op, Tp, Bp, Zp]);
        const lp = (0, mp.useCallback)((pp => {
            Op.current = void 0, ap.current = void 0, zp(pp)
          }), []),
          bp = void 0 !== Tp && Tp !== Bp && (Ip || Op.current !== Tp);
        return {
          searched: Bp,
          shown: bp ? Tp : Bp,
          searchFor: lp,
          loading: bp || Ip || null !== Bp && !op
        }
      }(pp, op), Op = (0, mp.useMemo)((() => function() {
        var pp;
        let op = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Tp = `${(0,Io.i)()}\x1f${op.join("\x1e")}\x1f${gp.join("\x1e")}\x1f${JSON.stringify(Zp)}`;
        if ((null === (pp = Vo) || void 0 === pp ? void 0 : pp.key) === Tp) return Vo.items;
        const zp = new Set(gp),
          Op = new Set,
          Dp = [],
          ap = (pp, op) => {
            var gp;
            if (!pp || Op.has(pp) || zp.has(pp)) return;
            Op.add(pp);
            const Tp = null !== (gp = Zp[pp]) && void 0 !== gp ? gp : pp;
            Dp.push({
              name: pp,
              label: Tp,
              lowerLabel: Tp.toLowerCase(),
              lowerName: pp.toLowerCase(),
              category: op
            })
          };
        for (const Ip of (0, Do.creativeItemIds)()) {
          var Bp;
          (0, Do.itemIsDisabled)(Ip, !0, !0, !1) || (0, Do.showOnlyInCreativeSearch)(Ip) || ap((0, Io.f)(Ip), null !== (Bp = (0, Do.creativeCategoryOf)(Ip)) && void 0 !== Bp ? Bp : "other")
        }
        for (const Ip of op) ap(Ip, "other");
        return Vo = {
          key: Tp,
          items: Dp
        }, Dp
      }(null === pp || void 0 === pp ? void 0 : pp.meta.extra, null === pp || void 0 === pp ? void 0 : pp.meta.excluded, null === pp || void 0 === pp ? void 0 : pp.meta.names)), [null === pp || void 0 === pp ? void 0 : pp.meta.extra, null === pp || void 0 === pp ? void 0 : pp.meta.excluded, null === pp || void 0 === pp ? void 0 : pp.meta.names]), [Dp, ap] = (0, mp.useState)(""), [Bp, Ip] = (0, mp.useState)(0), [lp, bp] = (0, mp.useState)("recent"), jp = (0, mp.useCallback)((pp => {
        ap(""), Ip((pp => pp + 1)), Tp(pp)
      }), [Tp]), qp = "browse" === lp || "" !== Dp.trim();
      return {
        searched: gp,
        shown: Zp,
        searchFor: Tp,
        loading: zp,
        catalogue: Op,
        names: null === pp || void 0 === pp ? void 0 : pp.meta.names,
        query: Dp,
        setQuery: ap,
        searchBoxKey: Bp,
        pickItem: jp,
        setView: bp,
        browsing: qp
      }
    }

    function Mo(pp) {
      let {
        browser: op,
        children: gp
      } = pp;
      const {
        t: Zp
      } = (0, Wp.D)(), Tp = yo();
      return (0, Rp.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Rp.jsx)("div", {
          className: "SmpSearch",
          children: (0, Rp.jsx)(Xp.b, {
            className: "SmpSearchInput",
            placeholderText: Zp("smpShop:searchPlaceholder"),
            defaultValue: op.query,
            onValueChange: pp => {
              op.setQuery(pp), op.searched && pp.trim() && op.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const pp = vo(op.catalogue, op.query)[0];
              pp ? op.pickItem(pp.name) : op.query.trim() && Tp.notify(Zp("smpShop:noItemsFound", {
                query: op.query.trim()
              }))
            }
          }, op.searchBoxKey)
        }), gp]
      })
    }

    function no(pp) {
      let {
        browser: op,
        recentLabel: gp,
        children: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Wp.D)();
      return (0, Rp.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Rp.jsx)(Zo, {
          options: [{
            value: "recent",
            label: gp
          }, {
            value: "browse",
            label: Tp("smpShop:browseItems")
          }],
          value: op.browsing ? "browse" : "recent",
          onChange: op.setView,
          ariaLabel: Tp("smpShop:show")
        }), !op.browsing && Zp]
      })
    }

    function Xo(pp) {
      let {
        item: op,
        names: gp,
        summary: Zp,
        onBack: Tp,
        children: zp
      } = pp;
      const {
        t: Op
      } = (0, Wp.D)();
      return (0, Rp.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Rp.jsx)(Dp.b, {
          className: "SmpBackButton",
          onClick: Tp,
          children: Op("general:back")
        }), (0, Rp.jsx)(fp, {
          item: op,
          size: "big"
        }), (0, Rp.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Rp.jsx)("b", {
            children: So(gp, op)
          }), Zp && (0, Rp.jsx)("small", {
            children: Zp
          })]
        }), zp]
      })
    }

    function mo(pp) {
      let {
        browser: op,
        className: gp,
        action: Zp,
        above: Tp,
        list: Op,
        summary: Dp,
        recentLabel: ap,
        listControls: Bp,
        onBack: Ip
      } = pp;
      return (0, Rp.jsxs)("div", {
        className: zp()("SmpScreen", gp),
        children: [(0, Rp.jsx)(Mo, {
          browser: op,
          children: Zp
        }), op.shown && (0, Rp.jsx)(Xo, {
          item: op.shown,
          names: op.names,
          summary: !op.loading && Dp,
          onBack: () => {
            null === Ip || void 0 === Ip || Ip(), op.searchFor(null)
          },
          children: Bp
        }), Tp, op.shown ? Op : (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsx)(no, {
            browser: op,
            recentLabel: ap,
            children: Bp
          }), op.browsing ? (0, Rp.jsx)(Lo, {
            items: op.catalogue,
            query: op.query,
            onPick: op.pickItem
          }) : Op]
        })]
      })
    }

    function Wo(pp, op) {
      const gp = pp.map((pp => {
        let {
          meta: op
        } = pp;
        return op.pricePerItem
      }));
      return "min" === op ? Math.min(...gp) : Math.max(...gp)
    }
    var co = gp(9249);
    const Go = (0, mp.memo)((function(pp) {
      var op, gp, Zp;
      const {
        t: Tp
      } = (0, Wp.D)(), zp = null === pp.seller, Op = pp.quantity * pp.pricePerItem;
      return (0, Rp.jsxs)("div", {
        className: pp.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Rp.jsx)(fp, {
          item: pp.item,
          amount: pp.quantity,
          size: pp.grid ? "big" : "normal",
          tier: null !== (op = null === (gp = pp.enchant) || void 0 === gp ? void 0 : gp.tier) && void 0 !== op ? op : null
        }), (0, Rp.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Rp.jsx)("b", {
            children: (0, Rp.jsx)(Mp.d, {
              text: null !== (Zp = pp.title) && void 0 !== Zp ? Zp : `${pp.quantity}x ${pp.item}`
            })
          }), (0, Rp.jsx)(Kp, {
            enchant: pp.enchant
          }), (0, Rp.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Rp.jsx)("span", {
              children: zp ? Tp("smpShop:you") : (0, Rp.jsx)(Mp.d, {
                text: [{
                  entityName: pp.seller
                }]
              })
            }), (0, Rp.jsx)("span", {
              children: Tp("smpShop:timeLeft", {
                time: Uo(pp.expiresAt)
              })
            })]
          })]
        }), (0, Rp.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Rp.jsx)(Np, {
            amount: pp.pricePerItem
          }), (0, Rp.jsx)("small", {
            children: Tp("smpShop:each")
          })]
        }), (0, Rp.jsx)(Dp.d, {
          className: "SmpBuyButton",
          disabled: zp || !pp.canAfford && !pp.busy,
          loading: pp.busy,
          onClick: () => {
            pp.onBuy(pp.itemKey)
          },
          children: zp ? Tp("smpShop:yours") : (0, Rp.jsx)(Np, {
            amount: Op
          })
        })]
      })
    }));

    function wo(pp) {
      let {
        view: op,
        onChange: gp
      } = pp;
      const {
        t: Zp
      } = (0, Wp.D)();
      return (0, Rp.jsx)(tp.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: Zp("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Rp.jsx)(Vp.e, {
            name: "list"
          }),
          ariaLabel: Zp("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Rp.jsx)(Vp.e, {
            name: "grid-2"
          }),
          ariaLabel: Zp("smpShop:gridView")
        }],
        value: op,
        onChange: gp
      })
    }

    function Po(pp) {
      let {
        entries: op,
        view: gp
      } = pp;
      const {
        t: Zp
      } = (0, Wp.D)(), Tp = yo(), zp = "grid" === gp;
      return (0, Rp.jsxs)(Rp.Fragment, {
        children: [!zp && (0, Rp.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Rp.jsx)("span", {}), (0, Rp.jsx)("span", {
            children: Zp("smpShop:columnItem")
          }), (0, Rp.jsx)("span", {
            children: Zp("smpShop:columnPriceEach")
          }), (0, Rp.jsx)("span", {
            children: Zp("smpShop:columnTotal")
          })]
        }), (0, Rp.jsx)(so.d, {
          lazyLoadedClassName: zp ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Co,
          observerUpdateDeps: [op.length],
          children: op.map((pp => {
            let {
              key: op,
              item: gp,
              meta: Zp
            } = pp;
            const Op = Zp.quantity * Zp.pricePerItem;
            return (0, Rp.jsx)(Go, {
              itemKey: op,
              item: Zp.item,
              title: gp.customTitle,
              quantity: Zp.quantity,
              pricePerItem: Zp.pricePerItem,
              seller: Zp.seller,
              expiresAt: Zp.expiresAt,
              enchant: gp.enchant,
              busy: Tp.isPending(op) || null !== Zp.seller && !1 === gp.canBuy,
              canAfford: Tp.canAfford(gp, Op),
              grid: zp,
              onBuy: Tp.act
            }, op)
          }))
        }, gp)]
      })
    }
    const Ho = [1, 10, 100],
      uo = [1, 10, 100, 999];

    function Yo(pp) {
      var op, gp, Tp, Op, ap, Bp, Ip, lp, bp, jp;
      const {
        t: qp
      } = (0, Wp.D)(), Cp = yo(), {
        creator: ip,
        mode: Up
      } = pp, [rp, dp] = (0, mp.useState)(null !== (op = null === ip || void 0 === ip ? void 0 : ip.meta.item) && void 0 !== op ? op : null), [vp, Sp] = (0, mp.useState)(1), [Fp, Ap] = (0, mp.useState)(0), [yp, sp] = (0, mp.useState)(""), [Jp, Lp] = (0, mp.useState)(0), kp = (0, mp.useRef)(rp), Mp = (0, mp.useRef)(!1), [np, cp] = (0, mp.useState)(!1), Gp = null !== (gp = null === ip || void 0 === ip ? void 0 : ip.meta.item) && void 0 !== gp ? gp : null, wp = null !== (Tp = null === ip || void 0 === ip ? void 0 : ip.meta.owned) && void 0 !== Tp ? Tp : 0;
      (0, mp.useEffect)((() => {
        pp.searching || null === Gp || Gp === kp.current || (kp.current = Gp, Mp.current = !1, dp(Gp), Ap(0), Sp("list" === Up ? Math.max(1, wp) : 1))
      }), [Gp, pp.searching]);
      const Pp = !!ip && !!rp && ip.meta.item === rp,
        Hp = Pp ? ip.meta.owned : null !== (Op = null === (ap = pp.inventory) || void 0 === ap || null === (Bp = ap.find((pp => pp.item === rp))) || void 0 === Bp ? void 0 : Bp.quantity) && void 0 !== Op ? Op : 0,
        Yp = "list" === Up ? Math.max(1, Hp) : 45954,
        xp = null !== (Ip = pp.prices[0]) && void 0 !== Ip ? Ip : null,
        Qp = pp.prices.length ? Math.round(pp.prices.reduce(((pp, op) => pp + op), 0) / pp.prices.length) : null,
        hp = null === (lp = pp.inventory) || void 0 === lp || null === (bp = lp.find((pp => pp.item === rp))) || void 0 === bp ? void 0 : bp.sellPrice;
      (0, mp.useEffect)((() => {
        var pp;
        Pp && (Sp((pp => "list" === Up ? Math.min(Math.max(1, pp), Math.max(1, Hp)) : pp)), Mp.current || Ap(null !== (pp = null !== xp && void 0 !== xp ? xp : Qp) && void 0 !== pp ? pp : Math.max(1, null !== hp && void 0 !== hp ? hp : 1)))
      }), [Pp, Hp, rp, xp, Qp]);
      const tp = pp => {
          Mp.current = !0, Ap(pp)
        },
        ep = op => {
          var gp, Zp, Tp;
          kp.current = op, Mp.current = !1, cp(!1), sp(""), Lp((pp => pp + 1)), dp(op), Ap(0), Sp("list" === Up && null !== (gp = null === (Zp = pp.inventory) || void 0 === Zp || null === (Tp = Zp.find((pp => pp.item === op))) || void 0 === Tp ? void 0 : Tp.quantity) && void 0 !== gp ? gp : 1), (null === ip || void 0 === ip ? void 0 : ip.meta.item) !== op && pp.onPickItem(op)
        },
        Kp = vp * Fp,
        po = "list" === Up && null !== ip && void 0 !== ip && ip.meta.fee ? function(pp, op) {
          const gp = Math.max(0, op - pp.taxFreeAllowance);
          return Math.ceil(Math.round(gp * pp.rate * 1e6) / 1e6)
        }(ip.meta.fee, Kp) : 0,
        oo = !!ip && Cp.isPending(ip.key),
        go = Pp && !pp.searching && vp >= 1 && Fp >= 1 && ("order" === Up || Hp >= vp) && !oo,
        Do = !!rp && !Pp && !pp.searching && vp >= 1 && Fp >= 1,
        ao = () => {
          go ? Cp.act(ip.key, `${vp}|${Fp}`) : Do && (pp.onPickItem(rp), cp(!0))
        };
      (0, mp.useEffect)((() => {
        np && Pp && !pp.searching && (cp(!1), ao())
      }), [np, Pp, pp.searching]);
      const Bo = !!rp && !Pp && (pp.searching || np),
        Io = rp ? So(pp.names, rp) : "",
        bo = (0, mp.useMemo)((() => vo(pp.catalogue, yp).slice(0, 8)), [pp.catalogue, yp]),
        jo = ("list" === Up ? Ho.filter((pp => pp < Hp)) : uo).map((pp => ({
          value: pp,
          label: String(pp)
        })));
      "list" === Up && Hp > 0 && jo.push({
        value: Hp,
        label: qp("smpShop:all", {
          count: Hp
        })
      });
      const qo = [];
      return null !== xp && (xp > 1 && qo.push({
        value: xp - 1,
        label: qp("smpShop:undercut", {
          price: Ep(xp - 1)
        })
      }), qo.push({
        value: xp,
        label: qp("smpShop:lowest", {
          price: Ep(xp)
        })
      })), null !== Qp && Qp !== xp && qo.push({
        value: Qp,
        label: qp("smpShop:average", {
          price: Ep(Qp)
        })
      }), (0, Rp.jsxs)(Zp.b, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, Rp.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Rp.jsx)("b", {
            children: qp("list" === Up ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Rp.jsx)("button", {
            type: "button",
            className: "SmpIconButton",
            "aria-label": qp("smpShop:close"),
            onClick: pp.onClose,
            children: (0, Rp.jsx)(Vp.e, {
              name: "xmark"
            })
          })]
        }), "list" === Up && (0, Rp.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (jp = pp.inventory) && void 0 !== jp && jp.length ? pp.inventory.map((pp => {
            let {
              item: op,
              quantity: gp
            } = pp;
            return (0, Rp.jsx)("button", {
              type: "button",
              title: op,
              className: zp()("SmpPickerSlot", {
                SmpPickerSlotOn: op === rp
              }),
              onClick: () => {
                ep(op)
              },
              children: (0, Rp.jsx)(fp, {
                item: op,
                amount: gp
              })
            }, op)
          })) : (0, Rp.jsx)("span", {
            className: "SmpMuted",
            children: qp("smpShop:nothingToList")
          })
        }), ("list" === Up || !rp) && (0, Rp.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Rp.jsx)(Xp.b, {
            className: "SmpSearchInput",
            placeholderText: qp("list" === Up ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: yp,
            onValueChange: sp,
            blurOnEnter: !0,
            onEnter: () => {
              bo[0] && ep(bo[0].name)
            }
          }, Jp), bo.length > 0 && (0, Rp.jsx)("div", {
            className: "SmpPicker",
            children: bo.map((pp => {
              let {
                name: op
              } = pp;
              return (0, Rp.jsx)("button", {
                type: "button",
                title: op,
                className: zp()("SmpPickerSlot", {
                  SmpPickerSlotOn: op === rp
                }),
                onClick: () => {
                  ep(op)
                },
                children: (0, Rp.jsx)(fp, {
                  item: op
                })
              }, op)
            }))
          })]
        }), rp && (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsxs)("div", {
            className: "SmpPickedName",
            children: [Io, Bo && (0, Rp.jsx)(To, {})]
          }), (0, Rp.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Rp.jsxs)("div", {
              className: "SmpField",
              children: [(0, Rp.jsxs)("span", {
                children: [qp("smpShop:quantity"), "list" === Up && Pp && (0, Rp.jsx)("small", {
                  children: qp("smpShop:youHave", {
                    count: Hp
                  })
                })]
              }), (0, Rp.jsx)(zo, {
                value: vp,
                onChange: Sp,
                max: Yp,
                label: qp("smpShop:quantity")
              }), (0, Rp.jsx)(Zo, {
                options: jo,
                value: vp,
                onChange: Sp,
                ariaLabel: qp("smpShop:quantity")
              })]
            }), (0, Rp.jsxs)("div", {
              className: "SmpField",
              children: [(0, Rp.jsx)("span", {
                children: qp("smpShop:pricePerItem")
              }), (0, Rp.jsx)(zo, {
                value: Math.max(1, Fp),
                onChange: tp,
                max: 9999999,
                step: Oo,
                label: qp("smpShop:pricePerItem")
              }), (0, Rp.jsx)(Zo, {
                options: qo,
                value: Fp,
                onChange: tp,
                ariaLabel: qp("smpShop:pricePerItem")
              })]
            })]
          }), "list" === Up && (0, Rp.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Rp.jsxs)("span", {
              children: [qp("smpShop:youGet"), " ", (0, Rp.jsx)(Np, {
                amount: Math.max(0, Kp - po),
                exact: !0
              })]
            }), (0, Rp.jsx)("small", {
              children: po > 0 ? qp("smpShop:listingFee", {
                fee: po.toLocaleString("en-US")
              }) : qp("smpShop:listingRules")
            })]
          }), (0, Rp.jsx)(Dp.s, {
            className: "SmpSubmit",
            disabled: !go && !Do && !oo,
            loading: oo || Bo || Pp && pp.searching,
            onClick: ao,
            children: "list" === Up ? qp("smpShop:listButton", {
              count: vp,
              item: Io
            }) : (0, Rp.jsxs)(Rp.Fragment, {
              children: [qp("smpShop:orderButton", {
                count: vp,
                item: Io
              }), " ", Fp >= 1 && (0, Rp.jsx)(Np, {
                amount: Kp
              })]
            })
          })]
        })]
      })
    }

    function xo() {
      var pp;
      const {
        t: op
      } = (0, Wp.D)(), gp = yo(), Zp = null === (pp = gp.shopInfo[gp.categoryKey]) || void 0 === pp ? void 0 : pp.items, Tp = qo(Zp, "search"), zp = qo(Zp, "creator"), Op = jo(Zp, "enchantedCreator"), ap = jo(Zp, "listing"), Bp = qo(Zp, "empty"), Ip = ko(Tp, ap.length > 0 || null !== Bp), {
        searched: lp,
        shown: bp,
        loading: jp
      } = Ip, [qp, Cp] = (0, mp.useState)(!1), [ip, Up] = function() {
        const [pp, op] = (0, co.c)("smpMarketView", "list");
        return ["grid" === pp ? "grid" : "list", op]
      }(), rp = "grid" === ip, dp = (0, mp.useMemo)((() => ap.filter((pp => {
        let {
          meta: op
        } = pp;
        return null !== op.seller && op.item === lp
      })).map((pp => {
        let {
          meta: op
        } = pp;
        return op.pricePerItem
      })).sort(((pp, op) => pp - op))), [ap, lp]), Vp = (0, mp.useMemo)((() => {
        const pp = new Set(Ip.catalogue.map((pp => {
          let {
            name: op
          } = pp;
          return op
        })));
        return function(pp) {
          for (const op in pp)
            if ("sell" === pp[op].smp) return jo(pp[op].items, "sell").filter((pp => {
              let {
                item: op
              } = pp;
              return !op.enchant
            })).map((pp => {
              let {
                meta: op
              } = pp;
              return {
                item: op.item,
                quantity: op.quantity,
                sellPrice: op.pricePerItem
              }
            }));
          return []
        }(gp.shopInfo).filter((op => {
          let {
            item: gp
          } = op;
          return pp.has(gp)
        }))
      }), [gp.shopInfo, Ip.catalogue]);
      return (0, Rp.jsx)(mo, {
        browser: Ip,
        className: "SmpMarketTab",
        recentLabel: op("smpShop:recentlyListed"),
        action: (0, Rp.jsx)(Dp.s, {
          className: "SmpSellButton",
          onClick: () => {
            Cp((pp => !pp))
          },
          children: op("smpShop:sell")
        }),
        above: qp && (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsx)(Yo, {
            mode: "list",
            creator: zp,
            inventory: Vp,
            catalogue: Ip.catalogue,
            names: Ip.names,
            searching: jp,
            prices: dp,
            onPickItem: Ip.searchFor,
            onClose: () => {
              Cp(!1)
            }
          }), Op.length > 0 && (0, Rp.jsx)(Qo, {
            entries: Op
          })]
        }),
        listControls: (0, Rp.jsx)(wo, {
          view: ip,
          onChange: Up
        }),
        summary: bp && (ap.length > 0 ? op(1 === ap.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: ap.length,
          price: Ep(Wo(ap, "min"))
        }) : op("smpShop:noOneSelling", {
          item: So(Ip.names, bp)
        })),
        list: jp ? (0, Rp.jsx)(po, {
          grid: rp
        }) : ap.length > 0 ? (0, Rp.jsx)(Po, {
          entries: ap,
          view: ip
        }) : Bp ? (0, Rp.jsx)(go, {
          entry: Bp
        }) : (0, Rp.jsx)(po, {
          count: 3,
          grid: rp
        })
      })
    }

    function Qo(pp) {
      let {
        entries: op
      } = pp;
      const {
        t: gp
      } = (0, Wp.D)(), Zp = yo(), [Tp, zp] = (0, mp.useState)({});
      return (0, Rp.jsx)("div", {
        className: "SmpList",
        children: op.map((pp => {
          var op, Op, ap;
          let {
            key: Bp,
            item: Ip,
            meta: lp
          } = pp;
          const bp = null !== (op = Tp[Bp]) && void 0 !== op ? op : 1;
          return (0, Rp.jsxs)("div", {
            className: "SmpRow",
            children: [(0, Rp.jsx)(fp, {
              item: lp.item,
              amount: lp.quantity,
              tier: null !== (Op = null === (ap = Ip.enchant) || void 0 === ap ? void 0 : ap.tier) && void 0 !== Op ? Op : null
            }), (0, Rp.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Rp.jsx)("b", {
                children: (0, Rp.jsx)(Mp.d, {
                  text: Ip.customTitle
                })
              }), (0, Rp.jsx)(Kp, {
                enchant: Ip.enchant
              })]
            }), (0, Rp.jsx)(zo, {
              value: bp,
              onChange: pp => {
                zp({
                  ...Tp,
                  [Bp]: pp
                })
              },
              max: 9999999,
              step: Oo,
              label: gp("smpShop:pricePerItem")
            }), (0, Rp.jsxs)(Dp.s, {
              loading: Zp.isPending(Bp),
              onClick: () => {
                Zp.act(Bp, String(bp))
              },
              children: [gp("smpShop:list"), " ", (0, Rp.jsx)(Np, {
                amount: bp
              })]
            })]
          }, Bp)
        }))
      })
    }
    const Eo = (0, mp.memo)((function(pp) {
      let {
        itemKey: op,
        item: gp,
        quantity: Zp,
        pricePerItem: Tp,
        tier: Op,
        selected: Dp,
        onSelect: ap
      } = pp;
      return (0, Rp.jsxs)("button", {
        type: "button",
        className: zp()("SmpInventorySlot", {
          SmpInventorySlotOn: Dp
        }),
        title: gp,
        onClick: () => {
          ap(op)
        },
        children: [(0, Rp.jsx)(fp, {
          item: gp,
          amount: Zp,
          tier: Op
        }), (0, Rp.jsx)(Np, {
          amount: Tp
        })]
      })
    }));

    function ho() {
      var pp;
      const {
        t: op
      } = (0, Wp.D)(), gp = yo(), Tp = null === (pp = gp.shopInfo[gp.categoryKey]) || void 0 === pp ? void 0 : pp.items, Op = jo(Tp, "sell"), Dp = qo(Tp, "empty"), [ap, Bp] = (0, mp.useState)(null), [Ip, lp] = (0, mp.useState)({}), bp = Op.find((pp => {
        let {
          key: op
        } = pp;
        return op === ap
      }));
      return 0 === Op.length ? (0, Rp.jsx)("div", {
        className: "SmpScreen",
        children: (0, Rp.jsx)(oo, {
          title: Dp ? (0, Rp.jsx)(Mp.d, {
            text: Dp.item.customTitle
          }) : op("smpShop:nothingToSell"),
          children: Dp && (0, Rp.jsx)(Mp.d, {
            text: Dp.item.description
          })
        })
      }) : (0, Rp.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Rp.jsx)("div", {
          className: "SmpInventoryGrid",
          children: Op.map((pp => {
            var op, gp;
            let {
              key: Zp,
              item: Tp,
              meta: zp
            } = pp;
            return (0, Rp.jsx)(Eo, {
              itemKey: Zp,
              item: zp.item,
              quantity: zp.quantity,
              pricePerItem: zp.pricePerItem,
              tier: null !== (op = null === (gp = Tp.enchant) || void 0 === gp ? void 0 : gp.tier) && void 0 !== op ? op : null,
              selected: Zp === ap,
              onSelect: Bp
            }, Zp)
          }))
        }), (0, Rp.jsx)(Zp.b, {
          level: 3,
          surface: "panel",
          className: zp()("SmpSellBar", {
            SmpSellBarIdle: !bp
          }),
          children: bp ? (0, Rp.jsx)(to, {
            entry: bp,
            choice: Ro(bp.item, Ip[bp.key]),
            onChoose: pp => {
              lp({
                ...Ip,
                [bp.key]: pp
              })
            }
          }) : (0, Rp.jsx)("span", {
            className: "SmpMuted",
            children: op("smpShop:tapToSell")
          })
        })]
      })
    }

    function to(pp) {
      var op, gp, Zp, Tp;
      let {
        entry: zp,
        choice: Op,
        onChoose: ap
      } = pp;
      const {
        t: Bp
      } = (0, Wp.D)(), Ip = yo(), {
        key: bp,
        item: jp,
        meta: qp
      } = zp, Cp = ro("dropdown" === (null === (op = jp.userInput) || void 0 === op ? void 0 : op.type) ? jp.userInput.dropdownOptions : []), ip = null === Op ? 0 : -(0, lp.c)(jp, Op);
      return (0, Rp.jsxs)(Rp.Fragment, {
        children: [(0, Rp.jsx)(fp, {
          item: qp.item,
          amount: qp.quantity,
          tier: null !== (gp = null === (Zp = jp.enchant) || void 0 === Zp ? void 0 : Zp.tier) && void 0 !== gp ? gp : null
        }), (0, Rp.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Rp.jsx)("b", {
            children: (0, Rp.jsx)(Mp.d, {
              text: null !== (Tp = jp.customTitle) && void 0 !== Tp ? Tp : qp.item
            })
          }), (0, Rp.jsx)(Kp, {
            enchant: jp.enchant
          }), (0, Rp.jsx)("small", {
            children: Bp("smpShop:sellEach", {
              count: qp.quantity
            })
          })]
        }), (0, Rp.jsx)(Zo, {
          options: Cp.map((pp => {
            let {
              label: op,
              quantity: gp,
              isAll: Zp
            } = pp;
            return {
              value: op,
              label: Zp ? Bp("smpShop:all", {
                count: gp
              }) : String(gp)
            }
          })),
          value: Op,
          onChange: ap,
          ariaLabel: Bp("smpShop:quantity")
        }), (0, Rp.jsxs)(Dp.s, {
          loading: Ip.isPending(bp),
          disabled: null === Op,
          onClick: () => {
            Ip.act(bp, Op)
          },
          children: [Bp("smpShop:sellButton"), " ", (0, Rp.jsx)(Np, {
            amount: ip
          })]
        })]
      })
    }
    var eo = gp(738),
      fo = gp(3982),
      Ko = gp(1437),
      No = gp(2784),
      pg = gp(2699),
      og = gp(3978);

    function gg(pp) {
      let {
        count: op
      } = pp;
      const {
        t: gp
      } = (0, Wp.D)(), Zp = (0, Ko.d)().userContext.getPlayerRanks().includes(eo.g.rank), Tp = (0, pg.f)(), zp = Zp ? fo.k : fo.f;
      return (0, Rp.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [gp(op > zp ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: op,
          limit: zp
        }), !Zp && Tp && (0, Rp.jsxs)("button", {
          type: "button",
          className: "SmpLink SmpHyperLimit",
          onClick: () => {
            (0, og.v)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, Rp.jsx)(No.b, {}), " ", gp("smpShop:hyperRankUpTo", {
            count: fo.k
          })]
        })]
      })
    }

    function Zg() {
      var pp;
      const {
        t: op
      } = (0, Wp.D)(), gp = yo(), Zp = null === (pp = gp.shopInfo[gp.categoryKey]) || void 0 === pp ? void 0 : pp.items, Tp = jo(Zp, "collect"), zp = jo(Zp, "myListing"), Op = (pp, op) => gp.isPending(pp) || !1 === op.canBuy;
      return (0, Rp.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Rp.jsx)("h3", {
          className: "SmpSectionTitle",
          children: op("smpShop:readyToCollect")
        }), Tp.length > 0 ? (0, Rp.jsx)("div", {
          className: "SmpList",
          children: Tp.map((pp => {
            var Zp, Tp;
            let {
              key: zp,
              item: ap,
              meta: Bp
            } = pp;
            return (0, Rp.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Rp.jsx)(fp, {
                item: "sold" === Bp.type ? "Gold Coin" : Bp.item,
                amount: "sold" === Bp.type ? 0 : Bp.quantity,
                tier: null !== (Zp = null === (Tp = ap.enchant) || void 0 === Tp ? void 0 : Tp.tier) && void 0 !== Zp ? Zp : null
              }), (0, Rp.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Rp.jsx)("b", {
                  children: (0, Rp.jsx)(Mp.d, {
                    text: ap.customTitle
                  })
                }), (0, Rp.jsx)(Kp, {
                  enchant: ap.enchant
                }), (0, Rp.jsx)("small", {
                  children: (0, Rp.jsx)(Mp.d, {
                    text: ap.description
                  })
                })]
              }), (0, Rp.jsx)(Dp.m, {
                loading: Op(zp, ap),
                onClick: () => {
                  gp.act(zp)
                },
                children: op("smpShop:collect")
              })]
            }, zp)
          }))
        }) : (0, Rp.jsx)(oo, {
          title: op("smpShop:nothingToCollect"),
          children: op("smpShop:nothingToCollectHint")
        }), (0, Rp.jsx)(gg, {
          count: zp.length
        }), zp.length > 0 ? (0, Rp.jsx)("div", {
          className: "SmpList",
          children: zp.map((pp => {
            var Zp, Tp;
            let {
              key: zp,
              item: ap,
              meta: Bp
            } = pp;
            return (0, Rp.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Rp.jsx)(fp, {
                item: Bp.item,
                amount: Bp.quantity,
                tier: null !== (Zp = null === (Tp = ap.enchant) || void 0 === Tp ? void 0 : Tp.tier) && void 0 !== Zp ? Zp : null
              }), (0, Rp.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Rp.jsx)("b", {
                  children: (0, Rp.jsx)(Mp.d, {
                    text: ap.customTitle
                  })
                }), (0, Rp.jsx)(Kp, {
                  enchant: ap.enchant
                }), (0, Rp.jsx)("small", {
                  children: op("smpShop:timeLeft", {
                    time: Uo(Bp.expiresAt)
                  })
                })]
              }), (0, Rp.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Rp.jsx)(Np, {
                  amount: Bp.pricePerItem
                }), (0, Rp.jsx)("small", {
                  children: op("smpShop:each")
                })]
              }), (0, Rp.jsx)(Dp.T, {
                loading: Op(zp, ap),
                onClick: () => {
                  gp.act(zp)
                },
                children: op("smpShop:cancel")
              })]
            }, zp)
          }))
        }) : (0, Rp.jsx)(oo, {
          title: op("smpShop:noActiveListings"),
          children: op("smpShop:noActiveListingsHint")
        })]
      })
    }

    function Tg(pp) {
      let {
        done: op,
        of: gp
      } = pp;
      return (0, Rp.jsx)("span", {
        className: "SmpProgress",
        children: (0, Rp.jsx)("i", {
          style: {
            width: `${Math.min(100,op/Math.max(1,gp)*100)}%`
          }
        })
      })
    }

    function zg(pp) {
      var op, gp, Zp;
      let {
        entry: Tp,
        choice: zp,
        onChoose: Op
      } = pp;
      const {
        t: ap
      } = (0, Wp.D)(), Bp = yo(), {
        key: Ip,
        item: lp,
        meta: bp
      } = Tp, jp = "dropdown" === (null === (op = lp.userInput) || void 0 === op ? void 0 : op.type) ? lp.userInput.dropdownOptions : [], qp = !0 === bp.processing, Cp = null !== bp.creator && (bp.owned > 0 || qp), ip = Cp && bp.owned > 0 ? ro(jp) : [], Up = null === zp ? 0 : null !== (gp = null === (Zp = ip.find((pp => pp.label === zp))) || void 0 === Zp ? void 0 : Zp.quantity) && void 0 !== gp ? gp : 0;
      return (0, Rp.jsxs)("div", {
        className: "SmpRow SmpOrderRow",
        children: [(0, Rp.jsx)(fp, {
          item: bp.item
        }), (0, Rp.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Rp.jsx)("b", {
            children: (0, Rp.jsx)(Mp.d, {
              text: lp.customTitle
            })
          }), (0, Rp.jsxs)("small", {
            children: [(0, Rp.jsx)(Np, {
              amount: bp.pricePerItem
            }), " ", ap("smpShop:each"), " \xb7", " ", null === bp.creator ? ap("smpShop:you") : (0, Rp.jsx)(Mp.d, {
              text: [{
                entityName: bp.creator
              }]
            })]
          }), (0, Rp.jsx)(Tg, {
            done: bp.delivered,
            of: bp.wanted
          })]
        }), Cp ? (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsx)(Zo, {
            options: ip.map((pp => {
              let {
                label: op,
                quantity: gp,
                isAll: Zp
              } = pp;
              return {
                value: op,
                label: Zp ? ap("smpShop:max", {
                  count: gp
                }) : String(gp)
              }
            })),
            value: zp,
            onChange: Op,
            ariaLabel: ap("smpShop:quantity")
          }), (0, Rp.jsxs)(Dp.s, {
            loading: Bp.isPending(Ip) || qp,
            disabled: null === zp,
            onClick: () => {
              Bp.act(Ip, zp)
            },
            children: [ap("smpShop:deliver"), " ", (0, Rp.jsx)(Np, {
              amount: Up * bp.pricePerItem
            })]
          })]
        }) : (0, Rp.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === bp.creator ? ap("smpShop:yourOrder") : ap("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function Og() {
      var pp;
      const {
        t: op
      } = (0, Wp.D)(), gp = yo(), Zp = null === (pp = gp.shopInfo[gp.categoryKey]) || void 0 === pp ? void 0 : pp.items, Tp = qo(Zp, "search"), zp = qo(Zp, "creator"), Op = jo(Zp, "order"), ap = qo(Zp, "empty"), Bp = ko(Tp, Op.length > 0 || null !== ap), [Ip, lp] = (0, mp.useState)(!1), [bp, jp] = (0, mp.useState)({});
      return (0, Rp.jsx)(mo, {
        browser: Bp,
        recentLabel: op("smpShop:recentOrders"),
        action: (0, Rp.jsx)(Dp.s, {
          onClick: () => {
            lp((pp => !pp))
          },
          children: op("smpShop:createOrder")
        }),
        above: Ip && (0, Rp.jsx)(Yo, {
          mode: "order",
          creator: zp,
          catalogue: Bp.catalogue,
          names: Bp.names,
          searching: Bp.loading,
          prices: [],
          onPickItem: Bp.searchFor,
          onClose: () => {
            lp(!1)
          }
        }),
        onBack: () => {
          lp(!1)
        },
        summary: Op.length > 0 && op(1 === Op.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Op.length,
          price: Ep(Wo(Op, "max"))
        }),
        list: Bp.loading ? (0, Rp.jsx)(po, {}) : Op.length > 0 ? (0, Rp.jsx)(so.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: Co,
          observerUpdateDeps: [Op.length],
          children: Op.map((pp => (0, Rp.jsx)(zg, {
            entry: pp,
            choice: Ro(pp.item, bp[pp.key]),
            onChoose: op => {
              jp({
                ...bp,
                [pp.key]: op
              })
            }
          }, pp.key)))
        }) : ap ? (0, Rp.jsx)(go, {
          entry: ap
        }) : (0, Rp.jsx)(po, {
          count: 3
        })
      })
    }

    function Dg() {
      var pp;
      const {
        t: op
      } = (0, Wp.D)(), gp = yo(), Zp = jo(null === (pp = gp.shopInfo[gp.categoryKey]) || void 0 === pp ? void 0 : pp.items, "myOrder");
      return 0 === Zp.length ? (0, Rp.jsx)("div", {
        className: "SmpScreen",
        children: (0, Rp.jsx)(oo, {
          title: op("smpShop:noOrders"),
          children: op("smpShop:noOrdersHint")
        })
      }) : (0, Rp.jsx)("div", {
        className: "SmpScreen",
        children: (0, Rp.jsx)("div", {
          className: "SmpList",
          children: Zp.map((pp => {
            let {
              key: Zp,
              item: Tp,
              meta: zp
            } = pp;
            const Op = gp.isPending(Zp) || !1 === Tp.canBuy;
            return (0, Rp.jsxs)("div", {
              className: "SmpRow",
              children: [(0, Rp.jsx)(fp, {
                item: zp.item,
                amount: zp.collectable
              }), (0, Rp.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Rp.jsx)("b", {
                  children: (0, Rp.jsx)(Mp.d, {
                    text: Tp.customTitle
                  })
                }), (0, Rp.jsxs)("small", {
                  children: [(0, Rp.jsx)(Np, {
                    amount: zp.pricePerItem
                  }), " ", op("smpShop:each"), zp.collectable > 0 && ` \xb7 ${op("smpShop:readyCount",{count:zp.collectable})}`]
                }), (0, Rp.jsx)(Tg, {
                  done: zp.delivered,
                  of: zp.wanted
                })]
              }), zp.collectable > 0 ? (0, Rp.jsx)(Dp.m, {
                loading: Op,
                onClick: () => {
                  gp.act(Zp)
                },
                children: op("smpShop:collectCount", {
                  count: zp.collectable
                })
              }) : (0, Rp.jsx)(Dp.T, {
                loading: Op,
                onClick: () => {
                  gp.act(Zp)
                },
                children: op("smpShop:cancel")
              })]
            }, Zp)
          }))
        })
      })
    }
    const ag = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      Bg = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function Ig(pp, op) {
      let gp = !1;
      const Zp = {};
      for (const Tp in pp) op(Tp, pp[Tp]) ? Zp[Tp] = pp[Tp] : gp = !0;
      return gp ? Zp : pp
    }

    function lg(pp) {
      var op, gp, Tp, Op;
      const {
        show: Dp,
        shopInfo: ap,
        selectedCategoryKey: Bp
      } = pp, {
        t: Ip
      } = (0, Wp.D)(), bp = null !== Bp && void 0 !== Bp ? Bp : "", jp = bo(ap, bp), qp = null === (op = ap[bp]) || void 0 === op ? void 0 : op.items, Cp = null !== jp, [ip, Up] = (0, mp.useState)({}), [rp, dp] = (0, mp.useState)([]), [vp, Sp] = (0, mp.useState)(!1), [Fp, Ap] = (0, mp.useState)(null), [, yp] = (0, mp.useState)(0), sp = (0, mp.useRef)(0), Jp = (0, mp.useRef)({}), Lp = (0, mp.useRef)({
        items: qp,
        pending: ip,
        shopInfo: ap,
        active: Cp,
        show: Dp,
        canAfford: pp.canAfford,
        buy: pp.buy
      });
      Lp.current = {
        items: qp,
        pending: ip,
        shopInfo: ap,
        active: Cp,
        show: Dp,
        canAfford: pp.canAfford,
        buy: pp.buy
      };
      const kp = (0, mp.useCallback)((pp => {
        sp.current++;
        const op = sp.current;
        dp((gp => [{
          id: op,
          text: pp
        }, ...gp].slice(0, 8))), Ap(op)
      }), []);
      (0, mp.useEffect)((() => {
        if (null === Fp) return;
        const pp = setTimeout((() => {
          Ap(null)
        }), xp.d);
        return () => {
          clearTimeout(pp)
        }
      }), [Fp]), (0, mp.useEffect)((() => {
        const op = pp.message;
        if (!op) return;
        const {
          shopInfo: gp,
          active: Zp,
          items: Tp
        } = Lp.current, zp = null !== op.categoryKey ? null !== bo(gp, op.categoryKey) : Zp;
        (zp || Zp) && kp(op.text), zp && Up((pp => Ig(pp, (pp => {
          var op, gp;
          return !ag.has(null === Tp || void 0 === Tp || null === (op = Tp[pp]) || void 0 === op || null === (gp = op.smp) || void 0 === gp ? void 0 : gp.kind)
        }))))
      }), [pp.message, kp]), (0, mp.useEffect)((() => {
        Up((pp => Ig(pp, ((pp, op) => Fo(null === qp || void 0 === qp ? void 0 : qp[pp]) === op.snapshot))))
      }), [ap, qp]);
      const np = Object.keys(ip).length > 0;
      (0, mp.useEffect)((() => {
        if (!np) return;
        const pp = setInterval((() => {
          const {
            pending: pp,
            items: op,
            show: gp
          } = Lp.current;
          if (!gp) return;
          yp((pp => pp + 1));
          const Zp = Date.now(),
            Tp = Object.keys(pp).filter((gp => Zp - pp[gp].at >= 12e3 && Fo(null === op || void 0 === op ? void 0 : op[gp]) === pp[gp].snapshot));
          if (0 === Tp.length) return;
          const zp = Tp.some((gp => {
            var Zp, Tp;
            return "search" !== (null === op || void 0 === op || null === (Zp = op[gp]) || void 0 === Zp || null === (Tp = Zp.smp) || void 0 === Tp ? void 0 : Tp.kind) || pp[gp].resend
          }));
          for (const Op of Tp) Jp.current[Op] = Zp;
          Up((pp => Ig(pp, (pp => !Tp.includes(pp))))), zp && kp(Ip("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(pp)
        }
      }), [np]), (0, mp.useEffect)((() => {
        Up({})
      }), [bp]), (0, mp.useEffect)((() => {
        Dp || Sp(!1)
      }), [Dp]);
      const Xp = (0, mp.useCallback)((function(pp, op) {
          let gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: Zp,
            pending: Tp,
            canAfford: zp,
            buy: Op
          } = Lp.current, Dp = null === Zp || void 0 === Zp ? void 0 : Zp[pp];
          if (!Dp || pp in Tp || !1 === Dp.canBuy) return !1;
          if (!zp(Dp, (0, lp.c)(Dp, op))) return !1;
          Op(pp, Dp, op);
          const ap = {
            snapshot: Fo(Dp),
            at: Date.now(),
            resend: gp
          };
          return Lp.current.pending = {
            ...Lp.current.pending,
            [pp]: ap
          }, Up((op => ({
            ...op,
            [pp]: ap
          }))), !0
        }), []),
        cp = (0, mp.useMemo)((() => ({
          shopInfo: ap,
          categoryKey: bp,
          canAfford: pp.canAfford,
          isPending: pp => pp in ip,
          gaveUpAt: pp => {
            var op;
            return null !== (op = Jp.current[pp]) && void 0 !== op ? op : 0
          },
          act: Xp,
          notify: kp
        })), [ap, bp, pp.canAfford, ip, Xp, kp]),
        Gp = Math.min(...Object.values(ip).map((pp => pp.at))),
        wp = np && Date.now() - Gp > 1500,
        Pp = rp.length > 1,
        Hp = null !== (gp = null === (Tp = ap[bp]) || void 0 === Tp ? void 0 : Tp.customTitle) && void 0 !== gp ? gp : bp,
        Yp = null === (Op = ap[bp]) || void 0 === Op ? void 0 : Op.description;
      let Qp = null;
      return "market" === jp ? Qp = (0, Rp.jsx)(xo, {}) : "sell" === jp ? Qp = (0, Rp.jsx)(ho, {}) : "collect" === jp ? Qp = (0, Rp.jsx)(Zg, {}) : "orders" === jp ? Qp = (0, Rp.jsx)(Og, {}) : "myOrders" === jp && (Qp = (0, Rp.jsx)(Dg, {})), (0, Rp.jsx)(Ao.Provider, {
        value: cp,
        children: (0, Rp.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Cp,
          children: (0, Rp.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Rp.jsx)("header", {
              className: "SmpHeader",
              children: (0, Rp.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Rp.jsxs)("h2", {
                  children: [jp && (0, Rp.jsx)(Vp.e, {
                    name: Bg[jp]
                  }), Ip(Hp)]
                }), Yp && (0, Rp.jsx)("p", {
                  children: (0, Rp.jsx)(Mp.d, {
                    text: Yp
                  })
                })]
              })
            }), (0, Rp.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Dp && Qp
            }), (0, Rp.jsxs)("button", {
              type: "button",
              className: zp()("SmpStatus", {
                SmpStatusWaiting: np,
                SmpStatusFresh: !np && null !== Fp,
                SmpStatusHasHistory: Pp
              }),
              "aria-live": "polite",
              "aria-expanded": Pp ? vp : void 0,
              onClick: () => {
                Pp && Sp((pp => !pp))
              },
              children: [np ? (0, Rp.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Rp.jsx)(To, {}), Ip(wp ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : rp[0] ? (0, Rp.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Rp.jsx)(Mp.d, {
                  text: rp[0].text
                })
              }, rp[0].id) : (0, Rp.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Ip("smpShop:ready")
              }), Pp && (0, Rp.jsx)("small", {
                children: Ip("smpShop:recentMessages", {
                  count: rp.length
                })
              })]
            }), vp && Pp && (0, Rp.jsx)(Zp.b, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: rp.map((pp => (0, Rp.jsx)("div", {
                children: (0, Rp.jsx)(Mp.d, {
                  text: pp.text
                })
              }, pp.id)))
            })]
          })
        })
      })
    }
    var bg = gp(2637),
      jg = gp(38258);
    const qg = "\x1floadout";

    function Cg(pp) {
      const op = [];
      for (const gp in pp) {
        const Zp = pp[gp].loadout;
        Zp && op.push({
          categoryKey: gp,
          config: Zp
        })
      }
      return op.sort(((pp, op) => ig(pp.config) - ig(op.config)))
    }

    function ig(pp) {
      return "gun" === pp.slot ? 0 : pp.tier
    }

    function Ug(pp) {
      const op = [];
      for (const gp of (0, xp.o)(pp)) pp[gp].loadout ? op.includes(qg) || op.push(qg) : op.push(gp);
      return op
    }

    function rg(pp, op) {
      const gp = [];
      for (const Zp in pp) {
        const Tp = pp[Zp].loadout;
        (null === Tp || void 0 === Tp ? void 0 : Tp.kind) === op && gp.push({
          key: Zp,
          item: pp[Zp],
          meta: Tp
        })
      }
      return gp.sort(((pp, op) => {
        const gp = Vg(pp.meta) - Vg(op.meta);
        return 0 !== gp ? gp : pp.meta.free !== op.meta.free ? pp.meta.free ? -1 : 1 : pp.key.localeCompare(op.key)
      }))
    }
    const dg = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function Vg(pp) {
      return "gun" === pp.kind ? dg.indexOf(pp.gunClass) : 0
    }
    const vg = ["damage", "fireRate", "accuracy"];

    function Sg(pp, op) {
      var gp, Zp, Tp;
      const zp = jg.d[pp];
      if (!zp) return null;
      const Op = {
        ...zp,
        ...op
      };
      return {
        damage: Op.damage * (null !== (gp = Op.shotPelletCount) && void 0 !== gp ? gp : 1),
        fireRate: Rg(Op.fireRate, null !== (Zp = Op.burstCount) && void 0 !== Zp ? Zp : 1, null !== (Tp = Op.burstDelay) && void 0 !== Tp ? Tp : 0),
        accuracy: -(Op.altInaccuracyStanding + Op.altInaccuracyFromShot),
        clipSize: Op.clipSize
      }
    }

    function Rg(pp, op, gp) {
      return 6e4 * op / (6e4 / pp + (op - 1) * gp)
    }

    function Fg(pp, op, gp, Zp) {
      if ("accuracy" !== pp) return gp <= 0 ? 1 : op / gp;
      const Tp = Math.sqrt(-Zp) - Math.sqrt(-gp);
      return Tp <= 0 ? 1 : 1 - (Math.sqrt(-op) - Math.sqrt(-gp)) / Tp * .94
    }

    function Ag(pp) {
      let {
        iconName: op
      } = pp;
      return bp.gameBridge.lookup("isItemName", op) ? (0, Rp.jsx)(vp.b, {
        itemName: op,
        amount: 1
      }) : (0, Rp.jsx)(Vp.e, {
        name: op,
        className: "2x"
      })
    }

    function yg(pp) {
      let {
        currency: op,
        className: gp,
        iconRef: Zp
      } = pp;
      return (0, Rp.jsx)("span", {
        ref: Zp,
        className: gp,
        style: {
          color: op.iconColour
        },
        children: (0, Rp.jsx)(Ag, {
          iconName: op.icon
        })
      })
    }
    const sg = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function Jg(pp) {
      let {
        entry: op,
        stats: gp,
        bars: Zp,
        compared: Tp,
        buy: Op,
        canAfford: Dp,
        currency: ap
      } = pp;
      const {
        t: Bp
      } = (0, Wp.D)(), {
        meta: Ip
      } = op;
      return (0, Rp.jsxs)("div", {
        className: zp()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Ip.equipped,
          LoadoutCardLocked: !Ip.unlocked
        }),
        children: [!Ip.unlocked && (0, Rp.jsx)(Vp.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Rp.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Rp.jsx)(vp.b, {
            itemName: Ip.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Rp.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Rp.jsx)("b", {
            children: op.key
          }), (0, Rp.jsxs)("small", {
            children: [Bp(sg[Ip.gunClass]), gp && (0, Rp.jsxs)(Rp.Fragment, {
              children: [" \xb7 ", Bp("loadoutShop:rounds", {
                count: gp.clipSize
              })]
            })]
          })]
        }), gp && Zp && (0, Rp.jsx)("div", {
          className: "LoadoutStats",
          children: vg.map((pp => {
            const op = Tp ? function(pp, op) {
              const gp = Math.max(Math.abs(pp), Math.abs(op), 1);
              return Math.abs(pp - op) / gp < .05 ? null : pp > op ? "better" : "worse"
            }(gp[pp], Tp[pp]) : null;
            return (0, Rp.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Rp.jsx)("span", {
                children: Bp(`loadoutShop:${pp}`)
              }), (0, Rp.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Rp.jsx)("i", {
                  className: zp()({
                    LoadoutBarBetter: "better" === op,
                    LoadoutBarWorse: "worse" === op
                  }),
                  style: {
                    width: 100 * Zp[pp] + "%"
                  }
                })
              })]
            }, pp)
          }))
        }), (0, Rp.jsx)(kg, {
          entry: op,
          buy: Op,
          canAfford: Dp,
          currency: ap
        })]
      })
    }

    function Lg(pp) {
      let {
        entry: op,
        buy: gp,
        canAfford: Zp,
        currency: Tp
      } = pp;
      const {
        meta: Op
      } = op;
      return (0, Rp.jsxs)("div", {
        className: zp()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: Op.equipped,
          LoadoutCardLocked: !Op.unlocked
        }),
        children: [!Op.unlocked && (0, Rp.jsx)(Vp.e, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Rp.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Rp.jsx)(Vp.e, {
            name: Op.icon
          })
        }), (0, Rp.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Rp.jsx)("b", {
            children: op.key
          }), (0, Rp.jsx)("small", {
            children: Op.description
          })]
        }), (0, Rp.jsx)(kg, {
          entry: op,
          buy: gp,
          canAfford: Zp,
          currency: Tp
        })]
      })
    }

    function kg(pp) {
      let {
        entry: op,
        buy: gp,
        canAfford: Zp,
        currency: Tp
      } = pp;
      const {
        t: Op
      } = (0, Wp.D)(), {
        meta: ap,
        item: Bp
      } = op, Ip = () => {
        gp(op.key, Bp)
      };
      return (0, Rp.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [ap.equipped && (0, Rp.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Rp.jsx)(Vp.e, {
            name: "check"
          }), Op("loadoutShop:equipped")]
        }), ap.unlocked && !ap.equipped && (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsx)("span", {
            className: "LoadoutCardState",
            children: ap.free ? Op("loadoutShop:free") : Op("loadoutShop:owned")
          }), (0, Rp.jsx)(Dp.d, {
            className: "LoadoutCardButton",
            disabled: !Zp,
            onClick: Ip,
            children: Op("loadoutShop:equip")
          })]
        }), !ap.unlocked && (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsxs)("span", {
            className: zp()("LoadoutPrice", {
              LoadoutPriceShort: !Zp
            }),
            children: [Tp && (0, Rp.jsx)(yg, {
              currency: Tp,
              className: "LoadoutPriceIcon"
            }), Bp.cost]
          }), (0, Rp.jsx)(Dp.m, {
            className: "LoadoutCardButton",
            disabled: !Zp,
            onClick: Ip,
            children: Op("loadoutShop:unlock")
          })]
        })]
      })
    }

    function Mg(pp) {
      let {
        shopInfo: op,
        selectedCategoryKey: gp,
        selectCategory: Zp,
        buy: Tp,
        canAfford: zp,
        currencyAmounts: Op
      } = pp;
      const {
        t: Dp
      } = (0, Wp.D)(), ap = Cg(op), {
        loadout: Bp,
        items: Ip
      } = op[gp], bp = pp => zp(pp, (0, lp.c)(pp, null)), jp = {
        buy: (pp, op) => {
          bp(op) && Tp(pp, op)
        },
        affordable: bp,
        currencyAmounts: Op
      };
      return (0, Rp.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Rp.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Rp.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Rp.jsx)("h2", {
              children: Dp("loadoutShop:title")
            }), (0, Rp.jsx)("p", {
              children: Dp("loadoutShop:subtitle")
            })]
          }), (0, Rp.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: ap.map((pp => {
              var Tp, zp;
              const {
                config: Dp
              } = pp;
              return (0, Rp.jsxs)(mp.Fragment, {
                children: ["perk" === Dp.slot && (0, Rp.jsx)(Xg, {
                  points: Dp.points,
                  reached: (null !== (Tp = null === Op || void 0 === Op || null === (zp = Op[Dp.pointsCurrency]) || void 0 === zp ? void 0 : zp.amount) && void 0 !== Tp ? Tp : 0) >= Dp.points
                }), (0, Rp.jsx)(mg, {
                  slot: pp,
                  items: op[pp.categoryKey].items,
                  selected: pp.categoryKey === gp,
                  onClick: () => {
                    Zp(pp.categoryKey)
                  }
                })]
              }, pp.categoryKey)
            }))
          }), (0, Rp.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            children: ["gun" === (null === Bp || void 0 === Bp ? void 0 : Bp.slot) && (0, Rp.jsx)(cg, {
              items: Ip,
              ...jp
            }), "perk" === (null === Bp || void 0 === Bp ? void 0 : Bp.slot) && (0, Rp.jsxs)(Rp.Fragment, {
              children: [(0, Rp.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Dp("loadoutShop:tierPicker", {
                  tier: Bp.tier,
                  points: Bp.points
                })
              }), (0, Rp.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: rg(Ip, "perk").map((pp => (0, Rp.jsx)(Lg, {
                  entry: pp,
                  buy: jp.buy,
                  canAfford: bp(pp.item),
                  currency: ng(Op, pp.item)
                }, pp.key)))
              })]
            })]
          })]
        })
      })
    }

    function ng(pp, op) {
      return op.currency ? null === pp || void 0 === pp ? void 0 : pp[op.currency] : void 0
    }

    function Xg(pp) {
      let {
        points: op,
        reached: gp
      } = pp;
      const {
        t: Zp
      } = (0, Wp.D)();
      return (0, Rp.jsxs)("div", {
        className: zp()("LoadoutStep", {
          LoadoutStepReached: gp
        }),
        title: Zp("loadoutShop:pointsTooltip", {
          points: op
        }),
        children: [(0, Rp.jsx)(Vp.e, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Rp.jsxs)("span", {
          children: [gp && (0, Rp.jsx)(Vp.e, {
            name: "check"
          }), Zp("loadoutShop:points", {
            points: op
          })]
        })]
      })
    }

    function mg(pp) {
      let {
        slot: op,
        items: gp,
        selected: Zp,
        onClick: Tp
      } = pp;
      const {
        t: Op
      } = (0, Wp.D)(), {
        config: Dp
      } = op, ap = "gun" === Dp.slot ? Wg(rg(gp, "gun")) : Wg(rg(gp, "perk")), Bp = "gun" === Dp.slot ? Op("loadoutShop:gun") : Op("loadoutShop:tier", {
        tier: Dp.tier
      });
      return (0, Rp.jsxs)("button", {
        type: "button",
        className: zp()("LoadoutSlot", {
          LoadoutSlotSelected: Zp,
          LoadoutSlotEmpty: !ap
        }),
        "data-pad-tab": !0,
        "data-pad-selected": Zp ? "true" : void 0,
        "aria-pressed": Zp,
        onClick: Tp,
        children: [(0, Rp.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === ap || void 0 === ap ? void 0 : ap.meta.kind) && (0, Rp.jsx)(vp.b, {
            itemName: ap.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === ap || void 0 === ap ? void 0 : ap.meta.kind) && (0, Rp.jsx)(Vp.e, {
            name: ap.meta.icon
          }), !ap && (0, Rp.jsx)(Vp.e, {
            name: "plus"
          })]
        }), (0, Rp.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Rp.jsx)("small", {
            children: Bp
          }), (0, Rp.jsx)("b", {
            children: ap ? ap.key : Op("gun" === Dp.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function Wg(pp) {
      var op;
      return null !== (op = pp.find((pp => pp.meta.equipped))) && void 0 !== op ? op : null
    }

    function cg(pp) {
      let {
        items: op,
        buy: gp,
        affordable: Zp,
        currencyAmounts: Tp
      } = pp;
      const {
        t: zp
      } = (0, Wp.D)(), Op = rg(op, "gun"), Dp = Wg(Op), ap = {};
      for (const {
          meta: jp
        }
        of Op) {
        const pp = bg.d.get(`${jp.gun}GunStats`),
          op = Sg(jp.gun, pp);
        op && (ap[jp.gun] = op)
      }
      const Bp = function(pp) {
          const op = {},
            gp = {};
          for (const Tp of vg) {
            op[Tp] = -1 / 0, gp[Tp] = 1 / 0;
            for (const Zp in pp) op[Tp] = Math.max(op[Tp], pp[Zp][Tp]), gp[Tp] = Math.min(gp[Tp], pp[Zp][Tp])
          }
          const Zp = {};
          for (const Tp in pp) {
            Zp[Tp] = {};
            for (const zp of vg) Zp[Tp][zp] = Math.max(.06, Fg(zp, pp[Tp][zp], op[zp], gp[zp]))
          }
          return Zp
        }(ap),
        Ip = Dp ? ap[Dp.meta.gun] : void 0,
        [lp, bp] = zp("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Rp.jsxs)(Rp.Fragment, {
        children: [Dp && (0, Rp.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [lp, (0, Rp.jsx)("b", {
            className: "LoadoutGold",
            children: Dp.key
          }), bp]
        }), (0, Rp.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Op.map((pp => (0, Rp.jsx)(Jg, {
            entry: pp,
            stats: ap[pp.meta.gun],
            bars: Bp[pp.meta.gun],
            compared: pp.meta.equipped ? void 0 : Ip,
            buy: gp,
            canAfford: Zp(pp.item),
            currency: ng(Tp, pp.item)
          }, pp.key)))
        })]
      })
    }
    var Gg = gp(18),
      wg = gp(2348),
      Pg = gp(38261),
      Hg = gp(1205),
      ug = gp(6170),
      Yg = gp(38265);

    function xg(pp, op, gp) {
      const Zp = pp.filter((pp => pp !== op));
      return Zp.splice(gp, 0, op), Zp
    }

    function Qg(pp, op) {
      return pp.length === op.length && pp.every(((pp, gp) => pp === op[gp]))
    }
    var Eg = gp(38272);

    function hg(pp) {
      let {
        count: op,
        max: gp,
        canReset: Tp,
        onReset: Op,
        onDone: Dp
      } = pp;
      const {
        t: ap
      } = (0, Wp.D)(), [Bp, Ip] = (0, mp.useState)(!1);
      return (0, mp.useEffect)((() => {
        if (!Bp) return;
        const pp = window.setTimeout((() => {
          Ip(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(pp)
        }
      }), [Bp]), (0, Rp.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Rp.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: ap("bedwarsShop:editing")
        }), (0, Rp.jsxs)(Zp.b, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: zp()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: op >= gp
          }),
          title: ap("bedwarsShop:pinnedCount", {
            pinned: op,
            max: gp
          }),
          children: [(0, Rp.jsx)(Vp.e, {
            name: "thumbs-up"
          }), op, "/", gp]
        }), (0, Rp.jsxs)(Zp.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: zp()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Bp
          }),
          disabled: !Tp,
          "aria-label": ap("bedwarsShop:resetQuickBuy"),
          title: ap("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Bp ? (Ip(!1), Op()) : Ip(!0)
          },
          children: [(0, Rp.jsx)(Vp.e, {
            name: "rotate-left"
          }), Bp && ap("bedwarsShop:resetConfirm")]
        }), (0, Rp.jsxs)(Zp.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: Dp,
          children: [(0, Rp.jsx)(Vp.e, {
            name: "check"
          }), ap("bedwarsShop:done")]
        })]
      })
    }
    var tg = gp(2561),
      eg = gp(38277),
      fg = gp(1977);

    function Kg(pp) {
      let {
        item: op,
        state: gp,
        currency: Zp
      } = pp;
      const {
        t: Tp
      } = (0, Wp.D)();
      if ("done" === gp || "lost" === gp) {
        var zp;
        const pp = null === (zp = op.bedwars) || void 0 === zp ? void 0 : zp.tiers,
          Zp = void 0 !== pp && pp.owned >= pp.total;
        return (0, Rp.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Rp.jsx)(Vp.e, {
            name: "done" === gp ? "check" : "xmark"
          }), Zp && Tp("bedwarsShop:max"), !Zp && op.buyButtonText && (0, Rp.jsx)(Mp.d, {
            text: op.buyButtonText
          })]
        })
      }
      return (0, Rp.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [Zp && (0, Rp.jsx)(yg, {
          currency: Zp,
          className: "BedwarsTilePriceIcon"
        }), (0, Rp.jsx)("b", {
          children: (0, lp.c)(op, null)
        }), "short" === gp && (0, Rp.jsx)(Vp.e, {
          name: "lock"
        })]
      })
    }

    function Ng(pp) {
      let {
        paid: op,
        price: gp
      } = pp;
      return (0, Rp.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, Rp.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * op / gp + "%"
          }
        }), (0, Rp.jsxs)("b", {
          children: [op, "/", gp]
        })]
      })
    }

    function pZ(pp) {
      var op;
      let {
        item: gp
      } = pp;
      return (0, Rp.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Rp.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [gp.image && (0, Rp.jsx)(Fp, {
            item: gp
          }), (null !== (op = gp.amount) && void 0 !== op ? op : 0) > 1 && (0, Rp.jsx)("b", {
            className: "BedwarsTileAmount",
            children: gp.amount
          })]
        })
      })
    }

    function oZ(pp) {
      var op, gp, Tp, Op, Dp, ap;
      let {
        itemKey: Bp,
        keyCode: Ip,
        touch: lp,
        item: bp,
        state: jp,
        currency: qp,
        waiting: Cp,
        actions: ip
      } = pp;
      const {
        t: Up
      } = (0, Wp.D)(), rp = (0, mp.useRef)(null), dp = (0, mp.useRef)({
        itemKey: Bp,
        state: jp,
        actions: ip
      });
      dp.current = {
        itemKey: Bp,
        state: jp,
        actions: ip
      };
      const vp = (0, mp.useRef)(null),
        Sp = (0, mp.useRef)(0),
        Fp = (0, mp.useRef)(0),
        Ap = (0, mp.useRef)(null),
        yp = (0, mp.useRef)(!1),
        sp = !0 === (null === (op = bp.bedwars) || void 0 === op ? void 0 : op.stackable),
        Jp = null === (gp = bp.bedwars) || void 0 === gp ? void 0 : gp.board,
        Lp = () => {
          var pp, op;
          window.clearTimeout(Sp.current), window.clearInterval(Fp.current), null === (pp = Ap.current) || void 0 === pp || pp.abort(), Ap.current = null, vp.current = null, null === (op = rp.current) || void 0 === op || op.classList.remove("BedwarsTileHolding")
        };
      (0, mp.useEffect)((() => Lp), []);
      return (0, Rp.jsxs)("button", {
        ref: rp,
        type: "button",
        className: zp()("BedwarsTile", `BedwarsTile-${jp}`),
        "data-key-code": null !== Ip && void 0 !== Ip ? Ip : void 0,
        "aria-disabled": "done" === jp || "lost" === jp || void 0,
        "data-pad-repeat": null !== (Tp = (0, Pp.b)(bp)) && void 0 !== Tp ? Tp : void 0,
        "data-pad-repeat-wait": Cp || void 0,
        onPointerDown: pp => {
          if (pp.button > 0 || (0, wp.o)(pp.nativeEvent)) return;
          Lp(), yp.current = !1, vp.current = {
            x: pp.clientX,
            y: pp.clientY
          };
          const op = "mouse" !== pp.pointerType;
          Sp.current = window.setTimeout((() => {
            (pp => {
              const op = rp.current;
              if (!vp.current || !op) return;
              const gp = sp && "buy" === dp.current.state;
              if ((gp || pp) && (yp.current = !0, pp && dp.current.actions.showTip(dp.current.itemKey, op), gp && dp.current.actions.attempt(dp.current.itemKey, op, !1))) {
                op.classList.add("BedwarsTileHolding");
                const pp = new AbortController;
                window.addEventListener("pointerdown", Lp, {
                  capture: !0,
                  signal: pp.signal
                }), window.addEventListener("blur", Lp, {
                  signal: pp.signal
                }), document.addEventListener("visibilitychange", Lp, {
                  signal: pp.signal
                }), Ap.current = pp;
                let gp = 0;
                Fp.current = window.setInterval((() => {
                  (++gp > 16 || !dp.current.actions.attempt(dp.current.itemKey, op, !0)) && Lp()
                }), 250)
              }
            })(op)
          }), 380)
        },
        onPointerMove: pp => {
          const op = vp.current;
          !op || yp.current || (0, fg.d)(op, pp) || window.clearTimeout(Sp.current)
        },
        onPointerUp: Lp,
        onPointerCancel: Lp,
        onPointerLeave: pp => {
          Lp(), "mouse" === pp.pointerType && ip.showTip(null, null)
        },
        onPointerEnter: pp => {
          "mouse" === pp.pointerType && rp.current && ip.showTip(Bp, rp.current)
        },
        onContextMenu: pp => {
          pp.preventDefault()
        },
        onClick: pp => {
          const op = yp.current && pp.detail > 0;
          pp.detail > 0 && (yp.current = !1), op || rp.current && ip.attempt(Bp, rp.current, !1)
        },
        children: [(Ip || lp || bp.badge) && (0, Rp.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Ip && (0, Rp.jsx)(tg.c, {
            keyCode: Ip,
            padHidesKey: !0
          }), lp && (0, Rp.jsx)(Zp.b, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "aria-hidden": "true",
            onPointerDown: pp => {
              pp.stopPropagation()
            },
            onClick: pp => {
              pp.stopPropagation(), ip.showTip(Bp, rp.current)
            },
            children: (0, Rp.jsx)(Vp.e, {
              name: "circle-info"
            })
          }), bp.badge && (0, Rp.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Rp.jsx)(Mp.d, {
              text: bp.badge.text
            })
          })]
        }), (null === (Op = bp.bedwars) || void 0 === Op ? void 0 : Op.tiers) && (0, Rp.jsx)(eg.d, {
          owned: bp.bedwars.tiers.owned,
          total: bp.bedwars.tiers.total
        }), (0, Rp.jsx)(pZ, {
          item: bp
        }), (0, Rp.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Jp && Up(`bedwarsShop:${Jp}`), !Jp && (0, Rp.jsx)(Mp.d, {
            text: null !== (Dp = bp.customTitle) && void 0 !== Dp ? Dp : Bp
          })]
        }), Jp && (0, Rp.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Rp.jsx)(Mp.d, {
            text: bp.description
          })
        }), (null === (ap = bp.bedwars) || void 0 === ap ? void 0 : ap.chipIn) && (0, Rp.jsx)(Ng, {
          paid: bp.bedwars.chipIn.paid,
          price: bp.bedwars.chipIn.price
        }), (0, Rp.jsx)(Kg, {
          item: bp,
          state: jp,
          currency: qp
        })]
      })
    }

    function gZ(pp) {
      pp.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function ZZ(pp) {
      var op, gp;
      let {
        itemKey: Zp,
        item: Tp,
        className: Op,
        corner: Dp,
        extra: ap,
        bar: Bp,
        ...Ip
      } = pp;
      return (0, Rp.jsxs)("button", {
        type: "button",
        className: zp()("BedwarsTile", "BedwarsEditTile", Op),
        onContextMenu: pp => {
          pp.preventDefault()
        },
        ...Ip,
        children: [(0, Rp.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Dp
        }), ap, (null === (op = Tp.bedwars) || void 0 === op ? void 0 : op.tiers) && (0, Rp.jsx)(eg.d, {
          owned: Tp.bedwars.tiers.owned,
          total: Tp.bedwars.tiers.total
        }), (0, Rp.jsx)(pZ, {
          item: Tp
        }), (0, Rp.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Rp.jsx)(Mp.d, {
            text: null !== (gp = Tp.customTitle) && void 0 !== gp ? gp : Zp
          })
        }), Bp]
      })
    }

    function TZ(pp) {
      let {
        shopInfo: op,
        categoryKey: gp,
        editable: Tp,
        draft: Op,
        setDraft: Dp,
        touch: ap,
        tileStateOf: Bp,
        currencyOf: Ip,
        keyCodes: lp
      } = pp;
      const {
        t: bp
      } = (0, Wp.D)(), jp = Tp.maxPins, [qp, Cp] = (0, mp.useState)(null), ip = null !== qp && Op.includes(qp) ? qp : null, Up = function(pp) {
        const [op, gp] = (0, mp.useState)(null), Zp = (0, mp.useRef)(null), Tp = (0, mp.useRef)(null), zp = (0, mp.useRef)(!1), Op = (0, mp.useRef)(pp);
        return Op.current = pp, (0, mp.useEffect)((() => () => {
          var pp;
          null === (pp = Tp.current) || void 0 === pp || pp.abort()
        }), []), {
          dragging: op,
          ghostRef: Zp,
          onPointerDown: (pp, op) => {
            var Dp;
            if (zp.current = !1, op.button > 0 || (0, wp.o)(op.nativeEvent)) return;
            null === (Dp = Tp.current) || void 0 === Dp || Dp.abort();
            const ap = new AbortController;
            Tp.current = ap;
            const Bp = {
                x: op.clientX,
                y: op.clientY
              },
              Ip = op.pointerId;
            let lp = !1;
            window.addEventListener("pointermove", (op => {
              if (op.pointerId !== Ip || !lp && (0, fg.d)(Bp, op)) return;
              lp || (lp = !0, gp({
                pin: pp,
                x: op.clientX,
                y: op.clientY
              }));
              const Tp = Zp.current;
              Tp && (Tp.style.left = `${op.clientX}px`, Tp.style.top = `${op.clientY}px`), Op.current(pp, op.clientX, op.clientY)
            }), {
              signal: ap.signal
            });
            const bp = pp => {
              pp.pointerId === Ip && (ap.abort(), lp && (zp.current = !0, gp(null)))
            };
            window.addEventListener("pointerup", bp, {
              signal: ap.signal
            }), window.addEventListener("pointercancel", bp, {
              signal: ap.signal
            })
          },
          endsDrag: () => {
            const pp = zp.current;
            return zp.current = !1, pp
          }
        }
      }(((pp, op, gp) => {
        var Zp;
        const Tp = null === (Zp = document.elementFromPoint(op, gp)) || void 0 === Zp ? void 0 : Zp.closest("[data-qb-slot]"),
          zp = Tp ? Math.min(Number(Tp.dataset.qbSlot), Op.length - 1) : -1; - 1 !== zp && Op[zp] !== pp && Dp(xg(Op, pp, zp))
      })), rp = op[gp].items;
      if (gp !== Tp.categoryKey) return (0, Rp.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, Yg.E)(rp).map((pp => {
          var op;
          const gp = rp[pp],
            Zp = null === (op = gp.bedwars) || void 0 === op ? void 0 : op.pin,
            Tp = void 0 !== Zp && Op.includes(Zp);
          return (0, Rp.jsx)(ZZ, {
            itemKey: pp,
            item: gp,
            className: zp()({
              BedwarsEditTilePinned: Tp,
              BedwarsEditTileOff: void 0 === Zp || !Tp && Op.length >= jp
            }),
            "aria-disabled": void 0 === Zp || void 0,
            "aria-pressed": Tp,
            corner: null,
            bar: (0, Rp.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Rp.jsx)(Vp.e, {
                name: Tp ? "check" : "plus"
              }), bp(Tp ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: pp => {
              const op = void 0 === Zp ? null : function(pp, op, gp) {
                return pp.includes(op) ? pp.filter((pp => pp !== op)) : pp.length < gp ? [...pp, op] : null
              }(Op, Zp, jp);
              op ? Dp(op) : gZ(pp.currentTarget)
            }
          }, pp)
        }))
      });
      const dp = function(pp) {
          const op = new Map;
          for (const {
              categoryKey: Zp,
              tab: Tp
            }
            of(0, Yg.g)(pp)) {
            if (null === Tp || "quickBuy" === Tp) continue;
            const zp = pp[Zp].items;
            for (const pp in zp) {
              var gp;
              const Tp = null === (gp = zp[pp].bedwars) || void 0 === gp ? void 0 : gp.pin;
              void 0 === Tp || op.has(Tp) || op.set(Tp, {
                categoryKey: Zp,
                itemKey: pp
              })
            }
          }
          return op
        }(op),
        vp = Op.flatMap((pp => {
          const gp = dp.get(pp);
          return gp ? [{
            pin: pp,
            ...gp,
            item: op[gp.categoryKey].items[gp.itemKey]
          }] : []
        })),
        Sp = function(pp) {
          return (0, Yg.E)(pp).filter((op => {
            var gp;
            return void 0 === (null === (gp = pp[op].bedwars) || void 0 === gp ? void 0 : gp.pin)
          }))
        }(rp),
        Ap = Math.max(0, jp - vp.length),
        yp = Up.dragging && dp.get(Up.dragging.pin),
        sp = pp => {
          null !== ip && Dp(xg(Op, ip, Math.min(pp, Op.length - 1))), Cp(null)
        };
      return (0, Rp.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [vp.map(((pp, op) => {
          var gp, Tp;
          let {
            pin: jp,
            itemKey: qp,
            item: rp
          } = pp;
          const dp = ap ? null : null !== (gp = lp[op]) && void 0 !== gp ? gp : null;
          return (0, Rp.jsx)(ZZ, {
            itemKey: qp,
            item: rp,
            className: zp()("BedwarsEditTileMovable", `BedwarsTile-${Bp(rp)}`, {
              BedwarsEditTileSelected: ip === jp,
              BedwarsEditTileDragging: (null === (Tp = Up.dragging) || void 0 === Tp ? void 0 : Tp.pin) === jp
            }),
            "data-qb-slot": op,
            "data-pad-key": `quickBuy-${jp}`,
            "aria-pressed": ip === jp,
            corner: (0, Rp.jsxs)(Rp.Fragment, {
              children: [dp && (0, Rp.jsx)(tg.c, {
                keyCode: dp,
                padHidesKey: !0
              }), ap && (0, Rp.jsx)(Vp.e, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Rp.jsx)(Zp.b, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "aria-label": bp("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: pp => {
                pp.stopPropagation()
              },
              onClick: pp => {
                pp.stopPropagation(), Cp(null), Dp(Op.filter((pp => pp !== jp)))
              },
              children: (0, Rp.jsx)(Vp.e, {
                name: "xmark"
              })
            }),
            bar: (0, Rp.jsx)(Kg, {
              item: rp,
              state: Bp(rp),
              currency: Ip(rp)
            }),
            onPointerDown: pp => {
              Up.onPointerDown(jp, pp)
            },
            onClick: () => {
              Up.endsDrag() || (null === ip || ip === jp ? Cp(ip === jp ? null : jp) : sp(op))
            }
          }, jp)
        })), Sp.map(((pp, op) => {
          var gp;
          const Zp = rp[pp],
            Tp = ap ? null : null !== (gp = lp[vp.length + op]) && void 0 !== gp ? gp : null;
          return (0, Rp.jsx)(ZZ, {
            itemKey: pp,
            item: Zp,
            className: zp()("BedwarsEditTileLocked", `BedwarsTile-${Bp(Zp)}`),
            "data-qb-slot": vp.length + op,
            title: bp("bedwarsShop:luckyLocked"),
            corner: (0, Rp.jsxs)(Rp.Fragment, {
              children: [Tp && (0, Rp.jsx)(tg.c, {
                keyCode: Tp,
                padHidesKey: !0
              }), Zp.badge && (0, Rp.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Rp.jsx)(Mp.d, {
                  text: Zp.badge.text
                })
              })]
            }),
            extra: (0, Rp.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Rp.jsx)(Vp.e, {
                name: "lock"
              })
            }),
            bar: (0, Rp.jsx)(Kg, {
              item: Zp,
              state: Bp(Zp),
              currency: Ip(Zp)
            }),
            onClick: pp => {
              null === ip ? gZ(pp.currentTarget) : sp(Op.length - 1)
            }
          }, pp)
        })), Array.from({
          length: Ap
        }, ((pp, op) => (0, Rp.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": vp.length + Sp.length + op,
          children: (0, Rp.jsx)(Vp.e, {
            name: "plus"
          })
        }, op))), Up.dragging && yp && (0, Rp.jsx)("span", {
          ref: Up.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Up.dragging.x,
            top: Up.dragging.y
          },
          children: (0, Rp.jsx)(Fp, {
            item: op[yp.categoryKey].items[yp.itemKey]
          })
        })]
      })
    }
    var zZ = gp(2643);
    const OZ = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      DZ = new Map([
        [zZ.i, "shield-halved"],
        [zZ.k, "gavel"],
        [zZ.n, "hammer"]
      ]);

    function aZ(pp) {
      let {
        tabs: op,
        labels: gp,
        named: Tp,
        selectedCategoryKey: Op,
        selectCategory: Dp,
        traderDot: ap,
        disabled: Bp,
        editKey: Ip,
        manageLobby: lp
      } = pp;
      const {
        t: bp
      } = (0, Wp.D)();
      return (0, Rp.jsxs)("nav", {
        className: zp()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: Tp
        }),
        "data-pad-tabs": "2",
        children: [op.map(((pp, op) => {
          var Ip;
          const {
            categoryKey: lp,
            tab: bp
          } = pp, jp = lp === Op, qp = gp[op];
          return (0, Rp.jsxs)(Zp.b, {
            level: 2,
            surface: "raised",
            as: "button",
            type: "button",
            className: zp()("BedwarsShopTab", {
              BedwarsShopTabSelected: jp
            }),
            "aria-label": Tp ? void 0 : qp,
            title: Tp ? void 0 : qp,
            "aria-pressed": jp,
            disabled: Bp(pp),
            "data-pad-tab": !0,
            "data-pad-selected": jp ? "true" : void 0,
            "data-pad-default-focus": jp && (0, Pp.c)(lp) || void 0,
            onClick: () => {
              Dp(lp)
            },
            children: [(0, Rp.jsx)(Vp.e, {
              name: null === bp ? null !== (Ip = DZ.get(lp)) && void 0 !== Ip ? Ip : "list" : OZ[bp]
            }), Tp && (0, Rp.jsx)("span", {
              className: "BedwarsShopTabName",
              children: qp
            }), (0, Yg.u)(bp) && !jp && ap && (0, Rp.jsx)(Lp.e, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, lp)
        })), Ip && (0, Rp.jsx)(Zp.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: zp()("BedwarsShopTab", {
            BedwarsShopTabSelected: Ip.editing
          }),
          "aria-label": bp(Ip.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: bp(Ip.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Ip.editing,
          disabled: Ip.disabled,
          onClick: Ip.toggle,
          children: (0, Rp.jsx)(Vp.e, {
            name: Ip.editing ? "check" : "pen"
          })
        }), lp && (0, Rp.jsx)(Zp.b, {
          level: 2,
          surface: "raised",
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": bp("lobbyManageEntry:manageLobby"),
          title: bp("lobbyManageEntry:manageLobby"),
          onClick: lp,
          "data-pad-destructive": !0,
          children: (0, Rp.jsx)(Vp.e, {
            name: "users-gear"
          })
        })]
      })
    }

    function BZ(pp) {
      var op;
      const gp = function(pp) {
          var op;
          const gp = (0, Yg.g)(pp).find((pp => {
              let {
                tab: op
              } = pp;
              return "quickBuy" === op
            })),
            Zp = gp && (null === (op = pp[gp.categoryKey].bedwars) || void 0 === op ? void 0 : op.quickBuy);
          return gp && Zp ? {
            categoryKey: gp.categoryKey,
            ...Zp
          } : null
        }(pp),
        [Zp, Tp] = (0, mp.useState)(null),
        zp = (0, mp.useRef)(Zp);
      zp.current = Zp;
      const Op = null === gp || void 0 === gp ? void 0 : gp.pins,
        Dp = (0, mp.useRef)(Op);
      Dp.current = Op;
      const [ap, Bp] = (0, mp.useState)(null), Ip = () => {
        var pp;
        const op = zp.current;
        if (!op) return null;
        const gp = null !== (pp = Dp.current) && void 0 !== pp ? pp : op.from;
        return Qg(op.pins, op.from) || Qg(op.pins, gp) ? null : (bp.gameBridge.send("saveBedwarsQuickBuy", {
          pins: op.pins
        }), gp)
      }, lp = () => {
        const pp = Ip();
        pp && Bp(pp), Tp(null)
      }, jp = null !== gp;
      (0, mp.useEffect)((() => {
        !jp && zp.current && lp()
      }), [jp]), (0, mp.useEffect)((() => () => {
        Ip()
      }), []);
      const qp = null !== ap && void 0 !== Op && Qg(Op, ap);
      return ap && !qp && Bp(null), {
        editable: gp,
        saving: qp,
        draft: null !== (op = null === Zp || void 0 === Zp ? void 0 : Zp.pins) && void 0 !== op ? op : null,
        setDraft: pp => {
          Tp((op => op && {
            from: op.from,
            pins: pp
          }))
        },
        start: () => {
          gp && Tp({
            from: gp.pins,
            pins: [...gp.pins]
          })
        },
        finish: lp
      }
    }

    function IZ(pp) {
      let {
        scrollerRef: op
      } = pp;
      const gp = (0, mp.useRef)(null),
        Tp = (0, mp.useRef)(null);
      (0, mp.useEffect)((() => {
        const pp = op.current,
          Zp = gp.current,
          zp = Tp.current;
        if (!pp || !Zp || !zp) return;
        const Op = () => {
          const op = pp.clientHeight / Math.max(1, pp.scrollHeight);
          Zp.classList.toggle("BedwarsShopScrollbarIdle", pp.scrollHeight - pp.clientHeight <= 1);
          const gp = Math.max(28, Math.round(Zp.clientHeight * Math.min(1, op))),
            Tp = Math.max(1, pp.scrollHeight - pp.clientHeight);
          zp.style.height = `${gp}px`, zp.style.transform = `translateY(${Math.round((Zp.clientHeight-gp)*pp.scrollTop/Tp)}px)`
        };
        Op(), pp.addEventListener("scroll", Op, {
          passive: !0
        });
        const Dp = new ResizeObserver(Op);
        return Dp.observe(pp), pp.firstElementChild && Dp.observe(pp.firstElementChild), () => {
          pp.removeEventListener("scroll", Op), Dp.disconnect()
        }
      }), [op]);
      return (0, Rp.jsx)("div", {
        ref: gp,
        className: "BedwarsShopScrollbar",
        onPointerDown: pp => {
          const gp = op.current,
            Zp = Tp.current;
          if (!gp || !Zp || pp.target !== pp.currentTarget) return;
          const zp = pp.clientY < Zp.getBoundingClientRect().top;
          gp.scrollBy({
            top: (zp ? -1 : 1) * gp.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Rp.jsx)(Zp.b, {
          level: 2,
          surface: "control",
          ref: Tp,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: pp => {
            const Zp = op.current,
              zp = gp.current,
              Op = Tp.current;
            if (!Zp || !zp || !Op) return;
            pp.preventDefault(), pp.stopPropagation(), Op.setPointerCapture(pp.pointerId);
            const Dp = pp.clientY,
              ap = Zp.scrollTop,
              Bp = (Zp.scrollHeight - Zp.clientHeight) / Math.max(1, zp.clientHeight - Op.offsetHeight),
              Ip = pp => {
                Zp.scrollTop = ap + (pp.clientY - Dp) * Bp
              },
              lp = () => {
                Op.removeEventListener("pointermove", Ip), Op.removeEventListener("pointerup", lp), Op.removeEventListener("pointercancel", lp)
              };
            Op.addEventListener("pointermove", Ip), Op.addEventListener("pointerup", lp), Op.addEventListener("pointercancel", lp)
          }
        })
      })
    }
    var lZ = gp(38292),
      bZ = gp(4554),
      jZ = gp(38286);

    function qZ(pp) {
      let {
        currencyAmounts: op,
        fx: gp,
        onFxEnd: Zp
      } = pp;
      return (0, Rp.jsx)("div", {
        className: "BedwarsShopWallet",
        children: op && CZ(Object.keys(op)).map((pp => {
          const Tp = op[pp];
          return Tp.hidden ? null : (0, Rp.jsx)(iZ, {
            currency: pp,
            info: Tp,
            fx: gp.filter((op => op.currency === pp)),
            onFxEnd: Zp
          }, pp)
        }))
      })
    }

    function CZ(pp) {
      const op = pp => {
        const op = jZ.c.indexOf(pp);
        return -1 === op ? jZ.c.length : op
      };
      return [...pp].sort(((pp, gp) => op(pp) - op(gp)))
    }

    function iZ(pp) {
      var op;
      let {
        currency: gp,
        info: Tp,
        fx: Op,
        onFxEnd: Dp
      } = pp;
      const ap = (0, mp.useRef)(null),
        Bp = (0, mp.useRef)(null);
      (0, bZ.g)(gp, Bp);
      const Ip = (0, bZ.j)(gp, Tp.amount),
        lp = null === (op = Op.findLast((pp => null === pp.amount))) || void 0 === op ? void 0 : op.id;
      return (0, mp.useEffect)((() => {
        var pp;
        void 0 !== lp && (null === (pp = ap.current) || void 0 === pp || pp.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [lp]), (0, Rp.jsxs)(Zp.b, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: ap,
        className: zp()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Ip
        }),
        title: gp,
        children: [(0, Rp.jsx)(yg, {
          currency: Tp,
          className: "BedwarsShopChipIcon",
          iconRef: Bp
        }), (0, Rp.jsx)("b", {
          children: (0, lZ.d)(Ip, 4)
        }), Op.map((pp => (0, Rp.jsx)("i", {
          className: null === pp.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Dp(pp.id)
          },
          children: null !== pp.amount && `-${pp.amount}`
        }, pp.id)))]
      })
    }
    var UZ = gp(38299);
    const rZ = ["upgrades", "luckyUpgrades"],
      dZ = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function VZ(pp) {
      var op, gp, Tp;
      const {
        shopInfo: Op,
        selectedCategoryKey: Dp,
        selectCategory: ap,
        canAfford: Bp,
        currencyAmounts: Ip,
        awaitingPurchase: bp,
        message: jp,
        renderCategoryRows: qp,
        manageLobby: Cp
      } = pp, {
        t: ip
      } = (0, Wp.D)(), {
        isTouchScreen: Up
      } = (0, Gg.m)(["isTouchScreen"]), rp = !0 === (null === (op = (0, Eg.g)()) || void 0 === op ? void 0 : op.goldDot), dp = (0, mp.useContext)(Pg.d), Vp = (0, Hg.p)(Yg.d), vp = (0, Yg.b)(Op, Vp), {
        rows: Sp,
        scrolls: Ap
      } = (0, Yg.y)(Op, vp), yp = (0, mp.useRef)(null), sp = (0, mp.useRef)(0), [Jp, Lp] = (0, mp.useState)(null), [kp, np] = (0, mp.useState)([]), [Xp, cp] = (0, mp.useState)([]), Gp = BZ(Op), wp = Gp.draft, Pp = (0, Yg.g)(Op), Hp = (0, mp.useRef)(null), Yp = Pp.map((pp => {
        var op;
        let {
          categoryKey: gp,
          tab: Zp
        } = pp;
        return ip(null === Zp ? null !== (op = Op[gp].customTitle) && void 0 !== op ? op : gp : `bedwarsShop:${Zp}`)
      })), xp = function(pp, op) {
        const [gp, Zp] = (0, mp.useState)(""), [Tp, zp] = (0, mp.useState)("measureIcons"), Op = (0, mp.useRef)(0);
        return (0, mp.useLayoutEffect)((() => {
          const op = pp.current,
            gp = null === op || void 0 === op ? void 0 : op.querySelector(".BedwarsShopWallet");
          if (!op || !gp) return;
          const Tp = new ResizeObserver((() => {
            Zp(`${op.offsetWidth}:${gp.offsetWidth}`)
          }));
          return Tp.observe(op), Tp.observe(gp), () => {
            Tp.disconnect()
          }
        }), [pp]), (0, mp.useLayoutEffect)((() => {
          zp("measureIcons")
        }), [gp, op]), (0, mp.useLayoutEffect)((() => {
          const op = pp.current;
          op && 0 !== op.offsetWidth && ("measureIcons" === Tp ? (Op.current = op.offsetHeight, zp("measureNames")) : "measureNames" === Tp && zp(op.offsetHeight > Op.current || op.scrollWidth > op.clientWidth + 1 ? "icons" : "names"))
        }), [Tp, gp, pp]), "names" === Tp || "measureNames" === Tp
      }(Hp, [...Yp, Cp && "manageLobby", Gp.editable && "editQuickBuy", wp && "editing"].join()), Qp = null === (gp = Pp.find((pp => pp.categoryKey === Dp))) || void 0 === gp ? void 0 : gp.tab, Ep = (0, Yg.s)(null !== Qp && void 0 !== Qp ? Qp : null), hp = Op[Dp].items, tp = (0, Yg.h)(hp), ep = (0, Yg.E)(hp), fp = (0, Yg.J)(Op, Dp, Vp), Kp = pp => Bp(pp, (0, lp.c)(pp, null)), Np = pp => pp.currency ? null === Ip || void 0 === Ip ? void 0 : Ip[pp.currency] : void 0, po = (0, mp.useRef)({
        props: pp,
        items: hp,
        selectedTab: Qp
      });
      po.current = {
        props: pp,
        items: hp,
        selectedTab: Qp
      }, (0, mp.useEffect)((() => {
        var pp;
        null === (pp = yp.current) || void 0 === pp || pp.scrollTo({
          top: 0
        }), Lp(null)
      }), [Dp]), (0, ug.c)((pp => !Up && dZ.includes(pp.code) && !pp.ctrlKey && !pp.altKey && !pp.metaKey && !(0, wg.isTypingInInput)()), (pp => {
        var op, gp;
        (pp.stopPropagation(), pp.repeat) || (null === (op = yp.current) || void 0 === op || null === (gp = op.querySelector(`.BedwarsTile[data-key-code="${pp.code}"]`)) || void 0 === gp || gp.click())
      }));
      const oo = pp => {
          np((op => [...op, pp]))
        },
        go = {
          attempt: (pp, op, gp) => {
            const {
              props: Zp,
              items: Tp,
              selectedTab: zp
            } = po.current, Op = Tp[pp];
            if (!Op) return !1;
            if (gp && Zp.awaitingPurchase) return !0;
            const Dp = (0, lp.c)(Op, null),
              ap = (0, Yg.H)(Op, Zp.canAfford(Op, Dp));
            if ("buy" !== ap) return op.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === ap && Op.currency && oo({
              id: sp.current++,
              currency: Op.currency,
              amount: null
            }), !1;
            Zp.buy(pp, Op), op.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Op.currency && Dp > 0 && oo({
              id: sp.current++,
              currency: Op.currency,
              amount: Dp
            });
            const Bp = op.querySelector(".BedwarsTileArtBox");
            if (Bp && zp && !rZ.includes(zp)) {
              const pp = Bp.getBoundingClientRect(),
                op = {
                  id: sp.current++,
                  item: Op,
                  left: pp.left,
                  top: pp.top,
                  size: pp.width,
                  drop: window.innerHeight - pp.top
                };
              cp((pp => [...pp, op]))
            }
            return !0
          },
          showTip: (pp, op) => {
            if (null === pp || null === op) return void Lp(null);
            const gp = op.getBoundingClientRect();
            Lp({
              itemKey: pp,
              left: gp.left + gp.width / 2,
              top: gp.top,
              bottom: gp.bottom
            })
          }
        },
        Zo = (pp, op, gp) => {
          var Zp;
          const Tp = hp[op];
          return (0, Rp.jsx)(oZ, {
            itemKey: op,
            keyCode: null !== (Zp = dZ[gp]) && void 0 !== Zp ? Zp : null,
            touch: Up,
            item: Tp,
            state: (0, Yg.H)(Tp, Kp(Tp)),
            currency: Np(Tp),
            waiting: bp,
            actions: go
          }, pp)
        },
        To = Gp.editable,
        zo = To && {
          editing: null !== wp,
          disabled: Gp.saving,
          toggle: () => {
            null === wp ? Gp.start() : Gp.finish(), ap(To.categoryKey)
          }
        },
        Oo = Jp ? hp[Jp.itemKey] : void 0;
      (0, UZ.j)(void 0 !== Oo, Lp);
      const Do = {
        "--bwRows": Sp,
        "--bwCols": vp.columns,
        "--bwTileMinW": `${vp.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, Rp.jsxs)("div", {
        className: zp()("BedwarsShopHost", {
          BedwarsShopTouch: Up,
          BedwarsShopScrolls: Ap,
          BedwarsShopFullTiles: vp.fullTiles
        }),
        style: Do,
        children: [(0, Rp.jsxs)(Zp.b, {
          level: 3,
          surface: "panel",
          className: zp()("BedwarsShop", {
            BedwarsShopEditing: wp
          }),
          children: [(0, Rp.jsx)("div", {
            ref: dp,
            className: "BedwarsShopClose"
          }), (0, Rp.jsxs)("header", {
            ref: Hp,
            className: "BedwarsShopHead",
            children: [(0, Rp.jsx)(aZ, {
              tabs: Pp,
              labels: Yp,
              named: xp,
              selectedCategoryKey: Dp,
              selectCategory: ap,
              traderDot: rp,
              disabled: pp => {
                let {
                  categoryKey: op,
                  tab: gp
                } = pp;
                return null !== wp && ! function(pp, op) {
                  return "quickBuy" === pp || Object.values(op).some((pp => {
                    var op;
                    return void 0 !== (null === (op = pp.bedwars) || void 0 === op ? void 0 : op.pin)
                  }))
                }(gp, Op[op].items)
              },
              editKey: zo,
              manageLobby: Cp
            }), wp && To && zo && (0, Rp.jsx)(hg, {
              count: wp.length,
              max: To.maxPins,
              canReset: !Qg(wp, To.defaults),
              onReset: () => {
                Gp.setDraft([...To.defaults])
              },
              onDone: zo.toggle
            }), !wp && (0, Rp.jsx)(qZ, {
              currencyAmounts: Ip,
              fx: kp,
              onFxEnd: pp => {
                np((op => op.filter((op => op.id !== pp))))
              }
            })]
          }), (0, Rp.jsxs)(Zp.b, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            children: [(0, Rp.jsx)("div", {
              ref: yp,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              onScroll: () => {
                Lp(null)
              },
              children: (0, Rp.jsxs)("div", {
                className: zp()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, Yg.l)(hp)
                }),
                children: [Ep && (0, Rp.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: qp()
                }), tp.length > 0 && (0, Rp.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": tp.length
                  },
                  children: tp.map(((pp, op) => {
                    let {
                      stat: gp,
                      itemKey: Zp
                    } = pp;
                    return Zo(gp, Zp, op)
                  }))
                }), wp && To && !Ep && (0, Rp.jsx)(TZ, {
                  shopInfo: Op,
                  categoryKey: Dp,
                  editable: To,
                  draft: wp,
                  setDraft: Gp.setDraft,
                  touch: Up,
                  tileStateOf: pp => (0, Yg.H)(pp, Kp(pp)),
                  currencyOf: Np,
                  keyCodes: dZ
                }, Dp), !wp && !Ep && (0, Rp.jsx)("div", {
                  className: zp()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== fp
                  }),
                  style: null === fp ? void 0 : {
                    "--bwGridRows": fp
                  },
                  children: ep.map(((pp, op) => Zo(pp, pp, tp.length + op)))
                })]
              })
            }), (0, Rp.jsx)(IZ, {
              scrollerRef: yp
            })]
          }), jp]
        }), Jp && Oo && (0, Rp.jsxs)(Zp.b, {
          level: 3,
          surface: "page",
          className: zp()("BedwarsShopTip", {
            BedwarsShopTipBelow: Jp.top < 120
          }),
          style: {
            "--bwTipX": `${Jp.left}px`,
            top: Jp.top < 120 ? Jp.bottom : Jp.top
          },
          children: [(0, Rp.jsx)("b", {
            children: (0, Rp.jsx)(Mp.d, {
              text: null !== (Tp = Oo.customTitle) && void 0 !== Tp ? Tp : Jp.itemKey
            })
          }), (0, Rp.jsx)(Mp.d, {
            text: Oo.description
          })]
        }), Xp.map((pp => (0, Rp.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: pp.left,
            top: pp.top,
            width: pp.size,
            height: pp.size,
            "--bwDrop": `${pp.drop}px`
          },
          onAnimationEnd: () => {
            cp((op => op.filter((op => op.id !== pp.id))))
          },
          children: pp.item.image && (0, Rp.jsx)(Fp, {
            item: pp.item
          })
        }, pp.id)))]
      })
    }

    function vZ(pp) {
      let {
        currency: op,
        info: gp,
        smaller: Zp,
        show: Tp
      } = pp;
      const Op = (0, mp.useRef)(null);
      (0, bZ.g)(op, Op, Tp);
      const Dp = (0, bZ.j)(op, gp.amount);
      return (0, Rp.jsxs)("div", {
        className: zp()("ShopCurrencyDiv", {
          SmallText: Zp
        }),
        children: [(0, Rp.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Rp.jsx)("div", {
            ref: Op,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: gp.iconColour
            },
            children: (0, Rp.jsx)(Ag, {
              iconName: gp.icon
            })
          }), "\xa0", (0, lZ.d)(Dp, 6)]
        }), void 0 !== gp.subtext && gp.subtext.length > 0 && (0, Rp.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Rp.jsx)(Mp.d, {
            text: gp.subtext
          })
        })]
      })
    }
    var SZ = gp(848);
    class RZ {
      constructor(pp) {
        this.info = pp
      }
      static fromShopInfo(pp) {
        const op = {};
        for (const gp in pp) {
          const Zp = !0 === pp[gp].redDot && !0 !== pp[gp].forceRemoveRedDot;
          op[gp] = {
            redDot: Zp,
            items: {}
          };
          for (const Tp in pp[gp].items) {
            const Zp = pp[gp].items[Tp],
              zp = !0 === Zp.redDot && !0 !== Zp.forceRemoveRedDot;
            op[gp].items[Tp] = {
              redDot: zp
            }
          }
        }
        return new RZ(op)
      }
      anyCategoryHasRedDots() {
        for (const pp in this.info)
          if (this.categoryHasRedDot(pp)) return !0;
        return !1
      }
      doesCategoryExist(pp) {
        return !(0, dp.G)(this.info[pp])
      }
      categoryHasRedDot(pp) {
        return !0 === this.info[pp].redDot
      }
      updateCategoryRedDot(pp, op) {
        this.info[pp].redDot = op
      }
      doesItemExist(pp, op) {
        return this.doesCategoryExist(pp) && !(0, dp.G)(this.info[pp].items[op])
      }
      itemHasRedDot(pp, op) {
        return !0 === this.info[pp].items[op].redDot
      }
      updateItemRedDot(pp, op, gp) {
        this.info[pp].items[op].redDot = gp
      }
      shallowCopy() {
        return new RZ(this.info)
      }
    }

    function FZ(pp, op) {
      return `${pp}\x1f${op}`
    }

    function AZ(pp, op, gp) {
      const Zp = RZ.fromShopInfo(pp);
      for (const Dp in pp) {
        var Tp;
        if (gp.doesCategoryExist(Dp)) {
          (null === (Tp = op[Dp]) || void 0 === Tp ? void 0 : Tp.redDot) === pp[Dp].redDot && Zp.updateCategoryRedDot(Dp, gp.categoryHasRedDot(Dp));
          for (const Tp in pp[Dp].items) {
            var zp, Op;
            gp.doesItemExist(Dp, Tp) && ((null === (zp = op[Dp]) || void 0 === zp || null === (Op = zp.items[Tp]) || void 0 === Op ? void 0 : Op.redDot) === pp[Dp].items[Tp].redDot && Zp.updateItemRedDot(Dp, Tp, gp.itemHasRedDot(Dp, Tp)))
          }
        }
      }
      return Zp
    }

    function yZ(pp, op, gp, Zp, Tp) {
      if (null !== op && !Zp) return op;
      if (null === gp || !pp[gp] || Tp && !Zp) {
        const op = (0, Yg.j)(pp);
        return op.length > 0 ? op[0] : null
      }
      return gp
    }

    function sZ(pp, op, gp) {
      if ((0, dp.G)(pp) || 0 === Object.keys(pp).length) return {
        shopInfo: {},
        redDotInfo: RZ.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: Zp,
        autoSelectCategory: Tp
      } = function(pp) {
        const op = SZ.siteUsedData[SZ.siteUsed].adConfig.showRewardedAds,
          gp = {};
        let Zp = null;
        for (const Tp in pp) {
          const zp = pp[Tp],
            Op = {};
          let Dp = !1;
          for (const pp in zp.items) {
            const gp = zp.items[pp];
            (0, lp.k)(gp, op) && (Op[pp] = gp, Dp = !0)
          }
          Dp && (gp[Tp] = {
            ...zp,
            items: Op
          }, !0 === zp.autoSelectCategory && (Zp = Tp))
        }
        return {
          shopInfo: gp,
          autoSelectCategory: Zp
        }
      }(pp);
      return {
        shopInfo: Zp,
        redDotInfo: AZ(Zp, op.shopInfo, op.redDotInfo),
        selectedCategoryKey: yZ(Zp, Tp, op.selectedCategoryKey, gp, (0, Yg.o)(Zp) && !(0, Yg.o)(op.shopInfo))
      }
    }

    function JZ(pp, op, gp, Zp, Tp) {
      const zp = {},
        Op = (pp, op, Op, Dp) => {
          var ap, Bp;
          const Ip = FZ(pp, op),
            bp = null !== (ap = gp[Ip]) && void 0 !== ap ? ap : gp[op];
          if (null !== (Bp = Dp.userInput) && void 0 !== Bp && Bp.type) switch (Dp.userInput.type) {
            case "dropdown": {
              var jp;
              const pp = !bp || !Dp.userInput.dropdownOptions.some((pp => (0, lp.d)(pp) === bp)),
                op = Dp.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Op || void 0 === Op || null === (jp = Op.userInput) || void 0 === jp ? void 0 : jp.type) || JSON.stringify(Op.userInput.dropdownOptions) !== JSON.stringify(Dp.userInput.dropdownOptions)),
                gp = Dp.userInput,
                Zp = !(0, dp.G)(gp.initialValue) && gp.dropdownOptions.some((pp => (0, lp.d)(pp) === gp.initialValue));
              var qp;
              if (pp || op)
                if (Zp) zp[Ip] = null !== (qp = Dp.userInput.initialValue) && void 0 !== qp ? qp : null;
                else Dp.userInput.dropdownOptions.length > 0 ? zp[Ip] = (0, lp.d)(Dp.userInput.dropdownOptions[0]) : zp[Ip] = null;
              else zp[Ip] = bp;
              return
            }
            case "text":
            case "number":
              var Cp, ip, Up;
              if ((null === Op || void 0 === Op ? void 0 : Op.userInput) !== Dp.userInput) zp[Ip] = null !== (Cp = null !== (ip = Dp.userInput.initialValue) && void 0 !== ip ? ip : bp) && void 0 !== Cp ? Cp : "";
              else zp[Ip] = null !== (Up = null !== bp && void 0 !== bp ? bp : Dp.userInput.initialValue) && void 0 !== Up ? Up : "";
              return;
            case "color":
              var rp, Vp, vp;
              if ((null === Op || void 0 === Op ? void 0 : Op.userInput) !== Dp.userInput) zp[Ip] = null !== (rp = null !== (Vp = Dp.userInput.initialValue) && void 0 !== Vp ? Vp : bp) && void 0 !== rp ? rp : "#000000";
              else zp[Ip] = null !== (vp = null !== bp && void 0 !== bp ? bp : Dp.userInput.initialValue) && void 0 !== vp ? vp : "#000000";
              return;
            case "player": {
              const pp = (0, lp.h)(Zp, Tp, Dp.userInput);
              return void(bp && pp.includes(bp) ? zp[Ip] = bp : zp[Ip] = pp.length > 0 ? pp[0] : null)
            }
          }
        };
      for (const ap in pp)
        for (const gp in pp[ap].items) {
          var Dp;
          const Zp = pp[ap].items[gp];
          Op(ap, gp, null === (Dp = op[ap]) || void 0 === Dp ? void 0 : Dp.items[gp], Zp)
        }
      return zp
    }
    const LZ = (0, mp.memo)((function(pp) {
      let {
        show: op,
        LegacySidebar: gp
      } = pp;
      const {
        t: Tp
      } = (0, Wp.D)(), Bp = (0, jp.h)("players", XZ), Ip = (0, jp.h)("players", mZ), dp = (0, Hp.e)(), [Vp, vp] = (0, mp.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: RZ.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Sp = (0, mp.useRef)(""), Ap = (0, mp.useRef)(null), Xp = (0, mp.useRef)(0), cp = (0, mp.useRef)(void 0), Gp = (0, mp.useRef)(null), Qp = (0, mp.useRef)(Vp), Ep = (0, mp.useRef)(null), hp = (0, mp.useRef)(!1), tp = Vp.redDotInfo.anyCategoryHasRedDots(), [ep, fp] = (0, mp.useState)(null), Kp = (0, mp.useRef)(!1);
      let Np = !1,
        po = 0,
        oo = 0;
      if (Vp.currencyAmounts) {
        for (const pp in Vp.currencyAmounts) {
          var go;
          const op = Vp.currencyAmounts[pp];
          op.hidden || (po++, (null === (go = op.subtext) || void 0 === go ? void 0 : go.length) > 0 && oo++)
        }
        Np = po + oo > 4
      }(0, mp.useEffect)((() => {
        yp.e.Zl("showShopIconRedDot", tp, !0)
      }), [tp]), (0, mp.useEffect)((() => {
        bp.gameBridge.send("setShopOpen", op), op || (clearTimeout(cp.current), vp((pp => pp.awaitingPurchase ? {
          ...pp,
          awaitingPurchase: !1
        } : pp)))
      }), [op]), (0, mp.useEffect)((() => () => {
        bp.gameBridge.send("setShopOpen", !1), clearTimeout(cp.current)
      }), []), (0, mp.useEffect)((() => {
        var pp;
        Qp.current = Vp, (0, Eg.d)((null !== (pp = Ep.current) && void 0 !== pp ? pp : Vp).shopInfo, Vp.currencyAmounts)
      }), [Vp]), (0, mp.useEffect)((() => {
        if (null === ep) return;
        return (0, wp.d)("pointerdown", (pp => {
          const op = pp.target;
          null !== op && void 0 !== op && op.closest(".ShopItem") || fp(null)
        }))
      }), [ep]);
      const Zo = pp => {
          vp((op => ({
            ...op,
            ...pp
          })))
        },
        To = pp => {
          var op;
          clearTimeout(null === (op = Vp.onBoughtInfo) || void 0 === op ? void 0 : op.timeout);
          const gp = setTimeout((() => {
            Zo({
              onBoughtInfo: null
            })
          }), xp.d);
          Sp.current = pp, Zo({
            onBoughtInfo: {
              text: pp,
              timeout: gp,
              categoryKey: Ap.current
            }
          })
        },
        zo = pp => {
          const op = sZ(pp, Vp, !0);
          return (0 === Object.keys(op.shopInfo).length || hp.current && !(0, Yg.o)(op.shopInfo)) && Op.b.closePage(ap.t.SHOP), {
            ...op,
            userInputsPerItem: JZ(op.shopInfo, Vp.shopInfo, Vp.userInputsPerItem, Bp, Ip)
          }
        },
        Oo = () => {
          var pp;
          return null !== (pp = Ep.current) && void 0 !== pp ? pp : Vp
        },
        Do = pp => {
          const op = Oo(),
            gp = sZ(pp, op, !1);
          Ep.current = gp, (0, Eg.d)(gp.shopInfo, Qp.current.currencyAmounts);
          const Zp = gp.redDotInfo.anyCategoryHasRedDots();
          Zp !== op.redDotInfo.anyCategoryHasRedDots() && yp.e.Zl("showShopIconRedDot", Zp, !0)
        },
        ao = () => {
          const pp = Ep.current;
          null !== pp && (Ep.current = null, vp((op => {
            const gp = JZ(pp.shopInfo, op.shopInfo, op.userInputsPerItem, Bp, Ip);
            return {
              ...op,
              ...pp,
              userInputsPerItem: gp
            }
          })))
        },
        Bo = (pp, op, gp) => {
          const Zp = Vp.selectedCategoryKey,
            Tp = FZ(Zp, pp),
            zp = null !== gp && void 0 !== gp ? gp : Vp.userInputsPerItem[Tp],
            Op = {
              categoryKey: Zp,
              itemKey: pp,
              userInput: zp
            };
          if (Ap.current = Zp, op.isRewardedAd) {
            if (Date.now() - Xp.current < 5e3) return;
            (0, Up.ib)((() => {
              var gp, Zp, zp;
              console.log("bought rewarded ad");
              const Dp = Ep.current,
                ap = (null !== Dp && void 0 !== Dp ? Dp : Qp.current).shopInfo,
                Bp = Op.categoryKey ? null === (gp = ap[Op.categoryKey]) || void 0 === gp ? void 0 : gp.items[pp] : null;
              if (!Bp || !Bp.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (Zp = op.userInput) || void 0 === Zp ? void 0 : Zp.type) === (null === Bp || void 0 === Bp || null === (zp = Bp.userInput) || void 0 === zp ? void 0 : zp.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Ip,
                userInputsPerItem: lp
              } = Qp.current, jp = qo.current;
              Op.userInput = (null === Dp ? lp : JZ(Dp.shopInfo, Ip, lp, jp.playerIds, jp.localPlayerId))[Tp], bp.gameBridge.send("buyShopItem", Op), op.onBoughtMessage && To(op.onBoughtMessage)
            })), Xp.current = Date.now()
          } else {
            bp.gameBridge.send("buyShopItem", Op), Zo({
              awaitingPurchase: !0
            }), clearTimeout(cp.current), cp.current = setTimeout((() => {
              Gp.current = null, Zo({
                awaitingPurchase: !1
              })
            }), 1e3);
            const pp = (0, lp.c)(op, zp);
            if (Gp.current = null, !isNaN(pp) && (0, xp.j)(Vp.currencyAmounts, op.currency)) {
              0 !== pp && (Gp.current = {
                currency: op.currency,
                amountBefore: Vp.currencyAmounts[op.currency].amount
              });
              const gp = {
                ...Vp.currencyAmounts
              };
              gp[op.currency].amount -= pp, Zo({
                currencyAmounts: gp
              })
            }
            op.onBoughtMessage && To(op.onBoughtMessage)
          }
        },
        Io = (pp, op) => {
          if (null === op || !pp.shopInfo[op]) return pp;
          let gp = pp.redDotInfo;
          return gp.categoryHasRedDot(op) && (gp.updateCategoryRedDot(op, !1), gp = gp.shallowCopy()), {
            ...pp,
            selectedCategoryKey: op,
            redDotInfo: gp
          }
        },
        jo = pp => {
          ao(), vp((op => Io(op, pp)))
        };
      (0, sp.f)(Pp.i, (() => {
        ao(), vp((pp => {
          const op = (0, Pp.j)((0, Yg.j)(pp.shopInfo), pp.selectedCategoryKey, (op => (0, Pp.g)(pp.shopInfo[op].items)));
          return op === pp.selectedCategoryKey ? pp : Io(pp, op)
        }))
      })), (0, sp.f)("showShopFromServer", (pp => {
        let {
          toggle: gp,
          Tz: Zp
        } = pp;
        const Tp = 0 !== Object.keys(Oo().shopInfo).length;
        Zp && jo(Zp), !Tp || gp && op ? Op.b.closePage(ap.t.SHOP) : Op.b.openPage(ap.t.SHOP)
      })), (0, sp.f)(xp.n, (pp => {
        jo(pp), Op.b.openPage(ap.t.SHOP)
      })), (0, sp.f)("closeShopOnDamaged", (() => {
        op && Op.b.close()
      })), (0, sp.f)("overShopInfo", (pp => {
        To(pp)
      })), (0, Jp.g)("currencyAmounts", (pp => {
        var op;
        const gp = Gp.current;
        gp && (null === pp || void 0 === pp || null === (op = pp[gp.currency]) || void 0 === op ? void 0 : op.amount) === gp.amountBefore ? Zo({
          currencyAmounts: pp
        }) : (Gp.current = null, Zo({
          currencyAmounts: pp,
          awaitingPurchase: !1
        }))
      })), (0, Jp.g)("shopInfo", (pp => {
        op ? Zo({
          ...zo(pp),
          awaitingPurchase: !1
        }) : Do(pp)
      })), (0, mp.useLayoutEffect)((() => {
        op && (hp.current = (0, Yg.o)(Oo().shopInfo), ao())
      }), [op]);
      const qo = (0, mp.useRef)({
        playerIds: Bp,
        localPlayerId: Ip
      });
      (0, mp.useEffect)((() => {
        qo.current.playerIds === Bp && qo.current.localPlayerId === Ip || (qo.current = {
          playerIds: Bp,
          localPlayerId: Ip
        }, op ? vp((pp => {
          const op = zo(pp.shopInfo);
          return {
            ...pp,
            ...op
          }
        })) : Do(Oo().shopInfo))
      }), [Bp, Ip]);
      const Co = Vp.selectedCategoryKey,
        io = (0, pg.f)(),
        Uo = (pp, op) => (0, xp.g)(Vp.currencyAmounts, pp, op),
        ro = (pp, op) => {
          var gp, Tp, Op;
          const ap = FZ(Co, pp),
            Bp = Vp.shopInfo[Co].items[pp],
            Ip = io ? Bp : function(pp) {
              var op, gp, Zp, Tp, zp;
              const Op = pp.ifHyperRankUnsold;
              if (!Op) return pp;
              return {
                ...pp,
                canBuy: null !== (op = Op.canBuy) && void 0 !== op ? op : pp.canBuy,
                buyButtonText: null !== (gp = Op.buyButtonText) && void 0 !== gp ? gp : pp.buyButtonText,
                customTitle: null !== (Zp = Op.customTitle) && void 0 !== Zp ? Zp : pp.customTitle,
                description: null !== (Tp = Op.description) && void 0 !== Tp ? Tp : pp.description,
                hidden: null !== (zp = Op.hidden) && void 0 !== zp ? zp : pp.hidden
              }
            }(Bp);
          if (Ip.hidden) return null;
          const bp = Vp.userInputsPerItem[ap],
            jp = (0, lp.c)(Ip, bp),
            Up = Uo(Ip, jp),
            rp = Ip.enchant,
            dp = rp ? (0, Cp.xb)(null !== (gp = Ip.customTitle) && void 0 !== gp ? gp : pp, {
              colour: Cp.ob[rp.tier]
            }) : null !== (Tp = Ip.customTitle) && void 0 !== Tp ? Tp : pp,
            vp = op => {
              const gp = null !== op && void 0 !== op ? op : bp,
                Zp = void 0 !== op ? (0, lp.c)(Ip, op) : jp;
              Uo(Ip, Zp) && null !== gp && Bo(pp, Ip, op);
              let Tp = Vp.redDotInfo;
              Tp.itemHasRedDot(Co, pp) && (Tp.updateItemRedDot(Co, pp, !1), Tp = Tp.shallowCopy()), Zo({
                redDotInfo: Tp
              })
            };
          return Ip.hyperRankOffer && !Ip.userInput ? (0, Rp.jsx)(np.d, {
            title: dp,
            buttonText: Ip.buyButtonText,
            onClick: () => {
              vp()
            }
          }, ap) : (0, Rp.jsxs)(Zp.b, {
            level: 3,
            size: "medium",
            interactive: !Ip.userInput && Up,
            className: zp()("ShopItem", {
              ShopItemNoInput: !Ip.userInput,
              ShopItemNoInputCanBuy: !Ip.userInput && Up,
              ShopItemNoInputSelected: Ip.isSelected,
              ShopItemEnchant: !!rp
            }),
            "data-pad-focusable": !Ip.userInput || void 0,
            "data-pad-unavailable": !Ip.userInput && !Up || void 0,
            "data-pad-repeat": null !== (Op = (0, Pp.b)(Ip)) && void 0 !== Op ? Op : void 0,
            "data-pad-repeat-wait": Vp.awaitingPurchase || void 0,
            onClick: () => {
              if (rp && Kp.current) {
                if (ep !== ap) return void fp(ap);
                fp(null)
              }
              Ip.userInput || vp()
            },
            onPointerDown: pp => {
              rp && (Kp.current = (0, ip.p)(pp))
            },
            onPointerEnter: pp => {
              rp && !(0, ip.p)(pp) && fp(ap)
            },
            onPointerLeave: pp => {
              rp && !(0, ip.p)(pp) && fp((pp => pp === ap ? null : pp))
            },
            style: {
              zIndex: Object.keys(Vp.shopInfo[Co].items).length - op
            },
            children: [Vp.redDotInfo.itemHasRedDot(Co, pp) && (0, Rp.jsx)(Lp.e, {
              top: "-6px",
              right: "-6px"
            }), Ip.badge && (0, Rp.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Rp.jsx)("div", {
                className: zp()("ShopBadgeMain", Ip.badge.type),
                children: (0, Rp.jsx)(Mp.d, {
                  text: Ip.badge.text
                })
              })
            }), (0, Rp.jsx)("div", {
              className: "ShopItemLeft",
              children: Ip.image && (0, Rp.jsx)(Fp, {
                item: Ip,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Rp.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Rp.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Rp.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Rp.jsx)(Mp.d, {
                    text: dp
                  })
                }), (0, Rp.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Rp.jsx)(Mp.d, {
                    text: Ip.description
                  })
                })]
              }), Ip.userInput && (0, Rp.jsxs)("div", {
                className: "ShopItemInputsContainer",
                onClick: pp => {
                  pp.stopPropagation()
                },
                children: [(0, Rp.jsx)(MZ, {
                  item: Ip,
                  currInput: bp,
                  updateInput: op => {
                    ((pp, op, gp) => {
                      const Zp = FZ(pp, op),
                        Tp = {
                          ...Vp.userInputsPerItem
                        };
                      Tp[Zp] = gp, Zo({
                        userInputsPerItem: Tp
                      })
                    })(Co, pp, op)
                  },
                  onSubmit: pp => {
                    vp(pp)
                  }
                }), ("dropdown" !== Ip.userInput.type || !Ip.userInput.autoSubmit) && (0, Rp.jsx)(Dp.d, {
                  className: "ItemCostButton",
                  disabled: !Up && null !== bp,
                  onClick: () => {
                    vp()
                  },
                  children: (0, Rp.jsx)(kZ, {
                    item: Ip,
                    cost: jp,
                    currencyAmounts: Vp.currencyAmounts
                  })
                })]
              })]
            }), !Ip.userInput && (0, Rp.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Rp.jsx)(kZ, {
                item: Ip,
                cost: jp,
                currencyAmounts: Vp.currencyAmounts
              })
            }), rp && ep === ap && (0, Rp.jsxs)(Zp.b, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Rp.jsx)(Mp.d, {
                text: dp
              }), (0, Rp.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Rp.jsx)(Mp.d, {
                  text: (0, qp.e)("", rp.enchantments, rp.enchantmentData)
                })
              })]
            })]
          }, ap)
        },
        Vo = function(pp) {
          for (const op in pp)
            if (pp[op].smp) return !0;
          return !1
        }(Vp.shopInfo),
        vo = bo(Vp.shopInfo, Co),
        So = function(pp, op) {
          var gp;
          return !!op && !(null === (gp = pp[op]) || void 0 === gp || !gp.loadout)
        }(Vp.shopInfo, Co),
        Ro = () => {
          (0, Yp.i)({
            page: (0, Yp.e)(),
            source: "shop"
          })
        },
        Fo = (0, Yg.o)(Vp.shopInfo),
        Ao = Fo && op,
        yo = () => {
          var pp, gp;
          return (0, Rp.jsxs)(Rp.Fragment, {
            children: [(null === (pp = Vp.shopInfo[Co]) || void 0 === pp ? void 0 : pp.description) && (0, Rp.jsx)(Zp.b, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, Rp.jsx)(Mp.d, {
                text: Vp.shopInfo[Co].description
              })
            }), op && (0, Rp.jsx)("div", {
              className: "ShopItems",
              "data-pad-initial-area": !0,
              children: (0, xp.o)(null === (gp = Vp.shopInfo[Co]) || void 0 === gp ? void 0 : gp.items).map(((pp, op) => ro(pp, op)))
            })]
          })
        },
        so = (0, Rp.jsx)("div", {
          className: zp()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Vp.onBoughtInfo
          }),
          children: (0, Rp.jsx)(Mp.d, {
            text: Sp.current
          })
        });
      return (0, Rp.jsxs)(rp.e, {
        className: zp()("Menu ShopBody", {
          ShopBodyBedwars: Ao
        }),
        show: op,
        children: [Ao && Vp.shopInfo[Co] && (0, Rp.jsx)(VZ, {
          shopInfo: Vp.shopInfo,
          selectedCategoryKey: Co,
          selectCategory: jo,
          buy: Bo,
          canAfford: Uo,
          currencyAmounts: Vp.currencyAmounts,
          awaitingPurchase: Vp.awaitingPurchase,
          message: so,
          renderCategoryRows: yo,
          manageLobby: dp ? Ro : null
        }), 0 !== Object.keys(Vp.shopInfo).length && !Fo && (0, Rp.jsxs)(Rp.Fragment, {
          children: [(0, Rp.jsxs)("div", {
            className: "MenuSideBar",
            children: [(() => {
              const pp = pp => gp ? pp : Tp(pp),
                op = {
                  items: Ug(Vp.shopInfo).map((op => {
                    var gp;
                    return op === qg ? {
                      id: op,
                      title: pp("loadoutShop:title"),
                      redDot: !1
                    } : {
                      id: op,
                      title: pp(null !== (gp = Vp.shopInfo[op].customTitle) && void 0 !== gp ? gp : op),
                      redDot: Vp.redDotInfo.categoryHasRedDot(op)
                    }
                  })),
                  link: dp ? {
                    faIcon: "users-gear",
                    title: pp("lobbyManageEntry:manageLobby"),
                    onClick: Ro
                  } : void 0,
                  selectedItemId: So ? qg : Co,
                  onClick: pp => {
                    pp !== qg ? jo(pp) : So || jo(Cg(Vp.shopInfo)[0].categoryKey)
                  },
                  padStartsOnTab: (0, Pp.c)(Co)
                };
              return gp ? (0, Rp.jsx)(gp, {
                ...op
              }) : (0, Rp.jsx)(kp.b, {
                ...op
              })
            })(), (0, Rp.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Vp.currencyAmounts && Object.keys(Vp.currencyAmounts).map((pp => {
                const gp = Vp.currencyAmounts[pp];
                return gp.hidden ? null : (0, Rp.jsx)(vZ, {
                  currency: pp,
                  info: gp,
                  smaller: Np,
                  show: op
                }, pp)
              }))
            })]
          }), (0, Rp.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            children: [Vo && (0, Rp.jsx)(lg, {
              show: op,
              shopInfo: Vp.shopInfo,
              selectedCategoryKey: Co,
              buy: (pp, op, gp) => {
                Bo(pp, op, gp)
              },
              canAfford: Uo,
              message: Vp.onBoughtInfo
            }), So && op && (0, Rp.jsxs)(Rp.Fragment, {
              children: [so, (0, Rp.jsx)(Mg, {
                shopInfo: Vp.shopInfo,
                selectedCategoryKey: Co,
                selectCategory: jo,
                buy: Bo,
                canAfford: Uo,
                currencyAmounts: Vp.currencyAmounts
              })]
            }), null === vo && !So && (0, Rp.jsxs)(Rp.Fragment, {
              children: [so, (0, Rp.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Rp.jsx)("div", {
                  className: "ShopItemsInner",
                  children: yo()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function kZ(pp) {
      let {
        item: op,
        cost: gp,
        currencyAmounts: Zp
      } = pp;
      const Tp = !isNaN(gp) && 0 !== gp && (0, xp.j)(Zp, op.currency);
      let zp = null;
      return op.buyButtonText ? zp = op.buyButtonText : Tp ? (zp = gp, op.sell && (zp = -1 * gp), zp = zp.toString()) : 0 === gp ? zp = "Free" : op.isRewardedAd && (zp = "Watch ad"), (0, dp.G)(zp) || " " === zp ? null : (0, Rp.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Tp && (0, Rp.jsx)("div", {
          style: {
            color: Zp[op.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Rp.jsx)(Ag, {
            iconName: Zp[op.currency].icon
          })
        }), (0, Rp.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Rp.jsx)(Mp.d, {
            text: zp
          })
        })]
      })
    }

    function MZ(pp) {
      let {
        item: op,
        currInput: gp,
        updateInput: Zp,
        onSubmit: Tp
      } = pp;
      const {
        t: zp
      } = (0, Wp.D)(), Op = (0, mp.useRef)(null);
      if ((0, mp.useEffect)((() => {
          const pp = Op.current;
          pp && pp.value !== gp && document.activeElement !== pp && (pp.value = null !== gp && void 0 !== gp ? gp : "")
        }), [gp]), !op.userInput) return null;
      let Dp = op.userInput;
      if (Ip.featureFlags.sanitizeShopInput && "text" === op.userInput.type && (Dp = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Dp.type || "number" === Dp.type) {
        var ap, bp;
        console.assert(void 0 !== gp, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(op)}`);
        const pp = "text" === Dp.type && Dp.wordCharsOnly;
        return (0, Rp.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Rp.jsx)(Xp.b, {
            className: "ShopItemUserInputText",
            placeholderText: zp(Dp.placeholderText),
            defaultValue: gp,
            domRef: Op,
            onValueChange: (op, gp) => {
              !0 === pp && (op = (0, Gp.Z)(op)), Op.current.value = op, Zp(op)
            },
            onEnter: Tp,
            type: Dp.type
          }, (null !== (ap = Dp.initialValue) && void 0 !== ap ? ap : "") + (null !== (bp = Dp.placeholderText) && void 0 !== bp ? bp : ""))
        })
      }
      if ("dropdown" === Dp.type) {
        console.assert(void 0 !== gp, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(op)}`);
        const pp = Dp.autoSubmit;
        return (0, Rp.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Rp.jsx)(Bp.d, {
            revealOnOpen: !0,
            options: Dp.dropdownOptions.map((pp => (0, lp.d)(pp))),
            value: gp,
            onChange: op => {
              let {
                value: gp
              } = op;
              Zp(gp), pp && Tp(gp)
            }
          })
        })
      }
      return "player" === Dp.type ? (0, Rp.jsx)(nZ, {
        userInput: Dp,
        currInput: gp,
        updateInput: Zp
      }) : "color" === Dp.type ? (0, Rp.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Rp.jsx)("input", {
          type: "color",
          value: gp,
          onChange: pp => {
            Zp(pp.target.value)
          }
        })
      }) : null
    }

    function nZ(pp) {
      let {
        userInput: op,
        currInput: gp,
        updateInput: Zp
      } = pp;
      const Tp = (0, jp.i)("players"),
        zp = (0, jp.i)("hiddenPlayerNames"),
        Op = (0, lp.h)(Tp.ids, Tp.localId, op);
      return (0, Rp.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Rp.jsx)(Bp.d, {
          revealOnOpen: !0,
          options: Op.map((pp => {
            const {
              name: op
            } = Tp.byId[pp];
            return {
              value: pp,
              label: null === op ? "" : (0, cp.d)(op, zp)
            }
          })),
          value: gp,
          onChange: pp => {
            let {
              value: op
            } = pp;
            Zp(op)
          }
        })
      })
    }

    function XZ(pp) {
      let {
        ids: op
      } = pp;
      return op
    }

    function mZ(pp) {
      let {
        localId: op
      } = pp;
      return op
    }
  },
  38237: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp
    });
    var Zp = gp(1607),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1981),
      Dp = gp(1977),
      ap = gp(2784),
      Bp = gp(2552),
      Ip = gp(1620);

    function lp(pp) {
      return Array.isArray(pp) ? pp.map((pp => "object" === typeof pp && "style" in pp && pp.style ? {
        ...pp,
        style: {
          ...pp.style,
          colour: void 0,
          color: void 0
        }
      } : pp)) : pp
    }

    function bp(pp) {
      var op, gp;
      let {
        title: Tp,
        buttonText: bp,
        onClick: jp,
        analyticsClick: qp,
        touchPressOn: Cp,
        compact: ip = !1
      } = pp;
      return (0, Ip.jsxs)(Zp.b, {
        level: 2,
        className: zp()("ShopHyperOffer", {
          Compact: ip
        }),
        "data-pad-focusable": !0,
        ...(0, Op.getAnalyticsClickAttributes)(qp),
        ...Cp ? (0, Dp.h)(jp, Cp) : {
          onClick: jp
        },
        children: [(0, Ip.jsx)(ap.b, {
          className: "ShopHyperOfferLogo"
        }), (0, Ip.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Ip.jsx)(Bp.d, {
            text: null !== (op = lp(Tp)) && void 0 !== op ? op : ""
          })
        }), !ip && void 0 !== bp && (0, Ip.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Ip.jsx)(Bp.d, {
            text: null !== (gp = lp(bp)) && void 0 !== gp ? gp : ""
          })
        })]
      })
    }
  },
  37959: (pp, op, gp) => {
    gp.d(op, {
      e: () => Up
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(6760),
      Op = gp(1521),
      Dp = gp(1875),
      ap = gp(1954),
      Bp = gp(2011),
      Ip = gp(1840),
      lp = gp(4374),
      bp = gp(1607),
      jp = gp(1620);
    const qp = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Cp(pp) {
      let {
        platform: op
      } = pp;
      const gp = "youtube" === op;
      return (0, jp.jsxs)("span", {
        className: Tp()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: gp
        }),
        children: [gp && (0, jp.jsx)(lp.b, {
          variant: "white"
        }), !gp && (0, jp.jsx)(Dp.e, {
          name: qp[op].icon,
          kit: "brands"
        })]
      })
    }

    function ip(pp) {
      let {
        platform: op,
        link: gp,
        editable: Zp,
        userContext: Tp,
        onLinksUpdated: lp
      } = pp;
      const {
        t: ip
      } = (0, Op.D)(), Up = qp[op];
      if (!gp && !Zp) return null;

      function rp() {
        var pp;
        if (!Tp || !lp) return;
        Ip.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Up.name
            }
          },
          prefixText: zp.n[op],
          placeholderText: "playBloxd",
          initialValue: null !== (pp = null === gp || void 0 === gp ? void 0 : gp.handle) && void 0 !== pp ? pp : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: gp ? "general:remove" : void 0
        }).getResult().then((async pp => {
          if ("notificationTornDown" !== pp && null !== pp) try {
            "submit" === pp.type ? await Bp.d.setSocialLink(Tp, op, pp.value) : await Bp.d.clearSocialLink(Tp, op), lp()
          } catch (gp) {
            console.error("Failed to update social link", gp), Ip.NotificationProvider.showAlertPopup({
              title: gp.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (gp) {
        const pp = `@${gp.handle}`;
        return (0, jp.jsxs)(bp.b, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Up.color
          },
          href: gp.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, jp.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, jp.jsx)(Cp, {
              platform: op
            }), (0, jp.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, jp.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: pp
              })
            })]
          }), Zp && (0, jp.jsx)(bp.b, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, ap.fb)({
              stopPropagation: !0
            }),
            onClick: pp => {
              pp.stopPropagation(), pp.preventDefault(), rp()
            },
            children: (0, jp.jsx)(Dp.e, {
              name: "pen-to-square"
            })
          }), !Zp && (0, jp.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, jp.jsx)(Dp.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, jp.jsxs)(bp.b, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Up.color
        },
        ...(0, ap.fb)(),
        onClick: () => {
          rp()
        },
        children: [(0, jp.jsx)(Cp, {
          platform: op
        }), (0, jp.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, jp.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Up.name
          }), (0, jp.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ip("homePage:profileSocialLinkAdd")
          })]
        }), (0, jp.jsx)(bp.b, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, jp.jsx)(Dp.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Up(pp) {
      let {
        socialLinks: op,
        editable: gp = !1,
        userContext: Zp,
        onLinksUpdated: Tp
      } = pp;
      if (!gp && 0 === op.length) return null;
      const Op = new Map(op.map((pp => [pp.platform, pp]))),
        Dp = gp ? zp.k : op.map((pp => pp.platform));
      return (0, jp.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, jp.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Dp.map((pp => (0, jp.jsx)(ip, {
            platform: pp,
            link: Op.get(pp),
            editable: gp,
            userContext: Zp,
            onLinksUpdated: Tp
          }, pp)))
        })
      })
    }
  },
  37923: (pp, op, gp) => {
    gp.d(op, {
      d: () => Wp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(2707),
      Op = gp(37930),
      Dp = gp(64),
      ap = gp(4631),
      Bp = gp(4625),
      Ip = gp(738),
      lp = gp(133),
      bp = gp(441),
      jp = gp(2893),
      qp = gp(4149),
      Cp = gp(1437),
      ip = gp(2153),
      Up = gp(848),
      rp = gp(1574),
      dp = gp(4421),
      Vp = gp(4687),
      vp = gp(37937),
      Sp = gp(4613),
      Rp = gp(4615);
    const Fp = {
      cancel: !1,
      resume: !1,
      manage: !1
    };

    function Ap() {
      (0, jp.f)({
        titleKey: "payments:logInToManageSubscription"
      })
    }
    async function yp() {
      try {
        var pp;
        const {
          offering: op
        } = await (0, Rp.getBillingClient)().getOfferings((0, qp.n)(Ip.g.id).placementId);
        return null !== (pp = null === op || void 0 === op ? void 0 : op.packages.find(Sp.isPricedPackage)) && void 0 !== pp ? pp : null
      } catch (op) {
        return console.warn("Billing: loading the rank plan's price failed:", op), null
      }
    }

    function sp(pp) {
      const {
        userContext: op
      } = (0, Cp.d)(), {
        superRankInfo: gp
      } = op, Zp = (0, zp.usePurchasesAllowed)(), Tp = (0, bp.Dc)(gp), jp = pp && Zp && (Tp || op.ranksMayChange), [qp, Sp] = (0, Dp.useState)(null), [sp, Jp] = (0, Dp.useState)(!1), [Lp, kp] = (0, Dp.useState)(!1), [Mp, np] = (0, Dp.useState)(null);
      (0, Dp.useEffect)((() => {
        if (!jp) return;
        let pp = !1;
        const gp = () => {
          Promise.all([(0, Rp.getBillingClient)().getSubscriptions(), yp()]).then((gp => {
            let [Zp, Tp] = gp;
            pp || (Sp({
              for: op,
              answer: Zp,
              pkg: Tp
            }), Jp(!1))
          }), (op => {
            console.error("Billing: loading the player's subscriptions failed:", op), pp || Jp(!0)
          }))
        };
        gp();
        const Zp = ip.e.addRefetchListener("billing", gp);
        return () => {
          pp = !0, Zp()
        }
      }), [jp, op]);
      const Xp = jp && Tp && null !== qp && qp.for === op ? function(pp, op, gp, Zp) {
        var Tp;
        const {
          customerInfo: Dp,
          actions: ap
        } = pp, bp = Ip.r[(0, Ip.m)(Ip.r, op)], jp = void 0 === bp ? void 0 : (0, lp.b)(Dp.entitlements, bp.entitlementId), qp = (0, vp.c)(Dp, op, Zp);
        if (void 0 === jp || null === qp) return null;
        const Cp = Object.entries(Dp.subscriptions).find((pp => {
          let [, op] = pp;
          return op.productId === jp.productId && op.store === jp.store && !(0, Bp.m)(op.status)
        }));
        if (void 0 === Cp) return null;
        const [ip, Up] = Cp, rp = (0, zp.getBillingStore)(), dp = (null === gp || void 0 === gp ? void 0 : gp.productId) === Up.productId && Up.store === rp;
        return {
          key: ip,
          tierId: op,
          info: Up,
          actions: null !== (Tp = (0, lp.b)(ap, ip)) && void 0 !== Tp ? Tp : Fp,
          date: qp,
          pkg: dp ? gp : null,
          storePage: (0, Op.h)(Up, rp)
        }
      }(qp.answer, gp.tier, qp.pkg, Date.now()) : null;

      function mp() {
        return !(0, zp.sessionActsForAccount)(op) && (Ap(), !0)
      }

      function Wp(pp) {
        pp instanceof ap.d && "loginRequired" === pp.code ? Ap() : np(function(pp) {
          return pp instanceof ap.d && "storeUnavailable" === pp.code ? (console.warn("Billing: the store didn't take a subscription change:", pp), "store:subscriptionStoreUnavailable") : pp instanceof ap.d && "subscriptionActionUnavailable" === pp.code ? (console.warn("Billing: a subscription action billing no longer offers:", pp), "store:subscriptionActionUnavailable") : (console.error("Billing: changing a subscription failed:", pp), "store:subscriptionChangeFailed")
        }(pp))
      }
      return {
        subscription: Xp,
        loadFailed: jp && Tp && sp,
        busy: Lp,
        errorKey: Mp,
        change: async function(pp, gp) {
          if (null === Xp || Lp || mp()) return;
          if (void 0 !== gp && !await gp()) return;
          kp(!0), np(null);
          const Zp = (0, Rp.getBillingClient)();
          try {
            const gp = await ("cancel" === pp ? Zp.cancelSubscription(Xp.key) : Zp.resumeSubscription(Xp.key));
            Sp({
              for: op,
              answer: gp,
              pkg: Xp.pkg
            }), (0, Vp.f)()
          } catch (Tp) {
            Wp(Tp)
          } finally {
            kp(!1)
          }
        },
        openManagePage: async function() {
          if (null === Xp || Lp || mp()) return;
          const pp = (0, Up.isDiscordClient)() ? null : window.open("", "_blank");
          kp(!0), np(null);
          try {
            const op = await (0, Rp.getBillingClient)().subscriptionManagementUrl(Xp.key, rp.f.get().getCurrentLanguageCode());
            null === pp ? await (0, dp.i)(op) : (pp.opener = null, pp.location.href = op)
          } catch (op) {
            null === pp || void 0 === pp || pp.close(), Wp(op)
          } finally {
            kp(!1)
          }
        }
      }
    }
    var Jp = gp(1521),
      Lp = gp(1840),
      kp = gp(4876),
      Mp = gp(1875),
      np = gp(1954),
      Xp = gp(1620);

    function mp(pp, op) {
      return new Date(pp).toLocaleDateString(op, {
        year: "numeric",
        month: "short",
        day: "numeric"
      })
    }

    function Wp(pp) {
      var op;
      let {
        showing: gp = !0,
        className: Zp
      } = pp;
      const {
        t: Dp,
        selectedLanguage: ap
      } = (0, Jp.D)(), {
        subscription: Bp,
        loadFailed: Ip,
        busy: lp,
        errorKey: bp,
        change: jp,
        openManagePage: Cp
      } = sp(gp);
      if (Ip) return (0, Xp.jsx)("div", {
        className: Tp()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Zp),
        children: Dp("store:subscriptionLoadFailed")
      });
      if (null === Bp) return null;
      const {
        date: ip,
        info: Up,
        actions: rp,
        pkg: Vp,
        storePage: vp
      } = Bp, Sp = ip.renews ? "store:renewsOn" : "store:endsOn", Rp = mp(ip.at, (0, Jp.o)(ap.code, Sp)), Fp = Dp((0, qp.n)(Bp.tierId).nameKey), Ap = null !== Up.billingIssueDetectedAt, yp = null === vp ? null : Dp("store:manageInStore", {
        store: Op.p[vp.store]
      }), Wp = null !== (op = null === vp || void 0 === vp ? void 0 : vp.url) && void 0 !== op ? op : null;
      return (0, Xp.jsxs)("div", {
        className: Tp()("RankSubscriptionManage", Zp),
        children: [(0, Xp.jsxs)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: [Dp(Sp, {
            date: Rp
          }), ip.renews && null !== Vp && (0, zp.subscriptionsSold)() && (0, Xp.jsxs)(Xp.Fragment, {
            children: [" \xb7 ", Dp("store:pricePerMonth", {
              price: (0, kp.h)(Vp)
            })]
          })]
        }), Ap && (0, Xp.jsxs)("div", {
          className: "RankSubscriptionManageWarning SmallTextBold",
          children: [(0, Xp.jsx)(Mp.e, {
            name: "triangle-exclamation"
          }), " ", Dp("store:paymentFailing", {
            rank: Fp
          })]
        }), null !== yp && null === Wp && (0, Xp.jsx)("div", {
          className: "RankSubscriptionManageStatus SmallTextBold",
          children: yp
        }), (0, Xp.jsxs)("div", {
          className: "RankSubscriptionManageActions",
          children: [null !== Wp && (0, Xp.jsx)(np.f, {
            onClick: () => {
              (0, dp.i)(Wp).catch((() => {}))
            },
            children: yp
          }), rp.manage && (0, Xp.jsx)(np.f, {
            disabled: lp,
            onClick: () => {
              Cp()
            },
            children: Dp(Ap ? "store:updatePayment" : "payments:manageSubscription")
          }), rp.resume && (0, Xp.jsx)(np.d, {
            loading: lp,
            onClick: () => {
              jp("resume")
            },
            children: Dp("store:resumeSubscription")
          }), rp.cancel && (0, Xp.jsx)(np.T, {
            loading: lp,
            onClick: () => {
              jp("cancel", (() => async function(pp, op, gp) {
                const Zp = Date.now() >= pp.info.currentPeriodEnd;
                return !0 === await Lp.NotificationProvider.showPromptPopup({
                  title: "store:cancelSubscriptionTitle",
                  subtitle: Zp ? "store:cancelEndsNow" : "store:cancelKeepsUntil",
                  textOpts: {
                    title: {
                      rank: op
                    },
                    subtitle: {
                      rank: op,
                      date: gp
                    }
                  },
                  confirmText: "store:cancelSubscription",
                  confirmTooltip: "",
                  cancelText: "store:keepSubscription",
                  cancelTooltip: "",
                  destructive: !0,
                  unlockPointerKey: "rankSubscriptionCancel"
                }).getResult()
              }(Bp, Fp, mp(Up.currentPeriodEnd, (0, Jp.o)(ap.code, "store:cancelKeepsUntil")))))
            },
            children: Dp("store:cancelSubscription")
          })]
        }), null !== bp && (0, Xp.jsx)("div", {
          className: "RankSubscriptionManageError SmallTextBold",
          children: Dp(bp)
        })]
      })
    }
  },
  37912: (pp, op, gp) => {
    gp.d(op, {
      b: () => rp
    });
    var Zp = gp(64),
      Tp = gp(1556),
      zp = gp(738),
      Op = gp(762),
      Dp = gp(4593),
      ap = gp(1521),
      Bp = gp(1840),
      Ip = gp(4544),
      lp = gp(1446),
      bp = gp(1954),
      jp = gp(4944),
      qp = gp(1620);

    function Cp(pp) {
      let {
        preview: op
      } = pp;
      const {
        t: gp
      } = (0, ap.D)(), Zp = (0, jp.j)(op, "store:retiredRankRefundText"), Op = op.premiumCurrency.toLocaleString();
      return (0, qp.jsx)(qp.Fragment, {
        children: gp("store:retiredRankRefundText", {
          time: Zp,
          amount: Op,
          superFriendLimit: (0, Tp.b)([zp.t.rank]),
          friendLimit: (0, Tp.b)([])
        })
      })
    }

    function ip(pp, op) {
      Bp.NotificationProvider.showAlertPopup({
        title: pp,
        textOpts: op,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function Up(pp, op, gp) {
      const Zp = op instanceof Op.b ? op.errorMessageForUser : null;
      null === Zp && console.error(`Retired rank refund: ${pp} failed:`, op), ip(null !== Zp && void 0 !== Zp ? Zp : gp)
    }

    function rp(pp) {
      let {
        className: op
      } = pp;
      const {
        t: gp
      } = (0, ap.D)(), [Tp, zp] = (0, Zp.useState)(!1);
      return (0, qp.jsx)(bp.f, {
        className: op,
        loading: Tp,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          zp(!0), async function() {
            let pp;
            try {
              pp = await (0, Dp.j)()
            } catch (op) {
              return void Up("loading the preview", op, "store:rankCheckFailed")
            }
            if (!0 === await Bp.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, qp.jsx)(Cp, {
                  preview: pp
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const pp = await (0, Dp.n)();
              (await lp.userContextManager.getCurrentUserContext()).setRanks(pp.ranks), Ip.premiumCurrencyWalletStore.refresh(), ip("store:retiredRankRefunded", {
                title: {
                  amount: pp.premiumCurrency.toLocaleString()
                }
              })
            } catch (op) {
              Up("refunding", op, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            zp(!1)
          }))
        },
        children: gp("store:retiredRankRefund")
      })
    }
  },
  38345: (pp, op, gp) => {
    gp.d(op, {
      d: () => tp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(4876),
      Dp = gp(2067),
      ap = gp(5056),
      Bp = gp(38352),
      Ip = gp(2061),
      lp = gp(4157),
      bp = gp(1521),
      jp = gp(1972),
      qp = gp(4976),
      Cp = gp(3075),
      ip = gp(4728),
      Up = gp(1875),
      rp = gp(2023),
      dp = gp(1607),
      Vp = gp(38335),
      vp = gp(1966),
      Sp = gp(3176),
      Rp = gp(2073),
      Fp = gp(38382),
      Ap = gp(4764),
      yp = gp(38374),
      sp = gp(1620);

    function Jp(pp) {
      let {
        character: op,
        drawn: gp,
        onDrawn: Zp
      } = pp;
      const Op = (0, zp.useRef)(null);
      if ((0, zp.useContext)(yp.d)) return null;
      const Dp = (0, Fp.c)(op);
      return (0, sp.jsx)("div", {
        className: Tp()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: gp
        }),
        children: (0, sp.jsx)(zp.Suspense, {
          fallback: null,
          children: (0, sp.jsx)(Ap.b, {
            ref: Op,
            framing: "store",
            turntableFromYaw: gp ? Dp.yaw : null,
            onReady: () => {
              var pp, gp;
              null === (pp = Op.current) || void 0 === pp || pp.setOrbit(Dp), null === (gp = Op.current) || void 0 === gp || gp.setAllCosmetics(Rp.d[op].cosmetics)
            },
            onDrawn: Zp
          })
        })
      })
    }
    var Lp = gp(4838),
      kp = gp(4843),
      Mp = gp(4852),
      np = gp(5001);
    const Xp = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      mp = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function Wp(pp) {
      var op;
      let {
        tile: gp,
        seasonPass: Zp,
        canGoLive: Op,
        live: Bp,
        busy: Cp,
        highlight: Rp,
        onLiveStart: Fp,
        onLiveEnd: Ap,
        onOpen: yp,
        onAct: np,
        onNeedRecipient: Wp
      } = pp;
      const {
        t: cp
      } = (0, bp.D)(), {
        pack: Gp,
        state: wp
      } = gp, Pp = Dp.d[Gp], Hp = (0, Dp.f)(Gp), Yp = (0, Sp.o)(Gp), xp = ip.g[Yp], Qp = mp.has(Yp), {
        tier: Ep
      } = Pp, hp = (0, Mp.f)(Gp), tp = "legendary" === Ep || "mythic" === Ep || "ultra" === Ep, ep = (0, zp.useRef)(null);
      (0, vp.e)(ep, "epic" === Ep || tp || Qp);
      const [fp, Kp] = (0, zp.useState)(!1);
      return !Bp && fp && Kp(!1), (0, sp.jsxs)(dp.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: ep,
        className: Tp()("StoreCharacterCard", Xp[Ep], {
          StoreCharacterCardOwned: "owned" === wp || "recipientOwns" === wp,
          StoreCharacterCardGift: (0, ap.k)(wp),
          StoreCharacterCardItem: void 0 === Hp
        }),
        onPointerMove: pp => {
          "mouse" !== pp.pointerType || 0 === pp.movementX && 0 === pp.movementY || !Op || Bp || void 0 === Hp || Fp()
        },
        onPointerLeave: Ap,
        children: [(0, sp.jsx)("div", {
          className: "StoreCharacterBackdrop",
          children: xp && (0, sp.jsx)(xp, {
            simple: !0
          })
        }), tp && (0, sp.jsx)("div", {
          className: "StoreCharacterRays"
        }), (0, sp.jsxs)(rp.LinkPreserveSearch, {
          className: "StoreCharacterLink",
          to: (0, Ip.g)({
            kind: "pack",
            pack: Gp
          }, Date.now()),
          "data-store-item": Gp,
          onClick: pp => {
            (0, jp.e)(pp) && (pp.preventDefault(), yp())
          },
          children: [(0, sp.jsxs)("div", {
            className: "StoreCharacterStage",
            children: [(0, sp.jsx)("div", {
              className: "StoreCharacterHalo"
            }), (0, sp.jsx)("div", {
              className: Tp()("StoreCharacterFigure", {
                StoreCharacterFigureCovered: fp
              }),
              style: {
                backgroundImage: `url(${(0,Sp.x)(Gp)})`
              }
            }), Bp && void 0 !== Hp && (0, sp.jsx)(Jp, {
              character: Hp,
              drawn: fp,
              onDrawn: () => {
                Kp(!0)
              }
            })]
          }), (0, sp.jsx)("div", {
            className: "StoreCharacterName",
            children: null !== (op = Pp.displayName) && void 0 !== op ? op : Gp
          }), (0, sp.jsxs)("div", {
            className: "StoreCharacterTierLine",
            children: [(0, sp.jsx)(Lp.c, {
              tier: Ep
            }), hp && (0, sp.jsxs)("span", {
              className: "StoreTierLabel StoreCharacterAnimated",
              children: [(0, sp.jsx)(Up.e, {
                name: "film"
              }), cp("packPerks:badgeAnimated")]
            }), null !== Zp && (0, qp.K)(Zp, Gp) && (0, sp.jsx)("span", {
              className: "StoreTierLabel StoreCharacterInSeasonPass",
              children: cp("store:inBlockPass", {
                emoji: Zp.emoji
              })
            })]
          })]
        }), (0, sp.jsx)("div", {
          className: "StoreCharacterScrim"
        }), Qp && (0, sp.jsx)("span", {
          className: "StoreCharacterNew",
          children: (0, sp.jsx)(Vp.b, {})
        }), (0, sp.jsx)(kp.b, {
          pack: Gp,
          iconOnly: !0,
          className: Tp()({
            PackAnimatedBadgeBelowOwned: "owned" === wp
          })
        }), "owned" === wp && (0, sp.jsx)("span", {
          className: "StoreCharacterOwned",
          title: cp("general:owned"),
          "aria-label": cp("general:owned"),
          children: (0, sp.jsx)(Up.e, {
            name: "check"
          })
        }), (0, sp.jsx)("div", {
          className: "StoreCharacterPlate",
          children: (0, sp.jsx)(ap.f, {
            state: wp,
            item: Gp,
            price: (0, lp.g)(Gp),
            busy: Cp,
            highlight: Rp,
            onAct: np,
            onNeedRecipient: Wp
          })
        })]
      })
    }

    function cp(pp) {
      let {
        tiles: op,
        busy: gp,
        highlightItem: Zp,
        onOpen: Tp,
        onAct: Op,
        onNeedRecipient: Dp,
        livePack: ap,
        setLivePack: Bp
      } = pp;
      const [Ip] = (0, zp.useState)(Cp.j), lp = (0, np.c)();
      return (0, sp.jsx)("div", {
        className: "StoreCharacterGrid",
        children: op.map((pp => (0, sp.jsx)(Wp, {
          tile: pp,
          seasonPass: lp,
          canGoLive: !Ip,
          live: ap === pp.pack,
          busy: gp,
          highlight: Zp === pp.pack,
          onLiveStart: () => {
            Bp(pp.pack)
          },
          onLiveEnd: () => {
            Bp((op => op === pp.pack ? null : op))
          },
          onOpen: () => {
            Tp(pp.pack)
          },
          onAct: () => {
            Op(pp.pack)
          },
          onNeedRecipient: Dp
        }, pp.pack)))
      })
    }
    const Gp = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      wp = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Pp = gp(988);
    const Hp = new URLSearchParams(window.location.search).has("storeFeatured"),
      Yp = Hp || "featured" === Pp.c.store_featured_v1;
    var xp = gp(4149),
      Qp = gp(38401);

    function Ep(pp) {
      let {
        title: op
      } = pp;
      return (0, sp.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, sp.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: op
        })
      })
    }

    function hp(pp) {
      let {
        mountAtOnce: op,
        children: gp
      } = pp;
      const Zp = (0, zp.useRef)(null),
        [Tp, Op] = (0, zp.useState)(op),
        Dp = (0, Qp.b)();
      return (0, zp.useLayoutEffect)((() => {
        const pp = Zp.current;
        pp && pp.getBoundingClientRect().top < pp.parentElement.getBoundingClientRect().bottom && Op(!0)
      }), []), Tp || Dp ? (0, sp.jsx)(sp.Fragment, {
        children: gp
      }) : (0, sp.jsx)("div", {
        ref: Zp
      })
    }

    function tp(pp) {
      const [op, gp] = (0, zp.useState)(null), [Zp, Tp] = (0, zp.useState)(pp.hidden);
      return Zp !== pp.hidden && (Tp(pp.hidden), pp.hidden || gp(null)), (0, sp.jsx)(yp.d.Provider, {
        value: pp.hidden,
        children: (0, sp.jsx)(ep, {
          ...pp,
          livePack: op,
          setLivePack: gp
        })
      })
    }
    const ep = (0, zp.memo)(fp, ((pp, op) => op.hidden));

    function fp(pp) {
      let {
        layout: op,
        livePack: gp,
        setLivePack: Zp,
        mountAtOnce: Ip,
        bundleGift: lp,
        superRankTotalDays: jp,
        busy: qp,
        highlightItem: Cp,
        onOpen: ip,
        onAct: Up,
        onNeedRecipient: rp,
        dailyDropTile: dp,
        dealBanner: Vp,
        rankWearer: vp,
        portrait: Sp
      } = pp;
      const {
        t: Rp
      } = (0, bp.D)(), Fp = op.packs.filter((pp => void 0 === (0, Dp.f)(pp.pack) && !(0, Dp.m)(pp.pack))), Ap = op.packs.filter((pp => void 0 !== (0, Dp.f)(pp.pack))), yp = op.packs.filter((pp => (0, Dp.m)(pp.pack))), {
        featured: Jp,
        rest: Lp
      } = Yp ? function(pp, op) {
        const gp = new Map(pp.map((pp => [pp.pack, pp]))),
          Zp = pp => pp.flatMap((pp => {
            const op = gp.get(pp);
            return op ? [op] : []
          })),
          Tp = Zp(Gp),
          zp = op ? Tp.slice(0, Tp.length - Tp.length % 2) : Tp,
          Op = new Set([...Gp, ...wp]),
          Dp = pp.filter((pp => !Op.has(pp.pack)));
        return {
          featured: zp,
          rest: [...Tp.slice(zp.length), ...Zp(wp), ...Dp]
        }
      }(Ap, Sp) : {
        featured: [],
        rest: Ap
      }, kp = Jp.length > 0, Mp = kp && null !== op.superRank && "hyper" === (0, xp.t)(Date.now()).look;
      (0, zp.useEffect)((() => {
        !Hp && (0, Pp.j)("store_featured_v1") && (0, Pp.l)("store_featured_v1")
      }), []);
      const np = null === gp,
        Xp = null !== op.superRank && (0, sp.jsx)(Bp.e, {
          state: op.superRank.state,
          urgent: op.superRank.urgent,
          daysLeft: op.superRankDaysLeft,
          totalDays: jp,
          recipientHasSuperRank: op.recipientHasSuperRank,
          wearer: vp,
          live: np,
          portrait: Sp,
          half: Mp,
          busy: qp,
          highlight: "superRank" === Cp,
          onOpen: () => {
            ip("superRank")
          },
          onAct: () => {
            Up("superRank")
          },
          onNeedRecipient: rp
        });
      return (0, sp.jsxs)(sp.Fragment, {
        children: [(0, sp.jsx)(Op.d, {
          className: "StoreSuperGems",
          gift: lp,
          highlightSku: Cp,
          leadingTile: dp,
          afterLeadingTile: Vp
        }), Xp && !Mp && (0, sp.jsxs)(sp.Fragment, {
          children: [(0, sp.jsx)(Ep, {
            title: Rp("store:rank")
          }), Xp]
        }), kp && (0, sp.jsxs)(sp.Fragment, {
          children: [(0, sp.jsx)(Ep, {
            title: Rp("store:featured")
          }), (0, sp.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, sp.jsxs)("div", {
              className: Tp()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Mp
              }),
              style: {
                "--featuredCount": Jp.length
              },
              children: [Mp && Xp, (0, sp.jsx)(cp, {
                tiles: Jp,
                busy: qp,
                highlightItem: Cp,
                onOpen: ip,
                onAct: Up,
                onNeedRecipient: rp,
                livePack: gp,
                setLivePack: Zp
              })]
            })
          })]
        }), (0, sp.jsxs)(hp, {
          mountAtOnce: Ip,
          children: [Fp.length > 0 && (0, sp.jsxs)(sp.Fragment, {
            children: [(0, sp.jsx)(Ep, {
              title: Rp("store:bundles")
            }), (0, sp.jsx)("div", {
              className: "StorePackGrid",
              children: Fp.map((pp => (0, sp.jsx)(ap.d, {
                pack: pp.pack,
                state: pp.state,
                busy: qp,
                onOpen: () => {
                  ip(pp.pack)
                },
                onAct: () => {
                  Up(pp.pack)
                },
                onNeedRecipient: rp
              }, pp.pack)))
            })]
          }), (0, sp.jsxs)(hp, {
            mountAtOnce: Ip,
            children: [(0, sp.jsx)(Ep, {
              title: Rp("store:characters")
            }), (0, sp.jsx)(cp, {
              tiles: Lp,
              busy: qp,
              highlightItem: Cp,
              onOpen: ip,
              onAct: Up,
              onNeedRecipient: rp,
              livePack: gp,
              setLivePack: Zp
            }), yp.length > 0 && (0, sp.jsxs)(sp.Fragment, {
              children: [(0, sp.jsx)(Ep, {
                title: Rp("store:premiumItems")
              }), (0, sp.jsx)(cp, {
                tiles: yp,
                busy: qp,
                highlightItem: Cp,
                onOpen: ip,
                onAct: Up,
                onNeedRecipient: rp,
                livePack: gp,
                setLivePack: Zp
              })]
            })]
          })]
        })]
      })
    }
  },
  38352: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ap,
      f: () => Rp
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1556),
      Dp = gp(2082),
      ap = gp(1521),
      Bp = gp(1875),
      Ip = gp(1607),
      lp = gp(37945),
      bp = gp(2707),
      jp = gp(38359),
      qp = gp(5056),
      Cp = gp(4149),
      ip = gp(2735),
      Up = gp(5489),
      rp = gp(5023),
      dp = gp(5131),
      Vp = gp(38374),
      vp = gp(1620);

    function Sp() {
      const {
        t: pp
      } = (0, ap.D)();
      return (0, vp.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, vp.jsxs)("li", {
          children: [(0, vp.jsx)(Bp.e, {
            name: "check"
          }), (0, vp.jsx)(qp.e, {
            text: pp("store:colourfulNames")
          })]
        }), (0, vp.jsxs)("li", {
          children: [(0, vp.jsx)(Bp.e, {
            name: "check"
          }), pp("store:perkCapes")]
        }), (0, vp.jsxs)("li", {
          children: [(0, vp.jsx)(Bp.e, {
            name: "check"
          }), pp("store:perkNoAdverts")]
        }), (0, vp.jsxs)("li", {
          children: [(0, vp.jsx)(Bp.e, {
            name: "check"
          }), pp("store:perkFriends", {
            count: (0, Op.b)(["super"])
          })]
        })]
      })
    }

    function Rp(pp, op) {
      return 1 === op ? pp("store:oneDayLeft") : pp("store:daysLeft", {
        days: op
      })
    }

    function Fp(pp) {
      let {
        daysLeft: op,
        totalDays: gp,
        urgent: Zp
      } = pp;
      const {
        t: Tp
      } = (0, ap.D)(), Op = gp > 0 ? Math.min(1, Math.max(.03, op / gp)) : 1;
      return (0, vp.jsxs)("div", {
        className: zp()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: Zp
        }),
        children: [(0, vp.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: Rp(Tp, op)
        }), (0, vp.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, vp.jsx)("i", {
            style: {
              width: 100 * Op + "%"
            }
          })
        })]
      })
    }

    function Ap(pp) {
      var op;
      let {
        state: gp,
        urgent: Tp,
        daysLeft: Op,
        totalDays: Bp,
        recipientHasSuperRank: Rp,
        busy: Ap,
        highlight: yp,
        onOpen: sp,
        onAct: Jp,
        onNeedRecipient: Lp,
        wearer: kp,
        live: Mp,
        portrait: np,
        half: Xp = !1
      } = pp;
      const {
        t: mp
      } = (0, ap.D)(), Wp = Date.now(), cp = (0, Cp.t)(Wp), Gp = "hyper" === cp.look, wp = Gp ? void 0 : jp.h, Pp = (0, qp.k)(gp), Hp = (0, Cp.u)(Wp), {
        days: Yp
      } = Hp.product, xp = mp("store:recipientHasSuperRank", {
        giftDays: Yp
      }), Qp = null === (op = (0, lp.b)("subscribed" === gp)) || void 0 === op ? void 0 : op.text, Ep = Gp && !Pp && "subscribed" !== gp && "pending" !== gp && (0, bp.subscriptionsSold)(), [hp, tp] = (0, Zp.useState)(!0), ep = (0, Zp.useContext)(Vp.d);
      return (0, vp.jsxs)(Ip.b, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: zp()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Pp,
          StoreSuperRankTileUrgent: "recharge" === gp && Tp,
          StoreSuperRankTileWithChip: Rp,
          StoreSuperRankTileGiftReady: "gift" === gp,
          StoreHyperRankTile: Gp,
          StoreHyperRankTileHalf: Xp
        }),
        ...(0, qp.j)(mp(cp.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: wp,
        onFocus: wp,
        onClick: sp,
        children: [Gp && (0, vp.jsx)(Up.e, {
          className: "StoreHyperRankTileStage",
          wearer: kp,
          active: Mp && !ep,
          turnable: !0
        }), !Gp && (0, vp.jsx)("div", {
          className: "StoreSuperRankArt",
          style: {
            backgroundImage: `url(${cp.artUrl})`
          }
        }), Pp && (0, vp.jsx)("div", {
          className: "StoreGiftRibbon"
        }), (0, vp.jsxs)("div", {
          className: "StoreTileContent",
          children: [Rp && (0, vp.jsx)("span", {
            className: "StoreChip StoreChipGift",
            title: xp,
            children: xp
          }), (0, vp.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, vp.jsx)(Cp.g, {
              tierId: (0, ip.i)(Wp).id
            })
          }), Pp && (0, vp.jsx)("div", {
            className: "StoreTilePitch",
            children: mp("store:giftPitch", {
              days: Yp
            })
          }), "recharge" === gp && (0, vp.jsx)(Fp, {
            daysLeft: Op,
            totalDays: Bp,
            urgent: Tp
          }), Qp && (0, vp.jsx)("div", {
            className: "StoreSuperRankMeterArea",
            children: (0, vp.jsx)("span", {
              className: "StoreSuperRankDaysLeft",
              children: Qp
            })
          }), Gp && (0, vp.jsx)(rp.f, {
            portrait: np,
            summary: Xp
          }), !Gp && (0, vp.jsx)(Sp, {}), (0, vp.jsxs)("div", {
            className: "StoreTileActions",
            children: [Ep && (0, vp.jsx)(dp.c, {
              onOfferedChange: tp
            }), (0, Dp.f)(Hp.product.tierId, Wp) && (0, vp.jsx)(qp.f, {
              state: gp,
              item: "superRank",
              price: Hp.price,
              busy: Ap,
              highlight: yp,
              quiet: Ep && hp,
              onAct: Jp,
              onNeedRecipient: Lp
            }), "needsRecipient" === gp && (0, vp.jsx)("span", {
              className: "StoreTileNote StoreTileNoteGift",
              children: mp("store:pickRecipientFirst")
            }), "recharge" === gp && Tp && (0, vp.jsx)("span", {
              className: "StoreTileNote StoreSuperRankEnding",
              children: 1 === Op ? mp("store:endsInOneDay") : mp("store:endsInDays", {
                days: Op
              })
            })]
          })]
        })]
      })
    }
  },
  38407: (pp, op, gp) => {
    gp.d(op, {
      b: () => vp
    });
    var Zp = gp(64),
      Tp = gp(738),
      zp = gp(2082),
      Op = gp(1521),
      Dp = gp(4421),
      ap = gp(1954),
      Bp = gp(3279),
      Ip = gp(5056),
      lp = gp(38352),
      bp = gp(38359),
      jp = gp(37945),
      qp = gp(2707),
      Cp = gp(5131),
      ip = gp(37923),
      Up = gp(4149),
      rp = gp(2735),
      dp = gp(1620);

    function Vp(pp) {
      let {
        giftName: op,
        onChooseRecipient: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)();
      return op ? (0, dp.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: Zp("store:giftFor", {
          name: op
        }),
        children: [Bp.c, " ", Zp("store:giftFor", {
          name: op
        })]
      }) : (0, dp.jsxs)("div", {
        ...(0, ap.fb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: gp,
        children: [Bp.c, " ", Zp("store:chooseRecipient")]
      })
    }

    function vp(pp) {
      return (0, rp.c)(Date.now()) ? (0, dp.jsx)(Rp, {
        ...pp
      }) : (0, dp.jsx)(Sp, {
        ...pp
      })
    }

    function Sp(pp) {
      let {
        state: op,
        wearer: gp,
        mode: Zp,
        giftName: zp,
        busy: ap,
        highlight: Bp,
        purchaseError: lp,
        onBack: qp,
        onChooseRecipient: Cp,
        onAct: ip
      } = pp;
      const {
        t: rp
      } = (0, Op.D)(), vp = (0, jp.b)("gift" !== Zp);
      return (0, dp.jsx)(bp.e, {
        tierId: Tp.t.id,
        wearer: gp,
        onBack: qp,
        recipient: "gift" === Zp && (0, dp.jsx)(Vp, {
          giftName: zp,
          onChooseRecipient: Cp
        }),
        cta: (0, dp.jsx)(Ip.f, {
          state: op,
          item: "superRank",
          price: (0, Up.u)(Date.now()).price,
          busy: ap,
          highlight: Bp,
          onAct: ip,
          onNeedRecipient: Cp
        }),
        afterCta: (0, dp.jsxs)(dp.Fragment, {
          children: [vp && (0, dp.jsx)("span", {
            className: "StoreTileNote",
            children: vp.text
          }), (null === vp || void 0 === vp ? void 0 : vp.manageUrl) && (0, dp.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: vp.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: pp => {
              (0, Dp.e)(pp, vp.manageUrl)
            },
            children: rp("payments:manageSubscription")
          }), lp && (0, dp.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: rp(lp)
          })]
        })
      })
    }

    function Rp(pp) {
      let {
        state: op,
        daysLeft: gp,
        wearer: Dp,
        mode: ap,
        giftName: Bp,
        busy: jp,
        highlight: rp,
        purchaseError: vp,
        onBack: Sp,
        onChooseRecipient: Rp,
        onAct: Fp
      } = pp;
      const {
        t: Ap
      } = (0, Op.D)(), yp = Date.now(), sp = "gift" !== ap, Jp = sp && "subscribed" === op, Lp = sp && !Jp && "pending" !== op && (0, qp.subscriptionsSold)(), [kp, Mp] = (0, Zp.useState)(!0);
      return (0, dp.jsx)(bp.e, {
        tierId: Tp.g.id,
        wearer: Dp,
        onBack: Sp,
        recipient: !sp && (0, dp.jsx)(Vp, {
          giftName: Bp,
          onChooseRecipient: Rp
        }),
        cta: (0, dp.jsxs)(dp.Fragment, {
          children: ["recharge" === op && gp > 0 && (0, dp.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: (0, lp.f)(Ap, gp)
          }), Lp && (0, dp.jsx)(Cp.c, {
            onOfferedChange: Mp
          }), sp && (0, dp.jsx)(ip.d, {}), !Jp && (0, zp.f)(Tp.g.id, yp) && (0, dp.jsx)(Ip.f, {
            state: op,
            item: "superRank",
            price: (0, Up.u)(yp).price,
            busy: jp,
            highlight: rp,
            quiet: Lp && kp,
            onAct: Fp,
            onNeedRecipient: Rp
          })]
        }),
        afterCta: vp && (0, dp.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Ap(vp)
        })
      })
    }
  },
  38359: (pp, op, gp) => {
    gp.d(op, {
      e: () => Sp,
      h: () => Vp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(1521),
      Dp = gp(1531),
      ap = gp(6327),
      Bp = gp(1954),
      Ip = gp(2958),
      lp = gp(1875),
      bp = gp(5871),
      jp = gp(4149),
      qp = gp(5489),
      Cp = gp(1620);

    function ip(pp) {
      let {
        wearer: op
      } = pp;
      return (0, Cp.jsx)(qp.e, {
        className: "HyperRankShowcase",
        wearer: op,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var Up = gp(5023),
      rp = gp(3207);
    const dp = gp.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Vp() {
      (0, rp.g)(dp, {
        lowPriority: !1
      })
    }

    function vp() {
      const {
        t: pp
      } = (0, Op.D)(), [op, gp] = (0, zp.useState)("starting"), Zp = (0, zp.useRef)(null), Tp = (0, Ip.d)(), bp = (0, zp.useRef)(null), jp = (0, zp.useCallback)((() => {
        const pp = Zp.current;
        null !== pp.error && pp.load();
        const op = pp.play();
        bp.current = op, op.catch((pp => {
          (0, ap.b)("Failed to play Super Rank video", pp), Tp.current && bp.current === op && gp("failed")
        }))
      }), [Tp]);
      return (0, zp.useEffect)((() => {
        const pp = Zp.current;
        let op;

        function gp() {
          clearTimeout(op), op = setTimeout(jp, 3e3)
        }
        return jp(), pp.addEventListener("ended", gp), () => {
          clearTimeout(op), pp.removeEventListener("ended", gp)
        }
      }), [jp]), (0, Cp.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Cp.jsx)("video", {
          ref: Zp,
          src: `${Dp.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: dp,
          muted: !0,
          playsInline: !0,
          controls: "playing" === op,
          onPlaying: () => {
            gp("playing")
          },
          onError: () => {
            gp("failed")
          }
        }), ("failed" === op || "loading" === op) && (0, Cp.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Cp.jsx)(Bp.d, {
            ariaLabel: pp("general:play"),
            loading: "loading" === op,
            onClick: () => {
              gp("loading"), jp()
            },
            touchPressOn: "pointerup",
            children: (0, Cp.jsx)(lp.e, {
              name: "play"
            })
          })
        })]
      })
    }

    function Sp(pp) {
      let {
        tierId: op,
        wearer: gp,
        onBack: Zp,
        cta: zp,
        recipient: Dp,
        afterCta: ap
      } = pp;
      const {
        t: Ip
      } = (0, Op.D)(), lp = "hyper" === (0, jp.n)(op).look;
      return (0, Cp.jsxs)("div", {
        className: Tp()("StoreSuperRankDetail", {
          StoreHyperRankDetail: lp
        }),
        children: [(0, Cp.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Cp.jsx)(Bp.b, {
            className: "StoreDetailBackButton",
            onClick: Zp,
            padBack: !0,
            showPress: !0,
            children: Ip("general:back")
          }), (0, Cp.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Cp.jsx)(jp.g, {
              tierId: op
            })
          }), Dp]
        }), (0, Cp.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [lp && (0, Cp.jsx)(ip, {
            wearer: gp
          }), !lp && (0, Cp.jsx)(vp, {}), (0, Cp.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [lp && (0, Cp.jsx)(Up.b, {}), !lp && (0, Cp.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Cp.jsx)(bp.d, {
                tierId: op
              })
            }), (0, Cp.jsxs)("div", {
              className: "StoreTileActions",
              children: [zp, ap]
            })]
          })]
        })]
      })
    }
  },
  38374: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = (0, gp(64).createContext)(!1)
  },
  38342: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp
    });
    var Zp = gp(64),
      Tp = gp(6900),
      zp = gp(961),
      Op = gp(3075),
      Dp = gp(4615),
      ap = gp(1894);
    const Bp = 2e3,
      Ip = 5e3,
      lp = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function bp(pp, op) {
      const [bp] = (0, Zp.useState)(Op.j), [jp, qp] = (0, Zp.useState)(!1);
      bp && op && !jp && qp(!0);
      const Cp = (0, ap.w)(),
        ip = bp && jp && pp && !Cp;
      (0, Zp.useEffect)((() => {
        if (!ip) return;
        let pp = null,
          op = null,
          Zp = null;
        const Op = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Dp.getBillingClient)().purchaseUnderWay,
          ap = () => {
            var gp;
            null === (gp = Zp) || void 0 === gp || gp(), Zp = null, null !== pp && (clearTimeout(pp), pp = null), null !== op && (clearTimeout(op), op = null)
          },
          bp = () => {
            (0, Tp.m)(!1), (0, Tp.k)(!1), ap(), pp = setTimeout((() => {
              pp = null, Zp = (0, zp.d)((() => {
                Zp = null, Op() ? bp() : ((0, Tp.m)(!0), op = setTimeout((() => {
                  op = null, Zp = (0, zp.d)((() => {
                    Zp = null, Op() ? bp() : (0, Tp.k)(!0)
                  }))
                }), Ip - Bp), Promise.resolve().then((() => gp(6892))).then((pp => {
                  pp.startBackgroundGameSetup()
                }), (pp => {
                  console.warn("Background game setup: its chunk failed to load", pp)
                })))
              }))
            }), Bp)
          };
        for (const gp of lp) window.addEventListener(gp, bp, {
          capture: !0,
          passive: !0
        });
        return bp(), () => {
          for (const pp of lp) window.removeEventListener(pp, bp, {
            capture: !0
          });
          ap(), (0, Tp.m)(!1), (0, Tp.k)(!1)
        }
      }), [ip])
    }
  },
  37921: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp
    });
    var Zp = gp(1036),
      Tp = gp(4719),
      zp = gp(6463),
      Op = gp(6470);

    function Dp() {
      var pp;
      return (0, Tp.b)(Zp.O, (null !== (pp = (0, Op.e)()) && void 0 !== pp ? pp : zp.l).settingsLine)
    }
  },
  38335: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(1620);

    function Tp() {
      return (0, Zp.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }
  },
  38277: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1620);

    function Op(pp) {
      let {
        owned: op,
        total: gp
      } = pp;
      return gp <= 1 ? null : (0, zp.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: gp
        }, ((pp, gp) => (0, zp.jsx)("span", {
          className: Tp()("TierPip", {
            Filled: gp < op
          })
        }, gp)))
      })
    }
  },
  38401: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp
    });
    var Zp = gp(64),
      Tp = gp(6194);

    function zp() {
      const [pp, op] = (0, Zp.useState)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        let pp = !0;
        return (0, Tp.f)().then((() => {
          pp && op(!0)
        })), () => {
          pp = !1
        }
      }), []), pp
    }
  },
  38487: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => Dp
    });
    var Zp = gp(64),
      Tp = gp(961);
    const zp = 2e3,
      Op = {
        display: "none"
      };

    function Dp(pp) {
      const [op, gp] = (0, Zp.useState)({
        show: pp,
        key: 0,
        hiddenKeys: []
      });
      op.show !== pp && gp(pp ? {
        ...op,
        show: pp
      } : {
        show: pp,
        key: op.key + 1,
        hiddenKeys: [...op.hiddenKeys, op.key]
      });
      const Op = op.hiddenKeys.length > 0;
      return (0, Zp.useEffect)((() => {
        if (Op) return (0, Tp.d)((() => {
          gp((pp => ({
            ...pp,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: zp
        })
      }), [Op]), pp ? {
        keys: [...op.hiddenKeys, op.key],
        shownKey: op.key
      } : {
        keys: op.hiddenKeys,
        shownKey: null
      }
    }
  },
  38299: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      g: () => Op,
      j: () => Dp
    });
    var Zp = gp(64);
    const Tp = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let zp = !1;

    function Op() {
      return !zp
    }

    function Dp(pp, op) {
      const gp = (0, Zp.useRef)(pp);
      gp.current = pp, (0, Zp.useEffect)((() => {
        const pp = () => {
          zp = gp.current, op(null)
        };
        return window.addEventListener("pointerdown", pp, {
          capture: !0
        }), () => {
          window.removeEventListener("pointerdown", pp, {
            capture: !0
          }), zp = !1
        }
      }), [op])
    }
  },
  38084: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp
    });
    var Zp = gp(1521),
      Tp = gp(9338),
      zp = gp(11957),
      Op = gp(38088),
      Dp = gp(1620);
    const ap = {
        color: 16777215,
        name: "white"
      },
      Bp = {
        color: 0,
        name: "black"
      },
      Ip = [ap, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, Bp],
      lp = [Bp, ap];

    function bp(pp) {
      return `${pp} px`
    }

    function jp(pp) {
      return `${pp}%`
    }

    function qp(pp) {
      let {
        settings: op,
        onChange: gp
      } = pp;
      const {
        t: ap
      } = (0, Zp.D)(), Bp = (pp, Zp) => {
        gp((0, Op.A)(op, pp, Zp))
      }, qp = function(pp, gp) {
        let Zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bp;
        const {
          min: zp,
          max: ap,
          step: Ip
        } = Op.e[pp];
        return (0, Dp.jsx)(Tp.i, {
          name: gp,
          min: zp,
          max: ap,
          step: Ip,
          initValue: op[pp],
          format: Zp,
          onChange: op => {
            Bp(pp, op)
          }
        }, pp)
      }, Cp = (pp, gp, Zp) => (0, Dp.jsx)(zp.e, {
        label: pp,
        value: (0, Op.m)(op[gp]),
        swatches: Zp.map((pp => {
          let {
            color: op,
            name: gp
          } = pp;
          return {
            colour: (0, Op.m)(op),
            label: ap(`crosshairSettings:color_${gp}`)
          }
        })),
        customLabel: ap("crosshairSettings:customColor"),
        onChange: pp => {
          const op = (0, Op.t)(pp);
          null !== op && Bp(gp, op)
        }
      }), ip = ["lines", "dot", "circle"].filter((pp => op[pp])), Up = (pp, gp, Zp) => (0, Dp.jsx)(Tp.d, {
        label: gp,
        checked: op[pp],
        disabled: 1 === ip.length && ip[0] === pp,
        circleInfoText: Zp,
        onClick: op => {
          Bp(pp, op)
        }
      }, pp), rp = "shapes" === op.style;
      return (0, Dp.jsxs)(Dp.Fragment, {
        children: [(0, Dp.jsx)(Tp.f, {
          label: ap("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: ap("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: ap("crosshairSettings:styleShapes")
          }],
          value: op.style,
          onChange: pp => {
            Bp("style", pp)
          }
        }), Cp(ap("crosshairSettings:color"), "color", Ip), qp("opacity", ap("crosshairSettings:opacity"), jp), !rp && qp("size", ap("crosshairSettings:size"), jp), rp && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Up("lines", ap("crosshairSettings:lines")), op.lines && qp("lineLength", ap("crosshairSettings:lineLength")), op.lines && qp("lineThickness", ap("crosshairSettings:lineThickness")), op.lines && qp("gap", ap("crosshairSettings:gap")), op.lines && Up("tStyle", ap("crosshairSettings:tStyle"))]
        }), rp && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Up("dot", ap("crosshairSettings:dot")), op.dot && qp("dotSize", ap("crosshairSettings:dotSize"))]
        }), rp && (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Up("circle", ap("crosshairSettings:circle")), op.circle && qp("circleRadius", ap("crosshairSettings:circleRadius")), op.circle && qp("circleThickness", ap("crosshairSettings:circleThickness"))]
        }), (0, Dp.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [qp("outline", ap("crosshairSettings:outline"), (pp => pp > 0 ? bp(pp) : ap("crosshairSettings:off"))), op.outline > 0 && Cp(ap("crosshairSettings:outlineColor"), "outlineColor", lp)]
        }), Up("growOnClick", ap("crosshairSettings:growOnClick")), rp && Up("forGuns", ap("crosshairSettings:forGuns"), ap("crosshairSettings:forGunsInfo"))]
      })
    }
  },
  38096: (pp, op, gp) => {
    gp.d(op, {
      b: () => Vp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(18),
      ap = gp(1631),
      Bp = gp(1521),
      Ip = gp(1607),
      lp = gp(1954),
      bp = gp(1875),
      jp = gp(38102),
      qp = gp(38108),
      Cp = gp(38084),
      ip = gp(38121),
      Up = gp(38111),
      rp = gp(1620);
    const dp = "crosshairFullScreen";

    function Vp(pp) {
      let {
        settings: op,
        touch: gp,
        backdrop: Zp,
        onBackdrop: Vp,
        inGame: vp,
        onChange: Sp,
        onClose: Rp
      } = pp;
      const {
        t: Fp
      } = (0, Bp.D)(), Ap = (0, zp.useRef)(null);
      (0, ap.p)("popup", Ap, Rp),
      function(pp) {
        const op = (0, zp.useRef)(pp);
        op.current = pp, (0, zp.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [dp]: !0
          }, "");
          let pp = !1;
          const gp = () => {
            pp = !0, op.current()
          };
          return window.addEventListener("popstate", gp), () => {
            var op;
            window.removeEventListener("popstate", gp), !pp && null !== (op = window.history.state) && void 0 !== op && op[dp] && window.history.back()
          }
        }), [])
      }(Rp);
      const yp = (0, zp.useRef)(Rp);
      yp.current = Rp, (0, zp.useEffect)((() => {
        function pp(pp) {
          "Escape" === pp.key && (pp.stopPropagation(), yp.current())
        }
        return window.addEventListener("keydown", pp, !0), () => {
          window.removeEventListener("keydown", pp, !0)
        }
      }), []);
      const sp = (0, ip.e)(op, ".CrosshairFullScreenPanel"),
        [Jp, Lp] = (0, zp.useState)(!0),
        kp = Jp && vp;
      (0, zp.useEffect)((() => {
        if (kp) return Dp.b.set({
          crosshairGameView: !0
        }), () => {
          Dp.b.set({
            crosshairGameView: !1
          })
        }
      }), [kp]);
      const [Mp, np] = (0, zp.useState)(!0);
      return (0, Op.createPortal)((0, rp.jsxs)("div", {
        ref: Ap,
        className: "CrosshairFullScreen",
        style: kp ? void 0 : (0, jp.f)(Zp),
        ...sp.handlers,
        children: [(0, rp.jsx)(Up.d, {
          settings: op,
          touch: gp,
          inEditor: !0,
          ...sp.view
        }), (0, rp.jsxs)(Ip.b, {
          level: 2,
          className: Tp()("CrosshairFullScreenPanel", {
            Collapsed: !Mp
          }),
          children: [(0, rp.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, rp.jsx)(qp.c, {
              backdrop: Zp,
              onChange: pp => {
                Lp(!1), Vp(pp)
              },
              game: vp ? {
                selected: kp,
                onSelect: () => {
                  Lp(!0)
                }
              } : void 0
            }), (0, rp.jsx)(lp.Y, {
              className: "CrosshairPanelToggle",
              ariaLabel: Fp(Mp ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                np(!Mp)
              },
              children: (0, rp.jsx)(bp.e, {
                name: Mp ? "caret-up" : "pen"
              })
            }), (0, rp.jsx)(lp.d, {
              className: "CrosshairFullScreenDone",
              onClick: Rp,
              padDefaultFocus: !0,
              children: Fp("crosshairSettings:done")
            })]
          }), Mp && (0, rp.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, rp.jsx)(qp.f, {
              settings: op,
              touch: gp,
              backdrop: Zp,
              onChange: Sp
            }), (0, rp.jsx)(Cp.d, {
              settings: op,
              onChange: Sp
            })]
          })]
        })]
      }), document.body)
    }
  },
  38108: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp,
      f: () => ip
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1875),
      Dp = gp(38102),
      ap = gp(38088);

    function Bp(pp) {
      return Object.freeze({
        ...ap.f,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...pp
      })
    }
    const Ip = [{
        id: "default",
        settings: ap.f
      }, {
        id: "cross",
        settings: Bp({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: Bp({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: Bp({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: Bp({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: Bp({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: Bp({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: Bp({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      lp = ["growOnClick", "forGuns"];
    var bp = gp(38111),
      jp = gp(1620);

    function qp(pp) {
      let {
        label: op,
        selected: gp,
        onClick: Zp,
        className: zp,
        style: Op,
        children: Dp
      } = pp;
      return (0, jp.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": gp,
        title: op,
        "aria-label": op,
        "data-pad-focusable": !0,
        className: Tp()("CrosshairBackdropSwatch", zp, {
          Selected: gp
        }),
        style: Op,
        onClick: Zp,
        children: Dp
      })
    }

    function Cp(pp) {
      let {
        backdrop: op,
        onChange: gp,
        game: Zp
      } = pp;
      const {
        t: Tp
      } = (0, zp.D)();
      return (0, jp.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Tp("crosshairSettings:background"),
        children: [Zp && (0, jp.jsx)(qp, {
          label: Tp("crosshairSettings:bg_game"),
          selected: Zp.selected,
          onClick: Zp.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, jp.jsx)(Op.e, {
            name: "cube"
          })
        }), Dp.d.map((pp => (0, jp.jsx)(qp, {
          label: Tp(`crosshairSettings:bg_${pp}`),
          selected: !(null !== Zp && void 0 !== Zp && Zp.selected) && pp === op,
          style: (0, Dp.f)(pp),
          onClick: () => {
            gp(pp)
          }
        }, pp)))]
      })
    }

    function ip(pp) {
      let {
        settings: op,
        touch: gp,
        backdrop: Zp,
        onChange: Op
      } = pp;
      const {
        t: Bp
      } = (0, zp.D)(), qp = function(pp) {
        var op;
        return null !== (op = Ip.find((op => (0, ap.x)(op.settings, pp, lp)))) && void 0 !== op ? op : null
      }(op);
      return (0, jp.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": Bp("crosshairSettings:presets"),
        children: Ip.map((pp => {
          const zp = (null === qp || void 0 === qp ? void 0 : qp.id) === pp.id;
          return (0, jp.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": zp,
            "data-pad-focusable": !0,
            className: Tp()("CrosshairPreset", {
              Selected: zp
            }),
            onClick: () => {
              Op(function(pp, op) {
                return {
                  ...op.settings,
                  growOnClick: pp.growOnClick,
                  forGuns: pp.forGuns
                }
              }(op, pp))
            },
            children: [(0, jp.jsx)("div", {
              className: "CrosshairPresetStage",
              style: (0, Dp.f)(Zp),
              children: (0, jp.jsx)(bp.d, {
                settings: pp.settings,
                touch: gp,
                inPreview: !0
              })
            }), (0, jp.jsx)("div", {
              className: "CrosshairPresetName",
              children: Bp(`crosshairSettings:preset_${pp.id}`)
            })]
          }, pp.id)
        }))
      })
    }
  },
  38127: (pp, op, gp) => {
    gp.d(op, {
      e: () => jp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(1521),
      Dp = gp(5257),
      ap = gp(1875),
      Bp = gp(1954),
      Ip = gp(2279),
      lp = gp(38132),
      bp = gp(1620);

    function jp(pp) {
      let {
        settings: op,
        onChange: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)(), jp = (0, lp.j)(op), [qp, Cp] = (0, Dp.g)(), [ip, Up] = (0, zp.useState)(!1), rp = (0, zp.useRef)(null), [dp, Vp] = (0, Dp.g)(), [vp, Sp] = (0, zp.useState)(!1);
      return (0, bp.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, bp.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, bp.jsxs)(Bp.Y, {
            className: Tp()("CrosshairCopy", {
              ActiveSecondaryButton: qp
            }),
            onClick: () => {
              (0, Dp.f)(jp, {
                useShareSheet: !1,
                onOutcome: pp => {
                  Up("failed" === pp), "copied" === pp && Cp()
                }
              })
            },
            children: [(0, bp.jsx)(ap.e, {
              name: qp ? "check" : "copy"
            }), " ", Zp(qp ? "general:copied" : "crosshairSettings:copy")]
          }), (0, bp.jsx)(Ip.b, {
            className: "CrosshairPaste",
            domRef: rp,
            ariaLabel: Zp("crosshairSettings:paste"),
            placeholderText: Zp("crosshairSettings:paste"),
            onValueChange: pp => {
              const op = (0, lp.g)(pp);
              Sp(!op && pp.trim().length >= lp.d), op && (gp(op), rp.current.value = "", Vp())
            }
          })]
        }), ip && (0, bp.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: jp,
          "aria-label": Zp("crosshairSettings:copy"),
          onFocus: pp => {
            pp.currentTarget.select()
          }
        }), (0, bp.jsxs)("div", {
          "aria-live": "polite",
          children: [vp && (0, bp.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Zp("crosshairSettings:pasteInvalid")
          }), dp && !vp && (0, bp.jsx)("div", {
            className: "CrosshairShareNote",
            children: Zp("crosshairSettings:applied")
          })]
        })]
      })
    }
  },
  38121: (pp, op, gp) => {
    gp.d(op, {
      d: () => qp,
      e: () => jp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(2262),
      Dp = gp(1607),
      ap = gp(38102),
      Bp = gp(38111),
      Ip = gp(1620);
    const lp = 6,
      bp = 600;

    function jp(pp, op) {
      const [gp, Zp] = (0, zp.useState)(!1), Tp = () => {
        Zp(!1)
      }, [Dp, ap] = (0, zp.useState)(!1), Bp = (0, zp.useRef)({
        growOnClick: pp.growOnClick,
        forGuns: pp.forGuns
      });
      (0, zp.useEffect)((() => {
        const op = Bp.current;
        Bp.current = {
          growOnClick: pp.growOnClick,
          forGuns: pp.forGuns
        }, (pp.growOnClick && !op.growOnClick || pp.forGuns && !op.forGuns) && ap(!0)
      }), [pp.growOnClick, pp.forGuns]), (0, zp.useEffect)((() => {
        if (!Dp) return;
        const pp = setTimeout((() => {
          ap(!1)
        }), bp);
        return () => {
          clearTimeout(pp)
        }
      }), [Dp]);
      const Ip = gp || Dp;
      return {
        view: {
          pressed: Ip,
          spread: Ip && pp.forGuns && !pp.growOnClick ? lp : 0
        },
        handlers: {
          onPointerDown: pp => {
            !pp.target.closest(op) && (0, Op.b)(pp.currentTarget, pp.pointerId) && Zp(!0)
          },
          onPointerUp: Tp,
          onPointerCancel: Tp,
          onLostPointerCapture: Tp
        }
      }
    }

    function qp(pp) {
      let {
        settings: op,
        touch: gp,
        backdrop: Zp,
        className: zp,
        children: Op,
        label: lp
      } = pp;
      const bp = jp(op, ".CrosshairStageControls");
      return (0, Ip.jsxs)(Dp.b, {
        level: 2,
        className: Tp()("CrosshairStage", zp),
        style: (0, ap.f)(Zp),
        ...bp.handlers,
        children: [(0, Ip.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": lp,
          children: (0, Ip.jsx)(Bp.d, {
            settings: op,
            touch: gp,
            inPreview: !0,
            ...bp.view
          })
        }), Op]
      })
    }
  },
  38102: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      f: () => Ip
    });
    var Zp = gp(7013),
      Tp = gp(7136),
      zp = gp(7179),
      Op = gp(7188);
    const Dp = ["sky", "grass", "stone", "sand", "snow", "night"],
      ap = "4rem";

    function Bp(pp) {
      return {
        backgroundImage: `url(${pp})`,
        backgroundSize: `${ap} ${ap}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function Ip(pp) {
      return {
        ...(() => {
          switch (pp) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return Bp(Zp);
            case "stone":
              return Bp(Tp);
            case "sand":
              return Bp(zp);
            case "snow":
              return Bp(Op);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }
  },
  38261: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = (0, gp(64).createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }))
  },
  37991: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(2670),
      Tp = gp(1521),
      zp = gp(11896),
      Op = gp(37997),
      Dp = gp(1620);

    function ap() {
      const {
        t: pp
      } = (0, Tp.D)();
      return (0, Zp.i)("localPlayerAlive") ? (0, Dp.jsx)(zp.d, {
        icon: "camera-alt",
        title: pp("screenshotMode:title"),
        sub: pp("screenshotMode:entrySub"),
        onClick: Op.e
      }) : null
    }
  },
  37937: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op
    });
    var Zp = gp(4625),
      Tp = gp(738),
      zp = gp(133);

    function Op(pp, op, gp) {
      const Op = Tp.r[(0, Tp.m)(Tp.r, op)],
        Dp = void 0 === Op ? void 0 : (0, zp.b)(pp.entitlements, Op.entitlementId);
      return void 0 === Dp || null === Dp.expiresAt || (0, Zp.h)(Dp) <= gp ? null : Dp.willRenew && null === Dp.billingIssueDetectedAt ? {
        renews: !0,
        at: Math.max(Dp.expiresAt, gp)
      } : {
        renews: !1,
        at: (0, Zp.h)(Dp)
      }
    }
  },
  37930: (pp, op, gp) => {
    gp.d(op, {
      d: () => lp,
      h: () => Ip,
      l: () => Bp,
      p: () => Dp
    });
    var Zp = gp(4625),
      Tp = gp(2719),
      zp = gp(1190),
      Op = gp(4615);
    const Dp = {
      appStore: "App Store",
      googlePlay: "Google Play",
      discord: "Discord"
    };

    function ap(pp, op) {
      return null !== op && void 0 !== op ? op : Zp.p[pp]
    }

    function Bp(pp, op) {
      const gp = Object.values(pp.subscriptions).find((pp => pp.store === op && !(0, Zp.m)(pp.status)));
      return void 0 === gp ? null : ap(op, gp.managementUrl)
    }

    function Ip(pp, op) {
      let {
        store: gp,
        managementUrl: zp
      } = pp;
      if (!(0, Zp.l)(gp)) return null;
      return {
        store: gp,
        url: gp === op || !(0, Tp.b)(op) ? ap(gp, zp) : null
      }
    }
    async function lp() {
      try {
        return function(pp) {
          const op = new Map;
          for (const {
              store: gp,
              status: Tp,
              autoRenewStatus: zp,
              managementUrl: Op
            }
            of Object.values(pp.subscriptions)) !(0, Zp.l)(gp) || (0, Zp.m)(Tp) || "willNotRenew" === zp || op.has(gp) || op.set(gp, ap(gp, Op));
          return Array.from(op, (pp => {
            let [op, gp] = pp;
            return {
              store: op,
              managementUrl: gp
            }
          }))
        }(await (0, zp.m)((0, Op.getBillingClient)().getCustomerInfo(), 5e3, "CustomerInfo got no answer in 5 s"))
      } catch (pp) {
        return console.error("Billing: loading CustomerInfo for the player's store subscriptions failed:", pp), null
      }
    }
  },
  37945: (pp, op, gp) => {
    gp.d(op, {
      b: () => qp
    });
    var Zp = gp(64),
      Tp = gp(4625),
      zp = gp(441),
      Op = gp(1437),
      Dp = gp(4547),
      ap = gp(2153),
      Bp = gp(1521),
      Ip = gp(2707),
      lp = gp(4687),
      bp = gp(37937),
      jp = gp(37930);

    function qp(pp) {
      const {
        t: op,
        selectedLanguage: gp
      } = (0, Bp.D)(), {
        userContext: qp
      } = (0, Op.d)(), {
        superRankInfo: Cp
      } = qp, ip = (0, Ip.usePurchasesAllowed)(), Up = pp && ((0, zp.Dc)(Cp) || qp.ranksMayChange) && ip, {
        accountId: rp,
        data: dp
      } = (0, Dp.l)(lp.c, Up);
      if ((0, Zp.useEffect)((() => {
          if (Up) return lp.c.watchAccount(), ap.e.addRefetchListener("billing", ((pp, op) => {
            "reconnected" === pp ? lp.c.refreshAfterReconnect(op) : lp.c.refresh()
          }))
        }), [Up]), !Up || !(0, zp.Dc)(Cp) || null === dp || rp !== qp.whamm) return null;
      const Vp = (0, bp.c)(dp, Cp.tier, Date.now());
      if (null === Vp) return null;
      const vp = Vp.renews ? "store:renewsOn" : "store:endsOn",
        Sp = (0, Bp.f)(gp.code, vp, Vp.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        Rp = (0, Ip.getBillingStore)(),
        Fp = null !== Rp && (0, Tp.l)(Rp) ? (0, jp.l)(dp, Rp) : null;
      return {
        text: op(vp, {
          date: Sp
        }),
        manageUrl: Fp
      }
    }
  },
  38307: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = (0, gp(1912).h)((pp => pp.PadLobbyShortcuts))
  },
  37822: (pp, op, gp) => {
    gp.d(op, {
      b: () => ao,
      f: () => zp,
      i: () => Op,
      j: () => Tp,
      l: () => Io,
      n: () => ap,
      o: () => Do,
      q: () => io
    });
    const Zp = "/index/player-report/submit",
      Tp = ["bug", "feedback"],
      zp = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Op = ["idea", "balance", "like", "dislike", "other"],
      Dp = {
        bug: zp,
        feedback: Op
      },
      ap = ["minor", "moderate", "urgent"];
    const Bp = 10,
      Ip = 1e3,
      lp = ["image/png", "image/jpeg", "image/webp"],
      bp = [...lp, "video/mp4", "video/webm"],
      jp = 10485760,
      qp = 5,
      Cp = 2;
    const ip = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      Up = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var rp = gp(37832),
      dp = gp(762),
      Vp = gp(1549),
      vp = gp(1531),
      Sp = gp(1446);
    const Rp = 1024 * Number.parseInt("32KB", 10),
      Fp = 4096,
      Ap = 512,
      yp = ["recentErrors", "deviceLines"];

    function sp(pp) {
      var op;
      return (new TextEncoder).encode(null !== (op = JSON.stringify(pp)) && void 0 !== op ? op : "").length
    }

    function Jp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var pp, op;
          const gp = null !== (pp = null === (op = Sp.userContextManager.peekCurrentUserContext()) || void 0 === op ? void 0 : op.getMetricsCookies()) && void 0 !== pp ? pp : null;
          return Rp - (null === gp ? Fp : sp(gp) + Ap)
        }(),
        gp = pp;
      for (const Zp of yp) {
        if (sp(gp) <= op) break;
        const pp = {
          ...gp.context
        };
        delete pp[Zp], gp = {
          ...gp,
          context: pp
        }
      }
      return gp
    }
    var Lp = gp(784),
      kp = gp(421),
      Mp = gp(1990),
      np = gp(2287),
      Xp = gp(5847),
      mp = gp(2453),
      Wp = gp(1817),
      cp = gp(1281),
      Gp = gp(848),
      wp = gp(1574);
    async function Pp(pp, op) {
      let gp;
      const Zp = new Promise((pp => {
        gp = setTimeout((() => {
          pp(!1)
        }), op)
      }));
      try {
        return await Promise.race([pp.then((() => !0)), Zp])
      } finally {
        clearTimeout(gp)
      }
    }
    var Hp = gp(1265),
      Yp = gp(1826),
      xp = gp(37829),
      Qp = gp(2419);
    const Ep = 1500,
      hp = 300,
      tp = "private";
    async function ep(pp) {
      const op = ip,
        Zp = (0, cp.f)(),
        Tp = {
          build: "" === Zp ? String(Lp.e) : `${Lp.e}+${Zp}`,
          client: mp.l.client,
          site: Gp.siteUsed,
          userAgent: navigator.userAgent.slice(0, op.userAgentLength),
          language: wp.f.get().getCurrentLanguageCode()
        },
        zp = (0, Hp.peekVisitSessionId)();
      null !== zp && (Tp.visitSessionId = zp);
      const Op = (0, Mp.e)().route.slice(0, op.routeLength);
      "" !== Op && (Tp.route = Op), Tp.viewport = (0, xp.f)().slice(0, op.stringLength);
      const Dp = (0, Xp.j)();
      null !== Dp && (Tp.replayRecordingId = Dp);
      const ap = np.appBridge.appHello;
      if (ap) {
        Tp.app = {
          platform: ap.platform
        };
        const pp = [ap.appVersion, "" === ap.build ? "" : `(${ap.build})`].filter(Boolean).join(" ");
        "" !== pp && (Tp.app.version = pp.slice(0, op.stringLength))
      }
      const Bp = (0, Yp.n)();
      null !== Bp.renderBackend && (Tp.renderBackend = Bp.renderBackend.slice(0, op.stringLength));
      const Ip = (0, Wp.b)();
      if (null !== Ip.gameNameWithVariation) {
        Tp.game = Ip.gameNameWithVariation, null !== Ip.lobbyName && (Tp.lobby = (0, kp.y)(Ip.lobbyName) ? String(Ip.lobbyName) : tp);
        const pp = function(pp) {
          if (null !== pp) try {
            return new URL(pp).host || void 0
          } catch {
            return
          }
        }(Ip.websocketUrl);
        void 0 !== pp && (Tp.serverId = pp.slice(0, op.stringLength)), null !== Bp.fps && (Tp.fps = Math.round(10 * Bp.fps) / 10), null !== Bp.pingMs && (Tp.pingMs = Math.round(Bp.pingMs))
      } else void 0 !== pp && "" !== pp && (Tp.game = pp.slice(0, op.stringLength));
      const lp = function() {
        const pp = ip.recentErrorFieldLength;
        return (0, Qp.r)().slice(-ip.recentErrors).map((op => {
          let {
            atMs: gp,
            kind: Zp,
            code: Tp,
            message: zp,
            fingerprint: Op
          } = op;
          const Dp = {
            atMs: Math.round(gp),
            kind: Zp.slice(0, pp),
            code: Tp.slice(0, pp),
            message: zp
          };
          return null !== Op && (Dp.fingerprint = Op), Dp
        }))
      }();
      lp.length > 0 && (Tp.recentErrors = lp);
      const bp = await async function() {
        let pp;
        return await Pp((async () => {
          const op = await gp.e(39).then((() => gp(9383)));
          await Pp(op.clientHintsRead, hp), pp = op.debugDeviceLines().slice(0, ip.deviceLines).map((pp => pp.slice(0, ip.deviceLineLength)))
        })().catch((pp => {
          console.warn("The player report's device lines didn't load", pp)
        })), Ep), pp
      }();
      return void 0 !== bp && (Tp.deviceLines = bp), Tp
    }
    var fp = gp(1036),
      Kp = gp(1780);
    let Np = null,
      po = !1,
      oo = null,
      go = 0;
    const Zo = 6e4,
      To = new Set;

    function zo() {
      return !0 === Np && !po
    }

    function Oo() {
      for (const op of [...To]) try {
        op()
      } catch (pp) {
        console.warn("A player report listener threw", pp)
      }
    }

    function Do() {
      return null !== oo || null !== Np || performance.now() < go || (oo = (0, Kp.i)(fp.B).catch((pp => (console.warn("The player reports flag couldn't be read", pp), null))).then((pp => {
        if (oo = null, null === pp) return void(go = performance.now() + Zo);
        const op = zo();
        Np = pp, zo() !== op && Oo()
      }))), zo()
    }

    function ao(pp) {
      return To.add(pp), () => {
        To.delete(pp)
      }
    }

    function Bo(pp) {
      const {
        maxAttachments: op,
        contentTypes: gp
      } = function(pp) {
        return pp ? {
          maxAttachments: Cp,
          contentTypes: lp
        } : {
          maxAttachments: qp,
          contentTypes: bp
        }
      }(pp);
      return {
        maxFiles: op,
        contentTypes: gp,
        maxFileBytes: jp,
        minTextLength: Bp,
        maxTextLength: Ip
      }
    }

    function Io() {
      return Bo(function() {
        var pp;
        const op = null === (pp = Sp.userContextManager.peekCurrentUserContext()) || void 0 === pp ? void 0 : pp.signedInAccountId();
        return void 0 === op || null === op
      }())
    }

    function bo(pp, op) {
      let {
        kind: gp,
        category: Zp,
        severity: Tp,
        text: zp,
        files: Op
      } = pp;
      if (!(gp in Dp)) return "invalid";
      if (!Dp[gp].includes(Zp)) return "badCategory";
      if (! function(pp, op) {
          return void 0 === op || null === op ? "bug" !== pp : ap.includes(op)
        }(gp, Tp)) return "badSeverity";
      if (zp.length < op.minTextLength) return "textTooShort";
      if (zp.length > op.maxTextLength) return "textTooLong";
      if (Op.length > op.maxFiles) return "tooManyAttachments";
      for (const Dp of Op) {
        if (!op.contentTypes.includes(Dp.type)) return "attachmentTypeNotAllowed";
        if (Dp.size < 1) return "invalid";
        if (Dp.size > op.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function jo(pp, op) {
      const gp = new Set,
        Zp = new Set;
      return await Promise.all(pp.map((async pp => {
        const Tp = op[pp.index];
        void 0 === Tp || Zp.has(pp.index) || (Zp.add(pp.index), await async function(pp, op) {
          try {
            const gp = await fetch(pp.uploadUrl, {
                method: "PUT",
                headers: pp.headers,
                body: op,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Vp.u)(rp.s + (0, rp.u)(op.size))
              }),
              Zp = gp.ok || 412 === gp.status;
            return Zp || console.warn(`A player report attachment's upload was answered ${gp.status}`), Zp
          } catch (gp) {
            return console.warn("A player report attachment didn't upload", gp instanceof Error ? gp.name : ""), !1
          }
        }(pp, Tp) && gp.add(pp.index))
      }))), op.flatMap(((pp, op) => gp.has(op) ? [] : [op]))
    }

    function qo(pp) {
      if (!(pp instanceof dp.b)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === pp.httpCode) {
        const op = pp.responseBody,
          gp = function(pp) {
            return "string" === typeof pp && Up.includes(pp)
          }(null === op || void 0 === op ? void 0 : op.reason) ? op.reason : "invalid";
        return "disabled" === gp ? (function() {
          const pp = zo();
          po = !0, pp && Oo()
        }(), {
          ok: !1,
          reason: gp
        }) : "rateLimited" === gp ? {
          ok: !1,
          reason: gp
        } : {
          ok: !1,
          reason: "refused",
          refusal: gp
        }
      }
      return 429 === pp.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === pp.httpCode || 400 === pp.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Co(pp) {
      return (0, Sp.postJsonWithMetricsCookiesAndJsonResponse)(`${vp.clientSideServerUrls.indexUrl}${Zp}`, pp, {
        retries: 0
      })
    }
    async function io(pp) {
      try {
        if (!1 === Np || po) return {
          ok: !1,
          reason: "disabled"
        };
        const gp = {
            ...pp,
            text: pp.text.trim(),
            files: [...pp.files]
          },
          Zp = bo(gp, Io());
        if (null !== Zp) return {
          ok: !1,
          reason: "refused",
          refusal: Zp
        };
        const Tp = gp.files.map((pp => ({
            contentType: pp.type,
            byteLength: pp.size
          }))),
          zp = await ep(gp.game).catch((pp => (console.warn("A player report's context couldn't be read", pp), {}))),
          Op = {
            kind: gp.kind,
            category: gp.category,
            text: gp.text,
            attachments: Tp,
            context: zp
          };
        let Dp;
        void 0 !== gp.severity && (Op.severity = gp.severity);
        try {
          Dp = await async function(pp) {
            const op = Jp(pp);
            try {
              return await Co(op)
            } catch (gp) {
              const Zp = Jp(pp, 0);
              if (!(gp instanceof dp.b) || 413 !== gp.httpCode || JSON.stringify(Zp) === JSON.stringify(op)) throw gp;
              return await Co(Zp)
            }
          }(Op)
        } catch (op) {
          return qo(op)
        }
        const ap = !0 === Dp.attachmentsRefused,
          Bp = ap ? [] : await jo(Array.isArray(Dp.uploads) ? Dp.uploads : [], gp.files);
        return {
          ok: !0,
          reportId: String(Dp.reportId),
          attachmentsFailed: Bp.length,
          attachmentsRefused: ap
        }
      } catch (gp) {
        return console.warn("A player report couldn't be sent", gp instanceof Error ? gp.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
  },
  37829: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      f: () => Ip
    });
    var Zp = gp(1941);

    function Tp(pp, op) {
      const gp = 10 ** op;
      return Math.round(pp * gp) / gp
    }

    function zp(pp, op) {
      return `${Tp(pp,1)}x${Tp(op,1)}`
    }

    function Op(pp, op, gp, Zp) {
      return `${zp(pp,op)}+${Tp(gp,1)}+${Tp(Zp,1)}`
    }

    function Dp() {
      var pp, op;
      const gp = [`inner ${zp(window.innerWidth,window.innerHeight)}`, `screen ${zp(window.screen.width,window.screen.height)}`],
        Dp = window.visualViewport;
      Dp && gp.push(`visual ${Op(Dp.width,Dp.height,Dp.offsetLeft,Dp.offsetTop)}@${Tp(Dp.scale,2)}`), gp.push(`dpr ${Tp(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Zp.o)() ? "yes" : "no"));
      const ap = null === (pp = window.screen.orientation) || void 0 === pp ? void 0 : pp.type;
      ap && gp.push(`orientation ${ap}`);
      const Bp = null !== (op = document.getElementById("wasm-game-canvas")) && void 0 !== op ? op : document.getElementById("noa-canvas");
      if (Bp) {
        const pp = Bp.getBoundingClientRect(),
          op = "hidden" === getComputedStyle(Bp).visibility ? " hidden" : "";
        gp.push(`canvas ${Op(pp.width,pp.height,pp.left,pp.top)}${op}`)
      } else gp.push("canvas none");
      return gp.join(" ")
    }
    let ap = null;

    function Bp() {
      try {
        ap = Dp()
      } catch (pp) {
        ap = null, console.warn("The player report's viewport wasn't read", pp)
      }
    }

    function Ip() {
      var pp;
      return null !== (pp = ap) && void 0 !== pp ? pp : Dp()
    }
  },
  38286: (pp, op, gp) => {
    gp.d(op, {
      A: () => Ip,
      E: () => rp,
      c: () => zp,
      d: () => Tp,
      f: () => Dp,
      h: () => lp,
      j: () => Bp,
      m: () => Op,
      o: () => Cp,
      q: () => ip,
      r: () => dp,
      u: () => jp,
      w: () => bp,
      z: () => ap
    });
    var Zp = gp(441);
    const Tp = "bedwarsHud:",
      zp = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Op(pp) {
      if ("" !== pp) return {
        "--team": (0, Zp.V)(pp),
        "--teamText": (0, Zp.Y)(pp)
      }
    }

    function Dp(pp) {
      return `${(0,Zp.U)(pp)} Bed`
    }

    function ap(pp) {
      const op = /^_?(\w+) Bed$/.exec(pp);
      return op ? (0, Zp.L)(op[1]) : null
    }

    function Bp(pp, op) {
      return pp(`${Tp}team_${op}`)
    }

    function Ip(pp, op) {
      return [...pp.filter((pp => {
        let [gp] = pp;
        return gp === op
      })), ...pp.filter((pp => {
        let [gp] = pp;
        return gp !== op
      }))]
    }

    function lp(pp, op) {
      return pp(`${Tp}phase_${op}`)
    }

    function bp(pp) {
      switch (pp) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function jp(pp) {
      return "slowerRespawns" === pp ? "hourglass" : "shield-halved"
    }
    const qp = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Cp(pp, op, gp) {
      return qp.has(op) ? pp(`${Tp}upgrade_${op}`, {
        level: (0, Zp.O)(gp)
      }) : pp("alarm" === op && gp >= 2 ? `${Tp}upgrade_recallAlarm` : `${Tp}upgrade_${op}`)
    }

    function ip(pp) {
      return pp.chest ? null : zp.map((op => {
        let gp = 0;
        for (const Tp of pp.player) {
          var Zp;
          if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) === op) gp += null !== (Zp = Tp.amount) && void 0 !== Zp ? Zp : 1
        }
        return gp
      })).join(",")
    }

    function Up(pp) {
      return pp.split(",").map(Number)
    }

    function rp(pp, op) {
      const gp = null === op ? void 0 : Up(op);
      return Object.fromEntries(zp.map(((op, Zp) => {
        var Tp;
        const zp = pp[op],
          Op = null !== (Tp = null === zp || void 0 === zp ? void 0 : zp.amount) && void 0 !== Tp ? Tp : 0,
          Dp = null === zp || void 0 === zp ? void 0 : zp.inventoryAmount;
        return [op, gp && void 0 !== Dp ? Math.max(0, Op + gp[Zp] - Dp) : Op]
      })))
    }

    function dp(pp, op) {
      const gp = Up(op);
      return zp.every(((op, Zp) => {
        var Tp;
        return (null === (Tp = pp[op]) || void 0 === Tp ? void 0 : Tp.inventoryAmount) === gp[Zp]
      }))
    }
  },
  38036: (pp, op, gp) => {
    function Zp(pp, op) {
      return pp && !op
    }
    gp.d(op, {
      e: () => Zp
    })
  },
  37906: (pp, op, gp) => {
    gp.d(op, {
      d: () => rp,
      g: () => Bp,
      h: () => Cp,
      k: () => qp
    });
    var Zp = gp(762),
      Tp = gp(1597),
      zp = gp(1531),
      Op = gp(1446),
      Dp = gp(2339);
    const ap = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Bp(pp) {
      return ap[pp]
    }

    function Ip(pp) {
      return (0, Dp.d)(pp) ? "outdated" : pp instanceof Zp.b ? 429 === pp.httpCode ? "busy" : "server" : "offline"
    }

    function lp(pp, op, gp) {
      return (0, Op.postJsonWithMetricsCookiesAndJsonResponse)(`${zp.clientSideServerUrls.indexUrl}${op}`, gp, {
        retries: 3
      }, pp.getMetricsCookies()).catch((pp => (console.error("Bad response from the server when trying to change name:", op, pp), {
        outcome: "failed",
        failure: Ip(pp)
      })))
    }

    function bp(pp) {
      return "outcome" in pp && "failed" === pp.outcome
    }

    function jp(pp) {
      return console.error("Error when trying to get with new name from DB", pp), {
        outcome: "refused",
        message: pp
      }
    }
    async function qp(pp) {
      const op = await lp(pp, "/index/name/random", {});
      return bp(op) ? op : "err" in op ? jp(op.err) : (pp.setPlayerName(op.name), {
        outcome: "changed",
        name: op.name
      })
    }
    async function Cp(pp, op) {
      const gp = await lp(pp, "/index/name/update", {
        name: op
      });
      return bp(gp) ? gp : "err" in gp ? jp(gp.err) : gp.nameExists ? {
        outcome: "taken"
      } : (pp.setPlayerName(op), {
        outcome: "changed",
        name: op
      })
    }

    function ip(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const Zp = 1 === op ? 1 : 10 ** (op - 1),
        zp = String(Zp + Math.floor(gp() * (10 ** op - Zp)));
      return `${pp.slice(0,Tp.i-op)}${zp}`
    }
    const Up = [1, 2, 3, 4];
    async function rp(pp, op) {
      const gp = await Cp(pp, op);
      if ("taken" !== gp.outcome) return gp;
      for (const Zp of Up) {
        const gp = ip(op, Zp),
          Tp = await Cp(pp, gp);
        if ("taken" !== Tp.outcome) return Tp
      }
      return {
        outcome: "taken"
      }
    }
  },
  38449: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap
    });
    var Zp = gp(2089),
      Tp = gp(5160),
      zp = gp(5001);
    let Op = null,
      Dp = 0;

    function ap(pp) {
      var op;
      let gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const ap = (0, zp.A)(gp),
        Bp = (0, Zp.k)(ap);
      if (null === Bp) return null;
      if ((null === (op = Op) || void 0 === op ? void 0 : op.config) !== Bp || Op.state.hasHyperRank !== pp || Dp !== (0, zp.d)()) {
        Dp = (0, zp.d)();
        const op = {
          seasonId: Bp.seasonId,
          seasonNumber: Bp.seasonNumber,
          xp: 0,
          endsInMs: Bp.endsAtMs - ap,
          claimEndsInMs: Bp.endsAtMs + Bp.claimGraceMs - ap,
          hasHyperRank: pp,
          claimedFree: [],
          claimedHyper: [],
          xpBoost: null
        };
        Op = {
          ...(0, Tp.e)(Bp, op, gp),
          claimable: [],
          placeholder: !0
        }
      }
      return Op
    }
  },
  38066: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      g: () => zp,
      k: () => Op
    });
    var Zp = gp(37808);
    let Tp = null;

    function zp(pp) {
      Tp = null === pp ? null : {
        ...pp
      }
    }

    function Op(pp) {
      return null === Tp ? pp : {
        horizontal: Math.min(pp.horizontal, Tp.horizontal),
        vertical: Math.min(pp.vertical, Tp.vertical)
      }
    }

    function Dp(pp) {
      const [op, gp] = (0, Zp.b)(pp);
      return null === Tp ? [op, gp] : [Math.max(pp[0], Math.min(op, Tp.horizontal)), Math.max(pp[1], Math.min(gp, Tp.vertical))]
    }
  },
  38057: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      e: () => ap
    });
    var Zp = gp(18);
    const Tp = 24,
      zp = "farNametags",
      Op = 1e5;

    function Dp() {
      var pp;
      return null === (pp = Zp.b.get("showDistantNametags")) || void 0 === pp || pp
    }

    function ap() {
      var pp;
      return null !== (pp = function() {
        const pp = new URLSearchParams(window.location.search).get(zp),
          op = null === pp || "" === pp ? NaN : Number(pp);
        return Number.isFinite(op) && op >= 0 ? Math.min(op, Op) : null
      }()) && void 0 !== pp ? pp : Dp() ? 0 : Tp
    }
  },
  38069: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      d: () => Ip,
      e: () => Bp
    });
    var Zp = gp(976),
      Tp = gp(106),
      zp = gp(839),
      Op = gp(1102);
    const Dp = new Set;

    function ap() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Dp;
      if (Op.g) return;
      const op = (0, Tp.pageOperatingSystem)();
      if ("android" !== op && "windows" !== op) return;
      if ("windows" === op) {
        if ((0, Op.e)("webgl_default")) return;
        return pp => "qualcomm" === (0, Tp.normaliseGpuVendor)((0, zp.b)(pp).vendor)
      }
      const gp = (0, Zp.u)();
      return null !== gp && pp.has(gp) ? pp => (0, Zp.t)((0, zp.b)(pp).vendor, gp) : void 0
    }

    function Bp(pp, op) {
      return "override" === pp ? () => !0 : op()
    }
    async function Ip() {
      try {
        const pp = ap(),
          op = navigator.gpu;
        if (void 0 === pp || void 0 === op) return !1;
        const gp = await (0, zp.i)(op, {
          seed: !1,
          compatibility: pp
        });
        return "string" !== typeof gp && gp.compatibility && !(0, zp.e)(gp.adapter)
      } catch (pp) {
        return console.error("WebGPU compatibility-mode adapter request failed.", pp), !1
      }
    }
  },
  38292: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      g: () => Op
    });
    const Zp = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function Tp(pp) {
      let op, gp = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof pp) {
        if (!Number.isFinite(pp)) return "0";
        if (Math.abs(pp) < 100) {
          const op = pp < 0 ? "-" : "",
            gp = Math.abs(pp);
          return gp >= 10 ? `${op}${gp.toFixed(1).replace(/\.0$/,"")}` : `${op}${gp.toFixed(2).replace(/\.?0+$/,"")}`
        }
        op = BigInt(Math.floor(pp))
      } else op = pp;
      const Tp = op < 0n ? -op : op,
        zp = op < 0n ? "-" : "",
        Op = Tp.toString();
      if (Op.length <= gp) return `${zp}${Op}`;
      const Dp = 3 * Math.floor((Op.length - 1) / 3);
      if (Dp < 3) return `${zp}${Op}`;
      if (Dp > 3 * Zp.length) {
        const pp = Op[0],
          op = Op.slice(1, 3).replace(/0+$/, "");
        return `${zp}${op?`${pp}.${op}`:pp}e${Op.length-1}`
      }
      const {
        threshold: ap,
        suffix: Bp
      } = Zp[Zp.length - Dp / 3], Ip = Tp / ap, lp = Number(1000n * (Tp % ap) / ap), bp = Number(Ip) + lp / 1e3;
      let jp;
      return jp = bp >= 100 ? Math.floor(bp).toString() : bp >= 10 ? bp.toFixed(1).replace(/\.0$/, "") : bp.toFixed(2).replace(/\.?0+$/, ""), `${zp}${jp}${Bp}`
    }
    const zp = Zp.map((pp => {
      let {
        threshold: op,
        suffix: gp
      } = pp;
      return {
        threshold: Number(op),
        suffix: gp
      }
    })).filter((pp => {
      let {
        threshold: op
      } = pp;
      return Number.isFinite(op)
    }));

    function Op(pp) {
      const op = Math.abs(pp),
        gp = pp < 0 ? "-" : "";
      for (const {
          threshold: Zp,
          suffix: Tp
        }
        of zp)
        if (op >= Zp) {
          const pp = op / Zp;
          if (pp >= 1e3) return `${gp}${op.toExponential(2).replace("e+","e")}`;
          let zp;
          return zp = pp >= 100 ? Math.floor(pp).toString() : pp >= 10 ? pp.toFixed(1).replace(/\.0$/, "") : pp.toFixed(2).replace(/\.?0+$/, ""), `${gp}${zp}${Tp}`
        } return `${gp}${op}`
    }
  },
  37808: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(937);

    function Tp(pp) {
      return [Math.max(Zp.e.maxChunkHorizAddDistance, pp[0]), Math.max(Zp.e.maxChunkVertAddDistance, pp[1])]
    }
  },
  38460: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = 10
  },
  37839: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      e: () => Tp,
      h: () => Dp,
      i: () => zp,
      k: () => Op
    });
    const Zp = 4194304,
      Tp = 16777216,
      zp = 25,
      Op = 4096,
      Dp = 8192
  },
  37832: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      g: () => ap,
      i: () => Tp,
      k: () => Dp,
      o: () => Op,
      p: () => Ip,
      s: () => Bp,
      u: () => lp
    });
    var Zp = gp(37839);
    const Tp = "/v1/part",
      zp = "/v1/finish",
      Op = "/v1/release",
      Dp = "/v1/relay",
      ap = Zp.d,
      Bp = 6e4,
      Ip = 15e3;

    function lp(pp) {
      return Math.ceil(pp / 16384 * 1e3)
    }
  },
  38192: () => {},
  38161: () => {},
  38435: () => {},
  37898: () => {},
  37967: () => {},
  37973: () => {},
  38338: () => {},
  38071: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);