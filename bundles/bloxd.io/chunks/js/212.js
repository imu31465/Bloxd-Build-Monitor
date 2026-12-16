export const id = 212;
export const ids = [212];
export const modules = {
  12156: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => gw,
      e: () => Ew,
      f: () => Zw,
      g: () => hw,
      i: () => Qw,
      j: () => ew
    });
    Uw(76);
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(824),
      jw = Uw(3322),
      pw = Uw(1527),
      ow = Uw(5028),
      Lw = Uw(12158),
      Kw = Uw(1428);

    function tw(ww) {
      return (0, Lw.u)(ww, uw.m, Lw.h, Lw.i, Lw.l)
    }

    function ew(ww) {
      const Pw = [];
      for (let Fw = 0; Fw < uw.m; Fw++) {
        var Uw;
        Pw.push(null !== (Uw = ww[Fw]) && void 0 !== Uw ? Uw : null)
      }
      return Pw
    }

    function Qw(ww) {
      return ww.findIndex((ww => null !== ww))
    }

    function hw(ww) {
      let {
        closed: Pw,
        closedDrawing: Uw,
        closedHighlight: Fw,
        pad: uw = !1
      } = ww;
      return Dw()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
        EmoteWheelOverlayPad: uw,
        EmoteWheelOverlayClosed: Pw,
        EmoteWheelOverlayClosedDrawing: Pw && Uw,
        EmoteWheelOverlayClosedHighlight: Pw && Fw
      })
    }

    function Ew(ww) {
      return ww.flatMap((ww => {
        const Pw = null !== ww ? (0, ow.f)("emote", ww) : null;
        return null !== Pw ? [Pw] : []
      }))
    }

    function Zw(ww, Pw, Uw) {
      const Fw = null !== Pw ? ww[Pw] : null;
      return null !== Fw ? (0, jw.h)(Fw).displayName : Uw("emotes:pickEmote")
    }

    function gw(ww) {
      let {
        slots: Pw,
        highlightedSlotIdx: Uw,
        centreLabel: Fw,
        onSelect: ew
      } = ww;
      const {
        t: Qw
      } = (0, pw.F)();
      return (0, Kw.jsxs)("div", {
        className: "EmoteWheel",
        style: {
          width: 2 * Lw.t + "rem",
          height: 2 * Lw.t + "rem"
        },
        children: [(0, Kw.jsxs)("svg", {
          className: "EmoteWheelSvg",
          viewBox: `0 0 ${Lw.o} ${Lw.o}`,
          children: [Pw.map(((ww, Pw) => (0, Kw.jsx)("path", {
            d: tw(Pw),
            className: Dw()("EmoteWheelWedge", {
              EmoteWheelWedgeHighlighted: Pw === Uw,
              EmoteWheelWedgeDisabled: null === ww
            }),
            onClick: Pw => {
              Pw.stopPropagation(), null !== ww && (null === ew || void 0 === ew || ew(ww))
            },
            "aria-label": null !== ww ? (0, jw.h)(ww).displayName : Qw("emotes:emptySlot")
          }, Pw))), (0, Kw.jsx)("circle", {
            className: "EmoteWheelOuterRing",
            cx: Lw.h,
            cy: Lw.h,
            r: Lw.l
          }), (0, Kw.jsx)("circle", {
            className: "EmoteWheelInnerRing",
            cx: Lw.h,
            cy: Lw.h,
            r: Lw.i
          }), null !== Uw && (0, Kw.jsx)("path", {
            className: "EmoteWheelWedgeOutline",
            d: tw(Uw)
          })]
        }), Pw.map(((ww, Pw) => {
          const Fw = (0, Lw.z)(Pw, uw.m),
            jw = Lw.d * Math.cos(Fw),
            pw = Lw.d * Math.sin(Fw);
          return (0, Kw.jsx)("div", {
            className: Dw()("EmoteWheelSlotIcon", {
              EmoteWheelSlotIconHighlighted: Pw === Uw,
              EmoteWheelSlotIconDisabled: null === ww
            }),
            style: {
              left: `calc(50% + ${jw}rem)`,
              top: `calc(50% + ${pw}rem)`,
              backgroundImage: null !== ww ? `url(${(0,ow.f)("emote",ww)})` : void 0
            },
            "aria-hidden": !0
          }, Pw)
        })), (0, Kw.jsx)("div", {
          className: "EmoteWheelHint SmallTextBold",
          children: Fw
        })]
      })
    }
  },
  12154: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => fw,
      g: () => qw,
      h: () => Mw
    });
    var Fw = Uw(76),
      Dw = Uw(6968),
      uw = Uw(1455),
      jw = Uw(1938),
      pw = Uw(25),
      ow = Uw(6328),
      Lw = Uw(3322),
      Kw = Uw(824),
      tw = Uw(2629),
      ew = Uw(2683),
      Qw = Uw(1527),
      hw = Uw(18),
      Ew = Uw(2162),
      Zw = Uw(12156),
      gw = Uw(12167),
      Ww = Uw(12158),
      nw = Uw(12171),
      sw = Uw(12055),
      aw = Uw(12177),
      Aw = Uw(4589),
      lw = Uw(12186),
      dw = (Uw(12212), Uw(1428));
    let Hw = null;

    function qw() {
      return null !== Hw
    }

    function Mw() {
      return "pad" === Hw
    }

    function mw() {
      return "inGame" === hw.d.get("gameState") && !(0, Ew.q)()
    }
    const fw = (0, Fw.memo)((function() {
      const {
        t: ww
      } = (0, Qw.F)(), {
        userContext: Pw
      } = (0, uw.b)(), [Uw, hw] = (0, Fw.useState)(null), [Mw, fw] = (0, Fw.useState)(null), Bw = (0, Fw.useRef)(null), zw = (0, Fw.useCallback)((ww => {
        Bw.current = ww, fw(ww)
      }), []), Yw = (0, Fw.useRef)(0), Sw = (0, Fw.useRef)(null), iw = (0, Fw.useRef)({
        x: 0,
        y: 0
      }), kw = (0, Fw.useRef)(null), [xw, Gw] = (0, Fw.useState)(0), vw = (0, Fw.useMemo)((() => {
        const ww = (0, Aw.q)(Pw);
        return (0, Zw.j)(ww)
      }), [Pw, xw, Pw.getOwnedCosmeticPacks(), Pw.dailyDrop]), {
        keptInPlace: Cw,
        closedDrawing: yw,
        closedHighlightSlotIdx: Rw,
        faceKey: Ow,
        noteOpen: Tw,
        noteClose: Jw
      } = (0, lw.e)(vw, qw);
      (0, ew.c)("cosmeticsUpdated", (ww => {
        ww.some((ww => ww.local && "emote" === ww.jw)) && Gw((ww => ww + 1))
      }));
      const Vw = (0, Fw.useRef)(!1),
        rw = (0, Fw.useCallback)((function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ww && (0, nw.i)(), Vw.current = Pw, Tw(ww), iw.current = {
            x: 0,
            y: 0
          }, zw(null), hw(ww)
        }), [zw, Tw]),
        Iw = (0, Fw.useCallback)((() => {
          Jw(), hw(null), zw(null), iw.current = {
            x: 0,
            y: 0
          }
        }), [zw, Jw]),
        Xw = (0, Fw.useCallback)((ww => {
          if (Date.now() < Yw.current) return;
          const Pw = (0, Lw.h)(ww),
            Uw = !!Pw.holdUntilMove,
            Fw = Uw ? 600 : Math.ceil(1e3 * Pw.animation.animation_length / Lw.d) + 200;
          Yw.current = Date.now() + Fw, Sw.current = ww, tw.gameBridge.send("playEmote", ww), tw.gameBridge.send("applyTemporaryThirdPerson", Uw ? {} : {
            durationMs: Fw
          })
        }), []);
      (0, jw.i)("requestToggleEmoteWheel", (() => {
        null === Uw ? mw() && rw("click") : Iw()
      })), (0, jw.i)("requestEmoteWheelHoldOpen", (() => {
        null === Uw && mw() && rw((0, gw.c)() ? "hold" : "click")
      })), (0, jw.i)("requestEmoteWheelPadOpen", (ww => {
        null !== Uw || !mw() || (0, sw.c)() || (0, aw.s)() || rw("pad", ww)
      })), (0, jw.i)("requestEmoteRepeatLast", (() => {
        if (null !== Uw || !mw() || (0, sw.c)() || (0, aw.s)()) return;
        const ww = Sw.current;
        null !== ww && vw.includes(ww) ? Xw(ww) : rw("pad", !0)
      }));
      const Nw = () => {
        const ww = Bw.current,
          Pw = null !== ww ? vw[ww] : null;
        null !== Pw && "pad" === Uw && Date.now() < Yw.current || (Iw(), null !== Pw && Xw(Pw))
      };
      (0, jw.i)("emoteWheelPadAim", (ww => {
        if ("pad" !== Uw) return;
        const Pw = (0, Ww.E)(ww, Kw.m, Bw.current);
        zw(null !== Pw && null !== vw[Pw] ? Pw : null)
      })), (0, jw.i)("requestEmoteWheelPadCommit", (ww => {
        "pad" !== Uw || ww && Vw.current || Nw()
      })), (0, jw.i)("appManagerUpdated|activeInputDevice", (ww => {
        null !== Uw && "pad" === Uw !== ("gamepad" === ww) && Iw()
      })), (0, Fw.useLayoutEffect)((() => (Hw = Uw, (0, ow.n)("emoteWheel", "pad" === Uw), pw.l.Kt(ow.i), () => {
        Hw = null, (0, ow.n)("emoteWheel", !1), pw.l.Kt(ow.i)
      })), [Uw]), (0, jw.i)("requestEmoteWheelHoldRelease", (() => {
        "hold" === Uw && Nw()
      })), (0, jw.i)("requestEmoteWheelClose", (() => {
        null !== Uw && Iw()
      })), (0, jw.i)("appManagerUpdated|gameState", (ww => {
        "inGame" !== ww && Iw()
      })), (0, jw.i)("appManagerUpdated|menuStack", (() => {
        (0, Ew.q)() && Iw()
      })), (0, jw.i)("pointerLockUpdate", (ww => {
        ww || "hold" !== Uw || Iw()
      })), (0, Fw.useEffect)((() => {
        if (null === Uw) return;
        const ww = ww => {
          "Escape" === ww.key && (ww.stopImmediatePropagation(), ww.preventDefault(), Iw())
        };
        return document.addEventListener("keydown", ww, !0), () => {
          document.removeEventListener("keydown", ww, !0)
        }
      }), [Uw, Iw]), (0, Dw.d)(!0, "click" === Uw, "EmoteWheelOverlay"), (0, Fw.useEffect)((() => {
        if ("hold" === Uw) return tw.gameBridge.send("holdEmoteWheel", !0), () => {
          tw.gameBridge.send("holdEmoteWheel", !1)
        }
      }), [Uw]), (0, Fw.useEffect)((() => {
        if ("hold" !== Uw) return;
        const ww = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
          Pw = Ww.t * ww,
          Fw = Ww.q * ww,
          Dw = ww => {
            let Uw = iw.current.x + ww.movementX,
              Dw = iw.current.y + ww.movementY;
            const uw = Math.hypot(Uw, Dw);
            if (uw > Pw) {
              const ww = Pw / uw;
              Uw *= ww, Dw *= ww
            }
            iw.current = {
              x: Uw,
              y: Dw
            }, zw(function(ww, Pw, Uw, Fw) {
              if (Math.hypot(ww, Pw) < Uw) return null;
              const Dw = (0, Ww.y)(ww, Pw, Kw.m);
              return null === Fw[Dw] ? null : Dw
            }(Uw, Dw, Fw, vw))
          };
        return document.addEventListener("mousemove", Dw), () => {
          document.removeEventListener("mousemove", Dw)
        }
      }), [Uw, vw, zw]);
      const bw = null === Uw,
        wP = !bw || Cw;
      if ((0, Fw.useLayoutEffect)((() => {
          var ww;
          null === (ww = kw.current) || void 0 === ww || ww.toggleAttribute("inert", bw)
        }), [bw, wP]), !wP) return null;
      const PP = bw ? Rw : "hold" === Uw || "pad" === Uw ? Mw : null,
        UP = (0, Zw.f)(vw, bw ? Rw : Mw, ww);
      return (0, dw.jsx)("div", {
        ref: kw,
        className: (0, Zw.g)({
          closed: bw,
          closedDrawing: yw,
          closedHighlight: null !== Rw,
          pad: "pad" === Uw
        }),
        "aria-hidden": !!bw || void 0,
        onMouseDown: bw ? void 0 : ww => {
          ww.target === ww.currentTarget && Iw()
        },
        children: (0, dw.jsx)(Zw.d, {
          slots: vw,
          highlightedSlotIdx: PP,
          centreLabel: UP,
          onSelect: bw ? void 0 : ww => {
            Iw(), Xw(ww)
          }
        }, Ow)
      })
    }))
  },
  12105: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => uw
    });
    var Fw = Uw(2605);
    const Dw = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      uw = ww => "string" === typeof ww.icon && "" !== ww.icon && "string" === typeof ww.keycode && Dw.test(ww.keycode),
      jw = ww => "Space" === ww ? "_" : Fw.j[ww]
  },
  12167: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(18);

    function Dw() {
      return !Fw.d.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  12193: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      e: () => Ew,
      g: () => hw,
      i: () => nw,
      k: () => Zw,
      m: () => Ww,
      n: () => gw
    });
    var Fw = Uw(76),
      Dw = Uw(4329),
      uw = Uw(25),
      jw = Uw(18),
      pw = Uw(12195),
      ow = Uw(12189),
      Lw = Uw(978),
      Kw = Uw(4986);
    const tw = 2e3,
      ew = 2,
      Qw = 8;

    function hw(ww, Pw) {
      let {
        lowPriority: Uw = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Fw = ww.map((ww => {
        const Pw = new Image;
        return Uw && (Pw.fetchPriority = "low"), Pw.src = ww, Pw.decode().catch((() => {}))
      }));
      return new Promise((ww => {
        const Uw = setTimeout((() => {
          ww("timed out")
        }), Pw);
        Promise.all(Fw).then((() => {
          clearTimeout(Uw), ww("decoded")
        }))
      }))
    }

    function Ew(ww) {
      let Pw = 0,
        Uw = 0;
      const Fw = () => {
        Pw++, Pw > ew ? ww() : Uw = requestAnimationFrame(Fw)
      };
      return Uw = requestAnimationFrame(Fw), () => {
        cancelAnimationFrame(Uw)
      }
    }

    function Zw(ww) {
      let Pw = () => {};
      const Uw = () => {
        Pw = (0, Lw.d)((Pw => {
          Pw.timeRemaining() < Qw ? Uw() : ww()
        }))
      };
      return Uw(), () => {
        Pw()
      }
    }

    function gw(ww, Pw) {
      let Uw = () => {},
        Fw = null;
      const Dw = () => {
        Uw = ww((() => {
          const ww = (0, Kw.e)();
          null !== ww ? (Fw = ww, Pw(ww)) : Uw = (0, Kw.u)(Dw)
        }))
      };
      return Dw(), () => {
        var ww;
        Uw(), null === (ww = Fw) || void 0 === ww || ww()
      }
    }

    function Ww(ww, Pw) {
      return gw((Pw => function(ww, Pw) {
        let Uw, Fw = !1,
          Dw = () => {};
        const uw = () => {
          if (Fw) return;
          const jw = ww.pollMsUntilIdle();
          jw > 0 ? Uw = setTimeout(uw, jw) : Dw = (0, Lw.d)((Uw => {
            Fw || (Uw.timeRemaining() < Qw || ww.pollMsUntilIdle() > 0 ? uw() : Pw())
          }))
        };
        return uw(), () => {
          Fw = !0, clearTimeout(Uw), Dw()
        }
      }(ww, Pw)), Pw)
    }

    function nw(ww, Pw) {
      let {
        drawsOnShow: Uw = !1,
        keepsWatching: Lw = !1
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Kw = Uw || Lw,
        tw = (0, Dw.h)(),
        [ew, Qw] = (0, Fw.useState)((() => tw.shown || !Kw && jw.d.get("isAppSkipped"))),
        [hw, Zw] = (0, Fw.useState)(!1);
      return (0, Fw.useEffect)((() => {
        if (ew) return;
        let Uw, Fw = !1,
          Dw = () => {},
          hw = performance.now(),
          gw = () => {},
          nw = !Kw,
          sw = null,
          aw = null,
          Aw = !1,
          lw = null,
          dw = () => {};
        const Hw = () => {
            var ww;
            dw(), null === (ww = lw) || void 0 === ww || ww.stop(), lw = null
          },
          qw = Pw => {
            Fw || (Fw = !0, Hw(), Qw(!0), (0, pw.H)(ww, Pw, performance.now() - hw))
          },
          Mw = Kw ? () => {} : tw.whenShown((() => {
            qw("cut short as the in-game UI showed")
          })),
          mw = uw.l.subscribe("appManagerUpdated|isAppSkipped", (Pw => {
            if (Pw && nw && Lw && null !== aw) Uw = aw, nw = !1, Aw = !0, Dw(), Dw = () => {}, Hw(), dw = () => {}, Zw(!0), sw = Uw, (0, pw.H)(ww, "paused by a full-screen prompt", performance.now() - hw);
            else if (Pw && nw) qw("cut short by a full-screen prompt");
            else if (!Pw && null !== sw) {
              const ww = sw;
              sw = null, ww()
            }
            var Uw
          }));
        return nw && jw.d.get("isAppSkipped") && qw("cut short by a full-screen prompt"), Fw || Pw({
          over: () => Fw,
          paused: () => Aw,
          afterFrames: ww => {
            Aw || (Dw = Ew((() => {
              Fw || Aw || ww()
            })))
          },
          whenShown: ww => {
            const Pw = () => {
              Fw || (nw = !0, Aw ? (Aw = !1, ww(), Zw(!1)) : (hw = performance.now(), ww()))
            };
            Lw && (aw = Pw), gw = tw.whenShown((() => {
              jw.d.get("isAppSkipped") ? sw = Pw : Pw()
            }))
          },
          whenIdle: ww => {
            Aw || (dw = Ww(lw ??= (0, ow.e)(), (Pw => {
              Fw || Aw ? Pw() : ww(Pw)
            })))
          },
          after: (ww, Pw) => {
            Uw = setTimeout((() => {
              Fw || Pw()
            }), ww)
          },
          finish: qw
        }), () => {
          Fw = !0, clearTimeout(Uw), Dw(), Hw(), Mw(), gw(), uw.l.unsubscribe(mw)
        }
      }), []), !ew && !hw
    }
  },
  12158: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => ew,
      E: () => Qw,
      d: () => uw,
      h: () => pw,
      i: () => Lw,
      l: () => ow,
      o: () => jw,
      q: () => Dw,
      t: () => Fw,
      u: () => hw,
      y: () => tw,
      z: () => Kw
    });
    const Fw = 14,
      Dw = 6,
      uw = (Fw + Dw) / 2,
      jw = 200,
      pw = jw / 2,
      ow = jw / 2 - 1,
      Lw = Dw / Fw * (jw / 2),
      Kw = (ww, Pw) => -Math.PI / 2 + 2 * ww * Math.PI / Pw,
      tw = (ww, Pw, Uw) => {
        const Fw = 2 * Math.PI / Uw;
        return (Math.round((Math.atan2(Pw, ww) + Math.PI / 2) / Fw) % Uw + Uw) % Uw
      },
      ew = .5,
      Qw = (ww, Pw, Uw) => Math.hypot(ww.x, ww.y) < ew ? Uw : tw(ww.x, ww.y, Pw),
      hw = (ww, Pw, Uw, Fw, Dw) => {
        const uw = Math.PI / Pw,
          jw = Kw(ww, Pw),
          pw = jw - uw,
          ow = jw + uw,
          Lw = (ww, Pw) => `${Uw+ww*Math.cos(Pw)} ${Uw+ww*Math.sin(Pw)}`;
        return [`M ${Lw(Fw,pw)}`, `L ${Lw(Dw,pw)}`, `A ${Dw} ${Dw} 0 0 1 ${Lw(Dw,ow)}`, `L ${Lw(Fw,ow)}`, `A ${Fw} ${Fw} 0 0 0 ${Lw(Fw,pw)}`, "Z"].join(" ")
      }
  },
  12186: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => tw,
      c: () => Qw,
      e: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(18),
      uw = Uw(12189),
      jw = Uw(12193),
      pw = Uw(4986),
      ow = Uw(12156),
      Lw = Uw(12195),
      Kw = Uw(1691);
    const tw = 150,
      ew = 1e3;

    function Qw() {
      const ww = (0, Kw.k)("wheelClosedDraw");
      return "zero" === ww || "off" === ww ? ww : "nearZero"
    }

    function hw(ww, Pw) {
      const [Uw, Kw] = (0, Fw.useState)(!1), [hw, Ew] = (0, Fw.useState)(!1), [Zw, gw] = (0, Fw.useState)(null), [Ww, nw] = (0, Fw.useState)(0), sw = (0, Fw.useRef)(null), aw = (0, Fw.useRef)(ww);
      aw.current = ww;
      const Aw = (0, Fw.useRef)(Pw);
      Aw.current = Pw;
      const lw = (0, Fw.useRef)(!1),
        dw = (0, Fw.useCallback)((() => {
          lw.current && (lw.current = !1, (0, Lw.o)(aw.current))
        }), []);
      (0, Fw.useEffect)((() => dw), [dw]);
      const Hw = (0, Fw.useCallback)((ww => {
        const Pw = sw.current;
        lw.current = !0, (0, Lw.u)(ww, aw.current, null !== Pw), null !== Pw && (Pw(), nw((ww => ww + 1))), Kw(!0)
      }), []);
      return (0, Fw.useEffect)((() => {
        const ww = Qw();
        if ("off" === ww) return void(0, Lw.l)();
        const Pw = "nearZero" === ww,
          Uw = Pw ? "closed draw" : "closed raster at opacity 0",
          Fw = (0, uw.e)(),
          hw = performance.now();
        let Zw, Ww = !1,
          nw = () => {},
          lw = () => {};
        const dw = () => {
            nw(), lw(), clearTimeout(Zw)
          },
          Hw = ww => {
            Ww = !0, Fw.stop(), (0, Lw.p)(ww, performance.now() - hw, Pw ? .004 : 0)
          },
          qw = ww => {
            nw = (0, jw.m)(Fw, (Pw => {
              if (Aw.current() || Dw.d.get("isAppSkipped")) return Pw(), void(Zw = setTimeout((() => {
                qw(ww)
              }), ew));
              ww(Pw)
            }))
          },
          Mw = () => {
            qw((ww => {
              if ((0, pw.n)("emote wheel highlight")) return ww(), void Hw("its highlight drawn in the join's waits");
              const Fw = (0, ow.i)(aw.current);
              if (Fw < 0) return ww(), void Hw("with no emote to highlight");
              const Dw = () => {
                sw.current = null, gw(null), Ew(!1)
              };
              sw.current = () => {
                dw(), Dw(), Mw()
              }, Ew(Pw), gw(Fw);
              const uw = (0, pw.r)("emote wheel highlight");
              lw = (0, jw.e)((() => {
                Zw = setTimeout((() => {
                  Dw(), (0, Lw.r)(Uw, aw.current), Pw && uw(), ww(), Hw("with its highlight")
                }), tw)
              }))
            }))
          };
        return qw((ww => {
          Kw(!0), Ew(Pw);
          const Fw = (0, pw.r)("emote wheel closed");
          lw = (0, jw.e)((() => {
            Ew(!1), (0, Lw.r)(Uw, aw.current), Pw && Fw(), ww(), (0, pw.n)("emote wheel highlight") ? Hw("its highlight drawn in the join's waits") : (0, jw.g)((0, ow.e)(aw.current), jw.d).then((() => {
              Ww || Mw()
            }))
          }))
        })), () => {
          Ww = !0, dw(), Fw.stop(), sw.current = null
        }
      }), []), {
        keptInPlace: Uw,
        closedDrawing: hw,
        closedHighlightSlotIdx: Zw,
        faceKey: Ww,
        noteOpen: Hw,
        noteClose: dw
      }
    }
  },
  12230: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(76),
      Dw = Uw(12130),
      uw = Uw(4325);

    function jw() {
      const ww = (0, uw.n)("shopInfo"),
        [, Pw] = (0, Fw.useState)((() => (0, Dw.d)(ww)));
      return (0, uw.j)("shopInfo", (ww => {
        Pw((0, Dw.d)(ww))
      })), !(0, Dw.d)(ww)
    }
  },
  12097: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      g: () => jw,
      i: () => pw,
      l: () => Dw
    });
    var Fw = Uw(12105);
    const Dw = ww => {
        const Pw = [];
        ww.holdingGun && Pw.push({
          kind: "reload"
        }), ww.touchscreenActionButton && Pw.push({
          kind: "touchButton",
          label: ww.touchscreenActionButton
        });
        for (const uw of null !== (Uw = null === (Dw = ww.customButtons) || void 0 === Dw ? void 0 : Dw.filter(Fw.h)) && void 0 !== Uw ? Uw : []) {
          var Uw, Dw;
          Pw.push({
            kind: "customButton",
            id: uw.id,
            icon: uw.icon,
            description: uw.description
          })
        }
        return Pw
      },
      uw = ww => ww.length >= 2,
      jw = ww => "specialAction" !== ww.kind,
      pw = (ww, Pw) => {
        if (null === ww || null === Pw) return ww === Pw;
        if (ww.kind !== Pw.kind) return !1;
        switch (ww.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ww.action === Pw.action;
          case "customButton":
            return ww.id === Pw.id && ww.icon === Pw.icon;
          case "touchButton":
            return ww.label === Pw.label
        }
      }
  },
  12093: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => Qw,
      h: () => tw,
      j: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(25),
      uw = Uw(1938),
      jw = Uw(12097),
      pw = Uw(12111);
    let ow = null;
    const Lw = () => ow,
      Kw = ww => {
        (0, jw.i)(ow, ww) || (ow = ww, Dw.l.Kt(pw.h, ow))
      },
      tw = () => {
        const [ww, Pw] = (0, Fw.useState)(Lw);
        return (0, uw.i)(pw.h, Pw), ww
      };
    let ew = !1;
    const Qw = ww => {
        ww !== ew && (ew = ww, Dw.l.Kt(pw.k, ww))
      },
      hw = () => {
        const [ww, Pw] = (0, Fw.useState)(ew);
        return (0, uw.i)(pw.k, Pw), ww
      }
  },
  12111: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Fw,
      k: () => Dw,
      o: () => pw,
      r: () => ow,
      s: () => Lw,
      t: () => jw
    });
    const Fw = "controllerActionHintChanged",
      Dw = "controllerActionWheelHintChanged",
      uw = "controllerOpenChat",
      jw = "controllerSneakToggledChanged",
      pw = "controllerAttackLatchedChanged",
      ow = "controllerDropStackHoldChanged",
      Lw = "controllerPickBlockHintChanged"
  },
  12035: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      h: () => uw,
      j: () => ow,
      m: () => pw
    });
    var Fw = Uw(1938),
      Dw = Uw(1885);
    const uw = "controllerInventoryCursorChanged",
      jw = {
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
      pw = () => {
        var ww, Pw;
        return (0, Fw.m)(uw, null !== (ww = null === (Pw = (0, Dw.h)()) || void 0 === Pw ? void 0 : Pw.getInventoryCursorState()) && void 0 !== ww ? ww : jw)
      },
      ow = () => {
        var ww, Pw;
        return null !== (ww = null === (Pw = (0, Dw.h)()) || void 0 === Pw ? void 0 : Pw.isPadSteppingSlots()) && void 0 !== ww && ww
      }
  },
  12026: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ew,
      g: () => pw,
      j: () => ow,
      m: () => jw,
      q: () => uw,
      s: () => Kw,
      u: () => tw
    });
    let Fw = null;
    const Dw = new Set,
      uw = ww => (Fw = ww, () => {
        if (Fw === ww) {
          Fw = null;
          for (const ww of Dw) ww()
        }
      }),
      jw = ww => (Dw.add(ww), () => {
        Dw.delete(ww)
      }),
      pw = () => Fw,
      ow = () => null !== Fw;
    let Lw = null;
    const Kw = ww => {
        Lw = ww
      },
      tw = () => {
        const ww = Lw;
        return Lw = null, ww
      },
      ew = (ww, Pw) => {
        var Uw, Fw;
        return null !== (Uw = null !== (Fw = ww.find((ww => ww.element === Pw))) && void 0 !== Fw ? Fw : ww.find((ww => ww.element.contains(Pw)))) && void 0 !== Uw ? Uw : null
      }
  },
  12042: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => uw,
      f: () => jw
    });
    var Fw = Uw(76);
    const Dw = new WeakMap,
      uw = ww => {
        var Pw, Uw;
        return null !== (Pw = null === (Uw = Dw.get(ww)) || void 0 === Uw ? void 0 : Uw.current) && void 0 !== Pw ? Pw : null
      },
      jw = (ww, Pw) => {
        const Uw = (0, Fw.useRef)(Pw);
        Uw.current = Pw;
        const uw = (0, Fw.useRef)(null);
        (0, Fw.useEffect)((() => {
          const Pw = ww.current,
            Fw = uw.current;
          Pw !== Fw && (Fw && Dw.get(Fw) === Uw && Dw.delete(Fw), uw.current = Pw, Pw && Dw.set(Pw, Uw))
        })), (0, Fw.useEffect)((() => () => {
          const ww = uw.current;
          ww && Dw.get(ww) === Uw && Dw.delete(ww), uw.current = null
        }), [])
      }
  },
  12218: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => ow,
      f: () => pw
    });
    Uw(25);
    var Fw = Uw(2621),
      Dw = Uw(1885),
      uw = Uw(1869);
    const jw = ww => {
        var Pw, Uw;
        return (0, uw.j)() && null !== (Pw = null === (Uw = (0, Dw.h)()) || void 0 === Uw ? void 0 : Uw.getGlyphForNoaAction(ww)) && void 0 !== Pw ? Pw : null
      },
      pw = "controllerGlyph:",
      ow = ww => ww.startsWith(pw);
    uw.e, Fw.e, Fw.c
  },
  11534: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      d: () => ow,
      e: () => uw
    });
    const Fw = (ww, Pw) => {
        var Uw, Fw;
        return null !== (Uw = ww && (null === (Fw = Object.getOwnPropertyDescriptor(ww, Pw)) || void 0 === Fw ? void 0 : Fw.get)) && void 0 !== Uw ? Uw : null
      },
      Dw = ww => {
        const Pw = ww.vendorName;
        return "string" === typeof Pw ? Pw : void 0
      },
      uw = ww => {
        const Pw = ww;
        return {
          index: Pw.index,
          id: Pw.id,
          connected: Pw.connected,
          mapping: Pw.mapping,
          buttons: Array.from(Pw.buttons, (ww => ({
            pressed: ww.pressed,
            value: ww.value
          }))),
          axes: Array.from(Pw.axes),
          vendorName: Dw(ww)
        }
      },
      jw = ((ww, Pw) => {
        const Uw = Fw(ww, "index"),
          uw = Fw(ww, "id"),
          jw = Fw(ww, "connected"),
          pw = Fw(ww, "mapping"),
          ow = Fw(ww, "buttons"),
          Lw = Fw(ww, "axes"),
          Kw = Fw(Pw, "pressed"),
          tw = Fw(Pw, "value");
        return Uw && uw && jw && pw && ow && Lw && Kw && tw ? ww => {
          const Pw = ow.call(ww),
            Fw = Lw.call(ww),
            ew = {
              index: Number(Uw.call(ww)),
              id: String(uw.call(ww)),
              connected: !0 === jw.call(ww),
              mapping: String(pw.call(ww)),
              buttons: [],
              axes: [],
              vendorName: Dw(ww)
            };
          for (let Uw = 0; Uw < Pw.length; Uw++) ew.buttons.push({
            pressed: !0 === Kw.call(Pw[Uw]),
            value: Number(tw.call(Pw[Uw]))
          });
          for (let Uw = 0; Uw < Fw.length; Uw++) ew.axes.push(Number(Fw[Uw]));
          return ew
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      pw = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads,
      ow = () => pw ? pw.call(navigator) : []
  },
  11525: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw,
      e: () => Fw,
      f: () => uw,
      h: () => Dw
    });
    const Fw = {
        min: .1,
        max: .3
      },
      Dw = 1e3,
      uw = 100;
    class jw {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ww, Pw) {
        const Uw = null === this.lastMs ? 0 : Math.min(Math.max(0, Pw - this.lastMs), uw);
        this.lastMs = Pw;
        const jw = Math.hypot(ww.x, ww.y);
        if (jw >= Fw.max) return this.anchor = null, void(this.returning = !0);
        jw >= Fw.min || (this.returning = !1);
        const pw = this.anchor;
        if (!pw || Math.hypot(ww.x - pw.x, ww.y - pw.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ww.x,
          y: ww.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += Uw, this.steadyMs < Dw) return;
        const ow = Math.max(jw, Math.hypot(pw.x, pw.y));
        ow < Fw.min ? this.deadzone = 0 : this.returning && (this.deadzone = ow + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ww) {
        return Math.hypot(ww.x, ww.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ww
      }
    }
  },
  11539: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    const Fw = ww => ({
        pressed: ww,
        value: ww ? 1 : 0
      }),
      Dw = ww => {
        const Pw = Pw => {
            var Uw;
            return null !== (Uw = ww.buttons[Pw]) && void 0 !== Uw ? Uw : Fw(!1)
          },
          Uw = Pw => {
            var Uw;
            return null !== (Uw = ww.axes[Pw]) && void 0 !== Uw ? Uw : 0
          },
          Dw = ww.axes.length > 9,
          uw = Dw ? (ww => {
            const Pw = 0 !== ww;
            return {
              up: Pw && (ww >= -1 && ww < -.7 || ww >= .95 && ww <= 1),
              right: Pw && ww >= -.75 && ww < -.1,
              down: Pw && ww >= -.2 && ww < .45,
              left: Pw && ww >= .4 && ww <= 1
            }
          })(Uw(9)) : {
            up: Uw(5) < -.5,
            down: Uw(5) > .5,
            left: Uw(4) < -.5,
            right: Uw(4) > .5
          };
        return {
          ...ww,
          mapping: "standard",
          buttons: [Pw(1), Pw(2), Pw(0), Pw(3), Pw(4), Pw(5), Pw(6), Pw(7), Pw(8), Pw(9), Pw(10), Pw(11), Fw(uw.up), Fw(uw.down), Fw(uw.left), Fw(uw.right), Pw(12)],
          axes: [Uw(0), Uw(1), Uw(2), Uw(Dw ? 5 : 3)]
        }
      }
  },
  12061: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => uw,
      h: () => Dw
    });
    let Fw = null;
    const Dw = function(ww) {
        const Pw = {
          cycle: ww,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Fw = Pw, () => {
          Fw === Pw && (Fw = null)
        }
      },
      uw = () => {
        var ww;
        return null !== (ww = Fw) && void 0 !== ww && ww.canCycle() ? Fw.cycle : null
      }
  },
  12177: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw,
      g: () => jw,
      j: () => uw,
      l: () => Fw,
      p: () => pw,
      s: () => Lw,
      v: () => Kw
    });
    const Fw = "controllerActionWheelOpen",
      Dw = "controllerActionWheelAim",
      uw = "controllerActionWheelCommit",
      jw = "controllerActionWheelClose",
      pw = "controllerActionWheelPick";
    let ow = !1;
    const Lw = () => ow,
      Kw = ww => {
        ow = ww
      }
  },
  12171: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => uw,
      i: () => Dw
    });
    let Fw = 0;
    const Dw = () => {
        Fw++
      },
      uw = () => Fw
  },
  12055: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => Dw,
      f: () => jw,
      h: () => uw,
      l: () => Fw,
      o: () => Lw
    });
    const Fw = "controllerQuickChatWheelOpen",
      Dw = "controllerQuickChatWheelAim",
      uw = "controllerQuickChatWheelCommit",
      jw = "controllerQuickChatWheelClose";
    let pw = !1;
    const ow = () => pw,
      Lw = ww => {
        pw = ww
      }
  },
  12195: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => Ww,
      D: () => nw,
      H: () => hw,
      J: () => fw,
      N: () => Qw,
      e: () => Zw,
      h: () => Ew,
      l: () => sw,
      o: () => iw,
      p: () => gw,
      r: () => zw,
      u: () => Sw,
      x: () => dw
    });
    var Fw = Uw(25),
      Dw = Uw(12199),
      uw = Uw(12205),
      jw = Uw(1691);
    const pw = 40;
    let ow = !1,
      Lw = null,
      Kw = null,
      tw = 0;

    function ew() {
      let ww = 0;
      return Pw => {
        ww >= pw || (ww++, (0, jw.i)("frame", `${Pw} at ${(0,uw.b)(performance.now())} ms${ww===pw?" (last of these lines)":""}`))
      }
    }

    function Qw() {
      if (tw = 0, ow) return;
      ow = !0, document.hidden && (Lw = performance.now()), document.addEventListener("visibilitychange", (() => {
        document.hidden ? (Lw = performance.now(), Kw = null) : Kw = performance.now()
      }));
      const ww = ew();
      Fw.l.subscribe("cameraZoomSet", (Pw => {
        0 === tw && Pw > 0 ? ww(`zoom left first person (to ${Pw.toFixed(1)})`) : tw > 0 && 0 === Pw && ww("zoom back to first person"), tw = Pw
      }));
      const Pw = ew(),
        Uw = {
          requestEmoteWheelHoldOpen: "held key",
          requestToggleEmoteWheel: "toggle",
          requestEmoteWheelPadOpen: "pad",
          requestEmoteRepeatLast: "pad tap, or the last emote"
        };
      for (const [Dw, uw] of Object.entries(Uw)) Fw.l.subscribe(Dw, (() => {
        Pw(`emote wheel asked for (${uw})`)
      }))
    }

    function hw(ww, Pw, Uw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `${ww} prewarm ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
    }

    function Ew(ww, Pw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `chat effect prewarm scope ${ww}, worn in the room: [${Pw.join(", ")}], at ${(0,uw.b)(performance.now())} ms`)
    }

    function Zw(ww, Pw, Uw) {
      if ((0, jw.l)("frame")) {
        const Fw = "menu" === Uw ? "for the menu's tiles" : "for a player present";
        (0, jw.i)("frame", `chat effect prewarm drew ${ww} ${Fw} after ${Math.round(Pw)} ms, at ${(0,uw.b)(performance.now())} ms`)
      }
    }

    function gw(ww, Pw, Uw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `emote wheel drawn closed (opacity ${Uw}) ${ww} after ${Math.round(Pw)} ms, at ${(0,uw.b)(performance.now())} ms`)
    }

    function Ww(ww, Pw, Uw) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `join wait prewarm ${ww} ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
    }

    function nw(ww) {
      (0, jw.l)("frame") && (0, jw.i)("frame", `join wait prewarm off (${ww}), at ${(0,uw.b)(performance.now())} ms`)
    }

    function sw() {
      (0, jw.l)("frame") && (0, jw.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,uw.b)(performance.now())} ms`)
    }
    const aw = 1e3,
      Aw = 5e3,
      lw = {
        watching: !1,
        longestMs: 0,
        frames: 0
      };

    function dw(ww) {
      var Pw;
      lw.watching && (lw.frames++, lw.longestMs = Math.max(lw.longestMs, ww), null !== (Pw = Mw) && void 0 !== Pw && Pw.tailOver && Yw())
    }
    let Hw = "unknown",
      qw = null,
      Mw = null,
      mw = 0;

    function fw(ww) {
      Hw = ww
    }

    function Bw(ww) {
      return ww.join(",")
    }

    function zw(ww, Pw) {
      qw = {
        atMs: performance.now(),
        by: ww,
        slots: Bw(Pw)
      }
    }

    function Yw() {
      var ww;
      const Pw = Mw;
      if (null === Pw) return;
      Mw = null, null !== Pw.timer && clearTimeout(Pw.timer);
      const {
        longestMs: Uw,
        frames: Fw
      } = lw;
      lw.watching = !1;
      const Dw = performance.now(),
        ow = null !== (ww = Pw.closedMs) && void 0 !== ww ? ww : Dw,
        Lw = `to ${Math.round(Dw-ow)} ms after its close ${Math.round(ow-Pw.openedMs)} ms in`,
        Kw = 0 === Fw ? "no drawn frames counted" : `longest frame ${(0,uw.b)(Uw)} ms of ${Fw}`;
      mw++, (0, jw.i)("frame", `${Pw.text}; ${Kw} ${Lw}${mw===pw?" (last of these lines)":""}`)
    }

    function Sw(ww, Pw, Uw) {
      if (null !== Mw && null === Mw.closedMs) return;
      if (Yw(), !(0, jw.l)("frame") || mw >= pw) return;
      const Fw = performance.now(),
        ow = (0, Dw.c)(),
        tw = [`emote wheel opened (${ww}) at ${(0,uw.b)(Fw)} ms`];
      null === qw ? tw.push("never drawn before", null === ow ? "no render loss" : "a render loss before") : tw.push(`last drawn ${Math.round(Fw-qw.atMs)} ms before (${qw.by})`, qw.slots === Bw(Pw) ? "slots same" : "slots changed", null !== ow && ow >= qw.atMs ? "a render loss since" : "no render loss since"), tw.push(Uw ? "face drawn afresh" : "face same", function(ww) {
        return null === Lw ? "page not hidden since the frame topic started" : null === Kw ? `page hidden ${Math.round(ww-Lw)} ms before, not shown since` : `page last hidden ${Math.round(ww-Lw)} ms before (for ${Math.round(Kw-Lw)} ms)`
      }(Fw), `backend ${Hw}`), Mw = {
        openedMs: Fw,
        closedMs: null,
        tailOver: !1,
        text: tw.join(", "),
        timer: null
      }, lw.longestMs = 0, lw.frames = 0, lw.watching = !0
    }

    function iw(ww) {
      zw("open", ww);
      const Pw = Mw;
      null !== Pw && null === Pw.closedMs && (Pw.closedMs = performance.now(), Pw.timer = setTimeout((() => {
        Pw.tailOver = !0, Pw.timer = setTimeout(Yw, Aw)
      }), aw))
    }
  },
  12189: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => hw
    });
    var Fw = Uw(1632),
      Dw = Uw(2368),
      uw = Uw(11534),
      jw = Uw(1888),
      pw = Uw(11525),
      ow = Uw(1903),
      Lw = Uw(11539);
    const Kw = 2e3,
      tw = 300,
      ew = .25,
      Qw = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];

    function hw() {
      let ww = performance.now();
      const Pw = function(ww) {
          const Pw = new Map,
            Uw = (Uw, Fw, Dw) => {
              var uw;
              if ("standard" === Uw.mapping) return Uw.axes.slice(0, 4);
              if (!(0, jw.c)(Uw, ww)) return [];
              const ow = `${Fw}:${Uw.id}`,
                Lw = null !== (uw = Pw.get(ow)) && void 0 !== uw ? uw : {
                  sinceMs: [null, null, null, null],
                  counts: [!1, !1, !1, !1]
                };
              return Pw.set(ow, Lw), Uw.axes.slice(0, 4).map(((ww, Pw) => {
                if (!Lw.counts[Pw]) {
                  var Uw;
                  const Fw = Math.abs(ww) <= ew ? null !== (Uw = Lw.sinceMs[Pw]) && void 0 !== Uw ? Uw : Dw : null;
                  Lw.sinceMs[Pw] = Fw, Lw.counts[Pw] = null !== Fw && Dw - Fw >= pw.h
                }
                return Lw.counts[Pw] ? ww : 0
              }))
            };
          return () => function(ww) {
            let Pw = [];
            try {
              Pw = "function" === typeof navigator.getGamepads ? navigator.getGamepads() : []
            } catch {
              return !1
            }
            const Uw = performance.now();
            for (const [Fw, Dw] of Array.from(Pw).entries()) {
              if (!Dw) continue;
              const Pw = (0, uw.e)(Dw),
                jw = (0, ow.h)(Pw) ? (0, Lw.d)(Pw) : Pw,
                pw = ww(jw, Fw, Uw);
              if (jw.buttons.some((ww => ww.pressed)) || pw.some((ww => Math.abs(ww) > ew))) return !0
            }
            return !1
          }(Uw)
        }((0, jw.g)()),
        Uw = new Set,
        hw = new Set,
        Ew = Pw => {
          ww = performance.now(), Pw instanceof KeyboardEvent ? "keyup" === Pw.type ? ("Meta" === Pw.key && Uw.clear(), Uw.delete(Pw.code)) : Pw.metaKey || Uw.add(Pw.code) : "pointerdown" === Pw.type ? hw.add(Pw.pointerId) : "pointerup" !== Pw.type && "pointercancel" !== Pw.type || hw.delete(Pw.pointerId)
        },
        Zw = () => {
          Uw.clear(), hw.clear()
        };
      for (const Fw of Qw) window.addEventListener(Fw, Ew, {
        capture: !0,
        passive: !0
      });
      return window.addEventListener("blur", Zw), {
        pollMsUntilIdle: () => {
          const uw = performance.now();
          return (Uw.size > 0 || hw.size > 0 || "visible" !== document.visibilityState || (0, Dw.e)(document.activeElement) || Pw()) && (ww = uw), Math.max(0, ww + ((0, Fw.l)() ? tw : Kw) - uw)
        },
        stop: () => {
          for (const ww of Qw) window.removeEventListener(ww, Ew, {
            capture: !0
          });
          window.removeEventListener("blur", Zw)
        }
      }
    }
  },
  12130: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw
    });
    var Fw = Uw(12138),
      Dw = Uw(797),
      uw = Uw(868);

    function jw(ww) {
      var Pw, Uw;
      if ((0, Dw.C)(ww)) return !0;
      const jw = null !== (Pw = null === (Uw = uw.siteUsedData[uw.siteUsed]) || void 0 === Uw ? void 0 : Uw.adConfig.showRewardedAds) && void 0 !== Pw && Pw;
      for (const Dw in ww) {
        const Pw = ww[Dw];
        if (null !== Pw && void 0 !== Pw && Pw.items)
          for (const ww in Pw.items)
            if ((0, Fw.i)(Pw.items[ww], jw)) return !1
      }
      return !0
    }
  },
  12212: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);