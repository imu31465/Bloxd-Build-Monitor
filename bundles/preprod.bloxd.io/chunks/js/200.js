export const id = 200;
export const ids = [200];
export const modules = {
  11733: (pp, op, gp) => {
    gp.d(op, {
      c: () => Up,
      f: () => Cp,
      h: () => ip,
      k: () => qp,
      n: () => jp,
      p: () => bp
    });
    gp(64);
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(812),
      Op = gp(3264),
      Dp = gp(1521),
      ap = gp(4861),
      Bp = gp(11741),
      Ip = gp(1620);

    function lp(pp) {
      return (0, Bp.t)(pp, zp.k, Bp.h, Bp.j, Bp.k)
    }

    function bp(pp) {
      const op = [];
      for (let Zp = 0; Zp < zp.k; Zp++) {
        var gp;
        op.push(null !== (gp = pp[Zp]) && void 0 !== gp ? gp : null)
      }
      return op
    }

    function jp(pp) {
      return pp.findIndex((pp => null !== pp))
    }

    function qp(pp) {
      let {
        closed: op,
        closedDrawing: gp,
        closedHighlight: Zp,
        pad: zp = !1
      } = pp;
      return Tp()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: zp,
        EmoteWheelOverlayClosed: op,
        EmoteWheelOverlayClosedDrawing: op && gp,
        EmoteWheelOverlayClosedHighlight: op && Zp
      })
    }

    function Cp(pp) {
      return pp.flatMap((pp => {
        const op = null !== pp ? (0, ap.f)("emote", pp) : null;
        return null !== op ? [op] : []
      }))
    }

    function ip(pp, op, gp) {
      const Zp = null !== op ? pp[op] : null;
      return null !== Zp ? (0, Op.l)(Zp).displayName : gp("emotes:pickEmote")
    }

    function Up(pp) {
      let {
        slots: op,
        highlightedSlotIdx: gp,
        centreLabel: Zp,
        onSelect: bp
      } = pp;
      const {
        t: jp
      } = (0, Dp.D)();
      return (0, Ip.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Bp.p + "rem",
          height: 2 * Bp.p + "rem"
        },
        children: [(0, Ip.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Bp.l} ${Bp.l}`,
          children: [op.map(((pp, op) => (0, Ip.jsx)("path", {
            d: lp(op),
            className: Tp()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: op === gp,
              EmoteWheelWedgeDisabled: null === pp
            }),
            onClick: op => {
              op.stopPropagation(), null !== pp && (null === bp || void 0 === bp || bp(pp))
            },
            "aria-label": null !== pp ? (0, Op.l)(pp).displayName : jp("emotes:emptySlot")
          }, op))), (0, Ip.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Bp.h,
            cy: Bp.h,
            r: Bp.k
          }), (0, Ip.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Bp.h,
            cy: Bp.h,
            r: Bp.j
          }), null !== gp && (0, Ip.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: lp(gp)
          })]
        }), op.map(((pp, op) => {
          const Zp = (0, Bp.y)(op, zp.k),
            Op = Bp.e * Math.cos(Zp),
            Dp = Bp.e * Math.sin(Zp);
          return (0, Ip.jsx)("div", {
            className: Tp()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: op === gp,
              EmoteWheelSlotIconDisabled: null === pp
            }),
            style: {
              left: `calc(50% + ${Op}rem)`,
              top: `calc(50% + ${Dp}rem)`,
              backgroundImage: null !== pp ? `url(${(0,ap.f)("emote",pp)})` : void 0
            },
            "aria-hidden": !0
          }, op)
        })), (0, Ip.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Zp
        })]
      })
    }
  },
  11729: (pp, op, gp) => {
    gp.d(op, {
      b: () => Lp,
      f: () => yp,
      h: () => sp
    });
    var Zp = gp(64),
      Tp = gp(6651),
      zp = gp(1437),
      Op = gp(1946),
      Dp = gp(20),
      ap = gp(6181),
      Bp = gp(3264),
      Ip = gp(812),
      lp = gp(2611),
      bp = gp(2670),
      jp = gp(1521),
      qp = gp(18),
      Cp = gp(2147),
      ip = gp(11733),
      Up = gp(11748),
      rp = gp(11741),
      dp = gp(11751),
      Vp = gp(11649),
      vp = gp(11755),
      Sp = gp(4471),
      Rp = gp(11761),
      Fp = (gp(11799), gp(1620));
    let Ap = null;

    function yp() {
      return null !== Ap
    }

    function sp() {
      return "pad" === Ap
    }

    function Jp() {
      return "inGame" === qp.b.get("gameState") && !(0, Cp.r)()
    }
    const Lp = (0, Zp.memo)((function() {
      const {
        t: pp
      } = (0, jp.D)(), {
        userContext: op
      } = (0, zp.d)(), [gp, qp] = (0, Zp.useState)(null), [sp, Lp] = (0, Zp.useState)(null), kp = (0, Zp.useRef)(null), Mp = (0, Zp.useCallback)((pp => {
        kp.current = pp, Lp(pp)
      }), []), np = (0, Zp.useRef)(0), Xp = (0, Zp.useRef)(null), mp = (0, Zp.useRef)({
        x: 0,
        y: 0
      }), Wp = (0, Zp.useRef)(null), [cp, Gp] = (0, Zp.useState)(0), wp = (0, Zp.useMemo)((() => {
        const pp = (0, Sp.u)(op);
        return (0, ip.p)(pp)
      }), [op, cp, op.getOwnedCosmeticPacks(), op.dailyDrop]), {
        keptInPlace: Pp,
        closedDrawing: Hp,
        closedHighlightSlotIdx: Yp,
        faceKey: xp,
        noteOpen: Qp,
        noteClose: Ep
      } = (0, Rp.h)(wp, yp);
      (0, bp.d)("cosmeticsUpdated", (pp => {
        pp.some((pp => pp.local && "emote" === pp.bZ)) && Gp((pp => pp + 1))
      }));
      const hp = (0, Zp.useRef)(!1),
        tp = (0, Zp.useCallback)((function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === pp && (0, dp.g)(), hp.current = op, Qp(pp), mp.current = {
            x: 0,
            y: 0
          }, Mp(null), qp(pp)
        }), [Mp, Qp]),
        ep = (0, Zp.useCallback)((() => {
          Ep(), qp(null), Mp(null), mp.current = {
            x: 0,
            y: 0
          }
        }), [Mp, Ep]),
        fp = (0, Zp.useCallback)((pp => {
          if (Date.now() < np.current) return;
          const op = (0, Bp.l)(pp),
            gp = !!op.holdUntilMove,
            Zp = gp ? 600 : Math.ceil(1e3 * op.animation.animation_length / Bp.e) + 200;
          np.current = Date.now() + Zp, Xp.current = pp, lp.gameBridge.send("playEmote", pp), lp.gameBridge.send("applyTemporaryThirdPerson", gp ? {} : {
            durationMs: Zp
          })
        }), []);
      (0, Op.f)("requestToggleEmoteWheel", (() => {
        null === gp ? Jp() && tp("click") : ep()
      })), (0, Op.f)("requestEmoteWheelHoldOpen", (() => {
        null === gp && Jp() && tp((0, Up.d)() ? "hold" : "click")
      })), (0, Op.f)("requestEmoteWheelPadOpen", (pp => {
        null !== gp || !Jp() || (0, Vp.e)() || (0, vp.q)() || tp("pad", pp)
      })), (0, Op.f)("requestEmoteRepeatLast", (() => {
        if (null !== gp || !Jp() || (0, Vp.e)() || (0, vp.q)()) return;
        const pp = Xp.current;
        null !== pp && wp.includes(pp) ? fp(pp) : tp("pad", !0)
      }));
      const Kp = () => {
        const pp = kp.current,
          op = null !== pp ? wp[pp] : null;
        null !== op && "pad" === gp && Date.now() < np.current || (ep(), null !== op && fp(op))
      };
      (0, Op.f)("emoteWheelPadAim", (pp => {
        if ("pad" !== gp) return;
        const op = (0, rp.B)(pp, Ip.k, kp.current);
        Mp(null !== op && null !== wp[op] ? op : null)
      })), (0, Op.f)("requestEmoteWheelPadCommit", (pp => {
        "pad" !== gp || pp && hp.current || Kp()
      })), (0, Op.f)("appManagerUpdated|activeInputDevice", (pp => {
        null !== gp && "pad" === gp !== ("gamepad" === pp) && ep()
      })), (0, Zp.useLayoutEffect)((() => (Ap = gp, (0, ap.v)("emoteWheel", "pad" === gp), Dp.e.Zl(ap.p), () => {
        Ap = null, (0, ap.v)("emoteWheel", !1), Dp.e.Zl(ap.p)
      })), [gp]), (0, Op.f)("requestEmoteWheelHoldRelease", (() => {
        "hold" === gp && Kp()
      })), (0, Op.f)("requestEmoteWheelClose", (() => {
        null !== gp && ep()
      })), (0, Op.f)("appManagerUpdated|gameState", (pp => {
        "inGame" !== pp && ep()
      })), (0, Op.f)("appManagerUpdated|menuStack", (() => {
        (0, Cp.r)() && ep()
      })), (0, Op.f)("pointerLockUpdate", (pp => {
        pp || "hold" !== gp || ep()
      })), (0, Zp.useEffect)((() => {
        if (null === gp) return;
        const pp = pp => {
          "Escape" === pp.key && (pp.stopImmediatePropagation(), pp.preventDefault(), ep())
        };
        return document.addEventListener("keydown", pp, !0), () => {
          document.removeEventListener("keydown", pp, !0)
        }
      }), [gp, ep]), (0, Tp.d)(!0, "click" === gp, "EmoteWheelOverlay"), (0, Zp.useEffect)((() => {
        if ("hold" === gp) return lp.gameBridge.send("holdEmoteWheel", !0), () => {
          lp.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [gp]), (0, Zp.useEffect)((() => {
        if ("hold" !== gp) return;
        const pp = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          op = rp.p * pp,
          Zp = rp.o * pp,
          Tp = pp => {
            let gp = mp.current.x + pp.movementX,
              Tp = mp.current.y + pp.movementY;
            const zp = Math.hypot(gp, Tp);
            if (zp > op) {
              const pp = op / zp;
              gp *= pp, Tp *= pp
            }
            mp.current = {
              x: gp,
              y: Tp
            }, Mp(function(pp, op, gp, Zp) {
              if (Math.hypot(pp, op) < gp) return null;
              const Tp = (0, rp.x)(pp, op, Ip.k);
              return null === Zp[Tp] ? null : Tp
            }(gp, Tp, Zp, wp))
          };
        return document.addEventListener("mousemove", Tp), () => {
          document.removeEventListener("mousemove", Tp)
        }
      }), [gp, wp, Mp]);
      const Np = null === gp,
        po = !Np || Pp;
      if ((0, Zp.useLayoutEffect)((() => {
          var pp;
          null === (pp = Wp.current) || void 0 === pp || pp.toggleAttribute("inert", Np)
        }), [Np, po]), !po) return null;
      const oo = Np ? Yp : "hold" === gp || "pad" === gp ? sp : null,
        go = (0, ip.h)(wp, Np ? Yp : sp, pp);
      return (0, Fp.jsx)("div", {
        ref: Wp,
        className: (0, ip.k)({
          closed: Np,
          closedDrawing: Hp,
          closedHighlight: null !== Yp,
          pad: "pad" === gp
        }),
        "aria-hidden": !!Np || void 0,
        onMouseDown: Np ? void 0 : pp => {
          pp.target === pp.currentTarget && ep()
        },
        children: (0, Fp.jsx)(ip.c, {
          slots: wp,
          highlightedSlotIdx: oo,
          centreLabel: go,
          onSelect: Np ? void 0 : pp => {
            ep(), fp(pp)
          }
        }, xp)
      })
    }))
  },
  11696: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => zp
    });
    var Zp = gp(2581);
    const Tp = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      zp = pp => "string" === typeof pp.icon && "" !== pp.icon && "string" === typeof pp.keycode && Tp.test(pp.keycode),
      Op = pp => "Space" === pp ? "_" : Zp.g[pp]
  },
  11748: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = gp(18);

    function Tp() {
      return !Zp.b.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11776: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp,
      h: () => Cp,
      j: () => qp,
      l: () => dp,
      p: () => ip,
      t: () => rp,
      w: () => Up
    });
    var Zp = gp(64),
      Tp = gp(4241),
      zp = gp(20),
      Op = gp(18),
      Dp = gp(11783),
      ap = gp(11767),
      Bp = gp(961),
      Ip = gp(4821);
    const lp = 2e3,
      bp = 2,
      jp = 8;

    function qp(pp, op) {
      let {
        lowPriority: gp = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Zp = pp.map((pp => {
        const op = new Image;
        return gp && (op.fetchPriority = "low"), op.src = pp, op.decode().catch((() => {}))
      }));
      return new Promise((pp => {
        const gp = setTimeout((() => {
          pp("timed out")
        }), op);
        Promise.all(Zp).then((() => {
          clearTimeout(gp), pp("decoded")
        }))
      }))
    }

    function Cp(pp) {
      let op = 0,
        gp = 0;
      const Zp = () => {
        op++, op > bp ? pp() : gp = requestAnimationFrame(Zp)
      };
      return gp = requestAnimationFrame(Zp), () => {
        cancelAnimationFrame(gp)
      }
    }

    function ip(pp) {
      let op = () => {};
      const gp = () => {
        op = (0, Bp.d)((op => {
          op.timeRemaining() < jp ? gp() : pp()
        }))
      };
      return gp(), () => {
        op()
      }
    }

    function Up(pp, op) {
      let gp = () => {},
        Zp = null;
      const Tp = () => {
        gp = pp((() => {
          const pp = (0, Ip.f)();
          null !== pp ? (Zp = pp, op(pp)) : gp = (0, Ip.w)(Tp)
        }))
      };
      return Tp(), () => {
        var pp;
        gp(), null === (pp = Zp) || void 0 === pp || pp()
      }
    }

    function rp(pp, op) {
      return Up((op => function(pp, op) {
        let gp, Zp = !1,
          Tp = () => {};
        const zp = () => {
          if (Zp) return;
          const Op = pp.pollMsUntilIdle();
          Op > 0 ? gp = setTimeout(zp, Op) : Tp = (0, Bp.d)((gp => {
            Zp || (gp.timeRemaining() < jp || pp.pollMsUntilIdle() > 0 ? zp() : op())
          }))
        };
        return zp(), () => {
          Zp = !0, clearTimeout(gp), Tp()
        }
      }(pp, op)), op)
    }

    function dp(pp, op) {
      let {
        drawsOnShow: gp = !1,
        keepsWatching: Bp = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Ip = gp || Bp,
        lp = (0, Tp.k)(),
        [bp, jp] = (0, Zp.useState)((() => lp.shown || !Ip && Op.b.get("isAppSkipped"))),
        [qp, ip] = (0, Zp.useState)(!1);
      return (0, Zp.useEffect)((() => {
        if (bp) return;
        let gp, Zp = !1,
          Tp = () => {},
          qp = performance.now(),
          Up = () => {},
          dp = !Ip,
          Vp = null,
          vp = null,
          Sp = !1,
          Rp = null,
          Fp = () => {};
        const Ap = () => {
            var pp;
            Fp(), null === (pp = Rp) || void 0 === pp || pp.stop(), Rp = null
          },
          yp = op => {
            Zp || (Zp = !0, Ap(), jp(!0), (0, Dp.H)(pp, op, performance.now() - qp))
          },
          sp = Ip ? () => {} : lp.whenShown((() => {
            yp("cut short as the in-game UI showed")
          })),
          Jp = zp.e.subscribe("appManagerUpdated|isAppSkipped", (op => {
            if (op && dp && Bp && null !== vp) gp = vp, dp = !1, Sp = !0, Tp(), Tp = () => {}, Ap(), Fp = () => {}, ip(!0), Vp = gp, (0, Dp.H)(pp, "paused by a full-screen prompt", performance.now() - qp);
            else if (op && dp) yp("cut short by a full-screen prompt");
            else if (!op && null !== Vp) {
              const pp = Vp;
              Vp = null, pp()
            }
            var gp
          }));
        return dp && Op.b.get("isAppSkipped") && yp("cut short by a full-screen prompt"), Zp || op({
          over: () => Zp,
          paused: () => Sp,
          afterFrames: pp => {
            Sp || (Tp = Cp((() => {
              Zp || Sp || pp()
            })))
          },
          whenShown: pp => {
            const op = () => {
              Zp || (dp = !0, Sp ? (Sp = !1, pp(), ip(!1)) : (qp = performance.now(), pp()))
            };
            Bp && (vp = op), Up = lp.whenShown((() => {
              Op.b.get("isAppSkipped") ? Vp = op : op()
            }))
          },
          whenIdle: pp => {
            Sp || (Fp = rp(Rp ??= (0, ap.b)(), (op => {
              Zp || Sp ? op() : pp(op)
            })))
          },
          after: (pp, op) => {
            gp = setTimeout((() => {
              Zp || op()
            }), pp)
          },
          finish: yp
        }), () => {
          Zp = !0, clearTimeout(gp), Tp(), Ap(), sp(), Up(), zp.e.unsubscribe(Jp)
        }
      }), []), !bp && !qp
    }
  },
  11741: (pp, op, gp) => {
    gp.d(op, {
      A: () => bp,
      B: () => jp,
      e: () => zp,
      h: () => Dp,
      j: () => Bp,
      k: () => ap,
      l: () => Op,
      o: () => Tp,
      p: () => Zp,
      t: () => qp,
      x: () => lp,
      y: () => Ip
    });
    const Zp = 14,
      Tp = 6,
      zp = (Zp + Tp) / 2,
      Op = 200,
      Dp = Op / 2,
      ap = Op / 2 - 1,
      Bp = Tp / Zp * (Op / 2),
      Ip = (pp, op) => -Math.PI / 2 + 2 * pp * Math.PI / op,
      lp = (pp, op, gp) => {
        const Zp = 2 * Math.PI / gp;
        return (Math.round((Math.atan2(op, pp) + Math.PI / 2) / Zp) % gp + gp) % gp
      },
      bp = .5,
      jp = (pp, op, gp) => Math.hypot(pp.x, pp.y) < bp ? gp : lp(pp.x, pp.y, op),
      qp = (pp, op, gp, Zp, Tp) => {
        const zp = Math.PI / op,
          Op = Ip(pp, op),
          Dp = Op - zp,
          ap = Op + zp,
          Bp = (pp, op) => `${gp+pp*Math.cos(op)} ${gp+pp*Math.sin(op)}`;
        return [`M ${Bp(Zp,Dp)}`, `L ${Bp(Tp,Dp)}`, `A ${Tp} ${Tp} 0 0 1 ${Bp(Tp,ap)}`, `L ${Bp(Zp,ap)}`, `A ${Zp} ${Zp} 0 0 0 ${Bp(Zp,Dp)}`, "Z"].join(" ")
      }
  },
  11761: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      d: () => jp,
      h: () => qp
    });
    var Zp = gp(64),
      Tp = gp(18),
      zp = gp(11767),
      Op = gp(11776),
      Dp = gp(4821),
      ap = gp(11733),
      Bp = gp(11783),
      Ip = gp(1735);
    const lp = 150,
      bp = 1e3;

    function jp() {
      const pp = (0, Ip.n)("wheelClosedDraw");
      return "zero" === pp || "off" === pp ? pp : "nearZero"
    }

    function qp(pp, op) {
      const [gp, Ip] = (0, Zp.useState)(!1), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(null), [rp, dp] = (0, Zp.useState)(0), Vp = (0, Zp.useRef)(null), vp = (0, Zp.useRef)(pp);
      vp.current = pp;
      const Sp = (0, Zp.useRef)(op);
      Sp.current = op;
      const Rp = (0, Zp.useRef)(!1),
        Fp = (0, Zp.useCallback)((() => {
          Rp.current && (Rp.current = !1, (0, Bp.k)(vp.current))
        }), []);
      (0, Zp.useEffect)((() => Fp), [Fp]);
      const Ap = (0, Zp.useCallback)((pp => {
        const op = Vp.current;
        Rp.current = !0, (0, Bp.u)(pp, vp.current, null !== op), null !== op && (op(), dp((pp => pp + 1))), Ip(!0)
      }), []);
      return (0, Zp.useEffect)((() => {
        const pp = jp();
        if ("off" === pp) return void(0, Bp.j)();
        const op = "nearZero" === pp,
          gp = op ? "closed draw" : "closed raster at opacity 0",
          Zp = (0, zp.b)(),
          qp = performance.now();
        let ip, rp = !1,
          dp = () => {},
          Rp = () => {};
        const Fp = () => {
            dp(), Rp(), clearTimeout(ip)
          },
          Ap = pp => {
            rp = !0, Zp.stop(), (0, Bp.o)(pp, performance.now() - qp, op ? .004 : 0)
          },
          yp = pp => {
            dp = (0, Op.t)(Zp, (op => {
              if (Sp.current() || Tp.b.get("isAppSkipped")) return op(), void(ip = setTimeout((() => {
                yp(pp)
              }), bp));
              pp(op)
            }))
          },
          sp = () => {
            yp((pp => {
              if ((0, Dp.q)("emote wheel highlight")) return pp(), void Ap("its highlight drawn in the join's waits");
              const Zp = (0, ap.n)(vp.current);
              if (Zp < 0) return pp(), void Ap("with no emote to highlight");
              const Tp = () => {
                Vp.current = null, Up(null), Cp(!1)
              };
              Vp.current = () => {
                Fp(), Tp(), sp()
              }, Cp(op), Up(Zp);
              const zp = (0, Dp.t)("emote wheel highlight");
              Rp = (0, Op.h)((() => {
                ip = setTimeout((() => {
                  Tp(), (0, Bp.q)(gp, vp.current), op && zp(), pp(), Ap("with its highlight")
                }), lp)
              }))
            }))
          };
        return yp((pp => {
          Ip(!0), Cp(op);
          const Zp = (0, Dp.t)("emote wheel closed");
          Rp = (0, Op.h)((() => {
            Cp(!1), (0, Bp.q)(gp, vp.current), op && Zp(), pp(), (0, Dp.q)("emote wheel highlight") ? Ap("its highlight drawn in the join's waits") : (0, Op.j)((0, ap.f)(vp.current), Op.e).then((() => {
              rp || sp()
            }))
          }))
        })), () => {
          rp = !0, Fp(), Zp.stop(), Vp.current = null
        }
      }), []), {
        keptInPlace: gp,
        closedDrawing: qp,
        closedHighlightSlotIdx: ip,
        faceKey: rp,
        noteOpen: Ap,
        noteClose: Fp
      }
    }
  },
  11813: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(64),
      Tp = gp(11716),
      zp = gp(4239);

    function Op() {
      const pp = (0, zp.h)("shopInfo"),
        [, op] = (0, Zp.useState)((() => (0, Tp.d)(pp)));
      return (0, zp.g)("shopInfo", (pp => {
        op((0, Tp.d)(pp))
      })), !(0, Tp.d)(pp)
    }
  },
  11691: (pp, op, gp) => {
    gp.d(op, {
      b: () => zp,
      d: () => Op,
      g: () => Dp,
      i: () => Tp
    });
    var Zp = gp(11696);
    const Tp = pp => {
        const op = [];
        pp.holdingGun && op.push({
          kind: "reload"
        }), pp.touchscreenActionButton && op.push({
          kind: "touchButton",
          label: pp.touchscreenActionButton
        });
        for (const zp of null !== (gp = null === (Tp = pp.customButtons) || void 0 === Tp ? void 0 : Tp.filter(Zp.d)) && void 0 !== gp ? gp : []) {
          var gp, Tp;
          op.push({
            kind: "customButton",
            id: zp.id,
            icon: zp.icon,
            description: zp.description
          })
        }
        return op
      },
      zp = pp => pp.length >= 2,
      Op = pp => "specialAction" !== pp.kind,
      Dp = (pp, op) => {
        if (null === pp || null === op) return pp === op;
        if (pp.kind !== op.kind) return !1;
        switch (pp.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return pp.action === op.action;
          case "customButton":
            return pp.id === op.id && pp.icon === op.icon;
          case "touchButton":
            return pp.label === op.label
        }
      }
  },
  11683: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ip,
      f: () => jp,
      h: () => lp,
      k: () => qp
    });
    var Zp = gp(64),
      Tp = gp(20),
      zp = gp(1946),
      Op = gp(11691),
      Dp = gp(11701);
    let ap = null;
    const Bp = () => ap,
      Ip = pp => {
        (0, Op.g)(ap, pp) || (ap = pp, Tp.e.Zl(Dp.f, ap))
      },
      lp = () => {
        const [pp, op] = (0, Zp.useState)(Bp);
        return (0, zp.f)(Dp.f, op), pp
      };
    let bp = !1;
    const jp = pp => {
        pp !== bp && (bp = pp, Tp.e.Zl(Dp.i, pp))
      },
      qp = () => {
        const [pp, op] = (0, Zp.useState)(bp);
        return (0, zp.f)(Dp.i, op), pp
      }
  },
  11701: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      f: () => Zp,
      i: () => Tp,
      j: () => Dp,
      m: () => ap,
      p: () => Bp,
      q: () => Op
    });
    const Zp = "controllerActionHintChanged",
      Tp = "controllerActionWheelHintChanged",
      zp = "controllerOpenChat",
      Op = "controllerSneakToggledChanged",
      Dp = "controllerAttackLatchedChanged",
      ap = "controllerDropStackHoldChanged",
      Bp = "controllerPickBlockHintChanged"
  },
  11614: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      c: () => zp,
      d: () => ap,
      g: () => Dp
    });
    var Zp = gp(1946),
      Tp = gp(1912);
    const zp = "controllerInventoryCursorChanged",
      Op = {
        showing: !1,
        kind: null,
        holding: !1,
        slotHasItem: !1,
        pressHints: null,
        hasCategories: !1,
        hasList: !1,
        openButtonCloses: !1,
        steppingSlots: !1,
        quickMoveToHotbar: !1,
        dropStackHold: null,
        hotbarPicking: !1
      },
      Dp = () => {
        var pp, op;
        return (0, Zp.h)(zp, null !== (pp = null === (op = (0, Tp.f)()) || void 0 === op ? void 0 : op.getInventoryCursorState()) && void 0 !== pp ? pp : Op)
      },
      ap = () => {
        var pp, op;
        return null !== (pp = null === (op = (0, Tp.f)()) || void 0 === op ? void 0 : op.isPadSteppingSlots()) && void 0 !== pp && pp
      }
  },
  11609: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      c: () => Dp,
      d: () => ap,
      g: () => Op,
      k: () => zp,
      m: () => Ip,
      p: () => lp
    });
    let Zp = null;
    const Tp = new Set,
      zp = pp => (Zp = pp, () => {
        if (Zp === pp) {
          Zp = null;
          for (const pp of Tp) pp()
        }
      }),
      Op = pp => (Tp.add(pp), () => {
        Tp.delete(pp)
      }),
      Dp = () => Zp,
      ap = () => null !== Zp;
    let Bp = null;
    const Ip = pp => {
        Bp = pp
      },
      lp = () => {
        const pp = Bp;
        return Bp = null, pp
      },
      bp = (pp, op) => {
        var gp, Zp;
        return null !== (gp = null !== (Zp = pp.find((pp => pp.element === op))) && void 0 !== Zp ? Zp : pp.find((pp => pp.element.contains(op)))) && void 0 !== gp ? gp : null
      }
  },
  11618: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Op
    });
    var Zp = gp(64);
    const Tp = new WeakMap,
      zp = pp => {
        var op, gp;
        return null !== (op = null === (gp = Tp.get(pp)) || void 0 === gp ? void 0 : gp.current) && void 0 !== op ? op : null
      },
      Op = (pp, op) => {
        const gp = (0, Zp.useRef)(op);
        gp.current = op;
        const zp = (0, Zp.useRef)(null);
        (0, Zp.useEffect)((() => {
          const op = pp.current,
            Zp = zp.current;
          op !== Zp && (Zp && Tp.get(Zp) === gp && Tp.delete(Zp), zp.current = op, op && Tp.set(op, gp))
        })), (0, Zp.useEffect)((() => () => {
          const pp = zp.current;
          pp && Tp.get(pp) === gp && Tp.delete(pp), zp.current = null
        }), [])
      }
  },
  11806: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      f: () => ap,
      j: () => Dp
    });
    gp(20);
    var Zp = gp(2602),
      Tp = gp(1912),
      zp = gp(1894);
    const Op = pp => {
        var op, gp;
        return (0, zp.j)() && null !== (op = null === (gp = (0, Tp.f)()) || void 0 === gp ? void 0 : gp.getGlyphForNoaAction(pp)) && void 0 !== op ? op : null
      },
      Dp = "controllerGlyph:",
      ap = pp => pp.startsWith(Dp);
    zp.b, Zp.f, Zp.b
  },
  11087: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      e: () => ap,
      g: () => zp
    });
    const Zp = (pp, op) => {
        var gp, Zp;
        return null !== (gp = pp && (null === (Zp = Object.getOwnPropertyDescriptor(pp, op)) || void 0 === Zp ? void 0 : Zp.get)) && void 0 !== gp ? gp : null
      },
      Tp = pp => {
        const op = pp.vendorName;
        return "string" === typeof op ? op : void 0
      },
      zp = pp => {
        const op = pp;
        return {
          index: op.index,
          id: op.id,
          connected: op.connected,
          mapping: op.mapping,
          buttons: Array.from(op.buttons, (pp => ({
            pressed: pp.pressed,
            value: pp.value
          }))),
          axes: Array.from(op.axes),
          vendorName: Tp(pp)
        }
      },
      Op = ((pp, op) => {
        const gp = Zp(pp, "index"),
          zp = Zp(pp, "id"),
          Op = Zp(pp, "connected"),
          Dp = Zp(pp, "mapping"),
          ap = Zp(pp, "buttons"),
          Bp = Zp(pp, "axes"),
          Ip = Zp(op, "pressed"),
          lp = Zp(op, "value");
        return gp && zp && Op && Dp && ap && Bp && Ip && lp ? pp => {
          const op = ap.call(pp),
            Zp = Bp.call(pp),
            bp = {
              index: Number(gp.call(pp)),
              id: String(zp.call(pp)),
              connected: !0 === Op.call(pp),
              mapping: String(Dp.call(pp)),
              buttons: [],
              axes: [],
              vendorName: Tp(pp)
            };
          for (let gp = 0; gp < op.length; gp++) bp.buttons.push({
            pressed: !0 === Ip.call(op[gp]),
            value: Number(lp.call(op[gp]))
          });
          for (let gp = 0; gp < Zp.length; gp++) bp.axes.push(Number(Zp[gp]));
          return bp
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Dp = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      ap = () => Dp ? Dp.call(navigator) : []
  },
  11094: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    const Zp = pp => ({
        pressed: pp,
        value: pp ? 1 : 0
      }),
      Tp = pp => {
        const op = op => {
            var gp;
            return null !== (gp = pp.buttons[op]) && void 0 !== gp ? gp : Zp(!1)
          },
          gp = op => {
            var gp;
            return null !== (gp = pp.axes[op]) && void 0 !== gp ? gp : 0
          },
          Tp = pp.axes.length > 9,
          zp = Tp ? (pp => {
            const op = 0 !== pp;
            return {
              up: op && (pp >= -1 && pp < -.7 || pp >= .95 && pp <= 1),
              right: op && pp >= -.75 && pp < -.1,
              down: op && pp >= -.2 && pp < .45,
              left: op && pp >= .4 && pp <= 1
            }
          })(gp(9)) : {
            up: gp(5) < -.5,
            down: gp(5) > .5,
            left: gp(4) < -.5,
            right: gp(4) > .5
          };
        return {
          ...pp,
          mapping: "standard",
          buttons: [op(1), op(2), op(0), op(3), op(4), op(5), op(6), op(7), op(8), op(9), op(10), op(11), Zp(zp.up), Zp(zp.down), Zp(zp.left), Zp(zp.right), op(12)],
          axes: [gp(0), gp(1), gp(2), gp(Tp ? 5 : 3)]
        }
      }
  },
  11654: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      d: () => Tp
    });
    let Zp = null;
    const Tp = function(pp) {
        const op = {
          cycle: pp,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zp = op, () => {
          Zp === op && (Zp = null)
        }
      },
      zp = () => {
        var pp;
        return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
      }
  },
  11755: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp,
      d: () => Op,
      h: () => zp,
      k: () => Zp,
      o: () => Dp,
      q: () => Bp,
      s: () => Ip
    });
    const Zp = "controllerActionWheelOpen",
      Tp = "controllerActionWheelAim",
      zp = "controllerActionWheelCommit",
      Op = "controllerActionWheelClose",
      Dp = "controllerActionWheelPick";
    let ap = !1;
    const Bp = () => ap,
      Ip = pp => {
        ap = pp
      }
  },
  11751: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      g: () => Tp
    });
    let Zp = 0;
    const Tp = () => {
        Zp++
      },
      zp = () => Zp
  },
  11649: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      f: () => Tp,
      h: () => Op,
      i: () => zp,
      l: () => Zp,
      o: () => Bp
    });
    const Zp = "controllerQuickChatWheelOpen",
      Tp = "controllerQuickChatWheelAim",
      zp = "controllerQuickChatWheelCommit",
      Op = "controllerQuickChatWheelClose";
    let Dp = !1;
    const ap = () => Dp,
      Bp = pp => {
        Dp = pp
      }
  },
  11783: (pp, op, gp) => {
    gp.d(op, {
      C: () => rp,
      D: () => dp,
      H: () => qp,
      I: () => Lp,
      J: () => jp,
      e: () => ip,
      i: () => Cp,
      j: () => Vp,
      k: () => mp,
      o: () => Up,
      q: () => Mp,
      u: () => Xp,
      y: () => Fp
    });
    var Zp = gp(20),
      Tp = gp(11791),
      zp = gp(11797),
      Op = gp(1735);
    const Dp = 40;
    let ap = !1,
      Bp = null,
      Ip = null,
      lp = 0;

    function bp() {
      let pp = 0;
      return op => {
        pp >= Dp || (pp++, (0, Op.l)("frame", `${op} at ${(0,zp.d)(performance.now())} ms${pp===Dp?" (last of these lines)":""}`))
      }
    }

    function jp() {
      if (lp = 0, ap) return;
      ap = !0, document.hidden && (Bp = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Bp = performance.now(), Ip = null) : Ip = performance.now()
      }));
      const pp = bp();
      Zp.e.subscribe("cameraZoomSet", (op => {
        0 === lp && op > 0 ? pp(`zoom left first person (to ${op.toFixed(1)})`) : lp > 0 && 0 === op && pp("zoom back to first person"), lp = op
      }));
      const op = bp(),
        gp = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Tp, zp] of Object.entries(gp)) Zp.e.subscribe(Tp, (() => {
        op(`emote wheel asked for (${zp})`)
      }))
    }

    function qp(pp, op, gp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `${pp} prewarm ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
    }

    function Cp(pp, op) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `chat effect prewarm scope ${pp}, worn in the room: [${op.join(", ")}], at ${(0,zp.d)(performance.now())} ms`)
    }

    function ip(pp, op, gp) {
      if ((0, Op.o)("frame")) {
        const Zp = "menu" === gp ? "for the menu's tiles" : "for a player present";
        (0, Op.l)("frame", `chat effect prewarm drew ${pp} ${Zp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
      }
    }

    function Up(pp, op, gp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel drawn closed (opacity ${gp}) ${pp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
    }

    function rp(pp, op, gp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm ${pp} ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
    }

    function dp(pp) {
      (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm off (${pp}), at ${(0,zp.d)(performance.now())} ms`)
    }

    function Vp() {
      (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,zp.d)(performance.now())} ms`)
    }
    const vp = 1e3,
      Sp = 5e3,
      Rp = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function Fp(pp) {
      var op;
      Rp.watching && (Rp.frames++, Rp.longestMs = Math.max(Rp.longestMs, pp), null !== (op = sp) && void 0 !== op && op.tailOver && np())
    }
    let Ap = "unknown",
      yp = null,
      sp = null,
      Jp = 0;

    function Lp(pp) {
      Ap = pp
    }

    function kp(pp) {
      return pp.join(",")
    }

    function Mp(pp, op) {
      yp = {
        atMs: performance.now(),
        by: pp,
        slots: kp(op)
      }
    }

    function np() {
      var pp;
      const op = sp;
      if (null === op) return;
      sp = null, null !== op.timer && clearTimeout(op.timer);
      const {
        longestMs: gp,
        frames: Zp
      } = Rp;
      Rp.watching = !1;
      const Tp = performance.now(),
        ap = null !== (pp = op.closedMs) && void 0 !== pp ? pp : Tp,
        Bp = `to ${Math.round(Tp-ap)} ms after its close ${Math.round(ap-op.openedMs)} ms in`,
        Ip = 0 === Zp ? "no drawn frames counted" : `longest frame ${(0,zp.d)(gp)} ms of ${Zp}`;
      Jp++, (0, Op.l)("frame", `${op.text}; ${Ip} ${Bp}${Jp===Dp?" (last of these lines)":""}`)
    }

    function Xp(pp, op, gp) {
      if (null !== sp && null === sp.closedMs) return;
      if (np(), !(0, Op.o)("frame") || Jp >= Dp) return;
      const Zp = performance.now(),
        ap = (0, Tp.b)(),
        lp = [`emote wheel opened (${pp}) at ${(0,zp.d)(Zp)} ms`];
      null === yp ? lp.push("never drawn before", null === ap ? "no render loss" : "a render loss before") : lp.push(`last drawn ${Math.round(Zp-yp.atMs)} ms before (${yp.by})`, yp.slots === kp(op) ? "slots same" : "slots changed", null !== ap && ap >= yp.atMs ? "a render loss since" : "no render loss since"), lp.push(gp ? "face drawn afresh" : "face same", function(pp) {
        return null === Bp ? "page not hidden since the frame topic started" : null === Ip ? `page hidden ${Math.round(pp-Bp)} ms before, not shown since` : `page last hidden ${Math.round(pp-Bp)} ms before (for ${Math.round(Ip-Bp)} ms)`
      }(Zp), `backend ${Ap}`), sp = {
        openedMs: Zp,
        closedMs: null,
        tailOver: !1,
        text: lp.join(", "),
        timer: null
      }, Rp.longestMs = 0, Rp.frames = 0, Rp.watching = !0
    }

    function mp(pp) {
      Mp("open", pp);
      const op = sp;
      null !== op && null === op.closedMs && (op.closedMs = performance.now(), op.timer = setTimeout((() => {
        op.tailOver = !0, op.timer = setTimeout(np, Sp)
      }), vp))
    }
  },
  11767: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp
    });
    var Zp = gp(1662),
      Tp = gp(2353),
      zp = gp(11087),
      Op = gp(1928),
      Dp = gp(11094);
    const ap = 2e3,
      Bp = 300,
      Ip = .25,
      lp = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function bp() {
      let pp = performance.now();
      const op = new Set,
        gp = new Set,
        bp = Zp => {
          pp = performance.now(), Zp instanceof KeyboardEvent ? "keyup" === Zp.type ? ("Meta" === Zp.key && op.clear(), op.delete(Zp.code)) : Zp.metaKey || op.add(Zp.code) : "pointerdown" === Zp.type ? gp.add(Zp.pointerId) : "pointerup" !== Zp.type && "pointercancel" !== Zp.type || gp.delete(Zp.pointerId)
        },
        jp = () => {
          op.clear(), gp.clear()
        };
      for (const Zp of lp) window.addEventListener(Zp, bp, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", jp), {
        pollMsUntilIdle: () => {
          const lp = performance.now();
          return (op.size > 0 || gp.size > 0 || "visible" !== document.visibilityState || (0, Tp.d)(document.activeElement) || function() {
            let pp = [];
            try {
              pp = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const op of pp) {
              if (!op) continue;
              const pp = (0, zp.g)(op),
                gp = (0, Op.f)(pp) ? (0, Dp.c)(pp) : pp,
                Zp = "standard" === gp.mapping ? gp.axes.slice(0, 4) : [];
              if (gp.buttons.some((pp => pp.pressed)) || Zp.some((pp => Math.abs(pp) > Ip))) return !0
            }
            return !1
          }()) && (pp = lp), Math.max(0, pp + ((0, Zp.n)() ? Bp : ap) - lp)
        },
        stop: () => {
          for (const pp of lp) window.removeEventListener(pp, bp, {
            capture: !0
          });
          window.removeEventListener("blur", jp)
        }
      }
    }
  },
  11716: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(11718),
      Tp = gp(776),
      zp = gp(848);

    function Op(pp) {
      var op, gp;
      if ((0, Tp.G)(pp)) return !0;
      const Op = null !== (op = null === (gp = zp.siteUsedData[zp.siteUsed]) || void 0 === gp ? void 0 : gp.adConfig.showRewardedAds) && void 0 !== op && op;
      for (const Tp in pp) {
        const op = pp[Tp];
        if (null !== op && void 0 !== op && op.items)
          for (const pp in op.items)
            if ((0, Zp.k)(op.items[pp], Op)) return !1
      }
      return !0
    }
  },
  11799: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);