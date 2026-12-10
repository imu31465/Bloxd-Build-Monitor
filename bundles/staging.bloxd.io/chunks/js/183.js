export const id = 183;
export const ids = [183];
export const modules = {
  11320: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ws,
      f: () => Ss,
      g: () => ts
    });
    var us = Gs(67),
      ns = Gs(6342),
      cs = Gs(1311),
      Es = Gs(1730),
      Ks = Gs(25),
      bs = Gs(5744),
      os = Gs(2936),
      Zs = Gs(743),
      Us = Gs(2309),
      Ps = Gs(2365),
      xs = Gs(1389),
      qs = Gs(22),
      ks = Gs(1935),
      Qs = Gs(1294),
      Ms = Gs.n(Qs),
      ls = Gs(4495),
      Cs = Gs(11324),
      ms = Gs(1481);

    function gs(ss) {
      return (0, Cs.x)(ss, Zs.l, Cs.h, Cs.k, Cs.o)
    }

    function rs(ss) {
      let {
        slots: ws,
        highlightedSlotIdx: Gs,
        centreLabel: us,
        onSelect: ns
      } = ss;
      const {
        t: cs
      } = (0, xs.B)();
      return (0, ms.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Cs.v + "rem",
          height: 2 * Cs.v + "rem"
        },
        children: [(0, ms.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Cs.p} ${Cs.p}`,
          children: [ws.map(((ss, ws) => (0, ms.jsx)("path", {
            d: gs(ws),
            className: Ms()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: ws === Gs,
              EmoteWheelWedgeDisabled: null === ss
            }),
            onClick: ws => {
              ws.stopPropagation(), null !== ss && (null === ns || void 0 === ns || ns(ss))
            },
            "aria-label": null !== ss ? (0, os.k)(ss).displayName : cs("emotes:emptySlot")
          }, ws))), (0, ms.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Cs.h,
            cy: Cs.h,
            r: Cs.o
          }), (0, ms.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Cs.h,
            cy: Cs.h,
            r: Cs.k
          }), null !== Gs && (0, ms.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: gs(Gs)
          })]
        }), ws.map(((ss, ws) => {
          const us = (0, Cs.D)(ws, Zs.l),
            ns = Cs.e * Math.cos(us),
            cs = Cs.e * Math.sin(us);
          return (0, ms.jsx)("div", {
            className: Ms()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: ws === Gs,
              EmoteWheelSlotIconDisabled: null === ss
            }),
            style: {
              left: `calc(50% + ${ns}rem)`,
              top: `calc(50% + ${cs}rem)`,
              backgroundImage: null !== ss ? `url(${(0,ls.g)("emote",ss)})` : void 0
            },
            "aria-hidden": !0
          }, ws)
        })), (0, ms.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: us
        })]
      })
    }
    var Ds = Gs(11330),
      ys = Gs(11339),
      Fs = Gs(11236),
      zs = Gs(11346),
      Os = Gs(4151),
      Is = Gs(11354),
      es = Gs(11358),
      Bs = Gs(11365),
      Hs = Gs(2745);

    function Ts(ss, ws) {
      const [Gs, ns] = (0, us.useState)(!1), [cs, Es] = (0, us.useState)(!1), [Ks, bs] = (0, us.useState)(null), [os, Zs] = (0, us.useState)(0), Us = (0, us.useRef)(null), Ps = (0, us.useRef)(ss);
      Ps.current = ss;
      const xs = (0, us.useRef)(ws);
      xs.current = ws;
      const ks = (0, us.useCallback)((() => {
        const ss = Us.current;
        null !== ss && (ss(), Zs((ss => ss + 1))), ns(!0)
      }), []);
      return (0, us.useEffect)((() => {
        const ss = function() {
          const ss = (0, Hs.m)("wheelClosedDraw");
          return "zero" === ss || "off" === ss ? ss : "nearZero"
        }();
        if ("off" === ss) return void(0, Bs.e)();
        const ws = "nearZero" === ss,
          Gs = (0, Is.c)(),
          us = performance.now();
        let cs, Ks = !1,
          os = () => {},
          Zs = () => {};
        const ks = () => {
            os(), Zs(), clearTimeout(cs)
          },
          Qs = ss => {
            Ks = !0, Gs.stop(), (0, Bs.i)(ss, performance.now() - us, ws ? .004 : 0)
          },
          Ms = ss => {
            os = (0, es.k)(Gs, (() => {
              xs.current() || qs.e.get("isAppSkipped") ? cs = setTimeout((() => {
                Ms(ss)
              }), 1e3) : ss()
            }))
          },
          Cs = () => {
            Ms((() => {
              const ss = Ps.current.findIndex((ss => null !== ss));
              if (ss < 0) return void Qs("with no emote to highlight");
              const Gs = () => {
                Us.current = null, bs(null), Es(!1)
              };
              Us.current = () => {
                ks(), Gs(), Cs()
              }, Es(ws), bs(ss), Zs = (0, es.g)((() => {
                cs = setTimeout((() => {
                  Gs(), Qs("with its highlight")
                }), 150)
              }))
            }))
          };
        return Ms((() => {
          ns(!0), Es(ws), Zs = (0, es.g)((() => {
            Es(!1), (0, es.h)(function(ss) {
              return ss.flatMap((ss => {
                const ws = null !== ss ? (0, ls.g)("emote", ss) : null;
                return null !== ws ? [ws] : []
              }))
            }(Ps.current), es.c).then((() => {
              Ks || Cs()
            }))
          }))
        })), () => {
          Ks = !0, ks(), Gs.stop(), Us.current = null
        }
      }), []), {
        keptInPlace: Gs,
        closedDrawing: cs,
        closedHighlightSlotIdx: Ks,
        faceKey: os,
        noteOpen: ks
      }
    }
    Gs(11371);
    let hs = null;

    function Ss() {
      return null !== hs
    }

    function ts() {
      return "pad" === hs
    }

    function Rs() {
      return "inGame" === qs.e.get("gameState") && !(0, ks.j)()
    }
    const Ws = (0, us.memo)((function() {
      const {
        t: ss
      } = (0, xs.B)(), {
        userContext: ws
      } = (0, cs.d)(), [Gs, qs] = (0, us.useState)(null), [Qs, ls] = (0, us.useState)(null), gs = (0, us.useRef)(null), Is = (0, us.useCallback)((ss => {
        gs.current = ss, ls(ss)
      }), []), es = (0, us.useRef)(0), Bs = (0, us.useRef)(null), Hs = (0, us.useRef)({
        x: 0,
        y: 0
      }), ts = (0, us.useRef)(null), [Ws, Vs] = (0, us.useState)(0), Ls = (0, us.useMemo)((() => function(ss) {
        const ws = [];
        for (let us = 0; us < Zs.l; us++) {
          var Gs;
          ws.push(null !== (Gs = ss[us]) && void 0 !== Gs ? Gs : null)
        }
        return ws
      }((0, Os.t)(ws))), [ws, Ws, ws.getOwnedCosmeticPacks(), ws.dailyDrop]), {
        keptInPlace: ps,
        closedDrawing: vs,
        closedHighlightSlotIdx: Ys,
        faceKey: as,
        noteOpen: fs
      } = Ts(Ls, Ss);
      (0, Ps.b)("cosmeticsUpdated", (ss => {
        ss.some((ss => ss.local && "emote" === ss.au)) && Vs((ss => ss + 1))
      }));
      const Ns = (0, us.useRef)(!1),
        Xs = (0, us.useCallback)((function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ss && (0, ys.e)(), Ns.current = ws, fs(), Hs.current = {
            x: 0,
            y: 0
          }, Is(null), qs(ss)
        }), [Is, fs]),
        As = (0, us.useCallback)((() => {
          qs(null), Is(null), Hs.current = {
            x: 0,
            y: 0
          }
        }), [Is]),
        ds = (0, us.useCallback)((ss => {
          if (Date.now() < es.current) return;
          const ws = (0, os.k)(ss),
            Gs = !!ws.holdUntilMove,
            us = Gs ? 600 : Math.ceil(1e3 * ws.animation.animation_length / os.c) + 200;
          es.current = Date.now() + us, Bs.current = ss, Us.gameBridge.send("playEmote", ss), Us.gameBridge.send("applyTemporaryThirdPerson", Gs ? {} : {
            durationMs: us
          })
        }), []);
      (0, Es.i)("requestToggleEmoteWheel", (() => {
        null === Gs ? Rs() && Xs("click") : As()
      })), (0, Es.i)("requestEmoteWheelHoldOpen", (() => {
        null === Gs && Rs() && Xs((0, Ds.c)() ? "hold" : "click")
      })), (0, Es.i)("requestEmoteWheelPadOpen", (ss => {
        null !== Gs || !Rs() || (0, Fs.e)() || (0, zs.p)() || Xs("pad", ss)
      })), (0, Es.i)("requestEmoteRepeatLast", (() => {
        if (null !== Gs || !Rs() || (0, Fs.e)() || (0, zs.p)()) return;
        const ss = Bs.current;
        null !== ss && Ls.includes(ss) ? ds(ss) : Xs("pad", !0)
      }));
      const is = () => {
        const ss = gs.current,
          ws = null !== ss ? Ls[ss] : null;
        null !== ws && "pad" === Gs && Date.now() < es.current || (As(), null !== ws && ds(ws))
      };
      (0, Es.i)("emoteWheelPadAim", (ss => {
        if ("pad" !== Gs) return;
        const ws = (0, Cs.K)(ss, Zs.l, gs.current);
        Is(null !== ws && null !== Ls[ws] ? ws : null)
      })), (0, Es.i)("requestEmoteWheelPadCommit", (ss => {
        "pad" !== Gs || ss && Ns.current || is()
      })), (0, Es.i)("appManagerUpdated|activeInputDevice", (ss => {
        null !== Gs && "pad" === Gs !== ("gamepad" === ss) && As()
      })), (0, us.useLayoutEffect)((() => (hs = Gs, (0, bs.s)("emoteWheel", "pad" === Gs), Ks.j.bo(bs.n), () => {
        hs = null, (0, bs.s)("emoteWheel", !1), Ks.j.bo(bs.n)
      })), [Gs]), (0, Es.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Gs && is()
      })), (0, Es.i)("requestEmoteWheelClose", (() => {
        null !== Gs && As()
      })), (0, Es.i)("appManagerUpdated|gameState", (ss => {
        "inGame" !== ss && As()
      }));
      const sw = () => {
        (0, ks.j)() && As()
      };
      (0, Es.i)("appManagerUpdated|openEverythingMenuName", sw), (0, Es.i)("appManagerUpdated|openInGameMenuName", sw), (0, Es.i)("pointerLockUpdate", (ss => {
        ss || "hold" !== Gs || As()
      })), (0, us.useEffect)((() => {
        if (null === Gs) return;
        const ss = ss => {
          "Escape" === ss.key && (ss.stopImmediatePropagation(), ss.preventDefault(), As())
        };
        return document.addEventListener("keydown", ss, !0), () => {
          document.removeEventListener("keydown", ss, !0)
        }
      }), [Gs, As]), (0, ns.d)(!0, "click" === Gs, "EmoteWheelOverlay"), (0, us.useEffect)((() => {
        if ("hold" === Gs) return Us.gameBridge.send("holdEmoteWheel", !0), () => {
          Us.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Gs]), (0, us.useEffect)((() => {
        if ("hold" !== Gs) return;
        const ss = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          ws = Cs.v * ss,
          us = Cs.t * ss,
          ns = ss => {
            let Gs = Hs.current.x + ss.movementX,
              ns = Hs.current.y + ss.movementY;
            const cs = Math.hypot(Gs, ns);
            if (cs > ws) {
              const ss = ws / cs;
              Gs *= ss, ns *= ss
            }
            Hs.current = {
              x: Gs,
              y: ns
            }, Is(function(ss, ws, Gs, us) {
              if (Math.hypot(ss, ws) < Gs) return null;
              const ns = (0, Cs.B)(ss, ws, Zs.l);
              return null === us[ns] ? null : ns
            }(Gs, ns, us, Ls))
          };
        return document.addEventListener("mousemove", ns), () => {
          document.removeEventListener("mousemove", ns)
        }
      }), [Gs, Ls, Is]);
      const ww = null === Gs,
        Gw = !ww || ps;
      if ((0, us.useLayoutEffect)((() => {
          var ss;
          null === (ss = ts.current) || void 0 === ss || ss.toggleAttribute("inert", ww)
        }), [ww, Gw]), !Gw) return null;
      const uw = ww ? Ys : "hold" === Gs || "pad" === Gs ? Qs : null,
        nw = function(ss, ws, Gs) {
          const us = null !== ws ? ss[ws] : null;
          return null !== us ? (0, os.k)(us).displayName : Gs("emotes:pickEmote")
        }(Ls, ww ? Ys : Qs, ss);
      return (0, ms.jsx)("div", {
        ref: ts,
        className: Ms()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
          EmoteWheelOverlayPad: "pad" === Gs,
          EmoteWheelOverlayClosed: ww,
          EmoteWheelOverlayClosedDrawing: ww && vs,
          EmoteWheelOverlayClosedHighlight: ww && null !== Ys
        }),
        "aria-hidden": !!ww || void 0,
        onMouseDown: ww ? void 0 : ss => {
          ss.target === ss.currentTarget && As()
        },
        children: (0, ms.jsx)(rs, {
          slots: Ls,
          highlightedSlotIdx: uw,
          centreLabel: nw,
          onSelect: ww ? void 0 : ss => {
            As(), ds(ss)
          }
        }, as)
      })
    }))
  },
  11273: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      d: () => cs
    });
    var us = Gs(2289);
    const ns = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      cs = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && ns.test(ss.keycode),
      Es = ss => "Space" === ss ? "_" : us.j[ss]
  },
  11330: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(22);

    function ns() {
      return !us.e.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  11358: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Zs,
      g: () => qs,
      h: () => xs,
      i: () => Qs,
      k: () => ks
    });
    var us = Gs(67),
      ns = Gs(3889),
      cs = Gs(25),
      Es = Gs(22),
      Ks = Gs(11365),
      bs = Gs(11354),
      os = Gs(868);
    const Zs = 2e3,
      Us = 2,
      Ps = 8;

    function xs(ss, ws) {
      let {
        lowPriority: Gs = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const us = ss.map((ss => {
        const ws = new Image;
        return Gs && (ws.fetchPriority = "low"), ws.src = ss, ws.decode().catch((() => {}))
      }));
      return new Promise((ss => {
        const Gs = setTimeout((() => {
          ss("timed out")
        }), ws);
        Promise.all(us).then((() => {
          clearTimeout(Gs), ss("decoded")
        }))
      }))
    }

    function qs(ss) {
      let ws = 0,
        Gs = 0;
      const us = () => {
        ws++, ws > Us ? ss() : Gs = requestAnimationFrame(us)
      };
      return Gs = requestAnimationFrame(us), () => {
        cancelAnimationFrame(Gs)
      }
    }

    function ks(ss, ws) {
      let Gs, us = !1,
        ns = () => {};
      const cs = () => {
        if (us) return;
        const Es = ss.pollMsUntilIdle();
        Es > 0 ? Gs = setTimeout(cs, Es) : ns = (0, os.e)((Gs => {
          us || (Gs.timeRemaining() < Ps || ss.pollMsUntilIdle() > 0 ? cs() : ws())
        }))
      };
      return cs(), () => {
        us = !0, clearTimeout(Gs), ns()
      }
    }

    function Qs(ss, ws) {
      let {
        drawsOnShow: Gs = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const os = (0, ns.m)(),
        [Zs, Us] = (0, us.useState)((() => os.shown || !Gs && Es.e.get("isAppSkipped")));
      return (0, us.useEffect)((() => {
        if (Zs) return;
        let us, ns = !1,
          Ps = () => {},
          xs = performance.now(),
          Qs = () => {},
          Ms = !Gs,
          ls = null,
          Cs = null,
          ms = () => {};
        const gs = () => {
            var ss;
            ms(), null === (ss = Cs) || void 0 === ss || ss.stop(), Cs = null
          },
          rs = ws => {
            ns || (ns = !0, gs(), Us(!0), (0, Ks.m)(ss, ws, performance.now() - xs))
          },
          Ds = Gs ? () => {} : os.whenShown((() => {
            rs("cut short as the in-game UI showed")
          })),
          ys = cs.j.subscribe("appManagerUpdated|isAppSkipped", (ss => {
            if (ss && Ms) rs("cut short by a full-screen prompt");
            else if (!ss && null !== ls) {
              const ss = ls;
              ls = null, ss()
            }
          }));
        return Ms && Es.e.get("isAppSkipped") && rs("cut short by a full-screen prompt"), ns || ws({
          over: () => ns,
          afterFrames: ss => {
            Ps = qs((() => {
              ns || ss()
            }))
          },
          whenShown: ss => {
            const ws = () => {
              ns || (Ms = !0, xs = performance.now(), ss())
            };
            Qs = os.whenShown((() => {
              Es.e.get("isAppSkipped") ? ls = ws : ws()
            }))
          },
          whenIdle: ss => {
            ms = ks(Cs ??= (0, bs.c)(), (() => {
              ns || ss()
            }))
          },
          after: (ss, ws) => {
            us = setTimeout((() => {
              ns || ws()
            }), ss)
          },
          finish: rs
        }), () => {
          ns = !0, clearTimeout(us), Ps(), gs(), Ds(), Qs(), cs.j.unsubscribe(ys)
        }
      }), []), !Zs
    }
  },
  11324: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => Us,
      D: () => Zs,
      G: () => Ps,
      K: () => xs,
      e: () => cs,
      h: () => Ks,
      k: () => os,
      o: () => bs,
      p: () => Es,
      t: () => ns,
      v: () => us,
      x: () => qs
    });
    const us = 14,
      ns = 6,
      cs = (us + ns) / 2,
      Es = 200,
      Ks = Es / 2,
      bs = Es / 2 - 1,
      os = ns / us * (Es / 2),
      Zs = (ss, ws) => -Math.PI / 2 + 2 * ss * Math.PI / ws,
      Us = (ss, ws, Gs) => {
        const us = 2 * Math.PI / Gs;
        return (Math.round((Math.atan2(ws, ss) + Math.PI / 2) / us) % Gs + Gs) % Gs
      },
      Ps = .5,
      xs = (ss, ws, Gs) => Math.hypot(ss.x, ss.y) < Ps ? Gs : Us(ss.x, ss.y, ws),
      qs = (ss, ws, Gs, us, ns) => {
        const cs = Math.PI / ws,
          Es = Zs(ss, ws),
          Ks = Es - cs,
          bs = Es + cs,
          os = (ss, ws) => `${Gs+ss*Math.cos(ws)} ${Gs+ss*Math.sin(ws)}`;
        return [`M ${os(us,Ks)}`, `L ${os(ns,Ks)}`, `A ${ns} ${ns} 0 0 1 ${os(ns,bs)}`, `L ${os(us,bs)}`, `A ${us} ${us} 0 0 0 ${os(us,Ks)}`, "Z"].join(" ")
      }
  },
  11387: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es
    });
    var us = Gs(67),
      ns = Gs(11309),
      cs = Gs(3882);

    function Es() {
      const ss = (0, cs.i)("shopInfo"),
        [, ws] = (0, us.useState)((() => (0, ns.c)(ss)));
      return (0, cs.g)("shopInfo", (ss => {
        ws((0, ns.c)(ss))
      })), !(0, ns.c)(ss)
    }
  },
  11268: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => Es,
      j: () => Ks,
      l: () => ns
    });
    var us = Gs(11273);
    const ns = ss => {
        const ws = [];
        ss.holdingGun && ws.push({
          kind: "reload"
        }), ss.touchscreenActionButton && ws.push({
          kind: "touchButton",
          label: ss.touchscreenActionButton
        });
        for (const cs of null !== (Gs = null === (ns = ss.customButtons) || void 0 === ns ? void 0 : ns.filter(us.d)) && void 0 !== Gs ? Gs : []) {
          var Gs, ns;
          ws.push({
            kind: "customButton",
            id: cs.id,
            icon: cs.icon,
            description: cs.description
          })
        }
        return ws
      },
      cs = ss => ss.length >= 2,
      Es = ss => "specialAction" !== ss.kind,
      Ks = (ss, ws) => {
        if (null === ss || null === ws) return ss === ws;
        if (ss.kind !== ws.kind) return !1;
        switch (ss.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ss.action === ws.action;
          case "customButton":
            return ss.id === ws.id && ss.icon === ws.icon;
          case "touchButton":
            return ss.label === ws.label
        }
      }
  },
  11259: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Zs,
      f: () => xs,
      i: () => Us,
      l: () => qs
    });
    var us = Gs(67),
      ns = Gs(25),
      cs = Gs(1730),
      Es = Gs(11268),
      Ks = Gs(11282);
    let bs = null;
    const os = () => bs,
      Zs = ss => {
        (0, Es.j)(bs, ss) || (bs = ss, ns.j.bo(Ks.c, bs))
      },
      Us = () => {
        const [ss, ws] = (0, us.useState)(os);
        return (0, cs.i)(Ks.c, ws), ss
      };
    let Ps = !1;
    const xs = ss => {
        ss !== Ps && (Ps = ss, ns.j.bo(Ks.e, ss))
      },
      qs = () => {
        const [ss, ws] = (0, us.useState)(Ps);
        return (0, cs.i)(Ks.e, ws), ss
      }
  },
  11282: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => us,
      e: () => ns,
      g: () => Ks,
      h: () => bs,
      k: () => os,
      m: () => Es
    });
    const us = "controllerActionHintChanged",
      ns = "controllerActionWheelHintChanged",
      cs = "controllerOpenChat",
      Es = "controllerSneakToggledChanged",
      Ks = "controllerAttackLatchedChanged",
      bs = "controllerDropStackHoldChanged",
      os = "controllerPickBlockHintChanged"
  },
  11215: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es,
      f: () => cs,
      h: () => bs,
      l: () => Ks
    });
    var us = Gs(1730),
      ns = Gs(1690);
    const cs = "controllerInventoryCursorChanged",
      Es = {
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
      Ks = () => {
        var ss, ws;
        return (0, us.k)(cs, null !== (ss = null === (ws = (0, ns.d)()) || void 0 === ws ? void 0 : ws.getInventoryCursorState()) && void 0 !== ss ? ss : Es)
      },
      bs = () => {
        var ss, ws;
        return null !== (ss = null === (ws = (0, ns.d)()) || void 0 === ws ? void 0 : ws.isPadSteppingSlots()) && void 0 !== ss && ss
      }
  },
  11212: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      e: () => Ks,
      g: () => bs,
      h: () => Es,
      l: () => cs,
      o: () => Zs,
      q: () => Us
    });
    let us = null;
    const ns = new Set,
      cs = ss => (us = ss, () => {
        if (us === ss) {
          us = null;
          for (const ss of ns) ss()
        }
      }),
      Es = ss => (ns.add(ss), () => {
        ns.delete(ss)
      }),
      Ks = () => us,
      bs = () => null !== us;
    let os = null;
    const Zs = ss => {
        os = ss
      },
      Us = () => {
        const ss = os;
        return os = null, ss
      },
      Ps = (ss, ws) => {
        var Gs, us;
        return null !== (Gs = null !== (us = ss.find((ss => ss.element === ws))) && void 0 !== us ? us : ss.find((ss => ss.element.contains(ws)))) && void 0 !== Gs ? Gs : null
      }
  },
  11218: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs,
      g: () => Es
    });
    var us = Gs(67);
    const ns = new WeakMap,
      cs = ss => {
        var ws, Gs;
        return null !== (ws = null === (Gs = ns.get(ss)) || void 0 === Gs ? void 0 : Gs.current) && void 0 !== ws ? ws : null
      },
      Es = (ss, ws) => {
        const Gs = (0, us.useRef)(ws);
        Gs.current = ws;
        const cs = (0, us.useRef)(null);
        (0, us.useEffect)((() => {
          const ws = ss.current,
            us = cs.current;
          ws !== us && (us && ns.get(us) === Gs && ns.delete(us), cs.current = ws, ws && ns.set(ws, Gs))
        })), (0, us.useEffect)((() => () => {
          const ss = cs.current;
          ss && ns.get(ss) === Gs && ns.delete(ss), cs.current = null
        }), [])
      }
  },
  11374: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      e: () => os,
      h: () => Us,
      l: () => Zs,
      p: () => bs,
      r: () => xs
    });
    var us = Gs(25),
      ns = Gs(2307),
      cs = Gs(1690),
      Es = Gs(1675);
    const Ks = ss => {
        var ws, Gs;
        return (0, Es.n)() && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getGlyphForNoaAction(ss)) && void 0 !== ws ? ws : null
      },
      bs = "controllerGlyph:",
      os = ss => {
        var ws, Gs;
        return null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconName(ss)) && void 0 !== ws ? ws : `${bs}xbox/${ss}`
      },
      Zs = ss => ss.startsWith(bs),
      Us = ss => {
        var ws, Gs;
        return Zs(ss) && null !== (ws = null === (Gs = (0, cs.d)()) || void 0 === Gs ? void 0 : Gs.getPadGlyphIconUrl(ss)) && void 0 !== ws ? ws : null
      },
      Ps = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Es.e, ns.h, ns.e],
      xs = ss => {
        const ws = Ps.map((ws => us.j.subscribe(ws, ss)));
        return () => {
          for (const ss of ws) us.j.unsubscribe(ss)
        }
      }
  },
  10689: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => bs,
      i: () => cs
    });
    const us = (ss, ws) => {
        var Gs, us;
        return null !== (Gs = ss && (null === (us = Object.getOwnPropertyDescriptor(ss, ws)) || void 0 === us ? void 0 : us.get)) && void 0 !== Gs ? Gs : null
      },
      ns = ss => {
        const ws = ss.vendorName;
        return "string" === typeof ws ? ws : void 0
      },
      cs = ss => {
        const ws = ss;
        return {
          index: ws.index,
          id: ws.id,
          connected: ws.connected,
          mapping: ws.mapping,
          buttons: Array.from(ws.buttons, (ss => ({
            pressed: ss.pressed,
            value: ss.value
          }))),
          axes: Array.from(ws.axes),
          vendorName: ns(ss)
        }
      },
      Es = ((ss, ws) => {
        const Gs = us(ss, "index"),
          cs = us(ss, "id"),
          Es = us(ss, "connected"),
          Ks = us(ss, "mapping"),
          bs = us(ss, "buttons"),
          os = us(ss, "axes"),
          Zs = us(ws, "pressed"),
          Us = us(ws, "value");
        return Gs && cs && Es && Ks && bs && os && Zs && Us ? ss => {
          const ws = bs.call(ss),
            us = os.call(ss),
            Ps = {
              index: Number(Gs.call(ss)),
              id: String(cs.call(ss)),
              connected: !0 === Es.call(ss),
              mapping: String(Ks.call(ss)),
              buttons: [],
              axes: [],
              vendorName: ns(ss)
            };
          for (let Gs = 0; Gs < ws.length; Gs++) Ps.buttons.push({
            pressed: !0 === Zs.call(ws[Gs]),
            value: Number(Us.call(ws[Gs]))
          });
          for (let Gs = 0; Gs < us.length; Gs++) Ps.axes.push(Number(us[Gs]));
          return Ps
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      Ks = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      bs = () => Ks ? Ks.call(navigator) : []
  },
  10697: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    const us = ss => ({
        pressed: ss,
        value: ss ? 1 : 0
      }),
      ns = ss => {
        const ws = ws => {
            var Gs;
            return null !== (Gs = ss.buttons[ws]) && void 0 !== Gs ? Gs : us(!1)
          },
          Gs = ws => {
            var Gs;
            return null !== (Gs = ss.axes[ws]) && void 0 !== Gs ? Gs : 0
          },
          ns = ss.axes.length > 9,
          cs = ns ? (ss => {
            const ws = 0 !== ss;
            return {
              up: ws && (ss >= -1 && ss < -.7 || ss >= .95 && ss <= 1),
              right: ws && ss >= -.75 && ss < -.1,
              down: ws && ss >= -.2 && ss < .45,
              left: ws && ss >= .4 && ss <= 1
            }
          })(Gs(9)) : {
            up: Gs(5) < -.5,
            down: Gs(5) > .5,
            left: Gs(4) < -.5,
            right: Gs(4) > .5
          };
        return {
          ...ss,
          mapping: "standard",
          buttons: [ws(1), ws(2), ws(0), ws(3), ws(4), ws(5), ws(6), ws(7), ws(8), ws(9), ws(10), ws(11), us(cs.up), us(cs.down), us(cs.left), us(cs.right), ws(12)],
          axes: [Gs(0), Gs(1), Gs(2), Gs(ns ? 5 : 3)]
        }
      }
  },
  11346: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => Es,
      i: () => cs,
      k: () => us,
      n: () => Ks,
      p: () => os,
      r: () => Zs
    });
    const us = "controllerActionWheelOpen",
      ns = "controllerActionWheelAim",
      cs = "controllerActionWheelCommit",
      Es = "controllerActionWheelClose",
      Ks = "controllerActionWheelPick";
    let bs = !1;
    const os = () => bs,
      Zs = ss => {
        bs = ss
      }
  },
  11339: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      e: () => ns
    });
    let us = 0;
    const ns = () => {
        us++
      },
      cs = () => us
  },
  11236: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => bs,
      f: () => ns,
      g: () => Es,
      i: () => cs,
      l: () => us,
      n: () => os
    });
    const us = "controllerQuickChatWheelOpen",
      ns = "controllerQuickChatWheelAim",
      cs = "controllerQuickChatWheelCommit",
      Es = "controllerQuickChatWheelClose";
    let Ks = !1;
    const bs = () => Ks,
      os = ss => {
        Ks = ss
      }
  },
  11369: (ss, ws, Gs) => {
    function us(ss, ws) {
      return 0 === ss.length ? 0 : ss[Math.min(ss.length - 1, Math.floor(ws * ss.length))]
    }

    function ns(ss) {
      return ss.toFixed(1)
    }
    Gs.d(ws, {
      c: () => ns,
      d: () => us
    })
  },
  11365: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs,
      i: () => Ps,
      m: () => Us,
      q: () => Zs
    });
    var us = Gs(25),
      ns = Gs(11369),
      cs = Gs(2745);
    const Es = 40;
    let Ks = !1,
      bs = 0;

    function os() {
      let ss = 0;
      return ws => {
        ss >= Es || (ss++, (0, cs.l)("frame", `${ws} at ${(0,ns.c)(performance.now())} ms${ss===Es?" (last of these lines)":""}`))
      }
    }

    function Zs() {
      if (bs = 0, Ks) return;
      Ks = !0;
      const ss = os();
      us.j.subscribe("cameraZoomSet", (ws => {
        0 === bs && ws > 0 ? ss(`zoom left first person (to ${ws.toFixed(1)})`) : bs > 0 && 0 === ws && ss("zoom back to first person"), bs = ws
      }));
      const ws = os(),
        Gs = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [ns, cs] of Object.entries(Gs)) us.j.subscribe(ns, (() => {
        ws(`emote wheel asked for (${cs})`)
      }))
    }

    function Us(ss, ws, Gs) {
      (0, cs.p)("frame") && (0, cs.l)("frame", `${ss} prewarm ${ws} after ${Math.round(Gs)} ms, at ${(0,ns.c)(performance.now())} ms`)
    }

    function Ps(ss, ws, Gs) {
      (0, cs.p)("frame") && (0, cs.l)("frame", `emote wheel drawn closed (opacity ${Gs}) ${ss} after ${Math.round(ws)} ms, at ${(0,ns.c)(performance.now())} ms`)
    }

    function xs() {
      (0, cs.p)("frame") && (0, cs.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,ns.c)(performance.now())} ms`)
    }
  },
  11354: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps
    });
    var us = Gs(1490),
      ns = Gs(2099),
      cs = Gs(10689),
      Es = Gs(1702),
      Ks = Gs(10697);
    const bs = 2e3,
      os = 300,
      Zs = .25,
      Us = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function Ps() {
      let ss = performance.now();
      const ws = new Set,
        Gs = new Set,
        Ps = us => {
          ss = performance.now(), us instanceof KeyboardEvent ? "keyup" === us.type ? ("Meta" === us.key && ws.clear(), ws.delete(us.code)) : us.metaKey || ws.add(us.code) : "pointerdown" === us.type ? Gs.add(us.pointerId) : "pointerup" !== us.type && "pointercancel" !== us.type || Gs.delete(us.pointerId)
        },
        xs = () => {
          ws.clear(), Gs.clear()
        };
      for (const us of Us) window.addEventListener(us, Ps, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", xs), {
        pollMsUntilIdle: () => {
          const Us = performance.now();
          return (ws.size > 0 || Gs.size > 0 || "visible" !== document.visibilityState || (0, ns.e)(document.activeElement) || function() {
            let ss = [];
            try {
              ss = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            for (const ws of ss) {
              if (!ws) continue;
              const ss = (0, cs.i)(ws),
                Gs = (0, Es.e)(ss) ? (0, Ks.c)(ss) : ss,
                us = "standard" === Gs.mapping ? Gs.axes.slice(0, 4) : [];
              if (Gs.buttons.some((ss => ss.pressed)) || us.some((ss => Math.abs(ss) > Zs))) return !0
            }
            return !1
          }()) && (ss = Us), Math.max(0, ss + ((0, us.k)() ? os : bs) - Us)
        },
        stop: () => {
          for (const ss of Us) window.removeEventListener(ss, Ps, {
            capture: !0
          });
          window.removeEventListener("blur", xs)
        }
      }
    }
  },
  11309: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(11312),
      ns = Gs(701),
      cs = Gs(763);

    function Es(ss) {
      var ws, Gs;
      if ((0, ns.H)(ss)) return !0;
      const Es = null !== (ws = null === (Gs = cs.siteUsedData[cs.siteUsed]) || void 0 === Gs ? void 0 : Gs.adConfig.showRewardedAds) && void 0 !== ws && ws;
      for (const ns in ss) {
        const ws = ss[ns];
        if (null !== ws && void 0 !== ws && ws.items)
          for (const ss in ws.items)
            if ((0, us.o)(ws.items[ss], Es)) return !1
      }
      return !0
    }
  },
  11371: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);