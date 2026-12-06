export const id = 37;
export const ids = [37];
export const modules = {
  10982: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => bs,
      h: () => Gs,
      k: () => as
    });
    var ks = ts(49),
      os = ts(5982),
      Es = ts(1343),
      Ps = ts(1762),
      Os = ts(14),
      zs = ts(5345),
      hs = ts(3516),
      ps = ts(727),
      xs = ts(4059),
      Ds = ts(2347),
      qs = ts(2418),
      fs = ts(1428),
      Hs = ts(12),
      Ts = ts(1974),
      Ms = ts(1325),
      ws = ts.n(Ms),
      Xs = ts(10985),
      As = ts(10988),
      Ss = ts(10996),
      us = ts(10897),
      ns = ts(11001),
      vs = ts(4434),
      ls = (ts(11004), ts(1516));
    let Vs = null;

    function Gs() {
      return null !== Vs
    }

    function as() {
      return "pad" === Vs
    }

    function Fs() {
      return "inGame" === Hs.c.get("gameState") && !(0, Ts.p)()
    }

    function Bs(ss) {
      return (0, As.v)(ss, ps.p, As.g, As.j, As.m)
    }
    const bs = (0, ks.memo)((function() {
      const {
        t: ss
      } = (0, fs.F)(), {
        userContext: Cs
      } = (0, Es.b)(), [ts, Hs] = (0, ks.useState)(null), [Ms, Gs] = (0, ks.useState)(null), as = (0, ks.useRef)(null), bs = (0, ks.useCallback)((ss => {
        as.current = ss, Gs(ss)
      }), []), cs = (0, ks.useRef)(0), Ks = (0, ks.useRef)(null), Rs = (0, ks.useRef)({
        x: 0,
        y: 0
      }), [Ls, gs] = (0, ks.useState)(0), Us = (0, ks.useMemo)((() => function(ss) {
        const Cs = [];
        for (let ks = 0; ks < ps.p; ks++) {
          var ts;
          Cs.push(null !== (ts = ss[ks]) && void 0 !== ts ? ts : null)
        }
        return Cs
      }((0, xs.m)(Cs.getPlayerCosmetics().emote))), [Cs, Ls]);
      (0, qs.c)("cosmeticsUpdated", (ss => {
        ss.some((ss => ss.local && "emote" === ss.sk)) && gs((ss => ss + 1))
      }));
      const ys = (0, ks.useRef)(!1),
        Ws = (0, ks.useCallback)((function(ss) {
          let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          "pad" === ss && (0, Ss.g)(), ys.current = Cs, Rs.current = {
            x: 0,
            y: 0
          }, bs(null), Hs(ss)
        }), [bs]),
        is = (0, ks.useCallback)((() => {
          Hs(null), bs(null), Rs.current = {
            x: 0,
            y: 0
          }
        }), [bs]),
        rs = (0, ks.useCallback)((ss => {
          if (Date.now() < cs.current) return;
          const Cs = (0, hs.j)(ss),
            ts = !!Cs.holdUntilMove,
            ks = ts ? 600 : Math.ceil(1e3 * Cs.animation.animation_length / hs.d) + 200;
          cs.current = Date.now() + ks, Ks.current = ss, Ds.gameBridge.send("playEmote", ss), Ds.gameBridge.send("applyTemporaryThirdPerson", ts ? {} : {
            durationMs: ks
          })
        }), []);
      (0, Ps.e)("requestToggleEmoteWheel", (() => {
        null === ts ? Fs() && Ws("click") : is()
      })), (0, Ps.e)("requestEmoteWheelHoldOpen", (() => {
        null === ts && Fs() && Ws((0, Xs.c)() ? "hold" : "click")
      })), (0, Ps.e)("requestEmoteWheelPadOpen", (ss => {
        null !== ts || !Fs() || (0, us.e)() || (0, ns.o)() || Ws("pad", ss)
      })), (0, Ps.e)("requestEmoteRepeatLast", (() => {
        if (null !== ts || !Fs() || (0, us.e)() || (0, ns.o)()) return;
        const ss = Ks.current;
        null !== ss && Us.includes(ss) ? rs(ss) : Ws("pad", !0)
      }));
      const Zs = () => {
        const ss = as.current,
          Cs = null !== ss ? Us[ss] : null;
        null !== Cs && "pad" === ts && Date.now() < cs.current || (is(), null !== Cs && rs(Cs))
      };
      (0, Ps.e)("emoteWheelPadAim", (ss => {
        if ("pad" !== ts) return;
        const Cs = (0, As.D)(ss, ps.p, as.current);
        bs(null !== Cs && null !== Us[Cs] ? Cs : null)
      })), (0, Ps.e)("requestEmoteWheelPadCommit", (ss => {
        "pad" !== ts || ss && ys.current || Zs()
      })), (0, Ps.e)("appManagerUpdated|activeInputDevice", (ss => {
        null !== ts && "pad" === ts !== ("gamepad" === ss) && is()
      })), (0, ks.useLayoutEffect)((() => (Vs = ts, (0, zs.o)("emoteWheel", "pad" === ts), Os.j.vx(zs.l), () => {
        Vs = null, (0, zs.o)("emoteWheel", !1), Os.j.vx(zs.l)
      })), [ts]), (0, Ps.e)("requestEmoteWheelHoldRelease", (() => {
        "hold" === ts && Zs()
      })), (0, Ps.e)("requestEmoteWheelClose", (() => {
        null !== ts && is()
      })), (0, Ps.e)("appManagerUpdated|gameState", (ss => {
        "inGame" !== ss && is()
      }));
      const Qs = () => {
        (0, Ts.p)() && is()
      };
      if ((0, Ps.e)("appManagerUpdated|openEverythingMenuName", Qs), (0, Ps.e)("appManagerUpdated|openInGameMenuName", Qs), (0, Ps.e)("pointerLockUpdate", (ss => {
          ss || "hold" !== ts || is()
        })), (0, ks.useEffect)((() => {
          if (null === ts) return;
          const ss = ss => {
            "Escape" === ss.key && (ss.stopImmediatePropagation(), ss.preventDefault(), is())
          };
          return document.addEventListener("keydown", ss, !0), () => {
            document.removeEventListener("keydown", ss, !0)
          }
        }), [ts, is]), (0, os.e)(!0, "click" === ts, "EmoteWheelOverlay"), (0, ks.useEffect)((() => {
          if ("hold" === ts) return Ds.gameBridge.send("holdEmoteWheel", !0), () => {
            Ds.gameBridge.send("holdEmoteWheel", !1)
          }
        }), [ts]), (0, ks.useEffect)((() => {
          if ("hold" !== ts) return;
          const ss = parseFloat(window.getComputedStyle(document.documentElement).fontSize),
            Cs = As.r * ss,
            ks = As.q * ss,
            os = ss => {
              let ts = Rs.current.x + ss.movementX,
                os = Rs.current.y + ss.movementY;
              const Es = Math.hypot(ts, os);
              if (Es > Cs) {
                const ss = Cs / Es;
                ts *= ss, os *= ss
              }
              Rs.current = {
                x: ts,
                y: os
              }, bs(function(ss, Cs, ts, ks) {
                if (Math.hypot(ss, Cs) < ts) return null;
                const os = (0, As.x)(ss, Cs, ps.p);
                return null === ks[os] ? null : os
              }(ts, os, ks, Us))
            };
          return document.addEventListener("mousemove", os), () => {
            document.removeEventListener("mousemove", os)
          }
        }), [ts, Us, bs]), null === ts) return null;
      const Is = "hold" === ts || "pad" === ts,
        Ys = null !== Ms ? Us[Ms] : null,
        ds = null !== Ys ? (0, hs.j)(Ys).displayName : ss("emotes:pickEmote");
      return (0, ls.jsx)("div", {
        className: ws()("EmoteWheelOverlay", {
          EmoteWheelOverlayPad: "pad" === ts
        }),
        onMouseDown: ss => {
          ss.target === ss.currentTarget && is()
        },
        children: (0, ls.jsxs)("div", {
          className: "EmoteWheel",
          style: {
            width: 2 * As.r + "rem",
            height: 2 * As.r + "rem"
          },
          children: [(0, ls.jsxs)("svg", {
            className: "EmoteWheelSvg",
            viewBox: `0 0 ${As.p} ${As.p}`,
            children: [Us.map(((Cs, ts) => {
              const ks = null !== Cs,
                os = Is && ts === Ms;
              return (0, ls.jsx)("path", {
                d: Bs(ts),
                className: ws()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: os,
                  EmoteWheelWedgeDisabled: !ks
                }),
                onClick: ss => {
                  ss.stopPropagation(), null !== Cs && (ss => {
                    is(), rs(ss)
                  })(Cs)
                },
                "aria-label": null !== Cs ? (0, hs.j)(Cs).displayName : ss("emotes:emptySlot")
              }, ts)
            })), (0, ls.jsx)("circle", {
              className: "EmoteWheelOuterRing",
              cx: As.g,
              cy: As.g,
              r: As.m
            }), (0, ls.jsx)("circle", {
              className: "EmoteWheelInnerRing",
              cx: As.g,
              cy: As.g,
              r: As.j
            }), Is && null !== Ms && (0, ls.jsx)("path", {
              className: "EmoteWheelWedgeOutline",
              d: Bs(Ms)
            })]
          }), Us.map(((ss, Cs) => {
            const ts = null !== ss,
              ks = Is && Cs === Ms,
              os = (0, As.y)(Cs, ps.p),
              Es = As.c * Math.cos(os),
              Ps = As.c * Math.sin(os);
            return (0, ls.jsx)("div", {
              className: ws()("EmoteWheelSlotIcon", {
                EmoteWheelSlotIconHighlighted: ks,
                EmoteWheelSlotIconDisabled: !ts
              }),
              style: {
                left: `calc(50% + ${Es}rem)`,
                top: `calc(50% + ${Ps}rem)`,
                backgroundImage: ts ? `url(${(0,vs.h)("emote",ss)})` : void 0
              },
              "aria-hidden": !0
            }, Cs)
          })), (0, ls.jsx)("div", {
            className: "EmoteWheelHint SmallTextBold",
            children: ds
          })]
        })
      })
    }))
  },
  6876: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs,
      f: () => As,
      j: () => Hs,
      k: () => Xs
    });
    var ks = ts(49),
      os = ts(6885),
      Es = ts(5747),
      Ps = ts(1649),
      Os = ts(4910),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(1636),
      xs = ts(2083),
      Ds = ts(6905),
      qs = ts(1516);

    function fs(ss) {
      let {
        label: Cs,
        onClick: ts,
        checked: ks,
        circleInfoText: os,
        className: Os,
        disabled: zs,
        note: ps
      } = ss;
      return (0, qs.jsxs)("div", {
        "aria-disabled": zs || void 0,
        "data-pad-focusable": !0,
        className: hs()("SettingBox CheckboxContainer", {
          [Os]: Os,
          SettingBoxDisabled: zs
        }),
        onClick: () => {
          zs || ts(!ks)
        },
        children: [(0, qs.jsxs)("div", {
          className: "CheckboxInputAndText",
          children: [(0, qs.jsx)("label", {
            className: "CheckboxClickableLabel",
            children: (0, qs.jsx)(Es.d, {
              className: "SettingsCheckbox",
              checked: ks,
              disabled: zs,
              onChange: () => {}
            })
          }), (0, qs.jsxs)("div", {
            className: "CheckboxText",
            children: [Cs, os && (0, qs.jsx)("span", {
              onClick: ss => ss.stopPropagation(),
              children: (0, qs.jsx)(Ps.c, {
                className: "SettingsTextInputCircleInfo",
                hoverInfo: os
              })
            })]
          })]
        }), ps && (0, qs.jsx)("div", {
          className: "SettingNote",
          children: ps
        })]
      })
    }

    function Hs(ss) {
      let {
        name: Cs,
        onChange: ts,
        min: os,
        max: Es,
        step: Os,
        initValue: zs,
        circleInfoText: ps,
        format: xs,
        className: Ds,
        padStep: fs,
        disabled: Hs = !1,
        selectableMax: Ts,
        cappedNote: Ms,
        note: Xs,
        onChangeComplete: As,
        labelAction: Ss
      } = ss;
      const [us, ns] = (0, ks.useState)(zs), vs = (0, ks.useRef)(zs);
      (0, ks.useEffect)((() => {
        vs.current = zs, ns(zs)
      }), [zs]);
      const ls = void 0 !== Ts && Ts < Es,
        Vs = ls ? {
          "--slider-selectable": (Ts - os) / (Es - os)
        } : void 0,
        Gs = ls && Ms ? Ms : Xs,
        as = (0, qs.jsxs)("div", {
          className: "SliderText",
          children: [`${Cs}: ${xs?xs(us):us}`, ps && (0, qs.jsx)(Ps.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: ps
          })]
        });
      return (0, qs.jsxs)("div", {
        className: hs()("SettingBox SettingsSliderDiv", {
          [Ds]: Ds,
          SettingBoxDisabled: Hs,
          SliderCapped: ls
        }),
        style: Vs,
        children: [void 0 === Ss && as, void 0 !== Ss && (0, qs.jsxs)("div", {
          className: "SliderHeader",
          children: [as, Ss]
        }), (0, qs.jsx)("div", {
          className: "SliderDiv",
          children: (0, qs.jsx)(ws, {
            value: us,
            min: os,
            max: Es,
            step: Os,
            onChange: ss => {
              if (ls && ss >= Ts && us === Ts) return;
              const Cs = ls ? Math.min(ss, Ts) : ss;
              vs.current = Cs, ns(Cs), ts(Cs)
            },
            onChangeComplete: As && (() => {
              As(vs.current)
            }),
            format: xs,
            padStep: fs,
            disabled: Hs
          })
        }), Gs && (0, qs.jsx)("div", {
          className: "SettingNote",
          children: Gs
        })]
      })
    }
    const Ts = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);

    function Ms(ss) {
      var Cs;
      return (null !== (Cs = String(ss).split(".")[1]) && void 0 !== Cs ? Cs : "").length
    }

    function ws(ss) {
      let {
        value: Cs,
        min: ts,
        max: Es,
        step: Ps,
        onChange: Os,
        orientation: zs,
        reverse: hs,
        setIsChanging: ps,
        tooltip: xs,
        labels: fs,
        handleLabel: Hs,
        format: ws,
        onChangeStart: Xs,
        onChangeComplete: As,
        padStep: Ss,
        disabled: us = !1
      } = ss;
      const ns = (0, ks.useRef)(null),
        vs = (0, ks.useRef)(null);
      (0, ks.useLayoutEffect)((() => {
        var ss, Cs, ts;
        const ks = null !== (ss = null === (Cs = ns.current) || void 0 === Cs ? void 0 : Cs.querySelector(".rangeslider")) && void 0 !== ss ? ss : null;
        null === ks || void 0 === ks || ks.setAttribute("data-pad-slider", ""), null === ks || void 0 === ks || ks.setAttribute("data-pad-focusable", ""), null === ks || void 0 === ks || null === (ts = ks.querySelector(".rangeslider__handle")) || void 0 === ts || ts.setAttribute("data-pad-slider-handle", ""), vs.current = ks
      }), []), (0, ks.useLayoutEffect)((() => {
        var ss, Cs;
        us ? null === (ss = vs.current) || void 0 === ss || ss.setAttribute("aria-disabled", "true") : null === (Cs = vs.current) || void 0 === Cs || Cs.removeAttribute("aria-disabled")
      }), [us]);
      const ls = Math.max(Ms(Ps), Ms(ts)),
        Vs = ss => {
          if (ss >= Es) return Es;
          if (ss <= ts) return ts;
          const Cs = Number((Math.round((ss - ts) / Ps) * Ps + ts).toFixed(ls));
          return Math.min(Es, Math.max(ts, Cs))
        },
        Gs = (0, ks.useRef)(As);
      Gs.current = As, (0, ks.useEffect)((() => {
        const ss = ns.current;
        if (!ss) return;
        const Cs = ss => {
          var Cs;
          Ts.has(ss.key) && (null === (Cs = Gs.current) || void 0 === Cs || Cs.call(Gs))
        };
        return ss.addEventListener("keyup", Cs), () => {
          ss.removeEventListener("keyup", Cs)
        }
      }), []);
      const as = (0, ks.useRef)(null),
        Fs = (0, ks.useRef)((() => {}));
      Fs.current = () => {
        null === ps || void 0 === ps || ps(!1), null === As || void 0 === As || As()
      }, (0, ks.useLayoutEffect)((() => {
        const ss = as.current,
          Cs = ns.current;
        let ts = !1;
        const ks = () => {
            ss.state.active && ss.handleEnd()
          },
          os = ss => {
            ts = Array.from(ss.touches).some((ss => ss.target instanceof Node && Cs.contains(ss.target))), "touchcancel" !== ss.type || ts || ks()
          },
          Es = () => {
            ts || document.hasFocus() || ks()
          },
          Ps = ss => {
            ts || ss.buttons !== 1 << [0, 2, 1][ss.button] || ks()
          };
        return Cs.addEventListener("touchstart", os, !0), Cs.addEventListener("touchend", os, !0), Cs.addEventListener("touchcancel", os, !0), window.addEventListener("blur", Es), document.addEventListener("mousedown", Ps, !0), () => {
          Cs.removeEventListener("touchstart", os, !0), Cs.removeEventListener("touchend", os, !0), Cs.removeEventListener("touchcancel", os, !0), window.removeEventListener("blur", Es), document.removeEventListener("mousedown", Ps, !0), document.removeEventListener("mousemove", ss.handleDrag), document.removeEventListener("mouseup", ss.handleEnd), ss.state.active && Fs.current()
        }
      }), []);
      const Bs = (0, ks.useRef)(!1);
      return (0, Ds.h)(vs, {
        adjust: ss => {
          if (us) return;
          const ks = null !== Ss && void 0 !== Ss ? Ss : Math.max(Ps, Math.round((Es - ts) / 20 / Ps) * Ps),
            os = Vs(Cs + ss * ks * (hs ? -1 : 1));
          os !== Cs && (null === Xs || void 0 === Xs || Xs(), Os(os), null === As || void 0 === As || As())
        },
        setFraction: ss => {
          if (us) return;
          const ks = Vs(ts + (hs ? 1 - ss : ss) * (Es - ts));
          ks !== Cs && (Bs.current || (Bs.current = !0, null === Xs || void 0 === Xs || Xs()), Os(ks))
        },
        endDrag: () => {
          Bs.current && (Bs.current = !1, null === As || void 0 === As || As())
        }
      }), (0, qs.jsx)("div", {
        ref: ns,
        style: {
          display: "contents"
        },
        children: (0, qs.jsx)(os.e, {
          ref: as,
          value: Cs,
          min: ts,
          max: Es,
          step: Ps,
          onChange: (ss, Cs) => {
            if ("keydown" !== Cs.type) {
              if ("mousemove" === Cs.type && 0 === Cs.buttons) return void as.current.handleEnd();
              if (as.current.state.limit <= 0) return
            }
            Os(Vs(ss))
          },
          orientation: zs,
          reverse: hs,
          tooltip: xs,
          labels: fs,
          handleLabel: Hs,
          format: ws,
          onChangeStart: () => {
            null === Xs || void 0 === Xs || Xs(), null === ps || void 0 === ps || ps(!0)
          },
          onChangeComplete: () => {
            Fs.current()
          }
        })
      })
    }
    async function Xs() {
      const ss = ps.NotificationProvider.showPromptPopup({
        title: "settingsMenu:reloadPagePopupTitle",
        subtitle: "settingsMenu:reloadPagePopupSubtitle",
        confirmText: "settingsMenu:reloadPagePopupConfirm",
        confirmTooltip: "",
        cancelText: "general:cancel",
        cancelTooltip: ""
      });
      !0 === await ss.getResult() && (0, xs.reloadBloxd)()
    }

    function As(ss) {
      let {
        label: Cs,
        options: ts,
        value: ks,
        onChange: os,
        circleInfoText: Es
      } = ss;
      return (0, qs.jsxs)("div", {
        className: "SettingBox SegmentedSettingRow",
        children: [(0, qs.jsxs)("div", {
          className: "SliderText",
          children: [Cs, Es && (0, qs.jsx)(Ps.c, {
            className: "SettingsTextInputCircleInfo",
            hoverInfo: Es
          })]
        }), (0, qs.jsx)(Os.c, {
          ariaLabel: Cs,
          options: ts,
          value: ks,
          onChange: os
        })]
      })
    }
  },
  10930: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Es
    });
    var ks = ts(2324);
    const os = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
      Es = ss => "string" === typeof ss.icon && "" !== ss.icon && "string" === typeof ss.keycode && os.test(ss.keycode),
      Ps = ss => "Space" === ss ? "_" : ks.f[ss]
  },
  10985: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(12);

    function os() {
      return !ks.c.get("isTouchScreen") && null !== document.pointerLockElement
    }
  },
  10988: (ss, Cs, ts) => {
    ts.d(Cs, {
      D: () => qs,
      c: () => Es,
      g: () => Os,
      j: () => hs,
      m: () => zs,
      p: () => Ps,
      q: () => os,
      r: () => ks,
      v: () => fs,
      x: () => xs,
      y: () => ps,
      z: () => Ds
    });
    const ks = 14,
      os = 6,
      Es = (ks + os) / 2,
      Ps = 200,
      Os = Ps / 2,
      zs = Ps / 2 - 1,
      hs = os / ks * (Ps / 2),
      ps = (ss, Cs) => -Math.PI / 2 + 2 * ss * Math.PI / Cs,
      xs = (ss, Cs, ts) => {
        const ks = 2 * Math.PI / ts;
        return (Math.round((Math.atan2(Cs, ss) + Math.PI / 2) / ks) % ts + ts) % ts
      },
      Ds = .5,
      qs = (ss, Cs, ts) => Math.hypot(ss.x, ss.y) < Ds ? ts : xs(ss.x, ss.y, Cs),
      fs = (ss, Cs, ts, ks, os) => {
        const Es = Math.PI / Cs,
          Ps = ps(ss, Cs),
          Os = Ps - Es,
          zs = Ps + Es,
          hs = (ss, Cs) => `${ts+ss*Math.cos(Cs)} ${ts+ss*Math.sin(Cs)}`;
        return [`M ${hs(ks,Os)}`, `L ${hs(os,Os)}`, `A ${os} ${os} 0 0 1 ${hs(os,zs)}`, `L ${hs(ks,zs)}`, `A ${ks} ${ks} 0 0 0 ${hs(ks,Os)}`, "Z"].join(" ")
      }
  },
  11024: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(49),
      os = ts(10954),
      Es = ts(3846);

    function Ps() {
      const ss = (0, Es.i)("shopInfo"),
        [, Cs] = (0, ks.useState)((() => (0, os.d)(ss)));
      return (0, Es.f)("shopInfo", (ss => {
        Cs((0, os.d)(ss))
      })), !(0, os.d)(ss)
    }
  },
  10350: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => qs,
      D: () => fs,
      c: () => Ps,
      f: () => os,
      j: () => Es,
      l: () => Ds,
      p: () => xs,
      r: () => hs,
      v: () => Os,
      y: () => ks
    });
    const ks = ["menuConfirm", "menuBack", "menuTabPrevious", "menuTabNext", "menuPageUp", "menuPageDown", "menuSecondary", "menuToggleCursor"],
      os = [{
        group: "gameplay",
        actions: ["jump", "sneak", "sneakToggle", "zoom", "sprint", "attack", "use", "hotbarPrevious", "hotbarNext", "inventory", "actionButton", "perspective", "pickBlock", "drop", "emoteWheel", "chat", "pause", "leaderboard"]
      }, {
        group: "menu",
        actions: ks
      }, {
        group: "inventory",
        actions: ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryClose", "inventoryPanelPrevious", "inventoryPanelNext", "inventoryDrop", "inventoryHotbarSwap"]
      }, {
        group: "keyboard",
        actions: ["keyboardType", "keyboardBackspace", "keyboardSpace", "keyboardCaretLeft", "keyboardCaretRight", "keyboardShift", "keyboardSymbols", "keyboardSubmit", "keyboardClose", "keyboardChannel"]
      }],
      Es = {
        jump: "A",
        sneak: "B",
        sneakToggle: "RS",
        zoom: "RS",
        sprint: "LS",
        attack: "RT",
        use: "LT",
        hotbarPrevious: "LB",
        hotbarNext: "RB",
        inventory: "Y",
        actionButton: "X",
        perspective: "Up",
        pickBlock: "Up",
        drop: "Down",
        emoteWheel: "Left",
        chat: "Right",
        pause: "Menu",
        leaderboard: "View",
        menuConfirm: "A",
        menuBack: "B",
        menuTabPrevious: "LB",
        menuTabNext: "RB",
        menuPageUp: "LT",
        menuPageDown: "RT",
        menuSecondary: "X",
        menuToggleCursor: "LS",
        inventoryPrimary: "A",
        inventorySecondary: "X",
        inventoryQuickMove: "RS",
        inventoryClose: "B",
        inventoryPanelPrevious: "LB",
        inventoryPanelNext: "RB",
        inventoryDrop: "View",
        inventoryHotbarSwap: "LS",
        keyboardType: "A",
        keyboardBackspace: "X",
        keyboardSpace: "Y",
        keyboardCaretLeft: "LB",
        keyboardCaretRight: "RB",
        keyboardShift: "LT",
        keyboardSymbols: "RT",
        keyboardSubmit: "Menu",
        keyboardClose: "B",
        keyboardChannel: "View"
      },
      Ps = [
        ["pickBlock", "perspective"],
        ["zoom", "sneakToggle"]
      ],
      Os = ss => {
        var Cs;
        return null !== (Cs = Ps.find((Cs => Cs.includes(ss)))) && void 0 !== Cs ? Cs : [ss]
      },
      zs = Object.fromEntries(os.flatMap((ss => {
        let {
          group: Cs,
          actions: ts
        } = ss;
        return ts.map((ss => [ss, Cs]))
      }))),
      hs = ss => zs[ss],
      ps = {
        pause: ["menu"],
        leaderboard: ["menu"],
        inventory: ["menu"],
        menuPageUp: ["inventory"],
        menuPageDown: ["inventory"]
      },
      xs = ss => {
        var Cs;
        return [hs(ss), ...null !== (Cs = ps[ss]) && void 0 !== Cs ? Cs : []]
      },
      Ds = new Set(["menu", "inventory", "keyboard"]),
      qs = {
        jump: "jump",
        crouch: "sneak",
        sprint: "sprint",
        "primary-fire": "attack",
        "alt-fire": "use",
        SpecialAction1: "actionButton",
        SpecialAction2: "actionButton",
        ReloadGun: "actionButton",
        DropItem: "drop",
        SwapCameraZoom: "perspective",
        Zoom: "zoom",
        "mid-fire": "pickBlock",
        OpenInventory: "inventory",
        OpenSettings: "pause",
        OpenLobbyLeaderboard: "leaderboard",
        OpenShop: "leaderboard",
        OpenEmoteWheel: "emoteWheel"
      },
      fs = new Set(["forward", "backward", "left", "right"])
  },
  10342: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => vs,
      E: () => Xs,
      I: () => Vs,
      K: () => ps,
      O: () => ls,
      R: () => Fs,
      d: () => ws,
      g: () => Ss,
      j: () => Ds,
      l: () => qs,
      n: () => bs,
      r: () => as,
      u: () => Gs,
      w: () => As,
      y: () => Bs
    });
    var ks = ts(10350),
      os = ts(10353),
      Es = ts(10330),
      Ps = ts(10364);
    const Os = ss => {
        var Cs, ts;
        return null !== (Cs = null === (ts = ks.c.find((Cs => {
          let [ts] = Cs;
          return ts === ss
        }))) || void 0 === ts ? void 0 : ts[1]) && void 0 !== Cs ? Cs : ss
      },
      zs = (ss, Cs) => {
        var ts;
        const os = Os(Cs);
        return null !== (ts = ss[os]) && void 0 !== ts ? ts : ks.j[os]
      },
      hs = new Map([
        ["menuConfirm", "menuBack"],
        ["inventoryPrimary", "inventoryClose"],
        ["keyboardType", "keyboardClose"]
      ].flatMap((ss => {
        let [Cs, ts] = ss;
        return [
          [Cs, ts],
          [ts, Cs]
        ]
      }))),
      ps = (ss, Cs) => null !== ss && void 0 !== ss ? ss : "nintendo" === Cs,
      xs = ss => ps((0, os.m)().swapConfirmBack, (0, os.p)()) && hs.get(ss) || ss,
      Ds = ss => zs((0, os.m)().bindings, xs(ss)),
      qs = ss => ks.j[Os(xs(ss))],
      fs = Object.keys(ks.j),
      Hs = ss => "gameplay" === (0, ks.r)(ss) ? ["gameplay"] : (0, ks.p)(ss),
      Ts = (ss, Cs) => {
        const ts = Hs(Cs);
        return Hs(ss).some((ss => ts.includes(ss)))
      },
      Ms = (ss, Cs, ts) => {
        const os = zs(ss, Cs),
          Ps = new Set((0, ks.v)(Cs)),
          hs = [...Ps];
        for (let ks = hs.pop(); ks; ks = hs.pop())
          for (const Cs of fs) {
            const Es = zs(ss, Cs);
            Ps.has(Cs) || Es !== ts && Es !== os || !Ts(ks, Cs) || (Ps.add(Cs), hs.push(Cs))
          }
        const ps = {
          ...ss
        };
        for (const xs of Ps) {
          const Cs = zs(ss, xs) === os ? ts : os,
            Ps = (0, ks.p)(xs).some((ss => ks.l.has(ss)));
          if ((0, Es.B)(Cs) && Ps) return null;
          ps[Os(xs)] = Cs
        }
        for (const Es of Object.keys(ps)) ps[Es] === ks.j[Es] && delete ps[Es];
        return ps
      },
      ws = (ss, Cs) => null !== Ms((0, os.m)().bindings, xs(ss), Cs),
      Xs = (ss, Cs) => {
        if (Ds(ss) === Cs) return !0;
        const ts = Ms((0, os.m)().bindings, xs(ss), Cs);
        return !!ts && ((0, os.r)({
          bindings: ts
        }), !0)
      },
      As = (ss, Cs) => {
        const ts = (0, ks.v)(Cs);
        return fs.filter((Cs => Os(Cs) === Cs && !ts.includes(Cs) && zs(ss, xs(Cs)) !== Ds(Cs)))
      },
      Ss = ["southpaw", "triggersSwapped"],
      us = {
        southpaw: {
          sprint: "RS",
          sneakToggle: "LS"
        },
        triggersSwapped: {
          attack: "LT",
          use: "RT"
        }
      },
      ns = ss => Object.keys(us[ss]),
      vs = (ss, Cs) => "southpaw" === ss ? Cs.swapSticks : ns(ss).every((ts => zs(Cs.bindings, ts) === us[ss][ts])),
      ls = (ss, Cs) => {
        const ts = (0, os.m)();
        let Es = ts.bindings;
        for (const os of ns(ss)) {
          const ts = Cs ? us[ss][os] : ks.j[os];
          if (Es = Ms(Es, os, ts), !Es) return !1
        }
        return (0, os.r)({
          swapSticks: "southpaw" === ss ? Cs : ts.swapSticks,
          bindings: Es
        }), !0
      },
      Vs = () => {
        (0, os.r)({
          swapSticks: !1,
          bindings: {}
        })
      },
      Gs = () => (0, os.m)().swapSticks ? "RightStick" : "LeftStick",
      as = () => (0, os.m)().swapSticks ? "LeftStick" : "RightStick",
      Fs = ss => (0, os.m)().swapSticks && (0, Es.B)(ss),
      Bs = ss => Fs(ss) ? Gs() : as(),
      bs = ss => {
        if (ks.D.has(ss)) return Gs();
        const Cs = ks.B[ss];
        return Cs && ("leaderboard" !== Cs || (0, Ps.c)(ss, (0, Ps.b)())) ? Ds(Cs) : null
      }
  },
  10320: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      ControllerCategory: () => lO,
      ControllerGlyph: () => Go,
      ControllerRoot: () => vP,
      PadLobbyShortcuts: () => rP,
      PadSneakChip: () => bP,
      PadTooltip: () => KP,
      attachPressToContinue: () => NP,
      getBoundButton: () => ps.j,
      getControllerSettings: () => Ds.m,
      getGlyphForNoaAction: () => ps.n,
      getInventoryCursorState: () => GO,
      getMenuShortcutButton: () => Yt,
      getPadGlyphIconName: () => aP,
      getPadGlyphIconUrl: () => FP,
      getPadRepeatTiming: () => Hs.d,
      handOverPadFocus: () => FO,
      hasActivePad: () => VO,
      isPadSteppingSlots: () => aO
    });
    const ks = JSON.parse('{"controller":{"inventoryTake":"Take","inventoryTakeHalf":"Take half","inventoryPlace":"Place","inventoryPlaceOne":"Place one","inventoryQuickMove":"Quick move","inventoryToHotbar":"To hotbar","inventoryPutBack":"Put back","inventoryHotbarSwap":"Swap with hotbar","inventorySwapHere":"Swap here","inventoryCancel":"Cancel","inventoryClose":"Close","inventoryDrop":"Drop (hold: stack)","inventorySelect":"Select","inventoryCraft":"Craft (hold to repeat)","inventoryCraftAll":"Craft all","inventoryChooseRecipe":"Choose","inventoryBackToRecipes":"Back to recipes","inventoryType":"Type","inventoryPanels":"Switch panel","inventoryCategory":"Category","inventoryPage":"Page","disconnected":"Controller disconnected","gameplayReload":"Reload","gameplayActionWheelHint":"(hold for more)","gameplaySneaking":"Sneaking","gameplayLoadFailedTitle":"Controller unavailable","gameplayLoadFailedSubtitle":"Reload the page to play with your controller.","gameplayDropStack":"Keep holding to drop the stack","gameplayAttackLatched":"Attacking","gameplayPickBlock":"Pick block","padButtonView":"View","padButtonMenu":"Menu","padButtonHome":"Home","padButtonCreate":"Create","padButtonOptions":"Options","padButtonDpadUp":"D-pad \u2191","padButtonDpadDown":"D-pad \u2193","padButtonDpadLeft":"D-pad \u2190","padButtonDpadRight":"D-pad \u2192","padButtonLeftStick":"L Stick","padButtonRightStick":"R Stick","settingsLook":"Look","settingsLookSensitivityX":"Look sensitivity (horizontal)","settingsLookSensitivityY":"Look sensitivity (vertical)","settingsAimLookSensitivity":"Look sensitivity while aiming (use held)","settingsInvertLookX":"Invert horizontal look","settingsInvertLookY":"Invert vertical look","settingsLookCurve":"Look curve","settingsLookCurveHint":"Steep gives finer aim near the centre, Linear turns at an even rate, and Boost turns faster when you hold the stick all the way.","settingsCurveExponential":"Steep","settingsCurveLinear":"Linear","settingsCurveBoost":"Boost","settingsLookDeadzone":"Look deadzone","settingsGyro":"Gyro aiming","settingsGyroToggle":"Aim by moving the controller","settingsGyroToggleInfo":"Turn and tilt the controller to aim, on top of the right stick.","settingsGyroTogglePhone":"Aim by moving your phone or tablet","settingsGyroToggleInfoPhone":"Turn and tilt your phone or tablet to aim, on top of the right stick.","settingsGyroUnsupported":"Gyro aiming needs Chrome or Edge.","settingsGyroBlocked":"Gyro aiming isn\'t available on this site.","settingsGyroPhoneNeedsController":"Connect a controller to aim by moving your phone or tablet.","settingsGyroSteamHint":"If Steam already turns your gyro into mouse movement, leave this off.","settingsGyroConnect":"Connect motion controller","settingsGyroConnectHint":"Works with DualSense, DualShock 4 and Switch controllers.","settingsGyroConnectNeedsClick":"Click Connect with your mouse: the browser asks before sharing a controller.","settingsGyroOpenFailed":"Another app is using the controller. Close apps such as Steam or DS4Windows, then try again.","settingsGyroConnected":"Aiming with {{name}}.","settingsGyroAllowMotion":"Allow motion sensor","settingsGyroAllowNeedsTap":"Tap Allow motion sensor on your screen to turn it on.","settingsGyroPhoneOn":"Aiming with this device\'s motion sensor.","settingsGyroPhoneWaiting":"Waiting for this device\'s motion sensor\u2026","settingsGyroPhoneNoSensor":"No motion sensor found on this device.","settingsGyroPhoneDenied":"Motion access is blocked. Allow it in your browser settings.","settingsGyroSensitivity":"Gyro sensitivity","settingsGyroActivation":"Gyro turns on","settingsGyroAlways":"Always","settingsGyroWhileAiming":"While aiming","settingsGyroWhileButton":"While holding a button","settingsGyroAimingHint":"Hold {{button}} to aim with motion.","settingsGyroButton":"Gyro button","settingsGyroButtonHint":"While gyro aiming is on, this button only turns the gyro on in game, so pick one you rarely use.","settingsMovement":"Movement","settingsMoveDeadzone":"Move deadzone","settingsAutoSprint":"Sprint at full tilt","settingsAutoSprintInfo":"Push the movement stick all the way to sprint.","settingsSneak":"Sneak","settingsSneakHold":"Hold","settingsSneakToggle":"Toggle","settingsButtons":"Buttons","settingsPromptFamily":"Button prompts","settingsPromptAuto":"Match my controller","settingsPromptXbox":"Xbox","settingsPromptPlayStation":"PlayStation","settingsPromptNintendo":"Nintendo","settingsPromptSteamDeck":"Steam Deck","settingsPromptGeneric":"Generic","settingsHideButtonHints":"Hide button hints","settingsVibration":"Vibration","settingsCursorSpeed":"Virtual cursor speed","settingsCursorMagnetism":"Cursor snaps onto buttons","settingsMenuBackToCategories":"Back returns to the category list first","settingsAccessibility":"Accessibility","settingsSwapConfirmBack":"Swap confirm and back","settingsSwapToast":"Select and Back have swapped buttons.","settingsLayoutRefusedToast":"This layout doesn\'t fit your current buttons. Reset them to use it.","settingsSwapConfirmBackInfo":"Select with the right face button and go back with the bottom one, in menus, the inventory and the on-screen keyboard. On by default for Nintendo controllers.","settingsButtonRepeat":"Button repeat","settingsButtonRepeatHint":"How a held button repeats in menus, sliders, the on-screen keyboard and crafting. Off acts once per press, and holding drop in game drops just one item.","settingsButtonRepeatDefault":"Default","settingsButtonRepeatSlow":"Slow (0.8 s, then 4 a second)","settingsButtonRepeatOff":"Off (once per press)","settingsTapHoldTime":"Tap/hold time","settingsTapHoldTimeHint":"How long to hold the chat, emote or action button to open its wheel, or the view button to change view where a tap picks a block. Dropping a whole stack takes 0.8, 1 or 1.3 s.","settingsTapHoldShort":"Short (0.25 s)","settingsTapHoldMedium":"Medium (0.5 s)","settingsTapHoldLong":"Long (0.8 s)","settingsEmoteButton":"Emote button","settingsEmoteButtonTapHoldHint":"Tap to repeat your last emote, or hold to open the emote wheel.","settingsEmoteButtonWheelHint":"Any press opens the emote wheel, with no hold to time. Pick with the stick, then select.","settingsEmoteButtonTapHold":"Tap repeats, hold opens wheel","settingsEmoteButtonWheel":"Opens the wheel","settingsAttackMode":"Attack / mine","settingsAttackHoldHint":"Hold attack to keep attacking or mining.","settingsAttackToggleHint":"Press attack once to keep attacking or mining, and again to stop.","settingsAttackHold":"Hold","settingsAttackToggle":"Toggle","settingsLargePointer":"Large pointer and focus","settingsLargePointerInfo":"A bigger menu cursor, thicker selection brackets and bigger button hints.","settingsRemap":"Remap buttons","settingsRemapHint":"Select an action, then press a button. If that button is taken, the two swap.","settingsLayoutSouthpaw":"Southpaw (move with the right stick)","settingsLayoutTriggersSwapped":"Triggers swapped (attack with the left trigger)","settingsCapturePrompt":"Press a button","settingsCaptureCancelHint":"Press {{button}} to cancel","settingsCaptureCancelOrBindHint":"Tap {{button}} to cancel, or hold it to choose it","settingsReset":"Reset","settingsSwapNotice":"{{action}} moved to {{button}}","settingsResetAll":"Reset all buttons and sticks","settingsGroupGameplay":"Movement & gameplay","settingsGroupMenus":"Menus","settingsGroupInventory":"Inventory","settingsGroupKeyboard":"On-screen keyboard","settingsActionMove":"Move","settingsActionLook":"Look around","settingsActionJump":"Jump","settingsActionSneak":"Sneak","settingsActionSneakToggle":"Toggle sneak","settingsActionZoom":"Zoom (hold)","settingsActionSprint":"Sprint","settingsActionAttack":"Attack / mine","settingsActionUse":"Use / place","settingsActionHotbarPrevious":"Previous hotbar slot","settingsActionHotbarNext":"Next hotbar slot","settingsActionInventory":"Inventory","settingsActionActionButton":"Game action","settingsActionPerspective":"Change view","settingsActionPickBlock":"Pick block (creative)","settingsActionDrop":"Drop item","settingsActionEmoteWheel":"Emotes","settingsActionChat":"Chat","settingsActionPause":"Pause menu","settingsActionLeaderboard":"Shop / leaderboard","settingsActionMenuConfirm":"Select","settingsActionMenuBack":"Back","settingsActionMenuTabPrevious":"Previous tab","settingsActionMenuTabNext":"Next tab","settingsActionMenuPageUp":"Page up","settingsActionMenuPageDown":"Page down","settingsActionMenuSecondary":"Secondary action","settingsActionMenuToggleCursor":"Switch to virtual cursor","settingsActionInventoryPrimary":"Pick up / place","settingsActionInventorySecondary":"Pick up half / place one","settingsActionInventoryQuickMove":"Quick move","settingsActionInventoryHotbarSwap":"Swap with hotbar slot","settingsActionInventoryClose":"Close","settingsActionInventoryPanelPrevious":"Previous panel","settingsActionInventoryPanelNext":"Next panel","settingsActionInventoryDrop":"Drop item","settingsActionKeyboardType":"Type key","settingsActionKeyboardBackspace":"Backspace","settingsActionKeyboardSpace":"Space","settingsActionKeyboardCaretLeft":"Move cursor left","settingsActionKeyboardCaretRight":"Move cursor right","settingsActionKeyboardShift":"Shift","settingsActionKeyboardSymbols":"Accents and symbols","settingsActionKeyboardSubmit":"Send","settingsActionKeyboardClose":"Close keyboard","settingsActionKeyboardChannel":"Chat channel","settingsAlternatives":"Try alternatives","settingsAlternativesHint":"Try each way of playing and keep the one that feels best.","settingsMenuNavigation":"Menu navigation","settingsMenuNavigationHint":"Steer a cursor with the stick and jump between buttons with the D-pad, or use just one.","settingsNavHybrid":"Cursor and D-pad","settingsMenuNavFocus":"Jump between buttons","settingsVirtualCursor":"Virtual cursor","settingsInventoryNavigation":"Inventory","settingsInventoryNavigationHint":"Steer a cursor with the stick and step slot by slot with the D-pad, or use just one.","settingsInventoryNavSlot":"Slot by slot","settingsQuickChat":"Hold chat button","settingsQuickChatHint":"Hold the chat button to pick a quick phrase. Tapping it still opens chat.","settingsQuickChatWheel":"Quick chat wheel","settingsQuickChatOff":"Off","settingsLeaderboardButton":"Shop / leaderboard button","settingsLeaderboardButtonHint":"Open the shop in one press in games that have one. The lobby leaderboard is still in the pause menu.","settingsLeaderboardButtonShop":"Shop, in games with one","settingsLeaderboardButtonLeaderboard":"Always the leaderboard","settingsTester":"Gamepad tester","settingsTesterNoPad":"Connect a gamepad and press any button to test it.","settingsTesterFamily":"Detected: {{family}}","settingsTesterHint":"Start a test to try every button and stick without moving through the menu.","settingsTesterStart":"Start test","settingsTesterStop":"Stop test","settingsTesterTesting":"Press anything to see it light up. To stop, hold {{button}} or press it three times.","settingsControlsNote":"Playing with a gamepad? Change its buttons and feel in Gamepad settings.","settingsOpenController":"Gamepad settings","keyboardSpace":"Space","keyboardSend":"Send","keyboardDone":"Done","keyboardTargetChat":"Chat","keyboardTargetSign":"Sign","keyboardTargetNameTag":"Name tag","keyboardTargetBook":"Book page","keyboardTargetBookTitle":"Book title","keyboardTargetText":"Text","quickChatPick":"Pick a phrase","actionWheelPick":"Pick an action","wheelReleaseToPick":"Release to pick","wheelClose":"Close","wheelChoose":"Choose","menusSelect":"Select","menusBack":"Back","menusClose":"Close","menusQuickChat":"Quick chat (hold)","menusSkipTutorial":"Skip tutorial","menusTabs":"Tabs","menusRows":"Rows","menusCursorMode":"Cursor","menusFocusMode":"Focus","menusClick":"Click","menusRightClick":"Right-click","menusScroll":"Scroll","menusFriends":"Friends","menusSearch":"Search","menusSettings":"Settings","menusLeaveGameTitle":"Leave the game?","menusLeaveGameLeave":"Leave","menusLeaveGameStay":"Stay","menusNotifications":"Notifications","menusLobby":"Lobby","menusShop":"Shop","menusTasks":"Tasks & leaderboards","menusInvite":"Invite friends","menusAdjust":"Adjust","menusFavourite":"Favourite","screensPressToContinue":"Press {{button}} to continue","screensPressToEnterGame":"Press {{button}} to enter game","screensEnterGame":"Enter game","screensBackToGames":"Back to games","tutorialMine":"Mine","tutorialPlace":"Place / Use","tutorialInventory":"Inventory","tutorialPause":"Pause","menusUseMouse":"Use a mouse or touch here"}}');
    var os = ts(1428),
      Es = ts(1717),
      Ps = ts(10328),
      Os = ts(66),
      zs = ts(12),
      hs = ts(14),
      ps = ts(10342),
      xs = ts(10368),
      Ds = ts(10353),
      qs = ts(10372),
      fs = ts(10330),
      Hs = ts(10836),
      Ts = ts(10844),
      Ms = ts(2018);
    const ws = (ss, Cs, ts) => Math.max(Cs, Math.min(ts, ss)),
      Xs = ss => Math.min(ss.width, ss.height) / 720,
      As = ss => Math.max(.15, ss);
    class Ss {
      constructor() {
        this.locked = !1
      }
      lock() {
        this.locked = !0
      }
      update(ss, Cs) {
        const ts = Math.hypot(ss.x, ss.y) >= (ss => Math.max(.3, ss))(Cs);
        return this.locked ? (this.locked = ts, !1) : ts
      }
    }
    const us = (ss, Cs) => {
        const ts = ws(Cs.dtMs, 0, 100),
          ks = ts / 1e3,
          os = Xs(Cs.viewport) * (Cs.cursorSpeedPercent / 100),
          Es = (0, fs.f)(Cs.stick, As(Cs.moveDeadzone)),
          Ps = Math.hypot(Es.x, Es.y),
          Os = ((ss, Cs, ts) => {
            if (Cs < .3) return 0;
            const ks = ts / 350;
            return Cs >= .85 ? Math.min(1, ss + ks) : Math.max(0, ss - ks)
          })(ss.speedRamp, Ps, ts);
        let zs = ss.x,
          hs = ss.y;
        if (Ps > 0) {
          const ss = .45 + .55 * Os,
            ts = Cs.context.overInteractive ? .45 : 1,
            ps = 1400 * (ss => {
              const Cs = ws(ss, 0, 1);
              return .3 * Cs + .7 * Cs * Cs
            })(Ps) * os * ss * ts;
          zs += Es.x / Ps * ps * ks, hs += Es.y / Ps * ps * ks
        }
        const ps = Math.hypot(Cs.dpad.x, Cs.dpad.y);
        if (ps > 0) {
          const ss = 500 * os;
          zs += Cs.dpad.x / ps * ss * ks, hs += Cs.dpad.y / ps * ss * ks
        }
        const xs = Cs.context.magnetTarget;
        if (xs && Ps < .3 && 0 === ps) {
          const ss = ((ss, Cs, ts, ks, os) => {
            const Es = Cs.x - ss.x,
              Ps = Cs.y - ss.y,
              Os = Math.hypot(Es, Ps);
            if (0 === Os) return {
              x: 0,
              y: 0
            };
            const zs = Math.min(Os, os * (1 - ks / .3));
            let hs = Es / Os * zs,
              ps = Ps / Os * zs;
            if (ks > 0) {
              const ss = ts.x / ks,
                Cs = ts.y / ks,
                os = hs * ss + ps * Cs;
              os < 0 && (hs -= os * ss, ps -= os * Cs)
            }
            return {
              x: hs,
              y: ps
            }
          })({
            x: zs,
            y: hs
          }, xs, Es, Ps, 120 * Xs(Cs.viewport) * ks);
          zs += ss.x, hs += ss.y
        }
        return {
          x: ws(zs, 0, Math.max(0, Cs.viewport.width - 1)),
          y: ws(hs, 0, Math.max(0, Cs.viewport.height - 1)),
          speedRamp: Os
        }
      },
      ns = ss => {
        const Cs = (0, fs.f)(ss, .2);
        return 0 !== Cs.x || 0 !== Cs.y
      },
      vs = (ss, Cs) => {
        const ts = (0, fs.f)(ss, .2),
          ks = Math.hypot(ts.x, ts.y);
        if (0 === ks) return {
          x: 0,
          y: 0
        };
        const os = ks * ks * 1600,
          Es = ws(Cs, 0, 100) / 1e3;
        return {
          x: ts.x / ks * os * Es,
          y: ts.y / ks * os * Es
        }
      },
      ls = (ss, Cs) => "y" === Cs ? ss.scrollHeight > ss.clientHeight + 1 : ss.scrollWidth > ss.clientWidth + 1,
      Vs = (ss, Cs) => {
        if (!ls(ss, Cs)) return !1;
        const ts = getComputedStyle(ss),
          ks = "y" === Cs ? ts.overflowY : ts.overflowX;
        return "auto" === ks || "scroll" === ks
      },
      Gs = (ss, Cs, ts) => {
        for (let Es = ss instanceof HTMLElement ? ss : null !== (ks = null === ss || void 0 === ss ? void 0 : ss.parentElement) && void 0 !== ks ? ks : null; Es; Es = Es.parentElement) {
          var ks;
          if (Vs(Es, Cs)) return Es;
          if (Es === ts) return null
        }
        if (ts) return null;
        const os = document.scrollingElement;
        return os instanceof HTMLElement && ls(os, Cs) ? os : null
      },
      as = new WeakMap,
      Fs = (ss, Cs) => {
        const ts = performance.now(),
          ks = as.get(ss);
        if (ks && ks.axis === Cs && ts - ks.atMs < 500 && (!ks.container || ks.container.isConnected)) return ks.container;
        const os = Bs(ss, Cs);
        return as.set(ss, {
          axis: Cs,
          atMs: ts,
          container: os
        }), os
      },
      Bs = (ss, Cs) => {
        let ts = Vs(ss, Cs) ? ss : null,
          ks = ts ? ts.clientWidth * ts.clientHeight : 0;
        for (const os of ss.querySelectorAll("*")) {
          const ss = os.clientWidth * os.clientHeight;
          ss > ks && Vs(os, Cs) && (ts = os, ks = ss)
        }
        return ts
      },
      bs = (ss, Cs, ts) => "y" === Cs ? ts < 0 ? ss.scrollTop > 0 : ss.scrollTop + ss.clientHeight < ss.scrollHeight - 1 : ts < 0 ? ss.scrollLeft > 0 : ss.scrollLeft + ss.clientWidth < ss.scrollWidth - 1,
      cs = (ss, Cs, ts) => {
        "y" === Cs ? ss.scrollBy({
          top: ts,
          behavior: "instant"
        }) : ss.scrollBy({
          left: ts,
          behavior: "instant"
        })
      },
      Ks = ss => {
        if (!ss || ss === document.scrollingElement) return new DOMRect(0, 0, window.innerWidth, window.innerHeight);
        const Cs = ss.getBoundingClientRect(),
          ts = Math.max(0, Cs.left),
          ks = Math.max(0, Cs.top);
        return new DOMRect(ts, ks, Math.min(window.innerWidth, Cs.right) - ts, Math.min(window.innerHeight, Cs.bottom) - ks)
      },
      Rs = (ss, Cs) => ss.left < Cs.right && Cs.left < ss.right && ss.top < Cs.bottom && Cs.top < ss.bottom;
    var Ls = ts(49),
      gs = ts(1325),
      Us = ts.n(gs),
      ys = ts(1516);
    let Ws = 0,
      is = !1;
    class rs {
      constructor() {
        this.element = null, this.shownKey = "", this.gap = null
      }
      setElement(ss) {
        this.element = ss, this.shownKey = "", this.gap = null
      }
      show(ss) {
        const Cs = this.element;
        if (!Cs) return;
        const ts = ss ? this.keepOnScreen(Cs, ss) : null,
          ks = ts ? `${ts.left},${ts.top},${ts.width},${ts.height}` : "";
        if (ks === this.shownKey) return;
        const os = "" === this.shownKey;
        this.shownKey = ks, Cs.classList.toggle("Visible", null !== ts), ts && (Cs.classList.toggle("Snap", os), Cs.style.width = `${ts.width}px`, Cs.style.height = `${ts.height}px`, Cs.style.transform = `translate(${ts.left}px, ${ts.top}px)`, os && (Cs.offsetWidth, Cs.classList.remove("Snap")))
      }
      hide() {
        this.show(null)
      }
      keepOnScreen(ss, Cs) {
        var ts;
        const ks = `${window.innerWidth}x${window.innerHeight}@${(()=>{if("undefined"===typeof ResizeObserver)return getComputedStyle(document.documentElement).fontSize;if(!is){is=!0;const ss=document.createElement("div");ss.setAttribute("aria-hidden","true"),ss.style.cssText="position: fixed; top: 0; left: 0; width: 1rem; height: 0; visibility: hidden; pointer-events: none",document.body.appendChild(ss),new ResizeObserver((()=>{Ws++})).observe(ss)}return String(Ws)})()}`;
        (null === (ts = this.gap) || void 0 === ts ? void 0 : ts.key) !== ks && (this.gap = {
          px: parseFloat(getComputedStyle(ss).paddingLeft) || 0,
          key: ks
        });
        const os = this.gap.px + 2,
          Es = Math.max(Cs.left, os),
          Ps = Math.max(Cs.top, os),
          Os = Math.min(Cs.left + Cs.width, window.innerWidth - os),
          zs = Math.min(Cs.top + Cs.height, window.innerHeight - os);
        return Os <= Es || zs <= Ps ? Cs : {
          left: Es,
          top: Ps,
          width: Os - Es,
          height: zs - Ps
        }
      }
    }
    const Zs = ss => {
      let {
        placer: Cs,
        className: ts
      } = ss;
      const ks = (0, Ls.useCallback)((ss => {
        Cs.setElement(ss)
      }), [Cs]);
      return (0, ys.jsx)("div", {
        ref: ks,
        className: Us()("PadReticle", ts),
        "aria-hidden": !0
      })
    };
    var Qs = ts(10850);
    const Is = {
      x: 0,
      y: 0,
      visible: !1,
      pressed: !1
    };
    const Ys = new class {
      constructor() {
        this.state = Is, this.listeners = new Set
      }
      get() {
        return this.state
      }
      set(ss) {
        if (Cs = this.state, ts = ss, (Cs.visible || ts.visible) && (Cs.visible !== ts.visible || Cs.x !== ts.x || Cs.y !== ts.y || Cs.pressed !== ts.pressed)) {
          var Cs, ts;
          this.state = ss;
          for (const Cs of this.listeners) Cs(ss)
        }
      }
      hide() {
        this.set(Is)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    };
    var ds = ts(10861);
    const es = (ss, Cs) => {
        let {
          kind: ts,
          holding: ks,
          hasPress: os,
          hasBack: Es,
          slotHasItem: Ps
        } = Cs;
        switch (ss) {
          case "primary":
            return "slot" === ts ? "slotPrimary" : "recipe" === ts || "button" === ts ? os ? "pressPrimary" : "click" : "textField" === ts ? "openKeyboard" : null;
          case "secondary":
            return "slot" === ts ? "slotSecondary" : "button" !== ts && "recipe" !== ts || !os ? null : "pressSecondary";
          case "quickMove":
            return "slot" === ts && Ps ? "slotQuickMove" : null;
          case "hotbarSwap":
            return "slot" === ts && Ps && !ks ? "hotbarPick" : null;
          case "openButton":
            return "close";
          case "back":
            return ks ? "cancel" : Es ? "pressBack" : "close"
        }
      },
      Ns = ss => {
        const Cs = [];
        if (ss.hotbarPicking) return Cs.push({
          actions: ["inventoryPrimary", "inventoryHotbarSwap"],
          labelKey: "inventorySwapHere"
        }), Cs.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryCancel"
        }), Cs;
        if (ss.holding) "slot" === ss.kind ? (Cs.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryPlace"
        }), Cs.push({
          actions: ["inventorySecondary"],
          labelKey: "inventoryPlaceOne"
        })) : "textField" === ss.kind && Cs.push({
          actions: ["inventoryPrimary"],
          labelKey: "inventoryType"
        }), Cs.push({
          actions: ["inventoryClose"],
          labelKey: "inventoryPutBack"
        }), Cs.push({
          actions: ["inventoryDrop"],
          labelKey: "inventoryDrop"
        }), ss.openButtonCloses && Cs.push({
          actions: ["inventory"],
          labelKey: "inventoryClose"
        });
        else {
          var ts;
          "slot" === ss.kind && ss.slotHasItem ? (Cs.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryTake"
          }), Cs.push({
            actions: ["inventorySecondary"],
            labelKey: "inventoryTakeHalf"
          }), Cs.push({
            actions: ["inventoryQuickMove"],
            labelKey: ss.quickMoveToHotbar ? "inventoryToHotbar" : "inventoryQuickMove"
          }), Cs.push({
            actions: ["inventoryHotbarSwap"],
            labelKey: "inventoryHotbarSwap"
          }), Cs.push({
            actions: ["inventoryDrop"],
            labelKey: "inventoryDrop"
          })) : "button" !== ss.kind && "recipe" !== ss.kind || !ss.pressHints ? "button" === ss.kind || "recipe" === ss.kind ? Cs.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventorySelect"
          }) : "textField" === ss.kind && Cs.push({
            actions: ["inventoryPrimary"],
            labelKey: "inventoryType"
          }) : (ss.pressHints.primary && Cs.push({
            actions: ["inventoryPrimary"],
            labelKey: ss.pressHints.primary
          }), ss.pressHints.secondary && Cs.push({
            actions: ["inventorySecondary"],
            labelKey: ss.pressHints.secondary
          }));
          const ks = null === (ts = ss.pressHints) || void 0 === ts ? void 0 : ts.back;
          ks && Cs.push({
            actions: ["inventoryClose"],
            labelKey: ks
          });
          const os = [];
          ss.openButtonCloses && os.push("inventory"), ks || os.push("inventoryClose"), os.length > 0 && Cs.push({
            actions: os,
            labelKey: "inventoryClose"
          })
        }
        return Cs.push({
          actions: ["inventoryPanelPrevious", "inventoryPanelNext"],
          labelKey: "inventoryPanels"
        }), ss.hasCategories ? Cs.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryCategory"
        }) : ss.hasList && Cs.push({
          actions: ["menuPageUp", "menuPageDown"],
          labelKey: "inventoryPage"
        }), Cs
      };
    var ms = ts(10867),
      sC = ts(3755);
    class CC {
      constructor(ss) {
        this.probes = ss, this.byContainer = new Map, this.byParent = new Map
      }
      find(ss, Cs) {
        const ts = Gs(ss, "y", Cs);
        if (!ts) return null;
        let ks = this.byContainer.get(ts);
        return ks || (this.probes.push({
          element: ts,
          rect: EC(ts.getBoundingClientRect())
        }), ks = {
          container: ts,
          box: Ks(ts),
          group: oC(ts)
        }, this.byContainer.set(ts, ks)), ks
      }
      findForParent(ss, Cs) {
        let ts = this.byParent.get(ss);
        return void 0 === ts && (ts = this.find(ss, Cs), this.byParent.set(ss, ts)), ts
      }
    }
    const tC = new WeakMap;
    let kC = 0;
    const oC = ss => {
        let Cs = tC.get(ss);
        return Cs || (Cs = "el:" + kC++, tC.set(ss, Cs)), Cs
      },
      EC = ss => ({
        left: ss.left,
        top: ss.top,
        width: ss.width,
        height: ss.height
      }),
      PC = ss => ss.width > 0 && ss.height > 0,
      OC = (ss, Cs) => PC(ss) && ss.left + ss.width > 0 && ss.top + ss.height > 0 && ss.left < Cs.width && ss.top < Cs.height,
      zC = (ss, Cs, ts) => {
        const ks = ss.top + ss.height / 2;
        return OC(ss, Cs) && (!ts || ks >= ts.top && ks <= ts.bottom)
      },
      hC = ss => ({
        x: ss.left + ss.width / 2,
        y: ss.top + ss.height / 2
      }),
      pC = (ss, Cs, ts) => ss < 0 ? ts >= 0 ? 0 : Cs - 1 : ((ss + ts) % Cs + Cs) % Cs,
      xC = ss => "Left" === ss || "Right" === ss,
      DC = (ss, Cs, ts) => {
        const ks = xC(ts),
          os = ks ? ss.top : ss.left,
          Es = ks ? ss.height : ss.width,
          Ps = ks ? Cs.top : Cs.left,
          Os = ks ? Cs.height : Cs.width,
          zs = Math.max(0, Math.max(Ps - (os + Es), os - (Ps + Os)));
        return Es > 1.5 * Os ? {
          gap: zs,
          offset: Math.max(0, Ps - os) + .1 * Math.max(0, os - Ps)
        } : {
          gap: zs,
          offset: Math.abs(Ps + Os / 2 - (os + Es / 2))
        }
      },
      qC = (ss, Cs, ts) => {
        const ks = ((ss, Cs, ts) => {
          const ks = hC(ss),
            os = hC(Cs),
            Es = xC(ts) ? Math.min(ss.width, Cs.width) / 4 : Math.min(ss.height, Cs.height) / 4;
          switch (ts) {
            case "Right":
              return os.x - ks.x >= Es ? Math.max(0, Cs.left - (ss.left + ss.width)) : null;
            case "Left":
              return ks.x - os.x >= Es ? Math.max(0, ss.left - (Cs.left + Cs.width)) : null;
            case "Down":
              return os.y - ks.y >= Es ? Math.max(0, Cs.top - (ss.top + ss.height)) : null;
            case "Up":
              return ks.y - os.y >= Es ? Math.max(0, ss.top - (Cs.top + Cs.height)) : null
          }
        })(ss, Cs, ts);
        if (null === ks) return null;
        const os = DC(ss, Cs, ts);
        return ks + 3 * os.gap + .5 * os.offset
      },
      fC = (ss, Cs) => Cs.visible || null !== Cs.scrollGroup && Cs.scrollGroup === ss.scrollGroup,
      HC = (ss, Cs, ts, ks) => {
        let os = null,
          Es = 1 / 0;
        for (const Ps of Cs) {
          if (Ps.key === ss.key || !fC(ss, Ps) || !ks(Ps)) continue;
          const Cs = qC(ss.rect, Ps.rect, ts);
          null !== Cs && Cs < Es && (os = Ps, Es = Cs)
        }
        return os
      },
      TC = (ss, Cs, ts) => {
        const ks = HC(ss, Cs, ts, (() => !0));
        if (!ks || xC(ts) || null === ss.scrollGroup || ks.scrollGroup === ss.scrollGroup) return ks;
        const os = HC(ss, Cs, ts, (Cs => 0 === DC(ss.rect, Cs.rect, ts).gap));
        return null !== os && void 0 !== os ? os : ks
      },
      MC = (ss, Cs, ts) => {
        let ks = null,
          os = 1 / 0;
        for (const Es of Cs) {
          if (!Es.visible || ts && !ts(Es)) continue;
          const Cs = hC(Es.rect),
            Ps = Math.hypot(Cs.x - ss.x, Cs.y - ss.y);
          Ps < os && (ks = Es, os = Ps)
        }
        return ks
      },
      wC = ss => {
        const {
          rect: Cs,
          clip: ts
        } = ss;
        if (!ts) return Cs;
        const ks = Math.max(Cs.left, ts.left),
          os = Math.max(Cs.top, ts.top);
        return {
          left: ks,
          top: os,
          width: Math.min(Cs.left + Cs.width, ts.left + ts.width) - ks,
          height: Math.min(Cs.top + Cs.height, ts.top + ts.height) - os
        }
      },
      XC = (ss, Cs) => Cs.x >= ss.left && Cs.x < ss.left + ss.width && Cs.y >= ss.top && Cs.y < ss.top + ss.height,
      AC = (ss, Cs) => {
        let ts = null,
          ks = 1 / 0;
        for (const os of Cs) {
          const Cs = wC(os);
          (os.visible || os.clip) && XC(Cs, ss) && (Cs.width * Cs.height < ks && (ts = os, ks = Cs.width * Cs.height))
        }
        return ts
      },
      SC = ss => {
        let Cs = null;
        for (const ts of ss) {
          if (!ts.visible) continue;
          if (!Cs) {
            Cs = ts;
            continue
          }
          const ss = Math.min(Cs.rect.height, ts.rect.height) / 2,
            ks = ts.rect.top - Cs.rect.top;
          (ks < -ss || Math.abs(ks) <= ss && ts.rect.left < Cs.rect.left) && (Cs = ts)
        }
        return Cs
      },
      uC = (ss, Cs, ts, ks, os) => {
        const Es = os % Cs,
          Ps = Math.floor(os / Cs);
        return {
          left: ss.left + Es * ts,
          top: ss.top + Ps * ks,
          width: ss.width,
          height: ss.height
        }
      },
      nC = ".EntireInventoryWrapper .Inventory, .HotBarGameItemsContainer",
      vC = ".LazyLoadedItemWrapper",
      lC = ["[data-inven-idx]", "[data-recipe-key]", "[role=button]", "button", "input:not([type=hidden])", "textarea", ".CreativeCategoryTab", ".CreativeCategoryDropdownButton", ".CreativeCategoryDropdownOption", "[data-craft-ingredient]"].join(","),
      VC = [
        ["hotbar", ".HotBarGameItemsContainer"],
        ["gameButtons", ".ClientGameInventoryButtons"],
        ["categories", ".CreativeCategoryRail"],
        ["recipe", ".CraftableInfo"],
        ["armour", ".ArmourItemSlots"],
        ["main", ".InvenBodyRight"],
        ["left", ".InvenLeftSide"]
      ],
      GC = ["gameButtons", "categories", "left", "recipe", "armour", "main", "hotbar"],
      aC = ss => ss.hasAttribute("data-inven-idx") ? "slot" : ss.hasAttribute("data-recipe-key") ? "recipe" : ss.hasAttribute("data-craft-ingredient") || (0, sC.r)(ss) ? "info" : (0, Qs.R)(ss) ? "textField" : "button",
      FC = (ss, Cs) => "slot" === Cs ? Number(ss.getAttribute("data-inven-idx")) : null,
      BC = ss => ss.matches(vC) ? ss.querySelector(lC) : ss,
      bC = ss => {
        var Cs, ts;
        return {
          element: ss,
          recipe: null !== (Cs = ss && (null === (ts = BC(ss)) || void 0 === ts ? void 0 : ts.getAttribute("data-recipe-key"))) && void 0 !== Cs ? Cs : null
        }
      },
      cC = ss => {
        const Cs = BC(ss);
        if (!Cs) return {
          kind: "pending",
          idx: null
        };
        const ts = aC(Cs);
        return {
          kind: ts,
          idx: FC(Cs, ts)
        }
      },
      KC = ss => {
        const Cs = [];
        for (const [ts, ks] of VC) {
          ss.matches(ks) && Cs.push([ts, ss]);
          for (const os of ss.querySelectorAll(ks)) Cs.push([ts, os])
        }
        return Cs
      },
      RC = (ss, Cs) => {
        for (const [ts, ks] of ss)
          if (ks.contains(Cs)) return ts;
        return "other"
      },
      LC = (ss, Cs, ts, ks, os, Es, Ps, Os) => {
        var zs;
        const hs = ss.children,
          ps = EC(hs[0].getBoundingClientRect()),
          xs = [{
            element: hs[0],
            rect: ps
          }];
        if (Es.push(xs[0]), 0 === ps.width || 0 === ps.height) return;
        let Ds = 1;
        for (; Ds < hs.length && Math.abs(hs[Ds].getBoundingClientRect().top - ps.top) < 1;) Ds++;
        const qs = ss => {
            const Cs = {
              element: hs[ss],
              rect: EC(hs[ss].getBoundingClientRect())
            };
            return Es.push(Cs), xs.push(Cs), Cs.rect
          },
          fs = Ds > 1 ? qs(1).left - ps.left : ps.width,
          Hs = hs.length > Ds ? qs(Ds).top - ps.top : ps.height,
          Ts = Ps.find(ss, Cs);
        let Ms = null;
        if (Ts) {
          var ws;
          const {
            container: ss,
            box: Cs
          } = Ts;
          Ms = null !== (ws = Os.get(ss)) && void 0 !== ws ? ws : null, Ms || (Ms = {
            top: ss.scrollTop,
            left: ss.scrollLeft,
            box: Cs,
            viewport: ks,
            targets: [],
            probes: [],
            holdsOthers: !1
          }, Os.set(ss, Ms)), Ms.probes.push(...xs)
        }
        const Xs = os.length;
        for (let ns = 0; ns < hs.length; ns++) {
          var As, Ss, us;
          const ss = hs[ns],
            Cs = uC(ps, Ds, fs, Hs, ns),
            Es = ss.firstElementChild ? ss.querySelector(lC) : null,
            Ps = Es ? aC(Es) : "pending";
          os.push({
            key: oC(ss),
            rect: Cs,
            panel: ts,
            scrollGroup: null !== (As = null === Ts || void 0 === Ts ? void 0 : Ts.group) && void 0 !== As ? As : null,
            visible: zC(Cs, ks, null === Ts || void 0 === Ts ? void 0 : Ts.box),
            clip: null !== (Ss = null === Ts || void 0 === Ts ? void 0 : Ts.box) && void 0 !== Ss ? Ss : null,
            element: ss,
            kind: Ps,
            idx: Es ? FC(Es, Ps) : null,
            scrollContainer: null !== (us = null === Ts || void 0 === Ts ? void 0 : Ts.container) && void 0 !== us ? us : null
          })
        }
        null === (zs = Ms) || void 0 === zs || zs.targets.push(...os.slice(Xs))
      },
      gC = ss => ss instanceof Element && null !== ss.closest(vC),
      UC = ss => null !== ss.scrollContainer && gC(ss.element);
    class yC {
      constructor() {
        this.latched = null, this.presses = 0
      }
      press(ss, Cs, ts, ks) {
        this.latched = {
          source: ss,
          focusKey: Cs,
          sinceMs: ts,
          hold: {
            id: ++this.presses,
            holdMs: ks
          }
        }
      }
      update(ss, Cs, ts) {
        const ks = this.latched;
        return ks ? ss && Cs === ks.focusKey ? ts - ks.sinceMs < ks.hold.holdMs ? null : (this.latched = null, ks.source) : (this.latched = null, null) : null
      }
      getHold() {
        var ss, Cs;
        return null !== (ss = null === (Cs = this.latched) || void 0 === Cs ? void 0 : Cs.hold) && void 0 !== ss ? ss : null
      }
      reset() {
        this.latched = null
      }
    }
    var WC = ts(10874);
    const iC = {
        kind: "none"
      },
      rC = ss => ({
        x: ss.clientX,
        y: ss.clientY
      }),
      ZC = () => 2 * (parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    class QC {
      constructor() {
        this.hovered = iC, this.signature = "", this.holding = !1, this.lastPoint = {
          clientX: 0,
          clientY: 0
        }
      }
      sync(ss, Cs, ts, ks, os) {
        const Es = null !== Cs ? {
            kind: "slot",
            idx: Cs
          } : ts ? {
            kind: "element",
            element: ts
          } : iC,
          Ps = `${os}|${Math.round(ks.clientX)},${Math.round(ks.clientY)}`,
          Os = (zs = this.hovered, hs = Es, "slot" === zs.kind && "slot" === hs.kind ? zs.idx === hs.idx : "element" === zs.kind && "element" === hs.kind ? zs.element === hs.element : zs.kind === hs.kind);
        var zs, hs;
        if (Os && Ps === this.signature) return;
        const ps = !Os || os !== this.holding || "" === this.signature;
        this.signature = Ps, this.holding = os, this.lastPoint = ks;
        const xs = this.hovered;
        if (this.hovered = Es, "slot" === Es.kind) return this.leaveElement(xs, null, ks), void(ps ? ss.hover(Es.idx, ks) : ss.moveTo(ks));
        if (Os) return void("element" === Es.kind ? (0, Qs.t)(Es.element, Es.element, rC(ks)) : ss.hover(null, ks));
        ss.hover(null, ks);
        const Ds = "element" === Es.kind ? Es.element : null;
        "element" === xs.kind ? (0, Qs.t)(xs.element, Ds, rC(ks)) : Ds && (0, Qs.t)(null, Ds, rC(ks))
      }
      invalidate() {
        this.signature = ""
      }
      clear(ss) {
        const Cs = this.hovered;
        this.hovered = iC, this.signature = "", "none" !== Cs.kind && (this.leaveElement(Cs, null, this.lastPoint), ss && "slot" === Cs.kind && ss.hover(null, this.lastPoint))
      }
      leaveElement(ss, Cs, ts) {
        "element" === ss.kind && (0, Qs.t)(ss.element, Cs, rC(ts))
      }
    }
    class JC {
      constructor() {
        this.lastTiltedMs = -1 / 0
      }
      update(ss, Cs) {
        ns(ss) && (this.lastTiltedMs = Cs)
      }
      allowsClick(ss) {
        return ss - this.lastTiltedMs > 150
      }
    }
    class IC {
      constructor() {
        this.remainder = 0, this.container = null
      }
      isScrolling(ss) {
        return 0 !== (0, fs.f)(ss, .2).y
      }
      step(ss, Cs, ts) {
        ss !== this.container && (this.container = ss, this.remainder = 0);
        const ks = vs(Cs, ts).y;
        if (0 === ks) return this.remainder = 0, !1;
        const os = this.remainder + ks,
          Es = Math.trunc(os);
        if (this.remainder = os - Es, 0 === Es) return !1;
        const Ps = ss.scrollTop;
        return ss.scrollTop = Ps + Es, ss.scrollTop !== Ps
      }
      current() {
        var ss;
        return null !== (ss = this.container) && void 0 !== ss && ss.isConnected ? this.container : null
      }
      reset() {
        this.remainder = 0, this.container = null
      }
    }
    var YC = ts(10882);
    const dC = "[data-pad-inventory-default]",
      eC = ".HotBarGameItemsContainer .InvenItem.Selected",
      NC = {
        Up: {
          x: 0,
          y: -1
        },
        Down: {
          x: 0,
          y: 1
        },
        Left: {
          x: -1,
          y: 0
        },
        Right: {
          x: 1,
          y: 0
        }
      },
      mC = [
        ["primary", "inventoryPrimary"],
        ["secondary", "inventorySecondary"],
        ["quickMove", "inventoryQuickMove"],
        ["hotbarSwap", "inventoryHotbarSwap"],
        ["back", "inventoryClose"],
        ["openButton", "inventory"]
      ],
      jC = ["inventoryPrimary", "inventorySecondary", "inventoryQuickMove", "inventoryHotbarSwap", "inventoryClose", "inventoryDrop"],
      st = ["inventoryPanelPrevious", "inventoryPanelNext", "menuPageUp", "menuPageDown"],
      Ct = [...jC, ...st],
      tt = () => {
        return ss = (0, ps.j)("inventory"), !Ct.map(ps.j).includes(ss) && !(0, fs.B)(ss);
        var ss
      },
      kt = new Set(["slotPrimary", "slotSecondary", "slotQuickMove", "pressPrimary", "pressSecondary", "openKeyboard"]),
      ot = (ss, Cs) => {
        const ts = !(null === Cs || void 0 === Cs || !Cs.isHolding());
        return function(ss, Cs) {
          const ts = ss.find((ss => ss.visible && Cs(ss)));
          if (ts) return ts;
          for (var ks = arguments.length, os = new Array(ks > 2 ? ks - 2 : 0), Es = 2; Es < ks; Es++) os[Es - 2] = arguments[Es];
          for (const Ps of os) {
            const Cs = SC(ss.filter(Ps));
            if (Cs) return Cs
          }
          return SC(ss)
        }(ss, (ss => {
          const {
            element: Cs
          } = ss;
          return Cs.matches(dC) || null !== Cs.querySelector(dC) || Cs.matches(eC)
        }), (ss => "slot" === ss.kind ? ts || null !== ss.idx && !(null === Cs || void 0 === Cs || !Cs.hasItemAt(ss.idx)) : "recipe" === ss.kind || "pending" === ss.kind), (ss => "slot" === ss.kind || "button" === ss.kind))
      };
    class Et {
      constructor() {
        this.set = null, this.observer = new MutationObserver((ss => {
          ss.some((ss => !gC(ss.target))) && (this.set = null)
        })), this.invalidate = () => {
          this.set = null
        }, this.onScroll = ss => {
          this.scrolled(ss.target)
        }
      }
      get() {
        if (!this.set) {
          this.set = (() => {
            const ss = [],
              Cs = [];
            let ts = !1;
            const ks = {
                width: window.innerWidth,
                height: window.innerHeight
              },
              os = new Map,
              Es = new CC(Cs);
            for (const xs of document.querySelectorAll(nC)) {
              const ps = KC(xs);
              ts ||= null !== xs.querySelector(".CreativeCategoryTab");
              for (const ts of xs.querySelectorAll(`${vC}:first-child`)) {
                const Ps = ts.parentElement;
                LC(Ps, xs, RC(ps, Ps), ks, ss, Cs, Es, os)
              }
              for (const ts of xs.querySelectorAll(lC)) {
                var Ps, Os, zs, hs;
                if (ts.closest(vC) || ts.closest("[data-pad-ignore]")) continue;
                const Ds = null === (Ps = ts.parentElement) || void 0 === Ps ? void 0 : Ps.closest(lC);
                if (Ds && xs.contains(Ds)) continue;
                const qs = aC(ts),
                  fs = FC(ts, qs);
                if (-1 === fs) continue;
                const Hs = EC(ts.getBoundingClientRect());
                Cs.push({
                  element: ts,
                  rect: Hs
                });
                const Ts = Es.findForParent(ts.parentElement, xs),
                  Ms = Ts && !os.has(Ts.container) ? Ts : null;
                (Ms ? PC(Hs) : OC(Hs, ks)) && ss.push({
                  key: oC(ts),
                  rect: Hs,
                  panel: RC(ps, ts),
                  scrollGroup: null !== (Os = null === Ms || void 0 === Ms ? void 0 : Ms.group) && void 0 !== Os ? Os : null,
                  visible: zC(Hs, ks, null === Ms || void 0 === Ms ? void 0 : Ms.box),
                  clip: null !== (zs = null === Ms || void 0 === Ms ? void 0 : Ms.box) && void 0 !== zs ? zs : null,
                  element: ts,
                  kind: qs,
                  idx: fs,
                  scrollContainer: null !== (hs = null === Ms || void 0 === Ms ? void 0 : Ms.container) && void 0 !== hs ? hs : null
                })
              }
            }
            for (const [xs, Ds] of os) Ds.holdsOthers = Cs.some((ss => ss.element !== xs && xs.contains(ss.element) && !ss.element.closest(vC)));
            const ps = new Map;
            for (const xs of ss) ps.set(xs.element, xs);
            return {
              targets: ss,
              byElement: ps,
              hasCategories: ts,
              probes: Cs,
              scrollers: os
            }
          })(), this.observer.disconnect();
          for (const ss of document.querySelectorAll(nC)) this.observer.observe(ss, {
            childList: !0,
            subtree: !0,
            attributes: !0,
            attributeFilter: ["class", "disabled", "aria-disabled", "tabindex", "data-inven-idx"]
          })
        }
        return this.set
      }
      scrolled(ss) {
        !this.set || ss instanceof Element && ((ss, Cs) => {
          const ts = ss.scrollers.get(Cs);
          if (!ts || ts.holdsOthers || Cs.scrollLeft !== ts.left) return !1;
          const ks = Cs.scrollTop - ts.top;
          if (0 === ks) return !0;
          ts.top = Cs.scrollTop;
          for (const os of ts.probes) os.rect.top -= ks;
          for (const os of ts.targets) os.rect.top -= ks, os.visible = zC(os.rect, ts.viewport, ts.box);
          return !0
        })(this.set, ss) || (this.set = null)
      }
      revalidate() {
        this.set && this.set.probes.some((ss => {
          return Cs = ss.rect, ts = ss.element.getBoundingClientRect(), !(Cs.left === ts.left && Cs.top === ts.top && Cs.width === ts.width && Cs.height === ts.height);
          var Cs, ts
        })) && (this.set = null)
      }
      disconnect() {
        this.observer.disconnect(), this.set = null
      }
    }
    const Pt = new class {
        constructor() {
          this.focused = null, this.focusTarget = null, this.lastRect = null, this.panelMemory = new Map, this.reopenSlotIdx = null, this.dpadTimers = new Map(fs.w.map((ss => [ss, (0, Hs.b)(fs.z)]))), this.stickRepeat = new fs.b((0, Hs.b)(fs._)), this.pageUpTimer = (0, Hs.b)(fs.V), this.pageDownTimer = (0, Hs.b)(fs.V), this.stickGate = new Ss, this.pointer = null, this.activePress = null, this.dropLatch = new yC, this.scroller = new IC, this.scrollStickClick = new JC, this.hover = new QC, this.lastRealPointer = null, this.placeAfterCategory = null, this.hotbarPick = null, this.ring = new rs, this.targets = new Et, this.hasCategories = !1, this.wasShowing = !1, this.state = WC.d, this.isActive = () => (0, ms.h)(), this.isShowing = () => "inventory" === xs.e.getActiveConsumerName() && (0, qs.h)(), this.getState = () => this.state, this.isSteppingSlots = () => this.isShowing() && null === this.pointer, this.onDeactivate = () => {
            this.endInteraction((0, ms.f)()), (0, ms.h)() || this.forgetSurface()
          }, this.forgetSurface = () => {
            var ss;
            this.reopenSlotIdx = null !== (ss = this.focused ? cC(this.focused).idx : null) && void 0 !== ss ? ss : this.reopenSlotIdx, this.focused = null, this.focusTarget = null, this.lastRect = null, this.placeAfterCategory = null, (0, ms.p)(), this.panelMemory.clear(), this.targets.disconnect()
          }, this.onFrame = ss => {
            (0, Os.unstable_batchedUpdates)((() => {
              this.frame(ss)
            }))
          }, this.shouldBlockRealPointer = ss => ss.isTrusted && !(0, Ms.x)(ss) && this.isShowing(), this.noteRealPointer = ss => {
            ss instanceof MouseEvent && ss.isTrusted && !(0, Ms.x)(ss) && (this.lastRealPointer ??= {
              x: 0,
              y: 0
            }, this.lastRealPointer.x = ss.clientX, this.lastRealPointer.y = ss.clientY)
          }, this.wakePressActs = ss => {
            var Cs;
            return ss === (0, ps.j)("inventoryClose") ? !(null !== (Cs = (0, ms.f)()) && void 0 !== Cs && Cs.isHolding()) : !(ss !== (0, ps.j)("inventory") || !tt()) || ((0, fs.B)(ss) ? this.isNavButton(ss) : st.some((Cs => (0, ps.j)(Cs) === ss)))
          }
        }
        frame(ss) {
          var Cs, ts, ks, os, Es;
          const Ps = (0, ms.f)();
          if (!(0, qs.h)()) return void(this.wasShowing && (this.endInteraction(Ps), this.rehoverRealPointer()));
          this.wasShowing = !0, this.applyFocusRequest(), ss.wokeDevice && this.focusWakePointer(!(null === Ps || void 0 === Ps || !Ps.isHolding())), this.applyCategoryPlace(), this.ensureFocus(), "cursor" !== (0, Ds.m)().inventoryNavigation || this.pointer || this.engagePointer();
          const Os = performance.now();
          this.handleNavigation(ss, Os), this.handlePanels(ss), this.handlePaging(ss, Os), this.handleScroll(ss), this.handleButtons(ss, Os, Ps), this.applyFocusRequest(), this.pointer && this.hoverAtPointer();
          const zs = this.ensureFocus(),
            hs = this.focusContext(Ps);
          this.ring.show(zs);
          const xs = "slot" === hs.kind ? hs.idx : null,
            fs = null !== (Cs = null === (ts = hs.actionElement) || void 0 === ts ? void 0 : ts.querySelector(".DoCraftItem")) && void 0 !== Cs ? Cs : hs.actionElement;
          this.pointer ? (this.hover.sync(Ps, xs, fs, ((ss, Cs) => {
            const ts = Cs ? ZC() : 0;
            return {
              clientX: ss.x - ts,
              clientY: ss.y - ts
            }
          })(this.pointer, hs.holding), hs.holding), Ys.set({
            x: this.pointer.x,
            y: this.pointer.y,
            visible: !0,
            pressed: ss.isHeld((0, ps.j)("inventoryPrimary"))
          })) : zs && this.focused && this.hover.sync(Ps, xs, fs, ((ss, Cs) => {
            if (!Cs) return {
              clientX: ss.left + ss.width - 10,
              clientY: ss.top + ss.height / 2 - 10
            };
            const ts = ZC();
            return {
              clientX: ss.left + ss.width / 2 - ts,
              clientY: ss.top + ss.height / 2 - ts
            }
          })(zs, hs.holding), hs.holding), this.publishState({
            showing: !0,
            kind: hs.kind,
            holding: hs.holding,
            slotHasItem: hs.slotHasItem,
            pressHints: null !== (ks = null === (os = hs.press) || void 0 === os ? void 0 : os.hints) && void 0 !== ks ? ks : null,
            hasCategories: this.hasCategories,
            hasList: !!this.focusTarget && UC(this.focusTarget),
            openButtonCloses: tt(),
            steppingSlots: null === this.pointer,
            quickMoveToHotbar: "slot" === hs.kind && !(null === (Es = hs.actionElement) || void 0 === Es || !Es.closest(".CreativeItemSlots")),
            dropStackHold: this.dropLatch.getHold(),
            hotbarPicking: null !== this.hotbarPick
          })
        }
        focusWakePointer(ss) {
          var Cs;
          const ts = (0, qs.b)();
          if (!ts) return;
          this.targets.revalidate();
          const ks = this.getTargets().targets;
          this.setFocus(null !== (Cs = AC(ts, ks)) && void 0 !== Cs ? Cs : ss ? MC(ts, ks, (ss => {
            let {
              rect: Cs
            } = ss;
            const ks = Math.max(Cs.left - ts.x, 0, ts.x - (Cs.left + Cs.width)),
              os = Math.max(Cs.top - ts.y, 0, ts.y - (Cs.top + Cs.height));
            return Math.hypot(ks, os) <= Math.min(Cs.width, Cs.height) / 2
          })) : null, !1), "cursor" === (0, Ds.m)().inventoryNavigation && (this.pointer = {
            x: ts.x,
            y: ts.y,
            speedRamp: 0
          })
        }
        rehoverRealPointer() {
          const ss = this.lastRealPointer;
          if (!ss || "keyboardMouse" !== zs.c.get("activeInputDevice")) return;
          const Cs = document.elementFromPoint(ss.x, ss.y);
          Cs && (0, Qs.t)(null, Cs, ss)
        }
        endInteraction(ss) {
          this.wasShowing = !1, this.hotbarPick = null, this.releasePress(), this.dropLatch.reset(), this.scroller.reset();
          for (const Cs of this.dpadTimers.values()) Cs.reset();
          this.stickRepeat.reset(), this.pageUpTimer.reset(), this.pageDownTimer.reset(), this.hover.clear(ss), this.ring.hide(), this.releasePointer(), this.publishState(WC.d)
        }
        getTargets() {
          const ss = this.targets.get();
          return this.hasCategories = ss.hasCategories, ss
        }
        currentTarget() {
          var ss;
          return this.focused && null !== (ss = this.getTargets().byElement.get(this.focused)) && void 0 !== ss ? ss : null
        }
        readFocusRect() {
          const ss = this.focused;
          if (null === ss || void 0 === ss || !ss.isConnected || !ss.closest(nC)) return null;
          const Cs = ss.getBoundingClientRect();
          return Cs.width > 0 && Cs.height > 0 ? {
            left: Cs.left,
            top: Cs.top,
            width: Cs.width,
            height: Cs.height
          } : null
        }
        ensureFocus() {
          const ss = this.readFocusRect();
          if (ss || this.pointer) return ss;
          const {
            targets: Cs,
            byElement: ts
          } = this.getTargets();
          let ks = null,
            os = !1;
          if (this.lastRect) ks = MC(hC(this.lastRect), Cs);
          else {
            var Es, Ps;
            const ss = ((ss, Cs) => {
                const ts = document.querySelector(".EntireInventoryWrapper [data-pad-inventory-start]");
                return ts ? ot(ss.filter((ss => ts.contains(ss.element))), Cs) : null
              })(Cs, (0, ms.f)()),
              Os = Cs.find((ss => null !== ss.idx && ss.idx === this.reopenSlotIdx)),
              zs = document.querySelector(eC);
            os = null !== ss || void 0 !== Os, ks = null !== (Es = null !== (Ps = null !== ss && void 0 !== ss ? ss : Os) && void 0 !== Ps ? Ps : zs && ts.get(zs)) && void 0 !== Es ? Es : SC(Cs)
          }
          return this.setFocus(ks, os), this.lastRect
        }
        setFocus(ss) {
          let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
          ss && (this.focused = ss.element, this.focusTarget = ss, this.panelMemory.set(ss.panel, ss.element), Cs && ss.scrollContainer && ((ss, Cs) => {
            const ts = ss.getBoundingClientRect(),
              ks = Ks(Cs),
              os = Cs.scrollTop;
            return ts.top < ks.top ? Cs.scrollTop -= ks.top - ts.top : ts.bottom > ks.bottom && (Cs.scrollTop += ts.bottom - ks.bottom), Cs.scrollTop !== os
          })(ss.element, ss.scrollContainer) && this.targets.invalidate(), this.lastRect = this.readFocusRect(), this.followFocusJump())
        }
        followFocusJump() {
          if (this.pointer)
            if ("cursor" === (0, Ds.m)().inventoryNavigation) {
              if (this.lastRect) {
                const ss = hC(this.lastRect);
                this.pointer = {
                  x: ss.x,
                  y: ss.y,
                  speedRamp: 0
                }
              }
            } else this.releasePointer()
        }
        engagePointer() {
          const ss = this.lastRect ? hC(this.lastRect) : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          };
          this.pointer = {
            x: ss.x,
            y: ss.y,
            speedRamp: 0
          }
        }
        releasePointer() {
          this.pointer = null, Ys.hide()
        }
        hoverAtPointer() {
          var ss;
          const Cs = AC(this.pointer, this.getTargets().targets);
          this.focusTarget = Cs, (null === Cs || void 0 === Cs ? void 0 : Cs.element) !== this.focused && (this.focused = null !== (ss = null === Cs || void 0 === Cs ? void 0 : Cs.element) && void 0 !== ss ? ss : null, Cs && (this.panelMemory.set(Cs.panel, Cs.element), this.lastRect = this.readFocusRect()))
        }
        moveCursor(ss, Cs) {
          const ts = this.focusTarget,
            ks = ts && (0, Ds.m)().cursorMagnetism ? hC(wC(ts)) : null;
          this.pointer = us(this.pointer, {
            stick: ss.leftStick,
            moveDeadzone: (0, Ds.m)().moveDeadzone,
            dpad: Cs,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, Ds.m)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: {
              overInteractive: !1,
              magnetTarget: ks
            }
          })
        }
        move(ss) {
          this.targets.revalidate();
          const Cs = this.currentTarget();
          Cs && this.setFocus(TC(Cs, this.getTargets().targets, ss))
        }
        step(ss) {
          const Cs = this.pointer;
          if (Cs && (this.releasePointer(), !this.focused)) return this.targets.revalidate(), void this.setFocus(((ss, Cs, ts) => {
            var ks;
            const os = {
              key: "",
              rect: {
                left: ss.x,
                top: ss.y,
                width: 0,
                height: 0
              },
              panel: "",
              scrollGroup: null,
              visible: !0,
              clip: null
            };
            return null !== (ks = TC(os, Cs, ts)) && void 0 !== ks ? ks : MC(ss, Cs)
          })(Cs, this.getTargets().targets, ss));
          this.move(ss)
        }
        isNavButton(ss) {
          return !jC.some((Cs => (0, ps.j)(Cs) === ss)) && !(ss === (0, ps.j)("inventory") && tt())
        }
        handleNavigation(ss, Cs) {
          const ts = (0, Ds.m)().inventoryNavigation,
            ks = {
              x: 0,
              y: 0
            };
          let os = null;
          for (const zs of fs.w) {
            const Es = this.isNavButton(zs) && ss.isHeld(zs);
            Es && (ks.x += NC[zs].x, ks.y += NC[zs].y), this.dpadTimers.get(zs).update(Es, Cs) && "cursor" !== ts && (os ??= zs)
          }
          const Es = this.stickGate.update(ss.leftStick, (0, Ds.m)().moveDeadzone);
          if (os && (this.step(os), this.stickGate.lock()), "slot" !== ts) {
            const Cs = ((ss, Cs, ts, ks) => "hybrid" !== ss ? "cursor" === ss : !ks && (Cs || ts))(ts, null !== this.pointer, Es, null !== os);
            return Cs && !this.pointer && this.engagePointer(), void(this.pointer && this.moveCursor(ss, "cursor" === ts ? ks : {
              x: 0,
              y: 0
            }))
          }
          const Ps = (0, fs.f)(ss.leftStick, (0, Ds.m)().moveDeadzone),
            Os = this.stickRepeat.update(Es ? (0, fs.cb)(Ps) : null, Cs);
          Os && this.move(Os)
        }
        applyCategoryPlace() {
          const ss = this.placeAfterCategory;
          if (!ss) return;
          this.placeAfterCategory = null, this.targets.invalidate();
          const Cs = MC(hC(ss.rect), this.getTargets().targets, (Cs => Cs.scrollGroup === ss.scrollGroup));
          this.setFocus(Cs, !1)
        }
        applyFocusRequest() {
          const ss = (0, ms.p)();
          ss && (this.targets.invalidate(), this.setFocus((0, ms.c)(this.getTargets().targets, ss)))
        }
        handlePanels(ss) {
          var Cs, ts, ks;
          const os = ss.wasPressed((0, ps.j)("inventoryPanelPrevious")),
            Es = ss.wasPressed((0, ps.j)("inventoryPanelNext"));
          if (!os && !Es) return;
          const {
            targets: Ps
          } = this.getTargets(), Os = (zs = ((ss, Cs) => {
            const ts = [];
            for (const os of ss) os.visible && !ts.includes(os.panel) && ts.push(os.panel);
            const ks = ss => {
              const ks = Cs.indexOf(ss);
              return -1 === ks ? Cs.length + ts.indexOf(ss) : ks
            };
            return ts.sort(((ss, Cs) => ks(ss) - ks(Cs)))
          })(Ps, GC), hs = null !== (Cs = null === (ts = this.focusTarget) || void 0 === ts ? void 0 : ts.panel) && void 0 !== Cs ? Cs : null, xs = Es ? 1 : -1, 0 === zs.length ? null : zs[pC(null === hs ? -1 : zs.indexOf(hs), zs.length, xs)]);
          var zs, hs, xs;
          if (null === Os) return;
          const Ds = this.panelMemory.get(Os),
            qs = Ps.filter((ss => ss.panel === Os)),
            fs = null !== (ks = qs.find((ss => ss.element === Ds && ss.visible))) && void 0 !== ks ? ks : ot(qs, (0, ms.f)());
          this.setFocus(fs)
        }
        handlePaging(ss, Cs) {
          const ts = (0, ps.j)("menuPageUp"),
            ks = (0, ps.j)("menuPageDown"),
            os = this.pageUpTimer.update(ss.isHeld(ts), Cs),
            Es = this.pageDownTimer.update(ss.isHeld(ks), Cs);
          if (!os && !Es) return;
          const Ps = Es ? 1 : -1;
          if (!ss.wasPressed(Es ? ks : ts) && this.hasCategories) return;
          if ((ss => {
              const Cs = Array.from(document.querySelectorAll(".EntireInventoryWrapper .CreativeCategoryTab"));
              if (0 === Cs.length) return !1;
              const ts = Cs.findIndex((ss => ss.classList.contains("Selected"))),
                ks = Cs[pC(ts, Cs.length, ss)];
              return (0, Qs.q)(ks, (0, Qs.E)(ks)), !0
            })(Ps)) {
            var Os, zs;
            this.targets.invalidate();
            const ss = null !== (Os = null === (zs = this.focusTarget) || void 0 === zs ? void 0 : zs.scrollGroup) && void 0 !== Os ? Os : null,
              Cs = this.readFocusRect();
            return void(this.placeAfterCategory = null !== ss && Cs && !this.pointer ? {
              rect: Cs,
              scrollGroup: ss
            } : null)
          }
          const {
            targets: hs
          } = this.getTargets(), xs = this.currentTarget(), Ds = xs && UC(xs) ? xs : hs.find((ss => UC(ss) && ss.visible));
          if (!Ds) return;
          const qs = ((ss, Cs, ts, ks) => {
            if (null === ss.scrollGroup) return null;
            const os = hC(ss.rect),
              Es = os.x,
              Ps = os.y + ("Down" === ts ? ks : -ks);
            let Os = null,
              zs = 1 / 0;
            for (const hs of Cs) {
              if (hs.scrollGroup !== ss.scrollGroup || hs.key === ss.key) continue;
              const Cs = hC(hs.rect);
              if ("Down" === ts ? Cs.y <= os.y : Cs.y >= os.y) continue;
              const ks = Math.hypot(Cs.x - Es, Cs.y - Ps);
              ks < zs && (Os = hs, zs = ks)
            }
            return Os
          })(Ds, hs, Ps > 0 ? "Down" : "Up", Ds.scrollContainer.clientHeight);
          this.setFocus(null !== qs && void 0 !== qs ? qs : Ds)
        }
        handleScroll(ss) {
          var Cs, ts, ks, os, Es, Ps;
          if (!this.scroller.isScrolling(ss.rightStick)) return void this.scroller.reset();
          const {
            targets: Os
          } = this.getTargets(), zs = this.pointer, hs = !zs && this.focusTarget && UC(this.focusTarget) ? this.focusTarget.scrollContainer : null, ps = zs && (null === (Cs = Os.find((ss => ss.clip && XC(ss.clip, zs)))) || void 0 === Cs ? void 0 : Cs.scrollContainer), xs = null !== (ts = null !== (ks = null !== (os = this.scroller.current()) && void 0 !== os ? os : ps) && void 0 !== ks ? ks : hs) && void 0 !== ts ? ts : null === (Es = Os.find(UC)) || void 0 === Es ? void 0 : Es.scrollContainer;
          if (!xs || !this.scroller.step(xs, ss.rightStick, ss.dtMs)) return;
          this.targets.scrolled(xs);
          const Ds = zs || (null === (Ps = this.focusTarget) || void 0 === Ps ? void 0 : Ps.scrollContainer) !== xs ? null : this.readFocusRect();
          if (!Ds) return;
          const qs = Ks(xs),
            fs = hC(Ds);
          if (fs.y < qs.top || fs.y > qs.bottom) {
            const ss = this.focusTarget.scrollGroup,
              Cs = MC(fs, this.getTargets().targets, (Cs => Cs.scrollGroup === ss));
            this.setFocus(Cs, !1)
          }
        }
        focusContext(ss) {
          const {
            kind: Cs,
            idx: ts
          } = this.focused ? cC(this.focused) : {
            kind: null,
            idx: null
          }, ks = this.focused ? BC(this.focused) : null, os = ks ? (0, YC.c)(ks) : null;
          return {
            kind: Cs,
            idx: ts,
            actionElement: ks,
            press: os,
            hasPress: null !== os,
            hasBack: !(null === os || void 0 === os || !os.back),
            holding: ss.isHolding(),
            slotHasItem: null !== ts && ss.hasItemAt(ts)
          }
        }
        handleButtons(ss, Cs, ts) {
          var ks, os;
          if (!this.activePress || ss.isHeld(this.activePress.button) && (ks = this.activePress.target, os = this.focused, null !== ks.recipe ? bC(os).recipe === ks.recipe : os === ks.element) || this.releasePress(), this.scrollStickClick.update(ss.rightStick, Cs), !this.handleHotbarPick(ss, ts)) {
            for (const [ks, os] of mC) {
              const Es = (0, ps.j)(os);
              if (!ss.wasPressed(Es) || "openButton" === ks && !tt()) continue;
              if ("RS" === Es && !this.scrollStickClick.allowsClick(Cs)) continue;
              const Ps = this.focusContext(ts),
                Os = es(ks, Ps);
              Os && this.runIntent(Os, Ps, Es, ts)
            }
            this.handleDrop(ss, Cs, ts)
          }
        }
        handleHotbarPick(ss, Cs) {
          const ts = this.hotbarPick;
          if (!ts) return !1;
          const ks = ss.wasPressed((0, ps.j)("inventoryPrimary")) || ss.wasPressed((0, ps.j)("inventoryHotbarSwap"));
          if (!ks && !ss.wasPressed((0, ps.j)("inventoryClose")) && !Cs.isHolding()) return !(ss.wasPressed((0, ps.j)("inventory")) && tt());
          const os = this.focusTarget;
          ks && "hotbar" === (null === os || void 0 === os ? void 0 : os.panel) && null !== os.idx && os.idx !== ts.idx && (Cs.swapWithHotbar(os.idx, ts.idx), this.afterAction()), this.hotbarPick = null;
          const Es = ts.element.isConnected ? this.getTargets().byElement.get(ts.element) : void 0;
          return Es && this.setFocus(Es), !0
        }
        startHotbarPick(ss) {
          var Cs;
          const {
            targets: ts,
            byElement: ks
          } = this.getTargets(), os = document.querySelector(eC), Es = null !== (Cs = os && ks.get(os)) && void 0 !== Cs ? Cs : ts.find((ss => "hotbar" === ss.panel));
          Es && this.focused && (this.hotbarPick = {
            idx: ss,
            element: this.focused
          }, this.setFocus(Es))
        }
        focusKey() {
          return this.focused ? oC(this.focused) : null
        }
        handleDrop(ss, Cs, ts) {
          const ks = (0, ps.j)("inventoryDrop");
          if (ss.wasPressed(ks)) {
            const ss = (os = this.focusContext(ts)).holding ? {
              kind: "hO"
            } : "slot" === os.kind && os.slotHasItem && null !== os.idx ? {
              kind: "slot",
              idx: os.idx
            } : null;
            return void(ss && (this.dropFrom(ss, !1, ts), this.dropLatch.press(ss, this.focusKey(), Cs, Ts.b[(0, Ds.m)().tapHoldTime].dropStackMs), this.afterAction()))
          }
          var os;
          const Es = this.dropLatch.update(ss.isHeld(ks), this.focusKey(), Cs);
          Es && ((ss, Cs, ts) => "hO" === ss.kind ? Cs : !Cs && ts(ss.idx))(Es, ts.isHolding(), ts.hasItemAt) && (this.dropFrom(Es, !0, ts), this.afterAction())
        }
        dropFrom(ss, Cs, ts) {
          "hO" === ss.kind ? ts.dropHeld(Cs, this.slotPoint()) : ts.dropSlot(ss.idx, Cs)
        }
        slotPoint() {
          return this.pointer ? {
            clientX: this.pointer.x,
            clientY: this.pointer.y
          } : this.lastRect ? (ss => {
            const Cs = hC(ss);
            return {
              clientX: Cs.x,
              clientY: Cs.y
            }
          })(this.lastRect) : {
            clientX: 0,
            clientY: 0
          }
        }
        runIntent(ss, Cs, ts, ks) {
          const os = Cs.idx,
            Es = Cs.actionElement;
          switch (Es && kt.has(ss) && (0, Ms.C)(Es), ss) {
            case "slotPrimary":
              ks.primary(os, this.slotPoint());
              break;
            case "slotSecondary":
              ks.secondary(os, this.slotPoint());
              break;
            case "slotQuickMove":
              ks.quickMove(os, this.slotPoint());
              break;
            case "hotbarPick":
              this.startHotbarPick(os);
              break;
            case "pressPrimary":
            case "pressSecondary":
              this.startPress(Cs.press, "pressPrimary" === ss ? "primary" : "secondary", ts);
              break;
            case "click":
              (0, Qs.q)(Es, (0, Qs.E)(Es));
              break;
            case "openKeyboard":
              (0, Qs.R)(Es) && (0, Qs.N)(Es);
              break;
            case "pressBack":
              Cs.press.back();
              break;
            case "cancel":
              ks.cancel();
              break;
            case "close":
              return this.releasePress(), void ks.close()
          }
          this.afterAction()
        }
        startPress(ss, Cs, ts) {
          this.releasePress(), ss.press(Cs) && (this.activePress = {
            handlers: ss,
            button: ts,
            target: bC(this.focused)
          })
        }
        releasePress() {
          var ss, Cs, ts;
          null === (ss = this.activePress) || void 0 === ss || null === (Cs = (ts = ss.handlers).release) || void 0 === Cs || Cs.call(ts), this.activePress = null
        }
        afterAction() {
          this.targets.invalidate(), this.hover.invalidate()
        }
        publishState(ss) {
          ((ss, Cs) => {
            var ts, ks, os, Es, Ps, Os;
            return ss.showing === Cs.showing && ss.kind === Cs.kind && ss.holding === Cs.holding && ss.slotHasItem === Cs.slotHasItem && (null === (ts = ss.pressHints) || void 0 === ts ? void 0 : ts.primary) === (null === (ks = Cs.pressHints) || void 0 === ks ? void 0 : ks.primary) && (null === (os = ss.pressHints) || void 0 === os ? void 0 : os.secondary) === (null === (Es = Cs.pressHints) || void 0 === Es ? void 0 : Es.secondary) && (null === (Ps = ss.pressHints) || void 0 === Ps ? void 0 : Ps.back) === (null === (Os = Cs.pressHints) || void 0 === Os ? void 0 : Os.back) && ss.hasCategories === Cs.hasCategories && ss.hasList === Cs.hasList && ss.openButtonCloses === Cs.openButtonCloses && ss.steppingSlots === Cs.steppingSlots && ss.hotbarPicking === Cs.hotbarPicking && ss.quickMoveToHotbar === Cs.quickMoveToHotbar && ss.dropStackHold === Cs.dropStackHold
          })(ss, this.state) || (this.state = ss, hs.j.vx(WC.e, ss))
        }
      },
      Ot = ["pointermove", "pointerover", "pointerout", "mouseover", "mouseout"];
    var zt = ts(10886),
      ht = ts(392),
      pt = ts(1974),
      xt = ts(10350);
    const Dt = "[data-pad-secondary]",
      qt = ss => ss instanceof HTMLElement && (0, sC.n)(ss) && !(0, sC.r)(ss),
      ft = ss => {
        const Cs = ss.querySelector(Dt);
        if (Cs && qt(Cs)) return Cs;
        for (const os of null !== (ts = null === (ks = ss.parentElement) || void 0 === ks ? void 0 : ks.children) && void 0 !== ts ? ts : []) {
          var ts, ks;
          if (os !== ss && os.matches(Dt) && qt(os)) return os
        }
        return null
      },
      Ht = (ss, Cs, ts, ks) => Math.max(0, Math.max(ss, ts) - Math.min(Cs, ks)),
      Tt = (ss, Cs, ts, ks) => Math.max(0, Math.min(Cs, ks) - Math.max(ss, ts)),
      Mt = (ss, Cs, ts) => {
        const ks = (ss.left + ss.right) / 2,
          os = (ss.top + ss.bottom) / 2,
          Es = (Cs.left + Cs.right) / 2,
          Ps = (Cs.top + Cs.bottom) / 2;
        if ("Left" === ts || "Right" === ts) {
          const Os = "Right" === ts ? 1 : -1;
          return {
            forwardGap: "Right" === ts ? Cs.left - ss.right : ss.left - Cs.right,
            centreForward: (Es - ks) * Os,
            sidewaysGap: Ht(ss.top, ss.bottom, Cs.top, Cs.bottom),
            sidewaysOverlap: Tt(ss.top, ss.bottom, Cs.top, Cs.bottom),
            centreSideways: Math.abs(Ps - os),
            startSideways: Math.abs(Cs.top - ss.top),
            fromSidewaysSize: ss.bottom - ss.top,
            toSidewaysSize: Cs.bottom - Cs.top,
            toLength: Cs.right - Cs.left
          }
        }
        const Os = "Down" === ts ? 1 : -1;
        return {
          forwardGap: "Down" === ts ? Cs.top - ss.bottom : ss.top - Cs.bottom,
          centreForward: (Ps - os) * Os,
          sidewaysGap: Ht(ss.left, ss.right, Cs.left, Cs.right),
          sidewaysOverlap: Tt(ss.left, ss.right, Cs.left, Cs.right),
          centreSideways: Math.abs(Es - ks),
          startSideways: Math.abs(Cs.left - ss.left),
          fromSidewaysSize: ss.right - ss.left,
          toSidewaysSize: Cs.right - Cs.left,
          toLength: Cs.bottom - Cs.top
        }
      },
      wt = ss => ss.centreForward > .5 && ss.forwardGap >= -ss.toLength / 2,
      Xt = ss => {
        const Cs = ss.sidewaysOverlap > 0 ? 0 : 2 * ss.fromSidewaysSize,
          ts = ss.fromSidewaysSize > 1.5 * ss.toSidewaysSize ? ss.startSideways : ss.centreSideways;
        return Math.max(0, ss.forwardGap) + 3 * ss.sidewaysGap + Cs + .1 * ts
      },
      At = (ss, Cs) => Tt(ss.top, ss.bottom, Cs.top, Cs.bottom) > 0 || Cs.bottom - Cs.top > Cs.right - Cs.left,
      St = (ss, Cs, ts, ks, os, Es) => {
        const Ps = os ? nt(ss, Cs, ts, os) : new Set,
          Os = lt(ss, Cs, ts, Ps);
        return Os < 0 && Ps.size > 0 && Es ? ut(ss, Cs, ts, Es) : ks && Os >= 0 ? vt(ss, Cs, ts, ks, Os, Ps) : Os
      },
      ut = (ss, Cs, ts, ks) => {
        const os = new Set,
          Es = lt(ss, Cs, "Up", os) >= 0,
          Ps = lt(ss, Cs, "Down", os) >= 0,
          Os = new Set;
        return Cs.forEach(((Cs, ts) => {
          const os = Cs.top + Cs.bottom < ss.top + ss.bottom;
          ks[ts] && !(os ? Es : Ps) || Os.add(ts)
        })), lt(ss, Cs, ts, Os)
      },
      nt = (ss, Cs, ts, ks) => {
        const os = new Set;
        return "Left" !== ts && "Right" !== ts || Cs.forEach(((Cs, ts) => {
          ks[ts] && Tt(ss.top, ss.bottom, Cs.top, Cs.bottom) <= 0 && os.add(ts)
        })), os
      },
      vt = (ss, Cs, ts, ks, os, Es) => {
        const Ps = Mt(ss, Cs[os], ts).forwardGap;
        let Os = os,
          zs = ks[os],
          hs = 1 / 0;
        return Cs.forEach(((Cs, ps) => {
          const xs = ks[ps];
          if (Es.has(ps) || xs < zs || xs === zs && Os === os) return;
          const Ds = Mt(ss, Cs, ts);
          if (!wt(Ds) || Ds.forwardGap < 0 || Ds.forwardGap >= Ps) return;
          const qs = Xt(Ds);
          (xs > zs || qs < hs) && (Os = ps, zs = xs, hs = qs)
        })), Os
      },
      lt = (ss, Cs, ts, ks) => {
        let os = -1,
          Es = 1 / 0;
        if (Cs.forEach(((Cs, Ps) => {
            const Os = ((ss, Cs, ts) => {
              const ks = Mt(ss, Cs, ts);
              if (!wt(ks)) return null;
              const os = Math.max(0, ks.forwardGap);
              return ks.sidewaysOverlap <= 0 && ks.sidewaysGap > 2 * (os + 1) ? null : Xt(ks)
            })(ss, Cs, ts);
            null !== Os && Os < Es && !ks.has(Ps) && (Es = Os, os = Ps)
          })), os < 0) return -1;
        const Ps = Cs[os],
          Os = Mt(ss, Ps, ts).forwardGap;
        let zs = Os,
          hs = os;
        return Cs.forEach(((Cs, Es) => {
          if (Es === os || ks.has(Es) || !((ss, Cs, ts) => {
              const ks = "Left" === ts || "Right" === ts,
                os = ks ? Tt(ss.top, ss.bottom, Cs.top, Cs.bottom) : Tt(ss.left, ss.right, Cs.left, Cs.right),
                Es = ks ? Math.min(ss.bottom - ss.top, Cs.bottom - Cs.top) : Math.min(ss.right - ss.left, Cs.right - Cs.left);
              return os > 0 && os >= Es / 2
            })(Cs, Ps, ts)) return;
          const ps = Mt(ss, Cs, ts);
          wt(ps) && ps.forwardGap + ps.toLength <= Os + 1 && ps.forwardGap < zs && (zs = ps.forwardGap, hs = Es)
        })), hs
      },
      Vt = (ss, Cs) => {
        let ts = -1,
          ks = 1 / 0;
        return Cs.forEach(((Cs, os) => {
          const Es = Math.max(Cs.left - ss.x, 0, ss.x - Cs.right),
            Ps = Math.max(Cs.top - ss.y, 0, ss.y - Cs.bottom),
            Os = Math.hypot(Es, Ps);
          Os < ks && (ks = Os, ts = os)
        })), ts
      },
      Gt = (ss, Cs) => {
        const ts = Math.min(ss.bottom - ss.top, Cs.bottom - Cs.top) / 2;
        return Math.abs(ss.top - Cs.top) > ts ? ss.top - Cs.top : ss.left - Cs.left
      },
      Ft = ss => {
        let Cs = -1;
        for (let ts = 0; ts < ss.length; ts++)(Cs < 0 || Gt(ss[ts], ss[Cs]) < 0) && (Cs = ts);
        return Cs
      };
    var Bt = ts(2028),
      bt = ts(10893),
      ct = ts(10897);
    const Kt = ss => {
        if ("death" !== ss || "inGame" !== zs.c.get("gameState") || "off" === (0, Ds.m)().quickChat || null === (0, Bt.e)()) return !1;
        const Cs = (0, ps.j)("chat");
        return Cs !== (0, ps.j)("menuConfirm") && Cs !== (0, ps.j)("menuBack")
      },
      Rt = new bt.b;
    var Lt = ts(5602),
      gt = ts(10901),
      Ut = ts(10910);
    const yt = ss => {
        let Cs = null;
        for (const ts of ss.querySelectorAll("[data-pad-tabs]"))(0, sC.n)(ts) && (!Cs || Number(ts.dataset.padTabs) < Number(Cs.dataset.padTabs)) && (Cs = ts);
        return Cs
      },
      Wt = (ss, Cs, ts, ks) => {
        ss.focusWhenFound((() => {
          const os = ss.pickInitial(Cs);
          if (os && !ts.has(os) && (null === ks || void 0 === ks || !ks.contains(os))) return os;
          const Es = ((ss, Cs) => {
              const ts = Cs => ss.getEnabledCandidates(Cs).filter((ss => !ss.closest("[data-pad-tabs]")));
              for (const ks of (0, sC.f)(Cs)) {
                const ss = ts(ks);
                if (ss.length > 0) return ss
              }
              return ts(Cs)
            })(ss, Cs).filter((ss => !ts.has(ss))),
            Ps = Ft(Es.map((ss => ss.getBoundingClientRect())));
          return Ps >= 0 ? Es[Ps] : null
        }), 3e3)
      },
      it = (ss, Cs, ts, ks) => {
        var os;
        const Es = ((ss, Cs) => {
          if (0 === ss.length) return null;
          const ts = ss.findIndex((ss => "true" === ss.dataset.padSelected));
          return ts < 0 ? Cs > 0 ? ss[0] : ss[ss.length - 1] : ss[(ts + Cs + ss.length) % ss.length]
        })([...ts.querySelectorAll("[data-pad-tab]")].filter((ss => (0, sC.n)(ss) && !(0, sC.r)(ss))), ks);
        if (!Es) return;
        const Ps = null !== (os = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== os ? os : null,
          Os = !(null === Ps || void 0 === Ps || !Ps.isConnected) && ts.contains(Ps),
          zs = ss && !Os ? new Set(ss.getEnabledCandidates(Cs)) : null;
        (0, Qs.d)(Es), ss && (zs ? Wt(ss, Cs, zs, ts) : ss.setFocus(Es, {
          byUser: !0
        }))
      },
      rt = ss => {
        var Cs;
        const ts = Ks(null !== (Cs = Gs(ss, "x")) && void 0 !== Cs ? Cs : ss),
          ks = (0, sC.c)(ss).filter((ss => !(0, sC.r)(ss))),
          os = ks.filter((ss => Rs(ss.getBoundingClientRect(), ts)));
        return (os.length > 0 ? os : ks).sort(((ss, Cs) => Gt(ss.getBoundingClientRect(), Cs.getBoundingClientRect())))
      },
      Zt = (ss, Cs, ts) => {
        const ks = [...Cs.querySelectorAll("[data-pad-row]")].filter(sC.n),
          os = ss.getFocused(),
          Es = os ? ks.findIndex((ss => ss.contains(os))) : -1;
        let Ps = 0,
          Os = ts > 0 ? 0 : ks.length - 1;
        if (Es >= 0 && os) Ps = Math.max(0, rt(ks[Es]).indexOf(os)), Os = Es + ts;
        else if (os) {
          const ss = os.getBoundingClientRect(),
            Cs = ks.map((Cs => {
              const ks = Cs.getBoundingClientRect();
              return ts > 0 ? ks.top >= ss.top : ks.bottom <= ss.bottom
            }));
          Os = ts > 0 ? Cs.indexOf(!0) : Cs.lastIndexOf(!0)
        }
        for (let zs = Os; zs >= 0 && zs < ks.length; zs += ts) {
          const Cs = rt(ks[zs]);
          if (Cs.length > 0) return void ss.setFocus(Cs[Math.min(Ps, Cs.length - 1)], {
            byUser: !0
          })
        }
      },
      Qt = (ss, Cs, ts) => {
        var ks, os;
        const Es = null !== (ks = null === ss || void 0 === ss ? void 0 : ss.getFocused()) && void 0 !== ks ? ks : null,
          Ps = null !== Es && void 0 !== Es && Es.closest("[data-pad-row]") ? "x" : "y",
          Os = null !== (os = Es ? Gs(Es, Ps, Cs) : null) && void 0 !== os ? os : Fs(Cs, Ps);
        if (!Os) return;
        const zs = Es ? (0, Qs.E)(Es) : null;
        if (cs(Os, Ps, ts * ("y" === Ps ? Os.clientHeight : Os.clientWidth) * .85), !ss || !zs) return;
        const hs = Ks(Os),
          ps = ss.getEnabledCandidates(Cs).filter((ss => Os.contains(ss) && Rs(ss.getBoundingClientRect(), hs))),
          xs = Vt(zs, ps.map((ss => ss.getBoundingClientRect())));
        xs >= 0 && ss.setFocus(ps[xs], {
          scroll: !1,
          byUser: !0
        })
      };
    let Jt = null;
    const It = (ss, Cs) => {
        var ts, ks;
        const os = Cs.querySelector("[data-pad-friends-column]"),
          Es = ss.getFocused();
        if (!os || !Es || !os.contains(Es)) return !1;
        const Ps = ss.getEnabledCandidates(Cs).filter((ss => !os.contains(ss))),
          Os = Vt((0, Qs.E)(Es), Ps.map((ss => ss.getBoundingClientRect()))),
          zs = null === (ts = Jt) || void 0 === ts ? void 0 : ts.deref();
        return ss.setFocus(null !== zs && void 0 !== zs && zs.isConnected ? zs : null !== (ks = Ps[Os]) && void 0 !== ks ? ks : null, {
          byUser: !0
        }), !0
      },
      Yt = ss => {
        const Cs = (0, ps.j)(ss);
        return (0, fs.B)(Cs) || xt.y.some((ss => (0, ps.j)(ss) === Cs)) ? null : Cs
      },
      dt = (ss, Cs) => {
        const ts = Yt(Cs);
        return null !== ts && ss.wasPressed(ts)
      },
      et = function(ss, Cs, ts) {
        let ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const os = (ss => {
            var Cs, ts;
            return null !== (Cs = null === (ts = yt(ss)) || void 0 === ts ? void 0 : ts.querySelector("[data-pad-tab][data-pad-selected='true']")) && void 0 !== Cs ? Cs : null
          })(Cs),
          Es = ss && os ? new Set(ss.getEnabledCandidates(Cs)) : null;
        (0, zt.e)(), ts === ht.l.SETTINGS && (0, pt.k)(zs.c.get("openEverythingMenuName")) ? zs.c.set({
          openEverythingMenuName: ts
        }) : (0, pt.K)((0, Ut.c)("padMenuShortcut"), ts, ks), ss && Es && os && Wt(ss, Cs, Es, os.closest("[data-pad-tabs]"))
      },
      Nt = ss => null !== ss.closest(".Dropdown-root") || null !== ss.querySelector(".Dropdown-root.is-open"),
      mt = ss => null !== (0, gt.d)() && "popup" !== ss.layer.kind && !yt(ss.root) && !Nt(ss.root),
      jt = (0, Hs.b)(fs.V),
      sk = (0, Hs.b)(fs.V),
      Ck = (ss, Cs, ts) => {
        if (((ss, Cs) => {
            const ts = (0, ps.j)("chat");
            return Kt(Cs) && ss.isHeld(ts) ? "hold" === Rt.update(ss.wasPressed(ts), ss.isHeld(ts), performance.now(), Ts.b[(0, Ds.m)().tapHoldTime].wheelMs) && (xs.e.consumeButton(ts), hs.j.vx(ct.p), !0) : (Rt.release(), !1)
          })(Cs, ts.layer.kind)) return !0;
        const ks = ts.root;
        for (const [Ps, Os] of [
            ["menuTabPrevious", -1],
            ["menuTabNext", 1]
          ])
          if (Cs.wasPressed((0, ps.j)(Ps))) {
            const Cs = Nt(ks) ? null : yt(ks);
            if (Cs) it(ss, ks, Cs, Os);
            else if (mt(ts)) {
              var os;
              const Cs = ss ? new Set(ss.getEnabledCandidates(ks)) : null;
              null !== (os = (0, gt.d)()) && void 0 !== os && os(Os) && ss && Cs && Wt(ss, ks, Cs, null)
            } else ss && Zt(ss, ks, Os);
            return !0
          } for (const [Ps, Os, zs] of [
            ["menuPageUp", -1, jt],
            ["menuPageDown", 1, sk]
          ]) {
          const ts = (0, ps.j)(Ps);
          if (Cs.wasPressed(ts) && zs.reset(), zs.update(Cs.isHeld(ts), performance.now())) return Qt(ss, ks, Os), !0
        }
        const Es = "popup" === ts.layer.kind;
        return dt(Cs, "pause") ? (Es || (0, pt.t)() && "menu" !== ts.layer.kind || et(ss, ks, (0, pt.t)() ? ht.l.SETTINGS : (0, Lt.e)()), !0) : !!dt(Cs, "leaderboard") && ("home" === ts.layer.kind ? (ss => {
          const Cs = [...ss.querySelectorAll("[data-pad-notifications]")].find(sC.n);
          Cs && (0, Qs.d)(Cs)
        })(ks) : Es || et(ss, ks, ht.l.LOBBY_LEADERBOARD, "inGame" === zs.c.get("gameState")), !0)
      },
      tk = (ss, Cs, ts) => {
        if (Ck(ss, Cs, ts)) return !0;
        const ks = "home" === ts.layer.kind;
        if (Cs.wasPressed((0, ps.j)("menuSecondary"))) {
          const Cs = ss.getFocused(),
            os = Cs ? ft(Cs) : null;
          if (os) return (0, Qs.d)(os), !0;
          if (ks) {
            const Cs = ts.root.querySelector("[data-pad-search] input");
            return Cs && (0, sC.q)(Cs, ts.root) ? (ss.setFocus(Cs, {
              byUser: !0
            }), (0, Qs.d)(Cs)) : zs.c.set({
              searchOpen: !0
            }), !0
          }
        }
        return !(!ks || !dt(Cs, "inventory")) && (((ss, Cs) => {
          var ts, ks;
          const os = Cs.querySelector("[data-pad-friends-column]");
          if (!os || !(0, sC.n)(os)) return void(0, pt.K)((0, Ut.c)("padMenuShortcut"), ht.l.SOCIAL);
          if (It(ss, Cs)) return;
          const Es = null !== (ts = null === (ks = os.querySelector("[data-pad-friends-start]")) || void 0 === ks ? void 0 : ks.getBoundingClientRect().top) && void 0 !== ts ? ts : -1 / 0,
            Ps = ss.getEnabledCandidates(os),
            Os = Ps.filter((ss => ss.getBoundingClientRect().top >= Es)),
            zs = Os.length > 0 ? Os : Ps,
            hs = Ft(zs.map((ss => ss.getBoundingClientRect())));
          ss.setFocus(hs >= 0 ? zs[hs] : null, {
            byUser: !0
          })
        })(ss, ts.root), !0)
      },
      kk = ss => {
        var Cs, ts, ks;
        const os = (0, Qs.G)(ss);
        if (null !== os) return os;
        const Es = (null !== (Cs = null !== (ts = null !== (ks = ss.getAttribute("aria-label")) && void 0 !== ks ? ks : ss.getAttribute("title")) && void 0 !== ts ? ts : ss.textContent) && void 0 !== Cs ? Cs : "").replace(/\s+/g, " ").trim();
        return Es ? `${ss.tagName}:${Es.slice(0,100)}` : null
      };
    class Ek {
      constructor() {
        this.remembered = new Map, this.history = []
      }
      enter(ss) {
        const Cs = this.history.indexOf(ss);
        if (Cs >= 0) {
          for (const ss of this.history.splice(Cs + 1)) this.remembered.delete(ss);
          return !0
        }
        return this.remembered.delete(ss), this.history.push(ss), this.history.length > 32 && this.forget(this.history[0]), !1
      }
      forget(ss) {
        this.remembered.delete(ss);
        const Cs = this.history.indexOf(ss);
        Cs >= 0 && this.history.splice(Cs, 1)
      }
      remember(ss, Cs, ts, ks) {
        const os = kk(Cs),
          Es = (0, Qs.G)(Cs),
          Ps = null !== Es && ((ss, Cs) => {
            let ts = 0;
            for (const ks of ss.querySelectorAll("[data-pad-key], [href]"))
              if ((ks.getAttribute("data-pad-key") === Cs || ks.getAttribute("href") === Cs) && (ts++, ts > 1)) return !0;
            return !1
          })(ts, Es) ? Math.max(0, this.twins(ks(), Es).indexOf(Cs)) : 0;
        this.remembered.set(ss, {
          element: new WeakRef(Cs),
          identity: os,
          ordinal: Ps
        })
      }
      has(ss) {
        return this.remembered.has(ss)
      }
      recall(ss, Cs) {
        var ts, ks;
        const os = this.remembered.get(ss);
        if (!os) return null;
        const Es = os.element.deref();
        if (Es && Cs.includes(Es)) return Es;
        if (null === os.identity) return null;
        const Ps = this.twins(Cs, os.identity);
        return null !== (ts = null !== (ks = Ps[os.ordinal]) && void 0 !== ks ? ks : Ps[0]) && void 0 !== ts ? ts : null
      }
      twins(ss, Cs) {
        return ss.filter((ss => kk(ss) === Cs))
      }
    }
    var Pk = ts(1489);
    const Ok = ss => {
        const Cs = [];
        let ts = ss;
        for (; ts && ts !== document.body;) {
          const ss = getComputedStyle(ts).zIndex;
          "auto" !== ss && Cs.push(Number(ss) || 0), ts = ts.parentElement
        }
        return Cs.reverse()
      },
      zk = (ss, Cs) => {
        const ts = ((ss, Cs) => {
          const ts = Math.max(ss.length, Cs.length);
          for (let Es = 0; Es < ts; Es++) {
            var ks, os;
            const ts = (null !== (ks = ss[Es]) && void 0 !== ks ? ks : 0) - (null !== (os = Cs[Es]) && void 0 !== os ? os : 0);
            if (0 !== ts) return ts
          }
          return 0
        })(Ok(ss), Ok(Cs));
        if (0 !== ts) return ts > 0;
        if (ss.contains(Cs)) return !1;
        if (Cs.contains(ss)) return !0;
        const ks = ss.compareDocumentPosition(Cs);
        return !!(ks & Node.DOCUMENT_POSITION_PRECEDING) || !(ks & Node.DOCUMENT_POSITION_FOLLOWING) && null
      },
      hk = (ss, Cs) => {
        var ts;
        return null !== (ts = zk(ss.root, Cs.root)) && void 0 !== ts ? ts : ss.order > Cs.order
      },
      pk = (ss, Cs) => Cs.some((Cs => !Cs.contains(ss) && !ss.contains(Cs) && !0 === zk(Cs, ss)));
    let xk = null,
      Dk = null,
      qk = -1;
    const fk = () => {
        var ss;
        const Cs = null === (ss = document.timeline) || void 0 === ss ? void 0 : ss.currentTime,
          ts = "number" === typeof Cs ? Cs : null;
        if (null !== ts && ts === Dk && qk === (0, Pk.c)()) return xk;
        let ks = null;
        const os = [],
          Es = [...document.querySelectorAll("[data-pad-covers]")].filter(sC.n);
        for (const Ps of (0, Pk.e)()) {
          const ss = Ps.getRoot(),
            Cs = !!ss && (0, sC.n)(ss) && !pk(ss, Es);
          if (Ps.shown && !Cs && os.push(Ps), Ps.shown = Cs, !ss || !Cs) continue;
          const ts = {
            layer: Ps,
            root: ss,
            order: Ps.order
          };
          ks && !hk(ts, ks) || (ks = ts)
        }
        xk = ks, Dk = ts, qk = (0, Pk.c)();
        for (const Ps of os)(0, Pk.f)(Ps);
        return xk
      },
      Hk = () => {
        const ss = fk();
        return !(null === ss || void 0 === ss || !ss.layer.close) && (ss.layer.close(), Dk = null, !0)
      },
      Tk = () => {
        var ss, Cs;
        return null !== (ss = null === (Cs = fk()) || void 0 === Cs ? void 0 : Cs.root) && void 0 !== ss ? ss : null
      },
      Mk = ss => ss ? {
        ...ss,
        root: Tk()
      } : null;
    let wk = null,
      Xk = null,
      Ak = (0, Ds.m)().menuNavigation,
      Sk = null;
    const uk = new Ss;
    let nk = null;
    hs.j.subscribe(Ds.i, (() => {
      const ss = (0, Ds.m)().menuNavigation;
      ss !== Ak && (Ak = ss, wk = null, Xk = null)
    }));
    const vk = () => {
        var ss;
        return null !== (ss = wk) && void 0 !== ss ? ss : (0, Ds.m)().menuNavigation
      },
      lk = ss => {
        if (Fk()) {
          if (Sk = Mk(ss), "hybrid" === vk()) return uk.lock(), void(Xk = Xk ? null : Tk());
          wk = "focus" === vk() ? "cursor" : "focus"
        }
      },
      Vk = () => {
        const ss = Sk;
        return Sk = null, ss
      };
    let Gk = {
      root: null,
      firstSeenMs: -1 / 0,
      atMs: -1 / 0,
      has: !1
    };
    const ak = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        const ts = Gk.root === ss,
          ks = ts ? Gk.firstSeenMs : Cs,
          os = Gk.has || Cs - ks > 1e3;
        return (!ts || !os || Cs - Gk.atMs > 250) && (Gk = {
          root: ss,
          firstSeenMs: ks,
          atMs: Cs,
          has: (0, sC.g)(ss)
        }), Gk.has
      },
      Fk = () => {
        const ss = Tk();
        return null !== ss && ak(ss)
      },
      Bk = () => {
        const ss = fk();
        return Xk && (null === ss || void 0 === ss ? void 0 : ss.root) !== Xk && (Xk = null), (ss => {
          let {
            mode: Cs,
            hasLayer: ts,
            hasCandidates: ks,
            hybridCursorEngaged: os
          } = ss;
          return ts ? "cursor" !== Cs && ks() ? "hybrid" === Cs && os ? "cursor" : "focus" : "cursor" : null
        })({
          mode: vk(),
          hasLayer: null !== ss,
          hasCandidates: () => null !== ss && ak(ss.root),
          hybridCursorEngaged: null !== Xk
        })
      },
      bk = () => "hybrid" === vk() && Fk(),
      ck = "pad-focused";
    var Kk = ts(5991),
      Rk = ts(6905);
    const Lk = "[data-pad-destructive]",
      gk = `${Lk}, [data-pad-back]`,
      Uk = ss => ({
        rect: ss.getBoundingClientRect(),
        destructive: ss.matches(Lk),
        closes: null !== ss.closest("[data-pad-close-button]"),
        unavailable: ss.matches("[data-pad-unavailable]")
      }),
      yk = ss => {
        let {
          destructive: Cs,
          closes: ts,
          unavailable: ks
        } = ss;
        return Cs ? ts ? 2 : 3 : ks ? 1 : 0
      },
      Wk = ss => {
        let Cs = -1;
        for (let ts = 0; ts < ss.length; ts++) {
          if (Cs < 0) {
            Cs = ts;
            continue
          }
          const ks = ss[ts],
            os = ss[Cs];
          yk(ks) === yk(os) ? Gt(ks.rect, os.rect) < 0 && (Cs = ts) : yk(ks) < yk(os) && (Cs = ts)
        }
        return Cs
      },
      ik = "[data-pad-tabs]",
      rk = "[data-pad-tab]",
      Zk = (ss, Cs) => {
        const ts = ss.querySelector(`${rk}[data-pad-selected='true']`);
        return ts && Cs.includes(ts) ? ts : null
      },
      Qk = (ss, Cs) => {
        let ts = Cs;
        for (let ks = Cs.parentElement; ks && !ks.contains(ss); ks = ks.parentElement) ts = ks;
        return ts
      };
    class Jk {
      constructor() {
        this.contentReturn = null
      }
      redirect(ss, Cs, ts, ks) {
        var os, Es;
        const Ps = ss.closest(ik),
          Os = Cs.closest(ik);
        var zs;
        if (Os && Os !== Ps) return Ps || (this.contentReturn = new WeakRef(ss)), null !== (zs = Zk(Os, ts)) && void 0 !== zs ? zs : Cs;
        if (!Ps || Os) return Cs;
        const hs = Qk(ss, Cs),
          ps = null === (os = this.contentReturn) || void 0 === os ? void 0 : os.deref();
        return ps && hs.contains(ps) && ts.includes(ps) ? ps : null !== (Es = this.pickRegionStart(hs, Gs(Cs, "y", ks), ts)) && void 0 !== Es ? Es : Cs
      }
      findTabContent(ss, Cs, ts) {
        const ks = ss.closest(ik);
        if (!ks || !ss.matches(rk) || ks.contains(Cs)) return null;
        const os = Cs.closest(ik);
        if (os && Number(os.dataset.padTabs) <= Number(ks.dataset.padTabs)) return null;
        const Es = Qk(ss, Cs);
        return ts.some((ss => Es.contains(ss) && !ss.closest(gk))) || !Cs.closest(gk) ? Es : null
      }
      pickContentStart(ss, Cs, ts) {
        return this.contentReturn = null, this.pickRegionStart(ss, Gs(ss, "y", ts), Cs)
      }
      pickReplacedContentStart(ss, Cs, ts, ks) {
        if (!Cs.contains(ss)) return null;
        const os = Qk(Cs, ss),
          Es = ts.filter((ss => Cs.contains(ss) && !os.contains(ss) && !ss.closest(gk)));
        return 0 === Es.length ? null : (this.contentReturn = null, this.pickRegionStart(Cs, Gs(Es[0], "y", ks), Es))
      }
      backToStrip(ss, Cs, ts) {
        if (ss.closest(ik)) return null;
        const ks = yt(ts);
        for (const os of ts.querySelectorAll(ik)) {
          if (Number(os.dataset.padTabs) <= 1 || os === ks) continue;
          const Es = Zk(os, Cs),
            Ps = Es ? Qk(ss, os).parentElement : null;
          if (Es && Ps && Ps !== ts && ts.contains(Ps)) return this.contentReturn = new WeakRef(ss), Es
        }
        return null
      }
      pickRegionStart(ss, Cs, ts) {
        const ks = Ks(Cs),
          os = ss => {
            const Cs = ts.filter((Cs => ss.contains(Cs) && !Cs.closest(ik) && Rs(Cs.getBoundingClientRect(), ks))),
              os = Wk(Cs.map(Uk));
            return os >= 0 ? Cs[os] : null
          };
        for (const Es of (0, sC.f)(ss)) {
          const ss = os(Es);
          if (ss) return ss
        }
        for (const Es of ss.querySelectorAll(ik)) {
          const ss = Zk(Es, ts);
          if (ss) return ss
        }
        return os(ss)
      }
    }
    const Ik = "[data-pad-default-focus], .Dropdown-option.is-selected",
      Yk = ".Dropdown-root.is-open > .Dropdown-menu",
      dk = "[data-pad-no-step-in]",
      ek = "[data-pad-tabs]",
      Nk = "[data-pad-press-area]",
      mk = ss => {
        let Cs = ss;
        for (let ts = 0; Cs && ts <= 4; ts++, Cs = Cs.parentElement) {
          const ts = Cs.querySelector(".CircleInfo");
          if (ts) return Cs === ss || Cs.querySelectorAll(sC.b).length <= 1 ? ts : null;
          if (Cs !== ss && Cs.querySelectorAll(sC.b).length > 1) return null
        }
        return null
      },
      jk = (ss, Cs, ts) => {
        (0, Qs.t)(ss, Cs, ts);
        const ks = null !== ss && void 0 !== ss && ss.isConnected ? mk(ss) : null,
          os = mk(Cs);
        ks !== os && (0, Qs.t)(ks, os, os ? (0, Qs.E)(os) : ts, {
          leaveBelow: ss,
          enterBelow: Cs
        })
      },
      so = ss => ss.getBoundingClientRect(),
      Co = (ss, Cs, ts) => {
        const ks = new Set(ts);
        for (let os = ss; os; os = os === Cs ? null : os.parentElement)
          if (ks.has(os)) return os;
        return null
      },
      to = (ss, Cs) => !ss.root || ss.root === Cs || Cs.matches(Yk) && ss.root.contains(Cs);
    const ko = new class {
      constructor() {
        this.focused = null, this.layerKey = null, this.layerRoot = null, this.memory = new Ek, this.tabStripNav = new Jk, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.confirmPressedOn = null, this.confirmRepeatKey = null, this.confirmRepeated = !1, this.confirmRepeat = (0, Hs.b)(fs.q), this.dpadRepeats = new Map(fs.w.map((ss => [ss, (0, Hs.b)(fs.z)]))), this.stickRepeat = new fs.b((0, Hs.b)(fs._)), this.lastRefocusCheckMs = -1 / 0, this.enteredLayerAtMs = 0, this.lastFocusedCentre = null, this.lastActivatedKey = null, this.lastActivated = null, this.lastActivatedAtMs = -1 / 0, this.pendingFocus = null, this.tabOpenWait = null, this.retryMove = null, this.scrollRemainder = {
          x: 0,
          y: 0
        }, this.wasActive = !1, this.layerKind = null, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.listeners = new Set, this.dropdownLayers = new WeakMap, this.dropdownLayerCounter = 0
      }
      install() {
        const ss = xs.e.register({
            name: "focus",
            isActive: () => (0, qs.h)() && "focus" === Bk(),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.deactivate()
            },
            wakePressActs: ss => (0, xs.h)(ss) || ss === (0, ps.j)("menuConfirm") && (0, Qs.M)((0, qs.b)())
          }),
          Cs = (0, Pk.j)((ss => {
            const Cs = (0, Pk.m)(ss);
            null === ss.memoryKey && this.memory.forget(Cs), Cs === this.layerKey && (this.layerKey = null)
          }));
        let ts = -1 / 0;
        const ks = Ps.h.onFrame((ss => {
            (0, qs.h)() || ss.timestampMs - ts < 100 || (ts = ss.timestampMs, fk())
          })),
          os = ss => {
            ss.isTrusted && ss.target instanceof Element && Ps.h.getActivePad() && this.noteChosenStop(ss.target)
          };
        return document.addEventListener("click", os, !0), () => {
          ss(), Cs(), ks(), document.removeEventListener("click", os, !0), this.deactivate()
        }
      }
      noteChosenStop(ss) {
        var Cs, ts;
        const ks = fk();
        if (!ks || !ks.root.contains(ss)) return;
        const os = null !== (Cs = null === (ts = ss.closest(".Dropdown-root")) || void 0 === ts ? void 0 : ts.querySelector(".Dropdown-control")) && void 0 !== Cs ? Cs : ss,
          Es = Co(os, ks.root, this.getEnabledCandidates(ks.root));
        if (!Es) return;
        const Ps = (0, Pk.m)(ks.layer);
        Ps === this.layerKey && ks.root === this.layerRoot || this.beginLayer(ks, Ps), this.wasActive ? this.setFocus(Es, {
          scroll: !1,
          byUser: !0
        }) : (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1, this.focused = Es, this.lastFocusedCentre = (0, Qs.E)(Es), this.rememberFocus(Es), this.notify())
      }
      getFocused() {
        return this.focused
      }
      isActive() {
        return this.wasActive
      }
      onChange(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
      deactivate() {
        var ss;
        if (this.wasActive) {
          this.wasActive = !1, this.layerKind = null, this.confirmPressedOn = null, this.retryMove = null, this.pendingFocus = null;
          for (const ss of this.dpadRepeats.values()) ss.reset();
          this.stickRepeat.reset(), null !== (ss = this.focused) && void 0 !== ss && ss.isConnected && jk(this.focused, null, (0, Qs.E)(this.focused)), this.notify()
        }
      }
      setFocus(ss) {
        var Cs;
        let {
          scroll: ts = !0,
          byUser: ks = !1
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ks && (this.pendingFocus = null, this.movedInLayer = !0, this.restoredFromMemory = !1, this.restoreOnFocusLoss = !1), ss === this.focused) return;
        const os = null !== (Cs = this.focused) && void 0 !== Cs && Cs.isConnected ? this.focused : null;
        if (this.focused = ss, ss) {
          ts && (ss.classList.add(ck), ss.scrollIntoView({
            block: "nearest",
            inline: "nearest",
            behavior: "instant"
          })), ks && ((ss, Cs) => {
            const ts = Cs.closest("[data-pad-friends-column]");
            ts && ss && !ts.contains(ss) && (Jt = new WeakRef(ss))
          })(os, ss);
          const Cs = (0, Qs.E)(ss);
          this.lastFocusedCentre = Cs, this.movedInLayer && this.rememberFocus(ss), jk(os, ss, Cs), "false" === ss.getAttribute("aria-pressed") && ss.closest("[data-pad-select-on-focus]") && (0, Qs.d)(ss)
        } else os && jk(os, null, (0, Qs.E)(os));
        this.notify()
      }
      rememberFocus(ss) {
        const Cs = this.layerRoot;
        this.layerKey && Cs && this.memory.remember(this.layerKey, ss, Cs, (() => this.getEnabledCandidates(Cs)))
      }
      noteCursorActivation(ss) {
        const Cs = fk();
        if (!Cs || !Cs.root.contains(ss)) return;
        const ts = this.getEnabledCandidates(Cs.root),
          ks = new Set(ts);
        let os = ss;
        for (; os && !ks.has(os);) os = os === Cs.root ? null : os.parentElement;
        if (!(os instanceof HTMLElement)) return;
        const Es = (0, Pk.m)(Cs.layer);
        this.memory.enter(Es), this.memory.remember(Es, os, Cs.root, (() => ts))
      }
      notePageEnteredByCursor(ss) {
        return this.memory.enter(ss)
      }
      recallStop(ss, Cs) {
        return this.findRemembered(ss, Cs)
      }
      focusWhenFound(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.pendingFocus = {
          find: ss,
          untilMs: performance.now() + Cs,
          holdWhile: ts
        }
      }
      getEnabledCandidates(ss) {
        return (0, sC.c)(ss).filter((ss => !(0, sC.r)(ss)))
      }
      onFrame(ss) {
        var Cs;
        const ts = fk();
        if (!ts) return;
        const ks = null !== (Cs = this.findOpenDropdown(ts)) && void 0 !== Cs ? Cs : ts,
          os = performance.now(),
          Es = (0, Pk.m)(ks.layer);
        if (Es !== this.layerKey || ks.root !== this.layerRoot) {
          const Cs = this.focused;
          if (null !== this.layerKey && ks.root === this.layerRoot && Cs && (0, sC.q)(Cs, ks.root)) this.continueLayer(Es, Cs), this.wasActive || this.resume(ks.root, os);
          else {
            const Cs = !this.wasActive && !ss.wokeDevice,
              Ps = "death" === this.layerKind || Cs,
              Os = this.enterLayer(ks, Es);
            "popup" !== ks.layer.kind || ks !== ts || Os ? "menu" === ks.layer.kind && Ps && "inGame" === zs.c.get("gameState") && !(0, zt.f)(3e3) && (this.pressGuardExtends = !0, this.pressGuardUntilMs = os + Kk.d) : (this.pressGuardExtends = Cs, this.pressGuardUntilMs = os + (Cs ? Kk.d : Ps ? 500 : 250))
          }
        } else this.wasActive || this.resume(ks.root, os);
        if (this.layerKind = ks.layer.kind, this.wasActive || (this.wasActive = !0, this.notify()), ss.wokeDevice && this.focusPointedStop(ks.root), this.validateFocus(ks, os), os < this.pressGuardUntilMs && this.pressGuardExtends && (ss.wasPressed((0, ps.j)("menuConfirm")) || ss.wasPressed((0, ps.j)("menuBack"))) && (this.pressGuardUntilMs = os + Kk.d), os >= this.pressGuardUntilMs && this.handleButtons(ss, ks)) return;
        const Ps = "hybrid" === vk();
        if (Ps && (ss => {
            const Cs = Tk();
            return Cs !== nk && (nk = Cs, uk.lock()), uk.update(ss, (0, Ds.m)().moveDeadzone)
          })(ss.leftStick)) return Os = this.getHandoff(), Sk = Mk(Os), Xk = Tk(), void xs.e.handOffHeldInput();
        var Os;
        this.handleDirections(ss, ks, os, !Ps), this.handleScroll(ss, ks)
      }
      findOpenDropdown(ss) {
        const Cs = ss.root.querySelector(Yk);
        if (!Cs || !(0, sC.n)(Cs)) return null;
        let ts = this.dropdownLayers.get(Cs);
        return ts || (this.dropdownLayerCounter++, ts = {
          id: `dropdown-${this.dropdownLayerCounter}`,
          kind: ss.layer.kind,
          getRoot: () => Cs,
          close: () => {
            (0, Qs.m)(Cs)
          },
          memoryKey: null
        }, this.dropdownLayers.set(Cs, ts)), {
          layer: ts,
          root: Cs,
          order: ss.order
        }
      }
      focusPointedStop(ss) {
        const Cs = (0, qs.b)(),
          ts = Cs ? document.elementFromPoint(Cs.x, Cs.y) : null;
        if (!ts || !ss.contains(ts)) return;
        const ks = Co(ts, ss, this.getEnabledCandidates(ss));
        ks && this.setFocus(ks, {
          scroll: !1,
          byUser: !0
        })
      }
      enterLayer(ss, Cs) {
        const ts = this.beginLayer(ss, Cs),
          ks = Vk();
        return ks && to(ks, ss.root) ? (this.takeOver(ss.root, ks, this.enteredLayerAtMs), ts) : (this.restoreLayerFocus(ss.root, ts), ts)
      }
      beginLayer(ss, Cs) {
        return this.layerKey = Cs, this.layerRoot = ss.root, this.lastActivatedKey = null, this.movedInLayer = !1, this.scrolledInLayer = !1, this.restoreOnFocusLoss = !1, this.retryMove = null, this.pendingFocus = null, this.confirmPressedOn = null, this.lastRefocusCheckMs = -1 / 0, this.pressGuardUntilMs = -1 / 0, this.pressGuardExtends = !1, this.enteredLayerAtMs = performance.now(), this.lastFocusedCentre = null, this.memory.enter(Cs)
      }
      restoreLayerFocus(ss, Cs) {
        const ts = Cs && this.layerKey ? this.findRemembered(ss, this.layerKey) : null;
        this.restoredFromMemory = null !== ts, this.setFocus(null !== ts && void 0 !== ts ? ts : this.pickInitial(ss, {
          waitForContent: !0
        }))
      }
      continueLayer(ss, Cs) {
        this.layerKey = ss;
        const ts = this.memory.enter(ss);
        this.restoreOnFocusLoss = ts, this.movedInLayer && !ts && this.rememberFocus(Cs)
      }
      resume(ss, Cs) {
        var ts;
        const ks = Vk();
        ks && to(ks, ss) ? this.takeOver(ss, ks, Cs) : null !== (ts = this.focused) && void 0 !== ts && ts.isConnected && jk(null, this.focused, (0, Qs.E)(this.focused))
      }
      pickPreferred(ss) {
        var Cs;
        return null !== (Cs = this.layerKey ? this.findRemembered(ss, this.layerKey) : null) && void 0 !== Cs ? Cs : this.pickInitial(ss, {
          waitForContent: !0
        })
      }
      findRemembered(ss, Cs) {
        return this.memory.has(Cs) ? this.memory.recall(Cs, this.getEnabledCandidates(ss)) : null
      }
      getHandoff() {
        var ss, Cs, ts;
        const ks = null !== (ss = this.focused) && void 0 !== ss && ss.isConnected ? this.focused : null,
          os = null !== (Cs = this.layerRoot) && void 0 !== Cs && Cs.isConnected ? this.layerRoot : null;
        return {
          point: ks ? (0, Qs.E)(ks) : null !== (ts = this.lastFocusedCentre) && void 0 !== ts ? ts : this.getLayerStartPoint(os),
          element: ks,
          direction: null
        }
      }
      getLayerStartPoint(ss) {
        if (!ss) return {
          x: window.innerWidth / 2,
          y: window.innerHeight / 2
        };
        const Cs = this.pickInitial(ss, {
          includeDisabled: !0
        });
        return (0, Qs.E)(null !== Cs && void 0 !== Cs ? Cs : ss)
      }
      takeOver(ss, Cs, ts) {
        const {
          element: ks,
          direction: os,
          point: Es
        } = Cs, Ps = ks instanceof HTMLElement && (0, sC.q)(ks, ss) ? ks : null;
        if (!os) {
          const Cs = this.focused;
          return Ps ? this.setFocus(Ps, {
            scroll: !1,
            byUser: !0
          }) : this.focusNearest(ss, Es), void(this.focused && this.focused === Cs && this.focused.isConnected && jk(null, this.focused, (0, Qs.E)(this.focused)))
        }
        if (this.dpadRepeats.get(os).update(!0, ts), Ps) return this.setFocus(Ps, {
          scroll: !1,
          byUser: !0
        }), void this.move(ss, os, ts, !0);
        const Os = this.getEnabledCandidates(ss),
          zs = Os.map(so),
          hs = St(new DOMRect(Es.x, Es.y, 0, 0), zs, os),
          ps = hs >= 0 ? hs : Vt(Es, zs);
        this.setFocus(ps >= 0 ? Os[ps] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      focusNearest(ss, Cs) {
        const ts = this.getEnabledCandidates(ss),
          ks = Vt(Cs, ts.map(so));
        this.setFocus(ks >= 0 ? ts[ks] : this.pickInitial(ss), {
          byUser: !0
        })
      }
      pickDefault(ss) {
        let {
          includeDisabled: Cs = !1,
          exclude: ts = null
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const ks = [...ss.querySelectorAll(Ik)].filter((ks => (null === ts || void 0 === ts || !ts.has(ks)) && (Cs ? (0, sC.s)(ks, ss) : (0, sC.q)(ks, ss)))),
          os = Wk(ks.map(Uk));
        return os >= 0 ? ks[os] : null
      }
      pickNewAreaStart(ss, Cs) {
        const ts = [...ss.querySelectorAll(Nk)].filter(sC.n);
        for (const ks of [...(0, sC.f)(ss), ...ts]) {
          if (Cs.has(ks)) continue;
          const ss = this.getEnabledCandidates(ks),
            ts = Wk(ss.map(Uk));
          if (ts >= 0) return ss[ts]
        }
        return null
      }
      pickInitial(ss) {
        let {
          includeDisabled: Cs = !1,
          waitForContent: ts = !1,
          enteredAtMs: ks = this.enteredLayerAtMs
        } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const os = this.pickDefault(ss, {
          includeDisabled: Cs
        });
        if (os) return os;
        const Es = ss => Cs ? (0, sC.c)(ss) : this.getEnabledCandidates(ss);
        let Ps = [];
        for (const Ds of (0, sC.f)(ss))
          if (Ps = Es(Ds), Ps.length > 0) break;
        if (0 === Ps.length) {
          if (ts && performance.now() - ks < 1e4 && (0, sC.k)(ss)) return null;
          Ps = Es(ss)
        }
        const Os = Ps.map(so),
          zs = Ks(null),
          hs = Ps.filter(((ss, Cs) => Rs(Os[Cs], zs))),
          ps = hs.length > 0 ? hs : Ps,
          xs = Wk(ps.map(Uk));
        return xs >= 0 ? ps[xs] : null
      }
      validateFocus(ss, Cs) {
        if (this.pendingFocus) {
          var ts, ks;
          const os = this.pendingFocus.find();
          if (os && (0, sC.q)(os, ss.root)) return this.pendingFocus = null, void this.setFocus(os, {
            byUser: !0
          });
          Cs > this.pendingFocus.untilMs && (null === (ts = (ks = this.pendingFocus).holdWhile) || void 0 === ts || !ts.call(ks)) && (this.pendingFocus = null)
        }
        const os = this.focused,
          Es = !!os && (0, sC.q)(os, ss.root);
        if (!(!Es && os && os === this.lastActivated && Cs - this.lastActivatedAtMs < 5e3 && ss.root.contains(os) && (0, sC.n)(os) && (0, sC.r)(os))) {
          if (!Es && this.restoreOnFocusLoss && this.layerKey) return this.restoreOnFocusLoss = !1, this.movedInLayer = !1, this.scrolledInLayer = !1, this.enteredLayerAtMs = Cs, void this.restoreLayerFocus(ss.root, !0);
          if ((!Es || !this.movedInLayer && !this.scrolledInLayer) && !(Cs - this.lastRefocusCheckMs < (Es ? 200 : 50)))
            if (this.lastRefocusCheckMs = Cs, Es) {
              const ts = Cs - this.enteredLayerAtMs < 15e3 ? this.pickPreferred(ss.root) : null,
                ks = null !== ts && void 0 !== ts ? ts : this.restoredFromMemory ? null : this.pickDefault(ss.root);
              ks && ks !== os && this.setFocus(ks)
            } else {
              if (this.lastFocusedCentre && this.movedInLayer) {
                const Cs = this.pendingFocus;
                return this.focusNearest(ss.root, this.lastFocusedCentre), void(this.pendingFocus = Cs)
              }
              this.setFocus(this.pickPreferred(ss.root))
            }
        }
      }
      handleButtons(ss, Cs) {
        if (ss.wasPressed((0, ps.j)("menuToggleCursor"))) return lk(this.getHandoff()), !0;
        if (ss.wasPressed((0, ps.j)("menuBack"))) {
          const ss = (0, Qs.m)(Cs.root);
          return ss ? this.setFocus(ss, {
            byUser: !0
          }) : It(this, Cs.root) || ((0, Qs.f)(Cs.root) ? this.returnToOpener(Cs.root) : this.backToStrip(Cs.root) || Hk()), !0
        }
        const ts = (0, ps.j)("menuConfirm");
        var ks, os;
        ss.wasPressed(ts) && (this.confirmPressedOn = this.focused, this.confirmRepeatKey = null !== (ks = null === (os = this.focused) || void 0 === os ? void 0 : os.getAttribute("data-pad-repeat")) && void 0 !== ks ? ks : null, this.confirmRepeated = ss.wokeDevice, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now()));
        if (ss.wasReleased(ts)) {
          const ss = this.confirmPressedOn;
          if (this.confirmPressedOn = null, ss && !this.confirmRepeated && ss === this.focused && ss.isConnected && !(0, sC.r)(ss)) {
            const ts = ss.matches("[data-pad-tab]") ? ss.closest(ek) : null;
            ts ? this.enterTab(ss, ts, Cs.root, performance.now()) : this.activate(ss)
          }
          return !0
        }
        return this.repeatConfirm(ss, ts), tk(this, ss, Cs)
      }
      repeatConfirm(ss, Cs) {
        const ts = this.confirmPressedOn;
        ts && null !== this.confirmRepeatKey && ss.isHeld(Cs) && (ts === this.focused && ts.isConnected && !(0, sC.r)(ts) && ts.getAttribute("data-pad-repeat") === this.confirmRepeatKey ? ts.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.confirmRepeated = !0, this.activate(ts)) : this.confirmRepeatKey = null)
      }
      backToStrip(ss) {
        const Cs = this.focused;
        if (!(0, Ds.m)().menuBackToCategories) return !1;
        const ts = null !== Cs && void 0 !== Cs && Cs.isConnected ? this.tabStripNav.backToStrip(Cs, this.getEnabledCandidates(ss), ss) : null;
        return ts && this.setFocus(ts, {
          byUser: !0
        }), null !== ts
      }
      returnToOpener(ss) {
        const Cs = this.lastActivatedKey;
        Cs && (this.lastActivatedKey = null, this.focusWhenFound((() => {
          var ts;
          return null !== (ts = this.getEnabledCandidates(ss).find((ss => (0, Qs.G)(ss) === Cs))) && void 0 !== ts ? ts : null
        })))
      }
      activate(ss) {
        var Cs;
        if ((0, Rk.e)(ss) || (0, Qs.I)(ss)) return;
        this.lastActivatedKey = null !== (Cs = (0, Qs.G)(ss)) && void 0 !== Cs ? Cs : this.lastActivatedKey, this.lastActivated = ss, this.lastActivatedAtMs = performance.now(), this.rememberFocus(ss);
        const ts = this.layerRoot;
        if (ts) {
          const Cs = new Set(ts.querySelectorAll(Ik)),
            ks = new Set(ts.querySelectorAll(`[data-pad-initial-area], ${Nk}`)),
            os = this.lastActivatedAtMs;
          this.focusWhenFound((() => {
            var os;
            return (0, sC.q)(ss, ts) ? null : null !== (os = this.pickDefault(ts, {
              exclude: Cs
            })) && void 0 !== os ? os : this.pickNewAreaStart(ts, ks)
          }), 5e3, (() => ss.isConnected && (0, sC.r)(ss) && performance.now() - os < 6e4))
        }(0, Qs.d)(ss), (0, Qs.j)(ss)
      }
      handleDirections(ss, Cs, ts, ks) {
        const os = Kt(Cs.layer.kind) ? (0, ps.j)("chat") : null;
        for (const Os of fs.w) {
          this.dpadRepeats.get(Os).update(ss.isHeld(Os), ts) && (Os !== os || ss.wasPressed(Os)) && this.move(Cs.root, Os, ts, !0)
        }
        const Es = ks ? (0, fs.f)(ss.leftStick, (0, Ds.m)().moveDeadzone) : {
            x: 0,
            y: 0
          },
          Ps = this.stickRepeat.update((0, fs.cb)(Es), ts);
        if (Ps && this.move(Cs.root, Ps, ts, !0), this.retryMove && ts >= this.retryMove.atMs) {
          const {
            direction: ss
          } = this.retryMove;
          this.retryMove = null, this.move(Cs.root, ss, ts, !1)
        }
      }
      move(ss, Cs, ts, ks) {
        var os;
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (this.pendingFocus && this.pendingFocus === (null === (os = this.tabOpenWait) || void 0 === os ? void 0 : os.wait) && Cs === this.tabOpenWait.direction) return;
        this.pendingFocus = null;
        const Ps = this.focused;
        if (!Ps || !Ps.isConnected) {
          const Cs = this.pickInitial(ss);
          return void(Cs && this.setFocus(Cs, {
            byUser: !0
          }))
        }
        const Os = "Left" === Cs || "Right" === Cs,
          zs = Os ? (0, Rk.e)(Ps) : null;
        if (zs) return void zs.adjust("Left" === Cs ? -1 : 1);
        const hs = ss => null !== ss.closest("[data-pad-friends-column]"),
          ps = hs(Ps),
          xs = so(Ps),
          Ds = Os || Ps.closest(ek) ? null : (ss => {
            const Cs = new Map;
            return ts => {
              const ks = ts.closest(ek);
              if (!ks) return !1;
              let os = Cs.get(ks);
              if (void 0 === os) {
                const ts = so(ks);
                os = At(ss, ts) && (ts.right <= ss.left || ts.left >= ss.right), Cs.set(ks, os)
              }
              return os
            }
          })(xs),
          qs = null !== Ps.closest(dk),
          fs = this.getEnabledCandidates(ss).filter((ss => ss !== Ps && (Os || hs(ss) === ps) && !(null !== Ds && void 0 !== Ds && Ds(ss)) && (qs || !ss.closest(dk)))),
          Hs = fs.map(so),
          Ts = Gs(Ps, "y", ss),
          Ms = Ks(Ts);
        if (!Es && !Rs(xs, Ms)) {
          const ss = fs.filter(((ss, Cs) => Rs(Hs[Cs], Ms)));
          if (ss.length > 0) {
            const Cs = {
              x: Ms.left + Ms.width / 2,
              y: Ms.top + Ms.height / 2
            };
            return void this.setFocus(ss[Vt(Cs, ss.map(so))], {
              byUser: !0
            })
          }
        }
        const ws = Os ? ((ss, Cs, ts) => {
            const ks = so(ss),
              os = ss.closest(ek),
              Es = os ? so(os) : null;
            return Cs.map(((Cs, Ps) => {
              const Os = ts[Ps];
              if (Os.bottom > ks.top && Os.top < ks.bottom) return !0;
              const zs = Cs.closest(ek);
              if (os && Es) return zs !== os && (null !== zs || Os.bottom <= Es.top || Os.top >= Es.bottom);
              if (zs) return !At(ks, so(zs));
              let hs = ss;
              for (let ts = ss.parentElement; ts && !ts.contains(Cs); ts = ts.parentElement) hs = ts;
              const ps = so(hs);
              return Os.right > ps.left && Os.left < ps.right
            }))
          })(Ps, fs, Hs) : void 0,
          Xs = Os && !Ps.closest(ek) ? (ss => ss.map((ss => !ss.closest(gk))))(fs) : void 0,
          As = ((ss, Cs) => {
            const ts = [];
            for (let os = ss; os; os = os.parentElement) ts.push(os);
            const ks = new Map;
            return ts.forEach(((ss, Cs) => {
              ks.set(ss, ts.length - 1 - Cs)
            })), Cs.map((ss => {
              for (let Cs = ss; Cs; Cs = Cs.parentElement) {
                const ss = ks.get(Cs);
                if (void 0 !== ss) return ss
              }
              return -1
            }))
          })(Ps, fs),
          Ss = Os ? "x" : "y",
          us = Gs(Ps, Ss, ss);
        let ns = St(xs, Hs, Cs, As, ws, Xs);
        if (ns >= 0 && us && !us.contains(fs[ns])) {
          const ss = fs.flatMap(((ss, Cs) => us.contains(ss) ? [Cs] : [])),
            ts = Cs => Cs && ss.map((ss => Cs[ss])),
            ks = St(xs, ss.map((ss => Hs[ss])), Cs, ss.map((ss => As[ss])), ts(ws), ts(Xs));
          ns = ks >= 0 ? ss[ks] : ns
        }
        if (ns >= 0) return void this.moveTo(Ps, fs[ns], fs, ss, Cs, Es);
        if (!ks) return;
        const vs = "Right" === Cs || "Down" === Cs ? 1 : -1;
        if (us && bs(us, Ss, vs)) {
          const ss = "y" === Ss ? us.clientHeight : us.clientWidth;
          cs(us, Ss, vs * ss * .5), this.retryMove = {
            direction: Cs,
            atMs: ts + 80
          }
        }
      }
      moveTo(ss, Cs, ts, ks, os, Es) {
        const Ps = this.tabStripNav.findTabContent(ss, Cs, ts);
        Ps && "true" !== ss.dataset.padSelected ? this.openTab(ss, Ps, ks, os) : Es && !Ps || this.setFocus(this.tabStripNav.redirect(ss, Cs, ts, ks), {
          byUser: !0
        })
      }
      openTab(ss, Cs, ts, ks) {
        const os = Cs.parentElement;
        (0, Qs.d)(ss), this.focusWhenFound((() => "true" !== ss.dataset.padSelected ? null : Cs.isConnected ? this.tabStripNav.pickContentStart(Cs, this.getEnabledCandidates(ts), ts) : os ? this.tabStripNav.pickReplacedContentStart(ss, os, this.getEnabledCandidates(ts), ts) : null), 3e3), this.tabOpenWait = {
          wait: this.pendingFocus,
          direction: ks
        }
      }
      enterTab(ss, Cs, ts, ks) {
        this.move(ts, (ss => {
          const Cs = [...ss.querySelectorAll(rk)].filter((Cs => Cs.closest(ik) === ss));
          if (Cs.length >= 2) {
            const ss = Cs[0].getBoundingClientRect(),
              ts = Cs[1].getBoundingClientRect();
            return Math.abs(ts.top - ss.top) > Math.abs(ts.left - ss.left) ? "Right" : "Down"
          }
          const ts = ss.getBoundingClientRect();
          return ts.height > ts.width ? "Right" : "Down"
        })(Cs), ks, !1, !0), this.focused !== ss || this.pendingFocus || this.activate(ss)
      }
      handleScroll(ss, Cs) {
        const ts = (0, fs.f)(ss.rightStick, .2);
        if (0 === ts.x && 0 === ts.y) return void(this.scrollRemainder = {
          x: 0,
          y: 0
        });
        const ks = ss.dtMs / 1e3;
        for (const Es of ["x", "y"]) {
          var os;
          const ss = ts[Es];
          if (0 === ss) continue;
          const Ps = null !== (os = Gs(this.focused, Es, Cs.root)) && void 0 !== os ? os : Fs(Cs.root, Es);
          if (!Ps) continue;
          const Os = Math.sign(ss) * ss * ss * 1500 * ks + this.scrollRemainder[Es],
            zs = Math.trunc(Os);
          this.scrollRemainder[Es] = Os - zs, 0 !== zs && (cs(Ps, Es, zs), this.scrolledInLayer = !0)
        }
      }
    };
    var oo = ts(10378);
    var Eo = ts(10912);
    const Po = {
        duration: 80,
        strongMagnitude: .2,
        weakMagnitude: .2,
        needsPadInUse: !1
      },
      Oo = {
        damage: {
          duration: 120,
          strongMagnitude: .45,
          weakMagnitude: .3,
          minIntervalMs: 250,
          needsPadInUse: !0
        },
        blockBreak: {
          duration: 40,
          strongMagnitude: 0,
          weakMagnitude: .25,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        hit: {
          duration: 50,
          strongMagnitude: .15,
          weakMagnitude: .35,
          minIntervalMs: 120,
          needsPadInUse: !0
        },
        connect: {
          ...Po,
          minIntervalMs: 1e3
        },
        preview: {
          ...Po,
          minIntervalMs: 0
        }
      };
    const zo = new class {
        constructor(ss) {
          this.deps = ss, this.lastPlayedMs = {}, this.loggedFailure = !1, this.logFailure = ss => {
            this.loggedFailure || (this.loggedFailure = !0, console.warn("Controller vibration failed; further failures are not logged.", ss))
          }
        }
        play(ss, Cs) {
          const ts = Oo[ss];
          if (!this.deps.isVibrationOn() || ts.needsPadInUse && !this.deps.isPadInUse()) return !1;
          const ks = this.lastPlayedMs[ss];
          if (void 0 !== ks && Cs - ks < ts.minIntervalMs) return !1;
          const os = this.deps.getActuator();
          if (!os) return !1;
          this.lastPlayedMs[ss] = Cs;
          const {
            duration: Es,
            strongMagnitude: Ps,
            weakMagnitude: Os
          } = ts;
          try {
            os.playEffect("dual-rumble", {
              duration: Es,
              strongMagnitude: Ps,
              weakMagnitude: Os
            }).catch(this.logFailure)
          } catch (zs) {
            this.logFailure(zs)
          }
          return !0
        }
      }({
        getActuator: () => (ss => {
          const Cs = null === ss || void 0 === ss ? void 0 : ss.vibrationActuator;
          return "function" === typeof(null === Cs || void 0 === Cs ? void 0 : Cs.playEffect) ? Cs : null
        })(Ps.h.getActiveGamepad()),
        isVibrationOn: () => (0, Ds.m)().vibration,
        isPadInUse: qs.h
      }),
      ho = ss => {
        zo.play(ss, performance.now())
      };
    var po = ts(10381),
      xo = ts(4686),
      Do = ts(740),
      qo = ts(21),
      fo = ts(1016);
    class Ho {
      constructor(ss) {
        this.deps = ss
      }
      check() {
        let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        const Cs = this.deps.isPadActive() ? this.deps.getPadFamily() : null;
        if (!Cs) return "skipped";
        const ts = ss ? this.deps.getVisitId() : this.deps.peekVisitId();
        return null === ts || this.deps.readReportedVisitId() === ts ? "skipped" : this.deps.canReport() ? (this.deps.writeReportedVisitId(ts), this.deps.Rx(Cs, this.deps.getInputType()), "reported") : "notReady"
      }
    }
    const To = "controllerUsageReportedVisit";
    var Mo = ts(1636),
      wo = ts(2083),
      Xo = ts(994),
      Ao = ts(1762),
      So = ts(1464);
    const uo = ss => ({
        translationKey: `controller:${ss}`
      }),
      no = {
        A: "A",
        B: "B",
        X: "X",
        Y: "Y",
        LB: "LB",
        RB: "RB",
        LT: "LT",
        RT: "RT",
        View: uo("padButtonView"),
        Menu: uo("padButtonMenu"),
        LS: "L3",
        RS: "R3",
        Up: uo("padButtonDpadUp"),
        Down: uo("padButtonDpadDown"),
        Left: uo("padButtonDpadLeft"),
        Right: uo("padButtonDpadRight"),
        Home: uo("padButtonHome"),
        LeftStick: uo("padButtonLeftStick"),
        RightStick: uo("padButtonRightStick")
      },
      vo = {
        xbox: {
          LS: "LS",
          RS: "RS"
        },
        generic: {},
        steamdeck: {
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2"
        },
        playstation: {
          A: "\u2715",
          B: "\u25cb",
          X: "\u25a1",
          Y: "\u25b3",
          LB: "L1",
          RB: "R1",
          LT: "L2",
          RT: "R2",
          View: uo("padButtonCreate"),
          Menu: uo("padButtonOptions")
        },
        nintendo: {
          A: "B",
          B: "A",
          X: "Y",
          Y: "X",
          LB: "L",
          RB: "R",
          LT: "ZL",
          RT: "ZR",
          View: "\u2212",
          Menu: "+"
        }
      },
      Vo = (ss, Cs) => {
        var ts;
        const ks = null !== (ts = vo[ss][Cs]) && void 0 !== ts ? ts : no[Cs];
        return "string" === typeof ks ? ks : (0, os.z)(So.g.get().getCurrentLanguageCode(), ks.translationKey)
      },
      Go = ss => {
        let {
          glyph: Cs,
          family: ts,
          className: ks
        } = ss;
        const os = (0, qs.C)(),
          Es = null !== ts && void 0 !== ts ? ts : os,
          Ps = (0, po.c)(Es, Cs);
        return (0, ys.jsx)("span", {
          className: Us()("ControllerGlyph", ks),
          role: "img",
          "aria-label": Vo(Es, Cs),
          style: {
            "--pad-glyph-mask": `url(${Ps})`,
            "--pad-glyph-aspect": (0, po.b)(Es, Cs)
          }
        })
      };
    var ao = ts(2295);
    const Fo = ss => {
      let {
        action: Cs
      } = ss;
      const {
        t: ts
      } = (0, os.F)();
      switch (Cs.kind) {
        case "reload":
          return (0, ys.jsx)("span", {
            children: ts("controller:gameplayReload")
          });
        case "specialAction":
          return null;
        case "customButton":
          return (0, ys.jsx)(ao.c, {
            text: Cs.description ? [{
              icon: Cs.icon
            }, ` ${Cs.description}`] : [{
              icon: Cs.icon
            }]
          });
        case "touchButton":
          return (0, ys.jsx)(ao.c, {
            text: Cs.label
          })
      }
    };
    var Bo = ts(10919);
    const bo = ss => {
      let {
        hold: Cs
      } = ss;
      return (0, ys.jsx)("div", {
        className: "DropStackFillTrack",
        style: {
          "--pad-drop-stack-hold": `${Cs.holdMs}ms`
        },
        children: (0, ys.jsx)("div", {
          className: "DropStackFillBar"
        })
      }, Cs.id)
    };
    var co = ts(10941),
      Ko = ts(10943),
      Ro = ts(10950),
      Lo = ts(10936);
    const go = () => {
        const {
          gameState: ss
        } = (0, zs.j)(["gameState"]), Cs = (0, qs.z)(), [ks, os] = (0, Ls.useState)(!1), [Es, Ps] = (0, Ls.useState)(!1);
        return (0, Ls.useEffect)((() => {
          "inGame" === ss && os(!0)
        }), [ss]), (0, Ls.useEffect)((() => {
          if (!ks) return;
          let ss = null,
            Cs = !1;
          return (Xo.G ? Promise.all([ts.e(92), ts.e(116), ts.e(333), ts.e(334), ts.e(284), ts.e(226), ts.e(115)]).then((() => ts(44101))).then((ss => ss.startWasmPadGameplay)) : Promise.all([ts.e(92), ts.e(291), ts.e(290), ts.e(123), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(219), ts.e(287), ts.e(99), ts.e(116), ts.e(280), ts.e(142), ts.e(122), ts.e(293), ts.e(224), ts.e(140), ts.e(113), ts.e(98), ts.e(188), ts.e(189), ts.e(284), ts.e(223)]).then((() => ts(44220))).then((ss => ss.startPadGameplay))).then((ts => {
            Cs || (ss = ts())
          })).catch((ss => {
            console.error("Pad gameplay failed to load", ss), Cs || Ps(!0)
          })), () => {
            var ts;
            Cs = !0, null === (ts = ss) || void 0 === ts || ts()
          }
        }), [ks]), (0, Ls.useEffect)((() => {
          Es && Cs && (Ps(!1), Mo.NotificationProvider.showPromptPopup({
            title: "controller:gameplayLoadFailedTitle",
            subtitle: "controller:gameplayLoadFailedSubtitle",
            confirmText: "settingsMenu:reloadPagePopupConfirm",
            confirmTooltip: "",
            cancelText: "general:cancel",
            cancelTooltip: ""
          }).getResult().then((ss => {
            !0 === ss && (0, wo.reloadBloxd)()
          })))
        }), [Es, Cs]), (0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)(Uo, {}), (0, ys.jsx)(yo, {}), (0, ys.jsx)(Wo, {})]
        })
      },
      Uo = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, qs.z)(), {
          gameState: ts,
          isUiHidden: ks
        } = (0, zs.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Es
        } = (0, Ds.s)(), Ps = (0, Bo.g)(), Os = (0, Bo.h)(), [hs, xs] = (0, Ls.useState)(Ro.b);
        return (0, Ao.e)(Lo.l, xs), !Cs || Es || ks || "inGame" !== ts || !Ps && !hs ? null : (0, ys.jsxs)("div", {
          className: "PadActionHint SmallTextBold",
          children: [Ps && (0, ys.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ys.jsx)(Go, {
              glyph: (0, ps.j)("actionButton")
            }), (0, ys.jsx)(Fo, {
              action: Ps
            }), Os && (0, ys.jsx)("span", {
              className: "PadActionHintMore",
              children: ss("controller:gameplayActionWheelHint")
            })]
          }), hs && (0, ys.jsxs)("span", {
            className: "PadActionHintEntry",
            children: [(0, ys.jsx)(Go, {
              glyph: (0, ps.j)("pickBlock")
            }), (0, ys.jsx)("span", {
              children: ss("controller:gameplayPickBlock")
            })]
          })]
        })
      },
      yo = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, qs.z)(), {
          gameState: ts,
          isUiHidden: ks
        } = (0, zs.j)(["gameState", "isUiHidden"]), [Es, Ps] = (0, Ls.useState)(co.c);
        return (0, Ao.e)(Lo.k, Ps), Cs && !ks && "inGame" === ts && Es ? (0, ys.jsxs)("div", {
          className: "PadDropStackFill SmallTextBold",
          children: [(0, ys.jsx)("span", {
            children: ss("controller:gameplayDropStack")
          }), (0, ys.jsx)(bo, {
            hold: Es
          })]
        }) : null
      },
      Wo = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, qs.z)(), {
          gameState: ts,
          isUiHidden: ks
        } = (0, zs.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Es
        } = (0, Ds.s)(), [Ps, Os] = (0, Ls.useState)(Ko.d);
        return (0, Ao.e)(Lo.i, Os), Cs && !ks && "inGame" === ts && Ps ? (0, ys.jsxs)("div", {
          className: "PadAttackLatchedHint SmallTextBold",
          children: [!Es && (0, ys.jsx)(Go, {
            glyph: (0, ps.j)("attack")
          }), (0, ys.jsx)("span", {
            children: ss("controller:gameplayAttackLatched")
          })]
        }) : null
      };
    var io = ts(10954),
      ro = ts(2380),
      Zo = ts(3846),
      Qo = ts(10364);
    const Jo = ss => ss && !(0, io.d)(ro.e.get("shopInfo")),
      Io = () => {
        const ss = "inGame" === (0, zs.j)(["gameState"]).gameState;
        return (0, Zo.f)("shopInfo", (() => {
          (0, Qo.d)(Jo(ss))
        })), (0, Ls.useEffect)((() => {
          (0, Qo.d)(Jo(ss))
        }), [ss]), null
      },
      Yo = () => {
        const {
          t: ss
        } = (0, os.F)(), {
          hideButtonHints: Cs
        } = (0, Ds.s)();
        (0, qs.C)();
        const ts = (0, WC.g)();
        return (0, Ls.useEffect)((() => (() => {
          const ss = xs.e.register({
              name: "inventory",
              isActive: Pt.isActive,
              onFrame: Pt.onFrame,
              onDeactivate: Pt.onDeactivate,
              wakePressActs: Pt.wakePressActs
            }),
            Cs = ss => {
              Pt.noteRealPointer(ss), Pt.shouldBlockRealPointer(ss) && ss.stopPropagation()
            };
          for (const Ps of Ot) window.addEventListener(Ps, Cs, !0);
          const ts = (0, ms.i)((() => {
              "inventory" !== xs.e.getActiveConsumerName() && Pt.forgetSurface()
            })),
            ks = ss => {
              const Cs = ss.target;
              (0, qs.h)() && (0, ds.h)(Cs) && Cs.closest(nC) && (0, ms.h)() && (0, ms.o)(Cs)
            };
          document.addEventListener("focusout", ks, !0);
          const {
            invalidate: os,
            onScroll: Es
          } = Pt.targets;
          return document.addEventListener("scroll", Es, !0), window.addEventListener("resize", os), () => {
            ss(), ts();
            for (const ss of Ot) window.removeEventListener(ss, Cs, !0);
            document.removeEventListener("scroll", Es, !0), document.removeEventListener("focusout", ks, !0), window.removeEventListener("resize", os), Pt.targets.disconnect()
          }
        })()), []), (0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)(Zs, {
            placer: Pt.ring,
            className: "InventorySlotCursorRing"
          }), ts.showing && !Cs && (0, ys.jsx)("div", {
            className: "InventorySlotCursorHints SmallTextBold",
            children: Ns(ts).map((Cs => {
              let {
                actions: ks,
                labelKey: os
              } = Cs;
              return (0, ys.jsxs)("div", {
                className: "InventorySlotCursorHint",
                children: [ks.map((ss => (0, ys.jsx)(Go, {
                  glyph: (0, ps.j)(ss)
                }, ss))), (0, ys.jsx)("span", {
                  children: ss(`controller:${os}`)
                }), "inventoryDrop" === os && ts.dropStackHold && (0, ys.jsx)(bo, {
                  hold: ts.dropStackHold
                })]
              }, os)
            }))
          })]
        })
      },
      eo = [{
        command: "close",
        action: "keyboardClose",
        repeats: !1
      }, {
        command: "submit",
        action: "keyboardSubmit",
        repeats: !1
      }, {
        command: "backspace",
        action: "keyboardBackspace",
        repeats: !0
      }, {
        command: "space",
        action: "keyboardSpace",
        repeats: !1
      }, {
        command: "caretLeft",
        action: "keyboardCaretLeft",
        repeats: !0
      }, {
        command: "caretRight",
        action: "keyboardCaretRight",
        repeats: !0
      }, {
        command: "shift",
        action: "keyboardShift",
        repeats: !1
      }, {
        command: "page",
        action: "keyboardSymbols",
        repeats: !1
      }, {
        command: "channel",
        action: "keyboardChannel",
        repeats: !1
      }],
      No = ss => Array.from(ss).map((ss => ({
        type: "char",
        char: ss,
        width: 1
      }))),
      mo = function(ss) {
        return {
          type: "command",
          command: ss,
          width: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1
        }
      },
      jo = [mo("page", 2), mo("otherPage"), mo("caretLeft"), mo("space", 3), mo("caretRight"), mo("close", 1.5), mo("submit", 1.5)],
      sE = [mo("page", 2), mo("otherPage"), mo("caretLeft"), mo("space", 2), mo("caretRight"), mo("newline"), mo("close", 1.5), mo("submit", 1.5)],
      CE = [
        [...No("1234567890"), mo("backspace")], No("qwertyuiop/"), No("asdfghjkl'?"), [mo("shift", 2), ...No("zxcvbnm,.")]
      ],
      tE = [
        [...No("1234567890"), mo("backspace")], No("!@#$%^&*()/"), No('-_=+[]{};:"'), No("~`|\\<>'\u20ac\xa3,.")
      ],
      kE = {
        letters: CE,
        accents: [
          [...No("1234567890"), mo("backspace")], No("\xe1\xe9\xed\xf3\xfa\xe0\xe8\xec\xf2\xf9\xf1"), No("\xe2\xea\xee\xf4\xfb\xe4\xeb\xef\xf6\xfc\xe7"), [mo("shift", 2), ...No("\xe3\xf5\xdf\u0153\u011f\u015f\u0131\xbf\xa1")]
        ],
        symbols: tE
      },
      oE = new Set(["de", "es", "fr", "it", "nl", "pt", "pt-BR", "tr", "vi"]),
      EE = (ss, Cs) => "letters" === ss ? Cs ? {
        page: "accents",
        otherPage: "symbols"
      } : {
        page: "symbols",
        otherPage: "accents"
      } : {
        page: "letters",
        otherPage: "accents" === ss ? "symbols" : "accents"
      },
      PE = function(ss, Cs) {
        const ts = ((ss, Cs) => [...kE[ss], Cs ? sE : jo])(ss, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]);
        if (0 === Cs) return ts;
        const ks = Math.min(2, OE(ts[0]) / Cs);
        return [Array.from({
          length: Cs
        }, ((ss, Cs) => ({
          type: "phrase",
          phraseIndex: Cs,
          width: ks
        }))), ...ts]
      },
      OE = ss => ss.reduce(((ss, Cs) => ss + Cs.width), 0),
      zE = ss => Math.max(...ss.map(OE)),
      hE = (ss, Cs) => {
        const ts = ss[Cs.row];
        let ks = (zE(ss) - OE(ts)) / 2;
        for (let os = 0; os < Cs.col; os++) ks += ts[os].width;
        return ks + ts[Cs.col].width / 2
      },
      pE = (ss, Cs, ts) => {
        let ks = 0,
          os = 1 / 0;
        for (let Es = 0; Es < ss[Cs].length; Es++) {
          const Ps = Math.abs(hE(ss, {
            row: Cs,
            col: Es
          }) - ts);
          Ps < os - 1e-9 && (ks = Es, os = Ps)
        }
        return ks
      },
      xE = (ss, Cs) => {
        const ts = Math.max(0, Math.min(ss.length - 1, Cs.row));
        return {
          row: ts,
          col: Math.max(0, Math.min(ss[ts].length - 1, Cs.col))
        }
      },
      DE = (ss, Cs, ts) => "once" === ss && Cs - ts <= 400 ? "caps" : "off" === ss ? "once" : "off",
      qE = (ss, Cs) => "once" === ss && (ss => ss.toLowerCase() !== ss.toUpperCase())(Cs) ? "off" : ss,
      fE = (ss, Cs, ts) => {
        if ("symbols" === Cs || "off" === ts) return ss;
        const ks = ss.toUpperCase();
        return 1 === ks.length ? ks : ss
      };
    var HE = ts(10828),
      TE = ts(10967);
    const ME = {
        visible: !1,
        target: null,
        kind: null,
        page: "letters",
        accentsFirst: !1,
        shift: "off",
        focus: {
          row: 0,
          col: 0
        },
        preferredX: 0,
        placement: "bottom",
        maxHeightPx: 0
      },
      wE = ["vO", "nameTag"],
      XE = ss => {
        const Cs = ss.target instanceof HTMLTextAreaElement && !wE.includes(ss.kind);
        return PE(ss.page, "chat" === ss.kind ? TE.f.length : 0, Cs)
      },
      AE = ss => {
        const Cs = ss.getBoundingClientRect(),
          ts = window.innerHeight,
          ks = Cs.top + Cs.height / 2 < ts / 2 ? "bottom" : "top",
          os = "bottom" === ks ? ts - Cs.bottom - 6 : Cs.top - 6;
        return {
          placement: ks,
          maxHeightPx: Math.min(.46 * ts, Math.max(.3 * ts, os))
        }
      },
      SE = ss => {
        (0, Bt.m)(ss) ? (0, Bt.e)().close(): (ko.noteChosenStop(ss), ss.blur())
      };
    class uE {
      constructor(ss) {
        this.host = ss, this.lastShiftPressMs = -1 / 0, this.phraseTexts = [], this.phrasesFill = !1
      }
      setPhraseRow(ss, Cs) {
        this.phraseTexts = ss, this.phrasesFill = Cs
      }
      pressKey(ss) {
        const Cs = this.host.getState(),
          ts = XE(Cs),
          ks = ts[ss.row][ss.col];
        this.host.setState({
          ...Cs,
          focus: ss,
          preferredX: hE(ts, ss)
        }), "char" === ks.type ? this.typeChar(ks.char) : "command" === ks.type ? this.runCommand(ks.command) : this.sendPhrase(ks.phraseIndex)
      }
      runCommand(ss) {
        const Cs = this.host.getState();
        switch (ss) {
          case "backspace":
            (0, ds.c)(Cs.target);
            break;
          case "space":
            (0, ds.d)(Cs.target, " ");
            break;
          case "newline":
            (0, ds.d)(Cs.target, "\n");
            break;
          case "caretLeft":
            (0, ds.i)(Cs.target, -1);
            break;
          case "caretRight":
            (0, ds.i)(Cs.target, 1);
            break;
          case "shift": {
            const ss = performance.now();
            this.host.setState({
              ...Cs,
              shift: DE(Cs.shift, ss, this.lastShiftPressMs)
            }), this.lastShiftPressMs = ss;
            break
          }
          case "page":
          case "otherPage": {
            const ts = EE(Cs.page, Cs.accentsFirst)[ss];
            this.host.setState({
              ...Cs,
              page: ts,
              focus: xE(XE({
                ...Cs,
                page: ts
              }), Cs.focus)
            });
            break
          }
          case "submit":
            this.submit();
            break;
          case "close":
            this.close();
            break;
          case "channel":
            (0, Bt.m)(Cs.target) && (0, Bt.e)().selectNextChannel()
        }
      }
      submit() {
        var ss, Cs;
        const {
          target: ts
        } = this.host.getState();
        this.host.hide(), (0, Bt.m)(ts) ? (0, Bt.e)().submit() : (ko.noteChosenStop(ts), null === (ss = (Cs = (0, Bt.i)(ts)).submit) || void 0 === ss || ss.call(Cs), document.activeElement === ts && ts.blur())
      }
      close() {
        const {
          target: ss
        } = this.host.getState();
        this.host.hide(), SE(ss)
      }
      typeChar(ss) {
        const {
          target: Cs,
          page: ts,
          shift: ks
        } = this.host.getState();
        (0, ds.d)(Cs, fE(ss, ts, ks)), this.host.setState({
          ...this.host.getState(),
          shift: qE(ks, ss)
        })
      }
      sendPhrase(ss) {
        if (this.phrasesFill) {
          const {
            target: Cs
          } = this.host.getState(), ts = this.phraseTexts[ss];
          ts && (Cs.setSelectionRange(0, Cs.value.length), (0, ds.d)(Cs, ts))
        } else TE.g.claim(performance.now()) && (this.host.hide(), (0, Bt.e)().sendLine(this.phraseTexts[ss]))
      }
    }
    var nE = ts(10855);
    const vE = {
        initialDelayMs: 380,
        intervalMs: 85
      },
      lE = {
        initialDelayMs: 400,
        intervalMs: 55
      };
    class VE {
      constructor(ss, Cs) {
        this.host = ss, this.editor = Cs, this.lastDirection = null, this.navRepeat = new fs.b((0, Hs.b)(vE)), this.commandRepeats = new Map(eo.filter((ss => {
          let {
            repeats: Cs
          } = ss;
          return Cs
        })).map((ss => {
          let {
            command: Cs
          } = ss;
          return [Cs, (0, Hs.b)(lE)]
        })))
      }
      reset() {
        this.navRepeat.reset();
        for (const ss of this.commandRepeats.values()) ss.reset()
      }
      onVisibleFrame(ss) {
        const Cs = performance.now();
        for (const {
            command: os,
            action: Es
          }
          of eo) {
          const ts = (0, ps.j)(Es),
            ks = this.commandRepeats.get(os);
          if ((ks ? ks.update(ss.isHeld(ts), Cs) : ss.wasPressed(ts)) && (this.editor.runCommand(os), !this.host.getState().visible)) return
        }
        if (ss.wasPressed((0, ps.j)("keyboardType")) && (this.editor.pressKey(this.host.getState().focus), !this.host.getState().visible)) return;
        const ts = this.readNavDirection(ss);
        this.lastDirection = ts;
        const ks = this.navRepeat.update(ts, Cs);
        ks && this.navigate(ks)
      }
      onHiddenFrame(ss, Cs) {
        var ts;
        if (ss.wasPressed((0, ps.j)("keyboardClose"))) return void SE(Cs);
        const ks = (0, ps.j)("keyboardType");
        if (ss.wasPressed(ks)) return xs.e.consumeButton(ks), void this.host.open(Cs);
        const os = this.readNavDirection(ss),
          Es = null !== os && os !== this.lastDirection;
        if (this.lastDirection = os, !Es || (0, Bt.m)(Cs)) return;
        const Ps = (null === (ts = fk()) || void 0 === ts ? void 0 : ts.root.contains(Cs)) || null !== Cs.closest(".EntireInventoryWrapper");
        SE(Cs), Ps && xs.e.handOffHeldInput()
      }
      navigate(ss) {
        const Cs = this.host.getState();
        if ("Up" === ss && 0 === Cs.focus.row && "chat" === Cs.kind) return (0, Bt.e)().stepHistory(), void this.host.setState({
          ...Cs
        });
        const ts = ((ss, Cs, ts, ks) => {
          if ("Left" === ts || "Right" === ts) {
            const ks = ss[Cs.row].length,
              os = (Cs.col + ("Right" === ts ? 1 : -1) + ks) % ks,
              Es = {
                row: Cs.row,
                col: os
              };
            return {
              pos: Es,
              preferredX: hE(ss, Es)
            }
          }
          const os = (Cs.row + ("Down" === ts ? 1 : -1) + ss.length) % ss.length;
          return {
            pos: {
              row: os,
              col: pE(ss, os, ks)
            },
            preferredX: ks
          }
        })(XE(Cs), Cs.focus, ss, Cs.preferredX);
        this.host.setState({
          ...Cs,
          focus: ts.pos,
          preferredX: ts.preferredX
        })
      }
      readNavDirection(ss) {
        for (const Cs of fs.w)
          if (ss.isHeld(Cs)) return Cs;
        return (0, fs.cb)((0, fs.f)(ss.leftStick, (0, Ds.m)().moveDeadzone))
      }
    }
    const GE = ["Up", "Down", "Left", "Right"],
      aE = new Set(["CapsLock", "Control", "Fn", "FnLock", "Hyper", "NumLock", "ScrollLock", "Shift", "Super"]);
    const FE = new class {
      constructor() {
        this.state = ME, this.listeners = new Set, this.ownedField = null, this.pendingChatInput = null, this.pendingChatTimeout = 0, this.savedInputMode = null, this.editor = new uE(this), this.padInput = new VE(this, this.editor)
      }
      getState() {
        return this.state
      }
      setState(ss) {
        const Cs = ss.visible !== this.state.visible;
        this.state = ss;
        for (const ts of this.listeners) ts();
        Cs && hs.j.vx(nE.e, ss.visible)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      install() {
        const ss = xs.e.register({
            name: "keyboard",
            isActive: () => this.state.visible || (0, ds.h)(document.activeElement),
            onFrame: ss => {
              this.onFrame(ss)
            },
            onDeactivate: () => {
              this.padInput.reset()
            },
            wakePressActs: ss => GE.includes(ss) || !this.state.visible && ss === (0, ps.j)("keyboardType")
          }),
          Cs = ss => {
            const Cs = ss.target;
            (0, ds.h)(Cs) && (Cs === this.pendingChatInput || (0, qs.h)() ? this.open(Cs) : this.state.visible && Cs !== this.state.target && (this.ownedField = null, this.hide()))
          },
          ts = () => {
            setTimeout((() => {
              this.releaseLostField()
            }), 0)
          },
          ks = ss => {
            ss.isTrusted && this.state.visible && (ss => !ss.repeat && !aE.has(ss.key) && !(0, HE.d)(ss.key) && !/^(Audio|Media|Browser|Launch|Gamepad)/.test(ss.key))(ss) && this.hide()
          },
          os = () => {
            this.state.visible && this.setState({
              ...this.state,
              ...AE(this.state.target)
            })
          };
        document.addEventListener("focusin", Cs, !0), document.addEventListener("focusout", ts, !0), window.addEventListener("keydown", ks, !0), window.addEventListener("resize", os);
        const Es = hs.j.subscribe(Lo.d, (() => {
            this.openChat()
          })),
          Ps = hs.j.subscribe(nE.h, (ss => {
            this.openForField(ss)
          }));
        return () => {
          ss(), document.removeEventListener("focusin", Cs, !0), document.removeEventListener("focusout", ts, !0), window.removeEventListener("keydown", ks, !0), window.removeEventListener("resize", os), hs.j.unsubscribe(Es), hs.j.unsubscribe(Ps), this.clearPendingChat(), this.hide(), this.ownedField = null
        }
      }
      openChat() {
        const ss = (0, Bt.e)();
        ss ? document.activeElement !== ss.input ? (this.clearPendingChat(), this.pendingChatInput = ss.input, this.pendingChatTimeout = window.setTimeout((() => {
          this.pendingChatInput = null
        }), 250), ss.open()) : this.open(ss.input) : console.warn("controllerOpenChat with no chat mounted")
      }
      openForField(ss) {
        (0, ds.h)(ss) ? (document.activeElement !== ss && ss.focus(), document.activeElement === ss && this.open(ss)) : console.warn("controllerOpenKeyboard needs an editable input or textarea", ss)
      }
      open(ss) {
        var Cs;
        if (this.clearPendingChat(), this.ownedField = ss, this.state.visible && this.state.target === ss) return;
        this.restoreInputMode(), (0, ds.l)(ss), this.savedInputMode = ss.getAttribute("inputmode"), ss.setAttribute("inputmode", "none");
        const ts = {
          ...ME,
          visible: !0,
          target: ss,
          kind: (0, Bt.m)(ss) ? "chat" : null !== (Cs = (0, Bt.i)(ss).kind) && void 0 !== Cs ? Cs : null,
          accentsFirst: (ks = So.g.get().getCurrentLanguageCode(), oE.has(ks)),
          ...AE(ss)
        };
        var ks;
        const os = XE(ts),
          Es = ((ss, Cs) => {
            for (let ts = 0; ts < ss.length; ts++) {
              const ks = ss[ts].findIndex((ss => "char" === ss.type && ss.char === Cs));
              if (-1 !== ks) return {
                row: ts,
                col: ks
              }
            }
            return null
          })(os, "q");
        this.padInput.reset(), this.setState({
          ...ts,
          focus: Es,
          preferredX: hE(os, Es)
        })
      }
      hide() {
        this.state.visible && (this.restoreInputMode(), this.padInput.reset(), this.setState(ME))
      }
      onFrame(ss) {
        if (this.releaseLostField()) return;
        const Cs = document.activeElement;
        this.state.visible ? this.padInput.onVisibleFrame(ss) : (0, ds.h)(Cs) && this.padInput.onHiddenFrame(ss, Cs)
      }
      releaseLostField() {
        const ss = this.ownedField;
        return !(null === ss || ss.isConnected && document.activeElement === ss) && (this.ownedField = null, this.hide(), !0)
      }
      clearPendingChat() {
        window.clearTimeout(this.pendingChatTimeout), this.pendingChatInput = null
      }
      restoreInputMode() {
        const {
          target: ss
        } = this.state;
        ss && (null === this.savedInputMode ? ss.removeAttribute("inputmode") : ss.setAttribute("inputmode", this.savedInputMode), this.savedInputMode = null)
      }
    };
    var BE = ts(10974),
      bE = ts(4327);
    const cE = new Map(eo.map((ss => {
        let {
          command: Cs,
          action: ts
        } = ss;
        return [Cs, ts]
      }))),
      KE = {
        letters: "ABC",
        accents: "\xe0\xe9",
        symbols: "&123"
      },
      RE = {
        chat: "controller:keyboardTargetChat",
        sign: "controller:keyboardTargetSign",
        nameTag: "controller:keyboardTargetNameTag",
        book: "controller:keyboardTargetBook",
        vO: "controller:keyboardTargetBookTitle"
      },
      LE = ss => {
        const Cs = (() => {
          const [, ss] = (0, Ls.useReducer)((ss => ss + 1), 0);
          return ss
        })();
        (0, Ls.useEffect)((() => {
          if (!ss) return;
          const ts = ["input", "select", "selectionchange", "keyup", "pointerup"];
          for (const os of ts) ss.addEventListener(os, Cs);
          document.addEventListener("selectionchange", Cs);
          const ks = new MutationObserver(Cs);
          return ks.observe(ss, {
            attributeFilter: ["placeholder"]
          }), () => {
            ks.disconnect();
            for (const ks of ts) ss.removeEventListener(ks, Cs);
            document.removeEventListener("selectionchange", Cs)
          }
        }), [ss, Cs])
      },
      gE = ss => {
        ss.preventDefault()
      },
      UE = ss => {
        "mouse" !== ss.pointerType && ss.preventDefault()
      },
      yE = () => {
        var ss;
        const {
          t: Cs
        } = (0, os.F)(), ts = (() => {
          const [ss, Cs] = (0, Ls.useState)(FE.getState());
          return (0, Ls.useEffect)((() => FE.subscribe((() => {
            Cs(FE.getState())
          }))), []), ss
        })(), ks = (0, qs.z)(), Es = (0, Ls.useRef)(null);
        (0, Ds.s)(), (0, qs.C)(), (0, Ls.useEffect)((() => {
          const ss = FE.install(),
            Cs = null;
          return () => {
            ss(), null === Cs || void 0 === Cs || Cs()
          }
        }), []);
        const Ps = (0, BE.s)(),
          Os = ts.visible && "chat" === ts.kind ? ts.target : null;
        LE(Os);
        const zs = null !== (ss = null === Os || void 0 === Os ? void 0 : Os.value) && void 0 !== ss ? ss : "",
          hs = (0, TE.b)(zs, zs.startsWith("/") ? (0, bE.d)() : [], TE.f.length),
          xs = zs.startsWith("/"),
          fs = xs ? TE.f.map(((ss, Cs) => {
            var ts;
            return null !== (ts = hs[Cs]) && void 0 !== ts ? ts : ""
          })) : Ps;
        if ((0, Ls.useEffect)((() => {
            FE.editor.setPhraseRow(fs, xs)
          })), (0, Ls.useEffect)((() => {
            const ss = Es.current;
            if (ss) return ss.addEventListener("touchstart", gE, {
              passive: !1
            }), () => {
              ss.removeEventListener("touchstart", gE)
            }
          }), [ts.visible]), !ts.visible) return null;
        const Hs = XE(ts),
          Ts = zE(Hs),
          Ms = ss => "char" === ss.type ? fE(ss.char, ts.page, ts.shift) : "phrase" === ss.type ? fs[ss.phraseIndex] : (ss => {
            switch (ss) {
              case "backspace":
                return "\u232b";
              case "shift":
                return "caps" === ts.shift ? "\u21ea" : "\u21e7";
              case "page":
              case "otherPage":
                return KE[EE(ts.page, ts.accentsFirst)[ss]];
              case "space":
                return Cs("controller:keyboardSpace");
              case "caretLeft":
                return "\u2190";
              case "caretRight":
                return "\u2192";
              case "newline":
                return "\u21b5";
              case "submit":
                return Cs("chat" === ts.kind ? "controller:keyboardSend" : "controller:keyboardDone");
              case "close":
                return "\u2715";
              case "channel":
                return "\u21c4"
            }
          })(ss.command),
          ws = ss => {
            FE.editor.pressKey(ss)
          };
        return (0, ys.jsxs)("div", {
          ref: Es,
          className: Us()(Bt.q, "top" === ts.placement ? "PadKeyboardTop" : "PadKeyboardBottom", {
            PadKeyboardMultiline: ts.target instanceof HTMLTextAreaElement
          }),
          style: {
            "--pad-keyboard-rows": Hs.length,
            "--pad-keyboard-height": `${ts.maxHeightPx}px`
          },
          onPointerDown: UE,
          onMouseDown: gE,
          children: [(0, ys.jsx)(WE, {
            target: ts.target,
            label: ts.kind ? Cs(RE[ts.kind]) : ts.target.placeholder || Cs("controller:keyboardTargetText")
          }), (0, ys.jsx)("div", {
            className: "PadKeyboardRows",
            children: Hs.map(((ss, Cs) => (0, ys.jsx)("div", {
              className: Us()("PadKeyboardRow", {
                PadKeyboardPhraseRow: "phrase" === ss[0].type
              }),
              children: ss.map(((ss, os) => {
                const Es = ks && ts.focus.row === Cs && ts.focus.col === os,
                  Ps = "command" === ss.type ? cE.get(ss.command) : void 0;
                return (0, ys.jsx)("div", {
                  className: "PadKeyboardKeySlot",
                  style: {
                    width: ss.width / Ts * 100 + "%"
                  },
                  children: (0, ys.jsxs)("div", {
                    className: Us()("PadKeyboardKey", {
                      PadKeyboardKeyFocused: Es,
                      PadKeyboardKeyCommand: "command" === ss.type,
                      PadKeyboardKeyPhrase: "phrase" === ss.type,
                      PadKeyboardKeyActive: "command" === ss.type && "shift" === ss.command && "off" !== ts.shift,
                      PadKeyboardKeySubmit: "command" === ss.type && "submit" === ss.command
                    }),
                    role: "button",
                    onClick: () => {
                      ws({
                        row: Cs,
                        col: os
                      })
                    },
                    onTouchEnd: ss => {
                      var ts, ks;
                      ss.preventDefault(), ts = ss.changedTouches[0], ks = ss.currentTarget.getBoundingClientRect(), ts && ts.clientX >= ks.left && ts.clientX <= ks.right && ts.clientY >= ks.top && ts.clientY <= ks.bottom && ws({
                        row: Cs,
                        col: os
                      })
                    },
                    children: [(0, ys.jsx)("span", {
                      className: "PadKeyboardKeyLabel",
                      children: Ms(ss)
                    }), ks && Ps && (0, ys.jsx)(Go, {
                      className: "PadKeyboardKeyGlyph",
                      glyph: (0, ps.j)(Ps)
                    })]
                  })
                }, os)
              }))
            }, Cs)))
          })]
        })
      },
      WE = ss => {
        let {
          target: Cs,
          label: ts
        } = ss;
        LE(Cs);
        const ks = (0, Ls.useRef)(null),
          os = (0, Ls.useRef)(null),
          Es = Cs instanceof HTMLTextAreaElement;
        (0, Ls.useLayoutEffect)((() => {
          const ss = ks.current,
            Cs = os.current;
          Es ? ss.scrollTop = Cs.offsetTop - ss.clientHeight / 2 : ss.scrollLeft = Cs.offsetLeft - ss.clientWidth / 2
        }));
        const {
          value: Ps,
          start: Os,
          end: zs
        } = (0, ds.o)(Cs), hs = "password" === Cs.type ? "\u2022".repeat(Ps.length) : Ps;
        return (0, ys.jsxs)("div", {
          className: "PadKeyboardPreview",
          children: [(0, ys.jsx)("div", {
            className: "PadKeyboardPreviewLabel SmallTextBold",
            children: ts
          }), (0, ys.jsxs)("div", {
            ref: ks,
            className: Us()("PadKeyboardPreviewText", {
              PadKeyboardPreviewMultiline: Es
            }),
            children: [(0, ys.jsx)("span", {
              children: hs.slice(0, Os)
            }), (0, ys.jsx)("span", {
              ref: os,
              className: "PadKeyboardCaret"
            }), Os !== zs && (0, ys.jsx)("span", {
              className: "PadKeyboardPreviewSelection",
              children: hs.slice(Os, zs)
            }), (0, ys.jsx)("span", {
              children: hs.slice(zs)
            }), 0 === hs.length && Cs.placeholder && Cs.placeholder !== ts && (0, ys.jsx)("span", {
              className: "PadKeyboardPreviewPlaceholder",
              children: Cs.placeholder
            })]
          })]
        })
      };
    var iE = ts(1705),
      rE = ts(5345);
    const ZE = function() {
        for (var ss = arguments.length, Cs = new Array(ss), ts = 0; ts < ss; ts++) Cs[ts] = arguments[ts];
        return Cs.map(ps.j)
      },
      QE = (ss, Cs) => {
        const ts = Yt(ss);
        return ts ? [{
          glyphs: [ts],
          labelKey: Cs
        }] : []
      },
      JE = [".BottomMiddleElements", ".BottomLeftElements > *", ".BottomRightElements > *", ".MiddleTextBottom .MiddleText"],
      IE = "--pad-hint-bar-clearance",
      YE = "[data-pad-hint-bar-avoid]",
      dE = ss => {
        const Cs = [];
        for (const ts of ss)(0, sC.n)(ts) && Cs.push(ts.getBoundingClientRect());
        return Cs
      },
      eE = ss => {
        if (!ss) return null;
        const Cs = fk(),
          ts = Cs ? dE(((ss, Cs) => {
            const ts = ss.closest(YE);
            return ts ? [ts] : ("popup" === Cs ? document : ss).querySelectorAll(YE)
          })(Cs.root, Cs.layer.kind)) : [],
          ks = !Cs || Cs.root.hasAttribute("data-pad-shows-hud");
        if (((0, rE.f)(null === Cs || void 0 === Cs ? void 0 : Cs.layer.kind, (0, rE.j)()) || ks) && ts.push(...dE(document.querySelectorAll(JE.join(",")))), 0 === ts.length) return null;
        const {
          width: os,
          height: Es
        } = ss.getBoundingClientRect(), Ps = window.innerHeight - 8, Os = (0, rE.m)(Ps, {
          width: os,
          height: Es
        }, window.innerWidth / 2, ts, 8);
        return Os === Ps ? null : Math.round(window.innerHeight - Os)
      },
      NE = ss => {
        const Cs = document.documentElement.style,
          ts = ss ? `${Math.round(window.innerHeight-ss.getBoundingClientRect().top)}px` : "";
        Cs.getPropertyValue(IE) !== ts && (ts ? Cs.setProperty(IE, ts) : Cs.removeProperty(IE))
      },
      mE = () => {
        const {
          t: ss
        } = (0, os.F)(), {
          hideButtonHints: Cs
        } = (0, Ds.s)(), ts = (0, qs.z)(), [ks, Es] = (0, Ls.useState)(!1), [Ps, hs] = (0, Ls.useState)([]), [Hs, Ts] = (0, Ls.useState)(null), Ms = (0, Ls.useRef)(null), ws = (0, Ls.useRef)(null);
        (0, Ao.e)(nE.e, (ss => {
          Es(ss)
        })), (0, Ao.e)(rE.l, (() => {
          var ss;
          null === (ss = ws.current) || void 0 === ss || ss.call(ws)
        }));
        const Xs = ts && !Cs && !ks;
        return (0, Ls.useEffect)((() => {
          if (!Xs) return;
          let ss = null;
          const Cs = () => {
            const Cs = (() => {
                var ss;
                const Cs = xs.e.getActiveConsumerName(),
                  ts = (0, rE.c)();
                if (ts) {
                  const ss = (0, ps.j)(ts),
                    Cs = "emoteWheel" === ts && "wheel" === (0, Ds.m)().emoteButton || !(0, fs.C)(xs.e.getLastFrame().values, ss) ? {
                      glyphs: ZE("menuConfirm"),
                      labelKey: "controller:menusSelect"
                    } : {
                      glyphs: [ss],
                      labelKey: "controller:wheelReleaseToPick"
                    };
                  return [{
                    glyphs: [(0, ps.y)(ss)],
                    labelKey: "controller:wheelChoose"
                  }, Cs, {
                    glyphs: ZE("menuBack"),
                    labelKey: "controller:wheelClose"
                  }]
                }
                const ks = fk();
                if (!ks || "focus" !== Cs && "cursor" !== Cs) return (0, rE.b)(ps.j);
                const os = [],
                  Es = {
                    glyphs: ZE("menuBack"),
                    labelKey: "controller:menusBack"
                  },
                  Ps = (0, Qs.A)(ks.root),
                  Os = Ps ? !(0, sC.r)(Ps) : Boolean(ks.layer.close),
                  hs = !Ps && ks.layer.closeLabelKey ? ks.layer.closeLabelKey : Es.labelKey,
                  qs = Os ? [{
                    ...Es,
                    labelKey: hs
                  }] : [],
                  Hs = Kt(ks.layer.kind) ? [{
                    glyphs: ZE("chat"),
                    labelKey: "controller:menusQuickChat"
                  }] : [];
                if ("cursor" === Cs) return os.push({
                  glyphs: ZE("menuConfirm"),
                  labelKey: "controller:menusClick"
                }), os.push({
                  glyphs: ZE("menuSecondary"),
                  labelKey: "controller:menusRightClick"
                }), os.push(...qs), os.push(...Hs), os.push({
                  glyphs: ["RightStick"],
                  labelKey: "controller:menusScroll"
                }), Fk() && os.push({
                  glyphs: ZE("menuToggleCursor"),
                  labelKey: "controller:menusFocusMode"
                }), os;
                const Ts = ko.getFocused();
                Ts && (0, Rk.e)(Ts) ? os.push({
                  glyphs: ["Left", "Right"],
                  labelKey: "controller:menusAdjust"
                }) : Ts && (0, Qs.I)(Ts) ? os.push({
                  glyphs: [],
                  labelKey: "controller:menusUseMouse"
                }) : os.push({
                  glyphs: ZE("menuConfirm"),
                  labelKey: "controller:menusSelect"
                });
                const Ms = Ts ? null === (ss = ft(Ts)) || void 0 === ss ? void 0 : ss.dataset.padSecondary : void 0;
                Ms && os.push({
                  glyphs: ZE("menuSecondary"),
                  labelKey: Ms
                }), os.push(...null !== Ts && void 0 !== Ts && Ts.closest("[data-pad-friends-column]") ? [Es] : qs), os.push(...Hs);
                const ws = "home" === ks.layer.kind;
                Nt(ks.root) || !yt(ks.root) && !mt(ks) ? ws && os.push({
                  glyphs: ZE("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusRows"
                }) : os.push({
                  glyphs: ZE("menuTabPrevious", "menuTabNext"),
                  labelKey: "controller:menusTabs"
                }), ws && (os.push(...QE("inventory", "controller:menusFriends")), Ms || os.push({
                  glyphs: ZE("menuSecondary"),
                  labelKey: "controller:menusSearch"
                }), os.push(...QE("pause", "controller:menusSettings")), os.push(...QE("leaderboard", "controller:menusNotifications")));
                const Xs = zs.c.get("openEverythingMenuName");
                return "inGame" === zs.c.get("gameState") && "popup" !== ks.layer.kind && null !== Xs && ((0, pt.k)(Xs) ? os.push(...QE("leaderboard", "controller:menusClose")) : Xs !== ht.l.LOBBY_LEADERBOARD && os.push(...QE("leaderboard", "controller:menusLobby"))), os.push({
                  glyphs: ZE("menuToggleCursor"),
                  labelKey: "controller:menusCursorMode"
                }), os
              })(),
              ts = eE(Ms.current),
              ks = ((ss, Cs) => `${ss.map((ss=>`${ss.glyphs.join("+")}:${ss.labelKey}`)).join("|")}@${Cs}`)(Cs, ts);
            ks !== ss && (ss = ks, (0, Os.unstable_batchedUpdates)((() => {
              hs(Cs), Ts(ts)
            }))), NE(Ms.current)
          };
          Cs(), ws.current = Cs;
          const ts = requestAnimationFrame(Cs),
            ks = setInterval(Cs, 150);
          return () => {
            ws.current = null, cancelAnimationFrame(ts), clearInterval(ks), NE(null)
          }
        }), [Xs]), (0, Ls.useLayoutEffect)((() => {
          if (!Xs) return;
          if (0 === Ps.length) return void NE(null);
          const ss = eE(Ms.current);
          ss === Hs ? NE(Ms.current) : Ts(ss)
        }), [Xs, Ps, Hs]), Xs && 0 !== Ps.length ? (0, ys.jsx)("div", {
          ref: Ms,
          className: "PadButtonHintBar SmallTextBold",
          style: null === Hs ? void 0 : {
            bottom: Hs
          },
          "aria-hidden": !0,
          children: Ps.map((Cs => (0, ys.jsxs)("div", {
            className: "PadButtonHint",
            children: [Cs.glyphs.map((ss => (0, ys.jsx)(Go, {
              glyph: ss,
              className: "PadButtonHintGlyph"
            }, ss))), (0, ys.jsx)("span", {
              children: ss(Cs.labelKey)
            })]
          }, Cs.labelKey)))
        }) : null
      };
    var jE = ts(2086);
    const sP = [sC.b, "label", "[data-pad-slider]"].join(","),
      CP = "data-pad-cursor-probe",
      tP = ss => {
        var Cs;
        const ts = (ss => {
          const Cs = [];
          for (let ks = ss; ks && ks !== document.body && ks !== document.documentElement && (Cs.push(ks), !(Cs.length > 8)); ks = ks.parentElement);
          const ts = document.documentElement.classList.contains(qs.n) ? Cs[Cs.length - 1] : void 0;
          null === ts || void 0 === ts || ts.setAttribute(CP, "");
          try {
            return Cs.map((ss => ({
              element: ss,
              cursor: getComputedStyle(ss).cursor
            })))
          } finally {
            null === ts || void 0 === ts || ts.removeAttribute(CP)
          }
        })(ss);
        if ("pointer" !== (null === (Cs = ts[0]) || void 0 === Cs ? void 0 : Cs.cursor)) return null;
        let ks = 0;
        for (; ks + 1 < ts.length && "pointer" === ts[ks + 1].cursor;) ks++;
        return ts[ks].element
      },
      kP = (ss, Cs, ts, ks) => {
        const os = ks.root.contains(ss) ? ks.root : null;
        for (let Es = ss; Es && Es !== document.body && Es !== document.documentElement; Es = Es.parentElement) {
          if (Es instanceof HTMLElement && Vs(Es, Cs) && bs(Es, Cs, ts)) return Es;
          if (Es === os) break
        }
        return "home" === ks.layer.kind || "gamePage" === ks.layer.kind ? ((ss, Cs) => {
          const ts = document.scrollingElement;
          return ts instanceof HTMLElement && ![document.documentElement, document.body].some((Cs => {
            const ts = getComputedStyle(Cs),
              ks = "y" === ss ? ts.overflowY : ts.overflowX;
            return "hidden" === ks || "clip" === ks
          })) && bs(ts, ss, Cs) ? ts : null
        })(Cs, ts) : null
      };
    const oP = new class {
        constructor() {
          this.state = {
            x: 0,
            y: 0,
            speedRamp: 0
          }, this.hasPosition = !1, this.active = !1, this.hidden = !1, this.hit = null, this.interactive = null, this.magnet = null, this.lastHitTestMs = -1 / 0, this.press = null, this.draggedSlider = null, this.repeatStop = null, this.repeatKey = null, this.repeated = !1, this.confirmRepeat = (0, Hs.b)(fs.q), this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.layerRoot = null, this.layerOrder = 0, this.layerPoints = new WeakMap, this.page = null, this.pendingPageStart = null
        }
        install() {
          const ss = xs.e.register({
              name: "cursor",
              isActive: () => "cursor" === Bk(),
              onFrame: ss => {
                this.onFrame(ss)
              },
              onDeactivate: () => {
                this.deactivate()
              },
              wakePressActs: ss => (0, xs.h)(ss) || ss === (0, ps.j)("menuConfirm") && (0, Qs.M)((0, qs.b)())
            }),
            Cs = (0, Pk.j)((ss => {
              const Cs = ss.getRoot();
              Cs && this.layerPoints.delete(Cs), Cs === this.layerRoot && (this.layerRoot = null)
            })),
            ts = hs.j.subscribe("appManagerUpdated|activeInputDevice", (ss => {
              "gamepad" !== ss && this.active && !this.hidden && this.hide()
            }));
          return () => {
            ss(), Cs(), hs.j.unsubscribe(ts), this.deactivate()
          }
        }
        getHighlighted() {
          return this.isVisible() ? this.interactive : null
        }
        isVisible() {
          return this.active && !this.hidden && (0, qs.h)()
        }
        getPoint() {
          return {
            x: this.state.x,
            y: this.state.y
          }
        }
        hide() {
          this.hidden = !0, this.cancelPress(), this.secondaryArmed = !1, this.clearHover(), this.vx()
        }
        activate(ss) {
          this.active = !0, this.hidden = !1;
          const Cs = Vk();
          !Cs || Cs.root && Cs.root !== ss.root ? this.jumpTo(this.hasPosition ? this.getPoint() : {
            x: window.innerWidth / 2,
            y: window.innerHeight / 2
          }) : (this.setLayer(ss), this.jumpTo(Cs.point))
        }
        jumpTo(ss) {
          this.state = {
            x: ss.x,
            y: ss.y,
            speedRamp: 0
          }, this.hasPosition = !0, this.lastHitTestMs = -1 / 0
        }
        deactivate() {
          this.active && (this.active = !1, this.page = null, this.pendingPageStart = null, this.cancelPress(), this.clearHover(), this.draggedSlider = null, this.secondaryArmed = !1, this.scrollRemainder = {
            x: 0,
            y: 0
          }, this.vx())
        }
        onFrame(ss) {
          const Cs = fk();
          if (!Cs) return;
          if (this.active || this.activate(Cs), this.followPage(Cs)) return;
          this.followLayer(Cs);
          const ts = ss.wokeDevice ? (0, qs.b)() : null;
          if (ts && this.jumpTo(ts), !(0, qs.h)()) return void this.hide();
          const ks = (0, ps.j)("menuToggleCursor");
          if (ss.wasPressed(ks)) return xs.e.consumeButton(ks), void lk(this.getHandoff(null));
          if (this.handBackToFocus(ss)) return;
          const os = (0, ps.j)("menuConfirm"),
            Es = (0, ps.j)("menuSecondary");
          if (ss.wasPressed((0, ps.j)("menuBack"))) return (0, Qs.m)(Cs.root) || (0, Qs.f)(Cs.root) || Hk(), void this.vx();
          if (Ck(null, ss, Cs)) return ss.wasReleased(os) && this.press && (this.updateHit(!1), this.updateConfirm(ss, os)), void this.vx();
          if (document.pointerLockElement) return void this.hide();
          const Ps = bk() ? {
              x: 0,
              y: 0
            } : (ss => {
              const Cs = (ss, Cs) => (ss ? 1 : 0) - (Cs ? 1 : 0);
              return {
                x: Cs(ss.isHeld("Right"), ss.isHeld("Left")),
                y: Cs(ss.isHeld("Down"), ss.isHeld("Up"))
              }
            })(ss),
            Os = (0, Ds.m)().moveDeadzone,
            zs = ((ss, Cs) => {
              const ts = (0, fs.f)(ss, As(Cs));
              return Math.hypot(ts.x, ts.y)
            })(ss.leftStick, Os) > 0 || 0 !== Ps.x || 0 !== Ps.y;
          if (this.hidden) {
            const Cs = ss.wasPressed(os),
              ts = ss.wasPressed(Es);
            if (!zs && !ns(ss.rightStick) && !Cs && !ts && !ss.wokeDevice) return void this.vx();
            if (this.hidden = !1, this.updateHit(!1), Cs || ts) return Cs && (this.press = {
              kind: "ignored"
            }, ss.wokeDevice && this.beginRepeat()), this.secondaryArmed = !1, void this.vx()
          }
          this.movePendingPageStart(zs);
          const hs = this.getPoint();
          this.state = us(this.state, {
            stick: ss.leftStick,
            moveDeadzone: Os,
            dpad: Ps,
            dtMs: ss.dtMs,
            cursorSpeedPercent: (0, Ds.m)().cursorSpeed,
            viewport: {
              width: window.innerWidth,
              height: window.innerHeight
            },
            context: this.getAssistContext()
          });
          const Hs = this.state.x !== hs.x || this.state.y !== hs.y,
            Ts = [os, Es].some((Cs => ss.wasPressed(Cs) || ss.wasReleased(Cs)));
          (Hs || Ts || performance.now() - this.lastHitTestMs >= 100) && this.updateHit(Hs), this.updateConfirm(ss, os), this.updateSecondary(ss, Es), this.updateScroll(ss, Cs), this.vx()
        }
        followPage(ss) {
          const Cs = "home" === ss.layer.kind || "gamePage" === ss.layer.kind,
            ts = this.page;
          if (this.page = Cs ? {
              key: (0, Pk.m)(ss.layer),
              root: ss.root
            } : null, !this.page || !ts || ts.root !== ss.root || ts.key === this.page.key) return !1;
          if (this.cancelPress(), this.secondaryArmed = !1, this.setLayer(ss), "hybrid" === vk()) return Sk = null, Xk = null, uk.lock(), !0;
          const {
            key: ks
          } = this.page;
          return this.pendingPageStart = {
            root: ss.root,
            key: ks,
            returning: ko.notePageEnteredByCursor(ks),
            enteredAtMs: performance.now()
          }, !1
        }
        movePendingPageStart(ss) {
          const Cs = this.pendingPageStart;
          if (!Cs) return;
          if (ss || Cs.root !== this.layerRoot) return void(this.pendingPageStart = null);
          const ts = Cs.returning ? ko.recallStop(Cs.root, Cs.key) : null;
          if (!ts && Cs.returning && performance.now() - Cs.enteredAtMs < 1e3) return;
          const ks = null !== ts && void 0 !== ts ? ts : ko.pickInitial(Cs.root, {
            includeDisabled: !0,
            waitForContent: !0,
            enteredAtMs: Cs.enteredAtMs
          });
          ks && (this.pendingPageStart = null, this.jumpTo((0, Qs.E)(ks)))
        }
        setLayer(ss) {
          this.layerRoot = ss.root, this.layerOrder = ss.order
        }
        followLayer(ss) {
          var Cs;
          if (ss.root === this.layerRoot) return;
          null !== (Cs = this.layerRoot) && void 0 !== Cs && Cs.isConnected && this.layerPoints.set(this.layerRoot, this.getPoint()), this.cancelPress(), this.draggedSlider = null, this.secondaryArmed = !1;
          const ts = this.layerPoints.get(ss.root),
            ks = ts && ss.order <= this.layerOrder ? ts : ko.getLayerStartPoint(ss.root);
          this.setLayer(ss), this.jumpTo(ks)
        }
        getHandoff(ss) {
          var Cs;
          return {
            point: this.getPoint(),
            element: null !== (Cs = this.interactive) && void 0 !== Cs ? Cs : this.findDraggedSliderNearby(),
            direction: ss
          }
        }
        findDraggedSliderNearby() {
          const ss = this.draggedSlider;
          if (null === ss || void 0 === ss || !ss.isConnected) return null;
          const Cs = ss.getBoundingClientRect(),
            {
              y: ts
            } = this.getPoint();
          return ts >= Cs.top - 40 && ts <= Cs.bottom + 40 ? ss : null
        }
        handBackToFocus(ss) {
          if (!bk()) return !1;
          const Cs = fs.w.find((Cs => ss.wasPressed(Cs)));
          return !!Cs && (ts = this.getHandoff(Cs), Sk = Mk(ts), Xk = null, uk.lock(), xs.e.handOffHeldInput(), !0);
          var ts
        }
        getAssistContext() {
          const ss = this.interactive;
          if (null === ss || void 0 === ss || !ss.isConnected) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const Cs = ss.getBoundingClientRect();
          if (Cs.width > .4 * window.innerWidth || Cs.height > .4 * window.innerHeight) return {
            overInteractive: !1,
            magnetTarget: null
          };
          const ts = (0, Ds.m)().cursorMagnetism && !(0, jE.e)(ss) && !ss.closest("[data-pad-slider]"),
            ks = this.magnet && this.magnet !== ss && this.magnet.isConnected ? this.magnet.getBoundingClientRect() : Cs;
          return {
            overInteractive: !0,
            magnetTarget: ts ? {
              x: ks.left + ks.width / 2,
              y: ks.top + ks.height / 2
            } : null
          }
        }
        updateHit(ss) {
          this.lastHitTestMs = performance.now();
          const Cs = this.getPoint(),
            ts = document.elementFromPoint(Cs.x, Cs.y),
            ks = ts && !(0, Ms.t)(ts) && (ss => {
              var Cs;
              const ts = fk();
              return !(ts && !ts.root.contains(ss) && !ss.closest(".tooltip-container")) || !(null !== (Cs = document.getElementById("root")) && void 0 !== Cs && Cs.contains(ss))
            })(ts) ? ts : null;
          if (ks !== this.hit) return (0, Qs.t)(this.hit, ks, Cs), this.hit = ks, void this.setInteractive(ks ? (ss => {
            const Cs = ss.closest(sP);
            if (Cs) {
              var ts, ks;
              const ss = null !== (ts = null === (ks = Cs.parentElement) || void 0 === ks ? void 0 : ks.closest("[data-pad-focusable]")) && void 0 !== ts ? ts : Cs;
              return (0, sC.r)(ss) ? {
                element: null,
                magnet: null
              } : {
                element: ss,
                magnet: Cs
              }
            }
            const os = tP(ss);
            return {
              element: os,
              magnet: os
            }
          })(ks) : {
            element: null,
            magnet: null
          });
          ss && ks && (0, Qs.t)(ks, ks, Cs)
        }
        setInteractive(ss) {
          let {
            element: Cs,
            magnet: ts
          } = ss;
          this.interactive = Cs, this.magnet = ts
        }
        clearHover() {
          this.hit && (0, Qs.t)(this.hit, null, this.getPoint()), this.hit = null, this.setInteractive({
            element: null,
            magnet: null
          })
        }
        beginPress() {
          const ss = this.hit;
          if (!ss || (0, Qs.I)(ss)) return {
            kind: "ignored"
          };
          const Cs = (0, Rk.e)(ss),
            ts = ss.closest("[data-pad-slider]");
          return Cs && ts ? {
            kind: "slider",
            slider: ts,
            adjuster: Cs
          } : ((0, Qs.v)(ss, this.getPoint()), {
            kind: "pointer",
            target: ss
          })
        }
        applySliderFraction(ss) {
          var Cs;
          const ts = ss.slider.getBoundingClientRect(),
            ks = ts.height > ts.width,
            os = null === (Cs = ss.slider.querySelector("[data-pad-slider-handle]")) || void 0 === Cs ? void 0 : Cs.getBoundingClientRect(),
            Es = os ? ks ? os.height : os.width : 0,
            Ps = (ks ? ts.height : ts.width) - Es;
          if (Ps <= 0) return;
          const Os = ks ? ts.bottom - Es / 2 - this.state.y : this.state.x - ts.left - Es / 2;
          ss.adjuster.setFraction(Math.max(0, Math.min(1, Os / Ps)))
        }
        updateConfirm(ss, Cs) {
          ss.wasPressed(Cs) && (this.press = ss.wokeDevice ? {
            kind: "ignored"
          } : this.beginPress(), this.draggedSlider = "slider" === this.press.kind ? this.press.slider : null, this.beginRepeat());
          const ts = this.press;
          if (!ts) return;
          if (ss.isHeld(Cs)) return "slider" === ts.kind && this.applySliderFraction(ts), void this.updateRepeat();
          this.press = null;
          const ks = this.repeated;
          if (this.endRepeat(), !ss.wasReleased(Cs)) return void this.endPressWithoutClick(ts);
          const os = this.getPoint(),
            Es = this.hit;
          if ("slider" === ts.kind && ts.adjuster.endDrag(), "pointer" === ts.kind) {
            const ss = null !== Es && void 0 !== Es ? Es : ts.target.isConnected ? ts.target : null;
            ss && (0, Qs.x)(ss, os);
            const Cs = Es && ts.target.isConnected && !ks ? ((ss, Cs) => {
              for (let ts = ss; ts; ts = ts.parentElement)
                if (ts.contains(Cs)) return ts;
              return null
            })(ts.target, Es) : null;
            Cs && (ko.noteCursorActivation(Cs), (0, Ms.f)(Cs, new MouseEvent("click", (0, Qs.T)(os, 0, 0))), (0, Qs.j)(Cs), (0, Qs.R)(Cs) && (0, Qs.N)(Cs))
          }
        }
        beginRepeat() {
          var ss, Cs, ts;
          const ks = null !== (ss = null === (Cs = this.hit) || void 0 === Cs ? void 0 : Cs.closest("[data-pad-repeat]")) && void 0 !== ss ? ss : null;
          this.repeatStop = ks, this.repeatKey = null !== (ts = null === ks || void 0 === ks ? void 0 : ks.getAttribute("data-pad-repeat")) && void 0 !== ts ? ts : null, this.repeated = !1, this.confirmRepeat.reset(), this.confirmRepeat.update(!0, performance.now())
        }
        updateRepeat() {
          const ss = this.repeatStop;
          if (!ss) return;
          const Cs = this.hit;
          ss.isConnected && !(0, sC.r)(ss) && ss.getAttribute("data-pad-repeat") === this.repeatKey && Cs && ss.contains(Cs) ? ss.hasAttribute("data-pad-repeat-wait") || this.confirmRepeat.update(!0, performance.now()) && (this.repeated = !0, ko.noteCursorActivation(ss), (0, Ms.f)(ss, new MouseEvent("click", (0, Qs.T)(this.getPoint(), 0, 0)))) : this.repeatStop = null
        }
        endRepeat() {
          this.repeatStop = null, this.repeated = !1
        }
        endPressWithoutClick(ss) {
          "slider" === ss.kind && ss.adjuster.endDrag(), "pointer" === ss.kind && ss.target.isConnected && (0, Qs.x)(ss.target, this.getPoint())
        }
        cancelPress() {
          this.endRepeat(), this.press && (this.endPressWithoutClick(this.press), this.press = null)
        }
        updateSecondary(ss, Cs) {
          ss.wasPressed(Cs) && (this.secondaryArmed = null !== this.hit), this.secondaryArmed && !ss.isHeld(Cs) && (this.secondaryArmed = !1, ss.wasReleased(Cs) && this.hit && (0, Qs.q)(this.hit, this.getPoint(), 2))
        }
        updateScroll(ss, Cs) {
          const ts = vs(ss.rightStick, ss.dtMs);
          if (0 === ts.x && 0 === ts.y) return void(this.scrollRemainder = {
            x: 0,
            y: 0
          });
          this.scrollRemainder = {
            x: this.scrollRemainder.x + ts.x,
            y: this.scrollRemainder.y + ts.y
          };
          const ks = Math.trunc(this.scrollRemainder.x),
            os = Math.trunc(this.scrollRemainder.y);
          this.scrollRemainder = {
            x: this.scrollRemainder.x - ks,
            y: this.scrollRemainder.y - os
          };
          const Es = this.hit;
          if (!Es) return;
          let Ps = !1;
          if (0 !== os) {
            const ss = kP(Es, "y", os > 0 ? 1 : -1, Cs);
            ss && (ss.scrollBy({
              top: os,
              behavior: "instant"
            }), Ps = !0)
          }
          if (0 !== ks) {
            const ss = kP(Es, "x", ks > 0 ? 1 : -1, Cs);
            ss && (ss.scrollBy({
              left: ks,
              behavior: "instant"
            }), Ps = !0)
          }
          Ps && (this.lastHitTestMs = -1 / 0)
        }
        vx() {
          Ys.set({
            x: this.state.x,
            y: this.state.y,
            visible: this.isVisible(),
            pressed: null !== this.press && "ignored" !== this.press.kind
          })
        }
      },
      EP = () => {
        const ss = (0, Ls.useMemo)((() => new rs), []),
          Cs = (0, qs.z)();
        return (0, Ls.useEffect)((() => {
          if (!Cs) return;
          let ts = 0,
            ks = {
              of: null,
              atMs: 0,
              list: []
            };
          const os = document.getElementsByClassName(ck),
            Es = ss => {
              for (const Cs of [...os]) Cs !== ss && Cs.classList.remove(ck)
            },
            Ps = () => {
              var Cs;
              ts = requestAnimationFrame(Ps);
              const os = (() => {
                const ss = ko.getFocused();
                if (ko.isActive() && null !== ss && void 0 !== ss && ss.isConnected) return ss;
                const Cs = oP.getHighlighted();
                return null !== Cs && void 0 !== Cs && Cs.isConnected ? Cs : null
              })();
              Es(os), os && !os.classList.contains(ck) && os.classList.add(ck);
              const Os = null !== (Cs = null === os || void 0 === os ? void 0 : os.closest("[data-pad-reticle-box]")) && void 0 !== Cs ? Cs : os;
              ss.show(Os ? ((ss, Cs) => {
                let ts = ss.left,
                  ks = ss.top,
                  os = ss.right,
                  Es = ss.bottom;
                for (const Ps of Cs) {
                  if (!Ps) continue;
                  const ss = Ks(Ps);
                  ts = Math.max(ts, ss.left), ks = Math.max(ks, ss.top), os = Math.min(os, ss.right), Es = Math.min(Es, ss.bottom)
                }
                return os <= ts || Es <= ks ? null : {
                  left: ts,
                  top: ks,
                  width: os - ts,
                  height: Es - ks
                }
              })(Os.getBoundingClientRect(), (ss => {
                const Cs = performance.now();
                return (ks.of !== ss || Cs - ks.atMs > 500) && (ks = {
                  of: ss,
                  atMs: Cs,
                  list: [Gs(ss, "y"), Gs(ss, "x")]
                }), ks.list
              })(Os)) : null)
            };
          return ts = requestAnimationFrame(Ps), () => {
            cancelAnimationFrame(ts), Es(null), ss.hide()
          }
        }), [Cs, ss]), (0, ys.jsx)(Zs, {
          placer: ss,
          className: "PadFocusRing"
        })
      },
      PP = (ss, Cs) => {
        ss.style.transform = `translate3d(${Cs.x}px, ${Cs.y}px, 0)`, ss.classList.toggle("Visible", Cs.visible), ss.classList.toggle("Pressed", Cs.pressed)
      },
      OP = () => {
        const ss = (0, Ls.useRef)(null);
        return (0, Ls.useEffect)((() => {
          const Cs = Ys.subscribe((Cs => {
            ss.current && PP(ss.current, Cs)
          }));
          return ss.current && PP(ss.current, Ys.get()), Cs
        }), []), (0, ys.jsx)("div", {
          ref: ss,
          className: "PadCursorView",
          "aria-hidden": "true",
          children: (0, ys.jsx)("div", {
            className: "PadCursorGlyph",
            children: "+"
          })
        })
      },
      zP = [{
        id: "google-consent",
        find: () => document.querySelector(".fc-consent-root"),
        startSelectors: [".fc-cta-do-not-consent", ".fc-cta-manage-options"]
      }],
      hP = "PadOverThirdParty",
      pP = new Set(zP.map((ss => ss.id))),
      xP = () => {
        const ss = zP.map((ss => {
            let {
              id: Cs,
              find: ts,
              startSelectors: ks
            } = ss;
            return (0, Pk.l)({
              id: Cs,
              kind: "popup",
              getRoot: () => {
                const ss = ts(),
                  Cs = ss ? ((ss, Cs) => {
                    var ts;
                    for (const ks of Cs) {
                      const Cs = ss.querySelector(ks);
                      if (Cs) return Cs
                    }
                    return null !== (ts = [...ss.querySelectorAll("button")].find((ss => !ss.matches(".fc-cta-consent")))) && void 0 !== ts ? ts : null
                  })(ss, ks) : null;
                if (ss && Cs && !Cs.hasAttribute("data-pad-default-focus")) {
                  for (const Cs of ss.querySelectorAll("[data-pad-default-focus]")) Cs.removeAttribute("data-pad-default-focus");
                  for (const Cs of ss.querySelectorAll("[data-pad-hint-bar-avoid]")) Cs.removeAttribute("data-pad-hint-bar-avoid");
                  Cs.setAttribute("data-pad-default-focus", ""), ((ss, Cs) => {
                    let ts = ss;
                    for (let ks = ss.parentElement; ks && Cs.contains(ks) && !(ks.getBoundingClientRect().height >= window.innerHeight / 2); ks = ks.parentElement) ts = ks;
                    return ts
                  })(Cs, ss).setAttribute("data-pad-hint-bar-avoid", "")
                }
                return ss
              },
              close: null,
              memoryKey: null
            })
          })),
          Cs = document.documentElement,
          ts = Ps.h.onFrame((() => {
            const ss = (0, qs.h)() ? fk() : null,
              ts = !!ss && (ks = ss.layer, pP.has(ks.id));
            var ks;
            Cs.classList.contains(hP) !== ts && Cs.classList.toggle(hP, ts)
          }));
        return () => {
          for (const Cs of ss) Cs();
          ts(), Cs.classList.remove(hP)
        }
      },
      DP = "PadLargePointer",
      qP = () => {
        (0, Ls.useEffect)((() => {
          const ss = (0, Ms.l)(document.body),
            Cs = ko.install(),
            ts = oP.install(),
            ks = xP();
          return () => {
            ss(), Cs(), ts(), ks()
          }
        }), []);
        const {
          largePointer: ss
        } = (0, Ds.s)(), Cs = (0, iE.z)() && ss;
        return (0, Ls.useEffect)((() => {
          if (Cs) return document.documentElement.classList.add(DP), () => {
            document.documentElement.classList.remove(DP)
          }
        }), [Cs]), (0, Os.createPortal)((0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)(mE, {}), (0, ys.jsx)(EP, {}), (0, ys.jsx)(OP, {})]
        }), document.body)
      };
    var fP = ts(10982),
      HP = ts(11001),
      TP = ts(10988);
    ts(11004);
    const MP = (ss, Cs) => {
        const [ts, ks] = (0, Ls.useState)(!1), [os, Es] = (0, Ls.useState)(null), Ps = (0, Ls.useRef)(null), Os = (0, Ls.useCallback)((ss => {
          Ps.current = ss, Es(ss)
        }), []), zs = (0, Ls.useCallback)((() => {
          ks(!1), Os(null)
        }), [Os]), ps = (0, Ls.useCallback)((() => {
          ks(!0)
        }), []), xs = (0, Ls.useCallback)(((ss, Cs) => {
          Os((0, TP.D)(ss, Cs, Ps.current))
        }), [Os]);
        (0, Ls.useLayoutEffect)((() => (Cs(ts), (0, rE.o)(ss, ts), hs.j.vx(rE.l), () => {
          Cs(!1), (0, rE.o)(ss, !1), hs.j.vx(rE.l)
        })), [ts, ss, Cs]), (0, Ao.e)("appManagerUpdated|activeInputDevice", (ss => {
          "gamepad" !== ss && zs()
        })), (0, Ao.e)("appManagerUpdated|gameState", (ss => {
          "inGame" !== ss && zs()
        }));
        const Ds = () => {
          (0, pt.p)() && zs()
        };
        return (0, Ao.e)("appManagerUpdated|openEverythingMenuName", Ds), (0, Ao.e)("appManagerUpdated|openInGameMenuName", Ds), {
          open: ts,
          picked: os,
          pickedRef: Ps,
          show: ps,
          aim: xs,
          close: zs
        }
      },
      wP = ss => {
        let {
          className: Cs,
          slotCount: ts,
          picked: ks,
          slotLabel: os,
          renderSlot: Es,
          centre: Ps
        } = ss;
        const Os = Array.from({
          length: ts
        }, ((ss, Cs) => Cs));
        return (0, ys.jsx)("div", {
          className: Us()("EmoteWheelOverlay PadRadialWheel", Cs),
          children: (0, ys.jsxs)("div", {
            className: "EmoteWheel",
            style: {
              width: 2 * TP.r + "rem",
              height: 2 * TP.r + "rem"
            },
            children: [(0, ys.jsxs)("svg", {
              className: "EmoteWheelSvg",
              viewBox: `0 0 ${TP.p} ${TP.p}`,
              children: [Os.map((ss => (0, ys.jsx)("path", {
                d: (0, TP.v)(ss, ts, TP.g, TP.j, TP.m),
                className: Us()("EmoteWheelWedge", {
                  EmoteWheelWedgeHighlighted: ss === ks
                }),
                "aria-label": os(ss)
              }, ss))), (0, ys.jsx)("circle", {
                className: "EmoteWheelOuterRing",
                cx: TP.g,
                cy: TP.g,
                r: TP.m
              }), (0, ys.jsx)("circle", {
                className: "EmoteWheelInnerRing",
                cx: TP.g,
                cy: TP.g,
                r: TP.j
              }), null !== ks && (0, ys.jsx)("path", {
                className: "EmoteWheelWedgeOutline",
                d: (0, TP.v)(ks, ts, TP.g, TP.j, TP.m)
              })]
            }), Os.map((ss => {
              const Cs = (0, TP.y)(ss, ts);
              return (0, ys.jsx)("div", {
                className: Us()("PadRadialWheelSlot SmallTextBold", {
                  PadRadialWheelSlotPicked: ss === ks
                }),
                style: {
                  left: `calc(50% + ${TP.c*Math.cos(Cs)}rem)`,
                  top: `calc(50% + ${TP.c*Math.sin(Cs)}rem)`
                },
                "aria-hidden": !0,
                children: Es(ss)
              }, ss)
            })), (0, ys.jsx)("div", {
              className: "EmoteWheelHint SmallTextBold",
              children: Ps
            })]
          })
        })
      },
      XP = TE.f.length,
      AP = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = MP("chat", ct.r), ts = (0, BE.s)();
        return (0, Ao.e)(ct.p, (() => {
          Cs.open || (0, fP.h)() || (0, HP.o)() || "inGame" !== zs.c.get("gameState") || (0, pt.p)() || !(0, Bt.e)() || Cs.show()
        })), (0, Ao.e)(ct.g, (ss => {
          Cs.open && Cs.aim(ss, XP)
        })), (0, Ao.e)(ct.m, (() => {
          var ss;
          if (!Cs.open) return;
          const ks = Cs.pickedRef.current;
          null !== ks ? TE.g.claim(performance.now()) && (Cs.close(), null === (ss = (0, Bt.e)()) || void 0 === ss || ss.sendLine(ts[ks])) : Cs.close()
        })), (0, Ao.e)(ct.j, Cs.close), Cs.open ? (0, ys.jsx)(wP, {
          className: "QuickChatWheel",
          slotCount: XP,
          picked: Cs.picked,
          slotLabel: ss => ts[ss],
          renderSlot: ss => ts[ss],
          centre: null !== Cs.picked ? ts[Cs.picked] : ss("controller:quickChatPick")
        }) : null
      },
      SP = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = MP("actionButton", HP.p), [ts, ks] = (0, Ls.useState)([]);
        if ((0, Ao.e)(HP.l, (ss => {
            Cs.open || (0, fP.h)() || (0, ct.e)() || "inGame" !== zs.c.get("gameState") || (0, pt.p)() || (ks(ss), Cs.show())
          })), (0, Ao.e)(HP.e, (ss => {
            Cs.open && Cs.aim(ss, ts.length)
          })), (0, Ao.e)(HP.j, (() => {
            if (!Cs.open) return;
            const ss = Cs.pickedRef.current;
            Cs.close(), null !== ss && hs.j.vx(HP.m, ts[ss])
          })), (0, Ao.e)(HP.h, Cs.close), !Cs.open) return null;
        const Es = null !== Cs.picked ? ts[Cs.picked] : null;
        return (0, ys.jsx)(wP, {
          className: "ActionWheel",
          slotCount: ts.length,
          picked: Cs.picked,
          slotLabel: Cs => {
            const ks = ts[Cs];
            return "reload" === ks.kind ? ss("controller:gameplayReload") : "customButton" === ks.kind ? ks.description || ks.icon : "touchButton" === ks.kind && "string" === typeof ks.label ? ks.label : ""
          },
          renderSlot: ss => (0, ys.jsx)(Fo, {
            action: ts[ss]
          }),
          centre: Es ? (0, ys.jsx)(Fo, {
            action: Es
          }) : ss("controller:actionWheelPick")
        })
      };
    var uP = ts(91);
    const nP = () => ((0, Ls.useEffect)((() => {
        var ss, Cs;
        const ts = (0, Ms.l)(document.getElementById("root")),
          ks = (0, qs.c)(),
          os = (() => {
            const ss = [hs.j.subscribe(Eo.e, (() => {
                ho("blockBreak")
              })), hs.j.subscribe("damagedByOtherPlayer", (() => {
                ho("damage")
              })), hs.j.subscribe("yourAttackHit", (ss => {
                let {
                  hitSelf: Cs
                } = ss;
                Cs || ho("hit")
              }))],
              Cs = Ps.h.onActivePadChanged((ss => {
                ss && ho("connect")
              }));
            return () => {
              for (const Cs of ss) hs.j.unsubscribe(Cs);
              Cs()
            }
          })(),
          Es = (() => {
            const ss = new Ho({
              getVisitId: fo.getVisitSessionId,
              peekVisitId: fo.peekVisitSessionId,
              readReportedVisitId: () => {
                const ss = qo.m.getItem(To);
                return "string" === typeof ss ? ss : null
              },
              writeReportedVisitId: ss => {
                qo.m.setItem(To, ss)
              },
              isPadActive: qs.h,
              getPadFamily: () => {
                var ss, Cs;
                return null !== (ss = null === (Cs = Ps.h.getActivePad()) || void 0 === Cs ? void 0 : Cs.family) && void 0 !== ss ? ss : null
              },
              canReport: xo.isBloxdGa4Ready,
              getInputType: Do.e,
              Rx: xo.logControllerUsedToGtag
            });
            let Cs = 0,
              ts = null;
            const ks = os => {
                null === ts && ("notReady" !== ss.check(os) || null !== ts || Cs >= 20 || (Cs++, ts = setTimeout((() => {
                  ts = null, ks(!1)
                }), 3e3)))
              },
              os = hs.j.subscribe("appManagerUpdated|activeInputDevice", (() => {
                ks(!0)
              })),
              Es = (0, fo.onVisitStarted)((() => {
                Cs = 0, ks(!0)
              }));
            return () => {
              hs.j.unsubscribe(os), Es(), null !== ts && clearTimeout(ts)
            }
          })(),
          Os = Ps.h.onFrame(((ss, Cs, ts) => {
            const ks = (0, qs.k)(ss, ts);
            xs.e.dispatch(ss, Cs, ks)
          }));
        let ps = null !== (ss = null === (Cs = Ps.h.getActivePad()) || void 0 === Cs ? void 0 : Cs.family) && void 0 !== ss ? ss : null;
        const fs = Ps.h.onActivePadChanged((ss => {
            var Cs, ts;
            (xs.e.reset(), (0, qs.r)(), hs.j.vx(Ps.d, ss), (null !== (Cs = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== Cs ? Cs : null) !== ps) && (ps = null !== (ts = null === ss || void 0 === ss ? void 0 : ss.family) && void 0 !== ts ? ts : null, hs.j.vx(Ds.e, (0, Ds.m)()));
            !ss && (0, qs.h)() && (0, qs.v)(zs.c.get("isTouchScreen") ? "touch" : "keyboardMouse")
          })),
          Hs = () => {
            "visible" !== document.visibilityState && xs.e.clear()
          },
          Ts = () => {
            xs.e.clear()
          };
        document.addEventListener("visibilitychange", Hs), window.addEventListener("blur", Ts), Ps.h.start(), (0, po.h)();
        const ws = null;
        return () => {
          ts(), ks(), os(), Es(), Os(), fs(), document.removeEventListener("visibilitychange", Hs), window.removeEventListener("blur", Ts), Ps.h.stop(), null === ws || void 0 === ws || ws()
        }
      }), []), (0, ys.jsxs)("div", {
        className: "ControllerRoot",
        children: [(0, ys.jsx)(go, {}), (0, ys.jsx)(Io, {}), (0, ys.jsx)(Yo, {}), (0, ys.jsx)(yE, {}), (0, ys.jsx)(qP, {}), (0, ys.jsx)(AP, {}), (0, ys.jsx)(SP, {})]
      })),
      vP = () => uP.featureFlags.useControllerSupport ? (0, ys.jsx)(nP, {}) : null;
    var lP = ts(10359),
      VP = ts(11012);
    const GP = new Set(po.d),
      aP = ss => `${VP.r}${(0,Ds.p)()}/${ss}`,
      FP = ss => {
        if (!(0, VP.n)(ss)) return null;
        const [Cs, ts] = ss.slice(VP.r.length).split("/");
        return (0, lP.h)(Cs) && GP.has(ts) ? (0, po.c)(Cs, ts) : null
      };
    var BP = ts(11018);
    const bP = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, qs.z)(), {
          gameState: ts,
          isUiHidden: ks
        } = (0, zs.j)(["gameState", "isUiHidden"]), {
          hideButtonHints: Es,
          sneakMode: Ps
        } = (0, Ds.s)(), [Os, hs] = (0, Ls.useState)(BP.e);
        return (0, Ao.e)(Lo.m, hs), Cs && !ks && "inGame" === ts && Os ? (0, ys.jsxs)("div", {
          className: "PadSneakChip SmallTextBold",
          children: [!Es && (0, ys.jsx)(Go, {
            glyph: (0, ps.j)("toggle" === Ps ? "sneak" : "sneakToggle")
          }), (0, ys.jsx)("span", {
            children: ss("controller:gameplaySneaking")
          })]
        }) : null
      },
      cP = 12,
      KP = ss => {
        let {
          trigger: Cs,
          className: ts,
          children: ks
        } = ss;
        const os = (0, Ls.useRef)(null);
        return (0, Ls.useEffect)((() => {
          let ss = 0;
          const ts = Gs(Cs, "y"),
            ks = () => {
              ss = requestAnimationFrame(ks);
              const Es = os.current;
              if (!Es || null === Cs || void 0 === Cs || !Cs.isConnected) return;
              const {
                left: Ps,
                top: Os
              } = function(ss, Cs, ts) {
                let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
                  os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
                const Es = ss.left + ss.width / 2,
                  Ps = Math.max(cP, ts.width - cP - Cs.width),
                  Os = Math.min(Math.max(Es - Cs.width / 2, cP), Ps),
                  zs = ts.height - ks;
                let hs = 0,
                  ps = zs;
                if (os) {
                  const ss = Math.max(0, os.top),
                    ks = Math.min(zs, os.bottom);
                  ks - ss >= Math.max(ts.height / 2, Cs.height + 24) && (hs = ss, ps = ks)
                }
                const xs = ss.top + ss.height / 2 < (hs + ps) / 2 ? ps - cP - Cs.height : hs + cP;
                return {
                  left: Os,
                  top: Math.max(cP, xs)
                }
              }(Cs.getBoundingClientRect(), {
                width: Es.offsetWidth,
                height: Es.offsetHeight
              }, {
                width: window.innerWidth,
                height: window.innerHeight
              }, parseFloat(document.documentElement.style.getPropertyValue(IE)) || 0, null !== ts && void 0 !== ts && ts.isConnected ? ts.getBoundingClientRect() : null);
              Es.style.transform = `translate3d(${Math.round(Ps)}px, ${Math.round(Os)}px, 0)`, Es.style.visibility = "visible"
            };
          return ks(), () => {
            cancelAnimationFrame(ss)
          }
        }), [Cs]), (0, ys.jsx)("div", {
          ref: os,
          className: ts,
          style: {
            position: "fixed",
            left: 0,
            top: 0,
            visibility: "hidden"
          },
          children: ks
        })
      };
    var RP = ts(1679),
      LP = ts(11024),
      gP = ts(1766),
      UP = ts(3882),
      yP = ts(11031),
      WP = ts(11039);
    const iP = {
        shop: {
          icon: "cart-shopping",
          labelKey: "controller:menusShop"
        },
        tasks: {
          icon: "bars",
          labelKey: "controller:menusTasks"
        },
        invite: {
          icon: "user-plus",
          labelKey: "controller:menusInvite"
        },
        leave: {
          icon: "arrow-left",
          labelKey: "settingsMenu:exitGame"
        }
      },
      rP = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, qs.z)(), ts = (0, LP.e)(), ks = (0, Zo.i)("_tasks"), Es = (0, Zo.i)("_availableLeaderboards");
        if (!Cs) return null;
        const Ps = (ss => {
          let {
            hasShop: Cs,
            hasTasksOrLeaderboards: ts,
            canInvite: ks
          } = ss;
          const os = [];
          return Cs && os.push("shop"), ts && os.push("tasks"), ks && os.push("invite"), os.push("leave"), os
        })({
          hasShop: ts,
          hasTasksOrLeaderboards: !(!ks && !Es),
          canInvite: (0, UP.d)()
        });
        return (0, ys.jsx)("div", {
          className: "PadLobbyShortcuts",
          children: Ps.map((Cs => {
            const {
              icon: ts,
              labelKey: ks
            } = iP[Cs], os = "leave" === Cs ? gP.H : gP.c;
            return (0, ys.jsx)(os, {
              className: "PadLobbyShortcut",
              onClick: () => {
                (ss => {
                  switch (ss) {
                    case "shop":
                      return hs.j.vx(WP.m), void zs.c.set({
                        openEverythingMenuName: ht.l.SHOP
                      });
                    case "tasks":
                      return void hs.j.vx("toggleMenu", "retentionFeatures");
                    case "invite":
                      return void(0, UP.g)();
                    case "leave":
                      (0, yP.b)()
                  }
                })(Cs)
              },
              children: (0, ys.jsxs)("div", {
                className: "PadLobbyShortcutInner",
                children: [(0, ys.jsx)(RP.c, {
                  name: ts
                }), (0, ys.jsx)("span", {
                  children: ss(ks)
                })]
              })
            }, Cs)
          }))
        })
      };
    var ZP = ts(2312);
    const QP = fs.u,
      JP = ["forward", "backward", "left", "right", "sprint"],
      IP = ss => ss.ctrlKey || ss.altKey || "Alt" === ss.key || "ArrowUp" === ss.key || "ArrowDown" === ss.key || "Tab" === ss.code || "/" === ss.key || "Slash" === ss.code;
    class YP {
      constructor() {
        this.armed = !1, this.swallowedKeys = new Set, this.previousHeld = new Array(fs.N).fill(!1), this.leftStickWasPressed = !1, this.rightStickWasPressed = !1, this.consumeNextFrame = !1, this.consumeAfterContinue = !1
      }
      setArmed(ss) {
        this.armed = ss
      }
      blocksGameplay() {
        return this.armed || this.consumeNextFrame
      }
      onKeyDown(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        return !this.armed || Cs ? !ss.repeat && this.swallowedKeys.delete(ss.code) ? {
          swallow: !1,
          continues: !1
        } : {
          swallow: this.swallowedKeys.has(ss.code),
          continues: !1
        } : "Escape" === ss.key || ss.repeat && !this.swallowedKeys.has(ss.code) ? {
          swallow: !1,
          continues: !1
        } : ts ? {
          swallow: !1,
          continues: !0
        } : (this.swallowedKeys.add(ss.code), {
          swallow: !0,
          continues: (0, qs.g)(ss)
        })
      }
      onKeyUp(ss) {
        return this.swallowedKeys.delete(ss.code)
      }
      forgetKeys() {
        this.swallowedKeys.clear()
      }
      onPadFrame(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
          ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const os = (0, fs.n)(ss.values, this.previousHeld),
          Es = null === ts ? -1 : (0, fs.g)(ts),
          Ps = Es >= 0 && os[Es] && !this.previousHeld[Es],
          Os = os.some(((ss, Cs) => ss && !this.previousHeld[Cs] && Cs !== Es)),
          zs = Math.hypot(ss.leftStick.x, ss.leftStick.y) >= QP,
          hs = Math.hypot(ss.rightStick.x, ss.rightStick.y) >= QP,
          ps = zs && !this.leftStickWasPressed || hs && !this.rightStickWasPressed;
        this.previousHeld = os, this.leftStickWasPressed = zs, this.rightStickWasPressed = hs;
        let xs = !1;
        this.consumeNextFrame && (this.consumeNextFrame = !1, xs = !0);
        const Ds = !Cs && Ps && !ks,
          qs = !Ds && this.armed && !Cs && (Os || ps);
        return (Ds || qs) && (this.consumeNextFrame = !0, this.consumeAfterContinue = qs, xs = !0), {
          continues: qs,
          back: Ds,
          consumeHeld: xs
        }
      }
      consumeLeavesMoveStick() {
        return this.consumeAfterContinue
      }
    }
    const dP = new Set([...ZP.j, ...ZP.z]),
      eP = ss => ((ss, Cs, ts) => {
        const ks = Object.keys(Cs).filter((ks => !ts.has(ks) && Cs[ks].includes(ss)));
        return ks.length > 0 && ks.every((ss => JP.includes(ss)))
      })(ss, ZP.p, dP),
      NP = (ss, Cs, ts) => {
        const ks = new YP,
          os = ss => {
            if (!ss.isTrusted) return;
            const {
              swallow: ts,
              continues: os
            } = ks.onKeyDown(ss, !(0, qs.G)(ss) || (0, oo.h)() || (0, pt.p)(), eP(ss.code));
            ts && (ss.stopImmediatePropagation(), IP(ss) && ss.preventDefault()), os && ((0, qs.v)("keyboardMouse"), Cs())
          },
          Es = ss => {
            ss.isTrusted && ks.onKeyUp(ss) && (ss.stopImmediatePropagation(), IP(ss) && ss.preventDefault())
          },
          Os = () => {
            ks.forgetKeys()
          };
        window.addEventListener("keydown", os, !0), window.addEventListener("keyup", Es, !0), window.addEventListener("blur", Os);
        const zs = Ps.h.onFrame((ss => {
            const os = xs.e.getActiveConsumerName(),
              Es = ts(),
              Ps = Es ? (0, ps.j)("menuBack") : null,
              Os = null !== os && "gameplay" !== os,
              {
                continues: zs,
                back: hs,
                consumeHeld: fs
              } = ks.onPadFrame(ss, Os, Ps, (0, qs.i)(ss));
            if (fs) {
              const ss = (0, Ds.m)().swapSticks ? "right" : "left";
              xs.e.consumeAllHeld(ks.consumeLeavesMoveStick() ? ss : null)
            }
            hs ? null === Es || void 0 === Es || Es() : zs && Cs()
          })),
          hs = (0, oo.i)(`pressToContinue:${ss}`, (() => ks.blocksGameplay()));
        return {
          setArmed: ss => {
            ks.setArmed(ss)
          },
          dispose: () => {
            window.removeEventListener("keydown", os, !0), window.removeEventListener("keyup", Es, !0), window.removeEventListener("blur", Os), zs(), hs()
          }
        }
      };
    var mP = ts(6876),
      jP = ts(5354),
      sO = ts(5070),
      CO = ts(10361);
    const tO = ss => {
        let {
          text: Cs
        } = ss;
        return (0, ys.jsx)("div", {
          className: "ControllerSettingsHeading",
          children: Cs
        })
      },
      kO = ss => {
        let {
          label: Cs,
          hint: ts,
          options: ks,
          value: Es,
          onChange: Ps
        } = ss;
        const {
          t: Os
        } = (0, os.F)();
        return (0, ys.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ys.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: [(0, ys.jsxs)("div", {
              className: "ControllerChoiceText",
              children: [(0, ys.jsx)("div", {
                className: "SliderText",
                children: Cs
              }), ts && (0, ys.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ts
              })]
            }), (0, ys.jsx)(sO.b, {
              options: ks.map((ss => ({
                label: "label" in ss ? ss.label : Os(ss.labelKey),
                value: ss.value
              }))),
              value: Es,
              onChange: ss => {
                Ps(ss.value)
              }
            })]
          })
        })
      },
      oO = ss => {
        let {
          settingKey: Cs,
          label: ts,
          range: ks,
          format: os
        } = ss;
        const Es = (0, Ds.s)();
        return (0, ys.jsx)(mP.j, {
          name: ts,
          min: ks.min,
          max: ks.max,
          step: ks.step,
          padStep: ks.step,
          initValue: Es[Cs],
          format: os,
          onChange: ss => {
            (0, Ds.r)({
              [Cs]: (0, CO.t)(ss, ks)
            })
          }
        })
      };
    var EO = ts(11046),
      PO = ts(11055);
    const OO = ss => ss instanceof DOMException && ("SecurityError" === ss.name || "NotAllowedError" === ss.name),
      zO = ss => {
        const [Cs] = [...ss.controllers].sort(((ss, Cs) => PO.r[ss] - PO.r[Cs]));
        return PO.o[Cs]
      },
      hO = ss => {
        (0, EO.e)().allowPhoneMotion().catch((Cs => {
          ss && OO(Cs) ? ss() : console.warn("Could not enable the motion sensor", Cs)
        }))
      },
      pO = {
        waiting: "controller:settingsGyroPhoneWaiting",
        noSensor: "controller:settingsGyroPhoneNoSensor",
        on: "controller:settingsGyroPhoneOn",
        denied: "controller:settingsGyroPhoneDenied"
      },
      xO = ss => {
        let {
          status: Cs
        } = ss;
        const {
          t: ts
        } = (0, os.F)(), [ks, Es] = (0, Ls.useState)(null), Ps = `${Cs.controllers.join(",")}|${Cs.phoneMotion}`;
        (0, Ls.useEffect)((() => {
          Es(null)
        }), [Ps]);
        const Os = () => {
          (0, EO.e)().connectController().then((ss => {
            Es(ss > 0 ? "openFailed" : null)
          })).catch((ss => {
            OO(ss) ? Es("needsClick") : console.warn("Could not connect motion controller", ss)
          }))
        };
        if (Cs.hidSupported) {
          let ss = ts("controller:settingsGyroConnectHint");
          return "needsClick" === ks ? ss = ts("controller:settingsGyroConnectNeedsClick") : "openFailed" === ks ? ss = ts("controller:settingsGyroOpenFailed") : Cs.controllers.length > 0 && (ss = ts("controller:settingsGyroConnected", {
            name: zO(Cs)
          })), (0, ys.jsx)("div", {
            className: "SettingBox ControllerChoiceSetting",
            children: (0, ys.jsxs)("div", {
              className: "ControllerChoiceRow",
              children: [(0, ys.jsx)("div", {
                className: "ControllerSettingsHint",
                children: ss
              }), (0, ys.jsx)(gP.c, {
                onClick: Os,
                children: ts("controller:settingsGyroConnect")
              })]
            })
          })
        }
        if ("needsPermission" === Cs.phoneMotion) return (0, ys.jsx)("div", {
          className: "SettingBox ControllerChoiceSetting",
          children: (0, ys.jsxs)("div", {
            className: "ControllerChoiceRow",
            children: ["needsTap" === ks && (0, ys.jsx)("div", {
              className: "ControllerSettingsHint",
              children: ts("controller:settingsGyroAllowNeedsTap")
            }), (0, ys.jsx)(gP.c, {
              onClick: () => {
                hO((() => {
                  Es("needsTap")
                }))
              },
              children: ts("controller:settingsGyroAllowMotion")
            })]
          })
        });
        const zs = pO[Cs.phoneMotion];
        return zs ? (0, ys.jsx)("div", {
          className: "ControllerSettingsHint",
          children: ts(zs)
        }) : null
      },
      DO = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, Ds.s)(), ts = (0, EO.i)(), ks = (0, qs.C)(), Es = !ts.hidSupported && ts.phoneSupported && !ts.padConnected, Ps = (ts.hidSupported || ts.phoneSupported) && !Es, Os = (0, ps.j)("pause");
        return (0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)(tO, {
            text: ss("controller:settingsGyro")
          }), Es && (0, ys.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroPhoneNeedsController")
          }), !Ps && !Es && (0, ys.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss(ts.hidBlocked || ts.phoneBlocked ? "controller:settingsGyroBlocked" : "controller:settingsGyroUnsupported")
          }), Ps && (0, ys.jsx)(mP.d, {
            label: ss(ts.hidSupported ? "controller:settingsGyroToggle" : "controller:settingsGyroTogglePhone"),
            checked: Cs.gyroAiming,
            onClick: ss => {
              var Cs, ts;
              (0, Ds.r)({
                gyroAiming: ss
              });
              const ks = null === (Cs = null === (ts = navigator.userActivation) || void 0 === ts ? void 0 : ts.isActive) || void 0 === Cs || Cs;
              if (!ss || !ks) return;
              const os = (0, EO.e)(),
                Es = os.getStatus();
              Es.hidSupported ? os.connectControllerIfNoneGranted().catch((ss => {
                console.warn("Motion controller picker unavailable", ss)
              })) : "needsPermission" === Es.phoneMotion && hO()
            },
            circleInfoText: ss(ts.hidSupported ? "controller:settingsGyroToggleInfo" : "controller:settingsGyroToggleInfoPhone")
          }), Ps && ts.hidSupported && (0, ys.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsGyroSteamHint")
          }), Ps && Cs.gyroAiming && (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsx)(xO, {
              status: ts
            }), (0, ys.jsx)(oO, {
              settingKey: "gyroSensitivity",
              label: ss("controller:settingsGyroSensitivity"),
              range: CO.L,
              format: CO.E
            }), (0, ys.jsx)(kO, {
              label: ss("controller:settingsGyroActivation"),
              hint: "aiming" === Cs.gyroActivation && (0, ys.jsx)(jP.b, {
                text: ss("controller:settingsGyroAimingHint", {
                  button: jP.c
                }),
                glyph: (0, ps.j)("use")
              }),
              options: CO.K,
              value: Cs.gyroActivation,
              onChange: ss => {
                (0, Ds.r)({
                  gyroActivation: ss
                })
              }
            }), "button" === Cs.gyroActivation && (0, ys.jsx)(kO, {
              label: ss("controller:settingsGyroButton"),
              hint: ss("controller:settingsGyroButtonHint"),
              options: CO.q.filter((ss => ss !== Os || ss === Cs.gyroButton)).map((ss => ({
                label: Vo(ks, ss),
                value: ss
              }))),
              value: Cs.gyroButton,
              onChange: ss => {
                (0, Ds.r)({
                  gyroButton: ss
                })
              }
            })]
          })]
        })
      };
    var qO = ts(2249);
    const fO = () => {
      const {
        t: ss
      } = (0, os.F)(), Cs = (0, Ds.s)(), ts = (0, qs.C)();
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsx)(tO, {
          text: ss("controller:settingsAccessibility")
        }), (0, ys.jsx)(mP.d, {
          label: ss("controller:settingsSwapConfirmBack"),
          checked: (0, ps.K)(Cs.swapConfirmBack, ts),
          onClick: ss => {
            (0, Ds.r)({
              swapConfirmBack: ss === (0, ps.K)(null, ts) ? null : ss
            }), qO.j.showMessage({
              translationKey: "controller:settingsSwapToast"
            })
          },
          circleInfoText: ss("controller:settingsSwapConfirmBackInfo")
        }), (0, ys.jsx)(kO, {
          label: ss("controller:settingsButtonRepeat"),
          hint: ss("controller:settingsButtonRepeatHint"),
          options: CO.p,
          value: Cs.buttonRepeat,
          onChange: ss => {
            (0, Ds.r)({
              buttonRepeat: ss
            })
          }
        }), (0, ys.jsx)(kO, {
          label: ss("controller:settingsTapHoldTime"),
          hint: ss("controller:settingsTapHoldTimeHint"),
          options: CO.mb,
          value: Cs.tapHoldTime,
          onChange: ss => {
            (0, Ds.r)({
              tapHoldTime: ss
            })
          }
        }), (0, ys.jsx)(kO, {
          label: ss("controller:settingsEmoteButton"),
          hint: ss("wheel" === Cs.emoteButton ? "controller:settingsEmoteButtonWheelHint" : "controller:settingsEmoteButtonTapHoldHint"),
          options: CO.B,
          value: Cs.emoteButton,
          onChange: ss => {
            (0, Ds.r)({
              emoteButton: ss
            })
          }
        }), (0, ys.jsx)(kO, {
          label: ss("controller:settingsAttackMode"),
          hint: ss("toggle" === Cs.attackMode ? "controller:settingsAttackToggleHint" : "controller:settingsAttackHoldHint"),
          options: CO.m,
          value: Cs.attackMode,
          onChange: ss => {
            (0, Ds.r)({
              attackMode: ss
            })
          }
        }), (0, ys.jsx)(mP.d, {
          label: ss("controller:settingsLargePointer"),
          checked: Cs.largePointer,
          onClick: ss => {
            (0, Ds.r)({
              largePointer: ss
            })
          },
          circleInfoText: ss("controller:settingsLargePointerInfo")
        })]
      })
    };
    var HO = ts(11063);
    const TO = new class {
        constructor(ss) {
          this.router = ss, this.current = null
        }
        claim(ss, Cs) {
          const ts = this.current;
          ts && (this.current = null, ts.release(), ts.onTakenOver());
          const ks = this.router.register({
              ...ss,
              name: "capture"
            }),
            os = {
              release: ks,
              onTakenOver: Cs
            };
          return this.current = os, () => {
            this.current === os && (this.current = null), ks()
          }
        }
      }(xs.e),
      MO = ss => {
        (0, Ls.useEffect)((() => {
          if (!ss) return;
          const Cs = ss();
          let ts = !1;
          const ks = () => {
              ts || (ts = !0, Cs.onEnd())
            },
            os = TO.claim({
              isActive: () => !ts,
              onFrame: ss => {
                Cs.onFrame(ss, ks)
              }
            }, ks),
            Es = void 0 === Cs.timeoutMs ? void 0 : window.setTimeout(ks, Cs.timeoutMs),
            Ps = ss => {
              "Escape" === ss.key && (ss.preventDefault(), ss.stopPropagation(), ks())
            };
          return window.addEventListener("keydown", Ps, !0), () => {
            ts = !0, os(), window.clearTimeout(Es), window.removeEventListener("keydown", Ps, !0)
          }
        }), [ss])
      },
      wO = ss => {
        let {
          row: Cs,
          capturing: ts,
          onCapture: ks,
          holdFillRef: Es,
          onRebind: Ps,
          swapped: Os
        } = ss;
        const {
          t: zs
        } = (0, os.F)();
        if ("fixed" === Cs.kind) return (0, ys.jsx)("div", {
          className: "ControlRow PadControlRow PadControlRowFixed",
          children: (0, ys.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ys.jsx)("div", {
              className: "ControlName",
              children: zs(Cs.labelKey)
            }), (0, ys.jsx)("div", {
              className: "ControlBindingsContainer",
              children: (0, ys.jsx)("div", {
                className: "ControlBindingsList",
                children: (0, ys.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  children: (0, ys.jsx)(Go, {
                    glyph: "move" === Cs.stick ? (0, ps.u)() : (0, ps.r)()
                  })
                })
              })
            })]
          })
        });
        const {
          action: hs
        } = Cs, xs = (0, ps.j)(hs), Ds = (0, ps.l)(hs), qs = xs !== Ds && (0, ps.d)(hs, Ds);
        return (0, ys.jsxs)("div", {
          className: Us()("ControlRow PadControlRow", {
            Capturing: ts
          }),
          children: [(0, ys.jsxs)("div", {
            className: "ControlRowInner",
            children: [(0, ys.jsx)("div", {
              className: "ControlName",
              children: zs(CO.j[hs])
            }), (0, ys.jsxs)("div", {
              className: "ControlBindingsContainer",
              children: [!ts && (0, ys.jsxs)("div", {
                className: "ControlBindingsList",
                children: [(0, ys.jsx)("div", {
                  className: "ControlBinding PadBinding",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    ks(hs)
                  },
                  children: (0, ys.jsx)(Go, {
                    glyph: xs
                  })
                }), qs && (0, ys.jsx)("div", {
                  className: "ControlBinding PadBindingReset",
                  title: zs("controller:settingsReset"),
                  "data-pad-focusable": !0,
                  onClick: () => {
                    Ps(hs, Ds)
                  },
                  children: (0, ys.jsx)(RP.c, {
                    name: "arrows-rotate"
                  })
                })]
              }), ts && (0, ys.jsxs)("div", {
                className: "ControlBindingAddInput",
                children: [(0, ys.jsxs)("div", {
                  className: "PadCaptureBox",
                  children: [(0, ys.jsx)("span", {
                    children: zs("controller:settingsCapturePrompt")
                  }), (0, ys.jsx)("div", {
                    ref: Es,
                    className: "PadCaptureHoldFill"
                  })]
                }), (0, ys.jsx)("div", {
                  className: "ControlBindingAddCancel",
                  "data-pad-focusable": !0,
                  onClick: () => {
                    ks(null)
                  },
                  children: "\xd7"
                })]
              }), ts && (0, ys.jsx)("div", {
                className: "PadCaptureHint",
                children: (0, ys.jsx)(jP.b, {
                  text: zs((0, ps.d)(hs, (0, ps.j)("menuBack")) ? "controller:settingsCaptureCancelOrBindHint" : "controller:settingsCaptureCancelHint", {
                    button: jP.c
                  }),
                  glyph: (0, ps.j)("menuBack")
                })
              })]
            })]
          }), Os.map((ss => (0, ys.jsx)("div", {
            className: "ControlRowWarning PadSwapNotice",
            children: (0, ys.jsx)(jP.b, {
              text: zs("controller:settingsSwapNotice", {
                action: zs(CO.j[ss]),
                button: jP.c
              }),
              glyph: (0, ps.j)(ss)
            })
          }, ss))), ts && (0, ys.jsx)("div", {
            className: "PadCaptureTimer",
            style: {
              animationDuration: `${CO.r}ms`
            }
          })]
        })
      },
      XO = [],
      AO = ss => {
        let {
          layoutSetting: Cs
        } = ss;
        const {
          t: ts
        } = (0, os.F)(), ks = (0, Ds.s)();
        (0, qs.C)();
        const Es = (0, Ls.useRef)(null),
          [Ps, Os] = (0, Ls.useState)(null),
          zs = (0, Ls.useCallback)(((ss, Cs) => {
            const ts = (0, Ds.m)().bindings;
            (0, ps.E)(ss, Cs);
            const ks = (0, ps.w)(ts, ss);
            Os(ks.length > 0 ? {
              action: ss,
              swapped: ks
            } : null)
          }), []),
          [hs, Hs] = ((ss, Cs) => {
            const [ts, ks] = (0, Ls.useState)(null), os = (0, Ls.useMemo)((() => ts ? () => {
              const os = (0, ps.j)("menuBack"),
                Es = new CO.b(os, (0, ps.j)("menuConfirm"), (ss => (0, ps.d)(ts, ss)));
              return {
                onFrame: (ks, Ps) => {
                  var Os;
                  const zs = ks.frame.timestampMs,
                    hs = Es.update({
                      ...ks,
                      isDown: ss => (0, fs.C)(ks.frame.values, ss)
                    }, zs);
                  null === (Os = ss.current) || void 0 === Os || Os.style.setProperty("width", 100 * Es.getBindHoldProgress(zs) + "%"), hs && ("bind" === hs.kind ? (xs.e.consumeButton(hs.button), Cs(ts, hs.button)) : xs.e.consumeButton(os), Ps())
                },
                onEnd: () => {
                  ks(null)
                },
                timeoutMs: CO.r
              }
            } : null), [ts, ss, Cs]);
            return MO(os), [ts, ks]
          })(Es, zs),
          Ts = ss => {
            ss && Os(null), Hs(ss)
          };
        (0, Ls.useEffect)((() => {
          if (!Ps) return;
          const ss = window.setTimeout((() => {
            Os(null)
          }), CO.jb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [Ps]);
        const Ms = !ks.swapSticks && 0 === Object.keys(ks.bindings).length;
        return (0, ys.jsxs)("div", {
          className: "ControlsContainer PadControlsContainer",
          children: [(0, ys.jsx)("div", {
            className: "SliderText",
            children: ts("controller:settingsRemap")
          }), (0, ys.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ts("controller:settingsRemapHint")
          }), (0, ys.jsx)(gP.H, {
            className: "ResetBindingsButton PadResetAllButton",
            disabled: Ms,
            onClick: () => {
              Ts(null), Os(null), (0, ps.I)()
            },
            children: ts("controller:settingsResetAll")
          }), Cs, CO.eb.map(((ss, Cs) => (0, ys.jsx)(HO.b, {
            title: ts(ss.titleKey),
            defaultOpen: 0 === Cs,
            children: ss.rows.map((ss => (0, ys.jsx)(wO, {
              row: ss,
              capturing: "action" === ss.kind && ss.action === hs,
              onCapture: Ts,
              holdFillRef: Es,
              onRebind: zs,
              swapped: "action" === ss.kind && (null === Ps || void 0 === Ps ? void 0 : Ps.action) === ss.action ? Ps.swapped : XO
            }, "action" === ss.kind ? ss.action : ss.labelKey)))
          }, ss.titleKey)))]
        })
      },
      SO = ss => {
        let {
          deadzone: Cs,
          dotRef: ts,
          labelKey: ks
        } = ss;
        const {
          t: Es
        } = (0, os.F)();
        return (0, ys.jsxs)("div", {
          className: "ControllerTesterStick",
          children: [(0, ys.jsxs)("div", {
            className: "ControllerTesterStickCircle",
            children: [(0, ys.jsx)("div", {
              className: "ControllerTesterDeadzone",
              style: {
                width: 100 * Cs + "%",
                height: 100 * Cs + "%"
              }
            }), (0, ys.jsx)("div", {
              ref: ts,
              className: "ControllerTesterDot"
            })]
          }), (0, ys.jsx)("div", {
            className: "ControllerTesterStickLabel",
            children: Es(ks)
          })]
        })
      },
      uO = (ss, Cs, ts, ks) => {
        var os;
        ss && (ss.style.left = 50 + 50 * Math.max(-1, Math.min(1, Cs.x)) + "%", ss.style.top = 50 + 50 * Math.max(-1, Math.min(1, Cs.y)) + "%", null === (os = ss.parentElement) || void 0 === os || os.classList.toggle("Active", ks || Math.hypot(Cs.x, Cs.y) > ts))
      },
      nO = ss => {
        const Cs = {
            deadzone: ss.moveDeadzone,
            labelKey: "controller:settingsActionMove"
          },
          ts = {
            deadzone: ss.lookDeadzone,
            labelKey: "controller:settingsActionLook"
          };
        return ss.swapSticks ? {
          left: ts,
          right: Cs
        } : {
          left: Cs,
          right: ts
        }
      },
      vO = () => {
        const {
          t: ss
        } = (0, os.F)(), Cs = (() => {
          const [ss, Cs] = (0, Ls.useState)((() => Ps.h.getActivePad()));
          return (0, Ao.e)(Ps.d, (() => {
            Cs(Ps.h.getActivePad())
          })), ss
        })(), ts = nO((0, Ds.s)()), ks = (0, Ls.useRef)(null), Es = (0, Ls.useRef)(null), Os = (0, Ls.useRef)([]), zs = (0, Ls.useRef)(null), hs = (0, Ls.useRef)(null), [qs, Hs] = (ss => {
          const [Cs, ts] = (0, Ls.useState)(!1), ks = (0, Ls.useMemo)((() => Cs ? () => {
            const Cs = (0, ps.j)("menuBack"),
              ks = new CO.f;
            return {
              onFrame: (ts, os) => {
                var Es;
                const Ps = ks.update({
                  pressed: ts.wasPressed(Cs),
                  hO: ts.isHeld(Cs)
                }, ts.frame.timestampMs);
                null === (Es = ss.current) || void 0 === Es || Es.style.setProperty("width", 100 * Ps + "%"), Ps >= 1 && (xs.e.consumeButton(Cs), os())
              },
              onEnd: () => {
                ts(!1)
              }
            }
          } : null), [Cs, ss]);
          return MO(ks), [Cs, ts]
        })(Es);
        (0, Ls.useEffect)((() => {
          const ss = ss => {
            for (const ts of fs.R) {
              const Cs = (0, fs.g)(ts),
                ks = Os.current[Cs];
              if (!ks) continue;
              const os = ss.values[Cs];
              ks.classList.toggle("Pressed", os >= fs.u), (0, fs.E)(Cs) && ks.style.setProperty("--trigger-fill", `${Math.round(100*os)}%`)
            }
            const Cs = nO((0, Ds.m)());
            uO(zs.current, ss.leftStick, Cs.left.deadzone, ss.values[(0, fs.g)("LS")] >= fs.u), uO(hs.current, ss.rightStick, Cs.right.deadzone, ss.values[(0, fs.g)("RS")] >= fs.u)
          };
          return Cs || ss((0, fs.s)()), Ps.h.onFrame(ss)
        }), [Cs]), (0, Ls.useEffect)((() => {
          Cs || Hs(!1)
        }), [Cs, Hs]), (0, Ls.useEffect)((() => {
          var ss;
          qs && (null === (ss = ks.current) || void 0 === ss || ss.scrollIntoView({
            block: "nearest"
          }))
        }), [qs]);
        const Ts = CO._.find((ss => ss.value === (null === Cs || void 0 === Cs ? void 0 : Cs.family)));
        return (0, ys.jsxs)("div", {
          ref: ks,
          className: Us()("SettingBox ControllerTester", {
            Testing: qs
          }),
          children: [(0, ys.jsxs)("div", {
            className: "ControllerTesterHeader",
            children: [(0, ys.jsxs)("div", {
              className: "ControllerTesterInfo",
              children: [Cs && (0, ys.jsx)("div", {
                children: ss("controller:settingsTesterFamily", {
                  family: Ts ? ss(Ts.labelKey) : Cs.family
                })
              }), Cs && (0, ys.jsx)("div", {
                className: "ControllerTesterPadId",
                children: Cs.id
              }), !Cs && (0, ys.jsx)("div", {
                children: ss("controller:settingsTesterNoPad")
              })]
            }), (Cs || qs) && (0, ys.jsx)(gP.c, {
              className: "ControllerTesterToggle",
              onClick: () => {
                Hs(!qs)
              },
              children: ss(qs ? "controller:settingsTesterStop" : "controller:settingsTesterStart")
            })]
          }), Cs && !qs && (0, ys.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsTesterHint")
          }), qs && (0, ys.jsxs)("div", {
            className: "ControllerTesterBanner",
            children: [(0, ys.jsx)(jP.b, {
              text: ss("controller:settingsTesterTesting", {
                button: jP.c
              }),
              glyph: (0, ps.j)("menuBack")
            }), (0, ys.jsx)("div", {
              ref: Es,
              className: "ControllerTesterExitFill"
            })]
          }), (0, ys.jsxs)("div", {
            className: "ControllerTesterBody",
            children: [(0, ys.jsx)(SO, {
              deadzone: ts.left.deadzone,
              dotRef: zs,
              labelKey: ts.left.labelKey
            }), (0, ys.jsx)("div", {
              className: "ControllerTesterButtons",
              children: fs.R.map((ss => {
                const ts = (0, fs.g)(ss);
                return (0, ys.jsx)("div", {
                  ref: ss => {
                    Os.current[ts] = ss
                  },
                  className: (0, fs.E)(ts) ? "ControllerTesterButton ControllerTesterTrigger" : "ControllerTesterButton",
                  children: (0, ys.jsx)(Go, {
                    glyph: ss,
                    family: null === Cs || void 0 === Cs ? void 0 : Cs.family
                  })
                }, ss)
              }))
            }), (0, ys.jsx)(SO, {
              deadzone: ts.right.deadzone,
              dotRef: hs,
              labelKey: ts.right.labelKey
            })]
          })]
        })
      },
      lO = (0, Ls.memo)((function() {
        const {
          t: ss
        } = (0, os.F)(), Cs = (0, Ds.s)(), [ts, ks] = (0, Ls.useState)(!1);
        return (0, Ls.useEffect)((() => {
          if (!ts) return;
          const ss = window.setTimeout((() => {
            ks(!1)
          }), CO.jb);
          return () => {
            window.clearTimeout(ss)
          }
        }), [ts]), (0, ys.jsxs)("div", {
          className: "SettingsMenuRightInner ControllerCategory",
          children: [(0, ys.jsx)(tO, {
            text: ss("controller:settingsLook")
          }), (0, ys.jsx)(oO, {
            settingKey: "lookSensitivityX",
            label: ss("controller:settingsLookSensitivityX"),
            range: CO.gb,
            format: CO.I
          }), (0, ys.jsx)(oO, {
            settingKey: "lookSensitivityY",
            label: ss("controller:settingsLookSensitivityY"),
            range: CO.gb,
            format: CO.I
          }), (0, ys.jsx)(oO, {
            settingKey: "aimLookSensitivity",
            label: ss("controller:settingsAimLookSensitivity"),
            range: CO.k,
            format: CO.I
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsLookCurve"),
            hint: ss("controller:settingsLookCurveHint"),
            options: CO.W,
            value: Cs.lookCurve,
            onChange: ss => {
              (0, Ds.r)({
                lookCurve: ss
              })
            }
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsInvertLookX"),
            checked: Cs.invertLookX,
            onClick: ss => {
              (0, Ds.r)({
                invertLookX: ss
              })
            }
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsInvertLookY"),
            checked: Cs.invertLookY,
            onClick: ss => {
              (0, Ds.r)({
                invertLookY: ss
              })
            }
          }), (0, ys.jsx)(oO, {
            settingKey: "lookDeadzone",
            label: ss("controller:settingsLookDeadzone"),
            range: CO.z,
            format: CO.C
          }), (0, ys.jsx)(DO, {}), (0, ys.jsx)(tO, {
            text: ss("controller:settingsMovement")
          }), (0, ys.jsx)(oO, {
            settingKey: "moveDeadzone",
            label: ss("controller:settingsMoveDeadzone"),
            range: CO.z,
            format: CO.C
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsAutoSprint"),
            checked: Cs.autoSprint,
            onClick: ss => {
              (0, Ds.r)({
                autoSprint: ss
              })
            },
            circleInfoText: ss("controller:settingsAutoSprintInfo")
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsSneak"),
            options: CO.hb,
            value: Cs.sneakMode,
            onChange: ss => {
              (0, Ds.r)({
                sneakMode: ss
              })
            }
          }), (0, ys.jsx)(tO, {
            text: ss("controller:settingsButtons")
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsPromptFamily"),
            options: CO._,
            value: Cs.promptFamily,
            onChange: ss => {
              (0, Ds.r)({
                promptFamily: ss
              })
            }
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsHideButtonHints"),
            checked: Cs.hideButtonHints,
            onClick: ss => {
              (0, Ds.r)({
                hideButtonHints: ss
              })
            }
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsVibration"),
            checked: Cs.vibration,
            onClick: ss => {
              (0, Ds.r)({
                vibration: ss
              }), ss && ho("preview")
            }
          }), (0, ys.jsx)(oO, {
            settingKey: "cursorSpeed",
            label: ss("controller:settingsCursorSpeed"),
            range: CO.w,
            format: CO.I
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsCursorMagnetism"),
            checked: Cs.cursorMagnetism,
            onClick: ss => {
              (0, Ds.r)({
                cursorMagnetism: ss
              })
            }
          }), (0, ys.jsx)(mP.d, {
            label: ss("controller:settingsMenuBackToCategories"),
            checked: Cs.menuBackToCategories,
            onClick: ss => {
              (0, Ds.r)({
                menuBackToCategories: ss
              })
            }
          }), (0, ys.jsx)(AO, {
            layoutSetting: (0, ys.jsxs)(ys.Fragment, {
              children: [ps.g.map((ts => (0, ys.jsx)(mP.d, {
                label: ss(CO.O[ts]),
                checked: (0, ps.A)(ts, Cs),
                onClick: ss => {
                  ks(!(0, ps.O)(ts, ss))
                }
              }, ts))), ts && (0, ys.jsx)("div", {
                className: "PadLayoutRefusedNotice",
                role: "status",
                children: ss("controller:settingsLayoutRefusedToast")
              })]
            })
          }), (0, ys.jsx)(fO, {}), (0, ys.jsx)(tO, {
            text: ss("controller:settingsAlternatives")
          }), (0, ys.jsx)("div", {
            className: "ControllerSettingsHint",
            children: ss("controller:settingsAlternativesHint")
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsMenuNavigation"),
            hint: ss("controller:settingsMenuNavigationHint"),
            options: CO.Z,
            value: Cs.menuNavigation,
            onChange: ss => {
              (0, Ds.r)({
                menuNavigation: ss
              })
            }
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsInventoryNavigation"),
            hint: ss("controller:settingsInventoryNavigationHint"),
            options: CO.M,
            value: Cs.inventoryNavigation,
            onChange: ss => {
              (0, Ds.r)({
                inventoryNavigation: ss
              })
            }
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsQuickChat"),
            hint: ss("controller:settingsQuickChatHint"),
            options: CO.bb,
            value: Cs.quickChat,
            onChange: ss => {
              (0, Ds.r)({
                quickChat: ss
              })
            }
          }), (0, ys.jsx)(kO, {
            label: ss("controller:settingsLeaderboardButton"),
            hint: ss("controller:settingsLeaderboardButtonHint"),
            options: CO.S,
            value: Cs.leaderboardButton,
            onChange: ss => {
              (0, Ds.r)({
                leaderboardButton: ss
              })
            }
          }), (0, ys.jsx)(tO, {
            text: ss("controller:settingsTester")
          }), (0, ys.jsx)(vO, {})]
        })
      }));
    (0, os.c)(ks);
    for (const BO of (0, Es.m)()) BO.connected ? Ps.h.handleConnectionEvent(BO) : Ps.h.handleDisconnectionEvent(BO);
    const VO = () => null !== Ps.h.getActivePad(),
      GO = () => Pt.getState(),
      aO = () => Pt.isSteppingSlots(),
      FO = (ss, Cs) => {
        const ts = ko.getFocused();
        ko.isActive() && ts && ss.contains(ts) && ko.setFocus(Cs, {
          scroll: !1
        })
      }
  },
  10338: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => zs,
      f: () => hs
    });
    var ks = ts(1737),
      os = ts(1734);
    const Es = {
        "054c": "playstation",
        "057e": "nintendo"
      },
      Ps = "28de",
      Os = new Set(["1205"]),
      zs = (ss, Cs) => {
        const ts = (0, ks.e)(ss);
        if ((null === ts || void 0 === ts ? void 0 : ts.vendor) === Ps) return Os.has(ts.product) ? "steamdeck" : "xbox";
        if (ts && Es[ts.vendor]) return Es[ts.vendor];
        if ((0, os.e)(ss)) return "nintendo";
        const zs = `${ss} ${null!==Cs&&void 0!==Cs?Cs:""}`.toLowerCase();
        return /dualsense|dualshock|playstation|sony/.test(zs) ? "playstation" : /nintendo|switch|joy-con|pro controller/.test(zs) ? "nintendo" : /steam deck/.test(zs) ? "steamdeck" : "xbox"
      },
      hs = ss => {
        var Cs;
        return (null === (Cs = (0, ks.e)(ss)) || void 0 === Cs ? void 0 : Cs.vendor) === Ps
      }
  },
  10368: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      h: () => Os
    });
    var ks = ts(10330);
    const os = ["capture", "keyboard", "wheel", "inventory", "cursor", "focus", "gameplay"],
      Es = new Set(["capture", "gameplay"]),
      Ps = ["Up", "Down", "Left", "Right"],
      Os = ss => Ps.includes(ss),
      zs = .25;
    const hs = new class {
      constructor() {
        this.consumers = new Map, this.activeName = null, this.hO = new Array(ks.N).fill(!1), this.previousHeld = new Array(ks.N).fill(!1), this.consumedButtons = new Array(ks.N).fill(!1), this.suppressedReleases = new Array(ks.N).fill(!1), this.wakeOwned = new Array(ks.N).fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.peek = null, this.lastFrame = (0, ks.s)()
      }
      register(ss) {
        return this.consumers.has(ss.name) && console.warn(`Controller consumer "${ss.name}" registered twice; the newer one replaces it.`), this.consumers.set(ss.name, ss), () => {
          var Cs;
          this.consumers.get(ss.name) === ss && (this.activeName === ss.name ? (this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()) : (null === (Cs = this.peek) || void 0 === Cs ? void 0 : Cs.over) === ss.name && (this.peek = null), this.consumers.delete(ss.name))
        }
      }
      getActiveConsumerName() {
        return this.activeName
      }
      isButtonHeld(ss) {
        return this.hO[(0, ks.g)(ss)]
      }
      getLastFrame() {
        return this.lastFrame
      }
      clear() {
        this.deactivateCurrent(), this.activeName = null, this.consumeAllHeld()
      }
      reset() {
        this.deactivateCurrent(), this.activeName = null, this.hO = new Array(ks.N).fill(!1), this.previousHeld = new Array(ks.N).fill(!1), this.consumedButtons.fill(!1), this.suppressedReleases.fill(!1), this.wakeOwned.fill(!1), this.leftStickConsumed = !1, this.rightStickConsumed = !1, this.handOffPending = !1, this.idleResume = null, this.lastFrame = (0, ks.s)()
      }
      dispatch(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.lastFrame = ss, this.previousHeld = this.hO, this.hO = (0, ks.n)(ss.values, this.previousHeld);
        for (let Es = 0; Es < ks.N; Es++) this.suppressedReleases[Es] = !this.hO[Es] && this.consumedButtons[Es], this.hO[Es] || (this.consumedButtons[Es] = !1), this.wakeOwned[Es] && (this.hO[Es] ? (this.consumedButtons[Es] = !0, this.wakeOwned[Es] = !1) : ss.values[Es] < ks.K && (this.wakeOwned[Es] = !1));
        Math.hypot(ss.leftStick.x, ss.leftStick.y) < zs && (this.leftStickConsumed = !1), Math.hypot(ss.rightStick.x, ss.rightStick.y) < zs && (this.rightStickConsumed = !1);
        const os = this.pickActive();
        if ((null === os || void 0 === os ? void 0 : os.name) !== this.activeName) {
          var Ps, Os, hs, ps, xs, Ds;
          const ss = this.activeName,
            Cs = {
              left: !this.leftStickConsumed,
              right: !this.rightStickConsumed
            },
            ts = null !== (Ps = null === os || void 0 === os || null === (Os = os.peek) || void 0 === Os ? void 0 : Os.call(os)) && void 0 !== Ps ? Ps : null,
            Es = null === ss && !!ts && !(null === (hs = this.consumers.get(ts.over)) || void 0 === hs || !hs.onPeekFrame),
            zs = ts && (ts.over === ss || Es) ? ts : null,
            qs = null !== this.peek && this.peek.over === (null === os || void 0 === os ? void 0 : os.name) ? this.peek : null;
          this.deactivateCurrent(null !== zs, null !== qs), this.activeName = null !== (ps = null === os || void 0 === os ? void 0 : os.name) && void 0 !== ps ? ps : null, null === ss || this.handOffPending || this.consumeAllHeld();
          const fs = null === (xs = null !== zs && void 0 !== zs ? zs : qs) || void 0 === xs ? void 0 : xs.stick;
          "left" === fs && Cs.left ? this.leftStickConsumed = !1 : "right" === fs && Cs.right && (this.rightStickConsumed = !1), this.peek = zs, os || null === ss ? os && (null === (Ds = this.idleResume) || void 0 === Ds ? void 0 : Ds.name) === os.name && (this.idleResume.left && (this.leftStickConsumed = !1), this.idleResume.right && (this.rightStickConsumed = !1)) : this.idleResume = {
            name: ss,
            left: Cs.left && this.leftStickConsumed,
            right: Cs.right && this.rightStickConsumed
          }, os && (this.idleResume = null);
          for (let os = 0; os < ks.N; os++) this.previousHeld[os] && !this.hO[os] && (this.suppressedReleases[os] = !0)
        }
        var qs, fs;
        (this.handOffPending = !1, os) && (ts && !Es.has(os.name) && this.consumeWakePress(os), os.onFrame(this.buildInput(ss, Cs, ts)), this.peek && (null === (qs = this.consumers.get(this.peek.over)) || void 0 === qs || null === (fs = qs.onPeekFrame) || void 0 === fs || fs.call(qs, this.buildInput(ss, Cs, !1, this.peek.stick))))
      }
      consumeWakePress(ss) {
        for (let os = 0; os < ks.N; os++) {
          var Cs, ts;
          const Es = ks.R[os];
          (null !== (Cs = null === (ts = ss.wakePressActs) || void 0 === ts ? void 0 : ts.call(ss, Es)) && void 0 !== Cs ? Cs : Ps.includes(Es)) || (this.hO[os] ? this.consumedButtons[os] = !0 : this.lastFrame.values[os] >= ks.J && (this.wakeOwned[os] = !0))
        }
      }
      pickActive() {
        for (const ss of os) {
          const Cs = this.consumers.get(ss);
          if (Cs && Cs.isActive()) return Cs
        }
        return null
      }
      deactivateCurrent() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
          Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        var ts, ks, os, Es;
        this.activeName && (null === (ts = this.consumers.get(this.activeName)) || void 0 === ts || null === (ks = ts.onDeactivate) || void 0 === ks || ks.call(ts, ss));
        this.peek && !Cs && (null === (os = this.consumers.get(this.peek.over)) || void 0 === os || null === (Es = os.onDeactivate) || void 0 === Es || Es.call(os, !1));
        this.peek = null
      }
      consumeAllHeld() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.idleResume = null;
        for (let os = 0; os < ks.N; os++) this.hO[os] && (this.consumedButtons[os] = !0);
        const {
          leftStick: Cs,
          rightStick: ts
        } = this.lastFrame;
        this.leftStickConsumed = "left" !== ss && (this.leftStickConsumed || Math.hypot(Cs.x, Cs.y) >= zs), this.rightStickConsumed = "right" !== ss && (this.rightStickConsumed || Math.hypot(ts.x, ts.y) >= zs)
      }
      handOffHeldInput() {
        this.handOffPending = !0
      }
      consumeButton(ss) {
        const Cs = (0, ks.g)(ss);
        this.hO[Cs] && (this.consumedButtons[Cs] = !0)
      }
      buildInput(ss, Cs, ts, os) {
        const Es = this.hO,
          Ps = this.previousHeld,
          Os = os ? new Array(ks.N).fill(!0) : [...this.consumedButtons],
          zs = os ? Os : [...this.suppressedReleases],
          hs = !this.leftStickConsumed && (!os || "left" === os),
          ps = !this.rightStickConsumed && (!os || "right" === os);
        return {
          frame: ss,
          dtMs: Cs,
          isHeld: ss => {
            const Cs = (0, ks.g)(ss);
            return Es[Cs] && !Os[Cs]
          },
          wasPressed: ss => {
            const Cs = (0, ks.g)(ss);
            return Es[Cs] && !Ps[Cs] && !Os[Cs]
          },
          wasReleased: ss => {
            const Cs = (0, ks.g)(ss);
            return !Es[Cs] && Ps[Cs] && !zs[Cs]
          },
          value: Cs => {
            const ts = (0, ks.g)(Cs);
            return Os[ts] ? 0 : ss.values[ts]
          },
          leftStick: hs ? ss.leftStick : {
            x: 0,
            y: 0
          },
          rightStick: ps ? ss.rightStick : {
            x: 0,
            y: 0
          },
          wokeDevice: ts
        }
      }
    }
  },
  10353: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => xs.e,
      i: () => xs.f,
      m: () => Gs,
      p: () => as,
      r: () => Fs,
      s: () => Bs
    });
    var ks = ts(49),
      os = ts(14),
      Es = ts(1762),
      Ps = ts(21),
      Os = ts(10359),
      zs = ts(10330),
      hs = ts(10350),
      ps = ts(10328),
      xs = ts(2344),
      Ds = ts(10361);
    const qs = {
        lookSensitivityX: 100,
        lookSensitivityY: 100,
        aimLookSensitivity: 100,
        invertLookX: !1,
        invertLookY: !1,
        lookCurve: "exponential",
        lookDeadzone: .12,
        moveDeadzone: .15,
        swapSticks: !1,
        autoSprint: !0,
        sneakMode: "toggle",
        tapHoldTime: "short",
        attackMode: "hold",
        promptFamily: "auto",
        hideButtonHints: !1,
        vibration: !0,
        cursorSpeed: 100,
        cursorMagnetism: !1,
        buttonRepeat: "default",
        largePointer: !1,
        menuBackToCategories: !0,
        swapConfirmBack: null,
        menuNavigation: "hybrid",
        inventoryNavigation: "hybrid",
        quickChat: "wheel",
        leaderboardButton: "shop",
        gyroAiming: !1,
        gyroSensitivity: 2,
        gyroActivation: "always",
        gyroButton: "RB",
        emoteButton: "tapHold",
        bindings: {}
      },
      fs = "controllerSettings",
      Hs = ["bindings", "promptFamily", "hideButtonHints", "swapSticks", "swapConfirmBack", "leaderboardButton"],
      Ts = ["auto", ...Os.d],
      Ms = (ss, Cs) => "string" === typeof Cs && ss.includes(Cs),
      ws = ss => Cs => "number" === typeof Cs && Number.isFinite(Cs) ? (0, Ds.t)(Cs, ss) : void 0,
      Xs = ss => "boolean" === typeof ss ? ss : void 0,
      As = ss => Cs => Ms(ss, Cs) ? Cs : void 0,
      Ss = {
        lookSensitivityX: ws(Ds.gb),
        lookSensitivityY: ws(Ds.gb),
        aimLookSensitivity: ws(Ds.k),
        invertLookX: Xs,
        invertLookY: Xs,
        lookCurve: As(zs.G),
        lookDeadzone: ws(Ds.z),
        moveDeadzone: ws(Ds.z),
        swapSticks: Xs,
        autoSprint: Xs,
        sneakMode: As(["toggle", "hold"]),
        tapHoldTime: As(["short", "medium", "long"]),
        attackMode: As(["hold", "toggle"]),
        promptFamily: As(Ts),
        hideButtonHints: Xs,
        vibration: Xs,
        cursorSpeed: ws(Ds.w),
        cursorMagnetism: Xs,
        buttonRepeat: As(zs.k),
        largePointer: Xs,
        menuBackToCategories: Xs,
        swapConfirmBack: Xs,
        menuNavigation: As(["hybrid", "focus", "cursor"]),
        inventoryNavigation: As(["hybrid", "slot", "cursor"]),
        quickChat: As(["wheel", "off"]),
        leaderboardButton: As(["shop", "leaderboard"]),
        gyroAiming: Xs,
        gyroSensitivity: ws(Ds.L),
        gyroActivation: As(["always", "aiming", "button"]),
        gyroButton: As(zs.R),
        emoteButton: As(["tapHold", "wheel"])
      },
      us = [{
        param: "padMenuNav",
        key: "menuNavigation"
      }, {
        param: "padInventoryNav",
        key: "inventoryNavigation"
      }, {
        param: "padQuickChat",
        key: "quickChat"
      }, {
        param: "padSneak",
        key: "sneakMode"
      }, {
        param: "padGyro",
        key: "gyroActivation"
      }, {
        param: "padLeaderboardButton",
        key: "leaderboardButton"
      }],
      ns = ss => {
        const Cs = {};
        if ("object" !== typeof ss || null === ss) return Cs;
        for (const [ts, ks] of Object.entries(ss)) Object.prototype.hasOwnProperty.call(hs.j, ts) && Ms(zs.R, ks) && (Cs[ts] = ks);
        return Cs
      },
      vs = ss => {
        const Cs = {};
        for (const ts of Object.keys(qs))("bindings" === ts ? Object.keys(ss.bindings).length > 0 : ss[ts] !== qs[ts]) && (Cs[ts] = ss[ts]);
        0 !== Object.keys(Cs).length ? Ps.i.setItem(fs, Cs) : Ps.i.removeItem(fs)
      };
    let ls = (() => {
        const ss = Ps.i.getItem(fs),
          Cs = (ss => {
            const Cs = "object" === typeof ss && null !== ss ? ss : {},
              ts = {
                ...qs,
                bindings: ns(Cs.bindings)
              };
            for (const os of Object.keys(Ss)) {
              const ss = Ss[os](Cs[os]);
              void 0 !== ss && (ts[os] = ss)
            }
            const ks = Object.keys(Cs).filter((ss => !!Object.prototype.hasOwnProperty.call(qs, ss) && ("bindings" === ss ? "object" !== typeof Cs.bindings || null === Cs.bindings || Object.keys(Cs.bindings).length !== Object.keys(ts.bindings).length : ts[ss] !== Cs[ss])));
            return ks.length > 0 && console.warn(`Stored controller settings had invalid values, replaced with defaults: ${ks.join(", ")}`), ts
          })(ss);
        return null !== ss && void 0 !== ss && vs(Cs), Cs
      })(),
      Vs = {
        ...ls,
        ...(() => {
          if ("undefined" === typeof window) return {};
          const ss = {},
            Cs = new URLSearchParams(window.location.search);
          for (const {
              param: ts,
              key: ks
            }
            of us) {
            const os = Ss[ks](Cs.get(ts));
            void 0 !== os && (ss[ks] = os)
          }
          return ss
        })()
      };
    const Gs = () => Vs,
      as = () => {
        var ss, Cs;
        const ts = Gs().promptFamily;
        return "auto" !== ts ? ts : null !== (ss = null === (Cs = ps.h.getActivePad()) || void 0 === Cs ? void 0 : Cs.family) && void 0 !== ss ? ss : "xbox"
      },
      Fs = ss => {
        const Cs = Vs;
        ls = {
          ...ls,
          ...ss
        }, vs(ls), Vs = {
          ...Vs,
          ...ss
        }, (ss => {
          os.j.vx(xs.f, Vs), Hs.some((Cs => ss[Cs] !== Vs[Cs])) && os.j.vx(xs.e, Vs)
        })(Cs)
      },
      Bs = () => {
        const [ss, Cs] = (0, ks.useState)(Vs);
        return (0, Es.e)(xs.f, Cs), ss
      }
  },
  10828: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os
    });
    const ks = new Set(["Alt", "AltGraph", "Meta", "OS", "AudioVolumeUp", "AudioVolumeDown", "AudioVolumeMute", "MediaPlayPause", "MediaPlay", "MediaPause", "MediaStop", "MediaTrackNext", "MediaTrackPrevious", "BrowserBack", "BrowserForward", "BrowserHome", "GoBack", "LaunchApplication1", "LaunchApplication2", "LaunchMail", "PrintScreen", "Unidentified"]),
      os = ss => ks.has(ss)
  },
  10328: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Hs.d,
      h: () => Xs
    });
    var ks = ts(10330),
      os = ts(10338);
    const Es = .1,
      Ps = .3;
    class Os {
      constructor() {
        this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
      }
      observe(ss, Cs) {
        const ts = null === this.lastMs ? 0 : Math.min(Math.max(0, Cs - this.lastMs), 100);
        this.lastMs = Cs;
        const ks = Math.hypot(ss.x, ss.y);
        if (ks >= Ps) return this.anchor = null, void(this.returning = !0);
        ks >= Es || (this.returning = !1);
        const os = this.anchor;
        if (!os || Math.hypot(ss.x - os.x, ss.y - os.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
          x: ss.x,
          y: ss.y
        }, this.steadyMs = 0, void(this.anchorLearned = !1);
        if (this.steadyMs += ts, this.steadyMs < 1e3) return;
        const Os = Math.max(ks, Math.hypot(os.x, os.y));
        Os < Es ? this.deadzone = 0 : this.returning && (this.deadzone = Os + .05, this.anchorLearned = !0)
      }
      getDeadzone() {
        return this.deadzone
      }
      apply(ss) {
        return Math.hypot(ss.x, ss.y) < this.deadzone ? {
          x: 0,
          y: 0
        } : ss
      }
    }
    const zs = (ss, Cs) => {
        var ts, ks;
        return null !== (ts = ss && (null === (ks = Object.getOwnPropertyDescriptor(ss, Cs)) || void 0 === ks ? void 0 : ks.get)) && void 0 !== ts ? ts : null
      },
      hs = ss => {
        const Cs = ss.vendorName;
        return "string" === typeof Cs ? Cs : void 0
      },
      ps = ((ss, Cs) => {
        const ts = zs(ss, "index"),
          ks = zs(ss, "id"),
          os = zs(ss, "connected"),
          Es = zs(ss, "mapping"),
          Ps = zs(ss, "buttons"),
          Os = zs(ss, "axes"),
          ps = zs(Cs, "pressed"),
          xs = zs(Cs, "value");
        return ts && ks && os && Es && Ps && Os && ps && xs ? ss => {
          const Cs = Ps.call(ss),
            zs = Os.call(ss),
            Ds = {
              index: Number(ts.call(ss)),
              id: String(ks.call(ss)),
              connected: !0 === os.call(ss),
              mapping: String(Es.call(ss)),
              buttons: [],
              axes: [],
              vendorName: hs(ss)
            };
          for (let ts = 0; ts < Cs.length; ts++) Ds.buttons.push({
            pressed: !0 === ps.call(Cs[ts]),
            value: Number(xs.call(Cs[ts]))
          });
          for (let ts = 0; ts < zs.length; ts++) Ds.axes.push(Number(zs[ts]));
          return Ds
        } : null
      })("undefined" === typeof Gamepad ? null : Gamepad.prototype, "undefined" === typeof GamepadButton ? null : GamepadButton.prototype),
      xs = "undefined" === typeof Navigator ? null : Navigator.prototype.getGamepads;
    var Ds = ts(1726),
      qs = ts(1734);
    const fs = ss => ({
      pressed: ss,
      value: ss ? 1 : 0
    });
    var Hs = ts(2344);
    const Ts = Ps,
      Ms = ss => {
        const Cs = new Array(ks.N).fill(0);
        for (let ts = 0; ts < ks.N && ts < ss.buttons.length; ts++) {
          const os = ss.buttons[ts];
          Cs[ts] = os.pressed && !(0, ks.E)(ts) ? Math.max(os.value, ks.u) : os.value
        }
        return Cs
      },
      ws = (ss, Cs) => {
        var ts, ks;
        return {
          x: null !== (ts = ss.axes[Cs]) && void 0 !== ts ? ts : 0,
          y: null !== (ks = ss.axes[Cs + 1]) && void 0 !== ks ? ks : 0
        }
      };
    const Xs = new class {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ps;
        this.readGamepads = ss, this.requireTrustedPads = Cs, this.nativeReader = ts, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, this.loggedReadError = !1, this.frameListeners = new Set, this.connectionListeners = new Set, this.anyPadConnected = !1, this.connectedListeners = new Set, this.handleConnectionEvent = ss => {
          ss.isTrusted && this.trustedIndices.add(ss.gamepad.index), this.wake()
        }, this.handleDisconnectionEvent = ss => {
          this.trustedIndices.delete(ss.gamepad.index)
        }, this.kD = ss => {
          if (this.rafId = 0, !this.running) return;
          const Cs = 0 === this.lastTimestampMs ? 16 : Math.min(100, ss - this.lastTimestampMs);
          this.lastTimestampMs = ss;
          try {
            this.poll(ss, Cs)
          } finally {
            this.anyPadConnected && (this.rafId = requestAnimationFrame(this.kD))
          }
        }
      }
      start() {
        this.running || "undefined" === typeof navigator || "function" !== typeof navigator.getGamepads || (this.running = !0, this.listenForConnections(), this.wake())
      }
      stop() {
        this.running = !1, cancelAnimationFrame(this.rafId), this.rafId = 0, this.listening = !1, window.removeEventListener("gamepadconnected", this.handleConnectionEvent), window.removeEventListener("gamepaddisconnected", this.handleDisconnectionEvent)
      }
      listenForConnections() {
        this.listening || "undefined" === typeof window || (this.listening = !0, window.addEventListener("gamepadconnected", this.handleConnectionEvent), window.addEventListener("gamepaddisconnected", this.handleDisconnectionEvent))
      }
      onFrame(ss) {
        return this.frameListeners.add(ss), () => {
          this.frameListeners.delete(ss)
        }
      }
      onActivePadChanged(ss) {
        return this.connectionListeners.add(ss), () => {
          this.connectionListeners.delete(ss)
        }
      }
      getActivePad() {
        return this.activeInfo
      }
      hasConnectedPad() {
        return this.anyPadConnected
      }
      onConnectedPadsChanged(ss) {
        return this.connectedListeners.add(ss), () => {
          this.connectedListeners.delete(ss)
        }
      }
      getActiveGamepad() {
        if (!this.activeInfo) return null;
        const ss = this.readPads()[this.activeInfo.index],
          Cs = ss ? this.readPad(ss) : null;
        return Cs && Cs.id === this.activeInfo.id ? ss : null
      }
      poll(ss, Cs) {
        var ts, os;
        const Es = this.readPads();
        let Ps = null,
          zs = !1;
        const hs = [],
          ps = Math.max(Es.length, this.slots.length);
        for (let Xs = 0; Xs < ps; Xs++) {
          var xs;
          const Cs = Xs < Es.length ? Es[Xs] : null,
            ts = Cs ? this.readPad(Cs) : null;
          if (!ts || !ts.connected || !this.isUsable(ts)) {
            this.slots[Xs] = null;
            continue
          }
          let os = this.slots[Xs];
          os && os.id === ts.id || (os = {
            id: ts.id,
            hO: [],
            leftSettled: !1,
            rightSettled: !1,
            leftRest: new Os,
            rightRest: new Os
          }, this.slots[Xs] = os);
          const ps = ws(ts, 0),
            Ds = ws(ts, 2);
          !os.leftSettled && Math.hypot(ps.x, ps.y) < Ts && (os.leftSettled = !0), !os.rightSettled && Math.hypot(Ds.x, Ds.y) < Ts && (os.rightSettled = !0), os.leftRest.observe(ps, ss), os.rightRest.observe(Ds, ss);
          const qs = Ms(ts),
            fs = (0, ks.n)(qs, os.hO),
            Hs = os.hO,
            As = fs.map(((ss, Cs) => ss && !Hs[Cs]));
          os.hO = fs;
          const Ss = {
            pad: ts,
            slot: os,
            values: qs
          };
          Xs === (null === (xs = this.activeInfo) || void 0 === xs ? void 0 : xs.index) && ts.id === this.activeInfo.id ? (Ps = Ss, zs = As.includes(!0)) : As.includes(!0) && hs.push({
            polled: Ss,
            rose: As
          })
        }
        const Ds = this.slots.some((ss => null !== ss));
        if (Ds !== this.anyPadConnected) {
          this.anyPadConnected = Ds;
          for (const ss of this.connectedListeners) ss()
        }
        const qs = null !== (ts = null === (os = Ps) || void 0 === os ? void 0 : os.slot.hO) && void 0 !== ts ? ts : [],
          fs = zs ? void 0 : hs.find((ss => {
            let {
              rose: Cs
            } = ss;
            return Cs.some(((ss, Cs) => ss && !qs[Cs]))
          }));
        if (fs ? (Ps = fs.polled, this.setActive(fs.polled.pad)) : this.activeInfo && !Ps && this.setActive(null), !Ps || !this.activeInfo) return;
        const Hs = ((ss, Cs) => {
          let {
            pad: ts,
            slot: os,
            values: Es
          } = ss;
          const Ps = (0, ks.s)(Cs);
          return Ps.values = Es, os.leftSettled && (Ps.leftStick = os.leftRest.apply(ws(ts, 0))), os.rightSettled && (Ps.rightStick = os.rightRest.apply(ws(ts, 2))), Ps
        })(Ps, ss);
        for (const ks of this.frameListeners) ks(Hs, Cs, this.activeInfo)
      }
      readPad(ss) {
        const Cs = this.readSnapshot(ss);
        return Cs && (0, qs.i)(Cs) ? (ss => {
          const Cs = Cs => {
              var ts;
              return null !== (ts = ss.buttons[Cs]) && void 0 !== ts ? ts : fs(!1)
            },
            ts = Cs => {
              var ts;
              return null !== (ts = ss.axes[Cs]) && void 0 !== ts ? ts : 0
            },
            ks = ss.axes.length > 9,
            os = ks ? (ss => {
              const Cs = 0 !== ss;
              return {
                up: Cs && (ss >= -1 && ss < -.7 || ss >= .95 && ss <= 1),
                right: Cs && ss >= -.75 && ss < -.1,
                down: Cs && ss >= -.2 && ss < .45,
                left: Cs && ss >= .4 && ss <= 1
              }
            })(ts(9)) : {
              up: ts(5) < -.5,
              down: ts(5) > .5,
              left: ts(4) < -.5,
              right: ts(4) > .5
            };
          return {
            ...ss,
            mapping: "standard",
            buttons: [Cs(1), Cs(2), Cs(0), Cs(3), Cs(4), Cs(5), Cs(6), Cs(7), Cs(8), Cs(9), Cs(10), Cs(11), fs(os.up), fs(os.down), fs(os.left), fs(os.right), Cs(12)],
            axes: [ts(0), ts(1), ts(2), ts(ks ? 5 : 3)]
          }
        })(Cs) : Cs
      }
      readSnapshot(ss) {
        if (this.nativeReader) try {
          return this.nativeReader(ss)
        } catch {
          if (this.requireTrustedPads) return null
        }
        return this.requireTrustedPads ? null : (ss => {
          const Cs = ss;
          return {
            index: Cs.index,
            id: Cs.id,
            connected: Cs.connected,
            mapping: Cs.mapping,
            buttons: Array.from(Cs.buttons, (ss => ({
              pressed: ss.pressed,
              value: ss.value
            }))),
            axes: Array.from(Cs.axes),
            vendorName: hs(ss)
          }
        })(ss)
      }
      isUsable(ss) {
        return !(0, Ds.e)(ss.id) && ("standard" !== ss.mapping ? (this.warnedNonStandardIds.has(ss.id) || (this.warnedNonStandardIds.add(ss.id), console.warn(`Controller "${ss.id}" has no standard button mapping, so it is ignored.`)), !1) : !this.requireTrustedPads || this.trustedIndices.has(ss.index))
      }
      setActive(ss) {
        this.activeInfo = ss ? {
          index: ss.index,
          id: ss.id,
          family: (0, os.c)(ss.id, ss.vendorName)
        } : null;
        for (const Cs of this.connectionListeners) Cs(this.activeInfo)
      }
      readPads() {
        try {
          return this.readGamepads()
        } catch (ss) {
          return this.loggedReadError || (this.loggedReadError = !0, console.warn("Reading gamepads failed; controller input is unavailable.", ss)), []
        }
      }
      wake() {
        this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kD))
      }
    }((() => xs ? xs.call(navigator) : []), !0);
    Xs.listenForConnections()
  },
  10925: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      f: () => Ps,
      i: () => Os,
      k: () => os
    });
    var ks = ts(10930);
    const os = ss => {
        const Cs = [];
        ss.holdingGun && Cs.push({
          kind: "reload"
        }), ss.touchscreenActionButton && Cs.push({
          kind: "touchButton",
          label: ss.touchscreenActionButton
        });
        for (const Es of null !== (ts = null === (os = ss.customButtons) || void 0 === os ? void 0 : os.filter(ks.e)) && void 0 !== ts ? ts : []) {
          var ts, os;
          Cs.push({
            kind: "customButton",
            id: Es.id,
            icon: Es.icon,
            description: Es.description
          })
        }
        return Cs
      },
      Es = ss => ss.length >= 2,
      Ps = ss => "specialAction" !== ss.kind,
      Os = (ss, Cs) => {
        if (null === ss || null === Cs) return ss === Cs;
        if (ss.kind !== Cs.kind) return !1;
        switch (ss.kind) {
          case "reload":
            return !0;
          case "specialAction":
            return ss.action === Cs.action;
          case "customButton":
            return ss.id === Cs.id && ss.icon === Cs.icon;
          case "touchButton":
            return ss.label === Cs.label
        }
      }
  },
  10844: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    const ks = {
      short: {
        wheelMs: 250,
        dropStackMs: 800
      },
      medium: {
        wheelMs: 500,
        dropStackMs: 1e3
      },
      long: {
        wheelMs: 800,
        dropStackMs: 1300
      }
    }
  },
  10919: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ps,
      c: () => qs,
      g: () => xs,
      h: () => fs
    });
    var ks = ts(49),
      os = ts(14),
      Es = ts(1762),
      Ps = ts(10925),
      Os = ts(10936);
    let zs = null;
    const hs = () => zs,
      ps = ss => {
        (0, Ps.i)(zs, ss) || (zs = ss, os.j.vx(Os.g, zs))
      },
      xs = () => {
        const [ss, Cs] = (0, ks.useState)(hs);
        return (0, Es.e)(Os.g, Cs), ss
      };
    let Ds = !1;
    const qs = ss => {
        ss !== Ds && (Ds = ss, os.j.vx(Os.h, ss))
      },
      fs = () => {
        const [ss, Cs] = (0, ks.useState)(Ds);
        return (0, Es.e)(Os.h, Cs), ss
      }
  },
  10943: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      h: () => Os
    });
    var ks = ts(14),
      os = ts(10936);
    let Es = !1;
    const Ps = () => Es,
      Os = ss => {
        ss !== Es && (Es = ss, ks.j.vx(os.i, Es))
      }
  },
  10941: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      g: () => zs
    });
    var ks = ts(14),
      os = ts(10936);
    let Es = null,
      Ps = 0;
    const Os = () => Es,
      zs = ss => {
        null === ss && null === Es || (Es = null === ss ? null : {
          id: ++Ps,
          holdMs: ss
        }, ks.j.vx(os.k, Es))
      }
  },
  10936: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => ks,
      h: () => os,
      i: () => Os,
      k: () => zs,
      l: () => hs,
      m: () => Ps
    });
    const ks = "controllerActionHintChanged",
      os = "controllerActionWheelHintChanged",
      Es = "controllerOpenChat",
      Ps = "controllerSneakToggledChanged",
      Os = "controllerAttackLatchedChanged",
      zs = "controllerDropStackHoldChanged",
      hs = "controllerPickBlockHintChanged"
  },
  10950: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      d: () => Os
    });
    var ks = ts(14),
      os = ts(10936);
    let Es = !1;
    const Ps = () => Es,
      Os = ss => {
        ss !== Es && (Es = ss, ks.j.vx(os.l, Es))
      }
  },
  11018: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      g: () => Os
    });
    var ks = ts(14),
      os = ts(10936);
    let Es = !1;
    const Ps = () => Es,
      Os = ss => {
        ss !== Es && (Es = ss, ks.j.vx(os.m, Es))
      }
  },
  10893: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => ks
    });
    class ks {
      constructor() {
        this.downAtMs = null
      }
      update(ss, Cs, ts, ks) {
        if (ss) return this.downAtMs = ts, null;
        if (null === this.downAtMs) return null;
        const os = ts - this.downAtMs >= ks;
        return Cs ? os ? (this.downAtMs = null, "hold") : null : (this.downAtMs = null, os ? "hold" : "tap")
      }
      release() {
        this.downAtMs = null
      }
    }
  },
  10381: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => xs,
      c: () => Ds,
      d: () => Os,
      h: () => Xs,
      k: () => ws
    });
    var ks = ts(21),
      os = ts(10359),
      Es = ts(10330);
    const Ps = (() => {
        try {
          return ts(10390)
        } catch {
          return null
        }
      })(),
      Os = [...Es.R, "LeftStick", "RightStick"],
      zs = new Map,
      hs = {
        xbox: "xbox",
        playstation: "playstation",
        nintendo: "nintendo",
        steamdeck: "steamdeck",
        generic: "xbox"
      },
      ps = (new Set(Object.values(hs)), {
        xbox: {
          LB: 1.5,
          RB: 1.5
        },
        steamdeck: {
          Home: 2,
          Menu: 2,
          View: 2
        }
      }),
      xs = (ss, Cs) => {
        var ts, ks;
        return null !== (ts = null === (ks = ps[hs[ss]]) || void 0 === ks ? void 0 : ks[Cs]) && void 0 !== ts ? ts : 1
      },
      Ds = (ss, Cs) => {
        const ts = `./${hs[ss]}/${Cs}.svg`;
        let ks = zs.get(ts);
        return void 0 === ks && (ks = Ps ? Ps(ts) : "", zs.set(ts, ks)), ks
      },
      qs = new Set,
      fs = [],
      Hs = ss => {
        if (!qs.has(ss)) {
          qs.add(ss);
          for (const Cs of Os) {
            const ts = Ds(ss, Cs);
            if (ts) {
              const ss = new Image;
              ss.crossOrigin = "anonymous", ss.src = ts, fs.push(ss)
            }
          }
        }
      },
      Ts = "controllerGlyphFamily";
    let Ms = null;
    const ws = ss => {
        ss !== Ms && (Ms = ss, ks.i.setItem(Ts, ss), Hs(ss))
      },
      Xs = () => {
        const ss = ks.i.getItem(Ts);
        (0, os.h)(ss) && ss !== Ms && (Ms = ss, Hs(ss))
      }
  },
  11046: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Us,
      i: () => ys
    });
    var ks = ts(49),
      os = ts(14),
      Es = ts(1762),
      Ps = ts(10342),
      Os = ts(10328),
      zs = ts(10368),
      hs = ts(10353);
    const ps = {
        x: 0,
        y: 0,
        z: 0
      },
      xs = Math.PI / 180,
      Ds = ss => Math.hypot(ss.x, ss.y, ss.z),
      qs = (ss, Cs) => ({
        x: ss.x * Cs,
        y: ss.y * Cs,
        z: ss.z * Cs
      }),
      fs = (ss, Cs) => ({
        x: ss.x + Cs.x,
        y: ss.y + Cs.y,
        z: ss.z + Cs.z
      }),
      Hs = (ss, Cs) => ({
        x: ss.x - Cs.x,
        y: ss.y - Cs.y,
        z: ss.z - Cs.z
      }),
      Ts = ss => {
        const Cs = Ds(ss);
        return 0 === Cs ? ps : qs(ss, 1 / Cs)
      },
      Ms = ss => ({
        min: {
          ...ss
        },
        max: {
          ...ss
        }
      }),
      ws = (ss, Cs) => ({
        min: {
          x: Math.min(ss.min.x, Cs.x),
          y: Math.min(ss.min.y, Cs.y),
          z: Math.min(ss.min.z, Cs.z)
        },
        max: {
          x: Math.max(ss.max.x, Cs.x),
          y: Math.max(ss.max.y, Cs.y),
          z: Math.max(ss.max.z, Cs.z)
        }
      }),
      Xs = (ss, Cs) => ss.max.x - ss.min.x <= Cs && ss.max.y - ss.min.y <= Cs && ss.max.z - ss.min.z <= Cs;
    class As {
      constructor() {
        this.bias = ps, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = ps, this.windowSec = 0
      }
      update(ss) {
        const Cs = this.gyroRange ? ws(this.gyroRange, ss.gyro) : Ms(ss.gyro),
          ts = ss.accel ? this.accelRange ? ws(this.accelRange, ss.accel) : Ms(ss.accel) : null;
        if (!Xs(Cs, 1) || ts && !Xs(ts, .01)) return void this.restartWindow(ss);
        if (this.gyroRange = Cs, this.accelRange = ts, this.sum = fs(this.sum, qs(ss.gyro, ss.dtSec)), this.windowSec += ss.dtSec, this.windowSec < 1) return;
        const ks = qs(this.sum, 1 / this.windowSec);
        if (Ds(ks) > 5) return;
        const os = Hs(ks, this.bias);
        let Es = 0;
        !this.calibrated || this.windowSec >= 3 ? Es = 1 : Ds(os) <= 1 && (Es = Math.min(1, ss.dtSec / 1)), this.bias = fs(this.bias, qs(os, Es)), this.calibrated = this.calibrated || Es > 0
      }
      correct(ss) {
        return Hs(ss, this.bias)
      }
      getBias() {
        return this.bias
      }
      isCalibrated() {
        return this.calibrated
      }
      reset() {
        this.bias = ps, this.calibrated = !1, this.gyroRange = null, this.accelRange = null, this.sum = ps, this.windowSec = 0
      }
      restartWindow(ss) {
        this.gyroRange = Ms(ss.gyro), this.accelRange = ss.accel ? Ms(ss.accel) : null, this.sum = ps, this.windowSec = 0
      }
    }
    class Ss {
      constructor() {
        this.down = null
      }
      update(ss, Cs, ts) {
        const ks = Ts(qs(Cs, -1));
        if (!this.down) return this.down = ks, ks;
        const os = qs(ss, xs * ts),
          Es = this.down,
          Ps = {
            x: Es.x - (os.y * Es.z - os.z * Es.y),
            y: Es.y - (os.z * Es.x - os.x * Es.z),
            z: Es.z - (os.x * Es.y - os.y * Es.x)
          },
          Os = 0 === Ds(ks) ? 0 : Math.min(1, ts / .25);
        var zs, hs;
        return this.down = Ts((hs = Os, fs(zs = Ps, qs(Hs(ks, zs), hs)))), this.down
      }
      reset() {
        this.down = null
      }
    }
    class us {
      constructor() {
        this.entries = [], this.windowSec = 0
      }
      apply(ss, Cs, ts) {
        const ks = Math.hypot(ss, Cs),
          os = Math.max(0, Math.min(1, (ks - 2) / 2)),
          Es = {
            yaw: ss * (1 - os),
            pitch: Cs * (1 - os),
            dtSec: ts
          };
        for (this.entries.push(Es), this.windowSec += ts; this.entries.length > 1 && this.windowSec - this.entries[0].dtSec >= .125;) this.windowSec -= this.entries[0].dtSec, this.entries.shift();
        let Ps = 0,
          Os = 0;
        for (const hs of this.entries) Ps += hs.yaw * hs.dtSec, Os += hs.pitch * hs.dtSec;
        const zs = this.windowSec > 0 ? {
          yaw: Ps / this.windowSec,
          pitch: Os / this.windowSec
        } : {
          yaw: Es.yaw,
          pitch: Es.pitch
        };
        return {
          yaw: ss * os + zs.yaw,
          pitch: Cs * os + zs.pitch
        }
      }
      reset() {
        this.entries = [], this.windowSec = 0
      }
    }
    class ns {
      constructor() {
        this.calibrator = new As, this.gravity = new Ss, this.smoother = new us
      }
      process(ss, Cs, ts) {
        const ks = Math.max(0, Math.min(.05, Cs));
        this.calibrator.update({
          ...ss,
          dtSec: ks
        });
        const os = this.calibrator.correct(ss.gyro);
        let Es = os.y;
        "player" === ts && ss.accel && (Es = ((ss, Cs) => {
          const ts = ss.y * Cs.y + ss.z * Cs.z;
          return -Math.sign(ts) * Math.min(1.41 * Math.abs(ts), Math.hypot(ss.y, ss.z))
        })(os, this.gravity.update(os, ss.accel, ks)));
        const Ps = this.smoother.apply(Es, os.x, ks),
          Os = ((ss, Cs) => {
            const ts = Math.hypot(ss, Cs);
            if (ts >= 1) return {
              yaw: ss,
              pitch: Cs
            };
            const ks = ts / 1;
            return {
              yaw: ss * ks,
              pitch: Cs * ks
            }
          })(Ps.yaw, Ps.pitch);
        return {
          yawDeg: Os.yaw * ks,
          pitchDeg: Os.pitch * ks
        }
      }
      getCalibration() {
        return {
          calibrated: this.calibrator.isCalibrated(),
          bias: this.calibrator.getBias()
        }
      }
      reset() {
        this.calibrator.reset(), this.gravity.reset(), this.smoother.reset()
      }
    }
    const vs = (ss, Cs) => {
      var ts, ks, os;
      const Es = Cs * xs,
        Ps = null !== (ts = ss.beta) && void 0 !== ts ? ts : 0,
        Os = null !== (ks = ss.gamma) && void 0 !== ks ? ks : 0;
      return {
        x: Ps * Math.cos(Es) - Os * Math.sin(Es),
        y: Ps * Math.sin(Es) + Os * Math.cos(Es),
        z: null !== (os = ss.alpha) && void 0 !== os ? os : 0
      }
    };
    var ls = ts(11055);
    class Vs {
      constructor(ss, Cs, ts) {
        this.hid = ss, this.sink = Cs, this.onControllersChanged = ts, this.controllers = new Map, this.running = !1, this.openedCount = 0, this.opening = new Set, this.disconnectedWhileOpening = new Set, this.switchPacketCounter = 0, this.onConnect = ss => {
          this.openController(ss.device).catch((ss => {
            console.warn("Could not open motion controller", ss)
          }))
        }, this.onDisconnect = ss => {
          this.opening.has(ss.device) && this.disconnectedWhileOpening.add(ss.device);
          const Cs = this.controllers.get(ss.device);
          Cs && (this.forget(Cs), this.onControllersChanged())
        }
      }
      async start() {
        if (this.running) return;
        this.running = !0, this.hid.addEventListener("connect", this.onConnect), this.hid.addEventListener("disconnect", this.onDisconnect);
        const ss = await this.hid.getDevices();
        for (const Cs of ss) await this.openController(Cs).catch((ss => {
          console.warn("Could not open motion controller", ss)
        }))
      }
      stop() {
        this.running = !1, this.hid.removeEventListener("connect", this.onConnect), this.hid.removeEventListener("disconnect", this.onDisconnect);
        for (const ss of [...this.controllers.values()]) this.forget(ss);
        this.onControllersChanged()
      }
      async request() {
        const ss = await this.hid.requestDevice({
          filters: ls.m
        });
        let Cs = 0;
        for (const ts of ss) await this.openController(ts).catch((ss => {
          console.warn("Could not open motion controller", ss), Cs++
        }));
        return Cs
      }
      async hasGrantedController() {
        return (await this.hid.getDevices()).some((ss => null !== (0, ls.f)(ss.vendorId, ss.productId)))
      }
      getConnectedKinds() {
        return [...this.controllers.values()].map((ss => ss.kind))
      }
      forget(ss) {
        ss.device.removeEventListener("inputreport", ss.onReport), this.controllers.get(ss.device) === ss && this.controllers.delete(ss.device)
      }
      async openController(ss) {
        const Cs = (0, ls.f)(ss.vendorId, ss.productId);
        if (!Cs || !this.running || this.controllers.has(ss) || this.opening.has(ss)) return;
        this.opening.add(ss);
        let ts = !1;
        try {
          ss.opened || await ss.open()
        } finally {
          this.opening.delete(ss), ts = this.disconnectedWhileOpening.delete(ss)
        }
        if (ts) return void ss.close().catch((ss => {
          console.debug("Could not close an unplugged motion controller", ss)
        }));
        if (!this.running) return;
        const ks = {
          device: ss,
          kind: Cs,
          lastClock: null,
          lastEventMs: null,
          lastReadingMs: -1 / 0,
          openedOrder: this.openedCount++,
          onReport: ss => {
            this.onReport(ks, ss)
          }
        };
        this.controllers.set(ss, ks), ss.addEventListener("inputreport", ks.onReport), this.onControllersChanged();
        try {
          await this.enableMotion(ks)
        } catch (os) {
          console.warn(`Could not turn on motion for ${Cs}`, os), this.controllers.get(ss) === ks && (this.forget(ks), this.onControllersChanged())
        }
      }
      async enableMotion(ss) {
        let {
          device: Cs,
          kind: ts
        } = ss;
        if ((0, ls.j)(ts))
          for (const ks of ls.A[ts]) await Cs.receiveFeatureReport(ks).catch((ss => {
            console.debug(`Motion controller feature report ${ks} unavailable`, ss)
          }));
        else
          for (let ks = 0; ks < 2; ks++)
            for (const {
                subcommand: ss,
                args: ts
              }
              of ls.B) await Cs.sendReport(ls.D, (0, ls.c)(this.switchPacketCounter++, ss, ts)), await new Promise((ss => {
              setTimeout(ss, 60)
            }))
      }
      onReport(ss, Cs) {
        const ts = (0, ls.u)(ss.kind, Cs.reportId, Cs.data, ss.device.productId);
        if (!ts) return;
        const ks = null === ss.lastEventMs ? 0 : (Cs.timeStamp - ss.lastEventMs) / 1e3;
        ss.lastEventMs = Cs.timeStamp;
        let os = ts.dtSec;
        if (null !== os && ks > 0 && (os = Math.max(.001, Math.min(.017, ks / ts.readings.length))), null === os && null !== ts.sensorClock && (0, ls.j)(ss.kind)) {
          const Cs = (0, ls.x)(ss.kind, ss.lastClock, ts.sensorClock);
          ss.lastClock = ts.sensorClock, os = 0 === Cs ? null : Cs
        }
        if (ss.lastReadingMs = Cs.timeStamp, this.isPreferred(ss, Cs.timeStamp))
          for (const Ps of ts.readings) {
            var Es;
            this.sink(Ps, null !== (Es = os) && void 0 !== Es ? Es : ks, `hid${ss.openedOrder}`)
          }
      }
      isPreferred(ss, Cs) {
        const ts = ss => 1e6 * ls.r[ss.kind] + ss.openedOrder;
        for (const ks of this.controllers.values())
          if (ks !== ss && Cs - ks.lastReadingMs < 500 && ts(ks) < ts(ss)) return !1;
        return !0
      }
    }
    var Gs = ts(91);
    const as = () => DeviceMotionEvent,
      Fs = () => "undefined" !== typeof window && "undefined" !== typeof DeviceMotionEvent && window.isSecureContext && (0, Gs.isMobile)(),
      Bs = () => {
        var ss;
        const Cs = null === (ss = window.screen.orientation) || void 0 === ss ? void 0 : ss.angle;
        return "number" === typeof Cs ? Cs : "number" === typeof window.orientation ? window.orientation : 0
      };
    class bs {
      constructor(ss, Cs) {
        this.sink = ss, this.onStateChanged = Cs, this.state = "off", this.lastEventMs = null, this.noSensorTimer = null, this.wanted = !1, this.permissionRequest = null, this.granted = !1, this.onGesture = () => {
          this.requestPermission().catch((ss => {
            console.warn("Could not enable the motion sensor", ss)
          }))
        }, this.onMotion = ss => {
          const Cs = ss.rotationRate;
          if (!Cs || null === Cs.alpha && null === Cs.beta && null === Cs.gamma) return;
          const ts = null === this.lastEventMs ? 0 : (ss.timeStamp - this.lastEventMs) / 1e3;
          this.lastEventMs = ss.timeStamp, this.clearNoSensorTimer(), this.setState("on"), this.sink({
            gyro: vs(Cs, Bs()),
            accel: null
          }, ts, "phone")
        }
      }
      getState() {
        return this.state
      }
      start() {
        if (this.wanted = !0, "off" === this.state) return "function" !== typeof as().requestPermission || this.granted ? void this.listen() : (this.setState("needsPermission"), void this.armGestureRequest())
      }
      requestPermission() {
        return this.permissionRequest || (this.permissionRequest = this.askPermission().finally((() => {
          this.permissionRequest = null
        }))), this.permissionRequest
      }
      async askPermission() {
        const ss = as().requestPermission;
        if (!this.wanted) return;
        if ("function" !== typeof ss) return void this.listen();
        let Cs;
        this.disarmGestureRequest();
        try {
          Cs = await ss.call(DeviceMotionEvent)
        } catch (ts) {
          throw this.wanted && "needsPermission" === this.state && this.armGestureRequest(), ts
        }
        this.wanted && ("granted" === Cs ? (this.granted = !0, this.listen()) : this.setState("denied"))
      }
      stop() {
        this.wanted = !1, this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), this.clearNoSensorTimer(), this.lastEventMs = null, this.setState("off")
      }
      armGestureRequest() {
        window.addEventListener("touchend", this.onGesture), window.addEventListener("click", this.onGesture)
      }
      disarmGestureRequest() {
        window.removeEventListener("touchend", this.onGesture), window.removeEventListener("click", this.onGesture)
      }
      listen() {
        this.disarmGestureRequest(), window.removeEventListener("devicemotion", this.onMotion), window.addEventListener("devicemotion", this.onMotion), this.setState("waiting"), this.clearNoSensorTimer(), this.noSensorTimer = setTimeout((() => {
          this.noSensorTimer = null, "waiting" === this.state && this.setState("noSensor")
        }), 3e3)
      }
      clearNoSensorTimer() {
        null !== this.noSensorTimer && (clearTimeout(this.noSensorTimer), this.noSensorTimer = null)
      }
      setState(ss) {
        this.state !== ss && (this.state = ss, this.onStateChanged())
      }
    }
    const cs = "controllerGyroStatusChanged",
      Ks = {
        gJ: 0,
        WJ: 0
      },
      Rs = ss => {
        var Cs, ts;
        return "undefined" === typeof document || (null === (Cs = null === (ts = document.featurePolicy) || void 0 === ts ? void 0 : ts.allowsFeature(ss)) || void 0 === Cs || Cs)
      };
    class Ls {
      constructor() {
        this.processor = new ns, this.hid = void 0, this.hidBlocked = void 0, this.phone = void 0, this.phoneBlocked = void 0, this.source = null, this.pendingYawDeg = 0, this.pendingPitchDeg = 0, this.lastDrainMs = -1 / 0, this.lastHidReadingMs = -1 / 0, this.running = !1, this.phoneRunning = !1, this.syncWithSettings = ss => {
          const Cs = ss.gyroAiming && Os.h.hasConnectedPad();
          var ts, ks;
          Cs !== this.phoneRunning && (this.phoneRunning = Cs, Cs ? null === (ts = this.phone) || void 0 === ts || ts.start() : null === (ks = this.phone) || void 0 === ks || ks.stop());
          if (ss.gyroAiming !== this.running) {
            var os, Es;
            if (this.running = ss.gyroAiming, this.running) null === (os = this.hid) || void 0 === os || os.start().catch((ss => {
              console.warn("Could not open motion controllers", ss)
            }));
            else null === (Es = this.hid) || void 0 === Es || Es.stop(), this.processor.reset(), this.source = null, this.discardPending();
            this.publishStatus()
          }
        }, this.publishStatus = () => {
          os.j.vx(cs, this.getStatus())
        };
        const ss = (() => {
            var ss;
            return "undefined" !== typeof navigator && window.isSecureContext && null !== (ss = navigator.hid) && void 0 !== ss ? ss : null
          })(),
          Cs = Rs("hid");
        this.hidBlocked = null !== ss && !Cs, this.hid = ss && Cs ? new Vs(ss, ((ss, Cs, ts) => {
          this.lastHidReadingMs = performance.now(), this.feed(ss, Cs, "player", ts)
        }), this.publishStatus) : null;
        const ts = Rs("accelerometer") && Rs("gyroscope");
        this.phoneBlocked = Fs() && !ts, this.phone = Fs() && ts ? new bs(((ss, Cs, ts) => {
          performance.now() - this.lastHidReadingMs >= 500 && this.feed(ss, Cs, "local", ts)
        }), this.publishStatus) : null, os.j.subscribe(hs.i, this.syncWithSettings), Os.h.onConnectedPadsChanged((() => {
          this.syncWithSettings((0, hs.m)()), this.publishStatus()
        })), this.syncWithSettings((0, hs.m)())
      }
      isSupported() {
        return null !== this.hid || null !== this.phone
      }
      getStatus() {
        var ss, Cs, ts, ks;
        return {
          hidSupported: null !== this.hid,
          hidBlocked: this.hidBlocked,
          phoneSupported: null !== this.phone,
          phoneBlocked: this.phoneBlocked,
          controllers: null !== (ss = null === (Cs = this.hid) || void 0 === Cs ? void 0 : Cs.getConnectedKinds()) && void 0 !== ss ? ss : [],
          phoneMotion: null !== (ts = null === (ks = this.phone) || void 0 === ks ? void 0 : ks.getState()) && void 0 !== ts ? ts : "off",
          padConnected: Os.h.hasConnectedPad()
        }
      }
      async connectController() {
        return this.hid ? this.hid.request() : 0
      }
      async connectControllerIfNoneGranted() {
        this.hid && !await this.hid.hasGrantedController() && await this.hid.request()
      }
      async allowPhoneMotion() {
        var ss;
        await (null === (ss = this.phone) || void 0 === ss ? void 0 : ss.requestPermission())
      }
      drainLookDelta() {
        const ss = performance.now();
        ss - this.lastDrainMs > 500 && this.discardPending(), this.lastDrainMs = ss;
        const Cs = {
          yawDeg: this.pendingYawDeg,
          pitchDeg: this.pendingPitchDeg
        };
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0;
        const ts = (0, hs.m)();
        return ts.gyroAiming && (ss => {
          let {
            activation: Cs,
            isHeld: ts,
            useButton: ks,
            gyroButton: os
          } = ss;
          return "always" === Cs || ts("aiming" === Cs ? ks : os)
        })({
          activation: ts.gyroActivation,
          isHeld: ss => zs.e.isButtonHeld(ss),
          useButton: (0, Ps.j)("use"),
          gyroButton: ts.gyroButton
        }) ? ((ss, Cs) => ({
          gJ: -ss.yawDeg * Cs * xs,
          WJ: -ss.pitchDeg * Cs * xs
        }))(Cs, ts.gyroSensitivity) : Ks
      }
      discardPending() {
        this.pendingYawDeg = 0, this.pendingPitchDeg = 0
      }
      injectMotion(ss, Cs) {
        this.feed(ss, Cs, "local", "injected")
      }
      getCalibration() {
        return this.processor.getCalibration()
      }
      feed(ss, Cs, ts, ks) {
        this.source !== ks && (this.processor.reset(), this.source = ks);
        const os = this.processor.process(ss, Cs, ts);
        this.pendingYawDeg += os.yawDeg, this.pendingPitchDeg += os.pitchDeg
      }
    }
    let gs = null;
    const Us = () => (gs || (gs = new Ls), gs),
      ys = () => {
        const [ss, Cs] = (0, ks.useState)((() => Us().getStatus()));
        return (0, Es.e)(cs, Cs), (0, ks.useEffect)((() => {
          Cs(Us().getStatus())
        }), []), ss
      }
  },
  11055: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => ns,
      B: () => us,
      D: () => Xs,
      c: () => Ss,
      f: () => zs,
      j: () => ks,
      m: () => Os,
      o: () => hs,
      r: () => ps,
      u: () => ws,
      x: () => Ts
    });
    const ks = ss => "dualShock4" === ss || "dualSense" === ss,
      os = 1356,
      Es = 1406,
      Ps = [{
        vendorId: os,
        productId: 1476,
        kind: "dualShock4"
      }, {
        vendorId: os,
        productId: 2508,
        kind: "dualShock4"
      }, {
        vendorId: os,
        productId: 2976,
        kind: "dualShock4"
      }, {
        vendorId: os,
        productId: 3302,
        kind: "dualSense"
      }, {
        vendorId: os,
        productId: 3570,
        kind: "dualSense"
      }, {
        vendorId: Es,
        productId: 8201,
        kind: "switchPro"
      }, {
        vendorId: Es,
        productId: 8198,
        kind: "joyConLeft"
      }, {
        vendorId: Es,
        productId: 8199,
        kind: "joyConRight"
      }],
      Os = Ps.map((ss => {
        let {
          vendorId: Cs,
          productId: ts
        } = ss;
        return {
          vendorId: Cs,
          productId: ts
        }
      })),
      zs = (ss, Cs) => {
        var ts, ks;
        return null !== (ts = null === (ks = Ps.find((ts => ts.vendorId === ss && ts.productId === Cs))) || void 0 === ks ? void 0 : ks.kind) && void 0 !== ts ? ts : null
      },
      hs = {
        dualShock4: "DualShock 4",
        dualSense: "DualSense",
        switchPro: "Switch Pro Controller",
        joyConLeft: "Joy-Con (L)",
        joyConRight: "Joy-Con (R)"
      },
      ps = {
        dualSense: 0,
        dualShock4: 0,
        switchPro: 0,
        joyConRight: 1,
        joyConLeft: 2
      },
      xs = 2e3 / 32767,
      Ds = 1 / 8192,
      qs = 936 / 13371,
      fs = (ss, Cs, ts) => ({
        x: ss.getInt16(Cs, !0) * ts,
        y: ss.getInt16(Cs + 2, !0) * ts,
        z: ss.getInt16(Cs + 4, !0) * ts
      }),
      Hs = ss => 0 === ss.x && 0 === ss.y && 0 === ss.z,
      Ts = (ss, Cs, ts) => null === Cs ? null : "dualShock4" === ss ? 16 * (ts - Cs & 65535) / 3 / 1e6 : (ts - Cs >>> 0) / 3 / 1e6,
      Ms = (ss, Cs) => "joyConRight" === Cs ? {
        x: ss.y,
        y: -ss.z,
        z: -ss.x
      } : {
        x: -ss.y,
        y: ss.z,
        z: -ss.x
      },
      ws = (ss, Cs, ts, os) => ks(ss) ? ((ss, Cs, ts, ks) => {
        const os = ((ss, Cs, ts) => "dualShock4" === ss ? 1 === Cs && ts >= 63 ? 0 : 17 === Cs && ts >= 65 ? 2 : null : 1 === Cs && ts >= 62 ? 0 : 49 === Cs && ts >= 63 ? 1 : null)(ss, Cs, ts.byteLength);
        if (null === os) return null;
        if (2976 === ks && 1 === Cs && 0 !== (4 & ts.getUint8(30))) return null;
        const Es = os + ("dualShock4" === ss ? 12 : 15),
          Ps = fs(ts, Es, xs),
          Os = fs(ts, Es + 6, Ds);
        return Hs(Ps) && Hs(Os) ? null : {
          readings: [{
            gyro: Ps,
            accel: Os
          }],
          dtSec: null,
          sensorClock: "dualShock4" === ss ? ts.getUint16(os + 9, !0) : ts.getUint32(os + 27, !0)
        }
      })(ss, Cs, ts, os) : ((ss, Cs, ts) => {
        if (48 !== Cs && 49 !== Cs || ts.byteLength < 48) return null;
        const ks = [];
        for (let os = 0; os < 3; os++) {
          const Cs = fs(ts, 12 + 12 * os, 244e-6),
            Es = fs(ts, 18 + 12 * os, qs);
          if (Hs(Es) && Hs(Cs)) return null;
          ks.push({
            gyro: Ms(Es, ss),
            accel: Ms(Cs, ss)
          })
        }
        return {
          readings: ks,
          dtSec: .005,
          sensorClock: null
        }
      })(ss, Cs, ts),
      Xs = 1,
      As = [0, 1, 64, 64, 0, 1, 64, 64],
      Ss = (ss, Cs, ts) => new Uint8Array([15 & ss, ...As, Cs, ...ts]),
      us = [{
        subcommand: 64,
        args: [1]
      }, {
        subcommand: 3,
        args: [48]
      }],
      ns = {
        dualShock4: [2, 5],
        dualSense: [5]
      }
  },
  10372: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ls,
      c: () => Zs,
      g: () => us,
      h: () => qs.m,
      i: () => ys,
      k: () => Us,
      n: () => ns,
      r: () => Ws,
      v: () => qs.s,
      z: () => qs.z,
      C: () => Qs,
      G: () => qs.G,
      I: () => bs
    });
    var ks = ts(49),
      os = ts(12),
      Es = ts(14),
      Ps = ts(1762),
      Os = ts(1528),
      zs = ts(10353),
      hs = ts(10378),
      ps = ts(10338),
      xs = ts(10328),
      Ds = ts(10381),
      qs = ts(1705),
      fs = ts(10330),
      Hs = ts(10828),
      Ts = ts(5757),
      Ms = ts(740);
    class ws {
      constructor(ss) {
        this.deps = ss, this.pads = new Map
      }
      observe(ss, Cs, ts) {
        if (!this.deps.touchOnly) return;
        const ks = this.pads.get(Cs.id);
        "proven" !== ks && ts ? (this.pads.set(Cs.id, "proven"), void 0 !== ks && this.deps.onReleased(Cs, ss, ss.timestampMs - ks)) : void 0 === ks && (this.pads.set(Cs.id, ss.timestampMs), this.deps.onHeld(Cs, ss)), this.deps.setMayHide("proven" === this.pads.get(Cs.id))
      }
    }
    const Xs = ss => ss.values.flatMap(((ss, Cs) => ss >= fs.J ? [String(Cs)] : [])).join(",") || "none",
      As = (ss, Cs, ks, os, Es) => {
        const Ps = (0, qs.h)(),
          Os = document.visibilityState,
          zs = document.hasFocus(),
          hs = "hO" === ss ? "touch HUD pad held" : "touch HUD pad released";
        Promise.all([Promise.resolve().then((() => ts(4686))), Promise.resolve().then((() => ts(1544))), Promise.resolve().then((() => ts(763)))]).then((ts => {
          let [{
            logControllerHudHoldToGtag: ps
          }, {
            logClientLineFromEveryPage: xs
          }, {
            siteUsed: Ds
          }] = ts;
          ps(ss, Cs.family, null === Es ? void 0 : Math.round(Es / 1e3)), xs(hs, Ss(Cs, ks, os, Es, Ps, Os, zs, Ds))
        }), (() => {}))
      },
      Ss = (ss, Cs, ts, ks, os, Es, Ps, Os) => {
        var zs;
        const hs = {
          pad_id: ss.id.slice(0, 120),
          pad_family: ss.family,
          pad_mapping: null !== (zs = null === ts || void 0 === ts ? void 0 : ts.mapping) && void 0 !== zs ? zs : "unread",
          pad_axes: ts ? String(ts.axes.length) : "unread",
          pad_buttons: ts ? String(ts.buttons.length) : "unread",
          pressed: Xs(Cs),
          ms_since_touch: null === os ? "none" : String(Math.round(Cs.timestampMs - os)),
          visibility: Es,
          focused: String(Ps),
          site: Os
        };
        return null !== ks && (hs.held_ms = String(Math.round(ks))), hs
      };
    const us = ss => !ss.repeat && !(0, Hs.d)(ss.key),
      ns = "PadHidesCursor";
    let vs = !1;
    const ls = ss => {
        ss !== vs && (vs = ss, document.documentElement.classList.toggle(ns, ss))
      },
      Vs = new class {
        constructor() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
        observe(ss) {
          let Cs = !1,
            ts = !1;
          ss.values.forEach(((ss, ks) => {
            const os = ss >= (this.buttonsDown[ks] ? fs.K : fs.J);
            os && !this.buttonsDown[ks] && (Cs = !0, ts = !0), this.buttonsDown[ks] = os
          }));
          return [ss.leftStick, ss.rightStick].forEach(((ss, ks) => {
            const os = this.stickAnchors[ks];
            Math.hypot(ss.x, ss.y) < (os ? fs.K : .3) ? this.stickAnchors[ks] = null : (!os || Math.hypot(ss.x - os.x, ss.y - os.y) >= .3) && (this.stickAnchors[ks] = {
              x: ss.x,
              y: ss.y
            }, Cs = !0, ts ||= !os)
          })), Cs && (this.lastActivityMs = ss.timestampMs), this.onlyMovedOn = Cs && !ts, Cs
        }
        wasOnlyMoveOn() {
          return this.onlyMovedOn
        }
        isHolding(ss) {
          return !(ss - this.lastActivityMs >= 1e3) && (this.buttonsDown.some((ss => ss)) || this.stickAnchors.some((ss => null !== ss)))
        }
        isStickOffRest() {
          return this.stickAnchors.some((ss => null !== ss))
        }
        reset() {
          this.buttonsDown = [], this.stickAnchors = [null, null], this.lastActivityMs = -1 / 0, this.onlyMovedOn = !1
        }
      },
      Gs = (as = () => xs.h.getActiveGamepad(), new ws({
        touchOnly: "touchOnly" === (0, Ms.e)(),
        setMayHide: qs.w,
        onHeld: (ss, Cs) => {
          As("hO", ss, Cs, as(), null)
        },
        onReleased: (ss, Cs, ts) => {
          As("released", ss, Cs, as(), ts)
        }
      }));
    var as;
    let Fs = null,
      Bs = !1;
    const bs = () => Bs;
    let cs = null,
      Ks = !1,
      Rs = null;
    const Ls = () => Rs;
    let gs = !1;
    const Us = (ss, Cs) => {
        if (!Vs.observe(ss)) return !1;
        if (Gs.observe(ss, Cs, Vs.isStickOffRest()), gs && Vs.wasOnlyMoveOn() && !(0, qs.m)()) return !1;
        gs = !1, Bs = !1;
        const ts = !(0, qs.m)();
        return ts && (Fs = ss, Rs = !vs && Ks && cs ? {
          ...cs
        } : null), Ks = !1, (0, qs.s)("gamepad"), ls(!0), (0, Ds.k)((0, zs.p)()), ts
      },
      ys = ss => !(0, qs.m)() || ss === Fs,
      Ws = () => {
        Vs.reset()
      },
      is = () => {
        const ss = os.c.get("activeInputDevice"),
          Cs = "gamepad" === ss ? xs.h.getActivePad() : null;
        return {
          device: ss,
          inGame: (0, Os.w)(),
          padMovesMouse: null !== Cs && (0, ps.f)(Cs.id)
        }
      },
      rs = ss => {
        document.pointerLockElement ? cs = null : (cs ??= {
          x: 0,
          y: 0
        }, cs.x = ss.clientX, cs.y = ss.clientY)
      },
      Zs = () => {
        const ss = new Ts.c,
          Cs = Cs => {
            ss.reset(), gs = !1, (0, qs.s)(Cs)
          },
          ts = ss => {
            if (ss.isTrusted) {
              if (ss instanceof KeyboardEvent) {
                if ((0, qs.q)(ss), !us(ss)) return;
                Bs = !0
              }
              if (ss instanceof PointerEvent && "touch" === ss.pointerType) return cs = null, void Cs("touch");
              ss instanceof PointerEvent && (rs(ss), Ks = !0), ("pointerdown" !== ss.type || (ss => {
                let {
                  device: Cs,
                  inGame: ts,
                  padMovesMouse: ks
                } = ss;
                return !("gamepad" === Cs && ks && ts)
              })(is())) && Cs("keyboardMouse")
            }
          },
          ks = ss => {
            ss.isTrusted && (cs = null, Cs("touch"))
          },
          Ps = ss => {
            ss.isTrusted && "touch" !== ss.pointerType && !ss.relatedTarget && (cs = null)
          },
          Os = ts => {
            if (!ts.isTrusted || "touch" === ts.pointerType) return;
            rs(ts);
            const ks = ts.movementX || 0,
              Es = ts.movementY || 0;
            if (0 === ks && 0 === Es) return;
            if (Ks = !0, ls(!1), "keyboardMouse" === os.c.get("activeInputDevice")) return;
            const Ps = Vs.isHolding(ts.timeStamp),
              Os = is(),
              zs = (ss => {
                let {
                  device: Cs,
                  inGame: ts,
                  padMovesMouse: ks,
                  padHolding: os
                } = ss;
                return ("gamepad" !== Cs || !ks) && "keyboardMouse" !== Cs && (ts || !os)
              })({
                ...Os,
                inGame: Os.inGame && (0, hs.f)(),
                padHolding: Ps
              });
            zs && ss.add(ks, Es, ts.timeStamp) && (Cs("keyboardMouse"), gs = Vs.isStickOffRest())
          },
          zs = ss => {
            ls("gamepad" === ss)
          },
          ps = {
            capture: !0,
            passive: !0
          };
        window.addEventListener("keydown", ts, ps), window.addEventListener("pointerdown", ts, ps), window.addEventListener("wheel", ts, ps), window.addEventListener("touchstart", ks, ps), window.addEventListener("pointermove", Os, ps), window.addEventListener("pointerout", Ps, ps);
        const xs = Es.j.subscribe("appManagerUpdated|activeInputDevice", zs);
        return zs(os.c.get("activeInputDevice")), () => {
          window.removeEventListener("keydown", ts, ps), window.removeEventListener("pointerdown", ts, ps), window.removeEventListener("wheel", ts, ps), window.removeEventListener("touchstart", ks, ps), window.removeEventListener("pointermove", Os, ps), window.removeEventListener("pointerout", Ps, ps), cs = null, Es.j.unsubscribe(xs), ls(!1)
        }
      },
      Qs = () => {
        const [ss, Cs] = (0, ks.useState)(zs.p);
        return (0, Ps.e)(zs.e, (() => {
          Cs((0, zs.p)())
        })), (0, Ps.e)(xs.d, (() => {
          Cs((0, zs.p)())
        })), ss
      }
  },
  10359: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      h: () => os
    });
    const ks = ["xbox", "playstation", "nintendo", "steamdeck", "generic"],
      os = ss => ks.includes(ss)
  },
  10874: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      e: () => Es,
      f: () => zs,
      g: () => Os
    });
    var ks = ts(1762),
      os = ts(1717);
    const Es = "controllerInventoryCursorChanged",
      Ps = {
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
      Os = () => {
        var ss, Cs;
        return (0, ks.g)(Es, null !== (ss = null === (Cs = (0, os.d)()) || void 0 === Cs ? void 0 : Cs.getInventoryCursorState()) && void 0 !== ss ? ss : Ps)
      },
      zs = () => {
        var ss, Cs;
        return null !== (ss = null === (Cs = (0, os.d)()) || void 0 === Cs ? void 0 : Cs.isPadSteppingSlots()) && void 0 !== ss && ss
      }
  },
  10867: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      f: () => Os,
      h: () => zs,
      i: () => Ps,
      m: () => Es,
      o: () => ps,
      p: () => xs
    });
    let ks = null;
    const os = new Set,
      Es = ss => (ks = ss, () => {
        if (ks === ss) {
          ks = null;
          for (const ss of os) ss()
        }
      }),
      Ps = ss => (os.add(ss), () => {
        os.delete(ss)
      }),
      Os = () => ks,
      zs = () => null !== ks;
    let hs = null;
    const ps = ss => {
        hs = ss
      },
      xs = () => {
        const ss = hs;
        return hs = null, ss
      },
      Ds = (ss, Cs) => {
        var ts, ks;
        return null !== (ts = null !== (ks = ss.find((ss => ss.element === Cs))) && void 0 !== ks ? ks : ss.find((ss => ss.element.contains(Cs)))) && void 0 !== ts ? ts : null
      }
  },
  10882: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      e: () => Ps
    });
    var ks = ts(49);
    const os = new WeakMap,
      Es = ss => {
        var Cs, ts;
        return null !== (Cs = null === (ts = os.get(ss)) || void 0 === ts ? void 0 : ts.current) && void 0 !== Cs ? Cs : null
      },
      Ps = (ss, Cs) => {
        const ts = (0, ks.useRef)(Cs);
        ts.current = Cs;
        const Es = (0, ks.useRef)(null);
        (0, ks.useEffect)((() => {
          const Cs = ss.current,
            ks = Es.current;
          Cs !== ks && (ks && os.get(ks) === ts && os.delete(ks), Es.current = Cs, Cs && os.set(Cs, ts))
        })), (0, ks.useEffect)((() => () => {
          const ss = Es.current;
          ss && os.get(ss) === ts && os.delete(ss), Es.current = null
        }), [])
      }
  },
  11012: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      f: () => hs,
      j: () => xs,
      n: () => ps,
      r: () => zs,
      u: () => qs
    });
    var ks = ts(14),
      os = ts(2344),
      Es = ts(1717),
      Ps = ts(1705);
    const Os = ss => {
        var Cs, ts;
        return (0, Ps.m)() && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getGlyphForNoaAction(ss)) && void 0 !== Cs ? Cs : null
      },
      zs = "controllerGlyph:",
      hs = ss => {
        var Cs, ts;
        return null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getPadGlyphIconName(ss)) && void 0 !== Cs ? Cs : `${zs}xbox/${ss}`
      },
      ps = ss => ss.startsWith(zs),
      xs = ss => {
        var Cs, ts;
        return ps(ss) && null !== (Cs = null === (ts = (0, Es.d)()) || void 0 === ts ? void 0 : ts.getPadGlyphIconUrl(ss)) && void 0 !== Cs ? Cs : null
      },
      Ds = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Ps.e, os.e, os.d],
      qs = ss => {
        const Cs = Ds.map((Cs => ks.j.subscribe(Cs, ss)));
        return () => {
          for (const ss of Cs) ks.j.unsubscribe(ss)
        }
      }
  },
  10378: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs,
      f: () => ps,
      h: () => zs,
      i: () => Os
    });
    var ks = ts(12),
      os = ts(1974),
      Es = ts(2086);
    const Ps = new Map,
      Os = (ss, Cs) => (Ps.has(ss) && console.warn(`Gameplay blocker "${ss}" registered twice; the newer one replaces it.`), Ps.set(ss, Cs), () => {
        Ps.get(ss) === Cs && Ps.delete(ss)
      }),
      zs = () => (0, Es.e)(document.activeElement),
      hs = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        for (const [Cs, ts] of Ps)
          if (!ss.includes(Cs) && ts()) return Cs;
        return null
      },
      ps = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
        return "inGame" === ks.c.get("gameState") && (!(0, os.p)() && (!zs() && null === hs(ss)))
      }
  },
  10330: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => As,
      C: () => Ms,
      E: () => Ts,
      G: () => hs,
      J: () => Ds,
      K: () => qs,
      N: () => os,
      R: () => ks,
      V: () => us,
      X: () => Gs,
      _: () => Bs,
      b: () => bs,
      cb: () => Ss,
      d: () => as,
      e: () => ps,
      f: () => zs,
      g: () => Os,
      k: () => vs,
      n: () => ws,
      q: () => ns,
      s: () => Es,
      u: () => xs,
      w: () => Xs,
      z: () => Fs
    });
    const ks = ["A", "B", "X", "Y", "LB", "RB", "LT", "RT", "View", "Menu", "LS", "RS", "Up", "Down", "Left", "Right", "Home"],
      os = ks.length,
      Es = function() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return {
          values: new Array(os).fill(0),
          leftStick: {
            x: 0,
            y: 0
          },
          rightStick: {
            x: 0,
            y: 0
          },
          timestampMs: ss
        }
      },
      Ps = Object.fromEntries(ks.map(((ss, Cs) => [ss, Cs]))),
      Os = ss => Ps[ss],
      zs = function(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .95;
        const ks = Math.hypot(ss.x, ss.y);
        if (ks <= Cs) return {
          x: 0,
          y: 0
        };
        const os = Math.min(1, (ks - Cs) / Math.max(1e-4, ts - Cs));
        return {
          x: ss.x / ks * os,
          y: ss.y / ks * os
        }
      },
      hs = ["exponential", "linear", "boost"],
      ps = (ss, Cs) => {
        const ts = Math.hypot(ss.x, ss.y);
        if (0 === ts) return {
          x: 0,
          y: 0
        };
        const ks = ((ss, Cs) => {
          const ts = Math.max(0, Math.min(1, ss));
          return "linear" === Cs ? ts : ts * ts
        })(ts, Cs);
        return {
          x: ss.x / ts * ks,
          y: ss.y / ts * ks
        }
      },
      xs = .5,
      Ds = .3,
      qs = .2,
      fs = Os("LT"),
      Hs = Os("RT"),
      Ts = ss => ss === fs || ss === Hs,
      Ms = (ss, Cs) => {
        const ts = Os(Cs);
        return Ts(ts) ? ss[ts] > .35 : ss[ts] >= xs
      },
      ws = (ss, Cs) => ss.map(((ss, ts) => Ts(ts) ? Cs[ts] ? ss > .35 : ss >= .55 : ss >= xs)),
      Xs = ["Up", "Down", "Left", "Right"],
      As = ss => Xs.includes(ss),
      Ss = function(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : .5;
        return Math.hypot(ss.x, ss.y) < Cs ? null : Math.abs(ss.x) > Math.abs(ss.y) ? ss.x > 0 ? "Right" : "Left" : ss.y > 0 ? "Down" : "Up"
      },
      us = {
        initialDelayMs: 350,
        intervalMs: 120
      },
      ns = {
        initialDelayMs: 350,
        intervalMs: 150
      },
      vs = ["default", "slow", "off"],
      ls = 800,
      Vs = 250,
      Gs = (ss, Cs) => "off" === Cs ? null : "slow" === Cs ? {
        initialDelayMs: Math.max(ss.initialDelayMs, ls),
        intervalMs: Math.max(ss.intervalMs, Vs)
      } : ss;
    class as {
      constructor(ss) {
        this.readTiming = ss, this.hO = !1, this.timing = null, this.nextFireMs = 0
      }
      update(ss, Cs) {
        return ss ? this.hO ? !!(this.timing && Cs >= this.nextFireMs) && (this.nextFireMs = Cs + this.timing.intervalMs, !0) : (this.hO = !0, this.timing = this.readTiming(), this.nextFireMs = Cs + (null !== (ts = null === (ks = this.timing) || void 0 === ks ? void 0 : ks.initialDelayMs) && void 0 !== ts ? ts : 0), !0) : (this.hO = !1, !1);
        var ts, ks
      }
      reset() {
        this.hO = !1
      }
    }
    const Fs = {
        initialDelayMs: 350,
        intervalMs: 80
      },
      Bs = {
        initialDelayMs: 400,
        intervalMs: 90
      };
    class bs {
      constructor(ss) {
        this.timer = ss, this.direction = null
      }
      update(ss, Cs) {
        return ss !== this.direction && (this.timer.reset(), this.direction = ss), this.timer.update(null !== ss, Cs) ? ss : null
      }
      reset() {
        this.timer.reset(), this.direction = null
      }
    }
  },
  10886: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      f: () => Es
    });
    let ks = -1 / 0;
    const os = () => {
        ks = performance.now()
      },
      Es = ss => performance.now() - ks < ss
  },
  10836: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      d: () => Es
    });
    var ks = ts(10353),
      os = ts(10330);
    const Es = ss => (0, os.X)(ss, (0, ks.m)().buttonRepeat),
      Ps = ss => new os.d((() => Es(ss)))
  },
  10364: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      c: () => Es,
      d: () => Os
    });
    var ks = ts(14),
      os = ts(10353);
    const Es = (ss, Cs) => "OpenShop" === ss ? "shop" === Cs : "OpenLobbyLeaderboard" !== ss || "leaderboard" === Cs;
    let Ps = !1;
    const Os = ss => {
        ss !== Ps && (Ps = ss, ks.j.vx(os.e, (0, os.m)()))
      },
      zs = () => ((ss, Cs) => "shop" === ss && Cs ? "shop" : "leaderboard")((0, os.m)().leaderboardButton, Ps)
  },
  10361: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => Ss,
      C: () => Ds,
      E: () => qs,
      I: () => xs,
      K: () => As,
      L: () => hs,
      M: () => Ms,
      O: () => Vs,
      S: () => Xs,
      W: () => Hs,
      Z: () => Ts,
      _: () => fs,
      b: () => Ks,
      bb: () => ws,
      eb: () => Bs,
      f: () => Ls,
      gb: () => Es,
      hb: () => us,
      j: () => Gs,
      jb: () => Rs,
      k: () => Ps,
      m: () => ls,
      mb: () => vs,
      p: () => ns,
      q: () => bs,
      r: () => cs,
      t: () => ps,
      w: () => zs,
      z: () => Os
    });
    var ks = ts(10350),
      os = ts(10330);
    const Es = {
        min: 25,
        max: 500,
        step: 5
      },
      Ps = {
        min: 25,
        max: 100,
        step: 5
      },
      Os = {
        min: 0,
        max: .4,
        step: .01
      },
      zs = {
        min: 25,
        max: 300,
        step: 5
      },
      hs = {
        min: .5,
        max: 6,
        step: .1
      },
      ps = (ss, Cs) => {
        if (!Number.isFinite(ss)) return Cs.min;
        const ts = Cs.min + Math.round((ss - Cs.min) / Cs.step) * Cs.step,
          ks = Math.min(Cs.max, Math.max(Cs.min, ts));
        return Math.round(1e3 * ks) / 1e3
      },
      xs = ss => `${Math.round(ss)}%`,
      Ds = ss => xs(100 * ss),
      qs = ss => `${ss.toFixed(1)}\xd7`,
      fs = [{
        value: "auto",
        labelKey: "controller:settingsPromptAuto"
      }, {
        value: "xbox",
        labelKey: "controller:settingsPromptXbox"
      }, {
        value: "playstation",
        labelKey: "controller:settingsPromptPlayStation"
      }, {
        value: "nintendo",
        labelKey: "controller:settingsPromptNintendo"
      }, {
        value: "steamdeck",
        labelKey: "controller:settingsPromptSteamDeck"
      }, {
        value: "generic",
        labelKey: "controller:settingsPromptGeneric"
      }],
      Hs = [{
        value: "exponential",
        labelKey: "controller:settingsCurveExponential"
      }, {
        value: "linear",
        labelKey: "controller:settingsCurveLinear"
      }, {
        value: "boost",
        labelKey: "controller:settingsCurveBoost"
      }],
      Ts = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "focus",
        labelKey: "controller:settingsMenuNavFocus"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      Ms = [{
        value: "hybrid",
        labelKey: "controller:settingsNavHybrid"
      }, {
        value: "slot",
        labelKey: "controller:settingsInventoryNavSlot"
      }, {
        value: "cursor",
        labelKey: "controller:settingsVirtualCursor"
      }],
      ws = [{
        value: "wheel",
        labelKey: "controller:settingsQuickChatWheel"
      }, {
        value: "off",
        labelKey: "controller:settingsQuickChatOff"
      }],
      Xs = [{
        value: "shop",
        labelKey: "controller:settingsLeaderboardButtonShop"
      }, {
        value: "leaderboard",
        labelKey: "controller:settingsLeaderboardButtonLeaderboard"
      }],
      As = [{
        value: "always",
        labelKey: "controller:settingsGyroAlways"
      }, {
        value: "aiming",
        labelKey: "controller:settingsGyroWhileAiming"
      }, {
        value: "button",
        labelKey: "controller:settingsGyroWhileButton"
      }],
      Ss = [{
        value: "tapHold",
        labelKey: "controller:settingsEmoteButtonTapHold"
      }, {
        value: "wheel",
        labelKey: "controller:settingsEmoteButtonWheel"
      }],
      us = [{
        value: "toggle",
        labelKey: "controller:settingsSneakToggle"
      }, {
        value: "hold",
        labelKey: "controller:settingsSneakHold"
      }],
      ns = [{
        value: "default",
        labelKey: "controller:settingsButtonRepeatDefault"
      }, {
        value: "slow",
        labelKey: "controller:settingsButtonRepeatSlow"
      }, {
        value: "off",
        labelKey: "controller:settingsButtonRepeatOff"
      }],
      vs = [{
        value: "short",
        labelKey: "controller:settingsTapHoldShort"
      }, {
        value: "medium",
        labelKey: "controller:settingsTapHoldMedium"
      }, {
        value: "long",
        labelKey: "controller:settingsTapHoldLong"
      }],
      ls = [{
        value: "hold",
        labelKey: "controller:settingsAttackHold"
      }, {
        value: "toggle",
        labelKey: "controller:settingsAttackToggle"
      }],
      Vs = {
        southpaw: "controller:settingsLayoutSouthpaw",
        triggersSwapped: "controller:settingsLayoutTriggersSwapped"
      },
      Gs = {
        jump: "controller:settingsActionJump",
        sneak: "controller:settingsActionSneak",
        sneakToggle: "controller:settingsActionSneakToggle",
        zoom: "controller:settingsActionZoom",
        sprint: "controller:settingsActionSprint",
        attack: "controller:settingsActionAttack",
        use: "controller:settingsActionUse",
        hotbarPrevious: "controller:settingsActionHotbarPrevious",
        hotbarNext: "controller:settingsActionHotbarNext",
        inventory: "controller:settingsActionInventory",
        actionButton: "controller:settingsActionActionButton",
        perspective: "controller:settingsActionPerspective",
        pickBlock: "controller:settingsActionPickBlock",
        drop: "controller:settingsActionDrop",
        emoteWheel: "controller:settingsActionEmoteWheel",
        chat: "controller:settingsActionChat",
        pause: "controller:settingsActionPause",
        leaderboard: "controller:settingsActionLeaderboard",
        menuConfirm: "controller:settingsActionMenuConfirm",
        menuBack: "controller:settingsActionMenuBack",
        menuTabPrevious: "controller:settingsActionMenuTabPrevious",
        menuTabNext: "controller:settingsActionMenuTabNext",
        menuPageUp: "controller:settingsActionMenuPageUp",
        menuPageDown: "controller:settingsActionMenuPageDown",
        menuSecondary: "controller:settingsActionMenuSecondary",
        menuToggleCursor: "controller:settingsActionMenuToggleCursor",
        inventoryPrimary: "controller:settingsActionInventoryPrimary",
        inventorySecondary: "controller:settingsActionInventorySecondary",
        inventoryQuickMove: "controller:settingsActionInventoryQuickMove",
        inventoryClose: "controller:settingsActionInventoryClose",
        inventoryPanelPrevious: "controller:settingsActionInventoryPanelPrevious",
        inventoryPanelNext: "controller:settingsActionInventoryPanelNext",
        inventoryDrop: "controller:settingsActionInventoryDrop",
        inventoryHotbarSwap: "controller:settingsActionInventoryHotbarSwap",
        keyboardType: "controller:settingsActionKeyboardType",
        keyboardBackspace: "controller:settingsActionKeyboardBackspace",
        keyboardSpace: "controller:settingsActionKeyboardSpace",
        keyboardCaretLeft: "controller:settingsActionKeyboardCaretLeft",
        keyboardCaretRight: "controller:settingsActionKeyboardCaretRight",
        keyboardShift: "controller:settingsActionKeyboardShift",
        keyboardSymbols: "controller:settingsActionKeyboardSymbols",
        keyboardSubmit: "controller:settingsActionKeyboardSubmit",
        keyboardClose: "controller:settingsActionKeyboardClose",
        keyboardChannel: "controller:settingsActionKeyboardChannel"
      },
      as = {
        gameplay: "controller:settingsGroupGameplay",
        menu: "controller:settingsGroupMenus",
        inventory: "controller:settingsGroupInventory",
        keyboard: "controller:settingsGroupKeyboard"
      },
      Fs = [{
        kind: "fixed",
        stick: "move",
        labelKey: "controller:settingsActionMove"
      }, {
        kind: "fixed",
        stick: "look",
        labelKey: "controller:settingsActionLook"
      }],
      Bs = ks.f.map((ss => {
        let {
          group: Cs,
          actions: ts
        } = ss;
        const ks = ts.map((ss => ({
          kind: "action",
          action: ss
        })));
        return {
          titleKey: as[Cs],
          rows: "gameplay" === Cs ? [...Fs, ...ks] : ks
        }
      })),
      bs = os.R.filter((ss => "Home" !== ss)),
      cs = 1e4;
    class Ks {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
        this.cancelButton = ss, this.openButton = Cs, this.accepts = ts, this.startMs = null, this.ignoredUntilMs = new Map, this.cancelDownAtMs = null
      }
      update(ss, Cs) {
        var ts;
        this.updateIgnored(ss, Cs);
        const ks = Cs - (null !== (ts = this.startMs) && void 0 !== ts ? ts : Cs) >= 250;
        for (const os of bs)
          if (os !== this.cancelButton && ks && !this.ignoredUntilMs.has(os) && ss.wasPressed(os) && this.accepts(os)) return {
            kind: "bind",
            button: os
          };
        if (this.ignoredUntilMs.has(this.cancelButton)) return null;
        if (ss.wasPressed(this.cancelButton)) {
          if (!this.accepts(this.cancelButton)) return {
            kind: "cancel"
          };
          this.cancelDownAtMs = Cs
        }
        return null === this.cancelDownAtMs ? null : ss.isHeld(this.cancelButton) && Cs - this.cancelDownAtMs >= 700 ? (this.cancelDownAtMs = null, {
          kind: "bind",
          button: this.cancelButton
        }) : ss.wasReleased(this.cancelButton) ? (this.cancelDownAtMs = null, {
          kind: "cancel"
        }) : null
      }
      getBindHoldProgress(ss) {
        return null === this.cancelDownAtMs ? 0 : Math.min(1, (ss - this.cancelDownAtMs) / 700)
      }
      updateIgnored(ss, Cs) {
        if (null === this.startMs) {
          this.startMs = Cs;
          for (const Cs of bs) ss.isDown(Cs) && this.ignoredUntilMs.set(Cs, 1 / 0);
          this.openButton && !this.ignoredUntilMs.has(this.openButton) && this.ignoredUntilMs.set(this.openButton, Cs + 250)
        }
        for (const [ts, ks] of this.ignoredUntilMs) {
          const os = ss.isDown(ts);
          ks === 1 / 0 ? os || ts !== this.openButton ? os || this.ignoredUntilMs.delete(ts) : this.ignoredUntilMs.set(ts, Cs + 250) : Cs >= ks ? this.ignoredUntilMs.delete(ts) : os && this.ignoredUntilMs.set(ts, 1 / 0)
        }
      }
    }
    const Rs = 6e3;
    class Ls {
      constructor() {
        this.downAtMs = null, this.pressesAtMs = []
      }
      update(ss, Cs) {
        let {
          pressed: ts,
          hO: ks
        } = ss;
        if (ts) {
          const ss = this.pressesAtMs.at(-1);
          if (this.pressesAtMs = void 0 !== ss && Cs - ss < 1500 ? [...this.pressesAtMs, Cs] : [Cs], this.pressesAtMs.length >= 3) return 1
        }
        return ks ? (this.downAtMs ??= Cs, Math.min(1, (Cs - this.downAtMs) / 1500)) : (this.downAtMs = null, 0)
      }
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  6905: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => Ps
    });
    var ks = ts(49);
    const os = new WeakMap,
      Es = ss => {
        var Cs;
        const ts = ss.closest("[data-pad-slider]");
        return ts && null !== (Cs = os.get(ts)) && void 0 !== Cs ? Cs : null
      },
      Ps = (ss, Cs) => {
        const ts = (0, ks.useRef)(Cs);
        ts.current = Cs, (0, ks.useEffect)((() => {
          if (ss.current) return ((ss, Cs) => (os.set(ss, Cs), () => {
            os.get(ss) === Cs && os.delete(ss)
          }))(ss.current, {
            adjust: ss => {
              ts.current.adjust(ss)
            },
            setFraction: ss => {
              ts.current.setFraction(ss)
            },
            endDrag: () => {
              ts.current.endDrag()
            }
          })
        }), [ss])
      }
  },
  11001: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => Ps,
      j: () => Es,
      l: () => ks,
      m: () => Os,
      o: () => hs,
      p: () => ps
    });
    const ks = "controllerActionWheelOpen",
      os = "controllerActionWheelAim",
      Es = "controllerActionWheelCommit",
      Ps = "controllerActionWheelClose",
      Os = "controllerActionWheelPick";
    let zs = !1;
    const hs = () => zs,
      ps = ss => {
        zs = ss
      }
  },
  10996: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      g: () => os
    });
    let ks = 0;
    const os = () => {
        ks++
      },
      Es = () => ks
  },
  10897: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => zs,
      g: () => os,
      j: () => Ps,
      m: () => Es,
      p: () => ks,
      r: () => hs
    });
    const ks = "controllerQuickChatWheelOpen",
      os = "controllerQuickChatWheelAim",
      Es = "controllerQuickChatWheelCommit",
      Ps = "controllerQuickChatWheelClose";
    let Os = !1;
    const zs = () => Os,
      hs = ss => {
        Os = ss
      }
  },
  10912: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      e: () => os
    });
    var ks = ts(14);
    const os = "localBlockBroken";

    function Es() {
      return {
        onPlayerChangeBlock(ss, Cs, ts, Es, Ps, Os) {
          "Air" === Os && ks.j.vx(os)
        }
      }
    }
  },
  10910: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(1467);

    function os(ss, Cs) {
      var ts, os;
      try {
        const ts = (0, ks.d)();
        if ("function" === typeof ts) {
          const ks = new ts(ss, Cs);
          if (ks.type === ss) return ks
        }
      } catch {}
      const Es = document.createEvent("Event");
      return Es.initEvent(ss, null !== (ts = null === Cs || void 0 === Cs ? void 0 : Cs.bubbles) && void 0 !== ts && ts, null !== (os = null === Cs || void 0 === Cs ? void 0 : Cs.cancelable) && void 0 !== os && os), Es
    }
  },
  10954: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(10961),
      os = ts(707),
      Es = ts(763);

    function Ps(ss) {
      var Cs, ts;
      if ((0, os.N)(ss)) return !0;
      const Ps = null !== (Cs = null === (ts = Es.siteUsedData[Es.siteUsed]) || void 0 === ts ? void 0 : ts.adConfig.showRewardedAds) && void 0 !== Cs && Cs;
      for (const os in ss) {
        const Cs = ss[os];
        if (null !== Cs && void 0 !== Cs && Cs.items)
          for (const ss in Cs.items)
            if ((0, ks.m)(Cs.items[ss], Ps)) return !1
      }
      return !0
    }
  },
  11004: () => {},
  10390: (ss, Cs, ts) => {
    var ks = {
      "./nintendo/A.svg": 10399,
      "./nintendo/B.svg": 10407,
      "./nintendo/Down.svg": 10415,
      "./nintendo/Home.svg": 10421,
      "./nintendo/LB.svg": 10427,
      "./nintendo/LS.svg": 10433,
      "./nintendo/LT.svg": 10437,
      "./nintendo/Left.svg": 10440,
      "./nintendo/LeftStick.svg": 10449,
      "./nintendo/Menu.svg": 10453,
      "./nintendo/RB.svg": 10459,
      "./nintendo/RS.svg": 10463,
      "./nintendo/RT.svg": 10472,
      "./nintendo/Right.svg": 10474,
      "./nintendo/RightStick.svg": 10481,
      "./nintendo/Up.svg": 10483,
      "./nintendo/View.svg": 10490,
      "./nintendo/X.svg": 10496,
      "./nintendo/Y.svg": 10498,
      "./playstation/A.svg": 10505,
      "./playstation/B.svg": 10510,
      "./playstation/Down.svg": 10519,
      "./playstation/Home.svg": 10528,
      "./playstation/LB.svg": 10532,
      "./playstation/LS.svg": 10535,
      "./playstation/LT.svg": 10540,
      "./playstation/Left.svg": 10549,
      "./playstation/LeftStick.svg": 10556,
      "./playstation/Menu.svg": 10561,
      "./playstation/RB.svg": 10565,
      "./playstation/RS.svg": 10573,
      "./playstation/RT.svg": 10577,
      "./playstation/Right.svg": 10580,
      "./playstation/RightStick.svg": 10586,
      "./playstation/Up.svg": 10590,
      "./playstation/View.svg": 10594,
      "./playstation/X.svg": 10597,
      "./playstation/Y.svg": 10602,
      "./steamdeck/A.svg": 10609,
      "./steamdeck/B.svg": 10613,
      "./steamdeck/Down.svg": 10621,
      "./steamdeck/Home.svg": 10629,
      "./steamdeck/LB.svg": 10631,
      "./steamdeck/LS.svg": 10634,
      "./steamdeck/LT.svg": 10636,
      "./steamdeck/Left.svg": 10644,
      "./steamdeck/LeftStick.svg": 10646,
      "./steamdeck/Menu.svg": 10654,
      "./steamdeck/RB.svg": 10656,
      "./steamdeck/RS.svg": 10662,
      "./steamdeck/RT.svg": 10664,
      "./steamdeck/Right.svg": 10668,
      "./steamdeck/RightStick.svg": 10677,
      "./steamdeck/Up.svg": 10679,
      "./steamdeck/View.svg": 10686,
      "./steamdeck/X.svg": 10689,
      "./steamdeck/Y.svg": 10697,
      "./xbox/A.svg": 10702,
      "./xbox/B.svg": 10711,
      "./xbox/Down.svg": 10719,
      "./xbox/Home.svg": 10724,
      "./xbox/LB.svg": 10732,
      "./xbox/LS.svg": 10735,
      "./xbox/LT.svg": 10743,
      "./xbox/Left.svg": 10749,
      "./xbox/LeftStick.svg": 10753,
      "./xbox/Menu.svg": 10762,
      "./xbox/RB.svg": 10771,
      "./xbox/RS.svg": 10780,
      "./xbox/RT.svg": 10786,
      "./xbox/Right.svg": 10793,
      "./xbox/RightStick.svg": 10801,
      "./xbox/Up.svg": 10803,
      "./xbox/View.svg": 10810,
      "./xbox/X.svg": 10812,
      "./xbox/Y.svg": 10819
    };

    function os(ss) {
      var Cs = Es(ss);
      return ts(Cs)
    }

    function Es(ss) {
      if (!ts.o(ks, ss)) {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }
      return ks[ss]
    }
    os.keys = function() {
      return Object.keys(ks)
    }, os.resolve = Es, ss.exports = os, os.id = 10390
  },
  10399: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/A.926fb88933484dfbde14.svg"
  },
  10407: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/B.9f5ec099f78f84e44427.svg"
  },
  10415: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10421: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10427: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LB.3a20b15927b55d5d8b60.svg"
  },
  10433: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10437: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LT.9fdc5e69011b9d41f50a.svg"
  },
  10440: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10449: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10453: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Menu.c903a662eb685211e52e.svg"
  },
  10459: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RB.bba470ddb76ceec5d168.svg"
  },
  10463: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10472: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RT.e5a9fbcc3c79550111ca.svg"
  },
  10474: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10481: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10483: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10490: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/View.0c9378b5d720a636d50d.svg"
  },
  10496: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/X.c9377519af94e6dce1d7.svg"
  },
  10498: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Y.62d8c17731dd2e172426.svg"
  },
  10505: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/A.958a6de9474f8d0c9caf.svg"
  },
  10510: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/B.d05958bfa88a1162b47a.svg"
  },
  10519: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Down.db68fb3980768eb54671.svg"
  },
  10528: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Home.4f2ce08049843c0d68cc.svg"
  },
  10532: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LB.37a3c5128c958ec2a0c2.svg"
  },
  10535: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LS.15b0cc5bf3f2fe7bbd8b.svg"
  },
  10540: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LT.5412ae5222c69f8c833f.svg"
  },
  10549: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Left.4457b2895ce94a5df32e.svg"
  },
  10556: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10561: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Menu.1e8427f8133c9d456c53.svg"
  },
  10565: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RB.c96c4aa2590209e930c7.svg"
  },
  10573: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RS.8d70d147cf1ab136e845.svg"
  },
  10577: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RT.1e4691bb5a7c049693df.svg"
  },
  10580: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Right.a1e101413040c540b879.svg"
  },
  10586: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10590: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Up.7544a65ad4f611a55775.svg"
  },
  10594: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/View.003cae39de89cae0b9d8.svg"
  },
  10597: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/X.d88b6e62dd8fb4bda32a.svg"
  },
  10602: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Y.428d3e70775877892f82.svg"
  },
  10609: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10613: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10621: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10629: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Home.ea8b009cfa9562aa644e.svg"
  },
  10631: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LB.f283d355d22fc107d6d6.svg"
  },
  10634: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10636: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LT.13e66c122e7ee04bb876.svg"
  },
  10644: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10646: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10654: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Menu.90fc4e918900eb5062a0.svg"
  },
  10656: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RB.918a7f16dc054d96b6f3.svg"
  },
  10662: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10664: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RT.a0523211130959598bed.svg"
  },
  10668: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10677: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10679: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10686: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/View.0bc952e292c28c3baac2.svg"
  },
  10689: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10697: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  },
  10702: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/A.9f5ec099f78f84e44427.svg"
  },
  10711: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/B.926fb88933484dfbde14.svg"
  },
  10719: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Down.b1852f687e6dd088dc83.svg"
  },
  10724: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Home.8898f76b20962fe52ab7.svg"
  },
  10732: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LB.689ba3703ae248f2e4cc.svg"
  },
  10735: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LS.30b6b373c0d6b7ee1753.svg"
  },
  10743: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LT.9c2d10d335ab5c590525.svg"
  },
  10749: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Left.c380211d278e5ad37395.svg"
  },
  10753: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/LeftStick.572ef7fe851cd5c7c48d.svg"
  },
  10762: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Menu.9e485791ea97009871ca.svg"
  },
  10771: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RB.7ee5ce48dd551f993f80.svg"
  },
  10780: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RS.faed29b08b9895ac7291.svg"
  },
  10786: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RT.903ecadc55a9e9e00f07.svg"
  },
  10793: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Right.01eea634de7e4fea174f.svg"
  },
  10801: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/RightStick.8c455f35f82d8f40b0dc.svg"
  },
  10803: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Up.0c878a914746e22612b1.svg"
  },
  10810: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/View.3c5eeb34f0413bde4a65.svg"
  },
  10812: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/X.62d8c17731dd2e172426.svg"
  },
  10819: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/Y.c9377519af94e6dce1d7.svg"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);